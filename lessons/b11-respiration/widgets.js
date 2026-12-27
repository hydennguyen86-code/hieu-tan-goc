/* Widget for b11-respiration: (1) how to store or wake a living harvest; (2) aerobic, fermenting or no respiration.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|ATP|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** What is wanted: dry sleep, cool rest, or air to breathe. */
  function found(c) {
    if (c.game === 'keep') return c.air ? 2 : c.seed ? 0 : 1;
    return !c.alive ? 2 : c.o2 ? 0 : 1;
  }
  var KEEP = [q('Phơi thật khô', 'Dry it well'), q('Để mát, giữ ẩm', 'Keep cool and moist'), q('Cho thoáng khí', 'Give it air')];
  function keep(id, seed, air, answer, ask, why) { return { id: id, game: 'keep', seed: seed, air: air, opts: KEEP, answer: answer, ask: ask, why: why }; }
  var KEEPS = [
    keep('a1', 1, 0, 0, q('Thóc vừa gặt, muốn cất ăn cả năm. Làm gì?', 'Freshly cut rice grain must last all year. What do you do?'), q('Ít nước thì enzyme gần như nằm im.', 'With little water the enzymes almost stop.')),
    keep('a2', 1, 1, 2, q('Thóc giống đang ủ nảy mầm, giữa đống nóng ran. Làm gì?', 'Seed rice is sprouting in a heap and the middle is hot. What do you do?'), q('Đảo đống ủ để mầm có oxygen và bớt nóng.', 'Turn the heap so sprouts get oxygen and cool down.')),
    keep('a3', 0, 1, 2, q('Đất quanh gốc cam bị xe nén chặt, cây còi. Làm gì?', 'Soil round an orange tree is packed hard and the tree is weak. What do you do?'), q('Xới đất, rễ lại có oxygen để hô hấp.', 'Loosen the soil so roots have oxygen to respire.')),
    keep('a4', 0, 0, 1, q('Rau cải mới hái, mai mới ăn. Làm gì?', 'Freshly picked greens for tomorrow. What do you do?'), q('Lạnh làm hô hấp chậm; ẩm giữ lá khỏi héo.', 'Cold slows respiration; moisture keeps leaves crisp.')),
    keep('a5', 0, 0, 1, q('Vải thiều chín chở đi xa ba ngày. Làm gì?', 'Ripe lychees travel for three days. What do you do?'), q('Xe lạnh giúp quả tiêu ít đường, giữ vị ngọt.', 'A cold truck saves the sugar, so they stay sweet.')),
    keep('a6', 1, 0, 0, q('Đậu xanh để dành làm giống vụ sau. Làm gì?', 'Mung beans kept as seed for next season. What do you do?'), q('Hạt vẫn sống nhưng ngủ, tiêu rất ít kho của mình.', 'The seeds live but sleep, barely touching their store.'))
  ];
  var WAY = [q('Có oxygen, nhiều ATP', 'With oxygen, much ATP'), q('Lên men, ít ATP', 'Fermenting, little ATP'), q('Không hô hấp', 'No respiration')];
  function way(id, alive, o2, answer, ask, why) { return { id: id, game: 'way', alive: alive, o2: o2, opts: WAY, answer: answer, ask: ask, why: why }; }
  var WAYS = [
    way('b1', 0, 1, 2, q('Hạt đậu phộng đã rang chín. Bên trong đang có gì?', 'Peanuts roasted through. What goes on inside?'), q('Nhiệt đã phá enzyme. Hạt không nảy mầm được nữa.', 'Heat destroyed the enzymes. They can never sprout.')),
    way('b2', 1, 1, 0, q('Lá bàng xanh giữa trưa nắng. Trong ti thể đang có gì?', 'A green leaf in noon sun. What goes on in its mitochondria?'), q('Đang quang hợp thì lá vẫn hô hấp. Hai việc ở hai bào quan.', 'It respires even while photosynthesising, in separate organelles.')),
    way('b3', 1, 1, 0, q('Rễ lạc trong đất tơi xốp. Đang có gì?', 'Peanut roots in loose soil. What goes on?'), q('Khe đất chứa không khí, rễ lấy oxygen từ đó.', 'Gaps in the soil hold air, and roots take oxygen from it.')),
    way('b4', 1, 0, 1, q('Hạt ngâm chìm nhiều ngày, có mùi rượu. Đang có gì?', 'Seeds drowned for days smell of alcohol. What goes on?'), q('Mùi ấy là ethanol. Để lâu, mầm chết.', 'That smell is ethanol. Left longer, the sprouts die.')),
    way('b5', 1, 0, 1, q('Rễ ngô trong ruộng ngập nước ba ngày. Đang có gì?', 'Maize roots in a field flooded for three days. What goes on?'), q('Lúa chịu ngập tốt hơn nhờ thân có ống dẫn khí xuống rễ.', 'Rice copes better: its stems pipe air down to the roots.')),
    way('b6', 0, 1, 2, q('Mặt bàn bằng gỗ khô. Bên trong đang có gì?', 'A table top of dry wood. What goes on inside?'), q('Tế bào gỗ đã chết từ lâu, chỉ còn vách.', 'The wood cells died long ago, leaving only walls.'))
  ];
  var GAMES = [
    { id: 'keep', task: 'b11rs-t1', name: q('Cất hay đánh thức', 'Store or wake'), rule: q('Hỏi: muốn nó ngủ khô, nghỉ mát, hay đang cần thở?', 'Ask: should it sleep dry, rest cool, or does it need to breathe?'), cases: KEEPS },
    { id: 'way', task: 'b11rs-t2', name: q('Trong đó có gì', 'What goes on inside'), rule: q('Hỏi: còn sống không? Có oxygen không?', 'Ask: is it alive? Does it have oxygen?'), cases: WAYS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function sun(x, y) { return path('M' + (x - 50) + ',' + y + ' H' + (x + 50) + ' M' + x + ',' + (y - 50) + ' V' + (y + 50) + ' M' + (x - 35) + ',' + (y - 35) + ' L' + (x + 35) + ',' + (y + 35) + ' M' + (x - 35) + ',' + (y + 35) + ' L' + (x + 35) + ',' + (y - 35), '#f59e0b', 6) + dot(x, y, 28, '#fde047'); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    var seed = c.game === 'keep' ? c.seed : !c.alive;
    s += seed ? '<ellipse cx="96" cy="136" rx="60" ry="38" fill="#d6a76a" stroke="' + INK + '" stroke-width="5"/>' + path('M56,136 H136', '#92400e', 5) : '<path d="M30,136 Q96,60 162,136 Q96,212 30,136 Z" fill="#22c55e" stroke="' + INK + '" stroke-width="5"/>' + path('M46,136 H146', '#15803d', 6);
    s += path('M178,136 H220 M206,124 L220,136 L206,148', INK, 6);
    if (!done) return s + big(306, 158, '?', RED, 64);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'keep') return s + (n === 0 ? sun(306, 136) : n === 1 ? path('M306,86 V186 M263,111 L349,161 M263,161 L349,111 M290,96 L306,110 L322,96 M290,176 L306,162 L322,176', BLUE, 7) : big(306, 154, 'O₂', GREEN, 56)) + '</g>';
    return s + (n === 2 ? path('M270,100 L342,172 M342,100 L270,172', RED, 10) : big(306, 146, 'ATP', n ? '#a16207' : GREEN, n ? 30 : 56) + (n ? big(306, 196, '+ CO₂', INK, 30) : big(306, 204, '+ CO₂', INK, 32))) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-respiration-w', '.b11rs .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11rs .wk-seg{flex-wrap:wrap}.b11rs .wk-seg button{min-height:46px;min-width:48px}.b11rs .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11rs'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, KEEPS: KEEPS, WAYS: WAYS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-respiration/store-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
