/* Widget for b12-human-genetics: (1) recessive, dominant or unknown from a small family tree; (2) chance of an ill child.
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
  /** tree game: two well parents with an ill child = recessive; two ill parents with a well child = dominant; else unknown. chance game: recessive illness, each parent passes a faulty copy with chance copies / 2. */
  function tree(c) { var ill = c.kids.indexOf(1) >= 0, well = c.kids.indexOf(0) >= 0; return !c.dad && !c.mum && ill ? 0 : c.dad && c.mum && well ? 1 : 2; }
  function chance(c) { return c.m / 2 * c.d / 2 * 100; }
  function found(c) { return c.game === 'tree' ? tree(c) : { 0: 0, 25: 1, 50: 2 }[chance(c)]; }
  var TT = [q('Gene lặn', 'Recessive'), q('Gene trội', 'Dominant'), q('Chưa đủ để biết', 'Cannot tell yet')];
  function m(id, dad, mum, kids, v, e, answer, why) { return { id: id, game: 'tree', dad: dad, mum: mum, kids: kids, opts: TT, answer: answer, ask: q(v + '. Gene bệnh thuộc loại nào?', e + '. Which kind is the gene?'), why: why }; }
  var TREES = [
    m('a1', 0, 0, [1], 'Bố mẹ đều khoẻ, con bị bệnh', 'Both parents are well, their child is ill', 0, q('Bố mẹ giấu gene ấy trong người.', 'The parents carried it hidden.')),
    m('a2', 1, 0, [1], 'Bố bệnh, mẹ khoẻ, con bệnh', 'Dad is ill, Mum is well, the child is ill', 2, q('Lặn hay trội đều có thể ra như vậy.', 'Either kind could give this.')),
    m('a3', 1, 0, [0], 'Bố bệnh, mẹ khoẻ, con khoẻ', 'Dad is ill, Mum is well, the child is well', 2, q('Cần xem thêm người trong nhà.', 'We need more of the family.')),
    m('a4', 1, 1, [0], 'Bố mẹ đều bệnh, con khoẻ', 'Both parents are ill, their child is well', 1, q('Con nhận được bản tốt từ cả hai người.', 'The child got a good copy from each.')),
    m('a5', 1, 1, [1, 0], 'Bố mẹ đều bệnh, một con bệnh, một con khoẻ', 'Both parents are ill; one child is ill, one well', 1, q('Chỉ cần nhìn đứa con khoẻ.', 'The well child settles it.')),
    m('a6', 0, 0, [0, 1, 0], 'Bố mẹ đều khoẻ, ba con thì một con bệnh', 'Both parents are well; one of three children is ill', 0, q('Một đứa bệnh là đủ kết luận.', 'One ill child is enough.'))
  ];
  var CT = [q('0%', '0%'), q('25%', '25%'), q('50%', '50%')];
  function r(id, mm, d, v, e, answer, why) { return { id: id, game: 'chance', m: mm, d: d, opts: CT, answer: answer, ask: q(v + '. Mỗi lần sinh, khả năng con bệnh là bao nhiêu?', e + '. What is the chance of an ill child each time?'), why: why }; }
  var CHANCES = [
    r('b1', 2, 1, 'Mẹ bệnh, bố khoẻ mà mang gene', 'Mum is ill, Dad is a healthy carrier', 2, q('Mẹ chắc chắn cho bản hỏng, bố thì nửa này nửa kia.', 'Mum always passes a faulty copy, Dad half of the time.')),
    r('b2', 0, 1, 'Mẹ không mang gene, bố khoẻ mà mang gene', 'Mum has no faulty copy, Dad is a healthy carrier', 0, q('Con luôn có một bản tốt từ mẹ.', 'The child always has a good copy from Mum.')),
    r('b3', 0, 2, 'Mẹ không mang gene, bố bệnh', 'Mum has no faulty copy, Dad is ill', 0, q('Con khoẻ, nhưng đều mang gene.', 'The children are well, but all carry it.')),
    r('b4', 1, 1, 'Cả hai khoẻ mà cùng mang gene', 'Both are healthy carriers', 1, q('Một nửa của một nửa.', 'Half of a half.')),
    r('b5', 1, 1, 'Cả hai mang gene, con đầu đã bệnh, nay sinh con thứ hai', 'Both are carriers, the first child is ill, and a second is coming', 1, q('Con đầu ra sao cũng không đổi con sau.', 'The first child does not change the next one.')),
    r('b6', 1, 2, 'Mẹ khoẻ mà mang gene, bố bệnh', 'Mum is a healthy carrier, Dad is ill', 2, q('Lần này bố chắc chắn cho bản hỏng.', 'This time Dad always passes a faulty copy.'))
  ];
  var GAMES = [
    { id: 'tree', task: 'b12hg-t1', name: q('Đọc phả hệ', 'Read the tree'), rule: q('Vuông là nam, tròn là nữ, tô đậm là người bệnh. Gene nằm trên nhiễm sắc thể thường.', 'Squares are male, circles female, filled means ill. The gene is on an ordinary chromosome.'), cases: TREES },
    { id: 'chance', task: 'b12hg-t2', name: q('Khả năng bao nhiêu', 'What chance'), rule: q('Bệnh do gene lặn: con phải nhận hai bản hỏng mới bệnh.', 'A recessive illness: a child needs two faulty copies to be ill.'), cases: CHANCES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function sq(x, y, on) { return '<rect x="' + (x - 20) + '" y="' + (y - 20) + '" width="40" height="40" fill="' + (on ? INK : '#fff') + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function ci(x, y, on) { return '<circle cx="' + x + '" cy="' + y + '" r="21" fill="' + (on ? INK : '#fff') + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, x0, k;
    if (c.game === 'tree') {
      k = c.kids; x0 = 200 - (k.length - 1) * 35;
      s += path('M140,50 H260 M200,50 V' + (k.length > 1 ? 90 : 118), INK, 4);
      if (k.length > 1) s += path('M' + x0 + ',90 H' + (400 - x0), INK, 4);
      for (i = 0; i < k.length; i += 1) s += path('M' + (x0 + i * 70) + ',90 V118', INK, 4) + (i % 2 ? sq(x0 + i * 70, 138, k[i]) : ci(x0 + i * 70, 138, k[i]));
      s += sq(140, 50, c.dad) + ci(260, 50, c.mum);
      if (!done) return s + big(200, 232, '?', RED, 56);
      return s + '<g class="found" data-n="' + n + '">' + big(200, 232, ['a a', 'A a', '…'][n], n === 2 ? INK : BLUE, 44) + '</g>';
    }
    s += path('M66,34 V92', c.m > 0 ? RED : '#16a34a', 14) + path('M98,34 V92', c.m > 1 ? RED : '#16a34a', 14) + path('M302,34 V92', c.d > 0 ? RED : '#16a34a', 14) + path('M334,34 V92', c.d > 1 ? RED : '#16a34a', 14) + path('M200,28 V98', '#94a3b8', 3);
    if (!done) return s + big(200, 206, '?', RED, 64);
    s += '<g class="found" data-n="' + n + '">';
    for (i = 0; i < 4; i += 1) s += '<circle cx="' + (80 + i * 80) + '" cy="180" r="27" fill="' + (i < n ? RED : '#bbf7d0') + '" stroke="' + INK + '" stroke-width="4"/>';
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-human-genetics-w', '.b12hg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12hg .wk-seg{flex-wrap:wrap}.b12hg .wk-seg button{min-height:46px;min-width:48px}.b12hg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12hg'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, TREES: TREES, CHANCES: CHANCES, tree: tree, chance: chance, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-human-genetics/tree-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
