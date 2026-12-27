/* Widget for c10-hydrohalic: (1) which hydrogen halide boils at the higher temperature; (2) what dilute HCl does to this thing.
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
  /** boil game: which of two hydrogen halides boils at the higher temperature (boiling points in degrees C). drop game: gas = bubbles, sol = dissolves without gas. */
  var BP = { HF: 20, HCl: -85, HBr: -67, HI: -35 };
  function boil(c) { return BP[c.l] > BP[c.r] ? 0 : BP[c.l] < BP[c.r] ? 2 : 1; }
  function drop(c) { return c.gas ? 0 : c.sol ? 1 : 2; }
  function found(c) { return c.game === 'boil' ? boil(c) : drop(c); }
  var SIDE = [q('Bên trái', 'The left one'), q('Bằng nhau', 'Equal'), q('Bên phải', 'The right one')];
  function g1(id, l, r, answer, vi, e, why, m) { return { id: id, game: 'boil', l: l, r: r, m: m || 1, opts: SIDE, answer: answer, ask: q(vi, e), why: why }; }
  var BOILS = [
    g1('a1', 'HF', 'HI', 0, 'Trái: HF, phân tử nhỏ nhất. Phải: HI, to nhất.', 'Left: HF, the smallest molecule. Right: HI, the largest.', q('Các phân tử HF níu nhau bằng liên kết hydrogen.', 'HF molecules cling by hydrogen bonds.')),
    g1('a2', 'HCl', 'HBr', 2, 'Trái: HCl. Phải: HBr, nhiều electron hơn.', 'Left: HCl. Right: HBr, with more electrons.', q('Nhiều electron hơn thì hút nhau mạnh hơn.', 'More electrons means a stronger pull.')),
    g1('a3', 'HBr', 'HF', 2, 'Trái: HBr. Phải: HF.', 'Left: HBr. Right: HF.', q('HF lại thắng nhờ liên kết hydrogen.', 'HF wins again thanks to hydrogen bonds.')),
    g1('a4', 'HI', 'HI', 1, 'Trái: một bình HI. Phải: bình HI to gấp đôi.', 'Left: a flask of HI. Right: a flask of HI twice as big.', q('Lượng nhiều hay ít không đổi được nhiệt độ sôi.', 'The amount does not change the boiling point.'), 2),
    g1('a5', 'HCl', 'HCl', 1, 'Trái: HCl trong bình sắt. Phải: HCl trong bình nhựa.', 'Left: HCl in a steel tank. Right: HCl in a plastic tank.', q('Vẫn là cùng một chất.', 'It is still the same substance.')),
    g1('a6', 'HI', 'HCl', 0, 'Trái: HI. Phải: HCl.', 'Left: HI. Right: HCl.', q('HI có nhiều electron nhất nên hút nhau mạnh hơn HCl.', 'HI has the most electrons, so it pulls harder than HCl.'))
  ];
  var DR = [q('Sủi bọt khí', 'It fizzes'), q('Tan, không sủi', 'Dissolves, no fizz'), q('Không có gì', 'Nothing')];
  function g2(id, k, answer, vi, e, why) { return { id: id, game: 'drop', gas: k === 'gas', sol: k === 'sol', opts: DR, answer: answer, ask: q(vi, e), why: why }; }
  var DROPS = [
    g2('b1', '', 2, 'Dây đồng', 'Copper wire', q('Đồng không đẩy được H ra khỏi acid này.', 'Copper cannot push H out of this acid.')),
    g2('b2', 'gas', 0, 'Vỏ trứng', 'Eggshell', q('Vỏ trứng là CaCO₃, gặp acid thì nhả CO₂.', 'Eggshell is CaCO₃; acid frees CO₂ from it.')),
    g2('b3', 'gas', 0, 'Cây đinh sắt sạch', 'A clean iron nail', q('Sắt đẩy H ra thành khí H₂.', 'Iron pushes H out as H₂ gas.')),
    g2('b4', 'sol', 1, 'Lớp gỉ sắt', 'A layer of rust', q('Oxide gặp acid cho muối và nước, không có khí.', 'An oxide and an acid give salt and water, no gas.')),
    g2('b5', 'sol', 1, 'Bột vôi tôi Ca(OH)₂', 'Slaked lime powder, Ca(OH)₂', q('Base gặp acid cũng chỉ ra muối và nước.', 'A base and an acid also give just salt and water.')),
    g2('b6', '', 2, 'Thành cốc thuỷ tinh', 'The wall of a glass beaker', q('HCl không gặm được thuỷ tinh. Chỉ HF mới gặm.', 'HCl cannot eat glass. Just HF can.'))
  ];
  var GAMES = [
    { id: 'boil', task: 'c10hx-t1', name: q('Ai sôi muộn hơn', 'Which boils later'), rule: q('Bên nào phải ấm hơn mới sôi?', 'Which one has to be warmer to boil?'), cases: BOILS },
    { id: 'drop', task: 'c10hx-t2', name: q('Nhỏ HCl vào', 'Add a drop of HCl'), rule: q('Nhỏ dung dịch HCl loãng lên vật này thì thấy gì?', 'Dilute HCl drips on this. What do you see?'), cases: DROPS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, k, c, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (w || 5) + '"/>'; }
  var SIZE = { HF: 17, HCl: 24, HBr: 28, HI: 34 }, HUE = { HF: '#fde047', HCl: '#86efac', HBr: '#fb923c', HI: '#a78bfa' };
  function mol(x, y, f) { return dot(x + SIZE[f] + 7, y - 6, 12, '#fff') + dot(x, y, SIZE[f], HUE[f]); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'boil') {
      s += path('M200,28 V94 M200,180 V246', '#94a3b8', 5) + mol(70, 74, c.l) + mol(96, 172, c.l) + mol(276, 74, c.r) + mol(302, 172, c.r);
      if (!done) return s + big(200, 160, '?', RED, 68);
      var x = [96, 200, 304][n];
      return s + '<g class="found" data-n="' + n + '">' + (n === 1 ? path('M178,126 H222 M178,148 H222', GREEN, 11) : path('M' + (x - 24) + ',238 L' + (x - 6) + ',254 L' + (x + 26) + ',220', GREEN, 11)) + '</g>';
    }
    s += path('M70,96 V226 H270 V96', INK, 7) + '<rect x="75" y="136" width="190" height="86" fill="#cffafe"/>';
    s += '<rect x="' + (done && n === 1 ? 152 : 128) + '" y="' + (done && n === 1 ? 206 : 182) + '" width="' + (done && n === 1 ? 36 : 84) + '" height="' + (done && n === 1 ? 14 : 38) + '" rx="6" fill="#d6d3d1" stroke="' + INK + '" stroke-width="5"/>';
    s += '<path d="M170,34 Q192,66 184,82 Q170,98 156,82 Q148,66 170,34 Z" fill="#67e8f9" stroke="' + INK + '" stroke-width="5"/>';
    if (!done) return s + big(334, 180, '?', RED, 84);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) s += dot(112, 172, 8, '#fff', 4) + dot(138, 158, 7, '#fff', 4) + dot(170, 168, 8, '#fff', 4) + dot(202, 156, 7, '#fff', 4) + dot(230, 170, 8, '#fff', 4) + dot(124, 118, 7, '#fff', 4) + dot(214, 118, 7, '#fff', 4);
    return s + (n === 2 ? path('M312,132 L356,176 M356,132 L312,176', RED, 11) : path('M308,156 L326,174 L360,136', GREEN, 11)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c10-hydrohalic-w', '.c10hx .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c10hx .wk-seg{flex-wrap:wrap}.c10hx .wk-seg button{min-height:46px;min-width:48px}.c10hx .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c10hx'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, BOILS: BOILS, DROPS: DROPS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c10-hydrohalic/drop-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
