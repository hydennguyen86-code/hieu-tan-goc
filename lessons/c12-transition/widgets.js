/* Widget for c12-transition: (1) colour of an ion in water; (2) iron, copper or titanium for a job.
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
  /** colour game: not a transition metal ion = colourless; a listed blue or green ion; otherwise yellow-brown or purple. metal game: rusts = iron; carries current best = copper; else titanium. */
  function colour(c) { return !c.trans ? 1 : c.cool ? 0 : 2; }
  function metal(c) { return c.conduct ? 1 : c.rust ? 0 : 2; }
  function found(c) { return c.game === 'colour' ? colour(c) : metal(c); }
  var CT = [q('Xanh lam hoặc lục', 'Blue or green'), q('Không màu', 'Colourless'), q('Vàng nâu hoặc tím', 'Yellow-brown or purple')];
  function m(id, trans, cool, ion, fill, v, e, answer, why) { return { id: id, game: 'colour', trans: trans, cool: cool, ion: ion, fill: fill, opts: CT, answer: answer, ask: q(v + '. Ly nước màu gì?', e + '. What colour is the water?'), why: why }; }
  var COLOURS = [
    m('a1', true, true, 'Cu²⁺', '#38bdf8', 'Hoà CuSO₄', 'Dissolve CuSO₄', 0, q('Xanh lam. Muối đồng này rất độc với cá.', 'Blue. This copper salt is very toxic to fish.')),
    m('a2', true, false, 'MnO₄⁻', '#a21caf', 'Hoà thuốc tím KMnO₄', 'Dissolve KMnO₄', 2, q('Một hạt nhỏ đủ làm tím cả ly.', 'One tiny grain turns the whole glass purple.')),
    m('a3', true, false, 'Fe³⁺', '#d97706', 'Hoà FeCl₃', 'Dissolve FeCl₃', 2, q('Vàng nâu, giống vệt rỉ trên áo.', 'Yellow-brown, like a rust stain on a shirt.')),
    m('a4', false, false, 'Na⁺', '#f8fafc', 'Hoà muối ăn NaCl', 'Dissolve table salt, NaCl', 1, q('Sodium ở nhóm IA, không phải kim loại chuyển tiếp.', 'Sodium is in Group IA, not a transition metal.')),
    m('a5', false, false, 'Ca²⁺', '#f8fafc', 'Hoà CaCl₂', 'Dissolve CaCl₂', 1, q('Calcium ở nhóm IIA, ion của nó không có electron 3d.', 'Calcium is in Group IIA; its ion has no 3d electrons.')),
    m('a6', true, true, 'Ni²⁺', '#4ade80', 'Hoà NiSO₄, muối dùng để mạ', 'Dissolve NiSO₄, a plating salt', 0, q('Màu lục.', 'Green.'))
  ];
  var MT = [q('Iron (Fe)', 'Iron (Fe)'), q('Copper (Cu)', 'Copper (Cu)'), q('Titanium (Ti)', 'Titanium (Ti)')];
  function r(id, rust, conduct, v, e, answer, why) { return { id: id, game: 'metal', rust: rust, conduct: conduct, opts: MT, answer: answer, ask: q(v + '. Kim loại nào?', e + '. Which metal?'), why: why }; }
  var METALS = [
    r('b1', false, false, 'Khớp háng nhân tạo: nhẹ, bền, nằm yên trong người', 'An artificial hip: light, strong, at rest in the body', 2, q('Lớp oxide mỏng giữ cho nó không bị ăn mòn.', 'A thin oxide layer keeps it from corroding.')),
    r('b2', true, false, 'Cốt trong cột nhà, phải bọc kín bê tông', 'Bars inside a house pillar, sealed in concrete', 0, q('Bê tông nứt, nước vào là cốt thép rỉ.', 'If the concrete cracks and water gets in, the steel rusts.')),
    r('b3', true, false, 'Rẻ, nhiều, để ngoài mưa thì rỉ', 'Cheap and plentiful, but rusts in the rain', 0, q('Đây là kim loại con người dùng nhiều nhất.', 'It is the metal people use the most.')),
    r('b4', false, true, 'Lõi dây điện trong tường', 'The core of wires in the wall', 1, q('Dẫn điện chỉ kém silver một chút.', 'It conducts just a little less well than silver.')),
    r('b5', false, true, 'Ống dẫn ga lạnh màu đỏ cam của máy lạnh', 'Orange-red gas pipes of an air conditioner', 1, q('Dẫn nhiệt tốt, lại dễ uốn.', 'It carries heat well and bends easily.')),
    r('b6', false, false, 'Oxide trắng của nó có trong sơn và kem chống nắng', 'Its white oxide is in paint and sunscreen', 2, q('TiO₂ trắng và che phủ rất tốt.', 'TiO₂ is white and covers very well.'))
  ];
  var GAMES = [
    { id: 'colour', task: 'c12tm-t1', name: q('Ion này màu gì', 'Ion colours'), rule: q('Cu²⁺, Ni²⁺: lam, lục. Fe³⁺, MnO₄⁻: vàng nâu, tím. Nhóm IA, IIA: không màu.', 'Cu²⁺, Ni²⁺: blue, green. Fe³⁺, MnO₄⁻: yellow-brown, purple. Groups IA, IIA: colourless.'), cases: COLOURS },
    { id: 'metal', task: 'c12tm-t2', name: q('Chọn kim loại', 'Pick the metal'), rule: q('Iron rẻ mà rỉ, copper dẫn điện và nhiệt tốt, titanium nhẹ và không rỉ.', 'Iron is cheap but rusts, copper carries current and heat, titanium is light and rust-free.'), cases: METALS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'colour') {
      s += '<path d="M130,50 V210 Q130,236 156,236 H244 Q270,236 270,210 V50" fill="#fff" stroke="' + INK + '" stroke-width="4"/>';
      if (!done) return s + big(200, 166, '?', RED, 64);
      return s + '<g class="found" data-n="' + n + '"><path d="M133,100 V210 Q133,233 156,233 H244 Q267,233 267,210 V100 Z" fill="' + c.fill + '"/>' + '<rect x="146" y="140" width="108" height="56" rx="10" fill="#fff"/>' + big(200, 179, c.ion, INK, 28) + '</g>';
    }
    s += '<path d="M80,190 L116,90 H284 L320,190 Z" fill="' + (done ? ['#94a3b8', '#ea8a4b', '#e2e8f0'][n] : '#fff') + '" stroke="' + INK + '" stroke-width="4"/>';
    if (!done) return s + big(200, 162, '?', RED, 64);
    return s + '<g class="found" data-n="' + n + '">' + big(200, 158, ['Fe', 'Cu', 'Ti'][n], INK, 52) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-transition-w', '.c12tm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12tm .wk-seg{flex-wrap:wrap}.c12tm .wk-seg button{min-height:46px;min-width:48px}.c12tm .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12tm'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, COLOURS: COLOURS, METALS: METALS, colour: colour, metal: metal, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-transition/colour-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
