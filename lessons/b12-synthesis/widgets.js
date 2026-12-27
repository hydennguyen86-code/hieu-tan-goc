/* Widget for b12-synthesis: (1) chance, gene flow or selection; (2) where a species barrier blocks: meeting, fertilising or fertile young.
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
  /** factor game: move = genes come in or leave with members; luck = survivors are picked by chance. barrier game: stage where the chain breaks: 0 never meet, 1 no zygote, 2 hybrid cannot breed. */
  function factor(c) { return c.move ? 1 : c.luck ? 0 : 2; }
  function barrier(c) { return !c.meet ? 0 : !c.zygote ? 1 : 2; }
  function found(c) { return c.game === 'factor' ? factor(c) : barrier(c); }
  var FT = [q('May rủi', 'Chance'), q('Gene đi hoặc đến', 'Genes come or go'), q('Chọn lọc', 'Selection')];
  function o(id, move, luck, v, e, answer, why) { return { id: id, game: 'factor', move: move, luck: luck, opts: FT, answer: answer, ask: q(v + '. Cái gì làm vốn gene đổi?', e + '. What shifts the gene pool?'), why: why }; }
  var FACTORS = [
    o('a1', false, true, 'Lũ cuốn trôi gần hết đàn ếch, khoẻ hay yếu đều bị', 'A flood sweeps away nearly all frogs, strong or weak alike', 0, q('Con nào còn lại là do hên.', 'Those left were just lucky.')),
    o('a2', false, false, 'Cá có màu giống sỏi ít bị chim bói cá bắt', 'Fish coloured like the gravel are caught less by kingfishers', 2, q('Màu ấy giúp cá sống và đẻ nhiều hơn.', 'That colour helps them live and breed.')),
    o('a3', false, false, 'Phun mãi một loại thuốc, muỗi chịu được thuốc ngày càng nhiều', 'After years of one spray, more mosquitoes can stand it', 2, q('Thuốc giữ lại con chịu được thuốc.', 'The spray leaves those that can stand it.')),
    o('a4', true, false, 'Gió đưa phấn từ ruộng ngô tím sang ruộng ngô trắng', 'Wind carries pollen from purple maize to a white field', 1, q('Allele tím theo phấn đi sang.', 'The purple allele travels in the pollen.')),
    o('a5', true, false, 'Vài con sói từ nước láng giềng sang nhập đàn', 'A few wolves from the next country join the pack', 1, q('Chúng mang theo allele của đàn cũ.', 'They bring alleles from their old pack.')),
    o('a6', false, true, 'Ba hạt dính chân chim rơi lên đảo trống, rồi mọc thành rừng', 'Three seeds on a bird’s foot fall on a bare island and become a wood', 0, q('Ba hạt tình cờ quyết định vốn gene cả rừng.', 'Three chance seeds set the gene pool of a wood.'))
  ];
  var BT = [q('Không gặp nhau', 'They never meet'), q('Gặp mà không thụ tinh', 'Meet, no fertilising'), q('Con lai không sinh sản', 'Hybrid cannot breed')];
  function r(id, meet, zygote, v, e, answer, why) { return { id: id, game: 'barrier', meet: meet, zygote: zygote, opts: BT, answer: answer, ask: q(v + '. Chỗ nào bị chặn?', e + '. Where is it blocked?'), why: why }; }
  var BARRIERS = [
    r('b1', true, true, 'Ngựa và lừa đẻ ra con la, con la khoẻ nhưng không đẻ', 'A horse and a donkey have a mule: strong, but no young', 2, q('Có con mà không có cháu.', 'Children, but no grandchildren.')),
    r('b2', false, false, 'Hai loài ếch chung ao, một đẻ đầu mưa, một đẻ cuối mưa', 'Two frogs share a pond; one breeds early in the rains, one late', 0, q('Lệch mùa thì như ở hai nơi.', 'A different season is like a different place.')),
    r('b3', false, false, 'Một loài sâu ăn lá trên ngọn, loài kia sống dưới gốc', 'One caterpillar lives at the treetop, another at the roots', 0, q('Chung một cây mà khác chỗ ở.', 'One tree, two homes.')),
    r('b4', true, false, 'Chim đực hót sai điệu, chim cái loài kia bỏ đi', 'The male sings the wrong tune and the other female leaves', 1, q('Gặp rồi nhưng không kết đôi.', 'They met but did not pair.')),
    r('b5', true, false, 'Hai loài nhím biển thả trứng cùng lúc, tinh trùng không bám được trứng loài kia', 'Two sea urchins spawn together; sperm cannot stick to the other’s eggs', 1, q('Bề mặt trứng không khớp.', 'The egg surface does not match.')),
    r('b6', true, true, 'Lai cải bắp với cải củ được cây to khoẻ, nhưng không có hạt', 'Cabbage crossed with radish gives a big plant with no seed', 2, q('Nhiễm sắc thể hai bên không bắt cặp được.', 'The two sets of chromosomes cannot pair.'))
  ];
  var GAMES = [
    { id: 'factor', task: 'b12sy-t1', name: q('Cái gì làm đổi', 'What shifts it'), rule: q('Có con hay phấn từ nơi khác tới không? Nếu không, còn lại là do hên hay do hợp?', 'Did members or pollen come in? If not, were survivors lucky or well fitted?'), cases: FACTORS },
    { id: 'barrier', task: 'b12sy-t2', name: q('Chặn ở đâu', 'Where blocked'), rule: q('Đi từng bước: có gặp nhau không, có thụ tinh không, con có sinh sản được không.', 'Go step by step: do they meet, is an egg fertilised, can the young breed?'), cases: BARRIERS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function pool(x, l) { return '<rect x="' + (x - 62) + '" y="66" width="124" height="136" rx="16" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + l.map(function (k, i) { return dot(x - 34 + (i % 3) * 34, 100 + Math.floor(i / 3) * 34, 12, k ? '#fb923c' : '#60a5fa'); }).join(''); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, x;
    if (c.game === 'factor') {
      s += pool(96, [0, 0, 1, 0, 1, 0, 0, 0, 0]);
      if (!done) return s + path('M172,134 H216 M200,118 L216,134 L200,150', INK, 7) + big(306, 160, '?', RED, 72);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 1) s += path('M224,134 H172 M188,118 L172,134 L188,150', GREEN, 7) + pool(302, [1, 1, 0, 1, 1, 1, 1, 0, 1]);
      else if (n === 0) s += path('M172,134 H216 M200,118 L216,134 L200,150', INK, 7) + '<rect x="240" y="66" width="124" height="136" rx="16" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + dot(282, 116, 12, '#fb923c') + dot(326, 140, 12, '#fb923c') + dot(288, 170, 12, '#60a5fa');
      else s += path('M172,134 H216 M200,118 L216,134 L200,150', INK, 7) + pool(302, [1, 1, 1, 0, 1, 1, 1, 1, 1]);
      return s + '</g>';
    }
    x = [70, 200, 330];
    s += dot(46, 60, 17, '#60a5fa') + dot(94, 60, 17, '#fb923c') + dot(200, 60, 20, '#c4b5fd') + dot(316, 48, 11, '#c4b5fd') + dot(344, 48, 11, '#c4b5fd') + dot(330, 72, 11, '#c4b5fd');
    s += path('M118,60 H166 M154,48 L166,60 L154,72 M232,60 H290 M278,48 L290,60 L278,72', INK, 6);
    if (!done) return s + big(200, 200, '?', RED, 72);
    s += '<g class="found" data-n="' + n + '">';
    for (i = 0; i < 3; i += 1) s += i < n ? path('M' + (x[i] - 20) + ',170 L' + (x[i] - 4) + ',186 L' + (x[i] + 24) + ',152', GREEN, 10) : i === n ? path('M' + (x[i] - 18) + ',152 L' + (x[i] + 18) + ',188 M' + (x[i] + 18) + ',152 L' + (x[i] - 18) + ',188', RED, 11) : '';
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-synthesis-w', '.b12sy .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12sy .wk-seg{flex-wrap:wrap}.b12sy .wk-seg button{min-height:46px;min-width:48px}.b12sy .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12sy'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, FACTORS: FACTORS, BARRIERS: BARRIERS, factor: factor, barrier: barrier, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-synthesis/factor-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
