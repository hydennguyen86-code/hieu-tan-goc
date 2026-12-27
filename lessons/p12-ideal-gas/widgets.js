/* Widget for p12-ideal-gas: (1) which quantity is held fixed; (2) new pressure from pV/T.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kPa|K|L|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** hold game: which of T, p, V is the same before and after. push game: new pressure from pV/T. States are [kPa, litres, kelvin]. */
  var PUSHES = [100, 200, 300];
  function next(c) { return c.from[0] * c.from[1] * c.to[1] / (c.from[2] * c.to[0]); }
  function found(c) {
    if (c.game === 'hold') return c.from[2] === c.to[2] ? 0 : c.from[0] === c.to[0] ? 1 : 2;
    return PUSHES.indexOf(next(c));
  }
  var HOLD = [q('Nhiệt độ', 'Temperature'), q('Áp suất', 'Pressure'), q('Thể tích', 'Volume')];
  function hold(id, from, to, answer, ask, why) { return { id: id, game: 'hold', from: from, to: to, opts: HOLD, answer: answer, ask: ask, why: why }; }
  var HOLDS = [
    hold('a1', [100, 2, 300], [200, 1, 300], 0, q('Bịt đầu ống tiêm rồi ấn thật chậm, tay không thấy ống nóng lên. Đại lượng nào của khí giữ nguyên?', 'You block a syringe and push very slowly; it never feels warmer. Which quantity of the gas is fixed?'), q('Ấn chậm nên khí kịp nhả nhiệt ra ngoài.', 'Slow pushing lets the heat escape.')),
    hold('a2', [200, 2, 300], [400, 2, 600], 2, q('Bình xịt bằng thép, đóng kín, bị để cạnh bếp nóng. Đại lượng nào của khí giữ nguyên?', 'A sealed steel spray can is left by a hot stove. Which quantity of the gas is fixed?'), q('Vỏ thép gần như không giãn.', 'The steel shell hardly stretches.')),
    hold('a3', [80, 1, 300], [120, 1, 450], 2, q('Bóng đèn thuỷ tinh kín được bật sáng, khí bên trong nóng lên. Đại lượng nào của khí giữ nguyên?', 'A sealed glass bulb is lit and the gas inside heats up. Which quantity of the gas is fixed?'), q('Thuỷ tinh cứng, khí không có thêm chỗ.', 'Glass is rigid, so the gas gets no more room.')),
    hold('a4', [100, 2, 300], [100, 3, 450], 1, q('Khí dưới pít-tông trượt tự do được đun nóng, pít-tông dâng lên. Đại lượng nào của khí giữ nguyên?', 'Gas under a free-sliding piston is heated and the piston rises. Which quantity of the gas is fixed?'), q('Vật nặng đè lên khí vẫn y như cũ.', 'The load pressing on the gas is the same.')),
    hold('a5', [100, 10, 300], [100, 11, 330], 1, q('Túi khí mềm, chưa căng, đem phơi nắng thì phồng thêm. Đại lượng nào của khí giữ nguyên?', 'A soft, slack bag of air is put in the sun and puffs up. Which quantity of the gas is fixed?'), q('Túi còn mềm nên trong ngoài luôn cân nhau.', 'A slack bag keeps inside and outside balanced.')),
    hold('a6', [200, 1, 290], [100, 2, 290], 0, q('Bọt khí từ từ nổi lên trong hồ mà nước trên dưới lạnh như nhau. Đại lượng nào của khí giữ nguyên?', 'A bubble rises slowly in a lake that is equally cold from top to bottom. Which quantity of the gas is fixed?'), q('Bọt nhỏ, nước quanh nó giữ độ lạnh cho nó.', 'The bubble is small; the water keeps it just as cold.'))
  ];
  var PUSH = [q('100 kPa', '100 kPa'), q('200 kPa', '200 kPa'), q('300 kPa', '300 kPa')];
  function push(id, from, to, answer, why) { return { id: id, game: 'push', from: from, to: to, opts: PUSH, answer: answer, ask: q('Lúc đầu: ' + from[0] + ' kPa, ' + from[1] + ' L, ' + from[2] + ' K. Lúc sau: ' + to[0] + ' L, ' + to[1] + ' K. Áp suất mới?', 'At first: ' + from[0] + ' kPa, ' + from[1] + ' L, ' + from[2] + ' K. Afterwards: ' + to[0] + ' L, ' + to[1] + ' K. New pressure?'), why: why }; }
  var PUSHCASES = [
    push('b1', [100, 3, 300], [2, 600], 2, q('Hẹp chỗ thêm gấp rưỡi, nóng thêm gấp đôi.', 'Room cut gives one and a half times, heat gives twice.')),
    push('b2', [200, 4, 400], [6, 300], 0, q('Vừa rộng chỗ vừa nguội, áp suất giảm cả hai lần.', 'More room and cooler: pressure falls on both counts.')),
    push('b3', [300, 2, 600], [3, 300], 0, q('Nguội còn một nửa, lại rộng thêm gấp rưỡi.', 'Half as hot, with half as much room again.')),
    push('b4', [100, 6, 300], [4, 400], 1, q('100 × 6 × 400, chia cho 300 rồi chia 4.', '100 × 6 × 400, divided by 300, then by 4.')),
    push('b5', [300, 4, 600], [3, 300], 1, q('Nguội kéo xuống nhiều hơn chỗ hẹp đẩy lên.', 'Cooling pulls down more than squeezing pushes up.')),
    push('b6', [200, 3, 300], [4, 600], 2, q('Nóng gấp đôi, nhưng chỗ rộng bớt đi một phần.', 'Twice as hot, though extra room takes some back.'))
  ];
  var GAMES = [
    { id: 'hold', task: 'p12ig-t1', name: q('Cái gì giữ nguyên', 'What is held'), rule: q('Hỏi ba câu: vỏ có cứng không, lực đè có đổi không, độ nóng có đổi không.', 'Ask three things: is the shell rigid, does the load change, does the hotness change?'), cases: HOLDS },
    { id: 'push', task: 'p12ig-t2', name: q('Áp suất mới', 'The new pressure'), rule: q('Tính p × V : T lúc đầu, rồi nhân với T mới và chia cho V mới.', 'Work out p × V : T at first, then multiply by the new T and divide by the new V.'), cases: PUSHCASES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function rect(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  var SPOTS = [[0.15, 0.2], [0.5, 0.12], [0.84, 0.25], [0.3, 0.52], [0.68, 0.5], [0.16, 0.82], [0.52, 0.86], [0.85, 0.78]];
  function tank(x, h, hot, p) { return big(x, 44, p + ' kPa', INK, 26) + rect(x - 60, 254 - h, 120, h, hot ? '#fee2e2' : '#e0f2fe') + SPOTS.map(function (s) { return '<circle cx="' + (x - 46 + 92 * s[0]) + '" cy="' + (254 - h + 9 + (h - 18) * s[1]) + '" r="7" fill="' + (hot ? '#ef4444' : '#38bdf8') + '" stroke="' + INK + '" stroke-width="2"/>'; }).join(''); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 158, '?', RED, 72);
    var isHold = c.game === 'hold', v2 = isHold ? c.to[1] : c.to[0], t2 = isHold ? c.to[2] : c.to[1], p2 = isHold ? c.to[0] : next(c), top = Math.max(c.from[1], v2);
    return s + '<g class="found" data-n="' + n + '">' + tank(104, 180 * c.from[1] / top, c.from[2] > t2, c.from[0]) + path('M182,160 H216 M202,144 L218,160 L202,176', INK, 7) + tank(296, 180 * v2 / top, t2 > c.from[2], p2) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-ideal-gas-w', '.p12ig .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12ig .wk-seg{flex-wrap:wrap}.p12ig .wk-seg button{min-height:46px;min-width:48px}.p12ig .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12ig'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, HOLDS: HOLDS, PUSHCASES: PUSHCASES, PUSHES: PUSHES, next: next, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-ideal-gas/state-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
