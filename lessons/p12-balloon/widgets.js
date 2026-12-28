/* Widget for p12-balloon: (1) up, level or down; (2) more or less load.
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
  /** move game: k = 0 up, 1 level, 2 down. load game: w = 0 carries more, 1 carries less, 2 dangerous. */
  function found(c) { return c.game === 'move' ? c.k : c.w; }
  var MOVES = [q('Đi lên', 'Goes up'), q('Giữ độ cao', 'Stays level'), q('Đi xuống', 'Goes down')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'move', k: k, opts: MOVES, answer: answer, ask: q(vi, e), why: why }; }
  var ACTS = [
    g1('a1', 0, 0, 'Phi công đốt thêm một hơi lửa', 'The pilot gives another burst of flame', q('Khí trong túi nóng thêm, loãng thêm.', 'The air inside gets hotter and thinner.')),
    g1('a2', 2, 2, 'Kéo dây mở nắp trên đỉnh túi', 'Pulling the cord that opens the top vent', q('Khí nóng thoát ra, khí lạnh vào thế chỗ.', 'Hot air escapes and cool air takes its place.')),
    g1('a3', 2, 2, 'Tắt lửa một hồi lâu', 'Leaving the flame off for a long while', q('Khí trong túi nguội dần.', 'The air inside slowly cools.')),
    g1('a4', 1, 1, 'Khách bước từ góc này sang góc kia của giỏ', 'Passengers step from one corner to another', q('Tổng khối lượng không đổi.', 'The total mass is unchanged.')),
    g1('a5', 1, 1, 'Phất cờ sang bên phải', 'Waving a flag to the right', q('Cờ không làm khí nóng hay nguội đi.', 'A flag neither heats nor cools the air.')),
    g1('a6', 0, 0, 'Thả bớt bao cát', 'Dropping some sandbags', q('Nhẹ bớt mà lực đẩy vẫn vậy.', 'Less weight with the same push.'))
  ];
  var MEANS = [q('Chở được nhiều hơn', 'Carries more'), q('Chở được ít hơn', 'Carries less'), q('Nguy hiểm, đừng bay', 'Dangerous, do not fly')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'load', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var DAYS = [
    g2('b1', 2, 2, 'Trời sắp dông', 'A thunderstorm is coming', q('Gió giật và sét, phi công nào cũng hoãn.', 'Gusts and lightning: every pilot postpones.')),
    g2('b2', 0, 0, 'Dùng cái túi to gấp đôi', 'Using an envelope twice as big', q('Túi chiếm chỗ của nhiều không khí hơn.', 'It takes the place of more air.')),
    g2('b3', 0, 0, 'Khí trong túi nóng hơn, vẫn dưới mức cho phép', 'Hotter air inside, still under the limit', q('Khí trong túi càng loãng thì càng nhẹ.', 'The thinner the air inside, the lighter.')),
    g2('b4', 1, 1, 'Nắp trên đỉnh đóng không kín', 'The top vent does not shut fully', q('Khí nóng rỉ ra hoài.', 'Hot air keeps leaking out.')),
    g2('b5', 1, 1, 'Vải túi sũng nước mưa', 'The fabric is soaked with rain', q('Nước làm túi nặng thêm.', 'The water adds weight.')),
    g2('b6', 2, 2, 'Bay sát dây điện để ngắm cảnh', 'Flying close to power lines for the view', q('Chạm dây điện là tai nạn rất nặng.', 'Touching a power line is a terrible accident.'))
  ];
  var GAMES = [
    { id: 'move', task: 'p12kh-t1', name: q('Lên hay xuống', 'Up or down'), rule: q('Khí cầu đang lơ lửng. Làm vậy thì sao?', 'The balloon is hovering. What happens?'), cases: ACTS },
    { id: 'load', task: 'p12kh-t2', name: q('Chở được bao nhiêu', 'How much can it carry'), rule: q('So với lúc bình thường thì sao?', 'Compared with normal, what changes?'), cases: DAYS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function bag(x) { return '<path d="M' + (x - 18) + ',178 Q' + (x - 62) + ',134 ' + (x - 56) + ',98 Q' + (x - 44) + ',50 ' + x + ',50 Q' + (x + 44) + ',50 ' + (x + 56) + ',98 Q' + (x + 62) + ',134 ' + (x + 18) + ',178 Z" fill="#fb923c" stroke="' + INK + '" stroke-width="6"/>' + '<rect x="' + (x - 18) + '" y="194" width="36" height="28" rx="4" fill="#92400e" stroke="' + INK + '" stroke-width="5"/>' + path('M' + (x - 16) + ',178 V194 M' + (x + 16) + ',178 V194', INK, 4); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#eff6ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'load' && n === 2) return s + '<path d="M200,54 L306,214 H94 Z" fill="#fde047" stroke="' + INK + '" stroke-width="9"/>' + big(200, 196, '!', INK, 92) + '</g>';
    s += bag(140);
    if (c.game === 'move') {
      if (n === 0) return s + path('M280,204 V76 M246,110 L280,72 L314,110', GREEN, 15) + '</g>';
      if (n === 1) return s + path('M236,118 H324 M236,156 H324', '#94a3b8', 15) + '</g>';
      return s + path('M280,72 V200 M246,166 L280,204 L314,166', ORANGE, 15) + '</g>';
    }
    if (n === 0) return s + path('M280,92 V182 M235,137 H325', GREEN, 18) + '</g>';
    return s + path('M235,137 H325', RED, 18) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-balloon-w', '.p12kh .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12kh .wk-seg{flex-wrap:wrap}.p12kh .wk-seg button{min-height:46px;min-width:48px}.p12kh .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12kh'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, ACTS: ACTS, DAYS: DAYS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-balloon/lift-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
