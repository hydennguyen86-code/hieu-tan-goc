/* [Opus-A] p7-braking widgets.
 *
 * "p7-braking/stop-lab": a car sees an obstacle 40 m ahead. The child picks the speed, the road (dry / wet)
 * and the driver's reaction time, then presses "Danger!". The road shows two coloured stretches:
 *   reaction (thinking) distance = speed x reaction time            (the car has not braked yet)
 *   braking distance             = v^2 / (2 a), a = mu x g           (constant braking force model)
 * Illustrative numbers (stated as such in the lesson): g = 10 m/s^2, mu dry 0.7, wet 0.4, obstacle 40 m.
 * The pure model is exposed as KL.widgets['p7-braking/stop-lab'].model for unit tests.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var G = 10;
  var ROADS = [
    { id: 'dry', mu: 0.7, name: { vi: 'Đường khô', en: 'Dry road' }, fill: '#57534e' },
    { id: 'wet', mu: 0.4, name: { vi: 'Đường ướt', en: 'Wet road' }, fill: '#475569' }
  ];
  var SPEEDS = [20, 30, 40, 50, 60, 70, 80, 90, 100];   // km/h
  var REACT = [
    { value: 0.5, name: { vi: '0,5 s (rất tập trung)', en: '0.5 s: fully focused' } },
    { value: 1, name: { vi: '1 s (bình thường)', en: '1 s: typical' } },
    { value: 2, name: { vi: '2 s (liếc điện thoại)', en: '2 s: glancing at a phone' } }
  ];
  var OBSTACLE = 40;    // metres ahead when the driver notices it
  var TIME_SCALE = 1.5; // simulated seconds per real second

  var model = {
    G: G, ROADS: ROADS, SPEEDS: SPEEDS, REACT: REACT, OBSTACLE: OBSTACLE,
    road: function (id) { return ROADS.filter(function (r) { return r.id === id; })[0] || ROADS[0]; },
    ms: function (kmh) { return kmh / 3.6; },
    kmh: function (ms) { return ms * 3.6; },
    /** Deceleration while braking (m/s^2): friction-limited, constant. */
    decel: function (roadId) { return model.road(roadId).mu * G; },
    /** Distance covered at full speed before the brakes are even touched: s = v x t. */
    reaction: function (c) { return model.ms(c.speed) * c.react; },
    /** Distance covered while braking from v to 0 at constant deceleration a: v^2 / (2a). */
    braking: function (c) { var v = model.ms(c.speed); return v * v / (2 * model.decel(c.road)); },
    total: function (c) { return model.reaction(c) + model.braking(c); },
    brakeTime: function (c) { return model.ms(c.speed) / model.decel(c.road); },
    stops: function (c, d) { return model.total(c) <= (d == null ? OBSTACLE : d) + 1e-9; },
    /** Speed (km/h) when reaching the obstacle; 0 if the car stops in time. */
    impactSpeed: function (c, d) {
      d = d == null ? OBSTACLE : d;
      var v = model.ms(c.speed), left = d - model.reaction(c);
      if (left <= 0) return c.speed;
      var v2 = v * v - 2 * model.decel(c.road) * left;
      return v2 > 0 ? model.kmh(Math.sqrt(v2)) : 0;
    },
    /** State t seconds after the driver sees the danger (ignores the obstacle). */
    at: function (c, t) {
      var v = model.ms(c.speed), tr = c.react, a = model.decel(c.road), tb = v / a;
      if (t <= tr) return { x: v * t, v: v, phase: 'react' };
      var u = Math.min(t - tr, tb);
      return { x: v * tr + v * u - a * u * u / 2, v: Math.max(0, v - a * u), phase: u >= tb ? 'stopped' : 'brake' };
    },
    /** Largest speed in SPEEDS that still stops before the obstacle. */
    maxSafe: function (road, react, d) {
      var best = null;
      SPEEDS.forEach(function (s) { if (model.stops({ speed: s, road: road, react: react }, d)) best = s; });
      return best;
    }
  };

  function num(n, d) {
    var s = (Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d);
    return { vi: s.replace('.', ','), en: s };
  }

  function stopLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var W = 640, H = 296, X0 = 64, X1 = 616, VIEW = 90, ROAD_Y = 98, ROAD_H = 64;
    var REACT_COL = '#7c3aed', BRAKE_COL = C.red;
    var cfg = { speed: 50, road: 'dry', react: 1 };
    var t = 0, running = false, done = false, crashed = false, runs = [], last = '';

    KL.ui.addStyle('p7-braking', '.bk-log{margin:.2rem 0 0;padding-left:1.3rem;font-size:.85rem;font-weight:700;min-height:1.4rem}' +
      '.bk-log li{margin:.15rem 0}.bk-go{margin-top:.6rem;display:flex;flex-wrap:wrap;gap:.5rem}' +
      '.bk-go .wk-btn{border-color:var(--subj,#2563eb)}.bk-logbox{margin-top:.6rem}');

    function px(m) { return X0 + (X1 - X0) * m / VIEW; }

    var svg = S.create(W, H, { alt: { vi: 'Một chiếc ô tô trên đường, phía trước 40 m có vật cản. Đoạn đường màu tím là quãng đường phản ứng, màu đỏ là quãng đường phanh.', en: 'A car on a road with an obstacle 40 m ahead. The purple stretch is the thinking distance, the red stretch is the braking distance.' } });
    var gRoad = el('g'), gBars = el('g'), gCar = el('g'), gObs = el('g'), gLabels = el('g');
    [gRoad, gBars, gObs, gCar, gLabels].forEach(function (n) { svg.appendChild(n); });

    function drawRoad() {
      var r = model.road(cfg.road);
      S.clear(gRoad);
      gRoad.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#f8fafc' }));
      gRoad.appendChild(el('rect', { x: 0, y: ROAD_Y, width: W, height: ROAD_H, fill: r.fill }));
      for (var x = 0; x < W; x += 48) gRoad.appendChild(el('rect', { x: x, y: ROAD_Y + ROAD_H / 2 - 2, width: 26, height: 4, fill: '#f8fafc', opacity: 0.8 }));
      if (cfg.road === 'wet') {
        for (var k = 0; k < 14; k++) {
          var cx = 30 + k * 46 + (k % 2) * 12, cy = ROAD_Y + 12 + (k % 3) * 18;
          gRoad.appendChild(el('ellipse', { cx: cx, cy: cy, rx: 13, ry: 3.5, fill: '#93c5fd', opacity: 0.7 }));
        }
        for (var j = 0; j < 22; j++) gRoad.appendChild(el('line', { x1: 14 + j * 29, y1: 38 + (j % 2) * 14, x2: 9 + j * 29, y2: 48 + (j % 2) * 14, stroke: '#60a5fa', 'stroke-width': 2.5, 'stroke-linecap': 'round' }));
      }
      // distance ruler
      for (var m = 0; m <= VIEW; m += 10) {
        gRoad.appendChild(el('line', { x1: px(m), y1: ROAD_Y + ROAD_H, x2: px(m), y2: ROAD_Y + ROAD_H + 8, stroke: C.muted, 'stroke-width': 2.5 }));
        if (m % 30 === 0) gRoad.appendChild(el('text', { x: px(m), y: ROAD_Y + ROAD_H + 30, 'text-anchor': 'middle', 'font-size': 27, fill: C.muted, text: m + ' m' }));
      }
      gRoad.appendChild(S.biText(12, 28, { vi: 'Thấy nguy hiểm ở đây', en: 'Danger seen here' }, { size: 27, weight: 700, fill: C.ink, anchor: 'start' }));
      // legend
      gRoad.appendChild(el('rect', { x: 356, y: 12, width: 16, height: 16, rx: 2, fill: REACT_COL }));
      gRoad.appendChild(S.biText(378, 28, { vi: 'phản ứng', en: 'thinking' }, { size: 27, weight: 800, fill: REACT_COL, anchor: 'start' }));
      gRoad.appendChild(el('rect', { x: 518, y: 12, width: 16, height: 16, rx: 2, fill: BRAKE_COL }));
      gRoad.appendChild(S.biText(540, 28, { vi: 'phanh', en: 'braking' }, { size: 27, weight: 800, fill: BRAKE_COL, anchor: 'start' }));
      gRoad.appendChild(el('line', { x1: px(0), y1: 36, x2: px(0), y2: ROAD_Y + ROAD_H, stroke: C.ink, 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }));
      // obstacle: a striped barrier
      S.clear(gObs);
      var ox = px(OBSTACLE);
      gObs.appendChild(el('rect', { x: ox, y: ROAD_Y + 4, width: 14, height: ROAD_H - 8, fill: '#fde047', stroke: '#713f12', 'stroke-width': 2.5 }));
      for (var s = 0; s < 4; s++) gObs.appendChild(el('rect', { x: ox, y: ROAD_Y + 8 + s * 14, width: 14, height: 6, fill: '#1e293b' }));
      gObs.appendChild(S.biText(ox + 7, 70, { vi: 'Vật cản 40 m', en: 'Obstacle 40 m' }, { size: 27, weight: 800, fill: '#713f12' }));
      gObs.appendChild(el('line', { x1: ox + 7, y1: 36, x2: ox + 7, y2: ROAD_Y, stroke: '#713f12', 'stroke-width': 2.5, 'stroke-dasharray': '4 4' }));
    }

    function car(xFront) {
      S.clear(gCar);
      var x = px(xFront), y = ROAD_Y + 14, w = 62;
      gCar.appendChild(el('rect', { x: x - w, y: y + 8, width: w, height: 22, rx: 6, fill: '#2563eb', stroke: '#1e3a8a', 'stroke-width': 2.5 }));
      gCar.appendChild(el('path', { d: 'M' + (x - w + 12) + ',' + (y + 8) + ' L' + (x - w + 20) + ',' + (y - 6) + ' L' + (x - 18) + ',' + (y - 6) + ' L' + (x - 8) + ',' + (y + 8) + ' Z', fill: '#bfdbfe', stroke: '#1e3a8a', 'stroke-width': 2.5 }));
      [x - w + 14, x - 14].forEach(function (cx) { gCar.appendChild(el('circle', { cx: cx, cy: y + 31, r: 7, fill: '#0f172a' })); });
      if (crashed) {
        var pts = [], R1 = 26, R2 = 12;
        for (var i = 0; i < 16; i++) { var a = i * Math.PI / 8, rr = i % 2 ? R2 : R1; pts.push((x + 4 + rr * Math.cos(a)).toFixed(1) + ',' + (y + 14 + rr * Math.sin(a)).toFixed(1)); }
        gCar.appendChild(el('polygon', { points: pts.join(' '), fill: '#fb923c', stroke: '#b91c1c', 'stroke-width': 2.5 }));
      }
    }

    function bar(y, from, to, color) {
      var a = Math.max(0, from), b = Math.min(VIEW, to);
      if (b > a) gBars.appendChild(el('rect', { x: px(a), y: y, width: px(b) - px(a), height: 12, rx: 3, fill: color }));
      if (to > VIEW) gBars.appendChild(el('path', { d: 'M' + (px(VIEW) + 2) + ',' + (y - 3) + ' l10,9 l-10,9 z', fill: color }));
    }

    function drawBars(x) {
      S.clear(gBars); S.clear(gLabels);
      var rd = model.reaction(cfg), br = model.braking(cfg), y1 = ROAD_Y - 22, y2 = ROAD_Y - 22;
      if (!running && !done) return;
      bar(y1, 0, Math.min(x, rd), REACT_COL);
      if (x > rd) bar(y2, rd, x, BRAKE_COL);
      if (done) {
        // the full stopping distance "if there were no obstacle"
        var yA = ROAD_Y + ROAD_H + 38;
        bar(yA, 0, rd, REACT_COL);
        bar(yA, rd, rd + br, BRAKE_COL);
        gLabels.appendChild(S.biText(12, yA + 42, { vi: 'Nếu không có vật cản, xe dừng sau ' + num(rd + br, 1).vi + ' m', en: 'With no obstacle the car would stop after ' + num(rd + br, 1).en + ' m' },
          { size: 27, weight: 800, fill: C.ink, anchor: 'start' }));
      }
    }

    /* ---------- controls ---------- */
    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); reset(); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }
    var controls = h('div.wk-controls', null, [
      seg({ vi: 'Tốc độ (km/h)', en: 'Speed (km/h)' }, SPEEDS.map(function (s) { return { value: s, label: String(s) }; }), function () { return cfg.speed; }, function (v) { cfg.speed = v; }, 'speed'),
      seg({ vi: 'Mặt đường', en: 'Road surface' }, ROADS.map(function (r) { return { value: r.id, label: r.name }; }), function () { return cfg.road; }, function (v) { cfg.road = v; }, 'road'),
      seg({ vi: 'Thời gian phản ứng của người lái', en: 'Driver reaction time' }, REACT.map(function (r) { return { value: r.value, label: r.name }; }), function () { return cfg.react; }, function (v) { cfg.react = v; }, 'react')
    ]);
    var readout = h('div.wk-readout');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var log = h('ol.bk-log');
    var goRow = h('div.bk-go', null, [
      h('button.wk-btn', { type: 'button', 'data-role': 'go', onclick: function () { go(); } }, bi({ vi: 'Nguy hiểm! (bắt đầu)', en: 'Danger! (start)' })),
      h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () { reset(); } }, bi({ vi: 'Làm lại', en: 'Reset' }))
    ]);
    host.appendChild(svg); host.appendChild(goRow); host.appendChild(readout); host.appendChild(msg); host.appendChild(controls);
    host.appendChild(h('div.bk-logbox', null, [bi({ vi: 'Sổ ghi các lần thử (mới nhất ở trên)', en: 'Log of your tries (newest first)' }, 'span', 'wk-label'), log]));

    function setMsg(text) {
      if (msg.getAttribute('data-key') === text.vi) return;
      msg.setAttribute('data-key', text.vi);
      KL.ui.clear(msg).appendChild(bi(text));
    }
    function reset() {
      t = 0; running = false; done = false; crashed = false; last = '';
      drawRoad(); car(0); drawBars(0); setReadout(model.at(cfg, 0));
      setMsg({ vi: 'Con chọn tốc độ, mặt đường, thời gian phản ứng rồi bấm "Nguy hiểm!". Xe có dừng kịp trước vật cản không?', en: 'Choose a speed, road and reaction time, then press "Danger!". Does the car stop before the obstacle?' });
    }
    function go() { t = 0; done = false; crashed = false; running = true; last = ''; }

    function setReadout(st) {
      KL.ui.clear(readout);
      [
        { vi: 'Tốc độ lúc này: ' + num(model.kmh(st.v), 0).vi + ' km/h', en: 'Speed now: ' + num(model.kmh(st.v), 0).en + ' km/h' },
        { vi: 'Quãng đường phản ứng: ' + num(model.reaction(cfg), 1).vi + ' m', en: 'Thinking distance: ' + num(model.reaction(cfg), 1).en + ' m' },
        { vi: 'Quãng đường phanh: ' + num(model.braking(cfg), 1).vi + ' m', en: 'Braking distance: ' + num(model.braking(cfg), 1).en + ' m' }
      ].forEach(function (x) { readout.appendChild(bi(x, 'span', 'wk-value')); });
    }

    function record() {
      var c = { speed: cfg.speed, road: cfg.road, react: cfg.react }, ok = model.stops(c);
      var rd = model.reaction(c), br = model.braking(c), road = model.road(c.road);
      runs.push({ speed: c.speed, road: c.road, react: c.react, ok: ok, rd: rd, br: br });
      var row = h('li', null, bi({
        vi: c.speed + ' km/h, ' + road.name.vi.toLowerCase() + ', phản ứng ' + num(c.react, 1).vi + ' s: ' + num(rd, 1).vi + ' m + ' + num(br, 1).vi + ' m = ' + num(rd + br, 1).vi + ' m, ' + (ok ? 'dừng kịp' : 'đâm vào vật cản'),
        en: c.speed + ' km/h, ' + road.name.en.toLowerCase() + ', reaction ' + num(c.react, 1).en + ' s: ' + num(rd, 1).en + ' m + ' + num(br, 1).en + ' m = ' + num(rd + br, 1).en + ' m, ' + (ok ? 'stopped in time' : 'hit the obstacle') }));
      log.insertBefore(row, log.firstChild);
      while (log.children.length > 6) log.removeChild(log.lastChild);
      // explore tasks (ids match lesson.js steps.explore.tasks)
      var found = function (f) { return runs.some(function (a) { return runs.some(function (b) { return f(a, b); }); }); };
      if (found(function (a, b) { return a.road === 'wet' && b.road === 'wet' && a.react === 1 && b.react === 1 && a.ok && !b.ok && b.speed === a.speed + 10; })) ctx.done('wet-max');
      var dbl = runs.filter(function (b) { return runs.some(function (a) { return a.road === b.road && a.react === b.react && b.speed === 2 * a.speed; }); });
      if (dbl.length) ctx.done('double');
      if (found(function (a, b) { return a.speed === b.speed && a.react === b.react && a.road !== b.road; })) ctx.done('wet');
      if (found(function (a, b) { return a.speed === b.speed && a.road === b.road && a.react !== b.react; })) ctx.done('phone');
      var me = runs[runs.length - 1], half = runs.filter(function (a) { return a.road === me.road && a.react === me.react && me.speed === 2 * a.speed; })[0];
      return { ok: ok, half: half };
    }

    function finishMsg(res) {
      var c = cfg, extra = { vi: '', en: '' };
      if (res.half) extra = { vi: ' So với ' + res.half.speed + ' km/h, quãng đường phản ứng gấp ' + num(model.reaction(c) / res.half.rd, 1).vi + ' lần, còn quãng đường phanh gấp ' + num(model.braking(c) / res.half.br, 1).vi + ' lần!',
        en: ' Compared with ' + res.half.speed + ' km/h: thinking distance x' + num(model.reaction(c) / res.half.rd, 1).en + ', braking distance x' + num(model.braking(c) / res.half.br, 1).en + '!' };
      if (res.ok) setMsg({ vi: 'Dừng kịp, còn cách vật cản ' + num(OBSTACLE - model.total(c), 1).vi + ' m.' + extra.vi, en: 'Stopped in time, ' + num(OBSTACLE - model.total(c), 1).en + ' m before the obstacle.' + extra.en });
      else setMsg({ vi: 'Không dừng kịp. Xe đâm vào vật cản với tốc độ khoảng ' + num(model.impactSpeed(c), 0).vi + ' km/h.' + extra.vi, en: 'Too late: the car hits the obstacle at about ' + num(model.impactSpeed(c), 0).en + ' km/h.' + extra.en });
    }

    function frame(dt) {
      if (!running) return;
      t += dt * TIME_SCALE;
      var st = model.at(cfg, t), x = st.x;
      if (x >= OBSTACLE && !model.stops(cfg)) { x = OBSTACLE; crashed = true; }
      var sig = x.toFixed(2) + st.phase + crashed;
      if (sig !== last) {
        last = sig;
        car(x); drawBars(x); setReadout(crashed ? { v: model.ms(model.impactSpeed(cfg)) } : st);
        if (!crashed) setMsg(st.phase === 'react' ? { vi: 'Người lái đang phản ứng, xe chưa phanh nên vẫn chạy nguyên tốc độ.', en: 'The driver is reacting: the car has NOT braked yet and keeps its full speed.' }
          : { vi: 'Xe đang phanh, ma sát giữa lốp và đường làm xe chậm dần.', en: 'Braking: tyre-road friction slows the car down gradually.' });
      }
      if (crashed || st.phase === 'stopped') {
        running = false; done = true;
        car(x); drawBars(x);
        finishMsg(record());
      }
    }

    reset();
    var stopAnim = S.animate(host, frame);
    return { destroy: function () { stopAnim(); } };
  }
  stopLab.model = model;

  KL.registerWidget('p7-braking/stop-lab', stopLab);
})(typeof window !== 'undefined' ? window : globalThis);
