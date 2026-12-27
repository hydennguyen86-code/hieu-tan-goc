/* Widget for p12-freezedry: (1) which change of state; (2) the state of water at a temperature and pressure.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (g|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** swap game: a = state before, b = state after (s solid, l liquid, g gas). lab game: water at t °C under p mbar, judged by its saturation pressure. */
  function sat(t) { return 6.11 * Math.exp(t < 0 ? 22.46 * t / (272.62 + t) : 17.62 * t / (243.12 + t)); }
  function found(c) { return c.game === 'swap' ? (c.a === 'g' ? 2 : c.b === 'l' ? 0 : 1) : (c.p < sat(c.t) ? 2 : c.t < 0 ? 0 : 1); }
  var SWAP = [q('Rắn thành lỏng', 'Solid to liquid'), q('Rắn thành thẳng hơi', 'Solid straight to gas'), q('Hơi thành thẳng rắn', 'Gas straight to solid')];
  function g1(id, a, b, answer, vi, e, why) { return { id: id, game: 'swap', a: a, b: b, opts: SWAP, answer: answer, ask: q(vi, e), why: why }; }
  var SWAPS = [
    g1('a1', 's', 'l', 0, 'Cây kem để quên trên bàn', 'An ice lolly forgotten on the table', q('Kem chảy thành vũng.', 'It ends up as a puddle.')),
    g1('a2', 'g', 's', 2, 'Lớp tuyết xốp bám trong ngăn đông', 'Fluffy frost lining the freezer', q('Hơi nước trong không khí bám vào vách lạnh.', 'Water vapour in the air settles on the cold wall.')),
    g1('a3', 'g', 's', 2, 'Sương muối trên lá cỏ ở Mẫu Sơn', 'Hoar frost on grass at Mau Son', q('Đêm rất lạnh, hơi nước thành tinh thể ngay trên lá.', 'On a bitter night vapour turns to crystals right on the leaf.')),
    g1('a4', 's', 'g', 1, 'Cục đá khô nhỏ dần trên đĩa, đĩa vẫn ráo', 'Dry ice shrinking on a plate that stays dry', q('Đĩa ráo nghĩa là không có giai đoạn lỏng.', 'A dry plate means there was no liquid stage.')),
    g1('a5', 's', 'g', 1, 'Viên băng phiến teo dần trong tủ áo', 'A mothball dwindling in the wardrobe', q('Cả tủ có mùi vì hạt băng phiến đã bay ra. Hơi ấy độc, đừng hít gần.', 'The whole wardrobe smells because its particles flew out. That vapour is toxic, so keep your nose away.')),
    g1('a6', 's', 'l', 0, 'Sáp quanh ngọn nến đang cháy', 'Wax around a burning wick', q('Sáp lỏng đọng thành vũng nhỏ dưới ngọn lửa.', 'Liquid wax pools under the flame.'))
  ];
  var LAB = [q('Nước đá', 'Ice'), q('Nước lỏng', 'Liquid water'), q('Hơi nước', 'Water vapour')];
  function g2(id, t, p, answer, vi, e, why) { return { id: id, game: 'lab', t: t, p: p, opts: LAB, answer: answer, ask: q(vi, e), why: why }; }
  var LABS = [
    g2('b1', 20, 1, 2, '20 °C, hút gần hết không khí: 1 mbar', '20 °C, most air pumped out: 1 mbar', q('Áp suất quá thấp, nước không ở thể lỏng nổi.', 'The pressure is too low for liquid to last.')),
    g2('b2', -10, 1000, 0, '−10 °C, áp suất bình thường: 1000 mbar', '−10 °C, everyday pressure: 1000 mbar', q('Y như trong ngăn đông.', 'Just like the freezer.')),
    g2('b3', -40, 1, 0, '−40 °C, 1 mbar', '−40 °C, 1 mbar', q('Lạnh tới mức này thì hạt nước hầu như không bứt ra được.', 'This cold, hardly any particles can break away.')),
    g2('b4', 25, 1000, 1, '25 °C, 1000 mbar', '25 °C, 1000 mbar', q('Ly nước trên bàn.', 'A glass of water on the table.')),
    g2('b5', 90, 1000, 1, '90 °C, 1000 mbar', '90 °C, 1000 mbar', q('Nóng nhưng chưa tới điểm sôi.', 'Hot but not yet at boiling point.')),
    g2('b6', -10, 1, 2, '−10 °C, 1 mbar', '−10 °C, 1 mbar', q('Vẫn dưới 0 °C mà nước đã thành hơi. Cùng độ lạnh, chỉ khác áp suất.', 'Still below 0 °C, yet it is vapour. Same cold, different pressure.'))
  ];
  var GAMES = [
    { id: 'swap', task: 'p12fd-t1', name: q('Đổi thể kiểu nào', 'Which change of state'), rule: q('Chất ấy đổi từ thể nào sang thể nào?', 'From which state to which?'), cases: SWAPS },
    { id: 'lab', task: 'p12fd-t2', name: q('Buồng áp suất', 'The pressure chamber'), rule: q('Để yên thật lâu, nước trong buồng ở thể nào?', 'Left for a long time, what is the water in the chamber?'), cases: LABS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function lump(x) { return '<rect x="' + (x - 34) + '" y="106" width="68" height="68" rx="8" fill="#7dd3fc" stroke="' + INK + '" stroke-width="7"/>'; }
  function drop(x) { return '<path d="M' + x + ',92 Q' + (x + 48) + ',146 ' + (x + 30) + ',172 Q' + x + ',196 ' + (x - 30) + ',172 Q' + (x - 48) + ',146 ' + x + ',92 Z" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="7"/>'; }
  function puff(x) { return [[-30, 112], [24, 104], [-6, 142], [34, 160], [-32, 172]].map(function (d) { return '<circle cx="' + (x + d[0]) + '" cy="' + d[1] + '" r="10" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="5"/>'; }).join(''); }
  function px(t) { return 50 + (t + 50) * 300 / 160; }
  function py(p) { return 236 - (Math.log(p) / Math.LN10 + 1.2) * 190 / 4.6; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f0f9ff"/>', n = found(c), i, d = '';
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'swap') return s + (n === 2 ? puff(100) : lump(100)) + path('M166,140 H226 M208,120 L230,140 L208,160', INK, 9) + (n === 0 ? drop(300) : n === 1 ? puff(300) : lump(300)) + '</g>';
    for (i = -50; i <= 0; i += 10) d += (d ? ' L' : 'M') + px(i).toFixed(1) + ',' + py(sat(i)).toFixed(1);
    s += '<path d="' + d + ' V30 H50 Z" fill="#bae6fd"/>';
    d = 'M' + px(0).toFixed(1) + ',30 V' + py(sat(0)).toFixed(1);
    for (i = 10; i <= 110; i += 10) d += ' L' + px(i).toFixed(1) + ',' + py(sat(i)).toFixed(1);
    s += '<path d="' + d + ' V30 Z" fill="#60a5fa"/>' + path('M50,24 V244 H366', INK, 6);
    return s + '<circle cx="' + px(c.t).toFixed(1) + '" cy="' + py(c.p).toFixed(1) + '" r="13" fill="' + RED + '" stroke="#fff" stroke-width="5"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-freezedry-w', '.p12fd .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12fd .wk-seg{flex-wrap:wrap}.p12fd .wk-seg button{min-height:46px;min-width:48px}.p12fd .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12fd'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SWAPS: SWAPS, LABS: LABS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-freezedry/pressure-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
