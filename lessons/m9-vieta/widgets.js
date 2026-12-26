/* Widget for m9-vieta: two numbers from their sum S and product P. Predict first; the picture comes after the guess, and only the
 * first guess of each case counts. Picture: for a fixed sum S, the curve gives the product u(S − u) for each u; the red line is P.
 * Task ids are old: "find-no-solution" = Find the pair, "find-double" = Equal numbers, "find-pair" = Yes or no. */
(function (root) {
  'use strict';
  var KL = root.KL;
  function q(vi, en) { return { vi: vi, en: en }; }
  function round2(n) { return Math.round(n * 100) / 100; }
  function twoNumbers(S, P) {
    var disc = S * S - 4 * P;
    if (disc < -1e-9) return { exists: false, disc: round2(disc), roots: [] };
    var d = Math.sqrt(Math.max(0, disc));
    return { exists: true, disc: round2(Math.max(0, disc)), roots: [round2((S - d) / 2), round2((S + d) / 2)] };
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

  /* pair: picks are pairs; equal: picks are products; exist: 0 two different numbers, 1 two equal numbers, 2 none */
  var CASES = {
    pair: [
      { S: 9, P: 14, picks: [[7, -2], [14, 1], [7, 2], [5, 4]], answer: 2, why: q('7 + 2 = 9 và 7 · 2 = 14. Đó là hai nghiệm của u² − 9u + 14 = 0.', '7 + 2 = 9 and 7 · 2 = 14. They are the roots of u² − 9u + 14 = 0.') },
      { S: -8, P: 15, picks: [[-5, -3], [5, 3], [-5, 3], [-15, -1]], answer: 0, why: q('Tích dương nên hai số cùng dấu, tổng âm nên cả hai cùng âm. Đó là −5 và −3.', 'The product is positive, so the signs match. The sum is negative, so both are negative: −5 and −3.') },
      { S: 3, P: -10, picks: [[-5, 2], [5, 2], [10, -1], [5, -2]], answer: 3, why: q('Tích âm nên hai số trái dấu. 5 + (−2) = 3 và 5 · (−2) = −10.', 'The product is negative, so the signs differ. 5 + (−2) = 3 and 5 · (−2) = −10.') },
      { S: -1, P: -12, picks: [[4, -3], [3, -4], [6, -2], [-3, -4]], answer: 1, why: q('Tích âm nên hai số trái dấu. Tổng âm nên số âm nằm xa số 0 hơn, đó là −4.', 'The product is negative, so the signs differ. The sum is negative, so the negative number, −4, is farther from 0.') }
    ],
    equal: [
      { S: 6, picks: [12, 9, 6, 36], answer: 1, why: q('Mỗi số là một nửa của 6, tức là 3. Tích là 3 · 3 = 9.', 'Each number is half of 6, which is 3. The product is 3 · 3 = 9.') },
      { S: 14, picks: [14, 28, 196, 49], answer: 3, why: q('Mỗi số là một nửa của 14, tức là 7. Tích là 7 · 7 = 49.', 'Each number is half of 14, which is 7. The product is 7 · 7 = 49.') },
      { S: 5, picks: [6.25, 25, 12.5, 10], answer: 0, why: q('Mỗi số là 2,5. Tích là 2,5 · 2,5 = 6,25.', 'Each number is 2.5. The product is 2.5 · 2.5 = 6.25.') },
      { S: -8, picks: [-16, 64, 16, -64], answer: 2, why: q('Mỗi số là −4. Hai số âm nhân nhau ra số dương, nên tích là 16.', 'Each number is −4. Two negatives multiply to a positive, so the product is 16.') }
    ],
    exist: [
      { S: 4, P: 6, answer: 2, why: q('Tổng là 4 thì tích lớn nhất chỉ là 2 · 2 = 4, không tới được 6.', 'With sum 4, the largest product is only 2 · 2 = 4, so 6 is out of reach.') },
      { S: 1, P: -6, answer: 0, why: q('Hai số là 3 và −2. Tích âm thì lúc nào cũng tìm được hai số.', 'The numbers are 3 and −2. With a negative product you can always find two numbers.') },
      { S: 8, P: 12, answer: 0, why: q('Hai số là 6 và 2. Tích 12 còn thấp hơn đỉnh 4 · 4 = 16.', 'The numbers are 6 and 2. The product 12 is below the peak, 4 · 4 = 16.') },
      { S: -2, P: 1, answer: 1, why: q('Hai số đều là −1. Đường P chạm đúng đỉnh của đường cong.', 'Both numbers are −1. The line P touches the very top of the curve.') },
      { S: 12, P: 36, answer: 1, why: q('Hai số đều là 6. Đường P chạm đúng đỉnh của đường cong.', 'Both numbers are 6. The line P touches the very top of the curve.') },
      { S: -5, P: 7, answer: 2, why: q('Tổng là −5 thì tích lớn nhất là 2,5² = 6,25, không tới được 7.', 'With sum −5, the largest product is 2.5² = 6.25, so 7 is out of reach.') }
    ]
  };
  var MODES = ['pair', 'equal', 'exist'], NEED = { pair: 3, equal: 3, exist: 4 }, TASK = { pair: 'find-no-solution', equal: 'find-double', exist: 'find-pair' };
  var NAME = { pair: q('Tìm hai số', 'Find the pair'), equal: q('Hai số bằng nhau', 'Equal numbers'), exist: q('Có hay không', 'Yes or no') };
  var EXIST = [q('Có, hai số khác nhau', 'Yes, two different ones'), q('Có, hai số bằng nhau', 'Yes, two equal ones'), q('Không có', 'No')];

  function en(n) { return String(n).replace('-', '−'); }
  function num(n) { return q(en(n).replace('.', ','), en(n)); }
  function join(a, b) { return b ? q(a.vi + ' ' + b.vi, a.en + ' ' + b.en) : a; }
  function label(mode, c, i) {
    if (mode === 'exist') return EXIST[i];
    if (mode === 'equal') { var n = num(c.picks[i]); return q('P = ' + n.vi, 'P = ' + n.en); }
    return q(en(c.picks[i][0]) + ' và ' + en(c.picks[i][1]), en(c.picks[i][0]) + ' and ' + en(c.picks[i][1]));
  }
  function product(mode, c) { return mode === 'equal' ? c.picks[c.answer] : c.P; }
  var AGAIN = q('Con làm đúng một câu mới rồi quay lại câu này.', 'Get a new one right, then come back to this one.');
  var REOPEN = q('Các câu còn lại đã mở lại, con thử lần nữa.', 'The remaining ones are open again, so have another go.');
  var FREED = q('Câu làm sai lúc trước đã mở lại.', 'The one you missed is open again.');
  var DONE = q('Câu này đoán rồi. Con chọn câu khác nhé.', 'You have guessed this one. Pick another.');

  function lab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('m9-vieta-w', '.m9vt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9vt .wk-seg button{min-height:46px;min-width:48px}.m9vt .wk-group{margin-top:.6rem}');
    var book = {}, st = { mode: 'pair', at: {}, seen: {}, note: {} }, redraw = [], told = '';
    MODES.forEach(function (m) { book[m] = marks(CASES[m].map(function (_, i) { return i; })); st.at[m] = 0; st.seen[m] = null; st.note[m] = null; });
    function now() { return CASES[st.mode][st.at[st.mode]]; }
    /** A labelled group of buttons, made once; look(value) is read again after each press (null hides the button). */
    function seg(role, title, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.hidden = !o; if (!o) return;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(title)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var wrap = h('div.m9vt'), story = h('div.wk-readout', { 'data-role': 'story' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var pic = S.create(400, 280, { alt: q('Đường cong cho biết tích của hai số khi tổng giữ nguyên, hiện ra sau khi con đoán', 'A curve of the product of two numbers with a fixed sum, shown after your guess') });
    pic.setAttribute('data-role', 'picture');
    host.appendChild(wrap);
    wrap.appendChild(seg('mode', q('Con làm phần nào?', 'Which part?'), MODES, function (m) { return { pressed: st.mode === m, label: NAME[m] }; }, function (m) { st.mode = m; }));
    wrap.appendChild(seg('case', q('Chọn một câu', 'Pick one'), [0, 1, 2, 3, 4, 5], function (i) {
      if (i >= CASES[st.mode].length) return null;
      var b = book[st.mode], m = b.ok[i] ? 'ok' : b.lock[i] ? 'lock' : '', s = (i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.mode] === i, mark: m, label: q(s, s) };
    }, function (i) {
      var m = st.mode;
      if (book[m].lock[i]) { st.note[m] = join(q('Câu ' + (i + 1) + ' đang để sau.', 'Number ' + (i + 1) + ' is waiting.'), AGAIN); return; }
      st.at[m] = i; st.seen[m] = null; st.note[m] = null;
    }));
    wrap.appendChild(story);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2, 3], function (i) {
      return st.mode === 'exist' && i > 2 ? null : { pressed: st.seen[st.mode] === i, label: label(st.mode, now(), i) };
    }, guess));
    wrap.appendChild(msg);

    function guess(i) {
      var m = st.mode, c = now(), k = st.at[m], b = book[m];
      if (b.ok[k] || b.lock[k]) { st.note[m] = DONE; return; }   // an opened-again case may be guessed afresh
      var right = i === c.answer, res = b.guess(k, right);
      st.seen[m] = i;
      st.note[m] = join(join(right ? q('Đúng.', 'Right.') : q('Chưa đúng.', 'Not yet.'), c.why), right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
      if (b.count() >= NEED[m]) ctx.done(TASK[m]);
    }

    /* ---------- picture: the number line at y = 214, the curve of products above it ---------- */
    var INK = '#0f172a', RED = '#b91c1c', PURPLE = '#6d28d9', GREY = '#64748b', LOW = 214;
    function text(x, y, s, fill) { return S.t(x, y, s.vi, s.en, { size: 23, weight: 700, fill: fill || INK }); }
    function stroke(cls, d, color, w, more) { return '<path class="' + cls + '" d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
    function head(s, p) { return text(104, 30, q('Tổng S = ' + s.vi, 'Sum S = ' + s.en), PURPLE) + text(292, 30, q('Tích P = ' + p.vi, 'Product P = ' + p.en), RED); }
    function axis() { return stroke('axis', 'M16,' + LOW + ' H384 M374,' + (LOW - 6) + ' L384,' + LOW + ' L374,' + (LOW + 6), GREY, 2.5); }
    function closed(c) {
      function box(x) { return '<rect class="hidden-number" x="' + (x - 38) + '" y="92" width="76" height="70" rx="12" fill="#ffffff" stroke="' + PURPLE + '" stroke-width="3"/>' + text(x, 135, q('?', '?'), PURPLE); }
      return head(num(c.S), st.mode === 'equal' ? q('?', '?') : num(c.P)) + axis() + box(130) + box(270);
    }
    function open(c, P) {
      var r = twoNumbers(c.S, P).roots, mid = c.S / 2, top = mid * mid, reach = Math.max(Math.abs(mid), r.length ? r[1] - mid : 0) * 1.18;
      var ux = 160 / reach, low = Math.min(0, P), uy = 128 / (Math.max(top, P) - low);
      function X(u) { return 200 + ux * (u - mid); }
      function Y(v) { return 194 - uy * (v - low); }
      var d = '';
      for (var px = 30; px <= 370; px++) { var u = mid + (px - 200) / ux, y = Y(u * (c.S - u)); if (y <= LOW - 3) d += (d ? ' L' : 'M') + px + ',' + y.toFixed(2); }
      var drops = (r.length && r[0] === r[1] ? [r[0]] : r).map(function (u) {
        return stroke('drop', 'M' + X(u).toFixed(2) + ',' + Y(P).toFixed(2) + ' V' + LOW, INK, 2, ' stroke-dasharray="5 5"') + '<circle class="root" cx="' + X(u).toFixed(2) + '" cy="' + Y(P).toFixed(2) + '" r="7" fill="#c2410c"/>' + text(+X(u).toFixed(1), 246, num(u));
      }).join('');
      return head(num(c.S), num(P)) + axis() + stroke('graph', d, PURPLE, 4) + stroke('level', 'M24,' + Y(P).toFixed(2) + ' H376', RED, 3, ' stroke-dasharray="9 6"') + drops;
    }

    function render() {
      var m = st.mode, c = now(), k = st.at[m], s = num(c.S), p = m === 'equal' ? null : num(c.P);
      redraw.forEach(function (f) { f(); });
      if (told !== m + k) {
        clear(story).appendChild(bi(m === 'equal' ? q('Hai số bằng nhau có tổng ' + s.vi + '. Tích P của chúng là bao nhiêu?', 'Two equal numbers have sum ' + s.en + '. What is their product P?')
          : m === 'pair' ? q('Hai số nào có tổng ' + s.vi + ' và tích ' + p.vi + '?', 'Which two numbers have sum ' + s.en + ' and product ' + p.en + '?')
            : q('Có hai số thực nào có tổng ' + s.vi + ' và tích ' + p.vi + ' không?', 'Are there two real numbers with sum ' + s.en + ' and product ' + p.en + '?')));
        told = m + k;
      }
      pic.innerHTML = '<rect width="400" height="280" rx="16" fill="#f8fafc"/>' + (st.seen[m] === null ? closed(c) : open(c, product(m, c)));
      clear(msg).appendChild(bi(st.note[m] || q('Con đoán trước, hình hiện sau. Đã đúng ' + book[m].count() + ' câu.', 'Guess first, then the picture appears. Right so far: ' + book[m].count() + '.')));
      if (st.seen[m] !== null) msg.appendChild(bi(q('Đường cong là tích của hai số có tổng ' + s.vi + '. Đường đỏ là tích P.', 'The curve shows the product of two numbers with sum ' + s.en + '. The red line is P.'), 'div'));
    }
    render();
  }
  lab.model = { twoNumbers: twoNumbers, marks: marks, CASES: CASES, MODES: MODES, NEED: NEED, TASK: TASK };
  KL.registerWidget('m9-vieta/two-numbers', lab);
})(typeof window === 'undefined' ? globalThis : window);
