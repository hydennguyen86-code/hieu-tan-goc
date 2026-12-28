/* Widget for c12-sweetener: (1) which family a name on a label belongs to; (2) how much replaces a spoon of sugar.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (g|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** label game: kind 0 sugar, 1 sugar alcohol, 2 strong sweetener. dose game: s = sweetness against sucrose = 1. */
  function found(c) { return c.game === 'label' ? c.kind : (c.s >= 50 ? 0 : c.s >= 0.9 ? 1 : 2); }
  var LABEL = [q('Vẫn là đường', 'Still sugar'), q('Đường rượu (polyol)', 'A sugar alcohol'), q('Chất ngọt mạnh', 'A strong sweetener')];
  function g1(id, kind, answer, vi, e, why) { return { id: id, game: 'label', kind: kind, opts: LABEL, answer: answer, ask: q(vi, e), why: why }; }
  var LABELS = [
    g1('a1', 0, 0, 'Siro bắp giàu fructose', 'High-fructose corn syrup', q('Fructose và glucose đều là đường.', 'Fructose and glucose are both sugars.')),
    g1('a2', 2, 2, 'Aspartame, mã 951', 'Aspartame, code 951', q('Chỉ cần vài phần trăm gam cho cả ly.', 'A few hundredths of a gram does for a glass.')),
    g1('a3', 2, 2, 'Sucralose, mã 955', 'Sucralose, code 955', q('Tên có đuôi -ose như đường, mà không phải đường.', 'The name ends in -ose like a sugar, but it is not one.')),
    g1('a4', 1, 1, 'Xylitol, mã 967', 'Xylitol, code 967', q('Đuôi -ol: phân tử có nhiều nhóm OH.', 'Ends in -ol: the molecule has many OH groups.')),
    g1('a5', 1, 1, 'Sorbitol, mã 420', 'Sorbitol, code 420', q('Có sẵn trong trái lê, trái mận.', 'Found naturally in pears and plums.')),
    g1('a6', 0, 0, 'Mật ong', 'Honey', q('Thiên nhiên, mà phần lớn vẫn là đường.', 'Natural, yet mostly sugar.'))
  ];
  var DOSE = [q('Vài hạt li ti là đủ', 'A few tiny grains'), q('Cũng cỡ một muỗng', 'About a spoonful too'), q('Phải nhiều hơn một muỗng', 'More than a spoonful')];
  function g2(id, s, answer, vi, e, why) { return { id: id, game: 'dose', s: s, opts: DOSE, answer: answer, ask: q(vi, e), why: why }; }
  var DOSES = [
    g2('b1', 0.2, 2, 'Đường sữa (lactose), ngọt bằng một phần năm đường', 'Milk sugar (lactose), one fifth as sweet', q('Vì vậy sữa có đường sẵn mà uống không thấy ngọt lắm.', 'That is why milk holds sugar yet tastes barely sweet.')),
    g2('b2', 300, 0, 'Saccharin, ngọt gấp vài trăm lần', 'Saccharin, a few hundred times as sweet', q('Dùng dư một chút là thấy đắng.', 'Just a little too much and it turns bitter.')),
    g2('b3', 250, 0, 'Chất ngọt tách từ lá cỏ ngọt, gấp vài trăm lần', 'The sweetener from stevia leaves, a few hundred times', q('Lấy từ cây, nhưng cũng là chất ngọt mạnh.', 'It comes from a plant, but it is a strong sweetener too.')),
    g2('b4', 1, 1, 'Xylitol, ngọt gần bằng đường', 'Xylitol, about as sweet as sugar', q('Thay ngang muỗng nên bánh kẹo không bị hụt khối.', 'It swaps spoon for spoon, so sweets keep their bulk.')),
    g2('b5', 1, 1, 'Đường nâu, ngọt gần bằng đường trắng', 'Brown sugar, about as sweet as white', q('Nó là đường trắng còn dính chút mật mía.', 'It is white sugar with a little molasses.')),
    g2('b6', 0.6, 2, 'Sorbitol, ngọt hơn nửa đường một chút', 'Sorbitol, a little over half as sweet', q('Kẹo dùng nó phải cho nhiều, nên dễ đau bụng.', 'Sweets need a lot of it, so it can upset the stomach.'))
  ];
  var GAMES = [
    { id: 'label', task: 'c12sw-t1', name: q('Đọc nhãn', 'Read the label'), rule: q('Trên nhãn có chữ này. Nó thuộc nhóm nào?', 'The label says this. Which family is it?'), cases: LABELS },
    { id: 'dose', task: 'c12sw-t2', name: q('Thay một muỗng đường', 'Swap one spoon of sugar'), rule: q('Muốn ngọt bằng một muỗng đường thì cần chừng nào?', 'To match one spoonful of sugar, how much is needed?'), cases: DOSES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c), i;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'label') {
      if (n < 2) s += '<path d="M200,52 L276,96 V180 L200,224 L124,180 V96 Z" fill="' + (n ? '#bbf7d0' : '#fff') + '" stroke="' + INK + '" stroke-width="8"/>';
      if (n === 1) s += path('M276,96 L316,72 M276,180 L316,204 M124,96 L84,72 M124,180 L84,204', GREEN, 9);
      if (n === 2) s += path('M200,40 V236 M102,138 H298 M130,68 L270,208 M270,68 L130,208', ORANGE, 12) + '<circle cx="200" cy="138" r="42" fill="#fed7aa" stroke="' + INK + '" stroke-width="7"/>';
      return s + '</g>';
    }
    s += path('M226,150 H352', INK, 14) + '<ellipse cx="148" cy="150" rx="82" ry="50" fill="#e2e8f0" stroke="' + INK + '" stroke-width="8"/>';
    if (n === 0) for (i = 0; i < 3; i++) s += '<circle cx="' + (126 + i * 22) + '" cy="150" r="6" fill="' + ORANGE + '"/>';
    if (n > 0) s += '<ellipse cx="148" cy="146" rx="60" ry="32" fill="#fff" stroke="' + INK + '" stroke-width="5"/>';
    if (n === 2) s += '<path d="M92,130 Q148,20 204,130 Z" fill="#fff" stroke="' + INK + '" stroke-width="6"/>';
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-sweetener-w', '.c12sw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12sw .wk-seg{flex-wrap:wrap}.c12sw .wk-seg button{min-height:46px;min-width:48px}.c12sw .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12sw'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, LABELS: LABELS, DOSES: DOSES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-sweetener/label-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
