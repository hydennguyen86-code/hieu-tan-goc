/* Widget for p12-temperature: (1) direction of heat between two bodies; (2) comparing readings on °C, K and °F scales.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kJ|K|°F|°C|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** flow game: which way heat goes between bodies at t1 and t2. scale game: is reading a (on scale sa) above, equal to or below b (scale sb). */
  function kelvin(v, s) { return s === 'C' ? v + 273 : s === 'F' ? (v - 32) * 5 / 9 + 273 : v; }
  function found(c) {
    if (c.game === 'flow') return c.t1 > c.t2 ? 0 : c.t1 === c.t2 ? 1 : 2;
    var a = kelvin(c.a, c.sa), b = kelvin(c.b, c.sb); return a > b ? 0 : a === b ? 1 : 2;
  }
  var FLOW = [q('Vật thứ nhất cho', 'The first gives'), q('Không bên nào cho', 'Neither gives'), q('Vật thứ hai cho', 'The second gives')];
  function flow(id, t1, t2, answer, ask, why) { return { id: id, game: 'flow', t1: t1, t2: t2, opts: FLOW, answer: answer, ask: ask, why: why }; }
  var FLOWS = [
    flow('a1', 37, 28, 0, q('Bàn tay 37 °C nắm tay vịn sắt 28 °C. Nhiệt đi từ đâu?', 'A 37 °C hand grips a 28 °C steel rail. Which gives heat?'), q('Con thấy sắt mát vì tay mất nhiệt nhanh.', 'It feels cool as your hand loses heat fast.')),
    flow('a2', 5, 30, 2, q('Lon nước 5 °C đặt giữa phòng 30 °C. Lon là vật thứ nhất, không khí là thứ hai. Nhiệt đi từ đâu?', 'A 5 °C can stands in a 30 °C room. The can is first, the air second. Which gives heat?'), q('Hơi lạnh không hề bay ra.', 'No “cold” flies out of it.')),
    flow('a3', 20, 900, 2, q('Đinh sắt nhỏ 20 °C thả vào lò than 900 °C. Đinh là thứ nhất, than là thứ hai. Nhiệt đi từ đâu?', 'A small 20 °C nail drops into 900 °C charcoal. The nail is first, charcoal second. Which gives heat?'), q('Kích cỡ không quyết định chiều truyền.', 'Size does not decide the direction.')),
    flow('a4', 26, 26, 1, q('Bàn gỗ và ghế sắt để trong phòng cả đêm, đều 26 °C. Đặt sát nhau, nhiệt đi từ đâu?', 'A wooden table and an iron chair spend all night in a room, both at 26 °C. Put together, which gives heat?'), q('Ghế sắt chỉ có vẻ lạnh hơn khi con chạm.', 'The chair just seems colder to your touch.')),
    flow('a5', 38, 38, 1, q('Nhiệt kế ngậm đủ lâu: thân người 38 °C, nhiệt kế 38 °C. Lúc này nhiệt đi từ đâu?', 'A thermometer has been held long enough: body 38 °C, thermometer 38 °C. Which gives heat now?'), q('Chờ tới lúc này đọc số mới đúng.', 'Only now is the reading right.')),
    flow('a6', 95, 60, 0, q('Rót nước 95 °C vào bình sứ 60 °C. Nước là thứ nhất, bình là thứ hai. Nhiệt đi từ đâu?', 'You pour 95 °C water into a 60 °C china pot. Water is first, the pot second. Which gives heat?'), q('Nên tráng ấm trước để trà đỡ nguội.', 'So warm the pot first to keep tea hot.'))
  ];
  var SCALE = [q('Bên trái nóng hơn', 'Left is hotter'), q('Bằng nhau', 'Equal'), q('Bên phải nóng hơn', 'Right is hotter')];
  function scale(id, a, sa, b, sb, answer, ask, why) { return { id: id, game: 'scale', a: a, sa: sa, b: b, sb: sb, opts: SCALE, answer: answer, ask: ask, why: why }; }
  var SCALES = [
    scale('b1', 200, 'K', 0, 'C', 2, q('So hai nhiệt độ: 200 K và 0 °C.', 'Compare two temperatures: 200 K and 0 °C.'), q('Nước đá tan ở 273 K.', 'Ice melts at 273 K.')),
    scale('b2', 100, 'C', 300, 'K', 0, q('So hai nhiệt độ: 100 °C và 300 K.', 'Compare two temperatures: 100 °C and 300 K.'), q('300 K chỉ là một ngày ấm.', '300 K is just a warm day.')),
    scale('b3', 40, 'C', 100, 'F', 0, q('So hai nhiệt độ: 40 °C và 100 °F.', 'Compare two temperatures: 40 °C and 100 °F.'), q('100 °F xấp xỉ 38 °C.', '100 °F is roughly 38 °C.')),
    scale('b4', 27, 'C', 300, 'K', 1, q('So hai nhiệt độ: 27 °C và 300 K.', 'Compare two temperatures: 27 °C and 300 K.'), q('Cộng 273 là đổi được.', 'Adding 273 converts it.')),
    scale('b5', -40, 'C', -40, 'F', 1, q('So hai nhiệt độ: −40 °C và −40 °F.', 'Compare two temperatures: −40 °C and −40 °F.'), q('Hai thang gặp nhau đúng một chỗ này.', 'The two scales meet at just this point.')),
    scale('b6', 0, 'K', -200, 'C', 2, q('So hai nhiệt độ: 0 K và −200 °C.', 'Compare two temperatures: 0 K and −200 °C.'), q('Không gì lạnh hơn 0 K được.', 'Nothing can be colder than 0 K.'))
  ];
  var GAMES = [
    { id: 'flow', task: 'p12tp-t1', name: q('Bên nào cho nhiệt', 'Which gives heat'), rule: q('So nhiệt độ hai vật. Bên nóng hơn cho. Bằng nhau thì thôi.', 'Compare temperatures. The hotter side gives. If equal, neither.'), cases: FLOWS },
    { id: 'scale', task: 'p12tp-t2', name: q('Bên nào nóng hơn', 'Which is hotter'), rule: q('Đổi về cùng một thang rồi so. Từ °C sang K thì cộng 273. Từ °F: trừ 32, nhân 5, chia 9.', 'Convert to one scale, then compare. °C to K: add 273. From °F: minus 32, times 5, over 9.'), cases: SCALES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function rect(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function tube(x, top) { return rect(x - 13, 34, 26, 160, '#fff') + '<rect x="' + (x - 7) + '" y="' + top + '" width="14" height="' + (204 - top) + '" fill="' + RED + '"/>' + '<circle cx="' + x + '" cy="214" r="27" fill="' + RED + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 158, '?', RED, 72);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'flow') {
      s += rect(40, 86, 104, 104, n === 0 ? '#ef4444' : n === 1 ? '#fdba74' : '#60a5fa') + rect(256, 86, 104, 104, n === 2 ? '#ef4444' : n === 1 ? '#fdba74' : '#60a5fa');
      return s + (n === 0 ? path('M160,138 H238 M218,118 L240,138 L218,158', RED, 9) : n === 1 ? path('M170,126 H230 M170,150 H230', INK, 8) : path('M240,138 H162 M182,118 L160,138 L182,158', RED, 9)) + '</g>';
    }
    return s + tube(120, n === 0 ? 60 : 110) + tube(280, n === 2 ? 60 : 110) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-temperature-w', '.p12tp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12tp .wk-seg{flex-wrap:wrap}.p12tp .wk-seg button{min-height:46px;min-width:48px}.p12tp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12tp'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, FLOWS: FLOWS, SCALES: SCALES, kelvin: kelvin, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-temperature/thermo-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
