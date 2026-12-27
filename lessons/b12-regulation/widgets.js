/* Widget for b12-regulation: (1) lac operon on or off; (2) in which cell a gene is active.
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
  /** lac game: a broken promoter keeps the genes off; lactose turns them on; without lactose they are on just when the repressor or the operator is broken. cell game: light work = eye; iron work = young red cell; else pancreas. */
  function lac(c) { return c.noP ? 1 : c.lactose ? 0 : (c.noR || c.noO) ? 2 : 1; }
  function cell(c) { return c.light ? 2 : c.iron ? 1 : 0; }
  function found(c) { return c.game === 'lac' ? lac(c) : cell(c); }
  var LT = [q('Mở, vì có lactose', 'On, as there is lactose'), q('Đóng', 'Off'), q('Mở dù không có lactose', 'On without any lactose')];
  function m(id, o, v, e, answer, why) { return { id: id, game: 'lac', lactose: o.lactose, noP: o.noP, noR: o.noR, noO: o.noO, opts: LT, answer: answer, ask: q(v + '. Ba gene thế nào?', e + '. How are the three genes?'), why: why }; }
  var LACS = [
    m('a1', { lactose: true }, 'Có lactose, mọi bộ phận bình thường', 'Lactose is there and every part works', 0, q('Vi khuẩn làm enzyme để dùng lactose.', 'The bacterium makes enzymes to use the lactose.')),
    m('a2', { noR: true }, 'Không có lactose, protein ức chế bị hỏng', 'No lactose, and the repressor is broken', 2, q('Không còn ai chặn, gene chạy suốt và tốn sức.', 'With nothing to block them, the genes run all day and waste energy.')),
    m('a3', { noO: true }, 'Không có lactose, vùng O bị hỏng', 'No lactose, and the O site is broken', 2, q('Protein ức chế không còn chỗ bám.', 'The repressor has nowhere to hold on.')),
    m('a4', {}, 'Không có lactose, mọi bộ phận bình thường', 'No lactose, and every part works', 1, q('Không có việc thì không làm enzyme.', 'No job, so no enzyme.')),
    m('a5', { lactose: true, noP: true }, 'Có lactose, nhưng vùng P bị hỏng', 'Lactose is there, but the P site is broken', 1, q('RNA polymerase không có chỗ bám để bắt đầu.', 'RNA polymerase has no place to start from.')),
    m('a6', { lactose: true, noR: true }, 'Có lactose, protein ức chế bị hỏng', 'Lactose is there, and the repressor is broken', 0, q('Có đồ để tiêu, enzyme làm ra không phí.', 'There is something to digest, so the enzyme is not wasted.'))
  ];
  var CT = [q('Tế bào tuỵ', 'Pancreas cell'), q('Hồng cầu non', 'Young red cell'), q('Tế bào mắt', 'Eye cell')];
  function r(id, light, iron, v, e, answer, why) { return { id: id, game: 'cell', light: light, iron: iron, opts: CT, answer: answer, ask: q(v + '. Gene này bật mạnh ở đâu?', e + '. Where is this gene very active?'), why: why }; }
  var CELLS = [
    r('b1', true, false, 'Gene làm sắc tố bắt ánh sáng', 'The gene for a pigment that catches light', 2, q('Nhờ nó mà ta nhìn được trong tối.', 'It lets us see in the dark.')),
    r('b2', false, false, 'Gene insulin', 'The insulin gene', 0, q('Insulin giúp hạ đường huyết sau bữa ăn.', 'Insulin brings blood sugar down after a meal.')),
    r('b3', false, false, 'Gene làm enzyme tiêu hoá mỡ', 'The gene for a fat-digesting enzyme', 0, q('Tuỵ đổ enzyme này xuống ruột non.', 'The pancreas pours this enzyme into the small intestine.')),
    r('b4', false, true, 'Gene hemoglobin, chất đỏ chở oxygen', 'The hemoglobin gene, for the red oxygen carrier', 1, q('Hồng cầu người khi trưởng thành thì bỏ luôn nhân.', 'A mature human red cell throws out its nucleus.')),
    r('b5', false, true, 'Gene làm cửa đón iron để tạo heme', 'The gene for a gate that takes in iron for heme', 1, q('Mỗi hồng cầu cần rất nhiều iron.', 'Each red cell needs a great deal of iron.')),
    r('b6', true, false, 'Gene làm protein trong suốt của thuỷ tinh thể', 'The gene for the clear protein of the lens', 2, q('Protein này phải trong suốt cả đời người.', 'This protein has to stay clear for a lifetime.'))
  ];
  var GAMES = [
    { id: 'lac', task: 'b12rg-t1', name: q('Công tắc lactose', 'The lactose switch'), rule: q('P là chỗ bắt đầu chép. Protein ức chế bám vào O thì chặn. Có lactose thì nó buông ra.', 'P is where copying starts. A repressor on O blocks it. With lactose, it lets go.'), cases: LACS },
    { id: 'cell', task: 'b12rg-t2', name: q('Gene bật ở đâu', 'Where is it on'), rule: q('Tuỵ làm insulin và enzyme tiêu hoá, hồng cầu non cần iron, mắt lo ánh sáng.', 'The pancreas makes insulin and digestive enzymes, young red cells need iron, eyes deal with light.'), cases: CELLS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function box(x, w, t, c) { return '<rect x="' + x + '" y="130" width="' + w + '" height="50" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + big(x + w / 2, 164, t, INK, 26); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (c.game === 'lac') {
      s += box(30, 56, 'P', '#fde68a') + box(86, 56, 'O', '#fecaca') + box(150, 70, 'Z', '#bfdbfe') + box(220, 70, 'Y', '#bfdbfe') + box(290, 70, 'A', '#bfdbfe');
      if (c.noP) s += path('M44,192 L72,220 M72,192 L44,220', RED, 6);
      if (c.noO) s += path('M100,192 L128,220 M128,192 L100,220', RED, 6);
      if (c.lactose) s += dot(300, 50, 11, '#f0abfc') + dot(328, 62, 11, '#f0abfc') + dot(350, 40, 11, '#f0abfc');
      if (!done) return s + big(200, 82, '?', RED, 60);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 1 && !c.noP) s += '<path d="M88,124 V104 Q114,72 140,104 V124 Z" fill="#dc2626" stroke="' + INK + '" stroke-width="4"/>';
      if (n !== 1) s += path('M150,214 H352', '#ea580c', 9) + path('M336,200 L354,214 L336,228', '#ea580c', 7);
      return s + '</g>';
    }
    s += '<circle cx="200" cy="138" r="102" fill="#fff" stroke="' + INK + '" stroke-width="4"/>';
    if (!done) return s + big(200, 160, '?', RED, 64);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) for (i = 0; i < 6; i += 1) s += dot(150 + (i % 3) * 50, 112 + Math.floor(i / 3) * 52, 16, '#fcd34d');
    if (n === 1) s += dot(200, 138, 68, '#ef4444') + dot(200, 138, 28, '#fca5a5');
    if (n === 2) s += '<path d="M118,138 Q200,60 282,138 Q200,216 118,138 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="4"/>' + dot(200, 138, 28, '#2563eb');
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-regulation-w', '.b12rg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12rg .wk-seg{flex-wrap:wrap}.b12rg .wk-seg button{min-height:46px;min-width:48px}.b12rg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12rg'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, LACS: LACS, CELLS: CELLS, lac: lac, cell: cell, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-regulation/switch-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
