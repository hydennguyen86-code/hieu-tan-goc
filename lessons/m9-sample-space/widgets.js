/* Widget for m9-sample-space. Game 1: how many outcomes does a two-step draw have (order, putting back)? Game 2: a probability with two dice.
 * Every guess comes before its result; only the first guess of a case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi, en: en }; }

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) {
      var t = a % b;
      a = b;
      b = t;
    }
    return a || 1;
  }

  function prob(favourable, total) {
    if (!Number.isFinite(favourable) || !Number.isFinite(total) || total <= 0 || favourable < 0 || favourable > total) {
      return { valid: false, num: 0, den: 0, simNum: 0, simDen: 1, value: 0, percent: 0 };
    }
    var g = gcd(favourable, total);
    var simNum = favourable / g;
    var simDen = total / g;
    var val = favourable / total;
    return {
      valid: true,
      num: favourable,
      den: total,
      simNum: simNum,
      simDen: simDen,
      value: Math.round(val * 10000) / 10000,
      percent: Math.round(val * 1000) / 10
    };
  }

  var EVENTS = [
    {
      id: 'sum7',
      label: { vi: 'Tổng hai mặt bằng 7', en: 'Sum of two faces is 7' },
      test: function (a, b) { return a + b === 7; }
    },
    {
      id: 'sum5',
      label: { vi: 'Tổng hai mặt bằng 5', en: 'Sum of two faces is 5' },
      test: function (a, b) { return a + b === 5; }
    },
    {
      id: 'sumGe10',
      label: { vi: 'Tổng hai mặt từ 10 trở lên', en: 'Sum is at least 10' },
      test: function (a, b) { return a + b >= 10; }
    },
    {
      id: 'doubles',
      label: { vi: 'Hai mặt cùng số chấm', en: 'Both dice show the same face' },
      test: function (a, b) { return a === b; }
    },
    {
      id: 'bothEven',
      label: { vi: 'Cả hai mặt đều chẵn', en: 'Both faces are even' },
      test: function (a, b) { return a % 2 === 0 && b % 2 === 0; }
    },
    {
      id: 'prod6',
      label: { vi: 'Tích hai mặt bằng 6', en: 'Product of two faces is 6' },
      test: function (a, b) { return a * b === 6; }
    }
  ];

  function evaluateTwoDice(eventId) {
    var ev = EVENTS[0];
    for (var i = 0; i < EVENTS.length; i++) {
      if (EVENTS[i].id === eventId) { ev = EVENTS[i]; break; }
    }
    var cells = [];
    var fav = 0;
    for (var r = 1; r <= 6; r++) {
      for (var c = 1; c <= 6; c++) {
        var hit = ev.test(r, c);
        if (hit) fav++;
        cells.push({ r: r, c: c, hit: hit });
      }
    }
    return {
      event: ev,
      cells: cells,
      favourable: fav,
      total: 36,
      prob: prob(fav, 36)
    };
  }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  /* Game 1. rows x cols: the table of the two steps. rule: 'all' = every cell counts, 'twice' = no cell with the same card twice,
   * 'pair' = drawn at once, so a pair and its reverse are one outcome. */
  var COUNTS = [
    { id: 'c1', rows: 'ABC', cols: '1234', rule: 'all', options: [12, 7, 16], answer: 0,
      ask: q('Đĩa thứ nhất có 3 phần đều A, B, C. Đĩa thứ hai có 4 phần đều 1, 2, 3, 4. Quay mỗi đĩa một lần.', 'Spinner one has 3 equal parts A, B, C. Spinner two has 4 equal parts 1, 2, 3, 4. Spin each one once.'),
      why: q('Mỗi chữ ghép được với 4 số nên có 3 · 4 = 12 kết quả.', 'Each letter goes with 4 numbers, so there are 3 · 4 = 12 outcomes.') },
    { id: 'c2', rows: 'ABC', cols: 'ABC', rule: 'all', options: [3, 6, 9], answer: 2,
      ask: q('Hộp có 3 thẻ A, B, C. Rút một thẻ, ghi lại, trả thẻ vào hộp rồi rút lần nữa.', 'A box has 3 cards A, B, C. Draw one, write it down, put it back and draw again.'),
      why: q('Thẻ được trả lại nên lần sau vẫn đủ 3 thẻ. Có 3 · 3 = 9 kết quả, kể cả AA.', 'The card goes back, so there are 3 cards again. That makes 3 · 3 = 9 outcomes, AA included.') },
    { id: 'c3', rows: 'ABC', cols: 'ABC', rule: 'twice', options: [9, 3, 6], answer: 2,
      ask: q('Hộp có 3 thẻ A, B, C. Rút một thẻ để ra ngoài rồi rút thẻ thứ hai. Có kể thứ tự rút.', 'A box has 3 cards A, B, C. Draw one and keep it out, then draw a second one. The order matters.'),
      why: q('Thẻ đầu không trả lại nên bỏ các ô AA, BB, CC. Còn 3 · 2 = 6 kết quả.', 'The first card stays out, so AA, BB and CC go. That leaves 3 · 2 = 6 outcomes.') },
    { id: 'c4', rows: 'ABCD', cols: 'ABCD', rule: 'pair', options: [12, 6, 16], answer: 1,
      ask: q('Hộp có 4 thẻ A, B, C, D. Thò tay lấy cùng lúc 2 thẻ.', 'A box has 4 cards A, B, C, D. Take out 2 cards at the same time.'),
      why: q('Lấy cùng lúc nên AB và BA là một. Ô nét đứt là đôi đã đếm rồi, chỉ còn 6 kết quả.', 'They come out together, so AB and BA are the same. Dashed cells are pairs counted already, which leaves 6 outcomes.') },
    { id: 'c5', rows: 'AB', cols: '1234', rule: 'all', options: [6, 8, 16], answer: 1,
      ask: q('Đĩa thứ nhất có 2 phần đều A, B. Đĩa thứ hai có 4 phần đều 1, 2, 3, 4. Quay mỗi đĩa một lần.', 'Spinner one has 2 equal parts A, B. Spinner two has 4 equal parts 1, 2, 3, 4. Spin each one once.'),
      why: q('Hai hàng, mỗi hàng 4 ô nên có 2 · 4 = 8 kết quả.', 'Two rows of 4 cells make 2 · 4 = 8 outcomes.') },
    { id: 'c6', rows: 'ABC', cols: 'ABC', rule: 'pair', options: [3, 6, 9], answer: 0,
      ask: q('Hộp có 3 thẻ A, B, C. Thò tay lấy cùng lúc 2 thẻ.', 'A box has 3 cards A, B, C. Take out 2 cards at the same time.'),
      why: q('Chỉ có ba đôi AB, AC, BC. Ô nét đứt là đôi đã đếm rồi.', 'There are only three pairs AB, AC, BC. Dashed cells are pairs counted already.') }
  ];
  /** Cells of the table: kind 'hit' (an outcome), 'no' (cannot happen) or 'same' (already counted the other way round). */
  function outcomes(c) {
    var out = [];
    c.rows.split('').forEach(function (a, i) {
      c.cols.split('').forEach(function (b, j) {
        out.push({ r: i, c: j, name: a + b, kind: c.rule !== 'all' && i === j ? 'no' : c.rule === 'pair' && i > j ? 'same' : 'hit' });
      });
    });
    return out;
  }
  /* Game 2. test(a, b): a = dots on the red die (rows), b = dots on the blue die (columns). options: favourable cells out of 36. */
  var DICE = [
    { id: 'd1', options: [6, 3, 12], answer: 1, test: function (a, b) { return a === 2 * b; },
      name: q('Số chấm con đỏ gấp đôi con xanh', 'The red die shows twice the blue one'),
      why: q('Chỉ có (2, 1), (4, 2) và (6, 3). Đổi chỗ thì con xanh lại gấp đôi con đỏ.', 'Only (2, 1), (4, 2) and (6, 3). Swapped, the blue die would be twice the red one.') },
    { id: 'd2', options: [4, 2, 6], answer: 0, test: function (a, b) { return a * b === 6; },
      name: q('Tích hai số chấm bằng 6', 'The product of the two numbers is 6'),
      why: q('Có (1, 6), (2, 3) và hai cặp đổi chỗ (3, 2), (6, 1).', 'There are (1, 6), (2, 3) and the two swapped pairs (3, 2), (6, 1).') },
    { id: 'd3', options: [6, 1, 11], answer: 0, test: function (a) { return a === 3; },
      name: q('Con đỏ ra 3 chấm', 'The red die shows 3'),
      why: q('Con xanh ra mặt nào cũng được nên cả hàng số 3 đều thuận lợi.', 'The blue die can show anything, so the whole row 3 is favourable.') },
    { id: 'd4', options: [2, 4, 3], answer: 2, test: function (a, b) { return a + b === 4; },
      name: q('Tổng số chấm bằng 4', 'The sum is 4'),
      why: q('Có (1, 3), (2, 2), (3, 1). Riêng (2, 2) đổi chỗ vẫn là ô đó.', 'There are (1, 3), (2, 2), (3, 1). Swapping (2, 2) gives the same cell.') },
    { id: 'd5', options: [3, 4, 6], answer: 2, test: function (a, b) { return a + b > 9; },
      name: q('Tổng số chấm lớn hơn 9', 'The sum is more than 9'),
      why: q('Các ô thuận lợi dồn vào góc dưới bên phải, 3 ô, 2 ô rồi 1 ô.', 'The favourable cells fill the bottom right corner, 3, then 2, then 1.') },
    { id: 'd6', options: [2, 4, 12], answer: 1, test: function (a, b) { return a > 4 && b > 4; },
      name: q('Cả hai mặt đều hơn 4 chấm', 'Both dice show more than 4'),
      why: q('Mỗi con có hai mặt 5 và 6, ghép lại được 2 · 2 ô.', 'Each die has two such faces, 5 and 6, and they make 2 · 2 cells.') }
  ];
  function favourable(c) {
    var n = 0;
    for (var a = 1; a <= 6; a++) for (var b = 1; b <= 6; b++) if (c.test(a, b)) n++;
    return n;
  }
  var GAMES = [
    { id: 'count', task: 'pick-sum7', name: q('Đếm kết quả', 'Count outcomes'), cases: COUNTS },
    { id: 'dice', task: 'pick-other', name: q('Hai xúc xắc', 'Two dice'), cases: DICE }
  ];
  var NEED = 4;
  function askOf(g, c) {
    if (g === 0) return q(c.ask.vi + ' Có bao nhiêu kết quả có thể?', c.ask.en + ' How many outcomes are possible?');
    return q('Gieo một con đỏ, một con xanh, đều cân đối. ' + c.name.vi + ', xác suất là bao nhiêu?', 'Roll one red and one blue fair die. ' + c.name.en + '. What is the probability?');
  }
  function optionOf(g, c, i) { var s = g === 0 ? String(c.options[i]) : c.options[i] + '/36'; return q(s, s); }
  function whyOf(g, c) {
    if (g === 0) return c.why;
    var n = favourable(c), p = prob(n, 36), s = 'P = ' + n + '/36 = ' + p.simNum + '/' + p.simDen + '.';
    return q(c.why.vi + ' ' + s, c.why.en + ' ' + s);
  }

  var INK = '#0f172a', RED = '#b91c1c', BLUE = '#1e3a8a', H = 244;
  function text(x, y, s, fill) { return KL.svg.t(x, y, s, s, { size: 22, weight: 700, fill: fill || INK }); }
  function rect(cls, x, y, w, h, fill, line, more) { return '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + fill + '" stroke="' + line + '" stroke-width="2"' + (more || '') + '/>'; }
  function drawCount(c, open) {
    var W = 72, T = 46, x0 = (400 - W * c.cols.length + 44) / 2, y0 = 42, s = '';
    c.cols.split('').forEach(function (b, j) { s += text(x0 + W * j + W / 2, 32, b, BLUE); });
    c.rows.split('').forEach(function (a, i) { s += text(x0 - 26, y0 + T * i + 31, a, RED); });
    outcomes(c).forEach(function (o) {
      var x = x0 + W * o.c + 3, y = y0 + T * o.r + 3, w = W - 6, h = T - 6;
      if (!open) s += rect('cell blank', x, y, w, h, '#ffffff', '#94a3b8');
      else if (o.kind === 'hit') s += rect('cell hit', x, y, w, h, '#dbeafe', '#1d4ed8') + text(x + w / 2, y + 28, o.name);
      else if (o.kind === 'same') s += rect('cell same', x, y, w, h, '#f8fafc', '#94a3b8', ' stroke-dasharray="6 5"') + text(x + w / 2, y + 28, o.name, '#64748b');
      else s += rect('cell no', x, y, w, h, '#e2e8f0', '#94a3b8') + '<path d="M' + (x + 22) + ',' + (y + 9) + ' l22,22 m0,-22 l-22,22" fill="none" stroke="' + RED + '" stroke-width="3.5"/>';
    });
    return s;
  }
  function drawDice(c, open) {
    var W = 50, T = 33, x0 = 72, y0 = 38, s = '';
    for (var i = 1; i <= 6; i++) s += text(x0 + W * (i - 0.5), 28, String(i), BLUE) + text(x0 - 26, y0 + T * (i - 1) + 24, String(i), RED);
    for (var a = 1; a <= 6; a++) for (var b = 1; b <= 6; b++) {
      var hit = open && c.test(a, b), x = x0 + W * (b - 1) + 2, y = y0 + T * (a - 1) + 2;
      s += rect('cell' + (hit ? ' hit' : ''), x, y, W - 4, T - 4, hit ? '#dbeafe' : '#ffffff', hit ? '#1d4ed8' : '#94a3b8') + (hit ? '<circle cx="' + (x + W / 2 - 2) + '" cy="' + (y + T / 2 - 2) + '" r="7" fill="#1d4ed8"/>' : '');
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m9-sspace-w', '.m9ssw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9ssw .wk-seg{flex-wrap:wrap}.m9ssw .wk-seg button{min-height:46px;min-width:48px}.m9ssw .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m9ssw'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, H, { alt: q('Bảng kết quả còn để trống; đoán xong mới đánh dấu các ô', 'The table of outcomes is empty; its cells are marked after the guess') });
    pic.setAttribute('data-role', 'picture');
    var say = h('div.wk-readout', { 'data-role': 'ask' }), axis = h('div.wk-label', { 'data-role': 'axis' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Question'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(say);
    wrap.appendChild(axis);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: optionOf(st.game, now(), i) };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a question first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), why = whyOf(g, now());
      if (!s) return q('Con đoán trước, bảng sẽ đánh dấu sau. Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Guess first; the table is marked afterwards. Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another question.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), why) : join(why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      var c = now(), open = !!st.shown[st.game];
      redraw.forEach(function (f) { f(); });
      clear(say).appendChild(bi(askOf(st.game, c)));
      clear(axis).appendChild(bi(st.game ? q('Mỗi hàng là một mặt của con đỏ, mỗi cột là một mặt của con xanh.', 'Each row is a face of the red die, each column a face of the blue die.')
        : c.rule === 'pair' ? q('Hàng và cột là hai thẻ lấy ra.', 'Rows and columns are the two cards taken.') : q('Hàng là lần đầu, cột là lần sau.', 'Rows are the first step, columns the second.')));
      pic.innerHTML = '<rect width="400" height="' + H + '" rx="16" fill="#f8fafc"/>' + (st.game ? drawDice(c, open) : drawCount(c, open));
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    prob: prob, gcd: gcd, evaluateTwoDice: evaluateTwoDice, EVENTS: EVENTS,
    marks: marks, COUNTS: COUNTS, DICE: DICE, GAMES: GAMES, NEED: NEED, outcomes: outcomes, favourable: favourable, askOf: askOf, whyOf: whyOf, optionOf: optionOf
  };
  KL.registerWidget('m9-sample-space/two-dice', mount);
})(typeof window !== 'undefined' ? window : globalThis);
