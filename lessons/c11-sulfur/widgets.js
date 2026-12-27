/* Widget for c11-sulfur: (1) which sulfuric acid reacts, dilute or concentrated; (2) what you see when solutions meet.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  function go(x1, y1, x2, y2, c) { return KL.svg.arrow(x1, y1, x2, y2, c || INK, 6); }
  /** kind of x: metal potential in volts, film = passive in cold concentrated acid. */
  var E = { Cu: 0.34, Zn: -0.76, Fe: -0.44, Al: -1.66 }, FILM = { Fe: 1, Al: 1 };
  function dilute(x) { return x === 'NaOH' || (x in E && E[x] < 0); }
  function strong(x) { return !FILM[x]; }
  function meet(a, b) { var all = a.concat(b), has = function (k) { return all.indexOf(k) >= 0; }; return has('Ba') && has('SO4') ? 'solid' : has('H') && (has('CO3') || has('Zn')) ? 'gas' : 'none'; }
  function found(c) {
    if (c.game === 'two') return dilute(c.x) && strong(c.x) ? 2 : strong(c.x) ? 0 : 1;
    return ['solid', 'gas', 'none'].indexOf(meet(c.p, c.r));
  }
  var CUPS = [q('Chỉ acid đặc', 'Only the concentrated'), q('Chỉ acid loãng', 'Only the dilute'), q('Cả hai', 'Both')];
  function two(id, x, name, answer, ask, why) { return { id: id, game: 'two', x: x, name: name, opts: CUPS, answer: answer, ask: ask, why: why }; }
  var TWOS = [
    two('a1', 'Cu', q('Cu', 'Cu'), 0, q('Lá đồng: một cốc acid loãng, một cốc acid đặc và nóng. Cốc nào có phản ứng?', 'Copper foil: one cup of dilute acid, one of hot concentrated acid. Which reacts?'), q('H⁺ không lấy nổi electron của đồng. Acid đặc nóng thì lấy được, và thải khí SO₂.', 'H⁺ cannot take copper’s electrons. Hot concentrated acid can, and gives off SO₂.')),
    two('a2', 'NaOH', q('NaOH', 'NaOH'), 2, q('Dung dịch NaOH nhỏ vào hai cốc acid. Cốc nào có phản ứng?', 'NaOH solution is dripped into both acids. Which reacts?'), q('Loãng hay đặc thì vẫn là acid, nên đều gặp base.', 'Dilute or concentrated, both are acids and both meet a base.')),
    two('a3', 'Zn', q('Zn', 'Zn'), 2, q('Viên kẽm thả vào hai cốc acid. Cốc nào có phản ứng?', 'A zinc pellet goes into each acid. Which reacts?'), q('Cả hai, nhưng khí khác nhau: cốc loãng cho H₂, cốc đặc cho SO₂ là chính.', 'Both, but the gases differ: H₂ from the dilute, mostly SO₂ from the concentrated.')),
    two('a4', 'Fe', q('Fe', 'Fe'), 1, q('Đinh sắt thả vào hai cốc acid đều để nguội. Cốc nào có phản ứng?', 'An iron nail goes into each acid, both kept cold. Which reacts?'), q('Trong acid đặc nguội, sắt có ngay lớp oxide kín. Vì vậy người ta chở acid đặc bằng bồn thép.', 'In cold concentrated acid, iron gets a tight oxide layer. That is why it travels in steel tanks.')),
    two('a5', 'Al', q('Al', 'Al'), 1, q('Mẩu nhôm đã cạo sạch, hai cốc acid đều nguội. Cốc nào có phản ứng?', 'A freshly scraped bit of aluminium, both acids cold. Which reacts?'), q('Nhôm cũng bị thụ động như sắt.', 'Aluminium turns passive too, like iron.')),
    two('a6', 'sugar', q('đường', 'sugar'), 0, q('Rót hai loại acid lên đường trắng. Cốc nào hoá đen và phồng lên?', 'Pour each acid onto white sugar. Which one goes black and swells?'), q('Acid đặc rất háo nước. Acid loãng đã no nước rồi nên đường chỉ tan ra.', 'Concentrated acid craves water. Dilute acid has its fill, so the sugar just dissolves.'))
  ];
  var SEE = [q('Bột trắng lắng xuống', 'White powder settles'), q('Sủi bọt', 'It fizzes'), q('Không thấy gì', 'Nothing to see')];
  function mix(id, x, y, p, r, answer, ask, why) { return { id: id, game: 'mix', x: x, y: y, p: p, r: r, opts: SEE, answer: answer, ask: ask, why: why }; }
  var MIXES = [
    mix('b1', 'BaCl₂', 'KNO₃', ['Ba', 'Cl'], ['K', 'NO3'], 2, q('Trộn dung dịch BaCl₂ với dung dịch KNO₃. Con thấy gì?', 'Mix BaCl₂ and KNO₃ solutions. What do you see?'), q('Không cặp ion nào ghép thành chất khó tan.', 'No pair of ions makes anything insoluble.')),
    mix('b2', 'BaCl₂', 'Na₂SO₄', ['Ba', 'Cl'], ['Na', 'SO4'], 0, q('Trộn dung dịch BaCl₂ với dung dịch Na₂SO₄. Con thấy gì?', 'Mix BaCl₂ and Na₂SO₄ solutions. What do you see?'), q('Ba²⁺ gặp SO₄²⁻ là thành BaSO₄ trắng ngay.', 'As soon as Ba²⁺ meets SO₄²⁻ it makes white BaSO₄.')),
    mix('b3', 'Ba(NO₃)₂', 'H₂SO₄', ['Ba', 'NO3'], ['H', 'SO4'], 0, q('Trộn Ba(NO₃)₂ với H₂SO₄ loãng. Con thấy gì?', 'Mix Ba(NO₃)₂ with dilute H₂SO₄. What do you see?'), q('Vẫn là Ba²⁺ và SO₄²⁻, chỉ đổi bạn đi kèm.', 'It is still Ba²⁺ and SO₄²⁻, just with different partners.')),
    mix('b4', 'Na₂CO₃', 'H₂SO₄', ['Na', 'CO3'], ['H', 'SO4'], 1, q('Nhỏ H₂SO₄ loãng vào dung dịch Na₂CO₃. Con thấy gì?', 'Drip dilute H₂SO₄ into Na₂CO₃ solution. What do you see?'), q('H⁺ gặp CO₃²⁻ thì khí CO₂ bay lên.', 'H⁺ meets CO₃²⁻ and CO₂ rises.')),
    mix('b5', 'Zn', 'H₂SO₄', ['Zn'], ['H', 'SO4'], 1, q('Thả viên kẽm vào H₂SO₄ loãng. Con thấy gì?', 'Drop a zinc pellet into dilute H₂SO₄. What do you see?'), q('Bọt là khí hydrogen. ZnSO₄ tan nên nước vẫn trong.', 'The bubbles are hydrogen. ZnSO₄ dissolves, so the liquid stays clear.')),
    mix('b6', 'BaCl₂', 'HCl', ['Ba', 'Cl'], ['H', 'Cl'], 2, q('Trộn dung dịch BaCl₂ với HCl. Con thấy gì?', 'Mix BaCl₂ solution with HCl. What do you see?'), q('Thiếu SO₄²⁻ nên không có bột trắng. Nhờ vậy BaCl₂ phân biệt được hai acid.', 'With no SO₄²⁻ there is no powder. So BaCl₂ tells the two acids apart.'))
  ];
  var GAMES = [
    { id: 'two', task: 'c11su-t1', name: q('Loãng hay đặc?', 'Dilute or concentrated?'), rule: q('Hai cốc đều là H₂SO₄. Cốc nhạt là loãng, cốc sẫm là đặc. Chỉ xem trên màn hình.', 'Both cups hold H₂SO₄: pale is dilute, dark is concentrated. Watch on screen only.'), cases: TWOS },
    { id: 'mix', task: 'c11su-t2', name: q('Săn ion sulfate', 'Hunt the sulfate'), rule: q('Nhìn xem có những ion nào gặp nhau trong ống nghiệm.', 'Look at which ions meet in the test tube.'), cases: MIXES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function jar(x, y, w, h, c) { return '<rect x="' + (x + 2) + '" y="' + r1(y + h * 0.4) + '" width="' + (w - 4) + '" height="' + r1(h * 0.6 - 2) + '" fill="' + c + '"/>' + path('M' + x + ',' + y + ' V' + (y + h) + ' H' + (x + w) + ' V' + y, INK, 4); }
  function bubbles(x, y, n) { var s = '', i; for (i = 0; i < n; i++) s += '<circle cx="' + (x + (i % 3) * 26) + '" cy="' + (y - Math.floor(i / 3) * 24 - (i % 2) * 7) + '" r="8" fill="#fff" stroke="#0284c7" stroke-width="3"/>'; return s; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (c.game === 'two') {
      s += KL.svg.t(200, 38, c.name.vi, c.name.en, { size: 28, weight: 800, fill: INK }) + go(150, 54, 116, 92, INK) + go(250, 54, 284, 92, INK);
      s += jar(40, 104, 130, 130, '#fef9c3') + jar(230, 104, 130, 130, '#eab308');
      if (!done) return s;
      return s + '<g class="found" data-n="' + n + '" data-d="' + (dilute(c.x) ? 1 : 0) + '" data-s="' + (strong(c.x) ? 1 : 0) + '">' + (dilute(c.x) ? bubbles(78, 200, 6) : path('M80,200 H130', '#64748b', 6)) + (strong(c.x) ? bubbles(268, 200, 6) : path('M270,200 H320', '#64748b', 6)) + '</g>';
    }
    s += big(90, 76, c.x, INK, 27) + big(90, 124, '+', INK, 30) + big(90, 172, c.y, INK, 27) + go(172, 114, 220, 114, INK) + jar(250, 40, 110, 200, '#dbeafe');
    if (!done) return s;
    s += '<g class="found" data-n="' + n + '" data-see="' + meet(c.p, c.r) + '">';
    if (n === 0) for (i = 0; i < 15; i++) s += '<rect x="' + (257 + (i % 5) * 20) + '" y="' + (222 - Math.floor(i / 5) * 13) + '" width="16" height="10" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/>';
    if (n === 1) s += bubbles(278, 212, 9);
    if (n === 2) s += path('M280,190 H330', '#64748b', 6);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-sulfur-w', '.c11su .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11su .wk-seg{flex-wrap:wrap}.c11su .wk-seg button{min-height:46px;min-width:48px}.c11su .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11su'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, TWOS: TWOS, MIXES: MIXES, E: E, dilute: dilute, strong: strong, meet: meet, jar: jar, bubbles: bubbles, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-sulfur/sulfur-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
