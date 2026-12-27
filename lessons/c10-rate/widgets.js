/* Widget for c10-rate: (1) the rate law; (2) temperature steps of 10 °C.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kJ|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  function times(k) { return q('Gấp ' + k + ' lần', k + ' times as fast'); }
  function slower(k) { return q('Chậm đi ' + k + ' lần', k + ' times slower'); }
  function pw(n) { return n === 2 ? '²' : ''; }
  /** a, b: powers in v = k·[A]^a·[B]^b; fa, fb: what each concentration is multiplied by; squeeze: the vessel is halved. */
  function law(id, a, b, fa, fb, keys, answer, vi, en, why, squeeze) { return { id: id, game: 'law', a: a, b: b, fa: fa, fb: fb, squeeze: !!squeeze, keys: keys, opts: keys.map(function (k) { return k === 1 ? q('Không đổi', 'No change') : times(k); }), answer: answer, ask: q(vi + ' Tốc độ thay đổi thế nào?', en + ' How does the rate change?'), why: why }; }
  var LAWS = [
    law('l1', 1, 1, 2, 1, [2, 4, 1], 0, 'Tăng nồng độ A gấp đôi.', 'Double the concentration of A.', q('Số lần A gặp B tăng gấp đôi.', 'A meets B twice as often.')),
    law('l2', 2, 1, 2, 1, [2, 3, 4], 2, 'Tăng nồng độ A gấp đôi.', 'Double the concentration of A.', q('A có số mũ 2 nên phải nhân 2 hai lần.', 'A is squared, so multiply by 2 twice.')),
    law('l3', 1, 1, 3, 3, [3, 6, 9], 2, 'Tăng cả A và B gấp ba.', 'Triple both A and B.', q('Nhân với nhau, không cộng: 3 × 3.', 'Multiply, do not add: 3 × 3.')),
    law('l4', 2, 1, 2, 0.5, [4, 2, 1], 1, 'A gấp đôi, B còn một nửa.', 'Double A and halve B.', q('2² × ½ = 2.', '2² × ½ = 2.')),
    law('l5', 2, 1, 2, 2, [4, 8, 6], 1, 'A và B là khí. Nén bình còn một nửa thể tích.', 'A and B are gases. Squeeze the vessel to half its volume.', q('Nén lại thì cả hai nồng độ đều gấp đôi: 2² × 2.', 'Squeezing doubles both concentrations: 2² × 2.'), true),
    law('l6', 1, 1, 4, 0.5, [2, 8, 6], 0, 'A gấp bốn, B còn một nửa.', 'Four times A and half of B.', q('4 × ½ = 2.', '4 × ½ = 2.'))
  ];
  /** g: how many times faster for each 10 °C; from, to in °C */
  function heat(id, g, from, to, keys, answer, why) { var up = to > from; return { id: id, game: 'heat', g: g, from: from, to: to, keys: keys, opts: keys.map(up ? times : slower), answer: answer, ask: q('Cứ thêm 10 °C thì nhanh gấp ' + g + '. Từ ' + from + ' °C ' + (up ? 'lên ' : 'xuống ') + to + ' °C thì sao?', 'Each extra 10 °C makes it ' + g + ' times as fast. What about going from ' + from + ' °C ' + (up ? 'up' : 'down') + ' to ' + to + ' °C?'), why: why }; }
  var HEATS = [
    heat('h1', 2, 15, 45, [3, 6, 8], 2, q('Ba bậc: 2 × 2 × 2.', 'Three steps: 2 × 2 × 2.')),
    heat('h2', 3, 25, 45, [9, 6, 20], 0, q('Hai bậc: 3 × 3.', 'Two steps: 3 × 3.')),
    heat('h3', 2, 30, 10, [4, 2, 20], 0, q('Đi xuống hai bậc, mỗi bậc chia đôi.', 'Two steps down, halving each time.')),
    heat('h4', 2, 25, 65, [8, 16, 40], 1, q('Bốn bậc: 2 × 2 × 2 × 2.', 'Four steps: 2 × 2 × 2 × 2.')),
    heat('h5', 3, 60, 30, [9, 27, 30], 1, q('Ba bậc xuống, mỗi bậc chia ba.', 'Three steps down, a third each time.')),
    heat('h6', 4, 30, 60, [12, 30, 64], 2, q('Ba bậc: 4 × 4 × 4.', 'Three steps: 4 × 4 × 4.'))
  ];
  var GAMES = [
    { id: 'law', task: 'c10rt-t1', name: q('Đổi nồng độ', 'Change the mix'), rule: q('Số mũ cho biết phải nhân mấy lần.', 'The power tells how many times to multiply.'), cases: LAWS },
    { id: 'heat', task: 'c10rt-t2', name: q('Bậc thang nhiệt độ', 'Temperature steps'), rule: q('Mỗi bậc là 10 °C. Lên một bậc thì nhân, xuống một bậc thì chia.', 'Each step is 10 °C. Going up multiplies, going down divides.'), cases: HEATS }
  ];
  var NEED = 4;

  function found(c) { return c.game === 'law' ? Math.pow(c.fa, c.a) * Math.pow(c.fb, c.b) : Math.pow(c.g, Math.abs(c.to - c.from) / 10); }
  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 24, weight: 800, fill: fill || INK }); }
  /** A vessel with nA red and nB blue particles in a grid. */
  function vessel(x, y, w, nA, nB) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="96" rx="8" fill="#fff" stroke="' + INK + '" stroke-width="3"/>', n = nA + nB, cols = w > 100 ? 4 : 2, rows = Math.ceil(n / cols), i, order = [];
    for (i = 0; i < Math.max(nA, nB); i++) { if (i < nA) order.push('A'); if (i < nB) order.push('B'); }
    order.forEach(function (k, j) { var cx = x + w * ((j % cols) + 0.5) / cols, cy = y + 96 * (Math.floor(j / cols) + 0.5) / rows; s += '<circle class="' + k.toLowerCase() + '" cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="9" fill="' + (k === 'A' ? '#f87171' : '#60a5fa') + '" stroke="' + INK + '" stroke-width="2"/>'; });
    return s;
  }
  function mul(k) { return k === 1 ? '' : k < 1 ? ' : ' + 1 / k : ' × ' + k; }
  function lawPic(c, done) {
    var n = found(c), s = big(200, 32, 'v = k·[A]' + pw(c.a) + '·[B]' + pw(c.b), INK, 26);
    s += vessel(24, 50, 130, 2, 2) + KL.svg.arrow(172, 98, 224, 98, '#94a3b8', 5) + (c.squeeze ? vessel(274, 50, 65, 2, 2) : vessel(244, 50, 130, 2 * c.fa, 2 * c.fb));
    s += dot(186, 176, 9, '#f87171') + dot(298, 176, 9, '#60a5fa') + big(238, 184, 'A' + (c.squeeze ? '' : mul(c.fa)), INK, 22) + big(350, 184, 'B' + (c.squeeze ? '' : mul(c.fb)), INK, 22);
    if (!done) return s + same(200, 246, '?', RED);
    return s + '<g class="found" data-n="' + n + '">' + big(200, 246, n === 1 ? 'v = v' : 'v × ' + n, RED, 30) + '</g>';
  }
  function heatPic(c, done) {
    var k = Math.abs(c.to - c.from) / 10, up = c.to > c.from, n = found(c), w = 66, h = 26, x0 = 200 - (k + 1) * w / 2, y0 = up ? 96 + k * h : 96, d = 'M' + x0 + ',' + y0, i, s = '';
    for (i = 1; i <= k; i++) d += ' h' + w + ' v' + (up ? -h : h);
    s = path(d + ' h' + w, up ? RED : '#2563eb', 6) + big(x0 + 30, y0 - 16, c.from + '°', INK, 24) + big(x0 + (k + 0.5) * w, (up ? y0 - k * h : y0 + k * h) - 16, c.to + '°', INK, 24);
    if (!done) return s + same(200, 250, '?', RED);
    var sum = []; for (i = 0; i < k; i++) sum.push(c.g);
    return s + '<g class="found" data-n="' + n + '">' + big(200, 250, (up ? '' : '1 : (') + sum.join(' × ') + (up ? '' : ')') + (up ? ' = ' + n : ' = 1 : ' + n), RED, 22) + '</g>';
  }
  function draw(c, done) { return '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>' + (c.game === 'law' ? lawPic(c, done) : heatPic(c, done)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c10-rate-w', '.c10rt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c10rt .wk-seg{flex-wrap:wrap}.c10rt .wk-seg button{min-height:46px;min-width:48px}.c10rt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c10rt'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, LAWS: LAWS, HEATS: HEATS, vessel: vessel, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c10-rate/speed-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
