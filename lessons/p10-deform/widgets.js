/* Widget for p10-deform: (1) loads on a spring, (2) force against stretch for two springs.
 * Every guess comes before its result; only the first guess of a case counts. Numbers are made up. Answers follow from found(), which uses Hooke's law.
 * Frame copied from p10-circular. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (N\/m|cm|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  var UNIT = { x: 'cm', L: 'cm', F: 'N', k: 'N/m', rest: 'cm' };
  /** One spring, two loads. o: F0 newtons stretch it x0 cm; then F1 newtons, or x1 cm; L0 natural length in cm. */
  function hang(id, o, want, keys, answer, ask, why) { return { id: id, game: 'hang', o: o, want: want, keys: keys, opts: opts(keys, UNIT[want]), answer: answer, ask: ask, why: why }; }
  var HANGS = [
    hang('j1', { F0: 2, x0: 1, F1: 6 }, 'x', [3, 6, 1.5], 0, q('Treo 2 N, dãn 1 cm. Treo 6 N thì dãn bao nhiêu?', '2 N stretches it 1 cm. How much for 6 N?'), q('Lực gấp ba thì độ dãn gấp ba.', 'Three times the force, three times the stretch.')),
    hang('j2', { F0: 4, x0: 2, F1: 10 }, 'x', [8, 10, 5], 2, q('Treo 4 N, dãn 2 cm. Treo 10 N thì sao?', '4 N stretches it 2 cm. And 10 N?'), q('Cứ 2 N thì dãn 1 cm, nên 10 : 2.', 'Every 2 N gives 1 cm, so 10 : 2.')),
    hang('j3', { F0: 4, x0: 2, F1: 6, L0: 10 }, 'L', [3, 9, 13], 2, q('Chưa treo gì lò xo dài 10 cm. Treo 6 N thì lò xo dài bao nhiêu?', 'With no load the spring is 10 cm long. How long is it with 6 N?'), q('Dãn thêm 3 cm, cộng với 10 cm có sẵn.', 'It gains 3 cm on top of its 10 cm.')),
    hang('j4', { F0: 5, x0: 2, x1: 6 }, 'F', [9, 15, 30], 1, q('Treo 5 N, dãn 2 cm. Muốn dãn 6 cm phải treo bao nhiêu?', '5 N stretches it 2 cm. What load gives 6 cm?'), q('Dãn gấp ba thì lực gấp ba.', 'Three times the stretch, three times the force.')),
    hang('j5', { F0: 3, x0: 6 }, 'k', [0.5, 50, 18], 1, q('Treo 3 N, dãn 6 cm. Độ cứng k là bao nhiêu?', '3 N stretches it 6 cm. What is the stiffness k?'), q('Đổi ra mét: 3 : 0,06.', 'Change to metres: 3 : 0.06.')),
    hang('j6', { F0: 3, x0: 6, F1: 0 }, 'rest', [0, 6, 3], 0, q('Treo 3 N, dãn 6 cm, chưa quá giới hạn. Bỏ vật ra thì còn dãn bao nhiêu?', '3 N stretches it 6 cm, within its limit. Take the load off. How much stretch is left?'), q('Biến dạng đàn hồi: hết lực thì trở về như cũ.', 'Elastic: with no force it goes back to its old length.'))
  ];
  var WHO = [q('Lò xo A', 'Spring A'), q('Lò xo B', 'Spring B'), q('Như nhau', 'The same')];
  /** Force against stretch. a, b: slopes in N per cm; at: the point asked about; bend: stretch in cm where the line stops being straight. */
  function plot(id, o, keys, answer, ask, why) { return { id: id, game: 'plot', o: o, keys: keys, opts: opts(keys, 'N'), answer: answer, ask: ask, why: why }; }
  var PLOTS = [
    plot('k1', { a: 2, at: 2 }, [2, 6, 4], 2, q('Kéo cho lò xo A dãn 2 cm thì cần lực bao nhiêu?', 'What force stretches spring A by 2 cm?'), q('Từ 2 cm đi thẳng lên gặp đường A ở mức 4 N.', 'Go up from 2 cm to line A: it is at 4 N.')),
    plot('k2', { a: 2, b: 1, at: 3 }, WHO, 0, q('Lò xo nào cứng hơn?', 'Which spring is stiffer?'), q('Đường dốc hơn: cùng độ dãn mà cần lực lớn hơn.', 'The steeper line: the same stretch takes more force.')),
    plot('k3', { a: 1, b: 2, atF: 4 }, WHO, 0, q('Kéo cả hai bằng 4 N. Lò xo nào dãn nhiều hơn?', 'Pull both with 4 N. Which stretches more?'), q('A dãn 4 cm, B chỉ dãn 2 cm. A mềm hơn.', 'A stretches 4 cm, B just 2 cm. A is softer.')),
    plot('k4', { a: 0.5, b: 2, at: 2 }, WHO, 1, q('Muốn cả hai cùng dãn 2 cm, lò xo nào cần lực lớn hơn?', 'To stretch both by 2 cm, which needs more force?'), q('A cần 1 N, B cần 4 N.', 'A needs 1 N, B needs 4 N.')),
    plot('k5', { a: 2, bend: 3 }, [q('Có, về đúng như cũ', 'Yes, all the way'), q('Không, dài ra một ít', 'No, it stays longer'), q('Nó ngắn hơn trước', 'It ends up shorter')], 1, q('Kéo lò xo A dãn 4 cm rồi thả. Nó có về như cũ không?', 'Stretch spring A by 4 cm and let go. Does it go back fully?'), q('Quá 3 cm đường không còn thẳng: đã vượt giới hạn đàn hồi.', 'Past 3 cm the line is no longer straight: beyond the elastic limit.')),
    plot('k6', { a: 1.5, b: 1.5, at: 4 }, WHO, 2, q('Hai đường nằm chồng lên nhau. Lò xo nào cứng hơn?', 'The two lines lie on top of each other. Which is stiffer?'), q('Lực nào cũng cho cùng độ dãn, nên độ cứng bằng nhau.', 'Any force gives the same stretch, so they are equally stiff.'))
  ];
  var GAMES = [
    { id: 'hang', task: 'p10de-t1', name: q('Treo thêm vật', 'Add a load'), rule: q('Lò xo chưa vượt giới hạn đàn hồi.', 'The spring stays within its elastic limit.'), cases: HANGS },
    { id: 'plot', task: 'p10de-t2', name: q('Đọc đồ thị', 'Read the graph'), rule: q('Trục ngang là độ dãn, trục đứng là lực kéo.', 'Across is the stretch, up is the pulling force.'), cases: PLOTS }
  ];
  var NEED = 4;

  /** Answer from Hooke's law: a number, or which spring (0 A, 1 B, 2 same). */
  function found(c) {
    var o = c.o;
    if (c.game === 'plot') {
      if (o.bend) return 'bend';
      if (!o.b) return o.a * o.at;
      if (o.atF) return o.a < o.b ? 0 : o.a > o.b ? 1 : 2;
      return o.a > o.b ? 0 : o.a < o.b ? 1 : 2;
    }
    var k = o.F0 / o.x0;
    return c.want === 'k' ? k * 100 : c.want === 'F' ? k * o.x1 : c.want === 'L' ? o.L0 + o.F1 / k : o.F1 / k;
  }
  /** A hanging spring at x from height y: natural length 60 px, plus stretch px. */
  function spring(x, y, stretch, color) {
    var n = 8, L = 60 + stretch, h = (L - 12) / n, d = 'M' + x + ',' + y + ' V' + (y + 6), i;
    for (i = 0; i < n; i++) d += ' L' + (x + (i % 2 ? -12 : 12)) + ',' + r1(y + 6 + h * (i + 0.5));
    return '<g class="spring" data-x="' + r1(stretch) + '">' + path(d + ' L' + x + ',' + r1(y + L - 6) + ' V' + r1(y + L), color || '#475569', 3.5) + '</g>';
  }
  function load(x, y, F) { var w = 22 + F * 2; return F ? '<rect x="' + (x - w / 2) + '" y="' + r1(y) + '" width="' + w + '" height="' + (16 + F) + '" rx="4" fill="#fdba74" stroke="' + INK + '" stroke-width="2.5"/>' : ''; }
  function hangPic(c, done) {
    var o = c.o, P = 14, k = o.F0 / o.x0, n = found(c), s = path('M30,20 H290', INK, 6) + path('M30,80 H290', '#94a3b8', 2, ' stroke-dasharray="6 5"') + lab(338, 56, 'chưa kéo', 'no load', '#475569');
    s += spring(90, 20, o.x0 * P) + load(90, 80 + o.x0 * P, o.F0) + num(90, 232, o.F0, 'N', BLUE) + num(90, 260, o.x0, 'cm', ORANGE);
    if (c.want === 'k') return s + (done ? '<g class="found" data-n="' + n + '">' + num(230, 150, n, 'N/m', RED) + '</g>' : same(230, 150, '?', RED));
    var x1 = c.want === 'F' ? o.x1 : done ? o.F1 / k : 0, F1 = c.want === 'F' ? (done ? n : 1) : o.F1;
    s += spring(230, 20, x1 * P) + load(230, 80 + x1 * P, F1);
    s += c.want === 'F' ? num(230, 260, o.x1, 'cm', ORANGE) : num(230, 232, o.F1, 'N', BLUE);
    var y = c.want === 'F' ? 232 : 260;
    return s + (done ? '<g class="found" data-n="' + n + '">' + num(230, y, n, UNIT[c.want], RED) + '</g>' : same(230, y, '?', RED));
  }
  var GX = 60, GY = 230, UX = 56, UY = 24;
  function px(x) { return r1(GX + x * UX); }
  function py(F) { return r1(GY - F * UY); }
  function axes() {
    var s = '', i;
    for (i = 1; i <= 5; i++) s += path('M' + px(i) + ',' + GY + ' V' + py(8), '#cbd5e1', 1) + same(px(i), GY + 26, String(i));
    for (i = 2; i <= 8; i += 2) s += path('M' + GX + ',' + py(i) + ' H' + px(5), '#cbd5e1', 1) + same(GX - 20, py(i) + 7, String(i));
    return s + path('M' + GX + ',' + py(8) + ' V' + GY + ' H' + px(5), INK, 3) + same(374, GY + 26, 'cm') + same(24, 20, 'N');
  }
  /** Line of slope k from the origin, stopping at the edge of the grid; bend: curves over after that stretch. */
  function line(k, color, bend, more) {
    if (bend) return path('M' + px(0) + ',' + py(0) + ' L' + px(bend) + ',' + py(k * bend) + ' Q' + px(bend + 0.6) + ',' + py(k * bend + k * 0.6) + ' ' + px(5) + ',' + py(k * bend + k * 0.7), color, 5);
    var x = Math.min(5, 8 / k);
    return path('M' + px(0) + ',' + py(0) + ' L' + px(x) + ',' + py(k * x), color, 5, more);
  }
  function tag(k, bend, t, color) { var x = Math.min(5, 8 / k), y = k * x; return bend ? same(366, 60, t, color) : x < 5 ? same(px(x) + 24, py(y) + 30, t, color) : same(366, py(y) + 7, t, color); }
  function plotPic(c, done) {
    var o = c.o, s = axes(), n = found(c), dash = ' stroke-dasharray="5 5"', twin = o.a === o.b;
    if (o.b) s += line(o.b, ORANGE);
    s += line(o.a, BLUE, o.bend, twin ? ' stroke-dasharray="12 12"' : '') + (twin ? same(368, py(7.5) + 7, 'A=B') : tag(o.a, o.bend, 'A', BLUE) + (o.b ? tag(o.b, 0, 'B', ORANGE) : ''));
    if (!done) return s;
    s += '<g class="found" data-n="' + n + '">';
    if (o.bend) return s + path('M' + px(o.bend) + ',' + GY + ' V' + py(o.a * o.bend), RED, 3, dash) + dot(px(o.bend), py(o.a * o.bend), 6, RED) + '</g>';
    if (o.atF) return s + path('M' + GX + ',' + py(o.atF) + ' H' + px(o.atF / Math.min(o.a, o.b)), RED, 3, dash) + dot(px(o.atF / o.a), py(o.atF), 6, BLUE) + dot(px(o.atF / o.b), py(o.atF), 6, ORANGE) + '</g>';
    var top = o.b ? Math.max(o.a, o.b) : o.a;
    s += path('M' + px(o.at) + ',' + GY + ' V' + py(top * o.at) + (o.b ? '' : ' H' + GX), RED, 3, dash) + dot(px(o.at), py(o.a * o.at), 6, BLUE);
    return s + (o.b ? dot(px(o.at), py(o.b * o.at), 6, ORANGE) : '') + '</g>';
  }
  function draw(c, done) { return '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>' + (c.game === 'hang' ? hangPic(c, done) : plotPic(c, done)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-deform-w', '.p10de .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10de .wk-seg{flex-wrap:wrap}.p10de .wk-seg button{min-height:46px;min-width:48px}.p10de .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10de'), redraw = [];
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

  mount.model = { marks: marks, HANGS: HANGS, PLOTS: PLOTS, GAMES: GAMES, NEED: NEED, found: found, spring: spring, load: load, num: num, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-deform/spring-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
