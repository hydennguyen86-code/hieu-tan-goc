/* Widget for p11-bubble: (1) two rays meet again; (2) where a colour comes from.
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
  /** meet game: d = how far one ray lags, in wavelengths. source game: k = where the colour comes from. */
  function found(c) { var f = c.d % 1; return c.game === 'meet' ? (f === 0 ? 0 : f === 0.5 ? 1 : 2) : c.k; }
  var MEET = [q('Sáng nhất', 'Brightest'), q('Tắt hẳn', 'Goes dark'), q('Sáng vừa', 'In between')];
  function g1(id, d, answer, vi, e, why) { return { id: id, game: 'meet', d: d, opts: MEET, answer: answer, ask: q(vi, e), why: why }; }
  var MEETS = [
    g1('a1', 1, 0, 'Lệch đúng một bước sóng', 'Behind by exactly one wavelength', q('Đỉnh lại gặp đỉnh.', 'Crest meets crest again.')),
    g1('a2', 0.25, 2, 'Lệch một phần tư bước sóng', 'Behind by a quarter of a wavelength', q('Chỉ cộng với nhau được một phần.', 'They add up just in part.')),
    g1('a3', 0.75, 2, 'Lệch ba phần tư bước sóng', 'Behind by three quarters of a wavelength', q('Chưa khớp hẳn, cũng chưa ngược hẳn.', 'Neither in step nor fully opposed.')),
    g1('a4', 0.5, 1, 'Lệch nửa bước sóng', 'Behind by half a wavelength', q('Đỉnh gặp đáy, bù trừ hết.', 'Crest meets trough and they cancel.')),
    g1('a5', 1.5, 1, 'Lệch một bước rưỡi', 'Behind by one and a half wavelengths', q('Thừa trọn một bước thì kể như không, còn lại nửa bước.', 'A whole step changes nothing, so half a step is left.')),
    g1('a6', 2, 0, 'Lệch đúng hai bước sóng', 'Behind by exactly two wavelengths', q('Trọn bước thì vẫn khớp nhịp.', 'Whole steps stay in time.'))
  ];
  var FROM = [q('Lớp hay khía cực mỏng', 'Very thin layers or grooves'), q('Ánh sáng bị bẻ cong', 'Light being bent'), q('Chất màu', 'A dye or pigment')];
  function g2(id, k, answer, vi, e, why) { return { id: id, game: 'source', k: k, opts: FROM, answer: answer, ask: q(vi, e), why: why }; }
  var SOURCES = [
    g2('b1', 2, 2, 'Áo đỏ', 'A red shirt', q('Thuốc nhuộm giữ các màu khác lại.', 'The dye soaks up the other colours.')),
    g2('b2', 0, 0, 'Vết dầu loang trên đường ướt', 'An oil slick on a wet road', q('Lớp dầu chỉ dày cỡ bước sóng.', 'The oil is about as thick as a wavelength.')),
    g2('b3', 0, 0, 'Mặt sau đĩa CD', 'The back of a CD', q('Có hàng nghìn vòng rãnh sít nhau.', 'It has thousands of closely spaced tracks.')),
    g2('b4', 1, 1, 'Cầu vồng sau mưa', 'A rainbow after rain', q('Giọt nước bẻ mỗi màu một góc hơi khác.', 'Drops bend each colour by a slightly different angle.')),
    g2('b5', 1, 1, 'Dải màu sau lăng kính', 'The band of colours from a prism', q('Thuỷ tinh bẻ tia tím nhiều hơn tia đỏ.', 'Glass bends violet more than red.')),
    g2('b6', 2, 2, 'Lá cây xanh', 'A green leaf', q('Diệp lục nuốt đỏ và xanh dương, trả lại xanh lá.', 'Chlorophyll soaks up red and blue and gives back green.'))
  ];
  var GAMES = [
    { id: 'meet', task: 'p11bb-t1', name: q('Hai tia gặp lại', 'Two rays meet again'), rule: q('Hai tia cùng màu gặp lại nhau. Sáng hay tối?', 'Two rays of one colour meet again. Bright or dark?'), cases: MEETS },
    { id: 'source', task: 'p11bb-t2', name: q('Màu này từ đâu ra', 'Where is the colour from'), rule: q('Màu này do đâu mà có?', 'What makes this colour?'), cases: SOURCES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function wave(y, a, col) { var p = 'M50,' + y, i; for (i = 0; i < 3; i++) p += ' Q' + (75 + i * 100) + ',' + (y - a) + ' ' + (100 + i * 100) + ',' + y + ' Q' + (125 + i * 100) + ',' + (y + a) + ' ' + (150 + i * 100) + ',' + y; return path(p, col, 7); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, cols = ['#ef4444', '#facc15', '#22c55e', '#3b82f6'];
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'meet') return s + (n === 1 ? path('M50,137 H350', '#475569', 7) : wave(137, n === 0 ? 150 : 70, ORANGE)) + '</g>';
    if (n === 2) return s + '<circle cx="200" cy="137" r="70" fill="' + (c.id === 'b1' ? '#ef4444' : '#22c55e') + '"/></g>';
    if (n === 1) { s += path('M50,170 L150,137', '#64748b', 7); for (i = 0; i < 4; i++) s += path('M196,' + (125 + i * 8) + ' L340,' + (76 + i * 40), cols[i], 8); return s + '<path d="M174,70 L216,190 H132 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="4"/></g>'; }
    for (i = 0; i < 4; i++) s += '<rect x="60" y="' + (81 + i * 28) + '" width="280" height="28" fill="' + cols[i] + '"/>';
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-bubble-w', '.p11bb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11bb .wk-seg{flex-wrap:wrap}.p11bb .wk-seg button{min-height:46px;min-width:48px}.p11bb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11bb'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, MEETS: MEETS, SOURCES: SOURCES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-bubble/film', mount);
})(typeof window !== 'undefined' ? window : globalThis);
