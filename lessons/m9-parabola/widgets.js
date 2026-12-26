/* Widget for m9-parabola: find the graph, compare widths, find the mirror point. The result comes after the guess; only the first guess
 * of each case counts. Task ids are old: "flip-sign" = Find the graph, "compare-width" = Compare widths, "check-symmetry" = Find a point. */
(function (root) {
  'use strict';
  var KL = root.KL, NEED = 3;
  function q(vi, en) { return { vi: vi, en: en }; }
  function round2(n) { return Math.round(n * 100) / 100; }
  function y(a, x) { return round2(a * x * x); }
  function tableValues(a, xs) { return (xs || [-2, -1, 0, 1, 2]).map(function (x) { return { x: x, y: y(a, x) }; }); }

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

  /* Find the graph: a = coefficient; shapes A to D: up, down, rise (left below, right above), fall (left above, right below) */
  var SIGN = [
    { say: q('Hình nào là đồ thị của y = −0,4x²?', 'Which picture is the graph of y = −0.4x²?'), a: -0.4, shapes: ['up', 'rise', 'down', 'fall'], answer: 2, why: q('x² không âm, nhân với −0,4 thì y không bao giờ dương. Cả hai nhánh nằm dưới Ox.', 'x² is never negative, so times −0.4 it is never positive. Both branches lie below the x-axis.') },
    { say: q('Đồ thị y = ax² đi qua điểm (−3; 4,5). Đó là hình nào?', 'The graph of y = ax² passes through (−3, 4.5). Which picture is it?'), a: 0.5, shapes: ['up', 'fall', 'rise', 'down'], answer: 0, why: q('Tại x = −3 có y = 4,5 dương nên a dương. Khi đó y không âm ở cả hai bên.', 'At x = −3, y = 4.5 is positive, so a is positive. Then y is not negative on either side.') },
    { say: q('Đồ thị y = ax² đi qua điểm (4; −4). Đó là hình nào?', 'The graph of y = ax² passes through (4, −4). Which picture is it?'), a: -0.25, shapes: ['fall', 'up', 'rise', 'down'], answer: 3, why: q('Tại x = 4 có y âm nên a âm. Bên trái, x² vẫn dương nên y cũng âm.', 'At x = 4, y is negative, so a is negative. On the left x² is still positive, so y is negative there too.') },
    { say: q('Hình nào là đồ thị của y = (√5 − 2)x²?', 'Which picture is the graph of y = (√5 − 2)x²?'), a: Math.sqrt(5) - 2, shapes: ['down', 'up', 'fall', 'rise'], answer: 1, why: q('√5 lớn hơn √4 = 2 nên √5 − 2 là số dương. Đồ thị nằm trên Ox.', '√5 is more than √4 = 2, so √5 − 2 is positive. The graph lies above the x-axis.') }
  ];
  var N = q('Hẹp hơn', 'Narrower'), W = q('Rộng hơn', 'Wider'), E = q('Rộng bằng', 'Same width'), X = q('Không so được', 'Cannot compare');
  /* Compare widths with y = x² */
  var WIDTH = [
    { eq: q('y = 4x²', 'y = 4x²'), a: 4, picks: [W, N, E, X], answer: 1, why: q('Muốn lên tới y = 4, đồ thị này đi ngang có 1, còn y = x² phải đi ngang 2.', 'To reach y = 4 this graph goes only 1 across, while y = x² has to go 2 across.') },
    { eq: q('y = −x²', 'y = −x²'), a: -1, picks: [N, W, X, E], answer: 3, why: q('Dấu trừ chỉ lật hình xuống. |−1| = |1| nên hai hình khít nhau khi lật.', 'The minus sign only flips the graph. |−1| = |1|, so the two match when flipped.') },
    { eq: q('y = −0,25x²', 'y = −0.25x²'), a: -0.25, picks: [W, E, X, N], answer: 0, why: q('Phải đi ngang 4 thì y mới tới −4, còn y = x² đi ngang 2 đã tới 4. Độ rộng chỉ theo |a|.', 'It goes 4 across to reach −4, while y = x² goes 2 across to reach 4. The width follows |a| only.') },
    { eq: q('y = −3x²', 'y = −3x²'), a: -3, picks: [E, X, N, W], answer: 2, why: q('Tại x = 1, đồ thị này đã xuống tới −3, còn y = x² mới lên tới 1. |−3| lớn hơn 1.', 'At x = 1 this graph is already down at −3, while y = x² is only up at 1. |−3| is larger than 1.') }
  ];
  /* Find a point: p is on the graph; at, to = label places [x, y, anchor] of p and of its mirror point */
  var POINT = [
    { p: [-3, 4], picks: [[-3, -4], [4, -3], [3, -4], [3, 4]], answer: 3, at: [108, 82, 'end'], to: [292, 82, 'start'] },
    { p: [2, -5], picks: [[-2, 5], [-2, -5], [2, 5], [-5, 2]], answer: 1, at: [272, 276, 'start'], to: [128, 276, 'end'] },
    { p: [-5, -2], picks: [[5, 2], [-2, -5], [5, -2], [-5, 2]], answer: 2, at: [66, 256, 'middle'], to: [334, 256, 'middle'] },
    { p: [4, 1], picks: [[-4, 1], [4, -1], [1, 4], [-4, -1]], answer: 0, at: [312, 50, 'middle'], to: [88, 50, 'middle'] }
  ];
  var MODES = ['sign', 'width', 'point'], CASES = { sign: SIGN, width: WIDTH, point: POINT }, TASK = { sign: 'flip-sign', width: 'compare-width', point: 'check-symmetry' };
  var NAME = { sign: q('Tìm đồ thị', 'Find the graph'), width: q('So độ rộng', 'Compare widths'), point: q('Tìm điểm', 'Find a point') };

  function n(v) { return String(v).replace('-', '−'); }
  function pt(p) { return q('(' + n(p[0]) + '; ' + n(p[1]) + ')', '(' + n(p[0]) + ', ' + n(p[1]) + ')'); }
  function join(a, b) { return b ? q(a.vi + ' ' + b.vi, a.en + ' ' + b.en) : a; }
  function whyOf(m, c) {
    if (m !== 'point') return c.why;
    var p = pt(c.p), r = pt(c.picks[c.answer]), v = c.p[0] * c.p[0];
    return q('Vì (−' + Math.abs(c.p[0]) + ')² = ' + Math.abs(c.p[0]) + '² = ' + v + ' nên hai bên có cùng một y. ' + p.vi + ' và ' + r.vi + ' đối xứng nhau qua Oy.', '(−' + Math.abs(c.p[0]) + ')² = ' + Math.abs(c.p[0]) + '² = ' + v + ', so both sides have the same y. ' + p.en + ' and ' + r.en + ' are mirror images in the y-axis.');
  }
  function storyOf(m, c) {
    if (m === 'sign') return c.say;
    if (m === 'width') return q('So với parabol y = x² nét đứt, parabol ' + c.eq.vi + ' thế nào?', 'Compared with the dashed parabola y = x², what is the parabola ' + c.eq.en + ' like?');
    var p = pt(c.p); return q('Đồ thị y = ax² đi qua ' + p.vi + '. Điểm nào chắc chắn cũng nằm trên đồ thị?', 'The graph of y = ax² passes through ' + p.en + '. Which point must also be on it?');
  }
  var AGAIN = q('Con làm đúng một câu mới rồi quay lại câu này.', 'Get a new question right, then come back to this one.');
  var REOPEN = q('Các câu còn lại đã mở lại, con thử lần nữa.', 'The remaining ones are open again, so have another go.');
  var FREED = q('Câu làm sai lúc trước đã mở lại.', 'The one you missed is open again.');
  var DONE = q('Câu này đoán rồi. Con chọn câu khác nhé.', 'You have guessed this one. Pick another question.');

  function lab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('m9-parabola-w', '.m9pb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9pb .wk-seg button{min-height:46px;min-width:48px}.m9pb .wk-group{margin-top:.6rem}');
    var ids = [0, 1, 2, 3], book = {}, st = { mode: 'sign', at: {}, seen: {}, note: {} }, redraw = [], told = '';
    MODES.forEach(function (m) { book[m] = marks(ids); st.at[m] = 0; st.seen[m] = null; st.note[m] = null; });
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
    var wrap = h('div.m9pb'), story = h('div.wk-readout', { 'data-role': 'story' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var pic = S.create(400, 336, { alt: q('Hình của câu đang chọn, kết quả hiện ra sau khi con đoán', 'Picture of the chosen question; the result appears after your guess') });
    pic.setAttribute('data-role', 'picture');
    host.appendChild(wrap);
    wrap.appendChild(seg('mode', q('Con làm phần nào?', 'Which part?'), MODES, function (m) { return { pressed: st.mode === m, label: NAME[m] }; }, function (m) { st.mode = m; }));
    wrap.appendChild(seg('case', q('Chọn một câu', 'Pick a question'), ids, function (i) {
      var b = book[st.mode], m = b.ok[i] ? 'ok' : b.lock[i] ? 'lock' : '', s = (i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.mode] === i, mark: m, label: q(s, s) };
    }, function (i) {
      var m = st.mode;
      if (book[m].lock[i]) { st.note[m] = join(q('Câu ' + (i + 1) + ' đang để sau.', 'Number ' + (i + 1) + ' is waiting.'), AGAIN); return; }
      st.at[m] = i; st.seen[m] = null; st.note[m] = null;
    }));
    wrap.appendChild(story);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), ids, function (i) {
      var m = st.mode;
      return { pressed: st.seen[m] === i, label: m === 'sign' ? q('ABCD'[i], 'ABCD'[i]) : m === 'width' ? now().picks[i] : pt(now().picks[i]) };
    }, guess));
    wrap.appendChild(msg);

    function guess(i) {
      var m = st.mode, c = now(), k = st.at[m], b = book[m];
      if (b.ok[k] || b.lock[k]) { st.note[m] = DONE; return; }   // an opened-again question may be guessed afresh
      var right = i === c.answer, res = b.guess(k, right);
      st.seen[m] = i;
      st.note[m] = join(join(right ? q('Đúng.', 'Right.') : q('Chưa đúng.', 'Not yet.'), whyOf(m, c)), right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
      if (b.count() >= NEED) ctx.done(TASK[m]);
    }

    /* ---------- pictures ---------- */
    var INK = '#0f172a', RED = '#b91c1c', PURPLE = '#6d28d9', GREY = '#94a3b8', DARK = '#475569', GREEN = '#166534';
    function text(x, y0, b, fill, anchor) { return S.t(x, y0, b.vi, b.en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
    function same(x, y0, s, fill, anchor) { return text(x, y0, q(s, s), fill, anchor); }
    function stroke(cls, d, color, w, more) { return '<path class="' + cls + '" d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
    /** y = f(x) on the origin (ox, oy) with u units for 1, kept inside |y| <= top and |x| <= side */
    function curve(cls, f, ox, oy, u, side, top, color, w, more) {
      var d = '';
      for (var i = -200; i <= 200; i++) { var x = side * i / 200, v = f(x); if (Math.abs(v) <= top) d += (d ? ' L' : 'M') + (ox + u * x).toFixed(2) + ',' + (oy - u * v).toFixed(2); }
      return stroke(cls, d, color, w, more);
    }
    function shape(kind, a) {
      var k = Math.abs(a);
      return function (x) { return kind === 'up' ? k * x * x : kind === 'down' ? -k * x * x : (kind === 'rise' ? 1 : -1) * k * x * Math.abs(x); };
    }
    function drawSign(c, pick) {
      return c.shapes.map(function (kind, i) {
        var x = 10 + 194 * (i % 2), y0 = 8 + 152 * Math.floor(i / 2), ox = x + 104, oy = y0 + 74, open = pick !== null, good = open && i === c.answer, bad = open && !good && i === pick;
        return '<rect class="panel" x="' + x + '" y="' + y0 + '" width="186" height="148" rx="12" fill="#ffffff" stroke="' + (good ? GREEN : bad ? RED : '#cbd5e1') + '" stroke-width="' + (good || bad ? 5 : 2) + '"/>' +
          stroke('axis', 'M' + (x + 44) + ',' + oy + ' H' + (x + 172) + ' M' + ox + ',' + (y0 + 138) + ' V' + (y0 + 10), GREY, 2) + curve('shape-' + kind, shape(kind, c.a), ox, oy, 13, 4.6, 4.6, PURPLE, 4) + same(x + 22, y0 + 30, 'ABCD'[i] , INK) +
          (good ? same(x + 24, y0 + 134, '✓', GREEN) : bad ? same(x + 24, y0 + 134, '✗', RED) : '');
      }).join('');
    }
    var U = 26, OY = 144;
    function plane(xs, ys) {
      var d = 'M16,' + OY + ' H384 M374,' + (OY - 6) + ' L384,' + OY + ' L374,' + (OY + 6) + ' M200,284 V8 M194,18 L200,8 L206,18', s = '', i;
      for (i = -6; i <= 6; i++) if (i) d += ' M' + (200 + U * i) + ',' + (OY - 5) + ' V' + (OY + 5);
      for (i = -5; i <= 5; i++) if (i) d += ' M195,' + (OY - U * i) + ' H205';
      xs.forEach(function (x) { s += same(200 + U * x, OY + (x === 0 ? 0 : 26), n(x), DARK); });
      ys.forEach(function (v) { s += same(186, OY - U * v + 7, n(v), DARK, 'end'); });
      return stroke('axis', d, GREY, 2) + s;
    }
    function drawWidth(c, pick) {
      return plane([-4, 4], []) + curve('base', function (x) { return x * x; }, 200, OY, U, 5, 4.9, '#64748b', 4, ' stroke-dasharray="8 6"') + (pick === null ? '' : curve('graph', function (x) { return c.a * x * x; }, 200, OY, U, 5.4, 4.9, PURPLE, 4)) +
        stroke('key', 'M20,297 H56', '#64748b', 4, ' stroke-dasharray="8 6"') + same(66, 304, 'y = x²', DARK, 'start') + (pick === null ? '' : stroke('key', 'M180,297 H216', PURPLE, 4) + text(226, 304, c.eq, PURPLE, 'start'));
    }
    function drawPoint(c, pick) {
      var a = c.p[1] / (c.p[0] * c.p[0]), r = c.picks[c.answer];
      function dot(cls, p) { return '<circle class="' + cls + '" cx="' + (200 + U * p[0]) + '" cy="' + (OY - U * p[1]) + '" r="7" fill="#c2410c"/>'; }
      var s = plane(c.p[1] > 0 ? [-2, 2] : [], []) + (pick === null ? '' : curve('graph', function (x) { return a * x * x; }, 200, OY, U, 6, 5.3, PURPLE, 4) + stroke('level', 'M' + (200 + U * c.p[0]) + ',' + (OY - U * c.p[1]) + ' H' + (200 + U * r[0]), '#1e3a8a', 2.5, ' stroke-dasharray="6 5"'));
      s += dot('given', c.p) + text(c.at[0], c.at[1], pt(c.p), '#9a3412', c.at[2]);
      if (pick === null) return s;
      var t = c.picks[pick];
      return s + dot('mirror', r) + text(c.to[0], c.to[1], pt(r), '#9a3412', c.to[2]) + (pick === c.answer ? '' : stroke('tried', 'M' + (193 + U * t[0]) + ',' + (OY - U * t[1] - 7) + ' l14,14 m0,-14 l-14,14', RED, 4));
    }
    var DRAW = { sign: drawSign, width: drawWidth, point: drawPoint };

    function render() {
      var m = st.mode, c = now(), done = book[m].count();
      redraw.forEach(function (f) { f(); });
      if (told !== m + st.at[m]) { clear(story).appendChild(bi(storyOf(m, c))); told = m + st.at[m]; }
      pic.innerHTML = '<rect width="400" height="336" rx="16" fill="#f8fafc"/>' + DRAW[m](c, st.seen[m]);
      if (S.pairLabels) S.pairLabels(pic);
      clear(msg).appendChild(bi(st.note[m] || q('Con đoán đi rồi kết quả mới hiện. Đã đúng ' + done + ' câu.', 'Guess first, then the result appears. Right so far: ' + done + '.')));
    }
    render();
  }
  lab.model = { y: y, tableValues: tableValues, marks: marks, SIGN: SIGN, WIDTH: WIDTH, POINT: POINT, NEED: NEED };
  KL.registerWidget('m9-parabola/drag-a', lab);
})(typeof window !== 'undefined' ? window : globalThis);
