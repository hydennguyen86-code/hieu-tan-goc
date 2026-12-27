/* Widget for b10-cell-tech: (1) whose genes a clone carries; (2) what each cell can still become.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (sheep|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  var COATS = ['#ffffff', '#475569', '#d97706'];
  var FATE = { whole: 0, some: 1, none: 2 };
  function found(c) { return c.game === 'lamb' ? c.nuc : FATE[c.can]; }
  var LAMBS = [q('Trắng', 'White'), q('Xám đen', 'Dark grey'), q('Nâu vàng', 'Golden brown')];
  function lamb(id, nuc, egg, womb, answer, ask, why) { return { id: id, game: 'lamb', nuc: nuc, egg: egg, womb: womb, opts: LAMBS, answer: answer, ask: ask, why: why }; }
  var CLONES = [
    lamb('d1', 0, 1, 2, 0, q('Nhân từ cừu trắng, trứng của cừu xám, cừu nâu mang thai. Cừu con lông màu gì?', 'Nucleus from the white sheep, egg from the grey, carried by the brown. What colour is the lamb?'), q('Gene màu lông nằm trong nhân.', 'The coat colour genes are in the nucleus.')),
    lamb('d2', 2, 0, 1, 2, q('Nhân từ cừu nâu, trứng của cừu trắng, cừu xám mang thai. Cừu con lông màu gì?', 'Nucleus from the brown sheep, egg from the white, carried by the grey. What colour is the lamb?'), q('Trứng đã bị rút nhân nên không cho gene màu lông.', 'The egg lost its nucleus, so it gives no coat genes.')),
    lamb('d3', 2, 1, 0, 2, q('Nhân từ cừu nâu, trứng của cừu xám, cừu trắng mang thai. Cừu con lông màu gì?', 'Nucleus from the brown sheep, egg from the grey, carried by the white. What colour is the lamb?'), q('Đổi con mang thai, kết quả không đổi.', 'A different carrier changes nothing.')),
    lamb('d4', 1, 0, 2, 1, q('Nhân từ cừu xám, trứng của cừu trắng, cừu nâu mang thai. Cừu con lông màu gì?', 'Nucleus from the grey sheep, egg from the white, carried by the brown. What colour is the lamb?'), q('Nhìn xem nhân của ai.', 'Look whose nucleus it is.')),
    lamb('d5', 1, 2, 0, 1, q('Nhân từ cừu xám, trứng của cừu nâu, cừu trắng mang thai. Cừu con lông màu gì?', 'Nucleus from the grey sheep, egg from the brown, carried by the white. What colour is the lamb?'), q('Bụng mẹ nuôi con, không đổi gene màu lông.', 'The womb feeds the lamb; it does not swap its coat genes.')),
    lamb('d6', 0, 2, 2, 0, q('Cừu nâu vừa cho trứng vừa mang thai, nhân lấy từ cừu trắng. Cừu con lông màu gì?', 'The brown sheep gives the egg and carries it; the nucleus is from the white. What colour is the lamb?'), q('Cừu nâu góp hai việc mà vẫn không quyết định màu lông.', 'The brown one does two jobs and still does not decide the coat.'))
  ];
  var CAN = [q('Cả một cơ thể', 'A whole body'), q('Vài loại tế bào', 'A few kinds of cell'), q('Không loại nào khác', 'No other kind')];
  function power(id, can, answer, ask, why) { return { id: id, game: 'power', can: can, opts: CAN, answer: answer, ask: ask, why: why }; }
  var POWERS = [
    power('g1', 'none', 2, q('Hồng cầu đang chạy trong máu, đã mất nhân. Nó tạo ra được gì?', 'A red blood cell in your veins has lost its nucleus. What can it make?'), q('Không còn nhân thì không còn bản hướng dẫn.', 'No nucleus, no instructions.')),
    power('g2', 'whole', 0, q('Trứng vừa được thụ tinh. Nó tạo ra được gì?', 'An egg has just been fertilised. What can it make?'), q('Con cũng bắt đầu từ một tế bào như thế.', 'You began as one just like it.')),
    power('g3', 'whole', 0, q('Mẩu mô lá cà rốt nuôi trong thạch đủ chất và hormone. Nó tạo ra được gì?', 'A bit of carrot leaf grows on jelly with food and hormones. What can it make?'), q('Tế bào thực vật dễ quay về trạng thái ban đầu.', 'Plant cells easily go back to the starting state.')),
    power('g4', 'some', 1, q('Tế bào gốc trong tuỷ xương. Bình thường nó tạo ra được gì?', 'A stem cell in bone marrow. What does it normally make?'), q('Hồng cầu, bạch cầu, tiểu cầu.', 'Red cells, white cells and platelets.')),
    power('g5', 'some', 1, q('Tế bào gốc ở đáy lớp lót ruột. Bình thường nó tạo ra được gì?', 'A stem cell at the base of the gut lining. What does it normally make?'), q('Nó thay lớp lót ruột sau mỗi vài ngày, gồm vài kiểu tế bào.', 'It renews the lining every few days, with a few cell types.')),
    power('g6', 'none', 2, q('Tế bào da ngoài cùng, đã khô và sắp bong. Nó tạo ra được gì?', 'A skin cell on the surface, dry and about to flake off. What can it make?'), q('Nó đã chết, chỉ còn làm lớp che.', 'It is dead and serves just as a cover.'))
  ];
  var GAMES = [
    { id: 'lamb', task: 'b10ct-t1', name: q('Cừu con màu gì?', 'What colour is the lamb?'), rule: q('Rút nhân của trứng, đưa nhân tế bào khác vào, rồi gửi vào bụng một con cừu.', 'Take the nucleus out of an egg, put in one from another cell, then let a ewe carry it.'), cases: CLONES },
    { id: 'power', task: 'b10ct-t2', name: q('Tế bào này tạo ra gì?', 'What can this cell make?'), rule: q('Hỏi: nó còn nhân không, và đã đi xa tới đâu trên đường chuyên hoá?', 'Ask: has it a nucleus, and how far has it gone in becoming specialised?'), cases: POWERS }
  ];
  var NEED = 4;

  function sheep(x, y, k, c) {
    var e = '#1e293b', s = path('M' + r1(x - 16 * k) + ',' + r1(y + 14 * k) + ' v' + 18 * k + ' M' + r1(x + 14 * k) + ',' + r1(y + 14 * k) + ' v' + 18 * k, e, 5 * k);
    s += [[-20, -4], [-8, -14], [8, -14], [20, -4], [14, 10], [-14, 10], [0, 12]].map(function (p) { return '<circle cx="' + r1(x + p[0] * k) + '" cy="' + r1(y + p[1] * k) + '" r="' + r1(12 * k) + '" fill="' + c + '" stroke="' + e + '" stroke-width="2.5"/>'; }).join('');
    return '<g class="sheep" data-coat="' + c + '">' + s + '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r1(22 * k) + '" ry="' + r1(14 * k) + '" fill="' + c + '"/><ellipse cx="' + r1(x + 34 * k) + '" cy="' + r1(y - 8 * k) + '" rx="' + r1(11 * k) + '" ry="' + r1(9 * k) + '" fill="#334155"/>' + dot(r1(x + 37 * k), r1(y - 10 * k), r1(2 * k), '#fff') + '</g>';
  }
  /** A cell; full = with its nucleus. */
  function egg(x, y, r, full, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fef9c3" stroke="#a16207" stroke-width="3"/>' + (full ? '<circle cx="' + x + '" cy="' + y + '" r="' + r1(r * 0.42) + '" fill="' + c + '" stroke="#1e293b" stroke-width="2.5"/>' : '<circle cx="' + x + '" cy="' + y + '" r="' + r1(r * 0.42) + '" fill="none" stroke="#a16207" stroke-width="2" stroke-dasharray="4 4"/>'); }
  function plant(x, y, k) { return path('M' + x + ',' + y + ' v' + -34 * k, '#15803d', 5 * k) + '<path d="M' + x + ',' + r1(y - 18 * k) + ' q' + -26 * k + ',' + -4 * k + ' ' + -28 * k + ',' + -24 * k + ' q' + 26 * k + ',' + 0 + ' ' + 28 * k + ',' + 24 * k + ' Z M' + x + ',' + r1(y - 26 * k) + ' q' + 26 * k + ',' + -4 * k + ' ' + 28 * k + ',' + -24 * k + ' q' + -26 * k + ',' + 0 + ' ' + -28 * k + ',' + 24 * k + ' Z" fill="#4ade80" stroke="#166534" stroke-width="2.5"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), p;
    if (c.game === 'lamb') {
      [c.nuc, c.egg, c.womb].forEach(function (k, i) { s += sheep(66 + i * 130, 40, 0.95, COATS[k]); });
      s += KL.svg.arrow(66, 84, 66, 106, INK, 5) + KL.svg.arrow(196, 84, 196, 106, INK, 5) + '<circle cx="66" cy="126" r="11" fill="' + COATS[c.nuc] + '" stroke="#1e293b" stroke-width="3"/>' + egg(196, 136, 24, false);
      s += KL.svg.arrow(86, 128, 164, 134, INK, 5) + KL.svg.arrow(228, 142, 292, 150, INK, 5) + KL.svg.arrow(326, 84, 326, 128, INK, 5) + egg(326, 160, 24, true, COATS[c.nuc]) + KL.svg.arrow(298, 174, 238, 210, INK, 5);
      return s + (done ? '<g class="found" data-n="' + n + '">' + sheep(186, 226, 0.8, COATS[n]) + '</g>' : KL.svg.t(186, 238, '?', '?', { size: 40, weight: 800, fill: '#94a3b8' }));
    }
    s += egg(60, 137, 34, c.can !== 'none', '#60a5fa');
    [[48, 96], [137, 137], [226, 178]].forEach(function (y) { s += KL.svg.arrow(104, y[1], 208, y[0], '#94a3b8', 5); });
    s += plant(256, 74, 1) + '<circle cx="318" cy="28" r="13" fill="#fde68a" stroke="#1e293b" stroke-width="2.5"/><path d="M296,74 q0,-30 22,-30 q22,0 22,30 Z" fill="#fde68a" stroke="#1e293b" stroke-width="2.5"/>';
    s += dot(246, 137, 15, '#ef4444') + '<rect x="276" y="122" width="30" height="30" rx="5" fill="#c4b5fd" stroke="#334155" stroke-width="2"/>' + '<ellipse cx="338" cy="137" rx="20" ry="11" fill="#86efac" stroke="#334155" stroke-width="2"/>' + path('M270,206 l44,40 M314,206 l-44,40', '#94a3b8', 8);
    p = [48, 137, 226][n];
    return s + (done ? '<g class="found" data-n="' + n + '"><rect x="216" y="' + (p - 38) + '" width="152" height="76" rx="14" fill="none" stroke="' + RED + '" stroke-width="6"/></g>' : '');
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-cell-tech-w', '.b10ct .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10ct .wk-seg{flex-wrap:wrap}.b10ct .wk-seg button{min-height:46px;min-width:48px}.b10ct .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10ct'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, CLONES: CLONES, POWERS: POWERS, COATS: COATS, sheep: sheep, egg: egg, plant: plant, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-cell-tech/clone-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
