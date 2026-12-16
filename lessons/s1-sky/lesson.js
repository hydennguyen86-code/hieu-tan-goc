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
  /** Crescent Moon. On a day sky it is pale (the "trăng mờ"). */
  function moon(x, y, r, sky, pale) {
    return '<g class="moon"' + (pale ? ' opacity="0.75"' : '') + '><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (pale ? '#f8fafc' : '#fde68a') + '"' + (pale ? ' stroke="#cbd5e1" stroke-width="2"' : '') + '/>' +
      '<circle cx="' + (x + r * 0.5).toFixed(1) + '" cy="' + (y - r * 0.2).toFixed(1) + '" r="' + (r * 0.85).toFixed(1) + '" fill="' + sky + '"/></g>';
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
    if (opts.moon) s += moon(opts.moon[0], opts.moon[1], 13, col, true);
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
  // a day Moon: in the morning the Sun is in the east (right), a pale Moon can show in the west (left)
  var chainDayMoon = card(sky(400, G + 8, DAY) + ground(400, G, 220) + sunAt(8, 200, G, R, 18) + moon(90, 70, 28, DAY, true) + house(200, G, 1.4), 220);

  var figTreeAsk = card(sky(400, G + 8, DAY) + ground(400, G, 220) + tree(200, G, 1.4, null) + ask(320, 90, 64), 220);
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
  var kpDayMoon = card(sky(400, 138, DAY) + ground(400, 130, 180) + sunAt(8, 200, 130, 110, 18) + moon(90, 56, 26, DAY, true) + house(200, 130, 1.2), 180);

  var figSunsetAsk = card(sky(400, G + 8, DUSK) + ground(400, G, 240) + house(200, G, 1.2) + ask(200, 70, 56, '#9a3412') + sideLabels(400, 204), 240);
  var figAnDay = card(sky(400, G + 8, DAY) + ground(400, G, 220) + sunAt(8, 200, G, R, 16) + child(130, G, 1.4, null, { up: true, shirt: '#2563eb' }) + ask(220, 90, 64), 220);
  var figMorningChild = card(sky(400, G + 8, DUSK) + ground(400, G, 240) + dashedPath(200, G, R) + sunAt(7, 200, G, R, 18) + child(260, G, 1.6, 7) + ask(200, 120, 48) + sideLabels(400, 204), 240);
  var figLanMoon = card(sky(400, G + 8, DAY) + ground(400, G, 220) + child(120, G, 1.4, null, { shirt: '#db2777' }) +
    '<ellipse cx="270" cy="80" rx="80" ry="52" fill="#fff" stroke="#94a3b8" stroke-width="3"/><circle cx="175" cy="132" r="9" fill="#fff" stroke="#94a3b8" stroke-width="3"/><circle cx="152" cy="150" r="5" fill="#fff" stroke="#94a3b8" stroke-width="2"/>' +
    moon(250, 80, 26, '#fff') + ask(318, 98, 48), 220);
  var figBrightSun = card(sky(400, G + 8, DAY) + ground(400, G, 220) + sunAt(11, 200, G, R, 22) + child(130, G, 1.4, null, { shirt: '#16a34a' }) +
    '<path d="M' + (130 - 14) + ',' + (G - 64) + ' Q130,' + (G - 80) + ' ' + (130 + 14) + ',' + (G - 64) + ' L' + (130 + 24) + ',' + (G - 62) + ' Z" fill="#2563eb"/>', 220);
  var figSchool = card(sky(400, G + 8, DUSK) + ground(400, G, 220) + sunAt(7, 200, G, R, 18) +
    '<rect x="30" y="' + (G - 80) + '" width="12" height="80" fill="#64748b"/><rect x="118" y="' + (G - 80) + '" width="12" height="80" fill="#64748b"/><rect x="24" y="' + (G - 92) + '" width="112" height="16" rx="4" fill="#2563eb"/>' +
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
    version: 2,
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
          { text: q('Có ngày thấy được', 'Yes, on some days'), svg: pic(mini(8, { who: 'none', moon: [36, 40] })), alt: q('Trời xanh có Mặt Trời và trăng mờ.', 'A blue sky with the Sun and a pale Moon.') },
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
            { text: q('Trưa nắng cao nên bóng con ngắn lại.', 'High noon sun makes short shadows.'), svg: chainNoon, alt: q('Buổi trưa, Mặt Trời ở trên cao. Bóng bạn nhỏ chỉ là một vệt nhỏ dưới chân.', 'At noon the Sun is high. The child’s shadow is a small patch under the feet.') },
            { text: q('Chiều Mặt Trời xuống thấp, bóng lại dài.', 'In the afternoon the Sun is low, so shadows grow long.'), svg: chainEvening, alt: q('Buổi chiều, Mặt Trời thấp bên trái, phía tây. Bóng cây đổ dài sang phải, phía đông.', 'In the afternoon the Sun is low on the left, in the west. The tree shadow stretches far to the right, to the east.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Đây là hình vẽ đơn giản. Đường đi của Mặt Trời còn đổi theo mùa.', 'This is a simple drawing. The Sun’s path also changes with the seasons.') },
          { type: 'callout', kind: 'warning', text: q('Không nhìn thẳng vào Mặt Trời. Ánh nắng rất chói, dễ hại mắt con.', 'Never look straight at the Sun. Its bright light can hurt your eyes.') },
          { type: 'check', question: {
            id: 'w-shortest', type: 'mcq', prompt: q('Lúc nào bóng cây ngắn nhất trong ngày?', 'When is a tree shadow shortest?'),
            figure: { svg: figTreeAsk, alt: q('Một cái cây giữa sân, chưa vẽ bóng, có dấu hỏi.', 'A tree in a yard, no shadow drawn yet, a question mark.') },
            options: [
              { text: q('Buổi trưa', 'At noon'), svg: pic(mini(12, { shadow: false })), alt: q('Mặt Trời ở trên cao, ngay trên cái cây.', 'The Sun high up, right above the tree.'), correct: true, feedback: q('Đúng. Buổi trưa Mặt Trời lên cao nhất nên bóng cây ngắn nhất.', 'Yes. At noon the Sun is highest, so the tree shadow is shortest.') },
              { text: q('Buổi sáng', 'In the morning'), svg: pic(mini(8, { shadow: false })), alt: q('Mặt Trời ở thấp bên phải cái cây.', 'The Sun low on the right of the tree.'), feedback: q('Buổi sáng Mặt Trời ở thấp nên bóng cây còn rất dài.', 'In the morning the Sun is low, so the shadow is still long.') }
            ],
            explain: q('Buổi trưa Mặt Trời lên cao nhất nên bóng cây ngắn nhất.', 'At noon the Sun is highest, so the tree shadow is shortest.')
          } },
          { type: 'chain', title: q('Trăng và sao', 'The Moon and the stars'), items: [
            { text: q('Đêm đến, trời tối, có trăng và sao.', 'At night it is dark; the Moon and stars show.'), svg: chainNight, alt: q('Bầu trời đêm tối, có Mặt Trăng và bảy ngôi sao. Ngôi nhà sáng đèn.', 'A dark night sky with the Moon and seven stars. A house with a lit window.') },
            { text: q('Có ngày, trăng mờ hiện trên trời xanh.', 'Some days, a pale Moon shows in the blue sky.'), svg: chainDayMoon, alt: q('Trời xanh buổi sáng: Mặt Trời bên phải, trăng mờ bên trái.', 'A blue morning sky: the Sun on the right, a pale Moon on the left.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Có bạn nghĩ ban ngày sao biến mất. Thật ra sao vẫn ở đó, nắng chói nên không thấy.', 'Some think stars disappear in the day. They stay there, but sunlight is too bright to see them.') },
          { type: 'check', question: {
            id: 'w-night', type: 'mcq', prompt: q('Trời tối rồi. Con thấy gì trên trời?', 'It is dark now. What do you see in the sky?'),
            figure: { svg: figNightAsk, alt: q('Trời tối, ngôi nhà sáng đèn, bạn nhỏ chỉ lên trời, có dấu hỏi.', 'A dark sky, a house with a lit window, a child pointing up, a question mark.') },
            options: [
              { text: q('Trăng và sao', 'The Moon and stars'), svg: pic(moon(60, 60, 26, '#f8fafc') + '<circle cx="60" cy="60" r="26" fill="none" stroke="#a16207" stroke-width="2"/>' + stars([[110, 34], [130, 70], [100, 92]], 11).replace(/fill="#fde68a"/g, 'fill="#fde68a" stroke="#a16207" stroke-width="2"')), alt: q('Mặt Trăng và ba ngôi sao.', 'The Moon and three stars.'), correct: true, feedback: q('Đúng. Ban đêm con thấy trăng và sao trên trời.', 'Yes. At night you see the Moon and stars.') },
              { text: q('Mặt Trời', 'The Sun'), svg: pic(sun(80, 60, 26)), alt: q('Mặt Trời.', 'The Sun.'), feedback: q('Mặt Trời đã lặn ở phía tây nên trời tối. Đêm con thấy trăng và sao.', 'The Sun has set in the west, so it is dark. At night you see the Moon and stars.') }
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
            prompt: q('Mặt Trời lặn ở phía nào buổi chiều?', 'Where does the Sun set in the afternoon?'),
            figure: { svg: figSunsetAsk, alt: q('Bầu trời chiều màu cam, ngôi nhà, bên trái là phía tây, bên phải là phía đông, có dấu hỏi.', 'An orange evening sky and a house; west on the left, east on the right; a question mark.') },
            options: [
              { text: q('Phía tây', 'In the west'), svg: sunSide('west'), alt: q('Mặt Trời xuống sát mặt đất ở bên trái, phía tây.', 'The Sun down at the ground on the left, the west.'), correct: true, feedback: q('Đúng. Chiều Mặt Trời lặn ở phía tây.', 'Yes. In the afternoon the Sun sets in the west.') },
              { text: q('Phía đông', 'In the east'), svg: sunSide('east'), alt: q('Mặt Trời sát mặt đất ở bên phải, phía đông.', 'The Sun at the ground on the right, the east.'), feedback: q('Phía đông là nơi Mặt Trời mọc lúc sáng. Chiều Mặt Trời lặn phía tây.', 'The Sun rises in the east. In the afternoon it sets in the west.') }
            ],
            explain: q('Sáng Mặt Trời mọc phía đông, chiều lặn ở phía tây.', 'The Sun rises in the east and sets in the west.') },
          { id: 'p-day-stars', type: 'mcq', kind: 'find-error',
            prompt: q('Bạn An nói ban ngày sao biến mất. Đúng không?', 'An says stars disappear in the day. Is that right?'),
            figure: { svg: figAnDay, alt: q('Bạn An chỉ lên bầu trời xanh ban ngày, có dấu hỏi.', 'An points at the blue day sky; a question mark.') },
            options: [
              { text: q('Sai rồi', 'No, wrong'), svg: mark('x'), alt: q('Dấu gạch chéo màu xám.', 'A grey cross.'), correct: true, feedback: q('Đúng. Sao vẫn ở trên trời, nắng chói quá nên con không thấy.', 'Yes. Stars are still in the sky; sunlight is too bright to see them.') },
              { text: q('Đúng rồi', 'Yes, right'), svg: mark('tick'), alt: q('Dấu tích màu xám.', 'A grey tick.'), feedback: q('Sao vẫn ở trên trời. Nắng ban ngày sáng quá nên mắt không thấy.', 'Stars are still in the sky. Bright daylight hides them from our eyes.') }
            ],
            explain: q('Ban ngày sao vẫn còn đó, nhưng nắng sáng hơn nên ta không thấy.', 'Stars are still there in the day, but sunlight is brighter, so we cannot see them.') },
          { id: 'p-noon-shadow', type: 'mcq', kind: 'what-if',
            prompt: q('Sáng, bóng con dài. Nếu về trưa, bóng sẽ thế nào?', 'In the morning your shadow is long. What if it becomes noon?'),
            figure: { svg: figMorningChild, alt: q('Buổi sáng, Mặt Trời thấp bên phải. Bóng bạn nhỏ đổ dài sang trái. Có dấu hỏi.', 'Morning: the Sun is low on the right. The child’s shadow stretches far to the left. A question mark.') },
            options: [
              { text: q('Bóng ngắn lại', 'It gets shorter'), svg: pic(mini(12, { who: 'child', sun: false })), alt: q('Bạn nhỏ có bóng ngắn dưới chân.', 'A child with a short shadow under the feet.'), correct: true, feedback: q('Đúng. Buổi trưa Mặt Trời lên cao nên bóng ngắn lại.', 'Yes. At noon the Sun is high, so the shadow gets shorter.') },
              { text: q('Bóng dài ra', 'It gets longer'), svg: pic(mini(8, { who: 'child', sun: false })), alt: q('Bạn nhỏ có bóng đổ rất dài.', 'A child with a very long shadow.'), feedback: q('Sáng và chiều bóng mới dài. Trưa Mặt Trời lên cao nên bóng ngắn.', 'Shadows are long in the morning and afternoon. At noon the Sun is high, so shadows are short.') }
            ],
            explain: q('Mặt Trời càng lên cao thì bóng của con càng ngắn.', 'The higher the Sun is, the shorter your shadow gets.') },
          { id: 'p-day-moon', type: 'mcq', kind: 'find-error',
            prompt: q('Bạn Lan nói chỉ đêm mới có trăng. Đúng không?', 'Lan says the Moon only shows at night. Right?'),
            figure: { svg: figLanMoon, alt: q('Bạn Lan đứng dưới trời xanh, nghĩ về Mặt Trăng, có dấu hỏi.', 'Lan stands under a blue sky, thinking about the Moon; a question mark.') },
            options: [
              { text: q('Sai rồi', 'No, wrong'), svg: mark('x'), alt: q('Dấu gạch chéo màu xám.', 'A grey cross.'), correct: true, feedback: q('Đúng. Có hôm trời xanh, con vẫn thấy trăng mờ.', 'Yes. On some days you can see a pale Moon in the blue sky.') },
              { text: q('Đúng rồi', 'Yes, right'), svg: mark('tick'), alt: q('Dấu tích màu xám.', 'A grey tick.'), feedback: q('Có hôm trời xanh sáng sớm, con vẫn nhìn thấy Mặt Trăng mờ.', 'On some bright mornings, you can still see a pale Moon.') }
            ],
            explain: q('Con thấy trăng ban đêm, và cả một số ngày ban ngày.', 'We can see the Moon at night, and on some days too.') }
        ]
      },
      apply: {
        intro: q('Nhìn bầu trời quanh con.', 'Look at the sky around you.'),
        questions: [
          { id: 'a-bright-sun', type: 'mcq', kind: 'real-world',
            prompt: q('Ra sân nắng gắt. Con giữ mắt thế nào?', 'It is very sunny outside. How do you keep your eyes safe?'),
            figure: { svg: figBrightSun, alt: q('Sân nắng gắt, bạn nhỏ đội mũ đứng ngoài sân.', 'A very sunny yard; a child in a cap stands outside.') },
            options: [
              { text: q('Không nhìn Mặt Trời', 'Look away'), svg: pic('<circle cx="80" cy="66" r="24" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3"/><path d="M50,54 Q80,24 110,54 Z" fill="#2563eb"/><path d="M68,72 q6,4 12,0 M86,72 q6,4 12,0" stroke="' + INK + '" stroke-width="3" fill="none"/>'), alt: q('Bạn nhỏ đội mũ, nhìn xuống.', 'A child in a cap looking down.'), correct: true, feedback: q('Đúng. Đội mũ và không nhìn thẳng Mặt Trời để giữ mắt.', 'Yes. Wear a cap and never look straight at the Sun.') },
              { text: q('Nhìn thẳng Mặt Trời', 'Look at the Sun'), svg: pic('<circle cx="56" cy="80" r="22" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3"/><circle cx="50" cy="74" r="3" fill="' + INK + '"/><circle cx="64" cy="72" r="3" fill="' + INK + '"/>' + sun(124, 34, 14) + '<path d="M70,62 L104,44" stroke="#94a3b8" stroke-width="3" stroke-dasharray="5 5"/>'), alt: q('Bạn nhỏ ngẩng mặt nhìn lên Mặt Trời.', 'A child looking up at the Sun.'), feedback: q('Ánh nắng quá chói làm hại mắt. Con nhớ không nhìn thẳng Mặt Trời.', 'Bright sunlight hurts your eyes. Never look straight at the Sun.') }
            ],
            explain: q('Không nhìn thẳng vào Mặt Trời để bảo vệ đôi mắt con.', 'Do not look straight at the Sun, to keep your eyes safe.') },
          { id: 'a-school-shadow', type: 'mcq', kind: 'real-world',
            prompt: q('Sáng con đi học, bóng con dài hay ngắn?', 'Going to school in the morning, is your shadow long or short?'),
            figure: { svg: figSchool, alt: q('Buổi sáng, Mặt Trời thấp bên phải. Bạn nhỏ đeo cặp đi tới cổng trường.', 'Morning: the Sun is low on the right. A child with a school bag walks to the school gate.') },
            options: [
              { text: q('Bóng dài', 'Long shadow'), svg: pic(mini(8, { who: 'child', sun: false })), alt: q('Bóng bạn nhỏ trải dài trên đường.', 'The child’s shadow stretches along the road.'), correct: true, feedback: q('Đúng. Buổi sáng Mặt Trời còn thấp nên bóng con dài.', 'Yes. In the morning the Sun is low, so your shadow is long.') },
              { text: q('Bóng rất ngắn', 'Very short shadow'), svg: pic(mini(12, { who: 'child', sun: false })), alt: q('Bóng bạn nhỏ nhỏ xíu ngay dưới chân.', 'A tiny shadow right under the child’s feet.'), feedback: q('Buổi sáng Mặt Trời còn thấp nên bóng con đổ dài trên sân.', 'In the morning the Sun is low, so your shadow is long.') }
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
