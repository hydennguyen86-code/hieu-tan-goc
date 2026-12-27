/* Widget for c12-fuelcell: (1) does the step happen at the negative side, the membrane or the positive side; (2) does the voltage of the row go up, stay or go down.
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
  /** place game: e = electrons gained (+) or given away (-) in that step; 0 = just passing the membrane. volt game: n cells in series, u volts each, compared with a stack of 10 cells at 0.7 V. */
  var BASE = 7;
  function place(c) { return c.e < 0 ? 0 : c.e > 0 ? 2 : 1; }
  function volts(c) { return c.n * c.u; }
  function volt(c) { var d = volts(c) - BASE; return Math.abs(d) < 0.05 ? 1 : d > 0 ? 0 : 2; }
  function found(c) { return c.game === 'place' ? place(c) : volt(c); }
  var PL = [q('Cực âm', 'Negative side'), q('Màng ngăn', 'Membrane'), q('Cực dương', 'Positive side')];
  function g1(id, e, answer, v, en, why) { return { id: id, game: 'place', e: e, opts: PL, answer: answer, ask: q(v, en), why: why }; }
  var PLACES = [
    g1('a1', -2, 0, 'Phân tử hydrogen nhường electron.', 'A hydrogen molecule gives away its electrons.', q('Bên này dư electron nên là cực âm.', 'This side has spare electrons, so it is negative.')),
    g1('a2', 4, 2, 'Oxygen trong không khí nhận electron.', 'Oxygen from the air takes electrons.', q('Bên này luôn thiếu electron nên là cực dương.', 'This side always needs electrons, so it is positive.')),
    g1('a3', 2, 2, 'Nước được tạo thành.', 'Water is made.', q('Oxygen, H⁺ và electron gặp nhau ở đây.', 'Oxygen, H⁺ and electrons meet here.')),
    g1('a4', 0, 1, 'Ion H⁺ đi xuyên qua.', 'H⁺ ions pass straight through.', q('Lớp nhựa đặc biệt này mở cửa cho H⁺.', 'This special plastic lets H⁺ through.')),
    g1('a5', 0, 1, 'Chỗ này chặn electron, bắt chúng đi đường khác.', 'This part blocks electrons and sends them another way.', q('Nhờ bị chặn, electron mới phải chạy qua dây.', 'Being blocked, electrons must run through the wire.')),
    g1('a6', -1, 0, 'Electron rời pin để ra dây dẫn.', 'Electrons leave the cell for the wire.', q('Chúng ra dây từ chỗ hydrogen vừa tách.', 'They set off from where hydrogen has just split.'))
  ];
  var VT = [q('Tăng', 'Goes up'), q('Như cũ', 'Stays the same'), q('Giảm', 'Goes down')];
  function g2(id, n, u, answer, v, en, why) { return { id: id, game: 'volt', n: n, u: u, opts: VT, answer: answer, ask: q(v, en), why: why }; }
  var VOLTS = [
    g2('b1', 9, 0.7, 2, 'Tháo bớt một ô ra khỏi dãy nối tiếp.', 'Take one cell out of the row.', q('Bớt một ô là bớt một phần điện áp.', 'One cell fewer means a bit less voltage.')),
    g2('b2', 15, 0.7, 0, 'Nối tiếp thêm vài ô nữa.', 'Add a few more cells to the row.', q('Điện áp các ô nối tiếp cộng lại với nhau.', 'Voltages of cells in a row add up.')),
    g2('b3', 10, 0.75, 0, 'Thay không khí bằng oxygen nguyên chất.', 'Feed pure oxygen instead of air.', q('Oxygen đặc hơn nên phản ứng dễ hơn một chút.', 'More oxygen makes the reaction a little easier.')),
    g2('b4', 10, 0.7, 1, 'Đổi sang bình hydrogen to gấp đôi, bơm vào vẫn đều như cũ.', 'Fit a tank twice as big, feeding at the same rate.', q('Bình to chỉ giúp chạy lâu hơn.', 'A bigger tank just runs for longer.')),
    g2('b5', 10, 0.7, 1, 'Chạy thêm một giờ, hai khí vẫn vào đều.', 'Run one more hour with both gases still flowing.', q('Còn khí vào thì pin còn như lúc đầu.', 'While gas comes in, it works as at the start.')),
    g2('b6', 10, 0.5, 2, 'Màng ngăn bị khô, H⁺ khó đi qua.', 'The membrane dries out and H⁺ struggles to pass.', q('Đường đi của H⁺ tắc thì điện áp tụt.', 'With the H⁺ path clogged, the voltage sags.'))
  ];
  var GAMES = [
    { id: 'place', task: 'c12fc-t1', name: q('Việc này ở đâu', 'Where does it happen'), rule: q('Hỏi: chỗ này đang mất electron, nhận electron, hay chỉ cho đi qua?', 'Ask: are electrons lost here, gained here, or is something just passing?'), cases: PLACES },
    { id: 'volt', task: 'c12fc-t2', name: q('Điện áp đổi sao', 'What of the voltage'), rule: q('Dãy pin đang chạy đều. Đổi một thứ, điện áp cả dãy ra sao?', 'A row of cells runs steadily. Change one thing: what happens to the voltage of the whole row?'), cases: VOLTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function box(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + c + '" stroke="' + INK + '" stroke-width="5"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (c.game === 'place') {
      s += path('M118,96 V44 H282 V96', INK, 6) + '<circle cx="200" cy="44" r="20" fill="#fde047" stroke="' + INK + '" stroke-width="5"/>';
      s += box(78, 96, 80, 144, done && n === 0 ? '#86efac' : '#cbd5e1') + box(158, 96, 84, 144, done && n === 1 ? '#86efac' : '#fef3c7') + box(242, 96, 80, 144, done && n === 2 ? '#86efac' : '#cbd5e1');
      s += big(118, 150, '−', INK, 44) + big(282, 150, '+', INK, 44);
      if (!done) return s + big(200, 190, '?', RED, 70);
      i = 118 + n * 82;
      return s + '<g class="found" data-n="' + n + '">' + path('M' + (i - 18) + ',200 L' + (i - 4) + ',216 L' + (i + 22) + ',182', GREEN, 11) + '</g>';
    }
    for (i = 0; i < 6; i += 1) s += box(40 + i * 36, 110, 14, 90, '#cbd5e1') + box(54 + i * 36, 110, 14, 90, '#fde68a');
    s += path('M40,155 H20 V60 H270 V155 H250', INK, 6) + '<circle cx="145" cy="60" r="24" fill="' + (!done ? '#fff' : n === 0 ? '#fde047' : n === 1 ? '#fef08a' : '#e2e8f0') + '" stroke="' + INK + '" stroke-width="5"/>';
    if (!done) return s + big(334, 170, '?', RED, 90);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) s += path('M334,190 V90 M306,118 L334,88 L362,118', GREEN, 13);
    else if (n === 1) s += path('M302,122 H366 M302,154 H366', INK, 13);
    else s += path('M334,88 V188 M306,160 L334,190 L362,160', ORANGE, 13);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-fuelcell-w', '.c12fc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12fc .wk-seg{flex-wrap:wrap}.c12fc .wk-seg button{min-height:46px;min-width:48px}.c12fc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12fc'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PLACES: PLACES, VOLTS: VOLTS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-fuelcell/cell-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
