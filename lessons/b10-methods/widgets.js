/* Widget for b10-methods: (1) whether a test is fair; (2) how two things that change together are tied.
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
  /** fair game: n = number of groups compared, d = how many things differ between them. link game: l = how two things that change together are tied (cause, third, luck). */
  function fair(c) { return c.n < 2 ? 2 : c.d > 1 ? 1 : 0; }
  function link(c) { return c.l === 'cause' ? 0 : c.l === 'third' ? 1 : 2; }
  function found(c) { return c.game === 'fair' ? fair(c) : link(c); }
  var FAIR = [q('So được', 'A fair test'), q('Khác nhau nhiều thứ quá', 'Too many differences'), q('Không có gì để so', 'Nothing to compare')];
  function g1(id, n, d, answer, vi, e, why) { return { id: id, game: 'fair', n: n, d: d, opts: FAIR, answer: answer, ask: q(vi, e), why: why }; }
  var TESTS = [
    g1('a1', 2, 1, 0, 'Hai chậu đậu y như nhau, chỉ khác lượng nước', 'Two pots of beans just alike, except for the water', q('Cây khác nhau thì chỉ có thể do nước.', 'If the plants differ, water must be why.')),
    g1('a2', 1, 0, 2, 'Bón phân cho một chậu, thấy cây cao lên', 'Feed a single pot and see the plant grow taller', q('Không bón thì cây có cao lên không? Chưa ai biết.', 'Would it grow without feeding? Nobody knows yet.')),
    g1('a3', 1, 0, 2, 'Uống trà gừng ba ngày, hết đau họng', 'Drink ginger tea for three days and the sore throat goes', q('Đau họng nhẹ thường tự hết.', 'A mild sore throat often goes by itself.')),
    g1('a4', 2, 2, 1, 'Chậu có phân để ngoài nắng, chậu không phân để trong nhà', 'A fed pot in the sun, an unfed pot indoors', q('Do phân hay do nắng? Không tách ra được.', 'Was it the food or the sun? You cannot tell.')),
    g1('a5', 2, 3, 1, 'Lớp này học sáng với thầy, lớp kia học chiều với cô', 'A class taught at dawn by a man, another at dusk by a woman', q('Khác giờ, khác người dạy, khác cả học sinh.', 'Other hours, other teachers, other pupils.')),
    g1('a6', 2, 1, 0, 'Hai lát bánh cùng ổ, chỉ một lát được nhỏ nước', 'Two slices of the same loaf, just a drop of water on one', q('Mốc mọc khác nhau là do nước.', 'If the mould differs, it is the water.'))
  ];
  var LINK = [q('Cái này gây ra cái kia', 'This causes that'), q('Cùng do một thứ khác', 'Something else drives both'), q('Chỉ là tình cờ', 'Just by chance')];
  function g2(id, l, answer, vi, e, why) { return { id: id, game: 'link', l: l, opts: LINK, answer: answer, ask: q(vi, e), why: why }; }
  var PAIRS = [
    g2('b1', 'luck', 2, 'Hôm mang vớ đỏ đi thi thì điểm cao', 'Red socks on exam day, and a high mark', q('Thử thêm mười lần nữa là biết.', 'Try it ten more times and you will see.')),
    g2('b2', 'cause', 0, 'Ngâm hạt đậu trong nước, hạt nảy mầm sớm hơn hạt khô', 'Beans soaked in water sprout sooner than dry beans', q('Đã thử nhiều lần, có hạt khô để so.', 'Tested many times, with dry beans to compare.')),
    g2('b3', 'cause', 0, 'Nhiều người tiêm vaccine sởi, ít người mắc sởi', 'More measles vaccine, fewer measles cases', q('Đã so nhóm tiêm với nhóm không tiêm.', 'Vaccinated and unvaccinated groups were compared.')),
    g2('b4', 'third', 1, 'Trẻ có giày càng to thì đọc càng giỏi', 'Children with bigger shoes read better', q('Lớn tuổi hơn thì chân to và cũng học lâu hơn.', 'Older children have bigger feet and more schooling.')),
    g2('b5', 'third', 1, 'Đám cháy nào nhiều xe cứu hoả thì thiệt hại nhiều', 'Fires with more fire engines do more damage', q('Cháy lớn thì vừa hại nhiều vừa phải gọi nhiều xe.', 'A big fire does more harm and calls more engines.')),
    g2('b6', 'luck', 2, 'Năm nay diễn viên ấy đóng nhiều phim, mưa cũng nhiều', 'An actor made more films this year, and it rained more', q('Dò trong hàng nghìn con số thì thế nào cũng gặp vài cặp giống nhau.', 'Search thousands of figures and some pairs will match.'))
  ];
  var GAMES = [
    { id: 'fair', task: 'b10mt-t1', name: q('So như vậy được chưa', 'Is it a fair test'), rule: q('Cách thử này đã cho phép kết luận chưa?', 'Does this test let you draw a conclusion?'), cases: TESTS },
    { id: 'link', task: 'b10mt-t2', name: q('Ai gây ra ai', 'What causes what'), rule: q('Hai chuyện này dính với nhau kiểu nào?', 'How are these two things tied?'), cases: PAIRS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, k, c, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (w || 5) + '"/>'; }
  function pot(x, h, c) { return path('M' + x + ',170 V' + (170 - h), GREEN, 8) + dot(x, 170 - h, 16, '#4ade80') + '<path d="M' + (x - 36) + ',170 H' + (x + 36) + ' L' + (x + 26) + ',222 H' + (x - 26) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="5"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'fair') {
      if (n === 0) return s + pot(130, 90, '#fb923c') + pot(270, 40, '#fb923c') + '</g>';
      if (n === 1) return s + pot(130, 90, '#fb923c') + pot(270, 40, '#93c5fd') + dot(200, 70, 20, '#fde047') + '</g>';
      return s + pot(130, 90, '#fb923c') + '<path d="M234,170 H306 L296,222 H244 Z" fill="none" stroke="#94a3b8" stroke-width="5" stroke-dasharray="10 8"/></g>';
    }
    s += dot(110, 180, 30, '#93c5fd') + dot(290, 180, 30, '#fda4af');
    if (n === 0) return s + path('M154,180 H244 M228,164 L244,180 L228,196', INK, 8) + '</g>';
    if (n === 1) return s + dot(200, 72, 30, '#fde047') + path('M176,98 L136,144 M154,142 L136,144 L138,126 M224,98 L264,144 M246,142 L264,144 L262,126', INK, 7) + '</g>';
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-methods-w', '.b10mt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10mt .wk-seg{flex-wrap:wrap}.b10mt .wk-seg button{min-height:46px;min-width:48px}.b10mt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10mt'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, TESTS: TESTS, PAIRS: PAIRS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-methods/fair-test', mount);
})(typeof window !== 'undefined' ? window : globalThis);
