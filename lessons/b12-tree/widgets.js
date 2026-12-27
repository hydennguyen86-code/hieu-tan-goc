/* Widget for b12-tree: (1) which stretch of Earth history; (2) reading the closest relative off a tree.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** time game: age t in millions of years. tree game: order lists the tips on the page; kin lists X's relatives from nearest to furthest. */
  function when(c) { return c.t > 2000 ? 0 : c.t > 66 ? 1 : 2; }
  function kin(c) { return 'ABC'.indexOf(c.kin.charAt(0)); }
  function found(c) { return c.game === 'time' ? when(c) : kin(c); }
  var TT = [q('Hơn 2 000 triệu năm trước', 'Over 2 000 million years ago'), q('Thời khủng long hoặc cổ hơn chút', 'Dinosaur times or a bit older'), q('Sau khi khủng long mất', 'After the dinosaurs')];
  function o(id, t, v, e, answer, why) { return { id: id, game: 'time', t: t, opts: TT, answer: answer, ask: q(v + ': lúc nào?', e + ': when?'), why: why }; }
  var TIMES = [
    o('a1', 3500, 'Những tế bào đầu tiên, giống vi khuẩn', 'The first cells, like bacteria', 0, q('Khoảng 3 500 triệu năm trước hoặc sớm hơn.', 'About 3 500 million years ago or earlier.')),
    o('a2', 0.3, 'Người hiện đại xuất hiện ở châu Phi', 'Modern humans appear in Africa', 2, q('Khoảng 300 nghìn năm trước, rất mới.', 'About 300 thousand years ago, very recent.')),
    o('a3', 50, 'Tổ tiên cá voi rời đất liền xuống nước', 'Whale ancestors leave land for water', 2, q('Khoảng 50 triệu năm trước.', 'About 50 million years ago.')),
    o('a4', 230, 'Những con khủng long đầu tiên', 'The first dinosaurs', 1, q('Khoảng 230 triệu năm trước.', 'About 230 million years ago.')),
    o('a5', 370, 'Con vật có bốn chân đầu tiên bò lên bờ', 'The first four-legged animals crawl ashore', 1, q('Khoảng 370 triệu năm trước.', 'About 370 million years ago.')),
    o('a6', 2400, 'Khí oxygen bắt đầu tích lại trong không khí', 'Oxygen starts to build up in the air', 0, q('Khoảng 2 400 triệu năm trước, nhờ vi khuẩn lam.', 'About 2 400 million years ago, thanks to blue-green bacteria.'))
  ];
  function r(id, order, kinList, v, e, names, answer, why) { return { id: id, game: 'tree', order: order, kin: kinList, opts: names, answer: answer, ask: q('X là ' + v + '. Theo cây, ai họ gần X nhất?', 'X is ' + e + '. By the tree, who is closest to X?'), why: why }; }
  var TREES = [
    r('b1', 'CXBA', 'CBA', 'con người', 'a human', [q('A: khỉ đuôi dài', 'A: a macaque'), q('B: đười ươi', 'B: an orangutan'), q('C: tinh tinh', 'C: a chimpanzee')], 2, q('X và C chung chỗ rẽ sát ngọn nhất.', 'X and C share the fork nearest the tips.')),
    r('b2', 'BAXC', 'ABC', 'cá voi', 'a whale', [q('A: hà mã', 'A: a hippo'), q('B: hải cẩu', 'B: a seal'), q('C: cá mập', 'C: a shark')], 0, q('C đứng cạnh X mà chỗ rẽ lại rất sâu.', 'C stands next to X, yet their fork is very deep.')),
    r('b3', 'AXBC', 'ABC', 'cây nấm', 'a mushroom', [q('A: con người', 'A: a human'), q('B: cây lúa', 'B: rice'), q('C: vi khuẩn', 'C: a bacterium')], 0, q('Nấm họ gần động vật hơn cây xanh.', 'Fungi are closer to animals than to plants.')),
    r('b4', 'BXAC', 'BAC', 'con dơi', 'a bat', [q('A: chim sẻ', 'A: a sparrow'), q('B: con mèo', 'B: a cat'), q('C: con bướm', 'C: a butterfly')], 1, q('Cánh giống nhau không nói lên họ hàng.', 'Sharing wings does not make them kin.')),
    r('b5', 'CBXA', 'BAC', 'chim', 'a bird', [q('A: con dơi', 'A: a bat'), q('B: cá sấu', 'B: a crocodile'), q('C: con ếch', 'C: a frog')], 1, q('X và B rẽ nhau sau cùng.', 'X and B split last.')),
    r('b6', 'CXBA', 'CBA', 'con voi', 'an elephant', [q('A: cá sấu', 'A: a crocodile'), q('B: hà mã', 'B: a hippo'), q('C: bò biển', 'C: a sea cow')], 2, q('Bò biển mới là họ gần của voi.', 'The sea cow is the elephant’s near kin.'))
  ];
  var GAMES = [
    { id: 'time', task: 'b12tr-t1', name: q('Chuyện lúc nào', 'When was it'), rule: q('Khủng long đầu tiên có khoảng 230 triệu năm trước, mất khoảng 66 triệu năm trước.', 'Dinosaurs began about 230 million years ago and vanished about 66 million years ago.'), cases: TIMES },
    { id: 'tree', task: 'b12tr-t2', name: q('Đọc cây', 'Read the tree'), rule: q('Đi từ X xuống, gặp chỗ rẽ đầu tiên thì xem nó nối với ai.', 'Go down from X to the first fork and see who it joins.'), cases: TREES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), X, cur, i, y, x;
    if (c.game === 'tree') {
      X = function (l) { return 74 + c.order.indexOf(l) * 84; };
      cur = { x: X('X'), y: 74 };
      for (i = 0; i < 3; i += 1) { x = X(c.kin.charAt(i)); y = 120 + i * 46; s += path('M' + cur.x + ',' + cur.y + ' V' + y + ' H' + x + ' V74', done && i === 0 ? GREEN : INK, done && i === 0 ? 9 : 6); cur = { x: (cur.x + x) / 2, y: y }; }
      s += path('M' + cur.x + ',' + cur.y + ' V250', INK, 6);
      for (i = 0; i < 4; i += 1) s += big(X('XABC'.charAt(i)), 56, 'XABC'.charAt(i), i === 0 ? BLUE : INK, 34);
      return s + (done ? '<g class="found" data-n="' + n + '"><circle cx="' + X('ABC'.charAt(n)) + '" cy="45" r="31" fill="none" stroke="' + GREEN + '" stroke-width="5"/></g>' : '');
    }
    s += '<rect x="30" y="112" width="196" height="50" fill="#93c5fd" stroke="' + INK + '" stroke-width="4"/><rect x="226" y="112" width="92" height="50" fill="#86efac" stroke="' + INK + '" stroke-width="4"/><rect x="318" y="112" width="52" height="50" fill="#fdba74" stroke="' + INK + '" stroke-width="4"/>' + path('M30,204 H366 M348,188 L366,204 L348,220', INK, 5);
    if (!done) return s + big(200, 74, '?', RED, 56);
    x = [128, 272, 344][n];
    return s + '<g class="found" data-n="' + n + '">' + path('M' + x + ',40 V98 M' + (x - 16) + ',80 L' + x + ',98 L' + (x + 16) + ',80', RED, 9) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-tree-w', '.b12tr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12tr .wk-seg{flex-wrap:wrap}.b12tr .wk-seg button{min-height:46px;min-width:48px}.b12tr .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12tr'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, TIMES: TIMES, TREES: TREES, when: when, kin: kin, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-tree/life-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
