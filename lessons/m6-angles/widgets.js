/* Widget for m6-angles: turn ray Oy until the angle looks right, then measure it. The first measurement of a round counts. */
(function (root) {
  'use strict';
  var KL = root.KL;

  function angleKind(deg) {
    if (deg < 0 || deg > 180) throw new Error('Angle must be in [0, 180]');
    if (deg === 0) return 'zero';
    if (deg < 90) return 'acute';
    if (deg === 90) return 'right';
    if (deg < 180) return 'obtuse';
    return 'straight';
  }
  function rayEnd(cx, cy, r, deg) {
    var rad = (deg * Math.PI) / 180;
    return { x: +(cx + r * Math.cos(rad)).toFixed(1), y: +(cy - r * Math.sin(rad)).toFixed(1) };
  }
  function tasksDone(state) {
    var done = [];
    if (state && state.triedRight) done.push('make-right');
    if (state && state.triedObtuse) done.push('make-obtuse');
    if (state && state.triedStraight) done.push('make-straight');
    return done;
  }

  /* One round: direction of Ox, direction of Oy at the start (degrees, turning left from the right-hand side), wanted size. */
  function R(ox, oy, want) { return { ox: ox, oy: oy, want: want }; }
  var CASES = {
    right: [R(20, 340, 90), R(325, 305, 90), R(160, 225, 90), R(265, 290, 90)],
    obtuse: [R(25, 85, 110), R(70, 340, 130), R(175, 250, 150), R(265, 175, 165)],
    straight: [R(15, 340, 180), R(75, 110, 180), R(140, 120, 180), R(290, 310, 180)]
  };
  var TOL = { right: 5, obtuse: 10, straight: 5 }, NEED = 2, TASK = { right: 'make-right', obtuse: 'make-obtuse', straight: 'make-straight' };
  /** Size of the angle between two directions, from 0 to 180. */
  function opening(a, b) { var d = (((a - b) % 360) + 360) % 360; return Math.min(d, 360 - d); }
  function hit(kind, i, oy) { var c = CASES[kind][i]; return Math.abs(opening(c.ox, oy) - c.want) <= TOL[kind]; }
  var model = { angleKind: angleKind, rayEnd: rayEnd, tasksDone: tasksDone, opening: opening, hit: hit, CASES: CASES, TOL: TOL, NEED: NEED };

  var NAMES = {
    right: { vi: 'Góc vuông', en: 'Right angle' }, obtuse: { vi: 'Góc tù', en: 'Obtuse angle' }, straight: { vi: 'Góc bẹt', en: 'Straight angle' }
  };
  var KIND = {
    zero: { vi: 'hai cạnh trùng nhau', en: 'the sides lie together' }, acute: { vi: 'góc nhọn', en: 'an acute angle' }, right: { vi: 'góc vuông', en: 'a right angle' },
    obtuse: { vi: 'góc tù', en: 'an obtuse angle' }, straight: { vi: 'góc bẹt', en: 'a straight angle' }
  };

  function widget(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('m6-angles-w', '.m6an .kl-svg{max-width:440px;display:block;margin:.6rem auto}.m6an .wk-seg button,.m6an .wk-btn{min-height:46px;min-width:46px}' +
      '.m6an .wk-group{margin-top:.6rem}.m6an-slide{display:flex;flex-wrap:wrap;gap:.4rem;align-items:center}.m6an-slide input{flex:1 1 100%;min-width:120px;height:46px}.m6an-slide .wk-btn{flex:1;font-size:1.3rem}');
    var st = { kind: 'right', at: { right: 0, obtuse: 0, straight: 0 }, oy: {}, seen: { right: {}, obtuse: {}, straight: {} }, done: {}, note: null };
    var wrap = h('div.m6an'), redraw = [];
    container.appendChild(wrap);
    function at() { return st.at[st.kind]; }
    function round() { return CASES[st.kind][at()]; }
    function key() { return st.kind + at(); }
    function oy() { return key() in st.oy ? st.oy[key()] : round().oy; }
    function size() { return opening(round().ox, oy()); }

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) {
        return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) };
      });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), now = typeof o.label === 'string' ? o.label : o.label.vi;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          if (b.was !== now) { clear(b.el).appendChild(bi(o.label)); b.was = now; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    wrap.appendChild(seg('kind', { vi: 'Con làm góc nào?', en: 'Which angle?' }, ['right', 'obtuse', 'straight'], function (v) {
      return { pressed: st.kind === v, label: { vi: NAMES[v].vi + (st.done[v] ? ' ✓' : ''), en: NAMES[v].en + (st.done[v] ? ' ✓' : '') } };
    }, function (v) { st.kind = v; st.note = null; }));
    wrap.appendChild(seg('round', { vi: 'Lượt', en: 'Round' }, [0, 1, 2, 3], function (i) {
      var s = st.seen[st.kind][i];
      return { pressed: at() === i, label: (i + 1) + (s ? (s === 'ok' ? ' ✓' : ' ✗') : '') };
    }, function (i) { st.at[st.kind] = i; st.note = null; }));

    var pic = S.create(400, 300, { alt: { vi: 'Góc xOy con đang xoay', en: 'The angle xOy you are turning' } });
    pic.setAttribute('data-role', 'picture');
    wrap.appendChild(pic);

    function set(v) { st.oy[key()] = ((v % 360) + 360) % 360; }
    var input = h('input', { type: 'range', min: '0', max: '355', step: '5', value: '0', 'data-k': 'deg', 'aria-label': 'Xoay tia Oy', oninput: function (e) { set(Number(e.target.value)); st.note = null; render(); } });
    function step(d, sign, name) {
      return h('button.wk-btn', { type: 'button', 'data-step': String(d), 'aria-label': name, onclick: function () { set(oy() + d); st.note = null; render(); } }, [sign]);
    }
    redraw.push(function () { input.value = String(oy()); });
    wrap.appendChild(h('div.wk-group', null, [h('span.wk-label', null, [bi({ vi: 'Xoay tia Oy', en: 'Turn ray Oy' })]), h('div.m6an-slide', null, [input,
      step(20, '↺↺', 'Xoay trái nhiều'), step(5, '↺', 'Xoay trái ít'), step(-5, '↻', 'Xoay phải ít'), step(-20, '↻↻', 'Xoay phải nhiều')])]));
    wrap.appendChild(h('div.wk-controls', null, [h('button.wk-btn', { type: 'button', 'data-role': 'measure', onclick: function () { measure(); render(); } }, [bi({ vi: 'Đo góc', en: 'Measure' })])]));
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(msg);

    function count(k, v) { return Object.keys(st.seen[k]).filter(function (i) { return st.seen[k][i] === v; }).length; }
    function measure() {
      var k = st.kind, seen = st.seen[k], i = at(), d = size(), ok = hit(k, i, oy()), w = round().want, gap = Math.abs(d - w);
      var said = { vi: 'Góc xOy = ' + d + '°, ' + KIND[angleKind(d)].vi + '.', en: 'Angle xOy = ' + d + '°, ' + KIND[angleKind(d)].en + '.' };
      if (seen[i]) { st.note = { vi: 'Lượt này con đo rồi nên không tính nữa. ' + said.vi, en: 'You have already measured this round, so it no longer counts. ' + said.en }; return; }
      seen[i] = ok ? 'ok' : 'no';
      var far = gap ? { vi: ' Lệch ' + gap + '° so với ' + w + '°.', en: ' That is ' + gap + '° away from ' + w + '°.' } : { vi: ' Vừa đúng ' + w + '°.', en: ' Exactly ' + w + '°.' };
      st.note = ok ? { vi: 'Được rồi. ' + said.vi + far.vi, en: 'Good. ' + said.en + far.en } :
        { vi: 'Chưa được. ' + said.vi + far.vi + ' Con xoay tiếp để xem số đo thay đổi, rồi chọn lượt khác.', en: 'Not yet. ' + said.en + far.en + ' Keep turning to see the measure change, then pick another round.' };
      if (count(k, 'ok') >= NEED) { st.done[k] = true; ctx.done(TASK[k]); }
      var open = Object.keys(seen).length === CASES[k].length;
      if ((ok || open) && count(k, 'no')) {   // a right round, or no round left, opens the missed ones again
        Object.keys(seen).forEach(function (j) { if (seen[j] === 'no' && (open || Number(j) !== i)) { delete seen[j]; delete st.oy[k + j]; } });
        if (!seen[i]) st.at[k] = (i + 1) % CASES[k].length;
        st.note = { vi: st.note.vi + ' Các lượt trượt được mở lại.', en: st.note.en + ' The missed rounds are open again.' };
      }
    }

    function f(v) { return Math.round(v * 10) / 10; }
    var X = 200, Y = 150;
    function edge(deg) {
      var c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180);
      return Math.min(Math.abs(c) > 1e-9 ? 200 / Math.abs(c) : 1e9, Math.abs(s) > 1e-9 ? 150 / Math.abs(s) : 1e9);
    }
    function side(deg, color, cls) { var p = rayEnd(X, Y, edge(deg), deg); return '<line class="' + cls + '" x1="' + X + '" y1="' + Y + '" x2="' + p.x + '" y2="' + p.y + '" stroke="' + color + '" stroke-width="5"/>'; }
    function same(x, y, s, fill) { return S.t(f(x), f(y), s, s, { size: 23, weight: 700, fill: fill }); }
    function draw() {
      var c = round(), a = c.ox, b = oy(), d = size(), turn = (((b - a) % 360) + 360) % 360, sign = turn <= 180 ? 1 : -1, out = '';
      function name(deg, away, s, fill) { var p = S.polar(X, Y, 112, deg), q = S.polar(0, 0, 21, deg + 90 * away); return same(p.x + q.x, p.y + q.y + 7, s, fill); }
      if (st.seen[st.kind][at()]) {   // measured: a mark for each 10° from Ox to Oy
        if (d) out += '<path d="M' + X + ',' + Y + ' L' + S.arcPath(X, Y, 74, a, a + sign * d).slice(1) + ' Z" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>';
        for (var t = 0; t <= d; t += 10) { var p = S.polar(X, Y, t % 30 ? 66 : 58, a + sign * t), q = S.polar(X, Y, 74, a + sign * t); out += '<line class="tick" x1="' + f(p.x) + '" y1="' + f(p.y) + '" x2="' + f(q.x) + '" y2="' + f(q.y) + '" stroke="#b45309" stroke-width="2"/>'; }
      }
      out += side(a, '#1d4ed8', 'ox') + side(b, '#b91c1c', 'oy') + '<circle cx="200" cy="150" r="7" fill="#0f172a"/>';
      var o = S.polar(X, Y, 26, a + sign * d / 2 + 180);
      pic.innerHTML = '<rect width="400" height="300" rx="16" fill="#f8fafc"/>' + out + name(a, -sign, 'x', '#1d4ed8') + name(b, sign, 'y', '#b91c1c') + same(o.x, o.y + 8, 'O', '#0f172a');
    }
    function render() {
      redraw.forEach(function (g) { g(); });
      draw();
      var k = st.kind, w = round().want, d = size(), now;
      if (st.note) now = st.note;
      else if (st.seen[k][at()]) now = { vi: 'Góc xOy = ' + d + '°, ' + KIND[angleKind(d)].vi + '. Lượt này đo rồi nên không tính nữa.', en: 'Angle xOy = ' + d + '°, ' + KIND[angleKind(d)].en + '. This round has been measured, so it no longer counts.' };
      else if (k === 'obtuse') now = { vi: 'Con xoay Oy để góc xOy vào khoảng ' + w + '°, rồi bấm “Đo góc”.', en: 'Turn Oy until angle xOy is about ' + w + '°, then press “Measure”.' };
      else now = { vi: 'Con xoay Oy để xOy thành ' + KIND[k].vi + ', rồi bấm “Đo góc”.', en: 'Turn Oy until xOy is ' + KIND[k].en + ', then press “Measure”.' };
      clear(msg).appendChild(bi(now));
    }
    render();
  }

  widget.model = model;
  KL.registerWidget('m6-angles/protractor-lab', widget);
})(typeof window === 'undefined' ? globalThis : window);
