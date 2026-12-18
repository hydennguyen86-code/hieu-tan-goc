/* p6-time/sprint-timer - Interactive stopwatch & tool-choice lab for KHTN 6 Lesson 7 (Đo thời gian).
 * Pure model functions have zero DOM dependency so tests can verify unit conversions, tool selection and timing errors directly.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var M = '−';

  function round1(x) { return Math.round(x * 10) / 10; }
  function round2(x) { return Math.round(x * 100) / 100; }

  function formatVi(x, dec) {
    var d = dec == null ? 1 : dec;
    var v = Number(x);
    if (!isFinite(v)) return '0';
    var neg = v < 0;
    var s = Math.abs(v).toFixed(d);
    if (d === 0) s = String(Math.round(Math.abs(v)));
    var parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return (neg ? M : '') + (parts.length > 1 ? parts[0] + ',' + parts[1] : parts[0]);
  }
  function formatEn(x, dec) {
    var d = dec == null ? 1 : dec;
    var v = Number(x);
    if (!isFinite(v)) return '0';
    var neg = v < 0;
    var s = Math.abs(v).toFixed(d);
    if (d === 0) s = String(Math.round(Math.abs(v)));
    var parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return (neg ? M : '') + (parts.length > 1 ? parts[0] + '.' + parts[1] : parts[0]);
  }

  function toSeconds(h, m, s) {
    var hh = Number(h) || 0, mm = Number(m) || 0, ss = Number(s) || 0;
    return round2(hh * 3600 + mm * 60 + ss);
  }

  function fromSeconds(totalSec) {
    var t = Math.max(0, Number(totalSec) || 0);
    var h = Math.floor(t / 3600);
    var rem = t - h * 3600;
    var m = Math.floor(rem / 60);
    var s = round2(rem - m * 60);
    return { h: h, m: m, s: s };
  }

  var TOOL_TASKS = [
    { id: 'sprint60', tool: 'stopwatch',
      label: { vi: 'Chạy 60 m giờ thể dục', en: '60 m sprint in PE class' },
      reason: { vi: 'Thời gian chỉ khoảng 8–12 s, cần đo chính xác đến 0,1 s nên dùng đồng hồ bấm giây.', en: 'Takes about 8–12 s and needs 0.1 s precision, so use a stopwatch.' } },
    { id: 'pendulum', tool: 'stopwatch',
      label: { vi: 'Thí nghiệm con lắc trong phòng học', en: 'Pendulum experiment in lab' },
      reason: { vi: 'Cần bấm bắt đầu/dừng đúng nhịp dao động theo giây nên dùng đồng hồ bấm giây.', en: 'Needs exact start/stop timing in seconds, so use a stopwatch.' } },
    { id: 'classPeriod', tool: 'wall-clock',
      label: { vi: 'Xem giờ ra chơi ở lớp', en: 'Checking break time in class' },
      reason: { vi: 'Theo dõi thời điểm trong ngày theo giờ và phút nên dùng đồng hồ treo tường hoặc đeo tay.', en: 'Tracks time of day in hours and minutes, so a wall clock or wristwatch fits.' } },
    { id: 'boilEgg', tool: 'digital-timer',
      label: { vi: 'Canh 7 phút luộc trứng', en: 'Timing 7 minutes to boil an egg' },
      reason: { vi: 'Đo khoảng vài phút cần đếm ngược hoặc bấm giây điện tử/đồng hồ hẹn giờ.', en: 'Timing several minutes suits a digital timer or stopwatch.' } }
  ];

  function chooseTool(taskId) {
    for (var i = 0; i < TOOL_TASKS.length; i++) {
      if (TOOL_TASKS[i].id === taskId) return TOOL_TASKS[i];
    }
    return null;
  }

  function realTime(distanceM, speedMs) {
    if (!(distanceM > 0) || !(speedMs > 0)) return 0;
    return round2(distanceM / speedMs);
  }

  function error(measured, real) {
    var diff = round2(measured - real);
    var abs = round2(Math.abs(diff));
    var grade = abs <= 0.25 ? 'sharp' : (abs <= 0.7 ? 'ok' : 'wide');
    return { diff: diff, abs: abs, early: diff < 0, late: diff > 0, grade: grade };
  }

  function check(task, answer) {
    if (!task) return { ok: false };
    if (task.kind === 'convert') {
      var expected = toSeconds(task.h, task.m, task.s);
      return { ok: Math.abs(Number(answer) - expected) < 1e-6, expected: expected };
    }
    if (task.kind === 'tool') {
      var info = chooseTool(task.taskId);
      return { ok: !!(info && info.tool === answer), expected: info ? info.tool : null };
    }
    if (task.kind === 'measure') {
      var err = error(Number(answer), Number(task.real));
      return { ok: err.abs <= 0.5, diff: err.diff, abs: err.abs, grade: err.grade };
    }
    return { ok: false };
  }

  var model = {
    TOOL_TASKS: TOOL_TASKS,
    toSeconds: toSeconds,
    fromSeconds: fromSeconds,
    chooseTool: chooseTool,
    realTime: realTime,
    error: error,
    check: check,
    formatVi: formatVi,
    formatEn: formatEn
  };

  var DISTANCES = [30, 60, 100];
  var SPEEDS = [
    { v: 5, vi: '5 m/s (chạy đều)', en: '5 m/s (steady)' },
    { v: 6, vi: '6 m/s (khá nhanh)', en: '6 m/s (brisk)' },
    { v: 10, vi: '10 m/s (rất nhanh)', en: '10 m/s (sprint)' }
  ];

  function widget(host, ctx) {
    var ui = KL.ui;
    ui.addStyle('p6-time-w',
      '.p6t-box{display:flex;flex-direction:column;gap:12px;padding:12px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:14px}' +
      '.p6t-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.p6t-btn{padding:7px 12px;border:1.5px solid #cbd5e1;border-radius:10px;background:#fff;cursor:pointer;font-weight:700;font-size:14px}' +
      '.p6t-btn[aria-pressed="true"]{background:#1d4ed8;color:#fff;border-color:#1d4ed8}' +
      '.p6t-act{padding:8px 14px;border:0;border-radius:10px;font-weight:800;cursor:pointer;font-size:15px}' +
      '.p6t-start{background:#15803d;color:#fff}.p6t-stop{background:#dc2626;color:#fff}.p6t-reset{background:#e2e8f0;color:#1e293b}' +
      '.p6t-act:disabled{opacity:.45;cursor:not-allowed}' +
      '.p6t-read{font-family:ui-monospace,monospace;font-size:26px;font-weight:800;color:#0f172a;background:#fff;padding:8px 14px;border-radius:10px;border:2px solid #94a3b8;display:inline-block}' +
      '.p6t-msg{padding:10px 12px;background:#eff6ff;border-left:4px solid #1d4ed8;border-radius:8px;font-size:15px}' +
      '.p6t-track{width:100%;max-width:460px;height:auto;display:block;background:#fff;border:1px solid #cbd5e1;border-radius:10px}'
    );

    var state = {
      dist: 60,
      speed: 10,
      elapsed: 0,
      running: false,
      zeroed: true,
      measured: null,
      selectedToolTask: 'sprint60',
      timerId: null,
      changedDist: false
    };

    var rootEl = ui.h('div.p6t-box');
    var distRow = ui.h('div.p6t-row', { 'data-role': 'dist-row' });
    var speedRow = ui.h('div.p6t-row', { 'data-role': 'speed-row' });
    var trackWrap = ui.h('div', { 'data-role': 'track-wrap' });
    var readout = ui.h('div.p6t-read', { 'data-role': 'readout', text: '0,0 s' });
    var ctrlRow = ui.h('div.p6t-row', { 'data-role': 'ctrl-row' });
    var msgBox = ui.h('div.p6t-msg', { 'data-role': 'msg' });
    var toolRow = ui.h('div.p6t-row', { 'data-role': 'tool-row' });
    var toolMsg = ui.h('div.p6t-msg', { 'data-role': 'tool-msg' });

    function stopTimer() {
      if (state.timerId != null) {
        clearInterval(state.timerId);
        state.timerId = null;
      }
      state.running = false;
    }

    function drawTrack() {
      var real = realTime(state.dist, state.speed);
      var frac = real > 0 ? Math.min(1, state.elapsed / real) : 0;
      var xStart = 36, xEnd = 364, rx = Math.round((xStart + (xEnd - xStart) * frac) * 10) / 10;
      var svg = '<svg class="p6t-track" viewBox="0 0 400 100" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="20" y="54" width="360" height="22" rx="6" fill="#e2e8f0"/>' +
        '<line x1="' + xStart + '" y1="24" x2="' + xStart + '" y2="82" stroke="#15803d" stroke-width="3"/>' +
        '<line x1="' + xEnd + '" y1="24" x2="' + xEnd + '" y2="82" stroke="#dc2626" stroke-width="3" stroke-dasharray="5 3"/>' +
        '<circle cx="' + rx + '" cy="46" r="10" fill="#1d4ed8" stroke="#fff" stroke-width="2"/>' +
        '<text x="' + xStart + '" y="20" text-anchor="middle" font-size="20" font-weight="700" fill="#15803d">0 m</text>' +
        '<text x="' + xEnd + '" y="20" text-anchor="middle" font-size="20" font-weight="700" fill="#dc2626">' + state.dist + ' m</text>' +
        '</svg>';
      trackWrap.innerHTML = svg;
    }

    function setMsg(vi, en) {
      ui.clear(msgBox);
      msgBox.appendChild(ui.bi({ vi: vi, en: en }));
    }

    function renderToolInfo() {
      var info = chooseTool(state.selectedToolTask);
      ui.clear(toolMsg);
      if (info) {
        toolMsg.appendChild(ui.bi({
          vi: info.label.vi + ': ' + info.reason.vi,
          en: info.label.en + ': ' + info.reason.en
        }));
      }
      Array.prototype.forEach.call(toolRow.children, function (b) {
        if (b.setAttribute) b.setAttribute('aria-pressed', b.getAttribute('data-value') === state.selectedToolTask ? 'true' : 'false');
      });
    }

    function renderControls() {
      readout.textContent = formatVi(state.elapsed, 1) + ' s';
      startBtn.disabled = state.running;
      stopBtn.disabled = !state.running;
      Array.prototype.forEach.call(distRow.children, function (b) {
        if (b.getAttribute && b.getAttribute('data-value')) {
          b.setAttribute('aria-pressed', Number(b.getAttribute('data-value')) === state.dist ? 'true' : 'false');
        }
      });
      Array.prototype.forEach.call(speedRow.children, function (b) {
        if (b.getAttribute && b.getAttribute('data-value')) {
          b.setAttribute('aria-pressed', Number(b.getAttribute('data-value')) === state.speed ? 'true' : 'false');
        }
      });
      drawTrack();
    }

    function doReset() {
      stopTimer();
      state.elapsed = 0;
      state.zeroed = true;
      state.measured = null;
      setMsg(
        'Đồng hồ đã về 0,0 s. Bấm Bắt đầu rồi bấm Dừng đúng lúc chấm xanh chạm vạch đích ' + state.dist + ' m.',
        'Stopwatch reset to 0.0 s. Press Start, then press Stop right as the blue dot crosses the ' + state.dist + ' m finish line.'
      );
      renderControls();
    }

    function doStart() {
      if (state.running) return;
      state.running = true;
      state.measured = null;
      var stepSec = 0.1;
      state.timerId = setInterval(function () {
        state.elapsed = round1(state.elapsed + stepSec);
        if (state.elapsed >= 30) {
          doStop();
          return;
        }
        renderControls();
      }, 100);
      setMsg('Đang chạy! Quan sát chấm xanh và bấm Dừng khi chạm vạch đỏ.', 'Running! Watch the blue dot and press Stop at the red finish line.');
      renderControls();
    }

    function doStop() {
      stopTimer();
      var real = realTime(state.dist, state.speed);
      state.measured = state.elapsed;
      var err = error(state.measured, real);
      var signVi = err.diff > 0 ? '+' : '';
      var noteVi = err.grade === 'sharp'
        ? 'Phản xạ rất sát!'
        : (err.early ? 'Con bấm hơi sớm trước khi chạm đích.' : 'Con bấm hơi trễ do thời gian phản xạ tay.');
      var noteEn = err.grade === 'sharp'
        ? 'Very sharp timing!'
        : (err.early ? 'You stopped slightly before the finish line.' : 'You stopped slightly late due to reaction time.');
      setMsg(
        'Đo được: ' + formatVi(state.measured, 1) + ' s · Thời gian thật: ' + formatVi(real, 1) + ' s · Sai lệch: ' + signVi + formatVi(err.diff, 1) + ' s. ' + noteVi,
        'Measured: ' + formatEn(state.measured, 1) + ' s · True time: ' + formatEn(real, 1) + ' s · Difference: ' + signVi + formatEn(err.diff, 1) + ' s. ' + noteEn
      );
      if (ctx && ctx.done) {
        ctx.done('run-once');
        if (state.changedDist) ctx.done('change-dist');
        if (err.abs <= 0.5) ctx.done('close-stop');
      }
      renderControls();
    }

    function doSimRun() {
      stopTimer();
      var real = realTime(state.dist, state.speed);
      state.elapsed = round1(real + 0.2);
      state.running = true;
      doStop();
    }

    distRow.appendChild(ui.bi({ vi: 'Quãng đường:', en: 'Distance:' }));
    DISTANCES.forEach(function (d) {
      distRow.appendChild(ui.h('button.p6t-btn', {
        type: 'button', 'data-value': String(d), 'aria-pressed': d === state.dist ? 'true' : 'false',
        onclick: function () {
          state.dist = d;
          if (d !== 60) state.changedDist = true;
          doReset();
        }
      }, ui.bi({ vi: d + ' m', en: d + ' m' })));
    });

    speedRow.appendChild(ui.bi({ vi: 'Tốc độ chạy:', en: 'Speed:' }));
    SPEEDS.forEach(function (sp) {
      speedRow.appendChild(ui.h('button.p6t-btn', {
        type: 'button', 'data-value': String(sp.v), 'aria-pressed': sp.v === state.speed ? 'true' : 'false',
        onclick: function () {
          state.speed = sp.v;
          doReset();
        }
      }, ui.bi({ vi: sp.vi, en: sp.en })));
    });

    var resetBtn = ui.h('button.p6t-act.p6t-reset', { type: 'button', 'data-role': 'reset', onclick: doReset }, ui.bi({ vi: 'Đưa về 0 (Reset)', en: 'Reset to 0' }));
    var startBtn = ui.h('button.p6t-act.p6t-start', { type: 'button', 'data-role': 'start', onclick: doStart }, ui.bi({ vi: 'Bắt đầu (Start)', en: 'Start' }));
    var stopBtn = ui.h('button.p6t-act.p6t-stop', { type: 'button', 'data-role': 'stop', onclick: doStop }, ui.bi({ vi: 'Dừng (Stop)', en: 'Stop' }));
    var simBtn = ui.h('button.p6t-btn', { type: 'button', 'data-role': 'sim', onclick: doSimRun }, ui.bi({ vi: 'Chạy thử nhanh (+0,2 s phản xạ)', en: 'Quick demo (+0.2 s reaction)' }));
    ctrlRow.appendChild(resetBtn);
    ctrlRow.appendChild(startBtn);
    ctrlRow.appendChild(stopBtn);
    ctrlRow.appendChild(simBtn);

    toolRow.appendChild(ui.bi({ vi: 'Chọn đồng hồ cho:', en: 'Pick a clock for:' }));
    TOOL_TASKS.forEach(function (tk) {
      toolRow.appendChild(ui.h('button.p6t-btn', {
        type: 'button', 'data-value': tk.id, 'aria-pressed': tk.id === state.selectedToolTask ? 'true' : 'false',
        onclick: function () {
          state.selectedToolTask = tk.id;
          renderToolInfo();
          if (ctx && ctx.done) ctx.done('pick-tool');
        }
      }, ui.bi(tk.label)));
    });

    rootEl.appendChild(distRow);
    rootEl.appendChild(speedRow);
    rootEl.appendChild(trackWrap);
    rootEl.appendChild(readout);
    rootEl.appendChild(ctrlRow);
    rootEl.appendChild(msgBox);
    rootEl.appendChild(toolRow);
    rootEl.appendChild(toolMsg);
    host.appendChild(rootEl);

    doReset();
    renderToolInfo();
    return { destroy: stopTimer };   /* Claude: dừng đồng hồ khi rời bài */
  }

  widget.model = model;
  KL.registerWidget('p6-time/sprint-timer', widget);
})(typeof window !== 'undefined' ? window : globalThis);
