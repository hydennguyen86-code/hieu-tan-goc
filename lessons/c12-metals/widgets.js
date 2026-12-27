/* Widget for c12-metals: (1) metal with cold water or dilute acid by potential; (2) which physical property a use needs.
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
  /** Standard potentials in hundredths of a volt. react game: very low = cold water is enough, below hydrogen = needs acid, above = neither. use game: which physical property does the job. */
  var E0 = { K: -292, Na: -271, Ca: -284, Zn: -76, Fe: -44, Cu: 34, Ag: 80 };
  function react(c) { return E0[c.metal] < -260 ? 0 : E0[c.metal] < 0 ? 1 : 2; }
  function use(c) { return c.need === 'carry' ? 0 : c.need === 'shape' ? 1 : 2; }
  function found(c) { return c.game === 'react' ? react(c) : use(c); }
  var REACT = [q('Sủi khí ngay trong nước lạnh', 'Fizzes in cold water'), q('Phải có acid loãng mới sủi', 'Fizzes in dilute acid only'), q('Cả hai đều không sủi', 'Fizzes in neither')];
  function m(id, metal, v, e, answer, why) { return { id: id, game: 'react', metal: metal, opts: REACT, answer: answer, ask: q('Thả một mẩu ' + v + ' vào nước lạnh, rồi vào HCl loãng. Con thấy gì?', 'Put a bit of ' + e + ' in cold water, then in dilute HCl. What do you see?'), why: why }; }
  var REACTS = [
    m('a1', 'Na', 'sodium', 'sodium', 0, q('Na chạy trên mặt nước, sủi khí rất mạnh.', 'Na darts about on the water, fizzing hard.')),
    m('a2', 'Ag', 'bạc', 'silver', 2, q('Bạc có thế cao hơn hydrogen.', 'Silver has a higher potential than hydrogen.')),
    m('a3', 'Cu', 'đồng', 'copper', 2, q('Đồng cũng đứng trên mốc hydrogen.', 'Copper too sits above the hydrogen mark.')),
    m('a4', 'Zn', 'kẽm', 'zinc', 1, q('Kẽm thấp hơn hydrogen, nhưng chưa đủ thấp để sủi trong nước lạnh.', 'Zinc is below hydrogen, but not low enough to fizz in cold water.')),
    m('a5', 'Fe', 'sắt', 'iron', 1, q('Đinh sắt trong nước chỉ gỉ dần, trong acid mới sủi khí.', 'An iron nail just rusts in water; in acid it fizzes.')),
    m('a6', 'Ca', 'calcium', 'calcium', 0, q('Ca chìm xuống, sủi khí, nước đục dần.', 'Ca sinks, fizzes and turns the water cloudy.'))
  ];
  var USE = [q('Dẫn điện, dẫn nhiệt', 'Carries heat and current'), q('Uốn, dát được', 'Bends and flattens'), q('Có ánh kim', 'Shines')];
  function u(id, need, v, e, answer, why) { return { id: id, game: 'use', need: need, opts: USE, answer: answer, ask: q(v + ': cần nhất tính nào của kim loại?', e + ': which metal property matters most?'), why: why }; }
  var USES = [
    u('b1', 'shine', 'Lớp bạc sau tấm gương', 'The silver layer behind a mirror', 2, q('Electron tự do hắt ánh sáng trở lại.', 'Free electrons throw the light back.')),
    u('b2', 'carry', 'Đáy chảo bằng nhôm', 'The aluminium base of a pan', 0, q('Nhiệt lan khắp đáy, thức ăn chín đều.', 'Heat spreads over the base and food cooks evenly.')),
    u('b3', 'carry', 'Chân cắm của củ sạc', 'The pins of a charger', 0, q('Dòng điện phải qua dễ dàng.', 'Current has to pass easily.')),
    u('b4', 'shape', 'Giấy bạc gói đồ nướng', 'Foil around grilled food', 1, q('Cán mỏng như giấy mà không vỡ.', 'It is rolled thin as paper without cracking.')),
    u('b5', 'shape', 'Cái kẹp giấy', 'A paper clip', 1, q('Bẻ cong mà không gãy.', 'You can bend it and it does not snap.')),
    u('b6', 'shine', 'Trang trí trên áo dài bằng sợi kim tuyến', 'Metallic thread on a dress', 2, q('Người ta chọn nó vì nó lấp lánh.', 'People choose it because it glitters.'))
  ];
  var GAMES = [
    { id: 'react', task: 'c12ml-t1', name: q('Ai sủi khí', 'Who fizzes'), rule: q('Thế điện cực càng thấp thì kim loại càng dễ nhường electron.', 'The lower the potential, the more easily a metal gives electrons.'), cases: REACTS },
    { id: 'use', task: 'c12ml-t2', name: q('Nhờ tính nào', 'Which property'), rule: q('Hỏi: món đồ này hỏng việc khi thiếu tính nào?', 'Ask: without which property would this item fail?'), cases: USES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function beaker(x, on) { var s = '<path d="M' + x + ',90 V220 Q' + x + ',236 ' + (x + 16) + ',236 H' + (x + 104) + ' Q' + (x + 120) + ',236 ' + (x + 120) + ',220 V90" fill="#dbeafe" stroke="' + INK + '" stroke-width="4"/><rect x="' + (x + 42) + '" y="196" width="36" height="28" rx="6" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>'; return on ? s + dot(x + 40, 170, 8, '#fff') + dot(x + 62, 150, 9, '#fff') + dot(x + 82, 172, 8, '#fff') + dot(x + 48, 126, 10, '#fff') + dot(x + 78, 122, 9, '#fff') : s; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'react') {
      s += beaker(56, done && n === 0) + beaker(224, done && n < 2) + big(116, 66, 'H₂O', '#2563eb', 30) + big(284, 66, 'HCl', '#dc2626', 30);
      return done ? s + '<g class="found" data-n="' + n + '"></g>' : s + big(200, 160, '?', RED, 50);
    }
    for (var r = 0; r < 3; r += 1) for (var k = 0; k < 5; k += 1) s += dot(90 + k * 55 + (done && n === 1 && r === 0 ? 28 : 0), 84 + r * 55, 17, '#fbbf24');
    if (!done) return s + big(362, 60, '?', RED, 50);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) s += path('M62,112 H330 M318,102 L330,112 L318,122 M62,167 H330 M318,157 L330,167 L318,177', '#2563eb', 5);
    if (n === 1) s += path('M130,42 H270 M258,32 L270,42 L258,52', '#16a34a', 6);
    if (n === 2) s += path('M120,20 L180,56 L240,20 M226,20 L240,20 L236,33', '#f59e0b', 6);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-metals-w', '.c12ml .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12ml .wk-seg{flex-wrap:wrap}.c12ml .wk-seg button{min-height:46px;min-width:48px}.c12ml .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12ml'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, REACTS: REACTS, USES: USES, react: react, use: use, E0: E0, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-metals/metal-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
