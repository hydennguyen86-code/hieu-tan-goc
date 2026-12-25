/* [Opus] p6-spring widgets.
 * "p6-spring/hang-lab", two modes:
 *  1. "spring": hang identical 50 g masses (buttons +/-) on a coil spring. Original length l0 = 9 cm, and every 50 g
 *     stretches it 2.5 cm (k = 0.05 cm per g), so l = l0 + k * m and the extension dl = l - l0 is proportional to m.
 *     Up to 300 g the spring always goes back to 9 cm. The 7th mass (350 g) is past the limit: the spring is overstretched
 *     and keeps a permanent extra 3 cm, seen only after the child has guessed its length with all masses off.
 *     These are illustrative numbers for one made-up spring (the lesson says so).
 *     Drawing rule: 1 cm = 8 drawing units, ruler zero = top of the spring, so the drawn spring is exactly l cm long.
 *  2. "arrow": choose a force (10-60 N) and a scale (1 square = 5, 10 or 20 N); predict the length in squares before
 *     drawing. The arrow is force / scale squares long, 1 square = 24 drawing units, tail at the point of application.
 * Guess first, then see. A case (one mass, "all masses off", or one force with one scale) counts when the prediction is right.
 * A wrong case waits until a NEW case, never right before, is guessed right. When every case left is waiting, all reopen.
 * Pure model (no DOM, unit-tested): KL.widgets['p6-spring/hang-lab'].model
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var L0 = 9;          // cm, original length of the spring
  var K = 0.05;        // cm of stretch per gram (2.5 cm per 50 g)
  var STEP = 50;       // g, one mass
  var LIMIT = 300;     // g, largest mass the spring takes and still springs back
  var MAX = 350;       // g, the widget stops at 7 masses (the 7th breaks the spring)
  var SET = 3;         // cm, permanent extra length after overstretching (illustrative)
  var FORCES = [10, 20, 30, 40, 50, 60];   // N
  var SCALES = [5, 10, 20];                // N per square

  function round(x, k) { var p = Math.pow(10, k == null ? 6 : k); return Math.round(x * p) / p; }

  var model = {
    L0: L0, K: K, STEP: STEP, LIMIT: LIMIT, MAX: MAX, SET: SET, FORCES: FORCES, SCALES: SCALES,
    /** Extension dl in cm for a hanging mass in g: dl = k * m (default k = 0.05 cm/g). Proportional to the mass. */
    stretch: function (massG, k) { return round((k == null ? K : k) * massG); },
    /** Length l in cm of the spring with a hanging mass: l = l0 + k * m. */
    length: function (L0cm, massG, k) { return round((L0cm == null ? L0 : L0cm) + model.stretch(massG, k)); },
    /** True while the mass is small enough for the spring to spring back (0 <= m <= 300 g). */
    withinLimit: function (massG) { return massG >= 0 && massG <= LIMIT; },
    /** Arrow length in scale units (cm or squares): force / scale, scale = newtons per unit. 30 N at 10 N per cm -> 3. */
    arrowLength: function (forceN, scale) { return scale > 0 ? round(forceN / scale) : NaN; },
    /** Length the widget draws: within the limit l0 + k m; once the spring is broken, l0 + SET + k m (illustrative). */
    drawnLength: function (massG, broken) { return round(model.length(L0, massG) + (broken ? SET : 0)); },
    /** One row of the results table: { m, l0, l, dl } in g and cm. */
    row: function (massG) { return { m: massG, l0: L0, l: model.length(L0, massG), dl: model.stretch(massG) }; },
    /** Rows for 0, 50, ..., up to maxG (default the limit). */
    table: function (maxG) { var out = []; for (var m = 0; m <= (maxG == null ? LIMIT : maxG); m += STEP) out.push(model.row(m)); return out; },
    /** Number text: Vietnamese decimal comma, English decimal point. */
    num: function (x, lang) { var s = String(round(x, 3)); return lang === 'en' ? s : s.replace('.', ','); }
  };

  /* drawing constants shared by both modes */
  var W = 400, PX = 8, TOP = 44, SX = 160, RX = 262, H_SPRING = 420, UNIT = 24, H_ARROW = 276, RULER = 32;
  var STEEL = '#475569', RED = '#dc2626', BLUE = '#2563eb', INK = '#1e293b', MASS = '#64748b', MASS_EDGE = '#1e293b';

  /** Zigzag coil spring from (x, y0) straight down, exactly lenPx long (6-unit straight leads at both ends). */
  function springD(x, y0, lenPx, coils, amp, uneven) {
    var lead = 6, body = lenPx - 2 * lead, n = coils * 2, d = 'M' + x + ',' + y0 + ' L' + x + ',' + (y0 + lead), y = y0 + lead;
    for (var i = 1; i <= n; i++) {
      var f = i / n;
      if (uneven) f = f < 0.5 ? f * 0.6 : 0.3 + (f - 0.5) * 1.4;
      y = y0 + lead + body * f;
      d += ' L' + (i === n ? x : x + (i % 2 ? amp : -amp)) + ',' + round(y, 2);
    }
    return d + ' L' + x + ',' + (y0 + lenPx);
  }

  /* What the child can predict. The right button changes place from one mass to the next: one button pressed all the time is never
   * right at two neighbouring masses, nor at a mass and its double. */
  var GUESS = { 50: [2.5, 11.5, 18], 100: [14, 23, 5], 150: [7.5, 34.5, 16.5], 200: [28, 19, 10], 250: [21.5, 12.5, 23], 300: [15, 24, 33] };
  var OVER = [
    { value: 'even', label: { vi: 'vẫn dãn đều, 26,5 cm', en: 'still even, 26.5 cm' } },
    { value: 'stop', label: { vi: 'không dãn thêm nữa', en: 'no more stretch' } },
    { value: 'over', label: { vi: 'dãn quá mức, dài hơn 26,5 cm', en: 'overstretched, over 26.5 cm' } }
  ];
  var OFF = [
    { value: 'longer', label: { vi: 'dài hơn 9 cm', en: 'longer than 9 cm' } },
    { value: 'same', label: { vi: 'đúng 9 cm', en: 'exactly 9 cm' } },
    { value: 'shorter', label: { vi: 'ngắn hơn 9 cm', en: 'shorter than 9 cm' } }
  ];
  function unit(x, vi, en) { return { value: String(x), label: { vi: model.num(x, 'vi') + ' ' + vi, en: model.num(x, 'en') + ' ' + en } }; }
  /** Prediction buttons for a case: a mass in g, or 'off' (all masses taken off the overstretched spring). */
  model.springOptions = function (key) {
    if (key === 'off') return OFF;
    return key > LIMIT ? OVER : GUESS[key].map(function (x) { return unit(x, 'cm', 'cm'); });
  };
  model.springAnswer = function (key) { return key === 'off' ? 'longer' : key > LIMIT ? 'over' : String(model.length(L0, key)); };
  /** Right button in place 3 at 5 N a square, 1 at 10 N, 2 at 20 N; the others are double and half. */
  model.arrowOptions = function (forceN, scale) {
    var u = model.arrowLength(forceN, scale), list = scale === 5 ? [2 * u, u / 2, u] : scale === 10 ? [u, 2 * u, u / 2] : [u / 2, u, 2 * u];
    return list.map(function (x) { return unit(round(x), 'ô', 'sq'); });
  };
  model.SPRING_CASES = ['50', '100', '150', '200', '250', '300', '350', 'off'];
  model.ARROW_CASES = [];
  FORCES.forEach(function (f) { SCALES.forEach(function (s) { model.ARROW_CASES.push(f + ':' + s); }); });

  /** The marks of one mode. guess(key, right) -> { counted, reopened, freed }. */
  function marks(cases) {
    var ok = {}, wait = {};
    return {
      ok: ok, wait: wait,
      guess: function (key, right) {
        var out = { counted: false, reopened: false, freed: false };
        if (right && ok[key]) out.counted = true;
        else if (right && !wait[key]) {
          ok[key] = true; out.counted = true; out.freed = Object.keys(wait).length > 0;
          Object.keys(wait).forEach(function (k) { delete wait[k]; });
        } else if (!right && !ok[key]) wait[key] = true;
        if (Object.keys(wait).length && cases.every(function (k) { return ok[k] || wait[k]; })) {
          out.reopened = true;
          Object.keys(wait).forEach(function (k) { delete wait[k]; });
        }
        return out;
      }
    };
  }
  model.marks = marks;

  var AGAIN = { vi: ' Con làm đúng một ca mới rồi hãy quay lại.', en: ' Get a new case right, then come back.' };
  var REOPEN = { vi: ' Con được thử lại tất cả các ca.', en: ' You can try every case again.' };
  function wrongText(chosen, result, res) {
    var end = res.reopened ? REOPEN : AGAIN;
    return { vi: 'Con đoán ' + chosen.vi + ', kết quả là ' + result.vi + '.' + end.vi, en: 'You predicted ' + chosen.en + '; the result is ' + result.en + '.' + end.en };
  }
  function rightText(res, more) {
    if (!res.counted) {
      var end = res.reopened ? REOPEN : AGAIN;
      return { vi: 'Dự đoán của con đúng, nhưng ca này chưa được tính.' + end.vi, en: 'Your prediction is right, but this case does not count yet.' + end.en };
    }
    return { vi: 'Dự đoán của con đúng. ' + more.vi + (res.freed ? ' Con có thể quay lại ca đã sai.' : ''), en: 'Your prediction is right. ' + more.en + (res.freed ? ' You can go back to a case you got wrong.' : '') };
  }
  function find(list, value) { return list.filter(function (o) { return o.value === String(value); })[0].label; }

  function hangLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, N = model.num;
    var st = {
      mode: 'spring', mass: 0, broken: false, unloaded: false, seen: {}, predSpring: null, overRight: false, note: null,
      force: 40, scale: 10, predArrow: null, arrowDrawn: false, arrowNote: null
    };
    var springMarks = marks(model.SPRING_CASES), arrowMarks = marks(model.ARROW_CASES);
    KL.ui.addStyle('p6-spring', '.sp6-lab .kl-svg{max-width:440px;display:block;margin:0 auto}.sp6-lab .wk-seg button,.sp6-lab .wk-btn{min-height:46px;min-width:52px}' +
      '.sp6-lab>.wk-controls,.sp6-lab>.wk-group{margin-top:.7rem}.sp6-row{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center}' +
      '.sp6-table{border-collapse:collapse;margin-top:.3rem;font-weight:700;font-size:.9rem}.sp6-table th,.sp6-table td{border:1px solid var(--line,#cbd5e1);padding:.2rem .6rem;text-align:center}' +
      '.sp6-ok{border-left:4px solid #15803d;padding-left:.6rem}.sp6-warn{border-left:4px solid #d97706;padding-left:.6rem}');
    var wrap = h('div.sp6-lab');
    host.appendChild(wrap);

    var svg = S.create(W, H_SPRING, { alt: { vi: 'Lò xo treo trên giá, bên cạnh có thước đo chiều dài; các quả nặng 50 g treo ở đầu dưới', en: 'A spring hanging from a stand next to a ruler; 50 g masses hang from its lower end' } });
    svg.setAttribute('data-role', 'picture');
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var tbody = h('tbody');
    var tableBox = h('div.wk-group', null, [bi({ vi: 'Bảng ghi kết quả (lò xo chưa hỏng)', en: 'Results table (spring not broken)' }, 'span', 'wk-label'),
      h('table.sp6-table', { 'data-role': 'table' }, [h('thead', null, [h('tr', null, [
        h('th', null, [bi({ vi: 'm (g)', en: 'm (g)' })]), h('th', null, [bi({ vi: 'l₀ (cm)', en: 'l₀ (cm)' })]),
        h('th', null, [bi({ vi: 'l (cm)', en: 'l (cm)' })]), h('th', null, [bi({ vi: 'Δl = l − l₀ (cm)', en: 'Δl = l − l₀ (cm)' })])])]), tbody])]);

    function seg(label, getOpts, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      var lbl = h('span.wk-label');
      function draw() {
        var lText = typeof label === 'function' ? label() : label;
        KL.ui.clear(lbl).appendChild(bi(lText));
        KL.ui.clear(box);
        var opts = typeof getOpts === 'function' ? getOpts() : getOpts;
        opts.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); render(); } }, bi(o.label)));
        });
      }
      draw();
      var g = h('div.wk-group', null, [lbl, box]);
      g.redraw = draw;
      return g;
    }
    function btn(label, role, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: function () { fn(); render(); } }, bi(label)); }

    var modeSeg = seg({ vi: 'Chế độ', en: 'Mode' }, [{ value: 'spring', label: { vi: 'Treo quả nặng', en: 'Hang masses' } }, { value: 'arrow', label: { vi: 'Vẽ mũi tên lực', en: 'Draw a force arrow' } }],
      function () { return st.mode; }, function (v) { st.mode = v; }, 'mode');

    /** The case the next press will test: the next mass, or 'off' once the spring is overstretched. */
    function nextCase() { return st.broken ? 'off' : Math.min(MAX, st.mass + STEP); }
    var springPredSeg = seg(
      function () {
        var c = nextCase();
        if (c === 'off') return { vi: 'Đoán: bỏ hết quả ra thì lò xo dài bao nhiêu?', en: 'Predict: how long is the spring with all masses off?' };
        if (c > LIMIT) return { vi: 'Đoán: treo quả thứ 7 (' + c + ' g) thì sao?', en: 'Predict: what happens with the 7th mass (' + c + ' g)?' };
        return { vi: 'Đoán chiều dài l khi treo ' + c + ' g (giả sử mỗi 50 g dãn 2,5 cm)', en: 'Predict the length l with ' + c + ' g (suppose each 50 g stretches it 2.5 cm)' };
      },
      function () { return model.springOptions(nextCase()); },
      function () { return st.predSpring; },
      function (v) { st.predSpring = v; },
      'pred-spring'
    );
    var addBtn = btn({ vi: '+ 1 quả 50 g', en: '+ one 50 g mass' }, 'add', function () { if (!st.broken) test(); });
    var offBtn = btn({ vi: 'Bỏ hết quả ra', en: 'Take all masses off' }, 'off', function () { if (st.broken && !st.unloaded) test(); });
    var subBtn = btn({ vi: '− 1 quả 50 g', en: '− one 50 g mass' }, 'remove', function () {
      if (st.mass > 0 && !st.broken) { st.mass -= STEP; st.predSpring = null; st.note = null; }
    });
    var newBtn = btn({ vi: 'Thay lò xo mới', en: 'New spring' }, 'new', function () {
      st.broken = st.unloaded = st.overRight = false; st.mass = 0; st.predSpring = null; st.note = null;
    });
    var springControls = h('div.wk-group', null, [springPredSeg, h('div.sp6-row', null, [addBtn, offBtn, subBtn, newBtn])]);

    var forceSeg = seg({ vi: 'Độ lớn của lực', en: 'Size of the force' }, FORCES.map(function (f) { return { value: f, label: f + ' N' }; }),
      function () { return st.force; }, function (v) { st.force = v; st.predArrow = null; st.arrowDrawn = false; st.arrowNote = null; }, 'force');
    var scaleSeg = seg({ vi: 'Tỉ xích: 1 ô ứng với', en: 'Scale: 1 square stands for' }, SCALES.map(function (s) { return { value: s, label: s + ' N' }; }),
      function () { return st.scale; }, function (v) { st.scale = v; st.predArrow = null; st.arrowDrawn = false; st.arrowNote = null; }, 'scale');
    var arrowPredSeg = seg(
      function () { return { vi: 'Đoán: mũi tên ' + st.force + ' N dài mấy ô?', en: 'Predict: how many squares long is a ' + st.force + ' N arrow?' }; },
      function () { return model.arrowOptions(st.force, st.scale); },
      function () { return st.predArrow; },
      function (v) { st.predArrow = v; },
      'pred-arrow'
    );
    var checkArrowBtn = btn({ vi: 'Vẽ và kiểm tra', en: 'Draw and check' }, 'check-arrow', function () { checkArrow(); });

    wrap.appendChild(modeSeg);
    wrap.appendChild(svg);
    wrap.appendChild(readout);
    wrap.appendChild(msg);
    wrap.appendChild(springControls);
    wrap.appendChild(h('div.wk-controls', null, [forceSeg, scaleSeg, arrowPredSeg, h('div.sp6-row', null, [checkArrowBtn])]));
    wrap.appendChild(tableBox);
    var arrowControls = forceSeg.parentNode;

    /** One test: the spring takes the next mass, or the overstretched spring loses all its masses. */
    function test() {
      if (st.predSpring == null) { st.note = { tone: 'warn', text: { vi: 'Con chọn một dự đoán trước đã.', en: 'Pick a prediction first.' } }; return; }
      var key = nextCase(), options = model.springOptions(key), chosen = find(options, st.predSpring), right = st.predSpring === model.springAnswer(key);
      var res = springMarks.guess(String(key), right), ok = springMarks.ok, more;
      st.predSpring = null;
      if (key === 'off') {
        st.mass = 0; st.unloaded = true;
        if (right && res.counted && st.overRight) ctx.done('limit');
        more = { vi: 'Lò xo còn dài 12 cm, không co về 9 cm: nó đã hỏng.', en: 'It is still 12 cm long and does not go back to 9 cm: it is ruined.' };
      } else if (key > LIMIT) {
        st.mass = key; st.broken = true; st.overRight = right && res.counted;
        more = { vi: 'Các vòng không còn dãn đều. Giờ con đoán xem bỏ hết quả ra thì sao.', en: 'The coils no longer stretch evenly. Now predict what happens with all masses off.' };
      } else {
        st.mass = key; st.seen[key] = true;
        var l = model.length(L0, key), dl = model.stretch(key), half = key / 2, k;
        if (res.counted) {
          for (k = STEP; k < LIMIT; k += STEP) if (ok[k] && ok[k + STEP]) ctx.done('hang');
          for (k = STEP; 2 * k <= LIMIT; k += STEP) if (ok[k] && ok[2 * k]) ctx.done('double');
        }
        more = half % STEP === 0
          ? { vi: key + ' g nặng gấp đôi ' + half + ' g: độ dãn ' + N(dl, 'vi') + ' cm gấp đôi ' + N(model.stretch(half), 'vi') + ' cm, còn chiều dài ' + N(l, 'vi') + ' cm không gấp đôi ' + N(model.length(L0, half), 'vi') + ' cm.',
              en: key + ' g is double ' + half + ' g: the extension ' + N(dl, 'en') + ' cm is double ' + N(model.stretch(half), 'en') + ' cm, but the length ' + N(l, 'en') + ' cm is not double ' + N(model.length(L0, half), 'en') + ' cm.' }
          : { vi: 'Lò xo dài ' + L0 + ' cm lúc đầu, cộng ' + N(dl, 'vi') + ' cm dãn thêm, được ' + N(l, 'vi') + ' cm.', en: 'The spring starts at ' + L0 + ' cm and stretches ' + N(dl, 'en') + ' cm, which makes ' + N(l, 'en') + ' cm.' };
      }
      st.note = right ? { tone: res.counted ? 'ok' : 'warn', text: rightText(res, more) } : { tone: 'warn', text: wrongText(chosen, find(options, model.springAnswer(key)), res) };
    }

    function checkArrow() {
      if (st.predArrow == null) { st.arrowNote = { tone: 'warn', text: { vi: 'Con chọn một dự đoán trước đã.', en: 'Pick a prediction first.' } }; return; }
      var u = model.arrowLength(st.force, st.scale), options = model.arrowOptions(st.force, st.scale), chosen = find(options, st.predArrow), right = Number(st.predArrow) === u;
      var res = arrowMarks.guess(st.force + ':' + st.scale, right);
      st.arrowDrawn = true;
      st.predArrow = null;
      if (res.counted && SCALES.filter(function (s) { return arrowMarks.ok[st.force + ':' + s]; }).length >= 2) ctx.done('scale');
      st.arrowNote = right
        ? { tone: res.counted ? 'ok' : 'warn', text: rightText(res, { vi: 'Mỗi ô ứng với ' + st.scale + ' N nên ' + st.force + ' N dài ' + N(u, 'vi') + ' ô.', en: 'Each square stands for ' + st.scale + ' N, so ' + st.force + ' N is ' + N(u, 'en') + ' sq long.' }) }
        : { tone: 'warn', text: wrongText(chosen, find(options, u), res) };
    }

    function add(nodes) { nodes.forEach(function (n) { svg.appendChild(n); }); }
    function label(x, y, text, opts) { svg.appendChild(S.biText(x, y, text, Object.assign({ size: 23, weight: 800, fill: INK }, opts || {}))); }

    function drawSpring() {
      var lcm = model.drawnLength(st.mass, st.broken), lenPx = lcm * PX, yEnd = TOP + lenPx, n = st.mass / STEP, i;
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H_SPRING);
      S.clear(svg);
      add([el('rect', { x: 0, y: 0, width: W, height: H_SPRING, rx: 16, fill: '#f8fafc' }),
        el('rect', { x: 30, y: 24, width: 12, height: H_SPRING - 44, fill: '#94a3b8' }),
        el('rect', { x: 14, y: H_SPRING - 22, width: 120, height: 12, rx: 4, fill: '#94a3b8' }),
        el('rect', { x: 30, y: TOP - 16, width: 218, height: 14, rx: 4, fill: '#94a3b8' }),
        el('rect', { x: SX - 8, y: TOP - 4, width: 16, height: 6, fill: '#334155' })]);
      add([el('rect', { x: RX, y: TOP - 10, width: 34, height: RULER * PX + 20, rx: 4, fill: '#fde68a', stroke: '#b45309', 'stroke-width': 2 })]);
      for (i = 0; i <= RULER; i++) {
        var yy = TOP + i * PX;
        svg.appendChild(el('line', { x1: RX, y1: yy, x2: RX + (i % 4 ? 8 : 16), y2: yy, stroke: '#78350f', 'stroke-width': i % 4 ? 1.5 : 2.5 }));
        if (i % 4 === 0) svg.appendChild(el('text', { x: RX + 42, y: yy + 8, 'font-size': 23, 'font-weight': 700, fill: '#78350f', text: String(i) }));
      }
      svg.appendChild(el('text', { x: RX + 17, y: TOP - 18, 'text-anchor': 'middle', 'font-size': 23, 'font-weight': 700, fill: '#78350f', text: 'cm' }));
      var y0 = TOP + L0 * PX;
      add([el('line', { x1: SX - 30, y1: y0, x2: RX, y2: y0, stroke: '#94a3b8', 'stroke-width': 2, 'stroke-dasharray': '6 5', 'data-role': 'l0-line' }),
        el('line', { x1: SX + 16, y1: yEnd, x2: RX, y2: yEnd, stroke: RED, 'stroke-width': 2.5, 'stroke-dasharray': '6 4', 'data-role': 'l-line' })]);
      if (st.mass > 0 || st.broken) {
        add([el('line', { x1: SX - 34, y1: y0, x2: SX - 34, y2: yEnd, stroke: BLUE, 'stroke-width': 4, 'data-role': 'dl', 'data-dl': round(lcm - L0, 3) }),
          el('line', { x1: SX - 42, y1: y0, x2: SX - 26, y2: y0, stroke: BLUE, 'stroke-width': 3 }),
          el('line', { x1: SX - 42, y1: yEnd, x2: SX - 26, y2: yEnd, stroke: BLUE, 'stroke-width': 3 })]);
        if (yEnd - y0 >= 20) label(SX - 52, (y0 + yEnd) / 2 + 8, 'Δl', { anchor: 'end', fill: BLUE });
      }
      svg.appendChild(el('path', { d: springD(SX, TOP, lenPx, 10, 12, st.broken), fill: 'none', stroke: st.broken ? RED : STEEL, 'stroke-width': 3, 'stroke-linejoin': 'round',
        class: 'spring', 'data-role': 'spring', 'data-len-cm': lcm, 'data-len-px': round(lenPx, 3) }));
      add([el('path', { d: 'M' + SX + ',' + yEnd + ' L' + SX + ',' + (yEnd + 8) + ' q8,0 8,6', fill: 'none', stroke: '#334155', 'stroke-width': 3 })]);
      for (i = 0; i < n; i++) {
        svg.appendChild(el('rect', { x: SX - 20, y: yEnd + 12 + i * 14, width: 40, height: 13, rx: 4, fill: MASS, stroke: MASS_EDGE, 'stroke-width': 2, class: 'mass' }));
      }
      if (st.broken) label(300, 356, st.unloaded ? { vi: 'ĐÃ HỎNG', en: 'RUINED' } : { vi: 'QUÁ MỨC', en: 'TOO FAR' }, { fill: RED });
    }

    function drawArrow() {
      var units = model.arrowLength(st.force, st.scale), len = units * UNIT, x0 = 92, y = 150, i;
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H_ARROW);
      S.clear(svg);
      svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H_ARROW, rx: 16, fill: '#f8fafc' }));
      add([el('rect', { x: 20, y: 26, width: UNIT, height: UNIT, fill: '#dbeafe', stroke: BLUE, 'stroke-width': 2 })]);
      label(54, 46, '= ' + st.scale + ' N', { anchor: 'start', fill: BLUE });
      add([el('rect', { x: 18, y: y - 30, width: 74, height: 50, rx: 8, fill: '#fdba74', stroke: '#9a3412', 'stroke-width': 3 }),
        el('circle', { cx: 36, cy: y + 30, r: 10, fill: '#334155' }), el('circle', { cx: 74, cy: y + 30, r: 10, fill: '#334155' }),
        el('rect', { x: 10, y: y + 40, width: 380, height: 8, fill: '#d6d3d1' })]);
      for (i = 0; i < 12; i++) svg.appendChild(el('rect', { x: x0 + i * UNIT, y: y - UNIT / 2, width: UNIT, height: UNIT, fill: st.arrowDrawn && i < units ? '#eff6ff' : 'none', stroke: '#cbd5e1', 'stroke-width': 1.5 }));
      if (st.arrowDrawn) {
        var head = Math.min(16, len * 0.6), bx = x0 + len - head;
        add([el('line', { x1: x0, y1: y, x2: bx, y2: y, stroke: RED, 'stroke-width': 6, 'stroke-linecap': 'round' }),
          el('path', { d: 'M' + (x0 + len) + ',' + y + ' L' + bx + ',' + (y - 9) + ' L' + bx + ',' + (y + 9) + ' Z', fill: RED }),
          el('circle', { cx: x0, cy: y, r: 6, fill: INK, 'data-role': 'tail' }),
          el('g', { class: 'force', 'data-role': 'arrow', 'data-n': st.force, 'data-scale': st.scale, 'data-units': units, 'data-len': round(len, 3) })]);
        label(x0 + len > 330 ? 384 : x0 + len, y - 42, st.force + ' N', { fill: RED, anchor: x0 + len > 330 ? 'end' : 'middle' });
      } else {
        add([el('circle', { cx: x0, cy: y, r: 6, fill: INK, 'data-role': 'tail' })]);
        label(230, y - 42, st.force + ' N ?', { fill: BLUE, anchor: 'middle' });
      }
      label(x0, y + 78, { vi: 'điểm đặt', en: 'point of application' }, { anchor: 'start' });
    }

    function renderTable() {
      KL.ui.clear(tbody);
      Object.keys(st.seen).map(Number).concat([0]).filter(function (m, i, a) { return a.indexOf(m) === i; }).sort(function (a, b) { return a - b; }).forEach(function (m) {
        var r = model.row(m);
        tbody.appendChild(h('tr', { 'data-m': m }, [h('td', null, [bi(String(r.m))]), h('td', null, [bi(String(r.l0))]),
          h('td', null, [bi({ vi: N(r.l, 'vi'), en: N(r.l, 'en') })]), h('td', null, [bi({ vi: N(r.dl, 'vi'), en: N(r.dl, 'en') })])]));
      });
    }

    function show(e, on) { e.hidden = !on; e.style.display = on ? '' : 'none'; }
    function usable(e) { for (var x = e; x && x !== wrap; x = x.parentNode) if (x.hidden) return false; return !e.disabled; }
    /** The groups are drawn again after each press: put the keyboard focus back on the same button, or on the next useful one. */
    function render() {
      var at = root.document && root.document.activeElement, box = at && at.parentNode;
      var role = at && at.getAttribute && (at.getAttribute('data-role') || (box && box.getAttribute && box.getAttribute('data-role'))), value = at && at.getAttribute && at.getAttribute('data-value');
      var mine = !!(role && wrap.contains && wrap.contains(at));
      draw();
      if (!mine || !wrap.querySelectorAll) return;
      var all = Array.prototype.slice.call(wrap.querySelectorAll('button')).filter(usable);
      function pickFrom(r, v) { return all.filter(function (b) { return v == null ? b.getAttribute('data-role') === r : b.getAttribute('data-value') === v && b.parentNode.getAttribute('data-role') === r; })[0]; }
      var to = pickFrom(role, value) || all.filter(function (b) { return /^pred-/.test(b.parentNode.getAttribute('data-role') || ''); })[0] || pickFrom('new', null);
      if (to) to.focus();
    }
    function draw() {
      modeSeg.redraw(); forceSeg.redraw(); scaleSeg.redraw(); springPredSeg.redraw(); arrowPredSeg.redraw();
      var spring = st.mode === 'spring';
      show(springControls, spring); show(tableBox, spring); show(arrowControls, !spring);
      show(springPredSeg, !st.unloaded);
      show(addBtn, !st.broken); show(offBtn, st.broken && !st.unloaded); show(subBtn, !st.broken); show(newBtn, st.mass > 0 || st.broken);
      subBtn.disabled = st.mass <= 0;
      KL.ui.clear(readout);
      var m, tone = '';
      if (spring) {
        drawSpring();
        renderTable();
        var l = model.drawnLength(st.mass, st.broken), dl = round(l - L0, 3);
        readout.appendChild(bi({ vi: 'm = ' + st.mass + ' g', en: 'm = ' + st.mass + ' g' }, 'span', 'wk-value'));
        readout.appendChild(bi({ vi: 'l₀ = ' + L0 + ' cm', en: 'l₀ = ' + L0 + ' cm' }, 'span', 'wk-value'));
        readout.appendChild(bi({ vi: 'l = ' + N(l, 'vi') + ' cm', en: 'l = ' + N(l, 'en') + ' cm' }, 'span', 'wk-value'));
        readout.appendChild(bi({ vi: 'Δl = ' + N(l, 'vi') + ' − ' + L0 + ' = ' + N(dl, 'vi') + ' cm', en: 'Δl = ' + N(l, 'en') + ' − ' + L0 + ' = ' + N(dl, 'en') + ' cm' }, 'span', 'wk-value'));
        if (st.note) { m = st.note.text; tone = st.note.tone; }
        else if (st.mass) m = { vi: 'Lò xo co về đúng chiều dài đã đo ở mức này.', en: 'The spring goes back to the length measured before at this mass.' };
        else m = { vi: 'Lò xo chưa treo gì dài ' + L0 + ' cm. Con đoán rồi bấm "+ 1 quả 50 g".', en: 'With nothing on it, the spring is ' + L0 + ' cm long. Predict, then press "+ one 50 g mass".' };
      } else {
        drawArrow();
        if (st.arrowDrawn) {
          var u = model.arrowLength(st.force, st.scale);
          readout.appendChild(bi({ vi: 'Độ dài mũi tên = ' + st.force + ' : ' + st.scale + ' = ' + N(u, 'vi') + ' ô', en: 'Arrow length = ' + st.force + ' ÷ ' + st.scale + ' = ' + N(u, 'en') + ' squares' }, 'span', 'wk-value'));
        } else {
          readout.appendChild(bi({ vi: 'Lực ' + st.force + ' N, 1 ô ứng với ' + st.scale + ' N (chưa vẽ)', en: 'Force ' + st.force + ' N, 1 square stands for ' + st.scale + ' N (not drawn yet)' }, 'span', 'wk-value'));
        }
        if (st.arrowNote) { m = st.arrowNote.text; tone = st.arrowNote.tone; }
        else m = { vi: 'Con đoán số ô rồi bấm "Vẽ và kiểm tra".', en: 'Predict the number of squares, then press "Draw and check".' };
      }
      msg.className = 'wk-msg' + (tone ? ' sp6-' + tone : '');
      KL.ui.clear(msg).appendChild(bi(m));
    }

    render();
    return { destroy: function () {} };
  }
  hangLab.model = model;

  KL.registerWidget('p6-spring/hang-lab', hangLab);
})(typeof window !== 'undefined' ? window : globalThis);
