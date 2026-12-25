/* [GPT] Widget for m9-quadratic: count the roots, then find the c that makes a perfect square. The graph comes after the guess;
 * only the first guess of each equation counts. Task ids are old: "tangent" = Count roots, "cross" = Find c. */
(function (root) {
  'use strict';
  var KL = root.KL, NEED = 4;
  function q(vi, en) { return { vi: vi, en: en }; }
  function solve(a, b, c) {
    if (a === 0) return null;
    var delta = b * b - 4 * a * c;
    if (delta < 0) return { delta: delta, roots: [] };
    if (delta === 0) return { delta: delta, roots: [(-b / (2 * a)) || 0] };
    var radius = Math.sqrt(delta);
    return { delta: delta, roots: [(-b - radius) / (2 * a), (-b + radius) / (2 * a)].sort(function (x, y) { return x - y; }) };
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

  /* Count roots: std = [a, b, c] of the left side multiplied out; answer = place of the right number of roots; tags = labels of the roots */
  var COUNT = [
    { eq: '(x − 1)² − 4 = 0', std: [1, -2, -3], answer: 0, tags: ['−1', '3'], why: q('(x − 1)² = 4 nên x − 1 bằng 2 hoặc −2. Hai nghiệm là 3 và −1.', '(x − 1)² = 4, so x − 1 is 2 or −2. The two roots are 3 and −1.') },
    { eq: 'x² + 5 = 0', std: [1, 0, 5], answer: 2, tags: [], why: q('x² không bao giờ âm, nên x² + 5 ít nhất là 5, không thể bằng 0.', 'x² is never negative, so x² + 5 is at least 5 and cannot be 0.') },
    { eq: '2(x + 1)² + 3 = 0', std: [2, 4, 5], answer: 2, tags: [], why: q('2(x + 1)² không bao giờ âm, cộng thêm 3 thì luôn dương.', '2(x + 1)² is never negative, and adding 3 keeps it positive.') },
    { eq: '(x + 2)² = 0', std: [1, 4, 4], answer: 1, tags: ['−2'], why: q('Chỉ số 0 có bình phương bằng 0, nên x + 2 = 0 và x = −2.', 'Only 0 has square 0, so x + 2 = 0 and x = −2.') },
    { eq: '3x² = 0', std: [3, 0, 0], answer: 1, tags: ['0'], why: q('Số 0 vẫn là một nghiệm. Nghiệm bằng 0 khác với không có nghiệm.', 'The number 0 is still a root. A root equal to 0 is not the same as no root.') },
    { eq: '5 − x² = 0', std: [-1, 0, 5], answer: 0, tags: ['−√5', '√5'], why: q('x² = 5 nên x = √5 hoặc x = −√5. Parabol úp xuống và cắt trục Ox ở hai chỗ.', 'x² = 5, so x = √5 or x = −√5. The parabola opens downward and crosses the x-axis twice.') }
  ];
  var ROOTS = [q('Hai nghiệm', 'Two roots'), q('Một nghiệm', 'One root'), q('Vô nghiệm', 'No roots')];
  /* Find c: ab = [a, b]; picks = values of c */
  var FIND = [
    { eq: 'x² − 6x + c', ab: [1, -6], picks: [3, 9, 6], answer: 1, square: '(x − 3)²', why: q('Số 6 là hai lần 3, nên c = 3² = 9.', '6 is twice 3, so c = 3² = 9.') },
    { eq: 'x² + 10x + c', ab: [1, 10], picks: [25, 5, 10], answer: 0, square: '(x + 5)²', why: q('Số 10 là hai lần 5, nên c = 5² = 25.', '10 is twice 5, so c = 5² = 25.') },
    { eq: 'x² − 2x + c', ab: [1, -2], picks: [1, 2, 4], answer: 0, square: '(x − 1)²', why: q('Số 2 là hai lần 1, nên c = 1² = 1.', '2 is twice 1, so c = 1² = 1.') },
    { eq: '4x² + 4x + c', ab: [4, 4], picks: [4, 0.25, 1], answer: 2, square: '(2x + 1)²', why: q('4x² là (2x)², còn 4x là 2 · 2x · 1, nên c = 1² = 1.', '4x² is (2x)², and 4x is 2 · 2x · 1, so c = 1² = 1.') },
    { eq: '9x² − 12x + c', ab: [9, -12], picks: [36, 2, 4], answer: 2, square: '(3x − 2)²', why: q('9x² là (3x)², còn 12x là 2 · 3x · 2, nên c = 2² = 4.', '9x² is (3x)², and 12x is 2 · 3x · 2, so c = 2² = 4.') },
    { eq: 'x² + 3x + c', ab: [1, 3], picks: [9, 2.25, 1.5], answer: 1, square: q('(x + 1,5)²', '(x + 1.5)²'), why: q('Số 3 là hai lần 1,5, nên c = 1,5² = 2,25.', '3 is twice 1.5, so c = 1.5² = 2.25.') }
  ];
  var MODES = ['count', 'find'], CASES = { count: COUNT, find: FIND }, TASK = { count: 'tangent', find: 'cross' };

  function en(n) { return String(n).replace('-', '−'); }
  function num(n) { return q(en(n).replace('.', ','), en(n)); }
  function join(a, b) { return b ? q(a.vi + ' ' + b.vi, a.en + ' ' + b.en) : a; }
  function both(s) { return typeof s === 'string' ? q(s, s) : s; }
  var AGAIN = q('Con làm đúng một phương trình mới rồi quay lại câu này.', 'Get a new equation right, then come back to this one.');
  var REOPEN = q('Các câu còn lại đã mở lại, con thử lần nữa.', 'The remaining ones are open again, so have another go.');
  var FREED = q('Câu làm sai lúc trước đã mở lại.', 'The one you missed is open again.');
  var DONE = q('Câu này đoán rồi. Con chọn phương trình khác nhé.', 'You have guessed this one. Pick another equation.');

  function rootsLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('m9-quadratic-w', '.m9qd .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9qd .wk-seg button{min-height:46px;min-width:48px}.m9qd .wk-group{margin-top:.6rem}');
    var ids = [0, 1, 2, 3, 4, 5], book = { count: marks(ids), find: marks(ids) };
    var st = { mode: 'count', at: { count: 0, find: 0 }, seen: { count: null, find: null }, note: { count: null, find: null } }, redraw = [], told = '';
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
    var wrap = h('div.m9qd'), story = h('div.wk-readout', { 'data-role': 'story' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var pic = S.create(400, 258, { alt: q('Đồ thị của phương trình đang chọn, hiện ra sau khi con đoán', 'Graph of the chosen equation, shown after your guess') });
    pic.setAttribute('data-role', 'picture');
    host.appendChild(wrap);
    wrap.appendChild(seg('mode', q('Con làm phần nào?', 'Which part?'), MODES, function (m) {
      return { pressed: st.mode === m, label: m === 'count' ? q('Đếm nghiệm', 'Count roots') : q('Tìm c', 'Find c') };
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
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var m = st.mode, n = m === 'find' ? num(now().picks[i]) : null;
      return { pressed: st.seen[m] === i, label: n ? q('c = ' + n.vi, 'c = ' + n.en) : ROOTS[i] };
    }, guess));
    wrap.appendChild(msg);

    function guess(i) {
      var m = st.mode, c = now(), k = st.at[m], b = book[m];
      if (b.ok[k] || b.lock[k]) { st.note[m] = DONE; return; }   // an opened-again equation may be guessed afresh
      var right = i === c.answer, res = b.guess(k, right), why = c.why;
      st.seen[m] = i;
      if (m === 'find') { var sq = both(c.square); why = join(why, q('Vế trái là ' + sq.vi + ', parabol chạm trục Ox ở đúng một điểm.', 'The left side is ' + sq.en + ', and the parabola touches the x-axis at just one point.')); }
      st.note[m] = join(join(right ? q('Đúng.', 'Right.') : q('Chưa đúng.', 'Not yet.'), why), right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
      if (b.count() >= NEED) ctx.done(TASK[m]);
    }

    /* ---------- pictures ---------- */
    var INK = '#0f172a', RED = '#b91c1c', PURPLE = '#6d28d9', GREY = '#94a3b8';
    function lab(x, y, s, fill, anchor) { s = both(s); return S.t(x, y, s.vi, s.en, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
    function stroke(cls, d, color, w, more) { return '<path class="' + cls + '" d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
    function xAxis(y) { return stroke('axis', 'M16,' + y + ' H384 M374,' + (y - 6) + ' L384,' + y + ' L374,' + (y + 6), GREY, 2.5) + lab(377, y - 14, 'x'); }
    function dot(x, y) { return '<circle class="root" cx="' + x.toFixed(2) + '" cy="' + y + '" r="7" fill="#c2410c"/>'; }
    /** Points of y = f(x) that lie inside the frame, joined; g = { ox, oy, ux, uy } */
    function curve(cls, f, g, color, more) {
      var d = '';
      for (var px = 24; px <= 376; px++) { var y = g.oy - g.uy * f((px - g.ox) / g.ux); if (y >= 18 && y <= 200) d += (d ? ' L' : 'M') + px + ',' + y.toFixed(2); }
      return stroke(cls, d, color, 4, more);
    }
    function drawCount(c, open) {
      var g = { ox: 200, oy: 130, ux: 40, uy: 12 }, k = c.std;
      if (!open) return xAxis(130) + stroke('axis', 'M200,210 V108 M200,52 V20', GREY, 2.5) + '<circle cx="200" cy="80" r="26" fill="#ffffff" stroke="' + PURPLE + '" stroke-width="3"/>' + lab(200, 88, '?', PURPLE);
      var r = solve(k[0], k[1], k[2]).roots, up = k[0] > 0;
      return xAxis(130) + stroke('axis', 'M200,210 V20', GREY, 2.5) + curve('graph', function (x) { return (k[0] * x + k[1]) * x + k[2]; }, g, PURPLE) + r.map(function (x, i) {
        var px = 200 + 40 * x, out = r.length === 2 ? ((i === 0) === up ? -12 : 12) : c.tags[0] === '0' ? 12 : 0;   // the label stands on the empty side of the curve
        return dot(px, 130) + lab(+(px + out).toFixed(1), 160, c.tags[i], RED, out < 0 ? 'end' : out > 0 ? 'start' : 'middle');
      }).join('');
    }
    function drawFind(c, pick) {
      if (pick === null) return stroke('float', 'M90,36 Q200,256 310,36', PURPLE, 4, ' stroke-dasharray="10 7"') + S.arrow(352, 110, 352, 50, RED, 4) + S.arrow(352, 110, 352, 170, RED, 4) + lab(200, 92, 'c = ?', RED);
      /* across: the vertex at 200; the right parabola touches the axis; the other one is moved by c' − c, and the y unit is chosen so that this move is 50 */
      var a = c.ab[0], mid = -c.ab[1] / (2 * a), good = c.picks[c.answer], far = Math.abs(c.picks[pick] - good) || 1;
      var g = { oy: 130, uy: 50 / far, ux: 0, ox: 0 }; g.ux = 110 / Math.sqrt(100 / (a * g.uy)); g.ox = 200 - g.ux * mid;
      function f(v) { return function (x) { return (a * x + c.ab[1]) * x + v; }; }
      var wrong = c.picks[pick], bad = pick !== c.answer, vi = num(good), no = num(wrong);
      return xAxis(130) + (bad ? curve('tried', f(wrong), g, '#64748b', ' stroke-dasharray="8 6"') : '') + curve('graph', f(good), g, PURPLE) + dot(200, 130) +
        stroke('key', 'M24,216 H64', PURPLE, 4) + lab(74, 224, q('c = ' + vi.vi, 'c = ' + vi.en), PURPLE, 'start') + (bad ? stroke('key', 'M224,216 H264', '#64748b', 4, ' stroke-dasharray="8 6"') + lab(274, 224, q('c = ' + no.vi, 'c = ' + no.en), '#475569', 'start') : '');
    }

    function render() {
      var m = st.mode, c = now(), k = st.at[m], done = book[m].count();
      redraw.forEach(function (f) { f(); });
      if (told !== m + k) {
        clear(story).appendChild(bi(m === 'count' ? q('Phương trình ' + c.eq + ' có mấy nghiệm?', 'How many roots does ' + c.eq + ' have?') : q('Trong ' + c.eq + ' = 0, c bằng mấy để vế trái là một bình phương?', 'In ' + c.eq + ' = 0, which c makes the left side a perfect square?')));
        told = m + k;
      }
      pic.innerHTML = '<rect width="400" height="258" rx="16" fill="#f8fafc"/>' + (m === 'count' ? drawCount(c, st.seen[m] !== null) : drawFind(c, st.seen[m]));
      clear(msg).appendChild(bi(st.note[m] || q('Đoán đi rồi đồ thị mới hiện. Đã đúng ' + done + ' câu.', 'Guess first, then the graph appears. Right so far: ' + done + '.')));
    }
    render();
  }
  rootsLab.model = { solve: solve, marks: marks, COUNT: COUNT, FIND: FIND, NEED: NEED };
  KL.registerWidget('m9-quadratic/roots-lab', rootsLab);
})(typeof window === 'undefined' ? globalThis : window);
