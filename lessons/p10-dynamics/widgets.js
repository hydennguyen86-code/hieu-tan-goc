/* Widget for p10-dynamics: (1) which pulled set speeds up faster; (2) how a box moves down a slope.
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
  /** pull game: boxes tied together share one acceleration a = (F - f) / total mass. slope game: pull along the slope against friction. */
  function mass(p) { return p.m.reduce(function (a, b) { return a + b; }, 0); }
  function acc(p) { return (p.F - p.f) / mass(p); }
  function pull(c) { var l = acc(c.l), r = acc(c.r); return l > r ? 0 : l < r ? 1 : 2; }
  function slope(c) { return c.d > c.f ? 0 : c.d === c.f ? 1 : 2; }
  function found(c) { return c.game === 'pull' ? pull(c) : slope(c); }
  var PT = [q('Bên trái', 'The left'), q('Bên phải', 'The right'), q('Như nhau', 'The same')];
  function sv(p) { return 'kéo ' + p.F + ' N, thùng ' + p.m.join(' và ') + ' kg' + (p.f ? ', ma sát ' + p.f + ' N' : ', sàn trơn'); }
  function se(p) { return 'pull ' + p.F + ' N, box ' + p.m.join(' and ') + ' kg' + (p.f ? ', friction ' + p.f + ' N' : ', smooth floor'); }
  function p1(id, l, r, answer, why) { return { id: id, game: 'pull', l: l, r: r, opts: PT, answer: answer, ask: q('Trái: ' + sv(l) + '. Phải: ' + sv(r) + '. Bên nào tăng tốc nhanh hơn?', 'Left: ' + se(l) + '. Right: ' + se(r) + '. Which speeds up faster?'), why: why }; }
  function s(F, f, m) { return { F: F, f: f, m: m }; }
  var PULLS = [
    p1('a1', s(40, 0, [2, 3]), s(40, 0, [4, 6]), 0, q('Cùng lực, bên trái nhẹ bằng một nửa.', 'Same pull; the left is half as heavy.')),
    p1('a2', s(30, 0, [3, 2]), s(60, 0, [5, 5]), 2, q('Lực gấp đôi, khối lượng cũng gấp đôi.', 'Twice the pull on twice the mass.')),
    p1('a3', s(50, 10, [8]), s(45, 5, [4, 4]), 2, q('Trừ ma sát, bên nào cũng còn 40 N cho 8 kg.', 'After friction each has 40 N for 8 kg.')),
    p1('a4', s(36, 0, [9, 3]), s(36, 0, [4]), 1, q('Cùng lực mà bên phải nhẹ hơn nhiều.', 'Same pull, and the right is far lighter.')),
    p1('a5', s(70, 50, [10]), s(40, 0, [10]), 1, q('Bên trái kéo mạnh nhưng ma sát ăn gần hết.', 'The left pulls hard, but friction eats most of it.')),
    p1('a6', s(54, 0, [6]), s(54, 18, [6]), 0, q('Bên phải mất một phần lực cho ma sát.', 'The right loses part of its pull to friction.'))
  ];
  var ST = [q('Nhanh dần', 'Speeds up'), q('Trượt đều', 'Steady'), q('Chậm dần', 'Slows down')];
  function s1(id, d, f, answer, why) { return { id: id, game: 'slope', d: d, f: f, opts: ST, answer: answer, ask: q('Thùng đang trượt xuống dốc. Dọc theo dốc: trọng lực kéo xuống ' + d + ' N, ma sát ' + f + ' N.', 'A box is sliding down a slope. Along the slope: gravity pulls ' + d + ' N, friction ' + f + ' N.'), why: why }; }
  var SLOPES = [
    s1('b1', 25, 32, 2, q('Ma sát thắng, thùng sẽ dừng.', 'Friction wins; the box will stop.')),
    s1('b2', 46, 20, 0, q('Còn dư 26 N kéo xuống.', 'There are 26 N left pulling down.')),
    s1('b3', 33, 31, 0, q('Chỉ dư 2 N vẫn nhanh dần.', 'Just 2 N to spare still speeds it up.')),
    s1('b4', 27, 27, 1, q('Hai lực bù nhau, giữ nguyên vận tốc.', 'The two cancel, so the speed stays.')),
    s1('b5', 64, 64, 1, q('Lực lớn mấy mà bù nhau thì vẫn đều.', 'However large, if they cancel it stays steady.')),
    s1('b6', 18, 45, 2, q('Dốc thoải, sàn nhám: dừng rất sớm.', 'A gentle, rough slope: it stops very soon.'))
  ];
  var GAMES = [
    { id: 'pull', task: 'p10dy-t1', name: q('Đoàn nào nhanh', 'Which train is quicker'), rule: q('Lấy lực kéo trừ ma sát, rồi chia cho tổng khối lượng.', 'Take friction from the pull, then divide by the total mass.'), cases: PULLS },
    { id: 'slope', task: 'p10dy-t2', name: q('Trượt ra sao', 'How it slides'), rule: q('So hai lực nằm dọc theo mặt dốc.', 'Compare the two forces that lie along the slope.'), cases: SLOPES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function arrow(x, y, w, c) { var e = x + w, k = w < 0 ? 14 : -14; return path('M' + x + ',' + y + ' H' + e + ' M' + (e + k) + ',' + (y - 12) + ' L' + e + ',' + y + ' L' + (e + k) + ',' + (y + 12), c, 8); }
  function train(y, p, on, a) {
    var s = path('M24,' + (y + 26) + ' H376', p.f ? '#78350f' : '#93c5fd', 7), x = 44, i;
    for (i = 0; i < p.m.length; i++) { var w = 40 + p.m[i] * 4; if (i) s += path('M' + (x - 16) + ',' + y + ' H' + x, INK, 4); s += '<rect x="' + x + '" y="' + (y - 22) + '" width="' + w + '" height="44" rx="5" fill="' + (on ? '#bbf7d0' : '#fdba74') + '" stroke="' + INK + '" stroke-width="3"/>' + big(x + w / 2, y + 9, String(p.m[i]), INK, 26); x += w + 16; }
    if (a) s += arrow(x - 8, y, 14 + a * 9, GREEN);
    return s;
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'pull') {
      s += path('M20,137 H380', '#cbd5e1', 4);
      if (!done) return s + train(66, c.l, false, 0) + train(204, c.r, false, 0) + big(330, 82, '?', RED, 50) + big(330, 220, '?', RED, 50);
      return s + '<g class="found" data-n="' + n + '">' + train(66, c.l, n !== 1, acc(c.l)) + train(204, c.r, n !== 0, acc(c.r)) + '</g>';
    }
    s += '<path d="M40,60 L360,240 H40 Z" fill="#d6d3d1" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/><path d="M168,86 L214,112 L190,154 L144,128 Z" fill="#fdba74" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round" transform="translate(6,-10)"/>';
    if (!done) return s + big(316, 96, '?', RED, 84);
    var k = 1.3, d = c.d * k, f = c.f * k;
    s += '<g class="found" data-n="' + n + '">' + path('M216,126 L' + (216 + d * 0.87) + ',' + (126 + d * 0.49), BLUE, 9) + path('M154,90 L' + (154 - f * 0.87) + ',' + (90 - f * 0.49), RED, 9);
    if (n === 0) s += path('M286,50 L346,84 M318,86 L346,84 L334,58', GREEN, 11);
    else if (n === 1) s += path('M296,54 H346 M296,78 H346', GREEN, 11);
    else s += path('M300,40 L342,82 M342,40 L300,82', RED, 11);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-dynamics-w', '.p10dy .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10dy .wk-seg{flex-wrap:wrap}.p10dy .wk-seg button{min-height:46px;min-width:48px}.p10dy .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10dy'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PULLS: PULLS, SLOPES: SLOPES, acc: acc, slope: slope, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-dynamics/train-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
