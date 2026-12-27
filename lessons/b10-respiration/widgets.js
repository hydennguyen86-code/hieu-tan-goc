/* Widget for b10-respiration: (1) ATP gained from glucose; (2) where each stage happens.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (ATP|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  var STAGE = { split: { atp: 2, place: 0 }, link: { atp: 0, place: 1 }, krebs: { atp: 2, place: 1 }, chain: { atp: 28, place: 2 } };
  /** ATP from one glucose, given the stages that can run. */
  function yieldOf(on) { return on.reduce(function (s, k) { return s + STAGE[k].atp; }, 0); }
  function found(c) { return c.game === 'atp' ? c.n * yieldOf(c.on) : STAGE[c.stage].place; }
  var ALL = ['split', 'link', 'krebs', 'chain'];
  function count(id, n, on, keys, answer, ask, why) { return { id: id, game: 'atp', n: n, on: on, keys: keys, opts: keys.map(function (k) { return q(k + ' ATP', 'about ' + k + ' ATP'); }), answer: answer, ask: ask, why: why }; }
  var CELLS = [
    count('g1', 1, ALL, [32, 2, 4], 0, q('Tế bào cơ đủ oxygen đốt 1 glucose. Thu được khoảng bao nhiêu?', 'A muscle cell with plenty of oxygen burns 1 glucose. About how much does it gain?'), q('Cả bốn chặng đều chạy: 2 + 2 + 28.', 'All the stages run: 2 + 2 + 28.')),
    count('g2', 1, ['split'], [32, 30, 2], 2, q('Nấm men bị nhốt kín, hết oxygen, dùng 1 glucose. Thu được bao nhiêu?', 'Yeast shut in with no oxygen uses 1 glucose. How much does it gain?'), q('Chỉ còn đường phân chạy.', 'Just glycolysis still runs.')),
    count('g3', 5, ['split'], [160, 5, 10], 2, q('Hồng cầu người không có ti thể, dùng 5 glucose. Thu được bao nhiêu?', 'A human red cell has no mitochondria and uses 5 glucose. How much does it gain?'), q('Không ti thể thì mỗi glucose chỉ cho 2.', 'With no mitochondria each glucose gives just 2.')),
    count('g4', 3, ALL, [32, 96, 6], 1, q('Tế bào gan đủ oxygen đốt 3 glucose. Thu được khoảng bao nhiêu?', 'A liver cell with plenty of oxygen burns 3 glucose. About how much does it gain?'), q('Ba lần 32.', 'Three times 32.')),
    count('g5', 8, ['split'], [8, 16, 256], 1, q('Cơ chân thiếu oxygen lúc chạy nước rút, dùng 8 glucose. Thu được bao nhiêu?', 'A sprinter’s leg muscle, short of oxygen, uses 8 glucose. How much does it gain?'), q('Không đủ oxygen thì mỗi glucose cho 2.', 'Without enough oxygen each glucose gives 2.')),
    count('g6', 2, ALL, [64, 4, 34], 0, q('Tế bào não đủ oxygen đốt 2 glucose. Thu được khoảng bao nhiêu?', 'A brain cell with plenty of oxygen burns 2 glucose. About how much does it gain?'), q('Hai lần 32.', 'Two times 32.'))
  ];
  var ROOMS = [q('Bào tương', 'Cytosol'), q('Chất nền ti thể', 'Mitochondrial matrix'), q('Màng trong ti thể', 'Inner membrane')];
  function step(id, stage, answer, ask, why) { return { id: id, game: 'place', stage: stage, opts: ROOMS, answer: answer, ask: ask, why: why }; }
  var STEPS = [
    step('r1', 'chain', 2, q('Oxygen nhận electron rồi thành nước. Ở đâu?', 'Oxygen takes electrons and becomes water. Where?'), q('Chuỗi truyền electron gắn trên màng trong.', 'The electron transport chain sits in the inner membrane.')),
    step('r2', 'split', 0, q('Glucose 6 carbon bị bẻ thành hai mảnh 3 carbon. Ở đâu?', 'A 6-carbon glucose is split into two 3-carbon pieces. Where?'), q('Đường phân chạy ngoài ti thể.', 'Glycolysis runs outside the mitochondrion.')),
    step('r3', 'split', 0, q('Hồng cầu không có ti thể mà vẫn làm ra được 2 ATP. Ở đâu?', 'A red cell has no mitochondria, yet it still makes 2 ATP. Where?'), q('Đường phân không cần oxygen, không cần ti thể.', 'Glycolysis needs neither oxygen nor mitochondria.')),
    step('r4', 'krebs', 1, q('Chu trình Krebs nhả CO₂. Ở đâu?', 'The Krebs cycle lets CO₂ go. Where?'), q('Enzyme của chu trình trôi trong chất nền.', 'The enzymes of the cycle float in the matrix.')),
    step('r5', 'link', 1, q('Pyruvate mất một CO₂ để thành acetyl-CoA. Ở đâu?', 'Pyruvate loses one CO₂ to become acetyl-CoA. Where?'), q('Pyruvate phải vào trong ti thể đã.', 'Pyruvate has to get inside first.')),
    step('r6', 'chain', 2, q('Cối xay ATP quay nhờ dòng H⁺, làm ra nhiều ATP nhất. Ở đâu?', 'The ATP mill is turned by a flow of H⁺ and makes the most ATP. Where?'), q('H⁺ dồn ở một phía của màng rồi chảy về.', 'H⁺ is piled up on one side of the membrane and flows back.'))
  ];
  var GAMES = [
    { id: 'atp', task: 'b10re-t1', name: q('Thu được bao nhiêu?', 'How much is gained?'), rule: q('Đủ oxygen và có ti thể: khoảng 32 ATP mỗi glucose. Thiếu một trong hai: 2 ATP.', 'With oxygen and mitochondria: about 32 ATP per glucose. Missing either: 2 ATP.'), cases: CELLS },
    { id: 'place', task: 'b10re-t2', name: q('Việc này ở phòng nào?', 'Which room is it in?'), rule: q('Ti thể có hai lớp màng; bên trong cùng là chất nền.', 'A mitochondrion has two membranes; the innermost space is the matrix.'), cases: STEPS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  /** Mitochondrion centred at x, y; k = scale; hot = 1 lights the matrix, 2 lights the inner membrane. */
  function mito(x, y, k, hot) {
    var X = function (v) { return r1(x + v * k); }, Y = function (v) { return r1(y + v * k); };
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r1(100 * k) + '" ry="' + r1(52 * k) + '" fill="#fed7aa" stroke="#c2410c" stroke-width="4"/><path class="inner" d="M' + X(-84) + ',' + Y(0) + ' Q' + X(-80) + ',' + Y(-34) + ' ' + X(-46) + ',' + Y(-38) + ' V' + Y(12) + ' H' + X(-32) + ' V' + Y(-41) + ' H' + X(-4) + ' V' + Y(12) + ' H' + X(10) + ' V' + Y(-41) + ' H' + X(38) + ' V' + Y(12) + ' H' + X(52) + ' V' + Y(-36) + ' Q' + X(82) + ',' + Y(-30) + ' ' + X(84) + ',' + Y(0) + ' Q' + X(74) + ',' + Y(40) + ' ' + x + ',' + Y(41) + ' Q' + X(-74) + ',' + Y(40) + ' ' + X(-84) + ',' + Y(0) + ' Z" fill="' + (hot === 1 ? '#fde047' : '#fff7ed') + '" stroke="' + (hot === 2 ? '#dc2626' : '#c2410c') + '" stroke-width="' + (hot === 2 ? 7 : 3) + '"/>';
  }
  function sugar(x, y) { return '<polygon class="sugar" points="' + [0, 1, 2, 3, 4, 5].map(function (i) { return r1(x + 15 * Math.cos(i * Math.PI / 3)) + ',' + r1(y + 15 * Math.sin(i * Math.PI / 3)); }).join(' ') + '" fill="#f9a8d4" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="' + (done && c.game === 'place' && found(c) === 0 ? '#fde047' : '#e0f2fe') + '"/>', n = found(c), i;
    if (c.game === 'atp') {
      for (i = 0; i < c.n; i++) s += sugar(200 + (i - (c.n - 1) / 2) * 42, 40);
      s += c.on.length > 1 ? mito(200, 138, 1.1, 0) : '<g opacity="0.3">' + mito(200, 138, 1.1, 0) + '</g>' + path('M96,84 L304,192', RED, 8);
      return s + (done ? '<g class="found" data-n="' + n + '">' + big(200, 250, c.n + ' × ' + n / c.n + ' = ' + n, RED, 30) + '</g>' : '');
    }
    return s + (done ? '<g class="found" data-n="' + n + '">' + mito(200, 140, 1.6, n) + '</g>' : mito(200, 140, 1.6, 0));
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-respiration-w', '.b10re .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10re .wk-seg{flex-wrap:wrap}.b10re .wk-seg button{min-height:46px;min-width:48px}.b10re .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10re'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, CELLS: CELLS, STEPS: STEPS, yieldOf: yieldOf, mito: mito, sugar: sugar, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-respiration/mito-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
