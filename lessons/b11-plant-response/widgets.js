/* Widget for b11-plant-response: (1) tropism, growth movement or water movement; (2) unequal growth bends the plant.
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
  /** aimed: movement follows the side of the cue. grows: cells lengthen. near, far: growth on each side of the stem. */
  function found(c) {
    if (c.game === 'kind') return c.aimed ? 0 : c.grows ? 1 : 2;
    return c.far > c.near ? 0 : c.far < c.near ? 2 : 1;
  }
  var KIND = [q('Hướng động', 'Tropism'), q('Ứng động do lớn lên', 'Growth movement'), q('Ứng động do nước', 'Water movement')];
  function kind(id, aimed, grows, answer, ask, why) { return { id: id, game: 'kind', aimed: aimed, grows: grows, opts: KIND, answer: answer, ask: ask, why: why }; }
  var KINDS = [
    kind('a1', 1, 1, 0, q('Mầm đậu bên cửa sổ cong cả thân ra phía sáng. Kiểu nào?', 'A bean seedling by the window curves its stem towards the light. Which kind?'), q('Đổi phía chiếu sáng thì thân cong sang phía mới.', 'Move the light and the stem bends to the new side.')),
    kind('a2', 0, 0, 2, q('Chạm vào lá trinh nữ, lá cụp trong một giây. Kiểu nào?', 'Touch a mimosa leaf and it folds within a second. Which kind?'), q('Chạm từ phía nào lá cũng cụp như nhau.', 'Touched from any side, it folds the same way.')),
    kind('a3', 0, 0, 2, q('Khí khổng đóng lại lúc trưa nắng gắt. Kiểu nào?', 'Leaf pores shut in fierce noon sun. Which kind?'), q('Tế bào hạt đậu mất nước, mềm ra và khép lại.', 'Guard cells lose water, go soft and close.')),
    kind('a4', 0, 1, 1, q('Hoa tulip đem vào phòng ấm thì cánh nở ra. Kiểu nào?', 'Tulips brought into a warm room open their petals. Which kind?'), q('Mặt trong cánh hoa dài nhanh hơn mặt ngoài.', 'The inner face of the petal lengthens faster.')),
    kind('a5', 0, 1, 1, q('Hoa mười giờ nở khi nắng lên, dù nắng từ phía nào. Kiểu nào?', 'Moss roses open when the sun is up, whichever side it shines from. Which kind?'), q('Ánh sáng chỉ báo giờ, không chỉ hướng.', 'The light tells the time, not the direction.')),
    kind('a6', 1, 1, 0, q('Tua bầu chạm cọc tre rồi quấn quanh đúng cây cọc ấy. Kiểu nào?', 'A gourd tendril touches a bamboo pole and coils around that very pole. Which kind?'), q('Phía chạm quyết định chiều cong.', 'The touched side decides which way it curls.'))
  ];
  var BEND = [q('Uốn lại gần', 'Bends towards it'), q('Mọc thẳng', 'Grows straight'), q('Uốn ra xa', 'Bends away')];
  function bend(id, near, far, answer, ask, why) { return { id: id, game: 'bend', near: near, far: far, opts: BEND, answer: answer, ask: ask, why: why }; }
  var BENDS = [
    bend('b1', 4, 2, 2, q('Đèn chiếu một bên rễ mầm cải. Phía sáng dài nhanh hơn. Rễ mọc thế nào?', 'A lamp lights one side of a mustard root. The lit side lengthens faster. How does the root grow?'), q('Rễ tránh sáng, nhờ đó chui vào đất.', 'Roots avoid light, which leads them into soil.')),
    bend('b2', 2, 4, 0, q('Đèn chiếu một bên ngọn lúa non. Phía tối dài nhanh hơn. Ngọn mọc thế nào?', 'A lamp lights one side of a rice shoot. The dark side lengthens faster. How does the shoot grow?'), q('Auxin dồn sang phía tối làm phía ấy dài ra.', 'Auxin gathers on the dark side and lengthens it.')),
    bend('b3', 1, 4, 0, q('Tua dưa leo chạm dây. Phía không chạm dài nhanh gấp bốn. Tua mọc thế nào?', 'A cucumber tendril touches a string. The untouched side lengthens four times faster. How does it grow?'), q('Cong mãi thì thành vòng quấn.', 'Keep bending and it becomes a coil.')),
    bend('b4', 3, 3, 1, q('Mầm đậu trong phòng tối hẳn, dựng đứng. Hai phía dài đều nhau. Mầm mọc thế nào?', 'A bean stands upright in full darkness. Both sides lengthen equally. How does it grow?'), q('Nó vươn rất dài và trắng nhợt để tìm sáng.', 'It stretches long and pale, searching for light.')),
    bend('b5', 3, 3, 1, q('Chậu cây xoay chậm và đều trước cửa sổ. Hai phía dài đều nhau. Thân mọc thế nào?', 'A pot turns slowly and steadily by a window. Both sides lengthen equally. How does the stem grow?'), q('Không phía nào tối lâu hơn phía nào.', 'No side stays dark longer than the other.')),
    bend('b6', 4, 1, 2, q('Một bên rễ gặp muối đậm. Phía có muối dài nhanh hơn. Rễ mọc thế nào?', 'One side of a root meets strong salt. The salty side lengthens faster. How does the root grow?'), q('Rễ né được chỗ mặn mà không cần nhìn.', 'The root avoids the salty spot without seeing.'))
  ];
  BENDS[0].root = BENDS[5].root = 1;
  var GAMES = [
    { id: 'kind', task: 'b11pr-t1', name: q('Kiểu cử động', 'Kind of movement'), rule: q('Hỏi: cây có theo phía của kích thích không? Tế bào dài ra, hay chỉ mất nước?', 'Ask: does it follow the side of the cue? Do cells lengthen, or just lose water?'), cases: KINDS },
    { id: 'bend', task: 'b11pr-t2', name: q('Uốn phía nào', 'Which way it bends'), rule: q('Bên nào dài nhanh hơn thì đẩy cây cong sang bên kia.', 'The side that lengthens faster pushes the plant over to the other side.'), cases: BENDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), d;
    if (c.game === 'kind') {
      if (!done) return s + big(200, 158, '?', RED, 72);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) return s + dot(330, 70, 26, '#fde047') + path('M120,240 V170 Q120,100 230,84', '#16a34a', 14) + path('M250,82 H284 M272,70 L284,82 L272,94', INK, 6) + '</g>';
      if (n === 1) return s + path('M200,240 V150', '#16a34a', 12) + path('M200,150 Q120,140 96,70 M200,150 Q160,100 160,50 M200,150 Q240,100 240,50 M200,150 Q280,140 304,70', '#db2777', 12) + '</g>';
      return s + path('M60,150 H340', '#16a34a', 10) + [110, 160, 210, 260].map(function (x) { return path('M' + x + ',146 L' + (x + 34) + ',92 M' + x + ',154 L' + (x + 34) + ',208', '#22c55e', 10); }).join('') + dot(330, 60, 11, '#38bdf8') + dot(304, 40, 11, '#38bdf8') + '</g>';
    }
    if (c.root) {
      s += path('M30,40 H370', '#92400e', 6) + dot(346, 210, 26, RED);
      if (!done) return s + path('M200,40 V100', '#d97706', 16) + big(200, 190, '?', RED, 64);
      return s + '<g class="found" data-n="' + n + '">' + path('M200,40 V110 Q200,180 110,206', '#d97706', 16) + '</g>';
    }
    s += dot(346, 60, 26, RED);
    if (!done) return s + path('M200,250 V170', '#16a34a', 16) + big(200, 130, '?', RED, 64);
    d = n === 0 ? 'M200,250 V170 Q200,100 290,84' : n === 1 ? 'M200,250 V50' : 'M200,250 V170 Q200,100 110,84';
    return s + '<g class="found" data-n="' + n + '">' + path(d, '#16a34a', 16) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-plant-response-w', '.b11pr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11pr .wk-seg{flex-wrap:wrap}.b11pr .wk-seg button{min-height:46px;min-width:48px}.b11pr .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11pr'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, KINDS: KINDS, BENDS: BENDS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-plant-response/bend-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
