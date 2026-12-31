/* Widget: m3-times-more-less/scale-machine — Máy gấp, giảm (Toán 3 · Bài 24, 27, 39) */
(function (root) {
  'use strict';
  var KL = root.KL;

  var TASKS = [
    { id: 't-mul', text: { vi: 'Dùng lệnh “Gấp n lần” (× n) và quan sát sơ đồ', en: 'Try “Times n” (× n) and watch the bar grow' } },
    { id: 't-div', text: { vi: 'Dùng lệnh “Giảm n lần” (: n) trên một số chia hết', en: 'Try “Divide by n” (÷ n) on an exact multiple' } },
    { id: 't-contrast', text: { vi: 'Thử lệnh “Thêm n” (+ n) hoặc “Bớt n” (− n) để so sánh', en: 'Try “Add n” (+ n) or “Subtract n” (− n) to contrast' } },
    { id: 't-ratio', text: { vi: 'Kiểm tra “Số lớn gấp mấy lần số bé” trong tab So sánh', en: 'Check “How many times as many” in the Compare tab' } }
  ];

  function apply(x, op, n) {
    if (op === 'mul') return x * n;
    if (op === 'div') {
      if (n === 0 || x % n !== 0) return null;
      return x / n;
    }
    if (op === 'add') return x + n;
    if (op === 'sub') return x >= n ? x - n : null;
    throw new Error('Unknown op: ' + op);
  }

  function timesAsMany(big, small) {
    if (!small || small <= 0 || big < small || big % small !== 0) return null;
    return big / small;
  }

  function check(task, answer) {
    var expected = null;
    if (task.kind === 'apply') expected = apply(task.x, task.op, task.n);
    else if (task.kind === 'ratio') expected = timesAsMany(task.big, task.small);
    var num = Number(answer);
    return {
      ok: expected !== null && Number.isFinite(num) && num === expected,
      expected: expected
    };
  }

  function tasksDone(log) {
    log = log || [];
    var done = {};
    log.forEach(function (ev) {
      if (ev.kind === 'apply' && ev.op === 'mul' && ev.result !== null) done['t-mul'] = true;
      if (ev.kind === 'apply' && ev.op === 'div' && ev.result !== null) done['t-div'] = true;
      if (ev.kind === 'apply' && (ev.op === 'add' || ev.op === 'sub') && ev.result !== null) done['t-contrast'] = true;
      if (ev.kind === 'ratio' && ev.result !== null) done['t-ratio'] = true;
    });
    return done;
  }

  var model = {
    TASKS: TASKS,
    apply: apply,
    timesAsMany: timesAsMany,
    check: check,
    tasksDone: tasksDone
  };

  function widget(container, ctx) {
    var mode = 'machine';
    var x = 12, op = 'mul', n = 3;
    var big = 21, small = 7;   // not 18 and 3: that is practice p1 (dog 18 kg, chicken 3 kg)
    var log = [];
    var reported = {};

    /* ctx.done(id) là cách app tích việc; mỗi việc báo một lần, chỉ sau thao tác của bé */
    function report(done) {
      Object.keys(done).forEach(function (tid) {
        if (reported[tid]) return;
        reported[tid] = true;
        if (ctx && typeof ctx.done === 'function') ctx.done(tid);
      });
    }

    function record(ev) {
      log.push(ev);
      report(tasksDone(log));
    }

    function renderBar(label, val, maxVal, color, bg) {
      var pct = Math.max(8, Math.round((val / Math.max(maxVal, 1)) * 100));
      return '<div style="margin:6px 0;">' +
        '<div style="font-size:13px;font-weight:700;color:#334155;margin-bottom:2px;">' + label + '</div>' +
        '<div style="background:#e2e8f0;border-radius:8px;height:28px;overflow:hidden;">' +
          '<div style="width:' + pct + '%;height:100%;background:' + bg + ';border:2px solid ' + color + ';border-radius:8px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-weight:800;color:' + color + ';">' + val + '</div>' +
        '</div></div>';
    }

    function render() {
      var modeBtns =
        '<button data-mode="machine" style="padding:6px 12px;border-radius:8px;border:2px solid ' + (mode === 'machine' ? '#1d4ed8' : '#cbd5e1') + ';background:' + (mode === 'machine' ? '#dbeafe' : '#fff') + ';font-weight:700;cursor:pointer;">Máy gấp, giảm / Scale</button> ' +
        '<button data-mode="ratio" style="padding:6px 12px;border-radius:8px;border:2px solid ' + (mode === 'ratio' ? '#6d28d9' : '#cbd5e1') + ';background:' + (mode === 'ratio' ? '#f3e8ff' : '#fff') + ';font-weight:700;cursor:pointer;">So sánh gấp mấy lần / Compare</button>';

      var body = '';
      if (mode === 'machine') {
        var xChoices = [6, 12, 24, 30].map(function (v) {
          return '<button data-x="' + v + '" style="padding:6px 10px;border-radius:8px;border:2px solid ' + (x === v ? '#1d4ed8' : '#cbd5e1') + ';background:' + (x === v ? '#dbeafe' : '#fff') + ';font-weight:700;cursor:pointer;">' + v + '</button>';
        }).join(' ');
        var opChoices = [
          { id: 'mul', label: 'Gấp n lần (×)' },
          { id: 'div', label: 'Giảm n lần (:)' },
          { id: 'add', label: 'Thêm n (+)' },
          { id: 'sub', label: 'Bớt n (−)' }
        ].map(function (o) {
          return '<button data-op="' + o.id + '" style="padding:6px 10px;border-radius:8px;border:2px solid ' + (op === o.id ? '#c2410c' : '#cbd5e1') + ';background:' + (op === o.id ? '#ffedd5' : '#fff') + ';font-weight:700;cursor:pointer;">' + o.label + '</button>';
        }).join(' ');
        var nChoices = [2, 3, 4].map(function (v) {
          return '<button data-n="' + v + '" style="padding:6px 10px;border-radius:8px;border:2px solid ' + (n === v ? '#15803d' : '#cbd5e1') + ';background:' + (n === v ? '#dcfce7' : '#fff') + ';font-weight:700;cursor:pointer;">' + v + '</button>';
        }).join(' ');

        var res = apply(x, op, n);
        var sym = op === 'mul' ? '×' : (op === 'div' ? ':' : (op === 'add' ? '+' : '−'));
        var resultHtml = res === null
          ? '<div style="margin-top:10px;padding:10px;border-radius:10px;background:#fef3c7;color:#92400e;font-weight:700;">' + x + ' không chia hết cho ' + n + '. Con chọn số khác nhé!</div>'
          : '<div style="margin-top:10px;padding:10px;border-radius:10px;background:#f8fafc;border:1px solid #cbd5e1;">' +
              '<div style="font-size:20px;font-weight:800;color:#0f172a;text-align:center;margin-bottom:6px;">' + x + ' ' + sym + ' ' + n + ' = ' + res + '</div>' +
              renderBar('Số ban đầu / Start', x, Math.max(x, res), '#1d4ed8', '#dbeafe') +
              renderBar('Kết quả / Result', res, Math.max(x, res), '#15803d', '#dcfce7') +
            '</div>';

        body =
          '<div style="margin-bottom:8px;"><b>1. Chọn số ban đầu:</b> ' + xChoices + '</div>' +
          '<div style="margin-bottom:8px;"><b>2. Chọn lệnh:</b> ' + opChoices + '</div>' +
          '<div style="margin-bottom:10px;"><b>3. Chọn n:</b> ' + nChoices + '</div>' +
          '<button data-run="1" style="padding:8px 16px;border-radius:8px;border:none;background:#1d4ed8;color:#fff;font-weight:700;cursor:pointer;">Chạy máy / Run</button>' +
          resultHtml;
      } else {
        var pairs = [
          { b: 21, s: 7 },
          { b: 28, s: 4 },
          { b: 16, s: 8 },
          { b: 14, s: 2 }
        ].map(function (p) {
          var on = big === p.b && small === p.s;
          return '<button data-pair="' + p.b + ',' + p.s + '" style="padding:6px 10px;border-radius:8px;border:2px solid ' + (on ? '#6d28d9' : '#cbd5e1') + ';background:' + (on ? '#f3e8ff' : '#fff') + ';font-weight:700;cursor:pointer;">' + p.b + ' và ' + p.s + '</button>';
        }).join(' ');
        var k = timesAsMany(big, small);
        body =
          '<div style="margin-bottom:10px;"><b>Chọn cặp số (số lớn và số bé):</b><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">' + pairs + '</div></div>' +
          '<button data-compare="1" style="padding:8px 16px;border-radius:8px;border:none;background:#6d28d9;color:#fff;font-weight:700;cursor:pointer;">So sánh / Compare</button>' +
          '<div style="margin-top:10px;padding:10px;border-radius:10px;background:#faf5ff;border:1px solid #d8b4fe;">' +
            '<div style="font-size:20px;font-weight:800;color:#6d28d9;text-align:center;margin-bottom:6px;">' + big + ' : ' + small + ' = ' + k + ' (lần / times)</div>' +
            renderBar('Số bé / Smaller', small, big, '#1d4ed8', '#dbeafe') +
            renderBar('Số lớn / Larger', big, big, '#6d28d9', '#f3e8ff') +
          '</div>';
      }

      container.innerHTML =
        '<div style="font-family:system-ui,sans-serif;max-width:460px;margin:0 auto;">' +
          '<div style="margin-bottom:10px;">' + modeBtns + '</div>' +
          body +
        '</div>';

      container.querySelectorAll('[data-mode]').forEach(function (b) {
        b.onclick = function () { mode = b.getAttribute('data-mode'); render(); };
      });
      container.querySelectorAll('[data-x]').forEach(function (b) {
        b.onclick = function () { x = Number(b.getAttribute('data-x')); render(); };
      });
      container.querySelectorAll('[data-op]').forEach(function (b) {
        b.onclick = function () { op = b.getAttribute('data-op'); render(); };
      });
      container.querySelectorAll('[data-n]').forEach(function (b) {
        b.onclick = function () { n = Number(b.getAttribute('data-n')); render(); };
      });
      var runBtn = container.querySelector('[data-run]');
      if (runBtn) {
        runBtn.onclick = function () {
          var res = apply(x, op, n);
          record({ kind: 'apply', x: x, op: op, n: n, result: res });
          render();
        };
      }
      container.querySelectorAll('[data-pair]').forEach(function (b) {
        b.onclick = function () {
          var parts = b.getAttribute('data-pair').split(',');
          big = Number(parts[0]);
          small = Number(parts[1]);
          render();
        };
      });
      var cmpBtn = container.querySelector('[data-compare]');
      if (cmpBtn) {
        cmpBtn.onclick = function () {
          var k = timesAsMany(big, small);
          record({ kind: 'ratio', big: big, small: small, result: k });
          render();
        };
      }
    }

    render();
  }

  widget.model = model;
  KL.registerWidget('m3-times-more-less/scale-machine', widget);
})(typeof window !== 'undefined' ? window : globalThis);
