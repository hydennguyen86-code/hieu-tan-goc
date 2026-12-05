/* [Opus] p6-moon widgets.
 *
 * "p6-moon/moon-orbit": the child picks a day of the lunar cycle (0-29). Left picture: the Earth and the Moon's orbit
 * seen from above the North Pole, sunlight coming from the left; the Moon always has its Sun-facing half lit.
 * Right picture: the shape a child in Viet Nam (northern hemisphere) sees in the sky that day.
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
    /** Direction of the Moon from the Earth in the top view (maths convention), Sun far to the left. */
    moonAngle: function (day) { return mod(180 + model.phaseAngle(day), 360); },
    /** Moon centre on an orbit of radius R around (cx, cy). */
    moonXY: function (cx, cy, R, day) {
      var a = model.moonAngle(day) * Math.PI / 180;
      return { x: r2(cx + R * Math.cos(a)), y: r2(cy - R * Math.sin(a)) };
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
    'new': { vi: 'Mặt Trăng ở giữa Trái Đất và Mặt Trời. Nửa sáng quay về phía Mặt Trời, nửa quay về Trái Đất thì tối, nên con không thấy Trăng.', en: 'The Moon is between the Earth and the Sun. Its lit half faces the Sun and the half facing us is dark, so you cannot see it.' },
    'waxing-crescent': { vi: 'Mặt Trăng vừa đi khỏi phía Mặt Trời. Con thấy một mép nhỏ của nửa sáng, ở bên phải.', en: 'The Moon has just moved away from the Sun\'s side. You see a thin edge of its lit half, on the right.' },
    'first-half': { vi: 'Mặt Trăng đi được một phần tư vòng. Con thấy khoảng một nửa mặt Trăng sáng, ở bên phải.', en: 'The Moon has gone a quarter of the way round. You see about half of its face lit, on the right.' },
    'waxing-gibbous': { vi: 'Phần sáng con thấy lớn hơn một nửa và vẫn đang lớn dần. Sắp tới rằm.', en: 'The lit part you see is more than half and still growing. The full Moon is coming.' },
    'full': { vi: 'Mặt Trăng ở phía bên kia Trái Đất, đối diện Mặt Trời. Cả nửa sáng quay về phía con: Trăng tròn.', en: 'The Moon is on the far side of the Earth, opposite the Sun. The whole lit half faces you: a full Moon.' },
    'waning-gibbous': { vi: 'Qua rằm, phần sáng con thấy nhỏ dần. Phần tối bắt đầu từ bên phải.', en: 'After the full Moon the lit part you see shrinks. The dark part starts on the right.' },
    'last-half': { vi: 'Mặt Trăng đi được ba phần tư vòng. Lại thấy khoảng một nửa sáng, nhưng lần này ở bên trái.', en: 'The Moon has gone three quarters of the way round. About half of it is lit again, but now on the left.' },
    'waning-crescent': { vi: 'Mặt Trăng sắp quay lại phía Mặt Trời. Chỉ còn một mép sáng nhỏ ở bên trái.', en: 'The Moon is almost back on the Sun\'s side. Only a thin lit edge is left, on the left.' }
  };

  function moonOrbit(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var CX = 215, CY = 180, R = 110, MR = 17, ER = 28;
    var LIT = '#fde68a', DARK = '#475569', SKY = '#0f172a';
    var day = 3, playing = false, seen = {}, acted = false, lastKey = null;
    var reduce = S.reducedMotion();

    KL.ui.addStyle('p6-moon', '.mo-views{display:flex;flex-wrap:wrap;gap:.6rem;align-items:flex-start}' +
      '.mo-view{flex:1 1 260px;min-width:0;max-width:440px}.mo-view .kl-svg{width:100%;height:auto;display:block}' +
      '.mo-row{display:flex;gap:.5rem;align-items:center;flex-wrap:wrap;margin-top:.5rem}.mo-row .wk-range{flex:1;min-width:160px}' +
      '.mo-btn{min-height:48px;font-size:1rem}.mo-seg button{min-height:48px}');

    /* ---------- top view ---------- */
    var top = S.create(400, 330, { alt: { vi: 'Nhìn từ trên cao xuống: Trái Đất ở giữa, ánh sáng Mặt Trời chiếu từ bên trái, Mặt Trăng chạy trên quỹ đạo ngược chiều kim đồng hồ. Nửa bên trái của Mặt Trăng, phía hướng về Mặt Trời, luôn sáng.', en: 'Seen from above: the Earth in the middle, sunlight coming from the left, the Moon moving anticlockwise on its orbit. The left half of the Moon, the half facing the Sun, is always lit.' } });
    var sunArrow = S.arrowMarker(top, '#f59e0b', { size: 16 });
    top.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 330, rx: 16, fill: '#f1f5f9' }));
    [110, 150, 190, 230, 270].forEach(function (y) {
      top.appendChild(el('line', { x1: 8, y1: y, x2: 48, y2: y, stroke: '#f59e0b', 'stroke-width': 5, 'stroke-linecap': 'round', 'marker-end': sunArrow }));
    });
    top.appendChild(S.biText(10, 28, { vi: 'Ánh sáng Mặt Trời', en: 'Sunlight' }, { size: 18, weight: 800, anchor: 'start', fill: '#b45309' }));
    top.appendChild(el('circle', { cx: CX, cy: CY, r: R, fill: 'none', stroke: '#94a3b8', 'stroke-width': 2.5, 'stroke-dasharray': '7 6' }));
    // direction arrows on the orbit (anticlockwise seen from above)
    [202.5, 292.5, 22.5, 112.5].forEach(function (phi) {
      var a = phi * Math.PI / 180, x = CX + R * Math.cos(a), y = CY - R * Math.sin(a);
      var tx = -Math.sin(a), ty = -Math.cos(a), nx = Math.cos(a), ny = -Math.sin(a), L = 9, W = 6;
      var tip = (x + tx * L).toFixed(1) + ',' + (y + ty * L).toFixed(1);
      var b1 = (x - tx * L + nx * W).toFixed(1) + ',' + (y - ty * L + ny * W).toFixed(1);
      var b2 = (x - tx * L - nx * W).toFixed(1) + ',' + (y - ty * L - ny * W).toFixed(1);
      top.appendChild(el('path', { d: 'M' + tip + ' L' + b1 + ' L' + b2 + ' Z', fill: '#64748b' }));
    });
    // eight tap targets on the orbit
    var dots = el('g');
    for (var k = 0; k < 8; k++) {
      (function (k) {
        var a = (180 + k * 45) * Math.PI / 180;
        var x = CX + R * Math.cos(a), y = CY - R * Math.sin(a);
        var g = el('g', { 'data-role': 'spot', 'data-day': String(model.dayForAngle(k * 45)), style: 'cursor:pointer',
          onclick: function () { stop(); setDay(model.dayForAngle(k * 45), true); } });
        g.appendChild(el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 6, fill: '#cbd5e1' }));
        g.appendChild(el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 22, fill: 'transparent' }));
        dots.appendChild(g);
      })(k);
    }
    top.appendChild(dots);
    var sight = el('line', { stroke: '#7c3aed', 'stroke-width': 2.5, 'stroke-dasharray': '5 5' });
    top.appendChild(sight);
    // Earth: lit on the left (Sun side), night on the right
    top.appendChild(el('circle', { cx: CX, cy: CY, r: ER, fill: '#1e3a8a' }));
    top.appendChild(el('path', { d: 'M' + CX + ',' + (CY - ER) + ' A' + ER + ',' + ER + ' 0 0 0 ' + CX + ',' + (CY + ER) + ' Z', fill: '#60a5fa' }));
    top.appendChild(el('circle', { cx: CX, cy: CY, r: ER, fill: 'none', stroke: '#1e3a8a', 'stroke-width': 3 }));
    var eLabel = S.biText(CX, CY + ER + 22, { vi: 'Trái Đất', en: 'Earth' }, { size: 17, weight: 800, fill: '#1e3a8a' });
    eLabel.setAttribute('style', 'paint-order:stroke;stroke:#f1f5f9;stroke-width:5px;stroke-linejoin:round');
    top.appendChild(eLabel);
    // the Moon in the top view: whole disc dark, Sun-facing (left) half lit
    var moonG = el('g', { 'data-role': 'moon' });
    var moonDark = el('circle', { r: MR, fill: DARK, stroke: '#1e293b', 'stroke-width': 2 });
    var moonLit = el('path', { fill: LIT });
    var moonRim = el('circle', { r: MR, fill: 'none', stroke: '#1e293b', 'stroke-width': 2 });
    [moonDark, moonLit, moonRim].forEach(function (n) { moonG.appendChild(n); });
    top.appendChild(moonG);

    /* ---------- sky view ---------- */
    var sky = S.create(400, 260, { alt: { vi: 'Bầu trời đêm nhìn từ Việt Nam: hình dạng Mặt Trăng con thấy vào ngày đã chọn.', en: 'The night sky seen from Viet Nam: the shape of the Moon you see on the chosen day.' } });
    sky.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 260, rx: 16, fill: SKY }));
    [[34, 30], [80, 210], [120, 46], [300, 36], [352, 96], [362, 214], [52, 140], [318, 236], [250, 20], [146, 236]].forEach(function (s) {
      sky.appendChild(el('circle', { cx: s[0], cy: s[1], r: 2.2, fill: '#e2e8f0' }));
    });
    var SR = 92, SX = 200, SY = 130;
    sky.appendChild(el('circle', { cx: SX, cy: SY, r: SR, fill: '#1e293b', stroke: '#334155', 'stroke-width': 2 }));
    var skyLit = el('path', { fill: LIT, 'data-role': 'sky-lit' });
    sky.appendChild(skyLit);

    /* ---------- controls ---------- */
    var slider = h('input.wk-range', { type: 'range', min: 0, max: 29, step: 1, value: day, 'data-role': 'day',
      'aria-label': KL.i18n.plain({ vi: 'Ngày trong Tuần Trăng', en: 'Day of the lunar cycle' }) });
    slider.addEventListener('input', function () { stop(); setDay(parseInt(slider.value, 10), true); });
    var minus = h('button.wk-btn.mo-btn', { type: 'button', 'data-role': 'minus', onclick: function () { stop(); setDay(Math.round(day) - 1, true); } }, bi({ vi: '− 1 ngày', en: '− 1 day' }));
    var plus = h('button.wk-btn.mo-btn', { type: 'button', 'data-role': 'plus', onclick: function () { stop(); setDay(Math.round(day) + 1, true); } }, bi({ vi: '+ 1 ngày', en: '+ 1 day' }));
    var playBtn = h('button.wk-btn.mo-btn', { type: 'button', 'data-role': 'play', 'aria-pressed': 'false', onclick: function () { if (playing) stop(); else { playing = true; acted = true; drawPlay(); } } });
    function drawPlay() { playBtn.setAttribute('aria-pressed', playing ? 'true' : 'false'); KL.ui.clear(playBtn).appendChild(bi(playing ? { vi: 'Dừng', en: 'Stop' } : { vi: 'Cho Trăng chạy', en: 'Run the Moon' })); }
    function stop() { if (playing) { playing = false; drawPlay(); setDay(Math.round(day), false); } }
    var jump = h('div.wk-seg.mo-seg', { role: 'group', 'data-role': 'jump' });
    [{ d: 0, k: 'new', l: { vi: 'Không Trăng', en: 'New Moon' } }, { d: 7, k: 'first-half', l: { vi: 'Bán nguyệt đầu tháng', en: 'First quarter' } },
      { d: 14, k: 'full', l: { vi: 'Trăng tròn', en: 'Full Moon' } }, { d: 22, k: 'last-half', l: { vi: 'Bán nguyệt cuối tháng', en: 'Last quarter' } }].forEach(function (j) {
      jump.appendChild(h('button', { type: 'button', 'data-value': String(j.d), 'data-key': j.k, onclick: function () { stop(); setDay(j.d, true); } }, bi(j.l)));
    });
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var note = bi({ vi: 'Hình không đúng tỉ lệ: Mặt Trăng ở rất xa Trái Đất, Mặt Trời còn xa hơn nhiều. Phần tối của Trăng được vẽ mờ cho con dễ thấy. Ngày âm lịch ở đây chỉ là ước lượng.', en: 'Not to scale: the Moon is very far from the Earth and the Sun is much further still. The dark part of the Moon is drawn faintly so you can see it. The lunar-calendar day here is only an estimate.' }, 'p', 'muted');

    var views = h('div.mo-views', null, [
      h('div.mo-view', null, [bi({ vi: 'Nhìn từ trên cao xuống', en: 'Seen from high above' }, 'div', 'wk-label'), top]),
      h('div.mo-view', null, [bi({ vi: 'Con đứng ở Việt Nam nhìn lên trời', en: 'What you see from Viet Nam' }, 'div', 'wk-label'), sky])
    ]);
    [views,
      h('div.wk-group', null, [bi({ vi: 'Chọn ngày (0 là ngày Không Trăng)', en: 'Pick a day (0 is the New Moon day)' }, 'span', 'wk-label'),
        h('div.mo-row', null, [minus, slider, plus, playBtn])]),
      h('div.wk-group', null, [bi({ vi: 'Nhảy tới', en: 'Jump to' }, 'span', 'wk-label'), jump]),
      readout, msg, note].forEach(function (n) { host.appendChild(n); });
    drawPlay();

    function setDay(d, user) {
      day = playing ? model.mod(d, PERIOD) : model.mod(Math.round(d), 30);
      if (user) acted = true;
      slider.value = String(Math.min(29, Math.floor(day)));
      draw();
      var key = model.phaseName(day);
      if (acted) {
        seen[key] = true;
        if (key === 'full') ctx.done('full');
        if (key === 'new') ctx.done('new');
        if (seen['first-half'] && seen['last-half']) ctx.done('halves');
        if (KEYS.every(function (x) { return seen[x]; })) ctx.done('cycle');
      }
    }

    function draw() {
      var theta = model.phaseAngle(day), p = model.moonXY(CX, CY, R, day);
      moonDark.setAttribute('cx', p.x); moonDark.setAttribute('cy', p.y);
      moonRim.setAttribute('cx', p.x); moonRim.setAttribute('cy', p.y);
      moonLit.setAttribute('d', 'M' + p.x + ',' + (p.y - MR) + ' A' + MR + ',' + MR + ' 0 0 0 ' + p.x + ',' + (p.y + MR) + ' Z');
      sight.setAttribute('x1', CX); sight.setAttribute('y1', CY); sight.setAttribute('x2', p.x); sight.setAttribute('y2', p.y);
      skyLit.setAttribute('d', model.litPath(SX, SY, SR, theta));
      var key = model.phaseName(day), whole = Math.floor(day);
      var stamp = key + '|' + whole;
      if (stamp === lastKey) return;
      lastKey = stamp;
      var pct = Math.round(model.litFraction(whole) * 100), lun = model.lunarLabel(whole);
      var trend = model.waxing(whole) ? { vi: 'đang tròn dần', en: 'growing' } : (model.waning(whole) ? { vi: 'đang khuyết dần', en: 'shrinking' } : { vi: 'mới bắt đầu tròn dần', en: 'about to grow' });
      KL.ui.clear(readout);
      readout.appendChild(h('span.wk-value', { 'data-role': 'day-value' }, bi({ vi: 'Ngày ' + whole + ' (khoảng ' + lun.vi + ' âm lịch)', en: 'Day ' + whole + ' (about lunar ' + lun.en + ')' })));
      readout.appendChild(h('span.wk-value', { 'data-role': 'phase' }, bi(NAMES[key])));
      readout.appendChild(h('span.wk-value', { 'data-role': 'lit' }, bi({ vi: 'Phần sáng con thấy: ' + pct + '%', en: 'Lit part you see: ' + pct + '%' })));
      readout.appendChild(h('span.wk-value', null, bi(trend)));
      KL.ui.clear(msg).appendChild(bi(MSG[key]));
    }

    function frame(dt) {
      if (playing) setDay(day + (reduce ? 2 : 4) * dt, false);
    }
    setDay(day, false);
    var stopAnim = S.animate(host, frame);
    return { destroy: function () { stopAnim(); } };
  }
  moonOrbit.model = model;

  KL.registerWidget('p6-moon/moon-orbit', moonOrbit);
})(typeof window !== 'undefined' ? window : globalThis);
