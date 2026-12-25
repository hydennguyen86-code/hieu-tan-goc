/* Widget for b9-mendel: one gene, two alleles. Predict the offspring from the parents, then the parents from the offspring.
 * Every guess comes before its result; only the first guess of a cross counts. The counts of game 2 are invented ("giả sử"). */
(function (root) {
  'use strict';
  var KL = root.KL;
  function q(vi, en) { return { vi: vi, en: en }; }
  function cross(left, right) {
    var counts = { AA: 0, Aa: 0, aa: 0 };
    var cells = left.split('').map(function (a) {
      return right.split('').map(function (b) {
        var pair = [a, b].sort().join('');
        counts[pair]++;
        return pair;
      });
    });
    return { rows: cells, counts: counts, yellow: counts.AA + counts.Aa, green: counts.aa };
  }
  /** What the offspring of two parents look like: all dominant, 3 : 1, 1 : 1 or none dominant. */
  function kindOf(left, right) { return { 4: 'all', 3: 'three', 2: 'half', 0: 'none' }[cross(left, right).yellow]; }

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

  /* Six of the pea traits Mendel studied; the first form is the dominant one. */
  var TRAITS = {
    flower: { what: q('hoa', 'flowers'), dom: q('tím', 'purple'), rec: q('trắng', 'white') },
    pod: { what: q('quả non', 'young pods'), dom: q('xanh', 'green'), rec: q('vàng', 'yellow') },
    shape: { what: q('hạt', 'seeds'), dom: q('trơn', 'round'), rec: q('nhăn', 'wrinkled') },
    height: { what: q('thân', 'stems'), dom: q('cao', 'tall'), rec: q('thấp', 'short') },
    form: { what: q('quả', 'pods'), dom: q('căng', 'full'), rec: q('thắt eo', 'pinched') },
    colour: { what: q('hạt', 'seeds'), dom: q('vàng', 'yellow'), rec: q('xanh', 'green') }
  };
  var CHILDREN = [
    { id: 'c1', trait: 'flower', p: ['AA', 'aa'], options: ['three', 'half', 'all'], answer: 2, why: q('Cây AA chỉ cho giao tử A, cây aa chỉ cho a. Ô nào cũng là Aa.', 'The AA plant gives only A, the aa plant only a. Every box is Aa.') },
    { id: 'c2', trait: 'pod', p: ['aa', 'aa'], options: ['all', 'none', 'half'], answer: 1, why: q('Không cây nào có A để truyền. Dạng trội không tự xuất hiện.', 'Neither plant has an A to pass on. The dominant form does not appear by itself.') },
    { id: 'c3', trait: 'shape', p: ['Aa', 'Aa'], options: ['half', 'three', 'all'], answer: 1, why: q('Chỉ ô nhận a từ cả hai bên mới cho hạt nhăn.', 'Only the box with a from both sides gives a wrinkled seed.') },
    { id: 'c4', trait: 'height', p: ['Aa', 'aa'], options: ['half', 'all', 'three'], answer: 0, why: q('Cây aa luôn góp a. Cây Aa góp A hoặc a, hai khả năng như nhau.', 'The aa plant always gives a. The Aa plant gives A or a, equally often.') },
    { id: 'c5', trait: 'form', p: ['AA', 'AA'], options: ['three', 'none', 'all'], answer: 2, why: q('Cả hai cây chỉ có A, nên không có a nào để ghép.', 'Both plants have only A, so there is no a to combine.') },
    { id: 'c6', trait: 'colour', p: ['Aa', 'Aa'], options: ['all', 'half', 'three'], answer: 2, why: q('Hai bố mẹ đều giấu một a. Khi hai a gặp nhau thì hạt xanh.', 'Both parents hide one a. When two a meet, the seed is green.') }
  ];
  var PARENTS = [
    { id: 'p1', trait: 'height', n: [152, 49], options: ['Aa × aa', 'Aa × Aa', 'AA × aa'], answer: 1, why: q('Cây cao nhiều gần gấp ba cây thấp.', 'There are about three times as many tall plants as short ones.') },
    { id: 'p2', trait: 'flower', n: [96, 101], options: ['Aa × aa', 'AA × aa', 'Aa × Aa'], answer: 0, why: q('Hai dạng gần bằng nhau: một bên luôn góp a, bên kia góp A hoặc a.', 'The two forms are nearly equal: one side always gives a, the other gives A or a.') },
    { id: 'p3', trait: 'pod', n: [0, 183], options: ['aa × aa', 'Aa × aa', 'Aa × Aa'], answer: 0, why: q('Nếu có một cây mang A thì phải gặp nhiều cây quả xanh.', 'If one plant carried A, many plants would have green pods.') },
    { id: 'p4', trait: 'shape', n: [214, 0], options: ['Aa × Aa', 'aa × aa', 'AA × AA'], answer: 2, why: q('Hơn hai trăm hạt mà không hạt nào nhăn. Aa × Aa thì phải có khoảng năm chục hạt nhăn.', 'Over two hundred seeds and none is wrinkled. Aa × Aa should give about fifty wrinkled ones.') },
    { id: 'p5', trait: 'form', n: [178, 0], options: ['aa × aa', 'Aa × aa', 'AA × aa'], answer: 2, why: q('Mọi cây con đều có A, nên cây có A chỉ cho giao tử A.', 'Every offspring has an A, so the parent with A gives only A gametes.') },
    { id: 'p6', trait: 'colour', n: [301, 98], options: ['AA × aa', 'Aa × Aa', 'aa × aa'], answer: 1, why: q('Có hạt xanh nên cả hai bên đều góp được a. Số hạt vàng gần gấp ba.', 'Green seeds appear, so both sides can give a. Yellow seeds are about three times as many.') }
  ];
  var GAMES = [
    { id: 'children', task: 'first', name: q('Đoán đời con', 'Guess the offspring'), cases: CHILDREN },
    { id: 'parents', task: 'second', name: q('Tìm bố mẹ', 'Find the parents'), cases: PARENTS }
  ];
  var NEED = 4;
  function parentsOf(c) { return c.p || c.options[c.answer].split(' × '); }
  function label(c, o) {
    var t = TRAITS[c.trait];
    if (c.n) return q(o, o);
    if (o === 'all') return q('Tất cả ' + t.dom.vi, 'All ' + t.dom.en);
    if (o === 'none') return q('Tất cả ' + t.rec.vi, 'All ' + t.rec.en);
    var a = o === 'three' ? 3 : 1;
    return q(a + ' ' + t.dom.vi + ' : 1 ' + t.rec.vi, a + ' ' + t.dom.en + ' : 1 ' + t.rec.en);
  }
  function ask(c) {
    var t = TRAITS[c.trait], rule = q('Đậu Hà Lan, xét ' + t.what.vi + ': A (' + t.dom.vi + ') trội hoàn toàn so với a (' + t.rec.vi + '). ',
      'Pea plants, looking at ' + t.what.en + ': A (' + t.dom.en + ') is completely dominant over a (' + t.rec.en + '). ');
    var end = c.n ? q('Giả sử đời con có ' + c.n[0] + ' ' + t.dom.vi + ', ' + c.n[1] + ' ' + t.rec.vi + '. Bố mẹ là cặp nào?', 'Suppose the offspring are ' + c.n[0] + ' ' + t.dom.en + ' and ' + c.n[1] + ' ' + t.rec.en + '. Which pair are the parents?')
      : q('Lai ' + c.p.join(' × ') + ' thì đời con dự kiến thế nào?', 'What offspring do you expect from ' + c.p.join(' × ') + '?');
    return q(rule.vi + end.vi, rule.en + end.en);
  }

  var INK = '#0f172a', LINE = '#334155';
  function text(x, y, s, fill) { return KL.svg.t(x, y, s, s, { size: 22, weight: 700, fill: fill || INK }); }
  /** A drawing about 36 wide around (x, y): dominant or recessive form of a trait. */
  function icon(trait, dom, x, y) {
    var s = '" stroke="' + LINE + '" stroke-width="2"/>', i, a, p = [];
    if (trait === 'colour') return '<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + (dom ? '#fbbf24' : '#65a30d') + s;
    if (trait === 'shape') {
      if (dom) return '<circle cx="' + x + '" cy="' + y + '" r="15" fill="#fde68a' + s;
      for (i = 0; i < 18; i++) { a = i * Math.PI / 9; p.push((x + (i % 2 ? 11 : 16) * Math.cos(a)).toFixed(1) + ',' + (y + (i % 2 ? 11 : 16) * Math.sin(a)).toFixed(1)); }
      return '<polygon points="' + p.join(' ') + '" fill="#fde68a' + s + '<path d="M' + (x - 6) + ',' + (y - 3) + ' q4,5 11,2 M' + (x - 4) + ',' + (y + 5) + ' q4,-3 8,0" fill="none' + s;
    }
    if (trait === 'flower') {
      for (i = 0; i < 5; i++) { a = -Math.PI / 2 + i * 2 * Math.PI / 5; p.push('<circle cx="' + (x + 9 * Math.cos(a)).toFixed(1) + '" cy="' + (y + 9 * Math.sin(a)).toFixed(1) + '" r="7.5" fill="' + (dom ? '#a855f7' : '#ffffff') + s); }
      return p.join('') + '<circle cx="' + x + '" cy="' + y + '" r="4.5" fill="#facc15' + s;
    }
    if (trait === 'height') {
      var top = dom ? y - 24 : y + 3;
      for (i = y + 18; i > top + 4; i -= 11) p.push('<ellipse cx="' + (x - 7) + '" cy="' + i + '" rx="6" ry="3.5" fill="#22c55e' + s + '<ellipse cx="' + (x + 7) + '" cy="' + i + '" rx="6" ry="3.5" fill="#22c55e' + s);
      return '<path d="M' + x + ',' + (y + 24) + ' V' + top + '" stroke="#15803d" stroke-width="4"/>' + p.join('');
    }
    if (trait === 'form' && !dom) return '<path d="M' + (x - 19) + ',' + y + ' Q' + (x - 13) + ',' + (y - 13) + ' ' + (x - 6) + ',' + (y - 3) + ' Q' + x + ',' + (y - 13) + ' ' + (x + 6) + ',' + (y - 3) + ' Q' + (x + 13) + ',' + (y - 13) + ' ' + (x + 19) + ',' + y +
      ' Q' + (x + 13) + ',' + (y + 13) + ' ' + (x + 6) + ',' + (y + 3) + ' Q' + x + ',' + (y + 13) + ' ' + (x - 6) + ',' + (y + 3) + ' Q' + (x - 13) + ',' + (y + 13) + ' ' + (x - 19) + ',' + y + ' Z" fill="#86efac' + s;
    return '<path d="M' + (x - 19) + ',' + y + ' Q' + x + ',' + (y - 24) + ' ' + (x + 19) + ',' + y + ' Q' + x + ',' + (y + 24) + ' ' + (x - 19) + ',' + y + ' Z" fill="' + (trait === 'pod' && !dom ? '#facc15' : trait === 'pod' ? '#22c55e' : '#86efac') + s;
  }
  function box(x, y, trait, g, cls) {
    return '<rect class="' + cls + '" data-g="' + (g || '?') + '" x="' + x + '" y="' + y + '" width="96" height="58" rx="10" fill="' + (cls === 'cell' ? '#ffffff' : '#e0f2fe') + '" stroke="' + LINE + '" stroke-width="2"' + (g ? '' : ' stroke-dasharray="6 5"') + '/>' +
      (g ? icon(trait, g !== 'aa', x + 26, y + 29) + text(x + 70, y + 37, g) : text(x + 48, y + 37, '?', '#64748b'));
  }
  /** One plant at the side, one on top, their gametes, four boxes; below, how many of each form. */
  function picture(c, open) {
    var show = open || !!c.p, p = parentsOf(c), r = cross(p[0], p[1]), s = box(226, 10, c.trait, show && p[1], 'parent') + box(12, 135, c.trait, show && p[0], 'parent');
    [0, 1].forEach(function (i) {
      s += text(223 + 102 * i, 92, open ? p[1][i] : '?', open ? INK : '#64748b') + text(140, 142 + 64 * i, open ? p[0][i] : '?', open ? INK : '#64748b');
      [0, 1].forEach(function (j) { s += box(175 + 102 * j, 105 + 64 * i, c.trait, open && r.rows[i][j], 'cell'); });
    });
    var n = c.n || (open ? [r.yellow, r.green] : ['?', '?']);
    s += '<path d="M14,246 H386" stroke="#cbd5e1" stroke-width="2"/>' + icon(c.trait, true, 106, 280) + text(160, 288, String(n[0])) + text(200, 288, ':') + icon(c.trait, false, 240, 280) + text(292, 288, String(n[1]));
    return '<rect width="400" height="316" rx="16" fill="#f8fafc"/>' + s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function crossLab(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b9-mendel-w', '.b9men .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b9men .wk-seg{flex-wrap:wrap}.b9men .wk-seg button{min-height:46px;min-width:48px}.b9men .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b9men'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, name, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(name)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 316, { alt: q('Hai cây bố mẹ, giao tử của chúng và bốn ô ghép; chỗ chưa biết ghi dấu hỏi, đoán xong mới hiện', 'Two parent plants, their gametes and four boxes; unknown places show a question mark until the guess') });
    pic.setAttribute('data-role', 'picture');
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Question'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: label(now(), now().options[i]) };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a question first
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
      clear(say).appendChild(bi(ask(now())));
      pic.innerHTML = picture(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }
  crossLab.model = { cross: cross, kindOf: kindOf, marks: marks, TRAITS: TRAITS, GAMES: GAMES, NEED: NEED, parentsOf: parentsOf, label: label, ask: ask };
  KL.registerWidget('b9-mendel/cross-lab', crossLab);
})(typeof window === 'undefined' ? globalThis : window);
