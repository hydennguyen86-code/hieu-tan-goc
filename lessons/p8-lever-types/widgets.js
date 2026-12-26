/* Widget for p8-lever-types. Game 1: is the hand force smaller or larger than the load? Game 2: how far does the load move?
 * Every guess comes before its result; only the first guess of a case counts. Ideal lever: no friction, bar without weight.
 * The drawings are shared with lesson.js through .model.draw. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  var S = KL.svg, INK = '#334155', BLUE = '#0369a1', GREY = '#64748b', LOAD = '#c2410c';
  function q(vi, en) { return { vi: vi, en: en }; }

  /* ---------- drawing ---------- */
  var NB = '\u00a0';
  function line(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }
  function rect(x, y, w, h, fill, stroke, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 6 : r) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="2.5"/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2.5"/>'; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || '#0f172a', anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function prop(x, y) { return '<path d="M' + x + ',' + (y + 5) + ' l-14,26 h28 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /** A lever to scale, 3 px for 1 cm, bar at y = 104. a: hand arm, b: load arm (tens of cm), side: hand and load on the same side of O.
   *  move: how many cm the hand has moved (0 = at rest). The heights of both ends keep the ratio a : b exactly. */
  var U = 30, Y = 104;
  /** The way an end has travelled, from Y to y; the head shrinks with a short way. */
  function path(x, y, color) {
    var up = y < Y ? -1 : 1, k = Math.min(12, Math.abs(y - Y) * 0.6);
    return line('M' + x + ',' + Y + ' V' + (y - up * k).toFixed(1), color, 6) + '<path d="M' + x + ',' + y + ' L' + (x - k * 0.75).toFixed(1) + ',' + (y - up * k).toFixed(1) + ' H' + (x + k * 0.75).toFixed(1) + ' Z" fill="' + color + '"/>' + line('M' + (x - 9) + ',' + Y + ' h18', color, 3);
  }
  function lever(c, move) {
    var a = c.a, b = c.b, x0 = c.side ? 40 : 200 + (b - a) * U / 2, xh = x0 + a * U, xl = c.side ? x0 + b * U : x0 - b * U;
    var hand = 3 * (move || 0), load = hand * b / a, cos = Math.sqrt(1 - Math.pow(hand / (a * U), 2)), far = c.side ? Math.max(a, b) : a;
    var yh = c.side ? Y - hand : Y + hand, yl = Y - load, nx = function (x) { return (x0 + (x - x0) * cos).toFixed(1); };
    var left = c.side ? [x0, Y] : [xl, yl], right = c.side ? [x0 + far * U, Y - hand * far / a] : [xh, yh], s = '';
    if (move) s += line('M' + (c.side ? x0 : xl) + ',' + Y + ' H' + (x0 + far * U), GREY, 3, ' stroke-dasharray="7 7"');
    s += prop(x0, Y) + same(x0, Y + 56, 'O');
    s += line('M' + nx(left[0]) + ',' + left[1].toFixed(1) + ' L' + nx(right[0]) + ',' + right[1].toFixed(1), INK, 8, ' class="bar"');
    if (move) s += path(xh, yh, BLUE) + path(c.side ? xl + 46 : xl - 40, yl, LOAD);
    else s += c.side ? S.arrow(xh, Y - 8, xh, Y - 48, BLUE, 6) : S.arrow(xh, Y - 48, xh, Y - 8, BLUE, 6);
    s += '<g class="ends" data-hand="' + hand + '" data-load="' + load + '" data-a="' + a + '" data-b="' + b + '">' + lab(xh, 22, 'Tay', 'Hand', BLUE) + '</g>';
    s += line('M' + nx(xl) + ',' + yl + ' v22', INK, 3) + rect(Number(nx(xl)) - 33, yl + 22, 66, 54, '#ffedd5', LOAD) + lab(Number(nx(xl)), yl + 45, 'Vật', 'Load', LOAD);
    function dim(x1, x2, y, v, color) { return line('M' + x1 + ',' + y + ' H' + x2 + ' M' + x1 + ',' + (y - 5) + ' v10 M' + x2 + ',' + (y - 5) + ' v10', color, 3) + same((x1 + x2) / 2, y + 26, 10 * v + NB + 'cm', color); }
    return s + (c.side ? dim(x0, xl, 200, b, LOAD) + dim(x0, xh, 240, a, BLUE) : dim(xl, x0, 206, b, LOAD) + dim(x0, xh, 206, a, BLUE));
  }

  /* ---------- cases ---------- */
  var WEIGHT = 12;
  function force(c) { return WEIGHT * c.b / c.a; }
  function kind(c) { return c.a > c.b ? 'save' : c.a < c.b ? 'cost' : 'even'; }
  function reach(c) { return c.move * c.b / c.a; }
  function N(v) { return v + NB + 'N'; }
  function cm(v) { return v + NB + 'cm'; }
  var KINDS = { save: q('Lực tay nhỏ hơn', 'Hand force is smaller'), cost: q('Lực tay lớn hơn', 'Hand force is larger'), even: q('Hai lực bằng nhau', 'Both are equal') };
  var FORCES = [
    { id: 'f1', a: 4, b: 4, order: ['cost', 'save', 'even'], why: q('Tay và vật cách O như nhau. Đòn bẩy này chỉ đổi hướng lực.', 'Hand and load are equally far from O. This lever only changes the direction.') },
    { id: 'f2', a: 6, b: 2, order: ['save', 'even', 'cost'], why: q('Tay xa O gấp 3 lần vật nên lực chỉ còn một phần ba.', 'The hand is 3 times as far from O, so the force is one third.') },
    { id: 'f3', a: 3, b: 9, side: 1, order: ['cost', 'even', 'save'], why: q('Vật xa O gấp 3 lần tay nên tay phải kéo gấp 3.', 'The load is 3 times as far from O, so the hand must pull 3 times as hard.') },
    { id: 'f4', a: 2, b: 4, order: ['even', 'cost', 'save'], why: q('O nằm giữa, nhưng vật xa O gấp đôi tay.', 'O is in the middle, but the load is twice as far from O as the hand.') },
    { id: 'f5', a: 8, b: 2, side: 1, order: ['cost', 'save', 'even'], why: q('Tay xa O gấp 4 lần vật nên lực chỉ còn một phần tư.', 'The hand is 4 times as far from O, so the force is one quarter.') },
    { id: 'f6', a: 5, b: 5, side: 1, order: ['save', 'cost', 'even'], why: q('Tay kéo ngay chỗ treo vật, đòn bẩy không giúp gì về lực.', 'The hand pulls right where the load hangs, so the lever gives no help with force.') }
  ];
  var MOVES = [
    { id: 'm1', a: 8, b: 2, move: 12, order: [3, 12, 48] },
    { id: 'm2', a: 2, b: 6, move: 3, order: [1, 9, 3] },
    { id: 'm3', a: 6, b: 3, side: 1, move: 8, order: [16, 4, 8] },
    { id: 'm4', a: 2, b: 8, side: 1, move: 4, order: [1, 4, 16] },
    { id: 'm5', a: 5, b: 5, move: 7, order: [14, 5, 7] },
    { id: 'm6', a: 9, b: 3, side: 1, move: 6, order: [2, 18, 6] }
  ];
  MOVES.forEach(function (c) {
    var k = c.a > c.b ? c.a / c.b : c.b / c.a;
    c.why = c.a === c.b ? q('Hai đầu cách O như nhau nên đi như nhau.', 'Both ends are equally far from O, so they move equally far.')
      : c.a > c.b ? q('Vật gần O hơn, khoảng cách bằng 1/' + k + ' nên đường đi cũng bằng 1/' + k + '.', 'The load is nearer O, 1/' + k + ' of the distance, so it moves 1/' + k + ' as far.')
        : q('Vật xa O gấp ' + k + ' lần nên đi xa gấp ' + k + ' lần.', 'The load is ' + k + ' times as far from O, so it moves ' + k + ' times as far.');
  });
  var CM = {};
  MOVES.forEach(function (c) { c.order.forEach(function (v) { CM[v] = q(cm(v), cm(v)); }); });
  var NEED = 4;

  function back(h) { return '<rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>'; }
  function drawForce(c, open) {
    function row(y, vi, en, v, color, known) { return lab(14, y, vi, en, color, 'start') + (known ? '<rect class="force" x="84" y="' + (y - 16) + '" width="' + 5.5 * v + '" height="26" fill="' + color + '"/>' + same(94 + 5.5 * v, y + 5, N(v), INK, 'start') : same(94, y + 5, '?', INK, 'start')); }
    return back(388) + lever(c) + row(304, 'Vật', 'Load', WEIGHT, LOAD, true) + row(354, 'Tay', 'Hand', force(c), BLUE, open);
  }
  function drawMove(c, open) { return back(280) + lever(c, open ? c.move : 0); }

  var GAMES = [
    { task: 'p8lt-t1', name: q('Lợi hay thiệt lực', 'Less or more force'), item: q('Thanh', 'Bar'), list: FORCES, labels: KINDS, end: kind, h: 388, draw: drawForce,
      ask: function () { return q('Vật nặng ' + N(WEIGHT) + '. Lực của tay so với trọng lượng vật thế nào?', 'The load weighs ' + N(WEIGHT) + '. How does the hand force compare with it?'); },
      alt: q('Thanh đòn bẩy có điểm tựa O, chỗ tay đặt lực, chỗ treo vật và khoảng cách tới O; bên dưới là thanh so hai lực, đoán xong mới hiện lực của tay', 'A lever with pivot O, the hand, the hanging load and their distances from O; bars below compare the forces, the hand force shows after the guess') },
    { task: 'p8lt-t2', name: q('Vật đi bao xa', 'How far it moves'), item: q('Thanh', 'Bar'), list: MOVES, labels: CM, end: reach, h: 280, draw: drawMove,
      ask: function (c) { return q('Tay đi ' + (c.side ? 'lên ' : 'xuống ') + cm(c.move) + '. Vật được nâng lên bao nhiêu?', 'The hand moves ' + (c.side ? 'up ' : 'down ') + cm(c.move) + '. How far does the load rise?'); },
      alt: q('Thanh đòn bẩy có điểm tựa O, tay, vật và khoảng cách tới O; đoán xong thanh mới nghiêng, hai mũi tên chỉ quãng đường của tay và của vật', 'A lever with pivot O, the hand, the load and their distances from O; it tilts after the guess, two arrows show how far hand and load moved') }
  ];

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    function free() { Object.keys(lock).forEach(function (k) { delete lock[k]; }); }
    return {
      ok: ok, lock: lock, count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) { ok[id] = true; out.freed = Object.keys(lock).length > 0; free(); return out; }
        lock[id] = true;
        if (ids.every(function (k) { return ok[k] || lock[k]; })) { out.reopened = true; free(); }
        return out;
      }
    };
  }

  function mount(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, mode = 0, redraw = [];
    KL.ui.addStyle('p8-lever-types-w', '.p8lt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8lt .wk-seg{flex-wrap:wrap}.p8lt .wk-seg button{min-height:46px;min-width:48px}.p8lt .wk-group{margin-top:.6rem}');
    var wrap = h('div.p8lt');
    host.appendChild(wrap);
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
    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), [0, 1], function (v) { return { pressed: mode === v, label: GAMES[v].name }; }, function (v) { mode = v; }));
    GAMES.forEach(function (g, gi) {
      var st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; })), was = '';
      function now() { return g.list[st.at]; }
      function full(c) { var e = g.labels[g.end(c)]; return q(e.vi + '. ' + c.why.vi, e.en + '. ' + c.why.en); }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var pic = S.create(400, g.h, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask' + gi }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' + gi });
      var panel = h('div', { 'data-role': 'panel' + gi }, [
        seg('case' + gi, q('Con chọn câu', 'Pick one'), g.list.map(function (_, i) { return i; }), function (i) {
          var id = g.list[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = ' ' + (i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
          return { pressed: st.at === i, mark: m, label: q(g.item.vi + t, g.item.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg('pick' + gi, q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === g.end(c), f = full(c), res, tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (b.count() >= NEED) ctx.done(g.task);
        }),
        msg]);
      wrap.appendChild(panel);
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== gi;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(g.ask(c))); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Con đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  mount.model = { force: force, kind: kind, reach: reach, marks: marks, GAMES: GAMES, FORCES: FORCES, MOVES: MOVES, WEIGHT: WEIGHT, NEED: NEED,
    draw: { line: line, rect: rect, dot: dot, lab: lab, same: same, prop: prop, lever: lever } };
  KL.registerWidget('p8-lever-types/lever-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
