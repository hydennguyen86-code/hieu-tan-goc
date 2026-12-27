/* Widget for b12-popecology: (1) births and arrivals against deaths and leavers; (2) clumped, even or random spacing.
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
  /** flow game: births + arrivals against deaths + leavers. spread game: clumped, even or random, set by what the living things do. */
  function flow(c) { var d = c.b + c.i - c.d - c.e; return d > 0 ? 0 : d < 0 ? 2 : 1; }
  function spread(c) { return c.gather ? 0 : c.guard ? 1 : 2; }
  function found(c) { return c.game === 'flow' ? flow(c) : spread(c); }
  var FT = [q('Đông lên', 'It grows'), q('Đứng yên', 'It stays level'), q('Vắng đi', 'It shrinks')];
  function f(id, v, e, b, d, i, x, answer, why) { return { id: id, game: 'flow', b: b, d: d, i: i, e: x, opts: FT, answer: answer, ask: q(v + ': sinh ' + b + ', chết ' + d + ', đến ' + i + ', đi ' + x + '. Đàn ra sao?', e + ': ' + b + ' born, ' + d + ' die, ' + i + ' arrive, ' + x + ' leave. What of the group?'), why: why }; }
  var FLOWS = [
    f('a1', 'Khỉ trong rừng', 'Forest monkeys', 40, 25, 5, 10, 0, q('Thêm 45, bớt 35.', '45 added, 35 lost.')),
    f('a2', 'Cò ở vườn chim', 'Egrets in a bird garden', 30, 28, 2, 12, 2, q('Thêm 32, bớt 40.', '32 added, 40 lost.')),
    f('a3', 'Ếch trong đầm', 'Frogs in a marsh', 12, 35, 15, 4, 2, q('Thêm 27, bớt 39.', '27 added, 39 lost.')),
    f('a4', 'Nai trên đồi', 'Deer on a hill', 20, 14, 6, 12, 1, q('Thêm 26, bớt 26.', '26 added, 26 lost.')),
    f('a5', 'Vịt trời bên hồ', 'Wild ducks by a lake', 17, 32, 22, 7, 1, q('Thêm 39, bớt 39.', '39 added, 39 lost.')),
    f('a6', 'Sóc trong công viên', 'Squirrels in a park', 9, 12, 16, 5, 0, q('Thêm 25, bớt 17.', '25 added, 17 lost.'))
  ];
  var ST = [q('Tụ từng đám', 'In clumps'), q('Cách đều nhau', 'Evenly spaced'), q('Lung tung', 'Here and there')];
  function p(id, gather, guard, v, e, answer, why) { return { id: id, game: 'spread', gather: gather, guard: guard, opts: ST, answer: answer, ask: q(v, e), why: why }; }
  var SPREADS = [
    p('b1', false, false, 'Hạt cỏ bay theo gió, rơi xuống bãi đất chỗ nào cũng như nhau. Cỏ mọc ra sao?', 'Grass seed drifts on the wind onto ground that is the same all over. How does it grow?', 2, q('Gió thả hạt chỗ nào thì mọc chỗ ấy.', 'It grows wherever the wind drops it.')),
    p('b2', true, false, 'Trâu rừng gặp thú dữ thì đứng quây vào nhau. Ta thấy chúng ở thế nào?', 'Wild buffalo stand together against hunters. How are they spread?', 0, q('Ở gần nhau để cùng chống thú dữ.', 'They stay close for defence.')),
    p('b3', true, false, 'Giun chỉ thích chỗ đất ẩm, vườn chỉ ẩm vài chỗ. Giun ở thế nào?', 'Worms like damp soil, and just a few spots are damp. How are they spread?', 0, q('Chỗ nào ẩm thì đông giun.', 'They crowd the damp spots.')),
    p('b4', false, true, 'Mỗi con cá đực giữ một khoảng đáy hồ, con khác vào là đuổi. Tổ cá nằm ra sao?', 'Each male fish guards a patch of lake bed and chases others off. How do the nests lie?', 1, q('Ai cũng giữ chỗ nên cách nhau một khoảng.', 'All hold ground, so gaps are alike.')),
    p('b5', false, true, 'Cây thông non mọc dày, tranh nhau nắng, cây yếu chết dần. Cây còn lại đứng ra sao?', 'Young pines crowd and fight for sun; weak ones die. How do the rest stand?', 1, q('Cây sát nhau đã chết bớt.', 'Those too close have died.')),
    p('b6', false, false, 'Sò nằm rải trên bãi bùn chỗ nào cũng giống nhau, chẳng tranh nhau gì. Chúng nằm thế nào?', 'Clams lie in mud that is alike all over and compete for nothing. How are they spread?', 2, q('Không rủ nhau, cũng không đuổi nhau.', 'They neither gather nor chase.'))
  ];
  var GAMES = [
    { id: 'flow', task: 'b12pe-t1', name: q('Đếm đàn', 'Count the group'), rule: q('Cộng sinh với đến. Cộng chết với đi. Bên nào nhiều hơn?', 'Add births and arrivals. Add deaths and leavers. Which is more?'), cases: FLOWS },
    { id: 'spread', task: 'b12pe-t2', name: q('Ở chỗ nào', 'Where they stay'), rule: q('Chúng rủ nhau lại, đuổi nhau ra, hay chẳng quan tâm đến nhau?', 'Do they gather, push each other away, or ignore each other?'), cases: SPREADS }
  ];
  var NEED = 4;
  var DOTS = [
    [[90, 78], [112, 70], [104, 94], [128, 90], [286, 104], [306, 92], [308, 116], [328, 104], [170, 196], [192, 188], [190, 210], [212, 200]],
    [[80, 70], [160, 70], [240, 70], [320, 70], [80, 136], [160, 136], [240, 136], [320, 136], [80, 202], [160, 202], [240, 202], [320, 202]],
    [[72, 92], [118, 60], [134, 150], [92, 206], [186, 104], [204, 214], [222, 72], [262, 160], [250, 118], [322, 66], [334, 138], [300, 212]]
  ];

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function bar(x, y, h, c) { return '<rect x="' + x + '" y="' + y + '" width="76" height="' + h + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), K = 3.4;
    if (c.game === 'spread') {
      s += '<rect x="40" y="34" width="320" height="206" rx="14" fill="#dcfce7" stroke="' + INK + '" stroke-width="4"/>';
      if (!done) return s + big(200, 162, '?', RED, 76);
      return s + '<g class="found" data-n="' + n + '">' + DOTS[n].map(function (p) { return dot(p[0], p[1], 10, '#fb923c'); }).join('') + '</g>';
    }
    s += path('M50,220 H350', INK, 5) + path('M112,250 V230 M102,240 H122 M278,240 H298', INK, 6);
    if (!done) return s + big(200, 150, '?', RED, 84);
    return s + '<g class="found" data-n="' + n + '">' + bar(74, 218 - c.b * K, c.b * K, '#4ade80') + bar(74, 218 - (c.b + c.i) * K, c.i * K, '#bbf7d0') + bar(250, 218 - c.d * K, c.d * K, '#f87171') + bar(250, 218 - (c.d + c.e) * K, c.e * K, '#fecaca') + big(200, 160, n === 0 ? '>' : n === 1 ? '=' : '<', INK, 54) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-popecology-w', '.b12pe .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12pe .wk-seg{flex-wrap:wrap}.b12pe .wk-seg button{min-height:46px;min-width:48px}.b12pe .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12pe'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, FLOWS: FLOWS, SPREADS: SPREADS, flow: flow, spread: spread, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-popecology/group-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
