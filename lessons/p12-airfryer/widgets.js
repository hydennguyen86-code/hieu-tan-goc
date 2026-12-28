/* Widget for p12-airfryer: (1) how heat travels; (2) what makes food crisp.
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
  /** heat game: k = 0 convection, 1 conduction, 2 radiation. crisp game: w = 0 crisper, 1 softer, 2 dangerous. */
  function found(c) { return c.game === 'heat' ? c.k : c.w; }
  var WAYS = [q('Đối lưu', 'Convection'), q('Dẫn nhiệt', 'Conduction'), q('Bức xạ', 'Radiation')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'heat', k: k, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var HEATS = [
    g1('a1', 0, 0, 'Quạt thổi gió nóng quanh cánh gà', 'A fan blowing hot air round a chicken wing', q('Dòng khí chuyển động mang nhiệt theo.', 'The moving air carries heat along.')),
    g1('a2', 2, 2, 'Nắng làm ấm khuôn mặt', 'Sunshine warming your face', q('Nhiệt đi xuyên khoảng không vũ trụ tới con.', 'The heat crosses empty space to reach you.')),
    g1('a3', 2, 2, 'Than hồng làm nóng má khi con đứng bên cạnh', 'Glowing coals warming your cheek from the side', q('Khí nóng bay lên trên, còn tia hồng ngoại đi thẳng tới má.', 'Hot air goes up; infrared comes straight to your cheek.')),
    g1('a4', 1, 1, 'Cái muỗng kim loại để trong tô canh nóng', 'A metal spoon left in hot soup', q('Nhiệt truyền dọc cán muỗng, từ hạt này sang hạt kia.', 'Heat passes along the handle from particle to particle.')),
    g1('a5', 1, 1, 'Quả trứng áp sát mặt chảo', 'An egg pressed against the pan', q('Hai vật chạm nhau nên nhiệt truyền thẳng qua.', 'They touch, so heat passes straight across.')),
    g1('a6', 0, 0, 'Nước trong nồi cuộn lên rồi chìm xuống', 'Water in a pot rolling up and sinking', q('Nước nóng nổi lên, nước nguội xuống thay.', 'Hot water rises and cooler water takes its place.'))
  ];
  var MEANS = [q('Giòn hơn', 'Crisper'), q('Mềm, ỉu hơn', 'Softer'), q('Nguy hiểm, đừng làm', 'Dangerous, do not')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'crisp', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var TIPS = [
    g2('b1', 2, 2, 'Kê nồi sát tường, bịt lỗ thoát khí', 'Pushing the fryer to the wall and blocking its vent', q('Hơi nóng không thoát được, nồi quá nhiệt.', 'Hot air cannot escape and it overheats.')),
    g2('b2', 0, 0, 'Lau khoai thật khô trước khi cho vào', 'Drying the potatoes well before they go in', q('Bớt nước thì mặt ngoài mau nóng hơn.', 'Less water lets the surface heat sooner.')),
    g2('b3', 0, 0, 'Trải khoai một lớp thưa', 'Spreading the chips in one loose layer', q('Miếng nào cũng có gió chạm tới.', 'The air reaches every piece.')),
    g2('b4', 1, 1, 'Phun nước lên khoai liên tục', 'Spraying the chips with water again and again', q('Nhiệt phải lo làm bay nước, mặt không kịp khô.', 'The heat is spent on the water and the surface never dries.')),
    g2('b5', 1, 1, 'Cất bánh mì giòn còn nóng vào hộp kín', 'Shutting hot crusty bread in a tight box', q('Hơi nước đọng lại, vỏ bánh hút vào.', 'Steam gathers and the crust soaks it up.')),
    g2('b6', 2, 2, 'Lót giấy rồi bật nồi khi chưa có đồ ăn', 'Lining with paper and switching on while empty', q('Gió cuốn giấy lên dây đốt, giấy cháy.', 'The wind lifts the paper onto the heater and it burns.'))
  ];
  var GAMES = [
    { id: 'heat', task: 'p12af-t1', name: q('Nhiệt đi đường nào', 'How does the heat travel'), rule: q('Ở đây nhiệt truyền chủ yếu bằng cách nào?', 'How does the heat mostly travel here?'), cases: HEATS },
    { id: 'crisp', task: 'p12af-t2', name: q('Giòn hay ỉu', 'Crisp or soft'), rule: q('Làm vậy thì ra sao?', 'What does this lead to?'), cases: TIPS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fff7ed"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'heat') {
      if (n === 0) return s + path('M130,206 V86 Q130,56 164,56 H236 Q270,56 270,86 V186', RED, 13) + path('M246,166 L270,192 L294,166', RED, 13) + path('M178,206 H222', INK, 9) + '</g>';
      if (n === 1) return s + '<rect x="80" y="112" width="240" height="50" rx="6" fill="#cbd5e1" stroke="' + INK + '" stroke-width="7"/><rect x="83" y="115" width="80" height="44" fill="' + RED + '"/><rect x="163" y="115" width="70" height="44" fill="' + ORANGE + '"/>' + path('M110,204 H282 M260,184 L284,204 L260,224', INK, 9) + '</g>';
      return s + '<circle cx="110" cy="137" r="42" fill="#facc15" stroke="' + INK + '" stroke-width="7"/>' + path('M176,97 Q194,77 212,97 Q230,117 248,97 Q266,77 284,97 M176,137 Q194,117 212,137 Q230,157 248,137 Q266,117 284,137 M176,177 Q194,157 212,177 Q230,197 248,177 Q266,157 284,177', RED, 9) + '</g>';
    }
    if (n === 0) return s + '<rect x="96" y="96" width="208" height="84" rx="6" fill="#f59e0b" stroke="#7c2d12" stroke-width="16"/>' + path('M150,70 L138,46 M200,66 V40 M250,70 L262,46', ORANGE, 9) + '</g>';
    if (n === 1) return s + '<path d="M96,176 Q104,92 200,132 Q296,92 304,176 Q200,216 96,176 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="7"/>' + path('M150,84 Q138,66 150,48 M200,96 Q188,76 200,56 M250,84 Q238,66 250,48', BLUE, 8) + '</g>';
    return s + '<path d="M200,54 L306,214 H94 Z" fill="#fde047" stroke="' + INK + '" stroke-width="9"/>' + big(200, 196, '!', INK, 92) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-airfryer-w', '.p12af .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12af .wk-seg{flex-wrap:wrap}.p12af .wk-seg button{min-height:46px;min-width:48px}.p12af .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12af'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, HEATS: HEATS, TIPS: TIPS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-airfryer/wind-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
