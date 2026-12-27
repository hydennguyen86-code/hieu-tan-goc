/* Widget for p11-diffraction: (1) how a wave goes on after a gap; (2) what sharpens a picture.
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
  /** gap game: r = gap width divided by wavelength: up to about 1 spreads wide, a few spreads a little, large goes straight. sharp game: s = change in sharpness: 1 sharper, 2 blurrier, 3 the same. */
  function found(c) { return c.game === 'gap' ? (c.r <= 1.2 ? 0 : c.r < 6 ? 1 : 2) : [0, 0, 1, 2][c.s]; }
  var GAP = [q('Toả ra khắp phía', 'Spreads every way'), q('Toả ra chút ít', 'Spreads a little'), q('Đi thẳng', 'Goes straight on')];
  function g1(id, r, answer, vi, e, why) { return { id: id, game: 'gap', r: r, opts: GAP, answer: answer, ask: q(vi, e), why: why }; }
  var GAPS = [
    g1('a1', 1, 0, 'Sóng biển dài 20 m, cửa cảng rộng 20 m', 'Sea waves 20 m long, a harbour mouth 20 m wide', q('Khe bằng bước sóng: sóng loang khắp cảng.', 'Gap equals wavelength: waves fan out all over the harbour.')),
    g1('a2', 1000000, 2, 'Ánh đèn pin, cửa phòng mở', 'Torchlight, an open bedroom door', q('Cửa rộng gấp hơn triệu lần bước sóng ánh sáng.', 'The door is over a million light wavelengths wide.')),
    g1('a3', 200, 2, 'Tiếng siêu âm của dơi, cửa sổ lớn', 'A bat’s ultrasound, a large window', q('Bước sóng chỉ chừng nửa phân.', 'The wavelength is just half a centimetre or so.')),
    g1('a4', 3, 1, 'Sóng hồ dài 1 m, khe giữa hai cọc 3 m', 'Lake waves 1 m long, a 3 m gap between posts', q('Khe rộng gấp ba: chỉ cong ở hai mép.', 'Three times as wide: they bend just at the edges.')),
    g1('a5', 4, 1, 'Tiếng sáo, bước sóng bằng một phần tư cửa', 'A flute note, its wavelength a quarter of the doorway', q('Đứng khuất thì nghe nhỏ đi rõ rệt.', 'Out of line, it sounds clearly fainter.')),
    g1('a6', 0.3, 0, 'Tiếng còi tàu ù ù, bước sóng 3 m, cửa 90 cm', 'A ship’s low horn, wavelength 3 m, a 90 cm doorway', q('Bước sóng dài hơn cả cửa.', 'The wavelength is longer than the doorway.'))
  ];
  var SHARP = [q('Nét hơn', 'Sharper'), q('Nhoè hơn', 'Blurrier'), q('Vẫn vậy', 'No different')];
  function g2(id, s, answer, vi, e, why) { return { id: id, game: 'sharp', s: s, opts: SHARP, answer: answer, ask: q(vi, e), why: why }; }
  var SHARPS = [
    g2('b1', 3, 2, 'Mở ảnh đã chụp, kéo to lên gấp mười', 'Open a photo you took and blow it up ten times', q('Chi tiết không có sẵn thì kéo to cũng không có.', 'Detail that is not there will not appear.')),
    g2('b2', 1, 0, 'Đổi kính thiên văn gương 1 m sang gương 4 m', 'Swap a telescope with a 1 m mirror for a 4 m one', q('Gương rộng thì đốm sáng nhỏ lại.', 'A wider mirror makes smaller spots of light.')),
    g2('b3', 1, 0, 'Soi kính hiển vi bằng ánh tím thay cho ánh đỏ', 'Light a microscope with violet instead of red', q('Ánh tím có bước sóng ngắn hơn.', 'Violet has a shorter wavelength.')),
    g2('b4', 2, 1, 'Che ống kính, chỉ chừa cái lỗ bằng đầu kim', 'Cover a lens but for a pinprick hole', q('Lỗ nhỏ xíu làm ánh sáng toả rộng ra.', 'A tiny hole makes light spread out widely.')),
    g2('b5', 2, 1, 'Cùng cái chảo thu sóng, đổi sang sóng dài gấp năm', 'The same radio dish, waves five times as long', q('Sóng dài thì toả nhiều hơn.', 'Longer waves spread more.')),
    g2('b6', 3, 2, 'Sơn lại vỏ kính thiên văn', 'Repaint the outside of a telescope', q('Vỏ không chạm tới ánh sáng đi vào gương.', 'The casing does not touch light going to the mirror.'))
  ];
  var GAMES = [
    { id: 'gap', task: 'p11df-t1', name: q('Lọt qua khe', 'Through the gap'), rule: q('Qua khe rồi, sóng đi thế nào?', 'Once through the gap, how does the wave go?'), cases: GAPS },
    { id: 'sharp', task: 'p11df-t2', name: q('Nét hay nhoè', 'Sharp or blurry'), rule: q('Chi tiết trong ảnh thay đổi ra sao?', 'What happens to the detail in the picture?'), cases: SHARPS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function wall(g) { return path('M170,30 V' + (137 - g) + ' M170,' + (137 + g) + ' V244', INK, 12); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#eff6ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'gap') {
      s += path('M60,60 V214 M95,60 V214 M130,60 V214', BLUE, 7);
      if (n === 0) return s + wall(18) + path('M196,112 Q222,137 196,162 M206,76 Q272,137 206,198 M212,42 Q326,137 212,232', BLUE, 7) + '</g>';
      if (n === 1) return s + wall(46) + path('M206,96 V178 M250,88 Q262,96 262,110 V164 Q262,178 250,186 M296,76 Q314,90 314,110 V164 Q314,184 296,198', BLUE, 7) + '</g>';
      return s + wall(56) + path('M210,86 V188 M250,86 V188 M290,86 V188 M330,86 V188', BLUE, 7) + '</g>';
    }
    if (n === 0) return s + '<circle cx="150" cy="137" r="22" fill="' + ORANGE + '"/><circle cx="250" cy="137" r="22" fill="' + ORANGE + '"/></g>';
    if (n === 1) return s + '<circle cx="165" cy="137" r="74" fill="#fdba74"/><circle cx="235" cy="137" r="74" fill="#fdba74"/></g>';
    return s + path('M130,112 H270 M130,162 H270', INK, 16) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-diffraction-w', '.p11df .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11df .wk-seg{flex-wrap:wrap}.p11df .wk-seg button{min-height:46px;min-width:48px}.p11df .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11df'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, GAPS: GAPS, SHARPS: SHARPS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-diffraction/gap-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
