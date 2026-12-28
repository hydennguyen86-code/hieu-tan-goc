/* Widget for p12-geyser: (1) what moves the boiling point; (2) what a hot vent becomes.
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
  /** boil game: k = 0 boiling point rises, 1 falls, 2 stays. vent game: w = 0 erupts in bursts, 1 calm hot pool, 2 steam alone. */
  function found(c) { return c.game === 'boil' ? c.k : c.w; }
  var POINTS = [q('Cao lên', 'Goes up'), q('Thấp xuống', 'Goes down'), q('Không đổi', 'Stays the same')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'boil', k: k, opts: POINTS, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Đưa nước xuống đáy một cái giếng rất sâu', 'Take the water to the bottom of a very deep well', q('Cột nước bên trên đè xuống.', 'The water above presses down.')),
    g1('a2', 2, 2, 'Vặn lửa to gấp đôi', 'Turn the flame up to twice the size', q('Nước sôi dữ hơn, nhiệt độ sôi vẫn vậy.', 'It boils more fiercely at the same temperature.')),
    g1('a3', 2, 2, 'Đổi nồi nhôm sang nồi đất', 'Swap the metal pot for a clay one', q('Chất làm nồi không ép lên nước.', 'What the pot is made of does not press on the water.')),
    g1('a4', 1, 1, 'Nấu nước trên đỉnh Fansipan', 'Boil water on the top of Mount Fansipan', q('Không khí trên cao đè nhẹ hơn.', 'Air presses less up there.')),
    g1('a5', 1, 1, 'Hút bớt không khí trong bình kín', 'Pump some air out of a sealed flask', q('Bớt lực ép thì bọt hơi dễ nở ra.', 'With less pressing, steam bubbles grow easily.')),
    g1('a6', 0, 0, 'Đậy kín nồi áp suất', 'Lock the lid of a pressure cooker', q('Hơi bị nhốt đè ngược lên nước.', 'The trapped steam presses back on the water.'))
  ];
  var VENTS = [q('Phun từng đợt', 'Erupts in bursts'), q('Thành hồ nước nóng', 'Becomes a hot pool'), q('Chỉ xì hơi', 'Just hisses steam')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'vent', w: w, opts: VENTS, answer: answer, ask: q(vi, e), why: why }; }
  var PLACES = [
    g2('b1', 2, 2, 'Đá rất nóng mà nước ngầm rất ít', 'Very hot rock, very little groundwater', q('Nước hoá hơi hết trước khi lên tới miệng.', 'All the water turns to steam on the way up.')),
    g2('b2', 0, 0, 'Đủ nước, đá nóng, ống thắt lại gần miệng', 'Plenty of water, hot rock, a pipe pinched near the top', q('Hơi bị kẹt rồi bung ra một lượt.', 'Steam is trapped and then breaks out all at once.')),
    g2('b3', 0, 0, 'Động đất nối một ống hẹp với nguồn nước sâu, nóng', 'An earthquake links a narrow pipe to deep hot water', q('Có đủ ba thứ: nhiệt, nước, ống hẹp.', 'All three are there: heat, water, a narrow pipe.')),
    g2('b4', 1, 1, 'Ống rộng, thông suốt từ dưới lên', 'A wide pipe, open all the way up', q('Nước nóng lên tới mặt rồi toả nhiệt êm ả.', 'Hot water rises and gives off its heat quietly.')),
    g2('b5', 1, 1, 'Đá phía dưới chỉ ấm vừa', 'The rock below is just mildly warm', q('Không đủ nóng để nước sôi dưới sâu.', 'Not hot enough for water to boil down there.')),
    g2('b6', 2, 2, 'Hạn lâu ngày, nước ngầm tụt sâu, đá vẫn nóng', 'A long drought: groundwater sinks, the rock stays hot', q('Bớt nước thì còn lại hơi.', 'Less water leaves mostly steam.'))
  ];
  var GAMES = [
    { id: 'boil', task: 'p12gy-t1', name: q('Điểm sôi đi đâu', 'Where does boiling go'), rule: q('Nhiệt độ sôi của nước ra sao?', 'What happens to the boiling point?'), cases: THINGS },
    { id: 'vent', task: 'p12gy-t2', name: q('Cái lỗ trên mặt đất', 'A hole in the ground'), rule: q('Chỗ ấy sẽ thành gì?', 'What will that place become?'), cases: PLACES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#ecfeff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'boil') {
      var h = [120, 40, 80][n];
      s += '<rect x="130" y="34" width="40" height="176" rx="20" fill="#fff" stroke="' + INK + '" stroke-width="8"/><circle cx="150" cy="220" r="32" fill="#ef4444" stroke="' + INK + '" stroke-width="8"/><rect x="142" y="' + (200 - h) + '" width="16" height="' + (h + 8) + '" fill="#ef4444"/>';
      if (n === 0) return s + path('M260,200 V70 M226,106 L260,68 L294,106', RED, 16) + '</g>';
      if (n === 1) return s + path('M260,70 V200 M226,164 L260,202 L294,164', BLUE, 16) + '</g>';
      return s + path('M222,120 H300 M222,152 H300', INK, 14) + '</g>';
    }
    s += '<path d="M0,190 H150 L176,170 H224 L250,190 H400 V274 H0 Z" fill="#d6a55c" stroke="' + INK + '" stroke-width="7"/>';
    if (n === 0) return s + path('M200,176 V40 M182,176 Q180,90 140,58 M218,176 Q220,90 260,58', '#38bdf8', 16) + '</g>';
    if (n === 1) return s + '<ellipse cx="200" cy="172" rx="96" ry="22" fill="#38bdf8" stroke="' + INK + '" stroke-width="7"/>' + path('M160,130 Q146,112 160,94 M200,130 Q186,112 200,94 M240,130 Q226,112 240,94', '#94a3b8', 8) + '</g>';
    return s + path('M186,160 Q160,120 190,86 Q214,58 190,30 M214,160 Q240,120 216,86 Q196,58 220,30', '#94a3b8', 12) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-geyser-w', '.p12gy .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12gy .wk-seg{flex-wrap:wrap}.p12gy .wk-seg button{min-height:46px;min-width:48px}.p12gy .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12gy'), redraw = [];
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
  KL.registerWidget('p12-geyser/vent-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
