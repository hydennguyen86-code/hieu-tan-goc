/* Widget for b10-levels: (1) cell or smaller, within a body, or beyond one body; (2) which feature of living systems.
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
  /** level game: 0 inside a cell, 1 an organism or a part of its body, 2 more than one organism. trait game: which feature of life. */
  function level(c) { return c.lv; }
  function trait(c) { return c.tr; }
  function found(c) { return c.game === 'level' ? level(c) : trait(c); }
  var LT = [q('Từ tế bào trở xuống', 'A cell or smaller'), q('Trong một cơ thể', 'Within one body'), q('Lớn hơn một cơ thể', 'Bigger than one body')];
  function l1(id, lv, v, e, answer, why) { return { id: id, game: 'level', lv: lv, opts: LT, answer: answer, ask: q(v, e), why: why }; }
  var LEVELS = [
    l1('a1', 0, 'Một hồng cầu trong máu.', 'One red cell in the blood.', 0, q('Đó là một tế bào.', 'It is a cell.')),
    l1('a2', 2, 'Tất cả cá rô trong một cái ao.', 'All the perch in one pond.', 2, q('Cùng loài, cùng chỗ: một quần thể.', 'One species, one place: a population.')),
    l1('a3', 2, 'Cả ruộng lúa với sâu, ếch, đất và nước.', 'A whole rice field with grubs, frogs, soil and water.', 2, q('Sinh vật cùng môi trường: một hệ sinh thái.', 'Living things with their surroundings: an ecosystem.')),
    l1('a4', 1, 'Trái tim con gà.', 'The heart of a hen.', 1, q('Đó là một cơ quan.', 'It is an organ.')),
    l1('a5', 1, 'Dạ dày, ruột, gan cùng tiêu hoá bữa ăn.', 'Stomach, gut and liver digest a meal together.', 1, q('Nhiều cơ quan làm chung: một hệ cơ quan.', 'Organs working together: an organ system.')),
    l1('a6', 0, 'Một phân tử DNA trong nhân.', 'One DNA molecule in the nucleus.', 0, q('Đó mới là một phân tử.', 'It is just a molecule.'))
  ];
  var TT = [q('Tự điều chỉnh', 'Self-regulating'), q('Luôn trao đổi với bên ngoài', 'Open to the outside'), q('Cả bộ làm được việc mới', 'The whole can do new things')];
  function t1(id, tr, v, e, answer, why) { return { id: id, game: 'trait', tr: tr, opts: TT, answer: answer, ask: q(v, e), why: why }; }
  var TRAITS = [
    t1('b1', 2, 'Một tế bào thần kinh không biết buồn, còn bộ não thì biết.', 'One nerve cell cannot feel sad, but a brain can.', 2, q('Nỗi buồn chỉ có khi rất nhiều tế bào nối nhau.', 'Sadness appears when very many cells are linked.')),
    t1('b2', 0, 'Trời nóng thì đổ mồ hôi, thân nhiệt vẫn quanh 37 °C.', 'On a hot day you sweat, and stay near 37 °C.', 0, q('Lệch thì kéo về.', 'When it drifts, it is pulled back.')),
    t1('b3', 0, 'Ăn nhiều đường, máu ngọt lên rồi trở lại mức cũ.', 'After sweets, blood sugar rises, then goes back.', 0, q('Tuyến tuỵ tiết insulin để kéo đường xuống.', 'The pancreas releases insulin to bring it down.')),
    t1('b4', 1, 'Cây hút nước, lấy khí carbonic, nhả oxygen.', 'A plant takes water and carbon dioxide and gives off oxygen.', 1, q('Bịt kín lại là cây chết.', 'Seal it off and it dies.')),
    t1('b5', 1, 'Con gà ăn thóc, thở, toả nhiệt, thải phân.', 'A hen eats grain, breathes, gives off heat and droppings.', 1, q('Chất và năng lượng đi vào rồi đi ra.', 'Matter and energy go in and come out.')),
    t1('b6', 2, 'Tim rời ra không nuôi ai. Tim, máu và mạch thì nuôi cả người.', 'A heart alone feeds nobody. Heart, blood and vessels feed the whole body.', 2, q('Việc ấy chỉ có khi các phần ghép lại.', 'That job exists just when the parts are joined.'))
  ];
  var GAMES = [
    { id: 'level', task: 'b10lv-t1', name: q('Cấp nào', 'Which level'), rule: q('Nó nhỏ hơn tế bào, nằm trong một cơ thể, hay gồm nhiều cơ thể?', 'Is it in a cell, in one body, or made of many bodies?'), cases: LEVELS },
    { id: 'trait', task: 'b10lv-t2', name: q('Đặc điểm nào', 'Which feature'), rule: q('Nó giữ cho ổn định, trao đổi ra vào, hay làm được điều từng phần không làm được?', 'Does it keep things steady, pass things in and out, or do what no part can?'), cases: TRAITS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function fish(x, y) { return '<path d="M' + (x - 24) + ',' + y + ' Q' + x + ',' + (y - 24) + ' ' + (x + 20) + ',' + y + ' Q' + x + ',' + (y + 24) + ' ' + (x - 24) + ',' + y + ' M' + (x + 18) + ',' + y + ' L' + (x + 36) + ',' + (y - 13) + ' V' + (y + 13) + ' Z" fill="#fb923c" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + '<circle cx="' + (x - 12) + '" cy="' + (y - 3) + '" r="3" fill="' + INK + '"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 178, '?', RED, 110);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'level') {
      s += [0, 1, 2].map(function (i) { return '<rect x="' + (18 + i * 124) + '" y="50" width="116" height="174" rx="12" fill="' + (i === n ? '#bbf7d0' : '#fff') + '" stroke="' + (i === n ? GREEN : INK) + '" stroke-width="' + (i === n ? 7 : 3) + '"/>'; }).join('');
      return s + dot(76, 137, 38, '#fecaca') + dot(76, 137, 13, '#a78bfa') + fish(194, 137) + fish(316, 92) + fish(326, 140) + fish(312, 188) + '</g>';
    }
    if (n === 0) s += path('M50,137 H350', GREEN, 7) + path('M56,137 Q100,30 144,137 Q176,214 208,137 Q232,86 256,137 Q272,166 288,137 H344', BLUE, 7);
    else if (n === 1) s += '<circle cx="200" cy="137" r="62" fill="#fef3c7" stroke="' + INK + '" stroke-width="4" stroke-dasharray="14 9"/>' + path('M40,137 H154 M130,113 L154,137 L130,161', GREEN, 11) + path('M246,137 H360 M336,113 L360,137 L336,161', RED, 11);
    else s += dot(70, 90, 20, '#93c5fd') + dot(70, 184, 20, '#fcd34d') + path('M112,137 H168 M146,115 L168,137 L146,159', INK, 9) + dot(262, 114, 30, '#93c5fd') + dot(262, 166, 30, '#fcd34d') + path('M312,72 L330,50 M324,137 H352 M312,202 L330,224', ORANGE, 10);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-levels-w', '.b10lv .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10lv .wk-seg{flex-wrap:wrap}.b10lv .wk-seg button{min-height:46px;min-width:48px}.b10lv .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10lv'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, LEVELS: LEVELS, TRAITS: TRAITS, level: level, trait: trait, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-levels/level-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
