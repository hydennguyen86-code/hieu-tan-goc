/* Widget for c12-oldpaper: (1) what makes paper age faster or slower; (2) what to do with old books and papers.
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
  function found(c) { return c.game === 'age' ? c.k : c.w; }
  var ENDS = [q('Lâu ố hơn', 'Yellows slower'), q('Không đổi', 'No change'), q('Mau ố hơn', 'Yellows faster')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'age', k: k, opts: ENDS, answer: answer, ask: q(vi, e), why: why }; }
  var AGE = [
    g1('a1', 0, 0, 'Cất trong hộp kín sáng, để chỗ mát', 'Kept in a lightproof box somewhere cool', q('Ít ánh sáng, ít nhiệt thì phản ứng chậm.', 'Less light and heat, slower reactions.')),
    g1('a2', 2, 2, 'Phơi cạnh cửa sổ đầy nắng', 'Left by a sunny window', q('Tia cực tím châm ngòi cho phản ứng.', 'Ultraviolet light sets the reactions off.')),
    g1('a3', 2, 2, 'Để trên gác xép nóng và ẩm', 'Stored in a hot, damp attic', q('Nóng và ẩm làm mọi phản ứng chạy nhanh.', 'Heat and damp speed everything up.')),
    g1('a4', 1, 1, 'Viết tên con ở trang đầu bằng bút chì', 'Writing your name on page one in pencil', q('Than chì rất hiền với giấy.', 'Graphite is gentle on paper.')),
    g1('a5', 1, 1, 'Xếp sách theo thứ tự bảng chữ cái', 'Sorting the books by alphabet', q('Dễ tìm hơn, giấy thì không hay.', 'Easier to find, but the paper cannot tell.')),
    g1('a6', 0, 0, 'Ép ảnh giữa hai tờ giấy không acid', 'Pressing a photo between acid-free sheets', q('Hàng xóm hiền thì mình cũng bền.', 'Good neighbours help you last.'))
  ];
  var MEANS = [q('Tốt cho sách', 'Good for the book'), q('Không ảnh hưởng', 'No effect'), q('Hại sách', 'Harms the book')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'book', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var BOOK = [
    g2('b1', 2, 2, 'Dán trang rách bằng băng keo trong', 'Mending a tear with sticky tape', q('Keo ngả vàng, thấm vào giấy, gỡ là rách thêm.', 'The glue goes yellow, soaks in and tears when peeled.')),
    g2('b2', 0, 0, 'Lật trang bằng tay sạch và khô', 'Turning pages with clean, dry hands', q('Mồ hôi và dầu làm giấy lem.', 'Sweat and oil stain paper.')),
    g2('b3', 0, 0, 'Đánh dấu trang bằng dải giấy mỏng', 'Marking your place with a thin paper strip', q('Khỏi phải gập góc.', 'No need to fold corners.')),
    g2('b4', 1, 1, 'Đọc to cho cuốn sách nghe', 'Reading aloud to the book', q('Sách thuộc bài rồi mà.', 'The book already knows it.')),
    g2('b5', 1, 1, 'Bọc thêm cho sách một cái áo in hình mèo', 'Giving the book a jacket with cats on it', q('Mèo giấy không cào.', 'Paper cats do not scratch.')),
    g2('b6', 2, 2, 'Phơi cuốn sách ướt ngoài nắng gắt', 'Drying a wet book in fierce sun', q('Giấy cong queo và ngả màu.', 'Pages warp and discolour.'))
  ];
  var GAMES = [
    { id: 'age', task: 'c12op-t1', name: q('Mau ố hay lâu ố', 'Fast or slow to yellow'), rule: q('Giấy sẽ ra sao?', 'What happens to the paper?'), cases: AGE },
    { id: 'book', task: 'c12op-t2', name: q('Bác sĩ sách', 'The book doctor'), rule: q('Việc này thì sao?', 'What about this?'), cases: BOOK }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'age') {
      s += '<path d="M80,60 L190,76 V206 L80,190 Z" fill="' + (n === 2 ? '#d9a441' : n === 0 ? '#ffffff' : '#f5edd0') + '" stroke="' + INK + '" stroke-width="7"/><path d="M300,60 L190,76 V206 L300,190 Z" fill="' + (n === 2 ? '#d9a441' : n === 0 ? '#ffffff' : '#f5edd0') + '" stroke="' + INK + '" stroke-width="7"/>';
      if (n === 0) return s + path('M318,40 L332,56 L360,22', '#16a34a', 11) + '</g>';
      if (n === 1) return s + path('M322,40 H362', '#94a3b8', 13) + '</g>';
      return s + path('M326,20 L358,52 M358,20 L326,52', '#dc2626', 11) + '</g>';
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
    KL.ui.addStyle('c12-oldpaper-w', '.c12op .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12op .wk-seg{flex-wrap:wrap}.c12op .wk-seg button{min-height:46px;min-width:48px}.c12op .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12op'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, AGE: AGE, BOOK: BOOK, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-oldpaper/paper-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
