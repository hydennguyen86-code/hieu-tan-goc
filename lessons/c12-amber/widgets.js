/* Widget for c12-amber: (1) what becomes of a drop of resin; (2) amber, copal or fake.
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
  /** fate game: k = 0 becomes amber, 1 is lost, 2 half way. test game: w = 0 amber, 1 copal, 2 fake. */
  function found(c) { return c.game === 'fate' ? c.k : c.w; }
  var FATES = [q('Thành hổ phách', 'Becomes amber'), q('Mất hẳn', 'Is lost'), q('Còn dở dang', 'Is only part way')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'fate', k: k, opts: FATES, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Bị chôn sâu trong cát hàng chục triệu năm', 'Buried deep in sand for tens of millions of years', q('Đủ thời gian, đủ ép, kín khí.', 'Enough time, enough pressing, no air.')),
    g1('a2', 2, 2, 'Bị chôn mới vài nghìn năm', 'Buried for just a few thousand years', q('Các phân tử chưa nối xong.', 'The molecules have not finished joining.')),
    g1('a3', 2, 2, 'Khô lại trên vỏ cây sau một mùa hè', 'Dried on the bark after one summer', q('Mới bay bớt phần nhẹ, còn giòn và dính.', 'Just the light part has gone; it is brittle and sticky.')),
    g1('a4', 1, 1, 'Phơi ngoài nắng gió suốt nhiều triệu năm', 'Left in sun and wind for millions of years', q('Oxygen và nắng làm nó mủn dần.', 'Oxygen and sun slowly crumble it.')),
    g1('a5', 1, 1, 'Gặp cháy rừng', 'Caught in a forest fire', q('Nhựa cây cháy rất dữ.', 'Resin burns fiercely.')),
    g1('a6', 0, 0, 'Trôi ra biển, bùn phủ kín từ thời xa xưa', 'Washed to sea and sealed in mud in ancient times', q('Hổ phách vùng Baltic có chuyện đời như vậy.', 'Baltic amber has a story like this.'))
  ];
  var KINDS = [q('Hổ phách', 'Amber'), q('Nhựa non (copal)', 'Young resin (copal)'), q('Đồ giả', 'A fake')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'test', w: w, opts: KINDS, answer: answer, ask: q(vi, e), why: why }; }
  var STONES = [
    g2('b1', 2, 2, 'Lạnh tay, nặng, chìm ngay trong nước muối đặc', 'Cold and heavy, sinks at once in strong salt water', q('Có lẽ là thuỷ tinh.', 'Probably glass.')),
    g2('b2', 0, 0, 'Nổi trong nước muối, acetone không làm dính', 'Floats in salt water, acetone does not make it sticky', q('Nhẹ, và đã thành mạng lưới.', 'Light, and already a network.')),
    g2('b3', 0, 0, 'Phòng kiểm định báo: 40 triệu năm tuổi', 'A laboratory says it is 40 million years old', q('Máy đo chắc hơn mắt nhìn.', 'Instruments beat the eye.')),
    g2('b4', 1, 1, 'Nổi, nhưng nhỏ acetone thì mặt dính nhớp', 'Floats, but a drop of acetone makes it tacky', q('Còn nhiều phân tử rời, dễ tan.', 'Many molecules are still loose and dissolve.')),
    g2('b5', 1, 1, 'Nhựa cây thật, mới vài nghìn năm tuổi', 'Real tree resin, just a few thousand years old', q('Thật, nhưng còn trẻ.', 'Real, but young.')),
    g2('b6', 2, 2, 'Mười viên giống hệt nhau, có đường nối khuôn', 'Ten identical pieces, each with a mould line', q('Giọt nhựa thật không giọt nào giống giọt nào.', 'No two real drops are alike.'))
  ];
  var GAMES = [
    { id: 'fate', task: 'c12hp-t1', name: q('Số phận giọt nhựa', 'Fate of a drop'), rule: q('Giọt nhựa cây sẽ ra sao?', 'What becomes of the drop of resin?'), cases: THINGS },
    { id: 'test', task: 'c12hp-t2', name: q('Thật hay giả', 'Real or fake'), rule: q('Viên màu vàng này là gì?', 'What is this golden piece?'), cases: STONES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fffbeb"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    var gem = '<path d="M130,150 Q136,70 210,66 Q286,74 280,150 Q270,214 200,216 Q136,212 130,150 Z" fill="';
    if (c.game === 'fate') {
      if (n === 0) return s + gem + '#f59e0b" stroke="' + INK + '" stroke-width="9"/>' + path('M168,116 Q184,94 210,92', '#fff', 10) + '</g>';
      if (n === 1) return s + gem + '#fef3c7" stroke="#cbd5e1" stroke-width="6"/>' + path('M140,76 L270,206 M270,76 L140,206', RED, 16) + '</g>';
      return s + gem + '#fde68a" stroke="' + INK + '" stroke-width="9"/>' + path('M170,212 V244 M206,214 V256 M240,208 V238', '#f59e0b', 14) + '</g>';
    }
    if (n === 0) return s + gem + '#f59e0b" stroke="' + INK + '" stroke-width="9"/>' + path('M166,142 L194,172 L248,108', GREEN, 16) + '</g>';
    if (n === 1) return s + gem + '#fde68a" stroke="' + INK + '" stroke-width="9"/>' + path('M168,150 H244', ORANGE, 16) + '</g>';
    return s + gem + '#e2e8f0" stroke="' + INK + '" stroke-width="9"/>' + path('M170,108 L240,178 M240,108 L170,178', RED, 16) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-amber-w', '.c12hp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12hp .wk-seg{flex-wrap:wrap}.c12hp .wk-seg button{min-height:46px;min-width:48px}.c12hp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12hp'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, STONES: STONES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-amber/resin-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
