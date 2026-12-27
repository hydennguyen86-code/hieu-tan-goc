/* Widget for b12-beyond-mendel: (1) blood type from two letters; (2) which inheritance pattern.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** blood game: A and B both show, O shows just when alone. pattern game: many shades = many genes; both colours seen = codominance; a middle colour = incomplete dominance. */
  function blood(c) { var a = (c.g.indexOf('A') >= 0), b = (c.g.indexOf('B') >= 0); return a && b ? 2 : b ? 1 : 0; }
  function pattern(c) { return c.shades ? 2 : c.both ? 1 : 0; }
  function found(c) { return c.game === 'blood' ? blood(c) : pattern(c); }
  var BT = [q('Nhóm A', 'Type A'), q('Nhóm B', 'Type B'), q('Nhóm AB', 'Type AB')];
  function m(id, g, v, e, answer, why) { return { id: id, game: 'blood', g: g, opts: BT, answer: answer, ask: q(v + '. Bé nhóm máu gì?', e + '. What is the baby’s blood type?'), why: why }; }
  var BLOODS = [
    m('a1', 'AO', 'Bé nhận chữ A từ bố, chữ O từ mẹ', 'The baby gets A from Dad and O from Mum', 0, q('O không gắn thêm gì nên A hiện ra.', 'O adds nothing, so A shows.')),
    m('a2', 'AB', 'Bé nhận chữ A từ bố, chữ B từ mẹ', 'The baby gets A from Dad and B from Mum', 2, q('Trên hồng cầu có cả hai dấu.', 'Both marks are on the red cells.')),
    m('a3', 'BA', 'Bé nhận chữ B từ bố, chữ A từ mẹ', 'The baby gets B from Dad and A from Mum', 2, q('Chữ nào từ ai cũng như nhau.', 'It makes no difference who gave which.')),
    m('a4', 'BB', 'Bé nhận chữ B từ cả hai', 'The baby gets B from both', 1, q('Chỉ có dấu B.', 'There is just the B mark.')),
    m('a5', 'OB', 'Bé nhận chữ O từ bố, chữ B từ mẹ', 'The baby gets O from Dad and B from Mum', 1, q('B che được O.', 'B hides O.')),
    m('a6', 'AA', 'Bé nhận chữ A từ cả hai', 'The baby gets A from both', 0, q('Nhìn nhóm máu thì không phân biệt được với AO.', 'By blood type alone it looks the same as AO.'))
  ];
  var PT = [q('Màu ở giữa', 'A colour in between'), q('Cả hai cùng hiện', 'Both show'), q('Nhiều gene cộng lại', 'Many genes add up')];
  function r(id, both, shades, cs, v, e, answer, why) { return { id: id, game: 'pattern', both: both, shades: shades, cs: cs, opts: PT, answer: answer, ask: q(v + '. Kiểu nào?', e + '. Which pattern?'), why: why }; }
  var PATTERNS = [
    r('b1', false, true, ['#fde7d0', '#7c4a21'], 'Da người có đủ sắc độ từ nhạt tới đậm', 'Human skin comes in every shade from light to dark', 2, q('Hơn một trăm chỗ trên DNA góp phần.', 'Over a hundred places in the DNA play a part.')),
    r('b2', false, false, ['#ef4444', '#ffffff', '#f9a8d4'], 'Hoa mõm chó đỏ lai trắng ra hoa hồng', 'A red snapdragon crossed with a white one gives pink', 0, q('Một bản gene đỏ chỉ làm được nửa lượng sắc tố.', 'One red copy makes half as much pigment.')),
    r('b3', false, false, ['#1f2937', '#ffffff', '#94a3b8'], 'Gà lông đen lai lông trắng ra lông xám xanh', 'A black hen crossed with a white cock gives blue-grey chicks', 0, q('Cả bộ lông một màu xám, không đen cũng không trắng.', 'All the feathers are grey, neither black nor white.')),
    r('b4', true, false, ['#ef4444', '#3b82f6'], 'Người nhóm máu AB có cả dấu A lẫn dấu B', 'People of type AB carry both the A mark and the B mark', 1, q('Không dấu nào bị che, cũng không pha trộn.', 'Neither mark is hidden and they do not blend.')),
    r('b5', true, false, ['#b91c1c', '#ffffff'], 'Bò lông đỏ lai lông trắng ra bò có sợi đỏ xen sợi trắng', 'Red cattle crossed with white give calves with red and white hairs mixed', 1, q('Từng sợi lông vẫn đỏ hẳn hoặc trắng hẳn.', 'Each hair is still fully red or fully white.')),
    r('b6', false, true, ['#bbf7d0', '#166534'], 'Chiều cao cây bắp trải đều từ thấp tới cao', 'Corn plants range smoothly from short to tall', 2, q('Mỗi gene thêm vào một chút.', 'Each gene adds a little.'))
  ];
  var GAMES = [
    { id: 'blood', task: 'b12mx-t1', name: q('Bé máu gì', 'Baby’s blood type'), rule: q('A và B đều hiện ra. O chỉ hiện khi đứng với O.', 'A and B both show. O shows just when paired with O.'), cases: BLOODS },
    { id: 'pattern', task: 'b12mx-t2', name: q('Kiểu nào đây', 'Which pattern'), rule: q('Một màu mới ở giữa, hai màu cùng thấy, hay trải dài nhiều mức?', 'One new colour in between, both colours seen, or a long range of shades?'), cases: PATTERNS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, h;
    if (c.game === 'blood') {
      s += big(76, 156, c.g[0] + ' ' + c.g[1], INK, 46);
      if (!done) return s + big(270, 162, '?', RED, 64);
      s += '<g class="found" data-n="' + n + '">' + dot(270, 138, 62, '#ef4444') + dot(270, 138, 26, '#fca5a5');
      for (i = 0; i < 8; i += 1) { h = n === 2 ? i % 2 : n; var x = 270 + 84 * Math.cos(i * 0.7854), y = 138 + 84 * Math.sin(i * 0.7854); s += h ? '<rect x="' + (x - 11).toFixed(1) + '" y="' + (y - 11).toFixed(1) + '" width="22" height="22" fill="#3b82f6" stroke="' + INK + '" stroke-width="3"/>' : dot(x.toFixed(1), y.toFixed(1), 12, '#facc15'); }
      return s + '</g>';
    }
    s += '<rect x="60" y="30" width="90" height="70" rx="12" fill="' + c.cs[0] + '" stroke="' + INK + '" stroke-width="4"/><rect x="250" y="30" width="90" height="70" rx="12" fill="' + c.cs[1] + '" stroke="' + INK + '" stroke-width="4"/>';
    if (!done) return s + big(200, 206, '?', RED, 64);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) s += '<rect x="140" y="146" width="120" height="90" rx="12" fill="' + c.cs[2] + '" stroke="' + INK + '" stroke-width="4"/>';
    if (n === 1) for (i = 0; i < 8; i += 1) s += '<rect x="' + (120 + i * 20) + '" y="146" width="20" height="90" fill="' + c.cs[i % 2] + '" stroke="' + INK + '" stroke-width="2"/>';
    if (n === 2) for (i = 0; i < 7; i += 1) { h = [26, 52, 78, 96, 78, 52, 26][i]; s += '<rect x="' + (74 + i * 36) + '" y="' + (250 - h) + '" width="36" height="' + h + '" fill="#a78bfa" stroke="' + INK + '" stroke-width="3"/>'; }
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-beyond-mendel-w', '.b12mx .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12mx .wk-seg{flex-wrap:wrap}.b12mx .wk-seg button{min-height:46px;min-width:48px}.b12mx .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12mx'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, BLOODS: BLOODS, PATTERNS: PATTERNS, blood: blood, pattern: pattern, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-beyond-mendel/trait-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
