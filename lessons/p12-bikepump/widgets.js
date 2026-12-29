/* Widget for p12-bikepump: (1) what makes a bicycle pump run hotter or cooler; (2) pumping tyres safely.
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
  /** k = found result of game one, w = found result of game two */
  function found(c) { return c.game === 'heat' ? c.k : c.w; }
  var ENDS = [q('Nóng hơn', 'Hotter'), q('Không đổi', 'No change'), q('Bớt nóng', 'Cooler')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'heat', k: k, opts: ENDS, answer: answer, ask: q(vi, e), why: why }; }
  var HEAT = [
    g1('a1', 0, 0, 'Đẩy dồn dập, không nghỉ tay', 'Pumping hard with no rest', q('Nhiệt chưa kịp thoát thì cú nén sau đã tới.', 'The next stroke comes before heat can escape.')),
    g1('a2', 2, 2, 'Quấn khăn ướt quanh thân bơm', 'Wrapping a wet cloth round the barrel', q('Khăn lấy bớt nhiệt đi.', 'The cloth carries heat away.')),
    g1('a3', 2, 2, 'Nghỉ thật lâu sau mỗi lần đẩy', 'Resting a long while after each stroke', q('Kim loại có thì giờ nguội lại.', 'The metal has time to cool.')),
    g1('a4', 1, 1, 'Dán hình siêu nhân lên cán bơm', 'Putting a superhero sticker on the handle', q('Siêu nhân không đẩy giùm con đâu.', 'The superhero will not pump for you.')),
    g1('a5', 1, 1, 'Đặt tên cái bơm là Hì Hục', 'Naming the pump Huffy', q('Tên vui, khí bên trong y vậy.', 'A fun name, the same air inside.')),
    g1('a6', 0, 0, 'Lốp gần căng mà vẫn bơm tiếp', 'Pumping on when the tyre is nearly full', q('Áp suất cao thì mỗi cú đẩy tốn nhiều công hơn.', 'At high pressure each stroke takes more work.'))
  ];
  var MEANS = [q('Nên làm', 'Do it'), q('Không ích gì', 'No use'), q('Nguy hiểm, đừng làm', 'Dangerous, do not')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'safe', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var SAFE = [
    g2('b1', 2, 2, 'Bơm tới khi lốp cứng như đá, không xem số', 'Pumping until the tyre is rock hard, never checking', q('Lốp quá căng có thể nổ sát mặt.', 'An overfilled tyre can burst near your face.')),
    g2('b2', 0, 0, 'Xem mức áp suất in trên thành lốp', 'Reading the pressure printed on the tyre wall', q('Con số đó cho biết bơm tới đâu là đủ.', 'That figure tells you when to stop.')),
    g2('b3', 0, 0, 'Vặn nắp van lại sau khi bơm', 'Putting the valve cap back on', q('Bụi và nước không chui vào van.', 'Dust and water stay out of the valve.')),
    g2('b4', 1, 1, 'Đếm to từng cú đẩy', 'Counting each stroke out loud', q('Đỡ chán, lốp không căng nhanh hơn.', 'Less boring, but the tyre fills no faster.')),
    g2('b5', 1, 1, 'Chúc bánh xe ăn no', 'Wishing the wheel a good meal', q('Bánh xe chỉ ăn không khí thôi.', 'It lives on nothing but air.')),
    g2('b6', 2, 2, 'Chĩa vòi bơm vào tai bạn', 'Pointing the hose into a friend’s ear', q('Luồng khí mạnh có thể làm rách màng nhĩ.', 'A strong jet can tear the eardrum.'))
  ];
  var GAMES = [
    { id: 'heat', task: 'p12bk-t1', name: q('Bơm nóng hay nguội', 'Hot or cool pump'), rule: q('Thân bơm sẽ ra sao?', 'What happens to the pump barrel?'), cases: HEAT },
    { id: 'safe', task: 'p12bk-t2', name: q('Bơm xe an toàn', 'Pumping safely'), rule: q('Việc này thì sao?', 'What about this?'), cases: SAFE }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fee2e2"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'heat') {
      s += '<path d="M110,66 H190 M150,66 V112" fill="none" stroke="' + INK + '" stroke-width="13"/><path d="M130,112 H170 V204 H130 Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="7"/><path d="M130,172 H170 V204 H130 Z" fill="#ef4444" stroke="' + INK + '" stroke-width="7"/><path d="M106,210 H194 M170,192 Q210,192 208,160" fill="none" stroke="' + INK + '" stroke-width="8"/>';
      if (n === 0) return s + path('M286,130 L308,154 L350,100', '#16a34a', 13) + '</g>';
      if (n === 1) return s + path('M288,130 H350', '#94a3b8', 15) + '</g>';
      return s + path('M292,104 L342,154 M342,104 L292,154', '#dc2626', 13) + '</g>';
    }
    if (n === 0) return s + path('M120,142 L178,196 L286,84', GREEN, 24) + '</g>';
    if (n === 1) return s + path('M126,137 H274', '#94a3b8', 24) + '</g>';
    return s + path('M138,76 L262,200 M262,76 L138,200', RED, 24) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-bikepump-w', '.p12bk .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12bk .wk-seg{flex-wrap:wrap}.p12bk .wk-seg button{min-height:46px;min-width:48px}.p12bk .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12bk'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, HEAT: HEAT, SAFE: SAFE, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-bikepump/pump-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
