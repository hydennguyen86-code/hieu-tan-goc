/* Widget for p10-caliper: (1) which tool fits; (2) which reading step.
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
  /** tool game: k = 0 tape measure, 1 plain ruler, 2 caliper. read game: w = 0 main scale part, 1 vernier part, 2 a slip. */
  function found(c) { return c.game === 'tool' ? c.k : c.w; }
  var WAYS = [q('Thước dây', 'A tape measure'), q('Thước kẻ thường', 'A plain ruler'), q('Thước kẹp', 'A caliper')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'tool', k: k, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var ITEMS = [
    g1('a1', 0, 0, 'Vòng eo để may quần', 'A waist, to sew trousers', q('Eo tròn và mềm, thước phải uốn theo được.', 'A waist is round and soft, so the tool must bend.')),
    g1('a2', 2, 2, 'Đường kính viên bi thép', 'The width of a steel ball', q('Hai hàm ôm sát hai bên viên bi.', 'Two jaws hug the ball on both sides.')),
    g1('a3', 2, 2, 'Đường kính trong của miệng ống nhỏ', 'The inside width of a narrow pipe', q('Cặp mỏ nhỏ phía trên xoè ra chạm thành ống.', 'The small upper jaws open out to touch the wall.')),
    g1('a4', 1, 1, 'Chiều dài quyển vở', 'The length of an exercise book', q('Sai một chút cũng không sao, thước kẻ là đủ.', 'A small error does no harm; a ruler will do.')),
    g1('a5', 1, 1, 'Đoạn thẳng vẽ trên giấy', 'A line drawn on paper', q('Đặt thước sát nét vẽ rồi đọc.', 'Lay the ruler along the line and read.')),
    g1('a6', 0, 0, 'Chiều dài căn phòng', 'The length of a room', q('Quãng này dài tới vài mét.', 'This is several metres long.'))
  ];
  var MEANS = [q('Đọc phần nguyên', 'Reading whole millimetres'), q('Đọc phần lẻ', 'Reading the fraction'), q('Làm sai rồi', 'A mistake')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'read', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var STEPS = [
    g2('b1', 2, 2, 'Kẹp viên bi bị lệch, chỉ chạm mép hàm', 'Gripping the ball crookedly at the edge of the jaws', q('Kẹp lệch thì số đọc không còn là đường kính.', 'Held crookedly, the reading is no longer the width.')),
    g2('b2', 0, 0, 'Xem vạch 0 của thước nhỏ đã qua vạch nào', 'Seeing which mark the small zero has passed', q('Vạch vừa qua cho số milimét trọn vẹn.', 'The last mark passed gives the full millimetres.')),
    g2('b3', 0, 0, 'Đọc số trên thân thước lớn, bên trái vạch 0 nhỏ', 'Reading the large scale just left of the small zero', q('Thân thước lớn chia từng milimét.', 'The large scale is marked in millimetres.')),
    g2('b4', 1, 1, 'Tìm hai vạch thẳng hàng nhau', 'Finding two marks that line up', q('Số thứ tự của vạch ấy cho phần nhỏ hơn 1 mm.', 'The number of that mark gives the part below 1 mm.')),
    g2('b5', 1, 1, 'Nhìn dọc thước nhỏ xem vạch nào trùng', 'Looking along the small scale for the match', q('Nhìn thẳng từ trên xuống, đừng nhìn xéo.', 'Look straight down, not from the side.')),
    g2('b6', 2, 2, 'Siết hàm thật mạnh vào cục tẩy', 'Squeezing the jaws hard on a rubber', q('Cục tẩy lún xuống, số đọc bị nhỏ đi.', 'The rubber squashes and reads too small.'))
  ];
  var GAMES = [
    { id: 'tool', task: 'p10tk-t1', name: q('Dùng thước nào', 'Which tool'), rule: q('Muốn đo cái này, con lấy thước nào?', 'Which tool would you pick for this?'), cases: ITEMS },
    { id: 'read', task: 'p10tk-t2', name: q('Đang làm bước nào', 'Which step is this'), rule: q('Bạn đang làm gì với thước kẹp?', 'What is being done with the caliper?'), cases: STEPS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function ticks(x, y, n, step, len, c) { var s = ''; for (var i = 0; i < n; i++) s += path('M' + (x + i * step) + ',' + y + ' V' + (y + len), c || INK, 5); return s; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#eff6ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'tool') {
      if (n === 0) return s + '<circle cx="142" cy="136" r="58" fill="#fde047" stroke="' + INK + '" stroke-width="8"/><circle cx="142" cy="136" r="16" fill="#ffffff" stroke="' + INK + '" stroke-width="6"/><rect x="142" y="170" width="170" height="26" fill="#fef9c3" stroke="' + INK + '" stroke-width="6"/>' + ticks(218, 173, 5, 18, 10) + '</g>';
      if (n === 1) return s + '<rect x="70" y="108" width="260" height="60" rx="4" fill="#fde68a" stroke="' + INK + '" stroke-width="7"/>' + ticks(92, 112, 13, 18, 22) + '</g>';
      return s + '<path d="M70,82 H330 V118 H112 V212 L84,190 H70 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="7"/><path d="M176,122 H262 V150 H204 V190 L176,212 Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="7"/><circle cx="144" cy="166" r="28" fill="#f97316" stroke="' + INK + '" stroke-width="6"/></g>';
    }
    if (n === 0) return s + '<rect x="70" y="96" width="260" height="70" fill="#cbd5e1" stroke="' + INK + '" stroke-width="7"/>' + ticks(98, 134, 11, 20, 28) + path('M218,230 V182 M200,200 L218,180 L236,200', GREEN, 11) + '</g>';
    if (n === 1) return s + ticks(80, 74, 13, 20, 56) + ticks(92, 142, 11, 17, 56, BLUE) + path('M160,46 V226', GREEN, 9) + '</g>';
    return s + path('M136,72 L264,200 M264,72 L136,200', RED, 20) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-caliper-w', '.p10tk .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10tk .wk-seg{flex-wrap:wrap}.p10tk .wk-seg button{min-height:46px;min-width:48px}.p10tk .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10tk'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, ITEMS: ITEMS, STEPS: STEPS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-caliper/read-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
