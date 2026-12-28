/* Widget for c12-jelly: (1) will this dessert set; (2) protein, long sugar chain or neither.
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
  /** setting game: k = 0 sets, 1 stays runny, 2 was set and melts. kind game: w = 0 protein, 1 polysaccharide, 2 neither. */
  function found(c) { return c.game === 'set' ? c.k : c.w; }
  var WAYS = [q('Đông lại', 'Sets'), q('Vẫn lỏng', 'Stays runny'), q('Đang đông thì chảy', 'Was set, now melts')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'set', k: k, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Nồi rau câu vừa sôi, để nguội trên bếp', 'A pot of agar, just boiled, left to cool', q('Rau câu đông được ở ngoài tủ lạnh.', 'Agar sets even outside the fridge.')),
    g1('a2', 2, 2, 'Đĩa thạch gelatin bỏ quên ngoài nắng trưa', 'A gelatin dessert forgotten in the noon sun', q('Gelatin không chịu được nóng.', 'Gelatin cannot take the heat.')),
    g1('a3', 2, 2, 'Viên thạch gelatin thả vào ly trà nóng', 'A gelatin cube dropped into hot tea', q('Trà nóng gỡ rối các chuỗi.', 'Hot tea untangles the chains.')),
    g1('a4', 1, 1, 'Gelatin trộn kiwi tươi xay, để tủ lạnh', 'Gelatin with raw kiwi purée, in the fridge', q('Kiwi có enzyme cắt protein.', 'Kiwi has a protein-cutting enzyme.')),
    g1('a5', 1, 1, 'Gelatin trộn đu đủ sống bào, để tủ lạnh', 'Gelatin with raw green papaya, in the fridge', q('Mủ đu đủ dùng để làm mềm thịt.', 'Papaya sap is used to soften meat.')),
    g1('a6', 0, 0, 'Gelatin trộn dâu tây cắt lát, để tủ lạnh', 'Gelatin with sliced strawberry, in the fridge', q('Dâu tây gần như không cắt gelatin.', 'Strawberry hardly cuts gelatin.'))
  ];
  var KINDS = [q('Protein', 'Protein'), q('Chuỗi đường dài', 'Long sugar chain'), q('Không phải hai loại đó', 'Neither of these')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'kind', w: w, opts: KINDS, answer: answer, ask: q(vi, e), why: why }; }
  var STUFF = [
    g2('b1', 2, 2, 'Muối ăn', 'Table salt', q('Chỉ có ion, không có chuỗi nào.', 'Just ions, with no chains.')),
    g2('b2', 0, 0, 'Gelatin nấu từ da và xương', 'Gelatin cooked from skin and bone', q('Từ collagen của động vật.', 'It comes from animal collagen.')),
    g2('b3', 0, 0, 'Enzyme trong mủ đu đủ', 'The enzyme in papaya sap', q('Hầu hết enzyme là protein.', 'Nearly all enzymes are proteins.')),
    g2('b4', 1, 1, 'Agar nấu từ rong biển đỏ', 'Agar cooked from red seaweed', q('Làm từ các gốc đường galactose.', 'It is built of galactose units.')),
    g2('b5', 1, 1, 'Tinh bột trong hạt gạo', 'Starch in a grain of rice', q('Làm từ các gốc glucose.', 'It is built of glucose units.')),
    g2('b6', 2, 2, 'Dầu ăn', 'Cooking oil', q('Là chất béo, phân tử ngắn hơn nhiều.', 'It is a fat, with far shorter molecules.'))
  ];
  var GAMES = [
    { id: 'set', task: 'c12jl-t1', name: q('Đông hay không', 'Will it set'), rule: q('Món này rồi sẽ ra sao?', 'What becomes of it?'), cases: THINGS },
    { id: 'kind', task: 'c12jl-t2', name: q('Nó là chất gì', 'What is it made of'), rule: q('Chất này thuộc loại nào?', 'Which kind of substance is it?'), cases: STUFF }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fff7ed"/>', n = found(c), i;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'set') {
      if (n === 0) return s + '<path d="M130,206 L148,92 H252 L270,206 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="8"/>' + path('M96,216 H304', INK, 10) + '</g>';
      if (n === 1) return s + '<path d="M128,132 H272 V214 H128 Z" fill="#fca5a5"/>' + path('M128,70 V214 H272 V70', INK, 10) + path('M134,132 Q152,120 170,132 Q188,144 206,132 Q224,120 242,132 Q256,140 266,132', INK, 5) + '</g>';
      return s + '<path d="M84,206 Q92,176 136,172 Q160,122 204,124 Q246,128 262,172 Q308,178 316,206 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="8"/>' + path('M64,216 H336', INK, 10) + '</g>';
    }
    if (n === 0) {
      s += path('M76,136 Q108,76 140,136 Q172,196 204,136 Q236,76 268,136 Q300,196 326,136', BLUE, 9);
      for (i = 0; i < 5; i++) s += '<circle cx="' + [76, 140, 204, 268, 326][i] + '" cy="136" r="17" fill="' + [ORANGE, GREEN, RED, ORANGE, GREEN][i] + '" stroke="' + INK + '" stroke-width="5"/>';
      return s + '</g>';
    }
    if (n === 1) {
      s += path('M70,137 H330', INK, 8);
      for (i = 0; i < 4; i++) s += '<path d="M' + (74 + i * 70) + ',137 L' + (86 + i * 70) + ',112 H' + (112 + i * 70) + ' L' + (124 + i * 70) + ',137 L' + (112 + i * 70) + ',162 H' + (86 + i * 70) + ' Z" fill="#fde68a" stroke="' + INK + '" stroke-width="6"/>';
      return s + '</g>';
    }
    return s + path('M146,82 L254,192 M254,82 L146,192', RED, 18) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-jelly-w', '.c12jl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12jl .wk-seg{flex-wrap:wrap}.c12jl .wk-seg button{min-height:46px;min-width:48px}.c12jl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12jl'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, STUFF: STUFF, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-jelly/set-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
