/* Widget for b11-bone: (1) what adds to or takes from bone; (2) which foods hold calcium.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mg|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** bank game: d = change in bone (+ stored, - taken out). food game: mg = rough calcium in one usual helping. */
  function found(c) { return c.game === 'bank' ? (c.d > 0 ? 0 : c.d < 0 ? 2 : 1) : (c.mg > 200 ? 0 : c.mg < 30 ? 1 : 2); }
  var BANK = [q('Gửi thêm vào xương', 'Paid into bone'), q('Không ảnh hưởng', 'No effect'), q('Rút khỏi xương', 'Taken out of bone')];
  function g1(id, d, answer, vi, e, why) { return { id: id, game: 'bank', d: d, opts: BANK, answer: answer, ask: q(vi, e), why: why }; }
  var BANKS = [
    g1('a1', 1, 0, 'Nhảy dây đều đặn', 'Skipping rope regularly', q('Mỗi cú chạm đất là một lời nhắc: xây thêm.', 'Each landing is a reminder: build more.')),
    g1('a2', -1, 2, 'Nằm liệt giường mấy tháng', 'Months spent lying in bed', q('Không có gì đè lên, xương bị gỡ bớt.', 'With nothing pressing on it, bone is taken away.')),
    g1('a3', -1, 2, 'Hút thuốc nhiều năm', 'Smoking for many years', q('Khói thuốc làm việc xây xương chậm lại.', 'Smoke slows the building of bone.')),
    g1('a4', 0, 1, 'Cắt tóc thật ngắn', 'Having your hair cut very short', q('Tóc và xương không dính gì nhau.', 'Hair and bone have nothing to do with each other.')),
    g1('a5', 0, 1, 'Đổi sang gối mới', 'Switching to a new pillow', q('Cái gối không làm xương dày hay mỏng.', 'A pillow makes bone neither thicker nor thinner.')),
    g1('a6', 1, 0, 'Chạy chơi ngoài trời, ăn đủ chất', 'Running about outdoors and eating well', q('Có lực đè, có nắng, có nguyên liệu.', 'There is load, sunshine and raw material.'))
  ];
  var FOOD = [q('Nhiều calcium', 'Plenty of calcium'), q('Gần như không có', 'Almost none'), q('Có một ít', 'A little')];
  function g2(id, mg, answer, vi, e, why) { return { id: id, game: 'food', mg: mg, opts: FOOD, answer: answer, ask: q(vi, e), why: why }; }
  var FOODS = [
    g2('b1', 50, 2, 'Một chén bông cải xanh', 'A bowl of broccoli', q('Mỗi thứ rau góp một ít, cộng lại cũng đáng kể.', 'Each vegetable adds a little, and it mounts up.')),
    g2('b2', 320, 0, 'Cá nhỏ kho rục, ăn luôn xương', 'Small fish stewed soft, bones and all', q('Ăn xương cá là ăn calcium.', 'Eating fish bones is eating calcium.')),
    g2('b3', 280, 0, 'Một ly sữa', 'A glass of milk', q('Người không uống được sữa thì chọn cá nhỏ, đậu hũ.', 'If milk disagrees with you, try small fish or tofu.')),
    g2('b4', 5, 1, 'Một lon nước ngọt có ga', 'A can of fizzy drink', q('Lại còn chiếm chỗ của món khác.', 'And it takes the place of something better.')),
    g2('b5', 8, 1, 'Một chén cơm trắng', 'A bowl of white rice', q('Cơm cho năng lượng, không cho calcium.', 'Rice gives energy, not calcium.')),
    g2('b6', 55, 2, 'Một trái cam', 'An orange', q('Có chút calcium, và nhiều vitamin C.', 'Some calcium, and a lot of vitamin C.'))
  ];
  var GAMES = [
    { id: 'bank', task: 'b11xg-t1', name: q('Gửi vào hay rút ra', 'Paid in or taken out'), rule: q('Việc này làm gì với xương?', 'What does this do to bone?'), cases: BANKS },
    { id: 'food', task: 'b11xg-t2', name: q('Món nào nhiều calcium', 'Which food has calcium'), rule: q('Món này có nhiều calcium không?', 'Does this have much calcium?'), cases: FOODS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, k;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'bank') {
      k = n === 0 ? 34 : n === 1 ? 22 : 10;
      return s + '<rect x="120" y="50" width="160" height="174" rx="16" fill="#fda4af"/><rect x="120" y="50" width="' + k + '" height="174" fill="#fef3c7"/><rect x="' + (280 - k) + '" y="50" width="' + k + '" height="174" fill="#fef3c7"/>' + path('M120,50 V224 M280,50 V224 M' + (120 + k) + ',50 V224 M' + (280 - k) + ',50 V224', INK, 4) + '</g>';
    }
    k = n === 0 ? 6 : n === 1 ? 0 : 2;
    for (i = 0; i < 6; i++) s += '<circle cx="' + (110 + (i % 3) * 90) + '" cy="' + (92 + Math.floor(i / 3) * 90) + '" r="30" fill="' + (i < k ? '#fde68a' : '#e2e8f0') + '" stroke="' + (i < k ? ORANGE : '#cbd5e1') + '" stroke-width="7"/>';
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-bone-w', '.b11xg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11xg .wk-seg{flex-wrap:wrap}.b11xg .wk-seg button{min-height:46px;min-width:48px}.b11xg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11xg'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, BANKS: BANKS, FOODS: FOODS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-bone/bank', mount);
})(typeof window !== 'undefined' ? window : globalThis);
