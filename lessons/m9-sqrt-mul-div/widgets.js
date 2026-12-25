/* m9-sqrt-mul-div widget "root-calc". Four games, guess first, then the picture shows the result:
 *   split: rectangle a × b with perfect squares, how long is the side of the square with the same area?
 *   join:  √a · √b where neither root is whole;   div: two squares of area a and b, how many times as long is the big side?
 *   sign:  which side of the rule can be worked out when a factor is negative or zero?
 * Only the first guess of each case counts. All pictures are to scale; all cases are self-made.
 * Pure model: KL.widgets['m9-sqrt-mul-div/root-calc'].model (no DOM, unit-testable).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var MINUS = '−';

  function isqrt(n) {
    if (typeof n !== 'number' || !isFinite(n) || n < 0 || Math.floor(n) !== n) return null;
    var r = Math.floor(Math.sqrt(n));
    while (r * r > n) r--;
    while ((r + 1) * (r + 1) <= n) r++;
    return r;
  }
  function isPerfectSquare(n) { var r = isqrt(n); return r !== null && r * r === n; }

  function sqrt(x) {
    if (typeof x !== 'number' || !isFinite(x) || x < 0) return null;
    if (isPerfectSquare(x)) return isqrt(x);
    return Math.sqrt(x);
  }

  function defined(a, b, op) {
    if (op === 'div') {
      var lhsOk = typeof a === 'number' && typeof b === 'number' && isFinite(a) && isFinite(b) && b !== 0 && (a / b) >= 0;
      var rhsOk = typeof a === 'number' && typeof b === 'number' && isFinite(a) && isFinite(b) && a >= 0 && b > 0;
      return { lhs: lhsOk, rhs: rhsOk, both: lhsOk && rhsOk };
    }
    var mLhs = typeof a === 'number' && typeof b === 'number' && isFinite(a) && isFinite(b) && (a * b) >= 0;
    var mRhs = typeof a === 'number' && typeof b === 'number' && isFinite(a) && isFinite(b) && a >= 0 && b >= 0;
    return { lhs: mLhs, rhs: mRhs, both: mLhs && mRhs };
  }

  function productRule(a, b) {
    var def = defined(a, b, 'mul');
    var lhs = def.lhs ? sqrt(a * b) : null;
    var rhs = def.rhs ? sqrt(a) * sqrt(b) : null;
    var eq = lhs !== null && rhs !== null && Math.abs(lhs - rhs) < 1e-9;
    return { a: a, b: b, op: 'mul', lhs: lhs, rhs: rhs, defined: def, equal: eq };
  }

  function quotientRule(a, b) {
    var def = defined(a, b, 'div');
    var lhs = def.lhs ? sqrt(a / b) : null;
    var rhs = def.rhs ? sqrt(a) / sqrt(b) : null;
    var eq = lhs !== null && rhs !== null && Math.abs(lhs - rhs) < 1e-9;
    return { a: a, b: b, op: 'div', lhs: lhs, rhs: rhs, defined: def, equal: eq };
  }

  function check(a, b, op) {
    return op === 'div' ? quotientRule(a, b) : productRule(a, b);
  }

  function fmt(x, places, sep) {
    if (x === null || x === undefined || !isFinite(x)) return '?';
    var neg = x < 0, v = Math.abs(x);
    if (Math.abs(v - Math.round(v)) < 1e-9) return (neg && Math.round(v) !== 0 ? MINUS : '') + String(Math.round(v));
    var s = places == null ? String(Math.round(v * 1000) / 1000) : v.toFixed(places);
    if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return (neg && Number(s) !== 0 ? MINUS : '') + s.replace('.', sep);
  }
  function formatVi(x, places) { return fmt(x, places, ','); }
  function formatEn(x, places) { return fmt(x, places, '.'); }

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

  /* options as printed (decimal comma, turned into a point for English); answer = place of the right one */
  var BOTH = { vi: 'Cả hai vế', en: 'Both sides' }, LEFT = { vi: 'Chỉ vế trái', en: 'Only the left side' }, NONE = { vi: 'Không vế nào', en: 'Neither side' };
  var CASES = {
    split: [
      { id: 's1', a: 4, b: 16, options: ['10', '8', '6'], answer: 1 },
      { id: 's2', a: 9, b: 16, options: ['12', '12,5', '7'], answer: 0 },
      { id: 's3', a: 1, b: 9, options: ['3', '4', '5'], answer: 0 },
      { id: 's4', a: 4, b: 49, options: ['9', '26,5', '14'], answer: 2 },
      { id: 's5', a: 25, b: 36, options: ['30,5', '11', '30'], answer: 2 }
    ],
    join: [
      { id: 'j1', a: 2, b: 32, options: ['√34', '64', '8'], answer: 2 },
      { id: 'j2', a: 7, b: 28, options: ['√35', '14', '196'], answer: 1 },
      { id: 'j3', a: 2, b: 7, options: ['3', '√14', '14'], answer: 1 },
      { id: 'j4', a: 8, b: 18, options: ['12', '144', '√26'], answer: 0 },
      { id: 'j5', a: 11, b: 44, options: ['484', '22', '√55'], answer: 1 }
    ],
    div: [
      { id: 'd1', a: 18, b: 2, options: ['3', '9', '4,5'], answer: 0 },
      { id: 'd2', a: 28, b: 7, options: ['4', '16', '2'], answer: 2 },
      { id: 'd3', a: 75, b: 3, options: ['25', '5', '12,5'], answer: 1 },
      { id: 'd4', a: 25, b: 4, options: ['21', '2,5', '6,25'], answer: 1 },
      { id: 'd5', a: 98, b: 2, options: ['7', '24,5', '49'], answer: 0 }
    ],
    sign: [
      { id: 'n1', op: 'mul', a: -3, b: -27, options: [BOTH, LEFT, NONE], answer: 1,
        why: { vi: 'Tích là 81 nên vế trái là 9. Vế phải có √(−3), số âm không có căn bậc hai.', en: 'The product is 81, so the left side is 9. The right side has √(−3), and a negative number has no square root.' } },
      { id: 'n2', op: 'mul', a: -5, b: 8, options: [NONE, BOTH, LEFT], answer: 0,
        why: { vi: 'Tích là −40, số âm. Vế trái hỏng, vế phải có √(−5) cũng hỏng.', en: 'The product is −40, a negative number. The left side fails, and the right side fails too because of √(−5).' } },
      { id: 'n3', op: 'mul', a: 0, b: 7, options: [BOTH, NONE, LEFT], answer: 0,
        why: { vi: 'Số 0 có căn bậc hai là 0. Hai vế cùng bằng 0.', en: 'The square root of 0 is 0. Both sides are 0.' } },
      { id: 'n4', op: 'div', a: -18, b: -2, options: [NONE, BOTH, LEFT], answer: 2,
        why: { vi: 'Thương là 9 nên vế trái là 3. Vế phải có √(−18), không tính được.', en: 'The quotient is 9, so the left side is 3. The right side has √(−18), which does not exist.' } },
      { id: 'n5', op: 'div', a: 11, b: 0, options: [BOTH, LEFT, NONE], answer: 2,
        why: { vi: 'Vế nào cũng phải chia cho 0. Vì thế quy tắc chia cần B > 0.', en: 'Each side has to divide by 0. That is why the quotient rule needs B > 0.' } }
    ]
  };
  var KINDS = ['split', 'join', 'div', 'sign'], TASK = { split: 'mul-split', join: 'mul-join', div: 'div-rule', sign: 'neg-trap' }, NEED = 4;

  var model = {
    isqrt: isqrt, isPerfectSquare: isPerfectSquare, sqrt: sqrt, defined: defined, productRule: productRule, quotientRule: quotientRule,
    check: check, formatVi: formatVi, formatEn: formatEn, marks: marks, CASES: CASES, KINDS: KINDS, TASK: TASK, NEED: NEED
  };

  function both(s) { return { vi: s, en: s.replace(/(\d),(\d)/g, '$1.$2') }; }
  function join(a, b) { return b ? { vi: a.vi + ' ' + b.vi, en: a.en + ' ' + b.en } : a; }
  function num(n) { return n < 0 ? '(' + MINUS + -n + ')' : String(n); }
  /** The two sides of the rule, as printed. */
  function sides(c) { var s = c.op === 'div' ? ' : ' : ' · '; return ['√(' + num(c.a) + s + num(c.b) + ')', '√' + num(c.a) + s + '√' + num(c.b)]; }
  var AGAIN = { vi: 'Con làm đúng một câu mới rồi quay lại câu này nhé.', en: 'Get a new one right, then come back to this one.' };
  var REOPEN = { vi: 'Các câu còn lại đã mở lại, con thử lại nhé.', en: 'The remaining ones are open again. Have another go.' };
  var FREED = { vi: 'Câu làm sai lúc trước đã mở lại.', en: 'The ones you missed are open again.' };

  var NAME = { split: { vi: 'Tách tích', en: 'Split a product' }, join: { vi: 'Gộp tích', en: 'Join a product' }, div: { vi: 'Chia', en: 'Divide' }, sign: { vi: 'Xét dấu', en: 'Check the signs' } };
  function question(kind, c) {
    if (kind === 'split') return { vi: 'Hình chữ nhật có hai cạnh ' + c.a + ' và ' + c.b + '. Hình vuông cùng diện tích có cạnh bao nhiêu?', en: 'A rectangle has sides ' + c.a + ' and ' + c.b + '. How long is the side of the square with the same area?' };
    if (kind === 'join') return { vi: 'Hình chữ nhật có hai cạnh √' + c.a + ' và √' + c.b + '. Diện tích √' + c.a + ' · √' + c.b + ' bằng số nào?', en: 'A rectangle has sides √' + c.a + ' and √' + c.b + '. Which number is its area √' + c.a + ' · √' + c.b + '?' };
    if (kind === 'div') return { vi: 'Hai hình vuông có diện tích ' + c.a + ' và ' + c.b + '. Cạnh lớn dài gấp mấy lần cạnh nhỏ?', en: 'Two squares have areas ' + c.a + ' and ' + c.b + '. How many times as long is the big side?' };
    var s = sides(c);
    return { vi: 'Vế trái là ' + s[0] + ', vế phải là ' + s[1] + '. Vế nào tính được?', en: 'The left side is ' + s[0] + ', the right side is ' + s[1] + '. Which can be worked out?' };
  }
  function reason(kind, c) {
    var a = c.a, b = c.b;
    if (kind === 'sign') return c.why;
    if (kind === 'split') return both('√(' + a + ' · ' + b + ') = √' + a + ' · √' + b + ' = ' + isqrt(a) + ' · ' + isqrt(b) + ' = ' + isqrt(a) * isqrt(b) + '.');
    if (kind === 'join') return isPerfectSquare(a * b) ? both('√' + a + ' · √' + b + ' = √' + a * b + ' = ' + isqrt(a * b) + '.')
      : { vi: '√' + a + ' · √' + b + ' = √' + a * b + '. Số ' + a * b + ' không là số chính phương nên để nguyên dấu căn.', en: '√' + a + ' · √' + b + ' = √' + a * b + '. ' + a * b + ' is not a perfect square, so the root stays.' };
    if (a % b) return both('√' + a + ' : √' + b + ' = ' + isqrt(a) + ' : ' + isqrt(b) + ' = ' + formatVi(isqrt(a) / isqrt(b)) + '.');
    return both('√' + a + ' : √' + b + ' = √(' + a + ' : ' + b + ') = √' + a / b + ' = ' + isqrt(a / b) + '.');
  }
  var ALT = {
    split: { vi: 'Hình chữ nhật ghi hai cạnh; đoán xong thì hiện hình vuông cùng diện tích', en: 'A rectangle with its two sides labelled; the square of the same area shows after the guess' },
    join: { vi: 'Hình chữ nhật có hai cạnh là hai căn; đoán xong thì hiện các ô vuông đơn vị cùng diện tích', en: 'A rectangle whose sides are two roots; unit squares of the same area show after the guess' },
    div: { vi: 'Hai hình vuông ghi diện tích; đoán xong thì hình nhỏ xếp dọc theo cạnh hình lớn', en: 'Two squares with their areas; after the guess the small one is laid along the big side' },
    sign: { vi: 'Hai vế của quy tắc; đoán xong thì mỗi vế hiện dấu tích hoặc dấu gạch', en: 'The two sides of the rule; after the guess each one gets a tick or a cross' }
  };

  function rootCalc(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, clear = ui.clear, S = KL.svg;
    ui.addStyle('m9-sqrt-mul-div-w', '.m9sm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9sm .wk-seg button{min-height:46px;min-width:48px}.m9sm .wk-group{margin-top:.6rem}');
    var book = {}, st = { mode: 'split', at: {}, note: {}, seen: {}, pressed: {} };   // seen: the case whose result is on show
    var redraw = [], asked = {}, ask = {}, msg = {}, pic = {}, panel = {}, wrap = h('div.m9sm');
    KINDS.forEach(function (k) { book[k] = marks(CASES[k].map(function (c) { return c.id; })); st.at[k] = 0; });
    host.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (x) {
          var o = look(x.v);
          x.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          x.el.setAttribute('data-mark', o.mark || '');
          if (x.was !== o.label.vi) { clear(x.el).appendChild(bi(o.label)); x.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (x) { return x.el; }))]);
    }
    function cur(kind) { return CASES[kind][st.at[kind]]; }
    function guess(kind, i) {
      var c = cur(kind), k = book[kind];
      if (k.ok[c.id]) { st.note[kind] = { vi: 'Câu này con làm đúng rồi. Con chọn câu khác nhé.', en: 'You already have this one. Pick another.' }; return; }
      if (k.lock[c.id]) { st.note[kind] = join({ vi: 'Câu này đang để sau.', en: 'This one is waiting.' }, AGAIN); return; }
      var right = i === c.answer, res = k.guess(c.id, right);
      st.pressed[kind] = i; st.seen[kind] = c.id;
      st.note[kind] = join(join(right ? { vi: 'Đúng.', en: 'Right.' } : { vi: 'Chưa đúng.', en: 'Not yet.' }, reason(kind, c)), right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
      if (k.count() >= NEED) ctx.done(TASK[kind]);
    }

    wrap.appendChild(seg('mode', { vi: 'Con chọn trò nào?', en: 'Which game?' }, KINDS, function (v) { return { pressed: st.mode === v, label: NAME[v] }; }, function (v) { st.mode = v; }));
    KINDS.forEach(function (kind) {
      ask[kind] = h('div.wk-readout', { 'data-role': 'ask-' + kind });
      msg[kind] = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + kind });
      pic[kind] = S.create(400, 236, { alt: ALT[kind] }); pic[kind].setAttribute('data-role', 'picture');
      panel[kind] = h('div', { 'data-role': 'panel-' + kind }, [
        seg(kind + '-case', { vi: 'Con chọn câu', en: 'Pick a question' }, [0, 1, 2, 3, 4], function (i) {
          var id = CASES[kind][i].id, m = book[kind].ok[id] ? 'ok' : book[kind].lock[id] ? 'lock' : '', t = 'ABCDE'.charAt(i) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
          return { pressed: st.at[kind] === i, mark: m, label: { vi: t, en: t } };
        }, function (i) {
          if (book[kind].lock[CASES[kind][i].id]) { st.note[kind] = join({ vi: 'Câu ' + 'ABCDE'.charAt(i) + ' đang để sau.', en: 'Question ' + 'ABCDE'.charAt(i) + ' is waiting.' }, AGAIN); return; }
          st.at[kind] = i; st.note[kind] = null; st.seen[kind] = null; st.pressed[kind] = null;
        }),
        ask[kind], pic[kind],
        seg(kind + '-pick', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2], function (i) {
          var o = cur(kind).options[i];
          return { pressed: st.pressed[kind] === i, label: typeof o === 'string' ? both(o) : o };
        }, function (i) { guess(kind, i); }),
        msg[kind]]);
      wrap.appendChild(panel[kind]);
    });

    /* ---------- pictures ---------- */
    var INK = '#0f172a', BLUE = '#1e3a8a', GREEN = '#166534', AMBER = '#92400e', BG = '<rect width="400" height="236" rx="16" fill="#f8fafc"/>';
    function r2(v) { return Math.round(v * 100) / 100; }
    function lab(x, y, s, fill, anchor) { return S.t(r2(x), r2(y), s, s, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
    function box(cls, x, y, w, ht, fill, line) { return '<rect class="' + cls + '" x="' + r2(x) + '" y="' + r2(y) + '" width="' + r2(w) + '" height="' + r2(ht) + '" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"/>'; }
    var draw = {
      split: function (c, seen) {   // one unit for both shapes, both standing on y = 176
        var r = Math.sqrt(c.a * c.b), U = Math.min(280 / (c.b + r), 140 / r), x = 200 - (U * (c.b + r) + 20) / 2, x2 = x + U * c.b + 46;
        return box('rect', x, 176 - U * c.a, U * c.b, U * c.a, '#dbeafe', '#1d4ed8') + lab(x - 11, 176 - U * c.a / 2 + 8, String(c.a), BLUE, 'end') + lab(x + U * c.b / 2, 206, String(c.b), BLUE) +
          (seen ? box('square', x2, 176 - U * r, U * r, U * r, '#dcfce7', '#15803d') + lab(x2 + U * r / 2, 206, String(isqrt(c.a * c.b)), GREEN) : lab(330, 150, '?', GREEN));
      },
      join: function (c, seen) {
        var U = 26, w = U * Math.sqrt(c.b), t = U * Math.sqrt(c.a), n = Math.sqrt(c.a * c.b), rows = { 8: 2, 14: 2, 12: 2, 22: 2 }[n] || 1, cols = n / rows, x = 200 - w / 2, s;
        s = box('rect', x, 14, w, t, '#dbeafe', '#1d4ed8') + lab(x - 12, 14 + t / 2 + 8, '√' + c.a, BLUE, 'end') + lab(200, 14 + t + 28, '√' + c.b, BLUE);
        if (!seen) return s + lab(200, 190, '?', GREEN);
        for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) s += box('cell', 200 - U * cols / 2 + U * i, 160 + U * j, U * Math.min(1, cols - i), U, '#dcfce7', '#15803d');
        return s;
      },
      div: function (c, seen) {   // the big square is 160 wide
        var U = 160 / Math.sqrt(c.a), small = U * Math.sqrt(c.b), k = Math.sqrt(c.a / c.b), s = box('big', 40, 20, 160, 160, '#dbeafe', '#1d4ed8');
        if (seen) for (var i = 0; i < k - 1e-9; i++) s += box('fit', 40 + i * small, 180 - small, small * Math.min(1, k - i), small, '#fed7aa', '#c2410c');
        return s + lab(120, 66, String(c.a), BLUE) + box('small', 300 - small / 2, 180 - small, small, small, '#fed7aa', '#c2410c') + lab(300, 210, String(c.b), AMBER);
      },
      sign: function (c, seen) {
        var d = defined(c.a, c.b, c.op), out = '';
        sides(c).forEach(function (t, i) {
          var good = i ? d.rhs : d.lhs, y = 16 + 106 * i;
          out += '<rect class="side" x="16" y="' + y + '" width="368" height="92" rx="14" fill="#ffffff" stroke="' + (!seen ? '#64748b' : good ? '#15803d' : '#b91c1c') + '" stroke-width="3"/>' + lab(180, y + 54, t) +
            (!seen ? '' : good ? '<path class="yes" d="M328,' + (y + 47) + ' l9,10 l17,-22" fill="none" stroke="#15803d" stroke-width="5"/>' : '<path class="nope" d="M330,' + (y + 35) + ' l22,22 M352,' + (y + 35) + ' l-22,22" fill="none" stroke="#b91c1c" stroke-width="5"/>');
        });
        return out;
      }
    };
    function start(kind) {
      var n = book[kind].count();
      return { vi: 'Con bấm một câu trả lời để xem hình. Đã đúng ' + n + ' câu.', en: 'Press an answer to see the picture. Right so far: ' + n + '.' };
    }
    function render() {
      KINDS.forEach(function (k) {
        var c = cur(k);
        panel[k].hidden = st.mode !== k;
        if (asked[k] !== c.id) { clear(ask[k]).appendChild(bi(question(k, c))); asked[k] = c.id; }
        clear(msg[k]).appendChild(bi(st.note[k] || start(k)));
        pic[k].innerHTML = BG + draw[k](c, st.seen[k] === c.id);
      });
      redraw.forEach(function (f) { f(); });
    }
    render();
    return { destroy: function () { clear(host); } };
  }

  rootCalc.model = model;
  KL.registerWidget('m9-sqrt-mul-div/root-calc', rootCalc);
})(typeof window !== 'undefined' ? window : globalThis);
