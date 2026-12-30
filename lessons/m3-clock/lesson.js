/* [new-n2] m3-clock - Xem đồng hồ chính xác đến phút, tháng - năm, đọc lịch (lớp 3). Original text and figures.
 * Version 2: picture-first (SPEC §21). Every reasoning step is a picture card; text is a short line under it. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, P = KL.svg.polar;
  var INK = '#1e293b', MUTED = '#64748b', PURPLE = '#7c3aed', DPURPLE = '#6d28d9', ORANGE = '#ea580c', DORANGE = '#c2410c', BLUE = '#2563eb', DBLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626';

  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>'; }
  function f1(n) { return Math.round(n * 10) / 10; }
  function line(a, b, color, w, extra) { return '<line x1="' + f1(a.x) + '" y1="' + f1(a.y) + '" x2="' + f1(b.x) + '" y2="' + f1(b.y) + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (extra || '') + '/>'; }
  /* pie slice of the dial from minute m0 to minute m1 (clockwise) */
  function wedge(cx, cy, r, m0, m1, fill) {
    var p0 = P(cx, cy, r, 90 - 6 * m0), p1 = P(cx, cy, r, 90 - 6 * m1);
    return '<path d="M' + cx + ',' + cy + ' L' + f1(p0.x) + ',' + f1(p0.y) + ' A' + r + ',' + r + ' 0 ' + (m1 - m0 > 30 ? 1 : 0) + ' 1 ' + f1(p1.x) + ',' + f1(p1.y) + ' Z" fill="' + fill + '"/>';
  }

  /* Analogue clock as an SVG string. t = minutes since midnight. R = radius of the white face.
   * o: minutes (false = no blue 5-10-15 ring), num (numeral size), parts (12 striped slices), wedge [m0, m1, fill],
   *    hour / min (false = hide that hand), ghosts [times: faded hour hands], ghostMin (minute: dashed minute hand) */
  function clockG(cx, cy, R, t, o) {
    o = o || {};
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R + 10) + '" fill="#f1f5f9" stroke="#94a3b8" stroke-width="3"/><circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>';
    var i, a, p1, p2, pt, major;
    if (o.parts) for (i = 0; i < 12; i++) s += wedge(cx, cy, R - 2, i * 5, i * 5 + 5, i % 2 ? '#ffffff' : '#bfdbfe');
    if (o.wedge) s += wedge(cx, cy, R - 2, o.wedge[0], o.wedge[1], o.wedge[2]);
    for (i = 0; i < 60; i++) {
      a = 90 - i * 6; major = i % 5 === 0;
      p1 = P(cx, cy, R - 2, a); p2 = P(cx, cy, R - (major ? R * 0.12 : R * 0.06), a);
      s += line(p1, p2, major ? INK : MUTED, major ? 4 : 2);
    }
    var hw = Math.max(7, Math.round(R * 0.075)), mw = Math.max(5, Math.round(R * 0.04));
    (o.ghosts || []).forEach(function (g, k) {
      s += line({ x: cx, y: cy }, P(cx, cy, R * 0.52, 90 - 0.5 * (g % 720)), ORANGE, hw, ' opacity="' + (0.2 + 0.15 * k) + '"');
    });
    if (o.ghostMin != null) s += line({ x: cx, y: cy }, P(cx, cy, R * 0.9, 90 - 6 * o.ghostMin), BLUE, mw, ' stroke-dasharray="6 7" opacity="0.6"');
    if (o.hour !== false) s += line({ x: cx, y: cy }, P(cx, cy, R * 0.52, 90 - 0.5 * (t % 720)), ORANGE, hw);
    if (o.min !== false) s += line({ x: cx, y: cy }, P(cx, cy, R * 0.9, 90 - 6 * (t % 60)), BLUE, mw);
    /* numerals on top of the hands (white halo), so a hand never hides the number it points at */
    var ns = o.num || Math.max(22, Math.round(R * 0.19));
    var ms = o.minSize || 22;
    for (i = 1; i <= 12; i++) {
      pt = P(cx, cy, R * 0.72, 90 - i * 30);
      s += '<text x="' + f1(pt.x) + '" y="' + f1(pt.y + ns * 0.36) + '" text-anchor="middle" font-size="' + ns + '" font-weight="800" fill="' + INK + '" stroke="#ffffff" stroke-width="' + Math.max(3, Math.round(ns * 0.22)) + '" paint-order="stroke" stroke-linejoin="round">' + i + '</text>';
      if (o.minutes !== false) {
        pt = P(cx, cy, R + R * 0.17 + 10, 90 - i * 30);
        s += '<text x="' + f1(pt.x) + '" y="' + f1(pt.y + 7) + '" text-anchor="middle" font-size="' + ms + '" font-weight="800" fill="' + BLUE + '">' + (i * 5) + '</text>';
      }
    }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + Math.max(6, Math.round(R * 0.06)) + '" fill="' + INK + '"/>';
    return s;
  }

  /* Figure 1: the face of the clock, 8:45 */
  var figFace = '<svg viewBox="0 0 400 592" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="592" fill="#f8fafc"/>' + clockG(200, 174, 120, 8 * 60 + 45, { num: 22, minSize: 22 }) +
    T(200, 358, 'Kim ngắn chỉ giờ', 'Short hand: hours', { size: 22, weight: 800, fill: DORANGE }) +
    T(200, 408, 'Kim dài chỉ phút', 'Long hand: minutes', { size: 22, weight: 800, fill: DBLUE }) +
    T(200, 458, 'Mỗi số: 5 phút', 'Each number: 5 minutes', { size: 22, weight: 700, fill: INK }) +
    T(200, 508, 'Mỗi vạch nhỏ: 1 phút', 'Each small tick: 1 minute', { size: 22, weight: 700, fill: INK }) +
    T(200, 556, '8 giờ 45 phút', '8:45', { size: 26, weight: 800, fill: INK }) +
    '</svg>';

  /* Figure (why, with the month tip): days in each month (3×4 card grid for crisp 400px readability) */
  var figMonths = (function () {
    var days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], s = '<svg viewBox="0 0 400 410" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="410" fill="#f8fafc"/>';
    days.forEach(function (d, i) {
      var col = i % 4, row = Math.floor(i / 4), x = 16 + col * 94, y = 16 + row * 94;
      var c = d === 31 ? ORANGE : d === 30 ? BLUE : PURPLE, bg = d === 31 ? '#fff7ed' : d === 30 ? '#eff6ff' : '#f5f3ff';
      s += '<rect x="' + x + '" y="' + y + '" width="86" height="84" rx="12" fill="' + bg + '" stroke="' + c + '" stroke-width="3"/>' +
        T(x + 43, y + 32, 'T' + (i + 1), 'M' + (i + 1), { size: 22, weight: 800, fill: INK }) +
        T(x + 43, y + 72, d === 28 ? '28–29' : String(d), d === 28 ? '28–29' : String(d), { size: 22, weight: 800, fill: c });
    });
    s += '<rect x="20" y="314" width="22" height="22" rx="4" fill="' + ORANGE + '"/>' + T(50, 332, '31 ngày', '31 days', { size: 22, weight: 800, fill: INK, anchor: 'start' }) +
      '<rect x="210" y="314" width="22" height="22" rx="4" fill="' + BLUE + '"/>' + T(240, 332, '30 ngày', '30 days', { size: 22, weight: 800, fill: INK, anchor: 'start' }) +
      '<rect x="90" y="364" width="22" height="22" rx="4" fill="' + PURPLE + '"/>' + T(120, 382, '28 hoặc 29', '28 or 29', { size: 22, weight: 800, fill: INK, anchor: 'start' });
    return s + '</svg>';
  })();

  /* Figure (apply + review): jumping along a timeline, 7:15 to 7:45 */
  function tx(m) { return Math.round(54 + (m - 15) * 9.73); }
  var figJump = '<svg viewBox="0 0 400 296" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="296" fill="#f8fafc"/>' +
    '<line x1="34" y1="138" x2="366" y2="138" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
    [15, 30, 45].map(function (m) { return '<line x1="' + tx(m) + '" y1="124" x2="' + tx(m) + '" y2="152" stroke="' + INK + '" stroke-width="5"/><circle cx="' + tx(m) + '" cy="138" r="9" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="3"/>'; }).join('') +
    T(tx(15), 184, '7:15', '7:15', { size: 22, weight: 800, fill: INK }) + T(tx(30), 184, '7:30', '7:30', { size: 22, weight: 800, fill: INK }) + T(tx(45), 184, '7:45', '7:45', { size: 22, weight: 800, fill: INK }) +
    '<path d="M' + tx(15) + ',126 Q' + Math.round((tx(15) + tx(30)) / 2) + ',52 ' + tx(30) + ',126" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M' + tx(30) + ',126 Q' + Math.round((tx(30) + tx(45)) / 2) + ',52 ' + tx(45) + ',126" fill="none" stroke="' + DPURPLE + '" stroke-width="4" stroke-linecap="round"/>' +
    T(Math.round((tx(15) + tx(30)) / 2), 48, '+15 phút', '+15 min', { size: 22, weight: 800, fill: DBLUE }) +
    T(Math.round((tx(30) + tx(45)) / 2), 48, '+15 phút', '+15 min', { size: 22, weight: 800, fill: DPURPLE }) +
    '<path d="M' + tx(15) + ',210 L' + tx(15) + ',224 L' + tx(45) + ',224 L' + tx(45) + ',210" fill="none" stroke="' + DORANGE + '" stroke-width="4" stroke-linejoin="round"/>' +
    T(Math.round((tx(15) + tx(45)) / 2), 258, '15 + 15 = 30 phút', '15 + 15 = 30 minutes', { size: 22, weight: 800, fill: DORANGE }) +
    '</svg>';

  /* ---------- Picture-first kit (grade 3 reads little): big clocks, numbers, at most a few words ---------- */
  function pic(inner, height) { return '<svg viewBox="0 0 400 ' + (height || 220) + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + (height || 220) + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function arrow(x1, y1, x2, y2, color) {
    var a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - 14 * Math.cos(a - 0.5), hy = y2 - 14 * Math.sin(a - 0.5), kx = x2 - 14 * Math.cos(a + 0.5), ky = y2 - 14 * Math.sin(a + 0.5);
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + hx.toFixed(1) + ',' + hy.toFixed(1) + ' L' + x2 + ',' + y2 + ' L' + kx.toFixed(1) + ',' + ky.toFixed(1) + '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /* curved hop from (x1, y) to (x2, y), bulging up to y - lift, with a label above */
  function hop(x1, x2, y, lift, color, label) {
    var mx = (x1 + x2) / 2;
    return '<path d="M' + x1 + ',' + y + ' Q' + mx + ',' + (y - lift) + ' ' + x2 + ',' + y + '" fill="none" stroke="' + color + '" stroke-width="4" stroke-linecap="round"/>' +
      arrow(x2 - 10, y - 14, x2, y, color) + (label ? T(mx, y - lift / 2 - 10, label, label, { size: 22, weight: 800, fill: color }) : '');
  }
  function sun(cx, cy, r) {
    var s = '', i, a;
    for (i = 0; i < 8; i++) { a = i * 45; s += line(P(cx, cy, r + 5, a), P(cx, cy, r + 13, a), '#ca8a04', 4); }
    return s + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>';
  }
  function moon(cx, cy, r) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fde68a" stroke="#a16207" stroke-width="3"/><circle cx="' + (cx + r * 0.55) + '" cy="' + (cy - r * 0.35) + '" r="' + r + '" fill="#f8fafc"/>';
  }
  function digital(x, y, w, h, txt, size) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="#0f172a"/><text x="' + (x + w / 2) + '" y="' + (y + h / 2 + (size || 30) * 0.36) + '" text-anchor="middle" font-family="monospace" font-size="' + (size || 30) + '" font-weight="800" fill="#4ade80">' + txt + '</text>';
  }
  var DAY_VI = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], DAY_EN = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  /* weekday card: d = 0 (Monday) .. 6 (Sunday); the English name sits under the Vietnamese one in VI+EN mode */
  function day(x, y, w, h, d, hot, size) {
    var sz = size || 22;
    return box(x, y, w, h, hot ? (hot === 'green' ? '#dcfce7' : '#ffedd5') : '#ffffff', hot ? (hot === 'green' ? GREEN : ORANGE) : '#94a3b8') +
      T(x + w / 2, y + h / 2 - 2, DAY_VI[d % 7], DAY_EN[d % 7], { size: sz, weight: 800, fill: INK });
  }
  var BIG = { size: 30, weight: 800, fill: DPURPLE };
  var MID = { size: 22, weight: 800, fill: INK };
  var H = function (h, m) { return h * 60 + m; };
  var CARD = { minutes: false, num: 22 };

  /* Chain 1: why each number is 5 minutes */
  var picTurn = pic(clockG(110, 110, 80, 0, { minutes: false, num: 22, hour: false }) +
    '<path d="' + KL.svg.arcPath(110, 110, 97, 80, -250) + '" fill="none" stroke="' + DBLUE + '" stroke-width="4" stroke-linecap="round"/>' + arrow(64, 23, 77, 19, DBLUE) +
    T(295, 62, '1 vòng', '1 turn', { size: 28, weight: 800, fill: DBLUE }) + T(295, 128, '60 phút', '60 minutes', { size: 28, weight: 800, fill: INK }) +
    T(295, 186, '= 1 giờ', '= 1 hour', { size: 22, weight: 800, fill: MUTED }));
  var picParts = pic(clockG(110, 110, 80, 0, { minutes: false, num: 22, hour: false, min: false, parts: true }) +
    T(290, 92, '12 phần', '12 parts', BIG) + T(290, 158, 'bằng nhau', 'all the same', { size: 24, weight: 800, fill: INK }));
  var picFive = pic(clockG(110, 110, 80, 0, { minutes: false, num: 22, hour: false, min: false, wedge: [0, 5, '#fdba74'] }) +
    T(290, 82, '60 : 12 = 5', '60 ÷ 12 = 5', BIG) + T(290, 168, '5 phút', '5 minutes', { size: 28, weight: 800, fill: DORANGE }));
  var picTimes5 = pic(clockG(100, 88, 64, 15, { minutes: false, num: 22, hour: false }) + clockG(300, 88, 64, 30, { minutes: false, num: 22, hour: false }) +
    T(100, 196, '3 × 5 = 15', '3 × 5 = 15', MID) + T(300, 196, '6 × 5 = 30', '6 × 5 = 30', MID));
  var picTicks = (function () {
    var s = '<rect x="30" y="58" width="340" height="54" rx="10" fill="#e0f2fe"/>', i, x;
    for (i = 0; i <= 5; i++) {
      x = 50 + i * 60;
      s += '<line x1="' + x + '" y1="58" x2="' + x + '" y2="' + (i % 5 === 0 ? 112 : 88) + '" stroke="' + (i % 5 === 0 ? INK : MUTED) + '" stroke-width="' + (i % 5 === 0 ? 6 : 4) + '"/>';
      if (i > 0) s += T(x, 142, String(i), String(i), { size: 22, weight: 800, fill: BLUE });
    }
    s += T(50, 44, '12', '12', { size: 24, weight: 800, fill: INK }) + T(350, 44, '1', '1', { size: 24, weight: 800, fill: INK });
    s += T(200, 186, 'cả vòng: 60 vạch', 'whole circle: 60 ticks', { size: 22, weight: 800, fill: INK });
    return pic(s);
  })();

  /* Chain 2: the short hand slides */
  var picHourStep = pic(clockG(85, 88, 62, H(3, 0), { minutes: false, num: 22 }) + clockG(315, 88, 62, H(4, 0), { minutes: false, num: 22 }) +
    arrow(170, 92, 230, 92, MUTED) + T(200, 44, '60 phút', '60 minutes', { size: 22, weight: 800, fill: MUTED }) +
    T(85, 186, '3 giờ', '3 o’clock', MID) + T(315, 186, '4 giờ', '4 o’clock', MID));
  var picSlide = pic(clockG(115, 110, 82, H(6, 45), { minutes: false, num: 22, min: false, ghosts: [H(6, 0), H(6, 15), H(6, 30)] }) +
    T(295, 92, 'trượt dần', 'slides slowly', { size: 28, weight: 800, fill: DORANGE }) + T(295, 160, 'không nhảy', 'no jumps', { size: 24, weight: 800, fill: INK }));
  var picHalf = pic(clockG(115, 110, 82, H(6, 30), CARD) +
    T(295, 82, '6 giờ 30', '6:30', BIG) + T(295, 152, 'giữa 6 và 7', 'between 6 and 7', { size: 24, weight: 800, fill: DORANGE }));
  var pic845 = pic(clockG(115, 110, 82, H(8, 45), CARD) +
    T(295, 82, '8 giờ 45', '8:45', BIG) + T(295, 152, 'sát số 9', 'close to 9', { size: 24, weight: 800, fill: DORANGE }));
  var pic650 = pic(clockG(115, 110, 82, H(6, 50), CARD) +
    T(295, 82, '6 giờ 50', '6:50', BIG) + T(295, 152, 'chưa tới 7', 'not at 7 yet', { size: 24, weight: 800, fill: DORANGE }));

  /* Chain 3: 24 hours */
  var picDay24 = pic(sun(60, 80, 26) + moon(340, 80, 28) + T(200, 92, '12 + 12 = 24', '12 + 12 = 24', BIG) +
    T(200, 172, '1 ngày = 24 giờ', '1 day = 24 hours', { size: 24, weight: 800, fill: INK }));
  var picTwice = (function () {
    var s = sun(24, 58, 13) + moon(24, 128, 14), i;
    for (i = 1; i <= 12; i++) {
      s += T(34 + i * 28.5, 66, String(i), String(i), { size: 22, weight: 800, fill: INK }) + T(34 + i * 28.5, 136, String(i), String(i), { size: 22, weight: 800, fill: DPURPLE });
    }
    return pic(s + T(200, 186, 'mỗi số dùng 2 lần', 'each number is used twice', { size: 22, weight: 800, fill: DORANGE }));
  })();
  var picPlus12 = pic(clockG(85, 86, 58, H(14, 0), { minutes: false, num: 22 }) + sun(184, 34, 12) + arrow(160, 86, 200, 86, MUTED) +
    digital(212, 56, 168, 62, '14:00', 34) + T(85, 184, '2 giờ chiều', '2 p.m.', { size: 22, weight: 800, fill: INK }) +
    T(296, 180, '2 + 12 = 14', '2 + 12 = 14', { size: 28, weight: 800, fill: DPURPLE }));
  var picEvening = pic(moon(38, 62, 20) + T(140, 68, '7 giờ tối', '7 p.m.', MID) + arrow(222, 62, 262, 62, MUTED) + digital(276, 34, 108, 56, '19:00', 28) +
    sun(38, 152, 17) + T(140, 158, '12 giờ trưa', '12 noon', MID) + arrow(222, 152, 262, 152, MUTED) + digital(276, 124, 108, 56, '12:00', 28));

  /* Chain 4: how long from 7:15 to 7:45 */
  var picHowLong = pic(clockG(80, 86, 60, H(7, 15), { minutes: false, num: 22 }) + clockG(320, 86, 60, H(7, 45), { minutes: false, num: 22 }) +
    arrow(162, 86, 238, 86, MUTED) + T(200, 62, '?', '?', { size: 30, weight: 800, fill: RED }) +
    T(80, 186, '7 giờ 15', '7:15', MID) + T(320, 186, '7 giờ 45', '7:45', MID) + T(200, 142, 'bao lâu?', 'how long?', { size: 22, weight: 800, fill: RED }));
  var picSweep = pic(clockG(110, 110, 82, H(7, 45), { minutes: false, num: 22, wedge: [15, 45, '#ddd6fe'], ghostMin: 15 }) +
    T(290, 56, 'từ số 3: 15', 'from 3: 15', { size: 22, weight: 800, fill: INK }) + T(290, 116, 'đến số 9: 45', 'to 9: 45', { size: 22, weight: 800, fill: INK }) +
    T(290, 178, 'đều là 7 giờ', 'both in hour 7', { size: 22, weight: 800, fill: MUTED }));
  function mx(m) { return Math.round(45 + (m - 15) * 10.33); }
  var picJump = pic('<line x1="25" y1="140" x2="375" y2="140" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
    [15, 30, 45].map(function (m) { return '<circle cx="' + mx(m) + '" cy="140" r="9" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="3"/>' + T(mx(m), 182, String(m), String(m), { size: 24, weight: 800, fill: INK }); }).join('') +
    hop(mx(15), mx(30), 128, 80, DBLUE, '+15') + hop(mx(30), mx(45), 128, 80, DPURPLE, '+15'));
  var picAdd = pic(T(200, 70, '15 + 15 = 30', '15 + 15 = 30', BIG) + T(200, 118, 'hoặc', 'or', { size: 22, weight: 700, fill: MUTED }) +
    T(200, 182, '45 − 15 = 30', '45 − 15 = 30', { size: 30, weight: 800, fill: DORANGE }) +
    '<path d="M330,60 l12,14 l24,-30" fill="none" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>');
  var picPassHour = pic('<line x1="25" y1="96" x2="375" y2="96" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
    [[50, 50, '7:50', '7:50'], [60, 230, '8:00', '8:00'], [65, 340, '8:05', '8:05']].map(function (p) {
      return '<circle cx="' + p[1] + '" cy="96" r="9" fill="' + (p[0] === 60 ? GREEN : ORANGE) + '" stroke="' + INK + '" stroke-width="3"/>' + T(p[1], 132, p[2], p[3], { size: 22, weight: 800, fill: INK });
    }).join('') +
    hop(50, 230, 84, 56, DBLUE, '+10') + hop(230, 340, 84, 56, DPURPLE, '+5') +
    T(200, 184, '10 + 5 = 15 phút', '10 + 5 = 15 minutes', { size: 22, weight: 800, fill: DORANGE }));

  /* Chain 5: weekdays repeat every 7 days */
  var picWeek = (function () {
    var s = '', i;
    for (i = 0; i < 7; i++) s += day(16 + i * 54, 26, 48, 64, i, i === 0 ? 'orange' : false);
    s += '<path d="M364,98 Q364,142 200,142 Q40,142 40,102" fill="none" stroke="' + DORANGE + '" stroke-width="4" stroke-linecap="round"/>' + arrow(46, 116, 40, 100, DORANGE);
    return pic(s + T(200, 182, '7 ngày', '7 days', MID));
  })();
  var picSeven = (function () {
    var s = '', i;
    for (i = 0; i < 8; i++) s += day(10 + i * 48, 40, 44, 60, i, i === 0 || i === 7 ? 'orange' : false, 22);
    s += '<path d="M32,112 L32,124 L368,124 L368,112" fill="none" stroke="' + DORANGE + '" stroke-width="4" stroke-linejoin="round"/>';
    return pic(s + T(200, 160, '+ 7 ngày: lại T2', '+ 7 days: Monday again', { size: 24, weight: 800, fill: DORANGE }));
  })();
  var picDiv7 = (function () {
    var s = box(16, 28, 254, 64, '#ffedd5', ORANGE) + box(288, 28, 96, 64, '#ffffff', RED).replace('stroke-width="3"', 'stroke-width="3" stroke-dasharray="8 6"'), i;
    for (i = 0; i < 7; i++) s += '<circle cx="' + (40 + i * 34) + '" cy="60" r="12" fill="' + ORANGE + '" stroke="' + DORANGE + '" stroke-width="2.5"/>';
    for (i = 0; i < 3; i++) s += '<circle cx="' + (308 + i * 28) + '" cy="60" r="12" fill="#fecaca" stroke="' + RED + '" stroke-width="2.5"/>';
    s += T(143, 122, '1 tuần', '1 week', MID) + T(336, 122, 'dư 3', '3 left', { size: 22, weight: 800, fill: RED });
    return pic(s + T(200, 180, '10 : 7 = 1 (dư 3)', '10 ÷ 7 = 1 r 3', { size: 26, weight: 800, fill: DPURPLE }));
  })();
  var picCount3 = pic(day(20, 120, 74, 60, 0, false, 22) + day(114, 120, 74, 60, 1, false, 22) + day(208, 120, 74, 60, 2, false, 22) + day(302, 120, 74, 60, 3, 'green', 22) +
    hop(57, 151, 112, 56, DORANGE, '1') + hop(151, 245, 112, 56, DORANGE, '2') + hop(245, 339, 112, 56, DORANGE, '3'));
  var picToday = pic(T(60, 36, 'hôm nay', 'today', { size: 22, weight: 800, fill: MUTED }) + day(20, 72, 80, 60, 0, 'orange') +
    T(170, 36, 'ngày mai', 'tomorrow', { size: 22, weight: 800, fill: MUTED }) + day(130, 72, 80, 60, 1) +
    '<circle cx="60" cy="172" r="20" fill="#f1f5f9" stroke="' + MUTED + '" stroke-width="3"/>' + T(60, 181, '0', '0', { size: 24, weight: 800, fill: MUTED }) +
    '<circle cx="170" cy="172" r="20" fill="#ffedd5" stroke="' + ORANGE + '" stroke-width="3"/>' + T(170, 181, '1', '1', { size: 24, weight: 800, fill: DORANGE }) +
    arrow(226, 102, 262, 102, MUTED) + T(328, 36, '10 ngày nữa', 'in 10 days', { size: 22, weight: 800, fill: GREEN }) + day(278, 72, 100, 60, 3, 'green', 24) +
    T(328, 181, '10', '10', { size: 24, weight: 800, fill: GREEN }));

  /* Key point picture: which hand shows what */
  var picHands = pic(clockG(110, 110, 82, H(8, 45), CARD) +
    line({ x: 218, y: 62 }, { x: 258, y: 62 }, ORANGE, 9) + T(268, 70, 'ngắn: giờ', 'short: hours', { size: 24, weight: 800, fill: DORANGE, anchor: 'start' }) +
    line({ x: 218, y: 140 }, { x: 258, y: 140 }, BLUE, 5) + T(268, 148, 'dài: phút', 'long: minutes', { size: 24, weight: 800, fill: DBLUE, anchor: 'start' }));

  /* Summary map: the whole lesson in five stacked picture cards */
  var figMap = (function () {
    function cell(x, y, inner, title, sum, stroke) {
      return '<rect x="' + x + '" y="' + y + '" width="360" height="248" rx="20" fill="#ffffff" stroke="' + stroke + '" stroke-width="3"/>' + inner +
        T(x + 180, y + 178, title[0], title[1], { size: 22, weight: 800, fill: INK }) + T(x + 180, y + 228, sum[0], sum[1], { size: 22, weight: 800, fill: stroke });
    }
    var s = '<svg viewBox="0 0 400 1420" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="1420" fill="#f8fafc"/>';
    s += '<rect x="50" y="16" width="300" height="64" rx="32" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' +
      T(200, 42, 'GIỜ &amp; LỊCH', 'TIME &amp; DATES', { size: 24, weight: 800, fill: '#4c1d95' });
    s += cell(20, 96, clockG(200, 180, 68, H(8, 45), { minutes: false, num: 22, wedge: [0, 5, '#fdba74'] }),
      ['Ngắn: giờ · Dài: phút', 'Short: hour · Long: min'], ['1 số = 5 phút', '1 number = 5 min'], DBLUE);
    s += cell(20, 360, clockG(200, 444, 68, H(6, 30), { minutes: false, num: 22 }),
      ['Kim giờ trượt dần', 'Hour hand slides'], ['6:30: giữa 6 và 7', '6:30: between 6 and 7'], DORANGE);
    s += cell(20, 624, clockG(106, 708, 56, H(14, 0), { minutes: false, num: 22 }) + sun(274, 662, 13) + arrow(182, 718, 214, 718, MUTED) + digital(226, 690, 120, 54, '14:00', 28),
      ['Chiều, tối: + 12', 'Afternoon, evening: + 12'], ['2 + 12 = 14', '2 + 12 = 14'], DPURPLE);
    s += cell(20, 888, '<line x1="50" y1="998" x2="350" y2="998" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
      [[15, 70], [30, 200], [45, 330]].map(function (p) { return '<circle cx="' + p[1] + '" cy="998" r="8" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="3"/>' + T(p[1], 1034, String(p[0]), String(p[0]), { size: 22, weight: 800, fill: INK }); }).join('') +
      hop(70, 200, 988, 66, DBLUE, '+15') + hop(200, 330, 988, 66, DPURPLE, '+15'),
      ['Bao lâu? Nhảy mốc', 'How long? Jump'], ['15 + 15 = 30 phút', '15 + 15 = 30 min'], GREEN);
    s += cell(20, 1152, (function () {
      var r = '', i, p;
      for (i = 0; i < 7; i++) { p = P(200, 1236, 56, 90 - i * 360 / 7); r += '<circle cx="' + f1(p.x) + '" cy="' + f1(p.y) + '" r="14" fill="' + (i === 0 ? ORANGE : '#fed7aa') + '" stroke="' + DORANGE + '" stroke-width="2.5"/>'; }
      return r + T(200, 1246, '7', '7', { size: 30, weight: 800, fill: DORANGE });
    })(), ['1 tuần = 7 ngày', '1 week = 7 days'], ['10 : 7 = 1 (dư 3)', '10 ÷ 7 = 1 r 3'], DORANGE);
    return s + '</svg>';
  })();

  /* Small clocks used in questions and cards */
  function clockFig(t) {
    return '<svg viewBox="0 0 360 360" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="360" fill="#f8fafc"/>' + clockG(180, 180, 126, t, { num: 22, minSize: 22 }) + '</svg>';
  }

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics K–5, Grade 3 Unit 6, CC BY 4.0; words and pictures our own) ---------- */
  var L22 = { size: 22, weight: 800, fill: INK };
  /** 5-minute timeline: ticks from x0 every `step` px, n ticks, at height y. */
  function ticks5(x0, step, n, y) {
    var s = '<line x1="' + (x0 - 6) + '" y1="' + y + '" x2="' + (x0 + (n - 1) * step + 6) + '" y2="' + y + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
    for (var i = 0; i < n; i++) s += '<line class="tick" x1="' + (x0 + i * step) + '" y1="' + (y - 10) + '" x2="' + (x0 + i * step) + '" y2="' + (y + 10) + '" stroke="' + INK + '" stroke-width="3"/>';
    return s;
  }
  function brace(xa, xb, y, color) { return '<path d="M' + xa + ',' + (y + 14) + ' V' + y + ' H' + xb + ' V' + (y + 14) + '" fill="none" stroke="' + color + '" stroke-width="4" stroke-linejoin="round"/>'; }
  /* practice what-if after p-dur: 8:10 → 8:55 in 5-minute ticks (38 px); the start moves to 8:15 */
  var picStartLater = KL.svg.card(ticks5(28, 38, 10, 128) +
    '<line x1="28" y1="128" x2="66" y2="128" stroke="' + ORANGE + '" stroke-width="8" stroke-dasharray="6 5" opacity="0.7"/>' +
    T(28, 98, '8:10', '', L22) + T(66, 164, '8:15', '', L22) + T(218, 164, '8:35', '', L22) + T(370, 164, '8:55', '', L22) +
    T(47, 200, '+5', '', { size: 22, weight: 800, fill: DORANGE }) +
    brace(66, 370, 100, BLUE) + T(218, 72, '? phút', '? min', { size: 22, weight: 800, fill: DBLUE }), 220);
  /* apply after a-school: 9:10 → 9:45, 7 jumps of 5 minutes (48 px) */
  var picArt = KL.svg.card(ticks5(32, 48, 8, 140) +
    [0, 1, 2, 3, 4, 5, 6].map(function (i) { var a = 32 + i * 48; return '<path class="jump" d="M' + (a + 3) + ',128 Q' + (a + 24) + ',104 ' + (a + 45) + ',128" fill="none" stroke="#0284c7" stroke-width="3"/>'; }).join('') +
    T(32, 176, '9:10', '', L22) + T(128, 176, '9:20', '', L22) + T(224, 176, '9:30', '', L22) + T(368, 176, '9:45', '', L22) +
    brace(32, 368, 84, ORANGE) + T(200, 56, '? phút', '? min', { size: 22, weight: 800, fill: DORANGE }), 200);

  KL.registerLesson({
    id: 'm3-clock',
    version: 9,
    minutes: 25,
    summary: q('Lúc 6 giờ 30, kim ngắn chỉ ở đâu? Đọc đồng hồ đến từng phút, tính thời gian và đọc lịch.', 'At 6:30, where is the short hand? Read a clock to the minute, work out how long things take, and read a calendar.'),

    terms: [
      { vi: 'giờ', en: 'hour' },
      { vi: 'phút', en: 'minute', note: q('1 giờ có 60 phút', '1 hour has 60 minutes') },
      { vi: 'kim giờ (kim ngắn)', en: 'hour hand', note: q('kim ngắn, chỉ giờ', 'the short hand, shows hours') },
      { vi: 'kim phút (kim dài)', en: 'minute hand', note: q('kim dài, chỉ phút', 'the long hand, shows minutes') },
      { vi: 'buổi sáng, buổi chiều', en: 'morning, afternoon' },
      { vi: 'kiểu 24 giờ', en: '24-hour clock', note: q('2 giờ chiều là 14 giờ', '2 p.m. is 14 hours') },
      { vi: 'khoảng thời gian', en: 'elapsed time', note: q('thời gian từ lúc bắt đầu đến lúc kết thúc', 'the time from the start to the end') },
      { vi: 'tuần', en: 'week', note: q('1 tuần có 7 ngày', '1 week has 7 days') },
      { vi: 'tháng, năm', en: 'month, year', note: q('1 năm có 12 tháng', '1 year has 12 months') },
      { vi: 'năm nhuận', en: 'leap year', note: q('năm mà tháng 2 có 29 ngày', 'a year when February has 29 days') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Đọc giờ, phút trên đồng hồ kim, cả giờ chiều và tối', en: 'Reading hours and minutes on a clock, afternoon and evening too' },
        url: 'https://www.youtube.com/watch?v=8cg6OXq8H2g' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: '12 tháng, số ngày mỗi tháng và cách xem tờ lịch', en: 'The 12 months, days in each month and reading a calendar' },
        url: 'https://www.youtube.com/watch?v=EMp5Ekm8cUQ' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Cô giáo làm mẫu xem đồng hồ đến từng phút', en: 'A teacher shows reading a clock to the minute' },
        url: 'https://www.youtube.com/watch?v=hu7QJJag7M0' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Telling time to the minute on an analog clock (tiếng Anh)', 'Telling time to the minute on an analog clock (English)'),
        url: search('telling time to the minute analog clock grade 3') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Elapsed time on a number line (tiếng Anh)', 'Elapsed time on a number line (English)'),
        url: search('elapsed time number line grade 3') }
    ],

    steps: {
      hook: {
        scenario: q('Sáng nay Bi dậy lúc 6 giờ 30 phút. Bi nhìn đồng hồ kim trên tường. Kim dài (kim phút) chỉ đúng số 6.', 'This morning Bi got up at 6:30. Bi looked at the clock on the wall. The long hand (minute hand) points exactly at 6.'),
        prompt: q('Lúc này kim ngắn (kim giờ) nằm ở đâu?', 'Where is the short hand (hour hand) now?'),
        options: [
          { text: q('Đúng chỗ số 6', 'Exactly on 6') },
          { text: q('Ở giữa số 6 và số 7', 'Halfway between 6 and 7') },
          { text: q('Ở giữa số 5 và số 6', 'Halfway between 5 and 6') }
        ],
        answer: 1,
        reveal: q('Kim ngắn nằm giữa số 6 và số 7. Kim dài đi được nửa vòng thì kim ngắn cũng đi được nửa quãng. Con sẽ tự kéo kim để thấy.', 'The short hand is between 6 and 7. When the long hand has gone half way round, the short hand has gone half way too. You will see it yourself.')
      },

      explore: {
        intro: q('Kéo **chấm xanh** ở đầu kim dài. Kim ngắn sẽ chạy theo. Con bấm các nút bên dưới cũng được.', 'Drag the **blue dot** at the tip of the long hand. The short hand follows. You can also use the buttons below.'),
        widget: 'm3-clock/clock',
        tasks: [
          { id: 'set845', auto: true, text: q('Đặt đồng hồ chỉ 8 giờ 45 phút. Kim dài chỉ số mấy?', 'Set the clock to 8:45. Which number does the long hand point to?') },
          { id: 'set320', auto: true, text: q('Đặt 3 giờ 20 phút chiều. Bấm “Từ 12 giờ trưa” rồi chỉnh kim. Đồng hồ kiểu 24 giờ ghi mấy giờ?', 'Set 3:20 in the afternoon. Press “From noon” and move the hands. What does the 24-hour style say?') },
          { id: 'half630', auto: true, text: q('Đặt 6 giờ 30 phút. Kim ngắn nằm giữa số mấy và số mấy?', 'Set 6:30. Between which two numbers is the short hand?') },
          { id: 'hourmove', auto: true, text: q('Kéo kim dài quay đủ một vòng (60 phút). Nhìn xem kim ngắn nhích đi mấy số.', 'Drag the long hand once all the way round (60 minutes). Watch how many numbers the short hand moves.') }
        ]
      },


      why: {
        blocks: [
          { type: 'figure', svg: figFace,
            alt: q('Đồng hồ kim chỉ 8 giờ 45 phút. Kim ngắn màu cam chỉ giờ, kim dài màu xanh chỉ phút. Mỗi số cách 5 phút, mỗi vạch nhỏ là 1 phút.', 'An analogue clock showing 8:45. The short orange hand shows hours, the long blue hand shows minutes. Each number is 5 minutes, each small tick is 1 minute.'),
            caption: q('Hai kim và các vạch trên mặt đồng hồ.', 'The two hands and the ticks on the clock face.') },
          { type: 'chain', title: q('Vì sao mỗi số là 5 phút?', 'Why is each number 5 minutes?'), items: [
            { svg: picTurn, alt: q('Kim dài quay một vòng quanh mặt đồng hồ: 60 phút, bằng 1 giờ.', 'The long hand goes once round the clock: 60 minutes, which is 1 hour.'),
              text: q('Kim dài đi hết một vòng là 60 phút, tức 1 giờ.', 'The long hand goes once round in 60 minutes. That is 1 hour.') },
            { svg: picParts, alt: q('Mặt đồng hồ tô xen kẽ thành 12 phần bằng nhau, mỗi phần từ số này sang số kế tiếp.', 'The clock face coloured in 12 equal parts, each from one number to the next.'),
              text: q('12 số chia vòng tròn thành 12 phần bằng nhau.', 'The 12 numbers split the circle into 12 equal parts.') },
            { svg: picFive, alt: q('Một phần từ số 12 đến số 1 được tô cam. 60 : 12 = 5 phút.', 'One part, from 12 to 1, is coloured orange. 60 ÷ 12 = 5 minutes.'),
              text: q('Mỗi phần là 60 : 12 = 5 phút.', 'Each part is 60 ÷ 12 = 5 minutes.') },
            { svg: picTimes5, alt: q('Hai đồng hồ: kim dài chỉ số 3 là 3 × 5 = 15 phút; kim dài chỉ số 6 là 6 × 5 = 30 phút.', 'Two clocks: the long hand on 3 is 3 × 5 = 15 minutes; the long hand on 6 is 6 × 5 = 30 minutes.'),
              text: q('Kim dài chỉ số 3 là 15 phút, chỉ số 6 là 30 phút.', 'The long hand on 3 is 15 minutes. On 6 it is 30 minutes.') },
            { svg: picTicks, alt: q('Phóng to đoạn từ số 12 đến số 1: có 5 khoảng nhỏ, đánh số 1, 2, 3, 4, 5. Cả vòng có 60 vạch.', 'A close-up from 12 to 1: there are 5 small gaps, numbered 1, 2, 3, 4, 5. The whole circle has 60 ticks.'),
              text: q('Giữa hai số có 5 khoảng nhỏ, mỗi khoảng 1 phút.', 'Between two numbers there are 5 small gaps, each 1 minute.') }
          ] },
          { type: 'check', question: { id: 'c-minute', type: 'mcq',
            prompt: q('Kim dài chỉ số 7. Đó là bao nhiêu phút?', 'The long hand points to 7. How many minutes is that?'),
            options: [
              { text: q('35 phút', '35 minutes'), correct: true, feedback: q('Đúng! Mỗi số trên đồng hồ ứng với 5 phút, nên con lấy số 7 nhân 5.', 'Yes! Each number on the clock stands for 5 minutes, so multiply 7 by 5.') },
              { text: q('7 phút', '7 minutes'), feedback: q('Số 7 không phải 7 phút. Mỗi số là 5 phút, nên nhân 5.', 'The number 7 does not mean 7 minutes. Each number is 5 minutes, so multiply by 5.') },
              { text: q('25 phút', '25 minutes'), feedback: q('25 phút là số 5 (5 × 5). Kim đang chỉ số 7.', '25 minutes is the number 5 (5 × 5). The hand points to 7.') }
            ],
            explain: q('Lấy số trên đồng hồ nhân 5 thì ra số phút.', 'Number on the clock times 5 gives the minutes.') } },
          { type: 'callout', kind: 'myth', text: q('**“Kim dài chỉ số 2 là 2 phút.”** Không đúng! Đó là 2 × 5 = 10 phút. Kim chỉ số 1 mới là 5 phút.', '**“The long hand on 2 means 2 minutes.”** Not true! It is 2 × 5 = 10 minutes. The hand on 1 is 5 minutes.') },
          { type: 'chain', title: q('Vì sao kim ngắn không đứng yên ở số?', 'Why does the short hand not stay on a number?'), items: [
            { svg: picHourStep, alt: q('Đồng hồ 3 giờ và đồng hồ 4 giờ. Sau 60 phút, kim ngắn đi từ số 3 sang số 4.', 'A clock at 3 o’clock and a clock at 4 o’clock. After 60 minutes the short hand moves from 3 to 4.'),
              text: q('Kim dài đi 1 vòng thì kim ngắn sang số kế tiếp.', 'One turn of the long hand moves the short hand to the next number.') },
            { svg: picSlide, alt: q('Kim ngắn mờ ở 6 giờ, 6 giờ 15, 6 giờ 30 và đậm ở 6 giờ 45: nó trượt dần từ số 6 về phía số 7.', 'Faded short hands at 6:00, 6:15, 6:30 and a bold one at 6:45: it slides slowly from 6 towards 7.'),
              text: q('Kim ngắn không nhảy. Nó trượt chậm và đều.', 'The short hand does not jump. It slides slowly and steadily.') },
            { svg: picHalf, alt: q('Đồng hồ 6 giờ 30: kim dài chỉ số 6, kim ngắn ở chính giữa số 6 và số 7.', 'A clock at 6:30: the long hand is on 6, the short hand is exactly between 6 and 7.'),
              text: q('Kim dài đi nửa vòng, kim ngắn đi nửa quãng: giữa 6 và 7.', 'Half a turn of the long hand, half the way for the short hand: between 6 and 7.') },
            { svg: pic845, alt: q('Đồng hồ 8 giờ 45: kim dài chỉ số 9, kim ngắn nằm sát số 9 nhưng chưa tới.', 'A clock at 8:45: the long hand is on 9, the short hand is close to 9 but not there yet.'),
              text: q('Lúc 8 giờ 45, kim ngắn đã sát số 9.', 'At 8:45 the short hand is already close to 9.') },
            { svg: pic650, alt: q('Đồng hồ 6 giờ 50: kim ngắn gần số 7 nhưng chưa tới, nên vẫn là 6 giờ.', 'A clock at 6:50: the short hand is near 7 but not there, so it is still 6 o’clock.'),
              text: q('Kim ngắn chưa tới số 7 thì vẫn là 6 giờ.', 'If the short hand has not reached 7, it is still 6 o’clock.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Lúc 6 giờ 30, kim giờ chỉ đúng số 6.”** Không đúng! Lúc đó nó nằm giữa số 6 và số 7. Chỉ lúc đúng 6 giờ mới chỉ số 6.', '**“At 6:30 the hour hand points exactly at 6.”** Not true! It is between 6 and 7. Only at exactly 6 o’clock is it exactly on 6.') },
          { type: 'check', question: { id: 'c-hour', type: 'mcq',
            prompt: q('Lúc 8 giờ 45 phút, kim ngắn nằm ở đâu?', 'At 8:45, where is the short hand?'),
            options: [
              { text: q('Gần sát số 9, nhưng chưa chạm số 9', 'Near 9, but not touching it yet'), correct: true, feedback: q('Đúng! Đã qua 45 phút. Kim ngắn đi gần hết quãng từ 8 sang 9.', 'Yes! 45 minutes have passed. The short hand has gone almost all the way from 8 to 9.') },
              { text: q('Đúng chỗ số 8, vì vẫn đang 8 giờ', 'Exactly on 8, because it is still 8'), feedback: q('Chỉ lúc đúng 8 giờ kim mới ở số 8. Qua 45 phút, nó đã trượt đi.', 'Only at exactly 8 o’clock is it on 8. After 45 minutes it has slid on.') },
              { text: q('Đúng chỗ số 9, vì kim dài chỉ số 9', 'Exactly on 9, as the long hand is on 9'), feedback: q('Kim dài chỉ số 9 là 45 phút. Kim ngắn chỉ đúng số 9 lúc đúng 9 giờ.', 'The long hand on 9 means 45 minutes. The short hand is on 9 only at exactly 9 o’clock.') }
            ],
            explain: q('Kim ngắn trượt dần từ số này sang số kế tiếp.', 'The short hand slides from one number to the next.') } },
          { type: 'chain', title: q('Vì sao 2 giờ chiều là 14 giờ?', 'Why is 2 p.m. called 14 hours?'), items: [
            { svg: picDay24, alt: q('Mặt trời và mặt trăng. 12 + 12 = 24. Một ngày có 24 giờ.', 'A sun and a moon. 12 + 12 = 24. A day has 24 hours.'),
              text: q('Một ngày có 24 giờ. Kim ngắn đi hai vòng.', 'A day has 24 hours. The short hand goes round twice.') },
            { svg: picTwice, alt: q('Hàng số 1 đến 12 cạnh mặt trời, rồi lại hàng số 1 đến 12 cạnh mặt trăng.', 'A row of 1 to 12 next to a sun, then another row of 1 to 12 next to a moon.'),
              text: q('Đồng hồ chỉ có 12 số, nên mỗi số dùng hai lần.', 'The clock has only 12 numbers, so each number is used twice.') },
            { svg: picPlus12, alt: q('Đồng hồ kim chỉ 2 giờ buổi chiều, đồng hồ số ghi 14:00. 2 + 12 = 14.', 'A clock showing 2 in the afternoon and a digital clock showing 14:00. 2 + 12 = 14.'),
              text: q('Chiều và tối cộng thêm 12: 2 giờ chiều là 14 giờ.', 'Afternoon and evening: add 12. 2 p.m. is 14:00.') },
            { svg: picEvening, alt: q('7 giờ tối là 19:00. 12 giờ trưa là 12:00.', '7 p.m. is 19:00. 12 noon is 12:00.'),
              text: q('7 giờ tối là 19 giờ. 12 giờ trưa vẫn là 12 giờ.', '7 p.m. is 19:00. 12 noon stays 12:00.') }
          ] },
          { type: 'chain', title: q('Vì sao 7 giờ 15 đến 7 giờ 45 là 30 phút?', 'Why is 7:15 to 7:45 exactly 30 minutes?'), items: [
            { svg: picHowLong, alt: q('Đồng hồ 7 giờ 15 và đồng hồ 7 giờ 45, ở giữa là dấu hỏi: bao lâu?', 'A clock at 7:15 and a clock at 7:45, with a question mark between: how long?'),
              text: q('Muốn biết bao lâu, đếm số phút kim dài đi được.', 'To find how long, count the minutes the long hand moves.') },
            { svg: picSweep, alt: q('Một đồng hồ: phần tô tím từ số 3 (mốc 15) đến số 9 (mốc 45). Cả hai lúc đều trong giờ 7.', 'One clock: the purple part goes from 3 (mark 15) to 9 (mark 45). Both times are in the 7 o’clock hour.'),
              text: q('Kim dài đi từ số 3 (mốc 15) đến số 9 (mốc 45).', 'The long hand goes from 3 (mark 15) to 9 (mark 45).') },
            { svg: picJump, alt: q('Đường thẳng có mốc 15, 30, 45. Nhảy +15 từ 15 lên 30, rồi +15 từ 30 lên 45.', 'A line with marks 15, 30, 45. Jump +15 from 15 to 30, then +15 from 30 to 45.'),
              text: q('Nhảy mốc: 15 lên 30 là 15 phút, 30 lên 45 là 15 phút.', 'Jump by landmarks: 15 to 30 is 15 minutes, 30 to 45 is 15 minutes.') },
            { svg: picAdd, alt: q('15 + 15 = 30, hoặc 45 − 15 = 30.', '15 + 15 = 30, or 45 − 15 = 30.'),
              text: q('Cộng lại: 15 + 15 = 30 phút. Hoặc 45 − 15 = 30.', 'Add them: 15 + 15 = 30 minutes. Or 45 − 15 = 30.') },
            { svg: picPassHour, alt: q('Từ 7 giờ 50 nhảy +10 lên 8 giờ, rồi +5 lên 8 giờ 05. 10 + 5 = 15 phút.', 'From 7:50 jump +10 to 8:00, then +5 to 8:05. 10 + 5 = 15 minutes.'),
              text: q('Qua giờ tròn: nhảy lên 8 giờ trước. 10 + 5 = 15 phút.', 'Passing the hour: jump to 8:00 first. 10 + 5 = 15 minutes.') }
          ] },
          { type: 'check', question: { id: 'c-dur', type: 'mcq',
            prompt: q('Ra chơi từ 9 giờ 30 phút đến 9 giờ 50 phút. Ra chơi mấy phút?', 'Break is from 9:30 to 9:50. How many minutes is break?'),
            options: [
              { text: q('20 phút', '20 minutes'), correct: true, feedback: q('Đúng! Từ 30 lên 50 là 20 phút.', 'Yes! From 30 up to 50 is 20 minutes.') },
              { text: q('80 phút', '80 minutes'), feedback: q('80 là 30 + 50. Không cộng hai lúc lại. Đếm xem kim dài đi bao xa.', '80 is 30 + 50. Do not add the two times. Count how far the long hand moves.') },
              { text: q('50 phút', '50 minutes'), feedback: q('50 chỉ là phút lúc hết giờ. Phải bỏ phần lúc bắt đầu: 50 − 30.', '50 is only the minutes at the end. Take away the start: 50 − 30.') }
            ],
            explain: q('Muốn biết mất bao lâu, con đếm từ lúc bắt đầu đến lúc kết thúc.', 'Elapsed time: count from the start to the end.') } },
          { type: 'widget', widget: 'm3-clock/calendar' },
          { type: 'chain', title: q('Hôm nay Thứ Hai. Vì sao 10 ngày nữa là Thứ Năm?', 'Today is Monday. Why is it Thursday in 10 days?'), items: [
            { svg: picWeek, alt: q('7 ô: Thứ Hai, Ba, Tư, Năm, Sáu, Bảy, Chủ nhật. Mũi tên từ Chủ nhật quay về Thứ Hai.', '7 boxes: Monday to Sunday. An arrow goes from Sunday back to Monday.'),
              text: q('Một tuần có 7 ngày, rồi lại về Thứ Hai.', 'A week has 7 days, then it is Monday again.') },
            { svg: picSeven, alt: q('8 ô từ Thứ Hai đến Thứ Hai tuần sau. Cách nhau 7 ngày.', '8 boxes from Monday to the next Monday. They are 7 days apart.'),
              text: q('7 ngày nữa lại đúng thứ cũ: Thứ Hai.', '7 days later it is the same weekday: Monday.') },
            { svg: picDiv7, alt: q('10 chấm: 7 chấm trong ô 1 tuần, 3 chấm dư. 10 : 7 = 1 (dư 3).', '10 dots: 7 dots in a 1-week box and 3 left over. 10 ÷ 7 = 1 remainder 3.'),
              text: q('10 ngày là 1 tuần, dư 3 ngày.', '10 days is 1 week and 3 days left over.') },
            { svg: picCount3, alt: q('Từ Thứ Hai nhảy 3 bước: Thứ Ba (1), Thứ Tư (2), Thứ Năm (3).', 'From Monday, 3 hops: Tuesday (1), Wednesday (2), Thursday (3).'),
              text: q('Tuần đầy không đổi thứ. Chỉ đếm thêm 3 ngày: Ba, Tư, Năm.', 'Whole weeks keep the weekday. Just count 3 more: Tuesday, Wednesday, Thursday.') },
            { svg: picToday, alt: q('Hôm nay Thứ Hai là ngày 0, ngày mai Thứ Ba là ngày 1. 10 ngày nữa là Thứ Năm.', 'Today, Monday, is day 0; tomorrow, Tuesday, is day 1. In 10 days it is Thursday.'),
              text: q('Hôm nay không tính. Ngày mai mới là 1 ngày nữa.', 'Today does not count. Tomorrow is 1 day later.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('Tháng 4, 6, 9, 11 có 30 ngày. Tháng 2 có 28 ngày, năm nhuận 29. Các tháng còn lại có 31 ngày. Năm nhuận thường 4 năm một lần, như 2028.', 'Months 4, 6, 9 and 11 have 30 days. February has 28 days, or 29 in a leap year. The other months have 31. A leap year usually comes every 4 years, like 2028.') },
          { type: 'figure', svg: figMonths,
            alt: q('Cột ngày của 12 tháng. Tháng 1, 3, 5, 7, 8, 10, 12 có 31 ngày. Tháng 4, 6, 9, 11 có 30 ngày. Tháng 2 có 28 hoặc 29 ngày.', 'Day bars for the 12 months. Months 1, 3, 5, 7, 8, 10, 12 have 31 days. Months 4, 6, 9, 11 have 30 days. February has 28 or 29 days.'),
            caption: q('Mỗi tháng có bao nhiêu ngày.', 'How many days each month has.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ quanh chữ Giờ và Lịch. Đồng hồ 8 giờ 45: kim ngắn chỉ giờ, kim dài chỉ phút, mỗi số 5 phút. Đồng hồ 6 giờ 30: kim giờ ở giữa 6 và 7. Chiều cộng 12: 2 giờ chiều là 14:00. Nhảy mốc 15, 30, 45: 15 + 15 = 30 phút. Vòng 7 ngày: 10 : 7 = 1 dư 3.', 'A map around Time and Dates. A clock at 8:45: the short hand shows hours, the long hand minutes, each number is 5 minutes. A clock at 6:30: the hour hand is between 6 and 7. Afternoon adds 12: 2 p.m. is 14:00. Jumps 15, 30, 45: 15 + 15 = 30 minutes. A ring of 7 days: 10 ÷ 7 = 1 remainder 3.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picHands, alt: q('Đồng hồ 8 giờ 45. Kim ngắn màu cam chỉ giờ, kim dài màu xanh chỉ phút.', 'A clock at 8:45. The short orange hand shows hours, the long blue hand shows minutes.'),
            text: q('Kim ngắn chỉ giờ, kim dài chỉ phút.', 'Short hand: hours. Long hand: minutes.') },
          { svg: picFive, alt: q('Một phần từ số 12 đến số 1: 60 : 12 = 5 phút.', 'One part from 12 to 1: 60 ÷ 12 = 5 minutes.'),
            text: q('Mỗi số là 5 phút.', 'Each number is 5 minutes.') },
          { svg: picHalf, alt: q('Lúc 6 giờ 30, kim ngắn ở giữa số 6 và số 7.', 'At 6:30 the short hand is between 6 and 7.'),
            text: q('Kim ngắn trượt dần, không nhảy.', 'The short hand slides, it does not jump.') },
          { svg: picPlus12, alt: q('2 giờ chiều là 14:00. 2 + 12 = 14.', '2 p.m. is 14:00. 2 + 12 = 14.'),
            text: q('Chiều, tối: cộng thêm 12.', 'Afternoon, evening: add 12.') },
          { svg: picJump, alt: q('Nhảy mốc từ 15 lên 30 rồi lên 45: 15 + 15 = 30 phút.', 'Jump from 15 to 30, then to 45: 15 + 15 = 30 minutes.'),
            text: q('Tính bao lâu: nhảy theo mốc.', 'How long? Jump by landmarks.') },
          { svg: picDiv7, alt: q('10 ngày là 1 tuần và dư 3 ngày. 10 : 7 = 1 (dư 3).', '10 days is 1 week and 3 days. 10 ÷ 7 = 1 remainder 3.'),
            text: q('N ngày nữa: chia N cho 7.', 'N days later: divide N by 7.') }
        ],
        links: [
          { lesson: 'm3-mul-div', note: q('Thứ sau N ngày: chia N cho 7, số dư là số ngày đếm thêm.', 'Weekday N days later: divide N by 7; the remainder is how many days to count on.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-read', type: 'mcq', kind: 'real-world',
            prompt: q('Đồng hồ trong hình chỉ mấy giờ?', 'What time does the clock in the picture show?'),
            figure: { svg: clockFig(4 * 60 + 12), alt: q('Đồng hồ kim. Kim ngắn vừa qua số 4, kim dài qua số 2 và thêm hai vạch nhỏ.', 'An analogue clock: the short hand just past 4, the long hand past 2 and two more small ticks.') },
            options: [
              { text: q('4 giờ 12 phút', '4:12'), correct: true, feedback: q('Đúng! Kim ngắn vừa qua số 4. Kim dài qua số 2 (10 phút) rồi thêm 2 vạch nhỏ, vậy là 12 phút.', 'Yes! The short hand just passed 4. The long hand passed 2 (10 minutes) plus 2 small ticks: 12 minutes.') },
              { text: q('4 giờ 2 phút', '4:02'), feedback: q('Kim dài chỉ gần số 2, nhưng mỗi số là 5 phút. Số 2 là 10 phút, không phải 2 phút.', 'The long hand is near 2, but each number is 5 minutes. The number 2 is 10 minutes, not 2 minutes.') },
              { text: q('2 giờ 20 phút', '2:20'), feedback: q('Con nhầm hai kim. Kim ngắn chỉ giờ, kim dài chỉ phút. Kim ngắn đang ở gần số 4.', 'The hands are mixed up. The short hand shows hours, the long hand minutes. The short hand is near 4.') }
            ],
            explain: q('Kim ngắn cho biết giờ. Với kim dài, con lấy số nhân 5, rồi cộng thêm các vạch nhỏ.', 'The short hand gives the hour. The long hand gives the minutes: number times 5, then add small ticks.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Kim dài chỉ số 6. Kim ngắn ở giữa số 5 và số 6. Nam đọc: “6 giờ 30 phút”. Nam sai ở đâu?', 'The long hand is on 6. The short hand is between 5 and 6. Nam reads “6:30”. What is wrong?'),
            options: [
              { text: q('Giờ phải là 5, vì kim ngắn chưa tới số 6', 'The hour must be 5, because the short hand has not reached 6'), correct: true, feedback: q('Đúng! Kim ngắn chưa tới số 6 thì giờ vẫn là 5. Lúc đó là 5 giờ 30 phút.', 'Yes! If the short hand has not reached 6, the hour is still 5. The time is 5:30.') },
              { text: q('Phút phải là 6, vì kim dài đang chỉ số 6', 'The minutes must be 6, because the long hand is on 6'), feedback: q('Kim dài chỉ số 6 là 6 × 5 = 30 phút. Nam đọc phút đúng rồi.', 'The long hand on 6 is 6 × 5 = 30 minutes. Nam read the minutes correctly.') },
              { text: q('Nam đọc đúng, vì kim ngắn đã gần tới số 6 rồi', 'Nam is right, because the short hand is already near 6'), feedback: q('Kim ngắn phải tới hoặc qua số 6 thì mới là 6 giờ. Ở đây kim ngắn chưa tới.', 'The short hand must reach or pass 6 for it to be 6 o’clock. Here it has not reached it yet.') }
            ],
            explain: q('Muốn đọc giờ, con lấy số mà kim ngắn vừa đi qua.', 'To read the hour, take the number the short hand just passed.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Lúc 3 giờ đúng, con kéo kim dài quay đúng một vòng. Kim ngắn sẽ ở đâu?', 'At exactly 3 o’clock you turn the long hand exactly once round. Where will the short hand be?'),
            options: [
              { text: q('Nhích sang đúng số 4 vì đã qua 1 giờ', 'It moves to 4 because 1 hour passed'), correct: true, feedback: q('Đúng! Kim dài đi một vòng là 60 phút, tức là 1 giờ. Kim ngắn nhích sang số kế tiếp.', 'Yes! One turn of the long hand is 60 minutes, which is 1 hour. The short hand moves to the next number.') },
              { text: q('Quay hết một vòng rồi về lại số 3', 'It goes all the way round back to 3'), feedback: q('Kim ngắn phải mất 12 giờ mới quay hết một vòng. Trong 1 giờ, kim ngắn chỉ đi một số.', 'The short hand takes 12 hours to go all the way round. In 1 hour it moves just one number.') },
              { text: q('Đứng yên ở số 3 vì chưa đủ 1 giờ', 'It stays on 3, as 1 hour is not up'), feedback: q('Một vòng kim dài chính là đủ 1 giờ. Ở bài khám phá, kim ngắn luôn trượt theo kim dài.', 'One turn of the long hand is a full hour. In the lab the short hand always slides along with the long hand.') }
            ],
            explain: q('Kim dài đi 1 vòng thì kim ngắn đi 1 số.', 'One turn of the long hand moves the short hand one number.') },

          { id: 'p-order', type: 'order', kind: 'real-world',
            prompt: q('Con hãy xếp các việc trong một ngày, từ sớm đến muộn.', 'Put these jobs in the order they happen in a day, earliest first:'),
            items: [
              { text: q('Thức dậy lúc 6 giờ 30 phút sáng', 'Wake up at 6:30 in the morning') },
              { text: q('Ăn cơm trưa lúc 11 giờ 30 phút', 'Lunch at 11:30') },
              { text: q('Vào học buổi chiều lúc 2 giờ chiều', 'Afternoon class starts at 2 p.m.') },
              { text: q('Tan học lúc 16 giờ 30 phút', 'School ends at 16:30') },
              { text: q('Đi ngủ lúc 9 giờ tối', 'Go to bed at 9 p.m.') }
            ],
            wrongFeedback: q('Con hãy đổi mọi giờ sang kiểu 24 giờ. 2 giờ chiều là 14 giờ, 9 giờ tối là 21 giờ. Rồi xếp từ số bé đến số lớn.', 'Change every time to the 24-hour style. 2 p.m. is 14, 9 p.m. is 21. Then order from the smallest number to the biggest.'),
            explain: q('6:30, 11:30, 14:00, 16:30, 21:00. Đổi sang kiểu 24 giờ thì so sánh dễ hơn.', '6:30, 11:30, 14:00, 16:30, 21:00. The 24-hour style makes comparing easy.') },

          { id: 'p-cal', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 446\" role=\"img\" aria-label=\"Sơ đồ nối phép chia cho 7 với tính thứ trong tuần trên lịch\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Chia có dư</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: Remainder division</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">10 : 7 = 1 (dư 3)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">10 : 7 = 1 (remainder 3)</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">1 tuần lặp lại đúng thứ cũ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">1 week returns to same day</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Tờ lịch (7 ngày/tuần)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Calendar (7 days/week)</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">Thứ Hai + 3 ngày</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"359\" font-size=\"19\">Monday + 3 days</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"391\" font-size=\"22\">Đếm thêm 3 ngày từ Thứ Hai</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"414\" font-size=\"18\">Count 3 days after Monday</text></g></svg>", alt: {"vi":"Mỗi tuần có 7 ngày nên lấy 10 chia 7 dư 3 rồi đếm thêm 3 ngày từ Thứ Hai.","en":"Each week has 7 days, so divide 10 by 7 (remainder 3) and count 3 days on from Monday."} },
            prompt: q('Hôm nay là Thứ Hai. 10 ngày nữa là thứ mấy?', 'Today is Monday. What day will it be in 10 days?'),
            options: [
              { text: q('Thứ Năm, vì 10 là 1 tuần dư 3 ngày', 'Thursday, because 10 is 1 week and 3 days'), correct: true, feedback: q('Đúng! 10 : 7 = 1 dư 3. Thứ Hai đi thêm 3 ngày là Thứ Năm.', 'Yes! 10 ÷ 7 = 1 remainder 3. Three days after Monday is Thursday.') },
              { text: q('Thứ Tư, vì đếm cả hôm nay là ngày 1', 'Wednesday, because today counts as day 1'), feedback: q('Hôm nay không tính. Ngày mai mới là 1 ngày nữa. Con đếm lại 3 ngày từ Thứ Hai nhé.', 'Do not count today. Tomorrow is day 1. Count 3 days forward from Monday again.') },
              { text: q('Thứ Hai, vì một tuần quay về thứ cũ', 'Monday, because a week comes back to the same day'), feedback: q('7 ngày thì quay về Thứ Hai. Nhưng 10 ngày còn dư 3 ngày nữa.', 'After 7 days it is Monday again. But 10 days has 3 days left over.') }
            ],
            explain: q('Muốn biết N ngày nữa là thứ mấy, chia N cho 7 rồi đếm thêm số dư.', 'N days later: divide N by 7, then move on by the remainder.') },

          { id: 'p-dur', type: 'numeric', kind: 'compute',
            prompt: q('Phim bắt đầu lúc 8 giờ 10 phút và hết lúc 8 giờ 55 phút. Phim dài bao nhiêu phút?', 'A film starts at 8:10 and ends at 8:55. How many minutes long is it?'),
            answer: 45, tolerance: 0, unit: q('phút', 'minutes'),
            commonErrors: [
              { value: 65, feedback: q('65 là 10 + 55. Ta không cộng hai lúc lại, mà đếm kim dài đi từ phút 10 đến phút 55.', '65 is 10 + 55. We do not add the two times. We count the long hand from minute 10 to minute 55.') },
              { value: 55, feedback: q('55 chỉ là phút lúc hết phim. Con còn phải trừ 10 phút đầu: 55 − 10.', '55 is only the minutes at the end. We must take away the first 10: 55 − 10.') }
            ],
            wrongFeedback: q('Con nhảy theo mốc nhé. Từ 10 lên 30 là bao nhiêu phút? Từ 30 lên 55 là bao nhiêu phút? Rồi cộng lại.', 'Jump: how many minutes from 10 up to 30? From 30 up to 55? Add them.'),
            explain: q('20 + 25 = 45 phút. Hoặc 55 − 10 = 45.', '20 + 25 = 45 minutes. Or 55 − 10 = 45.') },

          { id: 'm3-clk-whatif-start', type: 'mcq', kind: 'what-if',
            prompt: q('Phim hết lúc 8 giờ 55 phút, nhưng bắt đầu muộn hơn 5 phút: lúc 8 giờ 15. Phim dài mấy phút?', 'The film still ends at 8:55, but starts 5 minutes later at 8:15. How many minutes long is it?'),
            figure: { svg: picStartLater, alt: q('Tia số thời gian mỗi vạch 5 phút từ 8:10 đến 8:55, đánh dấu giờ bắt đầu dời từ 8:10 sang 8:15 và khoảng đến 8:55 ghi dấu hỏi.', 'Timeline in 5-minute steps from 8:10 to 8:55 showing start moved to 8:15 and question mark to 8:55.') },
            options: [
              { text: q('40 phút', '40 minutes'), correct: true, feedback: q('Đúng rồi. Bắt đầu muộn hơn 5 phút nên phim ngắn đi 5 phút: 45 − 5 = 40 phút.', 'Right. Starting 5 minutes later makes the film 5 minutes shorter: 45 − 5 = 40 minutes.') },
              { text: q('50 phút', '50 minutes'), feedback: q('Chưa đúng. Bắt đầu muộn hơn thì khoảng thời gian ngắn đi, không cộng thêm 5 phút.', 'Not yet. Starting later makes the time shorter, so do not add 5 minutes.') },
              { text: q('45 phút', '45 minutes'), feedback: q('Chưa đúng. 45 phút là lúc phim bắt đầu từ 8 giờ 10 phút. Giờ đã dời lên 8 giờ 15 phút.', 'Not yet. 45 minutes was when the film started at 8:10. Now it starts at 8:15.') }
            ],
            explain: q('Trên tia số mỗi vạch 5 phút, từ 8 giờ 15 phút đến 8 giờ 55 phút có 8 bước 5 phút, tức 55 − 15 = 40 phút.', 'On a 5-minute timeline, from 8:15 to 8:55 is 8 jumps of 5 minutes, or 55 − 15 = 40 minutes.') },

          { id: 'p-month', type: 'classify', kind: 'real-world',
            prompt: q('Mỗi tháng có bao nhiêu ngày? Xếp tháng vào đúng nhóm.', 'How many days does each month have? Put each month in the right group.'),
            buckets: [
              { id: 'd31', label: q('Có 31 ngày', 'Has 31 days') },
              { id: 'd30', label: q('Có 30 ngày', 'Has 30 days') },
              { id: 'feb', label: q('Có 28 hoặc 29 ngày', 'Has 28 or 29 days') }
            ],
            items: [
              { text: q('Tháng 1', 'January'), bucket: 'd31', feedback: q('Tháng 1 có 31 ngày.', 'January has 31 days.') },
              { text: q('Tháng 2', 'February'), bucket: 'feb', feedback: q('Tháng 2 ngắn nhất, có 28 ngày. Năm nhuận thì có 29 ngày.', 'February is the shortest: 28 days, or 29 in a leap year.') },
              { text: q('Tháng 4', 'April'), bucket: 'd30', feedback: q('Tháng 4 có 30 ngày.', 'April has 30 days.') },
              { text: q('Tháng 7', 'July'), bucket: 'd31', feedback: q('Tháng 7 có 31 ngày.', 'July has 31 days.') },
              { text: q('Tháng 9', 'September'), bucket: 'd30', feedback: q('Tháng 9 có 30 ngày.', 'September has 30 days.') },
              { text: q('Tháng 11', 'November'), bucket: 'd30', feedback: q('Tháng 11 có 30 ngày.', 'November has 30 days.') },
              { text: q('Tháng 12', 'December'), bucket: 'd31', feedback: q('Tháng 12 có 31 ngày.', 'December has 31 days.') }
            ],
            explain: q('Tháng 4, 6, 9, 11 có 30 ngày. Tháng 2 có 28 hoặc 29 ngày. Các tháng còn lại có 31 ngày.', 'Months 4, 6, 9 and 11 have 30 days. February has 28 or 29. The other months have 31.') }
        ]
      },

      apply: {
        intro: q('Đồng hồ và lịch giúp con biết giờ học, giờ chơi, giờ xem phim. Mỗi lần hỏi: **kim nào chỉ gì, có qua giờ tròn không?**', 'Clocks and calendars help with school time, play time and film time. Each time ask: **which hand shows what, and do we pass the hour?**'),
        figure: { svg: figJump,
          alt: q('Đường thời gian từ 7 giờ 15 đến 7 giờ 45. Nhảy 15 phút đến 7 giờ 30, rồi nhảy 15 phút đến 7 giờ 45. Tổng 30 phút.', 'A timeline from 7:15 to 7:45. Jump 15 minutes to 7:30, then 15 minutes to 7:45. Total 30 minutes.'),
          caption: q('Nhảy theo mốc để tính bao lâu.', 'Jump by landmarks to find how long.') },
        questions: [
          { id: 'a-school', type: 'numeric', kind: 'real-world',
            prompt: q('Con ra khỏi nhà lúc 6 giờ 45 phút. Con đến trường lúc 7 giờ 10 phút. Con đi mất bao nhiêu phút?', 'You leave home at 6:45. You reach school at 7:10. How many minutes does the trip take?'),
            answer: 25, tolerance: 0, unit: q('phút', 'minutes'),
            commonErrors: [
              { value: 55, feedback: q('55 là 45 + 10. Ta không cộng hai số phút. Kim dài đi từ 45 lên 60, rồi thêm 10.', '55 is 45 + 10. We do not add the two minute numbers. The long hand goes from 45 up to 60, then 10 more.') },
              { value: 35, feedback: q('35 là 45 − 10. Nhưng kim dài đã qua số 12. Từ 45 lên 60 là 15 phút, rồi thêm 10 phút nữa.', '35 is 45 − 10. But the long hand passed 12: from 45 up to 60 is 15 minutes, then 10 more.') }
            ],
            wrongFeedback: q('Con nhảy theo mốc nhé. Từ 6 giờ 45 lên 7 giờ là mấy phút? Từ 7 giờ lên 7 giờ 10 là mấy phút? Rồi cộng lại.', 'Jump: how many minutes from 6:45 up to 7:00? From 7:00 up to 7:10? Add them.'),
            explain: q('15 + 10 = 25 phút. Nếu qua mốc giờ, con nhảy lên giờ tròn trước.', '15 + 10 = 25 minutes. When you pass the hour, jump to the round hour first.') },

          { id: 'm3-clk-apply-art-timeline', type: 'mcq', kind: 'real-world',
            prompt: q('Lớp vẽ bắt đầu lúc 9 giờ 10 phút và kết thúc lúc 9 giờ 45 phút. Lớp vẽ dài mấy phút?', 'Art class starts at 9:10 and ends at 9:45. How many minutes long is art class?'),
            figure: { svg: picArt, alt: q('Tia số thời gian từ 9:10 đến 9:45 chia thành 7 bước nhảy 5 phút đánh dấu các mốc 9:10, 9:20, 9:30, 9:45 kèm dấu hỏi tổng số phút.', 'Timeline from 9:10 to 9:45 in 7 jumps of 5 minutes marking 9:10, 9:20, 9:30, and 9:45 with a question mark for total minutes.') },
            options: [
              { text: q('35 phút', '35 minutes'), correct: true, feedback: q('Đúng rồi. Từ 9 giờ 10 phút đến 9 giờ 45 phút nhảy 7 bước 5 phút: 45 − 10 = 35 phút.', 'Right. From 9:10 to 9:45 is 7 jumps of 5 minutes: 45 − 10 = 35 minutes.') },
              { text: q('55 phút', '55 minutes'), feedback: q('Chưa đúng. 55 là 10 + 45. Con không cộng hai số phút, mà lấy lúc kết thúc trừ lúc bắt đầu.', 'Not yet. 55 is 10 + 45. Do not add the minutes; subtract the start from the end.') },
              { text: q('30 phút', '30 minutes'), feedback: q('Chưa đúng. Từ 10 lên 40 đã là 30 phút, còn thêm 5 phút nữa đến 45 phút.', 'Not yet. From 10 to 40 is already 30 minutes, plus 5 more minutes to 45.') }
            ],
            explain: q('Đếm trên tia số mỗi vạch 5 phút: từ 9 giờ 10 phút lên 9 giờ 30 phút là 20 phút, thêm 15 phút nữa là 35 phút.', 'Count on the 5-minute timeline: 9:10 to 9:30 is 20 minutes, plus 15 more minutes makes 35 minutes.') },

          { id: 'a-film', type: 'mcq', kind: 'real-world',
            prompt: q('Phim bắt đầu lúc 3 giờ chiều và chiếu 1 giờ 30 phút. Phim hết lúc mấy giờ?', 'A film starts at 3 p.m. and lasts 1 hour 30 minutes. When does it end?'),
            options: [
              { text: q('4 giờ 30 phút chiều, cộng 1 giờ 30 phút', '4:30 p.m., adding 1 hour and 30 min'), correct: true, feedback: q('Đúng! 3 giờ cộng 1 giờ là 4 giờ, cộng 30 phút là 4 giờ 30 phút chiều (16 giờ 30).', 'Yes! 3 o’clock plus 1 hour is 4 o’clock, plus 30 minutes is 4:30 p.m. (16:30).') },
              { text: q('3 giờ 30 phút chiều, chỉ thêm 30 phút thôi', '3:30 p.m., adding only 30 minutes more'), feedback: q('Phim chiếu 1 giờ 30 phút, không phải 30 phút. Phải cộng cả 1 giờ.', 'The film lasts 1 hour 30 minutes, not 30 minutes. The whole 1 hour must be added too.') },
              { text: q('4 giờ 30 phút sáng, vì cộng thêm giờ', '4:30 a.m., because hours were added'), feedback: q('Phim bắt đầu buổi chiều thì hết cũng buổi chiều (16 giờ 30). Giờ không quay về buổi sáng.', 'A film that starts in the afternoon ends in the afternoon (16:30). The time does not go back to morning.') }
            ],
            explain: q('Cộng giờ trước, rồi cộng phút. Buổi chiều vẫn là buổi chiều.', 'Add the hours first, then the minutes. Afternoon stays afternoon.') },

          { id: 'a-24h', type: 'mcq', kind: 'real-world',
            prompt: q('Bảng giờ xe buýt ghi 14 giờ 20 phút. Đó là mấy giờ?', 'The bus timetable says 14:20. What time is that?'),
            options: [
              { text: q('2 giờ 20 phút chiều, vì 14 − 12 = 2', '2:20 p.m., because 14 − 12 = 2'), correct: true, feedback: q('Đúng! Buổi chiều ta cộng 12, nên muốn đổi lại thì trừ 12. Vậy 14 − 12 = 2.', 'Yes! In the afternoon we add 12, so to go back we take away 12: 14 − 12 = 2.') },
              { text: q('4 giờ 20 phút chiều, vì 14 − 10 = 4', '4:20 p.m., because 14 − 10 = 4'), feedback: q('Ta trừ 12, không trừ 10. Một ngày có 24 giờ, là hai lần 12.', 'We take away 12, not 10. A day has 24 hours, which is two times 12.') },
              { text: q('1 giờ 20 phút chiều, vì 14 − 13 = 1', '1:20 p.m., because 14 − 13 = 1'), feedback: q('13 giờ mới là 1 giờ chiều. Con lấy 14 trừ 12 để tìm giờ buổi chiều nhé.', '13:00 is 1 pm. Subtract 12 from 14 to find the afternoon hour.') }
            ],
            explain: q('Giờ lớn hơn 12 thì con trừ 12 để đọc trên đồng hồ kim.', 'For hours above 12: take away 12 to read it on an analogue clock.') },

          { id: 'a-feb', type: 'mcq', kind: 'connect',
            prompt: q('Ngày 1 tháng 2 là Thứ Hai. Năm đó tháng 2 có 28 ngày. Ngày 1 tháng 3 là thứ mấy?', 'February 1 is a Monday. That year February has 28 days. What day is March 1?'),
            options: [
              { text: q('Thứ Hai, vì 28 ngày chia hết cho 7', 'Monday, because 28 divides by 7 evenly'), correct: true, feedback: q('Đúng! 28 : 7 = 4, không dư. Đúng 4 tuần nên quay về Thứ Hai.', 'Yes! 28 ÷ 7 = 4 with nothing left. Exactly 4 weeks, so it is Monday again.') },
              { text: q('Thứ Ba, vì sang tháng thì thêm 1 thứ', 'Tuesday, because a new month adds one'), feedback: q('Sang tháng mới không tự thêm 1 thứ. Đếm ngày: 28 ngày là đủ 4 tuần.', 'A new month does not add a weekday by itself. Count days: 28 days is exactly 4 weeks.') },
              { text: q('Chủ nhật, vì tháng 2 hết ngày 28', 'Sunday, because the month ends at 28'), feedback: q('Ngày 28 tháng 2 đúng là Chủ nhật. Con tìm thứ của ngày kế tiếp sau Chủ nhật nhé.', '28 February is indeed Sunday. Find the day of the week right after Sunday.') }
            ],
            explain: q('Tháng có 28 ngày là đúng 4 tuần, nên ngày 1 tháng sau cùng thứ với ngày 1 tháng này.', 'A 28-day month is exactly 4 weeks, so the 1st of next month is the same weekday as the 1st of this month.') }
        ],
        mission: q('Sáng mai, con ghi giờ thức dậy và giờ ra khỏi nhà đi học. Tính xem cách nhau mấy phút, rồi nhờ bố mẹ kiểm lại trên đồng hồ kim. Lúc nửa giờ, nhìn kim ngắn: nó nằm giữa hai số nào?', 'Tomorrow morning, write down when you wake up and when you leave for school. Work out how many minutes that is, then ask a parent to check on a real clock with hands. At half past, look at the short hand: which two numbers is it between?')
      },

      review: {
        cards: [
          { id: 'hands', front: q('Kim nào chỉ giờ, kim nào chỉ phút?', 'Which hand shows hours and which shows minutes?'),
            back: q('Kim ngắn chỉ giờ. Kim dài chỉ phút.', 'The short hand shows hours. The long hand shows minutes.') },
          { id: 'five', front: q('Vì sao mỗi số trên đồng hồ cách nhau 5 phút?', 'Why is each number on the clock 5 minutes apart?'),
            back: q('Một vòng là 60 phút. Chia cho 12 số, ta có 60 : 12 = 5. Mỗi vạch nhỏ là 1 phút.', 'One turn is 60 minutes, split by 12 numbers: 60 ÷ 12 = 5. Each small tick is 1 minute.') },
          { id: 'myth-five', front: q('Kim dài chỉ số 5 là mấy phút?', 'The long hand points to 5. How many minutes?'),
            back: q('25 phút, vì 5 × 5 = 25. Mỗi số là 5 phút, không phải 1 phút.', '25 minutes, because 5 × 5 = 25. Each number is 5 minutes, not 1 minute.') },
          { id: 'hour-hand', front: q('Lúc 6 giờ 30, kim ngắn nằm ở đâu? Vì sao?', 'At 6:30, where is the short hand? Why?'),
            back: q('Giữa số 6 và số 7. Kim dài đi nửa vòng thì kim ngắn đi nửa quãng.', 'Between 6 and 7. When the long hand goes half way round, the short hand goes half way too.'),
            figure: { svg: clockFig(6 * 60 + 30), alt: q('Đồng hồ chỉ 6 giờ 30 phút: kim ngắn nằm giữa số 6 và số 7, kim dài chỉ số 6.', 'A clock showing 6:30: the short hand is between 6 and 7, the long hand is on 6.') } },
          { id: 'pm', front: q('2 giờ chiều là mấy giờ kiểu 24 giờ? Vì sao?', 'What is 2 p.m. in the 24-hour style? Why?'),
            back: q('14 giờ. Một ngày có 24 giờ, nên buổi chiều và tối ta cộng 12.', '14. A day has 24 hours, so in the afternoon and evening we add 12.') },
          { id: 'jump', front: q('Làm sao tính từ 7 giờ 15 đến 7 giờ 45?', 'How do you work out 7:15 to 7:45?'),
            back: q('Con nhảy theo mốc. Từ 15 lên 30 là 15 phút, từ 30 lên 45 là 15 phút. Tổng cộng là 30 phút.', 'Jump: 15 up to 30 is 15 minutes, 30 up to 45 is 15 minutes. Total 30 minutes.'),
            figure: { svg: figJump, alt: q('Đường thời gian: nhảy 15 phút rồi 15 phút, tổng 30 phút.', 'A timeline: jump 15 minutes then 15 minutes, 30 minutes in all.') } },
          { id: 'week', front: q('Hôm nay Thứ Hai. 10 ngày nữa là thứ mấy? Con tính thế nào?', 'Today is Monday. What day in 10 days? How?'),
            back: q('10 : 7 = 1 dư 3. Thứ Hai đi thêm 3 ngày là Thứ Năm.', '10 ÷ 7 = 1 remainder 3. Three days after Monday is Thursday.') },
          { id: 'month', front: q('Tháng nào có 30 ngày? Tháng nào 31 ngày? Tháng 2 thì sao?', 'Which months have 30 days? Which 31? What about February?'),
            back: q('Tháng 4, 6, 9, 11 có 30 ngày. Tháng 1, 3, 5, 7, 8, 10, 12 có 31 ngày. Tháng 2 có 28 hoặc 29 ngày.', 'Months 4, 6, 9, 11 have 30 days. Months 1, 3, 5, 7, 8, 10, 12 have 31. February has 28 or 29.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m3-clock", {
 "hook": {
  "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><circle cx=\"138\" cy=\"110\" r=\"76\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"3\"/><path d=\"M174,49L176,45M199,75L203,73M209,110L213,110M199,146L203,148M174,171L176,175M138,181L138,185M103,171L101,175M77,146L73,148M67,110L63,110M77,75L73,73M102,49L100,45M138,39L138,35\" stroke=\"#475569\" stroke-width=\"2\"/><g text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\"><text x=\"169\" y=\"62\">1</text><text x=\"191\" y=\"85\">2</text><text x=\"199\" y=\"115\">3</text><text x=\"191\" y=\"146\">4</text><text x=\"169\" y=\"168\">5</text><text x=\"138\" y=\"176\">6</text><text x=\"108\" y=\"168\">7</text><text x=\"85\" y=\"146\">8</text><text x=\"77\" y=\"115\">9</text><text x=\"85\" y=\"85\">10</text><text x=\"107\" y=\"62\">11</text><text x=\"138\" y=\"54\">12</text></g><line x1=\"138\" y1=\"110\" x2=\"129\" y2=\"143\" stroke=\"#2563eb\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"138\" y1=\"110\" x2=\"138\" y2=\"162\" stroke=\"#ea580c\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"138\" cy=\"110\" r=\"4.5\" fill=\"#1e293b\"/><circle cx=\"292\" cy=\"112\" r=\"24\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"284.32\" cy=\"110\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"299.68\" cy=\"110\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M287,117 Q292,122 297,117\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M270.4,150 Q292,134 313.6,150 Z\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"352\" cy=\"54\" r=\"22\" fill=\"#ea580c\"/><text x=\"352\" y=\"62\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
  "alt": {
   "vi": "Đồng hồ tường chỉ 6 giờ 30 phút và bạn nhỏ thức dậy",
   "en": "Wall clock showing 6:30 beside a waking child"
  }
 },
 "figures": {
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><circle cx=\"120\" cy=\"110\" r=\"74\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"3\"/><path d=\"M155,50L157,47M180,76L183,74M189,110L193,110M180,145L183,147M155,170L157,173M120,179L120,183M86,170L84,173M60,145L57,147M51,110L47,110M60,76L57,74M85,50L83,47M120,41L120,37\" stroke=\"#475569\" stroke-width=\"2\"/><g text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\"><text x=\"150\" y=\"64\">1</text><text x=\"171\" y=\"86\">2</text><text x=\"179\" y=\"115\">3</text><text x=\"171\" y=\"145\">4</text><text x=\"150\" y=\"166\">5</text><text x=\"120\" y=\"174\">6</text><text x=\"91\" y=\"166\">7</text><text x=\"69\" y=\"145\">8</text><text x=\"61\" y=\"115\">9</text><text x=\"69\" y=\"86\">10</text><text x=\"90\" y=\"64\">11</text><text x=\"120\" y=\"56\">12</text></g><line x1=\"120\" y1=\"110\" x2=\"129\" y2=\"142\" stroke=\"#2563eb\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"120\" y1=\"110\" x2=\"120\" y2=\"160\" stroke=\"#ea580c\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"120\" cy=\"110\" r=\"4.5\" fill=\"#1e293b\"/><rect x=\"224\" y=\"56\" width=\"150\" height=\"78\" rx=\"14\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"299\" y=\"102\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#dc2626\">6:30 ?</text><circle cx=\"356\" cy=\"46\" r=\"18\" fill=\"#ea580c\"/><text x=\"356\" y=\"53\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Đồng hồ chỉ 5 giờ 30 phút và bong bóng lời Nam 6:30?",
    "en": "Clock showing 5:30 with Nam speech bubble 6:30?"
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"110\" r=\"82\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"3\"/><text x=\"200\" y=\"48\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">12</text><text x=\"266\" y=\"116\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">3</text><text x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">6</text><text x=\"134\" y=\"116\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">9</text><path d=\"M206,54 A56,56 0 1,1 182,57\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.5\"/><polygon points=\"188,54 176,54 182,64\" fill=\"#2563eb\"/><line x1=\"200\" y1=\"110\" x2=\"244\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"110\" x2=\"200\" y2=\"58\" stroke=\"#2563eb\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"200\" cy=\"110\" r=\"5\" fill=\"#1e293b\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"336\" y=\"98\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">+ 60 phút</text><text class=\"en\" x=\"336\" y=\"118\" text-anchor=\"middle\" font-size=\"18\" fill=\"#2563eb\">+ 60 min</text></g></svg>",
   "alt": {
    "vi": "Đồng hồ 3 giờ và mũi tên kim dài quay 1 vòng",
    "en": "Clock at 3:00 with arrow showing 1 full minute-hand turn"
   }
  },
  "p-dur": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0fdf4\"/><circle cx=\"90\" cy=\"106\" r=\"62\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"3\"/><path d=\"M119,57L121,53M139,78L143,76M147,106L151,106M139,135L143,137M119,155L121,159M90,163L90,167M62,155L60,159M41,135L37,137M33,106L29,106M41,78L37,76M61,57L59,53M90,49L90,45\" stroke=\"#475569\" stroke-width=\"2\"/><g text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\"><text x=\"114\" y=\"70\">1</text><text x=\"131\" y=\"88\">2</text><text x=\"137\" y=\"111\">3</text><text x=\"131\" y=\"135\">4</text><text x=\"114\" y=\"152\">5</text><text x=\"90\" y=\"158\">6</text><text x=\"67\" y=\"152\">7</text><text x=\"49\" y=\"135\">8</text><text x=\"43\" y=\"111\">9</text><text x=\"49\" y=\"88\">10</text><text x=\"66\" y=\"70\">11</text><text x=\"90\" y=\"64\">12</text></g><line x1=\"90\" y1=\"106\" x2=\"65\" y2=\"118\" stroke=\"#2563eb\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"90\" y1=\"106\" x2=\"127\" y2=\"85\" stroke=\"#ea580c\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"90\" cy=\"106\" r=\"4.5\" fill=\"#1e293b\"/><circle cx=\"310\" cy=\"106\" r=\"62\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"3\"/><path d=\"M339,57L341,53M359,78L363,76M367,106L371,106M359,135L363,137M339,155L341,159M310,163L310,167M282,155L280,159M261,135L257,137M253,106L249,106M261,78L257,76M282,57L280,53M310,49L310,45\" stroke=\"#475569\" stroke-width=\"2\"/><g text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\"><text x=\"334\" y=\"70\">1</text><text x=\"351\" y=\"88\">2</text><text x=\"357\" y=\"111\">3</text><text x=\"351\" y=\"135\">4</text><text x=\"334\" y=\"152\">5</text><text x=\"310\" y=\"158\">6</text><text x=\"287\" y=\"152\">7</text><text x=\"269\" y=\"135\">8</text><text x=\"263\" y=\"111\">9</text><text x=\"269\" y=\"88\">10</text><text x=\"287\" y=\"70\">11</text><text x=\"310\" y=\"64\">12</text></g><line x1=\"310\" y1=\"106\" x2=\"282\" y2=\"107\" stroke=\"#2563eb\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"310\" y1=\"106\" x2=\"289\" y2=\"69\" stroke=\"#ea580c\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"310\" cy=\"106\" r=\"4.5\" fill=\"#1e293b\"/><line x1=\"162\" y1=\"106\" x2=\"230\" y2=\"106\" stroke=\"#16a34a\" stroke-width=\"3.5\"/><polygon points=\"238,106 230,109.6 230,102.4\" fill=\"#16a34a\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"68\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">? phút</text><text class=\"en\" x=\"200\" y=\"89\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">? min</text></g><text x=\"90\" y=\"198\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">8:10</text><text x=\"310\" y=\"198\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">8:55</text></svg>",
   "alt": {
    "vi": "Hai đồng hồ 8:10 và 8:55 nối mũi tên hỏi số phút",
    "en": "Two clocks 8:10 and 8:55 with arrow asking minutes"
   }
  },
  "a-school": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"28\" y1=\"152\" x2=\"372\" y2=\"152\" stroke=\"#334155\" stroke-width=\"3\"/><circle cx=\"48\" cy=\"152\" r=\"6\" fill=\"#2563eb\"/><text x=\"48\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">6:45</text><circle cx=\"196\" cy=\"152\" r=\"6\" fill=\"#2563eb\"/><text x=\"196\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">7:00</text><circle cx=\"348\" cy=\"152\" r=\"6\" fill=\"#ea580c\"/><text x=\"348\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">7:10</text><path d=\"M48,140 Q122,94 196,140\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"122\" y=\"88\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">+15 phút</text><text class=\"en\" x=\"122\" y=\"111\" text-anchor=\"middle\" font-size=\"18\" fill=\"#2563eb\">+15 min</text></g><path d=\"M196,140 Q272,94 348,140\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"272\" y=\"88\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">+10 phút</text><text class=\"en\" x=\"272\" y=\"111\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">+10 min</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"34\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tổng: ? phút</text><text class=\"en\" x=\"200\" y=\"56\" text-anchor=\"middle\" font-size=\"17\" fill=\"#1e293b\">Total: ? min</text></g></svg>",
   "alt": {
    "vi": "Đường thời gian từ 6:45 qua 7:00 đến 7:10",
    "en": "Timeline from 6:45 through 7:00 to 7:10"
   }
  },
  "a-film": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"30\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">+ 1 giờ 30 phút</text><text class=\"en\" x=\"200\" y=\"53\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">+ 1 hour 30 minutes</text></g><circle cx=\"80\" cy=\"122\" r=\"54\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"3\"/><text x=\"80\" y=\"86\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">12</text><text x=\"118\" y=\"130\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">3</text><text x=\"80\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">6</text><text x=\"42\" y=\"130\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">9</text><line x1=\"80\" y1=\"122\" x2=\"106\" y2=\"122\" stroke=\"#2563eb\" stroke-width=\"5.5\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"122\" x2=\"80\" y2=\"88\" stroke=\"#ea580c\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"80\" cy=\"122\" r=\"4.5\" fill=\"#1e293b\"/><text x=\"80\" y=\"204\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">15:00</text><line x1=\"146\" y1=\"122\" x2=\"244\" y2=\"122\" stroke=\"#ea580c\" stroke-width=\"4\"/><polygon points=\"254,122 242,116 242,128\" fill=\"#ea580c\"/><circle cx=\"320\" cy=\"122\" r=\"54\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"3\" stroke-dasharray=\"6,4\"/><circle cx=\"320\" cy=\"122\" r=\"24\" fill=\"#ea580c\"/><text x=\"320\" y=\"131\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#ffffff\">?</text></svg>",
   "alt": {
    "vi": "Đồng hồ 15:00 cộng 1 giờ 30 phút sang đồng hồ dấu hỏi",
    "en": "Clock 15:00 plus 1h 30m to question clock"
   }
  }
 },
 "prompts": {
  "p-error": "Nhìn đồng hồ. Nam đọc 6 giờ 30 phút. Nam sai ở đâu?"
 },
 "optionPics": {
  "p-whatif": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"100\" cy=\"70\" r=\"56\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"3\"/><path d=\"M126,26L128,22M144,45L148,43M151,70L155,70M144,96L148,98M126,114L128,118M100,121L100,125M75,114L73,118M56,96L52,98M49,70L45,70M56,44L52,42M74,26L72,22M100,19L100,15\" stroke=\"#475569\" stroke-width=\"2\"/><g text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e293b\"><text x=\"121\" y=\"39\">1</text><text x=\"136\" y=\"55\">2</text><text x=\"141\" y=\"75\">3</text><text x=\"136\" y=\"96\">4</text><text x=\"121\" y=\"111\">5</text><text x=\"100\" y=\"116\">6</text><text x=\"80\" y=\"111\">7</text><text x=\"64\" y=\"96\">8</text><text x=\"59\" y=\"75\">9</text><text x=\"64\" y=\"55\">10</text><text x=\"79\" y=\"39\">11</text><text x=\"100\" y=\"34\">12</text></g><line x1=\"100\" y1=\"70\" x2=\"122\" y2=\"83\" stroke=\"#1e293b\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"100\" y1=\"70\" x2=\"100\" y2=\"32\" stroke=\"#1e293b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"100\" cy=\"70\" r=\"4.5\" fill=\"#1e293b\"/></svg>",
    "alt": {
     "vi": "Đồng hồ chỉ đúng 4 giờ",
     "en": "Clock showing 4:00"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"100\" cy=\"70\" r=\"56\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"3\"/><path d=\"M126,26L128,22M144,45L148,43M151,70L155,70M144,96L148,98M126,114L128,118M100,121L100,125M75,114L73,118M56,96L52,98M49,70L45,70M56,44L52,42M74,26L72,22M100,19L100,15\" stroke=\"#475569\" stroke-width=\"2\"/><g text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e293b\"><text x=\"121\" y=\"39\">1</text><text x=\"136\" y=\"55\">2</text><text x=\"141\" y=\"75\">3</text><text x=\"136\" y=\"96\">4</text><text x=\"121\" y=\"111\">5</text><text x=\"100\" y=\"116\">6</text><text x=\"80\" y=\"111\">7</text><text x=\"64\" y=\"96\">8</text><text x=\"59\" y=\"75\">9</text><text x=\"64\" y=\"55\">10</text><text x=\"79\" y=\"39\">11</text><text x=\"100\" y=\"34\">12</text></g><line x1=\"100\" y1=\"70\" x2=\"125\" y2=\"70\" stroke=\"#1e293b\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"100\" y1=\"70\" x2=\"100\" y2=\"32\" stroke=\"#1e293b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"100\" cy=\"70\" r=\"4.5\" fill=\"#1e293b\"/></svg>",
    "alt": {
     "vi": "Đồng hồ chỉ đúng 3 giờ",
     "en": "Clock showing 3:00"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"100\" cy=\"70\" r=\"56\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"3\"/><path d=\"M126,26L128,22M144,45L148,43M151,70L155,70M144,96L148,98M126,114L128,118M100,121L100,125M75,114L73,118M56,96L52,98M49,70L45,70M56,44L52,42M74,26L72,22M100,19L100,15\" stroke=\"#475569\" stroke-width=\"2\"/><g text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#1e293b\"><text x=\"121\" y=\"39\">1</text><text x=\"136\" y=\"55\">2</text><text x=\"141\" y=\"75\">3</text><text x=\"136\" y=\"96\">4</text><text x=\"121\" y=\"111\">5</text><text x=\"100\" y=\"116\">6</text><text x=\"80\" y=\"111\">7</text><text x=\"64\" y=\"96\">8</text><text x=\"59\" y=\"75\">9</text><text x=\"64\" y=\"55\">10</text><text x=\"79\" y=\"39\">11</text><text x=\"100\" y=\"34\">12</text></g><line x1=\"100\" y1=\"70\" x2=\"124\" y2=\"77\" stroke=\"#1e293b\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"100\" y1=\"70\" x2=\"100\" y2=\"108\" stroke=\"#1e293b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"100\" cy=\"70\" r=\"4.5\" fill=\"#1e293b\"/></svg>",
    "alt": {
     "vi": "Đồng hồ chỉ 3 giờ 30 phút",
     "en": "Clock showing 3:30"
    }
   }
  ]
 },
 "cards": {
  "hands": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"110\" r=\"78\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"3\"/><text x=\"200\" y=\"54\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">12</text><text x=\"260\" y=\"118\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">3</text><text x=\"200\" y=\"178\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">6</text><text x=\"140\" y=\"118\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">9</text><circle cx=\"238\" cy=\"88\" r=\"3\" fill=\"#64748b\"/><circle cx=\"238\" cy=\"132\" r=\"3\" fill=\"#64748b\"/><line x1=\"200\" y1=\"110\" x2=\"245\" y2=\"84\" stroke=\"#ea580c\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"110\" x2=\"231\" y2=\"132\" stroke=\"#2563eb\" stroke-width=\"6.5\" stroke-linecap=\"round\"/><circle cx=\"200\" cy=\"110\" r=\"5.5\" fill=\"#1e293b\"/><line x1=\"296\" y1=\"68\" x2=\"252\" y2=\"80\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><polygon points=\"246,82 255,84 253,76\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"342\" y=\"64\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Phút</text><text class=\"en\" x=\"342\" y=\"86\" text-anchor=\"middle\" font-size=\"17\" fill=\"#ea580c\">Minute</text></g><line x1=\"296\" y1=\"154\" x2=\"238\" y2=\"136\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"232,134 240,141 242,133\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"342\" y=\"156\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">Giờ</text><text class=\"en\" x=\"342\" y=\"178\" text-anchor=\"middle\" font-size=\"17\" fill=\"#2563eb\">Hour</text></g><text x=\"58\" y=\"118\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">4:10</text></svg>",
   "alt": {
    "vi": "Đồng hồ 4:10 chỉ rõ kim ngắn Giờ và kim dài Phút",
    "en": "Clock at 4:10 labelling short Hour and long Minute hands"
   }
  },
  "five": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"110\" r=\"70\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"2.5\"/><text x=\"226\" y=\"71\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">1</text><text x=\"244\" y=\"40\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">5</text><text x=\"245\" y=\"90\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">2</text><text x=\"276\" y=\"72\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">10</text><text x=\"252\" y=\"116\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">3</text><text x=\"288\" y=\"116\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">15</text><text x=\"245\" y=\"142\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">4</text><text x=\"276\" y=\"160\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">20</text><text x=\"226\" y=\"161\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">5</text><text x=\"244\" y=\"192\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">25</text><text x=\"200\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">6</text><text x=\"200\" y=\"204\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">30</text><text x=\"174\" y=\"161\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">7</text><text x=\"156\" y=\"192\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">35</text><text x=\"155\" y=\"142\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">8</text><text x=\"124\" y=\"160\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">40</text><text x=\"148\" y=\"116\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">9</text><text x=\"112\" y=\"116\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">45</text><text x=\"155\" y=\"90\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">10</text><text x=\"124\" y=\"72\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">50</text><text x=\"174\" y=\"71\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">11</text><text x=\"156\" y=\"40\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">55</text><text x=\"200\" y=\"64\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">12</text><text x=\"200\" y=\"28\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">60</text><circle cx=\"200\" cy=\"110\" r=\"4\" fill=\"#1e293b\"/></svg>",
   "alt": {
    "vi": "Đồng hồ với vòng số đếm nhảy 5 phút bên ngoài",
    "en": "Clock with count-by-5 minute numbers outside"
   }
  },
  "pm": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"34\" width=\"174\" height=\"152\" rx=\"14\" fill=\"#fef9c3\" stroke=\"#ca8a04\" stroke-width=\"2\"/><text x=\"101\" y=\"92\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#854d0e\">14:00</text><g class=\"bi-svg\"><text class=\"vi\" x=\"101\" y=\"134\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#854d0e\">2 giờ chiều</text><text class=\"en\" x=\"101\" y=\"156\" text-anchor=\"middle\" font-size=\"18\" fill=\"#854d0e\">2 PM</text></g><rect x=\"212\" y=\"34\" width=\"174\" height=\"152\" rx=\"14\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"299\" y=\"92\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e40af\">14 − 12 = 2</text><g class=\"bi-svg\"><text class=\"vi\" x=\"299\" y=\"134\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">Chiều: trừ 12</text><text class=\"en\" x=\"299\" y=\"156\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">PM: minus 12</text></g></svg>",
   "alt": {
    "vi": "Đổi 2 giờ chiều thành 14:00 bằng cách cộng 12",
    "en": "Convert 2 PM to 14:00 by adding 12"
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Lúc 7 giờ 45 phút, kim ngắn gần số 8. Bình đọc 8 giờ 45 phút. Bình sai ở đâu?",
   "en": "At 7:45, the short hand is very close to 8. Binh reads it as 8:45. Is Binh right? Show Binh how to read it."
  },
  "points": [
   {
    "vi": "Bình đọc sai, lúc đó mới là 7 giờ 45 phút.",
    "en": "Binh is wrong; the time is 7:45."
   },
   {
    "vi": "Kim ngắn chưa chạm số 8 nên giờ vẫn là 7.",
    "en": "The short hand has not reached 8, so the hour is 7."
   },
   {
    "vi": "Kim dài ở số 9 là 45 phút (9 × 5 = 45).",
    "en": "The long hand at 9 means 45 minutes (9 x 5 = 45)."
   }
  ],
  "model": {
   "vi": "Bình đọc sai. Lúc đó là 7 giờ 45 phút. Kim ngắn chưa tới số 8 nên vẫn là 7 giờ. Kim dài chỉ số 9 là 45 phút.",
   "en": "Binh is wrong. The time is 7:45. The short hand has not reached 8 yet, so it is still 7. The long hand at 9 means 45 minutes."
  },
  "explain": {
   "vi": "Khi kim ngắn ở giữa hai số, con luôn đọc số nhỏ hơn trước khi kim chạm số tiếp theo.",
   "en": "When the short hand is between two numbers, always read the smaller hour until it reaches the next."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><circle cx=\"152\" cy=\"110\" r=\"76\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"3\"/><path d=\"M188,49L190,45M213,75L217,73M223,110L227,110M213,146L217,148M188,171L190,175M152,181L152,185M117,171L115,175M91,146L87,148M81,110L77,110M91,75L87,73M116,49L114,45M152,39L152,35\" stroke=\"#475569\" stroke-width=\"2\"/><g text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\"><text x=\"183\" y=\"62\">1</text><text x=\"205\" y=\"85\">2</text><text x=\"213\" y=\"115\">3</text><text x=\"205\" y=\"146\">4</text><text x=\"183\" y=\"168\">5</text><text x=\"152\" y=\"176\">6</text><text x=\"122\" y=\"168\">7</text><text x=\"99\" y=\"146\">8</text><text x=\"91\" y=\"115\">9</text><text x=\"99\" y=\"85\">10</text><text x=\"121\" y=\"62\">11</text><text x=\"152\" y=\"54\">12</text></g><line x1=\"152\" y1=\"110\" x2=\"125\" y2=\"131\" stroke=\"#2563eb\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"152\" y1=\"110\" x2=\"100\" y2=\"110\" stroke=\"#ea580c\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"152\" cy=\"110\" r=\"4.5\" fill=\"#1e293b\"/><circle cx=\"316\" cy=\"110\" r=\"28\" fill=\"#ea580c\"/><text x=\"316\" y=\"121\" text-anchor=\"middle\" font-size=\"35\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Đồng hồ chỉ 7 giờ 45 phút với dấu hỏi bên cạnh",
    "en": "Clock showing 7:45 with question mark"
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
