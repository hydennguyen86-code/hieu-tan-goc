/* Widget for b10-meiosis: (1) kinds of gamete from n pairs; (2) is the gamete complete.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (NST|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** Each pair goes either way, so the choices multiply. */
  function kinds(pairs) { var k = 1, i; for (i = 0; i < pairs; i++) k *= 2; return k; }
  function found(c) { return c.game === 'mix' ? kinds(c.n) : c.got === c.half ? 0 : c.got === 2 * c.half ? 2 : 1; }
  function mix(id, n, keys, answer, ask, why) { return { id: id, game: 'mix', n: n, keys: keys, opts: keys.map(function (k) { return q(k + ' kiểu', k + ' kinds'); }), answer: answer, ask: ask, why: why }; }
  var MIXES = [
    mix('m1', 1, [2, 4, 1], 0, q('Loài chỉ có 1 cặp NST. Có mấy kiểu giao tử?', 'A species has just 1 pair of chromosomes. How many kinds of gamete?'), q('Giao tử nhận cái đỏ hoặc cái xanh.', 'A gamete gets the red one or the blue one.')),
    mix('m2', 2, [2, 3, 4], 2, q('Loài có 2 cặp NST. Có mấy kiểu giao tử?', 'A species has 2 pairs. How many kinds of gamete?'), q('Hai cách cho cặp đầu, nhân hai cách cho cặp sau.', 'Two ways for one pair, times two for the other.')),
    mix('m3', 3, [6, 3, 8], 2, q('Loài có 3 cặp NST. Có mấy kiểu giao tử?', 'A species has 3 pairs. How many kinds of gamete?'), q('Nhân, không cộng.', 'Multiply, do not add.')),
    mix('m4', 4, [8, 16, 12], 1, q('Ruồi giấm có 4 cặp NST. Có mấy kiểu giao tử?', 'A fruit fly has 4 pairs. How many kinds of gamete?'), q('Thêm một cặp thì số kiểu gấp đôi.', 'One more pair doubles the number.')),
    mix('m5', 5, [10, 32, 25], 1, q('Một loài cỏ có 5 cặp NST. Có mấy kiểu giao tử?', 'A grass has 5 pairs. How many kinds of gamete?'), q('Năm lần nhân với 2.', 'Times 2, five times over.')),
    mix('m6', 7, [128, 14, 49], 0, q('Đậu Hà Lan có 7 cặp NST. Có mấy kiểu giao tử?', 'A pea has 7 pairs. How many kinds of gamete?'), q('Bảy lần nhân với 2.', 'Times 2, seven times over.'))
  ];
  var FATE = [q('Đủ một bộ n', 'One full set, n'), q('Thừa hoặc thiếu một NST', 'One too many or too few'), q('Còn nguyên cả 2n', 'Still the whole 2n')];
  function run(id, got, answer, ask, why) { return { id: id, game: 'fate', half: 3, got: got, opts: FATE, answer: answer, ask: ask, why: why }; }
  var RUNS = [
    run('f1', 6, 2, q('Lần I không cặp nào tách, cả bộ dồn về một tế bào. Lần II bình thường. Giao tử ra sao?', 'In division I no pair splits and the whole set goes to one cell. Division II is normal. What is the gamete like?'), q('Lần I không chia bớt thì số NST chưa giảm.', 'If division I shares nothing out, the number has not dropped.')),
    run('f2', 3, 0, q('Lần I tách các cặp, lần II tách hai sợi, không sai sót gì. Giao tử ra sao?', 'Division I splits the pairs, division II splits the strands, with no mistakes. What is the gamete like?'), q('Mỗi cặp góp đúng một cái.', 'Each pair gives just one.')),
    run('f3', 3, 0, q('Hai NST trong một cặp đổi đoạn cho nhau, rồi tách bình thường. Giao tử ra sao?', 'Two partners swap pieces and then split normally. What is the gamete like?'), q('Đổi đoạn làm đổi nội dung, không đổi số lượng.', 'Swapping changes the content, not the number.')),
    run('f4', 4, 1, q('Ở lần I, một cặp dính nhau không chịu tách. Giao tử ra sao?', 'In division I one pair sticks together. What is the gamete like?'), q('Có tế bào nhận cả hai cái, tế bào kia không có cái nào.', 'One cell gets both, the other gets none.')),
    run('f5', 2, 1, q('Ở lần II, hai sợi của một NST kép không tách. Giao tử ra sao?', 'In division II the two strands of one chromosome do not split. What is the gamete like?'), q('Hai sợi về một phía, phía kia hụt.', 'Both strands go one way and the other side goes short.')),
    run('f6', 6, 2, q('Tế bào bỏ qua lần I, chỉ tách hai sợi rồi dừng. Giao tử ra sao?', 'The cell skips division I, just splits the strands and stops. What is the gamete like?'), q('Như vậy thì giống hệt nguyên phân.', 'That is just what mitosis does.'))
  ];
  var GAMES = [
    { id: 'mix', task: 'b10ms-t1', name: q('Mấy kiểu giao tử?', 'How many kinds?'), rule: q('Mỗi cặp chọn một trong hai, các cặp chọn độc lập. Ở đây chưa tính đổi đoạn.', 'Each pair picks one of two, and pairs pick independently. Swapping is left out here.'), cases: MIXES },
    { id: 'fate', task: 'b10ms-t2', name: q('Giao tử có đủ không?', 'Is the gamete complete?'), rule: q('Tế bào đầu có 3 cặp NST. Giao tử đúng phải có 3 chiếc, mỗi cặp một chiếc.', 'The first cell has 3 pairs. A proper gamete has 3, one from each pair.'), cases: RUNS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  var PINK = '#db2777', NAVY = '#2563eb';
  /** Chromosome: one rod or two joined strands; tip = colour of a swapped end on the right-hand strand. */
  function chrom(x, y, h, copied, c, tip) {
    var one = function (d, t) { return '<path class="rod" d="M' + r1(x + d * 7) + ',' + r1(y - h) + ' Q' + r1(x + d) + ',' + y + ' ' + r1(x + d * 7) + ',' + r1(y + h) + '" fill="none" stroke="' + c + '" stroke-width="7" stroke-linecap="round"/>' + (t ? '<path d="M' + r1(x + d * 7) + ',' + r1(y + h) + ' Q' + r1(x + d * 4.2) + ',' + r1(y + h * 0.7) + ' ' + r1(x + d * 3) + ',' + r1(y + h * 0.4) + '" fill="none" stroke="' + t + '" stroke-width="7.5" stroke-linecap="round"/>' : ''); };
    return copied ? one(-1, tip && tip.left) + one(1, tip && tip.right) + '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + INK + '"/>' : one(0);
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, x, h;
    if (c.game === 'mix') {
      for (i = 0; i < c.n; i++) { x = 200 + (i - (c.n - 1) / 2) * 52; h = 46 - i * 4; s += '<g class="pair">' + chrom(x - 9, 110, h, false, PINK) + chrom(x + 9, 110, h, false, NAVY) + '</g>'; }
      return s + (done ? '<g class="found" data-n="' + n + '">' + big(200, 240, (c.n === 1 ? '2' : c.n > 5 ? '2 × 2 × … × 2' : new Array(c.n + 1).join('2 × ').slice(0, -3)) + (c.n === 1 ? '' : ' = ' + n), RED, 27) + '</g>' : '');
    }
    s += '<circle cx="104" cy="120" r="88" fill="#fff7ed" stroke="#c2410c" stroke-width="4"/>';
    for (i = 0; i < 3; i++) s += chrom(104 + (i - 1) * 46 - 9, 120, 40 - i * 9, false, PINK) + chrom(104 + (i - 1) * 46 + 9, 120, 40 - i * 9, false, NAVY);
    s += KL.svg.arrow(202, 120, 236, 120, INK, 5) + '<circle cx="312" cy="120" r="66" fill="#fff" stroke="#c2410c" stroke-width="4"/>';
    if (!done) return s + big(312, 132, '?', RED, 40);
    s += '<g class="found" data-n="' + n + '">';
    for (i = 0; i < c.got; i++) { h = 40 - (c.got === 6 ? i >> 1 : i % 3) * 9; s += '<g class="got">' + chrom(312 + (i - (c.got - 1) / 2) * 18, 120, h, false, (c.got === 6 || i === 3 ? i % 2 : i === 1) ? NAVY : PINK) + '</g>'; }
    return s + '</g>' + big(312, 244, (n === 0 ? 'n = ' : n === 2 ? '2n = ' : '') + c.got, RED, 28);
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-meiosis-w', '.b10ms .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10ms .wk-seg{flex-wrap:wrap}.b10ms .wk-seg button{min-height:46px;min-width:48px}.b10ms .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10ms'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, MIXES: MIXES, RUNS: RUNS, kinds: kinds, chrom: chrom, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-meiosis/shuffle-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
