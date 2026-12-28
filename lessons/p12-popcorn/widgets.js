/* Widget for p12-popcorn: (1) pops, hisses or sits; (2) which way the pressure of a gas goes.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (km|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** pop game: T = temperature of the pan in °C, whole = hull unbroken. gas game: d = change of pressure of a closed gas. */
  function found(c) { return c.game === 'pop' ? (c.T < 180 ? 2 : c.whole ? 0 : 1) : (c.d > 0 ? 0 : c.d < 0 ? 1 : 2); }
  var POP = [q('Nổ xoè ra', 'Pops wide open'), q('Xì hơi, không nở', 'Hisses and stays small'), q('Nằm im', 'Just sits there')];
  function g1(id, T, whole, answer, vi, e, why) { return { id: id, game: 'pop', T: T, whole: whole, opts: POP, answer: answer, ask: q(vi, e), why: why }; }
  var POPS = [
    g1('a1', 190, 1, 0, 'Vỏ lành, chảo dầu thật nóng', 'Whole hull, very hot oiled pan', q('Đủ nóng, đủ kín.', 'Hot enough and sealed enough.')),
    g1('a2', 60, 1, 2, 'Vỏ lành, chảo mới âm ấm', 'Whole hull, pan just warm', q('Hơi nước bên trong còn quá yếu.', 'The steam inside is still far too weak.')),
    g1('a3', 100, 1, 2, 'Vỏ lành, luộc trong nước sôi', 'Whole hull, in boiling water', q('Nồi hở, nước sôi chỉ tới khoảng 100 °C.', 'In an open pot, boiling water gets to about 100 °C.')),
    g1('a4', 190, 0, 1, 'Vỏ bị mọt đục một lỗ, chảo thật nóng', 'A weevil hole in the hull, very hot pan', q('Hơi nước có lối ra nên không dồn lại được.', 'Steam has a way out, so it cannot build up.')),
    g1('a5', 190, 0, 1, 'Vỏ sứt vì va đập, chảo thật nóng', 'Hull chipped by knocks, very hot pan', q('Một vết nhỏ xíu cũng đủ xì hết.', 'Even a tiny chip lets it all leak.')),
    g1('a6', 190, 1, 0, 'Vỏ lành, trong túi giấy ở lò vi sóng', 'Whole hull, in a paper bag in the microwave', q('Lò làm nóng chính nước nằm trong hột.', 'The oven heats the very water inside the kernel.'))
  ];
  var GAS = [q('Tăng', 'It rises'), q('Giảm', 'It falls'), q('Không đổi', 'No change')];
  function g2(id, d, answer, vi, e, why) { return { id: id, game: 'gas', d: d, opts: GAS, answer: answer, ask: q(vi, e), why: why }; }
  var GASES = [
    g2('b1', 0, 2, 'Đun khí dưới pít-tông trượt tự do', 'Heat gas under a freely sliding piston', q('Pít-tông lùi ra, khí nở nên áp suất giữ nguyên.', 'The piston moves out and the gas spreads, so pressure holds.')),
    g2('b2', 1, 0, 'Đun nóng cái bình cứng bịt kín', 'Heat a rigid sealed can', q('Phân tử chạy nhanh hơn, đập vào thành mạnh hơn.', 'Molecules move faster and hit the walls harder.')),
    g2('b3', 1, 0, 'Bơm thêm khí vào bình', 'Pump more gas into the can', q('Thêm phân tử thì thêm cú đập.', 'More molecules, more hits.')),
    g2('b4', -1, 1, 'Bỏ bình cứng, kín vào ngăn đá', 'Put the rigid sealed can in the freezer', q('Phân tử chạy chậm lại.', 'The molecules slow down.')),
    g2('b5', -1, 1, 'Mở van cho xì bớt khí', 'Open the valve and let some out', q('Bớt phân tử thì bớt cú đập.', 'Fewer molecules, fewer hits.')),
    g2('b6', 0, 2, 'Lật ngược cái bình kín', 'Turn the sealed can upside down', q('Số phân tử, thể tích, nhiệt độ đều y nguyên.', 'Number, volume and temperature are all unchanged.'))
  ];
  var GAMES = [
    { id: 'pop', task: 'p12pk-t1', name: q('Hột này ra sao', 'What will this kernel do'), rule: q('Bỏ hột bắp vào cảnh này thì nó thế nào?', 'What does the kernel do here?'), cases: POPS },
    { id: 'gas', task: 'p12pk-t2', name: q('Áp suất đi đâu', 'Which way does pressure go'), rule: q('Áp suất của khí bên trong thay đổi ra sao?', 'How does the pressure of the gas inside change?'), cases: GASES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'pop') {
      if (n === 0) return s + '<path d="M140,190 Q80,180 96,130 Q80,70 146,76 Q170,24 216,62 Q280,40 288,100 Q340,132 296,170 Q290,226 236,206 Q180,240 140,190 Z" fill="#fff" stroke="' + INK + '" stroke-width="8"/><path d="M178,150 Q200,120 226,150 Q214,178 190,174 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="6"/></g>';
      s += '<path d="M200,50 Q276,90 262,160 Q246,220 200,222 Q154,220 138,160 Q124,90 200,50 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="9"/>';
      if (n === 1) s += path('M196,96 L212,120 L194,142', INK, 7) + path('M288,96 Q306,82 324,96 Q342,110 360,96 M292,134 Q310,120 328,134 Q346,148 364,134', BLUE, 7);
      return s + '</g>';
    }
    s += '<rect x="80" y="60" width="130" height="160" rx="16" fill="#bae6fd" stroke="' + INK + '" stroke-width="10"/>';
    s += n === 0 ? path('M290,220 V72 M258,106 L290,70 L322,106', RED, 14) : n === 1 ? path('M290,64 V212 M258,178 L290,214 L322,178', BLUE, 14) : path('M250,120 H330 M250,160 H330', GREEN, 14);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-popcorn-w', '.p12pk .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12pk .wk-seg{flex-wrap:wrap}.p12pk .wk-seg button{min-height:46px;min-width:48px}.p12pk .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12pk'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, POPS: POPS, GASES: GASES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-popcorn/kernel-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
