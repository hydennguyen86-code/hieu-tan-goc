/* Widget for c11-ink: (1) erasable writing fades, returns or stays; (2) whether acid, light or heat changed a colour.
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
  /** ink game: T = temperature the page reaches in °C, on = colour showing before. cause game: k = 0 acid or base, 1 light, 2 heat. */
  function found(c) { return c.game === 'ink' ? (c.on && c.T > 60 ? 0 : !c.on && c.T < -10 ? 1 : 2) : c.k; }
  var INKOPT = [q('Chữ mất màu', 'The writing fades'), q('Chữ hiện lại', 'The writing returns'), q('Y như cũ', 'No change')];
  function g1(id, T, on, answer, vi, e, why) { return { id: id, game: 'ink', T: T, on: on, opts: INKOPT, answer: answer, ask: q(vi, e), why: why }; }
  var PAGES = [
    g1('a1', 75, 1, 0, 'Trang có chữ, tập để trên táp-lô xe đậu nắng', 'A written page left on a sunny car dashboard', q('Mặt táp-lô phơi nắng nóng hơn không khí nhiều.', 'A dashboard in the sun gets far hotter than the air.')),
    g1('a2', 25, 1, 2, 'Trang có chữ, để trong ngăn bàn', 'A written page in a desk drawer', q('Nhiệt độ phòng nằm giữa hai mốc.', 'Room temperature sits between the two marks.')),
    g1('a3', 25, 0, 2, 'Trang đã trắng, để trong ngăn bàn', 'A blanked page in a desk drawer', q('Nguội lại thôi thì chưa đủ lạnh.', 'Just cooling back down is not cold enough.')),
    g1('a4', -18, 0, 1, 'Trang đã trắng, bỏ ngăn đá qua đêm', 'A blanked page in the freezer overnight', q('Ngăn đá lạnh dưới mốc thứ hai.', 'A freezer is below the second mark.')),
    g1('a5', -30, 0, 1, 'Trang đã trắng, mang ra ngoài trời Siberia mùa đông', 'A blanked page taken outdoors in a Siberian winter', q('Lạnh kiểu nào cũng được, miễn đủ lạnh.', 'Any cold will do, provided it is cold enough.')),
    g1('a6', 80, 1, 0, 'Trang có chữ, đặt dưới tô mì vừa chế nước sôi', 'A written page under a bowl just filled with boiling water', q('Đáy tô nóng đủ để in một vòng tròn trắng.', 'The base is hot enough to leave a blank ring.'))
  ];
  var CAUSE = [q('Gặp acid hoặc base', 'Meeting an acid or base'), q('Gặp ánh sáng', 'Meeting light'), q('Gặp nóng hoặc lạnh', 'Meeting heat or cold')];
  function g2(id, k, answer, vi, e, why) { return { id: id, game: 'cause', k: k, opts: CAUSE, answer: answer, ask: q(vi, e), why: why }; }
  var CAUSES = [
    g2('b1', 2, 2, 'Cái ly đen, chế trà nóng thì hiện hình con mèo', 'A black mug that shows a cat when filled with hot tea', q('Lớp sơn đen ấy cùng họ với mực trong bài.', 'That black coat is a cousin of our ink.')),
    g2('b2', 0, 0, 'Nước bắp cải tím hoá hồng khi vắt chanh', 'Purple cabbage juice turning pink with lemon', q('Phân tử màu nhận thêm H⁺.', 'The colour molecule picks up H⁺.')),
    g2('b3', 0, 0, 'Giấy quỳ hoá xanh khi chạm nước xà phòng', 'Litmus turning blue in soapy water', q('Phân tử màu mất H⁺.', 'The colour molecule loses H⁺.')),
    g2('b4', 1, 1, 'Mắt kính trong nhà thì trong, ra nắng thì sậm', 'Glasses clear indoors and dark in the sun', q('Tia UV làm đổi màu, không phải cái nóng.', 'UV rays do it, not the warmth.')),
    g2('b5', 1, 1, 'Tờ báo treo ở cửa sổ ngả vàng', 'A newspaper yellowing in a window', q('Ánh sáng cùng oxygen làm hỏng lignin trong giấy.', 'Light and oxygen break down lignin in the paper.')),
    g2('b6', 2, 2, 'Hoá đơn siêu thị đen đi khi kê nồi canh lên', 'A shop receipt going black under a soup pot', q('Đầu máy in hoá đơn cũng in bằng nhiệt.', 'The till prints with heat as well.'))
  ];
  var GAMES = [
    { id: 'ink', task: 'c11ik-t1', name: q('Trang vở ra sao', 'What happens to the page'), rule: q('Chữ viết bằng bút xoá được. Chữ sẽ thế nào?', 'The page is in erasable ink. What happens to the writing?'), cases: PAGES },
    { id: 'cause', task: 'c11ik-t2', name: q('Đổi màu vì đâu', 'What changed the colour'), rule: q('Màu đổi vì gặp thứ gì?', 'What made the colour change?'), cases: CAUSES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'ink') {
      s += '<rect x="110" y="34" width="180" height="206" rx="8" fill="#fff" stroke="' + INK + '" stroke-width="8"/>';
      if (n === 1 || (n === 2 && c.on)) s += path('M136,78 Q150,62 164,78 Q178,94 192,78 Q206,62 220,78 Q234,94 248,78 M136,126 Q150,110 164,126 Q178,142 192,126 Q206,110 220,126 M136,174 Q150,158 164,174 Q178,190 192,174 Q206,158 220,174 Q234,190 248,174', BLUE, 8);
      if (n === 0) s += path('M340,214 Q322,192 340,170 Q358,148 340,126 M368,214 Q350,192 368,170 Q386,148 368,126', RED, 9);
      if (n === 1) s += path('M56,100 V184 M20,121 L92,163 M92,121 L20,163', BLUE, 8);
      return s + '</g>';
    }
    if (n === 0) s += '<path d="M166,52 V110 L112,216 H288 L234,110 V52 Z" fill="#f9a8d4" stroke="' + INK + '" stroke-width="9"/>' + path('M152,50 H248', INK, 11);
    if (n === 1) s += '<circle cx="200" cy="137" r="46" fill="#fbbf24" stroke="' + INK + '" stroke-width="8"/>' + path('M200,70 V36 M200,204 V238 M133,137 H99 M267,137 H301 M153,90 L129,66 M247,184 L271,208 M153,184 L129,208 M247,90 L271,66', ORANGE, 11);
    if (n === 2) s += '<rect x="178" y="30" width="44" height="160" rx="22" fill="#fff" stroke="' + INK + '" stroke-width="8"/><circle cx="200" cy="208" r="34" fill="' + RED + '" stroke="' + INK + '" stroke-width="8"/>' + path('M200,196 V84', RED, 18);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-ink-w', '.c11ik .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11ik .wk-seg{flex-wrap:wrap}.c11ik .wk-seg button{min-height:46px;min-width:48px}.c11ik .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11ik'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PAGES: PAGES, CAUSES: CAUSES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-ink/page-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
