/* Widget for c12-nitinol: (1) does a bent thing return; (2) how the rows of atoms stand.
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
  /** bend game: k = 0 returns when warmed, 1 springs back at once, 2 stays bent. atom game: w = 0 leaning rows, 1 square rows, 2 slipped rows. */
  function found(c) { return c.game === 'bend' ? c.k : c.w; }
  var BENDS = [q('Ấm lên mới về', 'Returns when warmed'), q('Buông ra là về', 'Springs back at once'), q('Không về', 'Stays bent')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'bend', k: k, opts: BENDS, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Dây nitinol làm ảo thuật, bị vò lúc nguội', 'A magician’s nitinol wire, crumpled while cool', q('Người diễn giấu nước nóng trong ly.', 'The performer hides hot water in the glass.')),
    g1('a2', 2, 2, 'Lon nhôm bị bóp méo', 'A squashed aluminium can', q('Nguyên tử nhôm đã trượt sang chỗ mới.', 'The aluminium atoms have slipped to new places.')),
    g1('a3', 2, 2, 'Muỗng inox bị bẻ gập đôi', 'A steel spoon folded in half', q('Bẻ quá tay thì thép thường cũng cong luôn.', 'Bent too far, ordinary steel stays bent.')),
    g1('a4', 1, 1, 'Lò xo bút bi ấn nhẹ', 'A pen spring pressed gently', q('Thép còn trong giới hạn đàn hồi.', 'The steel is still within its elastic limit.')),
    g1('a5', 1, 1, 'Gọng kính nitinol bị xoắn', 'Twisted nitinol glasses', q('Loại này đã quá ấm ngay ở nhiệt độ phòng.', 'This type is already warm enough at room temperature.')),
    g1('a6', 0, 0, 'Đinh kẹp xương nitinol, banh ra lúc lạnh', 'A nitinol bone staple, opened while cold', q('Trong người ấm, nó khép lại và ép hai mảnh xương.', 'In the warm body it closes and presses the bone together.'))
  ];
  var ROWS = [q('Hàng nằm nghiêng', 'Rows leaning'), q('Hàng đứng vuông', 'Rows standing square'), q('Hàng đã trượt đi', 'Rows slipped along')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'atom', w: w, opts: ROWS, answer: answer, ask: q(vi, e), why: why }; }
  var INSIDE = [
    g2('b1', 2, 2, 'Dây đồng bị bẻ cong hẳn', 'A copper wire bent for good', q('Mỗi nguyên tử đã có hàng xóm mới.', 'Every atom there has new neighbours.')),
    g2('b2', 0, 0, 'Dây nitinol ảo thuật để nguội, chưa ai bẻ', 'A cool magic nitinol wire nobody has bent', q('Nghiêng qua nghiêng lại xen kẽ nên nhìn vẫn thẳng.', 'They lean left and right by turns, so it still looks straight.')),
    g2('b3', 0, 0, 'Sợi dây ấy vừa bị vò lúc nguội', 'That wire just after being crumpled cold', q('Các hàng cùng ngả về một phía.', 'The rows now all lean one way.')),
    g2('b4', 1, 1, 'Sợi dây ấy đang nằm trong nước nóng', 'That wire lying in hot water', q('Nóng thì kiểu vuông bền hơn.', 'Hot, the square pattern is the more stable.')),
    g2('b5', 1, 1, 'Gọng kính nitinol nằm yên trên bàn', 'Nitinol glasses resting on a table', q('Công thức khác nên ở nhiệt độ phòng đã vuông.', 'With another recipe they are square at room temperature.')),
    g2('b6', 2, 2, 'Tấm thép bị cán mỏng', 'A steel sheet rolled thin', q('Cán là bắt các lớp trượt lên nhau.', 'Rolling makes layers slide over each other.'))
  ];
  var GAMES = [
    { id: 'bend', task: 'c12nt-t1', name: q('Có về không', 'Does it come back'), rule: q('Vật này có về dáng cũ không?', 'Does it get its old shape back?'), cases: THINGS },
    { id: 'atom', task: 'c12nt-t2', name: q('Soi hàng nguyên tử', 'Look at the rows'), rule: q('Bên trong, các hàng nguyên tử đang ra sao?', 'How do the rows of atoms stand inside?'), cases: INSIDE }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function atoms(slip) {
    var s = '', i, j;
    for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) s += '<circle cx="' + (125 + j * 50 + slip[i]) + '" cy="' + (62 + i * 50) + '" r="19" fill="' + ((i + j) % 2 ? '#93c5fd' : '#fca5a5') + '" stroke="' + INK + '" stroke-width="5"/>';
    return s;
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f8fafc"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'bend') {
      if (n === 0) return s + path('M50,110 Q80,40 110,110 Q140,180 160,100', '#94a3b8', 12) + path('M186,137 H214 M204,125 L216,137 L204,149', INK, 7) + path('M244,110 H360', BLUE, 12) + path('M264,216 Q252,196 264,180 Q276,164 264,148 M302,216 Q290,196 302,180 Q314,164 302,148 M340,216 Q328,196 340,180 Q352,164 340,148', ORANGE, 8) + '</g>';
      if (n === 1) return s + path('M50,150 Q105,50 160,150', '#94a3b8', 12) + path('M186,137 H214 M204,125 L216,137 L204,149', INK, 7) + path('M244,137 H360', BLUE, 12) + '</g>';
      return s + path('M60,190 H190 L270,70 H340', '#94a3b8', 14) + '</g>';
    }
    if (n === 0) return s + atoms([18, 6, -6, -18]) + '</g>';
    if (n === 1) return s + atoms([0, 0, 0, 0]) + '</g>';
    return s + atoms([50, 50, 0, 0]) + path('M80,137 H340', RED, 6) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-nitinol-w', '.c12nt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12nt .wk-seg{flex-wrap:wrap}.c12nt .wk-seg button{min-height:46px;min-width:48px}.c12nt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12nt'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, INSIDE: INSIDE, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-nitinol/bend-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
