/* Widget for c12-maillard: (1) why a food is brown; (2) how the outside turns out.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kg|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** why game: w = why it is brown or gold: 1 amino acid + sugar, 2 sugar alone, 3 no heat browning. out game: o = 1 brown and fragrant, 2 not hot enough, 3 burnt. */
  function found(c) { return c.game === 'why' ? c.w - 1 : c.o - 1; }
  var WHY = [q('Đạm gặp đường khi nóng', 'Protein meets sugar in the heat'), q('Chỉ có đường bị nóng', 'Just sugar being heated'), q('Không phải do nóng', 'Not from heat')];
  function g1(id, w, answer, vi, e, why) { return { id: id, game: 'why', w: w, opts: WHY, answer: answer, ask: q(vi, e), why: why }; }
  var WHYS = [
    g1('a1', 1, 0, 'Vỏ ổ bánh mì vàng ruộm', 'The golden crust of a loaf', q('Bột mì có đạm và có chút đường.', 'Flour holds protein and a little sugar.')),
    g1('a2', 3, 2, 'Lát táo cắt ra để ngoài bị thâm', 'A cut apple turning brown on the table', q('Đó là enzyme trong táo gặp oxygen.', 'That is an enzyme in the apple meeting oxygen.')),
    g1('a3', 3, 2, 'Nồi cà ri vàng nhờ nghệ', 'A curry made yellow by turmeric', q('Màu có sẵn trong củ nghệ.', 'The colour was already in the root.')),
    g1('a4', 2, 1, 'Nước màu thắng từ đường cát', 'Brown sauce made by melting table sugar', q('Trong chảo không có đạm. Đó là caramel hoá.', 'There is no protein in the pan. That is caramelisation.')),
    g1('a5', 2, 1, 'Lớp đường cháy trên mặt bánh kem', 'The burnt sugar lid on a custard', q('Người ta rắc đường rồi khò lửa.', 'Sugar is sprinkled on and torched.')),
    g1('a6', 1, 0, 'Hạt cà phê rang nâu', 'Roasted brown coffee beans', q('Hạt xanh có cả đạm lẫn đường. Rang lên mới thơm.', 'Green beans hold both protein and sugar. Roasting brings the scent.'))
  ];
  var OUT = [q('Vàng nâu, thơm', 'Brown and fragrant'), q('Chưa đủ nóng để vàng', 'Not hot enough to brown'), q('Cháy đen, đắng', 'Burnt black and bitter')];
  function g2(id, o, answer, vi, e, why) { return { id: id, game: 'out', o: o, opts: OUT, answer: answer, ask: q(vi, e), why: why }; }
  var OUTS = [
    g2('b1', 3, 2, 'Lát bánh mì bỏ quên trong lò, lâu gấp ba', 'A slice forgotten in the toaster for three times as long', q('Các chất nâu vỡ tiếp thành than.', 'The brown stuff breaks down further to charcoal.')),
    g2('b2', 1, 0, 'Lát thịt trên chảo nóng vài phút', 'A slice of meat a few minutes on a hot pan', q('Mặt thịt lên tới chừng 150 độ.', 'The surface reaches about 150 degrees.')),
    g2('b3', 1, 0, 'Đậu phộng rang nhỏ lửa, đảo đều tay', 'Peanuts roasted gently, stirred all the time', q('Nóng vừa và đều nên vàng mà không cháy.', 'Even, moderate heat browns without burning.')),
    g2('b4', 2, 1, 'Quả trứng luộc', 'A boiled egg', q('Luộc bao lâu thì vỏ và lòng trắng cũng chỉ chừng 100 độ.', 'However long, it stays at about 100 degrees.')),
    g2('b5', 2, 1, 'Con cá hấp', 'A steamed fish', q('Hơi nước ở nồi thường cũng chỉ chừng 100 độ.', 'Steam in an ordinary pot is about 100 degrees too.')),
    g2('b6', 3, 2, 'Miếng thịt rớt thẳng xuống than đỏ', 'A piece of meat dropped right onto glowing coals', q('Than nóng nhiều trăm độ. Bỏ miếng ấy đi.', 'Coals are many hundreds of degrees. Throw that piece away.'))
  ];
  var GAMES = [
    { id: 'why', task: 'c12nu-t1', name: q('Màu này do đâu', 'Where this colour comes from'), rule: q('Vì sao món này có màu ấy?', 'Why does this food have its colour?'), cases: WHYS },
    { id: 'out', task: 'c12nu-t2', name: q('Nấu vậy ra sao', 'How it turns out'), rule: q('Mặt ngoài món này sẽ thế nào?', 'What will the outside be like?'), cases: OUTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fff7ed"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'why') {
      if (n === 0) return s + '<circle cx="140" cy="120" r="46" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="5"/><path d="M260,74 L304,98 V144 L260,168 L216,144 V98 Z" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' + path('M140,236 V200 M200,236 V200 M260,236 V200', RED, 9) + '</g>';
      if (n === 1) return s + '<path d="M200,64 L244,88 V134 L200,158 L156,134 V88 Z" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' + path('M140,236 V200 M200,236 V200 M260,236 V200', RED, 9) + '</g>';
      return s + path('M140,226 V190 M200,226 V190 M260,226 V190', '#94a3b8', 9) + path('M110,60 L290,240 M290,60 L110,240', RED, 12) + '</g>';
    }
    return s + '<rect x="80" y="88" width="240" height="100" rx="46" fill="' + ['#d97706', '#fef3c7', '#1c1917'][n] + '" stroke="' + INK + '" stroke-width="6"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-maillard-w', '.c12nu .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12nu .wk-seg{flex-wrap:wrap}.c12nu .wk-seg button{min-height:46px;min-width:48px}.c12nu .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12nu'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, WHYS: WHYS, OUTS: OUTS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-maillard/brown-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
