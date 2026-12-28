/* Widget for p10-bungee: (1) what makes a bungee jump reach deeper or less deep; (2) safety around bungee cords.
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
  /** k = found result of game one, w = found result of game two */
  function found(c) { return c.game === 'depth' ? c.k : c.w; }
  var ENDS = [q('Xuống sâu hơn', 'Goes deeper'), q('Không đổi', 'No change'), q('Xuống ít hơn', 'Less deep')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'depth', k: k, opts: ENDS, answer: answer, ask: q(vi, e), why: why }; }
  var DEPTH = [
    g1('a1', 0, 0, 'Dùng sợi dây dài hơn', 'Using a longer cord', q('Rơi xa hơn rồi dây mới bắt đầu căng.', 'You fall further before it tightens.')),
    g1('a2', 2, 2, 'Chập hai sợi dây làm một', 'Doubling up two cords', q('Hai sợi cùng kéo thì hãm sớm hơn.', 'Two cords pulling stop you sooner.')),
    g1('a3', 2, 2, 'Đổi sang loại dây cứng hơn', 'Switching to a stiffer cord', q('Giãn một chút là đã kéo mạnh rồi.', 'It pulls hard after a small stretch.')),
    g1('a4', 1, 1, 'Vừa rơi vừa hét thật to', 'Screaming loudly on the way', q('Hét cho đỡ sợ, sợi dây không nghe.', 'It helps the nerves; the cord is not listening.')),
    g1('a5', 1, 1, 'Mang vớ hai màu khác nhau', 'Wearing odd socks', q('Vớ lạc đôi không làm đổi định luật nào.', 'Odd socks change no laws of physics.')),
    g1('a6', 0, 0, 'Sợi dây đã nhão ra vì quá cũ', 'The cord has gone slack with age', q('Dây nhão kéo yếu. Người ta phải bỏ nó đi.', 'A tired cord pulls weakly. It must be thrown out.'))
  ];
  var MEANS = [q('Nên làm', 'Do it'), q('Không ích gì', 'No use'), q('Nguy hiểm, đừng làm', 'Dangerous, do not')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'jump', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var JUMP = [
    g2('b1', 2, 2, 'Tự cột dây thun vào người rồi nhảy từ ban công', 'Tying elastic to yourself and jumping off a balcony', q('Dây và nút thắt ở nhà không giữ nổi người.', 'Home elastic and knots cannot hold a person.')),
    g2('b2', 0, 0, 'Cột dây thun vào búp bê rồi thả từ mặt bàn', 'Tying elastic to a doll and dropping it off a table', q('Búp bê thử giùm, mình ngồi đo.', 'The doll does the test while you measure.')),
    g2('b3', 0, 0, 'Hỏi người lớn trước khi chơi trò mạo hiểm', 'Asking an adult before a thrill ride', q('Có trò đòi đủ tuổi, đủ cân, đủ sức khoẻ.', 'Some need a certain age, weight and health.')),
    g2('b4', 1, 1, 'Vỗ tay khen người vừa nhảy', 'Applauding the jumper', q('Người đó còn đang chóng mặt, mà vui.', 'Still dizzy, but pleased.')),
    g2('b5', 1, 1, 'Đặt tên cho sợi dây là Bé Dẻo', 'Naming the cord Stretchy', q('Tên hay, độ cứng vẫn vậy.', 'Nice name, same stiffness.')),
    g2('b6', 2, 2, 'Kéo căng dây thun trước mặt bạn rồi buông', 'Stretching elastic near a friend’s face and letting go', q('Đầu dây bật lại có thể trúng mắt.', 'The end can snap back into an eye.'))
  ];
  var GAMES = [
    { id: 'depth', task: 'p10bj-t1', name: q('Xuống sâu hay ít', 'Deeper or not'), rule: q('Cú nhảy sẽ ra sao?', 'How will the jump go?'), cases: DEPTH },
    { id: 'jump', task: 'p10bj-t2', name: q('Chơi với dây thun', 'Playing with elastic'), rule: q('Việc này thì sao?', 'What about this?'), cases: JUMP }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#e0f2fe"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'depth') {
      s += '<path d="M60,84 H240" fill="none" stroke="' + INK + '" stroke-width="12"/><path d="M80,84 V104 M220,84 V104" fill="none" stroke="' + INK + '" stroke-width="8"/><path d="M150,88 Q136,104 150,118 Q164,132 150,146" fill="none" stroke="#16a34a" stroke-width="8"/><path d="M150,146 V176 M150,176 L134,192 M150,176 L166,192 M150,156 L130,168 M150,156 L170,168" fill="none" stroke="#ea580c" stroke-width="9"/><circle cx="150" cy="202" r="11" fill="#fdba74" stroke="' + INK + '" stroke-width="5"/>';
      if (n === 0) return s + path('M286,130 L308,154 L350,100', '#16a34a', 13) + '</g>';
      if (n === 1) return s + path('M288,130 H350', '#94a3b8', 15) + '</g>';
      return s + path('M292,104 L342,154 M342,104 L292,154', '#dc2626', 13) + '</g>';
    }
    if (n === 0) return s + path('M120,142 L178,196 L286,84', GREEN, 24) + '</g>';
    if (n === 1) return s + path('M126,137 H274', '#94a3b8', 24) + '</g>';
    return s + path('M138,76 L262,200 M262,76 L138,200', RED, 24) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-bungee-w', '.p10bj .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10bj .wk-seg{flex-wrap:wrap}.p10bj .wk-seg button{min-height:46px;min-width:48px}.p10bj .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10bj'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, DEPTH: DEPTH, JUMP: JUMP, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-bungee/cord-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
