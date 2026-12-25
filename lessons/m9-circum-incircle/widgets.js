/* =========================================================================
   m9-circum-incircle/widgets.js
   Widget: m9-circum-incircle/drag-vertex. Predict where O is, then choose which lines to draw.
   The circle and the centre are drawn only after the guess; only the first guess of each case counts.
   ========================================================================= */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL) return;

  function triangleArea(a, b, c) {
    if (a <= 0 || b <= 0 || c <= 0) return NaN;
    if (a + b <= c || a + c <= b || b + c <= a) return NaN;
    var s = (a + b + c) / 2;
    return Math.sqrt(s * (s - a) * (s - b) * (s - c));
  }

  function circumR(a, b, c) {
    var area = triangleArea(a, b, c);
    if (!Number.isFinite(area) || area <= 0) return NaN;
    return (a * b * c) / (4 * area);
  }

  function inR(a, b, c) {
    var area = triangleArea(a, b, c);
    if (!Number.isFinite(area) || area <= 0) return NaN;
    var s = (a + b + c) / 2;
    return area / s;
  }

  function circumcenterPos(a, b, c) {
    var sides = [a, b, c].sort(function (x, y) { return x - y; });
    var diff = sides[0] * sides[0] + sides[1] * sides[1] - sides[2] * sides[2];
    if (Math.abs(diff) < 1e-4) return 'on';
    return diff > 0 ? 'inside' : 'outside';
  }

  function solveTriangleCircles(Ax, Ay, Bx, By, Cx, Cy) {
    var a = Math.hypot(Bx - Cx, By - Cy);
    var b = Math.hypot(Ax - Cx, Ay - Cy);
    var c = Math.hypot(Ax - Bx, Ay - By);
    var R = circumR(a, b, c);
    var r = inR(a, b, c);

    // Circumcenter O
    var D = 2 * (Ax * (By - Cy) + Bx * (Cy - Ay) + Cx * (Ay - By));
    var Ox = ((Ax * Ax + Ay * Ay) * (By - Cy) + (Bx * Bx + By * By) * (Cy - Ay) + (Cx * Cx + Cy * Cy) * (Ay - By)) / D;
    var Oy = ((Ax * Ax + Ay * Ay) * (Cx - Bx) + (Bx * Bx + By * By) * (Ax - Cx) + (Cx * Cx + Cy * Cy) * (Bx - Ax)) / D;

    // Incenter I
    var p = a + b + c;
    var Ix = (a * Ax + b * Bx + c * Cx) / p;
    var Iy = (a * Ay + b * By + c * Cy) / p;

    return {
      a: a, b: b, c: c,
      R: R, r: r,
      Ox: Ox, Oy: Oy,
      Ix: Ix, Iy: Iy,
      pos: circumcenterPos(a, b, c)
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

  function rad(d) { return d * Math.PI / 180; }
  /** Three corners on a circle (cx, cy, R) with the given angles at A and B; turn = direction of corner A. */
  function place(k) {
    var C = 180 - k.A - k.B;
    return [k.turn, k.turn + 2 * C, k.turn + 2 * C + 2 * k.A].map(function (d) { return [k.cx + k.R * Math.cos(rad(d)), k.cy - k.R * Math.sin(rad(d))]; });
  }

  /* Game 1: two angles are given, the third decides where O is. O is not always in the middle of the picture. */
  var WHERE = [
    { id: 'w1', A: 35, B: 55, cx: 170, cy: 128, turn: 200, order: ['on', 'out', 'in'], answer: 'on' },
    { id: 'w2', A: 62, B: 70, cx: 225, cy: 136, turn: 214, order: ['out', 'on', 'in'], answer: 'in' },
    { id: 'w3', A: 38, B: 42, cx: 205, cy: 152, turn: 176, order: ['on', 'in', 'out'], answer: 'out' },
    { id: 'w4', A: 48, B: 42, cx: 232, cy: 130, turn: 158, order: ['in', 'on', 'out'], answer: 'on' },
    { id: 'w5', A: 30, B: 43, cx: 168, cy: 152, turn: 190, order: ['on', 'out', 'in'], answer: 'out' },
    { id: 'w6', A: 46, B: 54, cx: 200, cy: 124, turn: 186, order: ['in', 'on', 'out'], answer: 'in' }
  ];
  /* Game 2: a job, three kinds of lines. to = what the point must be equally far from. */
  var LINES = [
    { id: 'l1', A: 44, B: 62, cx: 200, cy: 120, turn: 202, to: 'corner', order: ['median', 'perp', 'bisector'],
      ask: { vi: 'Dựng một cột loa cách đều ba góc của khoảng sân tam giác.', en: 'Put up a loudspeaker equally far from the three corners of a triangular yard.' } },
    { id: 'l2', A: 70, B: 40, cx: 200, cy: 120, turn: 205, to: 'side', order: ['bisector', 'median', 'perp'],
      ask: { vi: 'Đặt vòi tưới cách đều ba bờ rào của mảnh đất tam giác.', en: 'Place a sprinkler equally far from the three fences of a triangular plot.' } },
    { id: 'l3', A: 48, B: 80, cx: 200, cy: 120, turn: 210, to: 'side', order: ['bisector', 'perp', 'median'],
      ask: { vi: 'Vẽ một đường tròn chạm cả ba cạnh của tam giác.', en: 'Draw a circle that touches all three sides of the triangle.' } },
    { id: 'l4', A: 82, B: 54, cx: 200, cy: 120, turn: 220, to: 'corner', order: ['bisector', 'median', 'perp'],
      ask: { vi: 'Vẽ một đường tròn đi qua cả ba đỉnh của tam giác.', en: 'Draw a circle that passes through all three corners of the triangle.' } },
    { id: 'l5', A: 58, B: 42, cx: 200, cy: 120, turn: 196, to: 'side', order: ['median', 'perp', 'bisector'],
      ask: { vi: 'Khoan một lỗ cách đều ba mép của tấm nhựa tam giác.', en: 'Drill a hole equally far from the three edges of a triangular plastic sheet.' } },
    { id: 'l6', A: 66, B: 73, cx: 200, cy: 120, turn: 216, to: 'corner', order: ['bisector', 'perp', 'median'],
      ask: { vi: 'Đặt cục phát wifi cách đều ba nhà ở ba đỉnh tam giác.', en: 'Place a wifi box equally far from three houses at the corners of a triangle.' } }
  ];
  [WHERE, LINES].forEach(function (l) { l.forEach(function (k) { k.R = l === WHERE ? 88 : 92; }); });
  LINES.forEach(function (k) { k.answer = k.to === 'corner' ? 'perp' : 'bisector'; });
  var NEED = { where: 4, lines: 4 };
  var OPT = {
    'in': { vi: 'Trong tam giác', en: 'Inside the triangle' }, on: { vi: 'Trên một cạnh', en: 'On one side' }, out: { vi: 'Ngoài tam giác', en: 'Outside the triangle' },
    perp: { vi: 'Ba đường trung trực', en: 'Perpendicular bisectors' }, bisector: { vi: 'Ba đường phân giác', en: 'Angle bisectors' }, median: { vi: 'Ba đường trung tuyến', en: 'Medians' }
  };

  function dist(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
  function half(p, q) { return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }
  function foot(p, a, b) { var t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / Math.pow(dist(a, b), 2); return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; }
  /** Where the chosen lines meet, what to draw, and the distances from that point to the three corners or sides. */
  function meet(k, kind) {
    var t = place(k), s = solveTriangleCircles(t[0][0], t[0][1], t[1][0], t[1][1], t[2][0], t[2][1]);
    var mids = [half(t[1], t[2]), half(t[2], t[0]), half(t[0], t[1])];
    var p = kind === 'perp' ? [s.Ox, s.Oy] : kind === 'bisector' ? [s.Ix, s.Iy] : [(t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][1] + t[1][1] + t[2][1]) / 3];
    var ends = k.to === 'corner' ? t : [foot(p, t[1], t[2]), foot(p, t[2], t[0]), foot(p, t[0], t[1])];
    return { t: t, p: p, from: kind === 'perp' ? mids : t, ends: ends, far: ends.map(function (e) { return dist(p, e); }) };
  }

  var AGAIN = { vi: ' Con làm đúng một hình mới rồi mới quay lại hình này.', en: ' Get a new one right before coming back to this one.' };
  var REOPEN = { vi: ' Các hình chưa đúng đã mở lại, con thử tiếp nhé.', en: ' The ones you missed are open again.' };
  var FREED = { vi: ' Hình làm sai lúc trước đã mở lại.', en: ' The one you missed is open again.' };
  function join() { return Array.prototype.reduce.call(arguments, function (a, b) { return b ? { vi: a.vi + b.vi, en: a.en + b.en } : a; }, { vi: '', en: '' }); }

  /** What the picture shows after the guess. */
  function whyWhere(k) {
    var C = 180 - k.A - k.B, sum = '∠C = 180° − ' + k.A + '° − ' + k.B + '° = ' + C + '°. ';
    if (k.answer === 'on') return { vi: sum + 'Góc vuông, nên O nằm đúng giữa cạnh đối diện góc C.', en: sum + 'A right angle, so O is exactly in the middle of the side facing C.' };
    if (k.answer === 'in') return { vi: sum + 'Cả ba góc đều nhọn, nên O nằm trong tam giác.', en: sum + 'All three angles are acute, so O is inside.' };
    return { vi: sum + 'Góc C tù, nên O bị đẩy ra ngoài, sang bên kia cạnh AB.', en: sum + 'Angle C is obtuse, so O is pushed outside, across side AB.' };
  }
  function whyLines(k, pick) {
    var corner = k.to === 'corner';
    if (pick === k.answer) return corner ? { vi: 'Ba thanh đỏ dài bằng nhau: điểm này cách đều ba đỉnh.', en: 'The three red bars are equal: this point is equally far from the corners.' }
      : { vi: 'Ba thanh đỏ dài bằng nhau: điểm này cách đều ba cạnh.', en: 'The three red bars are equal: this point is equally far from the sides.' };
    return corner ? { vi: 'Ba thanh đỏ dài ngắn khác nhau. Việc này cần điểm cách đều ba đỉnh, phải vẽ ba đường trung trực.', en: 'The red bars differ. This job needs a point equally far from the corners: draw perpendicular bisectors.' }
      : { vi: 'Ba thanh đỏ dài ngắn khác nhau. Việc này cần điểm cách đều ba cạnh, phải vẽ ba đường phân giác.', en: 'The red bars differ. This job needs a point equally far from the sides: draw angle bisectors.' };
  }

  function mount(container, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, clear = ui.clear, S = KL.svg;
    ui.addStyle('m9-circum-incircle-w', '.m9cic .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9cic .wk-seg button{min-height:46px;min-width:46px}.m9cic .wk-group{margin-top:.6rem}');
    var SETS = { where: WHERE, lines: LINES }, TASK = { where: 'hit-right', lines: 'hit-obtuse' };
    var book = {}, st = { mode: 'where', at: { where: 0, lines: 0 }, seen: { where: {}, lines: {} }, note: {} };   // seen: case id -> the guess on show
    Object.keys(SETS).forEach(function (m) { book[m] = marks(SETS[m].map(function (k) { return k.id; })); });
    var wrap = h('div.m9cic'), redraw = [], panels = {};

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || ''); b.el.setAttribute('data-key', o.key || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    function now(m) { return SETS[m][st.at[m]]; }
    function open(m, id) { return !book[m].ok[id] && !book[m].lock[id]; }

    function choose(m, i) {
      st.at[m] = i; st.note[m] = null;
      if (open(m, now(m).id)) delete st.seen[m][now(m).id];   // open again: the picture starts fresh
    }
    function guess(m, i) {
      var k = now(m), b = book[m], pick = k.order[i];
      if (b.ok[k.id]) { st.note[m] = { vi: 'Hình này con làm đúng rồi. Chọn hình khác nhé.', en: 'You already have this one. Pick another.' }; return; }
      if (b.lock[k.id]) { st.note[m] = { vi: 'Hình này đang để sau.' + AGAIN.vi, en: 'This one is waiting.' + AGAIN.en }; return; }
      var right = pick === k.answer, res = b.guess(k.id, right);
      st.seen[m][k.id] = pick;
      st.note[m] = join(right ? { vi: 'Đúng. ', en: 'Right. ' } : { vi: 'Chưa đúng. ', en: 'Not yet. ' }, m === 'where' ? whyWhere(k) : whyLines(k, pick), right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
      if (b.count() >= NEED[m]) ctx.done(TASK[m]);
    }

    function panel(m, pickLabel, alt) {
      var pic = S.create(400, m === 'where' ? 280 : 292, { alt: alt }), ask = h('div.wk-readout', { 'data-role': 'ask-' + m }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + m }), asked = '';
      pic.setAttribute('data-role', 'picture');
      var box = h('div', { 'data-role': 'panel-' + m }, [
        seg(m + '-case', m === 'where' ? { vi: 'Chọn tam giác', en: 'Pick a triangle' } : { vi: 'Chọn việc', en: 'Pick a job' }, SETS[m].map(function (_, i) { return i; }), function (i) {
          var id = SETS[m][i].id, mark = book[m].ok[id] ? 'ok' : book[m].lock[id] ? 'lock' : '', s = i + 1 + (mark === 'ok' ? ' ✓' : mark ? ' ✗' : '');
          return { pressed: st.at[m] === i, mark: mark, label: { vi: s, en: s } };
        }, function (i) { choose(m, i); }),
        ask, pic,
        seg(m + '-pick', pickLabel, [0, 1, 2], function (i) { var k = now(m), key = k.order[i]; return { pressed: st.seen[m][k.id] === key, key: key, label: OPT[key] }; }, function (i) { guess(m, i); }),
        msg]);
      redraw.push(function () {
        box.hidden = st.mode !== m;
        var k = now(m);
        if (asked !== k.id) { clear(ask).appendChild(bi(m === 'where' ? { vi: '∠A = ' + k.A + '°, ∠B = ' + k.B + '°.', en: '∠A = ' + k.A + '°, ∠B = ' + k.B + '°.' } : k.ask)); asked = k.id; }
        pic.innerHTML = m === 'where' ? drawWhere(k, st.seen[m][k.id]) : drawLines(k, st.seen[m][k.id]);
        clear(msg).appendChild(bi(st.note[m] || join({ vi: 'Con đoán trước, hình hiện kết quả sau.', en: 'Guess first; then the picture shows the result.' }, { vi: ' Đã đúng ' + book[m].count() + ' hình.', en: ' Right so far: ' + book[m].count() + '.' })));
      });
      return box;
    }

    /* ---------- pictures ---------- */
    function n(v) { return Math.round(v * 10) / 10; }
    function line(p, q, color, w, dash, cls) { return '<path class="' + cls + '" d="M' + n(p[0]) + ',' + n(p[1]) + ' L' + n(q[0]) + ',' + n(q[1]) + '" fill="none" stroke="' + color + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/>'; }
    function base(H, t) { return '<rect width="400" height="' + H + '" rx="16" fill="#f8fafc"/><polygon class="shape" points="' + t.map(function (p) { return n(p[0]) + ',' + n(p[1]); }).join(' ') + '" fill="#fef3c7" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>'; }
    function ring(p, r, cls) { return '<circle class="' + cls + '" cx="' + n(p[0]) + '" cy="' + n(p[1]) + '" r="' + n(r) + '" fill="none" stroke="#1d4ed8" stroke-width="3"/>'; }
    function dot(p) { return '<circle class="point" cx="' + n(p[0]) + '" cy="' + n(p[1]) + '" r="6" fill="#b91c1c"/>'; }
    function drawWhere(k, seen) {
      var t = place(k), O = [k.cx, k.cy], out = base(280, t);
      if (seen) out += ring(O, k.R, 'circum') + t.map(function (p) { return line(O, p, '#b91c1c', 2.5, true, 'far'); }).join('') + dot(O);
      return out + t.map(function (p, i) { var f = (k.R + 20) / k.R; return S.t(n(O[0] + (p[0] - O[0]) * f), n(O[1] + (p[1] - O[1]) * f + 6.5), 'ABC'[i], 'ABC'[i], { size: 23, weight: 700, fill: '#0f172a' }); }).join('');
    }
    function drawLines(k, seen) {
      var m = meet(k, seen || 'perp'), out = base(292, m.t);
      if (!seen) return out;
      var near = Math.min.apply(null, m.far);
      out += m.from.map(function (p) { var l = dist(p, m.p), f = (l + 16) / l; return line(p, [p[0] + (m.p[0] - p[0]) * f, p[1] + (m.p[1] - p[1]) * f], '#166534', 2.5, true, 'chosen'); }).join('') +
        ring(m.p, near, 'try') + m.ends.map(function (e) { return line(m.p, e, '#b91c1c', 3, false, 'far'); }).join('') + dot(m.p);
      /* the same three distances side by side, twice as long as in the picture */
      return out + m.far.map(function (d, i) { return line([90, 236 + 18 * i], [90 + 2 * d, 236 + 18 * i], '#b91c1c', 9, false, 'bar'); }).join('');
    }

    wrap.appendChild(seg('mode', { vi: 'Con chơi phần nào?', en: 'Which part?' }, ['where', 'lines'], function (v) {
      return { pressed: st.mode === v, label: v === 'where' ? { vi: 'O nằm đâu?', en: 'Where is O?' } : { vi: 'Vẽ đường nào?', en: 'Which lines?' } };
    }, function (v) { st.mode = v; }));
    wrap.appendChild(panel('where', { vi: 'O cách đều ba đỉnh. Con đoán O nằm ở đâu?', en: 'O is equally far from the corners. Where is it?' }, { vi: 'Tam giác ABC vẽ đúng số đo góc; đoán xong mới hiện O và đường tròn', en: 'Triangle ABC drawn with true angles; O and the circle show after the guess' }));
    wrap.appendChild(panel('lines', { vi: 'Con vẽ ba đường nào để tìm điểm đó?', en: 'Which three lines find that point?' }, { vi: 'Một tam giác; chọn xong mới hiện ba đường, điểm chung và ba khoảng cách', en: 'A triangle; the lines, their common point and three distances show after the choice' }));
    container.appendChild(wrap);
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () { clear(container); } };
  }

  mount.model = {
    circumR: circumR,
    inR: inR,
    circumcenterPos: circumcenterPos,
    solveTriangleCircles: solveTriangleCircles,
    marks: marks, place: place, meet: meet, WHERE: WHERE, LINES: LINES, NEED: NEED
  };
  KL.registerWidget('m9-circum-incircle/drag-vertex', mount);
})(typeof window !== 'undefined' ? window : globalThis);
