/* Widget for b10-chemosynthesis: (1) where a living thing gets its energy; (2) what a food-maker lets out.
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
  /** energy game: e = where the energy comes from (sun, chem = inorganic substances, food). waste game: d = what gives up electrons (H2O, H2S or N), which fixes what is let out. */
  function source(c) { return c.e === 'sun' ? 0 : c.e === 'chem' ? 1 : 2; }
  function waste(c) { return c.d === 'H2O' ? 0 : c.d === 'H2S' ? 1 : 2; }
  function found(c) { return c.game === 'source' ? source(c) : waste(c); }
  var FROM = [q('Ánh sáng', 'Light'), q('Chất vô cơ', 'Inorganic substances'), q('Đồ ăn có sẵn', 'Ready-made food')];
  function g1(id, e0, answer, vi, e, why) { return { id: id, game: 'source', e: e0, opts: FROM, answer: answer, ask: q(vi, e), why: why }; }
  var LIVES = [
    g1('a1', 'sun', 0, 'Rong trong ao', 'Waterweed in a pond', q('Rong cũng xanh và cũng cần nắng như cây trên bờ.', 'It is green and needs sun, like plants on land.')),
    g1('a2', 'food', 2, 'Nấm rơm trên đống rơm mục', 'Straw mushrooms on rotting straw', q('Nấm ăn chất có sẵn trong rơm.', 'The fungus eats what the straw already holds.')),
    g1('a3', 'food', 2, 'Vi khuẩn trong hũ sữa chua', 'Bacteria in a pot of yoghurt', q('Chúng ăn đường của sữa.', 'They eat the sugar in milk.')),
    g1('a4', 'chem', 1, 'Vi khuẩn ở khe nứt đáy biển tối, có H₂S phun lên', 'Bacteria at a dark seabed crack where H₂S spurts out', q('H₂S gặp oxygen thì nhả năng lượng.', 'H₂S meeting oxygen releases energy.')),
    g1('a5', 'chem', 1, 'Vi khuẩn trong đất, đổi ammonia thành nitrite', 'Soil bacteria turning ammonia into nitrite', q('Chính việc đổi ấy cho chúng năng lượng.', 'That very change gives them energy.')),
    g1('a6', 'sun', 0, 'Vi khuẩn lam làm nước hồ xanh lè', 'Blue-green bacteria that tint a lake', q('Chúng có chất diệp lục.', 'They contain chlorophyll.'))
  ];
  var OUT = [q('Khí oxygen', 'Oxygen gas'), q('Lưu huỳnh', 'Sulfur'), q('Nitrite hoặc nitrate', 'Nitrite or nitrate')];
  function g2(id, d, answer, vi, e, why) { return { id: id, game: 'waste', d: d, opts: OUT, answer: answer, ask: q(vi, e), why: why }; }
  var MAKERS = [
    g2('b1', 'N', 2, 'Vi khuẩn trong bông lọc, gặp ammonia', 'Bacteria in a filter pad, meeting ammonia', q('N giữ lại, chỉ khoác thêm O.', 'The N stays and just picks up O.')),
    g2('b2', 'H2O', 0, 'Rong đuôi chó dưới nắng, lấy electron của nước', 'Hornwort in sunlight, taking electrons from water', q('Nước mất electron thì O tách ra.', 'When water loses electrons, its O comes free.')),
    g2('b3', 'H2O', 0, 'Tảo xoắn ngoài ao, cũng dùng nước', 'Pond algae, using water as well', q('Bọt li ti quanh tảo là nó đó.', 'That is what the tiny bubbles are.')),
    g2('b4', 'H2S', 1, 'Vi khuẩn tía trong đầm, có nắng và H₂S', 'Purple bacteria in a marsh, with sun and H₂S', q('Không dùng nước thì không có oxygen.', 'No water used, so no oxygen made.')),
    g2('b5', 'H2S', 1, 'Vi khuẩn lục ở đáy hồ yên, có H₂S và chút nắng', 'Green sulfur bacteria deep in a still lake, with H₂S and dim light', q('S trong H₂S bị bỏ lại thành hạt.', 'The S of H₂S is left behind as grains.')),
    g2('b6', 'N', 2, 'Vi khuẩn trong đất ruộng thoáng, gặp nitrite', 'Bacteria in airy soil, meeting nitrite', q('Thêm một O nữa là xong.', 'One more O and the job is done.'))
  ];
  var GAMES = [
    { id: 'source', task: 'b10hv-t1', name: q('Năng lượng từ đâu', 'Where the energy is from'), rule: q('Sinh vật này lấy năng lượng để sống từ đâu?', 'Where does this living thing get its energy?'), cases: LIVES },
    { id: 'waste', task: 'b10hv-t2', name: q('Thải ra gì', 'What is let out'), rule: q('Làm việc xong, chúng thả ra chất gì?', 'When the work is done, what do they let out?'), cases: MAKERS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, k, c, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (w || 5) + '"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'source') {
      if (n === 0) return s + dot(200, 137, 46, '#fde047') + path('M200,72 V52 M200,202 V222 M135,137 H115 M265,137 H285 M154,91 L140,77 M246,183 L260,197 M246,91 L260,77 M154,183 L140,197', ORANGE, 8) + '</g>';
      if (n === 1) return s + dot(172, 128, 40, '#fde047') + dot(228, 160, 24, '#e2e8f0') + dot(136, 170, 20, '#e2e8f0') + '</g>';
      return s + '<path d="M110,130 H290 Q282,206 200,206 Q118,206 110,130 Z" fill="#fb923c" stroke="' + INK + '" stroke-width="6"/>' + path('M160,110 Q150,96 160,82 M200,110 Q190,96 200,82 M240,110 Q230,96 240,82', INK, 6) + '</g>';
    }
    if (n === 0) return s + dot(180, 137, 34, '#7dd3fc') + dot(232, 137, 34, '#7dd3fc') + '</g>';
    if (n === 1) return s + dot(160, 160, 24, '#fde047') + dot(210, 120, 24, '#fde047') + dot(250, 170, 24, '#fde047') + '</g>';
    return s + dot(200, 137, 32, '#60a5fa') + dot(148, 168, 24, '#f87171') + dot(252, 168, 24, '#f87171') + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-chemosynthesis-w', '.b10hv .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10hv .wk-seg{flex-wrap:wrap}.b10hv .wk-seg button{min-height:46px;min-width:48px}.b10hv .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10hv'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, LIVES: LIVES, MAKERS: MAKERS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-chemosynthesis/dark-kitchen', mount);
})(typeof window !== 'undefined' ? window : globalThis);
