/* Widget for p11-current: (1) which wire carries more current; (2) which way the current points.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }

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

  /* ---------- drawings ---------- */
  var INK = '#0f172a', BLUE = '#1d4ed8', RED = '#dc2626', ORANGE = '#b45309', GREEN = '#15803d';
  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2"/>'; }
  function same(x, y, s, fill) { return KL.svg.t(x, y, s, s, { size: 21, weight: 700, fill: fill || INK }); }
  function minus(n) { return String(n).replace('-', '−'); }

  /* ---------- cases ---------- */
  function dec(n) { return { vi: String(n).replace('.', ',').replace('-', '−'), en: String(n).replace('-', '−') }; }
  function num(x, y, n, unit, fill, size) { var d = dec(n); return KL.svg.t(x, y, d.vi + '\u00a0' + unit, d.en + '\u00a0' + unit, { size: size || 22, weight: 800, fill: fill || INK }); }
  function lab(x, y, vi, en, fill) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK }); }
  function opts(keys, unit) { return keys.map(function (n) { if (typeof n !== 'number') return n; var d = dec(n); return q(d.vi + ' ' + unit, d.en + ' ' + unit); }); }
  function go(x1, y1, x2, y2, c) { return KL.svg.arrow(x1, y1, x2, y2, c || INK, 6); }
  /** Current of a wire in arbitrary units: section x density x drift speed. */
  function amps(w) { return w[0] * w[1] * w[2]; }
  /** Net current to the right: every kind of carrier gives charge x velocity. */
  function net(list) { return list.reduce(function (s, k) { return s + k[0] * k[1]; }, 0); }
  function found(c) { var v = c.game === 'more' ? amps(c.a) - amps(c.b) : net(c.kinds); return v > 0 ? 0 : v < 0 ? 1 : 2; }
  var MORES = [q('Dây A', 'Wire A'), q('Dây B', 'Wire B'), q('Bằng nhau', 'Equal')];
  function more(id, a, b, answer, ask, why) { return { id: id, game: 'more', a: a, b: b, opts: MORES, answer: answer, ask: ask, why: why }; }
  var WIRES = [
    more('a1', [2, 1, 1], [1, 1, 1], 0, q('Dây A to gấp đôi, electron trôi nhanh như nhau. Dòng nào mạnh hơn?', 'Wire A is twice as thick; electrons drift equally fast. Which current is stronger?'), q('Đường rộng hơn thì mỗi giây nhiều hạt qua hơn.', 'A wider road lets more through each second.')),
    more('a2', [2, 1, 1], [1, 1, 2], 2, q('Dây A to gấp đôi, nhưng electron ở B trôi nhanh gấp đôi. Dòng nào mạnh hơn?', 'Wire A is twice as thick, but electrons in B drift twice as fast. Which current is stronger?'), q('To gấp đôi bù vừa đủ cho chậm một nửa.', 'Twice the width just makes up for half the speed.')),
    more('a3', [1, 2, 1], [1, 1, 2], 2, q('Dây A có electron dày gấp đôi, B trôi nhanh gấp đôi. Dòng nào mạnh hơn?', 'Electrons are twice as crowded in A, twice as fast in B. Which current is stronger?'), q('Đếm số hạt qua một vạch trong mỗi giây thì hai dây như nhau.', 'Count the ones crossing a line each second: it is the same.')),
    more('a4', [1, 1, 1], [1, 1, 2], 1, q('Hai dây giống nhau, electron ở B trôi nhanh gấp đôi. Dòng nào mạnh hơn?', 'Two alike wires, but electrons in B drift twice as fast. Which current is stronger?'), q('Trôi nhanh gấp đôi thì mỗi giây qua nhiều gấp đôi.', 'Twice the speed means twice as many each second.')),
    more('a5', [2, 1, 1], [1, 2, 2], 1, q('Dây A to gấp đôi. Dây B có electron dày gấp đôi và nhanh gấp đôi. Dòng nào mạnh hơn?', 'A is twice as thick. In B electrons are twice as crowded and twice as fast. Which is stronger?'), q('A được nhân đôi một lần, B được nhân đôi hai lần.', 'A is doubled once, B is doubled twice.')),
    more('a6', [2, 1, 2], [1, 2, 1], 0, q('Dây A to gấp đôi, nhanh gấp đôi. Dây B chỉ dày hạt gấp đôi. Dòng nào mạnh hơn?', 'A is twice as thick and fast. B is only twice as crowded. Which is stronger?'), q('Ba thừa số nhân với nhau, A được hai lần gấp đôi.', 'Three factors multiply, and A has two doublings.'))
  ];
  var WAYS = [q('Sang phải', 'To the right'), q('Sang trái', 'To the left'), q('Không có dòng', 'No current')];
  function way(id, kinds, answer, ask, why) { return { id: id, game: 'way', kinds: kinds, opts: WAYS, answer: answer, ask: ask, why: why }; }
  /* kinds: [charge, velocity]; velocity 0 = random motion only */
  var FLOWS = [
    way('b1', [[-1, 0]], 2, q('Dây đồng nằm trên bàn, electron chạy loạn đủ hướng. Dòng điện hướng nào?', 'A copper wire lies on a table, electrons darting every way. Which way is the current?'), q('Loạn đủ hướng thì tính ra không trôi về đâu.', 'Darting every way adds up to going nowhere.')),
    way('b2', [[-1, -1]], 0, q('Trong dây, electron trôi sang trái. Dòng điện hướng nào?', 'In a wire, electrons drift left. Which way is the current?'), q('Quy ước theo hạt dương, nên ngược với electron.', 'It is defined by positive charge, so it is opposite to electrons.')),
    way('b3', [[1, 1], [-1, -1]], 0, q('Trong nước muối, ion dương sang phải, ion âm sang trái. Dòng điện hướng nào?', 'In salt water, positive ions go right and negative ions left. Which way is the current?'), q('Âm đi sang trái cũng tính như dương đi sang phải.', 'Negative going left counts like positive going right.')),
    way('b4', [[-1, 1]], 1, q('Một chùm electron bắn sang phải trong ống chân không. Dòng điện hướng nào?', 'A beam of electrons shoots right in a vacuum tube. Which way is the current?'), q('Hạt âm sang phải thì dòng điện hướng ngược lại.', 'Negative ones go right, so the current is the other way.')),
    way('b5', [[1, -1]], 1, q('Chùm hạt dương bay sang trái. Dòng điện hướng nào?', 'A beam of positive particles flies left. Which way is the current?'), q('Hạt dương đi đâu, dòng điện hướng đó.', 'The current points where positive ones go.')),
    way('b6', [[1, 1], [-1, 1]], 2, q('Bơm nước muối chảy sang phải: ion dương, ion âm trôi cùng nhau. Dòng điện hướng nào?', 'Pump salt water to the right: both kinds of ion drift together. Which way is the current?'), q('Hai loại trái dấu đi cùng chiều thì bù hết cho nhau.', 'Opposite charges going the same way cancel out.'))
  ];
  var GAMES = [
    { id: 'more', task: 'p11cu-t1', name: q('Dòng nào mạnh hơn?', 'Which is stronger?'), rule: q('Mũi tên dài là trôi nhanh. Thanh đỏ cho biết cường độ.', 'A long arrow means a fast drift. The red bar shows the current.'), cases: WIRES },
    { id: 'way', task: 'p11cu-t2', name: q('Dòng hướng nào?', 'Which way?'), rule: q('Hạt đỏ mang điện dương, hạt xanh mang điện âm.', 'Red grains are positive, blue ones negative.'), cases: FLOWS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function ball(x, y, k, s) { var w = Math.max(4, k * 0.5); return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="' + (s > 0 ? '#dc2626' : '#2563eb') + '" stroke="' + INK + '" stroke-width="2"/>' + path('M' + (x - w) + ',' + y + ' H' + (x + w) + (s > 0 ? ' M' + x + ',' + (y - w) + ' V' + (y + w) : ''), '#fff', 3); }
  /** Copper tube with electrons: w = [section, density, speed]. */
  function wire(x, y, len, w) {
    var h = 34 * w[0], cols = 4 * w[1], s = '<rect x="' + x + '" y="' + (y - h / 2) + '" width="' + len + '" height="' + h + '" rx="8" fill="#fed7aa" stroke="' + INK + '" stroke-width="3"/>', i, j, cx, cy;
    for (j = 0; j < w[0]; j++) for (i = 0; i < cols; i++) { cx = r1(x + 22 + i * (len - 20) / cols); cy = y + (j - (w[0] - 1) / 2) * 34; s += path('M' + cx + ',' + cy + ' h' + (8 + 13 * w[2]), INK, 3) + ball(cx, cy, 8, -1); }
    return s;
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, k, x, y, a;
    if (c.game === 'more') {
      s += big(24, 68, 'A', INK, 28) + wire(48, 58, 336, c.a) + big(24, 190, 'B', INK, 28) + wire(48, 180, 336, c.b);
      if (!done) return s;
      return s + '<g class="found" data-n="' + n + '" data-i="' + amps(c.a) + ';' + amps(c.b) + '"><rect x="48" y="104" width="' + 80 * amps(c.a) + '" height="14" fill="#dc2626"/><rect x="48" y="228" width="' + 80 * amps(c.b) + '" height="14" fill="#dc2626"/></g>';
    }
    s += '<rect x="20" y="30" width="360" height="150" rx="12" fill="#fff" stroke="' + INK + '" stroke-width="3"/>';
    for (i = 0; i < 8; i++) {
      k = c.kinds[i % c.kinds.length]; x = 74 + (i % 4) * 84; y = i < 4 ? 72 : 138;
      if (c.kinds.length > 1 && i > 3) k = c.kinds[(i + 1) % 2];
      a = i * 2.4; s += k[1] ? KL.svg.arrow(x + 15 * k[1], y, x + 40 * k[1], y, '#475569', 4) : KL.svg.arrow(r1(x + 15 * Math.cos(a)), r1(y + 15 * Math.sin(a)), r1(x + 36 * Math.cos(a)), r1(y + 36 * Math.sin(a)), '#475569', 4);
      s += ball(x, y, 13, k[0]);
    }
    if (!done) return s;
    return s + '<g class="found" data-n="' + n + '" data-net="' + net(c.kinds) + '">' + (n === 2 ? path('M170,212 L230,252 M230,212 L170,252', RED, 7) : n ? go(290, 230, 110, 230, RED) : go(110, 230, 290, 230, RED)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-current-w', '.p11cu .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11cu .wk-seg{flex-wrap:wrap}.p11cu .wk-seg button{min-height:46px;min-width:48px}.p11cu .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11cu'), redraw = [];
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
    var pic = KL.svg.create(400, 274, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: now().opts[i] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a case first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, WIRES: WIRES, FLOWS: FLOWS, amps: amps, net: net, wire: wire, ball: ball, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-current/flow-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
