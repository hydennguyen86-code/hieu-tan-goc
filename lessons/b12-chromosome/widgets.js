/* Widget for b12-chromosome: (1) chromosome number in different human cells; (2) level of winding.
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
  /** count game: divide the set number, 46 in humans. level game: which level of winding, from thinnest to thickest. */
  function count(c) { return c.n === 46 ? 0 : c.n === 23 ? 1 : 2; }
  function found(c) { return c.game === 'count' ? count(c) : c.level; }
  var CT = [q('46 chiếc', '46 chromosomes'), q('23 chiếc', '23 chromosomes'), q('Không có', 'None')];
  function m(id, n, v, e, answer, why) { return { id: id, game: 'count', n: n, opts: CT, answer: answer, ask: q(v + '. Trong nhân có mấy nhiễm sắc thể?', e + '. How many chromosomes in the nucleus?'), why: why }; }
  var COUNTS = [
    m('a1', 46, 'Tế bào da của người', 'A human skin cell', 0, q('Đủ cặp: một nửa từ bố, một nửa từ mẹ.', 'Full pairs: half from Dad, half from Mum.')),
    m('a2', 0, 'Hồng cầu trưởng thành của người', 'A mature human red blood cell', 2, q('Nó bỏ cả nhân đi để có chỗ chở oxygen.', 'It threw its nucleus away to make room for oxygen.')),
    m('a3', 0, 'Tiểu cầu, mảnh nhỏ giúp máu đông', 'A platelet, a small piece that helps blood clot', 2, q('Tiểu cầu chỉ là mảnh tế bào, không có nhân.', 'A platelet is just a cell fragment with no nucleus.')),
    m('a4', 23, 'Tinh trùng của người', 'A human sperm cell', 1, q('Mỗi cặp chỉ mang theo một chiếc.', 'It carries just one from each pair.')),
    m('a5', 23, 'Trứng của người, chưa thụ tinh', 'A human egg, not yet fertilised', 1, q('Chờ thêm một nửa nữa từ tinh trùng.', 'It is waiting for the other half from a sperm.')),
    m('a6', 46, 'Tế bào đầu tiên của em bé, trứng vừa thụ tinh', 'The first cell of a baby, a fertilised egg', 0, q('Hai nửa gặp nhau, đủ bộ trở lại.', 'Two halves meet and the set is full again.'))
  ];
  var LT = [q('Chuỗi hạt', 'String of beads'), q('Sợi chất nhiễm sắc', 'Chromatin fibre'), q('Nhiễm sắc thể co ngắn', 'Condensed chromosome')];
  function r(id, level, v, e, answer, why) { return { id: id, game: 'level', level: level, opts: LT, answer: answer, ask: q(v + '. Đây là mức nào?', e + '. Which level is this?'), why: why }; }
  var LEVELS = [
    r('b1', 2, 'Cuộn chặt nhất, thấy rõ hình chữ X', 'Wound tightest, clearly X-shaped', 2, q('Chỉ thấy rõ như vậy lúc tế bào đang chia.', 'It looks like this just while a cell divides.')),
    r('b2', 0, 'DNA quấn quanh từng khối tám protein', 'DNA wrapped round blocks of eight proteins', 0, q('Mỗi hạt như vậy gọi là một nucleosome.', 'Each bead is called a nucleosome.')),
    r('b3', 0, 'Mảnh nhất trong ba mức', 'The thinnest of the three', 0, q('Dày khoảng 10 phần tỉ mét.', 'It is about 10 billionths of a metre thick.')),
    r('b4', 1, 'Chuỗi hạt cuộn lại thêm một lần, dày gấp ba', 'The beads coil once more, three times as thick', 1, q('Trong ống nghiệm người ta đo được chừng 30 phần tỉ mét.', 'In the test tube it measures about 30 billionths of a metre.')),
    r('b5', 1, 'Nằm giữa: dày hơn chuỗi hạt, mảnh hơn hình chữ X', 'In between: thicker than beads, thinner than the X', 1, q('Rồi nó xếp thành từng vòng để co ngắn hơn nữa.', 'It then folds into loops to get shorter still.')),
    r('b6', 2, 'Đang ở kì giữa, xếp thành hàng', 'At metaphase, lined up in a row', 2, q('Lúc này người ta chụp ảnh để đếm.', 'This is when people photograph and count them.'))
  ];
  var GAMES = [
    { id: 'count', task: 'b12ch-t1', name: q('Đếm nhiễm sắc thể', 'Count them'), rule: q('Tế bào cơ thể người có đủ 23 cặp. Trứng và tinh trùng có một nửa. Tế bào không nhân thì không có.', 'Human body cells have all 23 pairs. Eggs and sperm have half. Cells with no nucleus have none.'), cases: COUNTS },
    { id: 'level', task: 'b12ch-t2', name: q('Cuộn tới mức nào', 'How tightly wound'), rule: q('Từ mảnh tới dày: DNA quấn hạt, hạt cuộn thành sợi, sợi co ngắn thành nhiễm sắc thể.', 'From thin to thick: DNA wraps beads, beads coil into a fibre, the fibre packs into a chromosome.'), cases: LEVELS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ex(x, y, k, c) { return path('M' + (x - 22 * k) + ',' + (y - 44 * k) + ' Q' + (x + 6 * k) + ',' + y + ' ' + (x - 22 * k) + ',' + (y + 44 * k) + ' M' + (x + 22 * k) + ',' + (y - 44 * k) + ' Q' + (x - 6 * k) + ',' + y + ' ' + (x + 22 * k) + ',' + (y + 44 * k), c, 18 * k); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (c.game === 'count') {
      s += '<circle cx="130" cy="138" r="100" fill="#fff" stroke="' + INK + '" stroke-width="4"/>';
      if (!done) return s + big(130, 160, '?', RED, 64);
      s += '<g class="found" data-n="' + n + '">';
      if (n !== 2) s += ex(n === 0 ? 100 : 130, 138, 1, BLUE);
      if (n === 0) s += ex(160, 138, 1, ORANGE);
      return s + big(312, 156, ['46', '23', '0'][n], INK, 54) + '</g>';
    }
    s += path('M40,40 Q70,20 100,40 Q130,60 160,40 Q190,20 220,40 Q250,60 280,40 Q310,20 340,40', BLUE, 6);
    if (!done) return s + big(200, 190, '?', RED, 64);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) { s += path('M50,164 H350', BLUE, 6); for (i = 0; i < 5; i += 1) s += dot(80 + i * 60, 164, 20, '#fbbf24'); }
    if (n === 1) for (i = 0; i < 12; i += 1) s += dot(68 + i * 24, i % 2 ? 180 : 148, 20, '#fbbf24');
    if (n === 2) s += ex(200, 164, 1.7, BLUE);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-chromosome-w', '.b12ch .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12ch .wk-seg{flex-wrap:wrap}.b12ch .wk-seg button{min-height:46px;min-width:48px}.b12ch .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12ch'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, COUNTS: COUNTS, LEVELS: LEVELS, count: count, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-chromosome/chromo-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
