/* Widget for p12-transformer: (1) output of a transformer; (2) line loss against voltage.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kV|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** volt game: ideal transformer, output voltage is above, equal to or (on a steady supply) zero. line game: same power sent, loss falls with the square of the voltage rise. */
  var CUTS = [4, 25, 100];
  function out(c) { return c.dc ? 0 : c.b / c.a; }
  function cut(c) { return Math.round(Math.pow(c.to / c.from, 2)); }
  function found(c) {
    if (c.game === 'volt') { var v = out(c); return v > 1 ? 0 : v === 1 ? 1 : 2; }
    return CUTS.indexOf(cut(c));
  }
  var VOLT = [q('Cao hơn đầu vào', 'Higher than the input'), q('Bằng đầu vào', 'Equal to the input'), q('Không có điện áp', 'No voltage at all')];
  function volt(id, a, b, dc, answer, why) { return { id: id, game: 'volt', a: a, b: b, dc: dc, opts: VOLT, answer: answer, ask: dc ? q('Cuộn vào ' + a + ' vòng nối với pin, dòng đã ổn định. Cuộn ra ' + b + ' vòng. Đầu ra thế nào?', 'The input coil, ' + a + ' turns, is on a battery with a settled current. The output coil has ' + b + ' turns. What comes out?') : q('Cuộn vào ' + a + ' vòng nối với điện xoay chiều. Cuộn ra ' + b + ' vòng. Đầu ra thế nào?', 'The input coil, ' + a + ' turns, is on alternating current. The output coil has ' + b + ' turns. What comes out?'), why: why }; }
  var VOLTS = [
    volt('a1', 100, 500, false, 0, q('Nhiều vòng hơn thì gom được nhiều vôn hơn.', 'More turns gather more volts.')),
    volt('a2', 200, 800, true, 2, q('Dòng đứng yên thì từ thông đứng yên.', 'A steady current gives a steady flux.')),
    volt('a3', 500, 100, true, 2, q('Bao nhiêu vòng cũng vô ích khi từ thông không đổi.', 'No number of turns helps when flux does not change.')),
    volt('a4', 300, 300, false, 1, q('Số vòng như nhau thì điện áp như nhau.', 'Equal turns give equal voltage.')),
    volt('a5', 240, 240, false, 1, q('Loại này dùng để tách hai mạch cho an toàn.', 'This kind keeps two circuits apart for safety.')),
    volt('a6', 50, 60, false, 0, q('Hơn 10 vòng thôi cũng đã cao hơn.', 'Just 10 more turns already give more.'))
  ];
  var LINE = [q('4 lần', '4 times'), q('25 lần', '25 times'), q('100 lần', '100 times')];
  function line(id, from, to, answer, why) { return { id: id, game: 'line', from: from, to: to, opts: LINE, answer: answer, ask: q('Vẫn gửi đi chừng ấy công suất, nhưng nâng điện áp từ ' + from + ' kV lên ' + to + ' kV. Điện hao trên dây giảm mấy lần?', 'The same power is sent, but the voltage goes from ' + from + ' kV up to ' + to + ' kV. How many times smaller is the loss in the wires?'), why: why }; }
  var LINES = [
    line('b1', 5, 50, 2, q('Dòng giảm 10 lần, bình phương lên là 100.', 'Current drops 10 times; squared, that is 100.')),
    line('b2', 10, 20, 0, q('Dòng còn một nửa, hao còn một phần tư.', 'Half the current, a quarter of the loss.')),
    line('b3', 110, 220, 0, q('Con số lớn hơn nhưng vẫn là gấp đôi.', 'Larger numbers, but still doubled.')),
    line('b4', 20, 100, 1, q('Dòng giảm 5 lần, 5 × 5 = 25.', 'Current drops 5 times, and 5 × 5 = 25.')),
    line('b5', 22, 110, 1, q('110 : 22 = 5, rồi bình phương.', '110 : 22 = 5, then square it.')),
    line('b6', 11, 110, 2, q('Đây là lí do người ta dựng trạm tăng áp.', 'This is why step-up stations are built.'))
  ];
  var GAMES = [
    { id: 'volt', task: 'p12tf-t1', name: q('Đầu ra bao nhiêu', 'What comes out'), rule: q('Hai cuộn quấn chung lõi sắt. Từ thông phải thay đổi thì cuộn ra mới có điện.', 'Two coils share an iron core. The flux must change before the output coil has any voltage.'), cases: VOLTS },
    { id: 'line', task: 'p12tf-t2', name: q('Đỡ hao mấy lần', 'How much is saved'), rule: q('Điện áp tăng bao nhiêu lần thì dòng giảm bấy nhiêu lần. Hao phí theo bình phương của dòng.', 'Raise the voltage some number of times and the current falls as many. Loss goes with the current squared.'), cases: LINES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function winding(x, n, c) { var s = '', i, k = Math.max(2, Math.min(8, Math.round(n / 80) + 1)); for (i = 0; i < k; i += 1) { var y = 137 + (i - (k - 1) / 2) * 15; s += path('M' + (x - 24) + ',' + (y + 4) + ' L' + (x + 24) + ',' + (y - 4), c, 6); } return s; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'volt') {
      s += '<path d="M96,56 H256 V218 H96 Z M128,88 V186 H224 V88 Z" fill="#94a3b8" fill-rule="evenodd" stroke="' + INK + '" stroke-width="3"/>' + winding(112, c.a, '#b45309') + winding(240, c.b, '#0f766e');
      s += c.dc ? path('M36,116 V158 M52,126 V148', INK, 6) : path('M24,137 Q34,101 44,137 Q54,173 64,137', RED, 6);
      if (!done) return s + big(330, 154, '?', RED, 54);
      return s + '<g class="found" data-n="' + n + '">' + (n === 2 ? big(330, 154, '0', RED, 54) : path('M292,137 Q311,' + (n ? 101 : 17) + ' 330,137 Q349,' + (n ? 173 : 257) + ' 368,137', RED, 6)) + '</g>';
    }
    s += path('M40,60 V214 M200,60 V214 M360,60 V214 M22,60 H58 M182,60 H218 M342,60 H378', '#64748b', 6) + path('M40,72 Q120,104 200,72 Q280,104 360,72', INK, 4);
    if (!done) return s + big(120, 182, '?', RED, 54);
    return s + '<g class="found" data-n="' + n + '"><rect x="76" y="134" width="88" height="80" rx="6" fill="' + RED + '"/><rect x="' + (280 - 44 / Math.sqrt(CUTS[n])) + '" y="' + (214 - 80 / Math.sqrt(CUTS[n])) + '" width="' + 88 / Math.sqrt(CUTS[n]) + '" height="' + 80 / Math.sqrt(CUTS[n]) + '" fill="' + RED + '"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-transformer-w', '.p12tf .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12tf .wk-seg{flex-wrap:wrap}.p12tf .wk-seg button{min-height:46px;min-width:48px}.p12tf .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12tf'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, VOLTS: VOLTS, LINES: LINES, CUTS: CUTS, out: out, cut: cut, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-transformer/coil-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
