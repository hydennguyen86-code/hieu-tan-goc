/* [GPT] Change an intercepted arc, then move the inscribed vertex.
 * v7: predict first, then see the angle. Only the first guess of each case counts. All cases are self-written. */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', GREY = '#64748b', BLUE = '#0369a1', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  function angleForArc(arc) { return arc / 2; }
  function geometry(arc, offset) {
    var cx = 200, cy = 107, radius = 74;
    return {
      a: KL.svg.onCircle(cx, cy, radius, 90 - arc / 2),
      b: KL.svg.onCircle(cx, cy, radius, 90 + arc / 2),
      c: KL.svg.onCircle(cx, cy, radius, 270 + offset),
      angle: angleForArc(arc)
    };
  }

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

  /* arc = minor arc AB in degrees, mid = direction of its middle (degrees, 270 = down), c = direction of C, d = direction of C′.
   * see = the angle at C′ when C′ is not on the circle. order = the three buttons from left to right. */
  var MOVES = [
    { id: 'm1', arc: 88, mid: 270, c: 118, d: 40, to: 'major', order: ['same', 'more', 'less'] },
    { id: 'm2', arc: 84, mid: 268, c: 128, d: 74, see: 63, to: 'in', order: ['less', 'same', 'more'] },
    { id: 'm3', arc: 76, mid: 272, c: 104, d: 262, to: 'minor', order: ['same', 'less', 'more'] },
    { id: 'm4', arc: 94, mid: 270, c: 136, d: 82, see: 37, to: 'out', order: ['more', 'less', 'same'] },
    { id: 'm5', arc: 128, mid: 270, c: 284, d: 70, to: 'major', order: ['same', 'less', 'more'] },
    { id: 'm6', arc: 134, mid: 270, c: 302, d: 246, to: 'minor', order: ['same', 'more', 'less'] }
  ];
  var KINDS = [
    { id: 'k1', arc: 136, mid: 270, c: 72, give: 'minor', order: ['right', 'acute', 'obtuse'] },
    { id: 'k2', arc: 180, mid: 262, c: 142, give: 'line', order: ['right', 'obtuse', 'acute'] },
    { id: 'k3', arc: 180, mid: 278, c: 98, give: 'line', order: ['right', 'acute', 'obtuse'] },
    { id: 'k4', arc: 156, mid: 90, c: 116, give: 'minor', order: ['acute', 'right', 'obtuse'] },
    { id: 'k5', arc: 142, mid: 84, c: 72, give: 'major', order: ['acute', 'right', 'obtuse'] },
    { id: 'k6', arc: 172, mid: 270, c: 50, give: 'minor', order: ['right', 'acute', 'obtuse'] }
  ];
  var NEED = 4, HT = 316, O = [200, 184], R = 84;

  function turn(a) { return ((a % 360) + 540) % 360 - 180; }
  function onMinor(k, deg) { return Math.abs(turn(deg - k.mid)) < k.arc / 2; }
  /** Size of the arc that the angle with its vertex at deg intercepts. */
  function cut(k, deg) { return onMinor(k, deg) ? 360 - k.arc : k.arc; }
  function seen(k, deg) { return angleForArc(cut(k, deg)); }
  function after(k) { return k.see || seen(k, k.d); }
  function moveAnswer(k) { var x = after(k) - seen(k, k.c); return x > 0 ? 'more' : x < 0 ? 'less' : 'same'; }
  function kindAnswer(k) { var x = seen(k, k.c); return x > 90 ? 'obtuse' : x < 90 ? 'acute' : 'right'; }

  function at(deg, r) { var a = deg * Math.PI / 180; return [O[0] + r * Math.cos(a), O[1] - r * Math.sin(a)]; }
  function angleAt(v, p, q) {
    var a = [p[0] - v[0], p[1] - v[1]], b = [q[0] - v[0], q[1] - v[1]];
    return Math.acos((a[0] * b[0] + a[1] * b[1]) / (Math.hypot(a[0], a[1]) * Math.hypot(b[0], b[1]))) * 180 / Math.PI;
  }
  function ends(k) { return { A: at(k.mid - k.arc / 2, R), B: at(k.mid + k.arc / 2, R) }; }
  /** Where C′ is: on the circle, or on its ray at the distance that gives the angle `see`. */
  function newPlace(k) {
    if (!k.see) return at(k.d, R);
    var e = ends(k), lo = 0, hi = 4 * R;
    for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2; if (angleAt(at(k.d, m), e.A, e.B) > k.see) lo = m; else hi = m; }
    return at(k.d, lo);
  }

  /* ---------- picture ---------- */
  function n2(v) { return Math.round(v * 100) / 100; }
  function xy(p) { return n2(p[0]) + ',' + n2(p[1]); }
  function toward(v, p, r) { var l = Math.hypot(p[0] - v[0], p[1] - v[1]); return [v[0] + (p[0] - v[0]) / l * r, v[1] + (p[1] - v[1]) / l * r]; }
  function sides(a, v, b, color, cls, dash) { return '<polyline class="' + cls + '" points="' + [a, v, b].map(xy).join(' ') + '" fill="none" stroke="' + color + '" stroke-width="3" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/>'; }
  function mark(v, a, b, color) {
    var r = 20, s = toward(v, a, r), e = toward(v, b, r), t = (a[0] - v[0]) * (b[1] - v[1]) - (a[1] - v[1]) * (b[0] - v[0]);
    if (Math.abs(angleAt(v, a, b) - 90) < 1e-6) { s = toward(v, a, 14); e = toward(v, b, 14); return '<path class="sq" d="M' + xy(s) + ' L' + xy([s[0] + e[0] - v[0], s[1] + e[1] - v[1]]) + ' L' + xy(e) + '" fill="none" stroke="' + color + '" stroke-width="3"/>'; }
    return '<path class="ang" d="M' + xy(s) + ' A' + r + ',' + r + ' 0 0 ' + (t > 0 ? 1 : 0) + ' ' + xy(e) + '" fill="none" stroke="' + color + '" stroke-width="4"/>';
  }
  function dot(p, color) { return '<circle class="dot" cx="' + n2(p[0]) + '" cy="' + n2(p[1]) + '" r="6" fill="' + color + '"/>'; }
  function letter(p, s, color) { return KL.svg.t(n2(p[0]), n2(p[1] + 8), s, s, { size: 23, weight: 700, fill: color }); }
  function base() { return '<rect width="400" height="' + HT + '" rx="16" fill="#f8fafc"/><circle class="ring" cx="' + O[0] + '" cy="' + O[1] + '" r="' + R + '" fill="none" stroke="' + GREY + '" stroke-width="3"/>'; }
  function arcOf(k, deg) {   // the arc without the vertex
    var a = k.mid - k.arc / 2, b = k.mid + k.arc / 2;
    return '<path class="arc" d="' + (onMinor(k, deg) ? KL.svg.arcPath(O[0], O[1], R, b, a + 360) : KL.svg.arcPath(O[0], O[1], R, a, b)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="8"/>';
  }
  function names(k) { return letter(at(k.mid - k.arc / 2, R + 27), 'A', INK) + letter(at(k.mid + k.arc / 2, R + 27), 'B', INK); }
  function drawMove(k, open) {
    var e = ends(k), C = at(k.c, R), D = newPlace(k), rD = Math.hypot(D[0] - O[0], D[1] - O[1]);
    return base() + (open && !k.see ? arcOf(k, k.d) : '') + sides(e.A, C, e.B, GREY, 'old', true) + (open ? sides(e.A, D, e.B, BLUE, 'new') + mark(D, e.A, e.B, BLUE) : '') + dot(e.A, INK) + dot(e.B, INK) + dot(C, GREY) + dot(D, BLUE) +
      names(k) + letter(at(k.c, R + 27), 'C', GREY) + letter(at(k.d, (k.see ? rD : R) + 30), 'C′', BLUE);
  }
  function drawKind(k, open) {
    var e = ends(k), C = at(k.c, R), away = at(k.c + 180, 24);
    if (k.arc === 180) away = at(k.mid, 24);
    return base() + (open ? arcOf(k, k.c) : '') + sides(e.A, C, e.B, BLUE, 'new') + (k.arc === 180 ? '<line class="diam" x1="' + n2(e.A[0]) + '" y1="' + n2(e.A[1]) + '" x2="' + n2(e.B[0]) + '" y2="' + n2(e.B[1]) + '" stroke="' + INK + '" stroke-width="3" stroke-dasharray="7 5"/>' : '') +
      (open ? mark(C, e.A, e.B, BLUE) : '') + dot(O, PURPLE) + dot(e.A, INK) + dot(e.B, INK) + dot(C, BLUE) + names(k) + letter(at(k.c, R + 27), 'C', BLUE) + letter(away, 'O', PURPLE);
  }

  /* ---------- words ---------- */
  var NAME = {
    same: { vi: 'Vẫn như cũ', en: 'The same' }, more: { vi: 'Lớn hơn', en: 'Larger' }, less: { vi: 'Nhỏ hơn', en: 'Smaller' },
    acute: { vi: 'Góc nhọn', en: 'Acute' }, right: { vi: 'Góc vuông', en: 'Right' }, obtuse: { vi: 'Góc tù', en: 'Obtuse' }
  };
  /* What happens to the vertex; "2" = it stays on the same arc. */
  var GO = {
    in: { vi: 'Đỉnh dời từ C vào điểm C′ ở trong đường tròn.', en: 'The vertex moves from C to C′ inside the circle.' },
    out: { vi: 'Đỉnh dời từ C ra điểm C′ ở ngoài đường tròn.', en: 'The vertex moves from C to C′ outside the circle.' },
    major: { vi: 'Đỉnh dời từ cung nhỏ sang C′ trên cung lớn AB.', en: 'The vertex moves from the minor arc to C′ on the major arc AB.' },
    minor: { vi: 'Đỉnh dời từ cung lớn sang C′ trên cung nhỏ AB.', en: 'The vertex moves from the major arc to C′ on the minor arc AB.' },
    major2: { vi: 'Đỉnh dời từ C tới C′, vẫn trên cung lớn AB.', en: 'The vertex moves from C to C′, still on the major arc AB.' },
    minor2: { vi: 'Đỉnh dời từ C tới C′, vẫn trên cung nhỏ AB.', en: 'The vertex moves from C to C′, still on the minor arc AB.' }
  };
  function stays(k) { return !k.see && onMinor(k, k.c) === onMinor(k, k.d); }
  function askMove(k) {
    var g = GO[k.to + (stays(k) ? '2' : '')], x = seen(k, k.c);
    return { vi: 'Lúc đầu ∠ACB = ' + x + '°. ' + g.vi + ' Góc mới thế nào so với góc cũ?', en: 'At first ∠ACB = ' + x + '°. ' + g.en + ' How does the new angle compare with the old one?' };
  }
  function whyMove(k) {
    var x = after(k), s = '∠AC′B = ' + x + '°. ';
    if (k.to === 'in') return { vi: s + 'Đỉnh vào trong, lại gần dây AB nên hai cạnh mở rộng ra.', en: s + 'The vertex is inside, closer to chord AB, so the sides open wider.' };
    if (k.to === 'out') return { vi: s + 'Đỉnh ra ngoài, lùi xa dây AB nên hai cạnh khép lại.', en: s + 'The vertex is outside, farther from chord AB, so the sides close up.' };
    if (stays(k)) return { vi: s + 'Hai góc cùng chắn một cung, cung tô cam.', en: s + 'Both angles intercept the same arc, the orange one.' };
    return { vi: s + 'Sang phía bên kia, góc chắn cung khác, cung tô cam.', en: s + 'On the other side the angle intercepts a different arc, the orange one.' };
  }
  function askKind(k) {
    var side = onMinor(k, k.c) ? { vi: 'cung nhỏ', en: 'minor' } : { vi: 'cung lớn', en: 'major' };
    var g = k.give === 'line' ? { vi: 'Dây AB đi qua tâm O.', en: 'Chord AB passes through the centre O.' }
      : k.give === 'minor' ? { vi: 'Cung nhỏ AB đo ' + k.arc + '°, C nằm trên ' + side.vi + '.', en: 'Minor arc AB measures ' + k.arc + '° and C is on the ' + side.en + ' arc.' }
        : { vi: 'Cung lớn AB đo ' + (360 - k.arc) + '°, C nằm trên ' + side.vi + '.', en: 'Major arc AB measures ' + (360 - k.arc) + '° and C is on the ' + side.en + ' arc.' };
    return { vi: g.vi + ' ∠ACB là góc gì?', en: g.en + ' What kind of angle is ∠ACB?' };
  }
  function whyKind(k) { var a = cut(k, k.c); return { vi: 'Cung không chứa C (tô cam) đo ' + a + '°, còn ∠ACB = ' + a / 2 + '°.', en: 'The arc without C (orange) measures ' + a + '°, and ∠ACB = ' + a / 2 + '°.' }; }
  function join(a, b) { return b ? { vi: a.vi + ' ' + b.vi, en: a.en + ' ' + b.en } : a; }
  var AGAIN = { vi: 'Con đoán đúng một hình mới rồi quay lại hình này.', en: 'Get a new case right, then come back to this one.' };
  var REOPEN = { vi: 'Các hình còn lại đã mở lại cho con thử.', en: 'The remaining cases are open again.' };
  var FREED = { vi: 'Hình đoán sai lúc trước đã mở lại.', en: 'The cases you missed are open again.' };
  var GAMES = [
    { id: 'move', task: 'move', name: { vi: 'Dời đỉnh C', en: 'Move vertex C' }, cases: MOVES, answer: moveAnswer, ask: askMove, why: whyMove, draw: drawMove },
    { id: 'kind', task: 'diameter', name: { vi: 'Nhọn, vuông hay tù?', en: 'Acute, right or obtuse?' }, cases: KINDS, answer: kindAnswer, ask: askKind, why: whyKind, draw: drawKind }
  ];

  function arcLab(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('m9-ia-w', '.m9ia .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9ia .wk-seg button{min-height:46px;min-width:46px}.m9ia .wk-group{margin-top:.6rem}.m9ia .wk-readout{font-weight:700}');
    var st = GAMES.map(function (g) { return { at: 0, shown: null, note: null, book: marks(g.cases.map(function (c) { return c.id; })) }; }), mode = 0;   // shown: what was picked for the case on screen
    var redraw = [], was = { ask: '', msg: '' };
    function cur() { return GAMES[mode].cases[st[mode].at]; }

    /** A labelled group of buttons, made once; look(i) is read again after each press. */
    function group(role, label, count, look, press) {
      var btns = [];
      for (var i = 0; i < count; i++) (function (k) {
        btns.push({ was: '', el: h('button', { type: 'button', onclick: function () { press(k); render(); } }) });
      })(i);
      redraw.push(function () {
        btns.forEach(function (b, k) {
          var o = look(k);
          b.el.setAttribute('data-value', o.value); b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false'); b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { ui.clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': KL.i18n.plain(label) }, btns.map(function (b) { return b.el; }))]);
    }

    var pic = KL.svg.create(400, HT, { alt: { vi: 'Đường tròn có hai điểm A, B và đỉnh C; đoán xong mới hiện góc và cung bị chắn', en: 'A circle with points A, B and vertex C; the angle and its arc show after the guess' } });
    pic.setAttribute('data-role', 'picture');
    var askBox = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    host.appendChild(h('div.m9ia', null, [
      group('mode', { vi: 'Con chọn trò nào?', en: 'Which game?' }, 2, function (k) { return { value: GAMES[k].id, pressed: mode === k, label: GAMES[k].name }; }, function (k) { mode = k; }),
      group('case', { vi: 'Hình số', en: 'Case' }, 6, function (k) {
        var b = st[mode].book, id = GAMES[mode].cases[k].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', s = (k + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
        return { value: String(k), pressed: st[mode].at === k, mark: m, label: { vi: s, en: s } };
      }, function (k) { var s = st[mode]; s.at = k; s.shown = null; s.note = null; }),
      askBox, pic,
      group('pick', { vi: 'Con đoán', en: 'Your guess' }, 3, function (k) { var v = cur().order[k]; return { value: v, pressed: st[mode].shown === v, label: NAME[v] }; }, guess),
      msg]));

    function guess(k) {
      var g = GAMES[mode], s = st[mode], c = cur(), v = c.order[k], right = v === g.answer(c);
      if (s.book.ok[c.id]) { s.note = { vi: 'Hình này con đoán đúng rồi. Con chọn hình khác nhé.', en: 'You already have this one. Pick another case.' }; return; }
      if (s.book.lock[c.id]) { s.note = join({ vi: 'Hình này đang để sau.', en: 'This case is waiting.' }, AGAIN); return; }
      if (s.shown !== null) { s.note = { vi: 'Con vừa xem kết quả hình này. Con chọn hình khác nhé.', en: 'You have just seen this result. Pick another case.' }; return; }   // opened again: not while its result is on show
      var res = s.book.guess(c.id, right);
      s.shown = v;
      s.note = join(join(right ? { vi: 'Đúng.', en: 'Right.' } : { vi: 'Chưa đúng.', en: 'Not yet.' }, g.why(c)), right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
      if (s.book.count() >= NEED && ctx && ctx.done) ctx.done(g.task);
    }
    function say(box, key, note) { if (was[key] !== note.vi) { ui.clear(box).appendChild(bi(note)); was[key] = note.vi; } }
    function render() {
      var g = GAMES[mode], s = st[mode], c = cur(), n = s.book.count();
      redraw.forEach(function (f) { f(); });
      pic.innerHTML = g.draw(c, s.shown !== null || !!s.book.ok[c.id] || !!s.book.lock[c.id]);
      say(askBox, 'ask', g.ask(c));
      say(msg, 'msg', s.note || { vi: 'Con đoán rồi hình mới hiện góc. Đã đúng ' + n + ' hình.', en: 'The angle shows after your guess. Right so far: ' + n + '.' });
    }
    render();
    return { destroy: function () { ui.clear(host); } };
  }
  arcLab.model = { angleForArc: angleForArc, geometry: geometry, marks: marks, GAMES: GAMES, NEED: NEED, O: O, R: R };
  KL.registerWidget('m9-inscribed-angles/arc-lab', arcLab);
})(typeof window === 'undefined' ? globalThis : window);
