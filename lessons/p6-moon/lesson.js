/* [Opus] p6-moon - KHTN 6 (Kết nối tri thức) Bài 53 "Mặt Trăng": the Moon shines by reflected sunlight, its Sun-facing
 * half is always lit, and the part of that half we see changes as the Moon goes round the Earth (the phases).
 * SGK names (Hình 53.2): Không Trăng (Trăng non), Trăng khuyết, Bán nguyệt, Trăng tròn; one Tuần Trăng = 29,5 ngày.
 * All words and drawings are original. Every Moon is drawn from the phase angle theta (0 = Không Trăng, 90 = bán nguyệt
 * đầu tháng, 180 = Trăng tròn, 270 = bán nguyệt cuối tháng). Top views: Sun far to the LEFT, orbit anticlockwise, the Moon
 * at maths angle 180 + theta, its LEFT (Sun-facing) half lit. Shapes seen from Viet Nam: waxing = lit on the RIGHT.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', LIT = '#fde68a', DARK = '#475569', SKY = '#0f172a', SUNC = '#f59e0b', EARTH = '#1e3a8a', PURPLE = '#7c3aed', MUTED = '#64748b', AMBER = '#b45309';

  function bi(vi, en) { return { vi: vi, en: en }; }
  function f1(v) { return Math.round(v * 100) / 100; }

  /* ---------- drawing kit ---------- */
  /** Lit part of the Moon seen from the Earth (northern hemisphere). Same maths as the widget model. */
  function litPath(cx, cy, r, theta) {
    theta = ((theta % 360) + 360) % 360;
    var c = Math.cos(theta * Math.PI / 180), f = (1 - c) / 2;
    if (f < 0.005) return '';
    var top = f1(cx) + ',' + f1(cy - r), bot = f1(cx) + ',' + f1(cy + r);
    if (f > 0.995) return 'M' + top + ' A' + r + ',' + r + ' 0 1 1 ' + bot + ' A' + r + ',' + r + ' 0 1 1 ' + top + ' Z';
    var rx = f1(r * Math.abs(c));
    if (theta < 180) return 'M' + top + ' A' + r + ',' + r + ' 0 0 1 ' + bot + ' A' + rx + ',' + r + ' 0 0 ' + (c > 0 ? 0 : 1) + ' ' + top + ' Z';
    return 'M' + top + ' A' + r + ',' + r + ' 0 0 0 ' + bot + ' A' + rx + ',' + r + ' 0 0 ' + (c > 0 ? 1 : 0) + ' ' + top + ' Z';
  }
  /** The Moon as seen in the sky: faint dark disc + the lit part. */
  function seen(cx, cy, r, theta) {
    var d = litPath(cx, cy, r, theta);
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#1e293b" stroke="#475569" stroke-width="2"/>' +
      (d ? '<path d="' + d + '" fill="' + LIT + '"/>' : '');
  }
  /** A square patch of night sky with the Moon seen on phase angle theta. s = side length. */
  function skyMoon(cx, cy, s, theta) {
    return '<rect x="' + f1(cx - s / 2) + '" y="' + f1(cy - s / 2) + '" width="' + s + '" height="' + s + '" rx="12" fill="' + SKY + '"/>' +
      '<circle cx="' + f1(cx - s * 0.36) + '" cy="' + f1(cy - s * 0.34) + '" r="1.8" fill="#e2e8f0"/><circle cx="' + f1(cx + s * 0.38) + '" cy="' + f1(cy + s * 0.3) + '" r="1.8" fill="#e2e8f0"/>' +
      seen(cx, cy, f1(s * 0.37), theta);
  }
  /** The Moon in a top view: whole ball dark, the half facing the Sun (left) lit. */
  function topMoon(cx, cy, r) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + DARK + '"/>' +
      '<path d="M' + cx + ',' + f1(cy - r) + ' A' + r + ',' + r + ' 0 0 0 ' + cx + ',' + f1(cy + r) + ' Z" fill="' + LIT + '"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  }
  /** The Earth in a top view: day side (left, towards the Sun) light blue, night side dark. */
  function earth(cx, cy, r) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + EARTH + '"/>' +
      '<path d="M' + cx + ',' + (cy - r) + ' A' + r + ',' + r + ' 0 0 0 ' + cx + ',' + (cy + r) + ' Z" fill="#60a5fa"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + EARTH + '" stroke-width="3"/>';
  }
  /** Parallel sunlight from the left edge. */
  function rays(x1, x2, ys) {
    return ys.map(function (y) { return KL.svg.arrow(x1, y, x2, y, SUNC, 5); }).join('');
  }
  function sun(cx, cy, r) {
    var s = '';
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6;
      s += '<line x1="' + f1(cx + Math.cos(a) * (r + 6)) + '" y1="' + f1(cy + Math.sin(a) * (r + 6)) + '" x2="' + f1(cx + Math.cos(a) * (r + 17)) + '" y2="' + f1(cy + Math.sin(a) * (r + 17)) + '" stroke="' + SUNC + '" stroke-width="4" stroke-linecap="round"/>';
    }
    return s + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fbbf24" stroke="' + SUNC + '" stroke-width="3"/>';
  }
  /** Centre of the Moon on its orbit for phase angle theta (Sun far to the left: Không Trăng on the left). */
  function orbitXY(cx, cy, R, theta) {
    var a = (180 + theta) * Math.PI / 180;
    return { x: f1(cx + R * Math.cos(a)), y: f1(cy - R * Math.sin(a)) };
  }
  function orbit(cx, cy, R) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="7 6"/>';
    [202.5, 292.5, 22.5, 112.5].forEach(function (phi) {   // anticlockwise arrowheads, between the 8 Moon places
      var a = phi * Math.PI / 180, x = cx + R * Math.cos(a), y = cy - R * Math.sin(a);
      var tx = -Math.sin(a), ty = -Math.cos(a), nx = Math.cos(a), ny = -Math.sin(a), L = 8, W = 6;
      s += '<path d="M' + f1(x + tx * L) + ',' + f1(y + ty * L) + ' L' + f1(x - tx * L + nx * W) + ',' + f1(y - ty * L + ny * W) + ' L' + f1(x - tx * L - nx * W) + ',' + f1(y - ty * L - ny * W) + ' Z" fill="' + MUTED + '"/>';
    });
    return s;
  }
  function sight(x1, y1, x2, y2) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + PURPLE + '" stroke-width="2.5" stroke-dasharray="5 5"/>';
  }
  /** Label with a soft halo so it stays readable over lines. */
  function halo(markup) { return '<g style="paint-order:stroke;stroke:#f8fafc;stroke-width:5px;stroke-linejoin:round">' + markup + '</g>'; }
  var L18 = { size: 18, weight: 800, fill: INK };

  /* ---------- hook: full Moon at Mid-Autumn, half Moon a week later ---------- */
  var picHook = card(
    skyMoon(105, 100, 170, 180) + skyMoon(295, 100, 170, 270) +
    T(105, 210, 'Rằm Trung thu', 'Mid-Autumn full Moon', L18) + T(295, 210, 'Khoảng một tuần sau', 'About a week later', L18), 240);

  /* ---------- chain A: why we see the Moon at all, and why its shape changes ---------- */
  var picShine = card(
    sun(58, 110, 26) + KL.svg.arrow(102, 110, 168, 110, SUNC, 5) + topMoon(200, 110, 24) +
    KL.svg.arrow(226, 124, 300, 150, '#eab308', 5) + earth(330, 165, 26) +
    T(58, 172, 'Mặt Trời', 'Sun', L18) + T(200, 60, 'Mặt Trăng', 'Moon', L18) + T(330, 214, 'Trái Đất', 'Earth', L18), 240);

  var picHalfLit = card(
    rays(10, 64, [76, 116, 156, 196]) + T(14, 30, 'Ánh sáng Mặt Trời', 'Sunlight', { size: 18, weight: 800, fill: AMBER, anchor: 'start' }) +
    topMoon(170, 100, 26) + topMoon(262, 172, 26) + topMoon(345, 92, 26), 226);

  var picOrbit = card(
    rays(10, 52, [80, 118, 156]) + orbit(200, 116, 80) + earth(200, 116, 26) + topMoon(143.43, 172.57, 15) +
    halo(T(200, 168, 'Trái Đất', 'Earth', { size: 18, weight: 800, fill: EARTH })) +
    T(335, 70, 'một vòng', 'one lap', L18) + T(335, 120, '≈ 1 tháng', '≈ 1 month', { size: 20, weight: 800, fill: PURPLE }), 226);

  /* Moon below the Earth (first-quarter place): lit half = left, half facing the Earth = top. Seen: lit on the right. */
  var picHalfSeen = card(
    rays(8, 44, [130, 165, 200]) + earth(110, 40, 22) + halo(T(142, 46, 'Trái Đất', 'Earth', { size: 18, weight: 800, fill: EARTH, anchor: 'start' })) +
    sight(110, 62, 110, 106) + topMoon(110, 162, 50) +
    '<path d="M50,162 A60,60 0 0 1 170,162" fill="none" stroke="' + PURPLE + '" stroke-width="5" stroke-linecap="round"/>' +
    T(305, 34, 'Từ Trái Đất thấy', 'Seen from Earth', { size: 18, weight: 800, fill: PURPLE }) +
    skyMoon(305, 125, 120, 90) + T(305, 212, 'Bán nguyệt', 'Half Moon', L18), 244);

  /* ---------- the key figure: 8 places on the orbit and the shape seen from each ---------- */
  var figOrbit8 = (function () {
    var cx = 220, cy = 205, R = 90, RI = 155, s = '';
    s += rays(4, 38, [150, 205, 260]);
    s += T(8, 24, 'Ánh sáng Mặt Trời', 'Sunlight', { size: 18, weight: 800, fill: AMBER, anchor: 'start' });
    s += orbit(cx, cy, R);
    for (var k = 0; k < 8; k++) {
      var p = orbitXY(cx, cy, RI - 21, k * 45);
      s += sight(cx, cy, p.x, p.y);
    }
    s += earth(cx, cy, 22) + halo(T(cx, cy + 40, 'Trái Đất', 'Earth', { size: 18, weight: 800, fill: EARTH }));
    for (k = 0; k < 8; k++) {
      var m = orbitXY(cx, cy, R, k * 45), q = orbitXY(cx, cy, RI, k * 45);
      s += topMoon(m.x, m.y, 13);
      s += '<circle cx="' + q.x + '" cy="' + q.y + '" r="21" fill="' + SKY + '"/>' + seen(q.x, q.y, 17, k * 45);
    }
    return '<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="400" rx="16" fill="#f8fafc"/>' + s + '</svg>';
  })();

  /* ---------- chain B: the named phases, one place on the orbit each ---------- */
  function phaseCard(theta, vi, en) {
    var cx = 125, cy = 110, R = 68, m = orbitXY(cx, cy, R, theta);
    return card(rays(6, 36, [70, 110, 150]) + orbit(cx, cy, R) + sight(cx, cy, m.x, m.y) + earth(cx, cy, 20) + topMoon(m.x, m.y, 13) +
      skyMoon(300, 100, 124, theta) + T(296, 192, vi, en, { size: 18, weight: 800, fill: INK }), 224);
  }
  var picNew = phaseCard(0, 'Không Trăng', 'New Moon');
  var picFirst = phaseCard(90, 'Bán nguyệt đầu tháng', 'First quarter');
  var picFull = phaseCard(180, 'Trăng tròn', 'Full Moon');
  var picLast = phaseCard(270, 'Bán nguyệt cuối tháng', 'Last quarter');

  /* check: a half Moon lit on the right */
  var picCheckHalf = card(skyMoon(200, 100, 160, 90) + T(200, 206, 'Tối nay', 'Tonight', L18), 230);

  /* ---------- practice: a place on the orbit, which shape? ---------- */
  var picWhere = card(
    rays(8, 60, [60, 100, 140]) + orbit(200, 96, 72) + sight(200, 96, 200, 168) + earth(200, 96, 22) + topMoon(200, 168, 14) +
    T(330, 60, 'Nhìn từ', 'Seen from', { size: 18, weight: 700, fill: MUTED }) + T(330, 100, 'trên cao', 'high above', { size: 18, weight: 700, fill: MUTED }) +
    T(270, 176, '?', '?', { size: 30, weight: 800, fill: PURPLE }), 210);

  /* ---------- key points ---------- */
  var picSides = card(
    skyMoon(103, 92, 150, 60) + skyMoon(297, 92, 150, 300) +
    T(103, 192, 'Đầu tháng: sáng phải', 'Early: lit on the right', { size: 18, weight: 800, fill: INK }) +
    T(297, 192, 'Cuối tháng: sáng trái', 'Late: lit on the left', { size: 18, weight: 800, fill: INK }), 226);

  var picCycle = (function () {
    var s = T(200, 34, 'Một Tuần Trăng ≈ 29,5 ngày', 'One lunar cycle ≈ 29.5 days', { size: 18, weight: 800, fill: PURPLE });
    for (var k = 0; k < 8; k++) s += '<circle cx="' + (32 + k * 48) + '" cy="104" r="22" fill="' + SKY + '"/>' + seen(32 + k * 48, 104, 18, k * 45);
    s += T(32, 152, 'mùng 1', 'day 1', { size: 18, weight: 800, fill: INK }) + T(224, 152, 'rằm', 'day 15', { size: 18, weight: 800, fill: INK });
    return card(s, 190);
  })();

  /* ---------- summary map ---------- */
  var figMap = (function () {
    function cell(x, y, w, h, inner, vi, en, stroke) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + inner +
        T(x + w / 2, y + h - 34, vi, en, { size: 18, weight: 800, fill: INK });
    }
    var s = '<g stroke="#94a3b8" stroke-width="4" fill="none"><path d="M200,222 L100,160"/><path d="M200,222 L300,160"/><path d="M200,222 L100,290"/><path d="M200,222 L300,290"/><path d="M200,222 L200,440"/></g>';
    s += cell(8, 8, 188, 152, sun(50, 60, 18) + KL.svg.arrow(84, 60, 122, 60, SUNC, 4) + topMoon(150, 60, 18), 'Không tự phát sáng', 'Makes no light', AMBER);
    s += cell(204, 8, 188, 152, rays(220, 262, [40, 80]) + topMoon(320, 60, 28), 'Luôn sáng một nửa', 'Half always lit', SUNC);
    s += cell(8, 290, 188, 140, orbit(102, 340, 34) + earth(102, 340, 12) + topMoon(68, 340, 9), 'Quay quanh Trái Đất', 'Goes round the Earth', EARTH);
    s += cell(204, 290, 188, 140, T(298, 344, '29,5 ngày', '29.5 days', { size: 26, weight: 800, fill: PURPLE }), 'Một Tuần Trăng', 'One lunar cycle', PURPLE);
    s += '<rect x="110" y="194" width="180" height="56" rx="16" fill="#e0e7ff" stroke="' + PURPLE + '" stroke-width="4"/>' + T(200, 219, 'MẶT TRĂNG', 'THE MOON', { size: 22, weight: 800, fill: '#312e81' });
    s += '<rect x="8" y="440" width="384" height="132" rx="16" fill="#fff" stroke="' + MUTED + '" stroke-width="3"/>';
    [0, 90, 180, 270, 360].forEach(function (th, i) { s += '<circle cx="' + (50 + i * 75) + '" cy="486" r="27" fill="' + SKY + '"/>' + seen(50 + i * 75, 486, 22, th); });
    s += T(50, 540, 'mùng 1', 'day 1', { size: 18, weight: 800, fill: INK }) + T(125, 540, 'sáng phải', 'lit right', { size: 18, weight: 800, fill: INK }) +
      T(200, 540, 'rằm', 'day 15', { size: 18, weight: 800, fill: INK }) + T(275, 540, 'sáng trái', 'lit left', { size: 18, weight: 800, fill: INK });
    return '<svg viewBox="0 0 400 580" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="580" fill="#f8fafc"/>' + s + '</svg>';
  })();

  /* ---------- apply: a lunar calendar page ---------- */
  var picCalendar = card(
    '<rect x="40" y="20" width="150" height="200" rx="12" fill="#fff" stroke="#dc2626" stroke-width="4"/>' +
    '<path d="M42,32 Q42,22 52,22 L178,22 Q188,22 188,32 L188,82 L42,82 Z" fill="#fee2e2"/><line x1="42" y1="82" x2="188" y2="82" stroke="#dc2626" stroke-width="3"/>' +
    T(115, 48, 'Âm lịch', 'Lunar calendar', { size: 18, weight: 800, fill: '#b91c1c' }) + T(115, 150, '15', '15', { size: 54, weight: 800, fill: '#dc2626' }) +
    T(115, 186, 'tháng Tám', 'month 8', { size: 18, weight: 800, fill: INK }) +
    '<rect x="220" y="20" width="150" height="200" rx="12" fill="' + SKY + '"/>' + T(295, 138, '?', '?', { size: 54, weight: 800, fill: LIT }), 240);

  /* ---------- Added 12/12/2026 (Tự soạn theo SGK KHTN 6 (Kết nối tri thức), Bài 53, và câu p-half-wait của bài; words and pictures our own) ---------- */
  /* practice what-if after p-half-wait: an illustrative 60-day lap. Top view as in the lesson (Sun to the left):
     Khong Trang on the left of the Earth, Trang tron on the right, the lower half of the orbit (anticlockwise) in orange; no "30" */
  var picSlowOrbit = (function () {
    var cx = 200, cy = 132, R = 66, L = orbitXY(cx, cy, R, 0), F = orbitXY(cx, cy, R, 180), W = '#f8fafc';
    return card('<rect width="400" height="256" rx="16" fill="' + SKY + '"/>' +
      T(200, 30, '1 vòng = 60 ngày (minh hoạ)', '1 lap = 60 days (model)', { size: 18, weight: 800, fill: LIT }) +
      rays(10, 60, [92, 178]) + orbit(cx, cy, R) +
      '<path class="half-lap" d="M' + L.x + ',' + L.y + ' A' + R + ',' + R + ' 0 0 0 ' + F.x + ',' + F.y + '" fill="none" stroke="#f97316" stroke-width="6" stroke-linecap="round"/>' +
      earth(cx, cy, 16) + topMoon(L.x, L.y, 11) + topMoon(F.x, F.y, 11) +
      T(L.x - 16, cy + 6, 'Không Trăng', 'New Moon', { size: 18, weight: 800, fill: W, anchor: 'end' }) +
      T(F.x + 16, cy + 6, 'Trăng tròn', 'Full Moon', { size: 18, weight: 800, fill: W, anchor: 'start' }) +
      T(200, 226, '? ngày', '? days', { size: 20, weight: 800, fill: '#fb923c' }), 256);
  })();

  KL.registerLesson({
    id: 'p6-moon',
    version: 5,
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
      { vi: 'Tuần Trăng', en: 'lunar cycle', note: bi('khoảng 29,5 ngày, từ Không Trăng tới lần Không Trăng sau', 'about 29.5 days, from one new Moon to the next') },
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
          { text: bi('Bóng của Trái Đất che mất một phần Mặt Trăng.', 'The Earth\'s shadow covers part of the Moon.') },
          { text: bi('Ta nhìn phần được Mặt Trời chiếu sáng từ góc khác nhau.', 'We see the sunlit part from a different angle.') },
          { text: bi('Mặt Trăng tự phát sáng, lúc mạnh lúc yếu.', 'The Moon makes its own light, sometimes more, sometimes less.') }
        ],
        answer: 1,
        reveal: bi('Mặt Trăng không tự phát sáng, nó phản chiếu ánh sáng Mặt Trời. Nửa hướng về Mặt Trời lúc nào cũng sáng. Mặt Trăng đi quanh Trái Đất nên ta nhìn nửa sáng ấy từ góc khác nhau: lúc thấy hết, lúc thấy một nửa, lúc không thấy. Bóng Trái Đất chỉ che Mặt Trăng khi có nguyệt thực, rất hiếm.',
          'The Moon makes no light; it reflects sunlight. The half facing the Sun is always lit. As the Moon goes round the Earth, we see that lit half from different angles: all of it, half of it, or none of it. The Earth\'s shadow only covers the Moon during a lunar eclipse, which is rare.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: bi('Bên trái là Trái Đất và Mặt Trăng nhìn từ trên cao xuống, ánh sáng Mặt Trời chiếu từ bên trái. Bên phải là hình Trăng con thấy khi đứng ở Việt Nam. Con bấm đổi ngày và xem hai hình cùng thay đổi.',
          'On the left are the Earth and the Moon seen from high above, with sunlight coming from the left. On the right is the Moon you see from Viet Nam. Change the day and watch both pictures change together.'),
        widget: 'p6-moon/moon-orbit',
        tasks: [
          { id: 'full', auto: true, text: bi('Tìm ngày Trăng tròn. Lúc đó Mặt Trăng ở phía nào của Trái Đất so với Mặt Trời?', 'Find the full-Moon day. Where is the Moon then, compared with the Earth and the Sun?') },
          { id: 'new', auto: true, text: bi('Tìm ngày Không Trăng. Nửa sáng của Mặt Trăng đang quay về đâu?', 'Find the new-Moon day. Which way is the Moon\'s lit half facing?') },
          { id: 'halves', auto: true, text: bi('Tìm hai lần bán nguyệt. Lần đầu tháng sáng bên nào, lần cuối tháng sáng bên nào?', 'Find both half Moons. Which side is lit early in the month, and which side late in the month?') },
          { id: 'cycle', auto: true, text: bi('Bấm "Cho Trăng chạy" hết một vòng. Ở hình bên trái, nửa nào của Mặt Trăng luôn sáng?', 'Press "Run the Moon" for a whole lap. In the left picture, which half of the Moon is always lit?') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'chain', title: bi('Vì sao Trăng đổi hình dạng?', 'Why does the Moon change shape?'), items: [
            { svg: picShine,
              alt: bi('Mặt Trời chiếu sáng Mặt Trăng. Mũi tên từ Mặt Trăng đi tới Trái Đất: ánh sáng phản chiếu tới mắt ta.', 'The Sun lights up the Moon. An arrow goes from the Moon to the Earth: reflected light reaches our eyes.'),
              text: bi('Mặt Trăng **không tự phát sáng**. Ta thấy nó vì nó **phản chiếu ánh sáng Mặt Trời** tới Trái Đất.', 'The Moon **makes no light of its own**. We see it because it **reflects sunlight** towards the Earth.') },
            { svg: picHalfLit,
              alt: bi('Ánh sáng Mặt Trời chiếu từ bên trái. Ba Mặt Trăng ở ba chỗ khác nhau, cả ba đều sáng nửa bên trái, nửa hướng về Mặt Trời.', 'Sunlight comes from the left. Three Moons in three different places; all three are lit on the left half, the half facing the Sun.'),
              text: bi('Mặt Trăng ở đâu cũng vậy: **nửa hướng về Mặt Trời luôn sáng**, nửa kia tối.', 'Wherever the Moon is, **the half facing the Sun is always lit** and the other half is dark.') },
            { svg: picOrbit,
              alt: bi('Mặt Trăng đi quanh Trái Đất trên một vòng nét đứt, ngược chiều kim đồng hồ khi nhìn từ trên cao. Một vòng mất khoảng một tháng.', 'The Moon goes round the Earth on a dashed circle, anticlockwise seen from above. One lap takes about a month.'),
              text: bi('Mặt Trăng quay quanh Trái Đất, đi hết một vòng mất khoảng một tháng.', 'The Moon goes round the Earth; one lap takes about a month.') },
            { svg: picHalfSeen,
              alt: bi('Mặt Trăng ở phía dưới Trái Đất trong hình. Nửa trái sáng vì hướng về Mặt Trời. Viền tím đánh dấu nửa trên, nửa quay về Trái Đất. Phần vừa sáng vừa quay về Trái Đất chỉ là một nửa của mặt ta thấy, nên từ Trái Đất ta thấy bán nguyệt.', 'The Moon is below the Earth in the picture. Its left half is lit because it faces the Sun. A purple rim marks the top half, the half facing the Earth. The part that is both lit and facing the Earth is only half of the face we see, so from the Earth we see a half Moon.'),
              text: bi('Từ Trái Đất, ta chỉ thấy nửa quay về phía mình (viền tím). Phần sáng trong nửa đó chính là hình Trăng ta thấy.', 'From the Earth we only see the half facing us (purple rim). The lit part of that half is the Moon shape we see.') }
          ] },
          { type: 'callout', kind: 'model', text: bi('Các hình nhìn từ trên cao xuống và không đúng tỉ lệ. Thật ra Mặt Trăng ở rất xa Trái Đất, còn Mặt Trời xa hơn nhiều nữa, nên tia sáng tới gần như song song.',
            'The pictures are seen from high above and are not to scale. The Moon is really very far from the Earth and the Sun is much further still, so its light arrives almost parallel.') },
          { type: 'figure', svg: figOrbit8,
            alt: bi('Trái Đất ở giữa, ánh sáng Mặt Trời từ bên trái. Tám Mặt Trăng trên quỹ đạo, cả tám đều sáng nửa bên trái. Ngoài mỗi Mặt Trăng là hình ta thấy từ Trái Đất: bên trái Không Trăng, phía dưới bán nguyệt sáng bên phải, bên phải Trăng tròn, phía trên bán nguyệt sáng bên trái, xen giữa là Trăng khuyết.', 'The Earth in the middle, sunlight from the left. Eight Moons on the orbit, all lit on their left half. Outside each Moon is the shape seen from the Earth: on the left a new Moon, at the bottom a half Moon lit on the right, on the right a full Moon, at the top a half Moon lit on the left, with crescent and gibbous Moons in between.'),
            caption: bi('Nửa sáng luôn quay về Mặt Trời. Mặt Trăng đi tới đâu, ta thấy phần sáng nhiều hay ít tới đó.', 'The lit half always faces the Sun. Where the Moon is on its orbit decides how much of the lit part we see.') },
          { type: 'chain', title: bi('Các pha trong một Tuần Trăng', 'The phases in one lunar cycle'), items: [
            { svg: picNew,
              alt: bi('Mặt Trăng nằm giữa Trái Đất và Mặt Trời. Nửa sáng quay về Mặt Trời. Ô trời bên phải tối, không thấy Trăng.', 'The Moon lies between the Earth and the Sun. Its lit half faces the Sun. The sky patch on the right is dark: no Moon to see.'),
              text: bi('**Không Trăng** (Trăng non): Mặt Trăng ở giữa Trái Đất và Mặt Trời. Nửa sáng quay đi, ta không thấy Trăng.', '**New Moon**: the Moon is between the Earth and the Sun. Its lit half faces away, so we cannot see it.') },
            { svg: picFirst,
              alt: bi('Mặt Trăng đi được một phần tư vòng, ở phía dưới Trái Đất trong hình. Ô trời bên phải: nửa bên phải của Trăng sáng.', 'The Moon has gone a quarter of the way round and is below the Earth in the picture. Sky patch on the right: the right half of the Moon is lit.'),
              text: bi('Phần sáng hiện ra ở **bên phải** và lớn dần: Trăng khuyết, rồi **bán nguyệt** sau khoảng một tuần.', 'The lit part appears on the **right** and grows: a crescent, then a **half Moon** after about a week.') },
            { svg: picFull,
              alt: bi('Mặt Trăng ở phía bên kia Trái Đất, đối diện Mặt Trời. Ô trời bên phải: Trăng tròn.', 'The Moon is on the far side of the Earth, opposite the Sun. Sky patch on the right: a full Moon.'),
              text: bi('**Trăng tròn**: Mặt Trăng ở phía đối diện Mặt Trời. Cả nửa sáng quay về ta. Đó là khoảng rằm.', '**Full Moon**: the Moon is opposite the Sun. The whole lit half faces us. That is around the 15th lunar day.') },
            { svg: picLast,
              alt: bi('Mặt Trăng đi được ba phần tư vòng, ở phía trên Trái Đất trong hình. Ô trời bên phải: nửa bên trái của Trăng sáng.', 'The Moon has gone three quarters of the way round and is above the Earth in the picture. Sky patch on the right: the left half of the Moon is lit.'),
              text: bi('Qua rằm, phần sáng nhỏ dần, còn ở **bên trái**: bán nguyệt cuối tháng, Trăng khuyết, rồi lại Không Trăng.', 'After the full Moon the lit part shrinks and is on the **left**: last quarter, a crescent, then a new Moon again.') }
          ] },
          { type: 'check', question: { id: 'c-full-where', type: 'mcq',
            prompt: bi('Đêm nay Trăng tròn. Mặt Trăng đang ở đâu so với Trái Đất và Mặt Trời?', 'Tonight the Moon is full. Where is it compared with the Earth and the Sun?'),
            options: [
              { text: bi('Ở giữa Trái Đất và Mặt Trời', 'Between the Earth and the Sun'), feedback: bi('Ở chỗ đó nửa sáng quay về Mặt Trời, nửa quay về ta tối hẳn. Đó là Không Trăng, ngược hẳn với Trăng tròn.', 'There the lit half faces the Sun and the half facing us is dark. That is a new Moon, the opposite of full.') },
              { text: bi('Ở phía bên kia Trái Đất, đối diện Mặt Trời', 'On the far side of the Earth, opposite the Sun'), correct: true, feedback: bi('Ở phía đối diện, nửa sáng quay đúng về Trái Đất nên ta thấy cả mặt Trăng sáng.', 'Opposite the Sun, the lit half faces the Earth, so we see the whole face lit.') },
              { text: bi('Ở bên cạnh, một phần tư vòng', 'Off to the side, a quarter of the way round'), feedback: bi('Ở một phần tư vòng ta chỉ thấy một nửa phần sáng, tức là bán nguyệt, chưa tròn.', 'A quarter of the way round we see only half of the lit part: a half Moon, not a full one.') }
            ],
            explain: bi('Trăng tròn khi Mặt Trời, Trái Đất, Mặt Trăng gần như thẳng hàng và Trái Đất ở giữa.', 'The Moon is full when the Sun, the Earth and the Moon are almost in a line with the Earth in the middle.') } },
          { type: 'callout', kind: 'myth', text: bi('**"Trăng khuyết vì bóng Trái Đất che."** Không đúng. Lúc bán nguyệt, Mặt Trăng ở bên cạnh Trái Đất, bóng Trái Đất không chiếu tới đó. Bóng Trái Đất che Mặt Trăng gọi là nguyệt thực, rất hiếm.',
            '**"The Moon is part-lit because the Earth\'s shadow covers it."** No. At a half Moon the Moon is off to the side, where the Earth\'s shadow does not reach. The Earth\'s shadow on the Moon is a lunar eclipse, which is rare.') },
          { type: 'callout', kind: 'myth', text: bi('**"Mặt Trăng tự phát sáng như một bóng đèn."** Không đúng. Một vật tự phát sáng thì lúc nào cũng tròn. Mặt Trăng giống quả bóng dưới ánh đèn: chỉ sáng phía được chiếu.',
            '**"The Moon glows like a light bulb."** No. Something that made its own light would always look round. The Moon is like a ball under a lamp: only the side the light falls on is bright.') },
          { type: 'check', question: { id: 'c-week-later', type: 'mcq',
            figure: { svg: picCheckHalf, alt: bi('Ô trời đêm có bán nguyệt, nửa bên phải sáng.', 'A patch of night sky with a half Moon, lit on the right half.') },
            prompt: bi('Tối nay con thấy bán nguyệt sáng bên phải. Khoảng một tuần nữa, con sẽ thấy Trăng thế nào?', 'Tonight you see a half Moon lit on the right. About a week from now, what will the Moon look like?'),
            options: [
              { text: bi('Trăng tròn', 'A full Moon'), correct: true, feedback: bi('Sáng bên phải là Trăng đang tròn dần. Thêm khoảng một tuần, Mặt Trăng tới phía đối diện Mặt Trời: Trăng tròn.', 'Lit on the right means the Moon is growing. About a week later it is opposite the Sun: a full Moon.') },
              { text: bi('Không Trăng', 'A new Moon'), feedback: bi('Sáng bên phải là nửa đầu tháng, Trăng đang tròn dần. Không Trăng còn khoảng ba tuần nữa mới tới.', 'Lit on the right is the first half of the month, while the Moon is growing. The new Moon is about three weeks away.') },
              { text: bi('Bán nguyệt sáng bên trái', 'A half Moon lit on the left'), feedback: bi('Bán nguyệt sáng bên trái là cuối tháng, cách bây giờ khoảng hai tuần. Một tuần nữa mới tới rằm.', 'A half Moon lit on the left comes late in the month, about two weeks away. In one week it is the full Moon.') }
            ],
            explain: bi('Mỗi phần tư vòng mất khoảng một tuần: Không Trăng, bán nguyệt, Trăng tròn, bán nguyệt, rồi lại Không Trăng.', 'Each quarter of the lap takes about a week: new Moon, half Moon, full Moon, half Moon, then new Moon again.') } },
          { type: 'callout', kind: 'real', text: bi('Âm lịch tính tháng theo Tuần Trăng, khoảng 29,5 ngày. Mùng 1 âm lịch là ngày Không Trăng, rằm (ngày 15) Trăng tròn hoặc gần tròn. Nhìn Trăng, con đoán được ngày âm lịch.',
            'The lunar calendar counts months by the lunar cycle, about 29.5 days. Day 1 of a lunar month is the new Moon; on day 15 the Moon is full or nearly full. Look at the Moon and you can guess the lunar date.') },
          { type: 'callout', kind: 'warning', text: bi('Trăng đầu tháng có khi thấy cả ban ngày, gần phía Mặt Trời. Khi tìm Trăng ban ngày, **không nhìn thẳng vào Mặt Trời**: ánh sáng mạnh làm hỏng mắt.',
            'Early in the month you can sometimes see the Moon in daytime, not far from the Sun. When you look for it in daytime, **never look straight at the Sun**: its strong light damages your eyes.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap, alt: bi('Sơ đồ bài: Mặt Trăng ở giữa. Bốn nhánh: không tự phát sáng; nửa hướng Mặt Trời luôn sáng; quay quanh Trái Đất; một Tuần Trăng 29,5 ngày. Dưới cùng là các pha: mùng 1 Không Trăng, bán nguyệt sáng phải, rằm Trăng tròn, bán nguyệt sáng trái, rồi lại Không Trăng.', 'Lesson map: the Moon in the middle. Four branches: makes no light; the Sun-facing half is always lit; goes round the Earth; one lunar cycle is 29.5 days. At the bottom, the phases: day 1 new Moon, half Moon lit right, day 15 full Moon, half Moon lit left, then new Moon again.') },
        keyPoints: [
          { svg: picShine, alt: bi('Mặt Trời chiếu sáng Mặt Trăng, ánh sáng phản chiếu tới Trái Đất.', 'The Sun lights the Moon; reflected light reaches the Earth.'),
            text: bi('Mặt Trăng không tự phát sáng, nó phản chiếu ánh sáng Mặt Trời.', 'The Moon makes no light; it reflects sunlight.') },
          { svg: picHalfLit, alt: bi('Ba Mặt Trăng ở ba chỗ, đều sáng nửa hướng về Mặt Trời.', 'Three Moons in three places, each lit on the Sun-facing half.'),
            text: bi('Nửa hướng về Mặt Trời luôn sáng.', 'The half facing the Sun is always lit.') },
          { svg: figOrbit8, alt: bi('Tám vị trí Mặt Trăng quanh Trái Đất và hình ta thấy ở mỗi vị trí.', 'Eight places of the Moon round the Earth and the shape seen from each.'),
            text: bi('Mặt Trăng đổi vị trí quanh Trái Đất, phần sáng ta thấy đổi theo.', 'As the Moon moves round the Earth, we see a different amount of its lit half.') },
          { svg: picSides, alt: bi('Trái: Trăng khuyết đầu tháng sáng bên phải. Phải: Trăng khuyết cuối tháng sáng bên trái.', 'Left: an early-month crescent lit on the right. Right: a late-month crescent lit on the left.'),
            text: bi('Đầu tháng sáng bên phải, tròn dần; cuối tháng sáng bên trái, khuyết dần.', 'Early in the month it is lit on the right and grows; late in the month, on the left and shrinks.') },
          { svg: picCycle, alt: bi('Tám hình Trăng nối nhau trong một Tuần Trăng 29,5 ngày, từ Không Trăng ngày mùng 1 tới Trăng tròn ngày rằm rồi khuyết dần.', 'Eight Moon shapes in one 29.5-day lunar cycle, from the new Moon on day 1 to the full Moon on day 15 and back.'),
            text: bi('Một Tuần Trăng khoảng 29,5 ngày. Rằm thì Trăng tròn.', 'One lunar cycle is about 29.5 days. Day 15 brings the full Moon.') }
        ]
      ,
        links: [{"lesson":"s3-day-night","note":{"vi":"Cũng như ngày và đêm trên Trái Đất, Mặt Trăng luôn có một nửa được Mặt Trời chiếu sáng.","en":"Just like day and night on Earth, half of the Moon is always lit by the Sun."}},{"lesson":"p7-light-shadow","note":{"vi":"Đường truyền thẳng của ánh sáng giải thích vì sao ta thấy các pha Mặt Trăng và hiện tượng nhật thực, nguyệt thực.","en":"Straight-line light paths explain Moon phases as well as solar and lunar eclipses."}}]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: bi('Xếp các pha theo thứ tự trong một Tuần Trăng, bắt đầu từ ngày Không Trăng.', 'Put the phases in order through one lunar cycle, starting from the new Moon.'),
            items: [
              { text: bi('Không Trăng', 'New Moon') },
              { text: bi('Trăng khuyết sáng bên phải, mảnh như lưỡi liềm', 'A thin crescent lit on the right') },
              { text: bi('Bán nguyệt sáng bên phải', 'Half Moon lit on the right') },
              { text: bi('Trăng tròn', 'Full Moon') },
              { text: bi('Bán nguyệt sáng bên trái', 'Half Moon lit on the left') },
              { text: bi('Trăng khuyết sáng bên trái, mảnh như lưỡi liềm', 'A thin crescent lit on the left') }
            ],
            wrongFeedback: bi('Nửa đầu tháng phần sáng ở bên phải và lớn dần tới Trăng tròn. Nửa cuối tháng phần sáng ở bên trái và nhỏ dần về Không Trăng.', 'In the first half of the month the lit part is on the right and grows to the full Moon. In the second half it is on the left and shrinks back to the new Moon.'),
            explain: bi('Mặt Trăng đi một vòng quanh Trái Đất: Không Trăng, tròn dần bên phải, Trăng tròn, khuyết dần còn bên trái.', 'The Moon goes once round the Earth: new Moon, growing on the right, full Moon, shrinking to the left.') },
          { id: 'p-shadow', type: 'mcq', kind: 'find-error',
            prompt: bi('Bạn Nam giải thích: "Trăng khuyết là do bóng của Trái Đất che mất một phần Mặt Trăng." Bạn Nam sai ở đâu?', 'Nam explains: "The Moon is part-lit because the Earth\'s shadow covers part of it." What is wrong?'),
            options: [
              { text: bi('Pha là do góc nhìn nửa sáng, không phải do bóng', 'Phases come from the angle we see the lit half from, not a shadow'), correct: true, feedback: bi('Lúc bán nguyệt, Mặt Trăng ở bên cạnh Trái Đất, bóng không tới được. Ta chỉ thấy một phần của nửa sáng.', 'At a half Moon the Moon is off to the side, out of the Earth\'s shadow. We simply see only part of its lit half.') },
              { text: bi('Bóng đó là của Mặt Trời, không phải của Trái Đất', 'The shadow is the Sun\'s, not the Earth\'s'), feedback: bi('Mặt Trời là nguồn sáng nên không tạo bóng che Mặt Trăng. Pha cũng không do bóng nào cả.', 'The Sun is the light source, so it casts no shadow on the Moon. Phases are not caused by any shadow.') },
              { text: bi('Bóng đó là của mây che trước Mặt Trăng', 'The shadow comes from clouds in front of the Moon'), feedback: bi('Mây có thể che Trăng một lúc, nhưng trời quang hằng đêm Trăng vẫn đổi hình theo thứ tự. Pha không do mây.', 'Clouds can hide the Moon for a while, but on clear nights it still changes shape in order. Phases are not caused by clouds.') }
            ],
            explain: bi('Bóng Trái Đất che Mặt Trăng là nguyệt thực, rất hiếm và chỉ vào một số đêm Trăng tròn. Pha xảy ra mỗi tháng do góc nhìn.', 'The Earth\'s shadow on the Moon is a lunar eclipse, rare and only on some full-Moon nights. Phases happen every month because of the viewing angle.') },
          { id: 'p-glow', type: 'mcq', kind: 'what-if',
            prompt: bi('Nếu Mặt Trăng tự phát sáng khắp mặt như Mặt Trời thì ta sẽ thấy Trăng thế nào?', 'If the Moon glowed all over like the Sun, what would we see?'),
            options: [
              { text: bi('Lúc nào cũng tròn', 'Always round'), correct: true, feedback: bi('Vật tự phát sáng khắp mặt thì nhìn từ phía nào cũng thấy sáng, nên Trăng không còn pha.', 'Something glowing all over looks bright from every side, so the Moon would have no phases.') },
              { text: bi('Vẫn khuyết rồi tròn như bây giờ', 'Still part-lit and full, as now'), feedback: bi('Pha có là vì chỉ một nửa được chiếu sáng. Tự sáng khắp mặt thì không còn nửa tối để khuyết.', 'Phases exist because only half is lit. Glowing all over, there would be no dark half to make it part-lit.') },
              { text: bi('Chỉ thấy vào ngày rằm', 'Seen only on day 15'), feedback: bi('Tự phát sáng thì đêm nào cũng thấy, không riêng ngày rằm. Rằm chỉ đặc biệt vì Trăng ở đối diện Mặt Trời.', 'If it made its own light we would see it every night, not only on day 15. Day 15 is special only because the Moon is opposite the Sun.') }
            ],
            explain: bi('Trăng có pha chính là bằng chứng Mặt Trăng không tự phát sáng mà phản chiếu ánh sáng Mặt Trời.', 'The phases are evidence that the Moon makes no light and only reflects sunlight.') },
          { id: 'p-where', type: 'mcq', kind: 'predict',
            figure: { svg: picWhere, alt: bi('Nhìn từ trên cao: ánh sáng Mặt Trời từ bên trái, Mặt Trăng ở phía dưới Trái Đất trong hình, nửa trái sáng. Có dấu hỏi.', 'Seen from above: sunlight from the left, the Moon below the Earth in the picture, lit on its left half. A question mark.') },
            prompt: bi('Mặt Trăng đang ở chỗ này. Từ Việt Nam, con thấy Trăng có hình gì?', 'The Moon is at this place. From Viet Nam, what shape do you see?'),
            options: [
              { text: bi('Bán nguyệt, sáng bên phải', 'A half Moon, lit on the right'), correct: true, feedback: bi('Mặt Trăng đã đi một phần tư vòng sau Không Trăng. Ta thấy một nửa phần sáng, ở bên phải: bán nguyệt đầu tháng.', 'The Moon is a quarter of the way round after the new Moon. We see half of it lit, on the right: the first-quarter half Moon.') },
              { text: bi('Bán nguyệt, sáng bên trái', 'A half Moon, lit on the left'), feedback: bi('Trong hình nửa trái sáng, nhưng từ Trái Đất ta nhìn ngược lại nên trái phải đổi chỗ. Sáng bên trái là cuối tháng, Mặt Trăng ở phía trên.', 'In the picture the left half is lit, but from the Earth we look the other way, so left and right swap. Lit on the left is late in the month, with the Moon at the top.') },
              { text: bi('Trăng tròn', 'A full Moon'), feedback: bi('Trăng tròn khi Mặt Trăng ở phía đối diện Mặt Trời, bên phải Trái Đất trong hình. Ở chỗ này ta chỉ thấy một nửa phần sáng.', 'A full Moon needs the Moon opposite the Sun, to the right of the Earth in the picture. Here we see only half of the lit part.') }
            ],
            explain: bi('Nhìn hình từ trên cao: Mặt Trăng ở chỗ nào thì xem nửa sáng của nó quay về Trái Đất bao nhiêu.', 'In a top view, find the Moon and ask how much of its lit half faces the Earth.') },
          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: bi('Hình Trăng này thấy vào nửa đầu hay nửa cuối tháng âm lịch?', 'Is this Moon shape seen in the first or the second half of the lunar month?'),
            buckets: [ { id: 'early', label: bi('Nửa đầu tháng (tròn dần)', 'First half (growing)') }, { id: 'late', label: bi('Nửa cuối tháng (khuyết dần)', 'Second half (shrinking)') } ],
            items: [
              { text: bi('Bán nguyệt sáng bên phải', 'Half Moon lit on the right'), bucket: 'early', feedback: bi('Sáng bên phải là Trăng đang tròn dần, khoảng một tuần sau Không Trăng.', 'Lit on the right means growing, about a week after the new Moon.') },
              { text: bi('Trăng khuyết mảnh, sáng bên trái', 'Thin crescent lit on the left'), bucket: 'late', feedback: bi('Sáng bên trái và rất mảnh: Trăng sắp về Không Trăng, cuối tháng.', 'Lit on the left and very thin: the Moon is nearly back to new, late in the month.') },
              { text: bi('Trăng khuyết mảnh, sáng bên phải', 'Thin crescent lit on the right'), bucket: 'early', feedback: bi('Vừa qua Không Trăng, phần sáng mới hiện ở bên phải.', 'Just after the new Moon, the lit part first appears on the right.') },
              { text: bi('Bán nguyệt sáng bên trái', 'Half Moon lit on the left'), bucket: 'late', feedback: bi('Qua rằm khoảng một tuần, phần sáng còn một nửa ở bên trái.', 'About a week after the full Moon, half is left lit, on the left.') },
              { text: bi('Gần tròn, phần tối ở mép trái', 'Nearly full, dark edge on the left'), bucket: 'early', feedback: bi('Phần tối ở mép trái tức là phần sáng nằm bên phải và đang lớn: sắp tới rằm.', 'A dark edge on the left means the lit part is on the right and growing: the full Moon is coming.') },
              { text: bi('Gần tròn, phần tối ở mép phải', 'Nearly full, dark edge on the right'), bucket: 'late', feedback: bi('Qua rằm, phần tối bắt đầu từ mép phải và lớn dần.', 'After the full Moon the dark part starts on the right edge and grows.') }
            ],
            explain: bi('Nhìn từ Việt Nam: sáng bên phải là tròn dần, sáng bên trái là khuyết dần.', 'Seen from Viet Nam: lit on the right means growing, lit on the left means shrinking.') },
          { id: 'p-cycle', type: 'numeric', kind: 'compute',
            prompt: bi('Hai lần Trăng tròn liên tiếp cách nhau khoảng bao nhiêu ngày?', 'About how many days are there between two full Moons in a row?'),
            answer: 29.5, tolerance: 0.6, unit: bi('ngày', 'days'),
            commonErrors: [
              { value: 15, feedback: bi('15 ngày chỉ là nửa Tuần Trăng: từ Trăng tròn tới Không Trăng. Phải đi tiếp nửa vòng nữa mới lại tròn.', '15 days is only half a lunar cycle: from full Moon to new Moon. Another half lap is needed to be full again.') },
              { value: 7, feedback: bi('Một tuần chỉ đi được một phần tư vòng, từ Trăng tròn tới bán nguyệt.', 'One week is only a quarter of the lap, from full Moon to half Moon.') },
              { value: 365, feedback: bi('365 ngày là một năm, Trái Đất đi quanh Mặt Trời. Mặt Trăng đổi pha nhanh hơn nhiều.', '365 days is a year, the Earth going round the Sun. The Moon\'s phases repeat much faster.') }
            ],
            wrongFeedback: bi('Từ Trăng tròn tới lần Trăng tròn sau là trọn một Tuần Trăng.', 'From one full Moon to the next is exactly one lunar cycle.'),
            explain: bi('Một Tuần Trăng khoảng 29,5 ngày, gần bằng một tháng âm lịch.', 'One lunar cycle is about 29.5 days, close to one lunar month.') },
          { id: 'p-half-wait', type: 'numeric', kind: 'compute',
            prompt: bi('Hôm nay là ngày Không Trăng. Khoảng bao nhiêu ngày nữa thì Trăng tròn?', 'Today is the new Moon. In about how many days will the Moon be full?'),
            answer: 15, tolerance: 1, unit: bi('ngày', 'days'),
            commonErrors: [
              { value: 29.5, feedback: bi('29,5 ngày là từ Không Trăng quay lại Không Trăng. Trăng tròn ở giữa đường, nửa vòng.', '29.5 days takes you from new Moon back to new Moon. The full Moon is halfway, half a lap.') },
              { value: 7, feedback: bi('Sau khoảng một tuần mới là bán nguyệt. Phải thêm một tuần nữa mới tròn.', 'After about a week it is only a half Moon. It takes another week to be full.') }
            ],
            wrongFeedback: bi('Trăng tròn khi Mặt Trăng đi được nửa vòng: nửa của 29,5 ngày.', 'The Moon is full when it has gone half a lap: half of 29.5 days.'),
            explain: bi('Nửa Tuần Trăng khoảng 15 ngày, nên mùng 1 Không Trăng thì khoảng rằm Trăng tròn.', 'Half a lunar cycle is about 15 days, so a new Moon on day 1 means a full Moon around day 15.') },
          /* Added 12/12/2026 (Tự soạn theo SGK KHTN 6 (Kết nối tri thức), Bài 53; words and pictures our own) */
          { id: 'p6-mn-whatif-slow-orbit', type: 'mcq', kind: 'what-if',
            figure: { svg: picSlowOrbit, alt: bi('Quỹ đạo Mặt Trăng quanh Trái Đất ghi 60 ngày minh hoạ, tô nổi nửa vòng từ Không Trăng đến Trăng tròn kèm dấu hỏi số ngày.', 'Moon orbit around Earth labelled 60 days (model), highlighting half an orbit from new Moon to full Moon with a question mark.') },
            prompt: bi('Giả sử Mặt Trăng đi một vòng quanh Trái Đất mất 60 ngày (minh hoạ). Từ ngày Không Trăng, khoảng bao nhiêu ngày nữa thì Trăng tròn?', 'Suppose the Moon took 60 days to orbit Earth once (for illustration). Starting from a new Moon, about how many days until the full Moon?'),
            options: [
              { text: bi('Khoảng 30 ngày', 'About 30 days'), correct: true, feedback: bi('Đúng! Từ Không Trăng đến Trăng tròn là đúng nửa vòng quỹ đạo, nên mất khoảng 60 : 2 = 30 ngày.', 'Right! From new Moon to full Moon is exactly half an orbit, taking about 60 / 2 = 30 days.') },
              { text: bi('Khoảng 15 ngày', 'About 15 days'), feedback: bi('15 ngày là nửa của 29,5 ngày (chu kì thật). Khi chu kì đổi thành 60 ngày thì nửa vòng phải là 30 ngày.', '15 days is half of the real 29.5-day cycle. With a 60-day cycle, half an orbit takes 30 days.') },
              { text: bi('Khoảng 60 ngày', 'About 60 days'), feedback: bi('60 ngày là thời gian Mặt Trăng đi hết cả một vòng (từ Không Trăng quay lại Không Trăng), còn đến Trăng tròn chỉ đi nửa vòng.', '60 days is one full orbit (new Moon back to new Moon); reaching full Moon is only half an orbit.') }
            ],
            explain: bi('Từ Không Trăng đến Trăng tròn là nửa vòng quỹ đạo quanh Trái Đất, nên với chu kì 60 ngày sẽ mất 60 : 2 = 30 ngày.', 'New Moon to full Moon is half an orbit, so a 60-day cycle gives 60 / 2 = 30 days.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: bi('Người Việt xưa xem Trăng để biết ngày, vì tháng âm lịch đi theo Tuần Trăng. Con thử làm như vậy.', 'People in Viet Nam once read the date from the Moon, because the lunar month follows the lunar cycle. Try it yourself.'),
        figure: { svg: picCalendar, alt: bi('Tờ lịch âm ghi ngày 15 tháng Tám, bên cạnh là ô trời đêm có dấu hỏi.', 'A lunar calendar page showing day 15 of month 8, next to a patch of night sky with a question mark.') },
        questions: [
          { id: 'a-mid-autumn', type: 'mcq', kind: 'real-world',
            prompt: bi('Tết Trung thu là ngày rằm tháng Tám âm lịch. Nếu trời quang, tối hôm đó con thấy Trăng thế nào?', 'The Mid-Autumn Festival is on day 15 of the eighth lunar month. If the sky is clear, what does the Moon look like that night?'),
            options: [
              { text: bi('Tròn hoặc gần tròn', 'Full or nearly full'), correct: true, feedback: bi('Rằm là giữa Tuần Trăng, Mặt Trăng ở phía đối diện Mặt Trời nên tròn hoặc gần tròn.', 'Day 15 is the middle of the cycle; the Moon is opposite the Sun, so it is full or nearly full.') },
              { text: bi('Bán nguyệt sáng bên phải', 'A half Moon lit on the right'), feedback: bi('Bán nguyệt sáng bên phải là khoảng một tuần sau mùng 1, chưa tới rằm.', 'A half Moon lit on the right comes about a week after day 1, before day 15.') },
              { text: bi('Không thấy Trăng', 'No Moon at all'), feedback: bi('Không Trăng là khoảng mùng 1, khi Mặt Trăng ở phía Mặt Trời. Rằm thì ngược lại.', 'The new Moon is around day 1, when the Moon is on the Sun\'s side. Day 15 is the opposite.') }
            ],
            explain: bi('Tháng âm lịch bắt đầu từ ngày Không Trăng, nên rằm rơi vào khoảng Trăng tròn.', 'A lunar month starts on the new Moon, so day 15 falls around the full Moon.') },
          { id: 'a-dawn-crescent', type: 'mcq', kind: 'real-world',
            prompt: bi('Một sáng sớm, bà chỉ cho con Trăng khuyết mảnh, sáng bên trái. Lúc đó là khoảng đầu, giữa hay cuối tháng âm lịch?', 'One early morning Grandma shows you a thin crescent lit on the left. Is it near the start, the middle or the end of the lunar month?'),
            options: [
              { text: bi('Khoảng cuối tháng', 'Near the end'), correct: true, feedback: bi('Sáng bên trái và rất mảnh: Trăng đang khuyết dần, sắp về Không Trăng. Đó là cuối tháng âm lịch.', 'Lit on the left and very thin: the Moon is shrinking towards the new Moon. That is the end of the lunar month.') },
              { text: bi('Khoảng đầu tháng', 'Near the start'), feedback: bi('Trăng mảnh đầu tháng sáng bên phải. Sáng bên trái là phía ngược lại của Tuần Trăng.', 'An early-month crescent is lit on the right. Lit on the left is the other end of the cycle.') },
              { text: bi('Khoảng giữa tháng', 'Near the middle'), feedback: bi('Giữa tháng là khoảng rằm, Trăng tròn hoặc gần tròn chứ không mảnh như vậy.', 'The middle of the month is around day 15, when the Moon is full or nearly full, not a thin crescent.') }
            ],
            explain: bi('Mảnh và sáng bên phải là đầu tháng; mảnh và sáng bên trái là cuối tháng.', 'Thin and lit on the right is the start of the month; thin and lit on the left is the end.') },
          { id: 'a-model', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 502\" role=\"img\" aria-label=\"Sơ đồ nối ngày và đêm lớp 3 với pha Mặt Trăng lớp 6\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"217\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Lớp 3: Ngày và đêm</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Gr 3: Day and night</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">Nửa hướng Mặt Trời sáng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">The half facing the Sun is lit</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Trái Đất và Mặt Trăng không tự</text><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"190\" font-size=\"22\">sáng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"213\" font-size=\"18\">Neither body shines on its own</text></g><path d=\"M200,237 L200,265 M193,256 L200,265 L207,256\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"271\" width=\"372\" height=\"217\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"305\" font-size=\"22\">Lớp 6: Các pha Mặt Trăng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"328\" font-size=\"18\">Gr 6: Moon phases</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"362\" font-size=\"24\">Góc nhìn từ Trái Đất đổi</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"387\" font-size=\"19\">The view from Earth changes</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"419\" font-size=\"22\">Thấy phần sáng khác nhau mỗi</text><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"447\" font-size=\"22\">đêm</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"470\" font-size=\"18\">Viewing angle changes each night</text></g></svg>", alt: {"vi":"Giống hiện tượng ngày và đêm, Mặt Trăng luôn có một nửa được Mặt Trời chiếu sáng; pha thay đổi do góc nhìn từ Trái Đất.","en":"Like day and night, half the Moon is always sunlit; phases change because of our viewing angle from Earth."} },
            prompt: bi('Ở bài ngày và đêm, nửa Trái Đất hướng về Mặt Trời là ban ngày. Điều đó giống gì ở Mặt Trăng?', 'In the day-and-night lesson, the half of the Earth facing the Sun has daytime. What is the same for the Moon?'),
            options: [
              { text: bi('Nửa hướng về Mặt Trời của Mặt Trăng luôn sáng', 'The Moon\'s Sun-facing half is always lit'), correct: true, feedback: bi('Đúng là cùng một ý: vật nào không tự phát sáng cũng chỉ sáng nửa hướng về Mặt Trời.', 'It is the same idea: anything that makes no light is lit only on the half facing the Sun.') },
              { text: bi('Mặt Trăng tự quay nên có ngày Trăng tròn', 'The Moon spins, which makes the full Moon'), feedback: bi('Pha không do Mặt Trăng tự quay mà do vị trí của nó quanh Trái Đất thay đổi.', 'Phases do not come from the Moon spinning but from its changing place round the Earth.') },
              { text: bi('Nửa hướng về Trái Đất của Mặt Trăng luôn sáng', 'The Moon\'s Earth-facing half is always lit'), feedback: bi('Nếu nửa quay về ta luôn sáng thì đêm nào cũng Trăng tròn. Nửa sáng là nửa hướng về Mặt Trời.', 'If the half facing us were always lit, every night would be a full Moon. The lit half is the one facing the Sun.') }
            ],
            explain: bi('Trái Đất và Mặt Trăng đều chỉ sáng nửa hướng về Mặt Trời, giống như hai quả bóng dưới một ngọn đèn.', 'The Earth and the Moon are both lit only on the half facing the Sun, like two balls under one lamp.') }
        ],
        mission: bi('Làm mô hình như các nhà khoa học: trong phòng tối, bật một đèn bàn ở một phía, con cầm quả bóng nhỏ giơ cao trước mặt rồi xoay người một vòng. Quan sát phần sáng trên quả bóng lớn dần rồi nhỏ dần. Không nhìn thẳng vào bóng đèn. Sau đó, mỗi tối trong một tuần, vẽ hình Trăng con thấy và ghi ngày âm lịch.',
          'Build a model like a scientist: in a dark room, switch on a desk lamp on one side, hold a small ball up in front of you and turn round once. Watch the lit part of the ball grow and then shrink. Do not look straight into the lamp. Then, every evening for a week, draw the Moon you see and write down the lunar date.')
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
            back: bi('Không. Bóng Trái Đất che Mặt Trăng là nguyệt thực, rất hiếm. Pha là do góc nhìn.', 'No. The Earth\'s shadow on the Moon is a lunar eclipse, which is rare. Phases come from the viewing angle.') },
          { id: 'p6-moon-side', front: bi('Nhìn từ Việt Nam, Trăng đầu tháng sáng bên nào?', 'Seen from Viet Nam, which side is lit early in the month?'),
            back: bi('Bên phải, và lớn dần tới rằm. Cuối tháng phần sáng ở bên trái.', 'The right side, growing until day 15. Late in the month the lit part is on the left.'),
            figure: { svg: picSides, alt: bi('Trăng đầu tháng sáng bên phải, Trăng cuối tháng sáng bên trái.', 'Early-month Moon lit on the right, late-month Moon lit on the left.') } },
          { id: 'p6-moon-cycle', front: bi('Một Tuần Trăng dài bao lâu? Nó liên quan gì tới âm lịch?', 'How long is a lunar cycle? How is it linked to the lunar calendar?'),
            back: bi('Khoảng 29,5 ngày. Tháng âm lịch theo Tuần Trăng: mùng 1 Không Trăng, rằm Trăng tròn.', 'About 29.5 days. A lunar month follows it: day 1 is the new Moon, day 15 the full Moon.') },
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
   "vi": "Một sân nhà Việt Nam rực rỡ lúc chập tối dịp Tết Trung thu, treo những chiếc đèn ông sao truyền thống màu đỏ vàng bên tán cây xanh.",
   "en": "A festive Vietnamese courtyard at dusk during Mid-Autumn Festival decorated with colorful red and yellow traditional star lanterns near leafy trees."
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
