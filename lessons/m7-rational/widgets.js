/* [Qoder] m7-rational widgets.
 *
 * "m7-rational/line": a number line from -5 to 5 cut into sixths. The child drags two points
 *   A and B (or uses the sliders) and DISCOVERS:
 *   - every rational number is one point; a negative fraction sits between two integers,
 *   - the point further right is greater (the comparison sign flips when the points swap),
 *   - a number and its opposite are mirror images across 0 (same distance to 0),
 *   - adding b means walking b from a: the walk lands on a + b, and the equation below
 *     shows why fractions need a common piece size (sixths) before the numerators can add.
 * Pure model (no DOM) is exposed as KL.widgets['m7-rational/line'].model for unit tests.
 *
 * Internal unit: one "step" = 1/6. Range -30..30 steps = -5..5.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    SPU: 6, MIN: -30, MAX: 30,          // steps per unit; -5 .. 5
    gcd: function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; },
    /** Reduce step/6 to lowest terms. */
    frac: function (step) { var g = model.gcd(step, 6); return { n: step / g, d: 6 / g }; },
    /** Fraction text of a step value, e.g. -3/2, 5/6, 2 (integers lose the /1). */
    fracStr: function (step) { var f = model.frac(step); return f.d === 1 ? String(f.n) : f.n + '/' + f.d; },
    dec: function (step) { return step / 6; },
    /** Decimal text: exact for integers and halves, otherwise rounded to 2 places with a leading ~. */
    decText: function (step) {
      var exact = step % 3 === 0, v = step / 6;
      var s = exact ? v.toFixed(step % 6 === 0 ? 0 : 1) : v.toFixed(2);
      var pre = exact ? '' : '~ ';
      return { vi: pre + s.replace('.', ','), en: pre + s };
    },
    clamp: function (s) { return Math.max(model.MIN, Math.min(model.MAX, Math.round(s))); },
    /** Nearest step for a ratio 0..1 across the whole line. */
    fromRatio: function (r) { return model.clamp(r * (model.MAX - model.MIN) + model.MIN); },
    add: function (a, b) { return a + b; },
    sub: function (a, b) { return a - b; },
    cmp: function (a, b) { return a < b ? -1 : (a > b ? 1 : 0); },
    opposite: function (a) { return -a; },
    walkable: function (a, b) { var c = a + b; return c >= model.MIN && c <= model.MAX; },
    /** The addition equation in sixths: 1/2 + 1/3 = 3/6 + 2/6 = 5/6. */
    equation: function (a, b) {
      var c = a + b;
      return { a: model.fracStr(a), b: model.fracStr(b), a6: a + '/6', b6: b + '/6', c6: c + '/6', c: model.fracStr(c) };
    }
  };

  function line(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var W = 680, H = 312, X0 = 40, X1 = 640, LY = 170;
    var BLUE = C.blue, ORANGE = C.orange, GREEN = C.green, PURPLE = C.purple;
    var a = -12, b = 6;                 // steps: A = -2, B = 1
    var mirror = false;
    var walk = null;                    // { from, to, t } while the walking dot moves
    var landed = null;                  // step of the last completed walk
    var visitedA = [], seenLT = a < b, seenGT = false, mirPos = false, mirNeg = false, walks = [];

    KL.ui.addStyle('m7-rational', '.mr-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;align-items:flex-end;margin-top:.6rem}' +
      '.mr-row .wk-range{flex:1;min-width:200px}.mr-eq{margin-top:.5rem;font-weight:800;font-size:1.05rem;min-height:1.6rem}' +
      '.mr-cmp{font-weight:800;font-size:1.15rem}');

    // on-screen minus sign (the model keeps ASCII '-' for its tests); labels stay inside the picture
    function mm(t) { return String(t).replace(/-/g, '−').replace(/~ /g, '≈ '); }
    function clampX(x) { return Math.max(110, Math.min(W - 110, x)); }
    function px(step) { return X0 + (X1 - X0) * (step - model.MIN) / (model.MAX - model.MIN); }
    function txt(x, y, s, fill, size, anchor, role) {
      return el('text', { x: x, y: y, 'text-anchor': anchor || 'middle', 'font-size': size || 17, 'font-weight': 800, fill: fill || C.ink, stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke', 'stroke-linejoin': 'round', text: s, 'data-role': role || null });
    }

    var svg = S.create(W, H, { alt: { vi: 'Trục số từ −5 đến 5 chia thành từng phần sáu. Kéo điểm A và điểm B để đặt số hữu tỉ', en: 'A number line from -5 to 5 cut into sixths; drag points A and B to place rational numbers' }, maxWidth: 680 });
    var gBase = el('g'), gMirror = el('g'), gWalk = el('g'), gPts = el('g'), gLabels = el('g');
    [gBase, gMirror, gWalk, gPts, gLabels].forEach(function (n) { svg.appendChild(n); });
    var walkMarker = S.arrowMarker(svg, GREEN);
    var handleA = el('circle', { r: 15, fill: '#fff', stroke: BLUE, 'stroke-width': 4, 'data-role': 'handle-a', 'aria-label': KL.i18n.plain({ vi: 'Kéo để đặt điểm A', en: 'Drag to place point A' }) });
    var handleB = el('circle', { r: 15, fill: '#fff', stroke: ORANGE, 'stroke-width': 4, 'data-role': 'handle-b', 'aria-label': KL.i18n.plain({ vi: 'Kéo để đặt điểm B', en: 'Drag to place point B' }) });
    svg.appendChild(handleA); svg.appendChild(handleB);

    var sliderA = h('input.wk-range', { type: 'range', min: model.MIN, max: model.MAX, step: 1, value: a, 'data-role': 'slider-a', 'aria-label': KL.i18n.plain({ vi: 'Điểm A (mỗi nấc là 1/6)', en: 'Point A (each notch is 1/6)' }) });
    var sliderB = h('input.wk-range', { type: 'range', min: model.MIN, max: model.MAX, step: 1, value: b, 'data-role': 'slider-b', 'aria-label': KL.i18n.plain({ vi: 'Điểm B (mỗi nấc là 1/6)', en: 'Point B (each notch is 1/6)' }) });
    sliderA.addEventListener('input', function () { setA(parseInt(sliderA.value, 10)); });
    sliderB.addEventListener('input', function () { setB(parseInt(sliderB.value, 10)); });

    var mirrorBtn = h('button.wk-btn', { type: 'button', 'data-role': 'mirror', 'aria-pressed': 'false', onclick: function () { mirror = !mirror; mirrorBtn.setAttribute('aria-pressed', String(mirror)); noteMirror(); draw(); } });
    var walkBtn = h('button.wk-btn', { type: 'button', 'data-role': 'walk', onclick: startWalk });
    var resetBtn = h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () { a = -12; b = 6; mirror = false; walk = null; landed = null; sliderA.value = a; sliderB.value = b; mirrorBtn.setAttribute('aria-pressed', 'false'); draw(); } });
    var cmpBox = h('div.mr-cmp', { 'data-role': 'cmp', 'aria-live': 'polite' });
    var eqBox = h('div.mr-eq', { 'data-role': 'eq', 'aria-live': 'polite' });
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    host.appendChild(svg);
    host.appendChild(h('div.wk-msg', { 'data-role': 'legend' }, bi({ vi: 'Gốc 0 ở giữa trục. Mỗi ô nhỏ dài 1/6, mỗi vạch đậm là một số nguyên.', en: 'The origin 0 is in the middle. Each small cell is 1/6 long; each bold tick is a whole number.' })));
    host.appendChild(h('div.mr-row', null, [
      h('div.wk-group', { style: 'flex:1;min-width:220px' }, [bi({ vi: 'Điểm A (kéo điểm tròn hoặc dùng thanh trượt)', en: 'Point A (drag the round point or use the slider)' }, 'span', 'wk-label'), sliderA]),
      h('div.wk-group', { style: 'flex:1;min-width:220px' }, [bi({ vi: 'Điểm B', en: 'Point B' }, 'span', 'wk-label'), sliderB])
    ]));
    host.appendChild(h('div.wk-controls', null, [mirrorBtn, walkBtn, resetBtn]));
    host.appendChild(cmpBox); host.appendChild(eqBox); host.appendChild(readout); host.appendChild(msg);

    function drawBase() {
      S.clear(gBase);
      gBase.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#f8fafc' }));
      gBase.appendChild(el('line', { x1: X0 - 14, y1: LY, x2: X1 + 14, y2: LY, stroke: C.ink, 'stroke-width': 3.5, 'stroke-linecap': 'round' }));
      gBase.appendChild(el('path', { d: 'M' + (X1 + 14) + ',' + LY + ' l-11,-6 l0,12 z', fill: C.ink }));
      for (var s = model.MIN; s <= model.MAX; s++) {
        var big = s % 6 === 0, mid = s % 3 === 0;
        var hh = big ? 12 : (mid ? 8 : 4.5);
        gBase.appendChild(el('line', { x1: px(s), y1: LY - hh, x2: px(s), y2: LY + hh, stroke: big ? C.ink : C.muted, 'stroke-width': big ? 3 : 2.5 }));
        if (big) gBase.appendChild(txt(px(s), LY + 44, mm(String(s / 6)), C.ink, 30));
      }
    }

    function draw() {
      drawBase();
      S.clear(gMirror); S.clear(gPts); S.clear(gLabels);
      // stems + handles
      gPts.appendChild(el('line', { x1: px(a), y1: 120, x2: px(a), y2: LY, stroke: BLUE, 'stroke-width': 3 }));
      gPts.appendChild(el('line', { x1: px(b), y1: LY, x2: px(b), y2: 236, stroke: ORANGE, 'stroke-width': 3 }));
      handleA.setAttribute('cx', px(a)); handleA.setAttribute('cy', 120);
      handleB.setAttribute('cx', px(b)); handleB.setAttribute('cy', 236);
      gLabels.appendChild(txt(clampX(px(a)), 90, 'A = ' + mm(model.fracStr(a)), '#1d4ed8', 32, 'middle', 'val-a'));
      gLabels.appendChild(txt(clampX(px(b)), 292, 'B = ' + mm(model.fracStr(b)), '#c2410c', 32, 'middle', 'val-b'));
      // mirror of A across 0
      if (mirror) {
        var m = -a;
        gMirror.appendChild(el('line', { x1: px(m), y1: 120, x2: px(m), y2: LY, stroke: BLUE, 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }));
        gMirror.appendChild(el('circle', { cx: px(m), cy: 120, r: 12, fill: 'none', stroke: BLUE, 'stroke-width': 3, 'stroke-dasharray': '5 4' }));
        gMirror.appendChild(txt(clampX(px(m)), 50, '−A = ' + mm(model.fracStr(m)), '#1d4ed8', 28));
        gMirror.appendChild(el('line', { x1: px(0), y1: 140, x2: px(a), y2: 140, stroke: PURPLE, 'stroke-width': 2.5, 'stroke-dasharray': '4 4' }));
        gMirror.appendChild(el('line', { x1: px(0), y1: 140, x2: px(m), y2: 140, stroke: PURPLE, 'stroke-width': 2.5, 'stroke-dasharray': '4 4' }));
      }
      drawWalk();
      drawReadout();
      drawMsg();
    }

    function drawWalk() {
      S.clear(gWalk);
      if (!walk && landed == null) { eqBox.textContent = ''; return; }
      var from = walk ? walk.from : landedFrom, to = walk ? walk.to : landed;
      var cur = walk ? from + (to - from) * Math.min(1, walk.t) : to;
      var y = LY - 24;   // under the A handle (y = 120), above the ticks
      if (Math.abs(px(to) - px(from)) > 4) gWalk.appendChild(el('line', { x1: px(from), y1: y, x2: px(cur), y2: y, stroke: GREEN, 'stroke-width': 4, 'marker-end': walkMarker }));
      gWalk.appendChild(el('circle', { cx: px(cur), cy: LY, r: 9, fill: GREEN, stroke: '#fff', 'stroke-width': 2.5 }));
      if (!walk) {
        gWalk.appendChild(el('path', { d: 'M' + px(to) + ',' + (LY - 13) + ' l10,13 l-10,13 l-10,-13 z', fill: GREEN, stroke: '#fff', 'stroke-width': 2 }));
        gWalk.appendChild(txt(clampX(px(to)), 34, 'A + B = ' + mm(model.fracStr(to)), '#14532d', 28, 'middle', 'val-sum'));
        var displacement = landed - landedFrom;
        var eq = model.equation(landedFrom, displacement);
        var second = displacement < 0 ? '(' + eq.b + ')' : eq.b;
        var secondSixths = displacement < 0 ? '(' + eq.b6 + ')' : eq.b6;
        eqBox.textContent = mm(eq.a + ' + ' + second + ' = ' + eq.a6 + ' + ' + secondSixths + ' = ' + eq.c);
      } else eqBox.textContent = '';
    }

    function drawReadout() {
      KL.ui.clear(readout);
      readout.appendChild(h('span.wk-value', { style: 'border-left:6px solid ' + BLUE, 'data-role': 'ro-a' }, bi({ vi: 'A = ' + mm(model.fracStr(a)) + ' (' + mm(model.decText(a).vi) + ')', en: 'A = ' + mm(model.fracStr(a)) + ' (' + mm(model.decText(a).en) + ')' })));
      readout.appendChild(h('span.wk-value', { style: 'border-left:6px solid ' + ORANGE, 'data-role': 'ro-b' }, bi({ vi: 'B = ' + mm(model.fracStr(b)) + ' (' + mm(model.decText(b).vi) + ')', en: 'B = ' + mm(model.fracStr(b)) + ' (' + mm(model.decText(b).en) + ')' })));
      var c = model.cmp(a, b);
      KL.ui.clear(cmpBox);
      cmpBox.appendChild(h('span', { 'data-role': 'cmp-sign' }, 'A ' + (c < 0 ? '<' : c > 0 ? '>' : '=') + ' B'));
      cmpBox.appendChild(h('span', { style: 'margin-left:.6rem;font-size:.9rem;font-weight:700;color:' + C.muted },
        c === 0 ? bi({ vi: 'hai điểm trùng nhau', en: 'the two points coincide' }) : bi({ vi: c < 0 ? 'B nằm bên phải A nên B lớn hơn' : 'A nằm bên phải B nên A lớn hơn', en: c < 0 ? 'B is to the right of A, so B is greater' : 'A is to the right of B, so A is greater' })));
    }

    var lastMsg = '';
    function setMsg(t) { if (lastMsg === t.vi) return; lastMsg = t.vi; KL.ui.clear(msg).appendChild(bi(t)); }
    function drawMsg() {
      if (walk) { setMsg({ vi: 'Điểm xanh đang đi từ A một quãng đúng bằng B. Cộng thêm một số nghĩa là bước tiếp trên trục số.', en: 'The green point walks from A by exactly B: adding means stepping on along the number line.' }); return; }
      if (landed != null) { setMsg({ vi: 'Điểm đến là A + B. Con nhìn phép tính: hai phân số được cắt về cùng cỡ miếng 1/6 rồi mới cộng tử số.', en: 'The landing point is A + B. Look at the equation: both fractions are cut into the same piece size 1/6 before the numerators add.' }); return; }
      if (mirror && a === 0) { setMsg({ vi: 'Số đối của 0 là 0. Hai điểm biểu diễn trùng nhau tại gốc 0.', en: 'The opposite of 0 is 0. The two points coincide at the origin.' }); return; }
      if (mirror) { setMsg({ vi: 'Điểm đứt nét là số đối của A. Hai điểm nằm ở hai phía của 0 và cách đều 0.', en: 'The dashed point is the opposite of A: the two points sit on opposite sides of 0 at exactly the same distance from 0.' }); return; }
      setMsg({ vi: 'Kéo A và B (hoặc dùng thanh trượt). Điểm bên phải luôn lớn hơn. Bấm "Số đối của A" rồi bấm "A đi thêm B" để xem phép cộng.', en: 'Drag A and B (or use the sliders). The point on the right is always greater. Press "Opposite of A", then "A walks B" to see addition.' });
    }

    function noteMirror() {
      if (!mirror) return;
      if (a > 0) mirPos = true;
      if (a < 0) mirNeg = true;
      if (mirPos && mirNeg) ctx.done('mirror');
    }
    function noteCompare() {
      if (a < b) seenLT = true;
      if (a > b) seenGT = true;
      if (seenLT && seenGT) ctx.done('compare');
    }
    function setA(s) {
      s = model.clamp(s); if (s === a) return;
      a = s; sliderA.value = s; landed = null; walk = null;
      if (visitedA.indexOf(s) < 0) visitedA.push(s);
      if (visitedA.length >= 3 && visitedA.some(function (x) { return x < 0 && x % 6 !== 0; })) ctx.done('place');
      noteCompare(); noteMirror(); draw();
    }
    function setB(s) {
      s = model.clamp(s); if (s === b) return;
      b = s; sliderB.value = s; landed = null; walk = null;
      noteCompare(); draw();
    }

    var landedFrom = 0;
    function startWalk() {
      if (walk) return;
      if (!model.walkable(a, b)) { setMsg({ vi: 'Điểm đến sẽ nằm ngoài trục số từ -5 đến 5. Con chọn A hoặc B gần 0 hơn rồi thử lại.', en: 'The landing point would fall outside the -5 to 5 line. Pick A or B closer to 0 and try again.' }); return; }
      landedFrom = a; landed = null;
      var to = a + b;
      if (S.reducedMotion()) { finishWalk(to); draw(); return; }
      walk = { from: a, to: to, t: 0 };
      draw();
    }
    function finishWalk(to) {
      landed = to;
      walk = null;
      walks.push({ a: a, b: b });
      if (walks.some(function (w) { return w.a < 0 && w.b > 0 && w.a + w.b > 0; }) &&
          walks.some(function (w) { return w.a % 6 !== 0 && w.b % 6 !== 0 && w.b > 0; })) ctx.done('walk');
    }
    function frame(dt) {
      if (!walk) return;
      walk.t += dt / 1.1;
      if (walk.t >= 1) finishWalk(walk.to);
      draw();
    }

    var disposeA = S.drag(svg, handleA, {
      move: function (pt) { setA(model.fromRatio((pt.x - X0) / (X1 - X0))); },
      key: function (dx, dy) { setA(a + (dx !== 0 ? dx : -dy)); }
    });
    var disposeB = S.drag(svg, handleB, {
      move: function (pt) { setB(model.fromRatio((pt.x - X0) / (X1 - X0))); },
      key: function (dx, dy) { setB(b + (dx !== 0 ? dx : -dy)); }
    });

    mirrorBtn.appendChild(bi({ vi: 'Số đối của A', en: 'Opposite of A' }));
    walkBtn.appendChild(bi({ vi: 'A đi thêm B (phép cộng)', en: 'A walks B (addition)' }));
    resetBtn.appendChild(bi({ vi: 'Làm lại', en: 'Reset' }));
    draw();
    var stopAnim = S.animate(host, frame);
    return { destroy: function () { stopAnim(); disposeA(); disposeB(); } };
  }
  line.model = model;

  KL.registerWidget('m7-rational/line', line);
})(typeof window !== 'undefined' ? window : globalThis);