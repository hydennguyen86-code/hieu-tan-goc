/* Widget for c12-ruby: (1) which ion gives a colour; (2) natural, furnace-made or imitation.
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
  /** ion game: k = 0 chromium, 1 no colouring ion, 2 another ion. gem game: w = 0 natural, 1 made in a furnace, 2 imitation. */
  function found(c) { return c.game === 'ion' ? c.k : c.w; }
  var IONS = [q('Nhờ chromium', 'Thanks to chromium'), q('Không có ion tạo màu', 'No colouring ion'), q('Nhờ kim loại khác', 'Thanks to another metal')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'ion', k: k, opts: IONS, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Viên hồng ngọc trên nhẫn', 'The ruby in a ring', q('Một chút Cr³⁺ là đủ đỏ.', 'A little Cr³⁺ is enough for red.')),
    g1('a2', 2, 2, 'Viên saphia xanh dương', 'A blue sapphire', q('Ở đây là sắt và titanium đi cặp.', 'Here iron and titanium work as a pair.')),
    g1('a3', 2, 2, 'Tinh thể copper(II) sulfate xanh lam', 'Blue copper(II) sulfate crystals', q('Màu xanh ấy của ion Cu²⁺ ngậm nước.', 'That blue belongs to hydrated Cu²⁺ ions.')),
    g1('a4', 1, 1, 'Hạt muối ăn trong suốt', 'A clear grain of table salt', q('Na⁺ và Cl⁻ không ăn ánh sáng nhìn thấy.', 'Na⁺ and Cl⁻ take in no visible light.')),
    g1('a5', 1, 1, 'Tinh thể nhôm oxide thật tinh khiết', 'A crystal of very pure aluminium oxide', q('Al³⁺ không còn electron d.', 'Al³⁺ has no d electrons.')),
    g1('a6', 0, 0, 'Thanh đỏ trong máy laser đầu tiên', 'The red rod in the first laser', q('Thanh ấy là hồng ngọc nhân tạo.', 'That rod was synthetic ruby.'))
  ];
  var KINDS = [q('Ruby từ lòng đất', 'Ruby from the ground'), q('Ruby làm trong lò', 'Furnace-made ruby'), q('Không phải ruby', 'Not ruby')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'gem', w: w, opts: KINDS, answer: answer, ask: q(vi, e), why: why }; }
  var STONES = [
    g2('b1', 2, 2, 'Thuỷ tinh pha màu đỏ, có bọt tròn', 'Red-tinted glass with round bubbles', q('Thuỷ tinh không phải tinh thể nhôm oxide.', 'Glass is not crystalline aluminium oxide.')),
    g2('b2', 0, 0, 'Nhặt trong sỏi suối ở vùng mỏ đá quý', 'Picked from stream gravel in gem country', q('Nước cuốn đá từ núi xuống.', 'Water carried it down from the hills.')),
    g2('b3', 0, 0, 'Đỏ, bên trong có sợi khoáng li ti như tơ', 'Red, with mineral threads as fine as silk inside', q('Đó là dấu vết của hàng triệu năm lớn chậm.', 'Those are traces of millions of years of slow growth.')),
    g2('b4', 1, 1, 'Bột oxide nóng chảy nhỏ giọt, đông thành thỏi', 'Molten oxide powder dripped and set as a rod', q('Cách làm này có từ hơn một trăm năm trước.', 'This method is over a hundred years old.')),
    g2('b5', 1, 1, 'Chân kính đỏ trong đồng hồ cơ', 'The red bearings in a mechanical watch', q('Rất cứng, ít mòn, và rẻ.', 'Very hard, slow to wear, and cheap.')),
    g2('b6', 2, 2, 'Nhựa đỏ ép khuôn trên kẹp tóc', 'Moulded red plastic on a hair clip', q('Móng tay cũng cạo trầy được.', 'Even a fingernail may mark it.'))
  ];
  var GAMES = [
    { id: 'ion', task: 'c12rb-t1', name: q('Ai tạo màu', 'Who makes the colour'), rule: q('Màu của vật này từ đâu?', 'Where does its colour come from?'), cases: THINGS },
    { id: 'gem', task: 'c12rb-t2', name: q('Đá gì đây', 'What stone is it'), rule: q('Viên màu đỏ này thuộc loại nào?', 'Which kind of red stone is this?'), cases: STONES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function gem(x, y, c) { return '<path d="M' + (x - 70) + ',' + (y - 20) + ' L' + (x - 36) + ',' + (y - 60) + ' H' + (x + 36) + ' L' + (x + 70) + ',' + (y - 20) + ' L' + x + ',' + (y + 66) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="8"/>' + path('M' + (x - 70) + ',' + (y - 20) + ' H' + (x + 70) + ' M' + (x - 26) + ',' + (y - 20) + ' L' + x + ',' + (y + 66) + ' L' + (x + 26) + ',' + (y - 20), INK, 5); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'ion') {
      if (n === 0) return s + gem(200, 136, '#ef4444') + '</g>';
      if (n === 1) return s + gem(200, 136, '#ffffff') + '</g>';
      return s + gem(200, 136, '#60a5fa') + '</g>';
    }
    if (n === 0) return s + '<path d="M30,236 L130,70 L200,170 L260,96 L370,236 Z" fill="#a8a29e" stroke="' + INK + '" stroke-width="8"/><path d="M176,204 L196,184 L216,204 L196,226 Z" fill="#ef4444" stroke="' + INK + '" stroke-width="5"/></g>';
    if (n === 1) return s + '<rect x="110" y="50" width="180" height="180" rx="12" fill="#fdba74" stroke="' + INK + '" stroke-width="8"/><path d="M200,86 Q236,140 224,170 Q214,196 200,196 Q186,196 176,170 Q164,140 200,86 Z" fill="#ef4444" stroke="' + INK + '" stroke-width="6"/></g>';
    return s + gem(200, 136, '#fecaca') + path('M110,60 L290,216', RED, 16) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-ruby-w', '.c12rb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12rb .wk-seg{flex-wrap:wrap}.c12rb .wk-seg button{min-height:46px;min-width:48px}.c12rb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12rb'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, STONES: STONES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-ruby/gem-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
