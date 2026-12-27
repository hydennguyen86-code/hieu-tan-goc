/* Widget for c10-entropy: (1) whether gas particles grow in number; (2) whether heat and entropy push the same way.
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
  /** spread game: gas particles before and after: 0 more, 1 fewer, 2 same. run game: heat given out (out) and more spread (more): both help 0, both hinder 1, they pull apart 2. */
  function spread(c) { return c.b > c.a ? 0 : c.b < c.a ? 1 : 2; }
  function run(c) { return c.out && c.more ? 0 : !c.out && !c.more ? 1 : 2; }
  function found(c) { return c.game === 'spread' ? spread(c) : run(c); }
  var SP = [q('Bừa thêm nhiều', 'Much more jumbled'), q('Gọn lại', 'Tidier'), q('Gần như cũ', 'About the same')];
  function s1(id, eq, a, b, answer, v, e, why) { return { id: id, game: 'spread', eq: eq, a: a, b: b, opts: SP, answer: answer, ask: q(v, e), why: why }; }
  var SPREADS = [
    s1('a1', 'CaCO₃ → CaO + CO₂', 0, 1, 0, 'Đá vôi rắn vỡ ra, có khí bay lên.', 'Solid limestone splits and gives off gas.', q('Từ không có khí thành có khí.', 'From no gas to some gas.')),
    s1('a2', 'H₂ + Cl₂ → 2HCl', 2, 2, 2, 'Hai phần khí thành hai phần khí.', 'Two parts of gas become two parts of gas.', q('Số hạt khí không đổi.', 'The gas count does not change.')),
    s1('a3', 'C + O₂ → CO₂', 1, 1, 2, 'Than rắn cháy hết trong oxygen.', 'Solid charcoal burns away in oxygen.', q('Than là chất rắn, không tính. Khí vẫn một phần.', 'Charcoal is solid, so skip it. Gas stays at one part.')),
    s1('a4', 'N₂ + 3H₂ → 2NH₃', 4, 2, 1, 'Làm ammonia để sản xuất phân bón.', 'Making ammonia for fertiliser.', q('Bốn phần khí gom lại còn hai.', 'Four parts of gas shrink to two.')),
    s1('a5', '2CO + O₂ → 2CO₂', 3, 2, 1, 'Khí CO cháy với ngọn lửa xanh.', 'Carbon monoxide burns with a blue flame.', q('Ba phần khí còn hai.', 'Three parts of gas become two.')),
    s1('a6', '2H₂O₂ → 2H₂O + O₂', 0, 1, 0, 'Oxy già sủi bọt.', 'Hydrogen peroxide fizzes.', q('Bọt chính là khí mới sinh ra.', 'The bubbles are newly made gas.'))
  ];
  var RN = [q('Luôn tự chạy', 'Always runs'), q('Không tự chạy', 'Never runs by itself'), q('Tuỳ nóng lạnh', 'Depends on heat')];
  function r2(id, out, more, answer, v, e, why) { return { id: id, game: 'run', out: out, more: more, opts: RN, answer: answer, ask: q(v, e), why: why }; }
  var RUNS = [
    r2('b1', false, true, 2, 'Nước đá tan thành nước.', 'Ice melts into water.', q('Trên 0 °C thì tan, dưới 0 °C thì không.', 'Above 0 °C it melts, below 0 °C it does not.')),
    r2('b2', true, true, 0, 'Oxy già phân huỷ thành nước và khí oxygen.', 'Hydrogen peroxide breaks into water and oxygen.', q('Vì vậy chai oxy già để lâu cứ yếu dần.', 'That is why an old bottle slowly grows weak.')),
    r2('b3', true, true, 0, 'Đường glucose bị đốt trong cơ thể.', 'Glucose is burnt in the body.', q('Hai lực cùng chiều. Con sống nhờ phản ứng này.', 'Both push the same way. You live on this one.')),
    r2('b4', false, false, 1, 'Khí oxygen tự thành ozone, không có tia nào chiếu vào.', 'Oxygen turning into ozone with no rays at all.', q('Phải có tia lửa điện hay tia tử ngoại đẩy.', 'It needs sparks or ultraviolet light to push it.')),
    r2('b5', false, false, 1, 'CO₂ và nước tự ghép thành đường, không có nắng.', 'CO₂ and water joining into sugar with no sun.', q('Lá cây làm được là nhờ nắng trả công.', 'Leaves manage it because sunlight pays.')),
    r2('b6', true, false, 2, 'Hơi nước đọng thành giọt trên kính.', 'Steam gathers into drops on glass.', q('Kính lạnh thì đọng, kính nóng thì không.', 'Cold glass gathers drops, hot glass does not.'))
  ];
  var GAMES = [
    { id: 'spread', task: 'c10en-t1', name: q('Bừa thêm hay gọn lại', 'Jumbled or tidier'), rule: q('Đếm số phần khí ở hai bên mũi tên. Nhiều khí hơn là bừa hơn.', 'Count parts of gas on each side of the arrow. More gas is more jumbled.'), cases: SPREADS },
    { id: 'run', task: 'c10en-t2', name: q('Có tự chạy không', 'Does it run by itself'), rule: q('Có hai lực đẩy: toả nhiệt và bừa thêm. Xem chúng cùng chiều hay kéo ngược nhau.', 'Two pushes: giving out heat, and getting jumbled. Do they agree or pull apart?'), cases: RUNS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  var SPOT = [[-34, -22], [30, 20], [28, -26], [-28, 26]];
  function box(x, y, n) {
    var s = '<rect x="' + (x - 62) + '" y="' + (y - 46) + '" width="124" height="92" rx="10" fill="#fff" stroke="' + INK + '" stroke-width="4"/>';
    for (var i = 0; i < n; i++) s += '<circle cx="' + (x + SPOT[i][0]) + '" cy="' + (y + SPOT[i][1]) + '" r="12" fill="#7dd3fc" stroke="' + INK + '" stroke-width="3"/>';
    return s;
  }
  function flame(x, y) { return '<path d="M' + x + ',' + (y - 30) + ' Q' + (x + 26) + ',' + y + ' ' + (x + 14) + ',' + (y + 22) + ' Q' + x + ',' + (y + 34) + ' ' + (x - 14) + ',' + (y + 22) + ' Q' + (x - 26) + ',' + y + ' ' + x + ',' + (y - 30) + ' Z" fill="#fb923c" stroke="' + INK + '" stroke-width="4"/>'; }
  function grains(x, y, wide) { return [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]].map(function (d) { var k = wide ? 28 : 13; return '<circle cx="' + (x + d[0] * k) + '" cy="' + (y + d[1] * k) + '" r="8" fill="#7dd3fc" stroke="' + INK + '" stroke-width="3"/>'; }).join(''); }
  function push(x, y, good) { return good ? path('M' + (x - 34) + ',' + y + ' H' + (x + 34) + ' M' + (x + 18) + ',' + (y - 14) + ' L' + (x + 34) + ',' + y + ' L' + (x + 18) + ',' + (y + 14), GREEN, 8) : path('M' + (x + 34) + ',' + y + ' H' + (x - 34) + ' M' + (x - 18) + ',' + (y - 14) + ' L' + (x - 34) + ',' + y + ' L' + (x - 18) + ',' + (y + 14), RED, 8); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'spread') {
      s += big(200, 46, c.eq, INK, 26);
      if (!done) return s + big(200, 190, '?', RED, 90);
      s += '<g class="found" data-n="' + n + '">' + box(92, 130, c.a) + box(308, 130, c.b) + path('M176,130 H222 M210,118 L224,130 L210,142', INK, 6);
      if (n === 0) s += path('M200,254 V206 M184,222 L200,204 L216,222', GREEN, 8);
      else if (n === 1) s += path('M200,204 V252 M184,236 L200,254 L216,236', RED, 8);
      else s += path('M176,220 H224 M176,240 H224', '#64748b', 8);
      return s + '</g>';
    }
    s += flame(100, 66) + (c.out ? path('M136,66 H172 M160,54 L174,66 L160,78', INK, 6) : path('M174,66 H138 M150,54 L136,66 L150,78', INK, 6)) + path('M200,24 V112', '#94a3b8', 3) + grains(292, 68, c.more);
    if (!done) return s + big(200, 226, '?', RED, 90);
    s += '<g class="found" data-n="' + n + '">' + push(100, 150, c.out) + push(292, 150, c.more);
    if (n === 0) s += path('M170,222 L192,244 L232,196', GREEN, 10);
    else if (n === 1) s += path('M176,198 L224,246 M224,198 L176,246', RED, 10);
    else s += '<rect x="191" y="184" width="18" height="50" rx="9" fill="#fff" stroke="' + INK + '" stroke-width="4"/><circle cx="200" cy="242" r="15" fill="' + RED + '" stroke="' + INK + '" stroke-width="4"/>' + path('M200,236 V208', RED, 7);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c10-entropy-w', '.c10en .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c10en .wk-seg{flex-wrap:wrap}.c10en .wk-seg button{min-height:46px;min-width:48px}.c10en .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c10en'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SPREADS: SPREADS, RUNS: RUNS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c10-entropy/spread-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
