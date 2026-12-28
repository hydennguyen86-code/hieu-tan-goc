/* Widget for b11-snakeskin: (1) what makes shedding easier; (2) safe habits near snakes.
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
  /** shed game: k = 0 easier, 1 same, 2 harder. near game: w = 0 do it, 1 no use, 2 dangerous. */
  function found(c) { return c.game === 'shed' ? c.k : c.w; }
  var ENDS = [q('Lột dễ hơn', 'Sheds more easily'), q('Không ảnh hưởng', 'No effect'), q('Lột khó hơn', 'Sheds with difficulty')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'shed', k: k, opts: ENDS, answer: answer, ask: q(vi, e), why: why }; }
  var SHEDS = [
    g1('a1', 0, 0, 'Chỗ ở đủ ẩm', 'A home with enough damp', q('Da cũ mềm và dễ tách.', 'Old skin stays soft and parts easily.')),
    g1('a2', 2, 2, 'Chuồng khô khốc nhiều tuần', 'A bone-dry cage for weeks', q('Da cũ khô, dính thành mảng.', 'Old skin dries and sticks in patches.')),
    g1('a3', 2, 2, 'Bị đói và ốm lâu ngày', 'Hungry and ill for a long time', q('Cơ thể thiếu nguyên liệu làm da mới.', 'The body lacks material for new skin.')),
    g1('a4', 1, 1, 'Rắn có sọc hay có đốm', 'Striped or spotted', q('Hoa văn không làm da dính thêm.', 'Patterns do not make skin stick.')),
    g1('a5', 1, 1, 'Có người đặt tên cho nó', 'Someone gives it a name', q('Tên gọi không chạm tới da.', 'A name never touches the skin.')),
    g1('a6', 0, 0, 'Có khúc cây nhám để cọ', 'A rough branch to rub against', q('Cọ mõm vào đó để lật mép da.', 'It rubs its snout there to turn the edge.'))
  ];
  var MEANS = [q('Nên làm', 'Do it'), q('Không ích gì', 'No use'), q('Nguy hiểm, đừng làm', 'Dangerous, do not')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'near', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var NEAR = [
    g2('b1', 2, 2, 'Thò tay vào hang có da rắn lột', 'Reaching into a hole where a shed skin lies', q('Chủ nhân có thể còn ở trong.', 'The owner may still be inside.')),
    g2('b2', 0, 0, 'Rửa tay xà bông sau khi sờ da rắn lột', 'Washing with soap after touching a shed skin', q('Trên da có thể có vi khuẩn.', 'There may be bacteria on it.')),
    g2('b3', 0, 0, 'Gặp rắn thì đứng yên, lùi chậm, báo người lớn', 'Seeing a snake: stop, back off slowly, tell an adult', q('Rắn thường chỉ cắn khi bị dồn.', 'Snakes mostly bite when cornered.')),
    g2('b4', 1, 1, 'Đọc thần chú cho rắn lột lẹ', 'Chanting a spell to speed the shed', q('Rắn đâu có nghe hiểu.', 'The snake does not understand.')),
    g2('b5', 1, 1, 'Đếm số lần lột để chia ra tuổi rắn', 'Counting sheds to work out its age', q('Mỗi con lột nhiều ít khác nhau.', 'Each snake sheds a different number of times.')),
    g2('b6', 2, 2, 'Lấy nhíp gỡ mảng da khô trên mắt rắn', 'Tweezing dry skin off a snake’s eye', q('Dễ làm hỏng mắt nó, và dễ bị cắn.', 'You may ruin its eye, and get bitten.'))
  ];
  var GAMES = [
    { id: 'shed', task: 'b11mo-t1', name: q('Lột dễ hay khó', 'Easy or hard to shed'), rule: q('Con rắn sắp lột da. Chuyện này thì sao?', 'A snake is about to shed. What about this?'), cases: SHEDS },
    { id: 'near', task: 'b11mo-t2', name: q('Gần rắn cho an toàn', 'Staying safe near snakes'), rule: q('Việc này thì sao?', 'What about this?'), cases: NEAR }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f0fdf4"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'shed') {
      if (n === 1) return s + path('M126,137 H274', '#94a3b8', 24) + '</g>';
      s += path('M84,170 Q126,90 168,150 Q206,206 246,140 Q274,96 316,130', n === 0 ? GREEN : '#64748b', 30);
      if (n === 0) return s + path('M96,92 H176 M156,76 L178,92 L156,108', INK, 9) + '</g>';
      return s + path('M112,84 L150,196 M196,96 L176,210 M256,84 L276,196', RED, 9) + '</g>';
    }
    if (n === 0) return s + path('M120,142 L178,196 L286,84', GREEN, 24) + '</g>';
    if (n === 1) return s + path('M126,137 H274', '#94a3b8', 24) + '</g>';
    return s + '<path d="M200,54 L306,214 H94 Z" fill="#fde047" stroke="' + INK + '" stroke-width="9"/>' + big(200, 196, '!', INK, 92) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-snakeskin-w', '.b11mo .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11mo .wk-seg{flex-wrap:wrap}.b11mo .wk-seg button{min-height:46px;min-width:48px}.b11mo .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11mo'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SHEDS: SHEDS, NEAR: NEAR, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-snakeskin/shed-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
