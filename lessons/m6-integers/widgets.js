/* [Opus] m6-integers widgets.
 *
 * "m6-integers/frog-line": a frog hops on the number line from −8 to 8.
 *   The child picks the start, the operation (+ or −) and the second number with big buttons, then presses "Nhảy!".
 *   The frog hops one unit at a time; at the end an arrow from the start to the landing point shows the move
 *   (right = positive direction, left = negative direction). Subtracting b is drawn as adding the opposite −b.
 *   Thermometer mode: the same numbers on an upright thermometer (tăng = +, giảm = −).
 *   Predictions: only the FIRST guess of a case (start, operation, second number) counts, in one book shared by both modes.
 *   A wrong first guess closes that case until another case is right at the first guess; Reset and the mode buttons clear nothing.
 * Pure model (no DOM) is exposed as KL.widgets['m6-integers/frog-line'].model for unit tests.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var MINUS = '−';

  var model = {
    MIN: -8, MAX: 8,
    /** Integer text with the true minus sign: −3, 0, 5. */
    fmt: function (n) { n = Math.round(n); return n < 0 ? MINUS + (-n) : String(n === 0 ? 0 : n); },
    /** Negative numbers in brackets inside an expression: (−3), 5. */
    paren: function (n) { return n < 0 ? '(' + model.fmt(n) + ')' : model.fmt(n); },
    /** Signed step label: +3, −5, 0. */
    signed: function (n) { return n > 0 ? '+' + n : model.fmt(n); },
    add: function (a, b) { return a + b; },
    sub: function (a, b) { return a - b; },
    /** The opposite of a; the opposite of 0 is 0 (never −0). */
    opposite: function (a) { return a === 0 ? 0 : -a; },
    /** −1 if a < b, 0 if equal, 1 if a > b (the point further right is greater). */
    compare: function (a, b) { return a < b ? -1 : (a > b ? 1 : 0); },
    /** The sign to write between a and b. */
    cmpSign: function (a, b) { var c = model.compare(a, b); return c < 0 ? '<' : (c > 0 ? '>' : '='); },
    /** The move the frog actually makes: + b, or − b which is + (−b). */
    step: function (op, b) { return op === '-' ? model.opposite(b) : b; },
    result: function (start, op, b) { return op === '-' ? model.sub(start, b) : model.add(start, b); },
    inRange: function (n) { return n >= model.MIN && n <= model.MAX; },
    /** Every position the frog touches, one unit per hop: jumps(−3, '+', −5) → [−3, −4, −5, −6, −7, −8]. */
    jumps: function (start, op, b) {
      var d = model.step(op, b), dir = d > 0 ? 1 : -1, out = [start];
      for (var k = 1; k <= Math.abs(d); k++) out.push(start + dir * k);
      return out;
    },
    /** The written calculation. Subtraction is rewritten as adding the opposite. */
    expr: function (start, op, b) {
      var r = model.result(start, op, b);
      if (op === '-') return model.paren(start) + ' ' + MINUS + ' ' + model.paren(b) + ' = ' + model.paren(start) + ' + ' + model.paren(model.opposite(b)) + ' = ' + model.fmt(r);
      return model.paren(start) + ' + ' + model.paren(b) + ' = ' + model.fmt(r);
    },
    /** Which rule of the textbook the addition start + step uses. */
    rule: function (start, op, b) {
      var a = start, d = model.step(op, b);
      if (a === 0 || d === 0) return 'zero';
      if (a + d === 0) return 'opposites';
      if (a > 0 && d > 0) return 'both-pos';
      if (a < 0 && d < 0) return 'both-neg';
      return 'different';
    },
    /** One-sentence explanation of the jump, bilingual. */
    explain: function (start, op, b) {
      var f = model.fmt, d = model.step(op, b), r = model.result(start, op, b), rule = model.rule(start, op, b);
      var pre = op === '-' ? { vi: 'Trừ ' + model.paren(b) + ' là cộng số đối ' + model.paren(d) + '. ', en: 'Subtracting ' + model.paren(b) + ' is adding its opposite ' + model.paren(d) + '. ' } : { vi: '', en: '' };
      var body;
      if (rule === 'zero') body = { vi: 'Cộng với 0 thì số không đổi.', en: 'Adding 0 leaves the number unchanged.' };
      else if (rule === 'opposites') body = { vi: 'Hai số đối nhau: đi ra rồi quay về đúng 0. Tổng bằng 0.', en: 'Two opposite numbers: you go out and come back to exactly 0. The sum is 0.' };
      else if (rule === 'both-pos') body = { vi: 'Hai số dương: đi tiếp theo chiều dương ' + d + ' bước, tới ' + f(r) + '.', en: 'Two positive numbers: move ' + d + ' more steps in the positive direction, to ' + f(r) + '.' };
      else if (rule === 'both-neg') body = { vi: 'Hai số âm: đi tiếp theo chiều âm thêm ' + (-d) + ' bước. Kết quả là −(' + (-start) + ' + ' + (-d) + ') = ' + f(r) + '.', en: 'Two negative numbers: move ' + (-d) + ' more steps in the negative direction. The result is −(' + (-start) + ' + ' + (-d) + ') = ' + f(r) + '.' };
      else {
        var big = Math.max(Math.abs(start), Math.abs(d)), small = Math.min(Math.abs(start), Math.abs(d));
        var signNeg = r < 0;
        body = { vi: 'Khác dấu: hai chiều đi bù trừ nhau, còn ' + big + ' − ' + small + ' = ' + (big - small) + ' bước, về phía ' + (signNeg ? 'âm' : 'dương') + '. Kết quả ' + f(r) + '.',
          en: 'Different signs: the two moves partly cancel, leaving ' + big + ' − ' + small + ' = ' + (big - small) + ' steps on the ' + (signNeg ? 'negative' : 'positive') + ' side. Result ' + f(r) + '.' };
      }
      return { vi: pre.vi + body.vi, en: pre.en + body.en };
    },

    /* ---------- predictions ---------- */
    key: function (start, op, b) { return start + '|' + op + '|' + b; },
    /** Place (0, 1, 2) of the right button. Two negatives never have it first, subtracting a negative never in the middle,
     *  a drop (subtracting a positive) never last: pressing one and the same button cannot finish all the tasks,
     *  nor can a fixed order of the three buttons in two rounds of the examples (both played out in the test). */
    place: function (start, op, b) {
      var odd = Math.abs(start + b) % 2 === 1;
      if (op === '+' && start < 0 && b < 0) return odd ? 2 : 1;
      if (op === '-' && b < 0) return odd ? 2 : 0;
      if (op === '-' && b > 0) return odd ? 1 : 0;
      return (start + 2 * b + 25) % 3;
    },
    /** The right result and two usual slips: its opposite, and the result when one sign is forgotten. */
    guesses: function (start, op, b) {
      var d = model.step(op, b), r = start + d, sum = Math.abs(start) + Math.abs(d), two = [];
      var slip = model.rule(start, op, b) === 'different' ? (r < 0 ? -sum : sum) : start - d;
      [-r, slip, r + 2, r - 2].forEach(function (v) { if (v !== r && two.length < 2 && two.indexOf(v) < 0) two.push(v === 0 ? 0 : v); });
      two.splice(model.place(start, op, b), 0, r);
      return two;
    },
    /** Which task a right first guess counts for ('diff' needs one 'diff-before' and one 'diff-past'), or null. */
    credit: function (mode, start, op, b) {
      var r = model.result(start, op, b);
      if (!model.inRange(r)) return null;
      if (mode === 'thermo') return op === '-' && b > 0 && (start < 0 || r < 0) ? 'thermo' : null;
      if (op === '-') return b < 0 ? 'sub' : null;
      if (start < 0 && b < 0) return 'same';
      if (start * b < 0 && r !== 0) return start * r > 0 ? 'diff-before' : 'diff-past';
      return null;
    },
    /** The book of first guesses: state[key] is 'right' or 'used'; back[key] marks a case that was opened again. */
    book: function () { return { state: {}, guess: {}, back: {} }; },
    /** Writes the first guess of a case; false when the case already has one. A right one opens every used case again. */
    put: function (book, key, guess, ok) {
      if (book.state[key]) return false;
      book.state[key] = ok ? 'right' : 'used'; book.guess[key] = guess; delete book.back[key];
      if (ok) Object.keys(book.state).forEach(function (k) {
        if (book.state[k] === 'used') { delete book.state[k]; delete book.guess[k]; book.back[k] = true; }
      });
      return true;
    }
  };

  function frogLine(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var GREEN = '#15803d', RED = C.red, BLUE = C.blue, INK = C.ink, MUTED = C.muted;
    var st = { mode: 'line', start: -2, op: '+', b: -6, guess: null };
    var anim = null;            // { pos: [...], t: hops done (float) }
    var landed = null;          // { start, op, b, end } after a finished jump
    var book = model.book();    // first guesses, shared by both modes; nothing on screen clears it
    var got = {};               // what has been predicted right: same, diff-before, diff-past, sub, thermo

    function key() { return model.key(st.start, st.op, st.b); }
    function possible() { return model.inRange(model.result(st.start, st.op, st.b)); }
    function guessOptions() {
      if (!possible()) return [];
      return model.guesses(st.start, st.op, st.b).map(function (v) {
        var lab = st.mode === 'thermo' ? model.fmt(v) + ' °C' : model.fmt(v);
        return { value: v, label: { vi: lab, en: lab } };
      });
    }
    /** A new case on screen: an open one waits for a guess, a decided one shows the first guess again. */
    function fresh() { anim = null; landed = null; st.guess = book.state[key()] ? book.guess[key()] : null; }

    KL.ui.addStyle('m6-integers', '.mi-lab .wk-btn.mi-big{min-height:48px;min-width:48px;font-size:1.1rem;padding:.3rem .9rem}' +
      '.mi-row{display:flex;flex-wrap:wrap;gap:.6rem 1.2rem;align-items:flex-end;margin-top:.6rem}' +
      '.mi-num{display:flex;align-items:center;gap:.4rem}.mi-num .mi-val{min-width:3.2rem;text-align:center;font-size:1.35rem;font-weight:800}' +
      '.mi-eq{margin-top:.5rem;font-weight:800;font-size:1.3rem;min-height:1.8rem}' +
      '.mi-lab button[aria-disabled="true"]:not([aria-pressed="true"]){opacity:.5;cursor:default}');

    var wrap = h('div.mi-lab');
    host.appendChild(wrap);

    /** A row of choices. The button elements stay the same, so the keyboard focus is kept; off() greys the row out. */
    function seg(label, options, get, set, role, off) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role }), list = [], btns = [], shown = 0;
      function draw() {
        list = options();
        while (btns.length < list.length) btns.push(make(btns.length));
        for (; shown < list.length; shown++) box.appendChild(btns[shown]);
        for (; shown > list.length; shown--) box.removeChild(btns[shown - 1]);
        btns.slice(0, shown).forEach(function (b, i) {
          var o = list[i];
          b.setAttribute('aria-pressed', get() === o.value ? 'true' : 'false');
          b.setAttribute('data-value', String(o.value));
          b.setAttribute('aria-disabled', off && off() ? 'true' : 'false');
          KL.ui.clear(b).appendChild(bi(o.label));
        });
      }
      function make(i) { return h('button', { type: 'button', onclick: function () { if (list[i]) { set(list[i].value); draw(); } } }); }
      draw();
      return { node: h('div.wk-group', null, [label.vi ? bi(label, 'span', 'wk-label') : label, box]), redraw: draw };
    }
    function stepper(label, role, get, set) {
      var val = h('span.mi-val', { 'data-role': role + '-val' });
      var minus = h('button.wk-btn.mi-big', { type: 'button', 'data-role': role + '-down', 'aria-label': KL.i18n.plain({ vi: 'Bớt 1', en: 'Minus 1' }), onclick: function () { set(get() - 1); } }, MINUS + '1');
      var plus = h('button.wk-btn.mi-big', { type: 'button', 'data-role': role + '-up', 'aria-label': KL.i18n.plain({ vi: 'Thêm 1', en: 'Plus 1' }), onclick: function () { set(get() + 1); } }, '+1');
      return { node: h('div.wk-group', null, [label, h('div.mi-num', null, [minus, val, plus])]), val: val, minus: minus, plus: plus };
    }

    var modeSeg = seg({ vi: 'Chọn cách xem', en: 'View' }, function () {
      return [{ value: 'line', label: { vi: 'Trục số (con ếch)', en: 'Number line (frog)' } }, { value: 'thermo', label: { vi: 'Nhiệt kế', en: 'Thermometer' } }];
    }, function () { return st.mode; }, function (v) { if (anim) return; st.mode = v; fresh(); refreshLabels(); draw(); }, 'mode');

    var startLabel = h('span'), bLabel = h('span'), guessLabel = h('span');
    var startSt = stepper(startLabel, 'start', function () { return st.start; }, function (v) { if (anim) return; st.start = Math.max(model.MIN, Math.min(model.MAX, v)); fresh(); draw(); });
    var opSeg = seg({ vi: 'Phép tính', en: 'Operation' }, function () {
      return st.mode === 'thermo'
        ? [{ value: '+', label: { vi: 'tăng (+)', en: 'rise (+)' } }, { value: '-', label: { vi: 'giảm (' + MINUS + ')', en: 'drop (' + MINUS + ')' } }]
        : [{ value: '+', label: { vi: 'cộng (+)', en: 'add (+)' } }, { value: '-', label: { vi: 'trừ (' + MINUS + ')', en: 'subtract (' + MINUS + ')' } }];
    }, function () { return st.op; }, function (v) { if (anim) return; st.op = v; fresh(); draw(); }, 'op');
    var bSt = stepper(bLabel, 'b', function () { return st.b; }, function (v) { if (anim) return; st.b = Math.max(model.MIN, Math.min(model.MAX, v)); fresh(); draw(); });

    var guessSeg = seg(guessLabel, guessOptions, function () { return st.guess; }, function (v) {
      if (anim || st.guess !== null) return;      // the first press is the guess; it cannot be changed
      st.guess = v;
      draw();
    }, 'guess', function () { return st.guess !== null; });

    var goBtn = h('button.wk-btn.mi-big', { type: 'button', 'data-role': 'go', onclick: go });
    var resetBtn = h('button.wk-btn.mi-big', { type: 'button', 'data-role': 'reset', onclick: function () { st.start = -2; st.op = '+'; st.b = -6; fresh(); opSeg.redraw(); draw(); } }, bi({ vi: 'Làm lại', en: 'Reset' }));

    var W = 400, H = 230, HT = 264;   // HT: height in thermometer mode
    var svg = S.create(W, H, { alt: { vi: 'Trục số từ −8 đến 8 có con ếch nhảy từng bước', en: 'A number line from −8 to 8 with a frog hopping step by step' }, maxWidth: 640 });
    var eqBox = h('div.mi-eq', { 'data-role': 'eq', 'aria-live': 'polite' });
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(h('div.wk-controls', null, [modeSeg.node]));
    wrap.appendChild(svg);
    wrap.appendChild(h('div.mi-row', null, [startSt.node, opSeg.node, bSt.node]));
    wrap.appendChild(h('div.mi-row', null, [guessSeg.node]));
    wrap.appendChild(h('div.mi-row', null, [goBtn, resetBtn]));
    wrap.appendChild(eqBox);
    wrap.appendChild(readout);
    wrap.appendChild(msg);

    var ALT = { line: { vi: 'Trục số từ −8 đến 8 có con ếch nhảy từng bước', en: 'A number line from −8 to 8 with a frog hopping step by step' },
      thermo: { vi: 'Nhiệt kế từ −8 °C đến 8 °C, cột đỏ chạy từng độ', en: 'A thermometer from −8 °C to 8 °C; the red column moves one degree at a time' } };
    function refreshLabels() {
      var hot = st.mode === 'thermo';
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + (hot ? HT : H));
      svg.setAttribute('aria-label', KL.i18n.plain(hot ? ALT.thermo : ALT.line));
      KL.ui.clear(guessLabel).appendChild(bi(hot ? { vi: 'Đoán nhiệt độ mới trước', en: 'Predict the new temperature first' } : { vi: 'Đoán chỗ dừng trước khi nhảy', en: 'Predict the landing spot first' }, 'span', 'wk-label'));
      KL.ui.clear(startLabel).appendChild(bi(st.mode === 'thermo' ? { vi: 'Nhiệt độ lúc đầu (°C)', en: 'Starting temperature (°C)' } : { vi: 'Số bắt đầu', en: 'Start at' }, 'span', 'wk-label'));
      KL.ui.clear(bLabel).appendChild(bi(st.mode === 'thermo' ? { vi: 'Số độ (°C)', en: 'Degrees (°C)' } : { vi: 'Số thứ hai', en: 'Second number' }, 'span', 'wk-label'));
      KL.ui.clear(goBtn).appendChild(bi(st.mode === 'thermo' ? { vi: 'Đổi nhiệt độ', en: 'Change temperature' } : { vi: 'Nhảy!', en: 'Jump!' }));
      opSeg.redraw();
    }

    /* ---------- drawing helpers ---------- */
    function txt(x, y, s, fill, size, anchor, role) {
      return el('text', { x: x, y: y, 'text-anchor': anchor || 'middle', 'font-size': size || 21, 'font-weight': 800, fill: fill || INK, stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke', 'stroke-linejoin': 'round', text: s, 'data-role': role || null });
    }
    function line(x1, y1, x2, y2, color, w, dash) {
      return el('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: color, 'stroke-width': w || 3, 'stroke-linecap': 'round', 'stroke-dasharray': dash || null });
    }
    function arrowPath(x1, y1, x2, y2, color, role) {
      var a = Math.atan2(y2 - y1, x2 - x1), L = 13;
      var p = function (d) { return (x2 - L * Math.cos(a + d)).toFixed(1) + ',' + (y2 - L * Math.sin(a + d)).toFixed(1); };
      return el('path', { d: 'M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + p(0.5) + ' L' + x2 + ',' + y2 + ' L' + p(-0.5), fill: 'none', stroke: color, 'stroke-width': 4.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'data-role': role || null });
    }
    function frog(x, y) {
      var g = el('g', { 'data-role': 'frog' });
      g.appendChild(el('ellipse', { cx: x, cy: y - 11, rx: 16, ry: 11, fill: '#22c55e', stroke: '#14532d', 'stroke-width': 2.5 }));
      g.appendChild(el('path', { d: 'M' + (x - 17) + ',' + y + ' q5,-6 10,0 M' + (x + 7) + ',' + y + ' q5,-6 10,0', fill: 'none', stroke: '#14532d', 'stroke-width': 2.5, 'stroke-linecap': 'round' }));
      [-7, 7].forEach(function (dx) {
        g.appendChild(el('circle', { cx: x + dx, cy: y - 22, r: 5.5, fill: '#fff', stroke: '#14532d', 'stroke-width': 2 }));
        g.appendChild(el('circle', { cx: x + dx, cy: y - 22, r: 2.3, fill: '#0f172a' }));
      });
      return g;
    }

    /* ---------- number-line view ---------- */
    var X0 = 20, X1 = 380, LY = 128;
    function px(v) { return X0 + (X1 - X0) * (v - model.MIN) / (model.MAX - model.MIN); }
    function drawLine() {
      S.clear(svg);
      svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, rx: 16, fill: '#f8fafc' }));
      svg.appendChild(line(X0 - 14, LY, X1 + 6, LY, INK, 3.5));
      svg.appendChild(el('path', { d: 'M' + (X1 + 17) + ',' + LY + ' l-12,-7 l0,14 z', fill: INK }));
      for (var v = model.MIN; v <= model.MAX; v++) {
        svg.appendChild(line(px(v), LY - (v === 0 ? 12 : 8), px(v), LY + (v === 0 ? 12 : 8), INK, v === 0 ? 3.5 : 2.5));
        svg.appendChild(txt(px(v), LY + (v % 2 ? 60 : 34), model.fmt(v), v < 0 ? '#b91c1c' : (v > 0 ? GREEN : INK), 21, 'middle', 'tick'));
      }
      svg.appendChild(txt(px(0), LY + 86, 'O', MUTED, 21));
      var from = anim ? anim.pos[0] : (landed ? landed.start : st.start);
      // start marker
      svg.appendChild(el('circle', { cx: px(from), cy: LY, r: 7, fill: BLUE, stroke: '#fff', 'stroke-width': 2, 'data-role': 'start-dot' }));
      var fx, fy = LY - 4;
      if (anim) {
        var k = Math.min(Math.floor(anim.t), anim.pos.length - 1), frac = anim.t - k;
        var a = anim.pos[k], b = anim.pos[Math.min(k + 1, anim.pos.length - 1)];
        for (var i = 0; i < k; i++) svg.appendChild(hopArc(anim.pos[i], anim.pos[i + 1]));
        fx = px(a + (b - a) * frac);
        fy = LY - 4 - (a !== b ? 34 * Math.sin(Math.PI * frac) : 0);
      } else if (landed) {
        var pos = model.jumps(landed.start, landed.op, landed.b);
        for (var j = 0; j + 1 < pos.length; j++) svg.appendChild(hopArc(pos[j], pos[j + 1]));
        var d = landed.end - landed.start, col = d >= 0 ? GREEN : RED, AY = 46;
        if (d !== 0) {
          svg.appendChild(line(px(landed.start), AY + 8, px(landed.start), LY - 10, MUTED, 2, '4 4'));
          svg.appendChild(line(px(landed.end), AY + 8, px(landed.end), LY - 10, MUTED, 2, '4 4'));
          svg.appendChild(arrowPath(px(landed.start), AY, px(landed.end), AY, col, 'move-arrow'));
          svg.appendChild(txt((px(landed.start) + px(landed.end)) / 2, AY - 13, model.signed(d), col, 23, 'middle', 'move-label'));
        }
        svg.appendChild(el('circle', { cx: px(landed.end), cy: LY, r: 9, fill: 'none', stroke: GREEN, 'stroke-width': 3.5, 'data-role': 'end-ring' }));
        fx = px(landed.end);
      } else fx = px(from);
      svg.appendChild(frog(fx, fy));
    }
    function hopArc(a, b) {
      var x1 = px(a), x2 = px(b), m = (x1 + x2) / 2;
      return el('path', { d: 'M' + x1 + ',' + (LY - 6) + ' Q' + m + ',' + (LY - 44) + ' ' + x2 + ',' + (LY - 6), fill: 'none', stroke: b > a ? GREEN : RED, 'stroke-width': 2.5, 'stroke-dasharray': '5 4', 'data-role': 'hop' });
    }

    /* ---------- thermometer view ---------- */
    var TX = 120, TY0 = 28, TY1 = 220;   // TY0 = 8 °C, TY1 = −8 °C
    function ty(v) { return TY1 - (TY1 - TY0) * (v - model.MIN) / (model.MAX - model.MIN); }
    function drawThermo() {
      S.clear(svg);
      svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: HT, rx: 16, fill: '#f8fafc' }));
      var cur;
      if (anim) { var k = Math.min(Math.floor(anim.t), anim.pos.length - 1), frac = anim.t - k, a = anim.pos[k], b = anim.pos[Math.min(k + 1, anim.pos.length - 1)]; cur = a + (b - a) * frac; }
      else cur = landed ? landed.end : st.start;
      svg.appendChild(el('rect', { x: TX - 11, y: TY0 - 14, width: 22, height: TY1 - TY0 + 22, rx: 11, fill: '#fff', stroke: INK, 'stroke-width': 2.5 }));
      svg.appendChild(el('rect', { x: TX - 6, y: ty(cur), width: 12, height: TY1 + 12 - ty(cur), fill: RED, 'data-role': 'column' }));
      svg.appendChild(el('circle', { cx: TX, cy: TY1 + 18, r: 17, fill: RED, stroke: INK, 'stroke-width': 2.5 }));
      for (var v = model.MIN; v <= model.MAX; v++) {
        var big = v % 2 === 0;
        svg.appendChild(line(TX + 13, ty(v), TX + (big ? 27 : 21), ty(v), v === 0 ? INK : MUTED, v === 0 ? 3 : 2));
        if (big) svg.appendChild(txt(TX + 34, ty(v) + 6, model.fmt(v), v < 0 ? '#b91c1c' : (v > 0 ? GREEN : INK), 21, 'start', 'tick'));
      }
      svg.appendChild(line(TX - 30, ty(0), TX - 14, ty(0), INK, 3));
      svg.appendChild(txt(TX - 36, ty(0) + 6, '0 °C', INK, 21, 'end'));
      if (landed && landed.end !== landed.start) {
        var d = landed.end - landed.start, col = d > 0 ? GREEN : RED, AX = 196;
        svg.appendChild(line(TX + 60, ty(landed.start), AX + 8, ty(landed.start), MUTED, 2, '4 4'));
        svg.appendChild(arrowPath(AX, ty(landed.start), AX, ty(landed.end), col, 'move-arrow'));
        svg.appendChild(txt(AX + 14, (ty(landed.start) + ty(landed.end)) / 2 + 7, model.signed(d) + ' °C', col, 21, 'start', 'move-label'));
      }
      var shown = Math.round(cur);
      svg.appendChild(txt(336, 136, model.fmt(shown) + ' °C', shown < 0 ? '#1d4ed8' : RED, 34, 'middle', 'temp'));
    }

    function draw() {
      startSt.val.textContent = model.fmt(st.start);
      bSt.val.textContent = model.fmt(st.b);
      // aria-disabled, not disabled: a disabled button would lose the keyboard focus during the jump
      [startSt.minus, startSt.plus, bSt.minus, bSt.plus].forEach(function (x) { x.setAttribute('aria-disabled', anim ? 'true' : 'false'); });
      goBtn.setAttribute('aria-disabled', anim || !possible() || st.guess === null ? 'true' : 'false');
      guessSeg.redraw();
      if (st.mode === 'thermo') drawThermo(); else drawLine();
      drawText();
    }

    var lastMsg = '';
    function setMsg(t) { if (lastMsg === t.vi) return; lastMsg = t.vi; KL.ui.clear(msg).appendChild(bi(t)); }
    function drawText() {
      var s = landed || st, end = model.result(s.start, s.op, s.b);
      if (landed) eqBox.textContent = model.expr(landed.start, landed.op, landed.b);
      else eqBox.textContent = model.paren(st.start) + ' ' + (st.op === '-' ? MINUS : '+') + ' ' + model.paren(st.b) + ' = ?';
      KL.ui.clear(readout);
      if (landed) {
        readout.appendChild(bi({ vi: 'Bắt đầu: ' + model.fmt(landed.start), en: 'Start: ' + model.fmt(landed.start) }, 'span', 'wk-value'));
        readout.appendChild(bi({ vi: 'Kết quả: ' + model.fmt(end), en: 'Result: ' + model.fmt(end) }, 'span', 'wk-value'));
        readout.appendChild(h('span.wk-value', { 'data-role': 'cmp' }, model.fmt(end) + ' ' + model.cmpSign(end, landed.start) + ' ' + model.fmt(landed.start)));
      }
      if (anim) { setMsg(st.mode === 'thermo' ? { vi: 'Cột thuỷ ngân đang chạy từng độ một...', en: 'The column is moving one degree at a time...' } : { vi: 'Ếch đang nhảy từng bước một. Con đếm theo nhé.', en: 'The frog is hopping one step at a time. Count along.' }); return; }
      if (landed) {
        var exp = model.explain(landed.start, landed.op, landed.b), g = book.guess[key()];
        if (book.state[key()] === 'right') {
          var more = still();
          setMsg({ vi: 'Dự đoán của con đúng. ' + exp.vi + more.vi, en: 'Your prediction is right. ' + exp.en + more.en });
        } else setMsg({ vi: 'Con đoán ' + model.fmt(g) + ', kết quả là ' + model.fmt(landed.end) + '. ' + exp.vi + ' Con thử một trường hợp khác rồi hãy quay lại.',
          en: 'You predicted ' + model.fmt(g) + '; the result is ' + model.fmt(landed.end) + '. ' + exp.en + ' Try another case, then come back.' });
        return;
      }
      if (!model.inRange(end)) { setMsg({ vi: 'Kết quả sẽ nằm ngoài đoạn từ −8 đến 8, ếch không có chỗ đứng. Con chọn số gần 0 hơn rồi thử lại.', en: 'The result would land outside −8 to 8, with no room for the frog. Pick numbers closer to 0 and try again.' }); return; }
      if (book.state[key()] === 'used') { setMsg({ vi: 'Con đã đoán trường hợp này và chưa đúng. Con đoán đúng một trường hợp khác thì được quay lại.', en: 'You have already predicted this case, and it was not right. Predict another case right to come back to it.' }); return; }
      if (book.state[key()] === 'right') { setMsg({ vi: 'Con đã đoán đúng trường hợp này rồi. Con chọn số khác để đoán tiếp.', en: 'You have already predicted this case right. Pick other numbers for a new prediction.' }); return; }
      if (st.guess === null && book.back[key()]) { setMsg({ vi: 'Con được thử lại trường hợp này.', en: 'You can try this case again.' }); return; }
      if (st.guess === null) {
        setMsg(st.mode === 'thermo'
          ? { vi: 'Chọn dự đoán nhiệt độ mới trước, rồi bấm "Đổi nhiệt độ".', en: 'Pick a predicted temperature first, then press "Change temperature".' }
          : { vi: 'Chọn một số dự đoán chỗ ếch dừng trước, rồi bấm "Nhảy!".', en: 'Pick a predicted landing spot first, then press "Jump!".' });
        return;
      }
      setMsg(st.mode === 'thermo'
        ? { vi: 'Con đã đoán ' + model.fmt(st.guess) + ' °C. Bấm "Đổi nhiệt độ" để kiểm chứng.', en: 'You predicted ' + model.fmt(st.guess) + ' °C. Press "Change temperature" to check.' }
        : { vi: 'Con đã đoán ' + model.fmt(st.guess) + '. Bấm "Nhảy!" để kiểm chứng.', en: 'You predicted ' + model.fmt(st.guess) + '. Press "Jump!" to check.' });
    }

    /** After a right sum with different signs: which half of the task is still missing. */
    function still() {
      var before = got['diff-before'], past = got['diff-past'];
      if (st.mode !== 'line' || st.op !== '+' || st.start * st.b >= 0 || (before && past)) return { vi: '', en: '' };
      if (before) return { vi: ' Còn một lần ếch qua 0 nữa.', en: ' One more to do: a sum where the frog passes 0.' };
      if (past) return { vi: ' Còn một lần ếch chưa qua 0 nữa.', en: ' One more to do: a sum where the frog does not pass 0.' };
      return { vi: ' Lần này ếch dừng đúng ở 0. Con làm thêm một lần chưa qua 0 và một lần qua 0.', en: ' This time the frog stops exactly at 0. Do one more where it does not reach 0 and one where it passes 0.' };
    }

    function go() {
      if (anim) return;
      var end = model.result(st.start, st.op, st.b);
      if (!model.inRange(end)) { landed = null; draw(); return; }
      if (st.guess === null) { landed = null; draw(); return; }
      landed = null;
      var pos = model.jumps(st.start, st.op, st.b);
      if (pos.length < 2 || S.reducedMotion()) { finish(); return; }
      anim = { pos: pos, t: 0 };
      draw();
    }
    function finish() {
      anim = null;
      var end = model.result(st.start, st.op, st.b);
      landed = { start: st.start, op: st.op, b: st.b, end: end };
      if (model.put(book, key(), st.guess, st.guess === end) && st.guess === end) {   // only a first guess counts, not a replay
        var c = model.credit(st.mode, st.start, st.op, st.b);
        if (c && !got[c]) {
          got[c] = true;
          if (c.indexOf('diff') !== 0) ctx.done(c);
          else if (got['diff-before'] && got['diff-past']) ctx.done('diff');
        }
      }
      draw();
    }
    function frame(dt, now) {
      if (!anim) return;
      if (anim.t0 == null) anim.t0 = now;
      anim.t = (now - anim.t0) / 0.32;      // elapsed time, so a throttled frame rate still finishes on time
      if (anim.t >= anim.pos.length - 1) { finish(); return; }
      draw();
    }

    refreshLabels();
    draw();
    var stop = S.animate(host, frame);
    return { destroy: function () { stop(); } };
  }
  frogLine.model = model;

  KL.registerWidget('m6-integers/frog-line', frogLine);
})(typeof window !== 'undefined' ? window : globalThis);
