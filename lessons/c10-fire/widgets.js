/* Widget for c10-fire: (1) which side of the fire triangle is taken away; (2) will a liquid catch fire at this temperature.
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
  /** stop game: which of fuel, oxygen, heat has been taken away. light game: compare the temperature with the flash point and the auto-ignition point. */
  function stop(c) { return c.left.indexOf(0); }
  function light(c) { return c.t >= c.auto ? 2 : c.t >= c.flash ? 0 : 1; }
  function found(c) { return c.game === 'stop' ? stop(c) : light(c); }
  var PT = [q('Bớt chất cháy', 'Removes fuel'), q('Ngăn oxygen', 'Blocks oxygen'), q('Làm nguội', 'Cools it')];
  function pcase(id, left, answer, ask, why) { return { id: id, game: 'stop', left: left, opts: PT, answer: answer, ask: ask, why: why }; }
  var STOPS = [
    pcase('a1', [0, 1, 1], 0, q('Khoá van bình gas, bếp tắt.', 'The gas valve is shut and the stove goes out.'), q('Không còn gas chảy ra nữa.', 'No more gas flows out.')),
    pcase('a2', [1, 1, 0], 2, q('Dội nước lên đống củi đang cháy.', 'Water is poured on burning firewood.'), q('Nước hút rất nhiều nhiệt khi bốc hơi.', 'Water takes in a lot of heat as it turns to steam.')),
    pcase('a3', [1, 1, 0], 2, q('Lính cứu hoả phun nước lên căn nhà bên cạnh, chưa cháy.', 'Firefighters spray the house next door, which is not yet on fire.'), q('Tường mát thì không bén lửa.', 'A cool wall will not catch.')),
    pcase('a4', [1, 0, 1], 1, q('Đậy vung kín lên chảo dầu đang cháy.', 'A lid is put tightly on a burning pan of oil.'), q('Không khí mới không vào được.', 'Fresh air cannot get in.')),
    pcase('a5', [1, 0, 1], 1, q('Trùm chăn chữa cháy lên ngọn lửa nhỏ.', 'A fire blanket is laid over a small flame.'), q('Chăn kín cách lửa với không khí.', 'The blanket keeps the flame from the air.')),
    pcase('a6', [0, 1, 1], 0, q('Dọn trống một dải rừng để lửa không lan qua.', 'A strip of forest is cleared so that fire cannot cross.'), q('Tới dải trống, lửa không còn gì để đốt.', 'At the bare strip there is nothing to burn.'))
  ];
  var LT = [q('Có lửa mồi là bén', 'Catches if lit'), q('Chưa bén', 'Does not catch'), q('Tự bùng cháy', 'Bursts into flame')];
  function lcase(id, vi, en, t, flash, auto, answer, why) { return { id: id, game: 'light', t: t, flash: flash, auto: auto, opts: LT, answer: answer, ask: q(vi + ' đang ở ' + t + ' °C. Điểm chớp cháy ' + String(flash).replace('-', '−') + ' °C, tự bốc cháy ' + auto + ' °C.', en + ' is at ' + t + ' °C. Flash point ' + String(flash).replace('-', '−') + ' °C, auto-ignition ' + auto + ' °C.'), why: why }; }
  var LIGHTS = [
    lcase('b1', 'Dầu ăn để quên trên bếp', 'Cooking oil forgotten on the stove', 430, 320, 410, 2, q('Quá nóng thì chẳng cần lửa mồi. Đừng bao giờ bỏ chảo dầu.', 'That hot, it needs no spark. Never leave a pan of oil.')),
    lcase('b2', 'Xăng', 'Petrol', 25, -43, 280, 0, q('Xăng luôn toả sẵn hơi. Một tia lửa điện là đủ.', 'Petrol always gives off vapour. One electric spark is enough.')),
    lcase('b3', 'Cồn rửa tay', 'Hand alcohol', 32, 17, 363, 0, q('Bôi cồn xong, chờ khô hẳn rồi mới lại gần bếp.', 'After hand alcohol, let it dry fully before going near a stove.')),
    lcase('b4', 'Dầu hoả trong thùng', 'Kerosene in a drum', 22, 38, 210, 1, q('Hơi còn ít. Nhưng thấm vào vải hay bấc thì bén ngay, đừng thử.', 'Little vapour yet. Soaked into cloth it does catch, so never test it.')),
    lcase('b5', 'Dầu chiên sôi lăn tăn', 'Oil frying gently', 175, 320, 410, 1, q('Nhiệt độ chiên thường còn cách xa chỗ nguy.', 'Normal frying is still far from the danger point.')),
    lcase('b6', 'Dầu hoả nhỏ lên mặt sắt nung', 'Kerosene dripped on red-hot iron', 520, 38, 210, 2, q('Mặt sắt nóng hơn cả nhiệt độ tự bốc cháy.', 'The iron is hotter than the auto-ignition point.'))
  ];
  var GAMES = [
    { id: 'stop', task: 'c10fr-t1', name: q('Lửa mất gì', 'What the fire lost'), rule: q('Lửa cần đủ ba thứ. Cách này lấy đi thứ nào?', 'A fire needs three things. Which one is taken away?'), cases: STOPS },
    { id: 'light', task: 'c10fr-t2', name: q('Bén hay chưa', 'Will it catch'), rule: q('So nhiệt độ lúc này với hai mốc.', 'Compare the temperature now with the two marks.'), cases: LIGHTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function flame(x, y, k) { return '<g transform="translate(' + x + ',' + y + ') scale(' + k + ')"><path d="M0,-34 Q22,-8 18,12 Q14,30 0,30 Q-14,30 -18,12 Q-20,0 -10,-10 Q-8,-2 -3,-2 Q-6,-18 0,-34 Z" fill="#f97316" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><path d="M0,0 Q9,12 6,20 Q3,26 0,26 Q-5,26 -7,20 Q-8,12 0,0 Z" fill="#fde047"/></g>'; }
  function ty(t) { return Math.round((236 - (t + 50) * 0.35) * 10) / 10; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), g = '<g class="found" data-n="' + n + '">';
    if (c.game === 'stop') {
      var P = ['M96,226 H304', 'M96,226 L200,50', 'M304,226 L200,50'], C = ['#92400e', '#38bdf8', '#dc2626'], i;
      if (!done) { for (i = 0; i < 3; i++) s += path(P[i], C[i], 14); return s + flame(200, 160, 1.3) + big(336, 80, '?', RED, 70); }
      s += g; for (i = 0; i < 3; i++) s += i === n ? '<path d="' + P[i] + '" fill="none" stroke="#cbd5e1" stroke-width="8" stroke-dasharray="4 16" stroke-linecap="round"/>' : path(P[i], C[i], 14);
      var X = [[200, 226], [148, 138], [252, 138]][n];
      return s + path('M' + (X[0] - 14) + ',' + (X[1] - 14) + ' L' + (X[0] + 14) + ',' + (X[1] + 14) + ' M' + (X[0] + 14) + ',' + (X[1] - 14) + ' L' + (X[0] - 14) + ',' + (X[1] + 14), RED, 9) + path('M192,180 Q184,166 196,156 Q208,146 198,132', '#94a3b8', 6) + '</g>';
    }
    s += '<rect x="70" y="24" width="34" height="220" rx="17" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + path('M112,' + ty(c.flash) + ' H170', '#f59e0b', 7) + path('M112,' + ty(c.auto) + ' H170', RED, 7) + '<circle cx="190" cy="' + ty(c.flash) + '" r="8" fill="#f59e0b" stroke="' + INK + '" stroke-width="2"/>' + flame(192, ty(c.auto), 0.45);
    if (!done) return s + big(312, 164, '?', RED, 84);
    s += g + '<rect x="78" y="' + ty(c.t) + '" width="18" height="' + (238 - ty(c.t)) + '" rx="9" fill="#2563eb"/>';
    if (n === 1) s += path('M272,100 L340,168 M340,100 L272,168', '#64748b', 12);
    else s += flame(312, 140, 1.7) + (n === 0 ? path('M256,206 L286,186', '#92400e', 8) : '');
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c10-fire-w', '.c10fr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c10fr .wk-seg{flex-wrap:wrap}.c10fr .wk-seg button{min-height:46px;min-width:48px}.c10fr .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c10fr'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, STOPS: STOPS, LIGHTS: LIGHTS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c10-fire/fire-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
