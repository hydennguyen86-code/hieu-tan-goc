/* Widget for m6-integer-ops: bracket signs and divisor cards. The child decides first; only the first try of a case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;

  function removeBrackets(expr) {
    if (!expr || !Array.isArray(expr.terms)) return null;
    var flip = expr.outsideSign === '-';
    var outTerms = expr.terms.map(function (t) {
      var s = t.sign === '-' ? '-' : '+';
      if (flip) s = s === '+' ? '-' : '+';
      return { sign: s, value: Math.abs(Number(t.value) || 0) };
    });
    return { lead: Number(expr.lead || 0), terms: outTerms, sum: total(Number(expr.lead || 0), outTerms) };
  }
  function total(start, terms) {
    return terms.reduce(function (s, t) { return s + (t.sign === '-' ? -t.value : t.value); }, start);
  }

  function divisors(n) {
    var num = Math.abs(Math.floor(Number(n)));
    if (!isFinite(num) || num === 0) return [];
    var pos = [];
    for (var d = 1; d <= num; d++) if (num % d === 0) pos.push(d);
    return pos.slice().reverse().map(function (x) { return -x; }).concat(pos);
  }

  function T(sign, value) { return { sign: sign, value: value }; }
  /* Within one sign group the three right patterns differ, so one fixed pattern never solves two of them. */
  var EXAMPLES = [
    { id: 'm1', lead: 40, outsideSign: '-', terms: [T('+', 12), T('-', 5), T('+', 9)] },
    { id: 'm2', lead: 35, outsideSign: '-', terms: [T('-', 6), T('+', 11), T('-', 4)] },
    { id: 'p1', lead: 14, outsideSign: '+', terms: [T('+', 9), T('-', 6), T('+', 2)] },
    { id: 'm3', lead: 27, outsideSign: '-', terms: [T('-', 9), T('-', 4), T('+', 11)] },
    { id: 'p2', lead: 18, outsideSign: '+', terms: [T('-', 11), T('+', 7), T('-', 2)] },
    { id: 'p3', lead: 16, outsideSign: '+', terms: [T('+', 3), T('+', 5), T('-', 10)] }
  ];
  /* Six cards for each number; the places of the divisors differ from case to case. 6 and −6 are asked later, so they are left out. */
  var DIV_CASES = [
    { id: 'd10', n: 10, cards: [-5, 0, 3, 2, -10, 4] },
    { id: 'd-20', n: -20, cards: [-4, 3, 10, 0, -1, 6] },
    { id: 'd9', n: 9, cards: [0, -3, 2, 9, 6, -9] },
    { id: 'd-12', n: -12, cards: [6, -2, 5, 0, -8, 1] },
    { id: 'd15', n: 15, cards: [2, 0, -15, 5, -4, -3] }
  ];
  function rightCards(c) { return c.cards.filter(function (k) { return k !== 0 && c.n % k === 0; }); }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      open: function (id) { return !ok[id] && !lock[id]; },
      guess: function (id, right) {
        var out = { counted: false, reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.counted = true; out.freed = Object.keys(lock).length > 0;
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

  function tasksDone(state) {
    var done = [];
    if (!state) return done;
    if (state.solvedMinus) done.push('minus-bracket');
    if (state.solvedPlus) done.push('plus-bracket');
    if (state.sawDivisors) done.push('divisors');
    return done;
  }

  function num(v) { return v < 0 ? '−' + Math.abs(v) : String(v); }
  function paren(v) { return v < 0 ? '(' + num(v) + ')' : String(v); }
  function sg(s) { return s === '-' ? '−' : '+'; }
  function inner(ex) {
    return ex.terms.map(function (t, i) { return i ? ' ' + sg(t.sign) + ' ' + t.value : (t.sign === '-' ? '−' : '') + t.value; }).join('');
  }
  function original(ex) { return ex.lead + ' ' + sg(ex.outsideSign) + ' (' + inner(ex) + ')'; }

  var NEED = 2;
  var model = {
    removeBrackets: removeBrackets, divisors: divisors, tasksDone: tasksDone, marks: marks, rightCards: rightCards,
    total: total, original: original, EXAMPLES: EXAMPLES, DIV_CASES: DIV_CASES, NEED: NEED
  };

  var AGAIN = { vi: ' Con làm đúng một bài mới rồi mới quay lại bài này.', en: ' Get a new one right before coming back to this one.' };
  var REOPEN = { vi: ' Con được thử lại tất cả các bài còn lại.', en: ' You can try all the remaining ones again.' };
  var FREED = { vi: ' Bài làm sai lúc trước đã mở lại.', en: ' The one you missed is open again.' };
  function join(a, b) { return { vi: a.vi + b.vi, en: a.en + b.en }; }

  function widget(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('m6-integer-ops-w', '.m6io .kl-svg{max-width:440px;display:block;margin:.6rem auto}' +
      '.m6io .wk-seg button,.m6io .wk-btn{min-height:46px;min-width:48px}.m6io .wk-group{margin-top:.6rem}.m6io-signs{display:flex;flex-wrap:wrap;gap:0 .7rem}.m6io-signs button{font-size:1.25rem}' +
      '.m6io [data-mark="lock"]{border-style:dashed}');
    var byId = {};
    EXAMPLES.forEach(function (e) { byId[e.id] = e; });
    function ids(sign) { return EXAMPLES.filter(function (e) { return e.outsideSign === sign; }).map(function (e) { return e.id; }); }
    var book = { '-': marks(ids('-')), '+': marks(ids('+')) };
    var divBook = marks(DIV_CASES.map(function (c) { return c.id; }));
    var st = { mode: 'brackets', ex: 'm1', signs: [null, null, null], checked: false, note: null, div: 0, picks: {}, divChecked: false, divNote: null };

    var wrap = h('div.m6io');
    container.appendChild(wrap);
    var redraw = [];
    /** A labelled group of buttons, made once; look(value) -> { pressed, label, mark } is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) {
        var b = h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } });
        return { v: v, el: b, was: '' };
      });
      var lab = h('span.wk-label');
      redraw.push(function () {
        var l = typeof label === 'function' ? label() : label, key = l.vi;
        if (lab.getAttribute('data-was') !== key) { clear(lab).appendChild(bi(l)); lab.setAttribute('data-was', key); }
        btns.forEach(function (b) {
          var o = look(b.v), now = typeof o.label === 'string' ? o.label : o.label.vi;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== now) { clear(b.el).appendChild(bi(o.label)); b.was = now; }
        });
      });
      return h('div.wk-group', null, [lab, h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    function mark(b, id) { return b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : ''; }
    function tag(text, m) {
      return m === 'ok' ? text + ' ✓' : m === 'lock' ? text + ' ✗' : text;
    }

    wrap.appendChild(seg('mode', { vi: 'Con chơi trò nào?', en: 'Which game?' }, ['brackets', 'divisors'], function (v) {
      return { pressed: st.mode === v, label: v === 'brackets' ? { vi: 'Bỏ dấu ngoặc', en: 'Remove brackets' } : { vi: 'Thẻ ước', en: 'Divisor cards' } };
    }, function (v) { st.mode = v; }));

    /* ---------- brackets ---------- */
    var pic = S.create(400, 104, { alt: { vi: 'Biểu thức có ngoặc và dòng con đang viết lại không ngoặc', en: 'The expression with brackets and your line without brackets' } });
    pic.setAttribute('data-role', 'picture');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    function chooser(sign, label) {
      return seg(sign === '-' ? 'minus' : 'plus', label, ids(sign), function (id) {
        var m = mark(book[sign], id);
        return { pressed: st.ex === id, mark: m, label: tag(original(byId[id]), m) };
      }, function (id) {
        if (book[sign].lock[id]) { st.note = { vi: 'Bài này đang để sau.' + AGAIN.vi, en: 'This one is waiting.' + AGAIN.en }; return; }
        st.ex = id; st.note = null;
        st.checked = !!book[sign].ok[id];
        st.signs = st.checked ? removeBrackets(byId[id]).terms.map(function (t) { return t.sign; }) : [null, null, null];
      });
    }
    var panelB = h('div', { 'data-role': 'panel-brackets' }, [
      chooser('-', { vi: 'Dấu (−) trước ngoặc', en: 'Minus before the brackets' }),
      chooser('+', { vi: 'Dấu (+) trước ngoặc', en: 'Plus before the brackets' }),
      pic,
      h('div.m6io-signs', null, [0, 1, 2].map(function (i) {
        return seg('sign-' + i, function () { var v = byId[st.ex].terms[i].value; return { vi: 'Dấu trước ' + v, en: 'Sign before ' + v }; }, ['+', '-'], function (s) {
          return { pressed: st.signs[i] === s, label: sg(s) };
        }, function (s) {
          if (st.checked && book[byId[st.ex].outsideSign].open(st.ex)) { st.checked = false; st.signs = [null, null, null]; }   // opened again
          if (st.checked) { st.note = { vi: 'Bài này đã kiểm tra rồi. Con chọn biểu thức khác nhé.', en: 'This one has been checked. Pick another expression.' }; return; }
          st.signs[i] = s; st.note = null;
        });
      })),
      h('div.wk-controls', null, [h('button.wk-btn', { type: 'button', 'data-role': 'check', onclick: function () { checkSigns(); render(); } }, [bi({ vi: 'Kiểm tra', en: 'Check' })])]),
      msg
    ]);
    wrap.appendChild(panelB);

    function checkSigns() {
      var ex = byId[st.ex], sign = ex.outsideSign, want = removeBrackets(ex);
      if (st.checked) { st.note = { vi: 'Bài này đã kiểm tra rồi. Con chọn biểu thức khác nhé.', en: 'This one has been checked. Pick another expression.' }; return; }
      if (st.signs.some(function (s) { return !s; })) { st.note = { vi: 'Con chọn đủ ba dấu trước đã.', en: 'Choose all three signs first.' }; return; }
      var bad = want.terms.filter(function (t, i) { return t.sign !== st.signs[i]; }).map(function (t) { return t.value; });
      var mine = total(ex.lead, want.terms.map(function (t, i) { return T(st.signs[i], t.value); }));
      var res = book[sign].guess(ex.id, !bad.length);
      st.checked = true;
      if (!bad.length) {
        st.note = join({ vi: 'Đúng cả ba dấu. Hai cách tính khớp nhau: tính trong ngoặc trước cũng ra ' + num(want.sum) + '.', en: 'All three signs are right. Both ways agree: working inside the brackets first also gives ' + num(want.sum) + '.' }, res.freed ? FREED : { vi: '', en: '' });
      } else {
        st.note = join({ vi: 'Dòng của con ra ' + num(mine) + ', còn tính trong ngoặc trước thì ra ' + num(want.sum) + '. Dấu chưa đúng: trước ' + bad.join(', trước ') + '.',
          en: 'Your line gives ' + num(mine) + ', but working inside the brackets first gives ' + num(want.sum) + '. Wrong sign: before ' + bad.join(', before ') + '.' }, res.reopened ? REOPEN : AGAIN);
      }
      if (book[sign].count() >= NEED) ctx.done(sign === '-' ? 'minus-bracket' : 'plus-bracket');
    }
    function drawBrackets() {
      var ex = byId[st.ex], want = removeBrackets(ex);
      var size = { size: 24, weight: 700, fill: '#0f172a' }, out = '<rect width="400" height="104" rx="16" fill="#f8fafc"/>' + S.t(200, 40, original(ex), original(ex), size);
      var parts = ['= ' + ex.lead], x;
      ex.terms.forEach(function (t, i) { parts.push((st.signs[i] ? sg(st.signs[i]) : '?') + ' ' + t.value); });
      x = 200 - (parts.join('').length * 15 + 3 * 14) / 2;
      parts.forEach(function (p, i) {
        var w = p.length * 15, wrong = i && st.checked && st.signs[i - 1] !== want.terms[i - 1].sign;
        if (wrong) out += '<path d="M' + x + ',90 H' + (x + w) + '" stroke="#dc2626" stroke-width="4" fill="none"/>';
        out += S.t(x + w / 2, 80, p, p, { size: 24, weight: 700, fill: !i ? '#0f172a' : wrong ? '#b91c1c' : st.checked ? '#15803d' : '#1d4ed8' });
        x += w + 14;
      });
      pic.innerHTML = out;
    }

    /* ---------- divisor cards ---------- */
    var picD = S.create(400, 104, { alt: { vi: 'Số đang xét và phép chia cho từng thẻ', en: 'The chosen number and the division by each card' } });
    picD.setAttribute('data-role', 'picture');
    var msgD = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-div' });
    var cardBtns = seg('cards', function () { var n = num(DIV_CASES[st.div].n); return { vi: 'Chạm mọi thẻ là ước của ' + n, en: 'Tap every card that is a divisor of ' + n }; }, [0, 1, 2, 3, 4, 5], function (i) {
      return { pressed: !!st.picks[i], label: num(DIV_CASES[st.div].cards[i]) };
    }, function (i) {
      if (st.divChecked && divBook.open(DIV_CASES[st.div].id)) { st.divChecked = false; st.picks = {}; }   // opened again
      if (st.divChecked) { st.divNote = { vi: 'Số này đã kiểm tra rồi. Con chọn số khác nhé.', en: 'This number has been checked. Pick another number.' }; return; }
      st.picks[i] = !st.picks[i]; st.divNote = null;
    });
    var panelD = h('div', { 'data-role': 'panel-divisors' }, [
      seg('number', { vi: 'Chọn một số', en: 'Pick a number' }, [0, 1, 2, 3, 4], function (i) {
        var c = DIV_CASES[i], m = mark(divBook, c.id);
        return { pressed: st.div === i, mark: m, label: tag(num(c.n), m) };
      }, function (i) {
        var c = DIV_CASES[i];
        if (divBook.lock[c.id]) { st.divNote = { vi: 'Số này đang để sau.' + AGAIN.vi, en: 'This number is waiting.' + AGAIN.en }; return; }
        st.div = i; st.picks = {}; st.divNote = null; st.divChecked = !!divBook.ok[c.id];
        if (st.divChecked) c.cards.forEach(function (k, j) { if (rightCards(c).indexOf(k) >= 0) st.picks[j] = true; });
      }),
      picD, cardBtns,
      h('div.wk-controls', null, [h('button.wk-btn', { type: 'button', 'data-role': 'check-div', onclick: function () { checkCards(); render(); } }, [bi({ vi: 'Kiểm tra', en: 'Check' })])]),
      msgD
    ]);
    wrap.appendChild(panelD);

    function checkCards() {
      var c = DIV_CASES[st.div], want = rightCards(c), mine = c.cards.filter(function (_, i) { return st.picks[i]; });
      if (st.divChecked) { st.divNote = { vi: 'Số này đã kiểm tra rồi. Con chọn số khác nhé.', en: 'This number has been checked. Pick another number.' }; return; }
      if (!mine.length) { st.divNote = { vi: 'Con chạm ít nhất một thẻ trước đã.', en: 'Tap at least one card first.' }; return; }
      var miss = want.filter(function (k) { return mine.indexOf(k) < 0; }), extra = mine.filter(function (k) { return want.indexOf(k) < 0; });
      var res = divBook.guess(c.id, !miss.length && !extra.length);
      st.divChecked = true;
      if (!miss.length && !extra.length) {
        st.divNote = join({ vi: 'Đúng hết các thẻ. Mỗi ước đều chia ' + num(c.n) + ' ra một số nguyên.', en: 'All the cards are right. Each divisor divides ' + num(c.n) + ' into an integer.' }, res.freed ? FREED : { vi: '', en: '' });
      } else {
        var v = [], e = [];
        if (miss.length) { v.push('Còn thiếu thẻ ' + miss.map(num).join('; ') + '.'); e.push('Missing: ' + miss.map(num).join('; ') + '.'); }
        if (extra.length) { v.push('Không phải ước: ' + extra.map(num).join('; ') + '.'); e.push('Not divisors: ' + extra.map(num).join('; ') + '.'); }
        if (extra.indexOf(0) >= 0) { v.push('Không có phép chia cho 0.'); e.push('You cannot divide by 0.'); }
        st.divNote = join({ vi: v.join(' '), en: e.join(' ') }, res.reopened ? REOPEN : AGAIN);
      }
      if (divBook.count() >= NEED) ctx.done('divisors');
    }
    function drawCards() {
      var c = DIV_CASES[st.div], H = st.divChecked ? 230 : 104, out = '<rect width="400" height="' + H + '" rx="16" fill="#f8fafc"/>';
      picD.setAttribute('viewBox', '0 0 400 ' + H);
      if (!st.divChecked) {
        out += '<rect x="140" y="18" width="120" height="68" rx="12" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.5"/>' + S.t(200, 62, num(c.n), num(c.n), { size: 30, weight: 700, fill: '#1e3a8a' });
      } else {
        c.cards.forEach(function (k, i) {
          var good = rightCards(c).indexOf(k) >= 0, y = 34 + i * 35, line = paren(c.n) + ' : ' + paren(k) + (good ? ' = ' + num(c.n / k) : '');
          out += good ? '<path d="M40,' + (y - 8) + ' l8,8 l15,-17" fill="none" stroke="#15803d" stroke-width="4"/>'
            : '<path d="M42,' + (y - 16) + ' l17,17 M59,' + (y - 16) + ' l-17,17" fill="none" stroke="#dc2626" stroke-width="4"/>';
          out += S.t(90, y, line, line, { size: 23, weight: 700, anchor: 'start', fill: good ? '#166534' : '#991b1b' });
        });
      }
      picD.innerHTML = out;
    }

    function say(box, note) { clear(box).appendChild(bi(note)); }
    function render() {
      panelB.hidden = st.mode !== 'brackets'; panelD.hidden = st.mode !== 'divisors';
      redraw.forEach(function (f) { f(); });
      drawBrackets(); drawCards();
      var s = byId[st.ex].outsideSign;
      say(msg, st.note || { vi: 'Chọn dấu cho cả ba số rồi bấm Kiểm tra. Đã đúng ' + book[s].count() + ' biểu thức loại này.', en: 'Choose the sign of all three numbers, then press Check. Right so far in this group: ' + book[s].count() + '.' });
      say(msgD, st.divNote || { vi: 'Chọn hết các thẻ đúng rồi mới bấm Kiểm tra. Đã đúng ' + divBook.count() + ' số.', en: 'Pick all the right cards before pressing Check. Numbers right so far: ' + divBook.count() + '.' });
    }
    render();
  }

  widget.model = model;
  KL.registerWidget('m6-integer-ops/bracket-lab', widget);
})(typeof window === 'undefined' ? globalThis : window);
