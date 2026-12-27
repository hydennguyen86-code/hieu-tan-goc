/* Widget for c12-electrolysis: (1) what forms at the cathode in solutions; (2) where object, metal and salt go in plating.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** cathode game: a metal with a high potential plates out, very active metal ions stay and water gives hydrogen, no ions = nothing. plating game: where each thing goes. */
  function cathode(c) { return !c.ions ? 2 : c.active ? 1 : 0; }
  function place(c) { return c.role === 'object' ? 0 : c.role === 'metal' ? 1 : 2; }
  function found(c) { return c.game === 'cathode' ? cathode(c) : place(c); }
  var CATH = [q('Kim loại bám vào', 'Metal plates out'), q('Khí hydrogen', 'Hydrogen gas'), q('Không có gì', 'Nothing')];
  function k(id, ions, active, v, e, answer, why) { return { id: id, game: 'cathode', ions: ions, active: active, opts: CATH, answer: answer, ask: q('Cắm điện vào ' + v + '. Ở cực âm được gì?', 'Run a current through ' + e + '. What forms at the minus pole?'), why: why }; }
  var CATHS = [
    k('a1', true, false, 'dung dịch CuSO₄', 'CuSO₄ solution', 0, q('Cu²⁺ nhận electron dễ hơn nước.', 'Cu²⁺ takes electrons more easily than water.')),
    k('a2', false, false, 'nước đường', 'sugar water', 2, q('Đường không tách ra ion nên không dẫn điện.', 'Sugar gives no ions, so it does not conduct.')),
    k('a3', false, false, 'cồn nguyên chất', 'pure alcohol', 2, q('Trong cồn hầu như không có ion nào.', 'There are hardly any ions in alcohol.')),
    k('a4', true, true, 'dung dịch K₂SO₄', 'K₂SO₄ solution', 1, q('K⁺ khó nhận electron, nước nhận thay.', 'K⁺ hardly takes electrons, so water does.')),
    k('a5', true, true, 'dung dịch MgCl₂', 'MgCl₂ solution', 1, q('Mg²⁺ cũng vậy, nước nhận trước.', 'Mg²⁺ is the same: water goes first.')),
    k('a6', true, false, 'dung dịch AgNO₃', 'AgNO₃ solution', 0, q('Ag⁺ có thế rất cao, nhận electron rất dễ.', 'Ag⁺ has a very high potential and takes electrons easily.'))
  ];
  var PLACE = [q('Nối vào cực âm', 'On the minus pole'), q('Nối vào cực dương', 'On the plus pole'), q('Hoà vào nước', 'Dissolved in the water')];
  function r(id, role, v, e, answer, why) { return { id: id, game: 'place', role: role, opts: PLACE, answer: answer, ask: q(v + ' đặt ở đâu?', 'Where does ' + e + ' go?'), why: why }; }
  var PLACES = [
    r('b1', 'salt', 'Mạ đồng: muối CuSO₄', 'CuSO₄, in copper plating,', 2, q('Dung dịch phải có sẵn ion đồng.', 'The solution needs copper ions in it.')),
    r('b2', 'object', 'Mạ đồng: chiếc chìa khoá sắt', 'the iron key, in copper plating,', 0, q('Ion dương chạy về cực âm rồi bám lên chìa.', 'Plus ions run to the minus pole and settle on the key.')),
    r('b3', 'object', 'Mạ bạc: cái nĩa', 'the fork, in silver plating,', 0, q('Vật cần phủ luôn nối vào cực âm.', 'What you want coated always goes on the minus pole.')),
    r('b4', 'metal', 'Mạ bạc: thanh bạc', 'the silver bar, in silver plating,', 1, q('Bạc tan ra ở cực dương, bù ion cho dung dịch.', 'Silver dissolves at the plus pole and tops up the ions.')),
    r('b5', 'metal', 'Làm sạch đồng: tấm đồng thô', 'the crude copper slab, in refining,', 1, q('Đồng thô tan ra, tạp chất rơi xuống đáy.', 'Crude copper dissolves and the dirt drops to the bottom.')),
    r('b6', 'salt', 'Mạ nickel: muối NiSO₄', 'NiSO₄, in nickel plating,', 2, q('Muốn phủ nickel thì trong nước phải có ion nickel.', 'To coat with nickel, the water needs nickel ions.'))
  ];
  var GAMES = [
    { id: 'cathode', task: 'c12el-t1', name: q('Ở cực âm có gì', 'At the minus pole'), rule: q('Kim loại rất hoạt động như K, Na, Mg, Al thì ion ở lại trong nước.', 'Very active metals such as K, Na, Mg and Al stay in water as ions.'), cases: CATHS },
    { id: 'place', task: 'c12el-t2', name: q('Đặt ở đâu', 'Where it goes'), rule: q('Kim loại tan ra ở cực dương, bám vào ở cực âm.', 'Metal dissolves at the plus pole and settles at the minus pole.'), cases: PLACES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    s += '<path d="M80,110 V236 Q80,252 96,252 H304 Q320,252 320,236 V110" fill="#dbeafe" stroke="' + INK + '" stroke-width="4"/>';
    s += '<rect x="130" y="70" width="20" height="140" fill="#64748b" stroke="' + INK + '" stroke-width="3"/><rect x="250" y="70" width="20" height="140" fill="#64748b" stroke="' + INK + '" stroke-width="3"/>';
    s += path('M140,70 V40 H172 M228,40 H260 V70', INK, 4) + '<rect x="172" y="22" width="56" height="36" rx="6" fill="#fbbf24" stroke="' + INK + '" stroke-width="3"/>' + path('M180,40 H192 M208,40 H220 M214,34 V46', INK, 4) + path('M102,90 H118', '#2563eb', 6) + path('M282,90 H298 M290,82 V98', '#dc2626', 6);
    if (!done) return s + big(200, 178, '?', RED, 50);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'cathode') s += n === 0 ? '<rect x="122" y="130" width="36" height="84" rx="8" fill="#f59e0b" stroke="' + INK + '" stroke-width="3"/>' : n === 1 ? dot(170, 190, 8, '#fff') + dot(176, 160, 9, '#fff') + dot(168, 132, 10, '#fff') + dot(112, 176, 8, '#fff') + dot(108, 144, 9, '#fff') : path('M182,142 L218,178 M218,142 L182,178', RED, 8);
    else s += n === 0 ? '<rect x="120" y="120" width="40" height="96" rx="8" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>' : n === 1 ? '<rect x="240" y="120" width="40" height="96" rx="8" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>' : dot(186, 150, 9, '#22c55e') + dot(212, 172, 9, '#22c55e') + dot(188, 200, 9, '#22c55e') + dot(216, 218, 9, '#22c55e');
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-electrolysis-w', '.c12el .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12el .wk-seg{flex-wrap:wrap}.c12el .wk-seg button{min-height:46px;min-width:48px}.c12el .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12el'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, CATHS: CATHS, PLACES: PLACES, cathode: cathode, place: place, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-electrolysis/pole-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
