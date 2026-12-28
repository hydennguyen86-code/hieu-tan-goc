/* Widget for p10-catfall: (1) easier or harder to turn; (2) what lets a thing turn.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** turning game: k = 0 harder to turn, 1 easier, 2 no change. push game: w = 0 pushes on something, 1 parts turn opposite ways, 2 cannot turn. */
  function found(c) { return c.game === 'turn' ? c.k : c.w; }
  var WAYS = [q('Khó xoay hơn', 'Harder to turn'), q('Dễ xoay hơn', 'Easier to turn'), q('Không đổi', 'No change')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'turn', k: k, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var SHAPES = [
    g1('a1', 0, 0, 'Mèo duỗi thẳng bốn chân ra', 'A cat stretches all four legs out', q('Khối lượng ra xa trục thì khó xoay.', 'Mass far from the axis is harder to turn.')),
    g1('a2', 2, 2, 'Mèo mun hay mèo vàng', 'A black cat or a ginger one', q('Màu lông không đổi được cách xoay.', 'Fur colour does not change turning.')),
    g1('a3', 2, 2, 'Mèo vừa rơi vừa kêu meo', 'A cat meows as it falls', q('Tiếng kêu quá yếu để làm người nó xoay.', 'A meow is far too weak to turn a body.')),
    g1('a4', 1, 1, 'Mèo co hai chân trước sát ngực', 'A cat tucks its front legs to its chest', q('Nửa trước gọn lại nên dễ xoay.', 'The front half gets compact and turns easily.')),
    g1('a5', 1, 1, 'Người trượt băng khép hai tay vào', 'An ice skater pulls both arms in', q('Khép tay là quay vù vù.', 'Arms in, and the spin speeds up.')),
    g1('a6', 0, 0, 'Người ngồi ghế xoay dang tay cầm hai chai nước', 'On a swivel chair, arms out holding two water bottles', q('Hai chai nằm xa trục.', 'The bottles are far from the axis.'))
  ];
  var MEANS = [q('Đẩy vào vật khác', 'By pushing on something'), q('Phần này xoay, phần kia xoay ngược', 'One part turns, another turns back'), q('Không tự xoay được', 'It cannot turn itself')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'push', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var TURNS = [
    g2('b1', 2, 2, 'Hòn đá đang rơi mà không xoay', 'A stone falling without spinning', q('Nó cứng và không cử động được phần nào.', 'It is rigid and no part can move.')),
    g2('b2', 0, 0, 'Vũ công lấy đà xoay trên sàn', 'A dancer starts a spin on the floor', q('Bàn chân đẩy vào sàn.', 'The foot pushes on the floor.')),
    g2('b3', 0, 0, 'Người chèo quay mũi thuyền', 'A rower turns a boat round', q('Mái chèo đẩy vào nước.', 'The oar pushes on the water.')),
    g2('b4', 1, 1, 'Con mèo rơi ngửa rồi lật úp lại', 'A cat falls on its back and flips over', q('Lưng mèo dẻo nên hai nửa xoay khác nhau.', 'A bendy back lets the two halves turn differently.')),
    g2('b5', 1, 1, 'Phi hành gia lơ lửng muốn quay mặt lại', 'A floating astronaut wants to face the other way', q('Vung tay vòng này, thân quay vòng kia.', 'Swing an arm one way and the body turns the other.')),
    g2('b6', 2, 2, 'Búp bê nhựa cứng rơi xuống', 'A stiff plastic doll falling', q('Không có cơ, không có khớp tự động đậy.', 'No muscles and no joints that move themselves.'))
  ];
  var GAMES = [
    { id: 'turn', task: 'p10cf-t1', name: q('Dễ xoay hay khó xoay', 'Easy or hard to turn'), rule: q('So với bình thường, lúc này xoay ra sao?', 'Compared with normal, how does it turn now?'), cases: SHAPES },
    { id: 'push', task: 'p10cf-t2', name: q('Xoay bằng cách nào', 'How does it turn'), rule: q('Nó xoay được nhờ đâu?', 'What lets it turn?'), cases: TURNS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f0f9ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'turn') {
      var r = [104, 52, 78][n];
      s += path('M' + (200 - r) + ',137 H' + (200 + r), INK, 14) + '<circle cx="200" cy="137" r="16" fill="#ffffff" stroke="' + INK + '" stroke-width="7"/>';
      s += '<circle cx="' + (200 - r) + '" cy="137" r="24" fill="' + [RED, GREEN, BLUE][n] + '" stroke="' + INK + '" stroke-width="6"/><circle cx="' + (200 + r) + '" cy="137" r="24" fill="' + [RED, GREEN, BLUE][n] + '" stroke="' + INK + '" stroke-width="6"/>';
      return s + '</g>';
    }
    if (n === 0) return s + path('M70,214 H330', INK, 12) + path('M200,196 V92 M168,124 L200,90 L232,124', GREEN, 16) + '</g>';
    if (n === 1) return s + '<rect x="84" y="102" width="106" height="70" rx="20" fill="#fdba74" stroke="' + INK + '" stroke-width="7"/><rect x="210" y="102" width="106" height="70" rx="20" fill="#7dd3fc" stroke="' + INK + '" stroke-width="7"/>' +
      path('M100,74 Q137,34 174,74 M154,70 L176,76 L180,54', RED, 9) + path('M300,200 Q263,240 226,200 M246,204 L224,198 L220,220', BLUE, 9) + '</g>';
    return s + path('M146,82 L254,192 M254,82 L146,192', RED, 18) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-catfall-w', '.p10cf .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10cf .wk-seg{flex-wrap:wrap}.p10cf .wk-seg button{min-height:46px;min-width:48px}.p10cf .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10cf'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SHAPES: SHAPES, TURNS: TURNS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-catfall/flip-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
