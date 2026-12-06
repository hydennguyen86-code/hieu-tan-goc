/* [Opus] p8-pressure widgets.
 * "p8-pressure/sand": a brick 20 cm x 10 cm x 5 cm, 2 kg (weight 20 N with g = 10 N/kg), stands in a glass tray of sand.
 * Pick the face that touches the sand and how many bricks are stacked (1-3); read F, S (cm2 and m2) and p = F/S,
 * and watch how deep the stack sinks. The sink depth is drawn proportional to p (exaggerated: 10 drawing units per 1000 Pa).
 * Drawing rule: 1 cm of brick = 4 drawing units; the depth direction is drawn oblique (0.35 x depth, up and to the right),
 * so the front face of every brick is to scale and the stack height is count x brick height.
 * Rhythm "predict -> try -> explain" (pilot): the child first guesses which face sinks deepest (the face buttons stay locked),
 * then turns the brick onto each face to check, then picks the reason (the same 20 N on a smaller area gives a bigger pressure).
 * Pure model: KL.widgets['p8-pressure/sand'].model (no DOM, unit-tested).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var G = 10;   // N per kg, as in the textbook exercises (weight of 1 kg = 10 N)
  var BRICK = { a: 20, b: 10, c: 5, m: 2 };   // cm, cm, cm, kg
  /* Each way of standing the brick: w x d is the face on the sand (cm), h is the height of one brick (cm). */
  var FACES = [
    { id: 'big',   name: { vi: 'Mặt lớn', en: 'Big face' },      w: 20, d: 10, h: 5 },
    { id: 'mid',   name: { vi: 'Mặt vừa', en: 'Middle face' },   w: 20, d: 5,  h: 10 },
    { id: 'small', name: { vi: 'Mặt nhỏ', en: 'Small face' },    w: 10, d: 5,  h: 20 }
  ];
  var MAX_COUNT = 3, SINK_PER_PA = 0.01;

  function round(x, k) { var p = Math.pow(10, k == null ? 6 : k); return Math.round(x * p) / p; }

  var model = {
    G: G, BRICK: BRICK, FACES: FACES, MAX_COUNT: MAX_COUNT, SINK_PER_PA: SINK_PER_PA,
    /** Weight in N of a mass in kg (g = 10 N/kg). */
    weight: function (mKg) { return round(mKg * G); },
    /** p = F / S with F in N and S in m2 -> Pa (N/m2). NaN when S <= 0 or F is not a number. */
    pressure: function (F, S_m2) { return (S_m2 > 0 && isFinite(F)) ? round(F / S_m2) : NaN; },
    /** cm2 -> m2: divide by 10 000 (1 m2 = 100 cm x 100 cm). */
    cm2ToM2: function (x) { return round(x / 10000, 8); },
    /** m2 -> cm2: multiply by 10 000. */
    m2ToCm2: function (x) { return round(x * 10000, 6); },
    face: function (id) { return FACES.filter(function (f) { return f.id === id; })[0] || null; },
    /** Area of a face of the brick in cm2: big 200, mid 100, small 50. null for an unknown face. */
    area: function (faceId) { var f = model.face(faceId); return f ? f.w * f.d : null; },
    /** `count` bricks (1-3) stacked on `face`: { face, count, F (N), Scm2, S (m2), p (Pa), height (cm) }. null if invalid. */
    brick: function (faceId, count) {
      var f = model.face(faceId);
      if (!f || count !== Math.floor(count) || count < 1 || count > MAX_COUNT) return null;
      var F = model.weight(BRICK.m) * count, Scm2 = f.w * f.d, S = model.cm2ToM2(Scm2);
      return { face: f.id, count: count, F: F, Scm2: Scm2, S: S, p: model.pressure(F, S), height: f.h * count };
    },
    /** How deep the stack sinks, in drawing units: proportional to p (10 units per 1000 Pa). 0 for p <= 0 or not a number. */
    sinkDepth: function (p) { return p > 0 && isFinite(p) ? round(p * SINK_PER_PA, 3) : 0; },
    /** Answers for the "predict" question: which face, put down with 1 brick, sinks deepest? */
    GUESSES: [
      { id: 'big', vi: 'Mặt lớn', en: 'Big face' }, { id: 'mid', vi: 'Mặt vừa', en: 'Middle face' },
      { id: 'small', vi: 'Mặt nhỏ', en: 'Small face' }, { id: 'same', vi: 'Lún như nhau', en: 'All the same' }
    ],
    /** The face that really sinks deepest with 1 brick (smallest area): 'small'. */
    deepestFace: function () { return FACES.slice().sort(function (a, b) { return a.w * a.d - b.w * b.d; })[0].id; },
    /** Reasons offered after the test; exactly one is right. */
    REASONS: [
      { id: 'area', correct: true, vi: 'Cùng áp lực 20 N dồn lên diện tích nhỏ hơn, nên áp suất lớn hơn', en: 'The same 20 N presses on a smaller area, so the pressure is bigger',
        fb: { vi: 'Đúng rồi. Mặt nhỏ 50 cm² chỉ bằng 1/4 mặt lớn, nên áp suất gấp 4 lần: 4000 Pa so với 1000 Pa.', en: 'Right. The 50 cm² face is a quarter of the big face, so the pressure is 4 times as big: 4000 Pa against 1000 Pa.' } },
      { id: 'heavier', vi: 'Khi dựng đứng, viên gạch nặng hơn', en: 'Standing up, the brick is heavier',
        fb: { vi: 'Viên gạch vẫn là 2 kg, áp lực vẫn là 20 N ở cả ba cách đặt. Chỉ diện tích bị ép thay đổi.', en: 'The brick is still 2 kg and presses with 20 N every way. Only the area pressed changes.' } },
      { id: 'tall', vi: 'Gạch đứng cao hơn nên đè mạnh hơn', en: 'A taller brick pushes harder',
        fb: { vi: 'Chiều cao không làm áp lực lớn hơn: F vẫn là 20 N. Lún sâu vì F dồn lên mặt nhỏ.', en: 'Height does not make the force bigger: F is still 20 N. It sinks deeper because F is on a small face.' } }
    ],
    /** Every setup the widget offers, sorted from the smallest to the biggest pressure. */
    setups: function () {
      var out = [];
      FACES.forEach(function (f) { for (var n = 1; n <= MAX_COUNT; n++) out.push(model.brick(f.id, n)); });
      return out.sort(function (a, b) { return a.p - b.p; });
    },
    /** Number text: Vietnamese decimal comma, English decimal point; groups of 3 with a space from 5 digits on (4000, 12 000). */
    num: function (x, lang) {
      var s = String(round(x, 6)), parts = s.split('.'), int = parts[0];
      if (int.replace('-', '').length >= 5) int = int.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
      return parts.length > 1 ? int + (lang === 'en' ? '.' : ',') + parts[1] : int;
    }
  };

  /* colours shared with the lesson figures */
  var BR_FRONT = '#d9653b', BR_TOP = '#f2a27e', BR_SIDE = '#b44a26', BR_EDGE = '#7c2d12';
  var SAND_FRONT = '#fcd34d', SAND_TOP = '#fef3c7', SAND_SIDE = '#f2c230', SAND_EDGE = '#b45309';

  function sand(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, N = model.num;
    var st = { face: 'big', count: 1, tried: {}, order: [], last: null, phase: 'predict', guess: null, reason: null };
    var W = 400, H = 300, PX = 4, OBL = 0.35, X1 = 24, X2 = 344, BAND = 18, SAND = 150, BOT = 286, CX = 170, RULER = 318;
    KL.ui.addStyle('p8-pressure', '.pr8-lab .wk-seg button{min-height:46px;min-width:46px}.pr8-log{margin:.2rem 0 0;padding-left:1.3rem;font-size:.9rem;font-weight:700}' +
      '.pr8-lab .kl-svg{max-width:460px;display:block;margin:0 auto}.pr8-lab>.wk-controls,.pr8-lab>.wk-group{margin-top:.8rem}' +
      '.pr8-step{border:2px solid #c4b5fd;background:#f5f3ff;border-radius:14px;padding:.6rem .8rem;margin-bottom:.8rem}.pr8-step .wk-seg button{min-height:46px}' +
      '.pr8-step .wk-seg{flex-wrap:wrap}.pr8-step [aria-pressed="true"].pr8-wrong{background:#fee2e2;border-color:#dc2626}');
    var wrap = h('div.pr8-lab');
    host.appendChild(wrap);

    var svg = S.create(W, H, { alt: { vi: 'Khay kính đựng cát, viên gạch đặt trên cát và lún xuống', en: 'A glass tray of sand with bricks standing on it and sinking in' } });
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var log = h('ol.pr8-log', { 'data-role': 'log' });

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value), disabled: st.phase === 'predict' ? true : null,
            onclick: function () { set(o.value); } }, bi(o.label)));
        });
      }
      draw();
      var g = h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
      g.redraw = draw;
      return g;
    }

    var faceSeg = seg({ vi: 'Mặt đặt xuống cát', en: 'Face on the sand' },
      FACES.map(function (f) { return { value: f.id, label: { vi: f.name.vi + ' ' + f.w + ' × ' + f.d, en: f.name.en + ' ' + f.w + ' × ' + f.d } }; }),
      function () { return st.face; }, function (v) { st.face = v; place(); }, 'face');
    var countSeg = seg({ vi: 'Số viên gạch chồng lên nhau', en: 'Bricks in the stack' },
      [1, 2, 3].map(function (n) { return { value: n, label: { vi: n + ' viên', en: n + (n > 1 ? ' bricks' : ' brick') } }; }),
      function () { return st.count; }, function (v) { st.count = v; place(); }, 'count');

    var stepBox = h('div.pr8-step', { 'data-role': 'pilot', 'aria-live': 'polite' });
    function choice(role, items, pick, onPick) {
      return h('div.wk-seg', { role: 'group', 'data-role': role }, items.map(function (it) {
        return h('button', { type: 'button', 'data-value': it.id, 'aria-pressed': pick === it.id ? 'true' : 'false', class: pick === it.id && it.correct === undefined && role === 'reason' ? 'pr8-wrong' : null,
          onclick: function () { onPick(it.id); } }, bi({ vi: it.vi, en: it.en }));
      }));
    }
    function drawStep() {
      KL.ui.clear(stepBox);
      var G = model.GUESSES, guessName = st.guess && G.filter(function (g) { return g.id === st.guess; })[0];
      stepBox.setAttribute('data-phase', st.phase);
      if (st.phase === 'predict') {
        stepBox.appendChild(bi({ vi: '1. Đoán trước: đặt mặt nào xuống cát thì viên gạch lún sâu nhất?', en: '1. Predict first: which face, put down on the sand, makes the brick sink deepest?' }, 'p', 'wk-label'));
        stepBox.appendChild(choice('guess', G, null, function (id) { st.guess = id; st.phase = 'test'; render(); }));
        return;
      }
      stepBox.appendChild(bi({ vi: 'Con đoán: ' + guessName.vi.toLowerCase() + '.', en: 'Your guess: ' + guessName.en.toLowerCase() + '.' }, 'p', 'wk-value'));
      if (st.phase === 'test') {
        var left = FACES.filter(function (f) { return !st.tried[f.id + '-1']; }).map(function (f) { return f.name; });
        stepBox.appendChild(bi({ vi: '2. Xoay viên gạch: chọn từng mặt đặt xuống cát (1 viên) và xem vết lún. Còn: ' + left.map(function (n) { return n.vi.toLowerCase(); }).join(', ') + '.',
          en: '2. Turn the brick: put each face down on the sand (1 brick) and watch the dent. Still to try: ' + left.map(function (n) { return n.en.toLowerCase(); }).join(', ') + '.' }, 'p', 'wk-label'));
        return;
      }
      var deep = model.deepestFace(), right = st.guess === deep;
      stepBox.appendChild(bi(right ? { vi: 'Thí nghiệm cho thấy mặt nhỏ lún sâu nhất. Con đoán đúng!', en: 'The test shows the small face sinks deepest. You guessed right!' }
        : { vi: 'Thí nghiệm cho thấy mặt nhỏ lún sâu nhất, khác với điều con đoán.', en: 'The test shows the small face sinks deepest, not what you guessed.' }, 'p', 'wk-value'));
      stepBox.appendChild(bi({ vi: '3. Giải thích: vì sao mặt nhỏ lún sâu nhất?', en: '3. Explain: why does the small face sink deepest?' }, 'p', 'wk-label'));
      stepBox.appendChild(choice('reason', model.REASONS, st.reason, function (id) {
        st.reason = id;
        var r = model.REASONS.filter(function (x) { return x.id === id; })[0];
        if (r.correct) { st.phase = 'done'; ctx.done('explain'); }
        drawStep();
      }));
      if (st.reason) {
        var rr = model.REASONS.filter(function (x) { return x.id === st.reason; })[0];
        stepBox.appendChild(h('div.fb.' + (rr.correct ? 'fb-ok' : 'fb-no'), { 'data-role': 'reason-fb' }, bi(rr.fb)));
      }
    }

    wrap.appendChild(stepBox);
    wrap.appendChild(svg);
    wrap.appendChild(h('div.wk-controls', null, [faceSeg, countSeg]));
    wrap.appendChild(readout);
    wrap.appendChild(msg);
    wrap.appendChild(h('div.wk-group', null, [bi({ vi: 'Sổ ghi các cách đã thử', en: 'Notebook: setups tried' }, 'span', 'wk-label'), log]));

    function add(nodes) { nodes.forEach(function (n) { svg.appendChild(n); }); }
    function poly(pts, fill, stroke, extra) {
      return el('polygon', Object.assign({ points: pts.map(function (p) { return p[0] + ',' + p[1]; }).join(' '), fill: fill,
        stroke: stroke || 'none', 'stroke-width': stroke ? 2 : null, 'stroke-linejoin': 'round' }, extra || {}));
    }

    /* one brick: front face w x h (to scale), top and right side drawn oblique; yb = bottom of the front face */
    function brickNodes(x0, yb, f, top) {
      var w = f.w * PX, hh = f.h * PX, o = round(f.d * PX * OBL, 2), yt = yb - hh, out = [];
      out.push(poly([[x0 + w, yb], [x0 + w + o, yb - o], [x0 + w + o, yt - o], [x0 + w, yt]], BR_SIDE, BR_EDGE));
      if (top) out.push(poly([[x0, yt], [x0 + w, yt], [x0 + w + o, yt - o], [x0 + o, yt - o]], BR_TOP, BR_EDGE));
      out.push(el('rect', { x: x0, y: yt, width: w, height: hh, fill: BR_FRONT, stroke: BR_EDGE, 'stroke-width': 2, class: 'brick brick-' + f.id,
        'data-w': f.w, 'data-h': f.h }));
      return out;
    }

    function drawSvg() {
      var f = model.face(st.face), r = model.brick(st.face, st.count), dep = model.sinkDepth(r.p), yb = SAND + dep;
      var w = f.w * PX, x0 = CX - w / 2, o = round(f.d * PX * OBL, 2), xR = x0 + w, i, k;
      S.clear(svg);
      svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, rx: 16, fill: '#f8fafc' }));
      /* sand: top surface (behind), right side, front face seen through the glass */
      add([poly([[X1, SAND], [X2, SAND], [X2 + BAND, SAND - BAND], [X1 + BAND, SAND - BAND]], SAND_TOP, SAND_EDGE),
        poly([[X2, SAND], [X2 + BAND, SAND - BAND], [X2 + BAND, BOT - BAND], [X2, BOT]], SAND_SIDE, SAND_EDGE),
        el('rect', { x: X1, y: SAND, width: X2 - X1, height: BOT - SAND, fill: SAND_FRONT, stroke: SAND_EDGE, 'stroke-width': 2 })]);
      for (i = 0; i < 26; i++) svg.appendChild(el('circle', { cx: X1 + 10 + ((i * 53) % (X2 - X1 - 20)), cy: SAND + 14 + ((i * 37) % (BOT - SAND - 22)), r: 2, fill: '#d97706', opacity: 0.55 }));
      /* the stack, bottom brick first; the front faces press against the glass */
      for (k = 0; k < st.count; k++) add(brickNodes(x0, yb - k * f.h * PX, f, k === st.count - 1));
      /* sand hides the sunk part of the right side face */
      if (dep > 0) add([el('rect', { x: x0, y: SAND, width: w, height: dep, fill: SAND_FRONT, opacity: 0.4 }), poly([[xR, SAND], [xR + o, SAND - o], [xR + o, SAND]], SAND_TOP),
        el('rect', { x: xR + 1, y: SAND, width: o, height: dep + 1, fill: SAND_FRONT })]);
      /* the original sand level across the brick, and the depth it sank (red bracket) */
      add([el('line', { x1: x0 - 4, y1: SAND, x2: xR + 4, y2: SAND, stroke: SAND_EDGE, 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }),
        el('line', { x1: x0 - 12, y1: SAND, x2: x0 - 12, y2: yb, stroke: '#dc2626', 'stroke-width': 4, class: 'sink', 'data-p': r.p, 'data-depth': dep, 'data-role': 'sink' }),
        el('line', { x1: x0 - 18, y1: SAND, x2: x0 - 6, y2: SAND, stroke: '#dc2626', 'stroke-width': 3 }),
        el('line', { x1: x0 - 18, y1: yb, x2: x0 - 6, y2: yb, stroke: '#dc2626', 'stroke-width': 3 })]);
      /* depth ruler on the glass: one tick per 1000 Pa of pressure, long tick every 4000 Pa; red marker now, grey marker last time */
      svg.appendChild(el('line', { x1: RULER, y1: SAND, x2: RULER, y2: SAND + model.sinkDepth(12000), stroke: '#334155', 'stroke-width': 2 }));
      for (i = 0; i <= 12; i++) {
        var y = SAND + model.sinkDepth(i * 1000);
        svg.appendChild(el('line', { x1: RULER, y1: y, x2: RULER + (i % 4 ? 7 : 14), y2: y, stroke: '#334155', 'stroke-width': 2 }));
      }
      if (st.last && st.last.p !== r.p) {
        var yl = SAND + model.sinkDepth(st.last.p);
        svg.appendChild(el('path', { d: 'M' + (RULER - 3) + ',' + yl + ' l-12,-7 l0,14 z', fill: '#94a3b8', 'data-role': 'last-marker' }));
      }
      svg.appendChild(el('path', { d: 'M' + (RULER - 3) + ',' + yb + ' l-12,-7 l0,14 z', fill: '#dc2626', 'data-role': 'marker' }));
    }

    function place() {
      var key = st.face + '-' + st.count, r = model.brick(st.face, st.count), prev = st.cur || null;
      if (prev && prev.face === r.face && prev.count === r.count) { render(); return; }   // same button again: nothing changed
      st.last = prev; st.cur = r;
      if (!st.tried[key]) {
        st.tried[key] = r; st.order.push(key);
        var f = model.face(st.face);
        log.appendChild(h('li', null, bi({ vi: r.count + ' viên, ' + f.name.vi.toLowerCase() + ': F = ' + r.F + ' N, S = ' + r.Scm2 + ' cm², p = ' + N(r.p, 'vi') + ' Pa',
          en: r.count + (r.count > 1 ? ' bricks, ' : ' brick, ') + f.name.en.toLowerCase() + ': F = ' + r.F + ' N, S = ' + r.Scm2 + ' cm², p = ' + N(r.p, 'en') + ' Pa' })));
      }
      if (['big', 'mid', 'small'].every(function (id) { return st.tried[id + '-1']; })) { ctx.done('faces'); if (st.phase === 'test') st.phase = 'explain'; }
      if (r.count >= 2) ctx.done('stack');
      var ps = st.order.map(function (k) { return st.tried[k].p; });
      if (ps.some(function (p, i) { return ps.indexOf(p) !== i; })) ctx.done('same-p');
      if (st.face === 'small' && st.count === MAX_COUNT) ctx.done('deepest');
      render();
    }

    function render() {
      var r = model.brick(st.face, st.count), prev = st.last, m;
      faceSeg.redraw(); countSeg.redraw(); drawStep();
      drawSvg();
      KL.ui.clear(readout);
      readout.appendChild(bi({ vi: 'F = ' + r.count + ' × 20 = ' + r.F + ' N', en: 'F = ' + r.count + ' × 20 = ' + r.F + ' N' }, 'span', 'wk-value'));
      var f = model.face(st.face);
      readout.appendChild(bi({ vi: 'S = ' + f.w + ' × ' + f.d + ' = ' + r.Scm2 + ' cm² = ' + N(r.S, 'vi') + ' m²', en: 'S = ' + f.w + ' × ' + f.d + ' = ' + r.Scm2 + ' cm² = ' + N(r.S, 'en') + ' m²' }, 'span', 'wk-value'));
      readout.appendChild(bi({ vi: 'p = F : S = ' + r.F + ' : ' + N(r.S, 'vi') + ' = ' + N(r.p, 'vi') + ' Pa', en: 'p = F / S = ' + r.F + ' / ' + N(r.S, 'en') + ' = ' + N(r.p, 'en') + ' Pa' }, 'span', 'wk-value'));
      if (st.phase === 'predict') m = { vi: 'Viên gạch 2 kg ép lên cát một lực 20 N. Con đoán trước, rồi mới xoay gạch để kiểm tra.',
        en: 'The 2 kg brick presses on the sand with a force of 20 N. Make your guess first, then turn the brick to check.' };
      else if (!prev) m = { vi: 'Viên gạch 2 kg ép lên cát một lực 20 N. Con đổi mặt đặt xuống hoặc chồng thêm gạch, rồi xem vết lún.',
        en: 'The 2 kg brick presses on the sand with a force of 20 N. Change the face or stack more bricks, then watch how deep it sinks.' };
      else if (r.p > prev.p) m = { vi: 'Lún sâu hơn lần trước, vì áp suất tăng từ ' + N(prev.p, 'vi') + ' Pa lên ' + N(r.p, 'vi') + ' Pa.',
        en: 'It sinks deeper than last time: the pressure rose from ' + N(prev.p, 'en') + ' Pa to ' + N(r.p, 'en') + ' Pa.' };
      else if (r.p < prev.p) m = { vi: 'Lún nông hơn lần trước, vì áp suất giảm từ ' + N(prev.p, 'vi') + ' Pa xuống ' + N(r.p, 'vi') + ' Pa.',
        en: 'It sinks less than last time: the pressure fell from ' + N(prev.p, 'en') + ' Pa to ' + N(r.p, 'en') + ' Pa.' };
      else m = { vi: 'Lún sâu bằng lần trước. Lực và mặt ép đã đổi, nhưng F : S vẫn bằng ' + N(r.p, 'vi') + ' Pa.',
        en: 'It sinks just as deep as last time. F and S changed, but F / S is still ' + N(r.p, 'en') + ' Pa.' };
      KL.ui.clear(msg).appendChild(bi(m));
    }
    st.cur = null;
    place();
    return { destroy: function () {} };
  }
  sand.model = model;

  KL.registerWidget('p8-pressure/sand', sand);
})(typeof window !== 'undefined' ? window : globalThis);
