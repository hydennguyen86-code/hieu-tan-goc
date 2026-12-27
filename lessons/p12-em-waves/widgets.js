/* Widget for p12-em-waves: (1) wavelength to kind of wave; (2) wavelength from frequency.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (nm|cm|MHz|GHz|m|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** kind game: wavelength in nanometres to a family of waves. long game: wavelength = 300 / frequency in MHz, in metres. */
  var LENGTHS = [300, 30, 3];
  function kind(c) { return c.nm > 1e6 ? 0 : c.nm >= 380 && c.nm <= 760 ? 1 : 2; }
  function centi(c) { return Math.round(30000 / c.mhz); }
  function found(c) { return c.game === 'kind' ? kind(c) : LENGTHS.indexOf(centi(c)); }
  var KIND = [q('Sóng vô tuyến', 'Radio waves'), q('Ánh sáng nhìn thấy', 'Visible light'), q('Tia X', 'X-rays')];
  function sort(id, nm, tv, te, answer, why) { return { id: id, game: 'kind', nm: nm, opts: KIND, answer: answer, ask: q('Một sóng điện từ có bước sóng ' + tv + '. Nó thuộc loại nào?', 'An electromagnetic wave has a wavelength of ' + te + '. Which kind is it?'), why: why }; }
  var KINDS = [
    sort('a1', 3e9, '3 m', '3 m', 0, q('Đài FM dùng sóng cỡ này.', 'FM radio uses waves of this size.')),
    sort('a2', 0.1, '0,1 nm', '0.1 nm', 2, q('Cỡ một nguyên tử, nên lọt qua được da thịt.', 'About one atom, so it slips through flesh.')),
    sort('a3', 1, '1 nm', '1 nm', 2, q('Ngắn hơn ánh sáng tím khoảng 400 lần.', 'About 400 times shorter than violet light.')),
    sort('a4', 530, '530 nm', '530 nm', 1, q('Mắt con thấy màu lục.', 'Your eyes see green.')),
    sort('a5', 650, '650 nm', '650 nm', 1, q('Mắt con thấy màu đỏ, như đèn laser chỉ bảng.', 'Your eyes see red, like a laser pointer.')),
    sort('a6', 3e11, '300 m', '300 m', 0, q('Đài AM dùng sóng dài bằng mấy sân bóng.', 'AM radio waves are as long as several football pitches.'))
  ];
  var LONG = [q('3 m', '3 m'), q('30 cm', '30 cm'), q('3 cm', '3 cm')];
  function long(id, mhz, tv, te, answer, why) { return { id: id, game: 'long', mhz: mhz, opts: LONG, answer: answer, ask: q('Sóng này có tần số ' + tv + '. Bước sóng khoảng bao nhiêu?', 'This wave has a frequency of ' + te + '. About how long is its wavelength?'), why: why }; }
  var LONGS = [
    long('b1', 10000, '10 GHz', '10 GHz', 2, q('Ra-đa trên tàu thuyền dùng cỡ này.', 'Radar on ships uses about this.')),
    long('b2', 100, '100 MHz', '100 MHz', 0, q('Lấy 300 chia 100. Đây là đài FM.', 'Divide 300 by 100. This is FM radio.')),
    long('b3', 100, '0,1 GHz', '0.1 GHz', 0, q('0,1 GHz chính là 100 MHz.', '0.1 GHz is just 100 MHz.')),
    long('b4', 1000, '1 GHz', '1 GHz', 1, q('Gần với sóng điện thoại di động.', 'Close to mobile phone waves.')),
    long('b5', 1000, '1000 MHz', '1000 MHz', 1, q('Tần số gấp 10 đài FM thì sóng ngắn đi 10 lần.', '10 times the FM frequency, so 10 times shorter.')),
    long('b6', 10000, '10 000 MHz', '10 000 MHz', 2, q('Lấy 300 chia 10 000 được 3 phần trăm mét.', '300 divided by 10 000 is 3 hundredths of a metre.'))
  ];
  var GAMES = [
    { id: 'kind', task: 'p12ew-t1', name: q('Sóng loại nào', 'Which kind of wave'), rule: q('Cùng một họ, chỉ khác bước sóng. 1 nm là một phần tỉ mét. Mắt thấy từ khoảng 380 tới 760 nm.', 'One family, told apart by wavelength. 1 nm is a billionth of a metre. Eyes see about 380 to 760 nm.'), cases: KINDS },
    { id: 'long', task: 'p12ew-t2', name: q('Sóng dài bao nhiêu', 'How long is the wave'), rule: q('Bước sóng (mét) bằng 300 chia cho tần số (MHz).', 'Wavelength (metres) is 300 divided by frequency (MHz).'), cases: LONGS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function wave(x, y, w, h, n) { var s = 'M' + x + ',' + y, i, k = w / (2 * n); for (i = 0; i < 2 * n; i += 1) s += ' Q' + (x + (i + 0.5) * k) + ',' + (y + (i % 2 ? 2 : -2) * h) + ' ' + (x + (i + 1) * k) + ',' + y; return s; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + path('M36,137 H364', '#94a3b8', 4) + big(200, 110, '?', RED, 54);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'long') return s + path(wave(36, 137, 328, 62, [1, 4, 12][n]), '#7c3aed', 6) + '</g>';
    if (n === 0) s += path('M200,214 V96 M200,96 L160,214 M200,96 L240,214', INK, 7) + path('M160,72 Q144,96 160,120 M240,72 Q256,96 240,120 M136,56 Q108,96 136,136 M264,56 Q292,96 264,136', RED, 6);
    else if (n === 1) s += '<circle cx="200" cy="137" r="70" fill="' + (c.nm > 600 ? '#ef4444' : '#22c55e') + '" stroke="' + INK + '" stroke-width="4"/>';
    else s += '<rect x="120" y="46" width="160" height="182" rx="10" fill="#0f172a"/>' + path('M200,66 V208 M156,92 H244 M150,122 H250 M150,152 H250 M156,182 H244', '#e2e8f0', 8);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-em-waves-w', '.p12ew .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12ew .wk-seg{flex-wrap:wrap}.p12ew .wk-seg button{min-height:46px;min-width:48px}.p12ew .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12ew'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, KINDS: KINDS, LONGS: LONGS, LENGTHS: LENGTHS, kind: kind, centi: centi, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-em-waves/wave-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
