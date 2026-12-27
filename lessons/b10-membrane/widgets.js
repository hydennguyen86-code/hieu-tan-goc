/* Widget for b10-membrane: (1) which way water moves; (2) which way a substance gets through.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kJ|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** Water goes to the side with more solute; no net flow when equal. 0 into the cell, 1 out of it, 2 even. */
  function found(c) { return c.game === 'water' ? (c.out < c.inn ? 0 : c.out > c.inn ? 1 : 2) : c.up || c.big ? 2 : c.oily ? 0 : 1; }
  var FLOW = [q('Vào tế bào', 'Into the cell'), q('Ra khỏi tế bào', 'Out of the cell'), q('Vào ra bằng nhau', 'In and out equally')];
  function bath(id, inn, out, answer, ask, why) { return { id: id, game: 'water', inn: inn, out: out, opts: FLOW, answer: answer, ask: ask, why: why }; }
  var BATHS = [
    bath('o1', 6, 0, 0, q('Trong tế bào có 6 hạt tan, ngoài là nước cất. Nước đi đâu?', 'There are 6 solute dots inside and pure water outside. Where does water go?'), q('Bên trong có nhiều hạt tan hơn nên kéo nước vào.', 'Inside has more solute, so it draws water in.')),
    bath('o2', 4, 4, 2, q('Trong có 4 hạt tan, ngoài cũng 4. Nước đi đâu?', 'There are 4 solute dots inside and 4 outside. Where does water go?'), q('Nước vẫn qua lại, chỉ là hai chiều bằng nhau.', 'Water still crosses, but equally both ways.')),
    bath('o3', 7, 7, 2, q('Trong 7 hạt tan, ngoài 7. Nước đi đâu?', 'There are 7 solute dots inside and 7 outside. Where does water go?'), q('Nhiều hay ít không quan trọng, chỉ cần bằng nhau.', 'High or low does not matter, just that they match.')),
    bath('o4', 3, 9, 1, q('Trong 3 hạt tan, ngoài 9. Nước đi đâu?', 'There are 3 solute dots inside and 9 outside. Where does water go?'), q('Bên ngoài kéo mạnh hơn, tế bào teo lại.', 'Outside pulls harder and the cell shrinks.')),
    bath('o5', 5, 8, 1, q('Trong 5 hạt tan, ngoài 8. Nước đi đâu?', 'There are 5 solute dots inside and 8 outside. Where does water go?'), q('Chênh ít hơn thì teo ít hơn, nhưng vẫn là đi ra.', 'A smaller gap means less shrinking, but it is still outward.')),
    bath('o6', 8, 2, 0, q('Trong 8 hạt tan, ngoài 2. Nước đi đâu?', 'There are 8 solute dots inside and 2 outside. Where does water go?'), q('Tế bào phồng lên.', 'The cell swells.'))
  ];
  var DOORS = [q('Lách qua lớp lipid', 'Slip through the lipid'), q('Qua kênh, không tốn ATP', 'Through a channel, no ATP'), q('Phải tốn ATP', 'ATP must be spent')];
  function ride(id, tag, oily, up, large, answer, ask, why) { return { id: id, game: 'door', tag: tag, oily: oily, up: up, big: large, opts: DOORS, answer: answer, ask: ask, why: why }; }
  var RIDES = [
    ride('r1', 'K⁺', false, true, false, 2, q('K⁺ đi từ nơi ít vào nơi đã nhiều K⁺. Đi bằng cách nào?', 'K⁺ moves from where it is scarce to where it is plentiful. How?'), q('Đi ngược dốc nồng độ thì phải có máy bơm.', 'Going up the gradient takes a pump.')),
    ride('r2', 'O₂', true, false, false, 0, q('O₂, nhỏ và không mang điện, đi từ nơi nhiều sang nơi ít. Đi bằng cách nào?', 'O₂, small and uncharged, moves from more to less. How?'), q('Đuôi lipid không cản được nó.', 'The lipid tails do not stop it.')),
    ride('r3', 'CO₂', true, false, false, 0, q('CO₂, nhỏ và không mang điện, đi từ nơi nhiều sang nơi ít. Đi bằng cách nào?', 'CO₂, small and uncharged, moves from more to less. How?'), q('Nhờ vậy phổi thải CO₂ mà không tốn sức ở màng.', 'So lungs clear CO₂ at no cost to the membrane.')),
    ride('r4', 'Na⁺', false, false, false, 1, q('Na⁺ mang điện, đi từ nơi nhiều sang nơi ít. Đi bằng cách nào?', 'Na⁺ is charged and moves from more to less. How?'), q('Mang điện thì không lách qua đuôi dầu được, phải có cửa.', 'A charge cannot pass the oily tails; it needs a door.')),
    ride('r5', 'C₆H₁₂O₆', false, false, false, 1, q('Glucose ưa nước, đi từ máu (nhiều) vào tế bào (ít). Đi bằng cách nào?', 'Glucose loves water and moves from blood (more) into a cell (less). How?'), q('Protein vận chuyển mở cửa cho nó, xuôi dốc nên miễn phí.', 'A carrier protein lets it in; downhill is free.')),
    ride('r6', '1 µm', false, false, true, 2, q('Bạch cầu nuốt một vi khuẩn dài 1 µm. Đi bằng cách nào?', 'A white blood cell takes in a germ 1 µm long. How?'), q('To thế thì cả màng phải ôm lấy và gói lại thành túi.', 'Something that big has to be wrapped by the membrane itself.'))
  ];
  var GAMES = [
    { id: 'water', task: 'b10me-t1', name: q('Nước đi đâu?', 'Where does water go?'), rule: q('Nước đi về phía có nhiều hạt tan hơn.', 'Water moves to the side with more solute.'), cases: BATHS },
    { id: 'door', task: 'b10me-t2', name: q('Qua cửa nào?', 'Which way through?'), rule: q('Nhìn ba điều: ưa dầu không, xuôi hay ngược dốc, to cỡ nào.', 'Check three things: does it like oil, is it downhill, how big is it.'), cases: RIDES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  /** Cell in a bath; inn and out solute dots; r = radius. */
  function cell(x, y, r, inn, out, w, h) {
    var s = '<rect x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="10" fill="#dbeafe" stroke="' + INK + '" stroke-width="3"/><circle class="cell" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fee2e2" stroke="#b91c1c" stroke-width="5"/>', i, a, side, row;
    for (i = 0; i < inn; i++) { a = i * 2.4; s += '<circle class="in" cx="' + r1(x + r * 0.62 * Math.sqrt((i + 0.3) / inn) * Math.cos(a)) + '" cy="' + r1(y + r * 0.62 * Math.sqrt((i + 0.3) / inn) * Math.sin(a)) + '" r="5" fill="#7c3aed"/>'; }
    for (i = 0; i < out; i++) { side = i % 2 ? 1 : -1; row = Math.floor(i / 2); s += '<circle class="out" cx="' + r1(x + side * (w / 2 - 16 - (row % 2) * 14)) + '" cy="' + r1(y - h / 2 + 18 + row * (h - 36) / 4) + '" r="5" fill="#7c3aed"/>'; }
    return s;
  }
  function wall(y) { var s = '', i; for (i = 0; i < 15; i++) if (i < 6 || i > 8) s += dot(30 + i * 24.3, y, 9, '#60a5fa') + dot(30 + i * 24.3, y + 64, 9, '#60a5fa') + path('M' + r1(27 + i * 24.3) + ',' + (y + 9) + ' v20 M' + r1(33 + i * 24.3) + ',' + (y + 9) + ' v20 M' + r1(27 + i * 24.3) + ',' + (y + 55) + ' v-20 M' + r1(33 + i * 24.3) + ',' + (y + 55) + ' v-20', '#ca8a04', 2.5); return s; }
  function gate(y, c) { return '<rect x="172" y="' + (y - 10) + '" width="18" height="84" rx="8" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/><rect x="210" y="' + (y - 10) + '" width="18" height="84" rx="8" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function draw(c, done) {
    var n = found(c), s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'water') {
      s += cell(200, 112, done ? [80, 44, 62][n] : 62, c.inn, c.out, 340, 184);
      return s + (done ? '<g class="found" data-n="' + n + '">' + (n === 2 ? KL.svg.t(200, 236, 'giữ nguyên', 'no change', { size: 22, weight: 800, fill: RED }) : '') + '</g>' : '');
    }
    s += big(200, 46, c.tag, RED, 28) + wall(110) + (c.big ? '' : gate(110, done ? (n === 2 ? '#fca5a5' : n === 1 ? '#86efac' : '#cbd5e1') : '#cbd5e1'));
    if (!done) return s;
    return s + '<g class="found" data-n="' + n + '">' + (c.big ? path('M172,110 q-14,104 28,104 q42,0 28,-104', '#60a5fa', 8) + dot(200, 170, 20, GREEN) : n === 0 ? KL.svg.arrow(115, 66, 115, 222, RED, 6) : KL.svg.arrow(200, 66, 200, 222, RED, 6)) + (n === 2 ? big(290, 230, '− ATP', ORANGE, 28) : '') + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-membrane-w', '.b10me .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10me .wk-seg{flex-wrap:wrap}.b10me .wk-seg button{min-height:46px;min-width:48px}.b10me .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10me'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, BATHS: BATHS, RIDES: RIDES, cell: cell, wall: wall, gate: gate, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-membrane/door-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
