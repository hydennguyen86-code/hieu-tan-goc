/* Widget for p12-heat-capacity: (1) which body warms more for given heat; (2) heat needed by water.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kJ|J|kg|°C|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  var WATER = 4200;
  /** rise game: which body warms more, from heat (kJ), mass and c. heat game: heat needed by water, m x c x rise, in kJ. */
  function up(b) { return b.heat * 1000 / (b.m * b.c); }
  function need(c) { return c.m * WATER * c.rise / 1000; }
  var HEATS = [42, 84, 168];
  function found(c) {
    if (c.game === 'rise') { var d = up(c.a) - up(c.b); return Math.abs(d) < 1e-9 ? 1 : d > 0 ? 0 : 2; }
    return HEATS.indexOf(need(c));
  }
  var RISE = [q('Vật A', 'Body A'), q('Bằng nhau', 'The same'), q('Vật B', 'Body B')];
  function rise(id, a, b, answer, ask, why) { return { id: id, game: 'rise', a: a, b: b, opts: RISE, answer: answer, ask: ask, why: why }; }
  function body(heat, m, c) { return { heat: heat, m: m, c: c }; }
  var RISES = [
    rise('a1', body(9, 1, 450), body(9, 1, 4200), 0, q('A là 1 kg sắt (c = 450), B là 1 kg nước (c = 4200). Mỗi vật nhận 9 kJ. Vật nào nóng thêm nhiều hơn?', 'A is 1 kg of iron (c = 450), B is 1 kg of water (c = 4200). Each takes 9 kJ. Which warms more?'), q('Sắt nóng thêm 20 °C, còn nước chỉ khoảng 2 °C.', 'Iron rises 20 °C, water just about 2 °C.')),
    rise('a2', body(21, 2, 4200), body(21, 1, 4200), 2, q('A là 2 kg nước, B là 1 kg nước. Mỗi bên nhận 21 kJ. Vật nào nóng thêm nhiều hơn?', 'A is 2 kg of water, B is 1 kg of water. Each takes 21 kJ. Which warms more?'), q('Ít nước hơn thì mỗi phần được chia nhiều hơn.', 'With less water, each part gets a bigger share.')),
    rise('a3', body(20, 1, 4200), body(20, 1, 2000), 2, q('A là 1 kg nước (c = 4200), B là 1 kg dầu ăn (c = 2000). Mỗi bên nhận 20 kJ. Vật nào nóng thêm nhiều hơn?', 'A is 1 kg of water (c = 4200), B is 1 kg of cooking oil (c = 2000). Each takes 20 kJ. Which warms more?'), q('Vì vậy chảo dầu nóng rất mau, đừng bỏ đi đâu.', 'So a pan of oil heats very fast; never walk away.')),
    rise('a4', body(60, 2, 4200), body(30, 1, 4200), 1, q('A là 2 kg nước nhận 60 kJ, B là 1 kg nước nhận 30 kJ. Vật nào nóng thêm nhiều hơn?', 'A is 2 kg of water taking 60 kJ, B is 1 kg of water taking 30 kJ. Which warms more?'), q('Gấp đôi nước mà cũng gấp đôi nhiệt.', 'Twice the water, but twice the heat too.')),
    rise('a5', body(18, 1, 900), body(18, 2, 450), 1, q('A là 1 kg nhôm (c = 900), B là 2 kg sắt (c = 450). Mỗi vật nhận 18 kJ. Vật nào nóng thêm nhiều hơn?', 'A is 1 kg of aluminium (c = 900), B is 2 kg of iron (c = 450). Each takes 18 kJ. Which warms more?'), q('Nhân khối lượng với c thì hai bên ra cùng một số.', 'Mass times c comes out equal for both.')),
    rise('a6', body(9, 1, 380), body(9, 1, 900), 0, q('A là 1 kg đồng (c = 380), B là 1 kg nhôm (c = 900). Mỗi vật nhận 9 kJ. Vật nào nóng thêm nhiều hơn?', 'A is 1 kg of copper (c = 380), B is 1 kg of aluminium (c = 900). Each takes 9 kJ. Which warms more?'), q('Đáy nồi bằng đồng bắt nhiệt rất nhanh.', 'A copper pot base responds very quickly.'))
  ];
  var HEAT = [q('42 kJ', '42 kJ'), q('84 kJ', '84 kJ'), q('168 kJ', '168 kJ')];
  function heat(id, m, up10, answer, ask, why) { return { id: id, game: 'heat', m: m, rise: up10, opts: HEAT, answer: answer, ask: ask, why: why }; }
  var NEEDS = [
    heat('b1', 2, 20, 2, q('Nước ngâm chân: 2 kg nước, làm nóng thêm 20 °C. Cần bao nhiêu nhiệt?', 'A foot bath: 2 kg of water, warmed by 20 °C. How much heat?'), q('Khối lượng và độ tăng đều nhân lên.', 'Both the mass and the rise multiply it.')),
    heat('b2', 1, 10, 0, q('Ca nước 1 kg, làm nóng thêm 10 °C. Cần bao nhiêu nhiệt?', 'A 1 kg jug of water, warmed by 10 °C. How much heat?'), q('Cứ mỗi kg, mỗi độ tốn 4,2 kJ.', 'Each kg takes 4.2 kJ for each degree.')),
    heat('b3', 0.5, 20, 0, q('Chai nước 0,5 kg, làm nóng thêm 20 °C. Cần bao nhiêu nhiệt?', 'A 0.5 kg bottle of water, warmed by 20 °C. How much heat?'), q('Nửa nước, gấp đôi độ tăng: bù cho nhau.', 'Half the water, twice the rise: they cancel.')),
    heat('b4', 2, 10, 1, q('Nồi canh coi như 2 kg nước, làm nóng thêm 10 °C. Cần bao nhiêu nhiệt?', 'A pot of soup, taken as 2 kg of water, warmed by 10 °C. How much heat?'), q('Tính gần đúng vì canh hầu hết là nước.', 'A fair estimate, as soup is mostly water.')),
    heat('b5', 1, 20, 1, q('Bình trà 1 kg nước, làm nóng thêm 20 °C. Cần bao nhiêu nhiệt?', 'A teapot with 1 kg of water, warmed by 20 °C. How much heat?'), q('Bằng năng lượng của khoảng một muỗng cà phê đường.', 'That is the energy in roughly a teaspoon of sugar.')),
    heat('b6', 4, 10, 2, q('Xô nước 4 kg, làm nóng thêm 10 °C. Cần bao nhiêu nhiệt?', 'A 4 kg bucket of water, warmed by 10 °C. How much heat?'), q('Nhiều nước thì tốn, dù chỉ ấm lên một ít.', 'A lot of water costs much, even for a small rise.'))
  ];
  var GAMES = [
    { id: 'rise', task: 'p12hc-t1', name: q('Vật nào nóng hơn', 'Which warms more'), rule: q('Lấy nhiệt chia cho khối lượng nhân c. Số c tính bằng J/(kg·K).', 'Divide heat by mass times c. The unit of c is J/(kg·K).'), cases: RISES },
    { id: 'heat', task: 'p12hc-t2', name: q('Tốn bao nhiêu nhiệt', 'How much heat'), rule: q('Nước cần 4,2 kJ cho mỗi kg, mỗi độ. Nhân với số kg, rồi nhân với số độ tăng.', 'Water needs 4.2 kJ per kg per degree. Multiply by kg, then by the rise.'), cases: NEEDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function rect(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function tube(x, top) { return rect(x - 13, 34, 26, 130, '#fff') + '<rect x="' + (x - 7) + '" y="' + top + '" width="14" height="' + (174 - top) + '" fill="' + RED + '"/>' + '<circle cx="' + x + '" cy="184" r="27" fill="' + RED + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 158, '?', RED, 72);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'rise') return s + tube(120, n === 0 ? 54 : 110) + tube(280, n === 2 ? 54 : 110) + big(120, 256, 'A', INK, 32) + big(280, 256, 'B', INK, 32) + '</g>';
    var h = [44, 88, 176][n];
    return s + rect(110, 236 - h, 80, h, '#fb923c') + path('M90,238 H310', INK, 4) + big(260, 160, String(HEATS[n]), RED, 48) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-heat-capacity-w', '.p12hc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12hc .wk-seg{flex-wrap:wrap}.p12hc .wk-seg button{min-height:46px;min-width:48px}.p12hc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12hc'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, RISES: RISES, NEEDS: NEEDS, up: up, need: need, HEATS: HEATS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-heat-capacity/heat-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
