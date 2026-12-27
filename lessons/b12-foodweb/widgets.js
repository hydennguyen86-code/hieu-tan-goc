/* Widget for b12-foodweb: (1) trophic level in a chain; (2) which of two chains passes on more energy.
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
  /** level game: place of the marked creature in its chain. more game: fewer steps from the plants leaves more energy. */
  function level(c) { return c.pos; }
  function left(n) { return Math.pow(0.1, n); }
  function more(c) { var d = left(c.L) - left(c.R); return Math.abs(d) < 1e-9 ? 2 : d > 0 ? 0 : 1; }
  function found(c) { return c.game === 'level' ? level(c) : more(c); }
  var LT = [q('Bậc một', 'Level one'), q('Bậc hai', 'Level two'), q('Bậc ba', 'Level three')];
  function v(id, pos, a, e, answer, why) { return { id: id, game: 'level', pos: pos, opts: LT, answer: answer, ask: q(a, e), why: why }; }
  var LEVELS = [
    v('a1', 0, 'Rong nuôi ốc, ốc nuôi vịt. Rong ở bậc nào?', 'Pondweed feeds snails, snails feed ducks. Where is pondweed?', 0, q('Rong tự làm ra thức ăn.', 'Pondweed makes its own food.')),
    v('a2', 2, 'Cải nuôi sâu, sâu nuôi chim sẻ. Chim sẻ ở bậc nào?', 'Cabbage feeds grubs, grubs feed sparrows. Where are sparrows?', 2, q('Cải, sâu, rồi mới tới sẻ.', 'Cabbage, grub, then sparrow.')),
    v('a3', 2, 'Lúa nuôi châu chấu, châu chấu nuôi ếch, ếch nuôi rắn. Ếch ở bậc nào?', 'Rice feeds grasshoppers, they feed frogs, frogs feed snakes. Where are frogs?', 2, q('Ếch ăn con đã ăn lúa.', 'A frog eats what ate the rice.')),
    v('a4', 1, 'Tảo nuôi trai, trai nuôi cua. Trai ở bậc nào?', 'Algae feed mussels, mussels feed crabs. Where are mussels?', 1, q('Trai ăn thẳng tảo.', 'Mussels eat algae directly.')),
    v('a5', 1, 'Cỏ nuôi trâu, trâu nuôi con ve. Trâu ở bậc nào?', 'Grass feeds a buffalo, the buffalo feeds a tick. Where is the buffalo?', 1, q('Trâu ăn thẳng cỏ.', 'A buffalo eats grass directly.')),
    v('a6', 0, 'Dâu nuôi tằm, tằm nuôi kiến. Dâu ở bậc nào?', 'Mulberry feeds silkworms, silkworms feed ants. Where is mulberry?', 0, q('Cây xanh luôn đứng đầu chuỗi.', 'Green plants always start the chain.'))
  ];
  var MT = [q('Bên trái', 'The left'), q('Bên phải', 'The right'), q('Gần như nhau', 'About the same')];
  function m(id, L, R, a, e, answer, why) { return { id: id, game: 'more', L: L, R: R, opts: MT, answer: answer, ask: q(a, e), why: why }; }
  var MORES = [
    m('b1', 1, 1, 'Cùng một bãi cỏ. Trái: nuôi trâu. Phải: nuôi bò. Đàn nào nhận nhiều năng lượng hơn?', 'The same pasture. Left: buffalo. Right: cattle. Which herd gets more energy?', 2, q('Cả hai cùng ăn thẳng cỏ.', 'Both eat the grass directly.')),
    m('b2', 1, 2, 'Cùng một ruộng ngô. Trái: người ăn ngô. Phải: gà ăn ngô, người ăn gà. Bên nào người được nhiều hơn?', 'The same corn field. Left: people eat corn. Right: hens eat corn, people eat hens. Who gets more?', 0, q('Bên phải mất thêm một lần ở con gà.', 'On the right the hens take a cut.')),
    m('b3', 1, 3, 'Cùng một vùng tảo. Trái: cá ăn tảo. Phải: cá ăn cá nhỏ, cá nhỏ ăn tôm, tôm ăn tảo. Bên nào nhận nhiều hơn?', 'The same algae. Left: fish that eat algae. Right: fish that eat small fish that eat shrimp that eat algae. Who gets more?', 0, q('Dây bên phải dài hơn hai khúc.', 'The right chain is two links longer.')),
    m('b4', 2, 1, 'Cùng một kho thóc. Trái: rắn ăn chuột. Phải: chuột ăn thóc. Loài nào nhận nhiều hơn?', 'The same rice store. Left: snakes that eat mice. Right: mice that eat rice. Who gets more?', 1, q('Chuột đứng gần cây hơn.', 'Mice stand closer to the plant.')),
    m('b5', 3, 2, 'Cùng một rừng cây. Trái: diều hâu ăn rắn. Phải: rắn ăn chuột. Loài nào nhận nhiều hơn?', 'The same forest. Left: hawks that eat snakes. Right: snakes that eat mice. Who gets more?', 1, q('Càng lên cao càng ít.', 'The higher, the less.')),
    m('b6', 1, 1, 'Cùng một ruộng lúa. Trái: châu chấu ăn lá. Phải: sâu ăn lá. Bên nào có thể nhận nhiều hơn?', 'The same rice field. Left: grasshoppers on leaves. Right: grubs on leaves. Who could get more?', 2, q('Hai loài đứng cùng một bậc.', 'Both stand on the same level.'))
  ];
  var GAMES = [
    { id: 'level', task: 'b12fw-t1', name: q('Bậc nào', 'Which level'), rule: q('Cây xanh là bậc một. Mỗi lần bị ăn thì lên một bậc.', 'Green plants are level one. Each time something is eaten, go up one.'), cases: LEVELS },
    { id: 'more', task: 'b12fw-t2', name: q('Ai được nhiều', 'Who gets more'), rule: q('Đếm số lần ăn tính từ cây xanh. Mỗi lần đều hao đi rất nhiều.', 'Count the meals from the green plant. Each one loses a lot.'), cases: MORES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function block(x, y, w, c, on) { return '<rect x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="42" rx="5" fill="' + c + '" stroke="' + (on ? RED : INK) + '" stroke-width="' + (on ? 7 : 3) + '"/>'; }
  var TINT = ['#4ade80', '#fde047', '#fb923c', '#f87171'], WIDE = [156, 88, 48, 24];
  function tower(x, n, on) { var s = '', i; for (i = 0; i <= n; i += 1) s += block(x, 190 - i * 46, WIDE[i], TINT[i], on && i === n); return s; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    s += path('M20,236 H380', INK, 4);
    if (c.game === 'more') {
      s += path('M200,40 V226', '#94a3b8', 3);
      if (!done) return s + block(106, 190, 156, TINT[0], false) + block(294, 190, 156, TINT[0], false) + big(106, 140, '?', RED, 60) + big(294, 140, '?', RED, 60);
      return s + '<g class="found" data-n="' + n + '">' + tower(106, c.L, n !== 1) + tower(294, c.R, n !== 0) + '</g>';
    }
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    for (i = 0; i < 3; i += 1) s += '<rect x="' + 120 + '" y="' + (190 - i * 58) + '" width="' + (200 - i * 56) + '" height="46" rx="6" fill="' + (i === n ? TINT[i] : '#e2e8f0') + '" stroke="' + INK + '" stroke-width="' + (i === n ? 6 : 3) + '"/>';
    return s + path('M52,' + (213 - n * 58) + ' H104 M88,' + (199 - n * 58) + ' L104,' + (213 - n * 58) + ' L88,' + (227 - n * 58), RED, 8) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-foodweb-w', '.b12fw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12fw .wk-seg{flex-wrap:wrap}.b12fw .wk-seg button{min-height:46px;min-width:48px}.b12fw .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12fw'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, LEVELS: LEVELS, MORES: MORES, level: level, more: more, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-foodweb/level-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
