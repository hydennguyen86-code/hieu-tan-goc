/* Widget for c10-cloudseed: (1) whether a drop freezes and why; (2) whether a sky suits silver iodide.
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
  /** freeze game: f = 0 a ready-made pattern, 1 sheer cold, 2 still liquid. seed game: s = 0 worth trying, 1 no cloud, 2 a cloud that does not suit. */
  function found(c) { return c.game === 'freeze' ? c.f : c.s; }
  var FREEZE = [q('Đông nhờ có khuôn', 'Freezes on a pattern'), q('Đông vì quá lạnh', 'Freezes from sheer cold'), q('Vẫn còn lỏng', 'Still liquid')];
  function g1(id, f, answer, vi, e, why) { return { id: id, game: 'freeze', f: f, opts: FREEZE, answer: answer, ask: q(vi, e), why: why }; }
  var DROPS = [
    g1('a1', 0, 0, 'Giọt mây −10 °C chạm hạt bạc iodide', 'A −10 °C cloud drop touching silver iodide', q('Tinh thể ấy có dáng rất giống nước đá.', 'That crystal is shaped much like ice.')),
    g1('a2', 2, 2, 'Giọt nước tinh khiết −8 °C, không có hạt bụi nào', 'A pure −8 °C drop with no dust at all', q('Lạnh rồi mà chưa có chỗ bắt đầu.', 'Cold enough, but with nowhere to start.')),
    g1('a3', 2, 2, 'Nước biển ở đúng 0 °C', 'Sea water at exactly 0 °C', q('Muối kéo điểm đông xuống gần −2 °C.', 'Salt pulls its freezing point down to about −2 °C.')),
    g1('a4', 1, 1, 'Giọt mây sát viên đá khô −78 °C đang rơi', 'A drop beside a falling −78 °C dry ice pellet', q('Khí quanh viên đá khô lạnh tới mức nước tự đông.', 'Air by the pellet is so cold that water freezes by itself.')),
    g1('a5', 1, 1, 'Giọt mây bị gió cuốn lên chỗ −40 °C', 'A cloud drop swept up to −40 °C', q('Tới mức này thì sạch mấy cũng đông.', 'At this point even the cleanest drop freezes.')),
    g1('a6', 0, 0, 'Sương trên lá có vi khuẩn mang protein giống băng', 'Dew on a leaf with bacteria whose protein mimics ice', q('Máy làm tuyết nhân tạo cũng dùng protein này.', 'Snow machines use this protein too.'))
  ];
  var SEED = [q('Đáng thử rắc bạc iodide', 'Worth trying silver iodide'), q('Không có mây để rắc', 'No cloud to seed'), q('Có mây mà không hợp', 'A cloud, but the wrong kind')];
  function g2(id, s, answer, vi, e, why) { return { id: id, game: 'seed', s: s, opts: SEED, answer: answer, ask: q(vi, e), why: why }; }
  var SKIES = [
    g2('b1', 2, 2, 'Mây thấp, chỗ lạnh nhất là +12 °C', 'A low cloud whose coldest part is +12 °C', q('Ấm vậy thì có khuôn băng cũng vô ích.', 'That warm, an ice pattern is no use.')),
    g2('b2', 0, 0, 'Mây dày −12 °C, nhiều giọt còn lỏng', 'A thick −12 °C cloud full of liquid drops', q('Lạnh đủ, nước đủ, chỉ thiếu mầm.', 'Cold enough, wet enough, just short of seeds.')),
    g2('b3', 0, 0, 'Mây mùa đông vắt qua núi, −9 °C, còn lỏng', 'Winter cloud over a ridge, −9 °C, still liquid', q('Tuyết thêm trên núi là nước cho mùa khô.', 'Extra mountain snow is water for the dry season.')),
    g2('b4', 1, 1, 'Trời xanh ngắt, đồng nứt nẻ', 'A clear blue sky over cracked fields', q('Hạt rắc xuống chỉ bay theo gió.', 'The grains would just blow away.')),
    g2('b5', 1, 1, 'Trưa sa mạc, nắng gắt, không một gợn trắng', 'Desert noon, fierce sun, not a wisp of white', q('Không có giọt nước nào để mà đông.', 'There is not a drop up there to freeze.')),
    g2('b6', 2, 2, 'Mây tơ trên cao, −50 °C, toàn tinh thể băng', 'High wispy cloud, −50 °C, all ice crystals', q('Mọi thứ đã đông sẵn, thêm mầm để làm gì?', 'It is all frozen already, so why add seeds?'))
  ];
  var GAMES = [
    { id: 'freeze', task: 'c10cs-t1', name: q('Đông hay chưa', 'Frozen or not'), rule: q('Nước ở đây thế nào?', 'What is this water doing?'), cases: DROPS },
    { id: 'seed', task: 'c10cs-t2', name: q('Trời này rắc được không', 'Is this sky any good'), rule: q('Mang bạc iodide lên đây có ích không?', 'Is it any use to bring silver iodide here?'), cases: SKIES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function flake(x, y, r) { var a = Math.round(r * 0.87), b = Math.round(r / 2); return path('M' + x + ',' + (y - r) + ' V' + (y + r) + ' M' + (x - a) + ',' + (y - b) + ' L' + (x + a) + ',' + (y + b) + ' M' + (x - a) + ',' + (y + b) + ' L' + (x + a) + ',' + (y - b), BLUE, 12); }
  function cloud(fill) { return '<path d="M96,176 Q56,176 60,138 Q64,106 104,108 Q118,58 178,64 Q220,34 262,72 Q316,66 322,112 Q352,124 342,152 Q334,176 300,176 Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="9"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'freeze') {
      if (n === 2) return s + '<path d="M200,44 Q270,140 262,176 Q250,234 200,234 Q150,234 138,176 Q130,140 200,44 Z" fill="#7dd3fc" stroke="' + INK + '" stroke-width="9"/></g>';
      if (n === 0) return s + flake(200, 138, 98) + '<rect x="178" y="116" width="44" height="44" fill="#facc15" stroke="' + INK + '" stroke-width="7"/></g>';
      return s + flake(160, 138, 92) + '<rect x="296" y="48" width="34" height="180" rx="17" fill="#fff" stroke="' + INK + '" stroke-width="8"/><rect x="306" y="190" width="14" height="28" fill="' + BLUE + '"/></g>';
    }
    if (n === 1) return s + '<circle cx="200" cy="138" r="60" fill="#fde68a" stroke="' + INK + '" stroke-width="8"/>' + path('M200,30 V58 M200,218 V246 M92,138 H120 M280,138 H308', ORANGE, 12) + '</g>';
    if (n === 2) return s + cloud('#e2e8f0') + path('M172,196 L228,248 M228,196 L172,248', RED, 13) + '</g>';
    return s + cloud('#bae6fd') + path('M130,200 V244 M200,200 V244 M270,200 V244', BLUE, 13) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c10-cloudseed-w', '.c10cs .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c10cs .wk-seg{flex-wrap:wrap}.c10cs .wk-seg button{min-height:46px;min-width:48px}.c10cs .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c10cs'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, DROPS: DROPS, SKIES: SKIES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c10-cloudseed/cloud-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
