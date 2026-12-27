/* Widget for b10-cell: (1) membrane faces per block of volume; (2) which organelle is broken.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kJ|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** Membrane faces per block of volume, for a box a × b × c. */
  function found(c) { return c.game === 'box' ? 2 * (c.a * c.b + c.b * c.c + c.c * c.a) / (c.a * c.b * c.c) : { power: 0, master: 1, bin: 2 }[c.part]; }
  function boxCase(id, a, b, c, keys, answer, why) { return { id: id, game: 'box', a: a, b: b, c: c, keys: keys, opts: keys.map(function (k) { return q(k + ' mặt', k + ' faces'); }), answer: answer, ask: q('Tế bào hình hộp ' + a + ' × ' + b + ' × ' + c + '. Chia đều thì mỗi khối nhỏ được mấy mặt màng?', 'A box-shaped cell, ' + a + ' × ' + b + ' × ' + c + '. Shared out, how many membrane faces does each small block get?'), why: why }; }
  var BOXES = [
    boxCase('x1', 1, 1, 1, [6, 3, 1], 0, q('Một khối có cả 6 mặt cho riêng nó.', 'One block has all 6 faces to itself.')),
    boxCase('x2', 2, 2, 2, [6, 4, 3], 2, q('24 mặt chia cho 8 khối.', '24 faces shared by 8 blocks.')),
    boxCase('x3', 3, 3, 3, [9, 6, 2], 2, q('54 mặt chia cho 27 khối. To hơn mà lại thiếu màng hơn.', '54 faces shared by 27 blocks. Bigger, yet shorter of membrane.')),
    boxCase('x4', 2, 2, 1, [3, 4, 6], 1, q('16 mặt chia cho 4 khối. Dẹt thì được nhiều hơn.', '16 faces shared by 4 blocks. Being flat gives more.')),
    boxCase('x5', 1, 1, 2, [6, 5, 3], 1, q('10 mặt chia cho 2 khối.', '10 faces shared by 2 blocks.')),
    boxCase('x6', 4, 4, 1, [3, 2, 6], 0, q('48 mặt chia cho 16 khối. Rộng thế mà vẫn bằng khối lập phương 2 × 2 × 2.', '48 faces shared by 16 blocks. So wide, yet as good as a 2 × 2 × 2 cube.'))
  ];
  var PARTS = [q('Ti thể', 'Mitochondria'), q('Nhân', 'The nucleus'), q('Lysosome', 'Lysosomes')];
  function sick(id, part, answer, ask, why) { return { id: id, game: 'part', part: part, opts: PARTS, answer: answer, ask: ask, why: why }; }
  var SICK = [
    sick('s1', 'bin', 2, q('Rác và bào quan cũ chất đống trong tế bào. Cái gì hỏng?', 'Waste and old organelles pile up in the cell. What is broken?'), q('Lysosome là túi enzyme chuyên phân huỷ đồ cũ.', 'Lysosomes are bags of enzymes that break down old things.')),
    sick('s2', 'power', 0, q('Tế bào cơ có đủ đường và oxygen mà vẫn thiếu ATP. Cái gì hỏng?', 'A muscle cell has enough sugar and oxygen but lacks ATP. What is broken?'), q('Ti thể đổi đường và oxygen thành ATP.', 'Mitochondria turn sugar and oxygen into ATP.')),
    sick('s3', 'power', 0, q('Đuôi tinh trùng còn nguyên nhưng không đủ sức quẫy. Cái gì hỏng?', 'A sperm’s tail is whole but has no strength to beat. What is broken?'), q('Gốc đuôi quấn đầy ti thể để cấp năng lượng.', 'Mitochondria wrap the base of the tail to feed it energy.')),
    sick('s4', 'master', 1, q('Tế bào không tạo được bản mRNA mới nào. Cái gì hỏng?', 'The cell cannot make any new mRNA copies. What is broken?'), q('DNA nằm trong nhân, mRNA được chép ở đó.', 'DNA sits in the nucleus, and mRNA is copied there.')),
    sick('s5', 'master', 1, q('Tế bào không chép đôi được bộ DNA nên không phân chia. Cái gì hỏng?', 'The cell cannot double its set of DNA, so it does not divide. What is broken?'), q('Nhân giữ gần như toàn bộ DNA của tế bào.', 'The nucleus keeps nearly all the DNA of the cell.')),
    sick('s6', 'bin', 2, q('Bạch cầu nuốt được vi khuẩn nhưng không tiêu huỷ được. Cái gì hỏng?', 'A white blood cell swallows germs but cannot destroy them. What is broken?'), q('Túi chứa vi khuẩn phải nhập với lysosome thì mới có enzyme.', 'The bag with the germ must merge with a lysosome to get enzymes.'))
  ];
  var GAMES = [
    { id: 'box', task: 'b10ce-t1', name: q('Màng có đủ không?', 'Enough membrane?'), rule: q('Lấy tổng số mặt ngoài chia cho số khối nhỏ.', 'Divide the outside faces by the number of small blocks.'), cases: BOXES },
    { id: 'part', task: 'b10ce-t2', name: q('Bắt bệnh tế bào', 'Cell doctor'), rule: q('Ti thể làm ATP, nhân giữ DNA, lysosome dọn rác.', 'Mitochondria make ATP, the nucleus keeps DNA, lysosomes clear waste.'), cases: SICK }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function poly(p, c) { return '<polygon class="face" points="' + p.map(function (z) { return r1(z[0]) + ',' + r1(z[1]); }).join(' ') + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>'; }
  /** Box of small cubes, w across, d deep, h high; side u; x, y = bottom left of the front. */
  function box(x, y, w, d, h, u) {
    var s = '', k = u * 0.45, i, j;
    for (i = 0; i < w; i++) for (j = 0; j < h; j++) s += poly([[x + i * u, y - j * u], [x + (i + 1) * u, y - j * u], [x + (i + 1) * u, y - (j + 1) * u], [x + i * u, y - (j + 1) * u]], '#86efac');
    for (i = 0; i < w; i++) for (j = 0; j < d; j++) s += poly([[x + i * u + j * k, y - h * u - j * k], [x + (i + 1) * u + j * k, y - h * u - j * k], [x + (i + 1) * u + (j + 1) * k, y - h * u - (j + 1) * k], [x + i * u + (j + 1) * k, y - h * u - (j + 1) * k]], '#bbf7d0');
    for (i = 0; i < d; i++) for (j = 0; j < h; j++) s += poly([[x + w * u + i * k, y - j * u - i * k], [x + w * u + (i + 1) * k, y - j * u - (i + 1) * k], [x + w * u + (i + 1) * k, y - (j + 1) * u - (i + 1) * k], [x + w * u + i * k, y - (j + 1) * u - i * k]], '#4ade80');
    return s;
  }
  /** Mitochondrion with a folded inner membrane, centred on x, y; k = scale. */
  function mito(x, y, k) { return '<ellipse class="mito" cx="' + x + '" cy="' + y + '" rx="' + r1(34 * k) + '" ry="' + r1(18 * k) + '" fill="#fdba74" stroke="' + INK + '" stroke-width="2.5"/>' + path('M' + r1(x - 24 * k) + ',' + r1(y + 4 * k) + ' v' + r1(-12 * k) + ' h' + r1(8 * k) + ' v' + r1(18 * k) + ' h' + r1(8 * k) + ' v' + r1(-20 * k) + ' h' + r1(8 * k) + ' v' + r1(20 * k) + ' h' + r1(8 * k) + ' v' + r1(-18 * k) + ' h' + r1(8 * k) + ' v' + r1(12 * k), '#9a3412', 2.5); }
  function boxPic(c, done) {
    var n = found(c), u = c.a === 4 ? 40 : c.a === 3 ? 38 : 48, W = c.a * u + c.b * u * 0.45, s = box(200 - W / 2, 196, c.a, c.b, c.c, u);
    return s + (done ? '<g class="found" data-n="' + n + '">' + big(200, 244, 2 * (c.a * c.b + c.b * c.c + c.c * c.a) + ' : ' + c.a * c.b * c.c + ' = ' + n, RED, 28) + '</g>' : '');
  }
  function partPic(c, done) {
    var n = found(c), at = [[116, 176], [200, 110], [292, 164]][n];
    return '<ellipse cx="200" cy="136" rx="170" ry="108" fill="#ecfccb" stroke="' + INK + '" stroke-width="4"/>' + dot(200, 110, 38, '#c4b5fd') + path('M182,104 q9,-14 18,0 q9,14 18,0', '#5b21b6', 4) + mito(116, 176, 1) + mito(104, 96, 0.8) + dot(292, 164, 20, '#f9a8d4') + dot(286, 160, 4, RED) + dot(298, 168, 4, RED) + dot(290, 98, 15, '#f9a8d4') + (done ? '<g class="found" data-n="' + n + '"><circle cx="' + at[0] + '" cy="' + at[1] + '" r="48" fill="none" stroke="' + RED + '" stroke-width="6"/></g>' : '');
  }
  function draw(c, done) { return '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>' + (c.game === 'box' ? boxPic(c, done) : partPic(c, done)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-cell-w', '.b10ce .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10ce .wk-seg{flex-wrap:wrap}.b10ce .wk-seg button{min-height:46px;min-width:48px}.b10ce .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10ce'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, BOXES: BOXES, SICK: SICK, box: box, mito: mito, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-cell/cell-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
