/* Widget for m9-reducible-eq: find the banned numbers of an equation, then decide which candidates are real roots.
 * The picture and the reason come after the guess; only the first guess of each equation counts.
 * Task ids are old: "find-bad" = Banned numbers, "find-root" = Keep or drop. All equations are self-written. */
(function (root) {
  'use strict';
  var KL = root.KL, NEED = 4;
  function q(vi, en) { return { vi: vi, en: en }; }
  function r2(v) { return Math.round(v * 100) / 100; }

  /** Roots of (ax + b)(cx + d) = 0, sorted, without repeats. */
  function solveProduct(a, b, c, d) {
    var roots = [];
    if (a !== 0) roots.push(-b / a);
    if (c !== 0) {
      var r = -d / c;
      if (!roots.some(function (v) { return Math.abs(v - r) < 1e-9; })) roots.push(r);
    }
    roots.sort(function (u, v) { return u - v; });
    return roots.map(function (v) { return Math.abs(v) < 1e-9 ? 0 : Math.round(v * 1e6) / 1e6; });
  }
  /** x is allowed when it is none of the forbidden values (default 2 and −2). */
  function isValid(x, forbidden) {
    var bad = Array.isArray(forbidden) ? forbidden : [2, -2], n = Number(x);
    return isFinite(n) && bad.every(function (f) { return Math.abs(n - f) > 1e-9; });
  }
  /** Both sides of x/(x − 2) + 2/(x + 2) = (2x + 4)/(x² − 4) at x. */
  function evalEq(x) {
    if (!isValid(x, [2, -2])) return { x: x, valid: false, denomZero: x === 2 ? 'x − 2 = 0' : 'x + 2 = 0', lhs: null, rhs: null, satisfies: false };
    var lhs = x / (x - 2) + 2 / (x + 2), rhs = (2 * x + 4) / (x * x - 4);
    return { x: x, valid: true, denomZero: null, lhs: r2(lhs), rhs: r2(rhs), satisfies: Math.abs(lhs - rhs) < 1e-9 };
  }
  function tasksDone(state) {
    var t = state && Array.isArray(state.tested) ? state.tested : [];
    return { sawZeroDenom: t.indexOf(2) >= 0 || t.indexOf(-2) >= 0, foundRoot: t.indexOf(-4) >= 0 };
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

  /* An equation is a list of signs and [top, bottom] fractions. picks = lists of numbers; answer = place of the right list. */
  var BAN = [
    { eq: [['5', 'x − 7'], '= 2'], picks: [[7], [-7], [0]], answer: 0,
      why: q('x − 7 bằng 0 khi x là 7. Còn x là 0 thì mẫu bằng −7, vẫn chia được.', 'x − 7 is 0 when x is 7. When x is 0 the denominator is −7, so you can still divide.') },
    { eq: [['1', 'x'], '+', ['3', 'x + 2'], '= 1'], picks: [[-2], [0, 2], [0, -2]], answer: 2,
      why: q('Có hai mẫu chứa x. Mẫu x bằng 0 khi x là 0, mẫu x + 2 bằng 0 khi x là −2.', 'Two denominators contain x. The first is 0 when x is 0, and x + 2 is 0 when x is −2.') },
    { eq: [['x − 1', 'x − 8'], '= 3'], picks: [[1], [1, 8], [8]], answer: 2,
      why: q('Chỉ mẫu x − 8 mới bị cấm bằng 0. Với x là 1 thì tử bằng 0, và 0 chia cho −7 vẫn được 0.', 'Only the denominator x − 8 must not be 0. When x is 1 the top is 0, and 0 divided by −7 is just 0.') },
    { eq: [['4', '3x − 27'], '= 1'], picks: [[27], [9], [-9]], answer: 1,
      why: q('3x − 27 bằng 0 khi 3x là 27, tức là x là 9.', '3x − 27 is 0 when 3x is 27, so x is 9.') },
    { eq: [['x', 'x² − 9'], '= 1'], picks: [[9], [3, -3], [3]], answer: 1,
      why: q('x² − 9 là (x − 3)(x + 3). Mẫu bằng 0 khi x là 3 và cả khi x là −3.', 'x² − 9 is (x − 3)(x + 3). It is 0 when x is 3 and also when x is −3.') },
    { eq: [['2', 'x² + 1'], '= x'], picks: [[], [1, -1], [-1]], answer: 0,
      why: q('x² không bao giờ âm, nên x² + 1 luôn từ 1 trở lên. Mẫu này không bao giờ bằng 0.', 'x² is never negative, so x² + 1 is always at least 1. This denominator is never 0.') }
  ];
  /* cleared = the equation after clearing denominators; cand = its roots; bad = numbers that make a denominator 0 */
  var KEEP = [
    { eq: [['x', 'x − 2'], '+', ['2', 'x + 2'], '=', ['2x + 4', 'x² − 4']], cleared: '(x + 4)(x − 2) = 0', cand: [-4, 2], bad: [2, -2], picks: [[-4, 2], [-4], [2]], answer: 1,
      why: q('Thay −4 vào đề, hai vế cùng bằng −1/3. Còn 2 làm mẫu x − 2 bằng 0 nên phải loại.', 'Put −4 into the original: both sides are −1/3. But 2 makes the denominator x − 2 equal to 0, so drop it.') },
    { eq: [['x²', 'x − 12'], '=', ['12x', 'x − 12']], cleared: 'x(x − 12) = 0', cand: [0, 12], bad: [12], picks: [[0], [12], [0, 12]], answer: 0,
      why: q('Thay 0 vào đề, hai vế cùng bằng 0 nên 0 là nghiệm. Còn 12 làm mẫu bằng 0.', 'Put 0 into the original: both sides are 0, so 0 is a root. But 12 makes the denominator 0.') },
    { eq: [['x', 'x + 1'], '=', ['2x', 'x + 4']], cleared: 'x(x − 2) = 0', cand: [0, 2], bad: [-1, -4], picks: [[0, 2], [2], []], answer: 0,
      why: q('Số bị cấm là −1 và −4. Thay 0 vào thì hai vế bằng 0, thay 2 vào thì hai vế bằng 2/3.', 'The banned numbers are −1 and −4. With 0 both sides are 0, and with 2 both sides are 2/3.') },
    { eq: [['x²', 'x² − 1'], '=', ['1', 'x² − 1']], cleared: '(x − 1)(x + 1) = 0', cand: [1, -1], bad: [1, -1], picks: [[1, -1], [1], []], answer: 2,
      why: q('1 và −1 đều làm mẫu x² − 1 bằng 0. Loại cả hai thì đề vô nghiệm.', 'Both 1 and −1 make the denominator x² − 1 equal to 0. Drop both, and the original has no roots.') },
    { eq: [['(x − 4)(x + 1)', 'x − 1'], '= 0'], cleared: '(x − 4)(x + 1) = 0', cand: [4, -1], bad: [1], picks: [[4], [-1], [4, -1]], answer: 2,
      why: q('Số bị cấm là 1, không phải −1. Cả 4 và −1 đều làm tử bằng 0 mà mẫu khác 0.', 'The banned number is 1, not −1. Both 4 and −1 make the top 0 while the denominator is not 0.') },
    { eq: [['x²', 'x + 3'], '=', ['9', 'x + 3']], cleared: '(x − 3)(x + 3) = 0', cand: [3, -3], bad: [-3], picks: [[-3], [3], [3, -3]], answer: 1,
      why: q('Thay 3 vào đề, hai vế cùng bằng 3/2. Còn −3 làm mẫu x + 3 bằng 0.', 'Put 3 into the original: both sides are 3/2. But −3 makes the denominator x + 3 equal to 0.') }
  ];
  var MODES = ['ban', 'keep'], CASES = { ban: BAN, keep: KEEP }, TASK = { ban: 'find-bad', keep: 'find-root' };

  function sg(n) { return String(n).replace('-', '−'); }
  function join(a, b) { return b ? q(a.vi + ' ' + b.vi, a.en + ' ' + b.en) : a; }
  function flat(eq) { return eq.map(function (p) { return typeof p === 'string' ? p : p.map(function (s) { return / /.test(s) && s.charAt(0) !== '(' ? '(' + s + ')' : s; }).join('/'); }).join(' '); }
  function list(mode, c, v) {
    if (!v.length) return q('Không số nào', 'None');
    if (mode === 'keep') return v.length === 2 ? q('Cả hai số', 'Both numbers') : q('Chỉ ' + sg(v[0]), 'Only ' + sg(v[0]));
    return q(v.map(sg).join(' và '), v.map(sg).join(' and '));
  }
  var AGAIN = q('Con làm đúng một phương trình mới rồi quay lại câu này.', 'Get a new equation right, then come back to this one.');
  var REOPEN = q('Các câu còn lại đã mở lại, con thử lần nữa.', 'The remaining ones are open again, so have another go.');
  var FREED = q('Câu làm sai lúc trước đã mở lại.', 'The one you missed is open again.');
  var DONE = q('Câu này đoán rồi. Con chọn phương trình khác nhé.', 'You have guessed this one. Pick another equation.');

  function rootCheck(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('m9-reducible-eq-w', '.m9re .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9re .wk-seg button{min-height:46px;min-width:48px}.m9re .wk-group{margin-top:.6rem}');
    var ids = [0, 1, 2, 3, 4, 5], book = { ban: marks(ids), keep: marks(ids) };
    var st = { mode: 'ban', at: { ban: 0, keep: 0 }, seen: { ban: null, keep: null }, note: { ban: null, keep: null } }, redraw = [], told = '';
    function now() { return CASES[st.mode][st.at[st.mode]]; }
    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var wrap = h('div.m9re'), story = h('div.wk-readout', { 'data-role': 'story' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var pic = S.create(400, 260, {});
    pic.setAttribute('data-role', 'picture');
    host.appendChild(wrap);
    wrap.appendChild(seg('mode', q('Con làm phần nào?', 'Which part?'), MODES, function (m) {
      return { pressed: st.mode === m, label: m === 'ban' ? q('Số bị cấm', 'Banned numbers') : q('Giữ hay loại', 'Keep or drop') };
    }, function (m) { st.mode = m; }));
    wrap.appendChild(seg('case', q('Chọn một phương trình', 'Pick an equation'), ids, function (i) {
      var b = book[st.mode], m = b.ok[i] ? 'ok' : b.lock[i] ? 'lock' : '', s = (i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.mode] === i, mark: m, label: q(s, s) };
    }, function (i) {
      var m = st.mode;
      if (book[m].lock[i]) { st.note[m] = join(q('Câu ' + (i + 1) + ' đang để sau.', 'Number ' + (i + 1) + ' is waiting.'), AGAIN); return; }
      st.at[m] = i; st.seen[m] = null; st.note[m] = null;
    }));
    wrap.appendChild(story);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con chọn', 'Your choice'), [0, 1, 2], function (i) {
      return { pressed: st.seen[st.mode] === i, label: list(st.mode, now(), now().picks[i]) };
    }, guess));
    wrap.appendChild(msg);

    function guess(i) {
      var m = st.mode, c = now(), k = st.at[m], b = book[m];
      if (b.ok[k] || b.lock[k]) { st.note[m] = DONE; return; }   // an opened-again equation may be guessed afresh
      var right = i === c.answer, res = b.guess(k, right);
      st.seen[m] = i;
      st.note[m] = join(join(right ? q('Đúng.', 'Right.') : q('Chưa đúng.', 'Not yet.'), c.why), right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
      if (b.count() >= NEED) ctx.done(TASK[m]);
    }

    /* ---------- pictures ---------- */
    var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', GREY = '#94a3b8', CH = 14.3;
    function lab(x, y, vi, en, fill) { return S.t(+x.toFixed(1), y, vi, en, { size: 23, weight: 700, fill: fill || INK }); }
    /** The equation with real fraction bars, centred at 200. */
    function drawEq(eq) {
      var wide = eq.map(function (p) { return CH * (typeof p === 'string' ? p.length : Math.max(p[0].length, p[1].length)); });
      var gap = 13, x = 200 - (wide.reduce(function (a, b) { return a + b; }, 0) + gap * (eq.length - 1)) / 2;
      return eq.map(function (p, i) {
        var mid = x + wide[i] / 2, out;
        if (typeof p === 'string') out = lab(mid, 60, p, p);
        else out = lab(mid, 40, p[0], p[0]) + '<path class="bar" d="M' + (mid - wide[i] / 2).toFixed(1) + ',51 H' + (mid + wide[i] / 2).toFixed(1) + '" stroke="' + INK + '" stroke-width="2.5"/>' + lab(mid, 76, p[1], p[1]);
        x += wide[i] + gap;
        return out;
      }).join('');
    }
    function px(v) { return 200 + 17 * v; }
    function drawBan(c, open) {
      var s = '<path class="axis" d="M14,160 H386 M376,154 L386,160 L376,166" fill="none" stroke="' + GREY + '" stroke-width="3"/>', bad = c.picks[c.answer];
      for (var v = -10; v <= 10; v++) s += '<path d="M' + px(v) + ',154 V166" stroke="' + GREY + '" stroke-width="2"/>';
      if (!open) return s + lab(200, 130, '?', '?', BLUE);
      if (bad.indexOf(0) < 0) s += lab(px(0), 194, '0', '0', '#475569');
      s += bad.map(function (b) {
        return '<circle class="hole" cx="' + px(b) + '" cy="160" r="8" fill="#ffffff" stroke="' + RED + '" stroke-width="3.5"/><path d="M' + (px(b) - 9) + ',128 l18,16 M' + (px(b) + 9) + ',128 l-18,16" stroke="' + RED + '" stroke-width="3.5"/>' + lab(px(b), 194, sg(b), sg(b), RED);
      }).join('');
      return s + (bad.length ? '' : lab(200, 226, 'mọi số đều được', 'every number is allowed', GREEN));
    }
    function drawKeep(c, open) {
      return c.cand.map(function (v, i) {
        var x = 12 + 194 * i, mid = x + 91, drop = c.bad.indexOf(v) >= 0, col = !open ? BLUE : drop ? RED : GREEN;
        return '<rect class="card' + (open ? drop ? ' drop' : ' keep' : '') + '" x="' + x + '" y="100" width="182" height="148" rx="12" fill="#ffffff" stroke="' + col + '" stroke-width="3"' + (open && drop ? ' stroke-dasharray="9 6"' : '') + '/>' + lab(mid, 130, sg(v), sg(v), col) +
          (open ? lab(mid, 162, drop ? 'mẫu = 0' : 'mẫu ≠ 0', drop ? 'bottom = 0' : 'bottom ≠ 0', col) + lab(mid, 212, drop ? '✗ loại' : '✓ nghiệm', drop ? '✗ drop' : '✓ root', col) : lab(mid, 190, '?', '?', col));
      }).join('');
    }

    function render() {
      var m = st.mode, c = now(), k = st.at[m], open = st.seen[m] !== null;
      redraw.forEach(function (f) { f(); });
      if (told !== m + k) {
        clear(story).appendChild(bi(m === 'ban' ? q('Những số nào không được thay vào x, vì làm mẫu bằng 0?', 'Which numbers may not replace x, because they make a denominator 0?') :
          q('Khử mẫu xong được ' + c.cleared + ', nên x là ' + c.cand.map(sg).join(' hoặc ') + '. Số nào là nghiệm của đề?', 'Clearing denominators gives ' + c.cleared + ', so x is ' + c.cand.map(sg).join(' or ') + '. Which numbers are roots of the original?')));
        told = m + k;
      }
      pic.setAttribute('aria-label', KL.i18n.plain(q('Phương trình ' + flat(c.eq), 'The equation ' + flat(c.eq))));
      pic.innerHTML = '<rect width="400" height="260" rx="16" fill="#f8fafc"/>' + drawEq(c.eq) + (m === 'ban' ? drawBan(c, open) : drawKeep(c, open));
      clear(msg).appendChild(bi(st.note[m] || q('Chọn xong con mới thấy lời giải. Đã đúng ' + book[m].count() + ' câu.', 'Choose first, then the reason appears. Right so far: ' + book[m].count() + '.')));
    }
    render();
  }
  rootCheck.model = { solveProduct: solveProduct, isValid: isValid, evalEq: evalEq, tasksDone: tasksDone, marks: marks, BAN: BAN, KEEP: KEEP, NEED: NEED };
  KL.registerWidget('m9-reducible-eq/root-check', rootCheck);
})(typeof window === 'undefined' ? globalThis : window);
