/* Widget for p12-latent: (1) which formula fits; (2) which job takes more heat.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kJ|J|kg|°C|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** job game: warm, melt or boil. cost game: heat for the left job against the right one, in kJ. */
  var MELT = 334, BOIL = 2260, WARM = 4.2;
  function found(c) {
    if (c.game === 'job') return c.job === 'warm' ? 0 : c.job === 'melt' ? 1 : 2;
    var d = c.left - c.right; return Math.abs(d) < 1e-9 ? 1 : d > 0 ? 0 : 2;
  }
  var JOB = [q('Q = m·c·ΔT', 'Q = m·c·ΔT'), q('Q = λ·m', 'Q = λ·m'), q('Q = L·m', 'Q = L·m')];
  function job(id, kind, answer, ask, why) { return { id: id, game: 'job', job: kind, opts: JOB, answer: answer, ask: ask, why: why }; }
  var JOBS = [
    job('a1', 'warm', 0, q('Nước trong ấm nóng dần từ 30 °C lên 90 °C. Dùng công thức nào?', 'Kettle water warms from 30 °C to 90 °C. Which formula?'), q('Nhiệt kế đang chạy, chưa đổi thể.', 'The reading is moving; no change of state yet.')),
    job('a2', 'boil', 2, q('Nồi nước dùng đang sôi, mực nước cạn dần. Dùng công thức nào?', 'Broth is at the boil and its level is dropping. Which formula?'), q('Phần cạn đi đã thành hơi.', 'What is missing has become vapour.')),
    job('a3', 'boil', 2, q('Lau sàn xong, sàn khô dần và phòng mát hơn. Dùng công thức nào?', 'You mop the floor; it dries and the room feels cooler. Which formula?'), q('Nước lấy nhiệt của sàn và không khí để bay đi.', 'Water takes heat from floor and air to leave.')),
    job('a4', 'melt', 1, q('Cục đá 0 °C trong ly nước mía nhỏ dần. Dùng công thức nào?', 'A 0 °C ice cube in sugar-cane juice shrinks. Which formula?'), q('Nó lấy nhiệt của nước mía nên ly mát lạnh.', 'It takes heat from the juice, so the glass is chilled.')),
    job('a5', 'melt', 1, q('Thợ đúc chuông: đồng đã tới 1085 °C và đang chảy lỏng ra. Dùng công thức nào?', 'Bell casting: copper has reached 1085 °C and is turning liquid. Which formula?'), q('Lò vẫn cháy mà nhiệt độ đứng yên.', 'The furnace burns on, yet the temperature holds.')),
    job('a6', 'warm', 0, q('Khay đá lấy từ ngăn đông −18 °C, đang ấm lên tới 0 °C. Dùng công thức nào?', 'An ice tray from a −18 °C freezer is warming up to 0 °C. Which formula?'), q('Chưa có giọt nước nào chảy ra.', 'Not a drop of water has formed yet.'))
  ];
  var COST = [q('Việc thứ nhất', 'The first job'), q('Bằng nhau', 'The same'), q('Việc thứ hai', 'The second job')];
  function cost(id, left, right, answer, ask, why) { return { id: id, game: 'cost', left: left, right: right, opts: COST, answer: answer, ask: ask, why: why }; }
  var COSTS = [
    cost('b1', MELT, BOIL, 2, q('Việc thứ nhất: làm tan 1 kg đá 0 °C. Việc thứ hai: làm 1 kg nước đang sôi hoá hơi hết. Việc nào tốn nhiệt hơn?', 'First: melt 1 kg of ice at 0 °C. Second: boil away 1 kg of water at 100 °C. Which takes more heat?'), q('Gần bảy lần.', 'Nearly seven times as much.')),
    cost('b2', MELT, WARM * 50, 0, q('Việc thứ nhất: làm tan 1 kg đá 0 °C. Việc thứ hai: đun 1 kg nước từ 0 °C lên 50 °C. Việc nào tốn nhiệt hơn?', 'First: melt 1 kg of ice at 0 °C. Second: warm 1 kg of water from 0 °C to 50 °C. Which takes more heat?'), q('Đủ để đun chỗ nước đó tới gần 80 °C.', 'Enough to bring that water to nearly 80 °C.')),
    cost('b3', BOIL, WARM * 100, 0, q('Việc thứ nhất: làm 1 kg nước đang sôi hoá hơi hết. Việc thứ hai: đun 1 kg nước từ 0 °C lên 100 °C. Việc nào tốn nhiệt hơn?', 'First: boil away 1 kg of water at 100 °C. Second: warm 1 kg of water from 0 °C to 100 °C. Which takes more heat?'), q('Vì vậy nồi sôi rồi vẫn lâu mới cạn.', 'So a boiling pot takes long to run dry.')),
    cost('b4', MELT * 2, MELT * 2, 1, q('Việc thứ nhất: 2 kg đá 0 °C thu nhiệt để tan. Việc thứ hai: 2 kg nước 0 °C toả nhiệt để đông. Lượng nhiệt nào lớn hơn?', 'First: 2 kg of ice at 0 °C takes in heat to melt. Second: 2 kg of water at 0 °C gives out heat to freeze. Which amount is larger?'), q('Đi và về trên cùng một con đường.', 'It is the same road, there and back.')),
    cost('b5', BOIL, BOIL, 1, q('Việc thứ nhất: 1 kg nước sôi thu nhiệt thành hơi. Việc thứ hai: 1 kg hơi 100 °C toả nhiệt rồi đọng lại. Lượng nhiệt nào lớn hơn?', 'First: 1 kg of boiling water takes in heat to become steam. Second: 1 kg of steam at 100 °C gives out heat and condenses. Which amount is larger?'), q('Lấy vào bao nhiêu, trả lại bấy nhiêu.', 'What it took in, it gives back.')),
    cost('b6', 25, MELT, 2, q('Việc thứ nhất: làm chảy 1 kg chì đã tới điểm chảy, tốn 25 kJ. Việc thứ hai: làm tan 1 kg đá 0 °C. Việc nào tốn nhiệt hơn?', 'First: melt 1 kg of lead already at its melting point, costing 25 kJ. Second: melt 1 kg of ice at 0 °C. Which takes more heat?'), q('Nóng hơn chưa chắc tốn nhiệt hơn.', 'Hotter does not mean more heat to melt.'))
  ];
  var GAMES = [
    { id: 'job', task: 'p12lh-t1', name: q('Công thức nào', 'Which formula'), rule: q('Đang nóng lên: m·c·ΔT. Rắn thành lỏng: λ·m. Lỏng thành hơi: L·m.', 'Warming: m·c·ΔT. Solid to liquid: λ·m. Liquid to vapour: L·m.'), cases: JOBS },
    { id: 'cost', task: 'p12lh-t2', name: q('Việc nào tốn hơn', 'Which costs more'), rule: q('Với 1 kg nước: tan 334 kJ; hoá hơi 2260 kJ; nóng thêm mỗi độ 4,2 kJ.', 'For 1 kg of water: melting 334 kJ; boiling away 2260 kJ; each degree warmer 4.2 kJ.'), cases: COSTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function rect(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 158, '?', RED, 72);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'job') {
      s += path('M50,236 H360 M50,236 V34', INK, 5);
      return s + path('M60,220 L130,160', n === 0 ? RED : '#94a3b8', n === 0 ? 12 : 6) + path('M130,160 H200', n === 1 ? RED : '#94a3b8', n === 1 ? 12 : 6) + path('M200,160 L250,80', n === 0 ? RED : '#94a3b8', n === 0 ? 12 : 6) + path('M250,80 H350', n === 2 ? RED : '#94a3b8', n === 2 ? 12 : 6) + '</g>';
    }
    var top = Math.max(c.left, c.right), a = Math.max(10, 180 * c.left / top), b = Math.max(10, 180 * c.right / top);
    return s + rect(90, 236 - a, 80, a, '#60a5fa') + rect(230, 236 - b, 80, b, '#fb923c') + path('M60,238 H340', INK, 4) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-latent-w', '.p12lh .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12lh .wk-seg{flex-wrap:wrap}.p12lh .wk-seg button{min-height:46px;min-width:48px}.p12lh .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12lh'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, JOBS: JOBS, COSTS: COSTS, MELT: MELT, BOIL: BOIL, WARM: WARM, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-latent/latent-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
