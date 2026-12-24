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
      reason: { vi: 'Thời gian chỉ khoảng 8–11 s, cần đo chính xác đến 0,1 s nên dùng đồng hồ bấm giây.', en: 'Takes about 8–11 s and needs 0.1 s precision, so use a stopwatch.' } },
    { id: 'pendulum', tool: 'stopwatch',
      label: { vi: 'Thí nghiệm con lắc trong phòng học', en: 'Pendulum experiment in lab' },
      reason: { vi: 'Cần bấm bắt đầu/dừng đúng nhịp dao động theo giây nên dùng đồng hồ bấm giây.', en: 'Needs exact start/stop timing in seconds, so use a stopwatch.' } },
    { id: 'classPeriod', tool: 'wall-clock',
      label: { vi: 'Xem giờ ra chơi ở lớp', en: 'Checking break time in class' },
      reason: { vi: 'Theo dõi thời điểm trong ngày theo giờ và phút nên dùng đồng hồ treo tường hoặc đeo tay.', en: 'Tracks time of day in hours and minutes, so a wall clock or wristwatch fits.' } },
    { id: 'boilEgg', tool: 'digital-timer',
      label: { vi: 'Canh 7 phút nấu ăn', en: 'Timing 7 minutes of cooking' },
      reason: { vi: 'Hẹn trước 7 phút, đồng hồ sẽ kêu khi hết giờ nên con không phải canh.', en: 'Set it for 7 minutes and it rings when time is up, so nobody has to keep watching.' } }
  ];

  var TOOL_CHOICES = [
    { id: 'stopwatch', vi: 'Đồng hồ bấm giây', en: 'Stopwatch' },
    { id: 'wall-clock', vi: 'Đồng hồ treo tường / đeo tay', en: 'Wall clock / wristwatch' },
    { id: 'digital-timer', vi: 'Đồng hồ hẹn giờ điện tử', en: 'Digital timer' }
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

  /** Tasks earned by one stop. A run counts only when the child started it from 0.0 s and stopped it. */
  var NEAR = 1.5, CLOSE = 0.5;
  function earned(run) {
    var e = error(run.measured, realTime(run.dist, run.speed));
    if (!run.fromZero || !run.manual || e.abs > NEAR) return [];
    return ['run-once'].concat(run.dist !== 60 ? ['change-dist'] : [], e.abs <= CLOSE ? ['close-stop'] : []);
  }

  /** "Pick a clock": only the first guess of a task counts, and two right first guesses that follow each other must need two
   *  different clocks. A wrong first guess clears the row and locks the task until ANOTHER task is right at the first guess.
   *  When every task has been missed, all open again; the task on screen must be left first. */
  function newGame() { return { right: {}, locked: {}, leave: null }; }
  function guess(game, taskId, toolId) {
    var info = chooseTool(taskId), open;
    if (!info) return { kind: 'none' };
    if (game.right[taskId]) return { kind: 'already', finished: finished(game) };
    if (game.locked[taskId] || game.leave === taskId) return { kind: 'locked', finished: finished(game) };
    if (info.tool === toolId) {
      game.right[taskId] = info.tool; game.locked = {}; game.leave = null;
      return { kind: 'right', finished: finished(game) };
    }
    game.locked[taskId] = true; game.right = {};   // the two right answers must follow each other
    open = TOOL_TASKS.filter(function (t) { return !game.right[t.id] && !game.locked[t.id]; });
    if (open.length) return { kind: 'wrong', finished: false };
    game.locked = {}; game.leave = taskId;
    return { kind: 'restart', finished: false };
  }
  function finished(game) {
    var kinds = {};
    Object.keys(game.right).forEach(function (k) { kinds[game.right[k]] = true; });
    return Object.keys(kinds).length >= 2;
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
    TOOL_CHOICES: TOOL_CHOICES,
    toSeconds: toSeconds,
    fromSeconds: fromSeconds,
    chooseTool: chooseTool,
    realTime: realTime,
    error: error,
    check: check,
    earned: earned,
    newGame: newGame,
    guess: guess,
    formatVi: formatVi,
    formatEn: formatEn
  };

  var DISTANCES = [30, 60, 100];
  var SPEEDS = [
    { v: 3, vi: '3 m/s (chậm, dễ bấm)', en: '3 m/s (slow, easy)' },
    { v: 5, vi: '5 m/s (chạy đều)', en: '5 m/s (steady)' },
    { v: 6, vi: '6 m/s (khá nhanh)', en: '6 m/s (brisk)' },
    { v: 10, vi: '10 m/s (rất nhanh)', en: '10 m/s (sprint)' }
  ];

  var LIMIT = 40;   // s; the longest run is 100 m at 3 m/s = 33.3 s

  function widget(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('p6-time-w',
      '.p6t-box{display:flex;flex-direction:column;gap:12px}' +
      '.p6t-box .wk-seg,.p6t-ctrl{display:flex;flex-wrap:wrap;gap:8px}' +
      '.p6t-box button{min-height:44px}' +
      '.p6t-ctrl button:disabled{opacity:.45;cursor:not-allowed}' +
      '.p6t-lab{font-weight:800;margin-bottom:4px}' +
      '.p6t-read{align-self:flex-start;font-variant-numeric:tabular-nums;font-size:28px;font-weight:800;color:#0f172a;background:#fff;padding:8px 14px;border-radius:10px;border:2px solid #94a3b8}' +
      '.p6t-track{width:100%;max-width:460px;height:auto;display:block;background:#fff;border:1px solid #cbd5e1;border-radius:10px}'
    );

    /* elapsed = what the stopwatch shows; ran = time since the runner left the line; they differ when it did not start at 0 */
    var state = { dist: 60, speed: 6, elapsed: 0, ran: 0, running: false, fromZero: true, timerId: null, tool: TOOL_TASKS[0].id };
    var game = newGame();
    function done(id) { if (ctx && ctx.done) ctx.done(id); }

    function group(vi, en, role) { return h('div.wk-seg', { 'data-role': role, role: 'group', 'aria-label': vi + ' / ' + en }); }
    function row(vi, en, seg) { return h('div', null, [h('div.p6t-lab', null, bi({ vi: vi, en: en })), seg]); }
    var distRow = group('Quãng đường', 'Distance', 'dist-row'), speedRow = group('Tốc độ chạy', 'Speed', 'speed-row');
    var toolRow = group('Tình huống', 'Task', 'tool-row'), toolChoiceRow = group('Chọn đồng hồ', 'Pick a clock', 'tool-choice');
    var trackWrap = h('div', { 'data-role': 'track-wrap' });
    var readout = h('div.p6t-read', { 'data-role': 'readout' });
    var msgBox = h('div.wk-msg', { 'data-role': 'msg', 'aria-live': 'polite' });
    var toolMsg = h('div.wk-msg', { 'data-role': 'tool-msg', 'aria-live': 'polite' });

    function say(box, vi, en) { ui.clear(box); box.appendChild(bi({ vi: vi, en: en })); }
    function pressed(buttons, value) { buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-value') === value ? 'true' : 'false'); }); }
    /** keep the keyboard on a live button when the pressed one is switched off */
    function focus(b) { if (b.focus) b.focus({ preventScroll: true }); }

    function drawTrack() {
      var real = realTime(state.dist, state.speed), frac = Math.min(1, state.ran / real);
      var x0 = 40, x1 = 348, front = round1(x0 + (x1 - x0) * frac);   // the front of the dot touches the line at the true time
      trackWrap.innerHTML = '<svg class="p6t-track" viewBox="0 0 400 112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="14" y="78" width="372" height="22" rx="6" fill="#e2e8f0"/>' +
        '<line x1="' + x0 + '" y1="40" x2="' + x0 + '" y2="100" stroke="#15803d" stroke-width="3"/>' +
        '<line class="finish" x1="' + x1 + '" y1="40" x2="' + x1 + '" y2="100" stroke="#b91c1c" stroke-width="3"/>' +
        '<circle class="runner" data-front="' + front + '" cx="' + round1(front - 11) + '" cy="66" r="11" fill="#1d4ed8"/>' +
        '<text x="' + x0 + '" y="28" text-anchor="middle" font-size="23" font-weight="800" fill="#15803d">0 m</text>' +
        '<text x="' + x1 + '" y="28" text-anchor="middle" font-size="23" font-weight="800" fill="#b91c1c">' + state.dist + ' m</text></svg>';
    }

    function render() {
      say(readout, formatVi(state.elapsed, 1) + ' s', formatEn(state.elapsed, 1) + ' s');
      startBtn.disabled = state.running;
      stopBtn.disabled = !state.running;
      pressed(distBtns, String(state.dist)); pressed(speedBtns, String(state.speed));
      drawTrack();
    }

    function stopTimer() {
      if (state.timerId != null) clearInterval(state.timerId);
      state.timerId = null; state.running = false;
    }

    function doReset() {
      stopTimer();
      state.elapsed = 0; state.ran = 0;
      say(msgBox, 'Đồng hồ đang ở 0,0 s. Bấm Bắt đầu, rồi bấm Dừng khi chấm xanh chạm vạch đích ' + state.dist + ' m.',
        'The stopwatch is at 0.0 s. Press Start, then press Stop when the blue dot touches the ' + state.dist + ' m line.');
      render();
    }

    function doStart() {
      if (state.running) return;
      state.running = true; state.ran = 0;
      state.fromZero = state.elapsed === 0;
      state.timerId = setInterval(function () {
        state.elapsed = round1(state.elapsed + 0.1); state.ran = round1(state.ran + 0.1);
        if (state.ran >= LIMIT) return forgot();
        render();
      }, 100);
      say(msgBox, 'Đang chạy! Bấm Dừng khi chấm xanh chạm vạch đỏ.', 'Running! Press Stop when the blue dot touches the red line.');
      render(); focus(stopBtn);
    }

    function forgot() {
      stopTimer(); render(); focus(resetBtn);
      say(msgBox, 'Đã 40 giây mà chưa ai bấm Dừng nên đồng hồ tự dừng. Lượt này không tính. Đưa về 0 rồi thử lại nhé.',
        'Nobody pressed Stop for 40 seconds, so the stopwatch stopped itself. This run does not count. Set it to 0 and try again.');
    }

    function doStop() {
      if (!state.running) return;
      stopTimer(); render(); focus(resetBtn);
      if (!state.fromZero) {
        say(msgBox, 'Lượt này không tính vì đồng hồ không bắt đầu từ 0,0 s.', 'This run does not count: the stopwatch did not start at 0.0 s.');
        return;
      }
      var real = realTime(state.dist, state.speed), e = error(state.elapsed, real), sign = e.diff > 0 ? '+' : '';
      var note = e.grade === 'sharp' ? ['Con bấm rất sát!', 'Very close!']
        : e.grade === 'ok' ? (e.early ? ['Con bấm hơi sớm, trước khi chấm xanh chạm đích.', 'You stopped a little early, before the dot reached the line.']
          : ['Con bấm hơi trễ do thời gian phản xạ tay (thay đổi theo từng lần bấm).', 'You stopped slightly late due to reaction time (which varies each try).'])
        : e.early ? ['Con dừng sớm khá nhiều. Đưa về 0 rồi thử lại, chờ chấm xanh chạm vạch.', 'You stopped quite early. Set it to 0 and try again, waiting for the dot to touch the line.']
          : ['Con dừng trễ khá nhiều. Đưa về 0 rồi thử lại, nhìn chấm xanh khi gần tới đích.', 'You stopped quite late. Set it to 0 and try again, watching the dot as it nears the line.'];
      if (e.abs > NEAR) note = [note[0] + ' Lệch quá 1,5 s nên lượt này chưa tính.', note[1] + ' It is more than 1.5 s off, so this run does not count.'];
      say(msgBox, 'Đo được: ' + formatVi(state.elapsed, 1) + ' s · Thời gian thật: ' + formatVi(real, 1) + ' s · Sai lệch: ' + sign + formatVi(e.diff, 1) + ' s. ' + note[0],
        'Measured: ' + formatEn(state.elapsed, 1) + ' s · True time: ' + formatEn(real, 1) + ' s · Difference: ' + sign + formatEn(e.diff, 1) + ' s. ' + note[1]);
      earned({ fromZero: true, manual: true, measured: state.elapsed, dist: state.dist, speed: state.speed }).forEach(done);
    }

    function doSample() {
      stopTimer();
      var real = realTime(state.dist, state.speed);
      state.elapsed = round1(real + 0.2); state.ran = state.elapsed;
      say(msgBox, 'Minh hoạ: đo ' + formatVi(state.elapsed, 1) + ' s, thời gian thật ' + formatVi(real, 1) + ' s. Lượt mẫu không tính. Con đưa về 0 rồi tự bấm nhé.',
        'Sample: measured ' + formatEn(state.elapsed, 1) + ' s, true time ' + formatEn(real, 1) + ' s. A sample does not count. Set it to 0 and time a run yourself.');
      render();
    }

    function pickTask(id) {
      state.tool = id;
      if (game.leave !== id) game.leave = null;
      var info = chooseTool(id);
      pressed(toolBtns, id); pressed(choiceBtns, '');
      if (game.right[id]) say(toolMsg, 'Con đã chọn đúng tình huống này. Thử tình huống khác nhé.', 'You already got this task right. Try another one.');
      else if (game.locked[id]) say(toolMsg, LOCKED[0], LOCKED[1]);
      else say(toolMsg, 'Tình huống: ' + info.label.vi + '. Con chọn đồng hồ nào?', 'Task: ' + info.label.en + '. Which clock do you pick?');
    }
    var LOCKED = ['Tình huống này đang khoá vì lần đầu chưa đúng. Chọn đúng một tình huống khác ngay lần đầu thì nó mở lại.',
      'This task is locked because the first try was wrong. Get another task right on the first try to open it again.'];

    function pickChoice(toolId) {
      var info = chooseTool(state.tool), leaving = game.leave === state.tool, g = guess(game, state.tool, toolId);
      if (g.kind === 'locked') { if (!leaving) say(toolMsg, LOCKED[0], LOCKED[1]); return; }
      if (g.kind === 'already') return;
      choiceBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-tool') === toolId ? 'true' : 'false'); });
      if (g.kind === 'right') {
        say(toolMsg, 'Đúng ngay lần đầu! ' + info.reason.vi + (g.finished ? '' : ' Giờ con tìm một tình huống cần loại đồng hồ khác.'),
          'Right on the first try! ' + info.reason.en + (g.finished ? '' : ' Now find a task that needs a different clock.'));
        if (g.finished) done('pick-tool');
      } else if (g.kind === 'wrong') {
        say(toolMsg, 'Chưa hợp. Việc này cần đo một khoảng ngắn, hẹn trước một khoảng, hay xem mấy giờ? Con thử tình huống khác trước nhé.',
          'Not the best fit. Does this job time a short interval, set a time ahead, or tell the time of day? Try another task first.');
      } else {
        say(toolMsg, 'Con được thử lại tất cả từ đầu. Bấm một tình huống khác để bắt đầu nhé.', 'You can try them all again from the start. Press another task to begin.');
      }
    }

    function buttons(box, list, attr, onpick) {
      return list.map(function (o) {
        var a = { type: 'button', 'aria-pressed': 'false', onclick: function () { onpick(o.id); } };
        a[attr] = String(o.id);
        return box.appendChild(h('button', a, bi({ vi: o.vi, en: o.en })));
      });
    }
    var distBtns = buttons(distRow, DISTANCES.map(function (d) { return { id: d, vi: d + ' m', en: d + ' m' }; }), 'data-value', function (d) { state.dist = d; doReset(); });
    var speedBtns = buttons(speedRow, SPEEDS.map(function (s) { return { id: s.v, vi: s.vi, en: s.en }; }), 'data-value', function (v) { state.speed = v; doReset(); });
    var toolBtns = buttons(toolRow, TOOL_TASKS.map(function (k) { return { id: k.id, vi: k.label.vi, en: k.label.en }; }), 'data-value', pickTask);
    var choiceBtns = buttons(toolChoiceRow, TOOL_CHOICES, 'data-tool', pickChoice);

    function ctrl(role, vi, en, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, bi({ vi: vi, en: en })); }
    var resetBtn = ctrl('reset', 'Đưa về 0 (Reset)', 'Reset to 0', doReset);
    var startBtn = ctrl('start', 'Bắt đầu (Start)', 'Start', doStart);
    var stopBtn = ctrl('stop', 'Dừng (Stop)', 'Stop', doStop);
    var simBtn = ctrl('sim', 'Xem mẫu', 'See a sample', doSample);

    host.appendChild(h('div.p6t-box', null, [
      row('Quãng đường', 'Distance', distRow), row('Tốc độ chạy', 'Speed', speedRow), trackWrap, readout,
      h('div.p6t-ctrl', { 'data-role': 'ctrl-row' }, [resetBtn, startBtn, stopBtn, simBtn]), msgBox,
      row('Chọn đồng hồ cho tình huống', 'Pick a clock for the task', toolRow), toolChoiceRow, toolMsg
    ]));
    doReset();
    pickTask(state.tool);
    return { destroy: stopTimer };   /* stops the clock when the child leaves the step */
  }

  widget.model = model;
  KL.registerWidget('p6-time/sprint-timer', widget);
})(typeof window !== 'undefined' ? window : globalThis);
