/* Widget for p12-quantum: (1) whether light frees electrons from a metal; (2) which single photon carries more energy.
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
  /** eject game: one photon frees one electron only if its energy e reaches the metal's hold; brightness sets how many. photon game: energy of ONE photon follows frequency, never brightness. */
  function eject(c) { return c.e < c.hold ? 0 : c.bright ? 2 : 1; }
  function stronger(c) { return c.l.f > c.r.f ? 0 : c.l.f < c.r.f ? 1 : 2; }
  function found(c) { return c.game === 'eject' ? eject(c) : stronger(c); }
  var ET = [q('Không electron nào', 'No electrons'), q('Bật ra ít', 'A few come out'), q('Bật ra nhiều', 'Many come out')];
  function dec(n) { return String(n).replace('.', ','); }
  function e1(id, v, e, en, hold, bright, answer, why) { return { id: id, game: 'eject', e: en, hold: hold, bright: bright, opts: ET, answer: answer, ask: q(v + '. Mỗi photon ' + dec(en) + ' eV, kim loại giữ electron bằng ' + dec(hold) + ' eV.', e + '. Each photon has ' + en + ' eV; the metal holds electrons with ' + hold + ' eV.'), why: why }; }
  var EJECTS = [
    e1('a1', 'Đèn đỏ cực mạnh chiếu vào kẽm', 'A very bright red lamp on zinc', 1.9, 4.3, true, 0, q('Từng photon đều thiếu, đông tới mấy cũng thiếu.', 'Each photon falls short, however many there are.')),
    e1('a2', 'Đèn tử ngoại mạnh chiếu vào kẽm', 'A strong ultraviolet lamp on zinc', 4.9, 4.3, true, 2, q('Đủ sức, lại đông.', 'Strong enough, and plenty of them.')),
    e1('a3', 'Đèn tím mạnh chiếu vào cesium', 'A strong violet lamp on caesium', 3.1, 2.1, true, 2, q('Cesium giữ electron lỏng nên ánh sáng thấy được cũng đủ.', 'Caesium holds loosely, so visible light will do.')),
    e1('a4', 'Đèn tử ngoại rất mờ chiếu vào kẽm', 'A very dim ultraviolet lamp on zinc', 4.9, 4.3, false, 1, q('Ít photon, nhưng photon nào cũng đủ sức.', 'Few photons, but each is strong enough.')),
    e1('a5', 'Đèn xanh lam mờ chiếu vào cesium', 'A dim blue lamp on caesium', 2.7, 2.1, false, 1, q('Mờ thì ít electron, chứ không phải không có.', 'Dim means fewer electrons, not none.')),
    e1('a6', 'Đèn xanh lam cực mạnh chiếu vào kẽm', 'A very bright blue lamp on zinc', 2.7, 4.3, true, 0, q('Xanh lam đủ cho cesium nhưng không đủ cho kẽm.', 'Blue is enough for caesium but not for zinc.'))
  ];
  var PT = [q('Bên trái', 'The left'), q('Bên phải', 'The right'), q('Như nhau', 'The same')];
  function L(v, e, f, col, n) { return { v: v, e: e, f: f, col: col, n: n }; }
  function p1x(id, l, r, answer, why) { return { id: id, game: 'photon', l: l, r: r, opts: PT, answer: answer, ask: q('Trái: ' + l.v + '. Phải: ' + r.v + '. Một photon bên nào nhiều năng lượng hơn?', 'Left: ' + l.e + '. Right: ' + r.e + '. On which side does one photon carry more energy?'), why: why }; }
  var PHOTONS = [
    p1x('b1', L('đèn đỏ mờ', 'a dim red lamp', 4.5, '#ef4444', 3), L('đèn đỏ chói loà', 'a dazzling red lamp', 4.5, '#ef4444', 12), 2, q('Cùng màu thì từng photon y hệt nhau.', 'Same colour, identical photons.')),
    p1x('b2', L('ánh sáng tím', 'violet light', 7.3, '#8b5cf6', 6), L('ánh sáng đỏ', 'red light', 4.5, '#ef4444', 6), 0, q('Tần số của tím cao hơn.', 'Violet has the higher frequency.')),
    p1x('b3', L('tia X rất yếu', 'very weak X-rays', 1e4, '#334155', 3), L('đèn xanh lục rất sáng', 'a very bright green lamp', 5.6, '#22c55e', 12), 0, q('Một photon tia X mạnh gấp hàng nghìn lần.', 'One X-ray photon is thousands of times stronger.')),
    p1x('b4', L('sóng vô tuyến từ tháp phát lớn', 'radio waves from a big mast', 1e-6, '#a16207', 12), L('hồng ngoại từ bàn tay', 'infrared from your hand', 0.3, '#f97316', 3), 1, q('Tháp lớn chỉ là phát rất nhiều photon yếu.', 'A big mast just sends very many weak photons.')),
    p1x('b5', L('laser đỏ mạnh', 'a strong red laser', 4.5, '#ef4444', 12), L('đèn tử ngoại nhỏ', 'a small ultraviolet lamp', 12, '#6d28d9', 3), 1, q('Tử ngoại nằm ngoài đầu tím.', 'Ultraviolet lies beyond the violet end.')),
    p1x('b6', L('một bóng đèn xanh lục', 'one green lamp', 5.6, '#22c55e', 3), L('chín bóng đèn xanh lục', 'nine green lamps', 5.6, '#22c55e', 12), 2, q('Thêm bóng là thêm photon, không phải photon mạnh hơn.', 'More lamps give more photons, not stronger ones.'))
  ];
  var GAMES = [
    { id: 'eject', task: 'p12qu-t1', name: q('Bật ra hay không', 'Out or not'), rule: q('So một photon với sức giữ của kim loại. Đủ rồi mới xét sáng hay mờ.', 'Compare one photon with the metal’s hold. If enough, then ask bright or dim.'), cases: EJECTS },
    { id: 'photon', task: 'p12qu-t2', name: q('Photon nào mạnh', 'Which photon is stronger'), rule: q('Nhìn loại bức xạ, đừng nhìn độ sáng.', 'Look at the kind of light, not at how bright it is.'), cases: PHOTONS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (c.game === 'eject') {
      s += '<rect x="40" y="186" width="320" height="50" rx="6" fill="#94a3b8" stroke="' + INK + '" stroke-width="4"/>';
      for (i = 0; i < 6; i++) s += dot(76 + i * 50, 211, 9, '#60a5fa');
      if (!done) return s + big(200, 136, '?', RED, 100);
      s += '<g class="found" data-n="' + n + '">';
      var col = c.e < 2 ? '#ef4444' : c.e < 3 ? '#3b82f6' : '#7c3aed', m = c.bright ? 5 : 2;
      for (i = 0; i < m; i++) s += path('M' + (40 + i * 34) + ',50 L' + (84 + i * 34) + ',166 M' + (68 + i * 34) + ',152 L' + (84 + i * 34) + ',166 L' + (87 + i * 34) + ',146', col, 5);
      for (i = 0; i < [0, 1, 5][n]; i++) s += dot(262 + (i % 3) * 38, 146 - Math.floor(i / 3) * 44 - (i % 3) * 18, 9, '#60a5fa');
      if (n === 0) s += path('M280,82 L340,142 M340,82 L280,142', RED, 9);
      return s + '</g>';
    }
    s += '<path d="M200,30 V244" stroke="#94a3b8" stroke-width="4"/>';
    if (!done) return s + big(104, 166, '?', RED, 84) + big(296, 166, '?', RED, 84);
    s += '<g class="found" data-n="' + n + '">';
    [[104, c.l], [296, c.r]].forEach(function (a, side) { var win = n === side ? 1.5 : n === 2 ? 1.2 : 0.8; for (i = 0; i < a[1].n; i++) s += dot(a[0] - 57 + (i % 4) * 38, 72 + Math.floor(i / 4) * 62, 11 * win, a[1].col); });
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-quantum-w', '.p12qu .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12qu .wk-seg{flex-wrap:wrap}.p12qu .wk-seg button{min-height:46px;min-width:48px}.p12qu .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12qu'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, EJECTS: EJECTS, PHOTONS: PHOTONS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-quantum/photon-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
