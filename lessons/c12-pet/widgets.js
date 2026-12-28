/* Widget for c12-pet: (1) what makes bottles easier to recycle; (2) what happens to the chains.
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
  /** bottle game: k = 0 easier, 1 same, 2 harder. chain game: w = 0 shorter, 1 same, 2 longer. */
  function found(c) { return c.game === 'bottle' ? c.k : c.w; }
  var ENDS = [q('Dễ tái chế hơn', 'Easier to recycle'), q('Không ảnh hưởng', 'No effect'), q('Khó tái chế hơn', 'Harder to recycle')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'bottle', k: k, opts: ENDS, answer: answer, ask: q(vi, e), why: why }; }
  var BOTTLES = [
    g1('a1', 0, 0, 'Tráng sạch rồi mới bỏ vào thùng', 'Rinsing before binning', q('Đỡ thức ăn thừa bám vào mẻ nhựa.', 'Less leftover food in the batch.')),
    g1('a2', 2, 2, 'Chai còn nửa chai dầu ăn', 'A bottle still half full of oil', q('Dầu lan ra dính cả bao.', 'The oil spreads through the whole sack.')),
    g1('a3', 2, 2, 'Lẫn vào vài ly nhựa PLA', 'A few PLA cups mixed in', q('PLA chảy ở nhiệt độ khác nên làm hỏng mẻ.', 'PLA melts at another heat and spoils the batch.')),
    g1('a4', 1, 1, 'Chai tròn hay chai vuông', 'Round bottles or square ones', q('Băm ra rồi thì hình nào cũng như nhau.', 'Once shredded, shape is gone.')),
    g1('a5', 1, 1, 'Chai mua thứ Hai hay thứ Ba', 'Bought on Monday or on Tuesday', q('Nhựa không biết xem lịch.', 'Plastic cannot read a calendar.')),
    g1('a6', 0, 0, 'Lột nhãn giấy, nhãn màu ra', 'Peeling off paper and coloured labels', q('Bớt một thứ phải tách sau này.', 'One thing fewer to separate later.'))
  ];
  var MEANS = [q('Mạch ngắn đi', 'Chains get shorter'), q('Mạch không đổi', 'Chains stay the same'), q('Mạch dài ra', 'Chains get longer')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'chain', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var CHAINS = [
    g2('b1', 2, 2, 'Cho các mắt xích rời phản ứng với nhau', 'Letting loose links react together', q('Chúng nối đuôi nhau thành mạch.', 'They join up into a chain.')),
    g2('b2', 0, 0, 'Enzyme cắt liên kết ester', 'An enzyme snips the ester bonds', q('Mỗi nhát cắt làm một mạch thành hai đoạn.', 'Each snip turns one chain into two.')),
    g2('b3', 0, 0, 'Phơi nắng gắt nhiều năm', 'Fierce sunshine for many years', q('Tia tử ngoại bẻ gãy mạch, nhựa giòn đi.', 'Ultraviolet breaks chains and plastic turns brittle.')),
    g2('b4', 1, 1, 'Dùng kéo cắt chai thành từng mảnh', 'Cutting the bottle up with scissors', q('Mảnh nhỏ thật, nhưng phân tử còn nhỏ hơn nhiều.', 'Small pieces, but molecules are far smaller still.')),
    g2('b5', 1, 1, 'Bóp bẹp chai', 'Squashing the bottle flat', q('Chỉ đổi hình dạng.', 'Just the shape changes.')),
    g2('b6', 2, 2, 'Hai đoạn mạch nối lại làm một', 'Two pieces of chain join into one', q('Đoạn mới bằng cả hai cộng lại.', 'The new piece is both put together.'))
  ];
  var GAMES = [
    { id: 'bottle', task: 'c12pt-t1', name: q('Chai này dễ hay khó', 'Easy or hard bottle'), rule: q('Gom chai PET để tái chế. Chuyện này thì sao?', 'Collecting PET bottles for recycling. What about this?'), cases: BOTTLES },
    { id: 'chain', task: 'c12pt-t2', name: q('Mạch dài hay ngắn', 'Longer or shorter chains'), rule: q('Mạch phân tử PET sẽ ra sao?', 'What happens to the PET chains?'), cases: CHAINS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#ecfdf5"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'bottle') {
      s += '<path d="M178,52 H222 V74 Q250,88 250,112 V206 Q250,220 236,220 H164 Q150,220 150,206 V112 Q150,88 178,74 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="8"/>';
      if (n === 0) return s + path('M172,156 L194,178 L230,126', GREEN, 14) + '</g>';
      if (n === 1) return s + path('M174,154 H226', '#64748b', 14) + '</g>';
      return s + path('M176,132 L224,180 M224,132 L176,180', RED, 14) + '</g>';
    }
    if (n === 0) return s + path('M84,137 H178 M222,137 H316 M184,98 L216,176', RED, 18) + '</g>';
    if (n === 1) return s + path('M126,137 H274', '#94a3b8', 24) + '</g>';
    return s + path('M84,137 H316 M116,105 L84,137 L116,169 M284,105 L316,137 L284,169', BLUE, 18) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-pet-w', '.c12pt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12pt .wk-seg{flex-wrap:wrap}.c12pt .wk-seg button{min-height:46px;min-width:48px}.c12pt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12pt'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, BOTTLES: BOTTLES, CHAINS: CHAINS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-pet/link-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
