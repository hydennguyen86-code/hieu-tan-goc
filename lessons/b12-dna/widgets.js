/* Widget for b12-dna: (1) base pairs and their hydrogen bonds; (2) which enzyme does the job.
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
  /** pair game: A with T has 2 hydrogen bonds, G with C has 3, anything else does not pair. tool game: opens the strands = helicase; joins pieces = ligase; else polymerase. */
  var PAIR = { AT: 0, TA: 0, GC: 1, CG: 1 };
  function pair(c) { var n = PAIR[c.a + c.b]; return n === undefined ? 2 : n; }
  function tool(c) { return c.open ? 2 : c.join ? 1 : 0; }
  function found(c) { return c.game === 'pair' ? pair(c) : tool(c); }
  var PT = [q('2 liên kết hydrogen', '2 hydrogen bonds'), q('3 liên kết hydrogen', '3 hydrogen bonds'), q('Không thành cặp', 'They do not pair')];
  function m(id, a, b, answer, why) { return { id: id, game: 'pair', a: a, b: b, opts: PT, answer: answer, ask: q('Đặt ' + a + ' đối diện ' + b + '. Thế nào?', 'Put ' + a + ' opposite ' + b + '. What happens?'), why: why }; }
  var PAIRS = [
    m('a1', 'A', 'T', 0, q('A là base to, T là base nhỏ, vừa khít nhau.', 'A is a big base and T a small one: a snug fit.')),
    m('a2', 'A', 'C', 2, q('To với nhỏ, nhưng các chỗ nối không khớp.', 'Big with small, but the bonding points do not line up.')),
    m('a3', 'G', 'A', 2, q('Hai base to đứng cạnh nhau thì quá chật.', 'Two big bases side by side are too tight.')),
    m('a4', 'G', 'C', 1, q('Đoạn có nhiều cặp này thì bền hơn.', 'A stretch rich in this pair is more stable.')),
    m('a5', 'C', 'G', 1, q('Đổi bên thì vẫn là cặp ấy.', 'Swap sides and it is still the same pair.')),
    m('a6', 'T', 'A', 0, q('Vì vậy số A luôn bằng số T trong DNA hai sợi.', 'So in double-stranded DNA there is always as much A as T.'))
  ];
  var TT = [q('DNA polymerase', 'DNA polymerase'), q('Ligase', 'Ligase'), q('Helicase', 'Helicase')];
  function r(id, open, join, v, e, answer, why) { return { id: id, game: 'tool', open: open, join: join, opts: TT, answer: answer, ask: q(v + '. Enzyme nào?', e + '. Which enzyme?'), why: why }; }
  var TOOLS = [
    r('b1', true, false, 'Tách hai sợi ra như kéo khoá áo', 'It opens the two strands like a zip', 2, q('Nó chạy dọc DNA và cần năng lượng ATP.', 'It runs along the DNA and needs energy from ATP.')),
    r('b2', false, false, 'Gắn từng nucleotide theo khuôn', 'It adds nucleotides one by one along the template', 0, q('Ở người, chừng 50 nucleotide mỗi giây.', 'In humans, about 50 nucleotides a second.')),
    r('b3', false, false, 'Lùi lại cắt bỏ chữ vừa gắn sai', 'It steps back and cuts out a wrong letter just added', 0, q('Vừa chép vừa soát lỗi.', 'It proofreads as it copies.')),
    r('b4', false, true, 'Nối các đoạn ngắn thành sợi liền', 'It joins short pieces into one whole strand', 1, q('Giống keo dán.', 'It works like glue.')),
    r('b5', false, true, 'Hàn vết đứt trên một sợi DNA', 'It seals a break in a DNA strand', 1, q('Người ta cũng dùng nó để ghép gene trong ống nghiệm.', 'People also use it to join genes in a test tube.')),
    r('b6', true, false, 'Mở chạc hình chữ Y ở đầu đoạn đang chép', 'It opens the Y-shaped fork where copying starts', 2, q('Có mở ra thì hai sợi mới làm khuôn được.', 'The strands must open before they can serve as templates.'))
  ];
  var GAMES = [
    { id: 'pair', task: 'b12dn-t1', name: q('Ghép cặp chữ', 'Pair the letters'), rule: q('A ghép với T bằng 2 liên kết hydrogen, G ghép với C bằng 3.', 'A pairs with T by 2 hydrogen bonds, G with C by 3.'), cases: PAIRS },
    { id: 'tool', task: 'b12dn-t2', name: q('Enzyme nào làm', 'Which enzyme'), rule: q('Helicase mở, polymerase chép, ligase nối.', 'Helicase opens, polymerase copies, ligase joins.'), cases: TOOLS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function box(x, l) { return '<rect x="' + x + '" y="92" width="' + (l === 'A' || l === 'G' ? 110 : 76) + '" height="90" rx="12" fill="' + { A: '#fca5a5', T: '#fde68a', G: '#86efac', C: '#93c5fd' }[l] + '" stroke="' + INK + '" stroke-width="4"/>' + big(x + (l === 'A' || l === 'G' ? 55 : 38), 154, l, INK, 48); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (c.game === 'pair') {
      s += box(c.a === 'A' || c.a === 'G' ? 40 : 74, c.a) + box(250, c.b);
      if (!done) return s + big(200, 156, '?', RED, 56);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 2) s += path('M178,112 L222,162 M222,112 L178,162', RED, 9);
      else for (i = 0; i < n + 2; i += 1) s += path('M162,' + (n ? 114 + i * 23 : 124 + i * 26) + ' H238', INK, 6);
      return s + '</g>';
    }
    s += path('M30,120 H190 L290,54 M30,158 H190 L290,224', '#2563eb', 9) + path('M56,124 V154 M90,124 V154 M124,124 V154 M158,124 V154', '#94a3b8', 5);
    if (!done) return s + big(340, 160, '?', RED, 60);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 2) s += '<circle cx="196" cy="139" r="26" fill="#f59e0b" stroke="' + INK + '" stroke-width="4"/>';
    if (n === 0) s += path('M214,122 L300,66 M214,156 L300,212', '#16a34a', 9);
    if (n === 1) s += path('M214,122 L244,102 M264,89 L300,66', '#16a34a', 9) + '<circle cx="254" cy="96" r="13" fill="#f59e0b" stroke="' + INK + '" stroke-width="4"/>';
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-dna-w', '.b12dn .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12dn .wk-seg{flex-wrap:wrap}.b12dn .wk-seg button{min-height:46px;min-width:48px}.b12dn .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12dn'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PAIRS: PAIRS, TOOLS: TOOLS, pair: pair, tool: tool, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-dna/copy-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
