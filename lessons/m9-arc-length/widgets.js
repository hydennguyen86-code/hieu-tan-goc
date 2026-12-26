/* m9-arc-length widgets (Toán 9 tập một, Chương V Bài 15, Kết nối tri thức).
 * "paper-fan": predict the length of an arc or the area of a sector from the whole circle, then predict what a new radius does.
 * Every guess comes before its result; only the first guess of a picture counts.
 * Pure model: KL.widgets['m9-arc-length/paper-fan'].model (no DOM).
 * All examples and geometry are self-written (not copied from SGK). The sizes of the circles are made up.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  function tie(s) { return s.replace(/ ([·:=]) (?=\d)/g, '\u00a0$1\u00a0').replace(/(\d) (cm²?)/g, '$1\u00a0$2'); }   // short sums stay on one line
  function q(vi, en) { return { vi: tie(vi), en: tie(en) }; }

  /** Pure function: arc length l = pi * R * n / 180. */
  function arcLen(R, n) {
    return Math.PI * Number(R) * Number(n) / 180;
  }
  /** Pure function: sector area S = pi * R^2 * n / 360. */
  function sectorArea(R, n) {
    var rad = Number(R);
    return Math.PI * rad * rad * Number(n) / 360;
  }
  /** Pure function: annulus area S = pi * (R^2 - r^2) with R > r >= 0. */
  function annulus(R, r) {
    var big = Number(R), small = Number(r);
    if (!(big > small && small >= 0)) throw new Error('require R > r >= 0');
    return Math.PI * (big * big - small * small);
  }
  function tasksDone(state) {
    var s = state || {};
    return { tried120: !!s.saw120, changedR: !!s.changedR };
  }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. Cases already right stay right. */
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

  /* Game 1: whole = length (cm) of the whole circle or area (cm²) of the whole disc; n = degrees taken; parts = equal parts shown after the guess. */
  var PARTS = [
    { id: 'p1', of: 'arc', whole: 36, n: 60, parts: 6, options: [6, 12, 18], answer: 0, why: q('360 : 60 = 6, nên cung 60° là 1 trong 6 phần bằng nhau. 36 : 6 = 6 cm.', '360 : 60 = 6, so the 60° arc is 1 of 6 equal parts. 36 : 6 = 6 cm.') },
    { id: 'p2', of: 'area', whole: 68, n: 90, parts: 4, options: [34, 4.25, 17], answer: 2, why: q('360 : 90 = 4, nên hình quạt là 1 trong 4 phần bằng nhau. 68 : 4 = 17 cm².', '360 : 90 = 4, so the sector is 1 of 4 equal parts. 68 : 4 = 17 cm².') },
    { id: 'p3', of: 'arc', whole: 54, n: 120, parts: 3, options: [36, 27, 18], answer: 2, why: q('360 : 120 = 3, nên cung 120° là 1 trong 3 phần bằng nhau. 54 : 3 = 18 cm.', '360 : 120 = 3, so the 120° arc is 1 of 3 equal parts. 54 : 3 = 18 cm.') },
    { id: 'p4', of: 'area', whole: 48, n: 45, parts: 8, options: [12, 6, 3], answer: 1, why: q('360 : 45 = 8, nên hình quạt là 1 trong 8 phần bằng nhau. 48 : 8 = 6 cm².', '360 : 45 = 8, so the sector is 1 of 8 equal parts. 48 : 8 = 6 cm².') },
    { id: 'p5', of: 'arc', whole: 39, n: 240, parts: 3, options: [13, 26, 19.5], answer: 1, why: q('240° là 2 trong 3 phần bằng nhau. Mỗi phần dài 13 cm nên cung dài 26 cm.', '240° is 2 of 3 equal parts. Each part is 13 cm long, so the arc is 26 cm.') },
    { id: 'p6', of: 'area', whole: 63, n: 40, parts: 9, options: [7, 9, 3.5], answer: 0, why: q('360 : 40 = 9, nên hình quạt là 1 trong 9 phần bằng nhau. 63 : 9 = 7 cm².', '360 : 40 = 9, so the sector is 1 of 9 equal parts. 63 : 9 = 7 cm².') }
  ];
  /* Game 2: one paper fan becomes another. a and b are [radius in cm, degrees]; options are factors. */
  var FANS = [
    { id: 'r1', of: 'arc', a: [4, 90], b: [8, 90], options: [1, 4, 2], answer: 2, why: q('Bán kính gấp 2 thì cả đường tròn dài gấp 2, nên cung cũng dài gấp 2.', 'Twice the radius makes the whole circle twice as long, and the arc too.') },
    { id: 'r2', of: 'area', a: [11, 90], b: [22, 90], options: [4, 2, 8], answer: 0, why: q('Diện tích có R nhân với R. Mỗi R gấp 2 nên diện tích gấp 2 · 2 = 4.', 'The area has R times R. Each R doubles, so the area is 2 · 2 = 4 times as large.') },
    { id: 'r3', of: 'arc', a: [6, 120], b: [12, 60], options: [1, 2, 4], answer: 0, why: q('Bán kính gấp 2 làm cung dài gấp 2, góc còn một nửa làm cung ngắn đi một nửa. Hai thay đổi bù nhau.', 'Twice the radius doubles the arc; half the angle halves it. The two changes cancel out.') },
    { id: 'r4', of: 'area', a: [3, 90], b: [9, 90], options: [3, 9, 6], answer: 1, why: q('Bán kính gấp 3 nên R · R gấp 3 · 3 = 9.', 'The radius is 3 times as long, so R · R is 3 · 3 = 9 times as large.') },
    { id: 'r5', of: 'area', a: [9, 120], b: [18, 60], options: [1, 2, 4], answer: 1, why: q('Bán kính gấp 2 làm diện tích gấp 4, góc còn một nửa thì diện tích còn một nửa của số đó.', 'Twice the radius makes the area 4 times as large; half the angle then halves that.') },
    { id: 'r6', of: 'arc', a: [4, 60], b: [12, 60], options: [9, 6, 3], answer: 2, why: q('Góc giữ nguyên, bán kính gấp 3 nên cung dài gấp 3. Độ dài chỉ có một chữ R.', 'Same angle, 3 times the radius, so the arc is 3 times as long. A length has only one R.') }
  ];
  var GAMES = [
    { id: 'part', task: 'set-120', name: q('Lấy một phần', 'Take a part'), cases: PARTS },
    { id: 'fan', task: 'change-r', name: q('Đổi chiếc quạt', 'Change the fan'), cases: FANS }
  ];
  var NEED = 4;

  function num(v) { return q(String(v).replace('.', ','), String(v)); }
  function unit(c) { return c.of === 'arc' ? ' cm' : ' cm²'; }
  function option(c, v) {
    if (c.whole) { var n = num(v); return q(n.vi + unit(c), n.en + unit(c)); }
    return v === 1 ? q('Không đổi', 'The same') : q('Gấp ' + v, v + ' times');
  }
  function ask(c) {
    if (c.whole) return c.of === 'arc'
      ? q('Cả đường tròn dài ' + c.whole + ' cm. Cung ' + c.n + '° dài bao nhiêu?', 'The whole circle is ' + c.whole + ' cm long. How long is a ' + c.n + '° arc?')
      : q('Cả hình tròn có diện tích ' + c.whole + ' cm². Diện tích hình quạt ' + c.n + '° là bao nhiêu?', 'The whole disc has area ' + c.whole + ' cm². What is the area of a ' + c.n + '° sector?');
    var turn = c.a[1] === c.b[1] ? q('Góc giữ nguyên ' + c.a[1] + '°.', 'The angle stays ' + c.a[1] + '°.') : q('Góc giảm từ ' + c.a[1] + '° còn ' + c.b[1] + '°.', 'The angle goes from ' + c.a[1] + '° down to ' + c.b[1] + '°.');
    return q('Quạt cũ bán kính ' + c.a[0] + ' cm, quạt mới ' + c.b[0] + ' cm. ' + turn.vi + (c.of === 'arc' ? ' Độ dài cung' : ' Diện tích') + ' của quạt mới thế nào so với quạt cũ?',
      'The old fan has radius ' + c.a[0] + ' cm, the new one ' + c.b[0] + ' cm. ' + turn.en + ' How does the ' + (c.of === 'arc' ? 'arc length' : 'area') + ' of the new fan compare with the old one?');
  }

  /* ---------- pictures ---------- */
  var INK = '#0f172a', BLUE = '#1d4ed8', ORANGE = '#c2410c', BG = '<rect width="400" height="244" rx="16" fill="#f8fafc"/>';
  function at(cx, cy, r, deg) { return KL.svg.onCircle(cx, cy, r, deg); }
  function arcD(cx, cy, r, a, b) { var p = at(cx, cy, r, a), e = at(cx, cy, r, b); return 'M' + p.x + ',' + p.y + ' A' + r + ',' + r + ' 0 ' + (b - a > 180 ? 1 : 0) + ' 1 ' + e.x + ',' + e.y; }
  function wedge(cls, cx, cy, r, a, b, fill, line, extra) { return '<path class="' + cls + '" data-r="' + r + '" d="' + arcD(cx, cy, r, a, b) + ' L' + cx + ',' + cy + ' Z" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5" stroke-linejoin="round"' + (extra || '') + '/>'; }
  function lab(x, y, vi, en, fill, anchor) { return KL.svg.t(x, y, vi, en, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function drawPart(c, open) {
    var cx = 112, cy = 122, r = 92, s = BG, v = option(c, c.options[c.answer]), arc = c.of === 'arc';
    s += '<circle class="whole" cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (arc ? 'none' : '#e2e8f0') + '" stroke="#64748b" stroke-width="3"/>';
    s += arc ? '<path d="M' + cx + ',' + (cy - r) + ' V' + cy + ' L' + at(cx, cy, r, c.n).x + ',' + at(cx, cy, r, c.n).y + '" fill="none" stroke="' + INK + '" stroke-width="2"/>' : wedge('part', cx, cy, r, 0, c.n, '#fdba74', ORANGE);
    if (arc) s += '<path class="part" data-r="' + r + '" d="' + arcD(cx, cy, r, 0, c.n) + '" fill="none" stroke="' + ORANGE + '" stroke-width="8"/>';
    if (open) for (var i = 0; i < c.parts; i++) { var p = at(cx, cy, r, i * 360 / c.parts); s += '<path class="cut" d="M' + cx + ',' + cy + ' L' + p.x + ',' + p.y + '" fill="none" stroke="' + INK + '" stroke-width="2.5" stroke-dasharray="6 5"/>'; }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="' + INK + '"/>';
    return s + (arc ? lab(224, 54, 'cả vòng', 'full circle', '#475569', 'start') : lab(224, 54, 'cả hình', 'whole disc', '#475569', 'start')) + lab(224, 102, c.whole + unit(c), c.whole + unit(c), '#475569', 'start') +
      (arc ? lab(224, 152, 'cung ' + c.n + '°', c.n + '° arc', ORANGE, 'start') : lab(224, 152, 'quạt ' + c.n + '°', c.n + '° sector', ORANGE, 'start')) +
      lab(224, 200, open ? v.vi : '?', open ? v.en : '?', ORANGE, 'start');
  }
  function drawFan(c, open) {
    var k = c.b[0] / c.a[0], big = k === 3 ? 138 : 128, small = big / k, y = 156, s = BG;
    function fan(cls, cx, r, n, fill, line, dash) {
      var out = wedge(cls, cx, y, r, -n / 2, n / 2, fill, line, dash ? ' stroke-dasharray="6 5"' : '');
      if (!dash) { for (var i = 1; i < 6; i++) { var p = at(cx, y, r, -n / 2 + n * i / 6); out += '<path d="M' + cx + ',' + y + ' L' + p.x + ',' + p.y + '" stroke="' + line + '" stroke-width="1.2"/>'; }
        if (c.of === 'arc') out += '<path d="' + arcD(cx, y, r, -n / 2, n / 2) + '" fill="none" stroke="' + line + '" stroke-width="7"/>'; }
      return out;
    }
    s += fan('old', 86, small, c.a[1], '#bfdbfe', BLUE);
    if (open) s += fan('new', 278, big, c.b[1], '#fed7aa', ORANGE);
    else s += '<rect class="blank" x="180" y="20" width="196" height="136" rx="12" fill="none" stroke="#64748b" stroke-width="2.5" stroke-dasharray="7 5"/>' + lab(278, 96, '?', '?', '#475569');
    return s + lab(86, 192, 'R = ' + c.a[0] + ' cm', 'R = ' + c.a[0] + ' cm', BLUE) + lab(86, 226, c.a[1] + '°', c.a[1] + '°', BLUE) + lab(278, 192, 'R = ' + c.b[0] + ' cm', 'R = ' + c.b[0] + ' cm', ORANGE) + lab(278, 226, c.b[1] + '°', c.b[1] + '°', ORANGE);
  }

  var AGAIN = q(' Con đoán đúng một hình mới rồi hãy quay lại hình này.', ' Get a new picture right, then come back to this one.');
  var REOPEN = q(' Các hình còn lại đã mở lại, con bấm vào một hình để thử tiếp.', ' The remaining pictures are open again. Press one to go on.');
  var FREED = q(' Hình đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m9-arc-w', '.m9al .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9al .wk-seg{flex-wrap:wrap}.m9al .wk-seg button{min-height:46px;min-width:48px}.m9al .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m9al'), redraw = [];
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
    var pic = KL.svg.create(400, 244, { alt: q('Hình của câu đang chọn; con đoán xong mới hiện kết quả', 'The picture of the chosen question; the result shows after the guess') });
    pic.setAttribute('data-role', 'picture');
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Hình số', 'Picture'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var c = now(), s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: option(c, c.options[i]) };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a picture first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Con đoán trước, hình sẽ hiện kết quả sau. Đã đúng ' + n + ' trên ' + NEED + ' hình cần có.', 'Guess first; the picture shows the result afterwards. Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Hình này đã hiện kết quả. Con chọn một hình khác nhé.', 'This one already shows its result. Choose another picture.');
      if (s.old) return book[g].ok[s.id] ? join(q('Hình này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      var open = !!st.shown[st.game], c = now();
      redraw.forEach(function (f) { f(); });
      clear(say).appendChild(bi(ask(c)));
      pic.innerHTML = c.whole ? drawPart(c, open) : drawFan(c, open);
      clear(msg).appendChild(bi(note()));
    }
    render();
    return { destroy: function () { clear(container); } };
  }

  mount.model = { arcLen: arcLen, sectorArea: sectorArea, annulus: annulus, tasksDone: tasksDone, marks: marks, PARTS: PARTS, FANS: FANS, GAMES: GAMES, NEED: NEED, ask: ask };
  KL.registerWidget('m9-arc-length/paper-fan', mount);
})(typeof window !== 'undefined' ? window : globalThis);
