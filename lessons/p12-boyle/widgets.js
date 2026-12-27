/* Widget for p12-boyle: (1) pressure when volume changes at fixed temperature; (2) new volume from pV.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kPa|mL|atm|L|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** press game: gas at constant temperature goes from volume v1 to v2. room game: new volume = p1 x v1 / p2. */
  var ROOMS = [2, 4, 8];
  function found(c) {
    if (c.game === 'press') { var k = c.v1 / c.v2; return k > 1 ? 0 : k === 1 ? 1 : 2; }
    return ROOMS.indexOf(c.p1 * c.v1 / c.p2);
  }
  var PRESS = [q('Tăng gấp đôi', 'Doubles'), q('Không đổi', 'Stays the same'), q('Còn một nửa', 'Halves')];
  function press(id, v1, v2, answer, ask, why) { return { id: id, game: 'press', v1: v1, v2: v2, opts: PRESS, answer: answer, ask: ask, why: why }; }
  var PRESSES = [
    press('a1', 60, 30, 0, q('Bịt đầu ống tiêm, ấn cho khí từ 60 mL còn 30 mL. Áp suất khí thế nào?', 'You block a syringe and push the air from 60 mL to 30 mL. What does its pressure do?'), q('Ngón tay con thấy bị đẩy rất mạnh.', 'Your finger feels a strong push.')),
    press('a2', 20, 40, 2, q('Vẫn bịt đầu ống, kéo pít-tông cho khí từ 20 mL thành 40 mL. Áp suất khí thế nào?', 'With the tip still blocked, you pull the air from 20 mL to 40 mL. What does its pressure do?'), q('Ngón tay con bị hút vào đầu ống.', 'Your finger gets sucked onto the tip.')),
    press('a3', 10, 20, 2, q('Bọt khí dưới đáy hồ sâu nổi lên, lớn từ 10 mL thành 20 mL. Áp suất trong bọt thế nào?', 'A bubble rises from a deep lake bed, growing from 10 mL to 20 mL. What does its pressure do?'), q('Càng lên cao, nước đè càng nhẹ.', 'The higher it gets, the less water presses.')),
    press('a4', 12, 12, 1, q('Bình thép 12 L đựng khí được xách từ kho ra sân, cùng nhiệt độ. Áp suất khí thế nào?', 'A 12 L steel tank of gas is carried from a shed to the yard at the same temperature. What does its pressure do?'), q('Đổi chỗ đặt bình không đổi chỗ cho khí.', 'Moving the tank does not change the room inside.')),
    press('a5', 8, 8, 1, q('Bình oxygen 8 L đang đứng được đặt nằm xuống. Áp suất khí thế nào?', 'An upright 8 L oxygen tank is laid on its side. What does its pressure do?'), q('Khí vẫn lấp đầy bình dù đặt kiểu nào.', 'Gas fills the tank whichever way it lies.')),
    press('a6', 6, 3, 0, q('Túi khí kín 6 L bị ép từ từ còn 3 L, nhiệt độ như cũ. Áp suất khí thế nào?', 'A sealed 6 L air bag is slowly squeezed to 3 L at the same temperature. What does its pressure do?'), q('Bấy nhiêu phân tử, chỉ còn nửa chỗ.', 'The same molecules in half the room.'))
  ];
  var ROOM = [q('2 L', '2 L'), q('4 L', '4 L'), q('8 L', '8 L')];
  function room(id, p1, v1, p2, answer, why) { return { id: id, game: 'room', p1: p1, v1: v1, p2: p2, opts: ROOM, answer: answer, ask: q('Khí đang ' + v1 + ' L ở ' + p1 + ' kPa. Đổi áp suất thành ' + p2 + ' kPa, giữ nguyên nhiệt độ. Thể tích mới?', 'A gas fills ' + v1 + ' L at ' + p1 + ' kPa. Pressure becomes ' + p2 + ' kPa at the same temperature. New volume?'), why: why }; }
  var ROOMCASES = [
    room('b1', 200, 4, 100, 2, q('Ép nhẹ đi một nửa nên khí nở gấp đôi.', 'Pressed half as hard, it takes twice the room.')),
    room('b2', 100, 6, 300, 0, q('Ép mạnh gấp ba nên chỉ còn một phần ba.', 'Pressed three times as hard, a third is left.')),
    room('b3', 100, 4, 200, 0, q('Ép gấp đôi nên còn một nửa.', 'Pressed twice as hard, half is left.')),
    room('b4', 100, 8, 200, 1, q('Tích của hai số vẫn là 800.', 'The product is still 800.')),
    room('b5', 200, 6, 300, 1, q('Tích vẫn là 1200, chia cho 300.', 'The product is still 1200; divide by 300.')),
    room('b6', 400, 2, 100, 2, q('Ép còn một phần tư nên nở gấp bốn.', 'At a quarter of the pressure it grows four times.'))
  ];
  var GAMES = [
    { id: 'press', task: 'p12bo-t1', name: q('Áp suất đổi sao', 'What pressure does'), rule: q('Nhiệt độ giữ nguyên. Chỗ chứa hẹp đi mấy lần thì áp suất tăng bấy nhiêu lần.', 'Temperature is fixed. Shrink the room by some factor and pressure grows by the same factor.'), cases: PRESSES },
    { id: 'room', task: 'p12bo-t2', name: q('Còn bao nhiêu lít', 'How many litres'), rule: q('Nhân áp suất với thể tích lúc đầu, rồi chia cho áp suất mới.', 'Multiply the first pressure by the first volume, then divide by the new pressure.'), cases: ROOMCASES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function rect(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  var SPOTS = [[0.15, 0.2], [0.5, 0.12], [0.84, 0.25], [0.3, 0.52], [0.68, 0.5], [0.16, 0.82], [0.52, 0.86], [0.85, 0.78]];
  function tank(x, h) { return rect(x - 60, 230 - h, 120, h, '#fff7ed') + rect(x - 60, 216 - h, 120, 14, '#475569') + SPOTS.map(function (p) { return '<circle cx="' + (x - 46 + 92 * p[0]) + '" cy="' + (230 - h + 9 + (h - 18) * p[1]) + '" r="7" fill="#fb923c" stroke="' + INK + '" stroke-width="2"/>'; }).join(''); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 158, '?', RED, 72);
    s += '<g class="found" data-n="' + n + '">';
    var v2 = c.game === 'press' ? c.v2 : c.p1 * c.v1 / c.p2, top = Math.max(c.v1, v2);
    return s + tank(104, Math.max(44, 170 * c.v1 / top)) + path('M182,150 H216 M202,134 L218,150 L202,166', INK, 7) + tank(296, Math.max(44, 170 * v2 / top)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-boyle-w', '.p12bo .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12bo .wk-seg{flex-wrap:wrap}.p12bo .wk-seg button{min-height:46px;min-width:48px}.p12bo .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12bo'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PRESSES: PRESSES, ROOMCASES: ROOMCASES, ROOMS: ROOMS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-boyle/gas-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
