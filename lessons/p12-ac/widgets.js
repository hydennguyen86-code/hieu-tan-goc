/* Widget for p12-ac: (1) voltage of a turning loop by angle; (2) frequency from period or generator speed.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (°|ms|Hz|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** angle game: voltage of a turning loop follows |sin| of the angle between the field and the line square to the loop. freq game: f = pole pairs x turns per second. */
  var RATES = [25, 50, 100];
  function level(c) { return Math.round(Math.abs(Math.sin(c.deg * Math.PI / 180)) * 100) / 100; }
  function rate(c) { return c.ms ? 1000 / c.ms : c.pairs * c.rpm / 60; }
  function found(c) {
    if (c.game === 'angle') { var v = level(c); return v === 1 ? 0 : v === 0 ? 2 : 1; }
    return RATES.indexOf(rate(c));
  }
  var ANGLE = [q('Lớn nhất', 'At its peak'), q('Bằng nửa đỉnh', 'Half the peak'), q('Bằng 0', 'Zero volts, that is 0')];
  function angle(id, deg, answer, why) { return { id: id, game: 'angle', deg: deg, opts: ANGLE, answer: answer, ask: q('Khung dây quay đều trong từ trường. Lúc này đường vuông góc với mặt khung lệch ' + deg + '° so với từ trường. Điện áp lớn cỡ nào?', 'A loop turns steadily in a field. Right now the line square to the loop is ' + deg + '° from the field. How large is the voltage?'), why: why }; }
  var ANGLES = [
    angle('a1', 90, 0, q('Khung nằm dọc theo đường sức: từ thông đang đổi nhanh nhất.', 'The loop lies along the lines: flux is changing fastest.')),
    angle('a2', 0, 2, q('Từ thông đang lớn nhất nên lúc đó nó chững lại.', 'Flux is at its largest, so for a moment it stands still.')),
    angle('a3', 180, 2, q('Mặt kia hướng ra trước, từ thông lại chững.', 'The other face is in front and flux pauses again.')),
    angle('a4', 30, 1, q('sin 30° bằng một nửa.', 'sin 30° is one half.')),
    angle('a5', 150, 1, q('sin 150° cũng bằng một nửa.', 'sin 150° is one half as well.')),
    angle('a6', 270, 0, q('Lại nằm dọc theo đường sức, chỉ khác chiều dòng điện.', 'Along the lines again, just with the current reversed.'))
  ];
  var RATE = [q('25 Hz', '25 Hz'), q('50 Hz', '50 Hz'), q('100 Hz', '100 Hz')];
  function byTime(id, ms, answer, why) { return { id: id, game: 'freq', ms: ms, opts: RATE, answer: answer, ask: q('Điện áp lên xuống trọn một chu kì trong ' + ms + ' ms. Tần số là bao nhiêu?', 'The voltage goes through one full cycle in ' + ms + ' ms. What is its frequency?'), why: why }; }
  function byTurn(id, rpm, pairs, answer, why) { return { id: id, game: 'freq', rpm: rpm, pairs: pairs, opts: RATE, answer: answer, ask: q('Máy phát có ' + pairs + ' cặp cực, quay ' + rpm + ' vòng mỗi phút. Tần số là bao nhiêu?', 'A generator with ' + pairs + ' pole pair(s) turns ' + rpm + ' times a minute. What is its frequency?'), why: why }; }
  var FREQS = [
    byTime('b1', 10, 2, q('Một giây có 100 lần 10 ms.', 'A second holds 100 lots of 10 ms.')),
    byTime('b2', 40, 0, q('Một giây có 25 lần 40 ms.', 'A second holds 25 lots of 40 ms.')),
    byTurn('b3', 1500, 1, 0, q('1500 vòng mỗi phút là 25 vòng mỗi giây.', '1500 turns a minute is 25 a second.')),
    byTime('b4', 20, 1, q('Đây là điện nhà mình.', 'This is your home supply.')),
    byTurn('b5', 1500, 2, 1, q('Mỗi vòng cho hai chu kì.', 'Each turn gives two cycles.')),
    byTurn('b6', 3000, 2, 2, q('50 vòng mỗi giây, mỗi vòng hai chu kì.', '50 turns a second, two cycles per turn.'))
  ];
  var GAMES = [
    { id: 'angle', task: 'p12ac-t1', name: q('Khung đang ở đâu', 'Where is the loop'), rule: q('Từ thông đổi càng nhanh thì điện áp càng lớn. Lúc từ thông lớn nhất, nó đứng lại một thoáng.', 'The faster the flux changes, the larger the voltage. At its largest, flux pauses for a moment.'), cases: ANGLES },
    { id: 'freq', task: 'p12ac-t2', name: q('Mấy héc', 'How many hertz'), rule: q('Tần số là số chu kì trong một giây. Máy phát: số cặp cực nhân số vòng mỗi giây.', 'Frequency is cycles per second. Generator: pole pairs times turns per second.'), cases: FREQS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function wave(x, y, w, h, cycles) { var s = 'M' + x + ',' + y, i, n = cycles * 2, k = w / n; for (i = 0; i < n; i += 1) s += ' Q' + (x + (i + 0.5) * k) + ',' + (y + (i % 2 ? 2 : -2) * h) + ' ' + (x + (i + 1) * k) + ',' + y; return s; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'angle') {
      [70, 137, 204].forEach(function (y) { s += path('M24,' + y + ' H232 M218,' + (y - 10) + ' L232,' + y + ' L218,' + (y + 10), '#0f766e', 5); });
      /* the loop is seen edge-on, so it is drawn square to its normal */
      var a = (c.deg + 90) * Math.PI / 180, ux = Math.cos(a) * 82, uy = -Math.sin(a) * 82;
      s += path('M' + (128 - ux) + ',' + (137 - uy) + ' L' + (128 + ux) + ',' + (137 + uy), '#b45309', 14);
      if (!done) return s + big(318, 154, '?', RED, 54);
      var h = level(c) * 150;
      return s + '<g class="found" data-n="' + n + '">' + path('M264,220 H372', INK, 5) + (h ? '<rect x="292" y="' + (220 - h) + '" width="52" height="' + h + '" rx="6" fill="' + RED + '"/>' : big(318, 196, '0', RED, 44)) + '</g>';
    }
    s += path('M40,137 H360 M40,60 V214', INK, 4);
    if (!done) return s + big(200, 112, '?', RED, 54);
    return s + '<g class="found" data-n="' + n + '">' + path(wave(40, 137, 320, 60, RATES[n] / 25), RED, 6) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-ac-w', '.p12ac .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12ac .wk-seg{flex-wrap:wrap}.p12ac .wk-seg button{min-height:46px;min-width:48px}.p12ac .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12ac'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, ANGLES: ANGLES, FREQS: FREQS, RATES: RATES, level: level, rate: rate, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-ac/turn-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
