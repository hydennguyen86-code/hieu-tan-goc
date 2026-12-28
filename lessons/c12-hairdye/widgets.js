/* Widget for c12-hairdye: (1) where hair colour sits; (2) which substance opens, oxidises or closes.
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
  /** place game: p = 0 outside the scales, 1 inside the core, 2 no colour added, pigment lost. job game: j = 0 opens scales (base), 1 oxidises, 2 closes scales (acid). */
  function found(c) { return c.game === 'place' ? c.p : c.j; }
  var PLACE = [q('Màu bám ngoài lớp vảy', 'Colour sits on the scales'), q('Màu nằm trong lõi', 'Colour sits in the core'), q('Không thêm màu, chỉ mất bớt', 'None added, just some lost')];
  function g1(id, p, answer, vi, e, why) { return { id: id, game: 'place', p: p, opts: PLACE, answer: answer, ask: q(vi, e), why: why }; }
  var HAIRS = [
    g1('a1', 0, 0, 'Phấn màu chà lên tóc đêm Trung thu', 'Hair chalk rubbed on for a festival night', q('Gội một lần là sạch.', 'One wash and it is gone.')),
    g1('a2', 2, 2, 'Kem tẩy làm tóc đen thành vàng nhạt', 'Bleach cream turning black hair pale yellow', q('Melanin bị phá, tóc cũng yếu đi.', 'Melanin is destroyed, and the hair weakens.')),
    g1('a3', 2, 2, 'Tóc ngả nâu sau cả mùa hè phơi nắng', 'Hair browner after a summer in the sun', q('Tia UV và oxygen phá dần melanin.', 'UV and oxygen slowly break melanin down.')),
    g1('a4', 1, 1, 'Phủ bạc bằng loại trộn hai chai', 'Covering grey with a two-bottle mix', q('Loại hai chai làm ra màu ngay trong sợi tóc.', 'Two-bottle kinds make the colour inside the hair.')),
    g1('a5', 1, 1, 'Nhuộm nâu ở tiệm, gội hai tháng vẫn còn', 'Salon brown, still there after two months of washing', q('Muốn hết thì chờ tóc mọc rồi cắt.', 'To be rid of it, let the hair grow and cut it.')),
    g1('a6', 0, 0, 'Keo xịt màu “gội một lần là trôi”', 'Colour spray that “rinses out in one wash”', q('Hạt màu chỉ dính vào mặt sợi tóc.', 'The pigment just sticks to the surface.'))
  ];
  var JOB = [q('Mở lớp vảy', 'Opens the scales'), q('Oxi hoá', 'Oxidises'), q('Khép lớp vảy', 'Closes the scales')];
  function g2(id, j, answer, vi, e, why) { return { id: id, game: 'job', j: j, opts: JOB, answer: answer, ask: q(vi, e), why: why }; }
  var JOBS = [
    g2('b1', 2, 2, 'Dầu xả pH 4', 'Conditioner at pH 4', q('Môi trường hơi acid làm sợi tóc co gọn lại.', 'Slight acid makes the hair shrink neatly.')),
    g2('b2', 0, 0, 'Ammonia, mùi khai trong kem nhuộm', 'Ammonia, the sharp smell in dye cream', q('Base làm sợi tóc phồng lên.', 'A base makes the hair swell.')),
    g2('b3', 0, 0, 'Ethanolamine, base ít mùi thay ammonia', 'Ethanolamine, a milder-smelling base', q('“Không ammonia” vẫn là có base.', '“Ammonia-free” still contains a base.')),
    g2('b4', 1, 1, 'H₂O₂ làm melanin nhạt màu', 'H₂O₂ making melanin paler', q('Melanin mất electron, mất luôn màu.', 'Melanin loses electrons and its colour.')),
    g2('b5', 1, 1, 'Oxygen làm lát táo cắt ra hoá nâu', 'Oxygen browning a cut apple', q('Phenol trong táo cũng ghép lại thành phân tử có màu.', 'Phenols in apple also join into coloured molecules.')),
    g2('b6', 2, 2, 'Nước giấm thật loãng xả sau khi gội', 'Very dilute vinegar as a rinse', q('Acid yếu, pha loãng, và tránh mắt.', 'A weak acid, well diluted, kept from the eyes.'))
  ];
  var GAMES = [
    { id: 'place', task: 'c12hd-t1', name: q('Màu ở chỗ nào', 'Where is the colour'), rule: q('Màu tóc này từ đâu mà có?', 'Where does this hair colour come from?'), cases: HAIRS },
    { id: 'job', task: 'c12hd-t2', name: q('Chất này làm gì', 'What does it do'), rule: q('Chất in trong câu làm việc nào?', 'Which job does this substance do?'), cases: JOBS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c), i;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'place') {
      s += '<rect x="130" y="24" width="140" height="226" rx="10" fill="' + (n === 2 ? '#fef08a' : '#a16207') + '" stroke="' + INK + '" stroke-width="9"/>';
      for (i = 0; i < 4; i += 1) {
        if (n === 0) s += '<rect x="96" y="' + (42 + i * 52) + '" width="28" height="28" rx="6" fill="' + BLUE + '"/><rect x="276" y="' + (42 + i * 52) + '" width="28" height="28" rx="6" fill="' + BLUE + '"/>';
        if (n === 1) s += '<circle cx="' + (i % 2 ? 226 : 174) + '" cy="' + (56 + i * 52) + '" r="18" fill="' + BLUE + '" stroke="#fff" stroke-width="4"/>';
      }
      return s + '</g>';
    }
    s += '<rect x="140" y="40" width="120" height="196" fill="#a16207" stroke="' + INK + '" stroke-width="8"/>';
    if (n === 0) s += path('M136,76 L84,44 M136,136 L84,104 M136,196 L84,164 M264,76 L316,44 M264,136 L316,104 M264,196 L316,164', ORANGE, 13);
    if (n === 1) s += '<circle cx="200" cy="138" r="40" fill="#fff" stroke="' + INK + '" stroke-width="7"/>' + big(200, 153, 'O', RED, 44);
    if (n === 2) s += path('M126,56 V94 M126,116 V154 M126,176 V214 M274,56 V94 M274,116 V154 M274,176 V214', GREEN, 13);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-hairdye-w', '.c12hd .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12hd .wk-seg{flex-wrap:wrap}.c12hd .wk-seg button{min-height:46px;min-width:48px}.c12hd .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12hd'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, HAIRS: HAIRS, JOBS: JOBS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-hairdye/strand-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
