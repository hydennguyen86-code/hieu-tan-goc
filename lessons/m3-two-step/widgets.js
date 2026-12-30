/* Widget: m3-two-step/two-step-builder — Xếp hai bước giải toán (Toán 3 · Bài 28) */
(function (root) {
  'use strict';
  var KL = root.KL;

  var PROBLEMS = [
    {
      id: 'p-more',
      taskId: 't-more',
      title: { vi: 'Hai can nước', en: 'Two water cans' },
      prompt: {
        vi: 'Can 1 có 12 lít nước. Can 2 có nhiều hơn can 1 là 5 lít. Hỏi cả hai can có bao nhiêu lít nước?',
        en: 'Can 1 holds 12 L of water. Can 2 holds 5 L more than Can 1. How many litres are in both cans?'
      },
      a: 12, b: 5, op1: '+', op2: 'a+r1',
      subQChoices: [
        { id: 'can2', vi: 'Can 2 có bao nhiêu lít nước?', en: 'How many litres are in Can 2?' },
        { id: 'diff', vi: 'Can 1 ít hơn can 2 mấy lít?', en: 'How many fewer litres are in Can 1?' },
        { id: 'half', vi: 'Mỗi can chia đôi được mấy lít?', en: 'How many litres is half a can?' }
      ],
      correctSubQ: 'can2',
      op1Choices: [
        { id: '12+5', label: '12 + 5', op: '+', val: 17 },
        { id: '12-5', label: '12 − 5', op: '-', val: 7 },
        { id: '12x5', label: '12 × 5', op: '*', val: 60 }
      ],
      correctOp1Id: '12+5',
      op2Choices: [
        { id: '12+r1', label: '12 + (kết quả bước 1)', enLabel: '12 + (step 1)', mode: 'a+r1' },
        { id: 'r1-12', label: '(kết quả bước 1) − 12', enLabel: '(step 1) − 12', mode: 'r1-a' },
        { id: 'r1+5', label: '(kết quả bước 1) + 5', enLabel: '(step 1) + 5', mode: 'r1+b' }
      ],
      correctOp2Id: '12+r1',
      unit: { vi: 'lít', en: 'L' }
    },
    {
      id: 'p-times',
      taskId: 't-times',
      title: { vi: 'Hai ngăn sách', en: 'Two bookshelves' },
      prompt: {
        vi: 'Ngăn trên có 8 quyển sách. Ngăn dưới có số sách gấp 3 lần ngăn trên. Hỏi cả hai ngăn có bao nhiêu quyển sách?',
        en: 'The top shelf has 8 books. The bottom shelf has 3 times as many. How many books are on both shelves?'
      },
      a: 8, b: 3, op1: '*', op2: 'a+r1',
      subQChoices: [
        { id: 'bot', vi: 'Ngăn dưới có bao nhiêu quyển sách?', en: 'How many books are on the bottom shelf?' },
        { id: 'more', vi: 'Ngăn trên nhiều hơn mấy quyển?', en: 'How many more books on the top shelf?' },
        { id: 'share', vi: 'Mỗi bạn được mấy quyển?', en: 'How many books per child?' }
      ],
      correctSubQ: 'bot',
      op1Choices: [
        { id: '8x3', label: '8 × 3', op: '*', val: 24 },
        { id: '8+3', label: '8 + 3', op: '+', val: 11 },
        { id: '8-3', label: '8 − 3', op: '-', val: 5 }
      ],
      correctOp1Id: '8x3',
      op2Choices: [
        { id: '8+r1', label: '8 + (kết quả bước 1)', enLabel: '8 + (step 1)', mode: 'a+r1' },
        { id: 'r1-8', label: '(kết quả bước 1) − 8', enLabel: '(step 1) − 8', mode: 'r1-a' },
        { id: 'r1+3', label: '(kết quả bước 1) + 3', enLabel: '(step 1) + 3', mode: 'r1+b' }
      ],
      correctOp2Id: '8+r1',
      unit: { vi: 'quyển', en: 'books' }
    },
    {
      id: 'p-less',
      taskId: 't-less',
      title: { vi: 'Bán bánh mì', en: 'Selling buns' },
      prompt: {
        vi: 'Buổi sáng tiệm bán 35 cái bánh. Buổi chiều bán ít hơn buổi sáng 9 cái. Hỏi cả ngày bán bao nhiêu cái bánh?',
        en: 'A shop sells 35 buns in the morning and 9 fewer in the afternoon. How many buns are sold all day?'
      },
      a: 35, b: 9, op1: '-', op2: 'a+r1',
      subQChoices: [
        { id: 'pm', vi: 'Buổi chiều tiệm bán bao nhiêu cái bánh?', en: 'How many buns are sold in the afternoon?' },
        { id: 'left', vi: 'Cửa hàng còn lại mấy cái bánh?', en: 'How many buns remain?' },
        { id: 'price', vi: 'Mỗi cái bánh giá bao nhiêu?', en: 'How much is each bun?' }
      ],
      correctSubQ: 'pm',
      op1Choices: [
        { id: '35-9', label: '35 − 9', op: '-', val: 26 },
        { id: '35+9', label: '35 + 9', op: '+', val: 44 },
        { id: '35x9', label: '35 × 9', op: '*', val: 315 }
      ],
      correctOp1Id: '35-9',
      op2Choices: [
        { id: '35+r1', label: '35 + (kết quả bước 1)', enLabel: '35 + (step 1)', mode: 'a+r1' },
        { id: '35-r1', label: '35 − (kết quả bước 1)', enLabel: '35 − (step 1)', mode: 'a-r1' },
        { id: 'r1+9', label: '(kết quả bước 1) + 9', enLabel: '(step 1) + 9', mode: 'r1+b' }
      ],
      correctOp2Id: '35+r1',
      unit: { vi: 'cái', en: 'buns' }
    },
    {
      id: 'p-share',
      taskId: 't-share',
      title: { vi: 'Chia đều nhãn dán', en: 'Sharing stickers' },
      prompt: {
        vi: 'Mai có 18 nhãn dán, Lan có 6 nhãn dán. Hai bạn gộp lại chia đều cho 4 bạn. Mỗi bạn được mấy nhãn dán?',
        en: 'Mai has 18 stickers and Lan has 6. They combine and share them equally among 4 friends. How many per friend?'
      },
      a: 18, b: 6, c: 4, op1: '+', op2: 'r1/c',
      subQChoices: [
        { id: 'sum', vi: 'Cả hai bạn có tất cả bao nhiêu nhãn dán?', en: 'How many stickers do both have in all?' },
        { id: 'diff', vi: 'Mai nhiều hơn Lan mấy nhãn dán?', en: 'How many more does Mai have?' },
        { id: 'each', vi: 'Lan chia riêng cho 4 bạn được mấy?', en: 'How many if only Lan shares?' }
      ],
      correctSubQ: 'sum',
      op1Choices: [
        { id: '18+6', label: '18 + 6', op: '+', val: 24 },
        { id: '18-6', label: '18 − 6', op: '-', val: 12 },
        { id: '18:6', label: '18 : 6', op: '/', val: 3 }
      ],
      correctOp1Id: '18+6',
      op2Choices: [
        { id: 'r1:4', label: '(kết quả bước 1) : 4', enLabel: '(step 1) ÷ 4', mode: 'r1/c' },
        { id: 'r1x4', label: '(kết quả bước 1) × 4', enLabel: '(step 1) × 4', mode: 'r1*c' },
        { id: 'r1-4', label: '(kết quả bước 1) − 4', enLabel: '(step 1) − 4', mode: 'r1-c' }
      ],
      correctOp2Id: 'r1:4',
      unit: { vi: 'nhãn dán', en: 'stickers' }
    }
  ];

  var TASKS = [
    { id: 't-more', text: { vi: 'Xếp đúng 2 bước bài “Hai can nước” (nhiều hơn)', en: 'Solve the “Two water cans” (more than) problem' } },
    { id: 't-times', text: { vi: 'Xếp đúng 2 bước bài “Hai ngăn sách” (gấp lên)', en: 'Solve the “Two bookshelves” (times as many) problem' } },
    { id: 't-less', text: { vi: 'Xếp đúng 2 bước bài “Bán bánh mì” (ít hơn)', en: 'Solve the “Selling buns” (fewer than) problem' } },
    { id: 't-share', text: { vi: 'Xếp đúng 2 bước bài “Chia đều nhãn dán” (gộp rồi chia)', en: 'Solve the “Sharing stickers” (combine then share) problem' } }
  ];

  function problems() {
    return PROBLEMS.slice();
  }

  function step1(p) {
    if (p.op1 === '+') return p.a + p.b;
    if (p.op1 === '-') return p.a - p.b;
    if (p.op1 === '*') return p.a * p.b;
    if (p.op1 === '/') return p.a / p.b;
    throw new Error('Unknown op1: ' + p.op1);
  }

  function step2(p, r1) {
    if (p.op2 === 'a+r1') return p.a + r1;
    if (p.op2 === 'r1/c') return r1 / p.c;
    if (p.op2 === 'a-r1') return p.a - r1;
    throw new Error('Unknown op2: ' + p.op2);
  }

  function check(p, choice) {
    choice = choice || {};
    var expectedR1 = step1(p);
    var expectedR2 = step2(p, expectedR1);
    var subQOk = choice.subQId === p.correctSubQ;
    var op1Ok = choice.op1Id === p.correctOp1Id;
    var op2Ok = choice.op2Id === p.correctOp2Id;
    return {
      ok: subQOk && op1Ok && op2Ok,
      subQOk: subQOk,
      op1Ok: op1Ok,
      op2Ok: op2Ok,
      expectedR1: expectedR1,
      expectedR2: expectedR2
    };
  }

  function tasksDone(solvedIds) {
    solvedIds = solvedIds || [];
    var done = {};
    PROBLEMS.forEach(function (p) {
      if (solvedIds.indexOf(p.id) >= 0) done[p.taskId] = true;
    });
    return done;
  }

  var model = {
    TASKS: TASKS,
    problems: problems,
    step1: step1,
    step2: step2,
    check: check,
    tasksDone: tasksDone
  };

  function widget(container, ctx) {
    var idx = 0;
    var selSub = null, selOp1 = null, selOp2 = null;
    var solved = [];
    var result = null;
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
      var p = PROBLEMS[idx];
      var tabs = PROBLEMS.map(function (item, i) {
        var active = i === idx;
        var isDone = solved.indexOf(item.id) >= 0;
        return '<button data-prob="' + i + '" style="padding:6px 10px;border-radius:8px;border:2px solid ' + (active ? '#1d4ed8' : (isDone ? '#16a34a' : '#cbd5e1')) + ';background:' + (active ? '#dbeafe' : (isDone ? '#dcfce7' : '#fff')) + ';font-weight:700;cursor:pointer;">' + item.title.vi + (isDone ? ' ✓' : '') + '</button>';
      }).join(' ');

      function btnRow(list, attr, selected, labelFn) {
        return list.map(function (item) {
          var on = selected === item.id;
          return '<button ' + attr + '="' + item.id + '" style="padding:7px 10px;border-radius:8px;border:2px solid ' + (on ? '#1d4ed8' : '#cbd5e1') + ';background:' + (on ? '#dbeafe' : '#fff') + ';font-weight:600;cursor:pointer;text-align:left;">' + labelFn(item) + '</button>';
        }).join(' ');
      }

      var feedbackHtml = '';
      if (result) {
        if (result.ok) {
          feedbackHtml = '<div style="margin-top:10px;padding:10px 12px;border-radius:10px;background:#dcfce7;color:#166534;font-weight:700;">Chính xác! Bước 1 = ' + result.expectedR1 + ', Bước 2 = ' + result.expectedR2 + ' ' + p.unit.vi + '.<br><span style="font-size:13px;font-weight:600;">Correct! Step 1 = ' + result.expectedR1 + ', Step 2 = ' + result.expectedR2 + ' ' + p.unit.en + '.</span></div>';
        } else {
          var hint = !result.subQOk ? 'Con xem lại câu hỏi phụ cần tìm trước.' : (!result.op1Ok ? 'Con xem lại phép tính ở Bước 1.' : 'Con xem lại phép tính ở Bước 2.');
          feedbackHtml = '<div style="margin-top:10px;padding:10px 12px;border-radius:10px;background:#fee2e2;color:#991b1b;font-weight:700;">Chưa đúng. ' + hint + '</div>';
        }
      }

      container.innerHTML =
        '<div style="font-family:system-ui,sans-serif;max-width:460px;margin:0 auto;">' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">' + tabs + '</div>' +
          '<div style="padding:10px 12px;border-radius:10px;background:#f8fafc;border:1px solid #cbd5e1;margin-bottom:10px;">' +
            '<div style="font-weight:700;color:#0f172a;">' + p.prompt.vi + '</div>' +
            '<div style="font-size:13px;color:#475569;margin-top:4px;">' + p.prompt.en + '</div>' +
          '</div>' +
          '<div style="margin-bottom:8px;"><div style="font-weight:700;margin-bottom:4px;">1. Câu hỏi phụ (Bước 1 tìm gì?)</div><div style="display:flex;flex-direction:column;gap:6px;">' +
            btnRow(p.subQChoices, 'data-sub', selSub, function (x) { return x.vi; }) +
          '</div></div>' +
          '<div style="margin-bottom:8px;"><div style="font-weight:700;margin-bottom:4px;">2. Phép tính Bước 1</div><div style="display:flex;gap:6px;flex-wrap:wrap;">' +
            btnRow(p.op1Choices, 'data-op1', selOp1, function (x) { return x.label; }) +
          '</div></div>' +
          '<div style="margin-bottom:10px;"><div style="font-weight:700;margin-bottom:4px;">3. Phép tính Bước 2</div><div style="display:flex;gap:6px;flex-wrap:wrap;">' +
            btnRow(p.op2Choices, 'data-op2', selOp2, function (x) { return x.label; }) +
          '</div></div>' +
          '<button data-check="1" style="padding:8px 16px;border-radius:8px;border:none;background:#1d4ed8;color:#fff;font-weight:700;cursor:pointer;">Kiểm tra / Check</button>' +
          feedbackHtml +
        '</div>';

      container.querySelectorAll('[data-prob]').forEach(function (b) {
        b.onclick = function () {
          idx = Number(b.getAttribute('data-prob'));
          selSub = null; selOp1 = null; selOp2 = null; result = null;
          render();
        };
      });
      container.querySelectorAll('[data-sub]').forEach(function (b) {
        b.onclick = function () { selSub = b.getAttribute('data-sub'); result = null; render(); };
      });
      container.querySelectorAll('[data-op1]').forEach(function (b) {
        b.onclick = function () { selOp1 = b.getAttribute('data-op1'); result = null; render(); };
      });
      container.querySelectorAll('[data-op2]').forEach(function (b) {
        b.onclick = function () { selOp2 = b.getAttribute('data-op2'); result = null; render(); };
      });
      var chk = container.querySelector('[data-check]');
      if (chk) {
        chk.onclick = function () {
          result = check(p, { subQId: selSub, op1Id: selOp1, op2Id: selOp2 });
          if (result.ok && solved.indexOf(p.id) < 0) {
            solved.push(p.id);
            report(tasksDone(solved));
          }
          render();
        };
      }
    }

    render();
  }

  widget.model = model;
  KL.registerWidget('m3-two-step/two-step-builder', widget);
})(typeof window !== 'undefined' ? window : globalThis);
