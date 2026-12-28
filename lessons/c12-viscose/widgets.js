/* Widget for c12-viscose: (1) where a fibre comes from; (2) how to care for a viscose shirt.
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
  function found(c) { return c.game === 'fibre' ? c.k : c.w; }
  var ENDS = [q('Sợi có sẵn trong cây', 'A ready-made plant fibre'), q('Cellulose hoà tan rồi kéo sợi', 'Cellulose dissolved, then spun'), q('Làm từ dầu mỏ', 'Made from oil')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'fibre', k: k, opts: ENDS, answer: answer, ask: q(vi, e), why: why }; }
  var FIBRES = [
    g1('a1', 0, 0, 'Áo bông', 'A cotton shirt', q('Trái bông nở ra là đã thấy sợi.', 'A cotton boll opens and the fibres are there.')),
    g1('a2', 2, 2, 'Vớ nylon', 'Nylon socks', q('Chất đầu của nylon lấy từ dầu mỏ.', 'Nylon starts from oil.')),
    g1('a3', 2, 2, 'Áo gió polyester', 'A polyester windbreaker', q('Polyester cùng loại nhựa với chai nước.', 'Polyester is the same plastic as drink bottles.')),
    g1('a4', 1, 1, 'Khăn lyocell làm từ gỗ khuynh diệp', 'A lyocell towel made from eucalyptus', q('Bột gỗ được hoà tan rồi phun thành sợi.', 'Wood pulp is dissolved and squirted into threads.')),
    g1('a5', 1, 1, 'Áo lót cupro làm từ xơ bông ngắn', 'A cupro lining made from short cotton fluff', q('Xơ ngắn quá không se được nên phải hoà tan.', 'Fluff too short to twist must be dissolved.')),
    g1('a6', 0, 0, 'Khăn trải bàn vải lanh', 'A linen tablecloth', q('Sợi lanh nằm sẵn trong thân cây.', 'Flax fibres lie ready in the stem.'))
  ];
  var MEANS = [q('Nên làm', 'Good idea'), q('Không ảnh hưởng', 'Makes no difference'), q('Dễ hỏng áo', 'May ruin it')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'care', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var CARE = [
    g2('b1', 2, 2, 'Vặn xoắn thật mạnh lúc áo đang ướt', 'Wringing it hard while wet', q('Sợi này ướt thì yếu đi nhiều.', 'This fibre is much weaker when wet.')),
    g2('b2', 0, 0, 'Giặt nước mát, chế độ nhẹ', 'Cool water, gentle cycle', q('Ít kéo giật thì áo giữ dáng.', 'Less tugging keeps the shape.')),
    g2('b3', 0, 0, 'Đọc nhãn trước khi giặt', 'Reading the label before washing', q('Có áo ghi chỉ được giặt khô.', 'Some labels say dry clean.')),
    g2('b4', 1, 1, 'Treo móc xanh thay vì móc đỏ', 'A blue hanger instead of a red one', q('Áo không biết màu móc.', 'A shirt does not mind hanger colours.')),
    g2('b5', 1, 1, 'Giặt vào thứ ba thay vì thứ tư', 'Washing on Tuesday, not Wednesday', q('Ngày nào thì nước cũng vậy.', 'Water is the same any day.')),
    g2('b6', 2, 2, 'Sấy thật nóng cho mau khô', 'Tumble drying very hot to save time', q('Nhiều áo loại này bị co lại.', 'Many such shirts shrink.'))
  ];
  var GAMES = [
    { id: 'fibre', task: 'c12vi-t1', name: q('Sợi từ đâu ra', 'Where fibres come from'), rule: q('Món này thuộc nhóm nào?', 'Which group is this?'), cases: FIBRES },
    { id: 'care', task: 'c12vi-t2', name: q('Giữ áo viscose', 'Caring for viscose'), rule: q('Làm vậy với áo viscose thì sao?', 'Is this good for a viscose shirt?'), cases: CARE }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fdf4ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'fibre') {
      if (n === 0) return s + path('M200,240 V130', '#15803d', 12) + '<circle cx="170" cy="104" r="34" fill="#fff" stroke="' + INK + '" stroke-width="7"/><circle cx="230" cy="104" r="34" fill="#fff" stroke="' + INK + '" stroke-width="7"/><circle cx="200" cy="76" r="34" fill="#fff" stroke="' + INK + '" stroke-width="7"/></g>';
      if (n === 1) return s + '<rect x="110" y="40" width="180" height="50" rx="8" fill="#fdba74" stroke="' + INK + '" stroke-width="7"/>' + path('M140,96 V236 M170,96 V236 M200,96 V236 M230,96 V236 M260,96 V236', '#a855f7', 7) + '</g>';
      return s + '<path d="M200,40 Q276,140 262,184 Q246,232 200,232 Q154,232 138,184 Q124,140 200,40 Z" fill="#1f2937" stroke="' + INK + '" stroke-width="7"/></g>';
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
    KL.ui.addStyle('c12-viscose-w', '.c12vi .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12vi .wk-seg{flex-wrap:wrap}.c12vi .wk-seg button{min-height:46px;min-width:48px}.c12vi .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12vi'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, FIBRES: FIBRES, CARE: CARE, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-viscose/fibre-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
