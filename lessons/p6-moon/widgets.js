/* [Opus] p6-moon widgets.
 *
 * "p6-moon/moon-orbit": Explore = pick a day of the lunar cycle, sunlight from the LEFT; the sky picture shows the Moon seen from
 * Viet Nam facing south. Challenge = sunlight from the RIGHT, day number hidden, another starting place: put the Moon where a named
 * phase is seen and choose its shape BEFORE the sky opens; case 5 asks about the Earth-facing half after all eight places were visited.
 * First guess per case: wrong -> locked until ANOTHER new case is right at its first guess; nothing left to try -> all open again.
 *
 * Pure model (no DOM), exposed as KL.widgets['p6-moon/moon-orbit'].model for unit tests:
 *   PERIOD = 29.5 days (one "Tuần Trăng", SGK KHTN 6 Bai 53).
 *   phaseAngle(day) theta = 360 * day / PERIOD (0 = Khong Trang, 90 = ban nguyet dau thang, 180 = Trang tron, 270 = ban nguyet cuoi thang).
 *   litFraction(day) = (1 - cos theta) / 2: the part of the Moon's face we see lit.
 *   waxing(day): 0 < theta < 180 (the lit part grows; seen from Viet Nam it is on the RIGHT).
 *   phaseName(day): one of the 8 keys below. The 4 named moments (new, first-half, full, last-half) cover days within
 *   1.3 days of the exact moment; in between the Moon is "Trang khuyet" (crescent or gibbous).
 *   moonAngle(day): direction of the Moon from the Earth in the top view (degrees, maths convention: 0 = right,
 *   90 = up), with the Sun far to the LEFT (180). Khong Trang at 180 (between Earth and Sun), Trang tron at 0.
 *   litPath(cx, cy, r, theta): SVG path of the lit part as seen from the Earth ('' when nothing is lit).
 *   lunarDay(day): rough lunar-calendar day, day 0 = mung 1 (illustrative: the real full Moon falls on day 14-16).
 * One geometry for this widget AND every picture of lesson.js (directions in degrees, 0 = right, 90 = up, seen from the north):
 *   sun = direction from the Earth to the Sun; moonDir(sun, theta) = sun + theta (orbit anticlockwise);
 *   thetaOf(sun, dir) = dir - sun; halfPath(cx, cy, r, dir) = the half of a ball that faces dir (lit half: dir = sun);
 *   litPath(cx, cy, r, thetaOf(sun, dir)) = the shape seen from the Earth, looking south.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var PERIOD = 29.5;
  var KEYS = ['new', 'waxing-crescent', 'first-half', 'waxing-gibbous', 'full', 'waning-gibbous', 'last-half', 'waning-crescent'];
  var NAMES = {
    'new':             { vi: 'Không Trăng (Trăng non)', en: 'New Moon (no Moon)' },
    'waxing-crescent': { vi: 'Trăng khuyết đầu tháng', en: 'Waxing crescent' },
    'first-half':      { vi: 'Bán nguyệt đầu tháng', en: 'First quarter (half Moon)' },
    'waxing-gibbous':  { vi: 'Trăng khuyết sắp tròn', en: 'Waxing gibbous' },
    'full':            { vi: 'Trăng tròn', en: 'Full Moon' },
    'waning-gibbous':  { vi: 'Trăng khuyết sau rằm', en: 'Waning gibbous' },
    'last-half':       { vi: 'Bán nguyệt cuối tháng', en: 'Last quarter (half Moon)' },
    'waning-crescent': { vi: 'Trăng khuyết cuối tháng', en: 'Waning crescent' }
  };
  /* The four SGK names (Hinh 53.2): crescent and gibbous are both "Trang khuyet". */
  var SGK = { 'new': 'Không Trăng', 'full': 'Trăng tròn', 'first-half': 'Bán nguyệt', 'last-half': 'Bán nguyệt' };
  var WINDOW = 1.3;

  function mod(a, n) { return ((a % n) + n) % n; }
  function r2(v) { return Math.round(v * 100) / 100; }

  var model = {
    PERIOD: PERIOD, KEYS: KEYS, NAMES: NAMES, WINDOW: WINDOW, mod: mod,
    /** Angle Sun-Earth-Moon seen from above, 0..360 (0 = Khong Trang, 180 = Trang tron). */
    phaseAngle: function (day) { return mod(360 * day / PERIOD, 360); },
    /** Fraction of the Moon's face that we see lit, 0..1. */
    litFraction: function (day) { return (1 - Math.cos(model.phaseAngle(day) * Math.PI / 180)) / 2; },
    /** Lit part growing (first half of the cycle). */
    waxing: function (day) { var a = model.phaseAngle(day); return a > 0 && a < 180; },
    waning: function (day) { return model.phaseAngle(day) > 180; },
    /** Which side of the Moon is lit as seen from Viet Nam: 'right' (waxing), 'left' (waning), 'none' or 'all'. */
    litSide: function (day) {
      var f = model.litFraction(day);
      if (f < 0.005) return 'none';
      if (f > 0.995) return 'all';
      return model.waxing(day) ? 'right' : 'left';
    },
    phaseName: function (day) {
      var d = mod(day, PERIOD);
      if (d < WINDOW || PERIOD - d < WINDOW) return 'new';
      if (Math.abs(d - PERIOD / 4) < WINDOW) return 'first-half';
      if (Math.abs(d - PERIOD / 2) < WINDOW) return 'full';
      if (Math.abs(d - 3 * PERIOD / 4) < WINDOW) return 'last-half';
      if (d < PERIOD / 4) return 'waxing-crescent';
      if (d < PERIOD / 2) return 'waxing-gibbous';
      if (d < 3 * PERIOD / 4) return 'waning-gibbous';
      return 'waning-crescent';
    },
    /** The SGK name of the phase: 'Không Trăng', 'Trăng khuyết', 'Bán nguyệt' or 'Trăng tròn'. */
    sgkName: function (day) { return SGK[model.phaseName(day)] || 'Trăng khuyết'; },
    moonDir: function (sun, theta) { return mod(sun + theta, 360); },
    thetaOf: function (sun, dir) { return mod(dir - sun, 360); },
    /** Point at distance R from (cx, cy) in direction dir. */
    at: function (cx, cy, R, dir) {
      var a = dir * Math.PI / 180;
      return { x: r2(cx + R * Math.cos(a)), y: r2(cy - R * Math.sin(a)) };
    },
    /** Half circle on the side dir of a ball (open arc); halfPath closes it into a half disc. */
    halfArc: function (cx, cy, r, dir) {
      var a = dir * Math.PI / 180, dx = -r * Math.sin(a), dy = -r * Math.cos(a);
      return 'M' + r2(cx - dx) + ',' + r2(cy - dy) + ' A' + r + ',' + r + ' 0 0 0 ' + r2(cx + dx) + ',' + r2(cy + dy);
    },
    halfPath: function (cx, cy, r, dir) { return model.halfArc(cx, cy, r, dir) + ' Z'; },
    /** Direction of the Moon from the Earth in the top view; without sun: Sun far to the left. */
    moonAngle: function (day, sun) { return model.moonDir(sun === undefined ? 180 : sun, model.phaseAngle(day)); },
    /** Moon centre on an orbit of radius R around (cx, cy). */
    moonXY: function (cx, cy, R, day, sun) { return model.at(cx, cy, R, model.moonAngle(day, sun)); },
    /** Which of the eight orbit dots (0..7) the Moon is on; -1 between two dots. */
    spotOf: function (day) {
      var k = Math.round(model.phaseAngle(day) / 45), off = Math.abs(model.phaseAngle(day) - 45 * k);
      return off <= 6.2 ? k % 8 : -1;
    },
    /** Rough lunar-calendar day (1..30): day 0 = mung 1. */
    lunarDay: function (day) { return Math.floor(mod(day, PERIOD)) + 1; },
    lunarLabel: function (day) {
      var n = model.lunarDay(day);
      if (n === 15) return { vi: 'rằm', en: 'day 15, the full-Moon day' };
      return { vi: (n <= 10 ? 'mùng ' : 'ngày ') + n, en: 'day ' + n };
    },
    /** Nearest whole day for a phase angle (used by the jump buttons and the orbit dots). */
    dayForAngle: function (theta) { return Math.round(mod(theta, 360) / 360 * PERIOD) % 30; },
    /** Lit part of the Moon as seen from the Earth (northern hemisphere), disc of radius r at (cx, cy).
     *  Waxing: the bright limb is on the right; the terminator is half an ellipse with half-width r*|cos theta|. */
    litPath: function (cx, cy, r, theta) {
      theta = mod(theta, 360);
      var c = Math.cos(theta * Math.PI / 180), f = (1 - c) / 2;
      if (f < 0.005) return '';
      var top = r2(cx) + ',' + r2(cy - r), bot = r2(cx) + ',' + r2(cy + r);
      if (f > 0.995) return 'M' + top + ' A' + r + ',' + r + ' 0 1 1 ' + bot + ' A' + r + ',' + r + ' 0 1 1 ' + top + ' Z';
      var rx = r2(r * Math.abs(c)), waxing = theta < 180;
      if (waxing) return 'M' + top + ' A' + r + ',' + r + ' 0 0 1 ' + bot + ' A' + rx + ',' + r + ' 0 0 ' + (c > 0 ? 0 : 1) + ' ' + top + ' Z';
      return 'M' + top + ' A' + r + ',' + r + ' 0 0 0 ' + bot + ' A' + rx + ',' + r + ' 0 0 ' + (c > 0 ? 1 : 0) + ' ' + top + ' Z';
    }
  };

  var MSG = {
    'new': { vi: 'Mặt Trăng nằm giữa Trái Đất và Mặt Trời. Nửa sáng quay về phía Mặt Trời, nửa hướng về ta bị tối nên không thấy Trăng.', en: 'The Moon is between Earth and the Sun. Its lit half faces the Sun and the half facing us is dark, so you cannot see it.' },
    'waxing-crescent': { vi: 'Mặt Trăng vừa đi khỏi phía Mặt Trời. Con thấy một mép nhỏ của nửa sáng, ở bên phải.', en: 'The Moon has just moved away from the Sun\'s side. You see a thin edge of its lit half, on the right.' },
    'first-half': { vi: 'Mặt Trăng đã qua chỗ Không Trăng một phần tư vòng. Con thấy khoảng một nửa mặt Trăng sáng, ở bên phải.', en: 'The Moon is a quarter lap past the new Moon spot. You see about half of its face lit, on the right.' },
    'waxing-gibbous': { vi: 'Phần sáng con thấy lớn hơn một nửa và vẫn đang lớn dần. Sắp tới rằm.', en: 'The lit part you see is more than half and still growing. The full Moon is coming.' },
    'full': { vi: 'Trái Đất ở giữa Mặt Trời và Mặt Trăng. Cả nửa sáng quay về phía con: Trăng tròn.', en: 'Earth lies between the Sun and the Moon. The whole lit half faces you: a full Moon.' },
    'waning-gibbous': { vi: 'Qua rằm, phần sáng con thấy nhỏ dần. Phần tối lấn dần từ bên phải.', en: 'After the full Moon the lit part you see shrinks. The dark part starts on the right.' },
    'last-half': { vi: 'Mặt Trăng đã qua chỗ Không Trăng ba phần tư vòng. Lại thấy khoảng một nửa sáng, nhưng lần này ở bên trái.', en: 'The Moon is three quarters of a lap past the new Moon spot. About half of it is lit again, but now on the left.' },
    'waning-crescent': { vi: 'Mặt Trăng sắp quay lại phía Mặt Trời. Chỉ còn một mép sáng nhỏ ở bên trái.', en: 'The Moon is almost back on the Sun\'s side. Only a thin lit edge is left, on the left.' }
  };

  function dayLabel(day) {   // no day of the month beside a phase name, and no length of the cycle: later questions ask for them
    var d = Math.floor(mod(day, PERIOD));
    if (d === 0) return { vi: 'Ngày 0 (mùng 1 âm lịch)', en: 'Day 0 (lunar day 1)' };
    if (d === 14) return { vi: 'Ngày 14 (khoảng rằm)', en: 'Day 14 (around the full-Moon day)' };
    if (d === 29) return { vi: 'Ngày cuối, sắp tới Không Trăng', en: 'Last day, nearly new Moon again' };
    return { vi: 'Ngày ' + d, en: 'Day ' + d };
  }
  var DIRS = [
    { vi: 'bên phải', en: 'to the right of' }, { vi: 'phía trên, bên phải', en: 'above and to the right of' }, { vi: 'phía trên', en: 'above' },
    { vi: 'phía trên, bên trái', en: 'above and to the left of' }, { vi: 'bên trái', en: 'to the left of' }, { vi: 'phía dưới, bên trái', en: 'below and to the left of' },
    { vi: 'phía dưới', en: 'below' }, { vi: 'phía dưới, bên phải', en: 'below and to the right of' }
  ];
  /** Where the Moon stands in the picture, in words (for listeners). */
  function whereText(day, sun) {
    var d = DIRS[Math.round(model.moonAngle(day, sun) / 45) % 8];
    return { vi: 'Mặt Trăng ở ' + d.vi + ' Trái Đất', en: 'The Moon is ' + d.en + ' Earth' };
  }
  model.dayLabel = dayLabel; model.whereText = whereText;

  /* Sunlight comes from the left in Explore and from the right in the Challenge (directions of the Sun, degrees). */
  var SUN = { explore: 180, challenge: 0 };

  /* starts: day where the Moon stands when the case opens (1st, 2nd, 3rd... attempt); never the phase asked for, never on a dot. */
  var CASES = [
    { id: 'full', kind: 'place', phase: 'full', side: 'all', starts: [5, 24, 9],
      label: { vi: '1. Trăng tròn', en: '1. Full Moon' }, name: { vi: 'Trăng tròn', en: 'the full Moon' } },
    { id: 'new', kind: 'place', phase: 'new', side: 'none', starts: [10, 19, 6],
      label: { vi: '2. Không Trăng', en: '2. New Moon' }, name: { vi: 'Không Trăng', en: 'the new Moon' } },
    { id: 'first-half', kind: 'place', phase: 'first-half', side: 'right', starts: [17, 3, 24],
      label: { vi: '3. Bán nguyệt đầu tháng', en: '3. First quarter' }, name: { vi: 'bán nguyệt đầu tháng', en: 'the first quarter' } },
    { id: 'last-half', kind: 'place', phase: 'last-half', side: 'left', starts: [12, 27, 2],
      label: { vi: '4. Bán nguyệt cuối tháng', en: '4. Last quarter' }, name: { vi: 'bán nguyệt cuối tháng', en: 'the last quarter' } },
    { id: 'cycle', kind: 'lap', answer: 'varies', starts: [2, 13, 20],
      label: { vi: '5. Nửa quay về Trái Đất', en: '5. The half facing Earth' } }
  ];
  var SKY_CHOICES = [
    { id: 'none', label: { vi: 'Tối hết, không thấy Trăng', en: 'All dark, no Moon to see' } },
    { id: 'right', label: { vi: 'Sáng nửa bên phải', en: 'Right half lit' } },
    { id: 'all', label: { vi: 'Tròn, sáng cả mặt', en: 'Round and fully lit' } },
    { id: 'left', label: { vi: 'Sáng nửa bên trái', en: 'Left half lit' } }
  ];
  var LAP_CHOICES = [
    { id: 'lit', label: { vi: 'Luôn sáng cả', en: 'Always fully lit' } },
    { id: 'dark', label: { vi: 'Luôn tối', en: 'Always dark' } },
    { id: 'varies', label: { vi: 'Lúc nhiều, lúc ít', en: 'Sometimes more, sometimes less' } }
  ];

  /** Rules of the challenge, without any DOM. status: open | locked | solved. */
  function newGame() {
    var status = {}, tries = {};
    CASES.forEach(function (c) { status[c.id] = 'open'; tries[c.id] = 0; });
    return {
      status: status, tries: tries,
      startDay: function (c) { return c.starts[tries[c.id] % c.starts.length]; },
      /** Records the first guess of an open case. Returns { ok, freed, reopened }. */
      guess: function (id, ok) {
        if (status[id] !== 'open') return null;
        var freed = false, reopened = false;
        if (ok) {
          status[id] = 'solved';
          CASES.forEach(function (c) { if (status[c.id] === 'locked') { status[c.id] = 'open'; freed = true; } });
        } else {
          status[id] = 'locked'; tries[id]++;
          if (!CASES.some(function (c) { return status[c.id] === 'open'; })) {
            CASES.forEach(function (c) { if (status[c.id] === 'locked') status[c.id] = 'open'; });
            reopened = true;
          }
        }
        return { ok: ok, freed: freed, reopened: reopened };
      }
    };
  }
  model.CASES = CASES; model.SUN = SUN; model.newGame = newGame;

  function moonOrbit(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, plain = KL.i18n.plain;
    var CX = 200, CY = 168, R = 100, MR = 17, ER = 28;
    var LIT = '#fde68a', DARK = '#475569', SKY = '#0f172a';
    var mode = 'explore', day = 3, playing = false, lastKey = null;
    var game = newGame(), cur = CASES[0], offset = 0;   // offset: the slider's left end is another day in every case
    var pred = null, revealed = false, visited = {};
    var reduce = S.reducedMotion();

    KL.ui.addStyle('p6-moon', '.mo-views{display:flex;flex-wrap:wrap;gap:.6rem;align-items:flex-start}' +
      '.mo-view{flex:1 1 260px;min-width:0;max-width:440px}.mo-view .kl-svg{width:100%;height:auto;display:block}' +
      '.mo-row{display:flex;gap:.5rem;align-items:center;flex-wrap:wrap;margin-top:.5rem}.mo-row .wk-range{flex:1;min-width:160px}' +
      '.mo-btn{min-height:48px;font-size:1rem}.mo-seg button{min-height:48px}' +
      '.mo-wrap .mo-seg button[aria-pressed="true"]{background:#dbeafe;color:#1e3a8a;border-color:#1d4ed8}' +
      '.mo-box{margin-top:.65rem;padding:.75rem;border:2px solid #cbd5e1;border-radius:12px;background:#f8fafc;color:#1e293b}' +
      '.mo-fb{margin-top:.5rem;font-weight:700}.mo-fb:empty{display:none}');

    /* ---------- top view ---------- */
    var top = S.create(400, 356);
    var sunArrow = S.arrowMarker(top, '#f59e0b', { size: 16 });
    top.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 356, rx: 16, fill: '#f1f5f9' }));
    var light = el('g', { 'data-role': 'sunlight' });
    top.appendChild(light);
    top.appendChild(el('circle', { cx: CX, cy: CY, r: R, fill: 'none', stroke: '#94a3b8', 'stroke-width': 2.5, 'stroke-dasharray': '7 6' }));
    [202.5, 292.5, 22.5, 112.5].forEach(function (phi) {   // anticlockwise arrowheads between the dots
      var a = phi * Math.PI / 180, x = CX + R * Math.cos(a), y = CY - R * Math.sin(a);
      var tx = -Math.sin(a), ty = -Math.cos(a), nx = Math.cos(a), ny = -Math.sin(a), L = 9, W = 6;
      var tip = (x + tx * L).toFixed(1) + ',' + (y + ty * L).toFixed(1);
      var b1 = (x - tx * L + nx * W).toFixed(1) + ',' + (y - ty * L + ny * W).toFixed(1);
      var b2 = (x - tx * L - nx * W).toFixed(1) + ',' + (y - ty * L - ny * W).toFixed(1);
      top.appendChild(el('path', { 'data-role': 'way', d: 'M' + tip + ' L' + b1 + ' L' + b2 + ' Z', fill: '#64748b' }));
    });
    var dots = [], dotG = el('g');
    for (var k = 0; k < 8; k++) {
      (function (k) {   // dot k = the place at theta 45 k from the Sun; its spot on the picture follows the sunlight
        var small = el('circle', { r: 6, fill: '#94a3b8' }), big = el('circle', { r: 22, fill: 'transparent' });
        var g = el('g', { 'data-role': 'spot', 'data-day': String(model.dayForAngle(k * 45)), style: 'cursor:pointer',
          onclick: function () { stop(); setDay(model.dayForAngle(k * 45)); } }, [small, big]);
        dots.push({ small: small, big: big }); dotG.appendChild(g);
      })(k);
    }
    top.appendChild(dotG);
    var sight = el('line', { stroke: '#7c3aed', 'stroke-width': 2.5, 'stroke-dasharray': '5 5' });
    top.appendChild(sight);
    top.appendChild(el('circle', { cx: CX, cy: CY, r: ER, fill: '#1e3a8a' }));
    var dayHalf = el('path', { fill: '#60a5fa', 'data-role': 'day-half' });
    top.appendChild(dayHalf);
    top.appendChild(el('circle', { cx: CX, cy: CY, r: ER, fill: 'none', stroke: '#1e3a8a', 'stroke-width': 3 }));
    var moonG = el('g', { 'data-role': 'moon' });
    var moonDark = el('circle', { r: MR, fill: DARK, stroke: '#1e293b', 'stroke-width': 2 });
    var moonLit = el('path', { fill: LIT });
    var moonRim = el('circle', { r: MR, fill: 'none', stroke: '#1e293b', 'stroke-width': 2 });
    var facing = el('path', { 'data-role': 'facing', fill: 'none', stroke: '#7c3aed', 'stroke-width': 4, 'stroke-linecap': 'round' });
    [moonDark, moonLit, moonRim, facing].forEach(function (n) { moonG.appendChild(n); });
    top.appendChild(moonG);
    /* key under the picture: no label can then lie on the moving line of sight */
    top.appendChild(el('circle', { cx: 32, cy: 315, r: 11, fill: '#60a5fa', stroke: '#1e3a8a', 'stroke-width': 3 }));
    top.appendChild(S.biText(52, 323, { vi: 'Trái Đất', en: 'Earth' }, { size: 23, weight: 800, anchor: 'start', fill: '#1e3a8a' }));
    top.appendChild(el('circle', { cx: 216, cy: 315, r: 11, fill: LIT, stroke: '#1e293b', 'stroke-width': 2 }));
    top.appendChild(S.biText(236, 323, { vi: 'Mặt Trăng', en: 'Moon' }, { size: 23, weight: 800, anchor: 'start', fill: '#1e293b' }));

    /* ---------- sky view ---------- */
    var sky = S.create(400, 260);
    sky.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 260, rx: 16, fill: SKY }));
    [[34, 30], [80, 210], [120, 46], [300, 36], [352, 96], [362, 214], [52, 140], [318, 236], [250, 20], [146, 236]].forEach(function (s) {
      sky.appendChild(el('circle', { cx: s[0], cy: s[1], r: 2.2, fill: '#e2e8f0' }));
    });
    var SR = 92, SX = 200, SY = 130;
    sky.appendChild(el('circle', { cx: SX, cy: SY, r: SR, fill: '#1e293b', stroke: '#334155', 'stroke-width': 2 }));
    var skyLit = el('path', { fill: LIT, 'data-role': 'sky-lit' });
    sky.appendChild(skyLit);
    var skyVeil = el('g', { 'data-role': 'sky-veil', style: 'display:none' }, [
      el('circle', { cx: SX, cy: SY, r: SR + 4, fill: SKY, stroke: '#64748b', 'stroke-width': 3, 'stroke-dasharray': '8 6' }),
      el('text', { x: SX, y: SY + 22, 'text-anchor': 'middle', 'font-size': 64, 'font-weight': 800, fill: LIT, text: '?' })]);
    sky.appendChild(skyVeil);

    /* ---------- controls (the slider is made once and only updated) ---------- */
    function seg(role, list, onPick) {
      var box = h('div.wk-seg.mo-seg', { role: 'group', 'data-role': role }), btns = {};
      list.forEach(function (o) {
        btns[o.id] = h('button', { type: 'button', 'data-value': o.id, 'data-key': o.key, 'aria-pressed': 'false', onclick: function () { onPick(o.id); } }, bi(o.label));
        box.appendChild(btns[o.id]);
      });
      return { box: box, btns: btns, mark: function (id) { Object.keys(btns).forEach(function (v) { btns[v].setAttribute('aria-pressed', String(v === String(id))); }); } };
    }
    function show(node, on) { node.style.display = on ? '' : 'none'; }
    var modeSeg = seg('mode', [
      { id: 'explore', label: { vi: 'Quan sát tự do', en: 'Free explore' } },
      { id: 'challenge', label: { vi: 'Thử thách dự đoán', en: 'Prediction challenge' } }], setMode);
    var slider = h('input.wk-range', { type: 'range', min: 0, max: 29, step: 1, value: day, 'data-role': 'day',
      oninput: function () { stop(); setDay(parseInt(slider.value, 10) + offset); } });
    var minus = h('button.wk-btn.mo-btn', { type: 'button', 'data-role': 'minus', onclick: function () { stop(); setDay(Math.round(day) - 1); } }, bi({ vi: '− 1 ngày', en: '− 1 day' }));
    var plus = h('button.wk-btn.mo-btn', { type: 'button', 'data-role': 'plus', onclick: function () { stop(); setDay(Math.round(day) + 1); } }, bi({ vi: '+ 1 ngày', en: '+ 1 day' }));
    var playBtn = h('button.wk-btn.mo-btn', { type: 'button', 'data-role': 'play', 'aria-pressed': 'false', onclick: function () { if (playing) stop(); else { playing = true; drawPlay(); } } });
    var resetBtn = h('button.wk-btn.mo-btn', { type: 'button', 'data-role': 'reset', onclick: function () { stop(); if (mode === 'challenge') openCase(cur); else setDay(3); } }, bi({ vi: 'Làm lại', en: 'Reset' }));
    function drawPlay() {
      playBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
      KL.ui.clear(playBtn).appendChild(bi(playing ? { vi: 'Dừng', en: 'Stop' } : { vi: 'Cho Trăng chạy', en: 'Run the Moon' }));
    }
    function stop() { if (playing) { playing = false; drawPlay(); setDay(Math.round(day)); } }

    var jump = seg('jump', [{ id: '0', key: 'new', label: { vi: 'Không Trăng', en: 'New Moon' } }, { id: '7', key: 'first-half', label: { vi: 'Bán nguyệt đầu tháng', en: 'First quarter' } },
      { id: '14', key: 'full', label: { vi: 'Trăng tròn', en: 'Full Moon' } }, { id: '22', key: 'last-half', label: { vi: 'Bán nguyệt cuối tháng', en: 'Last quarter' } }],
    function (d) { stop(); setDay(+d); });
    var jumpGroup = h('div.wk-group', { 'data-role': 'jump-group' }, [bi({ vi: 'Nhảy tới', en: 'Jump to' }, 'span', 'wk-label'), jump.box]);

    /* ---------- challenge panel ---------- */
    var caseSeg = seg('targets', CASES, function (id) { openCase(CASES.filter(function (c) { return c.id === id; })[0]); });
    var skySeg = seg('pred-sky', SKY_CHOICES, choose), lapSeg = seg('pred-cycle', LAP_CHOICES, choose);
    var prompt = h('div.wk-msg', { 'data-role': 'challenge-prompt' });
    var skyWrap = h('div.wk-group', { 'data-role': 'sky-choice-wrap' }, [bi({ vi: 'Ở chỗ đó, nhìn từ Việt Nam, Trăng có hình gì?', en: 'From there, what shape is seen from Viet Nam?' }, 'span', 'wk-label'), skySeg.box]);
    var count = h('div.wk-readout', { 'data-role': 'visited', 'aria-live': 'polite' });
    var lapWrap = h('div.wk-group', { 'data-role': 'cycle-choice-wrap' }, [bi({ vi: 'Trong một vòng, nửa quay về Trái Đất (viền tím) sáng thế nào?', en: 'During one lap, how is the half facing Earth (purple rim) lit?' }, 'span', 'wk-label'), lapSeg.box]);
    var checkRow = h('div.mo-row', null, [h('button.wk-btn.mo-btn', { type: 'button', 'data-role': 'check', onclick: check }, bi({ vi: 'Kiểm tra', en: 'Check' }))]);
    var fb = h('div.mo-fb', { 'aria-live': 'polite', 'data-role': 'challenge-fb' });
    var chalBox = h('div.mo-box', { 'data-role': 'challenge-box' }, [bi({ vi: 'Chọn một ca. Chỉ lần Kiểm tra đầu tiên của mỗi ca được tính.', en: 'Pick a case. Only the first Check of each case counts.' }, 'span', 'wk-label'),
      caseSeg.box, prompt, count, skyWrap, lapWrap, checkRow, fb]);

    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var note = bi({ vi: 'Hình không đúng tỉ lệ: Mặt Trăng ở rất xa Trái Đất, Mặt Trời còn xa hơn nhiều. Viền tím đánh dấu nửa Mặt Trăng quay về Trái Đất. Phần tối của Trăng được vẽ mờ cho con dễ thấy.', en: 'Not to scale: the Moon is very far from the Earth and the Sun is much further still. The purple rim marks the half of the Moon facing Earth. The dark part of the Moon is drawn faintly so you can see it.' }, 'p', 'muted');
    var dayHead = h('span', { 'data-role': 'day-head' });

    host.appendChild(h('div.mo-wrap', null, [h('div.wk-group', null, [bi({ vi: 'Chế độ', en: 'Mode' }, 'span', 'wk-label'), modeSeg.box]),
      h('div.mo-views', null, [
        h('div.mo-view', null, [bi({ vi: 'Nhìn từ trên cao xuống', en: 'Seen from high above' }, 'div', 'wk-label'), top]),
        h('div.mo-view', null, [bi({ vi: 'Con ở Việt Nam, quay mặt về hướng nam', en: 'You are in Viet Nam, facing south' }, 'div', 'wk-label'), sky])]),
      h('div.wk-group', null, [dayHead, h('div.mo-row', null, [minus, slider, plus, playBtn, resetBtn])]),
      jumpGroup, chalBox, readout, msg, note]));

    function say(node, text) { KL.ui.clear(node).appendChild(bi(text)); }
    function labelOf(list, id) { return list.filter(function (c) { return c.id === id; })[0].label; }

    function setMode(m) {
      if (mode === m) return;
      stop();
      mode = m;
      if (mode === 'challenge') openCase(cur);
      else { offset = 0; frameParts(); setDay(3); }
    }
    /** Opens a case: the Moon goes to that case's own start, the guess is cleared, the mark of the case stays. */
    function openCase(c) {
      cur = c;
      if (c.kind === 'lap') visited = {};
      pred = null; revealed = false;
      var start = game.startDay(c);
      offset = start - 15;
      KL.ui.clear(fb);
      if (game.status[c.id] === 'locked') say(fb, { vi: 'Ca này đang khoá. Con làm đúng một ca mới rồi hãy quay lại.', en: 'This case is locked. Get a new case right, then come back.' });
      if (game.status[c.id] === 'solved') say(fb, { vi: 'Ca này con đã làm đúng. Con chọn ca khác.', en: 'You have already got this case right. Pick another case.' });
      frameParts();
      setDay(start, true);
    }
    function choose(id) { if (revealed) return; pred = id; skySeg.mark(pred); lapSeg.mark(pred); }
    /** Everything that depends on the mode or the case but not on the day. */
    function frameParts() {
      var chal = mode === 'challenge', sun = SUN[mode], side = sun === 180;
      modeSeg.mark(mode); caseSeg.mark(cur.id); skySeg.mark(pred); lapSeg.mark(pred);
      show(chalBox, chal); show(jumpGroup, !chal); show(playBtn, !chal); show(skyWrap, cur.kind === 'place');
      show(count, cur.kind === 'lap');
      S.clear(light);
      [108, 138, 168, 198, 228].forEach(function (y) {
        light.appendChild(el('line', { x1: side ? 8 : 392, y1: y, x2: side ? 48 : 352, y2: y, stroke: '#f59e0b', 'stroke-width': 5, 'stroke-linecap': 'round', 'marker-end': sunArrow }));
      });
      light.appendChild(S.biText(side ? 10 : 390, 30, { vi: 'Ánh nắng', en: 'Sunlight' }, { size: 23, weight: 800, anchor: side ? 'start' : 'end', fill: '#b45309' }));
      dayHalf.setAttribute('d', model.halfPath(CX, CY, ER, sun));
      dots.forEach(function (d, k) {
        var p = model.at(CX, CY, R, model.moonDir(sun, 45 * k));
        [d.small, d.big].forEach(function (c) { c.setAttribute('cx', p.x); c.setAttribute('cy', p.y); });
      });
      KL.ui.clear(dayHead).appendChild(chal ? bi({ vi: 'Đưa Mặt Trăng đi trên quỹ đạo', en: 'Move the Moon along its orbit' }, 'span', 'wk-label')
        : bi({ vi: 'Chọn ngày (0 là ngày Không Trăng)', en: 'Pick a day (0 is the New Moon day)' }, 'span', 'wk-label'));
      slider.setAttribute('aria-label', plain(chal ? { vi: 'Vị trí Mặt Trăng trên quỹ đạo', en: 'Place of the Moon on its orbit' } : { vi: 'Ngày trong Tuần Trăng', en: 'Day of the lunar cycle' }));
      if (chal) say(prompt, cur.kind === 'place'
        ? { vi: 'Chú ý: ở đây nắng chiếu từ bên phải. Đưa Mặt Trăng tới chỗ có ' + cur.name.vi + ', chọn hình thấy trên trời, rồi bấm Kiểm tra.', en: 'Look: here the sunlight comes from the right. Move the Moon to the place of ' + cur.name.en + ', pick the shape seen in the sky, then press Check.' }
        : { vi: 'Đưa Mặt Trăng qua đủ tám chấm trên quỹ đạo. Nhìn nửa có viền tím ở từng chỗ. Đủ tám chấm thì câu hỏi hiện ra.', en: 'Move the Moon through all eight dots on the orbit. Look at the half with the purple rim at each one. After eight dots the question appears.' });
    }

    function check() {
      if (mode !== 'challenge' || revealed) return;
      if (game.status[cur.id] !== 'open') { openCase(cur); return; }
      if (cur.kind === 'lap' && Object.keys(visited).length < 8) { say(fb, { vi: 'Con đưa Mặt Trăng qua đủ tám chấm đã.', en: 'Move the Moon through all eight dots first.' }); return; }
      if (!pred) { say(fb, { vi: 'Con chọn dự đoán trước đã.', en: 'Pick your prediction first.' }); return; }
      var place = cur.kind === 'place', here = NAMES[model.phaseName(day)];
      var ok = place ? model.phaseName(day) === cur.phase && pred === cur.side : pred === cur.answer;
      var res = game.guess(cur.id, ok), t;
      if (ok) {
        t = { vi: 'Dự đoán của con đúng.', en: 'Your prediction is right.' };
        if (!place) { t.vi += ' Nửa quay về Mặt Trời thì luôn sáng. Nửa quay về Trái Đất sáng nhiều hay ít là tuỳ chỗ.'; t.en += ' The half facing the Sun is always lit. How much of the half facing Earth is lit depends on the place.'; }
        if (res.freed) { t.vi += ' Các ca bị khoá đã mở lại.'; t.en += ' The locked cases are open again.'; }
        if (game.status.full === 'solved') ctx.done('full');
        if (game.status['new'] === 'solved') ctx.done('new');
        if (game.status['first-half'] === 'solved' && game.status['last-half'] === 'solved') ctx.done('halves');
        if (game.status.cycle === 'solved') ctx.done('cycle');
      } else {
        t = place
          ? { vi: 'Con đoán: ở chỗ này có ' + cur.name.vi + ', hình "' + labelOf(SKY_CHOICES, pred).vi + '". Kết quả: ở chỗ này có ' + here.vi + ', như hình bầu trời vừa mở.',
            en: 'You predicted ' + cur.name.en + ' here, shape "' + labelOf(SKY_CHOICES, pred).en + '". The result here: ' + here.en + ', as the sky picture now shows.' }
          : { vi: 'Con đoán "' + labelOf(LAP_CHOICES, pred).vi + '", kết quả là "' + labelOf(LAP_CHOICES, 'varies').vi + '".',
            en: 'You predicted "' + labelOf(LAP_CHOICES, pred).en + '"; the result is "' + labelOf(LAP_CHOICES, 'varies').en + '".' };
        if (res.reopened) { t.vi += ' Con được thử lại tất cả các ca chưa xong. Con chọn một ca nhé.'; t.en += ' You can try every unfinished case again. Pick one.'; }
        else { t.vi += ' Con làm đúng một ca mới rồi hãy quay lại.'; t.en += ' Get a new case right, then come back.'; }
      }
      revealed = true; lastKey = null;
      draw();
      say(fb, t);
    }

    function setDay(d, opening) {
      day = playing ? model.mod(d, PERIOD) : model.mod(Math.round(d), 30);
      if (mode === 'challenge' && !opening) {
        if (revealed) { revealed = false; pred = null; skySeg.mark(null); lapSeg.mark(null); if (game.status[cur.id] === 'open') { openCase(cur); return; } KL.ui.clear(fb); }
        var s = model.spotOf(day);
        if (cur.kind === 'lap' && s >= 0) visited[s] = true;
      }
      slider.value = String(model.mod(Math.floor(day) - offset, 30));
      lastKey = opening ? null : lastKey;
      draw();
    }

    function draw() {
      var sun = SUN[mode], theta = model.phaseAngle(day), dir = model.moonDir(sun, theta), p = model.at(CX, CY, R, dir);
      [moonDark, moonRim].forEach(function (c) { c.setAttribute('cx', p.x); c.setAttribute('cy', p.y); });
      moonLit.setAttribute('d', model.halfPath(p.x, p.y, MR, sun));
      facing.setAttribute('d', model.halfArc(p.x, p.y, MR + 6, dir + 180));
      sight.setAttribute('x1', CX); sight.setAttribute('y1', CY); sight.setAttribute('x2', p.x); sight.setAttribute('y2', p.y);
      var hide = mode === 'challenge' && !revealed;
      skyLit.setAttribute('d', hide ? '' : model.litPath(SX, SY, SR, model.thetaOf(sun, dir)));
      show(skyVeil, hide);
      var key = model.phaseName(day), whole = Math.floor(day), stamp = mode + '|' + cur.id + '|' + key + '|' + whole + '|' + hide;
      if (stamp === lastKey) return;
      lastKey = stamp;
      jump.mark(Object.keys(jump.btns).filter(function (v) { return jump.btns[v].getAttribute('data-key') === key; })[0]);
      var where = whereText(day, sun), rays = mode === 'challenge' ? { vi: 'bên phải', en: 'right' } : { vi: 'bên trái', en: 'left' };
      top.setAttribute('aria-label', plain({ vi: 'Nhìn từ trên cao: ánh nắng từ ' + rays.vi + ', Trái Đất ở giữa. ' + where.vi + ', nửa ' + rays.vi + ' của nó sáng. Quỹ đạo ngược chiều kim đồng hồ.',
        en: 'Seen from above: sunlight from the ' + rays.en + ', Earth in the middle. ' + where.en + ', its ' + rays.en + ' half lit. The orbit runs anticlockwise.' }));
      sky.setAttribute('aria-label', plain(hide ? { vi: 'Bầu trời nhìn từ Việt Nam, đang che, có dấu hỏi.', en: 'The sky seen from Viet Nam, covered, with a question mark.' }
        : { vi: 'Bầu trời nhìn từ Việt Nam: ' + NAMES[key].vi + '.', en: 'The sky seen from Viet Nam: ' + NAMES[key].en + '.' }));
      slider.setAttribute('aria-valuetext', plain(mode === 'challenge' ? where : dayLabel(day)));
      dots.forEach(function (d, k) { var on = mode === 'challenge' && cur.kind === 'lap' && visited[k]; d.small.setAttribute('fill', on ? '#15803d' : '#94a3b8'); d.small.setAttribute('r', on ? 9 : 6); });
      var n = Object.keys(visited).length;
      KL.ui.clear(count).appendChild(h('span.wk-value', null, bi({ vi: 'Đã qua ' + n + ' trong tám chấm', en: n + ' of eight dots visited' })));
      show(lapWrap, cur.kind === 'lap' && n === 8);
      KL.ui.clear(readout);
      show(readout, !hide); show(msg, !hide);
      if (hide) return;
      if (mode === 'explore') readout.appendChild(h('span.wk-value', { 'data-role': 'day-value' }, bi(dayLabel(day))));
      var pct = Math.round(model.litFraction(whole) * 100);
      var trend = model.waxing(whole) ? { vi: 'đang tròn dần', en: 'growing' } : (model.waning(whole) ? { vi: 'đang khuyết dần', en: 'shrinking' } : { vi: 'sắp tròn dần', en: 'about to grow' });
      readout.appendChild(h('span.wk-value', { 'data-role': 'phase' }, bi(NAMES[key])));
      readout.appendChild(h('span.wk-value', { 'data-role': 'lit' }, bi({ vi: 'Phần sáng con thấy: ' + pct + '%', en: 'Lit part you see: ' + pct + '%' })));
      readout.appendChild(h('span.wk-value', null, bi(trend)));
      say(msg, MSG[key]);
    }

    drawPlay();
    frameParts();
    setDay(day, true);
    var stopAnim = S.animate(host, function (dt) { if (playing) setDay(day + (reduce ? 2 : 4) * dt); });
    return { destroy: function () { stopAnim(); } };
  }
  moonOrbit.model = model;

  KL.registerWidget('p6-moon/moon-orbit', moonOrbit);
})(typeof window !== 'undefined' ? window : globalThis);
