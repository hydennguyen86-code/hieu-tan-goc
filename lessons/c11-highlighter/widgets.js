/* Widget for c11-highlighter: (1) how highlighter ink looks under different light; (2) using a violet lamp safely.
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
  /** k = found result of game one, w = found result of game two */
  function found(c) { return c.game === 'light' ? c.k : c.w; }
  var ENDS = [q('Loé sáng rực', 'Glows brightly'), q('Trông như mực thường', 'Looks like plain ink'), q('Phai dần theo ngày', 'Fades day by day')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'light', k: k, opts: ENDS, answer: answer, ask: q(vi, e), why: why }; }
  var LIGHTS = [
    g1('a1', 0, 0, 'Mở vở ra dưới nắng ban trưa', 'Opening the notebook in midday sun', q('Nắng có sẵn tia cực tím và ánh sáng xanh.', 'Sunlight carries ultraviolet and blue light.')),
    g1('a2', 2, 2, 'Dán tờ giấy lên cửa sổ nắng suốt mấy tháng', 'Leaving the page on a sunny window for months', q('Tia cực tím bẻ gãy dần phân tử màu.', 'Ultraviolet slowly breaks the dye molecules.')),
    g1('a3', 2, 2, 'Để tấm biển tô dạ quang ngoài trời cả mùa hè', 'A fluorescent sign left outdoors all summer', q('Phân tử hỏng thì hết loé.', 'Broken molecules no longer glow.')),
    g1('a4', 1, 1, 'Đọc dưới bóng đèn đỏ', 'Reading under a red bulb', q('Ánh sáng đỏ không đủ sức đẩy electron lên.', 'Red light is too weak to lift the electrons.')),
    g1('a5', 1, 1, 'Đọc dưới đèn đường màu cam', 'Reading by an orange street lamp', q('Đèn này gần như không có xanh hay cực tím.', 'It has almost no blue or ultraviolet.')),
    g1('a6', 0, 0, 'Đưa vào máy soi tiền', 'Holding it in a banknote checker', q('Trong máy có đèn cực tím.', 'There is an ultraviolet lamp inside.'))
  ];
  var MEANS = [q('Nên làm', 'Do it'), q('Không ích gì', 'No use'), q('Nguy hiểm, đừng làm', 'Dangerous, do not')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'lamp', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var LAMP = [
    g2('b1', 2, 2, 'Nhìn thẳng vào đèn tím coi nó đẹp cỡ nào', 'Staring into the violet lamp to admire it', q('Tia cực tím hại mắt mà mình không hề thấy chói.', 'Ultraviolet harms eyes without seeming bright.')),
    g2('b2', 0, 0, 'Chỉ rọi xuống giấy, mỗi lần vài giây', 'Pointing it down at paper, a few seconds at a time', q('Càng ít tia vào mắt và da càng tốt.', 'The less that reaches eyes and skin, the better.')),
    g2('b3', 0, 0, 'Cùng người lớn soi dấu ẩn trên tờ tiền', 'Checking hidden marks on a banknote with an adult', q('Vừa vui vừa biết cách nhận tiền giả.', 'Fun, and a way to spot fakes.')),
    g2('b4', 1, 1, 'Rọi vào bài toán cho nó tự giải', 'Shining it on a sum so it solves itself', q('Bài toán vẫn nằm đó chờ con.', 'The sum still waits for you.')),
    g2('b5', 1, 1, 'Rọi đôi dép cho nó chạy nhanh hơn', 'Shining it on sandals to make them faster', q('Dép chạy nhanh hay không là nhờ chân.', 'Speed comes from feet, not lamps.')),
    g2('b6', 2, 2, 'Rọi lên da cho rám nắng', 'Shining it on skin to get a tan', q('Tia này làm bỏng và hại da lâu dài.', 'It burns skin and harms it for years.'))
  ];
  var GAMES = [
    { id: 'light', task: 'c11hl-t1', name: q('Mực dưới ánh đèn', 'Ink under the lamp'), rule: q('Dòng chữ tô sẽ ra sao?', 'What will the marked line do?'), cases: LIGHTS },
    { id: 'lamp', task: 'c11hl-t2', name: q('Chơi với đèn tím', 'Violet lamp safety'), rule: q('Việc này thì sao?', 'What about this?'), cases: LAMP }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'light') {
      s += '<rect x="96" y="70" width="208" height="150" rx="8" fill="#fff" stroke="' + INK + '" stroke-width="7"/>';
      if (n === 0) return s + '<rect x="122" y="122" width="156" height="42" rx="4" fill="#d9f99d"/>' + path('M128,143 H270', INK, 7) + path('M200,56 V30 M138,58 L122,36 M262,58 L278,36 M200,234 V256 M138,232 L122,252 M262,232 L278,252', '#84cc16', 9) + '</g>';
      if (n === 1) return s + '<rect x="122" y="122" width="156" height="42" rx="4" fill="#fdba74"/>' + path('M128,143 H270', INK, 7) + '</g>';
      return s + '<rect x="122" y="122" width="156" height="42" rx="4" fill="#fefce8" stroke="#d6d3d1" stroke-width="3"/>' + path('M128,143 H270', INK, 7) + '</g>';
    }
    if (n === 0) return s + path('M120,142 L178,196 L286,84', GREEN, 24) + '</g>';
    if (n === 1) return s + path('M126,137 H274', '#94a3b8', 24) + '</g>';
    return s + path('M138,76 L262,200 M262,76 L138,200', RED, 24) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-highlighter-w', '.c11hl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11hl .wk-seg{flex-wrap:wrap}.c11hl .wk-seg button{min-height:46px;min-width:48px}.c11hl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11hl'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, LIGHTS: LIGHTS, LAMP: LAMP, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-highlighter/glow-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
