/* [Sonnet-C] s3-day-night - lesson for grade 3 (Nature & Society): why do we have day and night?
 * Short sentences, few words, many pictures. All text and drawings are original.
 * Scope guard: day/night = the Earth spinning on its axis. The year (orbit) is only named, to keep the two apart. No seasons.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', GREEN = '#15803d', ME = '#dc2626', FR = '#2563eb', AMBER = '#f59e0b', MUTED = '#64748b';

  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>';
  }
  function arrow(x1, y1, x2, y2, color, id, sw) {
    return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + color + '"/></marker></defs>' +
      '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (sw || 6) + '" stroke-linecap="round" marker-end="url(#' + id + ')"/>';
  }
  function sun(cx, cy, r) {
    var rays = '';
    for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; rays += '<line x1="' + (cx + Math.cos(a) * (r + 8)).toFixed(1) + '" y1="' + (cy + Math.sin(a) * (r + 8)).toFixed(1) + '" x2="' + (cx + Math.cos(a) * (r + 22)).toFixed(1) + '" y2="' + (cy + Math.sin(a) * (r + 22)).toFixed(1) + '" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>'; }
    return rays + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fbbf24" stroke="#f59e0b" stroke-width="4"/>';
  }
  /** Earth seen from above the North Pole, lit half on the left (Sun on the left). */
  function earth(cx, cy, r, plain) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#93c5fd"/>' + (plain ? '' :
      '<path d="M' + (cx + r * 0.2) + ',' + (cy - r * 0.1) + ' C' + (cx + r * 0.5) + ',' + (cy - r * 0.25) + ' ' + (cx + r * 0.78) + ',' + (cy - r * 0.1) + ' ' + (cx + r * 0.72) + ',' + (cy + r * 0.17) + ' C' + (cx + r * 0.66) + ',' + (cy + r * 0.4) + ' ' + (cx + r * 0.4) + ',' + (cy + r * 0.6) + ' ' + (cx + r * 0.22) + ',' + (cy + r * 0.42) + ' Z" fill="#86efac" stroke="#16a34a" stroke-width="3"/>' +
      '<path d="M' + (cx - r * 0.7) + ',' + (cy + r * 0.25) + ' C' + (cx - r * 0.5) + ',' + (cy + r * 0.1) + ' ' + (cx - r * 0.3) + ',' + (cy + r * 0.18) + ' ' + (cx - r * 0.26) + ',' + (cy + r * 0.4) + ' C' + (cx - r * 0.22) + ',' + (cy + r * 0.62) + ' ' + (cx - r * 0.44) + ',' + (cy + r * 0.74) + ' ' + (cx - r * 0.62) + ',' + (cy + r * 0.62) + ' Z" fill="#86efac" stroke="#16a34a" stroke-width="3"/>') +
      '<path d="M' + cx + ',' + (cy - r) + ' A' + r + ',' + r + ' 0 0 1 ' + cx + ',' + (cy + r) + ' Z" fill="rgba(15,23,42,0.58)"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#1e3a8a" stroke-width="4"/>';
  }
  /** A child on the rim at angle a (maths degrees). */
  function kidAt(cx, cy, r, a, color) {
    var rad = a * Math.PI / 180, x1 = cx + Math.cos(rad) * r, y1 = cy - Math.sin(rad) * r, x2 = cx + Math.cos(rad) * (r + 20), y2 = cy - Math.sin(rad) * (r + 20);
    return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + color + '" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="' + (cx + Math.cos(rad) * (r + 30)).toFixed(1) + '" cy="' + (cy - Math.sin(rad) * (r + 30)).toFixed(1) + '" r="11" fill="' + color + '" stroke="#fff" stroke-width="3"/>';
  }
  function searchUrl(q) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q); }

  /* Figure 1 (hook): you in the dark, a friend in the light */
  var figHook = '<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="300" fill="#f1f5f9"/>' +
    sun(86, 150, 40) + T(86, 232, 'Mặt Trời', 'Sun', { size: 22, weight: 800, fill: '#92400e' }) +
    arrow(150, 120, 260, 120, AMBER, 'fhk-a', 4) + arrow(150, 150, 260, 150, AMBER, 'fhk-b', 4) + arrow(150, 180, 260, 180, AMBER, 'fhk-c', 4) +
    earth(400, 150, 95) + kidAt(400, 150, 95, 180, FR) + kidAt(400, 150, 95, 0, ME) +
    T(222, 56, 'Bạn: ban ngày', 'Friend: day', { size: 22, weight: 800, fill: FR }) +
    T(548, 56, 'Con: ban đêm', 'You: night', { size: 22, weight: 800, fill: ME }) +
    T(400, 268, 'Nhìn từ phía trên cực Bắc (hình không đúng tỉ lệ)', 'Seen from above the North Pole (not to scale)', { size: 18, fill: MUTED }) +
    '</svg>';

  /* Figure 2 (why): torch and ball */
  var figBall = '<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="300" fill="#f1f5f9"/>' +
    '<rect x="40" y="128" width="96" height="44" rx="10" fill="#475569" stroke="#1e293b" stroke-width="3"/><path d="M136,118 L176,100 L176,200 L136,182 Z" fill="#fde047" stroke="#ca8a04" stroke-width="3" stroke-linejoin="round"/>' +
    arrow(190, 130, 290, 130, AMBER, 'fb-a', 5) + arrow(190, 150, 290, 150, AMBER, 'fb-b', 5) + arrow(190, 170, 290, 170, AMBER, 'fb-c', 5) +
    '<circle cx="420" cy="150" r="90" fill="#fde68a" stroke="#1e293b" stroke-width="4"/>' +
    '<path d="M420,60 A90,90 0 0 1 420,240 Z" fill="rgba(15,23,42,0.62)"/>' +
    '<circle cx="420" cy="150" r="90" fill="none" stroke="#1e293b" stroke-width="4"/>' +
    T(376, 154, 'NGÀY', 'DAY', { size: 22, weight: 800, fill: '#78350f' }) + T(466, 154, 'ĐÊM', 'NIGHT', { size: 22, weight: 800, fill: '#f8fafc' }) +
    T(112, 232, 'Đèn pin = Mặt Trời', 'Torch = Sun', { size: 20, weight: 800, fill: INK }) +
    T(420, 268, 'Quả bóng = Trái Đất', 'Ball = Earth', { size: 20, weight: 800, fill: INK }) +
    '</svg>';

  /* Figure 3 (why): why the Sun seems to rise in the east */
  var figSpin = '<svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="340" fill="#f1f5f9"/>' +
    sun(70, 175, 36) + arrow(130, 135, 240, 135, AMBER, 'fs-a', 4) + arrow(130, 175, 240, 175, AMBER, 'fs-b', 4) + arrow(130, 215, 240, 215, AMBER, 'fs-c', 4) +
    earth(360, 175, 95) +
    '<path d="' + KL.svg.arcPath(360, 175, 128, -48, 48) + '" fill="none" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round" marker-end="url(#fsr)"/>' +
    '<defs><marker id="fsr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + GREEN + '"/></marker></defs>' +
    kidAt(360, 175, 95, 90, ME) + kidAt(360, 175, 95, 270, '#7c3aed') +
    T(566, 160, 'Trái Đất quay', 'Earth turns', { size: 19, weight: 800, fill: GREEN }) +
    T(566, 202, 'tây sang đông', 'west to east', { size: 19, weight: 800, fill: GREEN }) +
    T(400, 56, 'Bình minh', 'Sunrise', { size: 20, weight: 800, fill: ME, anchor: 'start' }) +
    T(400, 306, 'Hoàng hôn', 'Sunset', { size: 20, weight: 800, fill: '#6d28d9', anchor: 'start' }) +
    '</svg>';

  /* ---------- Picture-first kit (SPEC §21): 400×220 cards. Top views: seen from above the North Pole, Sun on the LEFT,
   * lit half on the left, Earth turning counter-clockwise (west to east), as in the spin-earth widget. ---------- */
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function head(x, y, ang, color) {
    var hx = x - 14 * Math.cos(ang - 0.5), hy = y - 14 * Math.sin(ang - 0.5), kx = x - 14 * Math.cos(ang + 0.5), ky = y - 14 * Math.sin(ang + 0.5);
    return '<path d="M' + hx.toFixed(1) + ',' + hy.toFixed(1) + ' L' + x.toFixed(1) + ',' + y.toFixed(1) + ' L' + kx.toFixed(1) + ',' + ky.toFixed(1) + '" fill="none" stroke="' + color + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function arr(x1, y1, x2, y2, color) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (color || MUTED) + '" stroke-width="5" stroke-linecap="round"/>' + head(x2, y2, Math.atan2(y2 - y1, x2 - x1), color || MUTED);
  }
  /* counter-clockwise arc (maths degrees a0 < a1) with an arrowhead at a1 */
  function spinArc(cx, cy, r, a0, a1, color) {
    var p = KL.svg.polar(cx, cy, r, a1), a = a1 * Math.PI / 180;
    return '<path d="' + KL.svg.arcPath(cx, cy, r, a0, a1) + '" fill="none" stroke="' + color + '" stroke-width="5" stroke-linecap="round"/>' + head(p.x, p.y, Math.atan2(-Math.cos(a), -Math.sin(a)), color);
  }
  function rays(x1, x2, ys) { return ys.map(function (y) { return arr(x1, y, x2, y, AMBER); }).join(''); }
  /* globe seen from the side, North up, axis tilted; the front of the equator moves left to right (west to east) */
  function globe(cx, cy, r, dot) {
    var rx = r + 18, ry = Math.round(r * 0.26), g = 'rotate(23.5 ' + cx + ' ' + cy + ')';
    return '<g transform="' + g + '"><line x1="' + cx + '" y1="' + (cy - r - 28) + '" x2="' + cx + '" y2="' + (cy + r + 28) + '" stroke="#334155" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M' + (cx - rx) + ',' + cy + ' A' + rx + ',' + ry + ' 0 0 1 ' + (cx + rx) + ',' + cy + '" fill="none" stroke="' + GREEN + '" stroke-width="4" stroke-dasharray="6 6"/></g>' +
      earth(cx, cy, r) +
      '<g transform="' + g + '"><line x1="' + cx + '" y1="' + (cy - r) + '" x2="' + cx + '" y2="' + (cy + r) + '" stroke="#334155" stroke-width="2" stroke-dasharray="5 5"/>' +
      '<path d="M' + (cx - rx) + ',' + cy + ' A' + rx + ',' + ry + ' 0 0 0 ' + (cx + rx) + ',' + cy + '" fill="none" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M' + (cx + 22) + ',' + (cy + ry - 11) + ' L' + (cx + 38) + ',' + (cy + ry - 1) + ' L' + (cx + 22) + ',' + (cy + ry + 9) + '" fill="none" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
      (dot ? '<circle cx="' + cx + '" cy="' + (cy + ry) + '" r="10" fill="' + ME + '" stroke="#fff" stroke-width="3"/>' : '') + '</g>';
  }
  /* small Earth on its orbit at angle t (maths degrees) around a Sun at (sx, sy): dark half away from the Sun */
  function orbitEarth(sx, sy, rx, ry, t, r) {
    var a = t * Math.PI / 180, x = sx + rx * Math.cos(a), y = sy - ry * Math.sin(a), ang = Math.atan2(y - sy, x - sx) * 180 / Math.PI;
    return '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + ang.toFixed(1) + ')">' + earth(0, 0, r, true) + '</g>';
  }
  function kid(x, y) {
    return '<g stroke="' + INK + '" stroke-width="4" stroke-linecap="round" fill="none"><circle cx="' + x + '" cy="' + (y - 46) + '" r="9" fill="#fde68a"/><path d="M' + x + ',' + (y - 37) + ' V' + (y - 16) + ' M' + x + ',' + (y - 16) + ' L' + (x - 9) + ',' + y + ' M' + x + ',' + (y - 16) + ' L' + (x + 9) + ',' + y + ' M' + (x - 12) + ',' + (y - 30) + ' H' + (x + 12) + '"/></g>';
  }
  /* ground-level view: west on the left, east on the right */
  function horizon(sky, inner) {
    return '<path d="M16,0 H384 Q400,0 400,16 V140 H0 V16 Q0,0 16,0 Z" fill="' + sky + '"/>' + inner +
      '<path d="M0,140 H400 V204 Q400,220 384,220 H16 Q0,220 0,204 Z" fill="#bbf7d0"/><line x1="0" y1="140" x2="400" y2="140" stroke="' + GREEN + '" stroke-width="4"/>' + kid(200, 140) +
      T(66, 178, 'TÂY', 'WEST', { size: 22, weight: 800, fill: '#6d28d9' }) + T(334, 178, 'ĐÔNG', 'EAST', { size: 22, weight: 800, fill: ME });
  }
  var LB = function (c, s) { return { size: s || 20, weight: 800, fill: c || INK }; };

  /* why · chain 1: day and night */
  var picHalf = pic(sun(62, 80, 26) + rays(116, 186, [70, 110, 150]) + earth(276, 110, 74) + T(86, 182, 'một nửa sáng', 'half is lit', LB('#92400e', 22)));
  var picDayNight = pic(sun(46, 76, 20) + rays(84, 148, [76, 112]) + earth(240, 110, 82, true) +
    T(108, 172, 'NGÀY', 'DAY', LB('#92400e', 24)) + T(362, 116, 'ĐÊM', 'NIGHT', LB('#1e3a8a', 24)));
  var spinIn = sun(34, 110, 12) + globe(200, 110, 70) + T(290, 30, 'trục', 'axis', LB('#334155', 24)) + T(342, 104, '24 giờ', '24 hours', LB(GREEN, 24));
  var picSpin = pic(spinIn);
  var picPlace = pic(sun(36, 36, 14) + earth(200, 110, 62) + spinArc(200, 110, 96, 196, 344, GREEN) + spinArc(200, 110, 96, 16, 164, GREEN) +
    kidAt(200, 110, 62, 180, ME) + kidAt(200, 110, 62, 0, ME) +
    T(54, 150, 'ngày', 'day', LB('#92400e', 22)) + T(350, 150, 'đêm', 'night', LB('#1e3a8a', 22)));
  var picOpposite = pic(sun(40, 120, 18) + earth(214, 120, 70) + kidAt(214, 120, 70, 180, ME) + kidAt(214, 120, 70, 0, FR) +
    T(110, 52, 'trưa', 'noon', LB(ME, 22)) + T(326, 52, 'nửa đêm', 'midnight', LB(FR, 22)));
  var yearIn = ('<ellipse cx="200" cy="118" rx="150" ry="64" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="8 7"/>' +
    head(200 + 150 * Math.cos(-1.9), 118 - 64 * Math.sin(-1.9), Math.atan2(-64 * Math.cos(-1.9), -150 * Math.sin(-1.9)), MUTED) +
    sun(200, 118, 22) + orbitEarth(200, 118, 150, 64, -28, 18) + T(76, 30, '365 ngày', '365 days', LB(GREEN, 24)));
  var picYear = pic(yearIn);
  /* review card: spin (one day) beside orbit (one year) */
  var figDayYear = '<svg viewBox="0 0 820 220" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="220" rx="16" fill="#f8fafc"/>' + spinIn +
    '<g transform="translate(420 0)"><rect width="400" height="220" rx="16" fill="#f8fafc"/>' + yearIn + '</g></svg>';

  /* why · chain 2: east and west */
  var picEast = pic(sun(28, 30, 10) + globe(200, 112, 66, true) + T(52, 118, 'TÂY', 'WEST', LB('#6d28d9', 22)) + T(350, 118, 'ĐÔNG', 'EAST', LB(ME, 22)));
  var picEnter = pic(sun(40, 120, 18) + earth(220, 124, 64) + spinArc(220, 124, 86, -50, 50, GREEN) + kidAt(220, 124, 64, 90, ME) +
    arr(200, 30, 176, 30, ME) + T(6, 36, 'vào vùng sáng', 'into the light', { anchor: 'start', size: 22, weight: 800, fill: ME }));
  var picSunrise = pic(horizon('#fef3c7', sun(334, 140, 24) + arr(334, 88, 334, 52, AMBER)) + T(200, 40, 'bình minh', 'sunrise', LB('#92400e', 22)));
  var picSunset = pic(horizon('#ede9fe', sun(66, 140, 24) + arr(66, 52, 66, 88, '#6d28d9')) + T(200, 40, 'hoàng hôn', 'sunset', LB('#6d28d9', 22)));
  var picNotSun = pic('<line x1="200" y1="20" x2="200" y2="200" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="6 6"/>' +
    earth(100, 120, 32) + spinArc(100, 120, 66, 30, 320, '#94a3b8') + sun(100, 54, 12) + cross(100, 120, 62) +
    sun(240, 120, 12) + earth(318, 120, 40) + spinArc(318, 120, 58, -60, 60, GREEN) + '<path d="M336,34 l12,14 l24,-30" fill="none" stroke="' + GREEN + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>');
  function cross(x, y, r) { return '<path d="M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r) + '" stroke="' + ME + '" stroke-width="8" stroke-linecap="round" opacity="0.85"/>'; }
  var picRiseSet = pic(horizon('#e0f2fe', sun(334, 140, 22) + arr(334, 90, 334, 50, AMBER) + sun(66, 140, 22) + arr(66, 50, 66, 90, '#6d28d9')) +
    T(262, 96, 'mọc', 'rises', LB(AMBER, 22)) + T(138, 96, 'lặn', 'sets', LB('#6d28d9', 22)));

  /* Summary map: five picture cells around one idea */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 760 560" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="560" fill="#f8fafc"/>';
    s += '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M380,430 L135,230"/><path d="M380,430 L380,230"/><path d="M380,430 L625,230"/><path d="M380,430 L250,440"/><path d="M380,430 L510,440"/></g>';
    function cell(x, y, inner, label, fill, stroke, ink) {
      return box(x, y, 230, 210, fill, stroke) + inner + T(x + 115, y + 172, label[0], label[1], { size: 21, weight: 800, fill: ink });
    }
    s += cell(20, 20, sun(62, 96, 18) + earth(160, 96, 48), ['Chiếu sáng một nửa', 'The Sun lights half'], '#fef9c3', '#a16207', '#713f12');
    s += cell(265, 20, globe(380, 96, 44), ['Tự quay: 24 giờ', 'One spin: 24 hours'], '#fff', MUTED, INK);
    s += cell(510, 20, earth(625, 96, 40) + spinArc(625, 96, 62, 196, 344, GREEN) + spinArc(625, 96, 62, 16, 164, GREEN) + kidAt(625, 96, 40, 180, ME),
      ['Ngày rồi đêm', 'Day, then night'], '#dcfce7', GREEN, '#14532d');
    s += cell(20, 330, '<rect x="30" y="340" width="210" height="96" fill="#e0f2fe"/>' +
      sun(196, 436, 18) + arr(196, 390, 196, 356, AMBER) + sun(74, 436, 18) + arr(74, 356, 74, 390, '#6d28d9') +
      '<rect x="30" y="436" width="210" height="40" fill="#bbf7d0"/><line x1="30" y1="436" x2="240" y2="436" stroke="' + GREEN + '" stroke-width="3"/>',
      ['Mọc đông, lặn tây', 'Rises east, sets west'], '#fee2e2', ME, '#7f1d1d');
    s += cell(510, 330, earth(625, 410, 46) + kidAt(625, 410, 46, 180, ME) + kidAt(625, 410, 46, 0, FR),
      ['Hai phía: ngày, đêm', 'Two sides: day, night'], '#e0e7ff', '#4338ca', '#312e81');
    s += box(280, 360, 200, 150, '#dbeafe', '#1d4ed8') + T(380, 392, 'NGÀY VÀ ĐÊM', 'DAY AND NIGHT', { size: 22, weight: 800, fill: '#1e3a8a' }) +
      earth(380, 464, 34) + spinArc(380, 464, 44, -50, 50, GREEN);
    return s + '</svg>';
  })();

  /* Figure 5 (apply): torch and ball with a sticker */
  var figSticker = '<svg viewBox="0 0 640 292" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="292" fill="#f1f5f9"/>' +
    '<rect x="40" y="108" width="96" height="44" rx="10" fill="#475569" stroke="#1e293b" stroke-width="3"/><path d="M136,98 L176,80 L176,180 L136,162 Z" fill="#fde047" stroke="#ca8a04" stroke-width="3" stroke-linejoin="round"/>' +
    arrow(190, 110, 290, 110, AMBER, 'fst-a', 5) + arrow(190, 130, 290, 130, AMBER, 'fst-b', 5) + arrow(190, 150, 290, 150, AMBER, 'fst-c', 5) +
    '<circle cx="420" cy="130" r="86" fill="#93c5fd" stroke="#1e293b" stroke-width="4"/>' +
    '<path d="M420,44 A86,86 0 0 1 420,216 Z" fill="rgba(15,23,42,0.62)"/>' +
    '<circle cx="420" cy="130" r="86" fill="none" stroke="#1e293b" stroke-width="4"/>' +
    '<circle cx="482" cy="86" r="11" fill="' + ME + '" stroke="#fff" stroke-width="3"/>' +
    T(556, 52, 'Nhãn dán', 'Sticker', { size: 20, weight: 800, fill: ME }) +
    '<path d="' + KL.svg.arcPath(420, 130, 110, -62, 12) + '" fill="none" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round" marker-end="url(#fst-r)"/>' +
    '<defs><marker id="fst-r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + GREEN + '"/></marker></defs>' +
    T(400, 264, 'Đèn pin đứng yên. Chỉ quay quả bóng.', 'The torch stays still. Only turn the ball.', { size: 19, weight: 800, fill: INK }) +
    '</svg>';

  KL.registerLesson({
    id: 's3-day-night',
    version: 6,
    minutes: 18,
    summary: { vi: 'Vì sao nơi này là ngày thì nơi kia là đêm? Vì Trái Đất tròn và đang tự quay.', en: 'Why is it day in one place and night in another? Because the Earth is round and spinning.' },

    terms: [
      { vi: 'ngày', en: 'day' },
      { vi: 'đêm', en: 'night' },
      { vi: 'Trái Đất', en: 'Earth' },
      { vi: 'Mặt Trời', en: 'Sun' },
      { vi: 'trục', en: 'axis', note: { vi: 'đường thẳng tưởng tượng xuyên qua Trái Đất, từ cực Bắc đến cực Nam', en: 'an imaginary line through the Earth, from the North Pole to the South Pole' } },
      { vi: 'quay', en: 'spin' },
      { vi: 'phía đông', en: 'east' },
      { vi: 'phía tây', en: 'west' },
      { vi: 'bình minh', en: 'sunrise' },
      { vi: 'hoàng hôn', en: 'sunset' },
      { vi: 'cực Bắc', en: 'North Pole' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Cô Giáo Nữ', verified: '2026-11-30',
        title: { vi: 'Ngày và đêm trên Trái Đất', en: 'Day and night on Earth' },
        url: 'https://www.youtube.com/watch?v=21T5nypStJ4' },
      { kind: 'video', lang: 'en', source: 'Next Generation Science', verified: '2026-11-30',
        title: { vi: 'Vì sao có ngày và đêm?', en: 'Why do we have day and night?' },
        url: 'https://www.youtube.com/watch?v=MtRzy2TJAOQ' }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Buổi tối con gọi video cho một bạn ở nước rất xa, bên kia Trái Đất. Con đang ăn cơm tối. Nhưng bạn đang mặc đồng phục đi học, ngoài cửa sổ trời sáng!', en: 'In the evening you video call a friend in a country far away, on the other side of the Earth. You are having dinner. But your friend is in school uniform and the sky outside is bright!' },
        figure: { svg: figHook,
          alt: { vi: 'Mặt Trời ở bên trái chiếu sáng nửa Trái Đất bên trái. Bạn đứng ở nửa sáng, con đứng ở nửa tối, hai bạn ở hai phía đối diện.', en: 'The Sun on the left lights the left half of the Earth. Your friend stands in the lit half and you stand in the dark half, on opposite sides.' } },
        prompt: { vi: 'Vì sao chỗ con là đêm mà chỗ bạn là ngày?', en: 'Why is it night for you but day for your friend?' },
        options: [
          { text: { vi: 'Mặt Trời chạy một vòng quanh Trái Đất, nên giờ mỗi nơi khác nhau.', en: 'The Sun runs around the Earth, so each place has a different time.' } },
          { text: { vi: 'Trái Đất tròn và đang quay. Mặt Trời chỉ chiếu sáng một nửa.', en: 'The Earth is round and spinning. The Sun lights only half of it.' } },
          { text: { vi: 'Mặt Trăng che Mặt Trời ở chỗ con.', en: 'The Moon covers the Sun where you are.' } }
        ],
        answer: 1,
        reveal: { vi: 'Mặt Trời lúc nào cũng chỉ chiếu sáng được một nửa Trái Đất. Nửa sáng là ban ngày, nửa tối là ban đêm. Trái Đất lại đang tự quay, nên nơi này sáng thì nơi đối diện tối.', en: 'The Sun can only light one half of the Earth at any time. The lit half has day and the dark half has night. The Earth is also spinning, so when one place is bright the opposite place is dark.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Đây là Trái Đất nhìn từ phía trên cực Bắc. Mặt Trời ở bên trái. Chấm **đỏ** là con ở Việt Nam. Chấm **xanh** là bạn ở phía đối diện. Hai chấm nằm trên đường vòng giữa Trái Đất cho dễ nhìn. Hãy quay Trái Đất bằng cách kéo thanh trượt hoặc bấm nút "Quay". Nhìn hai ô bầu trời bên dưới nhé!', en: 'This is the Earth seen from above the North Pole. The Sun is on the left. The **red** dot is you in Viet Nam. The **blue** dot is your friend on the opposite side. Both dots stand on the middle line of the Earth to keep things easy to see. Turn the Earth: drag the slider or press "Spin". Watch the two skies below!' },
        widget: 's3-day-night/spin-earth',
        tasks: [
          { id: 'sunrise', auto: true, text: { vi: 'Đưa con tới lúc bình minh. Nơi con đứng đang đi vào vùng sáng hay vùng tối?', en: 'Take yourself to sunrise. Is your spot entering the light or the dark?' } },
          { id: 'midnight', auto: true, text: { vi: 'Tìm lúc nửa đêm ở chỗ con. Bạn bên kia đang là buổi nào?', en: 'Find midnight where you are. What time of day is it for your friend?' } },
          { id: 'turn', auto: true, text: { vi: 'Quay Trái Đất đủ một vòng. Một vòng là bao nhiêu giờ?', en: 'Turn the Earth one full circle. How many hours is one circle?' } },
          { id: 'both', auto: true, text: { vi: 'Quay thật nhiều chỗ. Có lúc nào cả hai bạn cùng thấy Mặt Trời không?', en: 'Try many places. Is there a moment when both children see the Sun?' } },
          { id: 'torch', text: { vi: 'Thử thật nhé. Trong phòng tối, con chiếu đèn pin vào một quả bóng rồi xoay bóng. Nửa nào của bóng sáng?', en: 'Try it for real: in a dark room, shine a torch on a ball and turn the ball. Which half of the ball is bright?' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Trái Đất quay thì ngày đổi thành đêm. Vì sao? Ta thử với đèn pin và quả bóng.', en: 'When the Earth turns, day changes into night. Why? Let us try a torch and a ball.' } },
          { type: 'figure', svg: figBall,
            alt: { vi: 'Đèn pin chiếu vào quả bóng. Nửa bóng quay về đèn thì sáng, ghi NGÀY. Nửa bóng bên kia tối, ghi ĐÊM.', en: 'A torch shines on a ball. The half facing the torch is bright, marked DAY. The other half is dark, marked NIGHT.' },
            caption: { vi: 'Đèn pin làm sáng gần một nửa quả bóng.', en: 'The torch lights almost half of the ball.' } },
          { type: 'chain', title: { vi: 'Vì sao có ngày và đêm?', en: 'Why do we have day and night?' }, items: [
            { svg: picHalf, alt: { vi: 'Mặt Trời ở bên trái chiếu ánh sáng vào Trái Đất. Chỉ nửa bên trái của Trái Đất sáng.', en: 'The Sun on the left shines on the Earth. Only the left half of the Earth is lit.' },
              text: { vi: 'Trái Đất hình cầu, nên Mặt Trời chỉ chiếu sáng một nửa.', en: 'The Earth is a ball, so the Sun lights only half of it.' } },
            { svg: picDayNight, alt: { vi: 'Nửa Trái Đất quay về Mặt Trời ghi NGÀY. Nửa tối ghi ĐÊM.', en: 'The half of the Earth facing the Sun says DAY. The dark half says NIGHT.' },
              text: { vi: 'Nửa quay về Mặt Trời là ngày. Nửa kia là đêm.', en: 'The half facing the Sun has day. The other half has night.' } },
            { svg: picSpin, alt: { vi: 'Trái Đất nhìn ngang, có một trục xuyên qua. Mũi tên quanh đường giữa cho thấy Trái Đất tự quay. Một vòng 24 giờ.', en: 'The Earth seen from the side, with an axis through it. An arrow around its middle shows it spinning. One turn is 24 hours.' },
              text: { vi: 'Trái Đất tự quay quanh trục, như con quay. Một vòng khoảng 24 giờ.', en: 'The Earth spins on its axis, like a top. One turn takes about 24 hours.' } },
            { svg: picPlace, alt: { vi: 'Nhìn từ trên cực Bắc. Một bạn ở nửa sáng là ngày; quay nửa vòng sang nửa tối là đêm. Mũi tên chỉ chiều quay.', en: 'Seen from above the North Pole. A child in the lit half has day; half a turn later, in the dark half, it is night. Arrows show the spin.' },
              text: { vi: 'Quay thì mỗi nơi vào nửa sáng, rồi nửa tối: ngày, rồi đêm.', en: 'As it spins, each place goes into the light, then the dark: day, then night.' } },
            { svg: picOpposite, alt: { vi: 'Bạn đỏ quay về Mặt Trời: giữa trưa. Bạn xanh ở phía đối diện: nửa đêm.', en: 'The red child faces the Sun: noon. The blue child on the opposite side: midnight.' },
              text: { vi: 'Việt Nam giữa trưa thì phía đối diện gần nửa đêm.', en: 'When it is noon in Viet Nam, it is close to midnight on the far side.' } },
            { svg: picYear, alt: { vi: 'Trái Đất đi một vòng quanh Mặt Trời trên đường vòng nét đứt: khoảng 365 ngày. Hình không đúng tỉ lệ.', en: 'The Earth goes once around the Sun on a dashed path: about 365 days. Not to scale.' },
              text: { vi: 'Đi một vòng quanh Mặt Trời lâu hơn nhiều: khoảng 365 ngày, một năm.', en: 'Going once around the Sun takes much longer: about 365 days, one year.' } }
          ] },
          { type: 'check', question: { id: 'c-half', type: 'mcq',
            prompt: { vi: 'Vì sao chỉ một nửa Trái Đất có ánh sáng?', en: 'Why does only half of the Earth have light?' },
            options: [
              { text: { vi: 'Trái Đất hình cầu, nên nửa sau không có nắng.', en: 'The Earth is a ball, so the back half gets no sunlight.' }, correct: true, feedback: { vi: 'Đúng. Giống quả bóng trước đèn pin: nửa sau bóng không được chiếu tới.', en: 'Yes. Like the ball in front of the torch: the back half is not reached by the light.' } },
              { text: { vi: 'Nửa kia luôn bị mây dày che mất ánh sáng.', en: 'Thick clouds always hide the light on the other half.' }, feedback: { vi: 'Mây chỉ che từng vùng nhỏ, và chỉ đôi khi. Nửa tối của Trái Đất lúc nào cũng có, kể cả nơi trời quang.', en: 'Clouds cover only small areas, and only sometimes. The dark half is always there, even where the sky is clear.' } },
              { text: { vi: 'Mặt Trời chỉ toả sáng về một phía, phía còn lại thì không.', en: 'The Sun shines to one side only, and not to the other side.' }, feedback: { vi: 'Mặt Trời toả sáng ra mọi phía. Nhưng Trái Đất hình cầu, nên nửa kia nằm phía sau và không nhận được ánh sáng.', en: 'The Sun shines in all directions. It is just that the Earth is a ball, so the far half is behind it and gets no light.' } }
            ],
            explain: { vi: 'Vật hình cầu trước một nguồn sáng chỉ được chiếu sáng một nửa.', en: 'A ball in front of a light is only lit on one half.' } } },
          { type: 'chain', title: { vi: 'Vì sao Mặt Trời mọc ở phía đông, lặn ở phía tây?', en: 'Why does the Sun rise in the east and set in the west?' }, items: [
            { svg: picEast, alt: { vi: 'Trái Đất nhìn ngang. Mũi tên ở đường giữa đi từ phía tây sang phía đông. Chấm đỏ là chỗ con đứng.', en: 'The Earth seen from the side. The arrow on its middle goes from west to east. The red dot is where you stand.' },
              text: { vi: 'Trái Đất quay từ tây sang đông. Con cũng đi về phía đông.', en: 'The Earth turns from west to east. You move east too.' } },
            { svg: picEnter, alt: { vi: 'Nhìn từ trên cực Bắc. Chấm đỏ ở mép trên, vừa đi vào vùng sáng.', en: 'Seen from above the North Pole. The red dot is at the top edge, just moving into the light.' },
              text: { vi: 'Đi về phía đông, con gặp vùng sáng trước ở phía đông.', en: 'Moving east, you meet the light first in the east.' } },
            { svg: picSunrise, alt: { vi: 'Một bạn đứng trên mặt đất. Mặt Trời nhô lên ở phía đông.', en: 'A child stands on the ground. The Sun comes up in the east.' },
              text: { vi: 'Nên con thấy Mặt Trời hiện lên ở phía đông. Đó là bình minh.', en: 'So you see the Sun appear in the east. That is sunrise.' } },
            { svg: picSunset, alt: { vi: 'Một bạn đứng trên mặt đất. Mặt Trời khuất dần ở phía tây.', en: 'A child stands on the ground. The Sun goes down in the west.' },
              text: { vi: 'Con rời vùng sáng. Mặt Trời khuất phía tây: hoàng hôn.', en: 'You leave the light. The Sun goes down in the west: sunset.' } },
            { svg: picNotSun, alt: { vi: 'Bên trái: Mặt Trời chạy quanh Trái Đất, bị gạch chéo. Bên phải: Trái Đất tự quay, có dấu đúng.', en: 'Left: the Sun running around the Earth, crossed out. Right: the Earth spinning, with a tick.' },
              text: { vi: 'Mặt Trời không chạy quanh con. Trái Đất, cùng con, đang quay.', en: 'The Sun does not run around you. The Earth, with you on it, is turning.' } }
          ] },
          { type: 'check', question: { id: 'c-east', type: 'mcq',
            prompt: { vi: 'Vì sao ta thấy Mặt Trời mọc ở phía đông?', en: 'Why do we see the Sun rise in the east?' },
            options: [
              { text: { vi: 'Mặt Trời chạy một vòng quanh Trái Đất, bắt đầu từ phía đông.', en: 'The Sun runs around the Earth, starting in the east.' }, feedback: { vi: 'Trong trò chơi, Mặt Trời đứng yên một chỗ và Trái Đất quay. Ta thấy Mặt Trời như đang di chuyển là vì ta đang quay cùng Trái Đất.', en: 'In the game the Sun stayed in one place and the Earth turned. The feeling that the Sun moves comes from us turning with the Earth.' } },
              { text: { vi: 'Trái Đất quay về phía đông, nên ta gặp vùng sáng ở phía đông.', en: 'The Earth turns towards the east, so we meet the light in the east.' }, correct: true, feedback: { vi: 'Đúng. Ta đi về phía đông và vào vùng sáng, nên Mặt Trời hiện ra ở phía đông.', en: 'Yes. We move east into the light, so the Sun appears in the east.' } },
              { text: { vi: 'Phía đông có núi cao hơn, nên Mặt Trời leo lên từ đó.', en: 'The east has taller mountains, so the Sun climbs up from there.' }, feedback: { vi: 'Ở giữa biển hay đồng bằng, Mặt Trời cũng mọc ở phía đông. Không cần núi.', en: 'Out at sea or on flat land, the Sun still rises in the east. No mountains are needed.' } }
            ],
            explain: { vi: 'Mặt Trời mọc về phía đông vì Trái Đất quay về phía đông.', en: 'The Sun rises towards the east because the Earth turns towards the east.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Mặt Trời đi ngủ sau núi, hoặc chạy quanh Trái Đất."** Chưa đúng. Trái Đất tự quay, nên ta thấy Mặt Trời hiện ra rồi khuất đi.', en: '**"The Sun goes to sleep behind a mountain, or runs around the Earth."** Not true. The Earth spins, so we see the Sun appear and then disappear.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Đêm là do mây hoặc Mặt Trăng che Mặt Trời."** Chưa đúng. Đêm là khi chỗ con quay sang nửa không có nắng. Có hôm Mặt Trăng hiện ra ban ngày.', en: '**"Night comes when clouds or the Moon cover the Sun."** Not true. Night is when your spot turns to the half with no sunlight. Some days the Moon shows up in the daytime.' } },
          { type: 'callout', kind: 'model', text: { vi: 'Hình chỉ là mô hình, không đúng tỉ lệ. Mặt Trời thật to hơn, xa hơn nhiều. Việt Nam thật nằm lệch về phía bắc. 24 giờ là số gần đúng.', en: 'The pictures are a model, not to scale. The real Sun is much bigger and much further away. The real Viet Nam is further north. 24 hours is a rounded number.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        links: [{ lesson: 's3-climate-zones', note: { vi: 'Xem thêm 5 đới khí hậu theo góc chiếu Mặt Trời.', en: 'See the 5 climate zones caused by sunlight angle.' } }],
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ ngày và đêm, 5 hình. Mặt Trời chiếu sáng một nửa Trái Đất. Trái Đất tự quay quanh trục, một vòng khoảng 24 giờ. Mỗi nơi có ngày rồi đêm. Mặt Trời mọc phía đông, lặn phía tây. Hai phía đối diện: một nơi ngày, một nơi đêm.', en: 'Map of day and night, 5 pictures. The Sun lights half of the Earth. The Earth spins on its axis, once in about 24 hours. Each place has day, then night. The Sun rises in the east and sets in the west. Opposite sides: day in one, night in the other.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picHalf, alt: { vi: 'Mặt Trời chiếu sáng nửa Trái Đất.', en: 'The Sun lights half of the Earth.' },
            text: { vi: 'Mặt Trời chỉ chiếu sáng một nửa.', en: 'The Sun lights only half.' } },
          { svg: picSpin, alt: { vi: 'Trái Đất tự quay quanh trục.', en: 'The Earth spins on its axis.' },
            text: { vi: 'Tự quay một vòng: khoảng 24 giờ.', en: 'One spin: about 24 hours.' } },
          { svg: picPlace, alt: { vi: 'Một nơi đi qua nửa sáng rồi nửa tối.', en: 'One place goes through the light, then the dark.' },
            text: { vi: 'Mỗi nơi lần lượt có ngày rồi đêm.', en: 'Each place has day, then night.' } },
          { svg: picRiseSet, alt: { vi: 'Mặt Trời mọc ở phía đông, lặn ở phía tây.', en: 'The Sun rises in the east and sets in the west.' },
            text: { vi: 'Vì Trái Đất quay: mọc đông, lặn tây.', en: 'Because the Earth turns: rises east, sets west.' } },
          { svg: picYear, alt: { vi: 'Trái Đất đi quanh Mặt Trời: khoảng 365 ngày.', en: 'The Earth goes around the Sun: about 365 days.' },
            text: { vi: 'Một năm: một vòng quanh Mặt Trời.', en: 'One year: once around the Sun.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-cause', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Điều gì làm cho có ngày và đêm?', en: 'What makes day and night?' },
            options: [
              { text: { vi: 'Trái Đất tự quay quanh trục của nó.', en: 'The Earth spins on its own axis.' }, correct: true, feedback: { vi: 'Đúng. Quay làm mỗi nơi lần lượt vào nửa sáng rồi nửa tối.', en: 'Yes. Spinning takes each place into the lit half, then the dark half.' } },
              { text: { vi: 'Trái Đất đi một vòng quanh Mặt Trời mỗi ngày.', en: 'The Earth goes once around the Sun every day.' }, feedback: { vi: 'Đi quanh Mặt Trời một vòng hết khoảng 365 ngày, tức một năm. Không phải một ngày.', en: 'Going around the Sun once takes about 365 days, which is a year, not one day.' } },
              { text: { vi: 'Mặt Trời chạy quanh Trái Đất.', en: 'The Sun runs around the Earth.' }, feedback: { vi: 'Mặt Trời không chạy quanh ta. Trong mô hình, Mặt Trời đứng yên còn Trái Đất quay.', en: 'The Sun does not run around us. In the model the Sun stays still and the Earth spins.' } }
            ],
            explain: { vi: 'Tự quay là ngày đêm. Đi quanh Mặt Trời là năm.', en: 'Spinning gives day and night. Going around the Sun gives the year.' } },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: { vi: 'Xếp một ngày ở chỗ con theo thứ tự thời gian. Bắt đầu từ lúc trời vừa sáng.', en: 'Put a day where you live in time order. Start when it just gets light.' },
            items: [
              { text: { vi: 'Lúc bình minh, Mặt Trời hiện ở phía đông', en: 'Sunrise: the Sun appears in the east' } },
              { text: { vi: 'Buổi trưa, Mặt Trời ở trên cao', en: 'Noon: the Sun is high up' } },
              { text: { vi: 'Lúc hoàng hôn, Mặt Trời lặn ở phía tây', en: 'Sunset: the Sun sets in the west' } },
              { text: { vi: 'Nửa đêm, trời tối vì nơi con đứng quay lưng với Mặt Trời', en: 'Midnight: it is dark, your spot faces away from the Sun' } }
            ],
            wrongFeedback: { vi: 'Con nhớ lại trò chơi nhé. Nơi con đứng đi vào vùng sáng ở phía đông trước, rồi tới giữa vùng sáng, rồi rời đi.', en: 'Remember the game: your spot enters the light in the east first, then reaches the middle of the light, then leaves.' },
            explain: { vi: 'Bình minh, trưa, hoàng hôn, nửa đêm. Rồi lại bình minh.', en: 'Sunrise, noon, sunset, midnight. Then sunrise again.' } },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Mai nói: "Ban đêm là do Mặt Trăng che mất Mặt Trời." Mai sai ở đâu?', en: 'Mai says: "Night happens because the Moon covers the Sun." What is wrong?' },
            options: [
              { text: { vi: 'Đêm là khi chỗ ta quay sang nửa không có nắng.', en: 'Night is when our spot turns to the half with no sunlight.' }, correct: true, feedback: { vi: 'Đúng. Mặt Trăng không làm ra đêm. Đêm đến vì Trái Đất quay.', en: 'Yes. The Moon does not make night. Night comes because the Earth turns.' } },
              { text: { vi: 'Mai đúng, vì Mặt Trăng che Mặt Trời mỗi buổi tối.', en: 'Mai is right, because the Moon covers the Sun each evening.' }, feedback: { vi: 'Nếu vậy thì Mặt Trăng phải che Mặt Trời khắp nơi, mỗi đêm. Nhưng ban đêm Mặt Trời nằm ở phía bên kia Trái Đất, xa chỗ ta.', en: 'Then the Moon would have to hide the Sun everywhere, every night. But at night the Sun is on the far side of the Earth, away from us.' } },
              { text: { vi: 'Đêm là do mây đen kéo kín cả bầu trời.', en: 'Night comes when dark clouds fill the whole sky.' }, feedback: { vi: 'Đêm trời quang vẫn tối. Mây chỉ làm trời tối thêm, không tạo ra đêm.', en: 'A clear night is still dark. Clouds only make it darker; they do not make night.' } }
            ],
            explain: { vi: 'Đêm là do Trái Đất quay, không phải do vật nào che Mặt Trời.', en: 'Night comes from the Earth turning, not from something covering the Sun.' } },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Tưởng tượng Trái Đất ngừng tự quay. Chỗ con đứng sẽ thế nào?', en: 'Imagine the Earth stops spinning. What happens where you stand?' },
            options: [
              { text: { vi: 'Sáng hoặc tối kéo dài rất lâu, không đổi nữa.', en: 'Light or dark would last a very long time, with no change.' }, correct: true, feedback: { vi: 'Đúng. Chính việc quay làm ngày đổi sang đêm. Hết quay thì Mặt Trời vẫn ở nguyên chỗ, và chỗ con ở mãi trong vùng sáng hoặc vùng tối.', en: 'Yes. Spinning is what turns day into night. Without it the Sun stays where it is, and your spot stays in the light or the dark.' } },
              { text: { vi: 'Vẫn có ngày và đêm như cũ, vì Mặt Trời chạy quanh.', en: 'Still day and night as before, because the Sun runs around.' }, feedback: { vi: 'Mặt Trời không chạy quanh ta. Nếu Trái Đất không quay thì ngày đêm không đổi nhanh nữa.', en: 'The Sun does not run around us. If the Earth did not spin, day and night would not change quickly any more.' } },
              { text: { vi: 'Lúc nào cũng là đêm ở khắp nơi.', en: 'It is night everywhere, all the time.' }, feedback: { vi: 'Mặt Trời vẫn chiếu sáng một nửa Trái Đất. Nơi nào quay về phía Mặt Trời vẫn là ngày.', en: 'The Sun still lights half of the Earth. Places facing the Sun would still have day.' } }
            ],
            explain: { vi: 'Ngày đêm đổi nhau đều đặn nhờ Trái Đất quay đều.', en: 'Day and night take turns regularly because the Earth spins steadily.' } },

          { id: 'p-noon', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Ở Việt Nam đang giữa trưa. Phía bên kia Trái Đất đang là lúc nào?', en: 'It is noon in Viet Nam. What time of day is it on the far side of the Earth?' },
            options: [
              { text: { vi: 'Gần nửa đêm.', en: 'Close to midnight.' }, correct: true, feedback: { vi: 'Đúng. Hai phía đối diện cách nhau khoảng nửa vòng, tức khoảng 12 giờ.', en: 'Yes. Opposite sides are about half a turn apart, which is about 12 hours.' } },
              { text: { vi: 'Cũng giữa trưa.', en: 'Also noon.' }, feedback: { vi: 'Phía bên kia quay lưng với Mặt Trời, nên không thể cũng là trưa.', en: 'The far side faces away from the Sun, so it cannot be noon there too.' } },
              { text: { vi: 'Bình minh.', en: 'Sunrise.' }, feedback: { vi: 'Bình minh còn cách trưa khoảng 6 giờ, chưa phải nửa ngày.', en: 'Sunrise is about 6 hours before noon, not half a day.' } }
            ],
            explain: { vi: 'Nửa vòng quay là khoảng 12 giờ. Trưa ở đây thì đêm ở phía đối diện.', en: 'Half a turn is about 12 hours. Noon here means night on the opposite side.' } },

          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: { vi: 'Việc này do Trái Đất tự quay hay do Trái Đất đi quanh Mặt Trời?', en: 'Is this because of the Earth spinning, or the Earth going around the Sun?' },
            buckets: [ { id: 'spin', label: { vi: 'Trái Đất tự quay (một ngày đêm)', en: 'Earth spinning (one day)' } }, { id: 'orbit', label: { vi: 'Đi quanh Mặt Trời (một năm)', en: 'Going around the Sun (one year)' } } ],
            items: [
              { text: { vi: 'Mặt Trời mọc ở phía đông', en: 'The Sun rises in the east' }, bucket: 'spin', feedback: { vi: 'Do Trái Đất quay về phía đông, nên nơi ta đứng gặp vùng sáng ở phía đông.', en: 'The Earth turns towards the east, so our spot meets the light in the east.' } },
              { text: { vi: 'Có ban ngày rồi đến ban đêm', en: 'Day is followed by night' }, bucket: 'spin', feedback: { vi: 'Tự quay làm mỗi nơi lần lượt sáng rồi tối.', en: 'Spinning makes each place bright, then dark.' } },
              { text: { vi: 'Một vòng hết khoảng 24 giờ', en: 'One turn takes about 24 hours' }, bucket: 'spin', feedback: { vi: 'Một vòng tự quay là một ngày đêm.', en: 'One turn of spinning is one day and night.' } },
              { text: { vi: 'Một vòng hết khoảng 365 ngày', en: 'One round takes about 365 days' }, bucket: 'orbit', feedback: { vi: 'Đi quanh Mặt Trời một vòng mất khoảng một năm.', en: 'Going around the Sun once takes about a year.' } },
              { text: { vi: 'Một vòng quanh Mặt Trời gọi là một năm', en: 'One trip around the Sun is called a year' }, bucket: 'orbit', feedback: { vi: 'Năm là thời gian Trái Đất đi hết một vòng quanh Mặt Trời.', en: 'A year is the time the Earth takes to go once around the Sun.' } },
              { text: { vi: 'Con ở Việt Nam là đêm, bạn bên kia là ngày', en: 'It is night in Viet Nam and day on the far side' }, bucket: 'spin', feedback: { vi: 'Hai phía đối diện, một phía hướng về Mặt Trời, một phía quay lưng.', en: 'Two opposite sides: one faces the Sun, the other faces away.' } }
            ],
            explain: { vi: 'Tự quay mất khoảng 24 giờ và cho ta ngày đêm. Đi quanh Mặt Trời mất khoảng 365 ngày và cho ta một năm.', en: 'Spinning: about 24 hours, for day and night. Going around the Sun: about 365 days, for a year.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Con làm mô hình ở nhà bằng đèn pin và một quả bóng. Đèn pin là Mặt Trời. Quả bóng là Trái Đất.', en: 'Make a model at home with a torch and a ball. The torch is the Sun. The ball is the Earth.' },
        figure: { svg: figSticker,
          alt: { vi: 'Đèn pin chiếu quả bóng. Một nhãn dán đỏ nằm ở nửa tối. Mũi tên xanh chỉ chiều quay quả bóng để nhãn dán đi sang nửa sáng.', en: 'A torch shines on a ball. A red sticker is on the dark half. A green arrow shows the way to turn the ball so the sticker moves into the light.' } },
        questions: [
          { id: 'a-ball', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 333\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"48\" font-size=\"22\">Đèn đứng yên</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"71\" font-size=\"18\">Torch stays still</text></g><path d=\"M200,95 L200,123 M193,114 L200,123 L207,114\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"129\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#f0fdfa\" stroke=\"#0f766e\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"163\" font-size=\"22\">Quay quả bóng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"186\" font-size=\"18\">Spin the ball</text></g><path d=\"M200,210 L200,238 M193,229 L200,238 L207,229\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"244\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#fffbeb\" stroke=\"#d97706\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"278\" font-size=\"22\">Nửa tối → sáng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"301\" font-size=\"18\">Dark to light</text></g></svg>", alt: { vi: 'Sơ đồ mô phỏng Trái Đất tự quay tạo ngày và đêm.', en: 'Diagram modelling Earth spinning to create day and night.' } },
            prompt: { vi: 'Đèn pin đứng yên. Nhãn dán ở nửa tối của quả bóng. Con làm gì để nhãn dán sang nửa sáng?', en: 'The torch stays still. The sticker is on the dark half of the ball. What do you do to bring it into the light?' },
            options: [
              { text: { vi: 'Xoay quả bóng tại chỗ.', en: 'Turn the ball on the spot.' }, correct: true, feedback: { vi: 'Đúng. Giống Trái Đất tự quay. Mặt Trời đứng yên, còn chỗ con đứng đi vào vùng sáng.', en: 'Yes. Like the Earth spinning: the Sun stays still and your spot moves into the light.' } },
              { text: { vi: 'Cho đèn pin chạy một vòng quanh quả bóng.', en: 'Run the torch all the way around the ball.' }, feedback: { vi: 'Làm vậy nhãn dán cũng sáng, nhưng đó là Mặt Trời chạy quanh Trái Đất. Thật ra Trái Đất mới là vật quay.', en: 'The sticker would light up, but that is the Sun running around the Earth. In truth the Earth is what turns.' } },
              { text: { vi: 'Tắt đèn rồi bật lại.', en: 'Switch the torch off and on again.' }, feedback: { vi: 'Đèn tắt thì cả quả bóng tối. Mặt Trời thật không tắt đi bật lại. Ta phải quay quả bóng.', en: 'With the torch off the whole ball is dark. The real Sun does not switch off and on. We have to turn the ball.' } }
            ],
            explain: { vi: 'Muốn từ đêm sang ngày, ta quay chỗ mình đứng, không phải dời Mặt Trời.', en: 'To go from night to day, turn the place you stand on, not the Sun.' } },

          { id: 'a-call', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Con gọi video cho bạn ở nước có đồng hồ chậm hơn Việt Nam 12 giờ (như Peru). Bên con là 8 giờ tối. Bên bạn là mấy giờ?', en: 'You call a friend in a country whose clocks are 12 hours behind Viet Nam, for example Peru. It is 8 in the evening for you. About what time is it for your friend?' },
            options: [
              { text: { vi: '8 giờ sáng', en: '8 in the morning' }, correct: true, feedback: { vi: 'Đúng. 8 giờ tối trừ 12 giờ là 8 giờ sáng. Lệch 12 giờ là nửa ngày đêm, nên tối thành sáng.', en: 'Yes. 8 in the evening minus 12 hours is 8 in the morning. A 12-hour gap is half a day: evening becomes morning.' } },
              { text: { vi: '8 giờ tối', en: '8 in the evening' }, feedback: { vi: 'Cùng giờ nghĩa là đồng hồ hai nơi không lệch. Đề cho biết đồng hồ bên bạn chậm 12 giờ.', en: 'The same time would mean the two clocks do not differ. The question says your friend\'s clock is 12 hours behind.' } },
              { text: { vi: '12 giờ trưa', en: '12 noon' }, feedback: { vi: '12 giờ trưa chỉ cách 8 giờ tối 4 giờ, không phải 12 giờ. Con đếm lại số giờ lệch xem.', en: 'Noon is only 4 hours from 8 in the evening, not 12. Count the gap again.' } }
            ],
            explain: { vi: 'Lệch 12 giờ là nửa ngày đêm, nên tối thành sáng. Muốn biết giờ bên bạn, con lấy giờ bên con trừ đi số giờ đồng hồ bạn chậm.', en: 'A 12-hour gap is half a day: evening becomes morning. To find your friend\'s time, subtract the hours their clock is behind.' } },

          { id: 'a-moon', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Bạn Nam nói: "Mặt Trăng chỉ có ban đêm." Hôm nay con thấy Mặt Trăng nhạt trên trời lúc 4 giờ chiều. Con nói sao?', en: 'Your friend Nam says: "The Moon only comes out at night." Today you see a pale Moon at 4 in the afternoon. What do you say?' },
            options: [
              { text: { vi: 'Mặt Trăng cũng có lúc hiện ban ngày.', en: 'The Moon shows up in the daytime sometimes too.' }, correct: true, feedback: { vi: 'Đúng. Mặt Trăng không bị ban ngày làm biến mất. Có hôm nó mọc khi trời còn sáng.', en: 'Yes. Daytime does not make the Moon vanish. Some days it is up while the sky is still bright.' } },
              { text: { vi: 'Con nhìn nhầm, đó là một đám mây trắng.', en: 'You must be mistaken, it is a white cloud.' }, feedback: { vi: 'Mặt Trăng ban ngày là thật. Nó thường nhạt vì trời sáng. Con nhìn kỹ xem nó tròn hay khuyết.', en: 'A daytime Moon is real; it often looks pale because the sky is bright. Look closely at its round or crescent shape.' } },
              { text: { vi: 'Mặt Trời biến thành Mặt Trăng lúc chiều.', en: 'The Sun turns into the Moon in the afternoon.' }, feedback: { vi: 'Mặt Trời và Mặt Trăng là hai vật khác nhau. Mặt Trời không biến thành Mặt Trăng.', en: 'The Sun and the Moon are two different things. The Sun never turns into the Moon.' } }
            ],
            explain: { vi: 'Đêm là do Trái Đất quay, không phải do Mặt Trăng. Mặt Trăng có thể thấy cả ngày lẫn đêm.', en: 'Night comes from the Earth turning, not from the Moon. The Moon can be seen in the day or at night.' } }
        ],
        mission: { vi: '**Làm cùng bố mẹ.** Trong phòng tối, bật đèn pin chiếu vào một quả bóng, để đèn đứng yên. Dán một miếng giấy nhỏ lên bóng. Xoay bóng thật chậm và xem miếng giấy đi vào vùng sáng rồi ra vùng tối. Dán miếng thứ hai ở phía đối diện. Khi miếng này sáng thì miếng kia thế nào? Đừng chiếu đèn vào mắt ai, và đừng nhìn thẳng vào Mặt Trời thật.', en: '**Do it with a grown-up:** In a dark room, shine a torch on a ball and keep the torch still. Stick a small paper on the ball. Turn the ball slowly and watch the paper go into the light and out into the dark. Stick a second paper on the opposite side: when this one is lit, what about the other? Never shine the torch in anyone\'s eyes, and never look straight at the real Sun.' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'half', front: { vi: 'Vì sao chỉ một nửa Trái Đất là ban ngày?', en: 'Why is only half of the Earth in daytime?' },
            back: { vi: 'Trái Đất hình cầu nên Mặt Trời chỉ chiếu sáng được nửa quay về phía nó. Nửa kia là đêm.', en: 'The Earth is a ball, so the Sun can only light the half facing it. The other half has night.' },
            figure: { svg: figBall, alt: { vi: 'Đèn pin chiếu sáng một nửa quả bóng.', en: 'A torch lights half of a ball.' } } },
          { id: 'spin', front: { vi: 'Trái Đất làm gì để có ngày và đêm? Mất bao lâu?', en: 'What does the Earth do to give day and night? How long does it take?' },
            back: { vi: 'Trái Đất tự quay quanh trục của nó. Một vòng hết khoảng 24 giờ.', en: 'The Earth spins on its own axis. One turn takes about 24 hours.' } },
          { id: 'direction', front: { vi: 'Trái Đất quay theo hướng nào? Vì sao Mặt Trời mọc ở đông?', en: 'Which way does the Earth turn? Why does the Sun rise in the east?' },
            back: { vi: 'Từ tây sang đông. Nơi ta đứng đi về phía đông, vào vùng sáng, nên Mặt Trời hiện ở phía đông.', en: 'West to east. Our spot moves east into the light, so the Sun appears in the east.' } },
          { id: 'not-sun', front: { vi: 'Mặt Trời có chạy quanh Trái Đất không?', en: 'Does the Sun run around the Earth?' },
            back: { vi: 'Không. Trái Đất quay, nên ta thấy Mặt Trời như đang di chuyển trên trời.', en: 'No. The Earth spins, so the Sun only seems to move across the sky.' } },
          { id: 'opposite', front: { vi: 'Việt Nam giữa trưa. Bên kia Trái Đất là lúc nào? Vì sao?', en: 'It is noon in Viet Nam. What is it on the far side? Why?' },
            back: { vi: 'Gần nửa đêm. Hai phía đối diện nhau, một phía hướng về Mặt Trời, một phía quay lưng.', en: 'Close to midnight. On opposite sides one faces the Sun and the other faces away.' } },
          { id: 'night-cause', front: { vi: 'Có người nói: "Đêm là do mây hay Mặt Trăng che Mặt Trời." Đúng hay sai?', en: 'Night is clouds or the Moon covering the Sun. True or false?' },
            back: { vi: 'Sai. Đêm là khi chỗ ta đứng quay sang nửa không có ánh sáng Mặt Trời.', en: 'False. Night is when our spot turns to the half with no sunlight.' } },
          { id: 'day-vs-year', front: { vi: 'Ngày đêm và một năm khác nhau thế nào?', en: 'What is the difference between day and night, and a year?' },
            back: { vi: 'Ngày đêm do Trái Đất tự quay, khoảng 24 giờ. Một năm là Trái Đất đi quanh Mặt Trời, khoảng 365 ngày.', en: 'Day and night: the Earth spins, about 24 hours. Year: the Earth goes around the Sun, about 365 days.' },
            figure: { svg: figDayYear, alt: { vi: 'Trái: Trái Đất tự quay, một vòng 24 giờ. Phải: Trái Đất đi quanh Mặt Trời, 365 ngày.', en: 'Left: the Earth spins, one turn in 24 hours. Right: the Earth goes around the Sun, 365 days.' } } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
