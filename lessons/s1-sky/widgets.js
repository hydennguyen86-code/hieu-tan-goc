/* [Opus] s1-sky widgets (grade 1, docs/LOP1-LOP2.md §3.5).
 * "day-slider": an hour control from 6 h to 24 h (a big slider, big "Sáng / Trưa / Tối" buttons and −1 / +1 steps).
 * The Sun moves on a half circle from the east (RIGHT of the picture) to the west (LEFT), the same convention as
 * s3-day-night. A tree casts a shadow away from the Sun; its length is height × cot(Sun height), so it is long in the
 * morning and evening and shortest at noon. After 18 h the Sun has set: the sky goes dark, the Moon and stars show.
 * Simplified model (said in the lesson): the Sun's real path and height change with the season and the place;
 * here it climbs 15° per hour and stands straight overhead at 12 h.
 * Idea from CK-12 1st Grade for Utah SEEd, 1.1.1 Movement and 1.1.3 Daylight Patterns (CC BY-NC; ideas only).
 * Pure model: KL.widgets['s1-sky/day-slider'].model (tests/s1-sky.test.js); lesson.js draws its figures with it.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    MIN: 6, MAX: 24, RISE: 6, SET: 18,
    /** Shadows never get longer than KMAX × height in the pictures (the Sun near the horizon: they run off the page). */
    KMAX: 3,
    /** Scene of the widget (viewBox 400 × 290): horizon y = 200, the Sun's half circle is centred on the tree. */
    SCENE: { cx: 200, cy: 200, r: 150 },
    /** Sun height above the horizon, in degrees: 0 at 6 h (east), 90 at 12 h, 180 at 18 h (west). Below 0 or above 180: set. */
    sunAngle: function (hour) { return (hour - model.RISE) * 180 / (model.SET - model.RISE); },
    /** Night: the Sun is below the horizon (after 18 h, before 6 h). */
    isNight: function (hour) { return hour > model.SET || hour < model.RISE; },
    /** Sun position on the half circle. East is on the RIGHT: angle 0 → x = cx + r. o = { cx, cy, r } (default: the widget scene).
     *  up: the Sun is above the horizon. elev: height above the horizon in degrees (0–90). */
    sunPos: function (hour, o) {
      o = o || model.SCENE;
      var a = model.sunAngle(hour), rad = a * Math.PI / 180;
      return { x: o.cx + o.r * Math.cos(rad), y: o.cy - o.r * Math.sin(rad), angle: a,
        elev: Math.max(0, Math.min(a, 180 - a)), up: !model.isNight(hour) };
    },
    /** Length of the shadow of an upright thing of this height: height ÷ tan(Sun height), at most KMAX × height. No Sun, no shadow. */
    shadowLength: function (hour, height) {
      if (model.isNight(hour)) return 0;
      var e = model.sunPos(hour).elev;
      if (e <= 0) return model.KMAX * height;
      var k = 1 / Math.tan(e * Math.PI / 180);
      if (k < 1e-9) k = 0;
      return height * Math.min(k, model.KMAX);
    },
    /** Which way the shadow points on the picture: -1 = left (west, in the morning), +1 = right (east, in the afternoon),
     *  0 = straight down (noon) or no shadow (night). Always away from the Sun. */
    shadowDir: function (hour) {
      if (model.isNight(hour)) return 0;
      var dx = model.sunPos(hour).x - model.SCENE.cx;
      return Math.abs(dx) < 1e-6 ? 0 : (dx > 0 ? -1 : 1);
    },
    /** Part of the day, used for the words. */
    part: function (hour) {
      if (hour < 11) return 'morning';
      if (hour <= 12) return 'noon';
      if (hour < 18) return 'afternoon';
      if (hour <= 21) return 'evening';
      return 'night';
    }
  };

  var PART = { morning: { vi: 'sáng', en: 'morning' }, noon: { vi: 'trưa', en: 'noon' }, afternoon: { vi: 'chiều', en: 'afternoon' },
    evening: { vi: 'tối', en: 'evening' }, night: { vi: 'đêm', en: 'night' } };
  function hourLabel(hour) { var p = PART[model.part(hour)]; return { vi: hour + ' giờ ' + p.vi, en: hour + ':00, ' + p.en }; }

  /* ---------- drawing (strings) ---------- */
  function sunSvg(x, y, r) {
    var s = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += '<line x1="' + (x + Math.cos(a) * (r + 5)).toFixed(1) + '" y1="' + (y + Math.sin(a) * (r + 5)).toFixed(1) + '" x2="' + (x + Math.cos(a) * (r + 13)).toFixed(1) + '" y2="' + (y + Math.sin(a) * (r + 13)).toFixed(1) + '" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>';
    }
    return s + '<circle data-role="sun" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="#fbbf24" stroke="#f59e0b" stroke-width="3"/>';
  }
  function star(x, y, r) {
    var d = '';
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
      d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ',' + (y + Math.sin(a) * rr).toFixed(1);
    }
    return '<path class="sky-star" d="' + d + 'Z" fill="#fde68a"/>';
  }
  var STARS = [[50, 50], [110, 95], [160, 40], [240, 70], [330, 120], [370, 45], [70, 150]];
  /** A tree at (x, ground y): trunk 34 high, crown centre at 58, crown radius 22. Its shadow is drawn first. */
  var TREE = { trunk: 34, crownZ: 58, crownR: 22 };
  function treeShadow(x, gy, hour) {
    if (model.isNight(hour)) return '';
    var dir = model.shadowDir(hour), k = model.shadowLength(hour, 1);
    var tx = x + dir * k * TREE.trunk, cx = x + dir * k * TREE.crownZ, rx = TREE.crownR * Math.sqrt(1 + k * k);
    return '<g data-role="shadow" fill="#334155" opacity="0.55"><ellipse cx="' + cx.toFixed(1) + '" cy="' + (gy + 7) + '" rx="' + rx.toFixed(1) + '" ry="8"/>' +
      '<path d="M' + x + ',' + gy + ' L' + tx.toFixed(1) + ',' + (gy + 7) + '" stroke="#334155" stroke-width="10" stroke-linecap="round"/></g>';
  }
  function tree(x, gy) {
    return '<rect x="' + (x - 6) + '" y="' + (gy - TREE.trunk) + '" width="12" height="' + (TREE.trunk + 2) + '" rx="3" fill="#92400e"/>' +
      '<circle cx="' + x + '" cy="' + (gy - TREE.crownZ) + '" r="' + TREE.crownR + '" fill="#16a34a" stroke="#14532d" stroke-width="3"/>';
  }
  function moon(x, y, r, sky) {
    return '<g data-role="moon"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fef9c3"/><circle cx="' + (x + r * 0.5) + '" cy="' + (y - r * 0.2) + '" r="' + (r * 0.85) + '" fill="' + sky + '"/></g>';
  }
  function skyColor(hour) {
    if (model.isNight(hour)) return '#0f172a';
    if (hour <= 7 || hour >= 17) return '#fdba74';
    return '#93c5fd';
  }
  function scene(hour) {
    var S = model.SCENE, night = model.isNight(hour), sky = skyColor(hour), out = '';
    out += '<rect width="400" height="290" rx="16" fill="' + sky + '"/>';
    if (night) { STARS.forEach(function (p) { out += star(p[0], p[1], 9); }); out += moon(300, 70, 26, sky); }
    // the Sun's path: a dashed half circle
    out += '<path d="M' + (S.cx - S.r) + ',' + S.cy + ' A' + S.r + ',' + S.r + ' 0 0 1 ' + (S.cx + S.r) + ',' + S.cy + '" fill="none" stroke="' + (night ? '#334155' : '#fff') + '" stroke-width="3" stroke-dasharray="8 8" opacity="0.8"/>';
    if (!night) { var p = model.sunPos(hour); out += sunSvg(p.x, p.y, 18); }
    out += '<rect x="0" y="' + S.cy + '" width="400" height="90" fill="' + (night ? '#14532d' : '#86efac') + '"/>';
    out += treeShadow(S.cx, S.cy, hour) + tree(S.cx, S.cy);
    var lab = night ? '#e2e8f0' : '#14532d';
    out += KL.svg.t(46, 244, 'tây', 'west', { size: 28, weight: 800, fill: lab });
    out += KL.svg.t(354, 244, 'đông', 'east', { size: 28, weight: 800, fill: lab });
    return out;
  }

  function daySlider(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('s1-sky', '.sky{display:flex;flex-direction:column;gap:.7rem}.sky svg{width:100%;height:auto;display:block}' +
      '.sky-row{display:grid;grid-template-columns:1fr 1fr 1fr;gap:.6rem}.sky-step{display:grid;grid-template-columns:64px 1fr 64px;gap:.6rem;align-items:center}' +
      '.sky .wk-btn{min-height:56px;font-size:1.1rem;font-weight:800}.sky .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}' +
      '.sky .wk-btn[aria-pressed="true"] *{color:#fff !important}' +
      '.sky .wk-value{font-size:1.5rem;text-align:center}' +
      '.sky input.wk-range{-webkit-appearance:none;appearance:none;height:56px;background:transparent;touch-action:pan-y;min-width:0}' +
      '.sky input.wk-range::-webkit-slider-runnable-track{height:14px;border-radius:7px;background:linear-gradient(90deg,#fdba74,#93c5fd 8%,#93c5fd 58%,#fdba74 64%,#0f172a 70%)}' +
      '.sky input.wk-range::-webkit-slider-thumb{-webkit-appearance:none;width:44px;height:44px;margin-top:-15px;border-radius:50%;background:#fbbf24;border:4px solid #b45309}' +
      '.sky input.wk-range::-moz-range-track{height:14px;border-radius:7px;background:linear-gradient(90deg,#fdba74,#93c5fd 8%,#93c5fd 58%,#fdba74 64%,#0f172a 70%)}' +
      '.sky input.wk-range::-moz-range-thumb{width:36px;height:36px;border-radius:50%;background:#fbbf24;border:4px solid #b45309}');
    var st = { hour: 9 };
    var wrap = h('div.sky');
    var svg = S.create(400, 290, { alt: { vi: 'Bầu trời, Mặt Trời, cái cây và bóng cây. Bên phải là phía đông, bên trái là phía tây.', en: 'The sky, the Sun, a tree and its shadow. East is on the right, west is on the left.' } });
    svg.setAttribute('data-role', 'sky-board');
    var value = h('div.wk-value', { 'data-role': 'sky-hour', 'aria-live': 'polite' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'sky-msg' });
    var range = h('input.wk-range', { type: 'range', min: model.MIN, max: model.MAX, step: 1, value: st.hour, 'data-role': 'hour-range', 'aria-label': 'giờ / hour' });
    var minus = h('button.wk-btn', { type: 'button', 'data-role': 'hour-minus', 'aria-label': '−1 giờ / −1 hour' }, '−1');
    var plus = h('button.wk-btn', { type: 'button', 'data-role': 'hour-plus', 'aria-label': '+1 giờ / +1 hour' }, '+1');
    var jumps = [[6, 'hour-6', { vi: 'Sáng 6 giờ', en: 'Morning 6:00' }], [12, 'hour-12', { vi: 'Trưa 12 giờ', en: 'Noon 12:00' }], [20, 'hour-20', { vi: 'Tối 20 giờ', en: 'Evening 20:00' }]];
    var jumpBtns = jumps.map(function (j) {
      var b = h('button.wk-btn', { type: 'button', 'data-role': j[1], 'data-hour': j[0] }, bi(j[2]));
      b.addEventListener('click', function () { set(j[0], true); });
      return b;
    });

    function say(b) { KL.ui.clear(msg).appendChild(bi(b)); if (KL.speak) KL.speak.say(b); }
    function draw() {
      var hr = st.hour;
      svg.innerHTML = scene(hr);
      svg.setAttribute('data-hour', hr);
      svg.setAttribute('data-night', model.isNight(hr) ? '1' : '0');
      svg.setAttribute('data-shadow', Math.round(model.shadowLength(hr, TREE.crownZ)));
      svg.setAttribute('data-shadow-dir', model.shadowDir(hr));
      range.value = hr;
      KL.ui.clear(value).appendChild(bi(hourLabel(hr)));
      minus.disabled = hr <= model.MIN; plus.disabled = hr >= model.MAX;
      jumpBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', jumps[i][0] === hr ? 'true' : 'false'); });
    }
    /** Tell the child what happened, and tick the tasks. Called when a move is finished (not on every slider pixel). */
    function react() {
      var hr = st.hour;
      if (hr === 6) { say({ vi: 'Mặt Trời mọc ở phía đông. Bóng cây ngả dài.', en: 'The Sun rises in the east. The tree shadow is long.' }); ctx.done('morning'); }
      else if (hr === 12) { say({ vi: 'Mặt Trời lên cao. Bóng cây ngắn lại ngay dưới gốc.', en: 'The Sun is high. The tree shadow is short, right under the tree.' }); ctx.done('noon'); }
      else if (hr === 18) say({ vi: 'Mặt Trời lặn ở phía tây. Bóng cây lại dài.', en: 'The Sun sets in the west. The tree shadow is long again.' });
      else if (hr > 18) { say({ vi: 'Mặt Trời lặn ở phía tây. Trời tối, trăng và sao hiện ra.', en: 'The Sun has set in the west. It is dark; the Moon and stars come out.' }); ctx.done('evening'); }
      else if (hr < 12) say({ vi: 'Buổi sáng. Mặt Trời đang lên cao dần.', en: 'Morning. The Sun is climbing higher.' });
      else say({ vi: 'Buổi chiều. Mặt Trời xuống thấp dần, bóng dài ra.', en: 'Afternoon. The Sun is going lower; the shadow grows.' });
    }
    function set(hr, tell) {
      st.hour = Math.max(model.MIN, Math.min(model.MAX, Math.round(hr)));
      draw();
      if (tell) react();
    }
    range.addEventListener('input', function () { set(+range.value, false); });
    range.addEventListener('change', function () { set(+range.value, true); });
    minus.addEventListener('click', function () { set(st.hour - 1, true); });
    plus.addEventListener('click', function () { set(st.hour + 1, true); });

    wrap.appendChild(svg);
    wrap.appendChild(value);
    wrap.appendChild(h('div.sky-step', null, [minus, range, plus]));
    wrap.appendChild(h('div.sky-row', null, jumpBtns));
    wrap.appendChild(msg);
    host.appendChild(wrap);
    draw();
    return { destroy: function () {} };
  }
  daySlider.model = model;
  daySlider.scene = scene;
  KL.registerWidget('s1-sky/day-slider', daySlider);
})(typeof window !== 'undefined' ? window : globalThis);
