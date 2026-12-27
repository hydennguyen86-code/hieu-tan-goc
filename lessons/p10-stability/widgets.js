/* Widget for p10-stability: (1) what a thing does after a small push; (2) whether a change makes it harder or easier to topple.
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
  /** nudge game: up = change in height of the centre of gravity after a small push. firm game: t = (half base : height of G) compared with before. */
  function nudge(c) { return c.up > 0 ? 0 : c.up < 0 ? 2 : 1; }
  function firm(c) { var x = c.b / c.h; return x > 1.001 ? 0 : x < 0.999 ? 2 : 1; }
  function found(c) { return c.game === 'nudge' ? nudge(c) : firm(c); }
  var BACK = [q('Tự trở về', 'It comes back'), q('Nằm yên chỗ mới', 'It rests in the new spot'), q('Đi luôn', 'It keeps going')];
  function g1(id, shape, up, answer, vi, e, why) { return { id: id, game: 'nudge', shape: shape, up: up, opts: BACK, answer: answer, ask: q(vi, e), why: why }; }
  var PUSHES = [
    g1('a1', 'bowl', 1, 0, 'Viên bi nằm dưới đáy bát', 'A marble at the bottom of a bowl', q('Lệch đi là nó phải leo lên, nên lại lăn về.', 'Any shift means a climb, so it rolls back.')),
    g1('a2', 'dome', -1, 2, 'Viên bi đặt trên đỉnh bát úp', 'A marble on top of an upturned bowl', q('Lệch một chút là đã xuống thấp hơn, nó lăn tiếp.', 'A tiny shift is already lower, so it rolls on.')),
    g1('a3', 'pencil', -1, 2, 'Bút chì dựng đứng trên đầu nhọn', 'A pencil standing on its tip', q('Trọng tâm vừa lệch khỏi mũi nhọn là hạ xuống ngay.', 'Once the centre of gravity leaves the tip it drops.')),
    g1('a4', 'flat', 0, 1, 'Quả bóng trên sàn phẳng', 'A ball on a level floor', q('Lăn tới đâu trọng tâm cũng cao như thế.', 'Wherever it rolls, its centre stays at that height.')),
    g1('a5', 'flat', 0, 1, 'Cuộn giấy nằm ngang trên mặt bàn', 'A paper roll lying on its side on a table', q('Xoay kiểu nào thì tâm cuộn vẫn cách bàn một đoạn ấy.', 'However it turns, its centre keeps that distance from the table.')),
    g1('a6', 'hang', 1, 0, 'Bức tranh treo bằng một cái móc', 'A picture hanging from a hook', q('Đẩy lệch thì trọng tâm lên cao, thả ra nó đung đưa về.', 'Pushed aside its centre rises; let go and it swings back.'))
  ];
  var FIRM = [q('Khó đổ hơn', 'Harder to topple'), q('Như cũ', 'As before'), q('Dễ đổ hơn', 'Easier to topple')];
  function g2(id, b, h, answer, vi, e, why) { return { id: id, game: 'firm', b: b, h: h, opts: FIRM, answer: answer, ask: q(vi, e), why: why }; }
  var CHANGES = [
    g2('b1', 1, 1.5, 2, 'Xếp chồng sách nặng lên kệ trên cùng', 'Stack heavy books on the top shelf', q('Trọng tâm cả kệ bị kéo lên cao.', 'The centre of the whole shelf is pulled up.')),
    g2('b2', 2, 1, 0, 'Đứng dang hai chân ra khi xe buýt lắc', 'Stand with feet apart on a swaying bus', q('Vùng đỡ ở dưới rộng ra.', 'The area of support gets wider.')),
    g2('b3', 1, 0.6, 0, 'Đổ cát vào đáy bình hoa cao', 'Pour sand into the bottom of a tall vase', q('Phần nặng nằm sát đất.', 'The heavy part now sits near the ground.')),
    g2('b4', 1, 1, 1, 'Dán giấy màu quanh tháp gỗ', 'Wrap coloured paper round a wooden tower', q('Giấy nhẹ quá, trọng tâm gần như không nhúc nhích.', 'Paper is so light that the centre hardly moves.')),
    g2('b5', 2, 2, 1, 'Làm một tháp gỗ to gấp đôi, đúng dáng ấy', 'Build the tower twice as big in the same shape', q('Rộng gấp đôi nhưng cũng cao gấp đôi: góc đổ y nguyên.', 'Twice as wide but twice as tall: the toppling angle is unchanged.')),
    g2('b6', 0.4, 1.05, 2, 'Kiễng gót lên', 'Go up on tiptoe', q('Chỗ chạm đất chỉ còn mấy đầu ngón chân.', 'Just the toes still touch the ground.'))
  ];
  var GAMES = [
    { id: 'nudge', task: 'p10sb-t1', name: q('Đẩy nhẹ một cái', 'A little push'), rule: q('Đẩy lệch một chút rồi buông. Nó sẽ thế nào?', 'Push it slightly and let go. What will it do?'), cases: PUSHES },
    { id: 'firm', task: 'p10sb-t2', name: q('Vững hay không', 'Firm or not'), rule: q('Làm thế này thì khó đổ hơn hay dễ đổ hơn?', 'Do this. Is it harder or easier to topple?'), cases: CHANGES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, k, c, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (w || 5) + '"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'nudge') {
      if (c.shape === 'bowl') s += path('M56,110 Q150,290 244,110', INK, 8) + dot(150, 179, 17, '#60a5fa');
      if (c.shape === 'dome') s += path('M56,224 Q150,44 244,224', INK, 8) + dot(150, 112, 17, '#60a5fa');
      if (c.shape === 'pencil') s += path('M56,224 H244', INK, 8) + '<path d="M150,218 L138,190 V86 H162 V190 Z" fill="#facc15" stroke="' + INK + '" stroke-width="5"/>';
      if (c.shape === 'flat') s += path('M56,204 H244', INK, 8) + dot(150, 166, 32, '#60a5fa');
      if (c.shape === 'hang') s += path('M150,62 L108,122 M150,62 L192,122', INK, 5) + dot(150, 58, 7, '#94a3b8') + '<rect x="96" y="122" width="108" height="92" rx="4" fill="#fde68a" stroke="' + INK + '" stroke-width="6"/>';
      if (!done) return s + big(326, 164, '?', RED, 84);
      return s + '<g class="found" data-n="' + n + '">' + (n === 0 ? path('M288,118 Q354,96 360,142 Q360,180 294,176 M312,158 L292,176 L312,194', GREEN, 10) : n === 1 ? path('M298,132 H354 M298,162 H354', INK, 11) : path('M288,148 H352 M334,128 L356,148 L334,168', RED, 11)) + '</g>';
    }
    s += path('M50,230 H250', INK, 8) + '<rect x="110" y="70" width="80" height="156" rx="4" fill="#fcd34d" stroke="' + INK + '" stroke-width="6"/>' + dot(150, 146, 9, '#dc2626', 4);
    if (!done) return s + big(326, 180, '?', RED, 84);
    return s + '<g class="found" data-n="' + n + '">' + path('M150,162 V214', RED, 5) + (n === 0 ? path('M298,156 L322,182 L362,130', GREEN, 12) : n === 1 ? path('M300,142 H356 M300,170 H356', INK, 12) : path('M304,130 L354,180 M354,130 L304,180', RED, 12)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-stability-w', '.p10sb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10sb .wk-seg{flex-wrap:wrap}.p10sb .wk-seg button{min-height:46px;min-width:48px}.p10sb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10sb'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PUSHES: PUSHES, CHANGES: CHANGES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-stability/tilt-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
