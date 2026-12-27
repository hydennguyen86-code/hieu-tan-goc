/* Widget for p10-loop: (1) seat push compared with sitting still on a curved path; (2) whether one change makes a bend safer or riskier.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** feel game: push of the seat as a share of the weight, cos(tilt) + k, where k = v^2/(g r), minus on a hump. turn game: risk = v^2 h / (r mu), all as multiples of the first drive. */
  function feel(c) { var n = Math.cos(c.th * Math.PI / 180) + c.k; return n > 1.001 ? 0 : n < 0.999 ? 2 : 1; }
  function turn(c) { var x = c.v * c.v * c.h / (c.r * c.mu); return x < 0.999 ? 0 : x > 1.001 ? 2 : 1; }
  function found(c) { return c.game === 'feel' ? feel(c) : turn(c); }
  var FEEL = [q('Mạnh hơn', 'Harder'), q('Y như thế', 'Just the same'), q('Yếu hơn', 'More gently')];
  function g1(id, shape, th, k, answer, vi, e, why) { return { id: id, game: 'feel', shape: shape, th: th, k: k, opts: FEEL, answer: answer, ask: q(vi, e), why: why }; }
  var SEATS = [
    g1('a1', 'dip', 0, 0.5, 0, 'Tàu lượn lao qua chỗ trũng', 'A coaster rushing through a dip', q('Ghế vừa đỡ người, vừa bẻ đường đi cong lên.', 'The seat holds you up and also bends your path upward.')),
    g1('a2', 'hump', 0, -0.5, 2, 'Xe chạy nhanh qua đỉnh cầu cong', 'A car speeding over the top of a humped bridge', q('Trọng lực lo việc bẻ cong đường đi, ghế đỡ ít lại.', 'Gravity bends the path, so the seat holds less.')),
    g1('a3', 'high', 40, 0, 2, 'Xích đu vừa lên tới chỗ cao nhất', 'A swing that has just reached its highest point', q('Người đang nghiêng và gần như dừng, ghế chỉ đỡ một phần.', 'You are tilted and nearly still; the seat holds just part.')),
    g1('a4', 'flat', 0, 0, 1, 'Xe chạy đều trên đường thẳng, phẳng', 'A car at steady speed on a straight, flat road', q('Đường đi không cong thì không cần thêm lực nào.', 'With no bend in the path, no extra force is needed.')),
    g1('a5', 'flat', 0, 0, 1, 'Thang cuốn đưa con lên đều đều', 'An escalator carrying you up steadily', q('Đi lên mà đều và thẳng thì cũng như đứng yên.', 'Going up steadily in a line is like standing still.')),
    g1('a6', 'dip', 0, 0.6, 0, 'Xích đu lướt qua chỗ thấp nhất', 'A swing sweeping through its lowest point', q('Chỗ này chạy nhanh nhất, đường lại cong lên.', 'This is the fastest spot and the path bends upward.'))
  ];
  var RISK = [q('An toàn hơn', 'Safer'), q('Như cũ', 'As before'), q('Nguy hiểm hơn', 'Riskier')];
  function g2(id, m, answer, vi, e, why) { return { id: id, game: 'turn', v: m.v || 1, r: m.r || 1, h: m.h || 1, mu: m.mu || 1, opts: RISK, answer: answer, ask: q(vi, e), why: why }; }
  var TURNS = [
    g2('b1', { v: 2 }, 2, 'Chạy nhanh gấp đôi', 'Drive twice as fast', q('Tốc độ gấp đôi thì lực cần có gấp bốn.', 'Double the speed needs four times the force.')),
    g2('b2', { r: 2 }, 0, 'Khúc cua được mở rộng ra', 'The bend is rebuilt wider', q('Cua thoải thì lực cần có nhỏ lại.', 'A gentle bend needs less force.')),
    g2('b3', { h: 0.5 }, 0, 'Dời hàng nặng từ nóc xuống sàn xe', 'Move heavy goods from the roof to the floor', q('Phần nặng nằm thấp thì xe khó đổ.', 'With the weight low down, the car hardly tips.')),
    g2('b4', {}, 1, 'Sơn lại xe thành màu đỏ', 'Paint the car red', q('Màu sơn không dính gì tới lực.', 'Paint has nothing to do with force.')),
    g2('b5', {}, 1, 'Đi khúc cua phẳng ấy theo chiều ngược lại', 'Drive that flat bend the other way', q('Vẫn tốc độ ấy, vẫn độ cong ấy.', 'The speed and the bend are the same.')),
    g2('b6', { mu: 0.5 }, 2, 'Trời vừa đổ mưa', 'It has just started to rain', q('Đường ướt thì lốp bám kém hẳn.', 'Tyres grip far less on a wet road.'))
  ];
  var GAMES = [
    { id: 'feel', task: 'p10lp-t1', name: q('Ghế đẩy cỡ nào', 'How hard the seat pushes'), rule: q('So với lúc ngồi yên, ghế đẩy con thế nào?', 'Compared with sitting still, how does the seat push you?'), cases: SEATS },
    { id: 'turn', task: 'p10lp-t2', name: q('Vào khúc cua', 'Into the bend'), rule: q('Đổi một điều này thì khúc cua ra sao?', 'Change just this. What about the bend?'), cases: TURNS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, k, c, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (w || 5) + '"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'feel') {
      var road = { dip: 'M40,150 Q150,270 260,150', hump: 'M40,232 Q150,112 260,232', flat: 'M40,196 H260', high: 'M40,120 Q90,232 260,232' }[c.shape];
      var y = { dip: 188, hump: 150, flat: 174, high: 126 }[c.shape], x = c.shape === 'high' ? 78 : 150;
      s += path(road, INK, 8) + dot(x, y, 16, '#fdba74');
      if (!done) return s + big(330, 160, '?', RED, 84);
      var len = [96, 62, 30][n], top = 212 - len;
      return s + '<g class="found" data-n="' + n + '">' + path('M330,212 V' + (top + 4) + ' M314,' + (top + 18) + ' L330,' + top + ' L346,' + (top + 18), [RED, INK, BLUE][n], 11) + path('M300,226 H360', '#94a3b8', 6) + '</g>';
    }
    s += path('M70,250 V190 Q70,60 200,60 H270', '#94a3b8', 58) + path('M70,250 V190 Q70,60 200,60 H270', '#fff', 4);
    s += '<rect x="50" y="176" width="40" height="58" rx="10" fill="#60a5fa" stroke="' + INK + '" stroke-width="5"/>';
    if (!done) return s + big(290, 196, '?', RED, 84);
    return s + '<g class="found" data-n="' + n + '">' + (n === 0 ? path('M256,166 L280,192 L326,138', GREEN, 12) : n === 1 ? path('M262,152 H318 M262,180 H318', INK, 12) : path('M264,140 L314,190 M314,140 L264,190', RED, 12)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-loop-w', '.p10lp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10lp .wk-seg{flex-wrap:wrap}.p10lp .wk-seg button{min-height:46px;min-width:48px}.p10lp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10lp'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SEATS: SEATS, TURNS: TURNS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-loop/ride-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
