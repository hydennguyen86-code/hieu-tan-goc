/* [Opus-A] p7-braking - Tốc độ và an toàn giao thông / Speed and road safety (KHTN 7, Bài 11).
 * Builds on p7-speed (s = v × t) and p7-friction (tyre-road friction, wet roads, locked wheels).
 * All numbers in figures and the lab are illustrative (constant braking force model: g = 10 m/s^2, mu dry 0.7, wet 0.4).
 * No Vietnamese legal figures are quoted on purpose; regulations are mentioned only as "current rules, may change".
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', BLUE = '#2563eb', RED = '#dc2626', GREEN = '#15803d', MUTED = '#64748b', PURPLE = '#7c3aed';

  function car(x, y) { // x = front bumper
    return '<rect x="' + (x - 58) + '" y="' + (y + 8) + '" width="58" height="20" rx="6" fill="' + BLUE + '" stroke="#1e3a8a" stroke-width="2.5"/>' +
      '<path d="M' + (x - 46) + ',' + (y + 8) + ' L' + (x - 38) + ',' + (y - 5) + ' L' + (x - 17) + ',' + (y - 5) + ' L' + (x - 8) + ',' + (y + 8) + ' Z" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="2.5"/>' +
      '<circle cx="' + (x - 45) + '" cy="' + (y + 29) + '" r="7" fill="#0f172a"/><circle cx="' + (x - 13) + '" cy="' + (y + 29) + '" r="7" fill="#0f172a"/>';
  }
  function bar(x1, x2, y, color) { return '<rect x="' + x1 + '" y="' + y + '" width="' + (x2 - x1) + '" height="14" rx="3" fill="' + color + '"/>'; }
  function tick(x, y1, y2) { return '<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + y2 + '" stroke="' + INK + '" stroke-width="2.5"/>'; }

  /* Figure 1 (why): the two stretches of a stop */
  var figTwo = '<svg viewBox="0 0 680 270" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="680" height="270" fill="#f8fafc"/>' +
    '<rect x="0" y="120" width="680" height="56" fill="#57534e"/>' +
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(function (i) { return '<rect x="' + (i * 50) + '" y="146" width="28" height="4" fill="#f8fafc" opacity="0.8"/>'; }).join('') +
    car(110, 128) +
    // eye = "sees the danger"
    '<ellipse cx="110" cy="70" rx="22" ry="12" fill="#fff" stroke="' + INK + '" stroke-width="3"/><circle cx="110" cy="70" r="6" fill="' + INK + '"/>' +
    T(110, 24, 'Thấy nguy hiểm', 'Danger seen', { size: 15, weight: 800, fill: INK }) +
    tick(110, 90, 200) + tick(330, 190, 214) + tick(630, 186, 214) +
    bar(110, 330, 194, PURPLE) + bar(330, 630, 194, RED) +
    T(220, 236, 'Quãng đường phản ứng', 'Thinking distance', { size: 15, weight: 800, fill: PURPLE }) +
    T(480, 236, 'Quãng đường phanh', 'Braking distance', { size: 15, weight: 800, fill: RED }) +
    T(232, 96, 'chưa phanh, xe giữ nguyên tốc độ', 'no braking yet: full speed', { size: 16, fill: PURPLE, weight: 700 }) +
    T(480, 96, 'đang phanh, chậm dần nhờ ma sát', 'braking: friction slows it down', { size: 16, fill: RED, weight: 700 }) +
    '<rect x="626" y="112" width="12" height="72" fill="#fde047" stroke="#713f12" stroke-width="2.5"/>' +
    T(632, 24, 'Dừng', 'Stop', { size: 15, weight: 800, fill: INK }) +
    '</svg>';

  /* Figure 2 (why): double the speed - to scale with the lab model (8 px per metre) */
  function row(y, speedLabel, rd, br) {
    var x0 = 150, k = 8, xa = x0 + rd * k, xb = xa + br * k;
    return T(70, y + 12, speedLabel, speedLabel, { size: 17, weight: 800, fill: INK }) +
      bar(x0, xa, y, PURPLE) + bar(xa, xb, y, RED) + tick(x0, y - 6, y + 20) + tick(xb, y - 6, y + 20) +
      T((x0 + xa) / 2, y + 40, rd.toFixed(1).replace('.', ',') + ' m', rd.toFixed(1) + ' m', { size: 14, weight: 800, fill: PURPLE }) +
      T((xa + xb) / 2, y + 40, br.toFixed(1).replace('.', ',') + ' m', br.toFixed(1) + ' m', { size: 14, weight: 800, fill: RED });
  }
  var figDouble = '<svg viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="230" fill="#f8fafc"/>' +
    T(320, 28, 'Đường khô, phản ứng 1 s (số minh hoạ)', 'Dry road, 1 s reaction (illustrative numbers)', { size: 15, weight: 700, fill: MUTED }) +
    row(70, '40 km/h', 11.1, 8.8) + row(150, '80 km/h', 22.2, 35.3) +
    T(500, 84, 'phần tím gấp 2', 'purple part: x2', { size: 14, weight: 800, fill: PURPLE }) + T(500, 122, 'phần đỏ gấp 4', 'red part: x4', { size: 14, weight: 800, fill: RED }) +
    '</svg>';

  /* Figure 4 (apply): the time gap to the vehicle ahead */
  var figGap = '<svg viewBox="0 0 640 200" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="200" fill="#f8fafc"/>' +
    '<rect x="0" y="80" width="640" height="56" fill="#57534e"/>' +
    car(170, 88) + car(560, 88) +
    '<rect x="350" y="70" width="10" height="76" fill="#f8fafc" stroke="' + INK + '" stroke-width="2"/>' +
    T(355, 30, 'cột mốc', 'roadside post', { size: 14, weight: 700, fill: INK }) +
    '<line x1="175" y1="160" x2="495" y2="160" stroke="' + GREEN + '" stroke-width="4" stroke-dasharray="8 6"/>' +
    T(335, 186, 'xe sau tới cột mốc muộn hơn xe trước mấy giây?', 'how many seconds after the car ahead does it reach the post?', { size: 14, weight: 700, fill: GREEN }) +
    '</svg>';

  /* ---------- Picture-first kit (SPEC §21): one idea per picture, short labels ---------- */
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function ln(x1, y1, x2, y2, color, w, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>'; }
  function arr(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 13, hw = 8, bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a), px = -Math.sin(a) * hw, py = Math.cos(a) * hw;
    return ln(x1, y1, bx.toFixed(1), by.toFixed(1), color, w || 5) + '<path d="M' + x2 + ',' + y2 + ' L' + (bx + px).toFixed(1) + ',' + (by + py).toFixed(1) + ' L' + (bx - px).toFixed(1) + ',' + (by - py).toFixed(1) + ' Z" fill="' + color + '"/>';
  }
  function road(y, x, w) { return '<rect x="' + (x || 0) + '" y="' + y + '" width="' + (w || 400) + '" height="26" fill="#57534e"/>'; }
  function dot(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="6" fill="#fff" stroke="' + INK + '" stroke-width="2"/>'; }
  function eye(cx, cy) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="26" ry="14" fill="#fff" stroke="' + INK + '" stroke-width="3"/><circle cx="' + cx + '" cy="' + cy + '" r="7" fill="' + INK + '"/>'; }
  function brain(cx, cy) {
    return '<path d="M' + (cx - 28) + ',' + (cy + 6) + ' Q' + (cx - 34) + ',' + (cy - 20) + ' ' + (cx - 10) + ',' + (cy - 22) + ' Q' + cx + ',' + (cy - 34) + ' ' + (cx + 14) + ',' + (cy - 22) + ' Q' + (cx + 36) + ',' + (cy - 18) + ' ' + (cx + 28) + ',' + (cy + 6) +
      ' Q' + (cx + 20) + ',' + (cy + 22) + ' ' + cx + ',' + (cy + 16) + ' Q' + (cx - 22) + ',' + (cy + 24) + ' ' + (cx - 28) + ',' + (cy + 6) + ' Z" fill="#fbcfe8" stroke="#9d174d" stroke-width="3"/>' +
      '<path d="M' + cx + ',' + (cy - 22) + ' Q' + (cx - 6) + ',' + (cy - 4) + ' ' + cx + ',' + (cy + 14) + '" fill="none" stroke="#9d174d" stroke-width="2.5"/>';
  }
  function pedal(cx, cy) {
    return '<rect x="' + (cx - 10) + '" y="' + (cy - 26) + '" width="8" height="44" fill="#475569"/><rect x="' + (cx - 26) + '" y="' + (cy + 14) + '" width="40" height="12" rx="4" fill="#334155" transform="rotate(-15 ' + cx + ' ' + (cy + 20) + ')"/>' +
      '<path d="M' + (cx - 30) + ',' + (cy + 8) + ' L' + (cx - 30) + ',' + (cy - 14) + ' Q' + (cx - 28) + ',' + (cy - 24) + ' ' + (cx - 16) + ',' + (cy - 22) + ' Q' + (cx + 2) + ',' + (cy - 8) + ' ' + (cx + 22) + ',' + (cy - 2) + ' Q' + (cx + 30) + ',' + cy + ' ' + (cx + 28) + ',' + (cy + 8) + ' Z" fill="' + BLUE + '" stroke="#1e3a8a" stroke-width="2.5"/>';
  }
  function post(x, y) { return '<rect x="' + (x - 6) + '" y="' + y + '" width="12" height="44" fill="#fde047" stroke="#713f12" stroke-width="2.5"/>'; }
  function cloud(cx, cy) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="34" ry="14" fill="#cbd5e1"/><circle cx="' + (cx - 12) + '" cy="' + (cy - 8) + '" r="14" fill="#cbd5e1"/><circle cx="' + (cx + 10) + '" cy="' + (cy - 12) + '" r="16" fill="#cbd5e1"/>' +
      [-18, -4, 10, 24].map(function (d) { return ln(cx + d, cy + 18, cx + d - 5, cy + 30, BLUE, 3); }).join('');
  }
  function phone(cx, cy) { return '<rect x="' + (cx - 11) + '" y="' + (cy - 18) + '" width="22" height="36" rx="4" fill="#0f172a"/><rect x="' + (cx - 8) + '" y="' + (cy - 13) + '" width="16" height="24" fill="#93c5fd"/>'; }
  var LP = { size: 18, weight: 800, fill: PURPLE }, LR = { size: 18, weight: 800, fill: RED }, LI = { size: 18, weight: 700, fill: INK };

  /* 1. reaction: see, decide, press - about 1 s */
  var picReact = pic(eye(70, 66) + arr(104, 66, 150, 66, MUTED, 4) + brain(200, 70) + arr(240, 66, 286, 66, MUTED, 4) + pedal(330, 66) +
    T(70, 124, 'thấy', 'see', LI) + T(200, 124, 'quyết định', 'decide', LI) + T(330, 124, 'đạp phanh', 'brake', LI) +
    ln(40, 166, 360, 166, PURPLE, 4) + ln(40, 156, 40, 176, PURPLE, 4) + ln(360, 156, 360, 176, PURPLE, 4) +
    T(200, 200, 'khoảng 1 giây', 'about 1 second', LP), 228);
  /* 2. thinking distance: no braking, even dots = same speed */
  var picThink = pic(T(200, 38, 's = v × t', 's = v × t', { size: 30, weight: 800, fill: PURPLE }) +
    T(170, 74, 'chấm cách đều: chưa phanh', 'even dots: no braking yet', { size: 18, weight: 700, fill: INK }) +
    road(120) + [50, 120, 190, 260].map(function (x) { return dot(x, 133); }).join('') + car(330, 84) +
    '<rect x="50" y="160" width="280" height="14" rx="3" fill="' + PURPLE + '"/>' + T(200, 202, 'quãng đường phản ứng', 'thinking distance', LP), 232);
  /* 3. braking distance: friction slows the car, dots get closer (gaps 7 : 5 : 3 : 1) */
  var picBrake = pic(T(170, 34, 'chấm sít dần: chậm dần', 'dots closer: slowing down', { size: 18, weight: 700, fill: INK }) +
    road(120) + [40, 180, 340, 360].map(function (x) { return dot(x, 133); }).join('') + car(280, 84) +
    arr(262, 133, 206, 133, '#f87171', 5) + T(200, 92, 'ma sát', 'friction', { size: 18, weight: 800, fill: RED, anchor: 'end' }) +
    '<rect x="40" y="160" width="320" height="14" rx="3" fill="' + RED + '"/>' + T(200, 202, 'quãng đường phanh', 'braking distance', LR), 232);
  /* 4. stopping distance = thinking + braking, must be shorter than the gap to the danger */
  var picStop = pic(T(220, 30, 'quãng đường dừng xe', 'stopping distance', { size: 18, weight: 800, fill: INK }) +
    ln(100, 64, 340, 64, INK, 3) + ln(100, 56, 100, 72, INK, 3) + ln(340, 56, 340, 72, INK, 3) +
    road(112) + car(100, 76) + post(374, 68) + T(374, 58, '!', '!', { size: 20, weight: 800, fill: RED }) +
    '<rect x="100" y="150" width="120" height="14" rx="3" fill="' + PURPLE + '"/><rect x="220" y="150" width="120" height="14" rx="3" fill="' + RED + '"/>' +
    T(160, 190, 'phản ứng', 'thinking', LP) + T(280, 190, 'phanh', 'braking', LR), 222);

  /* why four times: the same speed lost every second */
  var picLoss = pic(T(380, 30, 'tốc độ', 'speed', { size: 18, weight: 700, fill: MUTED, anchor: 'end' }) + ln(30, 190, 380, 190, INK, 3) +
    [150, 100, 50].map(function (h, i) { return '<rect x="' + (48 + i * 90) + '" y="' + (190 - h) + '" width="44" height="' + h + '" rx="4" fill="' + BLUE + '"/>'; }).join('') +
    ln(318, 190, 362, 190, BLUE, 6) +
    [1, 2, 3].map(function (i) { return T(70 + i * 90, 190 - 150 + i * 50 - 12, '−7 m/s', '−7 m/s', { size: 18, weight: 800, fill: RED }); }).join('') +
    [0, 1, 2, 3].map(function (i) { return T(70 + i * 90, 214, i + ' s', i + ' s', { size: 18, weight: 700, fill: INK }); }).join(''), 226);
  /* speed-time sketch: v and 2v, same slope (same braking force) */
  function vt(inner) {
    return arr(60, 190, 370, 190, INK, 3) + arr(60, 190, 60, 22, INK, 3) +
      T(70, 30, 'tốc độ', 'speed', { size: 18, weight: 700, fill: INK, anchor: 'start' }) + T(376, 214, 'thời gian', 'time', { size: 18, weight: 700, fill: INK, anchor: 'end' }) + inner;
  }
  var picTwice = pic(vt(ln(60, 120, 160, 190, GREEN, 6) + ln(60, 50, 260, 190, RED, 6) +
    T(48, 126, 'v', 'v', { size: 18, weight: 800, fill: GREEN, anchor: 'end' }) + T(48, 56, '2v', '2v', { size: 18, weight: 800, fill: RED, anchor: 'end' }) +
    T(160, 214, 't', 't', { size: 18, weight: 800, fill: GREEN }) + T(260, 214, '2t', '2t', { size: 18, weight: 800, fill: RED }) +
    T(212, 96, 'gấp đôi số giây', 'twice the seconds', { size: 18, weight: 800, fill: RED, anchor: 'start' })), 240);
  var picHalf = pic(vt(ln(60, 60, 300, 190, RED, 6) + ln(60, 125, 300, 125, PURPLE, 3, '8 6') +
    T(48, 66, 'v', 'v', { size: 18, weight: 800, fill: RED, anchor: 'end' }) +
    T(200, 96, 'tốc độ TB = v : 2', 'average = v / 2', { size: 18, weight: 800, fill: PURPLE, anchor: 'start' })), 240);
  /* distance = average speed x time: 2 x 2 = 4 */
  function blocks(x, y, n, m, c) {
    var s = '';
    for (var i = 0; i < n; i++) for (var j = 0; j < m; j++) s += '<rect x="' + (x + j * 56) + '" y="' + (y + i * 40) + '" width="56" height="40" fill="' + c + '" stroke="#fff" stroke-width="3"/>';
    return s;
  }
  var picFour = pic(T(200, 30, 'quãng đường = tốc độ TB × thời gian', 'distance = average speed × time', { size: 18, weight: 800, fill: INK }) +
    blocks(50, 120, 1, 1, '#fca5a5') + T(78, 186, 'v', 'v', { size: 20, weight: 800, fill: INK }) +
    blocks(170, 80, 2, 2, RED) + T(226, 186, '2v', '2v', { size: 20, weight: 800, fill: INK }) +
    T(340, 134, '× 4', '× 4', { size: 32, weight: 800, fill: RED }) +
    T(200, 220, 'gấp 3 tốc độ: 3 × 3 = 9', '3 times the speed: 3 × 3 = 9', { size: 18, weight: 700, fill: MUTED }), 246);

  /* wet road vs phone: which stretch grows? */
  function stretch(y, label, p, r) {
    return T(140, y + 2, label[0], label[1], { size: 18, weight: 800, fill: INK, anchor: 'end' }) +
      '<rect x="150" y="' + (y - 12) + '" width="' + p + '" height="18" rx="3" fill="' + PURPLE + '"/><rect x="' + (150 + p) + '" y="' + (y - 12) + '" width="' + r + '" height="18" rx="3" fill="' + RED + '"/>';
  }
  var picWetPhone = pic(ln(290, 14, 290, 196, MUTED, 2, '6 5') +
    stretch(40, ['bình thường', 'normal'], 60, 80) + stretch(104, ['đường ướt', 'wet road'], 60, 140) + stretch(168, ['điện thoại', 'phone'], 120, 80), 212);
  /* keep a gap, bigger in the rain */
  var picGap = pic(T(20, 28, 'Trời khô', 'Dry', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    road(80) + car(120, 44) + car(300, 44) + T(181, 36, 'cách', 'gap', { size: 18, weight: 800, fill: GREEN }) + arr(181, 64, 126, 64, GREEN, 4) + arr(181, 64, 236, 64, GREEN, 4) +
    T(20, 136, 'Trời mưa: xa hơn', 'Rain: further apart', { size: 18, weight: 800, fill: INK, anchor: 'start' }) + cloud(352, 140) +
    road(230) + car(70, 194) + car(300, 194) + arr(156, 214, 74, 214, GREEN, 4) + arr(156, 214, 238, 214, GREEN, 4), 270);

  /* Summary map: stopping distance in the middle, five picture branches */
  var figMap2 = (function () {
    function cell(x, y, inner, vi, en, stroke, w) {
      w = w || 240;
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="190" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + inner +
        T(x + w / 2, y + 152, vi, en, { size: 19, weight: 800, fill: INK });
    }
    var s = '<svg viewBox="0 0 760 600" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="600" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="4" fill="none"><path d="M380,300 L130,200"/><path d="M380,300 L380,200"/><path d="M380,300 L630,200"/><path d="M380,300 L230,400"/><path d="M380,300 L530,400"/></g>';
    s += cell(10, 10, eye(70, 60) + T(160, 70, 's = v × t', 's = v × t', { size: 26, weight: 800, fill: PURPLE }) + '<rect x="40" y="100" width="180" height="16" rx="3" fill="' + PURPLE + '"/>',
      'Phản ứng = v × t', 'Thinking = v × t', PURPLE);
    s += cell(260, 10, blocks(290, 46, 1, 1, '#fca5a5') + blocks(380, 26, 2, 2, RED),
      'Phanh: tốc độ ×2 → ×4', 'Braking: speed ×2 → ×4', RED);
    s += cell(510, 10, cloud(580, 50) + '<rect x="540" y="100" width="40" height="16" rx="3" fill="' + PURPLE + '"/><rect x="580" y="100" width="140" height="16" rx="3" fill="' + RED + '"/>',
      'Đường ướt: phanh dài', 'Wet road: longer braking', RED);
    s += cell(85, 400, phone(130, 455) + '<rect x="160" y="450" width="130" height="16" rx="3" fill="' + PURPLE + '"/><rect x="290" y="450" width="50" height="16" rx="3" fill="' + RED + '"/>',
      'Điện thoại: phản ứng dài', 'Phone: longer thinking', PURPLE, 290);
    s += cell(385, 400, road(470, 400, 260) + car(480, 434) + car(640, 434) + arr(540, 506, 484, 506, GREEN, 4) + arr(540, 506, 580, 506, GREEN, 4),
      'Chậm lại, giữ khoảng cách', 'Slow down, keep a gap', GREEN, 290);
    s += '<rect x="215" y="245" width="330" height="110" rx="18" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(380, 280, 'QUÃNG ĐƯỜNG DỪNG XE', 'STOPPING DISTANCE', { size: 24, weight: 800, fill: '#1e3a8a' }) +
      '<rect x="245" y="322" width="130" height="16" rx="3" fill="' + PURPLE + '"/><rect x="375" y="322" width="140" height="16" rx="3" fill="' + RED + '"/>';
    return s + '</svg>';
  })();

  // Distances share one scale: 7 px per metre, in both versions.
  function bridgeRoad(showDistance) {
    if (showDistance) {
      return KL.svg.card(
        KL.svg.t(200, 35, 'Xe chạy 14 m/s', 'Vehicle at 14 m/s', { size: 23, fill: '#152e48' }) +
        '<rect x="55" y="104" width="98" height="35" rx="5" fill="#ddd6fe" stroke="#5b21b6"/>' +
        '<rect x="153" y="104" width="98" height="35" rx="5" fill="#fee2e2" stroke="#991b1b"/>' +
        KL.svg.t(104, 87, '1 s', '1 s', { size: 22, fill: '#152e48' }) +
        KL.svg.t(202, 128, '14 m', '14 m', { size: 22, fill: '#152e48' }) +
        KL.svg.t(104, 128, '14 m', '14 m', { size: 22, fill: '#152e48' }) +
        KL.svg.t(104, 170, 'Phản ứng', 'Reaction', { size: 21, fill: '#152e48' }) +
        KL.svg.t(202, 170, 'Phanh', 'Braking', { size: 21, fill: '#152e48' }) +
        '<path d="M55 213V225H251V213" fill="none" stroke="#31557a" stroke-width="3"/>' +
        KL.svg.t(153, 258, '28 m', '28 m', { size: 23, fill: '#152e48' }), 275);
    }
    return KL.svg.card(
      KL.svg.t(200, 35, 'Xe chạy 12 m/s', 'Vehicle at 12 m/s', { size: 23, fill: '#152e48' }) +
      '<rect x="55" y="104" width="84" height="35" rx="5" fill="#ddd6fe" stroke="#5b21b6"/>' +
      '<rect x="139" y="104" width="126" height="35" rx="5" fill="#fee2e2" stroke="#991b1b"/>' +
      KL.svg.t(98, 87, '1 s', '1 s', { size: 22, fill: '#152e48' }) +
      KL.svg.t(202, 128, '18 m', '18 m', { size: 22, fill: '#152e48' }) +
      KL.svg.t(98, 128, '?', '?', { size: 22, fill: '#152e48' }) +
      KL.svg.t(92, 170, 'Phản ứng', 'Reaction', { size: 21, fill: '#152e48' }) +
      KL.svg.t(228, 170, 'Phanh', 'Braking', { size: 21, fill: '#152e48' }) +
      '<path d="M55 213V225H265V213" fill="none" stroke="#31557a" stroke-width="3"/>' +
      KL.svg.t(160, 258, '?', '?', { size: 23, fill: '#152e48' }), 275);
  }

  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 8.1 "Contact Forces", CC BY-NC 4.0; words and pictures our own) */
  /* 14 m/s, 1 s reaction: dry road 14 m + 14 m (14² : (2 · 7) = 14) at 6 px/m from x = 110. Wet road: only question marks, so neither part gives the answer away. */
  var BRK_PX_M = 6, BRK_X0 = 110;
  var picWetRoadQ = pic(T(200, 30, '14 m/s · 1 s', '14 m/s · 1 s', { size: 22, weight: 800, fill: INK }) +
    T(16, 66, 'Đường khô', 'Dry road', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    T(BRK_X0 + 7 * BRK_PX_M, 82, '14 m', '14 m', { size: 18, weight: 800, fill: PURPLE }) + T(BRK_X0 + 21 * BRK_PX_M, 82, '14 m', '14 m', { size: 18, weight: 800, fill: RED }) +
    '<rect class="brk-think" x="' + BRK_X0 + '" y="90" width="' + 14 * BRK_PX_M + '" height="22" rx="3" fill="' + PURPLE + '"/>' +
    '<rect class="brk-brake" x="' + (BRK_X0 + 14 * BRK_PX_M) + '" y="90" width="' + 14 * BRK_PX_M + '" height="22" rx="3" fill="' + RED + '"/>' +
    T(BRK_X0 + 28 * BRK_PX_M + 8, 107, '= 28 m', '= 28 m', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    ln(14, 132, 386, 132, '#cbd5e1', 2, '6 6') +
    T(16, 162, 'Đường ướt', 'Wet road', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    [150, 170, 190].map(function (x) { return ln(x, 148, x - 5, 160, BLUE, 3); }).join('') +
    T(BRK_X0 + 5 * BRK_PX_M, 208, 'phản ứng ?', 'thinking ?', { size: 18, weight: 800, fill: PURPLE }) +
    T(BRK_X0 + 22 * BRK_PX_M, 208, 'phanh ?', 'braking ?', { size: 18, weight: 800, fill: RED }), 240);

  KL.registerLesson({
    id: 'p7-braking',
    version: 7,
    minutes: 35,
    summary: { vi: 'Vì sao chạy nhanh gấp đôi lại cần khoảng cách dừng xe nhiều hơn gấp đôi, và vì sao liếc điện thoại một giây cũng nguy hiểm.', en: 'Why going twice as fast needs more than twice the distance to stop, and why a one-second glance at a phone is dangerous.' },

    terms: [
      { vi: 'thời gian phản ứng', en: 'reaction time' },
      { vi: 'quãng đường phản ứng', en: 'thinking distance', note: { vi: 'còn gọi là reaction distance', en: 'also called reaction distance' } },
      { vi: 'quãng đường phanh', en: 'braking distance' },
      { vi: 'quãng đường dừng xe', en: 'stopping distance' },
      { vi: 'khoảng cách an toàn', en: 'safe following distance' },
      { vi: 'giới hạn tốc độ', en: 'speed limit' },
      { vi: 'ma sát giữa lốp và mặt đường', en: 'tyre-road friction' },
      { vi: 'mất tập trung', en: 'distraction' },
      { vi: 'lực hãm', en: 'braking force' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-11-30',
        title: { vi: 'Ảnh hưởng của tốc độ đến an toàn giao thông', en: 'Speed and road safety' },
        url: 'https://www.youtube.com/watch?v=F1Pb0wh_mpk' },
      { kind: 'video', lang: 'en', source: 'Cognito', verified: '2026-11-30',
        title: { vi: 'Quãng đường phản ứng và quãng đường phanh', en: 'Thinking and braking distances' },
        url: 'https://www.youtube.com/watch?v=q0yjYZdTS3I' },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: { vi: 'Tìm thêm: thời gian phản ứng và khoảng cách an toàn khi lái xe', en: 'More: reaction time and safe following distance (Vietnamese search)' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('thời gian phản ứng khoảng cách an toàn quãng đường phanh') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Tìm thêm: thí nghiệm đo thời gian phản ứng bằng thước rơi (tiếng Anh)', en: 'More: the ruler-drop reaction time experiment' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('ruler drop reaction time experiment') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Bố lái ô tô 40 km/h trên đường khô. Một quả bóng lăn ra đường, bố phanh, và xe dừng lại sau gần 20 m kể từ lúc bố thấy quả bóng. Hôm khác, bố đi đúng đoạn đường đó nhưng nhanh gấp đôi, 80 km/h. Coi như lần nào bố cũng phản ứng mất 1 giây, và xe giảm tốc đều như nhau khi phanh.', en: 'Dad drives at 40 km/h on a dry road. A ball rolls into the road; he brakes and the car stops nearly 20 m from where he first saw the ball. Another day he drives the same road at 80 km/h, twice as fast. Assume he reacts in 1 second each time and the car slows down evenly by the same amount.' },
        prompt: { vi: 'Ở 80 km/h, từ lúc thấy quả bóng đến lúc dừng hẳn, xe cần quãng đường khoảng bao nhiêu?', en: 'At 80 km/h, how much distance does the car need from seeing the ball to stopping?' },
        options: [
          { text: { vi: 'Vẫn gần 20 m, vì phanh vẫn tốt như cũ.', en: 'Still nearly 20 m, because the brakes are just as good.' } },
          { text: { vi: 'Khoảng 40 m, gấp đôi, vì tốc độ gấp đôi.', en: 'About 40 m, double, because the speed is doubled.' } },
          { text: { vi: 'Nhiều hơn gấp đôi, khoảng gần 60 m.', en: 'More than double, nearly 60 m.' } }
        ],
        answer: 2,
        reveal: { vi: 'Nhiều hơn gấp đôi. Quãng đường xe đi trong lúc bố chưa kịp phanh tăng gấp đôi (từ khoảng 11 m lên 22 m), còn quãng đường phanh tăng gấp bốn (từ khoảng 9 m lên 35 m). Cộng lại được gần 58 m, tức gần gấp ba. Số liệu chỉ để minh hoạ, nhưng quy luật "gấp đôi tốc độ, gấp bốn quãng đường phanh" là thật khi lực hãm không đổi.', en: 'More than double. The distance covered before Dad even brakes doubles (about 11 m to 22 m), but the braking distance goes up four times (about 9 m to 35 m). Together that is nearly 58 m, almost three times as much. The numbers are illustrative, but the pattern "double the speed, four times the braking distance" is real.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Một chiếc ô tô đang chạy thì người lái thấy vật cản ở phía trước 40 m. Con chọn tốc độ, mặt đường và thời gian phản ứng của người lái, rồi bấm **Nguy hiểm!**. Đoạn **tím** là lúc người lái còn đang phản ứng, đoạn **đỏ** là lúc xe đang phanh. Mọi con số ở đây chỉ để minh hoạ.', en: 'A car is moving when the driver spots an obstacle 40 m ahead. Choose the speed, the road and the driver\'s reaction time, then press **Danger!**. The **purple** stretch is while the driver reacts, the **red** stretch is while the car brakes. All numbers here are illustrative.' },
        widget: 'p7-braking/stop-lab',
        tasks: [
          { id: 'wet-max', auto: true, text: { vi: 'Chọn đường ướt, phản ứng 1 s. Trong các nút tốc độ, con tìm mức cao nhất mà xe vẫn dừng kịp. (Con cần thử cả tốc độ đó và tốc độ cao hơn nó 10 km/h.)', en: 'Wet road, 1 s reaction: among the speed buttons, find the highest one that still stops in time. (Try that speed and the one 10 km/h above it.)' } },
          { id: 'double', auto: true, text: { vi: 'Giữ nguyên mặt đường và thời gian phản ứng. Con thử một tốc độ, rồi thử gấp đôi tốc độ đó (ví dụ 30 và 60). Mỗi đoạn dài ra mấy lần?', en: 'Keep the road and reaction time, try one speed and then double it (for example 30 and 60). How many times longer is each stretch?' } },
          { id: 'wet', auto: true, text: { vi: 'Giữ nguyên tốc độ và thời gian phản ứng, con thử đường khô rồi đường ướt. Đoạn nào thay đổi?', en: 'Same speed and reaction time: try a dry road, then a wet one. Which stretch changes?' } },
          { id: 'phone', auto: true, text: { vi: 'Giữ nguyên tốc độ và mặt đường, con thử người lái tập trung rồi người lái đang liếc điện thoại. Đoạn nào thay đổi?', en: 'Same speed and road: try a focused driver, then one glancing at a phone. Which stretch changes?' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Trong thí nghiệm, xe không dừng ngay khi thấy nguy hiểm. Luôn có hai đoạn nối tiếp nhau. Ta dùng lại hai bài trước: tốc độ (s = v × t) và ma sát giữa lốp với mặt đường.', en: 'In the lab the car never stops the moment danger appears. There are always two stretches, one after the other. We use the two earlier lessons again: speed (s = v × t) and friction between tyre and road.' } },
          { type: 'chain', title: { vi: 'Từ lúc thấy nguy hiểm đến lúc xe dừng', en: 'From seeing danger to standing still' }, items: [
            { svg: picReact,
              alt: { vi: 'Mắt thấy, não quyết định, chân đạp phanh. Cả quá trình mất khoảng 1 giây; người này khác người kia, lúc mệt thì lâu hơn.', en: 'Eyes see, brain decides, foot brakes. It all takes about 1 second; it varies from person to person and is longer when tired.' },
              text: { vi: 'Mắt thấy, não quyết định, chân đạp phanh: mất một **thời gian phản ứng**, thường khoảng 1 giây (tuỳ người, tuỳ lúc).', en: 'Eyes see, brain decides, foot moves to the brake: this takes a **reaction time**, often about 1 second (it varies).' } },
            { svg: picThink,
              alt: { vi: 'Xe chạy trên đường, các chấm vị trí cách đều nhau: chưa phanh, tốc độ không đổi. Đoạn tím là quãng đường phản ứng, s = v × t.', en: 'A car on the road; its position dots are evenly spaced: no braking, steady speed. The purple stretch is the thinking distance, s = v × t.' },
              text: { vi: 'Lúc ấy xe **chưa phanh**, chạy nguyên tốc độ: **quãng đường phản ứng = tốc độ × thời gian phản ứng**.', en: 'Meanwhile the car has **not braked yet** and keeps its full speed: **thinking distance = speed × reaction time**.' } },
            { svg: picBrake,
              alt: { vi: 'Các chấm vị trí sít dần: xe chậm dần. Mũi tên ma sát hướng ngược chiều chuyển động. Đoạn đỏ là quãng đường phanh.', en: 'The position dots get closer: the car slows down. The friction arrow points against the motion. The red stretch is the braking distance.' },
              text: { vi: 'Phanh ăn vào: ma sát giữa lốp và mặt đường cản xe, xe chậm dần rồi dừng. Đoạn này là **quãng đường phanh**.', en: 'Once the brakes bite, tyre-road friction holds the car back; it slows down and stops. This stretch is the **braking distance**.' } },
            { svg: picStop,
              alt: { vi: 'Đoạn tím (phản ứng) cộng đoạn đỏ (phanh) là quãng đường dừng xe. Xe dừng trước cột báo nguy hiểm.', en: 'The purple stretch (thinking) plus the red stretch (braking) is the stopping distance. The car stops before the danger post.' },
              text: { vi: '**Quãng đường dừng xe = quãng đường phản ứng + quãng đường phanh**. Nó phải ngắn hơn khoảng cách tới nguy hiểm.', en: '**Stopping distance = thinking distance + braking distance**. It must be shorter than the gap to the danger.' } }
          ] },
          { type: 'check', question: { id: 'c-react', type: 'mcq',
            prompt: { vi: 'Xe chạy 20 m/s. Người lái mất 1,5 s mới đạp phanh. Quãng đường phản ứng là bao nhiêu?', en: 'A car goes at 20 m/s. The driver takes 1.5 s to press the brake. What is the thinking distance?' },
            options: [
              { text: { vi: '30 m', en: '30 m' }, correct: true, feedback: { vi: 'Xe chưa phanh nên đi đều 20 m mỗi giây: 20 × 1,5 cho kết quả 30 m.', en: 'No braking yet, so it covers 20 m every second: 20 × 1.5 gives 30 m.' } },
              { text: { vi: '0 m, vì người lái chưa làm gì', en: '0 m, because the driver has not done anything yet' }, feedback: { vi: 'Người lái chưa phanh, nhưng xe thì vẫn đang chạy. Trong đoạn này xe vẫn chạy nguyên tốc độ.', en: 'The driver has not braked, but the car is still moving. During this stretch the car still keeps its full speed.' } },
              { text: { vi: 'Khoảng 13 m (20 : 1,5)', en: 'About 13 m (20 / 1.5)' }, feedback: { vi: 'Quãng đường = tốc độ × thời gian, không phải chia. Đi lâu hơn thì phải đi được xa hơn, chứ không ngắn đi.', en: 'Distance = speed × time, not divided. Moving for longer must take you further, not less far.' } }
            ],
            explain: { vi: 'Quãng đường phản ứng = tốc độ × thời gian phản ứng, vì trong lúc đó xe giữ nguyên tốc độ.', en: 'Thinking distance = speed × reaction time, because the car keeps its speed during that time.' } } },
          { type: 'chain', title: { vi: 'Vì sao tốc độ gấp đôi thì quãng đường phanh khoảng gấp bốn?', en: 'Why does double the speed give about four times the braking distance?' }, items: [
            { svg: picLoss,
              alt: { vi: 'Cột tốc độ sau mỗi giây phanh: mỗi giây thấp đi cùng một lượng, 7 m/s, cho tới 0.', en: 'Speed bars after each second of braking: each second they drop by the same amount, 7 m/s, down to 0.' },
              text: { vi: 'Giả sử lực hãm (do ma sát) không đổi: mỗi giây xe mất **cùng một lượng tốc độ**, ví dụ 7 m/s.', en: 'Suppose the braking force (from friction) stays the same: the car loses **the same amount of speed every second**, for example 7 m/s.' } },
            { svg: picTwice,
              alt: { vi: 'Đồ thị tốc độ theo thời gian: xe bắt đầu ở v dừng sau t giây; xe bắt đầu ở 2v giảm cùng độ dốc và dừng sau 2t giây.', en: 'Speed-time sketch: a car starting at v stops after t seconds; a car starting at 2v drops at the same slope and stops after 2t seconds.' },
              text: { vi: 'Nhanh gấp đôi thì có gấp đôi tốc độ phải "xả" đi, nên cần **gấp đôi số giây** để dừng.', en: 'Twice as fast means twice as much speed to get rid of, so it takes **twice as many seconds** to stop.' } },
            { svg: picHalf,
              alt: { vi: 'Tốc độ giảm đều từ v về 0. Đường nét đứt ở giữa: tốc độ trung bình bằng v : 2.', en: 'Speed falls evenly from v to 0. The dashed line in the middle: the average speed is v / 2.' },
              text: { vi: 'Tốc độ giảm đều về 0, nên trung bình bằng nửa tốc độ đầu. Nhanh gấp đôi: **tốc độ trung bình cũng gấp đôi**.', en: 'The speed falls evenly to 0, so the average speed is half the starting speed. Twice as fast: **twice the average speed** too.' } },
            { svg: picFour,
              alt: { vi: 'Quãng đường = tốc độ trung bình × thời gian. Ở v là 1 ô; ở 2v, gấp đôi thời gian và gấp đôi tốc độ trung bình là 2 × 2 = 4 ô. Gấp 3 tốc độ: 3 × 3 = 9.', en: 'Distance = average speed × time. At v it is 1 box; at 2v, twice the time and twice the average speed make 2 × 2 = 4 boxes. Three times the speed: 3 × 3 = 9.' },
              text: { vi: 'Quãng đường = tốc độ trung bình × thời gian, nên quãng đường phanh gấp **2 × 2 = 4 lần**.', en: 'Distance = average speed × time, so the braking distance is **2 × 2 = 4 times** longer.' } }
          ] },
          { type: 'figure', svg: figDouble,
            alt: { vi: 'Hai thanh so sánh, vẽ đúng tỉ lệ theo mô hình. Ở 40 km/h, phản ứng 11,1 m và phanh 8,8 m. Ở 80 km/h, phản ứng 22,2 m và phanh 35,3 m.', en: 'Two bars to scale with the model: at 40 km/h, thinking 11.1 m and braking 8.8 m; at 80 km/h, thinking 22.2 m and braking 35.3 m.' },
            caption: { vi: 'Phần tím gấp đôi, phần đỏ gấp bốn.', en: 'The purple part doubles, the red part grows four times.' } },
          { type: 'callout', kind: 'model', text: { vi: '"Gấp bốn" đến từ **mô hình lực hãm không đổi**: đường phẳng, bánh không khoá cứng, cùng xe, phanh, mặt đường. Xe thật còn tuỳ lốp, tải, dốc, ABS, nhưng vẫn "tăng nhanh hơn tốc độ". Số trong thí nghiệm là minh hoạ.', en: '"Four times" comes from a **constant braking force model**: a level road, wheels not locked, same car, brakes and surface. Real cars also depend on tyres, load, slope and ABS, but it still "grows faster than the speed". The lab numbers are illustrative.' } },
          { type: 'check', question: { id: 'c-four', type: 'mcq',
            prompt: { vi: 'Ở 30 km/h, một xe phanh hết 5 m. Cùng xe, cùng mặt đường, đi 60 km/h thì quãng đường phanh khoảng bao nhiêu?', en: 'At 30 km/h a car brakes to a stop in 5 m. Same car, same road, at 60 km/h: about how long is the braking distance?' },
            options: [
              { text: { vi: 'Khoảng 20 m', en: 'About 20 m' }, correct: true, feedback: { vi: 'Số giây để dừng gấp đôi, tốc độ trung bình cũng gấp đôi, nên quãng đường gấp 4: 5 × 4 = 20 m.', en: 'Twice the seconds to stop and twice the average speed: 5 × 4 = 20 m.' } },
              { text: { vi: 'Khoảng 10 m', en: 'About 10 m' }, feedback: { vi: 'Gấp đôi là đúng cho quãng đường phản ứng, không đúng cho quãng đường phanh. Xe nhanh gấp đôi vừa phanh lâu gấp đôi, vừa đi nhanh gấp đôi trong lúc phanh.', en: 'Doubling is right for the thinking distance, not the braking distance. A car twice as fast brakes for twice as long AND moves twice as fast while braking.' } },
              { text: { vi: 'Vẫn khoảng 5 m', en: 'Still about 5 m' }, feedback: { vi: 'Phanh tốt như cũ nghĩa là mỗi giây giảm cùng một lượng tốc độ. Nhưng có nhiều tốc độ hơn phải giảm, nên cần lâu hơn và xa hơn.', en: 'Brakes just as good means the same speed loss each second. But there is more speed to lose, so it takes longer and further.' } }
            ],
            explain: { vi: 'Với lực hãm không đổi, quãng đường phanh tăng theo "tốc độ nhân tốc độ": gấp đôi tốc độ thì gấp bốn.', en: 'With a constant braking force, braking distance grows with "speed times speed": double the speed, four times the distance.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Đạp phanh là xe dừng ngay."** Không xe nào dừng ngay được. Phanh chỉ làm xe chậm dần, và mức chậm dần bị giới hạn bởi ma sát giữa lốp và mặt đường.', en: '**"Press the brake and the car stops at once."** No vehicle can stop at once. Brakes only slow it down, and how fast it slows is limited by tyre-road friction.' } },
          { type: 'callout', kind: 'warning', text: { vi: 'Lốp thường trên đường nhựa: phanh gấp đến mức bánh khoá cứng, trượt lết thì lực cản **nhỏ đi** (ma sát trượt nhỏ hơn mức lớn nhất của ma sát nghỉ, như bài Ma sát) và xe mất khả năng đánh lái để tránh.', en: 'Ordinary tyres on tarmac: braking so hard that the wheels lock and skid makes the resisting force **smaller** (sliding friction is below the largest static friction, as in the Friction lesson) and you can no longer steer around.' } },
          { type: 'figure', svg: picWetPhone,
            alt: { vi: 'Ba thanh quãng đường dừng xe. Bình thường: tím ngắn, đỏ vừa. Đường ướt: tím như cũ, đỏ dài hơn. Điện thoại: tím dài hơn, đỏ như cũ.', en: 'Three stopping-distance bars. Normal: short purple, medium red. Wet road: same purple, longer red. Phone: longer purple, same red.' },
            caption: { vi: 'Đường ướt: ma sát nhỏ hơn, xe chậm lại từ từ hơn: **phần đỏ dài ra**, phần tím không đổi. Điện thoại, buồn ngủ, rượu bia làm phản ứng chậm: **phần tím dài ra**, phần đỏ không đổi.', en: 'Wet road: less friction, so the car slows down more gently: **the red part grows**, the purple part stays. A phone, sleepiness or alcohol slow the reaction: **the purple part grows**, the red part stays.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Người phản xạ nhanh thì không cần giữ khoảng cách."** Sai. Phản xạ nhanh chỉ rút ngắn phần tím. Phần đỏ do tốc độ và ma sát quyết định, ai lái cũng thế. Và ai mệt hay mất tập trung cũng phản xạ chậm đi.', en: '**"Quick reflexes mean you need no gap."** Wrong. Quick reflexes only shorten the purple part. The red part is set by speed and friction, whoever drives. And everyone reacts more slowly when tired or distracted.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Đường ướt chỉ trơn khi phanh gấp."** Sai. Ma sát nhỏ hơn ở mọi lúc, nên phanh nhẹ cũng cần quãng đường dài hơn.', en: '**"A wet road is only slippery when you brake hard."** Wrong. Friction is lower all the time, so even gentle braking needs more distance.' } },
          { type: 'check', question: { id: 'c-phone', type: 'mcq',
            prompt: { vi: 'Một người lái xe 54 km/h (15 m/s) cúi xuống đọc tin nhắn 2 giây. Trong 2 giây đó xe đi được bao xa mà người lái không nhìn đường?', en: 'A driver at 54 km/h (15 m/s) looks down at a message for 2 seconds. How far does the car travel in those 2 seconds with nobody watching the road?' },
            options: [
              { text: { vi: '30 m, cỡ 7 ô tô nối đuôi nhau', en: '30 m, about 7 cars nose to tail' }, correct: true, feedback: { vi: '15 m/s × 2 s = 30 m. Nếu có gì xuất hiện trong 30 m đó, người lái còn chưa bắt đầu phản ứng.', en: '15 m/s × 2 s = 30 m. If anything appears in those 30 m, the driver has not even started to react.' } },
              { text: { vi: 'Khoảng 7,5 m, tức chừng hai chiếc ô tô nối đuôi nhau', en: 'About 7.5 m, roughly two cars nose to tail' }, feedback: { vi: 'Đó là 15 : 2. Đi lâu hơn thì đi xa hơn, nên phải nhân 15 × 2.', en: 'That is 15 / 2. Moving for longer takes you further, so multiply: 15 × 2.' } },
              { text: { vi: 'Không đáng kể, vì chỉ có 2 giây thì xe chưa kịp đi bao xa', en: 'Hardly any, because in only 2 seconds the car cannot get far' }, feedback: { vi: '"Chỉ 2 giây" nghe ngắn, nhưng ở 15 m/s mỗi giây là 15 m. Thời gian ngắn nhân tốc độ lớn vẫn ra quãng đường dài.', en: '"Only 2 seconds" sounds short, but at 15 m/s each second is 15 m. A short time times a big speed is still a long distance.' } }
            ],
            explain: { vi: 'Mất tập trung kéo dài thời gian phản ứng, và quãng đường phản ứng tăng đúng theo s = v × t.', en: 'Distraction lengthens the reaction time, and the thinking distance grows exactly as s = v × t.' } } },
          { type: 'figure', svg: picGap,
            alt: { vi: 'Hai xe nối đuôi nhau. Trời khô: khoảng cách vừa. Trời mưa: khoảng cách xa hơn. Giới hạn tốc độ thấp hơn ở gần trường học và khu dân cư.', en: 'Two cars one behind the other. Dry: a normal gap. Rain: a bigger gap. Speed limits are lower near schools and homes.' },
            caption: { vi: 'Vì thế có **giới hạn tốc độ** và phải **giữ khoảng cách an toàn**. Theo quy định hiện hành (có thể thay đổi), khoảng cách tối thiểu tăng theo tốc độ, lớn hơn khi mưa, sương mù, đường trơn.', en: 'That is why there are **speed limits** and drivers must **keep a safe gap**. Under current Vietnamese rules (which may change), the minimum gap grows with speed and is bigger in rain, fog or on slippery roads.' } },
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap2,
          alt: { vi: 'Sơ đồ: QUÃNG ĐƯỜNG DỪNG XE ở giữa, gồm đoạn tím (phản ứng) và đoạn đỏ (phanh). Năm nhánh: quãng đường phản ứng = v × t (bài Tốc độ); tốc độ gấp 2 thì quãng đường phanh gấp 4; đường ướt, lốp mòn làm phanh dài hơn (bài Ma sát); điện thoại, mệt làm phản ứng dài hơn; vì vậy chậm lại và giữ khoảng cách.', en: 'Diagram: STOPPING DISTANCE in the middle, made of a purple part (thinking) and a red part (braking). Five branches: thinking distance = v × t (Speed lesson); twice the speed gives four times the braking distance; wet roads and worn tyres lengthen braking (Friction lesson); phones and tiredness lengthen thinking; so slow down and keep a gap.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: bridgeRoad(true), alt: {"vi": "Xe chạy 14 m/s đi 14 m trong giây phản ứng, rồi thêm 14 m khi phanh; tổng 28 m.", "en": "At 14 m/s the vehicle covers 14 m in the reaction second, then 14 m while braking; total 28 m."}, text: {"vi": "Tính đoạn phản ứng như ở bài Tốc độ, rồi cộng đoạn phanh.", "en": "Find the reaction distance as in Speed, then add braking."} },
          { svg: picStop, alt: { vi: 'Tím (phản ứng) + đỏ (phanh) = quãng đường dừng xe.', en: 'Purple (thinking) + red (braking) = stopping distance.' },
            text: { vi: 'Quãng đường dừng xe = quãng đường phản ứng + quãng đường phanh.', en: 'Stopping distance = thinking distance + braking distance.' } },
          { svg: picThink, alt: { vi: 'Chưa phanh, xe đi đều: s = v × t.', en: 'No braking yet, steady speed: s = v × t.' },
            text: { vi: 'Quãng đường phản ứng = tốc độ × thời gian phản ứng.', en: 'Thinking distance = speed × reaction time.' } },
          { svg: picFour, alt: { vi: 'Gấp đôi tốc độ: 2 × 2 = 4 ô quãng đường phanh.', en: 'Double the speed: 2 × 2 = 4 boxes of braking distance.' },
            text: { vi: 'Lực hãm không đổi: gấp đôi tốc độ, quãng đường phanh gấp bốn.', en: 'Constant braking force: double the speed, four times the braking distance.' } },
          { svg: picWetPhone, alt: { vi: 'Đường ướt: đỏ dài hơn. Điện thoại: tím dài hơn.', en: 'Wet road: longer red. Phone: longer purple.' },
            text: { vi: 'Ướt: phanh dài hơn. Điện thoại, buồn ngủ: phản ứng dài hơn.', en: 'Wet: longer braking. Phone, sleepiness: longer thinking.' } },
          { svg: picGap, alt: { vi: 'Trời mưa phải giữ khoảng cách xa hơn.', en: 'In rain, keep a bigger gap.' },
            text: { vi: 'Vì thế: giữ đúng tốc độ, giữ khoảng cách, nhất là khi mưa.', en: 'So: keep to speed limits and keep a gap, especially in rain.' } }
        ],
        links: [
          { lesson: 'p7-speed', note: { vi: 'Quãng đường phản ứng chính là s = v × t: chưa phanh, xe đi đều với tốc độ v.', en: 'The thinking distance is just s = v × t: before braking, the car moves steadily at speed v.' } },
          { lesson: 'p7-friction', note: { vi: 'Quãng đường phanh do ma sát lốp – đường quyết định: đường ướt, lốp mòn, bánh khoá cứng trượt lết (lốp thường, đường nhựa) đều làm nó dài ra.', en: 'The braking distance is set by tyre-road friction: wet roads, worn tyres and locked, skidding wheels (ordinary tyres, tarmac) all make it longer.' } }
        ]
      },
      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-phases', type: 'order', kind: 'explain',
            prompt: { vi: 'Con hãy sắp xếp các việc xảy ra khi người lái xe gặp nguy hiểm, từ **đầu tiên** đến **cuối cùng**.', en: 'Put the events in order, from FIRST to LAST, when a driver meets danger:' },
            items: [
              { text: { vi: 'Mắt nhìn thấy vật cản', en: 'The eyes see the obstacle' } },
              { text: { vi: 'Não hiểu ra và quyết định phanh', en: 'The brain understands and decides to brake' } },
              { text: { vi: 'Chân đạp vào bàn đạp phanh', en: 'The foot presses the brake pedal' } },
              { text: { vi: 'Ma sát lốp – đường làm xe chậm dần', en: 'Tyre-road friction slows the car down' } },
              { text: { vi: 'Xe dừng hẳn', en: 'The car comes to a stop' } }
            ],
            wrongFeedback: { vi: 'Ba việc đầu xảy ra trong thời gian phản ứng (xe chưa chậm lại). Chỉ sau khi chân đạp phanh, ma sát mới bắt đầu làm xe chậm dần.', en: 'The first three happen during the reaction time (the car has not slowed yet). Only after the foot presses the brake does friction start slowing the car.' },
            explain: { vi: 'Thấy, nghĩ, đạp phanh là thời gian phản ứng. Còn chậm dần đến lúc dừng là lúc phanh.', en: 'See, think, press: that is the reaction time. Slowing down to a stop: that is the braking.' } },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Lan nói: "Xe bố tớ ở 40 km/h cần 20 m để dừng. Vậy ở 80 km/h chỉ cần 40 m là đủ, vì tốc độ gấp đôi thì quãng đường gấp đôi." Lan sai ở đâu?', en: 'Lan says: "At 40 km/h Dad\'s car needs 20 m to stop. So at 80 km/h, 40 m is enough, because double speed means double distance." Where is Lan wrong?' },
            options: [
              { text: { vi: 'Phần phản ứng gấp đôi nhưng phần phanh gấp bốn, nên cần hơn 40 m', en: 'Thinking doubles while braking grows four times, so over 40 m is needed' }, correct: true, feedback: { vi: 'Phần phanh vừa kéo dài gấp đôi thời gian, vừa có tốc độ trung bình gấp đôi. Trong thí nghiệm, đoạn đỏ dài ra gấp 4 khi tốc độ gấp 2.', en: 'The braking part lasts twice as long and has twice the average speed. In the lab the red stretch grew 4 times when the speed doubled.' } },
              { text: { vi: 'Không sai: tốc độ gấp đôi thì quãng đường dừng cũng gấp đôi', en: 'Nothing wrong: double the speed gives double the stopping distance' }, feedback: { vi: 'Đúng với chuyển động đều trong cùng thời gian. Nhưng khi phanh, xe nhanh hơn còn cần **lâu hơn** mới dừng, nên không còn "cùng thời gian" nữa.', en: 'True for steady motion over the same time. But when braking, a faster car also takes **longer** to stop, so it is no longer "the same time".' } },
              { text: { vi: 'Ở 80 km/h xe cần ít hơn 40 m vì phanh nóng lên nên ăn hơn và bám đường hơn', en: 'At 80 km/h it needs less than 40 m because hot brakes grip the road better' }, feedback: { vi: 'Không có chuyện xe nhanh hơn lại dừng ngắn hơn. Chính ma sát lốp – đường giới hạn việc dừng xe, và nó không tăng lên vì xe chạy nhanh.', en: 'A faster car never stops in a shorter distance. Tyre-road friction limits the stop, and it does not grow because the car is faster.' } }
            ],
            explain: { vi: 'Tốc độ gấp đôi thì phần phản ứng dài gấp 2, phần phanh dài gấp khoảng 4, nên tổng cộng nhiều hơn gấp đôi.', en: 'Double the speed: thinking x2, braking about x4, the total more than doubles.' } },

          { id: 'p-phone', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Cùng một xe, cùng tốc độ, cùng mặt đường khô. Người lái vừa lái vừa nói chuyện điện thoại, nên thời gian phản ứng tăng từ 1 s lên 2 s. Điều gì thay đổi?', en: 'Same car, same speed, same dry road. If the driver is on the phone and their reaction time goes from 1 s to 2 s, what changes?' },
            options: [
              { text: { vi: 'Quãng đường phản ứng gấp đôi; quãng đường phanh không đổi', en: 'The thinking distance doubles; the braking distance stays the same' }, correct: true, feedback: { vi: 'Điện thoại chỉ làm người lái chậm bắt đầu phanh. Khi đã phanh, xe vẫn chậm dần như cũ.', en: 'The phone only delays the start of braking. Once braking, the car slows just as before.' } },
              { text: { vi: 'Quãng đường phanh dài hơn; quãng đường phản ứng không đổi', en: 'The braking distance grows; the thinking distance stays the same' }, feedback: { vi: 'Ngược rồi. Phanh và mặt đường không đổi nên đoạn phanh không đổi. Thứ thay đổi là thời gian trước khi đạp phanh.', en: 'The wrong way round. Brakes and road are unchanged, so the braking stretch is too. What changes is the time before the pedal is pressed.' } },
              { text: { vi: 'Không có gì thay đổi, vì tốc độ xe vẫn vậy', en: 'Nothing, because the car\'s speed is the same' }, feedback: { vi: 'Tốc độ như cũ, nhưng xe chạy nguyên tốc độ lâu hơn 1 giây trước khi phanh. Trong thí nghiệm, đoạn tím dài gấp đôi.', en: 'The speed is the same, but the car runs at full speed for 1 extra second before braking. In the lab the purple stretch doubled.' } }
            ],
            explain: { vi: 'Thời gian phản ứng chỉ ảnh hưởng tới quãng đường phản ứng (s = v × t).', en: 'Reaction time affects only the thinking distance (s = v × t).' } },

          { id: 'p7-brk-whatif-wet-road', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Xe chạy 14 m/s trên đường khô, phản ứng 1 s (14 m) và phanh thêm 14 m (minh hoạ). Sang đường ướt, vẫn 14 m/s và phản ứng 1 s, hai đoạn đổi thế nào?', en: 'At 14 m/s on a dry road, the 1 s reaction covers 14 m and braking adds 14 m (illustrative). On a wet road at 14 m/s, 1 s, how do both parts change?' },
            figure: { svg: picWetRoadQ, alt: { vi: 'Ở 14 m/s, đường khô gồm đoạn tím 14 m và đoạn đỏ 14 m, tổng 28 m; đường ướt chỉ ghi dấu hỏi cho đoạn phản ứng và đoạn phanh.', en: 'At 14 m/s, the dry road has a 14 m purple part and a 14 m red part, 28 m in all; the wet road shows only question marks for the thinking and braking parts.' } },
            options: [
              { text: { vi: 'Đoạn phản ứng vẫn 14 m, đoạn phanh dài hơn 14 m', en: 'Thinking distance stays 14 m; braking distance exceeds 14 m' }, correct: true, feedback: { vi: 'Đúng. Đường ướt chỉ làm giảm ma sát giữa lốp và mặt đường nên đoạn phanh dài hơn 14 m; đoạn phản ứng s = 14 × 1 = 14 m không đổi.', en: 'Right. A wet road lowers tyre-road friction so braking exceeds 14 m; thinking distance s = 14 × 1 = 14 m stays unchanged.' } },
              { text: { vi: 'Cả đoạn phản ứng lẫn đoạn phanh đều dài ra', en: 'Both thinking distance and braking distance become longer' }, feedback: { vi: 'Mặt đường ướt không đổi tốc độ 14 m/s hay thời gian phản ứng 1 s, nên đoạn phản ứng vẫn là 14 m; chỉ đoạn phanh dài ra.', en: 'A wet road does not change the 14 m/s speed or 1 s reaction time, so thinking stays 14 m; only braking lengthens.' } },
              { text: { vi: 'Đoạn phản ứng dài hơn 14 m, còn đoạn phanh vẫn 14 m', en: 'Thinking distance exceeds 14 m, while braking stays 14 m' }, feedback: { vi: 'Ngược rồi. Đường ướt làm giảm ma sát nên kéo dài đoạn phanh (> 14 m), còn mất tập trung mới kéo dài đoạn phản ứng.', en: 'Reversed. Wet roads lower friction and lengthen braking (> 14 m), whereas distraction lengthens thinking distance.' } }
            ],
            explain: { vi: 'Đường ướt giữ nguyên đoạn phản ứng (14 m), nhưng giảm ma sát lốp – đường làm đoạn phanh dài hơn 14 m. Tổng quãng đường dừng lớn hơn 28 m.', en: 'Switching from dry to wet keeps thinking distance at 14 m but lowers tyre-road friction, pushing braking past 14 m and total stopping past 28 m.' } },

          { id: 'p-sort', type: 'classify', kind: 'what-if',
            prompt: { vi: 'Mỗi điều sau làm dài phần nào của quãng đường dừng xe? Coi như các yếu tố khác giữ nguyên.', en: 'Which part of the stopping distance does each of these make longer? Assume everything else stays the same.' },
            buckets: [
              { id: 'think', label: { vi: 'Quãng đường phản ứng', en: 'Thinking distance' } },
              { id: 'brake', label: { vi: 'Quãng đường phanh', en: 'Braking distance' } },
              { id: 'both', label: { vi: 'Cả hai', en: 'Both' } }
            ],
            items: [
              { text: { vi: 'Người lái nhắn tin', en: 'The driver is texting' }, bucket: 'think', feedback: { vi: 'Mắt rời khỏi đường nên phát hiện nguy hiểm muộn, làm thời gian phản ứng dài ra.', en: 'Eyes off the road means danger is noticed late: a longer reaction time.' } },
              { text: { vi: 'Người lái buồn ngủ', en: 'The driver is sleepy' }, bucket: 'think', feedback: { vi: 'Não mệt xử lí chậm hơn, nên đạp phanh muộn hơn.', en: 'A tired brain works more slowly, so the brake is pressed later.' } },
              { text: { vi: 'Mặt đường ướt', en: 'A wet road' }, bucket: 'brake', feedback: { vi: 'Nước làm giảm ma sát lốp – đường, nên xe chậm dần kém hơn.', en: 'Water lowers tyre-road friction, so the car slows down less well.' } },
              { text: { vi: 'Lốp xe mòn nhẵn', en: 'Bald tyres' }, bucket: 'brake', feedback: { vi: 'Lốp mòn bám đường kém, nhất là khi ướt, nên phanh cần xa hơn.', en: 'Worn tyres grip worse, especially when wet, so braking takes further.' } },
              { text: { vi: 'Đang đổ dốc', en: 'Going downhill' }, bucket: 'brake', feedback: { vi: 'Xuống dốc, trọng lực còn kéo xe về phía trước, nên phanh phải "chống lại" thêm, và quãng đường phanh dài ra.', en: 'Downhill, gravity keeps pulling the car forward, so the brakes have more to fight and the braking distance grows.' } },
              { text: { vi: 'Đi nhanh hơn', en: 'Driving faster' }, bucket: 'both', feedback: { vi: 'Nhanh hơn thì trong thời gian phản ứng xe đi xa hơn (tốc độ gấp đôi thì gấp 2), và lúc phanh cũng đi xa hơn nhiều (tốc độ gấp đôi thì khoảng gấp 4).', en: 'Faster means further during the reaction time (double speed: x2) and much further while braking (double speed: about x4).' } }
            ],
            explain: { vi: 'Những gì làm người lái chậm phản ứng thì kéo dài phần phản ứng. Những gì làm ma sát nhỏ đi thì kéo dài phần phanh. Tốc độ kéo dài cả hai.', en: 'Anything that slows the driver stretches the thinking part. Anything that lowers friction stretches the braking part. Speed stretches both.' } },

          { id: 'p-connect', type: 'mcq', kind: 'connect',
            prompt: { vi: 'Trời mưa, một người lái vẫn giữ tốc độ và khoảng cách với xe trước y như ngày nắng (coi như thời gian phản ứng không đổi). Dựa vào cả bài Tốc độ và bài Ma sát, vì sao làm như vậy lại nguy hiểm?', en: 'In the rain a driver keeps the same speed and the same gap as on a sunny day (assume the reaction time is unchanged). Using both the Speed and the Friction lessons, explain why this is dangerous.' },
            options: [
              { text: { vi: 'Phần phản ứng vẫn như cũ, nhưng nước làm giảm ma sát nên phần phanh dài ra, có thể vượt khoảng cách đang giữ', en: 'The thinking part stays unchanged, but water lowers friction so the braking part grows and may exceed the gap' }, correct: true, feedback: { vi: 'Đúng cả hai phần: bài Tốc độ cho phần phản ứng, bài Ma sát cho phần phanh. Khoảng cách đủ cho ngày khô thì không đủ cho ngày ướt.', en: 'Both halves are right: the Speed lesson gives the thinking part, the Friction lesson the braking part. A gap that is enough on a dry day is not enough on a wet one.' } },
              { text: { vi: 'Trời mưa người lái nhìn kém nên phản ứng chậm hơn hẳn, còn quãng đường phanh thì không đổi vì lốp vẫn bám như cũ', en: 'In rain the driver sees less and reacts much more slowly, while the braking distance is unchanged because the tyres grip as before' }, feedback: { vi: 'Mưa có thể làm khó nhìn hơn, nhưng thay đổi lớn và chắc chắn nhất là ở mặt đường: ma sát giảm, quãng đường phanh dài ra.', en: 'Rain can make it harder to see, but the biggest and surest change is the road: less friction and a longer braking distance.' } },
              { text: { vi: 'Không nguy hiểm, vì cùng tốc độ và cùng thời gian phản ứng thì quãng đường dừng như nhau, mưa hay nắng', en: 'It is not dangerous: the same speed and reaction time give the same stopping distance, rain or shine' }, feedback: { vi: 'Cùng tốc độ chỉ giữ nguyên phần phản ứng. Phần phanh còn phụ thuộc ma sát, mà đường ướt thì ma sát nhỏ hơn, như trong thí nghiệm khi con đổi sang đường ướt.', en: 'The same speed only keeps the thinking part the same. The braking part also depends on friction, which is smaller on a wet road, as the lab showed when you switched to wet.' } }
            ],
            explain: { vi: 'Tốc độ quyết định phần phản ứng (s = v × t), còn ma sát và tốc độ quyết định phần phanh. Vì vậy, trời mưa thì phải chậm lại và giữ khoảng cách xa hơn.', en: 'Speed sets the thinking part (s = v × t); friction and speed set the braking part. In rain: slow down and keep a bigger gap.' } },

          { id: 'p-react', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một xe máy đi 54 km/h. Người lái mất 1 s để phản ứng. Quãng đường phản ứng là bao nhiêu mét?', en: 'A motorbike travels at 54 km/h. The rider takes 1 s to react. How many metres is the thinking distance?' },
            answer: 15, tolerance: 0.01, unit: { vi: 'm', en: 'm' },
            commonErrors: [
              { value: 54, feedback: { vi: 'Con chưa đổi đơn vị. 54 km/h là 54 km mỗi **giờ**, còn ở đây ta tính trong 1 **giây**. Con đổi ra m/s trước, bằng cách chia 54 cho 3,6.', en: 'You did not convert. 54 km/h is 54 km per HOUR, but we need 1 SECOND. Convert to m/s first: 54 / 3.6.' } },
              { value: 194.4, feedback: { vi: 'Con đã nhân với 3,6. Đổi km/h sang m/s thì phải chia cho 3,6.', en: 'You multiplied by 3.6. From km/h to m/s you divide by 3.6.' } }
            ],
            wrongFeedback: { vi: 'Đổi 54 km/h ra m/s (chia 3,6), rồi dùng s = v × t với t = 1 s.', en: 'Convert 54 km/h to m/s (divide by 3.6), then use s = v × t with t = 1 s.' },
            explain: { vi: '54 km/h = 15 m/s. Trong 1 s xe chưa phanh nên đi được 15 m.', en: '54 km/h = 15 m/s. In 1 s, before braking, the bike covers 15 m.' } },

          { id: 'p-three', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Trên một đoạn đường khô, ô tô đi 30 km/h thì phanh hết khoảng 5 m. Cùng xe, cùng đoạn đường, nếu đi 90 km/h (gấp ba) thì quãng đường phanh khoảng bao nhiêu mét? (Dùng mô hình lực hãm không đổi.)', en: 'On a dry road a car at 30 km/h brakes to a stop in about 5 m. Same car, same road, at 90 km/h (three times as fast): about how many metres is the braking distance? (Use the constant braking force model.)' },
            answer: 45, tolerance: 0.5, unit: { vi: 'm', en: 'm' },
            commonErrors: [
              { value: 15, feedback: { vi: 'Gấp ba là đúng cho quãng đường phản ứng. Khi phanh, xe nhanh gấp ba vừa cần gấp ba số giây, vừa có tốc độ trung bình gấp ba.', en: 'Three times is right for the thinking distance. When braking, a car three times as fast needs three times the seconds AND has three times the average speed.' } },
              { value: 20, feedback: { vi: 'Gấp bốn là khi tốc độ gấp đôi. Ở đây tốc độ gấp ba, nên là 3 × 3 = 9 lần.', en: 'Four times is for double the speed. Here the speed is tripled: 3 × 3 = 9 times.' } }
            ],
            wrongFeedback: { vi: 'Con thử lập luận lại. Tốc độ gấp ba thì số giây để dừng gấp mấy lần? Tốc độ trung bình khi phanh gấp mấy lần? Rồi nhân hai số đó với nhau.', en: 'Repeat the reasoning: three times the speed means how many times the seconds to stop? How many times the average speed while braking? Multiply the two.' },
            explain: { vi: 'Thời gian gấp 3 và tốc độ trung bình gấp 3, nên quãng đường gấp 3 × 3 = 9 lần: 5 × 9 = 45 m. Đi nhanh gấp ba thì đoạn phanh dài gấp chín.', en: '3 times the time × 3 times the average speed = 9 times: 5 × 9 = 45 m. Three times as fast needs nine times the braking distance.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Mỗi khi qua đường hay ngồi sau xe bố mẹ, hiểu quãng đường dừng xe giúp con biết vì sao phải đi chậm và không lao qua trước đầu xe.', en: 'Each time you cross the road or ride behind a parent, knowing the stopping distance shows why drivers slow down and why you never dash in front of a vehicle.' },
        figure: { svg: figGap,
          alt: { vi: 'Hai ô tô nối đuôi nhau trên đường, có một cột mốc bên đường. Khoảng cách giữa hai xe được đo bằng số giây xe sau mất để tới cột mốc sau khi xe trước đi qua.', en: 'Two cars one behind the other, with a roadside post. The gap is measured as the seconds the second car takes to reach the post after the first car passes it.' },
          caption: { vi: 'Đo khoảng cách bằng giây thay vì bằng mét.', en: 'Measuring the gap in seconds instead of metres.' } },
        questions: [
          {
            "id": "a-speed-bridge",
            "type": "mcq",
            "kind": "connect",
            "prompt": {
              "vi": "Cùng xe chạy 12 m/s như ở bài Tốc độ. Người lái phản ứng trong 1 s rồi xe phanh thêm 18 m. Xe đi bao xa đến lúc dừng?",
              "en": "The vehicle from the Speed lesson is moving at 12 m/s. The driver takes 1 s to react and the vehicle brakes over 18 m. How far does it travel before stopping?"
            },
            "options": [
              {
                "text": {
                  "vi": "30 m",
                  "en": "30 m"
                },
                "feedback": {
                  "vi": "Đoạn phản ứng dài 12 m. Cộng đoạn phanh 18 m được 30 m.",
                  "en": "The reaction distance is 12 m. Add 18 m of braking to get 30 m."
                },
                "correct": true
              },
              {
                "text": {
                  "vi": "18 m",
                  "en": "18 m"
                },
                "feedback": {
                  "vi": "18 m chỉ là đoạn xe đã bắt đầu phanh. Xe còn đi 12 m trước đó.",
                  "en": "18 m covers braking only. The vehicle travels 12 m before that."
                }
              },
              {
                "text": {
                  "vi": "12 m",
                  "en": "12 m"
                },
                "feedback": {
                  "vi": "Đó là quãng đường trong giây phản ứng. Cần cộng thêm đoạn phanh.",
                  "en": "That is the distance in the reaction second. Add the braking distance."
                }
              }
            ],
            "explain": {
              "vi": "Dùng tốc độ để tìm đoạn phản ứng, rồi cộng đoạn phanh.",
              "en": "Use speed to find the reaction distance, then add the braking distance."
            },
            "figure": { svg: bridgeRoad(false), alt: {"vi": "Sơ đồ xe chạy 12 m/s. Đoạn phản ứng ứng với 1 s, đoạn phanh dài 18 m.", "en": "A diagram of a vehicle at 12 m/s. Reaction takes 1 s and braking covers 18 m."} }
          },
          { id: 'a-cross', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Con đứng bên đường, thấy một xe máy còn cách khoảng 25 m và đang chạy nhanh. Bạn con bảo: "Còn xa, chạy qua đi, có gì người ta phanh." Vì sao lời khuyên đó nguy hiểm?', en: 'You stand by the road and see a fast motorbike about 25 m away. A friend says: "It\'s far, run across, they can brake." Why is that advice dangerous?' },
            options: [
              { text: { vi: 'Cần thời gian phản ứng rồi xe mới phanh dần, nên 25 m có thể không đủ dừng', en: 'The rider needs time to react, then the bike slows gradually, so 25 m may not be enough' }, correct: true, feedback: { vi: 'Ở 50 km/h, theo mô hình đường khô của thí nghiệm, riêng phần phản ứng đã gần 14 m, phần phanh thêm gần 14 m nữa.', en: 'At 50 km/h, with the lab\'s dry-road model, the thinking part alone is nearly 14 m and braking adds nearly 14 m more.' } },
              { text: { vi: 'Không nguy hiểm, vì người lái đã thấy con từ xa nên xe phanh là dừng ngay', en: 'It is not dangerous, because the rider saw you from far away so the bike stops at once when braking' }, feedback: { vi: 'Không xe nào dừng ngay. Trước khi phanh còn thời gian phản ứng, và lúc phanh xe chỉ chậm dần theo mức ma sát cho phép.', en: 'No vehicle stops at once. Before braking there is the reaction time, and while braking the vehicle only slows as fast as friction allows.' } },
              { text: { vi: 'Chỉ nguy hiểm khi trời mưa, còn đường khô thì 25 m luôn đủ để xe máy dừng lại', en: 'It is only dangerous when it rains; on a dry road 25 m is always enough for a motorbike to stop' }, feedback: { vi: 'Mưa làm tệ hơn, nhưng ngay cả đường khô, một xe đang chạy nhanh vẫn cần vài chục mét mới dừng hẳn.', en: 'Rain makes it worse, but even on a dry road a fast vehicle needs a few tens of metres to stop.' } }
            ],
            explain: { vi: 'Khoảng cách trông "còn xa" có thể ngắn hơn quãng đường dừng xe. Chọn chỗ qua đường an toàn và nhìn tất cả các làn xe. Chỉ qua khi mọi làn đã dừng, hoặc xe còn thật xa và chạy chậm.', en: 'A gap that "looks far" can be shorter than the stopping distance. Choose a safe crossing place and watch every lane; cross only when all lanes have stopped, or vehicles are truly far away and slow.' } },

          { id: 'a-school', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Vì sao giới hạn tốc độ gần trường học, khu dân cư thường thấp hơn nhiều so với trên đường lớn ngoài thành phố?', en: 'Why are speed limits near schools and homes usually much lower than on big roads out of town?' },
            options: [
              { text: { vi: 'Trẻ em, người đi bộ có thể bất ngờ ở gần; đi chậm thì dừng ngắn hơn nhiều và va chạm cũng nhẹ hơn', en: 'Children may appear suddenly nearby; slow driving stops shorter and impacts are milder' }, correct: true, feedback: { vi: 'Giảm tốc độ một nửa thì quãng đường phanh chỉ còn khoảng một phần tư. Trong thí nghiệm, khi xe không dừng kịp, tốc độ va chạm cũng nhỏ hơn hẳn khi đi chậm.', en: 'Halve the speed and the braking distance drops to about a quarter. In the lab, even when the car could not stop, the impact speed was much lower at low speed.' } },
              { text: { vi: 'Để xe đỡ tốn xăng, đỡ ồn và đỡ bụi cho những nhà dân hai bên đường trong phố', en: 'To save fuel and cut noise and dust for the houses along town streets' }, feedback: { vi: 'Đỡ xăng, đỡ ồn có thể là lợi phụ, nhưng không phải lí do chính của biển báo. Lí do chính là an toàn, vì quãng đường dừng xe phải ngắn hơn khoảng cách mà người khác có thể bất ngờ xuất hiện.', en: 'Saving fuel and noise may be side benefits, but they are not the main reason for the sign. The reason is safety: the stopping distance must be shorter than how close someone may suddenly appear.' } },
              { text: { vi: 'Vì đường trong phố nhiều ổ gà và bụi nên lốp bám kém, xe chạy nhanh dễ bị trượt bánh', en: 'Because town roads have potholes and dust so tyres grip badly and fast cars skid easily' }, feedback: { vi: 'Đường phố thường được lát tốt, và quãng đường dừng đâu chỉ do ma sát mà còn do tốc độ. Lí do thật là người đi bộ ở gần, nên xe cần dừng được trong quãng đường ngắn.', en: 'Town streets are usually well surfaced, and stopping distance depends on speed too, not only on grip. The real reason is that people are close by, so cars must be able to stop in a short distance.' } }
            ],
            explain: { vi: 'Ở nơi đông người, chỗ nguy hiểm thường rất gần. Chỉ đi chậm mới làm quãng đường dừng xe ngắn đủ.', en: 'Where there are many people, danger is often very close. Only low speed makes the stopping distance short enough.' } },

          { id: 'a-seconds', type: 'mcq', kind: 'connect',
            prompt: { vi: 'Nhiều nước khuyên người lái nên giữ khoảng cách với xe trước ít nhất khoảng 2 giây (xe sau tới cột mốc muộn hơn xe trước ít nhất 2 giây), và gấp đôi khi đường ướt. Vì sao đo bằng **giây** lại khéo hơn đo bằng một số mét cố định?', en: 'Many countries advise drivers to stay at least about 2 seconds behind the vehicle ahead (reach a post at least 2 s after it), and double that on wet roads. Why is measuring in **seconds** smarter than a fixed number of metres?' },
            options: [
              { text: { vi: 'Xe càng nhanh thì 2 giây đi càng nhiều mét (s = v × t), nên khoảng cách tự lớn theo tốc độ', en: 'The faster the car, the more metres it covers in 2 seconds (s = v × t), so the gap grows automatically' }, correct: true, feedback: { vi: 'Ở 36 km/h (10 m/s), 2 giây là 20 m; ở 72 km/h (20 m/s), 2 giây là 40 m. Quy tắc giây tự điều chỉnh theo tốc độ, còn đường ướt thì gấp đôi vì quãng đường phanh dài hơn.', en: 'At 36 km/h (10 m/s), 2 seconds is 20 m; at 72 km/h (20 m/s), it is 40 m. The seconds rule adjusts itself, and it is doubled on wet roads because braking takes longer.' } },
              { text: { vi: 'Vì đếm giây dễ hơn đếm mét, còn khoảng cách thực tế thì ra kết quả như nhau ở mọi tốc độ', en: 'Because counting seconds is easier than counting metres, and the real gap comes out the same at every speed' }, feedback: { vi: 'Dễ đếm là một lợi ích, nhưng không phải lí do chính. Một số mét cố định có thể đủ ở tốc độ thấp nhưng quá ngắn ở tốc độ cao.', en: 'Easy counting helps, but it is not the main reason. A fixed number of metres may be enough at low speed and far too short at high speed.' } },
              { text: { vi: 'Vì 2 giây là thời gian phanh của mọi xe, nên xe nào cũng dừng đúng sau 2 giây kể từ lúc đạp phanh', en: 'Because 2 seconds is the braking time of every vehicle, so each one stops exactly 2 seconds after the brake' }, feedback: { vi: 'Thời gian phanh phụ thuộc tốc độ và ma sát, không cố định 2 giây, và xe nhanh phanh còn lâu hơn. 2 giây là để người lái có thời gian phản ứng và còn dư chỗ khi xe trước phanh.', en: 'Braking time depends on speed and friction; it is not a fixed 2 seconds, and fast vehicles take longer. The 2 seconds give time to react, with spare room when the car ahead brakes.' } }
            ],
            explain: { vi: 'Khoảng cách tính bằng giây là ứng dụng trực tiếp của s = v × t: cùng số giây, đi nhanh hơn thì nhiều mét hơn.', en: 'A gap measured in seconds is s = v × t in action: the same seconds give more metres at higher speed.' } },

          { id: 'a-gap-seconds', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Xe máy chạy 60 km/h (khoảng 16,7 m/s), cách xe trước 20 m. Khoảng cách 20 m đó tương đương khoảng bao nhiêu giây chạy (làm tròn đến một chữ số thập phân)?', en: 'A motorbike goes 60 km/h (about 16.7 m/s) and is 20 m behind the vehicle ahead. About how many seconds of driving is that gap? (round to one decimal place)' },
            answer: 1.2, tolerance: 0.1, unit: { vi: 'giây', en: 's' },
            commonErrors: [
              { value: 3, feedback: { vi: 'Phép chia 20 : 60 đang chia hai số khác đơn vị (mét và km/h). Con đổi 60 km/h ra m/s trước: 60 : 3,6 ≈ 16,7 m/s.', en: '20 / 60 divides numbers in different units (metres and km/h). Convert first: 60 / 3.6 is about 16.7 m/s.' } },
              { value: 0.8, feedback: { vi: 'Phép chia 16,7 : 20 bị ngược. Thời gian = quãng đường : tốc độ = 20 : 16,7.', en: '16.7 / 20 is upside down. Time = distance / speed = 20 / 16.7.' } }
            ],
            wrongFeedback: { vi: 'Thời gian = quãng đường : tốc độ. Nhớ đổi 60 km/h ra m/s (chia 3,6) trước khi chia.', en: 'Time = distance / speed. Convert 60 km/h to m/s (divide by 3.6) before dividing.' },
            explain: { vi: '20 m : 16,7 m/s ≈ 1,2 giây, ít hơn nhiều so với quy tắc 2 giây. Chỉ riêng phần phản ứng (khoảng 1 giây) đã ăn gần hết khoảng cách đó.', en: '20 m / 16.7 m/s is about 1.2 s: far less than the 2-second rule. The thinking part alone (about 1 s) uses up nearly all of that gap.' } }
        ],
        mission: { vi: 'Con đo thời gian phản ứng bằng thước rơi. Nhờ một người cầm đầu trên của thước kẻ 30 cm rồi thả bất ngờ. Con để ngón cái và ngón trỏ ở vạch 0 và chụp lấy thước càng nhanh càng tốt. Con đọc vạch chỗ bắt được (càng ít cm thì phản ứng càng nhanh). Thử 5 lần, rồi thử thêm 5 lần vừa chụp vừa đếm ngược từ 100. Kết quả thay đổi thế nào? Gợi ý để đổi ra giây: bắt được ở 5 cm là khoảng 0,1 s, ở 20 cm là khoảng 0,2 s (s = ½ g t²). Thước chỉ đo phản xạ đơn giản (nhìn rồi chụp). Khi lái xe, việc "nhận ra, quyết định, đạp phanh" chậm hơn nhiều, nên bài này dùng khoảng 1 s.', en: 'Measure your reaction time with a falling ruler. Someone holds the top of a 30 cm ruler and drops it without warning; your thumb and finger wait at the 0 mark and catch it as fast as you can. Read where you caught it (fewer cm = quicker). Try 5 times, then 5 more while counting backwards from 100. How do the results change? Hint for converting to seconds: caught at 5 cm is about 0.1 s, at 20 cm about 0.2 s (s = ½ g t²). A ruler only measures a simple reflex (see, then grab); "notice, decide, brake" while driving takes much longer, which is why the lesson uses about 1 s.' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'two-parts', front: { vi: 'Quãng đường dừng xe gồm những phần nào?', en: 'What two parts make up the stopping distance?' },
            back: { vi: 'Quãng đường phản ứng (xe chưa phanh, chạy nguyên tốc độ) + quãng đường phanh (xe chậm dần đến dừng).', en: 'Thinking distance (no braking, full speed) + braking distance (slowing to a stop).' },
            figure: { svg: figTwo, alt: { vi: 'Đoạn tím là quãng đường phản ứng, đoạn đỏ là quãng đường phanh.', en: 'Purple is the thinking distance, red is the braking distance.' } } },
          { id: 'think-calc', front: { vi: 'Tính quãng đường phản ứng thế nào? Vì sao?', en: 'How do you work out the thinking distance? Why?' },
            back: { vi: 'Tốc độ × thời gian phản ứng (s = v × t), vì trong lúc đó xe chưa phanh nên đi đều.', en: 'Speed × reaction time (s = v × t), because the car is not braking yet and moves steadily.' } },
          { id: 'double', front: { vi: 'Tốc độ gấp đôi thì quãng đường phanh thay đổi thế nào? Vì sao?', en: 'If the speed doubles, what happens to the braking distance? Why?' },
            back: { vi: 'Khoảng gấp bốn (khi lực hãm không đổi), vì cần gấp đôi thời gian để dừng và tốc độ trung bình lúc phanh cũng gấp đôi.', en: 'About four times (constant braking force): twice the time to stop and twice the average speed while braking.' } },
          { id: 'wet', front: { vi: 'Đường ướt làm dài phần nào của quãng đường dừng xe? Vì sao?', en: 'Which part of the stopping distance does a wet road lengthen? Why?' },
            back: { vi: 'Quãng đường phanh, vì nước làm giảm ma sát lốp – đường. Quãng đường phản ứng không đổi.', en: 'The braking distance: water lowers tyre-road friction. The thinking distance is unchanged.' } },
          { id: 'phone', front: { vi: 'Dùng điện thoại khi lái xe làm dài phần nào? Vì sao?', en: 'Which part does using a phone while driving lengthen? Why?' },
            back: { vi: 'Quãng đường phản ứng, vì người lái nhận ra nguy hiểm và đạp phanh muộn hơn trong lúc xe vẫn chạy nguyên tốc độ.', en: 'The thinking distance: the driver notices danger and brakes later, while the car keeps its full speed.' } },
          { id: 'myth-stop', front: { vi: 'Câu "Phản xạ nhanh thì không cần giữ khoảng cách" đúng hay sai?', en: 'True or false: "Quick reflexes mean you need no gap."' },
            back: { vi: 'Sai. Phản xạ chỉ rút ngắn phần phản ứng, còn phần phanh do tốc độ và ma sát quyết định, ai lái cũng vậy.', en: 'False. Reflexes only shorten the thinking part; the braking part is set by speed and friction, whoever drives.' } },
          { id: 'link-speed', front: { vi: 'Bài Tốc độ giúp gì cho việc tính quãng đường dừng xe?', en: 'Link: how does the Speed lesson help with stopping distance?' },
            back: { vi: 'Bài đó cho công thức s = v × t để tính quãng đường phản ứng, và ý "tốc độ trung bình" để hiểu vì sao quãng đường phanh tăng gấp bốn.', en: 'It gives s = v × t for the thinking distance, and the idea of average speed to see why braking grows four times.' } },
          { id: 'link-friction', front: { vi: 'Theo bài Ma sát, vì sao bánh xe bị khoá cứng lại phanh kém hơn?', en: 'Link: why do locked wheels brake worse? (Friction lesson)' },
            back: { vi: 'Với lốp thường trên đường nhựa, bánh trượt lết chỉ còn ma sát trượt, nhỏ hơn mức lớn nhất của ma sát nghỉ khi bánh còn lăn, nên xe phanh xa hơn và không đánh lái tránh được.', en: 'With ordinary tyres on tarmac, a skidding wheel only has sliding friction, below the largest static friction of a rolling wheel, so braking takes further and you cannot steer around.' } },
          { id: 'rain-gap', front: { vi: 'Vì sao trời mưa phải đi chậm hơn **và** giữ khoảng cách xa hơn?', en: 'Why go slower AND keep a bigger gap in the rain?' },
            back: { vi: 'Ma sát nhỏ nên quãng đường phanh dài. Đi chậm làm ngắn cả hai phần, còn khoảng cách xa hơn bù cho phần phanh dài ra.', en: 'Less friction means longer braking. Slowing down shortens both parts; a bigger gap covers the longer braking part.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("p7-braking", {
 "hook": {
  "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"24\" width=\"368\" height=\"74\" rx=\"8\" fill=\"#e2e8f0\"/><rect x=\"16\" y=\"120\" width=\"368\" height=\"74\" rx=\"8\" fill=\"#e2e8f0\"/><rect x=\"28\" y=\"52\" width=\"46\" height=\"18\" rx=\"5\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"36,52 43,42 61,42 67,52\" fill=\"#93c5fd\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"39\" cy=\"70\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"63\" cy=\"70\" r=\"6\" fill=\"#1e293b\"/><line x1=\"80\" y1=\"62\" x2=\"191\" y2=\"62\" stroke=\"#16a34a\" stroke-width=\"3\"/><polygon points=\"198,62 191,65.2 191,58.9\" fill=\"#16a34a\"/><circle cx=\"216\" cy=\"62\" r=\"10\" fill=\"#f97316\" stroke=\"#9a3412\" stroke-width=\"2\"/><text x=\"136\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">40 km/h · 20 m</text><rect x=\"28\" y=\"148\" width=\"46\" height=\"18\" rx=\"5\" fill=\"#dc2626\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"36,148 43,138 61,138 67,148\" fill=\"#93c5fd\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"39\" cy=\"166\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"63\" cy=\"166\" r=\"6\" fill=\"#1e293b\"/><line x1=\"80\" y1=\"158\" x2=\"348\" y2=\"158\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-dasharray=\"6 4\"/><polygon points=\"356,158 348,161.6 348,154.4\" fill=\"#dc2626\"/><text x=\"218\" y=\"142\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">80 km/h · ? m</text></svg>",
  "alt": {
   "vi": "Hai làn khô: trên 40 km/h dừng 20 m, dưới 80 km/h đoạn phanh dấu hỏi.",
   "en": "Two dry lanes: top 40 km/h stops in 20 m before a ball; bottom 80 km/h has a longer ? m braking path."
  }
 },
 "figures": {
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"38\" width=\"174\" height=\"54\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"105\" y=\"71\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">40 km/h → 20 m</text><rect x=\"18\" y=\"114\" width=\"248\" height=\"54\" rx=\"10\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"142\" y=\"147\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">80 km/h → 40 m ?</text><circle cx=\"332\" cy=\"102\" r=\"24\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"332\" y=\"111\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#dc2626\">?</text></svg>",
   "alt": {
    "vi": "Hai thanh dừng: 40 km/h ứng 20 m và 80 km/h ứng 40 m kèm dấu hỏi.",
    "en": "Two stopping distance bars: 40 km/h gives 20 m and 80 km/h gives 40 m? with an orange question mark."
   }
  },
  "p-connect": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><rect x=\"16\" y=\"96\" width=\"168\" height=\"34\" rx=\"6\" fill=\"#cbd5e1\"/><rect x=\"22\" y=\"92\" width=\"46\" height=\"18\" rx=\"5\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"30,92 37,82 55,82 61,92\" fill=\"#93c5fd\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"33\" cy=\"110\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"57\" cy=\"110\" r=\"6\" fill=\"#1e293b\"/><rect x=\"130\" y=\"92\" width=\"46\" height=\"18\" rx=\"5\" fill=\"#475569\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"138,92 145,82 163,82 169,92\" fill=\"#93c5fd\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"141\" cy=\"110\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"165\" cy=\"110\" r=\"6\" fill=\"#1e293b\"/><line x1=\"78\" y1=\"146\" x2=\"120\" y2=\"146\" stroke=\"#16a34a\" stroke-width=\"2\"/><polygon points=\"72,146 78,148.7 78,143.3\" fill=\"#16a34a\"/><polygon points=\"126,146 120,148.7 120,143.3\" fill=\"#16a34a\"/><text x=\"99\" y=\"168\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#16a34a\">d</text><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"44\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Đường khô</text><text class=\"en\" x=\"100\" y=\"63\" text-anchor=\"middle\" font-size=\"14\" fill=\"#166534\">Dry road</text></g><rect x=\"216\" y=\"96\" width=\"168\" height=\"34\" rx=\"6\" fill=\"#93c5fd\"/><rect x=\"222\" y=\"92\" width=\"46\" height=\"18\" rx=\"5\" fill=\"#dc2626\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"230,92 237,82 255,82 261,92\" fill=\"#93c5fd\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"233\" cy=\"110\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"257\" cy=\"110\" r=\"6\" fill=\"#1e293b\"/><rect x=\"330\" y=\"92\" width=\"46\" height=\"18\" rx=\"5\" fill=\"#475569\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"338,92 345,82 363,82 369,92\" fill=\"#93c5fd\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"341\" cy=\"110\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"365\" cy=\"110\" r=\"6\" fill=\"#1e293b\"/><line x1=\"278\" y1=\"146\" x2=\"320\" y2=\"146\" stroke=\"#dc2626\" stroke-width=\"2\"/><polygon points=\"272,146 278,148.7 278,143.3\" fill=\"#dc2626\"/><polygon points=\"326,146 320,148.7 320,143.3\" fill=\"#dc2626\"/><text x=\"299\" y=\"168\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">d (?)</text><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"44\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">Đường ướt</text><text class=\"en\" x=\"300\" y=\"63\" text-anchor=\"middle\" font-size=\"14\" fill=\"#0369a1\">Wet road</text></g></svg>",
   "alt": {
    "vi": "Trái: đường khô hai xe cách d; phải: đường ướt giữ nguyên tốc độ và khoảng cách d.",
    "en": "Left: dry road two cars distance d apart; right: wet road same speed and distance d with ?."
   }
  },
  "p-react": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"128\" width=\"368\" height=\"24\" rx=\"4\" fill=\"#cbd5e1\"/><rect x=\"34\" y=\"114\" width=\"46\" height=\"18\" rx=\"5\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"42,114 49,104 67,104 73,114\" fill=\"#93c5fd\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"45\" cy=\"132\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"69\" cy=\"132\" r=\"6\" fill=\"#1e293b\"/><line x1=\"86\" y1=\"124\" x2=\"308\" y2=\"124\" stroke=\"#ea580c\" stroke-width=\"3.5\"/><polygon points=\"316,124 308,127.6 308,120.4\" fill=\"#ea580c\"/><circle cx=\"348\" cy=\"124\" r=\"14\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"2\"/><text x=\"196\" y=\"52\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e40af\">v = 54 km/h</text><text x=\"196\" y=\"86\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#15803d\">t = 1 s</text><text x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">s = ? m</text></svg>",
   "alt": {
    "vi": "Xe chạy 54 km/h, đồng hồ bấm giây 1 s phản ứng, đoạn đường đi được ghi ? m.",
    "en": "Motorbike at 54 km/h with a 1 s stopwatch for reaction time and ? m distance."
   }
  },
  "p-three": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"24\" width=\"368\" height=\"74\" rx=\"8\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"26\" y=\"52\" width=\"46\" height=\"18\" rx=\"5\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"34,52 41,42 59,42 65,52\" fill=\"#93c5fd\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"70\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"61\" cy=\"70\" r=\"6\" fill=\"#1e293b\"/><line x1=\"82\" y1=\"62\" x2=\"161\" y2=\"62\" stroke=\"#2563eb\" stroke-width=\"3\"/><polygon points=\"168,62 161,65.2 161,58.9\" fill=\"#2563eb\"/><text x=\"272\" y=\"68\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">30 km/h → 5 m</text><rect x=\"16\" y=\"120\" width=\"368\" height=\"74\" rx=\"8\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"2\"/><rect x=\"26\" y=\"148\" width=\"46\" height=\"18\" rx=\"5\" fill=\"#dc2626\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"34,148 41,138 59,138 65,148\" fill=\"#93c5fd\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"37\" cy=\"166\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"61\" cy=\"166\" r=\"6\" fill=\"#1e293b\"/><line x1=\"82\" y1=\"158\" x2=\"243\" y2=\"158\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-dasharray=\"6 4\"/><polygon points=\"250,158 243,161.2 243,154.9\" fill=\"#dc2626\"/><text x=\"316\" y=\"164\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">×3 → ? m</text></svg>",
   "alt": {
    "vi": "Hai làn đường khô: làn trên 30 km/h phanh 5 m, làn dưới tốc độ gấp ba ghi ? m.",
    "en": "Two dry lanes: top 30 km/h brakes in 5 m; bottom triple speed brakes in ? m."
   }
  },
  "a-school": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><circle cx=\"100\" cy=\"68\" r=\"30\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"5\"/><text x=\"100\" y=\"76\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">30</text><rect x=\"34\" y=\"114\" width=\"132\" height=\"32\" rx=\"4\" fill=\"#475569\"/><rect x=\"48\" y=\"120\" width=\"16\" height=\"20\" fill=\"#ffffff\"/><rect x=\"80\" y=\"120\" width=\"16\" height=\"20\" fill=\"#ffffff\"/><rect x=\"112\" y=\"120\" width=\"16\" height=\"20\" fill=\"#ffffff\"/><rect x=\"144\" y=\"120\" width=\"14\" height=\"20\" fill=\"#ffffff\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"176\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Cổng trường</text><text class=\"en\" x=\"100\" y=\"195\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">School zone</text></g><circle cx=\"300\" cy=\"68\" r=\"30\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"5\"/><text x=\"300\" y=\"76\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">80</text><rect x=\"234\" y=\"114\" width=\"132\" height=\"32\" rx=\"4\" fill=\"#64748b\"/><line x1=\"244\" y1=\"130\" x2=\"356\" y2=\"130\" stroke=\"#fde047\" stroke-width=\"3\" stroke-dasharray=\"10 8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"176\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Đường lớn</text><text class=\"en\" x=\"300\" y=\"195\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Highway</text></g></svg>",
   "alt": {
    "vi": "Cổng trường có biển hạn chế 30 km/h và vạch sang đường, cạnh đường cao tốc tốc độ cao hơn.",
    "en": "School gate with 30 km/h limit sign and crosswalk beside a higher-speed highway."
   }
  }
 },
 "cards": {
  "think-calc": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"34\" y=\"48\" width=\"46\" height=\"18\" rx=\"5\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"42,48 49,38 67,38 73,48\" fill=\"#93c5fd\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"45\" cy=\"66\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"69\" cy=\"66\" r=\"6\" fill=\"#1e293b\"/><line x1=\"90\" y1=\"58\" x2=\"348\" y2=\"58\" stroke=\"#2563eb\" stroke-width=\"3.5\"/><polygon points=\"356,58 348,61.6 348,54.4\" fill=\"#2563eb\"/><rect x=\"44\" y=\"106\" width=\"312\" height=\"84\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"200\" y=\"140\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e40af\">s = v × t</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"166\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#334155\">Đổi v ra m/s</text><text class=\"en\" x=\"200\" y=\"185\" text-anchor=\"middle\" font-size=\"14\" fill=\"#334155\">Convert v to m/s</text></g></svg>",
   "alt": {
    "vi": "Xe đi thẳng đoạn phản ứng kèm công thức s phản ứng bằng v nhân t phản ứng.",
    "en": "Car moving through reaction distance with formula reaction distance equals v times reaction time."
   }
  },
  "double": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"28\" width=\"360\" height=\"68\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"58\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">v × 2 → Phản ứng × 2</text><text class=\"en\" x=\"200\" y=\"77\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">v × 2 → Reaction × 2</text></g><rect x=\"20\" y=\"118\" width=\"360\" height=\"74\" rx=\"12\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"150\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#991b1b\">v × 2 → Phanh × 4 (2²)</text><text class=\"en\" x=\"200\" y=\"169\" text-anchor=\"middle\" font-size=\"14\" fill=\"#991b1b\">v × 2 → Braking × 4 (2²)</text></g></svg>",
   "alt": {
    "vi": "So sánh tốc độ tăng gấp đôi: quãng đường phản ứng tăng 2 lần, quãng đường phanh tăng 4 lần.",
    "en": "Doubling speed doubles reaction distance and quadruples braking distance."
   }
  },
  "wet": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"142\" width=\"368\" height=\"24\" rx=\"4\" fill=\"#64748b\"/><rect x=\"16\" y=\"132\" width=\"368\" height=\"10\" rx=\"3\" fill=\"#38bdf8\"/><circle cx=\"96\" cy=\"96\" r=\"34\" fill=\"#1e293b\"/><circle cx=\"96\" cy=\"96\" r=\"14\" fill=\"#cbd5e1\"/><line x1=\"144\" y1=\"100\" x2=\"357\" y2=\"100\" stroke=\"#dc2626\" stroke-width=\"4\"/><polygon points=\"366,100 357,104.1 357,96\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"256\" y=\"62\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Phanh dài hơn</text><text class=\"en\" x=\"256\" y=\"81\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Longer braking</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"190\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">Đường ướt giảm ma sát</text><text class=\"en\" x=\"200\" y=\"209\" text-anchor=\"middle\" font-size=\"14\" fill=\"#0369a1\">Wet road lowers friction</text></g></svg>",
   "alt": {
    "vi": "Bánh xe trên mặt đường ướt có màng nước mỏng làm giảm ma sát, quãng đường phanh kéo dài.",
    "en": "Wheel on wet road with a thin water film lowering friction and lengthening braking distance."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "what-if",
  "prompt": {
   "vi": "Khi trời mưa đường trơn, một người lái xe vẫn chạy đúng tốc độ như ngày nắng và giữ nguyên khoảng cách với xe trước. Vì sao cách lái đó rất nguy hiểm?",
   "en": "On a wet, slippery road, a driver keeps the same speed and following distance as on a dry day. Why is this very dangerous?"
  },
  "points": [
   {
    "vi": "Đường ướt làm giảm ma sát giữa lốp xe và mặt đường nên quãng đường phanh dài ra nhiều.",
    "en": "Wet roads cut friction between tyres and pavement, making braking distance much longer."
   },
   {
    "vi": "Tầm nhìn khi mưa cũng kém hơn, dễ làm tăng thời gian phản ứng của người lái.",
    "en": "Rain also lowers visibility, which can increase the driver's reaction time."
   },
   {
    "vi": "Nếu giữ nguyên tốc độ và khoảng cách như ngày nắng, xe khó dừng kịp và dễ đâm xe trước.",
    "en": "Keeping dry-day speed and gap leaves too little space to stop safely without a crash."
   }
  ],
  "model": {
   "vi": "Khi trời mưa, nước làm giảm lực ma sát giữa lốp và mặt đường nên quãng đường phanh dài ra nhiều, còn tầm nhìn kém cũng dễ làm chậm phản ứng. Nếu không giảm tốc độ và tăng khoảng cách an toàn, xe sẽ không dừng kịp khi xe trước phanh gấp.",
   "en": "Rain reduces friction between tyres and the road, lengthening braking distance, while poor visibility can slow reaction time. Without slowing down and widening the gap, the vehicle may not stop in time."
  },
  "explain": {
   "vi": "Quãng đường dừng xe gồm quãng đường phản ứng và quãng đường phanh; đường trơn làm quãng đường phanh tăng mạnh.",
   "en": "Stopping distance equals reaction distance plus braking distance; slippery roads greatly increase braking distance."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"136\" width=\"368\" height=\"32\" rx=\"6\" fill=\"#93c5fd\"/><line x1=\"60\" y1=\"24\" x2=\"50\" y2=\"54\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><line x1=\"140\" y1=\"24\" x2=\"130\" y2=\"54\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><line x1=\"220\" y1=\"24\" x2=\"210\" y2=\"54\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><line x1=\"300\" y1=\"24\" x2=\"290\" y2=\"54\" stroke=\"#38bdf8\" stroke-width=\"2.5\"/><rect x=\"64\" y=\"118\" width=\"46\" height=\"18\" rx=\"5\" fill=\"#dc2626\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"72,118 79,108 97,108 103,118\" fill=\"#93c5fd\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"75\" cy=\"136\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"99\" cy=\"136\" r=\"6\" fill=\"#1e293b\"/><rect x=\"224\" y=\"118\" width=\"46\" height=\"18\" rx=\"5\" fill=\"#475569\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"232,118 239,108 257,108 263,118\" fill=\"#93c5fd\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"235\" cy=\"136\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"259\" cy=\"136\" r=\"6\" fill=\"#1e293b\"/><line x1=\"123\" y1=\"128\" x2=\"211\" y2=\"128\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"116,128 123,131.2 123,124.9\" fill=\"#ea580c\"/><polygon points=\"218,128 211,131.2 211,124.9\" fill=\"#ea580c\"/><circle cx=\"167\" cy=\"86\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"167\" y=\"94\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"190\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">Trời mưa đường trơn</text><text class=\"en\" x=\"200\" y=\"209\" text-anchor=\"middle\" font-size=\"14\" fill=\"#0369a1\">Rainy slippery road</text></g></svg>",
   "alt": {
    "vi": "Hai ô tô chạy nối đuôi nhau dưới mưa trên mặt đường bóng nước kèm dấu hỏi.",
    "en": "Two cars following closely in the rain on a wet road with a question mark."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("p7-braking", [
 {
  "q": "c-react",
  "img": "blue-sedan-dry-road",
  "h": 225,
  "alt": {
   "vi": "Một chiếc ô tô con màu xanh dương chạy đều trên con đường nhựa thẳng khô ráo rợp cây xanh.",
   "en": "A blue family sedan driving steadily along a straight dry tree-lined asphalt road in clear daylight."
  }
 },
 {
  "q": "c-phone",
  "img": "driver-glancing-at-phone",
  "h": 225,
  "alt": {
   "vi": "Góc nhìn trong khoang lái ô tô: người lái một tay giữ vô-lăng, cúi nhìn chiếc điện thoại trên tay trong khi con đường thẳng trải dài phía trước.",
   "en": "Interior view of a car cabin showing a driver with one hand on the wheel glancing down at a smartphone while a straight road stretches ahead."
  }
 },
 {
  "q": "p-connect",
  "img": "two-cars-wet-rainy-road",
  "h": 225,
  "alt": {
   "vi": "Hai chiếc ô tô chạy nối đuôi nhau trên mặt đường nhựa ướt bóng dưới cơn mưa nhẹ, nước bắn lên sau bánh xe.",
   "en": "Two passenger cars driving one behind the other along a wet glistening asphalt road in light rain with fine spray behind the tires."
  }
 },
 {
  "q": "p-react",
  "img": "motorbike-riding-dry-road",
  "h": 225,
  "alt": {
   "vi": "Một người lớn đội mũ bảo hiểm lái chiếc xe máy màu đỏ chạy trên con đường khô ráo rợp cây xanh ban ngày.",
   "en": "A Vietnamese adult wearing a helmet riding a red motorbike smoothly along a dry tree-lined road in daylight."
  }
 },
 {
  "q": "a-cross",
  "img": "students-waiting-at-crosswalk",
  "h": 225,
  "alt": {
   "vi": "Hai bạn học sinh đứng an toàn trên vỉa hè cạnh vạch sang đường, nhìn về phía chiếc xe máy đang chạy tới từ xa.",
   "en": "Two Vietnamese middle school students standing safely on a sidewalk beside a crosswalk looking at an approaching motorbike in the distance."
  }
 },
 {
  "q": "a-school",
  "img": "calm-street-outside-school",
  "h": 225,
  "alt": {
   "vi": "Con đường trước cổng trường học Việt Nam lúc tan học, học sinh đi bộ gọn gàng trên vỉa hè và một chiếc ô tô bạc chạy chậm qua vạch kẻ đường.",
   "en": "A calm street outside a Vietnamese school gate at dismissal time with students walking on the sidewalk as a silver car drives slowly past a crosswalk."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
