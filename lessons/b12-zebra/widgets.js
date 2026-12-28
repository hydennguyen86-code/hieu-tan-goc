/* Widget for b12-zebra: (1) what a clue says about the hypotheses; (2) what an outfit is for.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** clue game: k = 0 supports the fly idea, 1 weakens another idea, 2 says nothing about stripes. look game: w = 0 hides, 1 warns, 2 courts. */
  function found(c) { return c.game === 'clue' ? c.k : c.w; }
  var CLUES = [q('Hợp với chuyện ruồi', 'Fits the fly idea'), q('Làm yếu ý khác', 'Weakens another idea'), q('Không nói gì về sọc', 'Says nothing about stripes')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'clue', k: k, opts: CLUES, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Lông ngựa vằn ngắn, vòi ruồi trâu chọc tới da được', 'A zebra’s coat is short enough for a horsefly to bite through', q('Loài này cần một cách tránh ruồi khác.', 'It needs some other way to avoid flies.')),
    g1('a2', 2, 2, 'Ngựa vằn uống nước mỗi ngày', 'Zebras drink every day', q('Con không sọc cũng phải uống.', 'An animal without stripes must drink too.')),
    g1('a3', 2, 2, 'Ngựa vằn chạy rất nhanh', 'Zebras run very fast', q('Ngựa một màu cũng chạy nhanh.', 'Plain horses are fast as well.')),
    g1('a4', 1, 1, 'Phơi nắng, thùng nước bọc da sọc nóng như thùng bọc da xám', 'In the sun, a barrel in striped hide gets as warm as one in grey hide', q('Ý “sọc để làm mát” mất điểm.', 'The “stripes cool you” idea loses ground.')),
    g1('a5', 1, 1, 'Sư tử vẫn hay bắt được ngựa vằn', 'Lions still catch zebras often', q('Ý “sọc làm sư tử hoa mắt” mất điểm.', 'The “stripes dazzle lions” idea loses ground.')),
    g1('a6', 0, 0, 'Vùng càng nhiều ruồi cắn, thú họ ngựa ở đó càng nhiều sọc', 'The more biting flies a region has, the stripier its wild horses are', q('Hai bản đồ gần như chồng lên nhau.', 'The two maps nearly overlap.'))
  ];
  var LOOKS = [q('Trốn', 'To hide'), q('Cảnh báo', 'To warn'), q('Tìm bạn đời', 'To court')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'look', w: w, opts: LOOKS, answer: answer, ask: q(vi, e), why: why }; }
  var COATS = [
    g2('b1', 2, 2, 'Con công trống xoè đuôi', 'A peacock fanning his tail', q('Con mái ngắm rồi mới chọn.', 'The hen looks first, then chooses.')),
    g2('b2', 0, 0, 'Bọ que giống hệt cành khô', 'A stick insect that looks like a dry twig', q('Chim lướt mắt qua mà không thấy.', 'Birds look straight past it.')),
    g2('b3', 0, 0, 'Thỏ tuyết trắng vào mùa đông', 'A snowshoe hare, white in winter', q('Lông trắng lẫn vào tuyết.', 'White fur melts into the snow.')),
    g2('b4', 1, 1, 'Ếch phi tiêu xanh chói, da có độc', 'A bright blue poison dart frog', q('Kẻ nào nếm một lần sẽ nhớ.', 'Whoever tastes one will remember.')),
    g2('b5', 1, 1, 'Ong vàng khoang đen', 'A wasp in yellow and black', q('Màu ấy nói rằng: tôi chích đó.', 'Those colours say: I sting.')),
    g2('b6', 2, 2, 'Chim trống mọc lông rực rỡ đúng mùa đẻ trứng', 'A male bird that grows bright feathers just for the nesting season', q('Hết mùa, lông lại xỉn đi.', 'After the season the feathers go dull again.'))
  ];
  var GAMES = [
    { id: 'clue', task: 'b12zb-t1', name: q('Chấm chứng cứ', 'Weigh the clue'), rule: q('Chứng cứ này nói gì về sọc ngựa vằn?', 'What does this clue say about zebra stripes?'), cases: THINGS },
    { id: 'look', task: 'b12zb-t2', name: q('Bộ áo để làm gì', 'What is the outfit for'), rule: q('Vẻ ngoài này giúp con vật làm gì?', 'What does this look help the animal do?'), cases: COATS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function hide(x, y, w, h) { var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff" stroke="' + INK + '" stroke-width="7"/>', i; for (i = 1; i < 5; i++) s += path('M' + (x + i * w / 5) + ',' + (y + 6) + ' V' + (y + h - 6), INK, 12); return s; }
  function fly(x, y) { return '<ellipse cx="' + (x - 13) + '" cy="' + (y - 12) + '" rx="13" ry="7" fill="#e2e8f0" stroke="' + INK + '" stroke-width="4"/><ellipse cx="' + (x + 13) + '" cy="' + (y - 12) + '" rx="13" ry="7" fill="#e2e8f0" stroke="' + INK + '" stroke-width="4"/><ellipse cx="' + x + '" cy="' + y + '" rx="10" ry="15" fill="' + INK + '"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'clue') {
      if (n === 0) return s + hide(60, 70, 150, 134) + fly(300, 110) + path('M276,130 Q240,150 262,180 Q290,206 340,190 M328,178 L342,190 L328,202', ORANGE, 8) + '</g>';
      if (n === 1) return s + hide(125, 70, 150, 134) + path('M100,50 L300,224', RED, 16) + '</g>';
      return s + hide(60, 70, 150, 134) + path('M250,120 H340 M250,156 H340', '#94a3b8', 14) + '</g>';
    }
    if (n === 0) return s + '<path d="M80,200 Q80,70 200,60 Q320,70 320,200 Z" fill="#86efac" stroke="' + INK + '" stroke-width="7"/><circle cx="176" cy="150" r="11" fill="' + INK + '"/><circle cx="224" cy="150" r="11" fill="' + INK + '"/></g>';
    if (n === 1) return s + '<path d="M200,46 L310,222 H90 Z" fill="#fde047" stroke="' + INK + '" stroke-width="9"/>' + path('M200,110 V166', INK, 16) + '<circle cx="200" cy="194" r="9" fill="' + INK + '"/></g>';
    return s + '<path d="M200,222 Q96,150 118,96 Q148,50 200,104 Q252,50 282,96 Q304,150 200,222 Z" fill="#f87171" stroke="' + INK + '" stroke-width="8"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-zebra-w', '.b12zb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12zb .wk-seg{flex-wrap:wrap}.b12zb .wk-seg button{min-height:46px;min-width:48px}.b12zb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12zb'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, COATS: COATS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-zebra/clue-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
