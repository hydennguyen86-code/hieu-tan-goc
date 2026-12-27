/* Widget for p12-internal: (1) work, heat or both; (2) sign of the change in internal energy.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kJ|J|°C|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** way game: does the body receive work, heat or both. sum game: change of internal energy = heat taken in + work done on it. */
  function found(c) {
    if (c.game === 'way') return c.work && c.heat ? 2 : c.work ? 0 : 1;
    var d = c.q + c.a; return d > 0 ? 0 : d === 0 ? 1 : 2;
  }
  var WAY = [q('Nhận công', 'Work done on it'), q('Nhận nhiệt', 'Heat taken in'), q('Cả hai', 'Both')];
  function way(id, work, heat, answer, ask, why) { return { id: id, game: 'way', work: work, heat: heat, opts: WAY, answer: answer, ask: ask, why: why }; }
  var WAYS = [
    way('a1', true, false, 0, q('Ba mài dao trên đá, lưỡi dao nóng ran. Nội năng của dao tăng nhờ đâu?', 'Dad grinds a knife on a stone and the blade gets hot. What raised its internal energy?'), q('Không có vật nào nóng hơn nó ở gần.', 'Nothing hotter than it is nearby.')),
    way('a2', true, true, 2, q('Hũ cát phơi giữa nắng, lại bị lắc liên hồi. Nội năng của cát tăng nhờ đâu?', 'A jar of sand lies in the sun and is also shaken nonstop. What raises the sand’s internal energy?'), q('Nắng truyền vào, tay cũng góp phần.', 'The sun adds some and so does the hand.')),
    way('a3', true, true, 2, q('Trong xi lanh, khí vừa bị pít-tông ép vừa được xăng cháy hun nóng. Nội năng tăng nhờ đâu?', 'In a cylinder the gas is squeezed by the piston while burning petrol heats it. What raises its internal energy?'), q('Hai nguồn cùng lúc nên nóng dữ dội.', 'Two sources at once make it fiercely hot.')),
    way('a4', false, true, 1, q('Muỗng inox để trong tô phở, cán muỗng nóng dần. Nội năng của muỗng tăng nhờ đâu?', 'A steel spoon sits in hot pho and its handle warms up. What raises its internal energy?'), q('Không ai đẩy hay cọ xát nó.', 'Nobody pushes or rubs it.')),
    way('a5', false, true, 1, q('Chai nước để trong xe hơi đậu giữa nắng, chiều thì ấm. Nội năng tăng nhờ đâu?', 'A water bottle in a car parked in the sun is warm by evening. What raised its internal energy?'), q('Xe đóng kín như một cái lồng kính.', 'A closed car acts like a glass box.')),
    way('a6', true, false, 0, q('Ấn thật nhanh cần bơm khi đã bịt vòi. Khí trong ống nóng lên nhờ đâu?', 'You push a pump handle very fast with the nozzle blocked. What heats the air inside?'), q('Nhanh quá nên nhiệt chưa kịp ra vào.', 'Too fast for heat to get in or out.'))
  ];
  var SUM = [q('Tăng', 'Rises'), q('Không đổi', 'Stays the same'), q('Giảm', 'Falls')];
  function sum(id, heat, a, answer, ask, why) { return { id: id, game: 'sum', q: heat, a: a, opts: SUM, answer: answer, ask: ask, why: why }; }
  var SUMS = [
    sum('b1', -50, 20, 2, q('Khí nhận công 20 J và toả ra 50 J nhiệt. Nội năng của nó thế nào?', 'A gas has 20 J of work done on it and gives out 50 J of heat. What does its internal energy do?'), q('Cho đi nhiều hơn nhận về.', 'It gives away more than it gets.')),
    sum('b2', 80, -30, 0, q('Khí nhận 80 J nhiệt và sinh công 30 J. Nội năng của nó thế nào?', 'A gas takes in 80 J of heat and does 30 J of work. What does its internal energy do?'), q('Vẫn còn giữ lại được một phần.', 'It still keeps a part.')),
    sum('b3', 0, 40, 0, q('Khí trong bình cách nhiệt bị ép, nhận công 40 J. Nội năng của nó thế nào?', 'Gas in an insulated flask is squeezed, with 40 J of work done on it. What does its internal energy do?'), q('Không có đường cho nhiệt thoát ra.', 'There is no way out for heat.')),
    sum('b4', 60, -60, 1, q('Khí nhận 60 J nhiệt và sinh công đúng 60 J. Nội năng của nó thế nào?', 'A gas takes in 60 J of heat and does exactly 60 J of work. What does its internal energy do?'), q('Vào bao nhiêu, ra bấy nhiêu.', 'As much goes out as comes in.')),
    sum('b5', -25, 25, 1, q('Khí bị nén thật chậm: nhận công 25 J, toả ra 25 J nhiệt. Nội năng của nó thế nào?', 'Gas is squeezed very slowly: 25 J of work on it, 25 J of heat out. What does its internal energy do?'), q('Nhờ chậm nên nhiệt kịp thoát hết.', 'Being slow, all the heat has time to leave.')),
    sum('b6', 0, -35, 2, q('Khí trong bình cách nhiệt nở ra, sinh công 35 J. Nội năng của nó thế nào?', 'Gas in an insulated flask expands and does 35 J of work. What does its internal energy do?'), q('Nó phải lấy vốn của mình ra dùng.', 'It has to spend its own store.'))
  ];
  var GAMES = [
    { id: 'way', task: 'p12ie-t1', name: q('Công hay nhiệt', 'Work or heat'), rule: q('Hỏi: có lực đẩy, cọ, ép không? Có vật nóng hơn truyền sang không?', 'Ask: is there a push, rub or squeeze? Is something hotter passing heat to it?'), cases: WAYS },
    { id: 'sum', task: 'p12ie-t2', name: q('Nội năng đổi sao', 'How it changes'), rule: q('Nhận vào là cộng, cho đi là trừ. Cộng hai phần lại.', 'What comes in is plus, what goes out is minus. Add the two parts.'), cases: SUMS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function rect(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function press1(x) { return rect(x - 50, 130, 100, 96, '#fdba74') + path('M' + (x - 54) + ',70 V230 H' + (x + 54) + ' V70', INK, 7) + rect(x - 48, 116, 96, 16, '#475569') + path('M' + x + ',30 V96 M' + (x - 18) + ',76 L' + x + ',98 L' + (x + 18) + ',76', BLUE, 9); }
  function flame(x) { return '<path d="M' + x + ',60 Q' + (x + 64) + ',150 ' + (x + 36) + ',220 H' + (x - 36) + ' Q' + (x - 64) + ',150 ' + x + ',60 Z" fill="#f97316" stroke="' + INK + '" stroke-width="5"/><path d="M' + x + ',130 Q' + (x + 28) + ',180 ' + (x + 16) + ',218 H' + (x - 16) + ' Q' + (x - 28) + ',180 ' + x + ',130 Z" fill="#fde047"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 158, '?', RED, 72);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'way') return s + (n === 0 ? press1(200) : n === 1 ? flame(200) : press1(120) + flame(290)) + '</g>';
    var d = c.q + c.a, top = 140 - d;
    return s + rect(90, 140, 70, 90, '#94a3b8') + rect(240, top, 70, 230 - top, '#fdba74') + path('M76,140 H324', INK, 3) + path('M176,185 H222 M206,170 L224,185 L206,200', INK, 7) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-internal-w', '.p12ie .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12ie .wk-seg{flex-wrap:wrap}.p12ie .wk-seg button{min-height:46px;min-width:48px}.p12ie .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12ie'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, WAYS: WAYS, SUMS: SUMS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-internal/energy-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
