/* Widget for p11-coulomb: (1) how the force between two charges changes; (2) pull, push or neither.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  function go(x1, y1, x2, y2, c) { return KL.svg.arrow(x1, y1, x2, y2, c || INK, 6); }
  /** Force compared with before: charges multiplied, distance squared, medium. */
  function force(c) { return (c.a || 1) * (c.b || 1) / Math.pow(c.far || 1, 2) / (c.eps || 1); }
  function found(c) { var f; if (c.game === 'size') { f = force(c); return f > 1.001 ? 0 : f < 0.999 ? 1 : 2; } return c.s1 === 0 && c.s2 === 0 ? 2 : c.s1 * c.s2 > 0 ? 1 : 0; }
  var SIZES = [q('Mạnh lên', 'Stronger'), q('Yếu đi', 'Weaker'), q('Như cũ', 'Unchanged')];
  function size(id, o, answer, ask, why) { var c = { id: id, game: 'size', opts: SIZES, answer: answer, ask: ask, why: why }; Object.keys(o).forEach(function (k) { c[k] = o[k]; }); return c; }
  var FORCES = [
    size('f1', { a: 2 }, 0, q('Tăng gấp đôi điện tích của một quả. Lực thế nào?', 'Double the charge on one ball. What happens to the force?'), q('Một quả gấp đôi thì lực gấp đôi.', 'Double one charge and the force doubles.')),
    size('f2', { a: 2, b: 2, far: 2 }, 2, q('Cả hai điện tích gấp đôi, khoảng cách cũng gấp đôi. Lực thế nào?', 'Double both charges and double the distance too. What happens to the force?'), q('Điện tích làm lực gấp bốn, khoảng cách làm giảm bốn lần. Hoà nhau.', 'The charges make it four times more, the distance four times less. A draw.')),
    size('f3', { a: 3, b: 1 / 3 }, 2, q('Một quả tăng điện tích gấp ba, quả kia giảm ba lần. Lực thế nào?', 'One charge becomes three times larger, the other three times smaller. What happens to the force?'), q('Lực theo tích hai điện tích. Tích không đổi.', 'Force follows the product of the charges, which has not changed.')),
    size('f4', { a: 2, far: 2 }, 1, q('Một quả gấp đôi điện tích, khoảng cách gấp đôi. Lực thế nào?', 'Double one charge and double the distance. What happens to the force?'), q('Lên hai lần nhưng xuống bốn lần.', 'Up by two but down by four.')),
    size('f5', { eps: 80 }, 1, q('Nhúng cả hai quả vào nước cất. Lực thế nào?', 'Put both balls into pure water. What happens to the force?'), q('Phân tử nước chen vào giữa, làm lực yếu đi nhiều.', 'Water molecules get in between and weaken it a lot.')),
    size('f6', { a: 0.5, b: 0.5, far: 0.4 }, 0, q('Mỗi điện tích còn một nửa, khoảng cách còn bốn phần mười. Lực thế nào?', 'Each charge drops to half, the distance to four tenths. What happens to the force?'), q('Khoảng cách được bình phương nên nó thắng.', 'Distance is squared, so it wins.'))
  ];
  var PULLS = [q('Hút nhau', 'Pull together'), q('Đẩy nhau', 'Push apart'), q('Không hút, không đẩy', 'Neither')];
  function pair(id, t1, t2, s1, s2, answer, ask, why) { return { id: id, game: 'pair', t1: t1, t2: t2, s1: s1, s2: s2, opts: PULLS, answer: answer, ask: ask, why: why }; }
  var PAIRS = [
    pair('g1', '+', '−', 0, 0, 2, q('Quả +q chạm vào quả −q rồi tách ra. Giờ hai quả thế nào?', 'A +q ball touches a −q ball, then they part. What do they do now?'), q('Điện tích bù hết cho nhau, cả hai trung hoà.', 'The charges cancel completely, so both are neutral.')),
    pair('g2', '+', '', 1, 0, 0, q('Quả kim loại chưa nhiễm điện nằm gần quả dương. Chúng thế nào?', 'An uncharged metal ball hangs near a positive one. What do they do?'), q('Electron dồn về phía quả dương, nên phía gần bị hút.', 'Electrons crowd towards the positive ball, so the near side is pulled.')),
    pair('g3', '−', '', -1, 0, 0, q('Đưa thước nhựa âm lại gần mẩu giấy trung hoà. Chúng thế nào?', 'Bring a negative ruler near a neutral scrap of paper. What do they do?'), q('Đổi dấu thước thì giấy vẫn bị hút.', 'Change the ruler’s sign and the paper is still pulled.')),
    pair('g4', '−', '', -1, -1, 1, q('Quả âm chạm vào quả trung hoà rồi tách ra. Giờ hai quả thế nào?', 'A negative ball touches a neutral one, then they part. What do they do now?'), q('Chúng chia nhau điện tích âm, thành cùng dấu.', 'They share the negative charge, so the signs are alike.')),
    pair('g5', '+3', '−1', 1, 1, 1, q('Hai quả giống nhau mang +3 và −1 chạm nhau rồi tách ra. Giờ chúng thế nào?', 'Two equal balls carrying +3 and −1 touch, then part. What do they do now?'), q('Còn lại +2, chia đều mỗi quả +1.', 'What is left is +2, shared as +1 each.')),
    pair('g6', '', '', 0, 0, 2, q('Hai quả kim loại đều trung hoà treo cạnh nhau. Chúng thế nào?', 'Two neutral metal balls hang side by side. What do they do?'), q('Không quả nào kéo lệch điện tích của quả kia.', 'Neither one shifts the other’s charges.'))
  ];
  var GAMES = [
    { id: 'size', task: 'p11co-t1', name: q('Lực đổi thế nào?', 'How does the force change?'), rule: q('Trên là lúc đầu, dưới là lúc sau.', 'The start is on top, the change below.'), cases: FORCES },
    { id: 'pair', task: 'p11co-t2', name: q('Hút hay đẩy?', 'Pull or push?'), rule: q('Hai quả cầu treo bằng chỉ. Xem dấu điện tích sau cùng.', 'Two balls hang on threads. Look at the charges at the end.'), cases: PAIRS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  /** A charged ball: red +, blue −, grey neutral. */
  function ball(x, y, k, s) { var c = s > 0 ? '#dc2626' : s < 0 ? '#2563eb' : '#94a3b8', w = Math.max(5, k * 0.5); return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + (s ? path('M' + (x - w) + ',' + y + ' H' + (x + w) + (s > 0 ? ' M' + x + ',' + (y - w) + ' V' + (y + w) : ''), '#fff', 4) : ''); }
  function push(x1, x2, y, len, c) { return go(x1, y, x1 - len, y, c) + go(x2, y, x2 + len, y, c); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), f, d, k, p;
    if (c.game === 'size') {
      s += ball(150, 76, 18, 1) + ball(250, 76, 18, 1) + push(128, 272, 76, 44, '#475569');
      if (!done) return s + big(200, 206, '?', '#475569', 40);
      f = force(c); d = 50 * (c.far || 1); k = r1(Math.max(20, Math.min(100, 44 * f)));
      return s + (c.eps ? '<rect x="20" y="146" width="360" height="104" rx="12" fill="#bae6fd"/>' : '') + '<g class="found" data-n="' + n + '" data-k="' + k + '">' + ball(200 - d, 196, r1(18 * Math.sqrt(c.a || 1)), 1) + ball(200 + d, 196, r1(18 * Math.sqrt(c.b || 1)), 1) + push(200 - d - 34, 200 + d + 34, 196, Math.min(k, 200 - d - 34 - 8), RED) + '</g>';
    }
    s += path('M60,30 H340', INK, 6);
    if (!done) return s + path('M160,30 V160 M240,30 V160', '#64748b', 3) + ball(160, 160, 24, c.t1 ? (c.t1.charAt(0) === '+' ? 1 : -1) : 0) + ball(240, 160, 24, c.t2 ? (c.t2.charAt(0) === '+' ? 1 : -1) : 0) + (c.t1.length > 1 ? big(130, 228, c.t1, RED, 28) + big(270, 228, c.t2, BLUE, 28) : '');
    p = n === 0 ? 14 : n === 1 ? -34 : 0;
    return s + '<g class="found" data-n="' + n + '" data-gap="' + (80 - 2 * p) + '">' + path('M160,30 L' + (160 + p) + ',160 M240,30 L' + (240 - p) + ',160', '#64748b', 3) + ball(160 + p, 160, 24, c.s1) + ball(240 - p, 160, 24, c.s2) + (n === 2 ? '' : n === 1 ? push(96, 304, 160, 44, RED) : go(100, 160, 140, 160, RED) + go(300, 160, 260, 160, RED)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-coulomb-w', '.p11co .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11co .wk-seg{flex-wrap:wrap}.p11co .wk-seg button{min-height:46px;min-width:48px}.p11co .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11co'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, FORCES: FORCES, PAIRS: PAIRS, force: force, ball: ball, push: push, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-coulomb/force-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
