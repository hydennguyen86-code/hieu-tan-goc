/* Widget: m3-find-unknown/missing-box — Tìm số bị che (Toán 3 · Bài 3 và Bài 13) */
(function (root) {
  'use strict';
  var KL = root.KL;

  var ITEMS = [
    {
      id: 'addend',
      role: 'addend',
      title: { vi: 'Số hạng', en: 'Addend' },
      eq: '? + 27 = 65',
      a: 27, b: 65,
      op: '+',
      choices: [
        { id: '65-27', label: '65 − 27', val: 38 },
        { id: '65+27', label: '65 + 27', val: 92 },
        { id: '65-20', label: '65 − 20', val: 45 }
      ],
      correctChoiceId: '65-27',
      rule: { vi: 'Số hạng = Tổng − Số hạng đã biết', en: 'Addend = Sum − Known addend' },
      checkText: function (v) { return v + ' + 27 = ' + (v + 27); }
    },
    {
      id: 'minuend',
      role: 'minuend',
      title: { vi: 'Số bị trừ', en: 'Minuend' },
      eq: '? − 34 = 48',
      a: 34, b: 48,
      op: '-',
      choices: [
        { id: '48+34', label: '48 + 34', val: 82 },
        { id: '48-34', label: '48 − 34', val: 14 },
        { id: '48+43', label: '48 + 43', val: 91 }
      ],
      correctChoiceId: '48+34',
      rule: { vi: 'Số bị trừ = Hiệu + Số trừ', en: 'Minuend = Difference + Subtrahend' },
      checkText: function (v) { return v + ' − 34 = ' + (v - 34); }
    },
    {
      id: 'subtrahend',
      role: 'subtrahend',
      title: { vi: 'Số trừ', en: 'Subtrahend' },
      eq: '90 − ? = 36',
      a: 90, b: 36,
      op: '-',
      choices: [
        { id: '90-36', label: '90 − 36', val: 54 },
        { id: '90+36', label: '90 + 36', val: 126 },
        { id: '90-30', label: '90 − 30', val: 60 }
      ],
      correctChoiceId: '90-36',
      rule: { vi: 'Số trừ = Số bị trừ − Hiệu', en: 'Subtrahend = Minuend − Difference' },
      checkText: function (v) { return '90 − ' + v + ' = ' + (90 - v); }
    },
    {
      id: 'factor',
      role: 'factor',
      title: { vi: 'Thừa số', en: 'Factor' },
      eq: '? × 6 = 42',
      a: 6, b: 42,
      op: '*',
      choices: [
        { id: '42:6', label: '42 : 6', val: 7 },
        { id: '42x6', label: '42 × 6', val: 252 },
        { id: '42-6', label: '42 − 6', val: 36 }
      ],
      correctChoiceId: '42:6',
      rule: { vi: 'Thừa số = Tích : Thừa số đã biết', en: 'Factor = Product ÷ Known factor' },
      checkText: function (v) { return v + ' × 6 = ' + (v * 6); }
    },
    {
      id: 'dividend',
      role: 'dividend',
      title: { vi: 'Số bị chia', en: 'Dividend' },
      eq: '? : 4 = 6',
      a: 4, b: 6,
      op: '/',
      choices: [
        { id: '6x4', label: '6 × 4', val: 24 },
        { id: '6-4', label: '6 − 4', val: 2 },
        { id: '6+4', label: '6 + 4', val: 10 }
      ],
      correctChoiceId: '6x4',
      rule: { vi: 'Số bị chia = Thương × Số chia', en: 'Dividend = Quotient × Divisor' },
      checkText: function (v) { return v + ' : 4 = ' + (v / 4); }
    },
    {
      id: 'divisor',
      role: 'divisor',
      title: { vi: 'Số chia', en: 'Divisor' },
      eq: '28 : ? = 4',
      a: 28, b: 4,
      op: '/',
      choices: [
        { id: '28:4', label: '28 : 4', val: 7 },
        { id: '28x4', label: '28 × 4', val: 112 },
        { id: '28-4', label: '28 − 4', val: 24 }
      ],
      correctChoiceId: '28:4',
      rule: { vi: 'Số chia = Số bị chia : Thương', en: 'Divisor = Dividend ÷ Quotient' },
      checkText: function (v) { return '28 : ' + v + ' = ' + (28 / v); }
    }
  ];

  var TASKS = [
    { id: 't-add', text: { vi: 'Tìm đúng số hạng chưa biết (? + 27 = 65)', en: 'Find the missing addend (? + 27 = 65)' } },
    { id: 't-sub', text: { vi: 'Tìm đúng cả số bị trừ và số trừ trong phép trừ', en: 'Find both the minuend and subtrahend' } },
    { id: 't-mul', text: { vi: 'Tìm đúng thừa số chưa biết (? × 6 = 42)', en: 'Find the missing factor (? × 6 = 42)' } },
    { id: 't-div', text: { vi: 'Tìm đúng cả số bị chia và số chia trong phép chia', en: 'Find both the dividend and divisor' } }
  ];

  function items() {
    return ITEMS.slice();
  }

  function inverse(item) {
    if (item.role === 'addend') return { op: '-', left: item.b, right: item.a, expr: item.b + ' − ' + item.a };
    if (item.role === 'minuend') return { op: '+', left: item.b, right: item.a, expr: item.b + ' + ' + item.a };
    if (item.role === 'subtrahend') return { op: '-', left: item.a, right: item.b, expr: item.a + ' − ' + item.b };
    if (item.role === 'factor') return { op: '/', left: item.b, right: item.a, expr: item.b + ' : ' + item.a };
    if (item.role === 'dividend') return { op: '*', left: item.b, right: item.a, expr: item.b + ' × ' + item.a };
    if (item.role === 'divisor') return { op: '/', left: item.a, right: item.b, expr: item.a + ' : ' + item.b };
    throw new Error('Unknown role: ' + item.role);
  }

  function solve(item) {
    var inv = inverse(item);
    if (inv.op === '+') return inv.left + inv.right;
    if (inv.op === '-') return inv.left - inv.right;
    if (inv.op === '*') return inv.left * inv.right;
    if (inv.op === '/') return inv.left / inv.right;
    throw new Error('Unknown inverse op: ' + inv.op);
  }

  function check(item, value) {
    var expected = solve(item);
    var num = Number(value);
    var ok = Number.isFinite(num) && num === expected;
    var lhs = null;
    if (item.role === 'addend') lhs = num + item.a;
    else if (item.role === 'minuend') lhs = num - item.a;
    else if (item.role === 'subtrahend') lhs = item.a - num;
    else if (item.role === 'factor') lhs = num * item.a;
    else if (item.role === 'dividend') lhs = num / item.a;
    else if (item.role === 'divisor') lhs = num === 0 ? NaN : item.a / num;
    return {
      ok: ok,
      expected: expected,
      substitutedResult: lhs,
      target: item.b
    };
  }

  function tasksDone(solvedIds) {
    solvedIds = solvedIds || [];
    var done = {};
    if (solvedIds.indexOf('addend') >= 0) done['t-add'] = true;
    if (solvedIds.indexOf('minuend') >= 0 && solvedIds.indexOf('subtrahend') >= 0) done['t-sub'] = true;
    if (solvedIds.indexOf('factor') >= 0) done['t-mul'] = true;
    if (solvedIds.indexOf('dividend') >= 0 && solvedIds.indexOf('divisor') >= 0) done['t-div'] = true;
    return done;
  }

  var model = {
    TASKS: TASKS,
    items: items,
    inverse: inverse,
    solve: solve,
    check: check,
    tasksDone: tasksDone
  };

  function widget(container, ctx) {
    var idx = 0;
    var pickedId = null;
    var solved = [];
    var feedback = null;
    var reported = {};

    /* ctx.done(id) là cách app tích việc; mỗi việc báo một lần, chỉ sau thao tác của bé */
    function report(done) {
      Object.keys(done).forEach(function (tid) {
        if (reported[tid]) return;
        reported[tid] = true;
        if (ctx && typeof ctx.done === 'function') ctx.done(tid);
      });
    }

    function render() {
      var item = ITEMS[idx];
      var tabs = ITEMS.map(function (it, i) {
        var active = i === idx;
        var isDone = solved.indexOf(it.id) >= 0;
        return '<button data-idx="' + i + '" style="padding:6px 10px;border-radius:8px;border:2px solid ' +
          (active ? '#1d4ed8' : (isDone ? '#16a34a' : '#cbd5e1')) + ';background:' +
          (active ? '#dbeafe' : (isDone ? '#dcfce7' : '#fff')) + ';font-weight:700;cursor:pointer;">' +
          it.title.vi + (isDone ? ' ✓' : '') + '</button>';
      }).join(' ');

      var choicesHtml = item.choices.map(function (c) {
        var on = pickedId === c.id;
        return '<button data-choice="' + c.id + '" style="padding:8px 14px;border-radius:8px;border:2px solid ' +
          (on ? '#1d4ed8' : '#cbd5e1') + ';background:' + (on ? '#dbeafe' : '#fff') +
          ';font-size:16px;font-weight:700;cursor:pointer;">' + c.label + ' = ' + c.val + '</button>';
      }).join(' ');

      var fbHtml = '';
      if (feedback) {
        if (feedback.ok) {
          fbHtml = '<div style="margin-top:10px;padding:10px 12px;border-radius:10px;background:#dcfce7;color:#166534;font-weight:700;">' +
            'Chính xác! Số bị che là ' + feedback.expected + '. Thử lại: ' + item.checkText(feedback.expected) + ' (đúng!).<br>' +
            '<span style="font-size:13px;font-weight:600;">' + item.rule.vi + ' · ' + item.rule.en + '</span></div>';
        } else {
          fbHtml = '<div style="margin-top:10px;padding:10px 12px;border-radius:10px;background:#fee2e2;color:#991b1b;font-weight:700;">' +
            'Chưa đúng! Khi thay ' + feedback.pickedVal + ' vào: ' + item.checkText(feedback.pickedVal) + ', không bằng ' + item.b + '. Con chọn lại phép tính ngược nhé!</div>';
        }
      }

      container.innerHTML =
        '<div style="font-family:system-ui,sans-serif;max-width:460px;margin:0 auto;">' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">' + tabs + '</div>' +
          '<div style="padding:14px;border-radius:12px;background:#f8fafc;border:2px solid #94a3b8;text-align:center;margin-bottom:10px;">' +
            '<div style="font-size:13px;color:#475569;font-weight:700;">Tìm ' + item.title.vi.toLowerCase() + ' / Find the ' + item.title.en.toLowerCase() + '</div>' +
            '<div style="font-size:28px;font-weight:800;color:#0f172a;margin-top:4px;letter-spacing:1px;">' + item.eq + '</div>' +
          '</div>' +
          '<div style="font-weight:700;margin-bottom:6px;">Chọn phép tính ngược để tìm dấu ? / Pick the inverse operation:</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">' + choicesHtml + '</div>' +
          '<button data-check="1" style="padding:8px 16px;border-radius:8px;border:none;background:#1d4ed8;color:#fff;font-weight:700;cursor:pointer;">Thử lại / Check</button>' +
          fbHtml +
        '</div>';

      container.querySelectorAll('[data-idx]').forEach(function (b) {
        b.onclick = function () {
          idx = Number(b.getAttribute('data-idx'));
          pickedId = null;
          feedback = null;
          render();
        };
      });
      container.querySelectorAll('[data-choice]').forEach(function (b) {
        b.onclick = function () {
          pickedId = b.getAttribute('data-choice');
          feedback = null;
          render();
        };
      });
      var chk = container.querySelector('[data-check]');
      if (chk) {
        chk.onclick = function () {
          var ch = item.choices.find(function (c) { return c.id === pickedId; });
          if (!ch) return;
          var res = check(item, ch.val);
          res.pickedVal = ch.val;
          feedback = res;
          if (res.ok && solved.indexOf(item.id) < 0) {
            solved.push(item.id);
            report(tasksDone(solved));
          }
          render();
        };
      }
    }

    render();
  }

  widget.model = model;
  KL.registerWidget('m3-find-unknown/missing-box', widget);
})(typeof window !== 'undefined' ? window : globalThis);
