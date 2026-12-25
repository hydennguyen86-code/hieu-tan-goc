/* [Opus] p6-moon - KHTN 6 (Kết nối tri thức) Bài 53 "Mặt Trăng": the Moon shines by reflected sunlight, its Sun-facing
 * half is always lit, and the part of that half we see changes as the Moon goes round the Earth (the phases).
 * SGK names (Hình 53.2): Không Trăng (Trăng non), Trăng khuyết, Bán nguyệt, Trăng tròn; one Tuần Trăng = 29,5 ngày.
 * Sources of the facts added on 24/12/2026 (all read on 24/12/2026):
 *   https://science.nasa.gov/moon/moon-phases/ (full Moon rises around sunset, sets around sunrise; earthshine; daytime Moon; 29.5-day cycle)
 *   https://science.nasa.gov/moon/top-moon-questions/ (27.3-day orbit, 29.5 days from new Moon to new Moon; far side lit at new Moon; no phase is made by Earth's shadow)
 *   https://science.nasa.gov/moon/eclipses/ (orbit tilted about 5 degrees: no eclipse every month)
 *   https://www.space.com/stargazing/lunar-eclipses/what-is-a-lunar-eclipse (Earth's shadow about 9 300 km wide at the Moon, the Moon about 3 500 km)
 *   https://web.archive.org/web/20070417004137/https:/www.nasa.gov/worldbook/moon_worldbook.html (black sky on the Moon even in daytime)
 *   https://en.wikipedia.org/wiki/Wet_moon (crescent lying like a bowl near the horizon, common in the tropics)
 *   https://en.wikipedia.org/wiki/Lunar_standstill (Moon up to 28.7 degrees north of the equator in some years, only 18.1 in others). Own calculation:
 *   Viet Nam lies at 8.5-23.4 degrees north, so when the Moon is further north than the place, it passes north of overhead: "co khi", in the North only in some years.
 * All words and drawings are original. Every Moon is drawn by the geometry of widgets.js (model.moonDir, halfPath, litPath) from the
 * direction of the Sun and the phase angle theta (0 = Không Trăng, 90 = bán nguyệt đầu tháng, 180 = Trăng tròn, 270 = bán nguyệt cuối
 * tháng): orbit anticlockwise, the Sun-facing half lit. Shapes seen from Viet Nam, looking south: waxing = lit on the RIGHT.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var G = KL.widgets['p6-moon/moon-orbit'].model;   // the one geometry of the lesson: at, moonDir, halfPath, halfArc, litPath
  var INK = '#1e293b', LIT = '#fde68a', DARK = '#475569', SKY = '#0f172a', SUNC = '#f59e0b', EARTH = '#1e3a8a', PURPLE = '#7c3aed', MUTED = '#64748b', AMBER = '#b45309';
  var LEFT = 180, TOP = 90;   // direction of the Sun in a picture

  function bi(vi, en) { return { vi: vi, en: en }; }
  function f1(v) { return Math.round(v * 100) / 100; }
  /** Label: 23 for Vietnamese and shared text, 18 for English. */
  function T(x, y, vi, en, fill, anchor) { return KL.svg.t(x, y, vi, en, { size: 23, weight: 800, fill: fill || INK, anchor: anchor || 'middle' }); }
  function big(x, y, s, size, fill) { return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" font-weight="800" fill="' + fill + '" text-anchor="middle">' + s + '</text>'; }

  /* ---------- drawing kit ---------- */
  /** The Moon as seen in the sky from the Earth, looking south: faint dark disc + the lit part. */
  function seen(cx, cy, r, theta) {
    var d = G.litPath(cx, cy, r, theta);
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#1e293b" stroke="#475569" stroke-width="2"/>' + (d ? '<path d="' + d + '" fill="' + LIT + '"/>' : '');
  }
  /** A square patch of night sky with the Moon seen at phase angle theta. s = side length. */
  function skyMoon(cx, cy, s, theta) {
    return '<rect x="' + f1(cx - s / 2) + '" y="' + f1(cy - s / 2) + '" width="' + s + '" height="' + s + '" rx="12" fill="' + SKY + '"/>' +
      '<circle cx="' + f1(cx - s * 0.36) + '" cy="' + f1(cy - s * 0.34) + '" r="1.8" fill="#e2e8f0"/><circle cx="' + f1(cx + s * 0.38) + '" cy="' + f1(cy + s * 0.3) + '" r="1.8" fill="#e2e8f0"/>' +
      seen(cx, cy, f1(s * 0.37), theta);
  }
  /** The Moon in a top view: whole ball dark, the half facing the Sun lit. */
  function topMoon(cx, cy, r, sun) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + DARK + '"/>' +
      '<path d="' + G.halfPath(cx, cy, r, sun === undefined ? LEFT : sun) + '" fill="' + LIT + '"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  }
  /** The Earth in a top view: the half facing the Sun light blue, the night half dark. */
  function earth(cx, cy, r, sun) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + EARTH + '"/>' +
      '<path d="' + G.halfPath(cx, cy, r, sun === undefined ? LEFT : sun) + '" fill="#60a5fa"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + EARTH + '" stroke-width="3"/>';
  }
  /** Parallel sunlight from the left edge. */
  function rays(x1, x2, ys) { return ys.map(function (y) { return KL.svg.arrow(x1, y, x2, y, SUNC, 5); }).join(''); }
  function sun(cx, cy, r) {
    var s = '';
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6;
      s += '<line x1="' + f1(cx + Math.cos(a) * (r + 6)) + '" y1="' + f1(cy + Math.sin(a) * (r + 6)) + '" x2="' + f1(cx + Math.cos(a) * (r + 17)) + '" y2="' + f1(cy + Math.sin(a) * (r + 17)) + '" stroke="' + SUNC + '" stroke-width="4" stroke-linecap="round"/>';
    }
    return s + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fbbf24" stroke="' + SUNC + '" stroke-width="3"/>';
  }
  /** Centre of the Moon on its orbit for phase angle theta. */
  function orbitXY(cx, cy, R, theta, sunDir) { return G.at(cx, cy, R, G.moonDir(sunDir === undefined ? LEFT : sunDir, theta)); }
  /** Dashed orbit with arrowheads pointing anticlockwise (seen from the north). */
  function orbit(cx, cy, R, at) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="7 6"/>';
    (at || [202.5, 292.5, 22.5, 112.5]).forEach(function (phi) {
      var a = phi * Math.PI / 180, x = cx + R * Math.cos(a), y = cy - R * Math.sin(a);
      var tx = -Math.sin(a), ty = -Math.cos(a), nx = Math.cos(a), ny = -Math.sin(a), L = 8, W = 6;
      s += '<path class="way" d="M' + f1(x + tx * L) + ',' + f1(y + ty * L) + ' L' + f1(x - tx * L + nx * W) + ',' + f1(y - ty * L + ny * W) + ' L' + f1(x - tx * L - nx * W) + ',' + f1(y - ty * L - ny * W) + ' Z" fill="' + MUTED + '"/>';
    });
    return s;
  }
  function sight(x1, y1, x2, y2) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + PURPLE + '" stroke-width="2.5" stroke-dasharray="5 5"/>';
  }

  /* ---------- hook: full Moon at Mid-Autumn, half Moon a week later ---------- */
  var picHook = card(skyMoon(105, 98, 170, 180) + skyMoon(295, 98, 170, 270) +
    T(105, 212, 'Rằm Trung thu', 'Mid-Autumn full') + T(295, 212, 'Một tuần sau', 'A week later'), 250);

  /* ---------- chain A: why we see the Moon at all, and why its shape changes ---------- */
  var picShine = card(sun(68, 110, 26) + KL.svg.arrow(120, 110, 290, 110, SUNC, 5) + topMoon(328, 110, 26) +
    KL.svg.arrow(304, 128, 238, 184, '#eab308', 5) + earth(206, 208, 26) +
    T(68, 178, 'Mặt Trời', 'Sun') + T(322, 44, 'Mặt Trăng', 'Moon') + T(250, 222, 'Trái Đất', 'Earth', EARTH, 'start'), 262);

  var picHalfLit = card(rays(10, 64, [90, 130, 170, 210]) + T(14, 32, 'Ánh nắng', 'Sunlight', AMBER, 'start') +
    topMoon(170, 112, 26) + topMoon(262, 184, 26) + topMoon(345, 104, 26), 236);

  var picOrbit = card(rays(10, 52, [72, 104, 136]) + orbit(160, 104, 78) + '<line x1="188" y1="104" x2="262" y2="104" stroke="' + EARTH + '" stroke-width="2"/>' +
    earth(160, 104, 26) + topMoon(orbitXY(160, 104, 78, 45).x, orbitXY(160, 104, 78, 45).y, 15) +
    T(272, 108, 'Trái Đất', 'Earth', EARTH, 'start') + T(200, 226, 'một vòng: khoảng 1 tháng', 'one lap: about 1 month', PURPLE), 266);

  /* Moon below the Earth (first-quarter place): lit half = left, half facing the Earth = top. Seen: lit on the right. */
  var picHalfSeen = card(rays(8, 40, [130, 165, 200]) + earth(110, 42, 22) + T(142, 46, 'Trái Đất', 'Earth', EARTH, 'start') +
    sight(110, 66, 110, 104) + topMoon(110, 168, 50) +
    '<path d="' + G.halfArc(110, 168, 60, 90) + '" fill="none" stroke="' + PURPLE + '" stroke-width="5" stroke-linecap="round"/>' +
    T(324, 36, 'Ta thấy', 'We see', PURPLE) + skyMoon(316, 134, 120, 90) + T(316, 222, 'Bán nguyệt', 'Half Moon'), 260);

  /* ---------- the key figure: 8 places on the orbit and the shape seen from each ---------- */
  var figOrbit8 = (function () {
    var cx = 208, cy = 196, R = 90, RI = 150, s = rays(6, 24, [156, 196, 236]) + T(12, 30, 'Ánh nắng', 'Sunlight', AMBER, 'start') + orbit(cx, cy, R);
    for (var k = 0; k < 8; k++) {
      var p = orbitXY(cx, cy, RI - 21, k * 45);
      s += sight(cx, cy, p.x, p.y);
    }
    s += earth(cx, cy, 22);
    for (k = 0; k < 8; k++) {
      var m = orbitXY(cx, cy, R, k * 45), q = orbitXY(cx, cy, RI, k * 45);
      s += topMoon(m.x, m.y, 13) + '<circle cx="' + q.x + '" cy="' + q.y + '" r="21" fill="' + SKY + '"/>' + seen(q.x, q.y, 17, k * 45);
    }
    s += '<circle cx="34" cy="402" r="11" fill="#60a5fa" stroke="' + EARTH + '" stroke-width="3"/>' + T(54, 410, 'Trái Đất', 'Earth', EARTH, 'start') +
      '<circle cx="226" cy="402" r="15" fill="' + SKY + '"/><path d="' + G.litPath(226, 402, 11, 90) + '" fill="' + LIT + '"/>' + T(250, 410, 'ta thấy', 'we see', INK, 'start');
    return card(s, 448);
  })();

  /* ---------- chain B: the named phases, one place on the orbit each ---------- */
  function phaseCard(theta, vi, en) {
    var cx = 126, cy = 106, R = 68, m = orbitXY(cx, cy, R, theta);
    return card(rays(6, 34, [66, 106, 146]) + orbit(cx, cy, R) + sight(cx, cy, m.x, m.y) + earth(cx, cy, 20) + topMoon(m.x, m.y, 13) +
      skyMoon(306, 88, 144, theta) + T(306, 190, vi, en), 230);
  }
  var picNew = phaseCard(0, 'Không Trăng', 'New Moon');
  var picFirst = phaseCard(90, 'Bán nguyệt', 'First quarter');
  var picFull = phaseCard(180, 'Trăng tròn', 'Full Moon');
  var picLast = phaseCard(270, 'Bán nguyệt', 'Last quarter');

  /* check: a half Moon lit on the right */
  var picCheckHalf = card(skyMoon(200, 96, 160, 90) + T(200, 206, 'Tối nay', 'Tonight'), 246);

  /* ---------- practice: sunlight from the TOP of the picture, the Moon a quarter lap past the new-Moon spot ---------- */
  var picWhere = (function () {
    var cx = 216, cy = 176, R = 96, m = orbitXY(cx, cy, R, 90, TOP);
    return card([40, 96, 326, 372].map(function (x) { return KL.svg.arrow(x, 14, x, 60, SUNC, 5); }).join('') + T(216, 34, 'Ánh nắng', 'Sunlight', AMBER) +
      orbit(cx, cy, R, [135, 235, 325]) + earth(cx, cy, 26, TOP) + topMoon(m.x, m.y, 20, TOP) +
      T(cx, 228, 'Trái Đất', 'Earth', EARTH) + T(14, 222, 'Trăng', 'Moon', INK, 'start') + big(60, 188, '?', 40, PURPLE), 290);
  })();

  /* ---------- key points ---------- */
  var picSides = card(skyMoon(105, 92, 156, 60) + skyMoon(295, 92, 156, 300) +
    T(105, 200, 'Đầu tháng', 'Early month') + T(295, 200, 'Cuối tháng', 'Late month'), 240);

  var picCycle = (function () {
    var s = T(200, 36, 'Một Tuần Trăng', 'One lunar cycle', PURPLE);
    for (var k = 0; k < 8; k++) s += '<circle cx="' + (52 + k * 43) + '" cy="106" r="20" fill="' + SKY + '"/>' + seen(52 + k * 43, 106, 16, k * 45);
    return card(s + T(52, 154, 'mùng 1', 'day 1') + T(224, 154, 'rằm', 'day 15'), 194);
  })();

  /* ---------- summary map: four links read from the top ---------- */
  var figMap = (function () {
    function row(y, inner, vi, en, stroke) {
      return '<rect x="10" y="' + y + '" width="380" height="76" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + inner + T(132, y + 34, vi, en, INK, 'start');
    }
    function down(y) { return KL.svg.arrow(200, y, 200, y + 18, MUTED, 4); }
    var s = row(12, sun(42, 50, 11) + topMoon(100, 50, 15), 'Không tự sáng', 'Makes no light', AMBER) + down(92) +
      row(116, rays(22, 52, [138, 170]) + topMoon(92, 154, 22), 'Luôn sáng một nửa', 'Half always lit', SUNC) + down(196) +
      row(220, orbit(70, 258, 25, [22.5, 202.5]) + earth(70, 258, 9) + topMoon(45, 258, 8), 'Đi quanh Trái Đất', 'Goes round Earth', EARTH) + down(300) +
      '<rect x="10" y="324" width="380" height="180" rx="16" fill="#fff" stroke="' + PURPLE + '" stroke-width="3"/>' + T(200, 356, 'Hình ta thấy đổi dần', 'The shape we see changes', PURPLE);
    [0, 90, 180, 270, 360].forEach(function (th, i) { s += '<circle cx="' + (60 + i * 70) + '" cy="418" r="24" fill="' + SKY + '"/>' + seen(60 + i * 70, 418, 19, th); });
    return card(s + T(64, 464, 'mùng 1', 'day 1') + T(200, 464, 'rằm', 'day 15'), 516);
  })();

  /* ---------- apply: a lunar calendar page without its day, and tonight's Moon ---------- */
  var picCalendar = card('<rect x="24" y="24" width="150" height="150" rx="10" fill="#fff" stroke="#b91c1c" stroke-width="3"/><rect x="24" y="24" width="150" height="42" rx="10" fill="#b91c1c"/>' +
    big(99, 54, '8', 26, '#fff') + big(99, 140, '?', 60, PURPLE) + skyMoon(301, 99, 150, 90) + T(99, 208, 'âm lịch', 'lunar date') + T(301, 208, 'tối nay', 'tonight'), 248);

  /* ---------- apply a-model: a person in the middle of the Moon's lit half ---------- */
  var picModelReal = card(rays(16, 62, [60, 100, 140]) + topMoon(236, 104, 70) +
    '<circle cx="138" cy="104" r="7" fill="#1d4ed8"/><line x1="145" y1="104" x2="164" y2="104" stroke="#1d4ed8" stroke-width="5" stroke-linecap="round"/><line x1="153" y1="95" x2="153" y2="113" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round"/>' +
    big(116, 66, '?', 36, PURPLE) + T(14, 206, 'Ánh nắng', 'Sunlight', AMBER, 'start') + T(236, 206, 'Mặt Trăng', 'the Moon'), 244);

  /* ---------- practice what-if: a 60-day line from new Moon to new Moon (time, not an orbit); no "30" ---------- */
  var picSixty = card('<rect x="12" y="14" width="376" height="92" rx="12" fill="' + SKY + '"/>' + seen(62, 60, 30, 0) + seen(200, 60, 30, 180) + seen(338, 60, 30, 360) +
    '<line x1="62" y1="154" x2="338" y2="154" stroke="' + DARK + '" stroke-width="4"/>' + [62, 200, 338].map(function (x) { return '<line x1="' + x + '" y1="144" x2="' + x + '" y2="164" stroke="' + DARK + '" stroke-width="4"/>'; }).join('') +
    big(131, 142, '?', 30, PURPLE) + T(12, 192, 'Không Trăng', 'new Moon', INK, 'start') + T(388, 192, 'Không Trăng', 'new Moon', INK, 'end') + T(200, 246, 'Trăng tròn', 'full Moon') +
    T(200, 302, 'cả đoạn: 60 ngày', 'whole line: 60 days', '#1d4ed8'), 342);

  KL.registerLesson({
    id: 'p6-moon',
    version: 6,
    minutes: 30,
    summary: bi('Mặt Trăng không tự phát sáng, vậy vì sao có đêm Trăng tròn, có đêm chỉ thấy một nửa, có đêm chẳng thấy đâu?',
      'The Moon makes no light of its own, so why is it full on some nights, half on others, and missing on others?'),

    terms: [
      { vi: 'Mặt Trăng', en: 'the Moon', note: bi('vệ tinh tự nhiên duy nhất của Trái Đất', 'the Earth\'s only natural satellite') },
      { vi: 'vệ tinh', en: 'satellite', note: bi('vật quay quanh một hành tinh', 'an object that goes round a planet') },
      { vi: 'quỹ đạo', en: 'orbit', note: bi('đường Mặt Trăng đi quanh Trái Đất', 'the path the Moon follows round the Earth') },
      { vi: 'phản chiếu ánh sáng', en: 'reflect light' },
      { vi: 'pha của Mặt Trăng', en: 'phases of the Moon', note: bi('các hình dạng nhìn thấy của Mặt Trăng', 'the shapes of the Moon we see') },
      { vi: 'Không Trăng (Trăng non)', en: 'new Moon' },
      { vi: 'Trăng khuyết', en: 'crescent or gibbous Moon', note: bi('Trăng sáng chưa tới hoặc quá một nửa, nhưng chưa tròn', 'lit less or more than half, but not full') },
      { vi: 'bán nguyệt', en: 'half Moon (quarter Moon)', note: bi('nghĩa là nửa Trăng', 'means "half a Moon"') },
      { vi: 'Trăng tròn', en: 'full Moon' },
      { vi: 'Tuần Trăng', en: 'lunar cycle', note: bi('chu kì lặp lại đủ các pha, từ Không Trăng tới lần Không Trăng sau', 'one full cycle of phases from one new Moon to the next') },
      { vi: 'âm lịch', en: 'lunar calendar' },
      { vi: 'nguyệt thực', en: 'lunar eclipse' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Hành tinh kiến thức', verified: '2026-12-16',
        title: { vi: 'Giải thích 8 pha Mặt Trăng từ đầu đến cuối tháng âm', en: 'Explaining all 8 Moon phases across the lunar month' },
        url: 'https://www.youtube.com/watch?v=NS4BP-5gARo' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Các hình dạng nhìn thấy của Mặt Trăng và nguyên nhân', en: 'Visible shapes of the Moon and why they change' },
        url: 'https://www.youtube.com/watch?v=n1438BQIEdQ' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn ', verified: '2026-12-16',
        title: { vi: 'Mặt Trăng phản chiếu ánh sáng và đổi pha theo quỹ đạo', en: 'How reflected sunlight and orbit create Moon phases' },
        url: 'https://www.youtube.com/watch?v=u0IrNzE1lJs' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: bi('Vì sao Mặt Trăng có pha (tiếng Anh)', 'Why the Moon has phases (English)'),
        url: 'https://www.youtube.com/results?search_query=why+does+the+moon+have+phases+for+kids' }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: bi('Đêm rằm Trung thu, con rước đèn dưới Trăng tròn vành vạnh. Khoảng một tuần sau, con nhìn lên thì chỉ thấy một nửa Trăng sáng. Nửa kia đi đâu mất?',
          'On the Mid-Autumn full-Moon night you parade your lantern under a perfectly round Moon. About a week later you look up and see only half of it lit. Where did the other half go?'),
        figure: { svg: picHook, alt: bi('Hai ô trời đêm. Ô trái: Trăng tròn đêm rằm Trung thu. Ô phải, khoảng một tuần sau: chỉ nửa bên trái của Mặt Trăng sáng.', 'Two patches of night sky. Left: the full Moon on the Mid-Autumn night. Right, about a week later: only the left half of the Moon is lit.') },
        prompt: bi('Vì sao hình dạng Mặt Trăng ta thấy thay đổi?', 'Why does the shape of the Moon we see change?'),
        options: [
          { text: bi('Bóng của Trái Đất che khuất dần một phần Mặt Trăng.', 'The Earth\'s shadow covers part of the Moon.') },
          { text: bi('Ta nhìn nửa được Mặt Trời chiếu sáng từ góc khác nhau.', 'We see the sunlit part from a different angle.') },
          { text: bi('Mặt Trăng tự phát sáng lúc mạnh lên rồi lúc yếu dần đi.', 'The Moon makes its own light, sometimes brighter or dim.') }
        ],
        answer: 1,
        reveal: bi('Mặt Trăng phản chiếu ánh sáng Mặt Trời. Nửa hướng về Mặt Trời luôn sáng. Mặt Trăng đi quanh Trái Đất nên ta thấy nửa sáng ấy lúc nhiều, lúc ít.',
          'The Moon reflects sunlight. The half facing the Sun is always lit. As the Moon goes round Earth, we see more or less of that lit half.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: bi('Ở "Quan sát tự do", nắng chiếu từ bên trái: con đổi ngày và xem hình Trăng đổi theo. Sang "Thử thách dự đoán", nắng chiếu từ bên phải: con đoán trước, rồi bấm Kiểm tra.',
          'In "Free explore" the sunlight comes from the left: change the day and watch the Moon\'s shape. In "Prediction challenge" it comes from the right: predict first, then press Check.'),
        widget: 'p6-moon/moon-orbit',
        tasks: [
          { id: 'full', auto: true, text: bi('Trong "Thử thách dự đoán", chọn "1. Trăng tròn": đưa Mặt Trăng tới đúng chỗ và chọn đúng hình, ngay lần Kiểm tra đầu.', 'In "Prediction challenge", pick "1. Full Moon": move the Moon to the right place and pick the right shape, at the first Check.') },
          { id: 'new', auto: true, text: bi('Chọn "2. Không Trăng": đúng cả chỗ và hình ngay lần Kiểm tra đầu.', 'Pick "2. New Moon": get both the place and the shape right at the first Check.') },
          { id: 'halves', auto: true, text: bi('Chọn "3. Bán nguyệt đầu tháng" và "4. Bán nguyệt cuối tháng": mỗi ca đúng cả chỗ và hình ngay lần Kiểm tra đầu.', 'Pick "3. First quarter" and "4. Last quarter": in each case get both the place and the shape right at the first Check.') },
          { id: 'cycle', auto: true, text: bi('Chọn ca 5. Đưa Trăng qua đủ tám chỗ trên quỹ đạo rồi trả lời đúng ngay lần đầu: nửa quay về **Trái Đất** sáng thế nào trong một vòng?', 'Pick case 5. Move the Moon through all eight places on the orbit, then answer right the first time: how is the half facing **Earth** lit during one lap?') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'chain', title: bi('Vì sao Trăng đổi hình dạng?', 'Why does the Moon change shape?'), items: [
            { svg: picShine,
              alt: bi('Mặt Trời chiếu sáng nửa bên trái của Mặt Trăng. Mũi tên từ nửa sáng ấy đi tới Trái Đất: ánh sáng phản chiếu tới mắt ta.', 'The Sun lights up the left half of the Moon. An arrow goes from that lit half to the Earth: reflected light reaches our eyes.'),
              text: bi('Mặt Trăng **không tự phát sáng**. Ta thấy nó vì nó **phản chiếu ánh sáng Mặt Trời** tới Trái Đất.', 'The Moon **makes no light of its own**. We see it because it **reflects sunlight** towards the Earth.') },
            { svg: picHalfLit,
              alt: bi('Ánh sáng Mặt Trời chiếu từ bên trái. Ba Mặt Trăng ở ba chỗ khác nhau, cả ba đều sáng nửa bên trái, nửa hướng về Mặt Trời.', 'Sunlight comes from the left. Three Moons in three different places; all three are lit on the left half, the half facing the Sun.'),
              text: bi('Mặt Trăng ở đâu cũng vậy: **nửa hướng về Mặt Trời luôn sáng**, nửa kia tối.', 'Wherever the Moon is, **the half facing the Sun is always lit** and the other half is dark.') },
            { svg: picOrbit,
              alt: bi('Mặt Trăng đi quanh Trái Đất trên một vòng nét đứt, ngược chiều kim đồng hồ khi nhìn từ trên cao. Một vòng mất khoảng một tháng.', 'The Moon goes round the Earth on a dashed circle, anticlockwise seen from above. One lap takes about a month.'),
              text: bi('Mặt Trăng quay quanh Trái Đất, đi hết một vòng mất khoảng một tháng.', 'The Moon goes round the Earth; one lap takes about a month.') },
            { svg: picHalfSeen,
              alt: bi('Mặt Trăng ở phía dưới Trái Đất trong hình. Nửa trái sáng vì hướng về Mặt Trời. Viền tím đánh dấu nửa trên quay về Trái Đất nên ta thấy bán nguyệt.', 'The Moon is below the Earth in the picture. Its left half is lit because it faces the Sun. A purple rim marks the half facing Earth, so we see a half Moon.'),
              text: bi('Từ Trái Đất, ta chỉ thấy nửa quay về phía mình (viền tím). Phần sáng trong nửa đó là hình Trăng ta thấy.', 'From Earth we only see the half facing us (purple rim). The lit part of that half is the shape we see.') }
          ] },
          { type: 'callout', kind: 'model', text: bi('Các hình nhìn từ trên cao xuống và không đúng tỉ lệ. Thật ra Mặt Trăng ở rất xa Trái Đất, Mặt Trời còn xa hơn nhiều nên tia sáng gần như song song.',
            'The pictures are seen from above and not to scale. The Moon is very far from Earth and the Sun much further, so sunlight arrives almost parallel.') },
          { type: 'figure', svg: figOrbit8,
            alt: bi('Trái Đất ở giữa, ánh sáng Mặt Trời từ bên trái. Tám Mặt Trăng trên quỹ đạo đều sáng nửa bên trái, ngoài cùng là hình ta thấy từ Trái Đất.', 'Earth in the middle, sunlight from the left. Eight Moons on the orbit are all lit on their left half, with the Earth view outside each.'),
            caption: bi('Nửa sáng luôn quay về Mặt Trời. Mặt Trăng đi tới đâu, ta thấy phần sáng nhiều hay ít tới đó.', 'The lit half always faces the Sun. Where the Moon is on its orbit decides how much of the lit part we see.') },
          { type: 'chain', title: bi('Các pha trong một Tuần Trăng', 'The phases in one lunar cycle'), items: [
            { svg: picNew,
              alt: bi('Mặt Trăng nằm giữa Trái Đất và Mặt Trời. Nửa sáng quay về Mặt Trời. Ô trời bên phải tối, không thấy Trăng.', 'The Moon lies between the Earth and the Sun. Its lit half faces the Sun. The sky patch on the right is dark: no Moon to see.'),
              text: bi('**Không Trăng** (Trăng non): Mặt Trăng ở giữa Trái Đất và Mặt Trời. Nửa sáng quay đi, ta không thấy Trăng.', '**New Moon**: the Moon is between Earth and the Sun. Its lit half faces away, so we cannot see it.') },
            { svg: picFirst,
              alt: bi('Mặt Trăng đi được một phần tư vòng, ở phía dưới Trái Đất trong hình. Ô trời bên phải: nửa bên phải của Trăng sáng.', 'The Moon has gone a quarter of the way round and is below the Earth in the picture. Sky patch on the right: the right half of the Moon is lit.'),
              text: bi('Phần sáng hiện ra ở **bên phải** và lớn dần: Trăng khuyết, rồi **bán nguyệt** sau khoảng một tuần.', 'The lit part appears on the **right** and grows: a crescent, then a **half Moon** after about a week.') },
            { svg: picFull,
              alt: bi('Mặt Trăng ở bên phải Trái Đất, ngược hướng tia sáng Mặt Trời. Ô trời bên phải: Trăng tròn.', 'The Moon sits to the right of Earth, away from the sunlight arrows. Sky patch on the right: a full Moon.'),
              text: bi('**Trăng tròn**: Trái Đất nằm giữa Mặt Trời và Mặt Trăng, cả nửa sáng hướng về ta vào khoảng rằm.', '**Full Moon**: Earth lies between the Sun and the Moon, so the whole lit half faces us around day 15.') },
            { svg: picLast,
              alt: bi('Mặt Trăng đi được ba phần tư vòng, ở phía trên Trái Đất trong hình. Ô trời bên phải: nửa bên trái của Trăng sáng.', 'The Moon has gone three quarters of the way round and is above the Earth in the picture. Sky patch on the right: the left half of the Moon is lit.'),
              text: bi('Qua rằm, phần sáng nhỏ dần, còn ở **bên trái**: bán nguyệt cuối tháng, Trăng khuyết, rồi lại Không Trăng.', 'After the full Moon the lit part shrinks and is on the **left**: last quarter, a crescent, then a new Moon again.') }
          ] },
          { type: 'check', question: { id: 'c-full-where', type: 'mcq',
            prompt: bi('Đêm nay Trăng tròn. Khoảng mấy giờ thì Trăng lên cao nhất trên bầu trời?', 'Tonight the Moon is full. At about what time is it highest in the sky?'),
            options: [
              { text: bi('Khoảng 6 giờ tối', 'About 6 p.m.'), feedback: bi('Lúc ấy Mặt Trời vừa lặn ở phía tây. Trăng tròn nằm đối diện Mặt Trời thì đang ở đâu?', 'The Sun is just setting in the west. A full Moon is opposite the Sun, so where is it?') },
              { text: bi('Khoảng 12 giờ đêm', 'About midnight'), correct: true, feedback: bi('Trăng tròn mọc khi Mặt Trời lặn và lặn khi Mặt Trời mọc, nên cao nhất vào khoảng giữa đêm.', 'A full Moon rises around sunset and sets around sunrise, so it is highest around the middle of the night.') },
              { text: bi('Khoảng 6 giờ sáng', 'About 6 a.m.'), feedback: bi('Lúc ấy Mặt Trời sắp mọc ở phía đông. Trăng ở phía đối diện thì sắp mọc hay sắp lặn?', 'The Sun is about to rise in the east. Is the Moon on the opposite side about to rise or set?') }
            ],
            explain: bi('Trăng tròn ở phía đối diện Mặt Trời: Mặt Trời xuống thì Trăng lên. Giờ thật có thể lệch chút ít tuỳ nơi, tuỳ ngày.', 'A full Moon is opposite the Sun: as the Sun goes down, the Moon comes up. The exact time shifts a little with place and date.') } },
          { type: 'callout', kind: 'myth', text: bi('**“Nửa Mặt Trăng ta không nhìn thấy thì lúc nào cũng tối.”** Sai. Nửa ấy cũng có lúc được chiếu sáng. Vào lúc Không Trăng, chính nửa ấy quay về phía Mặt Trời.',
            '**“The half of the Moon we cannot see is always dark.”** Wrong. That half gets sunlight too. At new Moon, it is the half that faces the Sun.') },
          { type: 'callout', kind: 'myth', text: bi('**“Trăng khuyết là Mặt Trăng bị mất một phần.”** Sai. Mặt Trăng vẫn tròn. Nhìn kĩ lưỡi liềm, có khi con thấy cả phần tối mờ mờ, nhờ ánh sáng từ Trái Đất hắt lên.',
            '**“A crescent means part of the Moon is missing.”** Wrong. The Moon is still round. Look closely at a crescent: you may see the dark part glow faintly in light from Earth.') },
          { type: 'check', question: { id: 'c-week-later', type: 'mcq',
            figure: { svg: picCheckHalf, alt: bi('Ô trời đêm có bán nguyệt, nửa bên phải sáng.', 'A patch of night sky with a half Moon, lit on the right half.') },
            prompt: bi('Nhà con muốn cắm trại vào đêm Trăng tròn. Tối nay con thấy bán nguyệt như hình. Nên đi khi nào?', 'Your family wants to camp on a full-Moon night. Tonight you see the half Moon in the picture. When should you go?'),
            options: [
              { text: bi('Khoảng một tuần nữa', 'In about one week'), correct: true, feedback: bi('Sáng bên phải là đang tròn dần. Thêm một phần tư vòng nữa là Trăng tròn.', 'Lit on the right means it is growing. Another quarter lap and it is full.') },
              { text: bi('Khoảng hai tuần nữa', 'In about two weeks'), feedback: bi('Trăng này đang tròn dần. Còn mấy phần của một vòng nữa thì tròn?', 'This Moon is growing. What part of a lap is left until it is full?') },
              { text: bi('Khoảng ba tuần nữa', 'In about three weeks'), feedback: bi('Con xem lại bên sáng: Trăng này đang tròn dần hay khuyết dần?', 'Look at the lit side again: is this Moon growing or shrinking?') }
            ],
            explain: bi('Mỗi phần tư vòng mất khoảng một tuần.', 'Each quarter lap takes about a week.') } },
          { type: 'callout', kind: 'real', text: bi('Quy tắc sáng phải, sáng trái dùng khi con quay mặt về **hướng nam**. Ở Việt Nam, có khi Trăng đi qua phía bắc đỉnh đầu, lúc ấy phải và trái đổi chỗ. Gần chân trời, lưỡi liềm hay nằm nghiêng như chiếc thuyền.',
            'The lit-right, lit-left rule works when you face **south**. In Viet Nam the Moon sometimes passes north of overhead; then right and left swap. Near the horizon a crescent often lies tilted like a boat.') },
          { type: 'callout', kind: 'warning', text: bi('Có khi con thấy Trăng cả ban ngày. Khi tìm Trăng ban ngày, **không nhìn thẳng vào Mặt Trời**: ánh sáng mạnh làm hỏng mắt. Buổi tối ra ngoài ngắm Trăng thì đi cùng người lớn.',
            'You can sometimes see the Moon in daytime. When you look for it then, **never look straight at the Sun**: its strong light damages your eyes. In the evening, go out to watch the Moon with an adult.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap, alt: bi('Sơ đồ bài, đọc từ trên xuống: Mặt Trăng không tự sáng; luôn có một nửa sáng, là nửa hướng về Mặt Trời; Mặt Trăng đi quanh Trái Đất; vì vậy hình ta thấy đổi dần. Dưới cùng là các hình từ mùng 1 tới rằm rồi về Không Trăng.', 'Lesson map, read from the top: the Moon makes no light; one half is always lit, the half facing the Sun; the Moon goes round Earth; so the shape we see changes. At the bottom, the shapes from day 1 to the full Moon and back to new.') },
        keyPoints: [
          { svg: picShine, alt: bi('Mặt Trời chiếu sáng Mặt Trăng, ánh sáng phản chiếu tới Trái Đất.', 'The Sun lights the Moon; reflected light reaches the Earth.'),
            text: bi('Mặt Trăng không tự phát sáng, nó phản chiếu ánh sáng Mặt Trời.', 'The Moon makes no light; it reflects sunlight.') },
          { svg: picHalfLit, alt: bi('Ba Mặt Trăng ở ba chỗ, đều sáng nửa hướng về Mặt Trời.', 'Three Moons in three places, each lit on the Sun-facing half.'),
            text: bi('Nửa hướng về Mặt Trời luôn sáng.', 'The half facing the Sun is always lit.') },
          { svg: figOrbit8, alt: bi('Tám vị trí Mặt Trăng quanh Trái Đất và hình ta thấy ở mỗi vị trí.', 'Eight places of the Moon round the Earth and the shape seen from each.'),
            text: bi('Mặt Trăng đổi vị trí quanh Trái Đất, phần sáng ta thấy đổi theo.', 'As the Moon moves round the Earth, we see a different amount of its lit half.') },
          { svg: picSides, alt: bi('Trái: Trăng khuyết đầu tháng sáng bên phải. Phải: Trăng khuyết cuối tháng sáng bên trái.', 'Left: an early-month crescent lit on the right. Right: a late-month crescent lit on the left.'),
            text: bi('Đầu tháng sáng bên phải, tròn dần; cuối tháng sáng bên trái, khuyết dần.', 'Early in the month it is lit on the right and grows; late in the month, on the left and shrinks.') },
          { svg: picCycle, alt: bi('Tám hình Trăng nối nhau trong một Tuần Trăng, từ Không Trăng ngày mùng 1 tới Trăng tròn ngày rằm rồi khuyết dần.', 'Eight Moon shapes in one lunar cycle, from the new Moon on day 1 to the full Moon on day 15 and back.'),
            text: bi('Một Tuần Trăng dài khoảng một tháng âm lịch; rằm thường thấy Trăng tròn.', 'One lunar cycle lasts about one lunar month; the full Moon comes around day 15.') }
        ],
        links: [
          { lesson: 's3-day-night', note: bi('Cũng như ngày và đêm trên Trái Đất, Mặt Trăng luôn có một nửa được Mặt Trời chiếu sáng.', 'Just like day and night on Earth, half of the Moon is always lit by the Sun.') },
          { lesson: 'p7-light-shadow', note: bi('Đường truyền thẳng của ánh sáng giải thích vì sao ta thấy các pha Mặt Trăng và hiện tượng nhật thực, nguyệt thực.', 'Straight-line light paths explain Moon phases as well as solar and lunar eclipses.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: bi('Con vẽ Trăng sáu lần trong một tháng âm lịch, bắt đầu từ khoảng mùng 4. Xếp các hình theo thứ tự đã vẽ.', 'You draw the Moon six times in one lunar month, starting around day 4. Put the drawings in the order you made them.'),
            items: [
              { text: bi('Khuyết mảnh, sáng bên phải', 'Thin crescent, lit on the right') },
              { text: bi('Bán nguyệt, sáng bên phải', 'Half Moon, lit on the right') },
              { text: bi('Gần tròn, mép trái còn tối', 'Nearly full, left edge still dark') },
              { text: bi('Tròn, sáng cả mặt', 'Round and lit all over') },
              { text: bi('Gần tròn, mép phải đã tối', 'Nearly full, right edge now dark') },
              { text: bi('Bán nguyệt, sáng bên trái', 'Half Moon, lit on the left') }
            ],
            wrongFeedback: bi('Khi Trăng đang tròn dần, phần tối còn ở bên nào? Tìm hình tròn trước, rồi xếp hai phía.', 'While the Moon is growing, which side is still dark? Find the round one first, then sort both sides of it.'),
            explain: bi('Trước rằm phần sáng lớn dần từ bên phải. Sau rằm phần tối lấn dần từ bên phải.', 'Before the full Moon the light grows from the right. After it, the dark part spreads from the right.') },
          { id: 'p-shadow', type: 'mcq', kind: 'find-error',
            prompt: bi('Nam nói: "Bán nguyệt là do bóng Trái Đất che." Lúc ấy Mặt Trời vừa lặn ở phía tây, bán nguyệt ở trên cao. Điều gì cho thấy Nam sai?', 'Nam says: "A half Moon is made by Earth\'s shadow." The Sun has just set in the west and the half Moon is high up. What shows that Nam is wrong?'),
            options: [
              { text: bi('Bóng Trái Đất ngả về phía đông, không tới Trăng', 'Earth\'s shadow points east, away from the Moon'), correct: true, feedback: bi('Bóng luôn ở phía ngược với Mặt Trời. Mặt Trời ở phía tây nên bóng ngả về phía đông, còn Trăng đang ở trên cao.', 'A shadow always points away from the Sun. The Sun is in the west, so the shadow points east, while the Moon is high up.') },
              { text: bi('Bóng Trái Đất quá nhỏ, không che nổi nửa Trăng', 'Earth\'s shadow is too small to cover half the Moon'), feedback: bi('Ở chỗ Mặt Trăng, bóng Trái Đất vẫn rộng hơn cả Mặt Trăng. Con nghĩ xem bóng ngả về phía nào.', 'At the Moon\'s distance, Earth\'s shadow is still wider than the Moon. Think about which way the shadow points.') },
              { text: bi('Ban đêm Trái Đất không có bóng', 'Earth has no shadow at night'), feedback: bi('Phía sau Trái Đất, ngược với Mặt Trời, lúc nào cũng có bóng. Ban đêm chính là lúc ta ở trong bóng ấy.', 'Behind Earth, away from the Sun, there is always a shadow. Night is when we are inside it.') }
            ],
            explain: bi('Bóng Trái Đất chỉ chạm Mặt Trăng vào vài đêm Trăng tròn: đó là nguyệt thực. Không phải tháng nào cũng có, vì đường đi của Mặt Trăng nghiêng khoảng 5°.', 'Earth\'s shadow reaches the Moon only on some full-Moon nights: a lunar eclipse. It does not happen every month because the Moon\'s path is tilted by about 5°.') },
          { id: 'p-glow', type: 'mcq', kind: 'what-if',
            prompt: bi('Nếu Mặt Trăng tự phát sáng khắp mặt như Mặt Trời thì ta sẽ thấy Trăng thế nào?', 'If the Moon glowed all over like the Sun, what would we see?'),
            options: [
              { text: bi('Lúc nào cũng tròn sáng', 'Always round every night'), correct: true, feedback: bi('Vật tự phát sáng khắp mặt thì nhìn từ phía nào cũng thấy sáng, nên Trăng không còn pha.', 'Something glowing all over looks bright from every side, so the Moon would have no phases.') },
              { text: bi('Vẫn khuyết rồi tròn như nay', 'Still part-lit and full'), feedback: bi('Trăng khuyết vì có phần tối. Mặt Trăng tự sáng khắp mặt thì phần tối ấy còn không?', 'A crescent has a dark part. If the whole Moon glowed, would that dark part still be there?') },
              { text: bi('Chỉ thấy vào ngày rằm', 'Seen only on lunar day 15'), feedback: bi('Bây giờ vào ngày rằm, nửa sáng quay hết về ta. Nếu cả hai nửa đều sáng thì các đêm khác có gì khác không?', 'In real life, around day 15 the whole lit half faces us. If both halves glowed, would other nights be any different?') }
            ],
            explain: bi('Trăng có pha chính là bằng chứng Mặt Trăng không tự phát sáng mà phản chiếu ánh sáng Mặt Trời.', 'The phases are evidence that the Moon makes no light and only reflects sunlight.') },
          { id: 'p-where', type: 'mcq', kind: 'predict',
            figure: { svg: picWhere, alt: bi('Nhìn từ trên cao: nắng chiếu từ phía trên. Mặt Trăng ở bên trái Trái Đất, nửa phía trên sáng. Quỹ đạo ngược chiều kim đồng hồ.', 'Seen from high above: sunlight from the top. The Moon is to the left of Earth, its upper half lit. The orbit runs anticlockwise.') },
            prompt: bi('Hình nhìn từ trên cao, nắng chiếu từ phía trên. Đứng ở Việt Nam nhìn về hướng nam, con thấy Trăng có hình gì?', 'Seen from high above, sunlight comes from the top of the picture. Looking south from Viet Nam, what shape is the Moon?'),
            options: [
              { text: bi('Bán nguyệt sáng bên phải', 'A half Moon lit on the right'), correct: true, feedback: bi('Theo chiều mũi tên trên quỹ đạo, Trăng đã qua chỗ Không Trăng một phần tư vòng, tức là đang tròn dần.', 'Following the arrow on the orbit, the Moon is a quarter lap past the new Moon, so it is growing.') },
              { text: bi('Bán nguyệt sáng bên trái', 'A half Moon lit on the left'), feedback: bi('Con tìm chỗ Không Trăng trong hình này trước, rồi đi theo mũi tên. Trăng đang tròn dần hay khuyết dần?', 'First find the new Moon spot in this picture, then follow the arrow. Is the Moon growing or shrinking?') },
              { text: bi('Trăng tròn, sáng cả mặt', 'A full Moon, lit all over'), feedback: bi('Trăng tròn phải ở phía đối diện nắng. Trong hình này, chỗ ấy ở đâu?', 'A full Moon must be on the side away from the sunlight. Where is that in this picture?') }
            ],
            explain: bi('Đừng nhớ vị trí trên trang giấy. Hãy tìm hướng nắng, tìm chỗ Không Trăng, rồi đi theo chiều quay.', 'Do not learn the place on the page. Find the sunlight, find the new Moon spot, then follow the orbit.') },
          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: bi('Mỗi dòng dưới đây là Trăng ở nửa đầu hay nửa cuối tháng âm lịch (nhìn về hướng nam từ Việt Nam)?', 'Does each line below describe the Moon in the first or the second half of the lunar month (looking south from Viet Nam)?'),
            buckets: [ { id: 'early', label: bi('Nửa đầu tháng (tròn dần)', 'First half (growing)') }, { id: 'late', label: bi('Nửa cuối tháng (khuyết dần)', 'Second half (shrinking)') } ],
            items: [
              { text: bi('Đêm trước sáng 40%, đêm sau sáng 50%', '40% lit one night, 50% lit the next'), bucket: 'early', feedback: bi('So hai con số: phần sáng đang lớn lên hay nhỏ đi?', 'Compare the two numbers: is the lit part getting bigger or smaller?') },
              { text: bi('Trăng khuyết mảnh, sáng bên trái', 'Thin crescent lit on the left'), bucket: 'late', feedback: bi('Vài đêm nữa hình mảnh này sẽ dày lên hay biến mất? Con nhìn bên đang sáng.', 'In a few nights, will this thin shape grow or vanish? Look at which side is lit.') },
              { text: bi('Trăng khuyết mảnh, sáng bên phải', 'Thin crescent lit on the right'), bucket: 'early', feedback: bi('Phần sáng đầu tiên sau Không Trăng hiện ra ở bên nào?', 'After the new Moon, on which side does the light first appear?') },
              { text: bi('Đêm trước sáng 70%, đêm sau sáng 60%', '70% lit one night, 60% lit the next'), bucket: 'late', feedback: bi('So hai con số: phần sáng đang lớn lên hay nhỏ đi?', 'Compare the two numbers: is the lit part getting bigger or smaller?') },
              { text: bi('Gần tròn, phần tối ở mép trái', 'Nearly full, dark edge on the left'), bucket: 'early', feedback: bi('Mép trái còn tối thì phần sáng nằm ở bên nào?', 'If the left edge is dark, which side is the lit part on?') },
              { text: bi('Gần tròn, phần tối ở mép phải', 'Nearly full, dark edge on the right'), bucket: 'late', feedback: bi('Mép phải tối thì phần sáng nằm ở bên nào?', 'If the right edge is dark, which side is the lit part on?') }
            ],
            explain: bi('Phần sáng lớn dần là nửa đầu tháng, nhỏ dần là nửa cuối tháng. Khi nhìn về hướng nam: tròn dần thì sáng bên phải, khuyết dần thì sáng bên trái.', 'A growing lit part means the first half of the month, a shrinking one the second half. Looking south: growing is lit on the right, shrinking on the left.') },
          { id: 'p-cycle', type: 'numeric', kind: 'compute',
            prompt: bi('Từ lần Trăng tròn thứ nhất tới lần thứ 13 là khoảng 354 ngày. Trung bình hai lần Trăng tròn liên tiếp cách nhau bao nhiêu ngày?', 'From the 1st full Moon to the 13th is about 354 days. On average, how many days apart are two full Moons in a row?'),
            answer: 29.5, tolerance: 0.6, unit: bi('ngày', 'days'),
            commonErrors: [
              { value: 27.2, tolerance: 0.3, feedback: bi('Từ lần 1 tới lần 13 có bao nhiêu khoảng? Con thử đếm từ lần 1 tới lần 3.', 'How many gaps are there from the 1st to the 13th? Try counting from the 1st to the 3rd.') },
              { value: 15, feedback: bi('Từ Trăng tròn, sau chừng ấy ngày mới tới Không Trăng. Phải tính tới lần Trăng tròn kế tiếp.', 'From a full Moon, that only takes you to the new Moon. Count on to the next full Moon.') },
              { value: 7, feedback: bi('Từ Trăng tròn, sau một tuần mới tới bán nguyệt. Phải tính tới lần Trăng tròn kế tiếp.', 'One week after a full Moon there is only a half Moon. Count on to the next full Moon.') },
              { value: 365, feedback: bi('365 ngày là một năm. Trong một năm có nhiều lần Trăng tròn.', '365 days is a year. There are many full Moons in a year.') }
            ],
            wrongFeedback: bi('Đếm số khoảng giữa 13 lần Trăng tròn, rồi chia đều 354 ngày cho số khoảng ấy.', 'Count the gaps between 13 full Moons, then share 354 days equally among them.'),
            explain: bi('13 lần Trăng tròn có 12 khoảng: 354 : 12 = 29,5 ngày. Số ngày không tròn nên tháng âm lịch có tháng dài, có tháng ngắn, hơn nhau một ngày.', '13 full Moons make 12 gaps: 354 ÷ 12 = 29.5 days. It is not a whole number, so some lunar months are one day longer than others.') },
          { id: 'p-half-wait', type: 'numeric', kind: 'compute',
            prompt: bi('Tối nay con thấy bán nguyệt sáng bên phải. Khoảng bao nhiêu ngày nữa thì thấy bán nguyệt sáng bên trái?', 'Tonight you see a half Moon lit on the right. In about how many days will you see a half Moon lit on the left?'),
            answer: 15, tolerance: 1, unit: bi('ngày', 'days'),
            commonErrors: [
              { value: 29.5, feedback: bi('Một Tuần Trăng thì quay lại đúng bán nguyệt sáng bên phải.', 'A whole lunar cycle brings you back to a half Moon lit on the right.') },
              { value: 7, feedback: bi('Khoảng một tuần nữa mới tới Trăng tròn.', 'In about a week it is only a full Moon.') }
            ],
            wrongFeedback: bi('Từ bán nguyệt này tới bán nguyệt kia là mấy phần của một Tuần Trăng?', 'From one half Moon to the other, what part of a lunar cycle goes by?'),
            explain: bi('Qua Trăng tròn rồi mới tới bán nguyệt kia: mất nửa Tuần Trăng. Nửa của 29,5 ngày là khoảng 15 ngày.', 'The full Moon comes first, then the other half Moon: that is half a lunar cycle. Half of 29.5 days is about 15 days.') },
          /* Added 12/12/2026 (Tự soạn theo SGK KHTN 6 (Kết nối tri thức), Bài 53; words and pictures our own) */
          { id: 'p6-mn-whatif-slow-orbit', type: 'mcq', kind: 'what-if',
            figure: { svg: picSixty, alt: bi('Ba hình Trăng trên một đoạn thẳng 60 ngày: Không Trăng ở hai đầu, Trăng tròn ở giữa. Đoạn đầu ghi dấu hỏi.', 'Three Moons on a 60-day line: new Moons at both ends, a full Moon in the middle. The first part has a question mark.') },
            prompt: bi('Giả sử từ Không Trăng tới lần Không Trăng sau dài 60 ngày (chỉ để tập tính). Từ Không Trăng, khoảng bao nhiêu ngày nữa thì Trăng tròn?', 'Suppose it took 60 days from one new Moon to the next (just for practice). From a new Moon, about how many days until the full Moon?'),
            options: [
              { text: bi('Khoảng 30 ngày', 'About 30 days'), correct: true, feedback: bi('Trăng tròn ở giữa hai lần Không Trăng: 60 : 2 = 30.', 'The full Moon is midway between two new Moons: 60 ÷ 2 = 30.') },
              { text: bi('Khoảng 15 ngày', 'About 15 days'), feedback: bi('15 ngày hợp với Tuần Trăng thật. Tuần Trăng trong đề dài bao nhiêu?', '15 days fits the real lunar cycle. How long is the cycle in this question?') },
              { text: bi('Khoảng 60 ngày', 'About 60 days'), feedback: bi('Sau 60 ngày Trăng đã trở lại hình nào?', 'What shape is the Moon back to after 60 days?') }
            ],
            explain: bi('Trăng tròn luôn ở khoảng giữa hai lần Không Trăng, dù Tuần Trăng dài hay ngắn.', 'The full Moon is always about midway between two new Moons, however long the cycle is.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: bi('Người Việt xưa xem Trăng để biết ngày, vì tháng âm lịch đi theo Tuần Trăng. Con thử làm như vậy.', 'People in Viet Nam once read the date from the Moon, because the lunar month follows the lunar cycle. Try it yourself.'),
        figure: { svg: picCalendar, alt: bi('Tờ lịch âm tháng Tám, ngày ghi dấu hỏi. Bên cạnh là bán nguyệt sáng bên phải.', 'A lunar calendar page for month 8 with a question mark for the day. Beside it, a half Moon lit on the right.') },
        questions: [
          { id: 'a-mid-autumn', type: 'mcq', kind: 'real-world',
            prompt: bi('Xóm con treo đèn chờ Tết Trung thu, rằm tháng Tám âm lịch. Tối nay con thấy bán nguyệt sáng bên phải. Hôm nay khoảng ngày nào?', 'Lanterns are up for the Mid-Autumn Festival, day 15 of lunar month 8. Tonight you see a half Moon lit on the right. About what date is it?'),
            options: [
              { text: bi('Khoảng mùng 8 tháng Tám', 'About day 8 of month 8'), correct: true, feedback: bi('Trăng đang tròn dần, còn khoảng một tuần nữa mới tới rằm.', 'The Moon is growing, with about a week to go until day 15.') },
              { text: bi('Khoảng rằm tháng Tám', 'About day 15 of month 8'), feedback: bi('Hình Trăng vào rằm thế nào? Con so với hình tối nay.', 'What does the Moon look like on day 15? Compare it with tonight.') },
              { text: bi('Khoảng 22 tháng Tám', 'About day 22 of month 8'), feedback: bi('Khoảng 22 cũng có bán nguyệt. Lúc ấy phần sáng ở bên nào?', 'There is a half Moon around day 22 too. Which side is lit then?') }
            ],
            explain: bi('Bán nguyệt sáng bên phải là khoảng một tuần sau mùng 1.', 'A half Moon lit on the right comes about a week after day 1.') },
          { id: 'a-dawn-crescent', type: 'mcq', kind: 'real-world',
            prompt: bi('Sáng sớm trước bình minh, bà chỉ cho con một vầng Trăng khuyết mảnh treo ở chân trời đông (nhớ đừng nhìn thẳng vào Mặt Trời khi trời hửng sáng). Đó là khoảng nào của tháng âm lịch?', 'Early before sunrise, Grandma shows you a thin crescent low in the east (never look straight at the Sun as it rises). Which part of the lunar month is it?'),
            options: [
              { text: bi('Khoảng cuối tháng âm lịch', 'Near the end of the lunar month'), correct: true, feedback: bi('Trăng khuyết mảnh mọc ngay trước Mặt Trời ở hướng đông là Trăng sắp về Không Trăng.', 'A thin crescent rising in the east just before the Sun is nearly back to the new Moon.') },
              { text: bi('Khoảng đầu tháng âm lịch', 'Right at the start of the month'), feedback: bi('Trăng lưỡi liềm đầu tháng thấy vào chập tối ở hướng tây. Bà chỉ cho con xem lúc nào, ở hướng nào?', 'An early-month crescent is seen at dusk in the west. When, and in which direction, did Grandma show it to you?') },
              { text: bi('Khoảng giữa tháng âm lịch', 'Around the middle of the month'), feedback: bi('Khoảng rằm thì Trăng dày hay mảnh? Con so với hình bà chỉ.', 'Around day 15, is the Moon thick or thin? Compare it with the one Grandma showed you.') }
            ],
            explain: bi('Trăng khuyết mảnh thấy lúc chập tối là đầu tháng; thấy lúc rạng đông sát bình minh là cuối tháng.', 'A thin crescent at dusk marks the start of the month; a thin crescent at dawn marks the end.') },
          { id: 'a-model', type: 'mcq', kind: 'connect',
            figure: { svg: picModelReal, alt: bi('Nắng chiếu từ bên trái. Một người đứng ngay giữa nửa sáng của Mặt Trăng.', 'Sunlight comes from the left. A person stands in the middle of the Moon\'s lit half.') },
            prompt: bi('Trên Trái Đất, nửa hướng về Mặt Trời là ban ngày. Một nhà du hành đứng ngay giữa nửa sáng của Mặt Trăng. Chỗ ấy đang thế nào?', 'On Earth, the half facing the Sun has daytime. An astronaut stands right in the middle of the Moon\'s lit half. What is it like there?'),
            options: [
              { text: bi('Ban ngày, Mặt Trời ở cao trên đầu', 'Daytime, with the Sun high overhead'), correct: true, feedback: bi('Chỗ giữa nửa sáng quay thẳng về Mặt Trời, giống buổi trưa ở vùng xích đạo.', 'The middle of the lit half faces the Sun directly, like noon near Earth\'s equator.') },
              { text: bi('Ban đêm, vì Mặt Trăng chỉ có ban đêm', 'Night, as the Moon only has night-time'), feedback: bi('Ta hay thấy Trăng vào ban đêm của Trái Đất. Còn chỗ nhà du hành đứng có nắng không?', 'We often see the Moon during Earth\'s night. But is there sunlight where the astronaut stands?') },
              { text: bi('Ban đêm, vì bầu trời ở đó màu đen', 'Night, as the sky there is black'), feedback: bi('Mặt Trăng gần như không có không khí nên trời đen cả khi có nắng. Hãy xem chỗ đứng có nắng không.', 'The Moon has almost no air, so its sky is black even in sunlight. Check whether the ground is lit.') }
            ],
            explain: bi('Mặt Trăng cũng có ngày và đêm. Nửa quay đi khỏi ta cũng có ban ngày.', 'The Moon has day and night too. The half turned away from us also gets daytime.') }
        ],
        mission: bi('Làm mô hình như các nhà khoa học: trong phòng tối, bật một đèn bàn ở một phía, con cầm quả bóng nhỏ giơ cao trước mặt rồi xoay người một vòng. Quan sát phần sáng trên quả bóng lớn dần rồi nhỏ dần. Không nhìn thẳng vào bóng đèn. Sau đó, mỗi tối trong một tuần, vẽ hình Trăng con thấy và ghi ngày âm lịch. Buổi tối ra ngoài thì đi cùng người lớn.',
          'Build a model like a scientist: in a dark room, switch on a desk lamp on one side, hold a small ball up in front of you and turn round once. Watch the lit part of the ball grow and then shrink. Do not look straight into the lamp. Then, every evening for a week, draw the Moon you see and write down the lunar date. When you go out in the evening, go with an adult.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'p6-moon-light', front: bi('Mặt Trăng không tự phát sáng. Vì sao ta vẫn thấy nó?', 'The Moon makes no light. Why can we see it?'),
            back: bi('Vì nó phản chiếu ánh sáng Mặt Trời tới mắt ta.', 'Because it reflects sunlight into our eyes.') },
          { id: 'p6-moon-half', front: bi('Nửa nào của Mặt Trăng luôn được chiếu sáng?', 'Which half of the Moon is always lit?'),
            back: bi('Nửa hướng về Mặt Trời, dù Mặt Trăng ở bất kì chỗ nào trên quỹ đạo.', 'The half facing the Sun, wherever the Moon is on its orbit.') },
          { id: 'p6-moon-why', front: bi('Vì sao hình dạng Trăng ta thấy thay đổi?', 'Why does the Moon\'s shape change?'),
            back: bi('Mặt Trăng đi quanh Trái Đất nên ta nhìn nửa sáng của nó từ góc khác nhau. Có lúc thấy hết, có lúc thấy một phần.', 'The Moon goes round the Earth, so we see its lit half from different angles: sometimes all of it, sometimes only part.'),
            figure: { svg: figOrbit8, alt: bi('Tám vị trí Mặt Trăng quanh Trái Đất và hình ta thấy.', 'Eight places of the Moon round the Earth and the shapes we see.') } },
          { id: 'p6-moon-new', front: bi('Ngày Không Trăng, Mặt Trăng ở đâu?', 'Where is the Moon at the new Moon?'),
            back: bi('Ở giữa Trái Đất và Mặt Trời. Nửa sáng quay về Mặt Trời nên ta không thấy.', 'Between the Earth and the Sun. Its lit half faces the Sun, so we cannot see it.') },
          { id: 'p6-moon-myth', front: bi('Có phải Trăng khuyết là do bóng Trái Đất che không?', 'Is a part-lit Moon caused by the Earth\'s shadow?'),
            back: bi('Không. Bóng Trái Đất che Mặt Trăng là nguyệt thực, chỉ xảy ra vào vài đêm Trăng tròn. Pha là do góc nhìn.', 'No. The Earth\'s shadow on the Moon is a lunar eclipse, only on some full Moons. Phases come from the viewing angle.') },
          { id: 'p6-moon-side', front: bi('Nhìn về hướng nam từ Việt Nam, Trăng đầu tháng sáng bên nào?', 'Looking south from Viet Nam, which side is lit early in the month?'),
            back: bi('Bên phải, và lớn dần tới rằm. Cuối tháng phần sáng ở bên trái.', 'The right side, growing until day 15. Late in the month the lit part is on the left.'),
            figure: { svg: picSides, alt: bi('Trăng đầu tháng sáng bên phải, Trăng cuối tháng sáng bên trái.', 'Early-month Moon lit on the right, late-month Moon lit on the left.') } },
          { id: 'p6-moon-cycle', front: bi('Âm lịch liên quan gì tới Tuần Trăng?', 'How is the lunar calendar linked to the lunar cycle?'),
            back: bi('Tháng âm lịch dài 29 hoặc 30 ngày để bám sát Tuần Trăng 29,5 ngày: mùng 1 Không Trăng, khoảng rằm Trăng tròn.', 'Lunar months have 29 or 30 days to follow the 29.5-day lunar cycle: day 1 is the new Moon, the full Moon comes around day 15.') },
          { id: 'p6-moon-daynight', front: bi('Ngày đêm trên Trái Đất và pha Mặt Trăng giống nhau ở điểm nào?', 'What do day and night on Earth and the Moon\'s phases have in common?'),
            back: bi('Cả hai chỉ sáng nửa hướng về Mặt Trời. Ta thấy nửa sáng ấy nhiều hay ít tuỳ chỗ đứng nhìn.', 'Both are lit only on the half facing the Sun. How much of that lit half we see depends on where we look from.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("p6-moon", [
 {
  "q": "c-full-where",
  "img": "bright-full-moon",
  "h": 225,
  "alt": {
   "vi": "Một vầng Trăng tròn sáng tỏ trên bầu trời đêm xanh thẫm phía trên bóng những tán cây nhiệt đới.",
   "en": "A bright full moon shining high in a dark blue night sky above dark silhouettes of tropical trees."
  }
 },
 {
  "q": "a-mid-autumn",
  "img": "mid-autumn-lanterns",
  "h": 225,
  "alt": {
   "vi": "Một gia đình đứng dưới dây đèn lồng đỏ, vàng treo giữa hai cây xanh.",
   "en": "A family stands under a string of red and yellow lanterns between two green trees."
  }
 },
 {
  "q": "a-dawn-crescent",
  "img": "dawn-crescent-moon",
  "h": 225,
  "alt": {
   "vi": "Một vầng Trăng khuyết mảnh màu bạc sáng ở mép bên trái trên bầu trời rạng đông xanh nhạt phía trên dãy đồi xa.",
   "en": "A thin silvery crescent moon glowing along its left side in a pale blue early dawn sky above distant hills."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
