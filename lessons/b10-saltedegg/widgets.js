/* Widget for b10-saltedegg: (1) net flow of water; (2) state of the yolk.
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
  /** water game: k = 0 water leaves, 1 water enters, 2 no net flow. yolk game: w = 0 runny, 1 partly set, 2 set right through. */
  function found(c) { return c.game === 'water' ? c.k : c.w; }
  var WATER = [q('Nước đi ra', 'Water goes out'), q('Nước đi vào', 'Water goes in'), q('Ra vào ngang nhau', 'Equal both ways')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'water', k: k, opts: WATER, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Lát dưa leo vừa được rắc muối', 'Cucumber slices just sprinkled with salt', q('Bên ngoài đậm đặc hơn nên đĩa đọng nước.', 'It is more concentrated outside, so the plate gets wet.')),
    g1('a2', 2, 2, 'Hồng cầu trong nước muối sinh lí', 'Red blood cells in saline drip fluid', q('Hai bên đậm đặc như nhau.', 'Both sides are equally concentrated.')),
    g1('a3', 2, 2, 'Tế bào trong dung dịch đậm đặc y như bên trong nó', 'A cell in liquid just as concentrated as its inside', q('Nước vẫn qua lại, nhưng ngang nhau.', 'Water still crosses, equally each way.')),
    g1('a4', 1, 1, 'Cọng rau hơi héo ngâm nước lã', 'A slightly limp vegetable in plain water', q('Bên trong đậm đặc hơn, rau tươi lại.', 'It is more concentrated inside, so it crisps up.')),
    g1('a5', 1, 1, 'Nho khô thả vào ly nước', 'Raisins dropped in a glass of water', q('Nho nhiều đường nên phồng lên.', 'Raisins hold much sugar, so they swell.')),
    g1('a6', 0, 0, 'Dâu tây trộn đường để qua đêm', 'Strawberries mixed with sugar overnight', q('Đường kéo nước ra thành xi-rô.', 'Sugar draws water out as syrup.'))
  ];
  var YOLKS = [q('Lỏng', 'Runny'), q('Cứng một phần', 'Partly set'), q('Cứng hẳn', 'Set right through')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'yolk', w: w, opts: YOLKS, answer: answer, ask: q(vi, e), why: why }; }
  var JARS = [
    g2('b1', 2, 2, 'Trứng vịt đã ngâm đủ ngày trong nước muối đậm', 'A duck egg that has had its full time in strong brine', q('Đủ thời gian thì cả viên đông lại.', 'Given time, the whole ball sets.')),
    g2('b2', 0, 0, 'Trứng vịt mới thả vào hũ sáng nay', 'A duck egg put in the jar this morning', q('Mới vài giờ thì chưa kịp đổi.', 'A few hours change little.')),
    g2('b3', 0, 0, 'Trứng vịt tươi vừa mua ngoài chợ', 'A fresh duck egg just bought at the market', q('Chưa gặp muối.', 'It has not met salt yet.')),
    g2('b4', 1, 1, 'Trứng vịt lấy ra giữa chừng', 'A duck egg taken out halfway', q('Chưa đủ ngày.', 'It has not had enough days.')),
    g2('b5', 1, 1, 'Trứng ngỗng rất to, ngâm chung hũ với trứng vịt vừa xong', 'A huge goose egg in the jar where the duck eggs are just done', q('To hơn thì đường vào sâu hơn, lâu hơn.', 'A bigger egg means a longer way in.')),
    g2('b6', 2, 2, 'Trứng cút nhỏ, ngâm chung hũ với trứng vịt vừa xong', 'A small quail egg in the jar where the duck eggs are just done', q('Nhỏ thì xong trước.', 'A small one finishes first.'))
  ];
  var GAMES = [
    { id: 'water', task: 'b10se-t1', name: q('Nước đi đâu', 'Where does water go'), rule: q('Tính chung lại, nước đi hướng nào?', 'On balance, which way does water go?'), cases: THINGS },
    { id: 'yolk', task: 'b10se-t2', name: q('Lòng đỏ ra sao rồi', 'How is the yolk now'), rule: q('Đập ra, lòng đỏ thế nào?', 'Crack it: how is the yolk?'), cases: JARS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f0f9ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'water') {
      s += '<rect x="70" y="72" width="130" height="130" rx="26" fill="#bbf7d0" stroke="' + INK + '" stroke-width="9"/>';
      return s + path(['M160,137 H320 M290,110 L324,137 L290,164', 'M330,137 H160 M190,110 L156,137 L190,164', 'M160,112 H320 M294,90 L324,112 L294,134 M330,170 H160 M186,148 L156,170 L186,192'][n], BLUE, 12) + '</g>';
    }
    s += '<ellipse cx="200" cy="137" rx="136" ry="100" fill="#ffffff" stroke="' + INK + '" stroke-width="9"/>';
    if (n === 0) return s + '<ellipse cx="200" cy="160" rx="78" ry="36" fill="#fde047"/></g>';
    if (n === 1) return s + '<circle cx="200" cy="137" r="54" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="7"/><circle cx="200" cy="137" r="30" fill="#fde047"/></g>';
    return s + '<circle cx="200" cy="137" r="54" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="7"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-saltedegg-w', '.b10se .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10se .wk-seg{flex-wrap:wrap}.b10se .wk-seg button{min-height:46px;min-width:48px}.b10se .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10se'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, JARS: JARS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-saltedegg/jar-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
