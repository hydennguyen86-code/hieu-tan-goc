/* Widget for c11-tea: (1) what becomes of tea leaves; (2) what changes the colour of black tea.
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
  /** leaf game: k = 0 browns fast, 1 stays green, 2 browns slowly. cup game: w = 0 paler, 1 darker, 2 the same. */
  function found(c) { return c.game === 'leaf' ? c.k : c.w; }
  var LEAVES = [q('Nâu rất nhanh', 'Browns fast'), q('Giữ màu xanh', 'Stays green'), q('Nâu từ từ', 'Browns slowly')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'leaf', k: k, opts: LEAVES, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Vò lá thật dập, trải ra chỗ ấm, thoáng', 'Roll the leaves hard and spread them somewhere warm and airy', q('Đủ cả ba: chất, enzyme và oxygen.', 'All three meet: the substance, the enzyme and oxygen.')),
    g1('a2', 2, 2, 'Để lá nguyên trên khay, không đụng tới', 'Leave whole leaves alone on a tray', q('Lá héo dần, tế bào chỉ hư từ từ.', 'The leaf wilts and its cells break down little by little.')),
    g1('a3', 2, 2, 'Vò lá xong cất ngay vào tủ lạnh', 'Roll the leaves, then put them in the fridge', q('Lạnh thì enzyme làm việc chậm.', 'Cold makes the enzyme work slowly.')),
    g1('a4', 1, 1, 'Hấp hơi nước nóng ngay khi mới hái', 'Steam the leaves as soon as they are picked', q('Nóng quá, enzyme bị biến tính.', 'The heat denatures the enzyme.')),
    g1('a5', 1, 1, 'Đảo lá trong chảo gang nóng', 'Toss the leaves in a hot iron pan', q('Cũng là dùng nhiệt để ngưng enzyme.', 'Again, heat stops the enzyme.')),
    g1('a6', 0, 0, 'Cho lá qua máy nghiền thành hạt vụn', 'Crush the leaves into tiny grains in a machine', q('Càng vụn thì chỗ gặp oxygen càng nhiều.', 'The finer the bits, the more surface meets oxygen.'))
  ];
  var COLOURS = [q('Nhạt đi', 'Paler'), q('Sẫm lại', 'Darker'), q('Như cũ', 'The same')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'cup', w: w, opts: COLOURS, answer: answer, ask: q(vi, e), why: why }; }
  var CUPS = [
    g2('b1', 2, 2, 'Khuấy thêm một muỗng đường', 'Stir in a spoon of sugar', q('Đường không đụng tới chất màu.', 'Sugar leaves the coloured substances alone.')),
    g2('b2', 0, 0, 'Vắt vào vài giọt chanh', 'Squeeze in a few drops of lemon', q('Trong acid, các chất màu của trà nhạt đi.', 'In acid the coloured substances of tea turn paler.')),
    g2('b3', 0, 0, 'Rót thêm nhiều nước nóng', 'Top it up with plenty of hot water', q('Vẫn chừng ấy chất màu trong nhiều nước hơn.', 'The same amount of colour in more water.')),
    g2('b4', 1, 1, 'Rắc một chút baking soda', 'Add a pinch of baking soda', q('Trong kiềm, các chất màu đậm lên.', 'In alkali the coloured substances deepen.')),
    g2('b5', 1, 1, 'Pha bằng nước giếng có nhiều sắt', 'Brew it with well water rich in iron', q('Polyphenol gặp sắt tạo màu xanh đen.', 'Polyphenols and iron make a blue-black colour.')),
    g2('b6', 2, 2, 'Rót sang một cái ly thuỷ tinh cùng cỡ', 'Pour it into a glass of the same size', q('Đổi ly chứ không đổi nước trà.', 'A new glass, the same tea.'))
  ];
  var GAMES = [
    { id: 'leaf', task: 'c11tp-t1', name: q('Số phận chiếc lá', 'Fate of a leaf'), rule: q('Lá trà sẽ ra sao?', 'What becomes of the tea leaves?'), cases: THINGS },
    { id: 'cup', task: 'c11tp-t2', name: q('Chén trà đen', 'A cup of black tea'), rule: q('Màu nước trà đổi ra sao?', 'What happens to the colour of the tea?'), cases: CUPS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fef9ec"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'leaf') return s + '<path d="M90,190 Q100,60 310,70 Q300,220 90,190 Z" fill="' + ['#92400e', '#4ade80', '#a3a635'][n] + '" stroke="' + INK + '" stroke-width="8"/>' + path('M60,214 Q170,160 262,104', INK, 7) + '</g>';
    return s + '<path d="M110,90 H290 Q288,210 230,214 H170 Q112,210 110,90 Z" fill="#fff" stroke="' + INK + '" stroke-width="8"/>' + '<path d="M118,118 H282 Q276,202 228,206 H172 Q124,202 118,118 Z" fill="' + ['#fcd34d', '#451a03', '#c2410c'][n] + '" stroke="' + INK + '" stroke-width="3"/>' + path('M290,116 Q340,118 330,150 Q320,178 280,176', INK, 8) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-tea-w', '.c11tp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11tp .wk-seg{flex-wrap:wrap}.c11tp .wk-seg button{min-height:46px;min-width:48px}.c11tp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11tp'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, CUPS: CUPS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-tea/leaf-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
