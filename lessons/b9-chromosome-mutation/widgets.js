/* Widget for b9-chromosome-mutation: three guessing games (name the change, new order of pieces, kind of cell).
 * Every guess comes before its result; only the first guess of a picture counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  function q(vi, en) { return { vi: vi, en: en }; }

  var BASE = ['A', 'B', 'C', 'D', 'E'];
  function mutate(kind) {
    var after = { deletion: ['A', 'B', 'D', 'E'], duplication: ['A', 'B', 'C', 'C', 'D', 'E'], inversion: ['A', 'D', 'C', 'B', 'E'], translocation: ['A', 'B', 'C', 'D', 'E', 'M'] }[kind] || BASE.slice();
    var changed = { deletion: 'C', duplication: 'C', inversion: 'BCD', translocation: 'M' }[kind] || '';
    return { kind: kind, before: BASE.slice(), after: after, beforeLength: BASE.length, afterLength: after.length, changed: changed };
  }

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

  var NAME = {
    deletion: q('Mất đoạn', 'Deletion'), duplication: q('Lặp đoạn', 'Duplication'), inversion: q('Đảo đoạn', 'Inversion'), translocation: q('Chuyển đoạn', 'Translocation'),
    normal: q('Bộ 2n bình thường', 'Normal 2n set'), aneuploid: q('Lệch bội', 'Aneuploidy'), polyploid: q('Đa bội', 'Polyploidy')
  };
  /* before / after: one string of pieces for each chromosome; hot: the pieces that moved or changed. */
  var NAMES = [
    { id: 'n1', before: ['ABCDEF'], after: ['ABEF'], hot: 'CD', options: ['duplication', 'deletion', 'inversion'], answer: 1,
      why: q('Đoạn C và D không còn nữa, NST ngắn đi.', 'Pieces C and D are gone; the chromosome is shorter.') },
    { id: 'n2', before: ['ABCDEF'], after: ['AEDCBF'], hot: 'BCDE', options: ['deletion', 'translocation', 'inversion'], answer: 2,
      why: q('Vẫn đủ sáu đoạn, chỉ B-C-D-E đọc ngược lại.', 'All six pieces are there; only B-C-D-E reads backwards.') },
    { id: 'n3', before: ['ABCD', 'XYZ'], after: ['ABCZ', 'XYD'], hot: 'DZ', options: ['duplication', 'inversion', 'translocation'], answer: 2,
      why: q('D và Z đổi chỗ cho nhau giữa hai NST khác cặp.', 'D and Z changed places between two different chromosomes.') },
    { id: 'n4', before: ['ABCDE'], after: ['ABCBCDE'], hot: 'BC', options: ['duplication', 'inversion', 'translocation'], answer: 0,
      why: q('B-C xuất hiện hai lần liền nhau, NST dài ra.', 'B-C appears twice in a row; the chromosome is longer.') },
    { id: 'n5', before: ['ABC', 'XYZW'], after: ['ABCW', 'XYZ'], hot: 'W', options: ['translocation', 'duplication', 'deletion'], answer: 0,
      why: q('Đoạn W rời NST bên phải sang gắn vào NST bên trái.', 'Piece W left the right chromosome and joined the left one.') },
    { id: 'n6', before: ['ABCDE'], after: ['ABEDC'], hot: 'CDE', options: ['deletion', 'inversion', 'translocation'], answer: 1,
      why: q('Khúc cuối C-D-E quay ngược ngay tại chỗ.', 'The end piece C-D-E turned around in place.') }
  ];
  function and(a, b) { return q(a + ' và ' + b, a + ' and ' + b); }
  var ORDERS = [
    { id: 'o1', before: ['ABCDEF'], after: ['ADEF'], hot: '', ask: q('NST mất đoạn B-C. Dãy mới là gì?', 'The chromosome loses B-C. What is the new row?'),
      options: ['A-D-E-F', 'A-C-B-D-E-F', 'A-B-C-B-C-D-E-F'], answer: 0, why: q('Bỏ B và C, hai đầu đứt A và D nối lại.', 'B and C are gone; the broken ends at A and D join.') },
    { id: 'o2', before: ['ABCDEF'], after: ['ABEDCF'], hot: 'CDE', ask: q('Đoạn C-D-E bị đảo. Dãy mới là gì?', 'Piece C-D-E is inverted. What is the new row?'),
      options: ['A-B-F', 'A-B-D-E-C-F', 'A-B-E-D-C-F'], answer: 2, why: q('Cả khúc quay nửa vòng nên E đứng trước, C đứng sau.', 'The whole piece makes a half turn, so E comes first and C last.') },
    { id: 'o3', before: ['ABCDE'], after: ['ABCDDE'], hot: 'D', ask: q('Đoạn D bị lặp. Dãy mới là gì?', 'Piece D is duplicated. What is the new row?'),
      options: ['A-B-C-E', 'A-B-C-C-D-E', 'A-B-C-D-D-E'], answer: 2, why: q('Bản sao của D nằm ngay cạnh D.', 'The copy of D sits right next to D.') },
    { id: 'o4', before: ['ABCD'], after: ['ABCBCD'], hot: 'BC', ask: q('Đoạn B-C bị lặp. Dãy mới là gì?', 'Piece B-C is duplicated. What is the new row?'),
      options: ['A-C-B-D', 'A-B-C-B-C-D', 'A-D'], answer: 1, why: q('Cả khúc B-C được chép thêm một lần, vẫn đúng chiều.', 'The whole piece B-C is copied once more, in the same direction.') },
    { id: 'o5', before: ['ABCDE'], after: ['ADCBE'], hot: 'BCD', ask: q('Đoạn B-C-D bị đảo. Dãy mới là gì?', 'Piece B-C-D is inverted. What is the new row?'),
      options: ['A-E', 'A-D-C-B-E', 'E-D-C-B-A'], answer: 1, why: q('Chỉ khúc B-C-D quay ngược, A và E đứng yên.', 'Only B-C-D turns around; A and E stay put.') },
    { id: 'o6', before: ['ABC', 'XYZ'], after: ['ABZ', 'XYC'], hot: 'CZ', ask: q('Hai NST khác cặp đổi đoạn C và Z cho nhau. Kết quả là gì?', 'Two different chromosomes swap pieces C and Z. What is the result?'),
      options: [and('A-B-Z', 'X-Y-C'), and('A-B-C-Z', 'X-Y'), and('C-B-A', 'Z-Y-X')], answer: 0, why: q('Mỗi NST cho đi một đoạn và nhận về một đoạn.', 'Each chromosome gives one piece and gets one.') }
  ];
  /* sets: how many chromosomes of each kind are in the cell. */
  var CELLS = [
    { id: 'c1', sets: [2, 2, 3], options: ['normal', 'aneuploid', 'polyploid'], answer: 1, why: q('Chỉ một loại có ba chiếc, các loại khác vẫn đủ đôi.', 'Only one kind has three; the others are still in pairs.') },
    { id: 'c2', sets: [3, 3, 3], options: ['polyploid', 'normal', 'aneuploid'], answer: 0, why: q('Loại nào cũng có ba chiếc, tức là đủ ba bộ.', 'Every kind has three, so there are three full sets.') },
    { id: 'c3', sets: [2, 2, 2], options: ['normal', 'polyploid', 'aneuploid'], answer: 0, why: q('Loại nào cũng có đúng hai chiếc.', 'Every kind has exactly two.') },
    { id: 'c4', sets: [3, 1, 2], options: ['normal', 'polyploid', 'aneuploid'], answer: 2, why: q('Tổng vẫn là 6, nhưng một loại thừa và một loại thiếu.', 'The total is still 6, but one kind has an extra and one is short.') },
    { id: 'c5', sets: [2, 2, 2, 2], options: ['polyploid', 'aneuploid', 'normal'], answer: 2, why: q('Loài này có bốn cặp, cặp nào cũng đủ hai chiếc.', 'This species has four pairs, and each pair is complete.') },
    { id: 'c6', sets: [4, 4, 4], options: ['aneuploid', 'polyploid', 'normal'], answer: 1, why: q('Loại nào cũng có bốn chiếc, tức là đủ bốn bộ.', 'Every kind has four, so there are four full sets.') }
  ];
  var ASK = { name: q('So hàng trên với hàng dưới. Đây là dạng nào?', 'Compare the top row with the bottom row. Which kind is it?'), count: q('Tìm các NST cùng hình dạng. Lệch bội là chỉ vài loại thừa hoặc thiếu chiếc, đa bội là loại nào cũng nhiều hơn hai chiếc. Tế bào này thuộc loại nào?', 'Find chromosomes of the same shape. Aneuploidy: only some shapes have too many or too few. Polyploidy: every shape has more than two. Which kind of cell is it?') };
  var GAMES = [
    { id: 'name', task: 'b9cm-t1', name: q('Gọi tên', 'Name it'), cases: NAMES },
    { id: 'order', task: 'b9cm-t2', name: q('Xếp đoạn', 'New order'), cases: ORDERS },
    { id: 'count', task: 'b9cm-t3', name: q('Đếm NST', 'Count'), cases: CELLS }
  ];
  var NEED = 4;

  var INK = '#0f172a', RED = '#b91c1c', LINE = '#334155', FILL = ['#dbeafe', '#fde68a'];
  /** Rows of lettered pieces; two chromosomes stand side by side. */
  function rows(list, y, hot) {
    var W = 34, GAP = 34, n = list.join('').length, x = (400 - n * W - (list.length - 1) * GAP) / 2, s = '';
    list.forEach(function (str) {
      var own = /[X-ZW]/.test(str[0]) ? 1 : 0;
      str.split('').forEach(function (c) {
        var h = hot.indexOf(c) >= 0;
        s += '<rect class="seg' + (h ? ' hot' : '') + '" data-c="' + c + '" x="' + x + '" y="' + y + '" width="' + W + '" height="40" fill="' + (h ? '#fecaca' : /[W-Z]/.test(c) ? FILL[1] : FILL[own]) + '" stroke="' + (h ? RED : LINE) + '" stroke-width="' + (h ? 4 : 2) + '"/>' +
          KL.svg.t(x + W / 2, y + 28, c, c, { size: 23, weight: 700, fill: INK });
        x += W;
      });
      x += GAP;
    });
    return s;
  }
  /* Four kinds that differ in length and in the place of the waist: [short arm, long arm, colour]. */
  var KIND = [[26, 28, '#93c5fd'], [9, 41, '#86efac'], [12, 14, '#fbbf24'], [6, 18, '#d8b4fe']];
  function rod(k, x, y, turn) {
    var d = KIND[k], g = '<g class="chr" data-kind="' + k + '" transform="translate(' + x + ' ' + y + ') rotate(' + (turn || 0) + ')">';
    return g + '<rect x="-7" y="' + -d[0] + '" width="14" height="' + d[0] + '" rx="6" fill="' + d[2] + '" stroke="' + LINE + '" stroke-width="2"/><rect x="-7" y="0" width="14" height="' + d[1] + '" rx="6" fill="' + d[2] + '" stroke="' + LINE + '" stroke-width="2"/></g>';
  }
  var CELL = '<ellipse cx="200" cy="112" rx="188" ry="102" fill="#fefce8" stroke="#a16207" stroke-width="3"/>';
  /** Before the guess the chromosomes lie mixed; after it they stand sorted by shape. */
  function mixed(sets) {
    var left = sets.slice(), all = [], n = sets.reduce(function (a, b) { return a + b; }, 0), k = 0;
    while (all.length < n) { if (left[k]) { left[k]--; all.push(k); } k = (k + 1) % sets.length; }
    var cols = n > 9 ? 6 : n > 6 ? 5 : 4, lines = Math.ceil(n / cols);
    return CELL + all.map(function (kind, i) {
      var r = Math.floor(i / cols), inRow = Math.min(cols, n - r * cols);
      return rod(kind, 200 + (i % cols - (inRow - 1) / 2) * (cols > 5 ? 45 : 52), 112 + (r - (lines - 1) / 2) * (cols > 5 ? 76 : 84) - 4, [18, -24, 40, -12, 30, -38, 8][(i * 3 + n) % 7]);
    }).join('');
  }
  function sorted(sets) {
    var step = 320 / sets.length;
    return CELL + sets.map(function (n, k) { var s = '', cx = 200 + (k - (sets.length - 1) / 2) * step * 0.95; for (var i = 0; i < n; i++) s += rod(k, cx + (i - (n - 1) / 2) * 19, 106); return s; }).join('');
  }

  var AGAIN = q(' Con đoán đúng một hình mới rồi hãy quay lại hình này.', ' Get a new picture right, then come back to this one.');
  var REOPEN = q(' Các hình còn lại đã mở lại, con bấm vào một hình để thử tiếp.', ' The remaining pictures are open again. Press one to go on.');
  var FREED = q(' Hình đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b9-chrom-w', '.b9cm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b9cm .wk-seg{flex-wrap:wrap}.b9cm .wk-seg button{min-height:46px;min-width:48px}.b9cm .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0, 0], shown: [null, null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b9cm'), redraw = [];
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
    var pic = KL.svg.create(400, 224, { alt: q('Hình NST của câu đang chọn; đoán xong mới hiện kết quả', 'Chromosomes of the chosen picture; the result shows after the guess') });
    pic.setAttribute('data-role', 'picture');
    var ask = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1, 2], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Hình số', 'Picture'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id, s = st.shown[g];
      st.at[g] = i;
      if (book[g].ok[id] || book[g].lock[id]) st.shown[g] = { id: id, old: true };
      else if (s) st.shown[g] = null;
    }));
    wrap.appendChild(ask);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var o = now().options[i], s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: typeof o === 'string' ? NAME[o] || q(o, o) : o };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a picture first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function draw() {
      var c = now(), open = !!st.shown[st.game], id = GAMES[st.game].id, inner;
      if (id === 'count') inner = open ? sorted(c.sets) : mixed(c.sets);
      else inner = rows(c.before, 34, open ? c.hot : '') + KL.svg.arrow(200, 88, 200, 130) + (open || id === 'name' ? rows(c.after, 146, open ? c.hot : '') : '<rect class="blank" x="80" y="146" width="240" height="40" rx="8" fill="none" stroke="#64748b" stroke-width="2.5" stroke-dasharray="7 5"/>');
      pic.innerHTML = '<rect width="400" height="224" rx="16" fill="#f8fafc"/>' + inner;
    }
    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Con đoán đi. Đã đúng ' + n + ' trên ' + NEED + ' hình cần có.', 'Make your guess. Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Hình này đã hiện kết quả. Con chọn một hình khác nhé.', 'This one already shows its result. Pick another picture.');
      if (s.old) return book[g].ok[s.id] ? join(q('Hình này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(ask).appendChild(bi(now().ask || ASK[GAMES[st.game].id]));
      draw();
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { BASE: BASE, mutate: mutate, marks: marks, NAMES: NAMES, ORDERS: ORDERS, CELLS: CELLS, GAMES: GAMES, NEED: NEED, NAME: NAME, KIND: KIND };
  KL.registerWidget('b9-chromosome-mutation/chrom-editor', mount);
})(typeof window !== 'undefined' ? window : globalThis);
