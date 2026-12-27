/* Widget for c12-complex: (1) shape from the number of ligands; (2) which metal ion sits in the middle.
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
  /** shape game: the number of ligands decides the shape. metal game: leaves = magnesium; blood and meat = iron; else platinum. */
  function shape(c) { return c.n === 2 ? 0 : c.n === 4 ? 1 : 2; }
  function metal(c) { return c.leaf ? 1 : c.blood ? 0 : 2; }
  function found(c) { return c.game === 'shape' ? shape(c) : metal(c); }
  var ST = [q('Thẳng hàng', 'Straight line'), q('Tứ diện hoặc vuông phẳng', 'Tetrahedron or flat square'), q('Bát diện', 'Octahedron')];
  function m(id, n, f, answer, why) { return { id: id, game: 'shape', n: n, f: f, opts: ST, answer: answer, ask: q('Phức ' + f + ' có hình gì?', 'What shape is ' + f + '?'), why: why }; }
  var SHAPES = [
    m('a1', 2, '[Ag(NH₃)₂]⁺', 0, q('Phức này có trong thuốc thử tráng gương.', 'This complex is in the silver mirror reagent.')),
    m('a2', 6, '[Fe(H₂O)₆]²⁺', 2, q('Sáu phân tử nước đứng quanh một ion.', 'Six water molecules stand round one ion.')),
    m('a3', 6, '[Co(NH₃)₆]³⁺', 2, q('Trên, dưới, trước, sau, trái, phải.', 'Above, below, front, back, left and right.')),
    m('a4', 4, '[Zn(OH)₄]²⁻', 1, q('Phức của zinc thường là tứ diện.', 'Zinc complexes are often tetrahedral.')),
    m('a5', 4, '[PtCl₄]²⁻', 1, q('Phức của platinum thường là vuông phẳng.', 'Platinum complexes are often flat squares.')),
    m('a6', 2, '[Ag(CN)₂]⁻', 0, q('Dùng để mạ silver. Muối cyanide cực độc.', 'Used for silver plating. Cyanide salts are deadly.'))
  ];
  var MT = [q('Iron Fe²⁺', 'Iron, Fe²⁺'), q('Magnesium Mg²⁺', 'Magnesium, Mg²⁺'), q('Platinum Pt²⁺', 'Platinum, Pt²⁺')];
  function r(id, leaf, blood, v, e, answer, why) { return { id: id, game: 'metal', leaf: leaf, blood: blood, opts: MT, answer: answer, ask: q(v + '. Ion nào ở giữa?', e + '. Which ion is in the middle?'), why: why }; }
  var METALS = [
    r('b1', false, false, 'Thuốc cisplatin chữa một số bệnh ung thư', 'Cisplatin, a drug for some cancers', 2, q('Tên thuốc có “platin”, tức platinum.', 'The name holds “platin”, for platinum.')),
    r('b2', false, true, 'Heme trong hồng cầu, chở oxygen', 'Heme in red blood cells, carrying oxygen', 0, q('Mỗi ion giữ được một phân tử O₂.', 'Each ion can hold one O₂ molecule.')),
    r('b3', false, true, 'Chất làm miếng thịt bò tươi có màu đỏ', 'What makes fresh beef red', 0, q('Đó là myoglobin, họ hàng của chất đỏ trong máu.', 'It is myoglobin, a cousin of the red stuff in blood.')),
    r('b4', true, false, 'Diệp lục trong lá cây', 'Chlorophyll in leaves', 1, q('Cây thiếu ion này thì lá già vàng ở giữa các gân.', 'Short of this ion, old leaves turn yellow between the veins.')),
    r('b5', true, false, 'Chất trong tảo lục giúp hứng ánh sáng', 'What green algae use to catch light', 1, q('Tảo cũng dùng diệp lục như cây trên cạn.', 'Algae use chlorophyll just as land plants do.')),
    r('b6', false, false, 'Phức gắn vào DNA, chặn tế bào chia đôi', 'A complex that grips DNA and stops cells dividing', 2, q('Vì thế nó hại cả tế bào khoẻ, bác sĩ phải theo dõi sát.', 'So it harms healthy cells too, and doctors watch closely.'))
  ];
  var GAMES = [
    { id: 'shape', task: 'c12cx-t1', name: q('Phức hình gì', 'What shape'), rule: q('Đếm phối tử: 2 thì thẳng, 4 thì tứ diện hoặc vuông, 6 thì bát diện.', 'Count ligands: 2 is a line, 4 a tetrahedron or square, 6 an octahedron.'), cases: SHAPES },
    { id: 'metal', task: 'c12cx-t2', name: q('Ion nào ở giữa', 'Which ion inside'), rule: q('Lá cây có Mg²⁺, máu và thịt có Fe²⁺, thuốc cisplatin có Pt²⁺.', 'Leaves have Mg²⁺, blood and meat Fe²⁺, the drug cisplatin Pt²⁺.'), cases: METALS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  var ENDS = { 2: [[-110, 0], [110, 0]], 4: [[-90, -64], [90, -64], [-90, 64], [90, 64]], 6: [[0, -84], [0, 84], [-100, -36], [100, -36], [-100, 36], [100, 36]] };
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'shape') {
      s += big(200, 42, c.f, INK, 30);
      if (!done) return s + big(200, 178, '?', RED, 64);
      return s + '<g class="found" data-n="' + n + '">' + ENDS[c.n].map(function (e) { return path('M200,158 L' + (200 + e[0]) + ',' + (158 + e[1]), INK, 5); }).join('') + ENDS[c.n].map(function (e) { return dot(200 + e[0], 158 + e[1], 15, '#60a5fa'); }).join('') + dot(200, 158, 24, '#f59e0b') + '</g>';
    }
    s += path('M200,60 L290,137 L200,214 L110,137 Z', '#94a3b8', 7) + dot(200, 60, 13, '#60a5fa') + dot(290, 137, 13, '#60a5fa') + dot(200, 214, 13, '#60a5fa') + dot(110, 137, 13, '#60a5fa');
    if (!done) return s + big(200, 158, '?', RED, 60);
    return s + '<g class="found" data-n="' + n + '">' + big(200, 148, ['Fe²⁺', 'Mg²⁺', 'Pt²⁺'][n], INK, 34) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-complex-w', '.c12cx .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12cx .wk-seg{flex-wrap:wrap}.c12cx .wk-seg button{min-height:46px;min-width:48px}.c12cx .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12cx'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SHAPES: SHAPES, METALS: METALS, shape: shape, metal: metal, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-complex/ligand-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
