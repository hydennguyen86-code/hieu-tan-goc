/* Widget for b12-sex-linked: (1) sons of parents with an X-linked recessive gene; (2) which chromosome carries the gene.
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
  /** sons game: a son gets his X from Mum, so just her two copies matter. place game: just males = Y; more males or uneven crosses = X; equal = ordinary chromosome. */
  function sons(c) { return c.mum; }
  function place(c) { return c.onlyMale ? 2 : c.uneven ? 1 : 0; }
  function found(c) { return c.game === 'sons' ? { 0: 0, 1: 1, 2: 2 }[sons(c)] : place(c); }
  var ST = [q('Không ai bị', 'None'), q('Khoảng một nửa bị', 'About half'), q('Tất cả đều bị', 'All of them')];
  function m(id, mum, dad, v, e, answer, why) { return { id: id, game: 'sons', mum: mum, dad: dad, opts: ST, answer: answer, ask: q(v + '. Bao nhiêu con trai bị mù màu?', e + '. How many sons are colour-blind?'), why: why }; }
  var SONS = [
    m('a1', 0, 0, 'Mẹ mang hai X tốt, bố nhìn màu bình thường', 'Mum has two good X, Dad sees colours well', 0, q('Mẹ không có bản hỏng nào để truyền.', 'Mum has no faulty copy to pass on.')),
    m('a2', 2, 0, 'Mẹ bị mù màu, bố nhìn màu bình thường', 'Mum is colour-blind, Dad sees colours well', 2, q('Cả hai X của mẹ đều mang bản hỏng.', 'Both of her X carry the faulty copy.')),
    m('a3', 2, 1, 'Cả bố lẫn mẹ đều bị mù màu', 'Both parents are colour-blind', 2, q('Trường hợp này con gái cũng bị.', 'Here the daughters are too.')),
    m('a4', 1, 0, 'Mẹ mang một X hỏng, bố nhìn màu bình thường', 'Mum has one faulty X, Dad sees colours well', 1, q('Mỗi con trai nhận một trong hai X của mẹ.', 'Each son gets one of her two X.')),
    m('a5', 1, 1, 'Mẹ mang một X hỏng, bố bị mù màu', 'Mum has one faulty X, Dad is colour-blind', 1, q('Bố góp Y cho con trai nên không đổi gì.', 'Dad gives sons a Y, so it changes nothing.')),
    m('a6', 0, 1, 'Mẹ mang hai X tốt, bố bị mù màu', 'Mum has two good X, Dad is colour-blind', 0, q('Nhưng con gái nào cũng mang gene của bố.', 'But every daughter carries his gene.'))
  ];
  var PT = [q('Nhiễm sắc thể thường', 'Ordinary chromosome'), q('Trên X', 'On the X'), q('Trên Y', 'On the Y')];
  function r(id, onlyMale, uneven, v, e, answer, why) { return { id: id, game: 'place', onlyMale: onlyMale, uneven: uneven, opts: PT, answer: answer, ask: q(v + '. Gene nằm ở đâu?', e + '. Where is the gene?'), why: why }; }
  var PLACES = [
    r('b1', true, false, 'Ông truyền cho mọi con trai, con trai truyền cho mọi cháu trai', 'Passed from a man to all his sons, and on to all their sons', 2, q('Đi thẳng theo dòng nam.', 'It runs straight down the male line.')),
    r('b2', false, false, 'Nam và nữ bị nhiều như nhau', 'Males and females have it equally often', 0, q('Mỗi người có hai bản, không kể giới nào.', 'Everyone has two copies, whichever sex.')),
    r('b3', false, false, 'Đổi vai bố mẹ, đời con vẫn y như cũ', 'Swap which parent has it and the young come out the same', 0, q('Đậu của Mendel là như vậy.', 'Mendel’s peas were like this.')),
    r('b4', false, true, 'Nam bị nhiều hơn nữ hẳn, thường nhận từ mẹ', 'Far more males have it, usually from their mother', 1, q('Mù màu đỏ lục và máu khó đông là hai ví dụ.', 'Red-green colour blindness and haemophilia are examples.')),
    r('b5', false, true, 'Đổi vai bố mẹ, ruồi con ra màu mắt khác hẳn', 'Swap which parent has it and the young flies have different eyes', 1, q('Morgan nhờ vậy mà biết gene nằm trên nhiễm sắc thể.', 'This is how Morgan learnt that genes sit on chromosomes.')),
    r('b6', true, false, 'Chỉ con đực có, con cái không bao giờ có', 'Just males have it, females never do', 2, q('Con cái không có Y.', 'Females have no Y.'))
  ];
  var GAMES = [
    { id: 'sons', task: 'b12sx-t1', name: q('Con trai nhìn màu', 'Sons and colours'), rule: q('Gene mù màu đỏ lục nằm trên X, là gene lặn. Con trai nhận X từ mẹ, Y từ bố.', 'The red-green gene is on the X and recessive. A son gets X from Mum and Y from Dad.'), cases: SONS },
    { id: 'place', task: 'b12sx-t2', name: q('Gene ở đâu', 'Where is it'), rule: q('Hai giới như nhau: nhiễm sắc thể thường. Lệch giữa hai giới: X. Chỉ có ở con đực: Y.', 'Equal in both sexes: ordinary chromosome. Uneven: X. Just in males: Y.'), cases: PLACES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ex(x, y, k, c) { return path('M' + (x - 22 * k) + ',' + (y - 44 * k) + ' Q' + (x + 6 * k) + ',' + y + ' ' + (x - 22 * k) + ',' + (y + 44 * k) + ' M' + (x + 22 * k) + ',' + (y - 44 * k) + ' Q' + (x - 6 * k) + ',' + y + ' ' + (x + 22 * k) + ',' + (y + 44 * k), c, 18 * k); }
  function wy(x, y, k, c) { return path('M' + (x - 14 * k) + ',' + (y - 26 * k) + ' L' + x + ',' + y + ' L' + (x + 14 * k) + ',' + (y - 26 * k) + ' M' + x + ',' + y + ' V' + (y + 24 * k), c, 14 * k); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, bad;
    if (c.game === 'sons') {
      s += ex(70, 74, 0.9, c.mum > 0 ? '#ef4444' : ORANGE) + ex(130, 74, 0.9, c.mum > 1 ? '#ef4444' : ORANGE) + path('M200,26 V122', '#94a3b8', 3) + ex(268, 74, 0.9, c.dad ? '#ef4444' : ORANGE) + wy(326, 74, 1.1, BLUE);
      if (!done) return s + big(200, 214, '?', RED, 64);
      s += '<g class="found" data-n="' + n + '">';
      for (i = 0; i < 4; i += 1) { bad = n === 2 || (n === 1 && i % 2); s += ex(56 + i * 90, 206, 0.8, bad ? '#ef4444' : ORANGE) + wy(92 + i * 90, 206, 0.9, BLUE); }
      return s + '</g>';
    }
    s += dot(120, 78, 32, '#fde68a') + path('M120,110 V136', INK, 6) + dot(280, 78, 32, '#bfdbfe') + path('M280,110 V136', INK, 6);
    if (!done) return s + big(200, 222, '?', RED, 64);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) s += path('M176,162 V250 M224,162 V250', '#16a34a', 18);
    if (n === 1) s += ex(200, 206, 1, ORANGE);
    if (n === 2) s += wy(200, 206, 1.5, BLUE);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-sex-linked-w', '.b12sx .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12sx .wk-seg{flex-wrap:wrap}.b12sx .wk-seg button{min-height:46px;min-width:48px}.b12sx .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12sx'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SONS: SONS, PLACES: PLACES, sons: sons, place: place, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-sex-linked/x-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
