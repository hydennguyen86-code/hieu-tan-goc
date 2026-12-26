/* m8-compound-interest widget "two-stacks" (Hai chồng tiền): the interest of two deposits, side by side.
 *   split: in which period do the two stacks start to differ?    next: how much interest does period 3 bring?
 *   gap: the first period in which compound interest is ahead by at least 10 million
 * Both stacks start from 100 million; only the interest is drawn, to scale. Guess first, then add periods.
 * Pure model: KL.widgets['m8-compound-interest/two-stacks'].model (no DOM, unit-testable).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function tidy(v) { return Math.round(v * 1e6) / 1e6; }
  /** Money (principal and interest) after n periods; r is a decimal, 5% = 0.05. */
  function simple(P, r, n) { return tidy(P * (1 + r * n)); }
  function compound(P, r, n) { return tidy(P * Math.pow(1 + r, n)); }
  function gap(P, r, n) { return tidy(compound(P, r, n) - simple(P, r, n)); }
  /** Compound interest earned in period n alone. */
  function interestOf(P, r, n) { return tidy(compound(P, r, n) - compound(P, r, n - 1)); }

  var P = 100, MAX = 6, TARGET = 10, RATES = [10, 20], GAMES = ['split', 'next', 'gap'];
  var SPLITS = [1, 2, 3, 4];
  var NEXT = { 10: [12, 10, 11, 12.1], 20: [24, 28.8, 28, 20] };

  /** First period in which the stacks differ / in which the gap reaches TARGET. */
  function splitAt(rate) { for (var n = 1; n <= MAX; n++) if (gap(P, rate / 100, n) > 0) return n; return null; }
  function gapAt(rate) { for (var n = 1; n <= MAX; n++) if (gap(P, rate / 100, n) >= TARGET) return n; return null; }

  var model = { simple: simple, compound: compound, gap: gap, interestOf: interestOf, splitAt: splitAt, gapAt: gapAt,
    P: P, MAX: MAX, TARGET: TARGET, RATES: RATES, GAMES: GAMES, SPLITS: SPLITS, NEXT: NEXT };

  function num(v) {
    var s = String(Math.round(v * 100) / 100);
    return { vi: s.replace('.', ','), en: s };
  }
  /** "161,05" stands for 161,051: say so with ≈ */
  function money(v) {
    var n = num(v), sign = Math.abs(v - Math.round(v * 100) / 100) > 1e-9 ? '≈ ' : '';
    return { vi: sign + n.vi, en: sign + n.en };
  }
  function say(vi, en, list) {
    function put(s, l) { return s.replace(/\{(\d)\}/g, function (_, i) { var v = list[i]; return typeof v === 'object' ? v[l] : String(v); }); }
    return { vi: put(vi, 'vi'), en: put(en, 'en') };
  }

  var BLUE = '#1d4ed8', TEAL = '#0f766e', ORANGE = '#c2410c', INK = '#0f172a';
  var BASE = 246, TALL = 184, XS = 60, XC = 200, BW = 84;
  function r1(v) { return Math.round(v * 10) / 10; }
  /** Pixels for 1 million: the tallest compound stack of this rate is TALL high. */
  function scale(rate) { return TALL / (compound(P, rate / 100, MAX) - P); }

  function draw(rate, n) {
    var S = KL.svg, r = rate / 100, k = scale(rate), one = P * r * k;
    var out = '<rect width="400" height="308" rx="16" fill="#f8fafc"/>';
    function lab(x, y, b, fill, anchor) { return S.t(r1(x), r1(y), b.vi, b.en, { size: 23, weight: 700, fill: fill, anchor: anchor }); }
    function slab(cls, x, y, h, fill, stroke) { return '<rect class="' + cls + '" x="' + x + '" y="' + r1(y) + '" width="' + BW + '" height="' + (Math.round(h * 100) / 100) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1"/>'; }
    for (var i = 1; i <= n; i++) {
      out += slab('simple', XS, BASE - i * one, one, '#bfdbfe', BLUE) + slab('base', XC, BASE - i * one, one, '#99f6e4', TEAL);
    }
    var hs = n * one, extra = gap(P, r, n);
    if (extra > 0) out += slab('extra', XC, BASE - hs - extra * k, extra * k, '#fb923c', ORANGE) +
      lab(XC + BW + 12, BASE - hs - extra * k / 2 + 8, say('+{0}', '+{0}', [num(extra)]), ORANGE, 'start');
    out += '<path d="M40,' + BASE + ' H360" fill="none" stroke="' + INK + '" stroke-width="3"/>';
    var total = num(compound(P, r, n) - P);   // a decimal takes two lines (comma, then point): lift it clear of the stack
    if (n) out += lab(XS + BW / 2, BASE - hs - 9, num(simple(P, r, n) - P), BLUE) + lab(XC + BW / 2, BASE - hs - extra * k - (total.vi === total.en ? 9 : 33), total, TEAL);
    return out + lab(XS + BW / 2, 272, { vi: 'lãi đơn', en: 'simple' }, BLUE) + lab(XC + BW / 2, 272, { vi: 'lãi kép', en: 'compound' }, TEAL);
  }

  var TAB = {
    split: { vi: 'Khác từ kì nào?', en: 'When do they differ?' },
    next: { vi: 'Lãi kì 3', en: 'Interest of period 3' },
    gap: { vi: 'Hơn 10 triệu', en: '10 million ahead' }
  };
  var ASK = {
    split: { vi: 'Hết kì thứ mấy thì hai chồng bắt đầu cao khác nhau? Con đoán rồi thêm từng kì để kiểm tra.', en: 'After which period do the two stacks first differ in height? Guess, then add periods to check.' },
    next: { vi: 'Con thêm đến hết kì 2, rồi đoán: riêng kì 3, chồng lãi kép được thêm bao nhiêu triệu?', en: 'Add periods up to the end of period 2, then guess: how many million does period 3 alone add to the compound stack?' },
    gap: { vi: 'Tìm kì đầu tiên mà lãi kép hơn lãi đơn từ 10 triệu trở lên. Tới kì đó thì bấm Chốt kì này.', en: 'Find the first period in which compound interest is ahead by 10 million or more. Stop there and press Lock this period.' }
  };
  var GUESS_FIRST = { vi: 'Con chọn một dự đoán trước đã.', en: 'Choose a guess first.' };
  var OVER = { vi: 'Lượt này đã kiểm tra rồi. Con bấm Làm lại, hoặc đổi lãi suất.', en: 'This round is already checked. Press Start again, or change the rate.' };
  var OTHER = { vi: 'Con đổi sang mức lãi suất kia rồi đoán lại nhé.', en: 'Switch to the other rate and guess again.' };

  function twoStacks(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m8-compound-interest', '.m8ci-lab .kl-svg{max-width:440px;display:block;margin:.6rem auto}.m8ci-lab .wk-seg button,.m8ci-lab .wk-btn{min-height:46px;min-width:48px}.m8ci-lab .wk-group{margin-top:.6rem}');
    var st = { game: 'split', rate: 10, n: 0, guess: null, over: false, note: null };
    var ok = {}, lock = {}, redraw = [];
    var wrap = h('div.m8ci-lab');
    host.appendChild(wrap);

    function id(rate) { return st.game + rate; }
    function restart() { st.n = 0; st.guess = null; st.over = false; st.note = null; }

    /** A labelled group of buttons, made once. */
    function seg(role, label, values, name, on, press, show) {
      var btns = values.map(function (v) {
        return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) };
      });
      var box = h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
      redraw.push(function () {
        box.hidden = !!show && !show();
        btns.forEach(function (b) {
          var t = name(b.v);
          b.el.setAttribute('aria-pressed', on(b.v) ? 'true' : 'false');
          if (b.was !== t.vi) { clear(b.el).appendChild(bi(t)); b.was = t.vi; }
        });
      });
      return box;
    }
    function btn(role, label, press) {
      return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: function () { press(); render(); } }, [bi(label)]);
    }
    function pick(v) {
      if (st.over) { st.note = OVER; return; }
      if (lock[id(st.rate)]) { st.note = OTHER; return; }
      st.guess = v; st.note = null;
    }

    wrap.appendChild(seg('game', { vi: 'Chọn trò', en: 'Pick a game' }, GAMES, function (g) { return TAB[g]; }, function (g) { return st.game === g; }, function (g) { st.game = g; restart(); }));
    wrap.appendChild(seg('rate', { vi: 'Giả sử lãi suất mỗi kì', en: 'Suppose the rate per period is' }, RATES, function (v) { return { vi: v + '%', en: v + '%' }; }, function (v) { return st.rate === v; }, function (v) { st.rate = v; restart(); }));
    var ask = h('div.wk-readout', { 'data-role': 'ask' }), asked = '';
    wrap.appendChild(ask);
    wrap.appendChild(seg('split', { vi: 'Con đoán', en: 'Your guess' }, SPLITS, function (v) { return { vi: 'Kì ' + v, en: 'Period ' + v }; }, function (v) { return st.guess === v; }, pick, function () { return st.game === 'split'; }));
    wrap.appendChild(seg('next', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2, 3], function (i) { return say('{0} triệu', '{0} million', [num(NEXT[st.rate][i])]); }, function (i) { return st.guess === i; }, pick, function () { return st.game === 'next'; }));
    var lockBtn = btn('commit', { vi: 'Chốt kì này', en: 'Lock this period' }, commit);
    wrap.appendChild(h('div.wk-controls', null, [btn('add', { vi: 'Thêm một kì', en: 'Add a period' }, addOne), lockBtn, btn('reset', { vi: 'Làm lại', en: 'Start again' }, restart)]));
    var pic = KL.svg.create(400, 308, { alt: { vi: 'Hai chồng tiền lãi vẽ đúng tỉ lệ: lãi đơn và lãi kép. Phần cam là lãi của lãi.', en: 'Two stacks of interest drawn to scale: simple and compound. The orange part is interest on interest.' } });
    pic.setAttribute('data-role', 'picture');
    wrap.appendChild(pic);
    var value = h('div.wk-value', { 'data-role': 'value' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(value); wrap.appendChild(msg);

    /** A guess is settled: right opens everything, wrong sends the child to the other rate first. */
    function settle(right, text) {
      st.over = true;
      if (right) {
        lock = {}; ok[id(st.rate)] = true;
        st.note = { vi: 'Đúng. ' + text.vi, en: 'Right. ' + text.en };
        ctx.done(st.game);
        return;
      }
      lock[id(st.rate)] = true;
      var all = RATES.every(function (v) { return lock[id(v)] || ok[id(v)]; });
      if (all) lock = {};
      st.note = { vi: 'Chưa khớp. ' + text.vi + ' ' + (all ? 'Con bấm Làm lại để đoán lần nữa.' : OTHER.vi), en: 'Not a match. ' + text.en + ' ' + (all ? 'Press Start again for another guess.' : OTHER.en) };
    }

    function addOne() {
      var r = st.rate / 100;
      if (!st.over) st.note = null;   // the verdict stays readable while the child keeps adding
      if (st.n >= MAX) { st.note = { vi: 'Hình chỉ vẽ tới kì ' + MAX + '. Con bấm Làm lại nhé.', en: 'The picture stops at period ' + MAX + '. Press Start again.' }; return; }
      if (!st.over && st.guess === null && (st.game === 'split' || (st.game === 'next' && st.n === 2))) { st.note = lock[id(st.rate)] ? OTHER : GUESS_FIRST; return; }
      st.n++;
      if (st.over) return;
      if (st.game === 'split') {
        var differ = gap(P, r, st.n) > 0;
        if (differ && st.guess === st.n) settle(true, say('Kì {0}, chồng lãi kép tính lãi trên cả tiền lãi cũ nên cao hơn.', 'In period {0} the compound stack also earns on the old interest, so it is taller.', [st.n]));
        else if (differ) settle(false, say('Mới hết kì {0} mà hai chồng đã khác nhau.', 'After only {0} periods the stacks already differ.', [st.n]));
        else if (st.guess === st.n) settle(false, say('Hết kì {0}, hai chồng vẫn cao bằng nhau.', 'After period {0} the stacks are still equal.', [st.n]));
      } else if (st.game === 'next' && st.n === 3) {
        var before = compound(P, r, 2), got = interestOf(P, r, 3);
        settle(Math.abs(NEXT[st.rate][st.guess] - got) < 1e-9, say('Kì 3 tính {0}% của {1} triệu, tức {2} triệu.', 'Period 3 pays {0}% of {1} million, which is {2} million.', [st.rate, num(before), num(got)]));
      }
    }
    function commit() {
      if (st.over) { st.note = OVER; return; }
      if (!st.n) { st.note = { vi: 'Con thêm vài kì rồi mới chốt.', en: 'Add some periods before locking.' }; return; }
      var r = st.rate / 100;
      if (gap(P, r, st.n) < TARGET) { st.note = { vi: 'Phần cam chưa tới 10 triệu. Con thêm kì nữa.', en: 'The orange part is not 10 million yet. Add another period.' }; return; }
      if (st.n !== gapAt(st.rate)) { st.note = { vi: 'Đã hơn 10 triệu, nhưng đây chưa phải kì đầu tiên. Con làm lại và dừng sớm hơn.', en: 'It is past 10 million, but this is not the first such period. Start again and stop sooner.' }; return; }
      ok[id(st.rate)] = true; st.over = true;
      var both = RATES.every(function (v) { return ok[id(v)]; });
      st.note = both ? { vi: 'Đúng. Lãi suất cao hơn thì phần cam lớn nhanh hơn.', en: 'Right. With a higher rate the orange part grows faster.' }
        : { vi: 'Đúng. Con làm tiếp với mức lãi suất kia.', en: 'Right. Now do the other rate.' };
      if (both) ctx.done('gap');
    }

    function render() {
      redraw.forEach(function (f) { f(); });
      lockBtn.hidden = st.game !== 'gap';
      pic.innerHTML = draw(st.rate, st.n);
      if (asked !== st.game) { clear(ask).appendChild(bi(ASK[st.game])); asked = st.game; }
      clear(value).appendChild(bi(st.n ? say('Hết kì {0}, cả vốn lẫn lãi: lãi đơn {1} triệu, lãi kép {2} triệu', 'After period {0}, principal and interest: simple {1} million, compound {2} million', [st.n, money(simple(P, st.rate / 100, st.n)), money(compound(P, st.rate / 100, st.n))])
        : { vi: 'Vốn mỗi bên 100 triệu, chưa có lãi', en: 'Principal 100 million each, no interest yet' }));
      clear(msg).appendChild(bi(st.note || { vi: 'Hình chỉ vẽ phần lãi (triệu đồng), không vẽ vốn.', en: 'The picture shows only the interest (million dong), not the principal.' }));
    }
    render();
    return { destroy: function () {} };
  }

  twoStacks.model = model;
  KL.registerWidget('m8-compound-interest/two-stacks', twoStacks);
})(typeof window !== 'undefined' ? window : globalThis);
