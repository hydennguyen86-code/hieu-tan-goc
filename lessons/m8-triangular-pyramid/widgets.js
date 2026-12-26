/* m8-triangular-pyramid widget "fold-shop" (Xưởng gấp hộp): five flat cards of four triangles each. Guess, then fold face by face.
 *   yes: two different cards that do close, guessed right      no: both cards that do not close, guessed right
 *   why: the right reason for each card that does not close
 * A card is only points and triangles; whether it closes is worked out from which edges meet, never written down.
 * Pure model: KL.widgets['m8-triangular-pyramid/fold-shop'].model (no DOM, unit-testable).
 */
(function (root) {
  'use strict';
  var KL = root.KL, EPS = 1e-6, H = Math.sqrt(3) / 2;

  /* ===== cards: pts (flat, base side = 1), faces (corner numbers), floor (the face that stays on the table) ===== */
  /** An equilateral triangle with one isosceles flap of slant height d on each side. */
  function star(id, d) {
    var r = H / 3, R = 2 * H / 3, tip = r + d;
    function at(q, deg) { var g = deg * Math.PI / 180; return [q * Math.cos(g), q * Math.sin(g)]; }
    return { id: id, pts: [at(R, 90), at(R, 210), at(R, 330), at(tip, 150), at(tip, 270), at(tip, 30)], faces: [[0, 1, 2], [0, 1, 3], [1, 2, 4], [2, 0, 5]], floor: 0 };
  }
  var NETS = [
    { id: 'strip', pts: [[0, 0], [0.5, H], [1, 0], [1.5, H], [2, 0], [2.5, H]], faces: [[0, 1, 2], [1, 2, 3], [2, 3, 4], [3, 4, 5]], floor: 1 },
    { id: 'around', pts: [[0, 0], [1, 0], [0.5, H], [-0.5, H], [-1, 0], [-0.5, -H]], faces: [[0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 5]], floor: 1 },
    { id: 'big', pts: [[0, 0], [1, 0], [2, 0], [0.5, H], [1.5, H], [1, 2 * H]], faces: [[0, 1, 3], [1, 2, 4], [1, 4, 3], [3, 4, 5]], floor: 2 },
    star('short', 0.17),
    star('tall', 1.1)
  ];

  function dist(a, b) { var s = 0; a.forEach(function (v, i) { s += (v - b[i]) * (v - b[i]); }); return Math.sqrt(s); }
  function without(list, bad) { return list.filter(function (v) { return bad.indexOf(v) < 0; }); }

  /** Fold lines, outwards from the floor: { from, to, edge: [p, q], old, tip } (old, tip = the corners off the fold line). */
  function hinges(net) {
    var seen = [net.floor], out = [];
    for (var i = 0; i < seen.length; i++) net.faces.forEach(function (f, j) {
      var up = net.faces[seen[i]], edge = f.filter(function (p) { return up.indexOf(p) >= 0; });
      if (seen.indexOf(j) >= 0 || edge.length !== 2) return;
      seen.push(j);
      out.push({ from: seen[i], to: j, edge: edge, old: without(up, edge)[0], tip: without(f, edge)[0] });
    });
    return out;
  }

  /** Corner names 0..3 of the closed pyramid. Across the edge of a face, the next face must use the one corner that face lacks. */
  function corners(net) {
    var names = [];
    names[net.floor] = {};
    net.faces[net.floor].forEach(function (p, i) { names[net.floor][p] = i; });
    hinges(net).forEach(function (g) {
      var up = names[g.from], me = names[g.to] = {};
      g.edge.forEach(function (p) { me[p] = up[p]; });
      me[g.tip] = without([0, 1, 2, 3], net.faces[g.from].map(function (p) { return up[p]; }))[0];
    });
    return names;
  }

  /** Squared height of the pyramid with these six edges ("01", "02" ...), standing on corners 0, 1, 2. */
  function height2(len) {
    var a = len['01'], x2 = (a * a + len['02'] * len['02'] - len['12'] * len['12']) / (2 * a), y2 = Math.sqrt(len['02'] * len['02'] - x2 * x2);
    var x = (a * a + len['03'] * len['03'] - len['13'] * len['13']) / (2 * a);
    var y = (len['03'] * len['03'] - len['23'] * len['23'] + x2 * x2 + y2 * y2 - 2 * x * x2) / (2 * y2);
    return len['03'] * len['03'] - x * x - y * y;
  }

  /** Does the card close into a pyramid? { ok, reason: null | 'overlap' | 'length' | 'short' | 'loose', open: corners of a face left open } */
  function folds(net) {
    if (net.faces.length !== 4 || hinges(net).length !== 3) return { ok: false, reason: 'loose', open: null, len: {} };
    var names = corners(net), used = {}, len = {}, same = true;
    net.faces.forEach(function (f, i) {
      used[f.map(function (p) { return names[i][p]; }).sort().join('')] = true;
      [[0, 1], [1, 2], [2, 0]].forEach(function (e) {
        var key = [names[i][f[e[0]]], names[i][f[e[1]]]].sort().join(''), l = dist(net.pts[f[e[0]]], net.pts[f[e[1]]]);
        if (len[key] === undefined) len[key] = l; else if (Math.abs(len[key] - l) > EPS) same = false;
      });
    });
    var open = ['012', '013', '023', '123'].filter(function (k) { return !used[k]; });
    var reason = open.length ? 'overlap' : !same ? 'length' : height2(len) <= EPS ? 'short' : null;
    return { ok: !reason, reason: reason, open: open[0] || null, len: len };
  }

  /** Positions [x, y, z] of the corners of every face once the first k folds are made. A card that is too short leans in as far as it goes.
   *  ease < 1 leaves the last fold a little open, so that two faces in the same place can be told apart. */
  function fold3d(net, k, ease) {
    var names = corners(net), len = folds(net).len, turn = [function (p) { return p; }], T = [];
    T[net.floor] = turn[0];
    hinges(net).forEach(function (g, i) {
      var p = net.pts[g.edge[0]], q = net.pts[g.edge[1]], L = dist(p, q), u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], old = net.pts[g.old], tip = net.pts[g.tip];
      function along(v) { return (v[0] - p[0]) * u[0] + (v[1] - p[1]) * u[1]; }
      function off(v) { return (v[1] - p[1]) * u[0] - (v[0] - p[0]) * u[1]; }
      var w = len[[names[g.from][g.old], names[g.to][g.tip]].sort().join('')], y1 = Math.abs(off(old)), y2 = Math.abs(off(tip)), dx = along(old) - along(tip);
      var c = (dx * dx + y1 * y1 + y2 * y2 - w * w) / (2 * y1 * y2), a = i < k ? Math.PI - Math.acos(Math.max(-1, Math.min(1, c))) : 0;
      if (i === 2) a *= ease || 1;   // turn from flat
      var side = off(tip) > 0 ? 1 : -1;
      T[g.to] = function (v) {   // turn about the fold line, then follow the face it hangs on
        var s = along(v), t = off(v) * side, z = v[2] || 0, t2 = t * Math.cos(a) - z * Math.sin(a), z2 = t * Math.sin(a) + z * Math.cos(a);
        return T[g.from]([p[0] + s * u[0] - t2 * side * u[1], p[1] + s * u[1] + t2 * side * u[0], z2]);
      };
    });
    return net.faces.map(function (f, i) { return f.map(function (n) { var v = net.pts[n]; return T[i]([v[0], v[1], 0]); }); });
  }

  var REASONS = ['short', 'overlap', 'length'];
  var model = { NETS: NETS, REASONS: REASONS, star: star, hinges: hinges, corners: corners, height2: height2, folds: folds, fold3d: fold3d };

  /* ===== picture ===== */
  var LINE = '#1e3a8a', RED = '#b91c1c', FLOOR = '#fde68a', FLAT = '#dbeafe', UP = '#93c5fd';
  var ELEV = 32 * Math.PI / 180, SPIN = 14 * Math.PI / 180;
  function r1(v) { return Math.round(v * 10) / 10; }
  /** Parallel view from the front, 32 degrees above the table: [right, up, towards the viewer]. */
  function look(p) {
    var x = p[0] * Math.cos(SPIN) - p[1] * Math.sin(SPIN), y = p[0] * Math.sin(SPIN) + p[1] * Math.cos(SPIN), z = p[2] || 0;
    return [x, z * Math.cos(ELEV) + y * Math.sin(ELEV), z * Math.sin(ELEV) - y * Math.cos(ELEV)];
  }
  /** Scale and shift that put all these [right, up] points in a box. */
  function fit(all, box) {
    var xs = all.map(function (p) { return p[0]; }), ys = all.map(function (p) { return p[1]; });
    var l = Math.min.apply(null, xs), r = Math.max.apply(null, xs), b = Math.min.apply(null, ys), t = Math.max.apply(null, ys);
    var k = Math.min(box[2] / (r - l), box[3] / (t - b));
    return function (p) { return [r1(box[0] + box[2] / 2 + k * (p[0] - (l + r) / 2)), r1(box[1] + box[3] / 2 - k * (p[1] - (b + t) / 2))]; };
  }
  function poly(cls, pts, fill, stroke, extra) {
    return '<polygon class="' + cls + '" points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function draw(net, k) {
    var S = KL.svg, out = '<rect width="400" height="374" rx="16" fill="#f8fafc"/>', up = hinges(net).slice(0, k).map(function (g) { return g.to; });
    function color(i) { return i === net.floor ? FLOOR : up.indexOf(i) >= 0 ? UP : FLAT; }
    function lab(y, vi, en) { return S.t(14, y, vi, en, { size: 22, weight: 700, fill: '#475569', anchor: 'start' }); }
    var put = fit(net.pts, [140, 16, 246, 140]);
    net.faces.forEach(function (f, i) { out += poly('flat', f.map(function (n) { return put(net.pts[n]); }), color(i), LINE); });
    out += '<path d="M14,172 H386" fill="none" stroke="#cbd5e1" stroke-width="2"/>';
    var all = [];
    [0, 1, 2, 3].forEach(function (n) { fold3d(net, n).forEach(function (f) { f.forEach(function (p) { all.push(look(p)); }); }); });
    var see = fit(all, [140, 188, 246, 170]), res = folds(net), now = fold3d(net, k, res.open ? 0.86 : 1).map(function (f) { return f.map(look); });
    function deep(f) { return (f[0][2] + f[1][2] + f[2][2]) / 3; }
    now.map(function (f, i) { return i; }).sort(function (a, b) { return a === net.floor ? -1 : b === net.floor ? 1 : deep(now[a]) - deep(now[b]); }).forEach(function (i) {
      out += poly('solid', now[i].map(see), color(i), LINE, ' fill-opacity="0.72"');
    });
    if (k === 3 && res.open) {   // the face nobody covers
      var spot = {}, names = corners(net);
      fold3d(net, 3).forEach(function (f, i) { f.forEach(function (v, j) { spot[names[i][net.faces[i][j]]] = look(v); }); });
      out += poly('open', res.open.split('').map(function (c) { return see(spot[c]); }), 'none', RED, ' stroke-dasharray="9 6"');
    }
    if (k === 3 && res.reason === 'short') hinges(net).forEach(function (g) {
      var p = see(now[g.to][net.faces[g.to].indexOf(g.tip)]);
      out += '<circle class="tip" cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="' + RED + '"/>';
    });
    return out + lab(40, 'Trải phẳng', 'Flat') + lab(212, 'Đang gấp', 'Folding');
  }

  /* ===== words ===== */
  var GUESS = { yes: { vi: 'Gấp kín được', en: 'It closes' }, no: { vi: 'Không gấp kín được', en: 'It does not close' } };
  var WHY = {
    short: { vi: 'Ba đỉnh không chạm nhau', en: 'The three tips never meet' },
    overlap: { vi: 'Hai mặt đè lên nhau', en: 'Two faces land on each other' },
    length: { vi: 'Hai cạnh dài ngắn khác nhau', en: 'Two edges differ in length' }
  };
  var TOLD = {
    short: { vi: 'Đúng. Ba mặt xanh đã ngả hết vào trong mà ba chấm đỏ vẫn cách nhau.', en: 'Right. The blue faces lean in as far as they can, yet the red dots stay apart.' },
    overlap: { vi: 'Đúng. Hai mặt tranh nhau một chỗ, còn chỗ viền đỏ thì không có mặt nào.', en: 'Right. Two faces take the same place, and nothing covers the red outline.' }
  };
  var CLOSED = { vi: 'Hộp kín. Mỗi cạnh ngoài gặp đúng một cạnh dài bằng nó.', en: 'The box is closed. Each outer edge meets exactly one edge as long as itself.' };
  var GAP = { vi: 'Hộp không kín. Con nhìn hình rồi chọn lí do.', en: 'The box is not closed. Look at the picture and choose the reason.' };
  var FIRST = { vi: 'Con đoán trước đã, rồi mới gấp.', en: 'Guess first, then fold.' };
  var OTHER = { vi: 'Con gấp đúng một tấm khác rồi quay lại tấm này nhé.', en: 'Get another card right, then come back to this one.' };
  var AGAIN = { vi: 'Con bấm Trải lại để làm lần nữa, hoặc chọn tấm khác.', en: 'Press Unfold to try again, or choose another card.' };
  function join(a, b) { return { vi: a.vi + ' ' + b.vi, en: a.en + ' ' + b.en }; }

  function foldShop(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m8-triangular-pyramid', '.m8tp-lab .kl-svg{max-width:440px;display:block;margin:.6rem auto}.m8tp-lab .wk-seg button,.m8tp-lab .wk-btn{min-height:46px;min-width:48px}.m8tp-lab .wk-group{margin-top:.6rem}');
    var st = { net: 0, guess: null, k: 0, why: null, note: null };
    var right = {}, told = {}, lock = {}, redraw = [];
    var wrap = h('div.m8tp-lab');
    host.appendChild(wrap);

    function flat() { st.guess = null; st.k = 0; st.why = null; st.note = null; }
    function count(set, ok) { return NETS.filter(function (n) { return set[n.id] && folds(n).ok === ok; }).length; }

    function seg(role, label, values, name, on, press, show) {
      var btns = values.map(function (v) {
        return { v: v, el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }, [bi(name(v))]) };
      });
      var box = h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
      redraw.push(function () {
        box.hidden = !!show && !show();
        btns.forEach(function (b) { b.el.setAttribute('aria-pressed', on(b.v) ? 'true' : 'false'); });
      });
      return box;
    }
    function btn(role, label, press) {
      return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: function () { press(); render(); } }, [bi(label)]);
    }

    wrap.appendChild(seg('net', { vi: 'Chọn tấm bìa', en: 'Choose a card' }, [0, 1, 2, 3, 4], function (i) { return { vi: 'Tấm ' + (i + 1), en: 'Card ' + (i + 1) }; }, function (i) { return st.net === i; }, function (i) { st.net = i; flat(); }));
    wrap.appendChild(seg('guess', { vi: 'Con đoán', en: 'Your guess' }, ['yes', 'no'], function (g) { return GUESS[g]; }, function (g) { return st.guess === g; }, function (g) {
      if (st.k) { st.note = AGAIN; return; }
      if (lock[NETS[st.net].id]) { st.note = OTHER; return; }
      st.guess = g; st.note = null;
    }));
    wrap.appendChild(h('div.wk-controls', null, [btn('fold', { vi: 'Gấp một mặt', en: 'Fold one face' }, foldOne), btn('reset', { vi: 'Trải lại', en: 'Unfold' }, flat)]));
    var pic = KL.svg.create(400, 374, { alt: { vi: 'Phía trên là tấm bìa trải phẳng gồm bốn tam giác. Phía dưới là chính tấm bìa đó đang được gấp, mặt vàng nằm trên bàn.', en: 'Above: the flat card of four triangles. Below: the same card being folded, with the yellow face on the table.' } });
    pic.setAttribute('data-role', 'picture');
    wrap.appendChild(pic);
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(msg);
    wrap.appendChild(seg('why', { vi: 'Vì sao hộp không kín?', en: 'Why is the box not closed?' }, REASONS, function (r) { return WHY[r]; }, function (r) { return st.why === r; }, reason, function () { return st.k === 3 && !folds(NETS[st.net]).ok; }));

    function foldOne() {
      var net = NETS[st.net], res = folds(net);
      if (st.k === 3) { st.note = AGAIN; return; }
      if (st.guess === null) { st.note = lock[net.id] ? OTHER : FIRST; return; }
      st.k++; st.note = null;
      if (st.k < 3) return;
      var good = (st.guess === 'yes') === res.ok, end = res.ok ? CLOSED : GAP;
      if (good) {
        lock = {}; right[net.id] = true;
        st.note = join({ vi: 'Con đoán đúng.', en: 'Your guess was right.' }, end);
        if (res.ok && count(right, true) === 2) ctx.done('yes');
        if (!res.ok && count(right, false) === 2) ctx.done('no');
        return;
      }
      lock[net.id] = true;
      if (NETS.every(function (n) { return lock[n.id]; })) lock = {};
      st.note = join({ vi: 'Chưa khớp với điều con đoán.', en: 'That is not what you guessed.' }, end);
    }
    function reason(r) {
      var net = NETS[st.net], res = folds(net);
      if (st.why) { st.note = AGAIN; return; }
      st.why = r;
      if (r !== res.reason) { st.note = { vi: 'Chưa phải. Con trải lại, gấp chậm từng mặt và nhìn chỗ màu đỏ.', en: 'Not that one. Unfold, fold slowly face by face and watch the red marks.' }; return; }
      told[net.id] = true; st.note = TOLD[r];
      if (count(told, false) === 2) ctx.done('why');
    }

    function render() {
      redraw.forEach(function (f) { f(); });
      pic.innerHTML = draw(NETS[st.net], st.k);
      clear(msg).appendChild(bi(st.note || (st.k ? { vi: 'Đã dựng ' + st.k + ' mặt. Con gấp tiếp.', en: 'Faces folded: ' + st.k + '. Keep folding.' }
        : { vi: 'Mặt vàng nằm yên trên bàn. Con đoán rồi gấp từng mặt xanh.', en: 'The yellow face stays on the table. Guess, then fold the blue faces.' })));
    }
    render();
    return { destroy: function () {} };
  }

  foldShop.model = model;
  KL.registerWidget('m8-triangular-pyramid/fold-shop', foldShop);
})(typeof window !== 'undefined' ? window : globalThis);
