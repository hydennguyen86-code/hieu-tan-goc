/* Widget for c12-cottoncandy: (1) how sugar molecules are arranged; (2) what becomes of cotton candy.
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
  /** order game: k = 0 crystal, 1 disordered solid, 2 dissolved. fate game: w = 0 stays fluffy, 1 collapses sticky, 2 burns brown. */
  function found(c) { return c.game === 'order' ? c.k : c.w; }
  var ORDERS = [q('Xếp hàng ngay ngắn', 'In neat rows'), q('Rắn nhưng lộn xộn', 'Solid but jumbled'), q('Tan, bơi trong nước', 'Dissolved, adrift in water')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'order', k: k, opts: ORDERS, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Hạt đường cát trắng', 'Grains of white sugar', q('Mỗi hạt có mặt phẳng, cạnh thẳng.', 'Each grain has flat faces and straight edges.')),
    g1('a2', 2, 2, 'Đường trong ly trà đã khuấy', 'Sugar in a stirred glass of tea', q('Nước tách từng phân tử ra.', 'Water pulls the molecules apart.')),
    g1('a3', 2, 2, 'Đường trong ly nước mía', 'Sugar in a glass of cane juice', q('Chưa cô đặc nên chưa thành hạt.', 'It is not thick enough to form grains.')),
    g1('a4', 1, 1, 'Cây kẹo mút trong suốt', 'A clear lollipop', q('Nguội nhanh nên không kịp xếp.', 'It cooled too fast to line up.')),
    g1('a5', 1, 1, 'Ô cửa kính', 'A window pane', q('Thuỷ tinh cũng là chất rắn lộn xộn.', 'Glass is a jumbled solid too.')),
    g1('a6', 0, 0, 'Cục đường phèn', 'A lump of rock sugar', q('Tinh thể to vì lớn lên rất chậm.', 'Its crystals are big as they grew slowly.'))
  ];
  var FATES = [q('Vẫn bông xốp', 'Stays fluffy'), q('Xẹp, dính', 'Collapses, sticky'), q('Cháy nâu', 'Burns brown')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'fate', w: w, opts: FATES, answer: answer, ask: q(vi, e), why: why }; }
  var PLACES = [
    g2('b1', 2, 2, 'Đường kẹt lại lâu trong đầu máy nóng', 'Sugar stuck for long in the hot head', q('Nóng quá thì phân tử đường vỡ ra.', 'Too much heat breaks sugar molecules.')),
    g2('b2', 0, 0, 'Vừa làm xong, buộc kín trong bịch', 'Freshly made and tied up in a bag', q('Không khí ẩm không vào được.', 'Damp air cannot get in.')),
    g2('b3', 0, 0, 'Để trong hộp kín có gói chống ẩm', 'Kept in a sealed box with a drying packet', q('Khô thì giữ được lâu.', 'Kept dry, it lasts.')),
    g2('b4', 1, 1, 'Để ngoài hiên một chiều mưa', 'Left on the porch on a rainy afternoon', q('Hơi nước bám vào sợi đường.', 'Water vapour clings to the threads.')),
    g2('b5', 1, 1, 'Cầm bằng bàn tay ướt', 'Held in a wet hand', q('Chỗ chạm nước tan ngay.', 'It dissolves where water touches.')),
    g2('b6', 2, 2, 'Đưa lại gần ngọn lửa', 'Brought near a flame', q('Sợi mảnh nóng lên rất nhanh. Đừng thử!', 'Thin threads heat up very fast. Do not try it!'))
  ];
  var GAMES = [
    { id: 'order', task: 'c12kb-t1', name: q('Phân tử đứng thế nào', 'How do the molecules stand'), rule: q('Các phân tử ở đây đang thế nào?', 'How are the molecules here?'), cases: THINGS },
    { id: 'fate', task: 'c12kb-t2', name: q('Kẹo bông sẽ ra sao', 'What becomes of the floss'), rule: q('Chỗ đường này sẽ thế nào?', 'What will become of this sugar?'), cases: PLACES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fdf2f8"/>', n = found(c), i;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'order') {
      var spots = [
        [[110, 70], [170, 70], [230, 70], [290, 70], [110, 137], [170, 137], [230, 137], [290, 137], [110, 204], [170, 204], [230, 204], [290, 204]],
        [[104, 84], [152, 60], [206, 88], [262, 62], [300, 104], [128, 132], [180, 142], [240, 128], [286, 158], [110, 186], [168, 200], [226, 188]],
        [[96, 70], [220, 60], [310, 96], [150, 140], [260, 170], [100, 210], [200, 220], [316, 218]]
      ][n];
      if (n === 2) s += '<rect x="56" y="30" width="290" height="216" rx="14" fill="#bae6fd" stroke="' + INK + '" stroke-width="7"/>';
      for (i = 0; i < spots.length; i++) s += '<circle cx="' + spots[i][0] + '" cy="' + spots[i][1] + '" r="21" fill="#f9a8d4" stroke="' + INK + '" stroke-width="6"/>';
      return s + '</g>';
    }
    s += path('M200,170 V256', '#92400e', 12);
    if (n === 0) return s + '<circle cx="150" cy="120" r="52" fill="#f9a8d4"/><circle cx="250" cy="120" r="52" fill="#f9a8d4"/><circle cx="200" cy="84" r="56" fill="#f9a8d4"/><circle cx="200" cy="140" r="52" fill="#f9a8d4"/></g>';
    if (n === 1) return s + '<ellipse cx="200" cy="170" rx="58" ry="26" fill="#db2777" stroke="' + INK + '" stroke-width="6"/>' + path('M160,190 V220 M238,190 V212', '#db2777', 10) + '</g>';
    return s + '<circle cx="200" cy="130" r="56" fill="#78350f" stroke="' + INK + '" stroke-width="7"/>' + path('M160,56 Q144,40 160,24 M200,56 Q184,40 200,24 M240,56 Q224,40 240,24', '#94a3b8', 8) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-cottoncandy-w', '.c12kb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12kb .wk-seg{flex-wrap:wrap}.c12kb .wk-seg button{min-height:46px;min-width:48px}.c12kb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12kb'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, PLACES: PLACES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-cottoncandy/floss-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
