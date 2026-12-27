/* Widget for c10-argon: (1) what an atom does with its outer electrons; (2) which noble gas suits a job.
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
  /** shell game: o = electrons in the outer shell, cap = how many that shell holds. job game: need = what the job asks of the gas. */
  function shell(c) { return c.o === c.cap ? 2 : c.o * 2 < c.cap ? 0 : 1; }
  function job(c) { return c.need === 'light' ? 0 : c.need === 'shield' ? 1 : 2; }
  function found(c) { return c.game === 'shell' ? shell(c) : job(c); }
  var SHELL = [q('Cho bớt electron', 'Gives electrons away'), q('Lấy thêm electron', 'Takes electrons in'), q('Đứng yên', 'Stays as it is')];
  function g1(id, o, cap, answer, vi, e, why) { return { id: id, game: 'shell', o: o, cap: cap, opts: SHELL, answer: answer, ask: q(vi, e), why: why }; }
  var ATOMS = [
    g1('a1', 1, 8, 0, 'Sodium, kim loại mềm trong muối ăn', 'Sodium, the soft metal in table salt', q('Cho đi một hạt là nhẹ nhất.', 'Giving a single electron is the easy way.')),
    g1('a2', 8, 8, 2, 'Neon, khí trong biển hiệu đỏ', 'Neon, the gas in red signs', q('Lớp ngoài đầy, chẳng thiếu chẳng thừa.', 'The outer shell is full: nothing missing, nothing spare.')),
    g1('a3', 2, 2, 2, 'Helium, chỉ có một lớp, chứa được hai hạt', 'Helium, with a single shell that holds a pair', q('Lớp ấy nhỏ, hai hạt là đầy.', 'That shell is small, and a pair fills it.')),
    g1('a4', 7, 8, 1, 'Chlorine, khí mùi hắc ở hồ bơi', 'Chlorine, the sharp smell at a pool', q('Còn đúng một chỗ trống nên giành rất dữ.', 'With just a single gap it grabs fiercely.')),
    g1('a5', 6, 8, 1, 'Oxygen, khí làm sắt gỉ', 'Oxygen, the gas that rusts iron', q('Hai chỗ trống, nên gặp gì cũng muốn bám.', 'With a pair of gaps it clings to nearly anything.')),
    g1('a6', 2, 8, 0, 'Magnesium, cháy sáng loá trong pháo hoa', 'Magnesium, which burns dazzling white in fireworks', q('Cùng hai hạt như helium, mà lớp này còn rộng chỗ.', 'A pair like helium has, but this shell has room to spare.'))
  ];
  var JOB = [q('Helium', 'Helium'), q('Argon', 'Argon'), q('Neon', 'Neon')];
  function g2(id, need, answer, vi, e, why) { return { id: id, game: 'job', need: need, opts: JOB, answer: answer, ask: q(vi, e), why: why }; }
  var JOBS = [
    g2('b1', 'glow', 2, 'Làm biển hiệu ống thuỷ tinh sáng đỏ cam', 'A glass-tube sign that shines orange-red', q('Có điện chạy qua, nó cho đúng màu ấy.', 'With electricity passing, it gives just that colour.')),
    g2('b2', 'light', 0, 'Bơm quả bóng chở máy đo thời tiết lên cao', 'Filling the balloon that lifts weather instruments', q('Nhẹ hơn không khí nhiều, lại không cháy.', 'It is far lighter than air and will not burn.')),
    g2('b3', 'light', 0, 'Làm lạnh nam châm trong máy chụp cộng hưởng từ', 'Chilling the magnet in an MRI scanner', q('Các nguyên tử bé nhẹ này gần như không níu nhau, nên lạnh cực độ vẫn lỏng.', 'These light little atoms barely pull on each other, so it stays liquid at extreme cold.')),
    g2('b4', 'shield', 1, 'Phủ lên mối hàn inox cho khỏi cháy đen', 'Covering a stainless-steel weld so it does not char', q('Nặng hơn không khí nên nằm phủ được, lại rẻ.', 'Heavier than air, it lies on top, and it is cheap.')),
    g2('b5', 'shield', 1, 'Bơm vào giữa hai lớp kính cửa sổ cho đỡ truyền nhiệt', 'Filling the gap in double windows to slow heat', q('Nguyên tử nặng, chạy chậm, truyền nhiệt kém không khí.', 'Its heavy, slow atoms carry heat less well than air.')),
    g2('b6', 'glow', 2, 'Thắp chữ đỏ rực trước quán ăn kiểu xưa', 'Lighting the red letters of an old-style diner', q('Màu khác thì phải đổi khí hoặc tráng bột màu trong ống.', 'Other colours need other gases or a coated tube.'))
  ];
  var GAMES = [
    { id: 'shell', task: 'c10he-t1', name: q('Lớp ngoài đầy chưa', 'Is the outer shell full'), rule: q('Khi gặp nguyên tử khác, nó thường làm gì?', 'When it meets other atoms, what does it tend to do?'), cases: ATOMS },
    { id: 'job', task: 'c10he-t2', name: q('Chọn khí cho việc', 'Pick a gas for the job'), rule: q('Việc này nên dùng khí nào?', 'Which gas suits this job?'), cases: JOBS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, k, c, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (w || 5) + '"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, a;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'shell') {
      s += dot(200, 140, 26, '#fbbf24') + '<circle cx="200" cy="140" r="86" fill="none" stroke="#94a3b8" stroke-width="5"/>';
      for (i = 0; i < c.cap; i++) { a = i / c.cap * 2 * Math.PI - Math.PI / 2; s += dot(Math.round(200 + 86 * Math.cos(a)), Math.round(140 + 86 * Math.sin(a)), 13, i < c.o ? '#3b82f6' : '#fff', 4); }
      return s + '</g>';
    }
    if (n === 0) return s + '<ellipse cx="200" cy="104" rx="54" ry="64" fill="#fca5a5" stroke="' + INK + '" stroke-width="6"/>' + path('M200,170 V236', INK, 5) + '</g>';
    if (n === 1) return s + '<rect x="90" y="190" width="220" height="30" rx="4" fill="#94a3b8" stroke="' + INK + '" stroke-width="5"/>' + dot(140, 160, 18, '#c4b5fd') + dot(184, 160, 18, '#c4b5fd') + dot(228, 160, 18, '#c4b5fd') + dot(272, 160, 18, '#c4b5fd') + '</g>';
    return s + path('M110,190 V90 L200,190 V90', '#fb923c', 16) + path('M240,90 H300 M240,140 H290 M240,190 H300', '#fb923c', 16) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c10-argon-w', '.c10he .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c10he .wk-seg{flex-wrap:wrap}.c10he .wk-seg button{min-height:46px;min-width:48px}.c10he .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c10he'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, ATOMS: ATOMS, JOBS: JOBS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c10-argon/quiet-gas', mount);
})(typeof window !== 'undefined' ? window : globalThis);
