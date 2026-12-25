/* [Opus] s1-sky · Bầu trời ban ngày và ban đêm (grade 1, Tự nhiên và Xã hội; docs/LOP1-LOP2.md §3.5).
 * Topic from the TN&XH 1 programme (GDPT 2018), "Trái Đất và bầu trời". CHỜ ĐỐI CHIẾU SGK: lesson name, lesson number
 * and the exact wording of the Kết nối tri thức book (e.g. "bóng", "bóng nắng", "mọc", "lặn") have not been checked
 * against the book yet.
 * Ideas (not text) from CK-12 1st Grade for Utah SEEd (CC BY-NC 3.0): 1.1.1 Movement (PDF p.14: photos of the Sun
 * through a morning show it moving across the sky) and 1.1.3 Daylight Patterns.
 * Vietnamese wording from the Gemini draft (gemini-3-bai.md, s1-sky), adapted to the schema and the grade-1 word limits.
 * Grade 1 stops at OBSERVING (rises in the east, high at noon, sets in the west; shadows long-short-long; Moon and stars);
 * the "why" (the Earth turns) is left for s3-day-night.
 * Picture convention (same as s3-day-night): EAST IS ON THE RIGHT, WEST ON THE LEFT. Every Sun and shadow is placed with
 * the widget model (KL.widgets['s1-sky/day-slider'].model): Sun on a half circle, 15° per hour, shadow = height × cot(Sun
 * height), pointing away from the Sun. Simplified: the real path changes with the season and the place (said in a callout).
 * All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arcPath = KL.svg.arcPath, polar = KL.svg.polar;
  var M = KL.widgets['s1-sky/day-slider'].model;
  var INK = '#1e293b', SKIN = '#fcd9b6', LINE = '#9a3412', GREY = '#475569';
  var DAY = '#bfdbfe', DUSK = '#fed7aa', NIGHT = '#0f172a', GRASS = '#86efac', GRASS_N = '#14532d';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  /** A 160 × 120 mini scene placed anywhere in a bigger figure (nested svg keeps its own coordinates). */
  function inset(x, y, w, h, inner) { return '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" viewBox="0 0 160 120"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }

  /* ---------- drawing kit ---------- */
  function sun(x, y, r) {
    var s = '', ray = Math.max(6, r * 0.6);
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += '<line x1="' + (x + Math.cos(a) * (r + 4)).toFixed(1) + '" y1="' + (y + Math.sin(a) * (r + 4)).toFixed(1) + '" x2="' + (x + Math.cos(a) * (r + 4 + ray)).toFixed(1) + '" y2="' + (y + Math.sin(a) * (r + 4 + ray)).toFixed(1) + '" stroke="#f59e0b" stroke-width="' + (r > 12 ? 4 : 3) + '" stroke-linecap="round"/>';
    }
    return s + '<circle class="sun" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="#fbbf24" stroke="#f59e0b" stroke-width="3"/>';
  }
  /** Crescent Moon. On a day sky it is pale (the "trăng mờ"). litRight: lit crescent faces right (toward morning Sun). */
  function moon(x, y, r, sky, pale, litRight) {
    var dx = litRight ? -r * 0.5 : r * 0.5;
    return '<g class="moon"' + (pale ? ' opacity="0.8"' : '') + '><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (pale ? '#f8fafc' : '#fde68a') + '"' + (pale ? ' stroke="#cbd5e1" stroke-width="2"' : '') + '/>' +
      '<circle cx="' + (x + dx).toFixed(1) + '" cy="' + (y - r * 0.2).toFixed(1) + '" r="' + (r * 0.85).toFixed(1) + '" fill="' + sky + '"/></g>';
  }
  function star(x, y, r) {
    var d = '';
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
      d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ',' + (y + Math.sin(a) * rr).toFixed(1);
    }
    return '<path class="star" d="' + d + 'Z" fill="#fde68a"/>';
  }
  function stars(list, r) { return list.map(function (p) { return star(p[0], p[1], r); }).join(''); }
  function sky(w, gy, color) { return '<rect width="' + w + '" height="' + gy + '" rx="14" fill="' + color + '"/>'; }
  function ground(w, gy, h, color) { return '<rect x="0" y="' + gy + '" width="' + w + '" height="' + (h - gy) + '" fill="' + (color || GRASS) + '"/>'; }

  /** Shadow of an upright thing standing at (x, gy): a stem of height `stem` and a round top (centre height `z`, radius `r`).
   *  Length and direction come from the widget model, so pictures and widget always agree. */
  function shadow(x, gy, hour, stem, z, r, w) {
    if (M.isNight(hour)) return '';
    var dir = M.shadowDir(hour), k = M.shadowLength(hour, 1);
    var tx = x + dir * k * stem, cx = x + dir * k * z, rx = r * Math.sqrt(1 + k * k);
    return '<g class="shadow" fill="#334155" opacity="0.55"><ellipse cx="' + cx.toFixed(1) + '" cy="' + (gy + 5) + '" rx="' + rx.toFixed(1) + '" ry="' + Math.max(4, r * 0.4).toFixed(1) + '"/>' +
      '<path d="M' + x + ',' + gy + ' L' + tx.toFixed(1) + ',' + (gy + 5) + '" stroke="#334155" stroke-width="' + (w || 8) + '" stroke-linecap="round"/></g>';
  }
  /** Tree at (x, ground gy), size s: trunk 24·s, crown centre at 40·s, crown radius 15·s. hour: draws its shadow (or null). */
  function tree(x, gy, s, hour) {
    var tr = 24 * s, cz = 40 * s, cr = 15 * s;
    return (hour != null ? shadow(x, gy, hour, tr, cz, cr, 8 * s) : '') +
      '<rect x="' + (x - 4 * s) + '" y="' + (gy - tr) + '" width="' + (8 * s) + '" height="' + (tr + 1) + '" rx="2" fill="#92400e"/>' +
      '<circle cx="' + x + '" cy="' + (gy - cz) + '" r="' + cr + '" fill="#16a34a" stroke="#14532d" stroke-width="' + (2 * s) + '"/>';
  }
  /** Child at (x, ground gy), size s: legs + body up to 34·s, head centre at 42·s, radius 8·s. */
  function child(x, gy, s, hour, opts) {
    opts = opts || {};
    var body = '<rect x="' + (x - 6 * s) + '" y="' + (gy - 14 * s) + '" width="' + (4 * s) + '" height="' + (14 * s) + '" fill="#1e3a8a"/><rect x="' + (x + 2 * s) + '" y="' + (gy - 14 * s) + '" width="' + (4 * s) + '" height="' + (14 * s) + '" fill="#1e3a8a"/>' +
      '<rect x="' + (x - 9 * s) + '" y="' + (gy - 34 * s) + '" width="' + (18 * s) + '" height="' + (22 * s) + '" rx="' + (5 * s) + '" fill="' + (opts.shirt || '#ef4444') + '"/>' +
      '<circle cx="' + x + '" cy="' + (gy - 42 * s) + '" r="' + (8 * s) + '" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="' + (1.5 * s) + '"/>' +
      '<path d="M' + (x - 8 * s) + ',' + (gy - 44 * s) + ' Q' + x + ',' + (gy - 56 * s) + ' ' + (x + 8 * s) + ',' + (gy - 44 * s) + ' Z" fill="#1e293b"/>';
    if (opts.bag) body += '<rect x="' + (x + (opts.bag * 9 - (opts.bag < 0 ? 8 : 0)) * s) + '" y="' + (gy - 32 * s) + '" width="' + (8 * s) + '" height="' + (16 * s) + '" rx="' + (2 * s) + '" fill="#f59e0b" stroke="#92400e" stroke-width="' + s + '"/>';
    if (opts.up) body += '<line x1="' + (x + 8 * s) + '" y1="' + (gy - 30 * s) + '" x2="' + (x + 18 * s) + '" y2="' + (gy - 50 * s) + '" stroke="' + SKIN + '" stroke-width="' + (4 * s) + '" stroke-linecap="round"/>';
    return (hour != null ? shadow(x, gy, hour, 34 * s, 42 * s, 8 * s, 8 * s) : '') + body;
  }
  function house(x, gy, s, lit) {
    return '<rect x="' + (x - 26 * s) + '" y="' + (gy - 36 * s) + '" width="' + (52 * s) + '" height="' + (36 * s) + '" fill="' + (lit ? '#334155' : '#fde68a') + '" stroke="' + (lit ? '#64748b' : '#92400e') + '" stroke-width="' + (2 * s) + '"/>' +
      '<path d="M' + (x - 34 * s) + ',' + (gy - 34 * s) + ' L' + x + ',' + (gy - 62 * s) + ' L' + (x + 34 * s) + ',' + (gy - 34 * s) + ' Z" fill="' + (lit ? '#475569' : '#dc2626') + '"/>' +
      '<rect x="' + (x - 8 * s) + '" y="' + (gy - 26 * s) + '" width="' + (16 * s) + '" height="' + (14 * s) + '" fill="' + (lit ? '#fde047' : '#bfdbfe') + '"/>';
  }
  /** Sun at `hour` on a half circle centred (cx, gy), radius r: east (morning) on the right. */
  function sunAt(hour, cx, gy, r, sr) { var p = M.sunPos(hour, { cx: cx, cy: gy, r: r }); return sun(p.x, p.y, sr); }
  function dashedPath(cx, gy, r, color) { return '<path d="' + arcPath(cx, gy, r, 0, 180) + '" fill="none" stroke="' + (color || '#fff') + '" stroke-width="3" stroke-dasharray="7 7"/>'; }
  function sideLabels(w, y, color) { return T(46, y, 'tây', 'west', { size: 26, weight: 800, fill: color || '#14532d' }) + T(w - 50, y, 'đông', 'east', { size: 26, weight: 800, fill: color || '#14532d' }); }
  function ask(x, y, size, fill) { return T(x, y, '?', '?', { size: size || 56, weight: 800, fill: fill || '#1e3a8a' }); }

  /* Mini scenes (160 × 120): ground y = 92, the Sun's half circle centred on the tree, radius 62. Morning 8 h, afternoon 16 h. */
  var MG = 92, MR = 62;
  function mini(hour, opts) {
    opts = opts || {};
    var night = M.isNight(hour), col = night ? NIGHT : (hour <= 7 || hour >= 17 ? DUSK : DAY), s = sky(160, MG + 8, col) + ground(160, MG, 120, night ? GRASS_N : GRASS);
    if (night) s += stars([[22, 22], [60, 14], [104, 30], [136, 16], [30, 60]], 6) + moon(118, 50, 15, col);
    else if (opts.sun !== false) s += sunAt(hour, 80, MG, MR, 10);
    if (opts.moon) {
      var sunX = M.sunPos(hour, { cx: 80, cy: MG, r: MR }).x;
      s += moon(opts.moon[0], opts.moon[1], 13, col, true, sunX > opts.moon[0]);
    }
    if (opts.who === 'child') s += child(80, MG, 0.8, opts.shadow === false ? null : hour);
    else if (opts.who !== 'none') s += tree(80, MG, 0.7, opts.shadow === false ? null : hour);
    return s;
  }

  /* ---------- figures ---------- */
  var figHook = card(sky(400, 178, DAY) + ground(400, 170, 220) + house(110, 170, 1.4) + child(270, 170, 1.4, null, { up: true }) + ask(300, 90, 64), 220);

  // chain 1: the Sun crosses the sky (card 400 × 240, ground y = 170, half circle radius 130 centred at x = 200)
  var G = 170, R = 130;
  var chainPath = (function () {
    var s = sky(400, G + 8, DAY) + ground(400, G, 240) + dashedPath(200, G, R);
    // arrow along the path, east → west (a slightly smaller circle, from 30° to 150°)
    var head = polar(200, G, R - 30, 150), back = polar(200, G, R - 30, 140), side = 9;
    var nx = head.x - back.x, ny = head.y - back.y, L = Math.sqrt(nx * nx + ny * ny); nx /= L; ny /= L;
    s += '<path d="' + arcPath(200, G, R - 30, 30, 150) + '" fill="none" stroke="#1e3a8a" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M' + (head.x - nx * 12 - ny * side).toFixed(1) + ',' + (head.y - ny * 12 + nx * side).toFixed(1) + ' L' + head.x.toFixed(1) + ',' + head.y.toFixed(1) + ' L' + (head.x - nx * 12 + ny * side).toFixed(1) + ',' + (head.y - ny * 12 - nx * side).toFixed(1) + '" fill="none" stroke="#1e3a8a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
    s += sunAt(7, 200, G, R, 16) + sunAt(12, 200, G, R, 16) + sunAt(17, 200, G, R, 16);
    return card(s + sideLabels(400, 204), 240);
  })();
  var chainNoon = card(sky(400, G + 8, DAY) + ground(400, G, 240) + dashedPath(200, G, R) + sunAt(12, 200, G, R, 18) + child(200, G, 1.6, 12) + sideLabels(400, 204), 240);
  var chainEvening = card(sky(400, G + 8, DUSK) + ground(400, G, 240) + dashedPath(200, G, R) + sunAt(17, 200, G, R, 18) + tree(200, G, 1, 17) + sideLabels(400, 204), 240);

  var NIGHT_STARS = [[40, 40], [210, 115], [150, 30], [230, 60], [300, 110], [360, 40], [60, 130]];
  var chainNight = card(sky(400, G + 8, NIGHT) + stars(NIGHT_STARS, 10) + moon(300, 60, 30, NIGHT) + ground(400, G, 220, GRASS_N) + house(120, G, 1.4, true), 220);
  // a day Moon: morning Sun in the east (right), pale Moon far in the west (left) with lit side facing right toward the Sun
  var chainDayMoon = card(sky(400, G + 8, DAY) + ground(400, G, 220) + sunAt(8, 200, G, R, 18) + moon(76, 66, 26, DAY, true, true) + house(200, G, 1.4), 220);

  var figTreeAsk = card(sky(400, G + 8, DAY) + ground(400, G, 220) + tree(200, G, 1.4, 12) + ask(320, 86, 64), 220);
  var figNightAsk = card(sky(400, G + 8, NIGHT) + ground(400, G, 220, GRASS_N) + house(120, G, 1.4, true) + child(260, G, 1.4, null, { up: true }) + ask(310, 80, 64, '#fde68a'), 220);

  var figSummary = (function () {
    var s = T(200, 40, 'Bầu trời ngày và đêm', 'The sky by day and night', { size: 28, weight: 800, fill: INK });
    var rows = [[mini(8), 'Sáng mọc đông', 'Rises in the east'], [mini(12), 'Trưa bóng ngắn', 'Short noon shadow'],
      [mini(16), 'Chiều lặn tây', 'Sets in the west'], [mini(21, { who: 'none' }), 'Đêm có sao', 'Stars at night']];
    rows.forEach(function (c, i) { var y0 = 90 + i * 130; s += inset(14, y0, 140, 105, c[0]) + T(170, y0 + 58, c[1], c[2], { size: 26, weight: 800, fill: INK, anchor: 'start' }); });
    return card(s, 610);
  })();

  var kpRise = card(sky(400, 138, DUSK) + ground(400, 130, 200) + dashedPath(200, 130, 110) + sunAt(7, 200, 130, 110, 18) + tree(200, 130, 1, 7) + sideLabels(400, 164), 200);
  var kpNoon = card(sky(400, 138, DAY) + ground(400, 130, 180) + sunAt(12, 200, 130, 92, 18) + child(200, 130, 1.0, 12), 180);
  var kpNight = card(sky(400, 138, NIGHT) + stars(NIGHT_STARS.slice(0, 6), 10) + moon(300, 60, 28, NIGHT) + ground(400, 130, 180, GRASS_N) + house(120, 130, 1.2, true), 180);
  var kpDayMoon = card(sky(400, 138, DAY) + ground(400, 130, 180) + sunAt(8, 200, 130, 110, 18) + moon(76, 56, 24, DAY, true, true) + house(200, 130, 1.2), 180);

  var figSunsetAsk = card(sky(400, G + 8, DUSK) + ground(400, G, 240) + dashedPath(200, G, R) +
    '<path d="' + arcPath(200, G, R - 26, 120, 165) + '" fill="none" stroke="#9a3412" stroke-width="4" stroke-linecap="round"/>' +
    tree(170, G, 1.1, 17) + ask(80, 120, 56, '#9a3412') + sideLabels(400, 204), 240);
  var figAnDay = card(sky(400, G + 8, DAY) + ground(400, G, 220) + sunAt(11, 200, G, R, 18) + child(130, G, 1.4, null, { up: true, shirt: '#2563eb' }) + ask(290, 90, 64), 220);
  var figMorningChild = card(sky(400, G + 8, DAY) + ground(400, G, 240) + dashedPath(200, G, R) +
    '<path d="' + arcPath(200, G, R - 26, 25, 85) + '" fill="none" stroke="#1e3a8a" stroke-width="4" stroke-linecap="round"/>' +
    sunAt(8, 200, G, R, 16) + tree(220, G, 1.1, 8) + ask(200, 58, 48) + sideLabels(400, 204), 240);
  var figLanMoon = card(sky(400, G + 8, DAY) + ground(400, G, 220) + sunAt(8, 200, G, R, 16) +
    moon(76, 62, 24, DAY, true, true) + house(135, G, 1.2) + child(222, G, 1.3, null, { up: true, shirt: '#db2777' }), 220);
  var figBrightSun = card(sky(400, G + 8, DAY) + ground(400, G, 220) + sunAt(11, 200, G, R, 22) + child(130, G, 1.4, null, { shirt: '#16a34a' }) +
    '<path d="M' + (130 - 14) + ',' + (G - 64) + ' Q130,' + (G - 80) + ' ' + (130 + 14) + ',' + (G - 64) + ' L' + (130 + 24) + ',' + (G - 62) + ' Z" fill="#2563eb"/>', 220);
  var figSchool = card(sky(400, G + 8, DUSK) + ground(400, G, 220) + sunAt(7, 200, G, R, 18) +
    '<rect x="30" y="' + (G - 80) + '" width="12" height="80" fill="#64748b"/><rect x="118" y="' + (G - 80) + '" width="12" height="80" fill="#64748b"/><rect x="24" y="' + (G - 92) + '" width="112" height="16" rx="4" fill="#2563eb"/>' +
    '<ellipse cx="165" cy="' + (G + 14) + '" rx="42" ry="10" fill="none" stroke="#334155" stroke-width="3" stroke-dasharray="6 5"/>' +
    child(220, G, 1.5, null, { bag: -1 }), 220);

  /* answer pictures */
  function mark(kind) {
    var c = '<circle cx="80" cy="60" r="40" fill="#fff" stroke="#94a3b8" stroke-width="4"/>';
    if (kind === 'x') return pic(c + '<path d="M62,42 L98,78 M98,42 L62,78" stroke="' + GREY + '" stroke-width="9" stroke-linecap="round"/>');
    return pic(c + '<path d="M58,62 L74,78 L102,44" fill="none" stroke="' + GREY + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>');
  }
  /** The Sun half set on the horizon at the left (west) or right (east). */
  function sunSide(side) {
    var x = side === 'west' ? 30 : 130;
    return pic(sky(160, MG + 8, DUSK) + '<clipPath id="above-' + side + '"><rect width="160" height="' + MG + '"/></clipPath><g clip-path="url(#above-' + side + ')">' + sun(x, MG, 13) + '</g>' + ground(160, MG, 120) + house(80, MG, 0.6));
  }

  var lesson = {
    id: 's1-sky',
    version: 3,
    minutes: 15,
    summary: q('Mặt Trời đi qua bầu trời thế nào? Bóng cây dài hay ngắn? Đêm có gì?', 'How does the Sun cross the sky? Is the shadow long or short? What do we see at night?'),
    terms: [
      { vi: 'Mặt Trời', en: 'Sun', note: q('Ngôi sao sáng chiếu nắng ban ngày.', 'The bright star that lights the day.') },
      { vi: 'Mặt Trăng', en: 'Moon', note: q('Vật sáng trên trời đêm, có hôm thấy cả ban ngày.', 'The bright circle in the night sky, sometimes seen in the day.') },
      { vi: 'phía đông', en: 'east', note: q('Phía Mặt Trời mọc buổi sáng.', 'The side where the Sun rises in the morning.') },
      { vi: 'phía tây', en: 'west', note: q('Phía Mặt Trời lặn buổi chiều.', 'The side where the Sun sets in the evening.') },
      { vi: 'bóng', en: 'shadow', note: q('Vùng tối in dưới đất khi nắng chiếu vào vật.', 'The dark shape on the ground made by sunlight.') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Quan sát bầu trời ban ngày và ban đêm quanh con', en: 'Observe the daytime and nighttime sky around you' },
        url: 'https://www.youtube.com/watch?v=C_8ymvPoONQ' },
      { kind: 'video', lang: 'vi', source: 'Bé iu khoa học', verified: '2026-12-16',
        title: { vi: 'Thí nghiệm đèn bàn giải thích ngày, đêm và sao', en: 'Lamp experiment explaining day, night, and stars' },
        url: 'https://www.youtube.com/watch?v=p1Ssp87BhI0' },
      { kind: 'video', lang: 'vi', source: 'Bé iu khoa học', verified: '2026-12-16',
        title: { vi: 'Thí nghiệm ngắm trăng đêm và trăng mờ ban ngày', en: 'Moon phases experiment and spotting daytime Moon' },
        url: 'https://www.youtube.com/watch?v=YsF5A5E-g1I' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Mặt Trời và bóng bằng tiếng Anh', 'The Sun and shadows for kids'), url: searchUrl('sun shadows for kids day and night sky') }
    ],
    steps: {
      hook: {
        scenario: q('Buổi sáng, Bin ngước nhìn bầu trời xanh.', 'In the morning, Bin looks up at the blue sky.'),
        figure: { svg: figHook, alt: q('Bầu trời xanh buổi sáng. Bạn nhỏ đứng cạnh ngôi nhà, chỉ tay lên trời, có dấu hỏi.', 'A blue morning sky. A child by a house points up; a question mark.') },
        prompt: q('Ban ngày có thấy Mặt Trăng không?', 'Can we see the Moon in the day?'),
        options: [
          { text: q('Có ngày thấy được', 'Yes, on some days'), svg: pic(mini(8, { who: 'none', moon: [36, 40] })), alt: q('Trời xanh có Mặt Trời bên phải và trăng mờ bên trái.', 'A blue sky with the Sun on the right and a pale Moon on the left.') },
          { text: q('Chỉ thấy ban đêm', 'Only at night'), svg: pic(mini(21, { who: 'none' })), alt: q('Trời đêm có trăng vàng và sao.', 'A night sky with a yellow Moon and stars.') }
        ],
        answer: 0,
        reveal: q('Mặt Trăng vẫn ở trên trời. Có ngày con nhìn thấy trăng mờ lúc trời sáng.', 'The Moon stays in the sky. On some days you can see a pale Moon in daylight.')
      },
      explore: {
        intro: q('Con kéo thanh giờ, xem Mặt Trời và bóng cây.', 'Slide the hours and watch the Sun and the tree shadow.'),
        widget: 's1-sky/day-slider',
        tasks: [
          { id: 'morning', text: q('Kéo thanh tới 6 giờ sáng.', 'Slide to 6 in the morning.'), auto: true },
          { id: 'noon', text: q('Kéo thanh tới 12 giờ trưa.', 'Slide to 12 at noon.'), auto: true },
          { id: 'evening', text: q('Kéo thanh qua 18 giờ tối.', 'Slide past 6 in the evening.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Mặt Trời đi qua bầu trời', 'The Sun crosses the sky'), items: [
            { text: q('Sáng mọc đông, chiều lặn tây.', 'It rises east and sets west.'), svg: chainPath, alt: q('Ba Mặt Trời trên nửa vòng tròn: sáng thấp bên phải là phía đông, trưa trên cao, chiều thấp bên trái là phía tây. Mũi tên đi từ đông sang tây.', 'Three Suns on a half circle: low on the right (east) in the morning, high at noon, low on the left (west) in the afternoon. An arrow goes from east to west.') },
            { text: q('Trưa nắng cao nên bóng con ngắn lại.', 'High noon sun makes short shadows.'), svg: chainNoon, alt: q('Buổi trưa, Mặt Trời ở trên cao. Bóng bạn nhỏ ngắn ngay dưới chân.', 'At noon the Sun is high. The child’s shadow is short under the feet.') },
            { text: q('Chiều Mặt Trời xuống thấp, bóng lại dài.', 'In the afternoon the Sun is low, so shadows grow long.'), svg: chainEvening, alt: q('Buổi chiều, Mặt Trời thấp bên trái, phía tây. Bóng cây đổ dài sang phải, phía đông.', 'In the afternoon the Sun is low on the left, in the west. The tree shadow stretches far to the right, to the east.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Đây là hình vẽ đơn giản. Đường đi của Mặt Trời còn đổi theo mùa.', 'This is a simple drawing. The Sun’s path also changes with the seasons.') },
          { type: 'callout', kind: 'warning', text: q('Không nhìn thẳng vào Mặt Trời. Ánh nắng rất chói, dễ hại mắt con.', 'Never look straight at the Sun. Its bright light can hurt your eyes.') },
          { type: 'check', question: {
            id: 'w-shortest', type: 'mcq', prompt: q('Bóng cây rất ngắn ngay dưới gốc. Đây là lúc nào?', 'The tree shadow is tiny under the trunk. What time is it?'),
            figure: { svg: figTreeAsk, alt: q('Một cái cây giữa sân có bóng rất ngắn ngay dưới gốc, chưa vẽ Mặt Trời, có dấu hỏi.', 'A tree in a yard with a tiny shadow right under the trunk, no Sun drawn, a question mark.') },
            options: [
              { text: q('Buổi trưa', 'At noon'), svg: pic(mini(12, { shadow: false })), alt: q('Mặt Trời ở trên cao, ngay trên cái cây.', 'The Sun high up, right above the tree.'), correct: true, feedback: q('Đúng rồi. Bóng ngắn nhất khi Mặt Trời lên cao nhất.', 'Right. The shadow is shortest when the Sun is highest.') },
              { text: q('Buổi sáng', 'Morning'), svg: pic(mini(8, { shadow: false })), alt: q('Mặt Trời ở thấp bên phải cái cây.', 'The Sun low on the right of the tree.'), feedback: q('Con nhìn độ dài bóng dưới gốc cây. Nắng thấp hay nắng cao cho bóng ngắn?', 'Look at the shadow under the tree. Does a low or high Sun make it short?') }
            ],
            explain: q('Buổi trưa Mặt Trời lên cao nhất nên bóng cây ngắn nhất.', 'At noon the Sun is highest, so the tree shadow is shortest.')
          } },
          { type: 'chain', title: q('Trăng và sao', 'The Moon and the stars'), items: [
            { text: q('Đêm đến, trời tối, có trăng và sao.', 'At night it is dark; the Moon and stars show.'), svg: chainNight, alt: q('Bầu trời đêm tối, có Mặt Trăng và bảy ngôi sao. Ngôi nhà sáng đèn.', 'A dark night sky with the Moon and seven stars. A house with a lit window.') },
            { text: q('Có ngày, trăng mờ hiện trên trời xanh.', 'Some days, a pale Moon shows in the blue sky.'), svg: chainDayMoon, alt: q('Trời xanh buổi sáng: Mặt Trời bên phải, trăng mờ bên trái.', 'A blue morning sky: the Sun on the right, a pale Moon on the left.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Có bạn nghĩ ban ngày sao biến mất. Sao vẫn ở đó, nắng chói nên con không thấy.', 'Some think stars vanish by day. They are still there; bright sunlight hides them.') },
          { type: 'check', question: {
            id: 'w-night', type: 'mcq', prompt: q('Trời tối rồi. Con thấy gì trên trời?', 'It is dark now. What do you see in the sky?'),
            figure: { svg: figNightAsk, alt: q('Trời tối, ngôi nhà sáng đèn, bạn nhỏ chỉ lên trời, có dấu hỏi.', 'A dark sky, a house with a lit window, a child pointing up, a question mark.') },
            options: [
              { text: q('Trăng và sao', 'Moon and stars'), svg: pic(moon(60, 60, 26, '#f8fafc') + '<circle cx="60" cy="60" r="26" fill="none" stroke="#a16207" stroke-width="2"/>' + stars([[110, 34], [130, 70], [100, 92]], 11).replace(/fill="#fde68a"/g, 'fill="#fde68a" stroke="#a16207" stroke-width="2"')), alt: q('Mặt Trăng và ba ngôi sao.', 'The Moon and three stars.'), correct: true, feedback: q('Đúng rồi. Khi trời tối, con thấy trăng và sao trên cao.', 'Right. When it is dark, you see the Moon and stars.') },
              { text: q('Mặt Trời', 'Bright Sun'), svg: pic(sun(80, 60, 26)), alt: q('Mặt Trời.', 'The Sun.'), feedback: q('Con nhìn bầu trời đen và cửa sổ sáng đèn. Lúc này là ngày hay đêm?', 'Look at the dark sky and lit window. Is this day or night?') }
            ],
            explain: q('Mặt Trời lặn thì trời tối, trăng và sao hiện ra.', 'When the Sun sets it gets dark, and the Moon and stars come out.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bầu trời ngày và đêm, bốn tranh: sáng Mặt Trời mọc bên phải (phía đông), bóng cây dài; trưa Mặt Trời trên cao, bóng ngắn; chiều Mặt Trời thấp bên trái (phía tây), bóng dài; đêm có trăng và sao.', 'The sky by day and night, four pictures: morning, the Sun rises on the right (east), long tree shadow; noon, the Sun is high, short shadow; afternoon, the Sun is low on the left (west), long shadow; night, the Moon and stars.') },
        keyPoints: [
          { text: q('Mặt Trời mọc phía đông.', 'The Sun rises in the east.'), svg: kpRise, alt: q('Mặt Trời thấp bên phải, phía đông. Bóng cây đổ dài sang trái.', 'The Sun low on the right, in the east. The tree shadow stretches to the left.') },
          { text: q('Buổi trưa bóng ngắn nhất.', 'Shadows are shortest at noon.'), svg: kpNoon, alt: q('Mặt Trời trên cao, bóng bạn nhỏ ngắn dưới chân.', 'The Sun high up; a short shadow under the child’s feet.') },
          { text: q('Ban đêm thấy trăng sao.', 'At night we see the Moon and stars.'), svg: kpNight, alt: q('Bầu trời đêm có trăng và sáu ngôi sao.', 'A night sky with the Moon and six stars.') },
          { text: q('Có ngày thấy trăng mờ.', 'Some days show a pale Moon.'), svg: kpDayMoon, alt: q('Trăng mờ trên trời xanh ban ngày, Mặt Trời bên phải.', 'A pale Moon in the blue day sky, the Sun on the right.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-sunset', type: 'mcq', kind: 'explain',
            prompt: q('Bóng cây ngả sang đông. Mặt Trời lặn phía nào?', 'The shadow points east. Where is the Sun setting?'),
            figure: { svg: figSunsetAsk, alt: q('Bầu trời chiều màu cam, bóng cây ngả dài sang phải (phía đông), dấu hỏi bên trái (phía tây).', 'An orange evening sky; the tree shadow stretches right (east); a question mark on the left (west).') },
            options: [
              { text: q('Phía tây', 'In the west'), svg: sunSide('west'), alt: q('Mặt Trời xuống sát mặt đất ở bên trái, phía tây.', 'The Sun down at the ground on the left, the west.'), correct: true, feedback: q('Đúng rồi. Bóng luôn đổ ngược phía Mặt Trời.', 'Right. Shadows always fall away from the Sun.') },
              { text: q('Phía đông', 'In the east'), svg: sunSide('east'), alt: q('Mặt Trời sát mặt đất ở bên phải, phía đông.', 'The Sun at the ground on the right, the east.'), feedback: q('Con nhìn bóng cây đang đổ sang phải. Mặt Trời phải ở bên ngược lại.', 'Look at the shadow pointing right. The Sun must be on the opposite side.') }
            ],
            explain: q('Sáng Mặt Trời mọc phía đông, chiều lặn ở phía tây.', 'The Sun rises in the east and sets in the west.') },
          { id: 'p-day-stars', type: 'mcq', kind: 'find-error',
            prompt: q('An nói trưa nắng nên sao đã bay đi mất. Đúng không?', 'An says stars fly away at sunny noon. Is that right?'),
            figure: { svg: figAnDay, alt: q('Bạn An chỉ lên bầu trời xanh nắng trưa, có dấu hỏi.', 'An points at the bright midday sky; a question mark.') },
            options: [
              { text: q('Sai rồi', 'No, wrong'), svg: mark('x'), alt: q('Dấu gạch chéo màu xám.', 'A grey cross.'), correct: true, feedback: q('Đúng rồi. Sao vẫn ở trên trời, chỉ bị nắng chói che mờ.', 'Right. Stars stay in the sky, hidden by bright sunlight.') },
              { text: q('Đúng rồi', 'Yes, right'), svg: mark('tick'), alt: q('Dấu tích màu xám.', 'A grey tick.'), feedback: q('Khi nắng rất chói, ánh sáng yếu có dễ thấy không? Sao có bay đi không?', 'In bright sun, is faint light easy to see? Do stars fly away?') }
            ],
            explain: q('Ban ngày sao vẫn ở trên trời, nhưng nắng chói nên con không thấy.', 'Stars stay in the sky in the day, but sunlight hides them from your eyes.') },
          { id: 'p-noon-shadow', type: 'mcq', kind: 'what-if',
            prompt: q('Mặt Trời lên cao dần tới trưa. Bóng cây đổi thế nào?', 'The Sun climbs high toward noon. How does the shadow change?'),
            figure: { svg: figMorningChild, alt: q('Buổi sáng Mặt Trời thấp bên phải, bóng cây dài sang trái, mũi tên cong đi lên đỉnh trưa.', 'Morning: low Sun on the right, long tree shadow to the left, a curved arrow climbing to noon.') },
            options: [
              { text: q('Bóng ngắn lại', 'Gets shorter'), svg: pic(mini(12, { who: 'child', sun: false })), alt: q('Bạn nhỏ có bóng ngắn dưới chân.', 'A child with a short shadow under the feet.'), correct: true, feedback: q('Đúng rồi. Mặt Trời lên càng cao thì bóng càng ngắn.', 'Right. The higher the Sun climbs, the shorter the shadow gets.') },
              { text: q('Bóng dài ra', 'Gets longer'), svg: pic(mini(8, { who: 'child', sun: false })), alt: q('Bạn nhỏ có bóng đổ rất dài.', 'A child with a very long shadow.'), feedback: q('Con nhớ lúc kéo thanh giờ tới 12 giờ trưa. Bóng cây thu lại hay vươn ra?', 'Remember sliding to 12 at noon. Did the shadow shrink or stretch?') }
            ],
            explain: q('Mặt Trời càng lên cao thì bóng của con càng ngắn.', 'The higher the Sun is, the shorter your shadow gets.') },
          { id: 'p-day-moon', type: 'mcq', kind: 'find-error',
            prompt: q('Nhìn trời xanh này. Lan nói chỉ đêm có trăng, đúng không?', 'Look at this blue sky. Lan says the Moon shows only at night. Is Lan right?'),
            figure: { svg: figLanMoon, alt: q('Bầu trời xanh ban ngày có Mặt Trời bên phải và vầng trăng mờ bên trái, bạn nhỏ chỉ lên trời.', 'A blue daytime sky with the Sun on the right and a pale Moon on the left; a child points up.') },
            options: [
              { text: q('Sai rồi', 'No, wrong'), svg: mark('x'), alt: q('Dấu gạch chéo màu xám.', 'A grey cross.'), correct: true, feedback: q('Đúng rồi. Con thấy vầng trăng mờ ngay trên trời xanh kia.', 'Right. You can see the pale Moon right there in the blue sky.') },
              { text: q('Đúng rồi', 'Yes, right'), svg: mark('tick'), alt: q('Dấu tích màu xám.', 'A grey tick.'), feedback: q('Con nhìn khắp bầu trời trong tranh. Ngoài Mặt Trời còn có gì nữa?', 'Look all over the sky in the picture. What else is there besides the Sun?') }
            ],
            explain: q('Con thấy trăng ban đêm, có hôm thấy cả ban ngày.', 'We can see the Moon at night, and on some days too.') }
        ]
      },
      apply: {
        intro: q('Nhìn bầu trời quanh con.', 'Look at the sky around you.'),
        questions: [
          { id: 'a-bright-sun', type: 'mcq', kind: 'real-world',
            prompt: q('Con tìm hướng Mặt Trời trên sân. Con giữ mắt thế nào?', 'You check where the Sun is. How do you keep your eyes safe?'),
            figure: { svg: figBrightSun, alt: q('Sân trường nắng sáng, bạn nhỏ đội mũ xanh đứng ngoài sân.', 'A sunny schoolyard; a child in a blue cap stands outside.') },
            options: [
              { text: q('Không nhìn Mặt Trời', 'Look away'), svg: pic('<circle cx="80" cy="66" r="24" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3"/><path d="M50,54 Q80,24 110,54 Z" fill="#2563eb"/><path d="M68,72 q6,4 12,0 M86,72 q6,4 12,0" stroke="' + INK + '" stroke-width="3" fill="none"/>'), alt: q('Bạn nhỏ đội mũ, nhìn xuống.', 'A child in a cap looking down.'), correct: true, feedback: q('Đúng rồi. Con nhìn bóng dưới đất để đoán hướng nắng nhé.', 'Right. Look at shadows on the ground to tell where the Sun is.') },
              { text: q('Nhìn thẳng Mặt Trời', 'Look at it'), svg: pic('<circle cx="56" cy="80" r="22" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3"/><circle cx="50" cy="74" r="3" fill="' + INK + '"/><circle cx="64" cy="72" r="3" fill="' + INK + '"/>' + sun(124, 34, 14) + '<path d="M70,62 L104,44" stroke="#94a3b8" stroke-width="3" stroke-dasharray="5 5"/>'), alt: q('Bạn nhỏ ngẩng mặt nhìn lên Mặt Trời.', 'A child looking up at the Sun.'), feedback: q('Nắng rất chói, làm đau mắt con. Con có cách nào biết hướng nắng mà không chói?', 'Sunlight is very bright and hurts eyes. How can you tell without looking up?') }
            ],
            explain: q('Không nhìn thẳng vào Mặt Trời để bảo vệ đôi mắt con.', 'Do not look straight at the Sun, to keep your eyes safe.') },
          { id: 'a-school-shadow', type: 'mcq', kind: 'real-world',
            prompt: q('Sáng sớm nắng thấp. Bóng con trên sân trường thế nào?', 'Early morning, low sun. What is your shadow like in the schoolyard?'),
            figure: { svg: figSchool, alt: q('Buổi sáng sớm, Mặt Trời thấp bên phải. Bạn nhỏ đeo cặp đi tới cổng trường, có vòng nét đứt dưới đất bên trái.', 'Early morning: the Sun is low on the right. A child with a school bag walks to the gate; a dashed outline on the ground to the left.') },
            options: [
              { text: q('Bóng dài', 'Long shadow'), svg: pic(mini(8, { who: 'child', sun: false })), alt: q('Bóng bạn nhỏ trải dài trên đường.', 'The child’s shadow stretches along the road.'), correct: true, feedback: q('Đúng rồi. Nắng sáng còn thấp nên bóng con đổ dài.', 'Right. The morning Sun is low, so your shadow stretches long.') },
              { text: q('Bóng nhỏ', 'Tiny shadow'), svg: pic(mini(12, { who: 'child', sun: false })), alt: q('Bóng bạn nhỏ nhỏ xíu ngay dưới chân.', 'A tiny shadow right under the child’s feet.'), feedback: q('Con nhìn vị trí Mặt Trời bên phải: đang cao trên đầu hay thấp sát đất?', 'Look at the Sun on the right: is it high overhead or low near the ground?') }
            ],
            explain: q('Sáng sớm Mặt Trời ở thấp nên bóng người và cây đều dài.', 'Early in the morning the Sun is low, so shadows are long.') }
        ],
        mission: q('Sáng và trưa, con ra sân xem bóng mình dài hay ngắn nhé.', 'In the morning and at noon, go outside and see if your shadow is long or short.')
      },
      review: {
        cards: [
          { id: 'c-rise', front: q('Mặt Trời mọc ở phía nào?', 'Where does the Sun rise?'), back: q('Phía đông.', 'In the east.'), figure: { svg: kpRise, alt: q('Mặt Trời thấp bên phải, phía đông.', 'The Sun low on the right, in the east.') } },
          { id: 'c-set', front: q('Mặt Trời lặn ở phía nào?', 'Where does the Sun set?'), back: q('Phía tây.', 'In the west.') },
          { id: 'c-noon', front: q('Lúc nào bóng con ngắn nhất?', 'When is your shadow shortest?'), back: q('Buổi trưa.', 'At noon.'), figure: { svg: kpNoon, alt: q('Mặt Trời trên cao, bóng ngắn dưới chân.', 'The Sun high up, a short shadow under the feet.') } },
          { id: 'c-stars', front: q('Vì sao ban ngày không thấy sao?', 'Why can we not see stars in the day?'), back: q('Vì Mặt Trời sáng quá.', 'Because the Sun is too bright.') },
          { id: 'c-day-moon', front: q('Có thấy Mặt Trăng ban ngày không?', 'Can we see the Moon in the day?'), back: q('Có, vào một số ngày.', 'Yes, on some days.'), figure: { svg: kpDayMoon, alt: q('Trăng mờ trên trời xanh.', 'A pale Moon in the blue sky.') } }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s1-sky", [
 {
  "at": "steps.why.blocks.0.items.1",
  "img": "noon-sun-short-shadow",
  "h": 225,
  "alt": {
   "vi": "Bạn nhỏ đứng giữa sân nắng buổi trưa, Mặt Trời ở trên cao và bóng nhỏ ngắn ngay dưới chân.",
   "en": "A young Vietnamese child standing on a sunlit yard at midday with the sun high overhead and a tiny shadow beneath the shoes."
  }
 },
 {
  "at": "steps.why.blocks.4.items.1",
  "img": "morning-sun-faint-moon",
  "h": 225,
  "alt": {
   "vi": "Bầu trời xanh trong buổi sáng có Mặt Trời vàng sáng bên phải và vầng trăng trắng mờ bên trái.",
   "en": "A clear pale blue morning sky with a bright golden sun on the right and a faint pale white moon on the left."
  }
 },
 {
  "at": "steps.apply.questions.a-bright-sun.figure",
  "img": "child-hat-bright-yard",
  "h": 225,
  "alt": {
   "vi": "Một bạn nhỏ đội mũ màu xanh đứng trên sân trường nắng gắt dưới bầu trời xanh trong.",
   "en": "A young Vietnamese child wearing a blue sun hat standing on a sunny courtyard under bright midday sunlight."
  }
 },
 {
  "at": "steps.review.cards.c-day-moon.figure",
  "img": "faint-moon-blue-sky",
  "h": 225,
  "alt": {
   "vi": "Một vầng trăng khuyết màu trắng mờ hiện nhẹ trên nền bầu trời xanh trong ban ngày.",
   "en": "A single faint pale white crescent moon visible against a wide clear bright blue daytime sky."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
