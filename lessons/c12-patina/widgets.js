/* Widget for c12-patina: (1) the colour copper takes on; (2) whether the layer protects the metal.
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
  /** coat game: k = 0 green, 1 bright red, 2 dark brown. shield game: w = 0 shields, 1 does not, 2 hardly reacts. */
  function found(c) { return c.game === 'coat' ? c.k : c.w; }
  var COATS = [q('Xanh lục', 'Green'), q('Vẫn đỏ sáng', 'Still bright red'), q('Nâu sẫm', 'Dark brown')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'coat', k: k, opts: COATS, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Mái nhà lợp đồng gần biển, sau vài chục năm', 'A copper roof by the sea, after some decades', q('Đủ nước, đủ muối, đủ lâu.', 'Enough water, enough salt, enough time.')),
    g1('a2', 2, 2, 'Đồng xu nằm trong ví mấy tháng', 'A copper coin in a purse for some months', q('Mới có một lớp oxide mỏng.', 'Just a thin oxide so far.')),
    g1('a3', 2, 2, 'Tấm đồng hơ trên bếp lửa', 'A copper plate held over a flame', q('Nóng làm oxide dày lên rất nhanh.', 'Heat thickens the oxide very fast.')),
    g1('a4', 1, 1, 'Miếng đồng được phủ sơn bóng trong suốt', 'Copper covered with clear varnish', q('Oxygen không chạm tới được.', 'Oxygen cannot reach it.')),
    g1('a5', 1, 1, 'Lõi dây điện nằm kín trong vỏ nhựa', 'Wire sealed in its plastic sleeve', q('Vỏ nhựa chặn không khí và nước.', 'The plastic keeps out air and water.')),
    g1('a6', 0, 0, 'Chuông đồng treo ngoài trời ẩm gần trăm năm', 'A bronze bell in damp open air for nearly a century', q('Mưa và khí trong không khí làm việc từ từ.', 'Rain and gases in the air work slowly.'))
  ];
  var SHIELDS = [q('Lớp ngoài che được', 'The layer shields it'), q('Vẫn bị ăn tiếp', 'It is still eaten away'), q('Hầu như không phản ứng', 'It hardly reacts at all')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'shield', w: w, opts: SHIELDS, answer: answer, ask: q(vi, e), why: why }; }
  var METALS = [
    g2('b1', 2, 2, 'Chiếc nhẫn vàng đeo suốt năm mươi năm', 'A gold ring worn for fifty years', q('Vàng rất khó nhường electron.', 'Gold gives up electrons very unwillingly.')),
    g2('b2', 0, 0, 'Khung cửa nhôm ngoài mưa nắng', 'An aluminium window frame in sun and rain', q('Lớp oxide nhôm mỏng mà kín.', 'Its oxide is thin but tight.')),
    g2('b3', 0, 0, 'Mái tôn mạ kẽm ngoài mưa', 'A zinc-coated roof in the rain', q('Kẽm có lớp xám bám chặt.', 'Zinc grows a grey layer that clings.')),
    g2('b4', 1, 1, 'Cây đinh sắt bỏ ngoài vườn', 'An iron nail left in the garden', q('Gỉ sắt xốp, nước vẫn thấm vào.', 'Rust is spongy and lets water in.')),
    g2('b5', 1, 1, 'Đồng cổ nhiễm muối, nổi bột xanh nhạt bở tơi', 'Old bronze full of salt, with pale crumbly powder', q('Muối chloride làm phản ứng cứ lặp lại.', 'Chloride keeps the reaction going round.')),
    g2('b6', 2, 2, 'Chén bạch kim trong phòng thí nghiệm', 'A platinum dish in a laboratory', q('Bạch kim cũng rất trơ.', 'Platinum is very unreactive too.'))
  ];
  var GAMES = [
    { id: 'coat', task: 'c12dx-t1', name: q('Đồng mặc áo màu gì', 'What colour is copper wearing'), rule: q('Bề mặt sẽ có màu gì?', 'What colour will the surface be?'), cases: THINGS },
    { id: 'shield', task: 'c12dx-t2', name: q('Áo có che được không', 'Does the coat protect'), rule: q('Kim loại này ra sao?', 'What happens to this metal?'), cases: METALS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f0fdfa"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'coat') return s + '<rect x="90" y="70" width="220" height="130" rx="16" fill="' + ['#5eead4', '#f97316', '#5b3a29'][n] + '" stroke="' + INK + '" stroke-width="9"/>' + path('M116,100 Q140,86 176,92', '#fff', 9) + '</g>';
    s += '<rect x="90" y="130" width="220" height="90" rx="8" fill="#cbd5e1" stroke="' + INK + '" stroke-width="8"/>';
    if (n === 0) return s + '<rect x="90" y="112" width="220" height="22" rx="6" fill="' + GREEN + '" stroke="' + INK + '" stroke-width="7"/>' + path('M150,40 V84 L126,62 M250,40 V84 L274,62', BLUE, 11) + '</g>';
    if (n === 1) return s + path('M130,60 V172 M108,150 L130,174 L152,150 M200,60 V188 M178,166 L200,190 L222,166 M270,60 V172 M248,150 L270,174 L292,150', RED, 11) + '</g>';
    return s + path('M150,92 L162,64 L174,92 M226,92 L238,64 L250,92 M188,82 L200,50 L212,82', ORANGE, 8) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-patina-w', '.c12dx .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12dx .wk-seg{flex-wrap:wrap}.c12dx .wk-seg button{min-height:46px;min-width:48px}.c12dx .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12dx'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, METALS: METALS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-patina/coat-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
