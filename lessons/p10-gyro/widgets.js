/* Widget for p10-gyro: (1) what keeps something from falling; (2) what the axis of a spinning thing does.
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
  /** upright game: u = 0 kept up by spinning, 1 kept up by steering, 2 kept up by its base or weight. axis game: a = 0 axis holds its direction, 1 axis sweeps a circle, 2 falls over. */
  function found(c) { return c.game === 'upright' ? c.u : c.a; }
  var UP = [q('Nhờ đang quay', 'By spinning'), q('Nhờ lái liên tục', 'By constant steering'), q('Nhờ chân đế, trọng tâm', 'By its base and weight')];
  function g1(id, u, answer, vi, e, why) { return { id: id, game: 'upright', u: u, opts: UP, answer: answer, ask: q(vi, e), why: why }; }
  var STAND = [
    g1('a1', 0, 0, 'Con vụ gỗ đứng trên đầu đinh', 'A wooden top standing on its nail', q('Hết quay là nằm lăn ra.', 'Once it stops spinning, it lies down.')),
    g1('a2', 2, 2, 'Con lật đật', 'A roly-poly toy', q('Bụng nặng luôn kéo nó đứng lại.', 'Its heavy belly always pulls it upright.')),
    g1('a3', 2, 2, 'Ghế ba chân', 'A three-legged stool', q('Trọng tâm nằm trên vùng giữa ba chân.', 'Its centre of gravity sits above the area between the legs.')),
    g1('a4', 1, 1, 'Người đi xe đạp thật chậm qua hẻm', 'Someone cycling very slowly down an alley', q('Tay lái ngoáy qua ngoáy lại suốt.', 'The handlebars wiggle all the way.')),
    g1('a5', 1, 1, 'Giữ cây chổi dựng đứng trên lòng bàn tay', 'Balancing an upright broom on your palm', q('Bàn tay chạy theo phía cây chổi ngả.', 'Your hand chases whichever way it leans.')),
    g1('a6', 0, 0, 'Đồng xu búng xoay tít trên bàn', 'A flicked coin whirling on a table', q('Quay chậm lại là nó lảo đảo.', 'As it slows it starts to wobble.'))
  ];
  var AXIS = [q('Trục giữ nguyên hướng', 'The axis keeps its direction'), q('Trục quét một vòng', 'The axis sweeps a circle'), q('Đổ xuống', 'It falls over')];
  function g2(id, a, answer, vi, e, why) { return { id: id, game: 'axis', a: a, opts: AXIS, answer: answer, ask: q(vi, e), why: why }; }
  var SPINS = [
    g2('b1', 2, 2, 'Con vụ đặt đứng yên trên đầu đinh rồi buông', 'A top set still on its nail, then let go', q('Không quay thì trọng lực thắng ngay.', 'With no spin, gravity wins at once.')),
    g2('b2', 0, 0, 'Con quay nằm trong khung ba vòng, con xoay cái khung', 'A gyroscope in a three-ring frame; you turn the frame', q('Khung quay quanh nó, không bẻ được nó.', 'The rings turn around it and cannot twist it.')),
    g2('b3', 0, 0, 'Vệ tinh quay tròn giữa vũ trụ, không gì chạm vào', 'A spinning satellite in space, touched by nothing', q('Không có moment lực thì trục đứng yên một hướng.', 'With no torque, the axis points one way.')),
    g2('b4', 1, 1, 'Con vụ hơi nghiêng, đang quay tít trên sân', 'A slightly tilted top spinning fast in the yard', q('Đầu trên của nó vẽ một vòng tròn.', 'Its upper end draws a circle.')),
    g2('b5', 1, 1, 'Bánh xe quay nhanh, treo dây ở một đầu trục', 'A fast wheel hung by a string at one end of its axle', q('Nó đi vòng quanh sợi dây.', 'It walks around the string.')),
    g2('b6', 2, 2, 'Đồng xu đã hết đà', 'A coin that has run out of spin', q('Ma sát ăn dần sự quay.', 'Friction eats the spin away.'))
  ];
  var GAMES = [
    { id: 'upright', task: 'p10gy-t1', name: q('Đứng nhờ gì', 'What keeps it up'), rule: q('Vật này không đổ là nhờ đâu?', 'What stops this from falling?'), cases: STAND },
    { id: 'axis', task: 'p10gy-t2', name: q('Trục đi đâu', 'Where does the axis go'), rule: q('Chuyện gì xảy ra với trục?', 'What happens to the axis?'), cases: SPINS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'upright') {
      if (n === 0) return s + '<path d="M110,92 H290 L206,226 H194 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="9"/>' + path('M200,88 V48', INK, 13) + path('M96,60 Q200,14 304,60 M280,38 L304,60 L274,72', BLUE, 9) + '</g>';
      if (n === 1) return s + path('M200,220 L236,50', INK, 14) + path('M70,220 H170 M94,198 L70,220 L94,242 M230,220 H330 M306,198 L330,220 L306,242', GREEN, 11) + '</g>';
      return s + '<path d="M200,44 L320,226 H80 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="9"/><circle cx="200" cy="176" r="19" fill="' + RED + '"/></g>';
    }
    if (n === 0) return s + path('M200,236 V40 M178,64 L200,40 L222,64', BLUE, 13) + '<rect x="110" y="124" width="180" height="42" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="8"/></g>';
    if (n === 1) return s + path('M200,238 L276,76', INK, 13) + path('M124,72 Q124,40 200,40 Q276,40 276,72 Q276,104 200,104 Q124,104 124,72 M108,88 L124,66 L144,86', BLUE, 9) + '</g>';
    return s + path('M60,222 H340', INK, 9) + '<path d="M120,206 L104,120 L262,196 L262,206 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="8"/>' + path('M300,70 V168 M276,142 L300,168 L324,142', RED, 12) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-gyro-w', '.p10gy .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10gy .wk-seg{flex-wrap:wrap}.p10gy .wk-seg button{min-height:46px;min-width:48px}.p10gy .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10gy'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, STAND: STAND, SPINS: SPINS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-gyro/spin-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
