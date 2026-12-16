/* [Opus-A] p7-speed widgets.
 *
 * "p7-speed/race": two runners on a 120 m straight track; the child sets each runner's speed, start delay and
 * an optional 3 s rest half way. Pressing Run animates both runners and draws their distance-time graph live.
 * A "mystery" mode hides the speeds so the child must read who is faster from the graph's steepness.
 * Model (illustrative numbers): each runner moves at constant speed v while moving, starts/stops instantly
 * (stated as a simplification in the lesson). Speed always >= 0, so the distance travelled never decreases.
 * The pure model is exposed as KL.widgets['p7-speed/race'].model for unit tests.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var TRACK = 120;      // metres
  var REST_AT = 60;     // a resting runner stops here
  var REST = 3;         // seconds of rest
  var SPEED_UP = 4;     // simulated seconds per real second
  var V_MIN = 2, V_MAX = 12;
  var MYSTERY_SPEEDS = [3, 4, 5, 6, 8, 10];

  var model = {
    TRACK: TRACK, REST_AT: REST_AT, REST: REST, V_MIN: V_MIN, V_MAX: V_MAX,
    /** Time (s, from the shared start signal) at which the runner crosses the finish line. r = { v, delay, rest } */
    finishTime: function (r) { return (r.delay || 0) + TRACK / r.v + (r.rest || 0); },
    /** Corners of the piecewise-linear distance-time graph: [{t, s}] from t = 0 to the finish. */
    breakpoints: function (r) {
      var d = r.delay || 0, pts = [{ t: 0, s: 0 }];
      if (d > 0) pts.push({ t: d, s: 0 });
      if (r.rest) {
        var tHalf = d + REST_AT / r.v;
        pts.push({ t: tHalf, s: REST_AT }, { t: tHalf + r.rest, s: REST_AT });
      }
      pts.push({ t: model.finishTime(r), s: TRACK });
      return pts;
    },
    /** Distance travelled (m) at time t. Never decreases, never exceeds the track length. */
    position: function (r, t) {
      var p = model.breakpoints(r);
      if (t <= 0) return 0;
      for (var i = 1; i < p.length; i++) {
        if (t <= p[i].t) {
          var a = p[i - 1], b = p[i];
          return b.t === a.t ? b.s : a.s + (b.s - a.s) * (t - a.t) / (b.t - a.t);
        }
      }
      return TRACK;
    },
    /** Speed at the instant t (m/s): v while moving, 0 while waiting, resting or finished. */
    speedAt: function (r, t) {
      var p = model.breakpoints(r);
      for (var i = 1; i < p.length; i++) {
        if (t >= p[i - 1].t && t < p[i].t) return p[i].s > p[i - 1].s ? r.v : 0;
      }
      return 0;
    },
    /** Average speed = total distance / total time taken. */
    average: function (s, t) { return t > 0 ? s / t : 0; },
    /** Average speed of a whole run, counted from the runner's own start to the finish (rest included). */
    runAverage: function (r) { return model.average(TRACK, model.finishTime(r) - (r.delay || 0)); },
    toKmh: function (ms) { return ms * 3.6; },
    toMs: function (kmh) { return kmh / 3.6; },
    /** Who is faster while moving: 'a' | 'b' | 'same'. */
    faster: function (a, b) { return a.v > b.v ? 'a' : b.v > a.v ? 'b' : 'same'; },
    sameFinish: function (a, b) { return Math.abs(model.finishTime(a) - model.finishTime(b)) < 1e-6; },
    /** Graph time axis: round the slower finish up to 10 s (20..70 s). */
    axisMax: function (a, b) { return Math.min(70, Math.max(20, Math.ceil(Math.max(model.finishTime(a), model.finishTime(b)) / 10) * 10)); },
    /** Mystery pair: two different speeds; rnd() in [0,1). */
    mystery: function (rnd) {
      rnd = rnd || Math.random;
      var i = Math.floor(rnd() * MYSTERY_SPEEDS.length), j = Math.floor(rnd() * (MYSTERY_SPEEDS.length - 1));
      if (j >= i) j++;
      return { a: { v: MYSTERY_SPEEDS[i], delay: Math.floor(rnd() * 3), rest: 0 }, b: { v: MYSTERY_SPEEDS[j], delay: Math.floor(rnd() * 3), rest: 0 } };
    }
  };

  function num(n, d) {
    var s = (Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d);
    if (d > 0) s = s.replace(/\.?0+$/, '');
    return { vi: s.replace('.', ','), en: s };
  }

  function race(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var W = 640, H = 590;
    var TX0 = 46, TX1 = 600;                       // track start / finish x
    var GX0 = 86, GX1 = 610, GY0 = 492, GY1 = 248;  // graph plot box (y0 = bottom)
    var RUN = {
      a: { id: 'a', color: C.blue, name: { vi: 'Bạn A', en: 'Runner A' }, lane: 78 },
      b: { id: 'b', color: C.orange, name: { vi: 'Bạn B', en: 'Runner B' }, lane: 132 }
    };
    var cfg = { a: { v: 6, delay: 0, rest: 0 }, b: { v: 4, delay: 0, rest: 0 } };
    var mystery = null, guessed = false;
    var simT = 0, running = false, finished = false, last = '';

    KL.ui.addStyle('p7-speed', '.sp-cards{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.6rem}' +
      '.sp-card{flex:1 1 260px;min-width:0;border:2px solid var(--line);border-radius:14px;padding:.5rem .7rem;display:grid;gap:.4rem}' +
      '.sp-card h4{margin:0;font-size:.95rem}.sp-row{display:flex;gap:.5rem;align-items:center}.sp-row .wk-range{flex:1;min-width:0}' +
      '.sp-v{font-weight:800;min-width:4.5rem;text-align:right}.sp-btns{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}' +
      '.sp-guess{margin-top:.5rem;display:none}.sp-guess.on{display:block}.sp-card.hidden-v .wk-range{visibility:hidden}');

    var svg = S.create(W, H, { alt: { vi: 'Đường chạy của hai bạn A và B, bên dưới là đồ thị quãng đường theo thời gian của hai bạn', en: 'Track of runners A and B, with their distance-time graph below' } });
    var gStatic = el('g'), gTrack = el('g'), gGraph = el('g'), gLines = el('g'), gDots = el('g'), gTime = el('g');
    [gStatic, gTrack, gGraph, gLines, gDots, gTime].forEach(function (n) { svg.appendChild(n); });
    var lineA = el('polyline', { fill: 'none', stroke: C.blue, 'stroke-width': 4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
    var lineB = el('polyline', { fill: 'none', stroke: C.orange, 'stroke-width': 4, 'stroke-dasharray': '10 6', 'stroke-linejoin': 'round' });
    gLines.appendChild(lineA); gLines.appendChild(lineB);

    function tx(m) { return TX0 + (TX1 - TX0) * m / TRACK; }
    var tMax = 30;
    function gx(t) { return GX0 + (GX1 - GX0) * t / tMax; }
    function gy(s) { return GY0 - (GY0 - GY1) * s / TRACK; }

    function marker(id, x, y, big) {
      var r = RUN[id], k = big ? 1 : 0.85, g = el('g');
      if (id === 'a') g.appendChild(el('circle', { cx: x, cy: y, r: 19 * k, fill: r.color, stroke: '#1e3a8a', 'stroke-width': 2.5 }));
      else g.appendChild(el('rect', { x: x - 18 * k, y: y - 18 * k, width: 36 * k, height: 36 * k, rx: 5, fill: r.color, stroke: '#7c2d12', 'stroke-width': 2.5 }));
      g.appendChild(el('text', { x: x, y: y + 9, 'text-anchor': 'middle', 'font-size': 27, 'font-weight': 800, fill: '#fff', text: id.toUpperCase() }));
      return g;
    }

    function drawStatic() {
      S.clear(gStatic);
      gStatic.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#f8fafc' }));
      // track
      gStatic.appendChild(el('rect', { x: TX0 - 20, y: 52, width: TX1 - TX0 + 40, height: 108, rx: 12, fill: '#fde4cf' }));
      [105, 159].forEach(function (y) { gStatic.appendChild(el('line', { x1: TX0 - 20, y1: y, x2: TX1 + 20, y2: y, stroke: '#fff', 'stroke-width': 3 })); });
      gStatic.appendChild(el('line', { x1: TX0 - 20, y1: 52, x2: TX1 + 20, y2: 52, stroke: '#fff', 'stroke-width': 3 }));
      gStatic.appendChild(el('line', { x1: TX0, y1: 52, x2: TX0, y2: 160, stroke: C.ink, 'stroke-width': 3 }));
      for (var i = 0; i < 6; i++) gStatic.appendChild(el('rect', { x: TX1 - 4, y: 52 + i * 18, width: 8, height: 9, fill: C.ink }));
      for (var m = 20; m < TRACK; m += 20) {
        gStatic.appendChild(el('line', { x1: tx(m), y1: 154, x2: tx(m), y2: 160, stroke: C.muted, 'stroke-width': 2.5 }));
        if (m === 40 || m === 80) gStatic.appendChild(el('text', { x: tx(m), y: 188, 'text-anchor': 'middle', 'font-size': 27, fill: C.muted, text: m + ' m' }));
      }
      gStatic.appendChild(S.biText(TX0, 32, { vi: 'Xuất phát', en: 'Start' }, { size: 27, weight: 700, fill: C.ink, anchor: 'start' }));
      gStatic.appendChild(S.biText(TX1, 32, { vi: 'Đích 120 m', en: 'Finish 120 m' }, { size: 27, weight: 700, fill: C.ink, anchor: 'end' }));
    }

    function drawAxes() {
      S.clear(gGraph);
      gGraph.appendChild(el('rect', { x: GX0, y: GY1, width: GX1 - GX0, height: GY0 - GY1, fill: '#fff', stroke: C.line, 'stroke-width': 2 }));
      for (var s = 0; s <= TRACK; s += 20) {
        gGraph.appendChild(el('line', { x1: GX0, y1: gy(s), x2: GX1, y2: gy(s), stroke: '#e2e8f0', 'stroke-width': 1.5 }));
        if (s % 40 === 0) gGraph.appendChild(el('text', { x: GX0 - 10, y: gy(s) + 9, 'text-anchor': 'end', 'font-size': 27, fill: C.muted, text: String(s) }));
      }
      var tStep = tMax > 30 ? 10 : 5;
      for (var t = 0; t <= tMax; t += tStep) {
        gGraph.appendChild(el('line', { x1: gx(t), y1: GY0, x2: gx(t), y2: GY1, stroke: '#e2e8f0', 'stroke-width': 1.5 }));
        gGraph.appendChild(el('text', { x: gx(t), y: GY0 + 28, 'text-anchor': 'middle', 'font-size': 27, fill: C.muted, text: String(t) }));
      }
      gGraph.appendChild(S.biText(GX1, GY0 + 62, { vi: 'Thời gian (s)', en: 'Time (s)' }, { size: 27, weight: 700, fill: C.ink, anchor: 'end' }));
      gGraph.appendChild(S.biText(GX0 - 70, GY1 - 24, { vi: 'Quãng đường (m)', en: 'Distance (m)' }, { size: 27, weight: 700, fill: C.ink, anchor: 'start' }));
      // legend
      gGraph.appendChild(el('line', { x1: GX1 - 200, y1: GY1 + 26, x2: GX1 - 165, y2: GY1 + 26, stroke: C.blue, 'stroke-width': 4 }));
      gGraph.appendChild(el('text', { x: GX1 - 158, y: GY1 + 35, 'font-size': 27, 'font-weight': 700, fill: C.blue, text: 'A' }));
      gGraph.appendChild(el('line', { x1: GX1 - 110, y1: GY1 + 26, x2: GX1 - 75, y2: GY1 + 26, stroke: C.orange, 'stroke-width': 4, 'stroke-dasharray': '8 5' }));
      gGraph.appendChild(el('text', { x: GX1 - 68, y: GY1 + 35, 'font-size': 27, 'font-weight': 700, fill: C.orange, text: 'B' }));
    }

    /* ---------- controls ---------- */
    var controlsBy = {};
    function seg(options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); reset(); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return { node: box, draw: draw };
    }
    function card(id) {
      var r = RUN[id], c = cfg[id];
      var vOut = h('span.sp-v');
      var range = h('input.wk-range', { type: 'range', min: V_MIN, max: V_MAX, step: 1, value: c.v, 'data-role': 'speed-' + id,
        'aria-label': KL.i18n.plain({ vi: 'Tốc độ của ' + r.name.vi + ' (m/s)', en: 'Speed of ' + r.name.en + ' (m/s)' }) });
      range.addEventListener('input', function () { if (mystery) leaveMystery(); cfg[id].v = parseInt(range.value, 10); reset(); showV(); });
      function showV() { vOut.textContent = mystery ? '? m/s' : cfg[id].v + ' m/s'; }
      var delay = seg([0, 1, 2, 3, 4, 5].map(function (d) { return { value: d, label: d + ' s' }; }), function () { return cfg[id].delay; },
        function (v) { if (mystery) leaveMystery(); cfg[id].delay = v; }, 'delay-' + id);
      var rest = seg([{ value: 0, label: { vi: 'Không', en: 'No' } }, { value: REST, label: { vi: 'Nghỉ 3 s ở mốc 60 m', en: 'Rest 3 s at 60 m' } }],
        function () { return cfg[id].rest; }, function (v) { if (mystery) leaveMystery(); cfg[id].rest = v; }, 'rest-' + id);
      var box = h('div.sp-card', { 'data-runner': id }, [
        h('h4', { style: 'color:' + r.color }, bi({ vi: r.name.vi + (id === 'a' ? ' (hình tròn, nét liền)' : ' (hình vuông, nét đứt)'), en: r.name.en + (id === 'a' ? ' (circle, solid line)' : ' (square, dashed line)') })),
        h('div.wk-group', null, [bi({ vi: 'Tốc độ khi chạy', en: 'Running speed' }, 'span', 'wk-label'), h('div.sp-row', null, [range, vOut])]),
        h('div.wk-group', null, [bi({ vi: 'Xuất phát muộn', en: 'Start delay' }, 'span', 'wk-label'), delay.node]),
        h('div.wk-group', null, [bi({ vi: 'Nghỉ giữa đường', en: 'Rest on the way' }, 'span', 'wk-label'), rest.node])
      ]);
      controlsBy[id] = { range: range, showV: showV, delay: delay, rest: rest, box: box };
      showV();
      return box;
    }

    var readout = h('div.wk-readout');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var guessBox = h('div.sp-guess.wk-group', { 'data-role': 'guess' }, [
      bi({ vi: 'Chỉ nhìn đồ thị, ai chạy nhanh hơn?', en: 'Looking only at the graph: who runs faster?' }, 'span', 'wk-label'),
      h('div.wk-seg', null, ['a', 'b'].map(function (id) {
        return h('button', { type: 'button', 'data-value': id, onclick: function () { guess(id); } }, bi(RUN[id].name));
      }))
    ]);
    var btns = h('div.sp-btns', null, [
      h('button.wk-btn', { type: 'button', 'data-role': 'run', onclick: function () { start(); } }, bi({ vi: 'Chạy!', en: 'Run!' })),
      h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () { reset(); } }, bi({ vi: 'Về vạch xuất phát', en: 'Back to start' })),
      h('button.wk-btn', { type: 'button', 'data-role': 'mystery', onclick: function () { enterMystery(); } }, bi({ vi: 'Đố vui (giấu tốc độ)', en: 'Puzzle: hide the speeds' }))
    ]);

    host.appendChild(svg); host.appendChild(btns); host.appendChild(readout); host.appendChild(msg); host.appendChild(guessBox);
    host.appendChild(h('div.sp-cards', null, [card('a'), card('b')]));

    function runners() { return mystery || cfg; }

    function setMsg(text) {
      var key = text.vi;
      if (msg.getAttribute('data-key') === key) return;
      msg.setAttribute('data-key', key);
      KL.ui.clear(msg).appendChild(bi(text));
    }

    function reset() {
      running = false; finished = false; simT = 0; last = '';
      tMax = model.axisMax(runners().a, runners().b);
      drawAxes();
      guessBox.classList.remove('on');
      render();
      if (mystery) setMsg({ vi: 'Tốc độ đã bị giấu. Bấm "Chạy!" rồi nhìn đồ thị để đoán.', en: 'The speeds are hidden. Press "Run!" and read the graph to guess.' });
      else setMsg({ vi: 'Chỉnh tốc độ và lúc xuất phát của hai bạn, rồi bấm "Chạy!".', en: 'Set the speed and start time of both runners, then press "Run!".' });
    }
    function start() {
      if (finished || simT > 0) { simT = 0; finished = false; last = ''; }
      running = true; guessBox.classList.remove('on');
      setMsg({ vi: 'Đang chạy... Nhìn đồ thị được vẽ dần theo thời gian.', en: 'Running... Watch the graph being drawn as time passes.' });
    }
    function enterMystery() {
      mystery = model.mystery(); guessed = false;
      ['a', 'b'].forEach(function (id) { controlsBy[id].box.classList.add('hidden-v'); controlsBy[id].showV(); });
      reset(); start();
    }
    function leaveMystery() {
      mystery = null;
      ['a', 'b'].forEach(function (id) { controlsBy[id].box.classList.remove('hidden-v'); controlsBy[id].showV(); controlsBy[id].delay.draw(); controlsBy[id].rest.draw(); });
    }
    function guess(id) {
      if (!mystery || !finished) return;
      var m = mystery, right = model.faster(m.a, m.b);
      if (id === right) {
        guessed = true; render();
        setMsg({ vi: 'Đúng! Đường của ' + RUN[id].name.vi + ' dốc hơn, nên mỗi giây lên cao hơn, tức là đi được nhiều mét hơn. Tốc độ thật là A ' + m.a.v + ' m/s, B ' + m.b.v + ' m/s.',
          en: 'Right! ' + RUN[id].name.en + '\'s line is steeper: it climbs more each second, so it covers more metres. Real speeds: A ' + m.a.v + ' m/s, B ' + m.b.v + ' m/s.' });
        ctx.done('read');
      } else {
        setMsg({ vi: 'Chưa đúng. Con đừng nhìn đường nào nằm cao hơn hay về đích trước, vì bạn xuất phát sớm có thể ở cao hơn dù chậm hơn. Hãy so độ dốc của hai đoạn đang đi.',
          en: 'Not quite. Do not look at which line is higher or which finishes first: an early starter can be higher yet slower. Compare how STEEP the moving parts are.' });
      }
    }

    function polyPoints(r) {
      var pts = model.breakpoints(r).filter(function (p) { return p.t < simT; });
      pts.push({ t: Math.min(simT, model.finishTime(r)), s: model.position(r, simT) });
      return pts.map(function (p) { return gx(p.t).toFixed(1) + ',' + gy(p.s).toFixed(1); }).join(' ');
    }

    function render() {
      var R = runners();
      S.clear(gTrack); S.clear(gDots); S.clear(gTime);
      if (R.a.rest || R.b.rest) {
        gTrack.appendChild(el('line', { x1: tx(REST_AT), y1: 40, x2: tx(REST_AT), y2: 148, stroke: '#7c3aed', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }));
      }
      ['a', 'b'].forEach(function (id) {
        var r = R[id], s = model.position(r, simT);
        gTrack.appendChild(marker(id, tx(s), RUN[id].lane, true));
        if (simT > 0) gDots.appendChild(marker(id, gx(Math.min(simT, model.finishTime(r))), gy(s), false));
      });
      lineA.setAttribute('points', simT > 0 ? polyPoints(R.a) : '');
      lineB.setAttribute('points', simT > 0 ? polyPoints(R.b) : '');
      if (simT > 0 && simT < tMax) gTime.appendChild(el('line', { x1: gx(simT), y1: GY0, x2: gx(simT), y2: GY1, stroke: '#94a3b8', 'stroke-width': 2, 'stroke-dasharray': '3 4' }));
      // readout
      KL.ui.clear(readout);
      readout.appendChild(bi({ vi: 'Thời gian: ' + num(simT, 1).vi + ' s', en: 'Time: ' + num(simT, 1).en + ' s' }, 'span', 'wk-value'));
      ['a', 'b'].forEach(function (id) {
        var r = R[id], s = model.position(r, simT), v = model.speedAt(r, simT);
        var vTxt = mystery && !guessed ? { vi: '?', en: '?' } : num(v, 0);
        readout.appendChild(bi({ vi: id.toUpperCase() + ': đã đi ' + num(s, 1).vi + ' m, lúc này ' + vTxt.vi + ' m/s', en: id.toUpperCase() + ': ' + num(s, 1).en + ' m so far, now ' + vTxt.en + ' m/s' }, 'span', 'wk-value'));
      });
    }

    function finish() {
      running = false; finished = true;
      var R = runners(), a = R.a, b = R.b, fa = model.finishTime(a), fb = model.finishTime(b);
      if (a.v !== b.v) ctx.done('run');
      if (a.rest || b.rest) ctx.done('flat');
      if (mystery) {
        guessBox.classList.add('on');
        setMsg({ vi: 'Cả hai đã về đích. Ai nhanh hơn? Chọn bên dưới.', en: 'Both have finished. Who is faster? Choose below.' });
        return;
      }
      function avg(id, r, f) {
        var av = model.runAverage(r);
        return { vi: id + ' về đích ở giây ' + num(f, 2).vi + ', tốc độ trung bình ' + num(av, 2).vi + ' m/s (' + num(model.toKmh(av), 1).vi + ' km/h)',
          en: id + ' finished at ' + num(f, 2).en + ' s; average speed ' + num(av, 2).en + ' m/s (' + num(model.toKmh(av), 1).en + ' km/h)' };
      }
      var A = avg('A', a, fa), B = avg('B', b, fb), note;
      if (model.sameFinish(a, b) && a.delay !== b.delay) {
        ctx.done('tie');
        note = { vi: ' Hai bạn về đích cùng lúc dù xuất phát lệch nhau! Nếu tính từ lúc mỗi bạn xuất phát, bạn xuất phát muộn có tốc độ trung bình lớn hơn (bạn kia có thể đã nghỉ giữa đường).', en: ' They finished TOGETHER despite different starts! Counting from each runner\'s own start, the later starter has the higher average speed (the other may have rested on the way).' };
      } else if (a.delay !== b.delay) {
        note = { vi: ' Chưa về đích cùng lúc, con thử đổi tốc độ của một bạn.', en: ' Not together yet: try changing one runner\'s speed.' };
      } else note = { vi: '', en: '' };
      setMsg({ vi: A.vi + '. ' + B.vi + '.' + note.vi, en: A.en + '. ' + B.en + '.' + note.en });
    }

    function frame(dt) {
      if (running) {
        var R = runners(), end = Math.max(model.finishTime(R.a), model.finishTime(R.b));
        simT = Math.min(end, simT + dt * SPEED_UP);
        if (R.a.rest || R.b.rest) {
          ['a', 'b'].forEach(function (id) {
            var r = R[id];
            if (r.rest && model.speedAt(r, simT) === 0 && simT > r.delay && model.position(r, simT) === REST_AT && !mystery) {
              setMsg({ vi: RUN[id].name.vi + ' đang nghỉ, quãng đường không tăng nên đồ thị đi ngang.', en: RUN[id].name.en + ' is resting: the distance does not grow, so the graph runs flat.' });
            }
          });
        }
        if (simT >= end) { render(); finish(); return; }
      }
      var sig = simT.toFixed(2) + '|' + running;
      if (sig !== last) { last = sig; render(); }
    }

    drawStatic();
    reset();
    var stopAnim = S.animate(host, frame);
    return { destroy: function () { stopAnim(); } };
  }
  race.model = model;

  KL.registerWidget('p7-speed/race', race);
})(typeof window !== 'undefined' ? window : globalThis);
