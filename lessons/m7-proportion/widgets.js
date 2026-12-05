/* [Opus] m7-proportion widgets.
 *
 * "m7-proportion/ratio-lab" has two modes, all buttons (no dragging):
 *   - "Chia theo tỉ lệ" (split): the child picks a total and a ratio of 2 or 3 numbers. A bar is cut into
 *     (sum of the ratio) equal parts, each person's parts get one colour, and the readout shows the value of
 *     one part and of each share. If the total does not divide evenly, the bar shows "?" and the exact fraction.
 *   - "Kiểm tỉ lệ thức" (check): four numbers a, b, c, d with +/- buttons. The two cross products a·d and b·c
 *     are drawn and compared; when they are equal the four proportions from that product are listed.
 *     A button finds the d that makes a/b = c/d (d = b·c/a), exactly, as a fraction if needed.
 * Pure model (no DOM, integers and exact fractions only) is exposed as KL.widgets['m7-proportion/ratio-lab'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function isInt(x) { return typeof x === 'number' && isFinite(x) && Math.floor(x) === x; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }

  var model = {
    TOTALS: [24, 40, 60, 72, 90, 100, 120],
    RATIO_MIN: 1, RATIO_MAX: 9,
    NUM_MIN: 1, NUM_MAX: 30,
    gcd: gcd,
    /** Exact fraction n/d in lowest terms with a positive denominator; null when d = 0. */
    frac: function (n, d) {
      if (!isInt(n) || !isInt(d) || d === 0) return null;
      if (d < 0) { n = -n; d = -d; }
      var g = gcd(n, d) || 1;
      return { n: n / g, d: d / g };
    },
    /** '3', '-5/2' (a whole number loses its /1). */
    fracStr: function (f) { return f == null ? '' : (f.d === 1 ? String(f.n) : f.n + '/' + f.d); },
    fracEq: function (f, g) { return !!f && !!g && f.n === g.n && f.d === g.d; },
    /** a/b = c/d is a proportion: both ratios exist (b, d not 0) and the cross products are equal. */
    isProportion: function (a, b, c, d) {
      if (![a, b, c, d].every(isInt) || b === 0 || d === 0) return false;
      return a * d === b * c;
    },
    /** Cross products of a/b = c/d: { ad, bc }. */
    cross: function (a, b, c, d) { return { ad: a * d, bc: b * c }; },
    /** Unknown term of a proportion at position pos (1 = a, 2 = b, 3 = c, 4 = d), from the three known terms
     *  p, q, r given in reading order (skipping pos). Uses the cross products:
     *    pos 1: x/p = q/r -> x = p·q/r      pos 2: p/x = q/r -> x = p·r/q
     *    pos 3: p/q = x/r -> x = p·r/q      pos 4: p/q = r/x -> x = q·r/p
     *  Returns an exact fraction { n, d } (d = 1 for a whole number), or null if it cannot be found. */
    solveX: function (pos, p, q, r) {
      if (![p, q, r].every(isInt)) return null;
      // Every denominator must be non-zero, and x may not be 0 where it sits in a denominator (pos 2, 4).
      if (pos === 1) return p === 0 || r === 0 ? null : model.frac(p * q, r);
      if (pos === 2) return p === 0 || q === 0 || r === 0 ? null : model.frac(p * r, q);
      if (pos === 3) return q === 0 || r === 0 ? null : model.frac(p * r, q);
      if (pos === 4) return p === 0 || q === 0 || r === 0 ? null : model.frac(q * r, p);
      return null;
    },
    /** From a·d = b·c (all four not 0) the four proportions, in the textbook's order:
     *  a/b = c/d, a/c = b/d, d/b = c/a, d/c = b/a. Each is [p, q, r, s] meaning p/q = r/s. null if a·d ≠ b·c. */
    fromProduct: function (a, b, c, d) {
      if (![a, b, c, d].every(isInt) || !a || !b || !c || !d || a * d !== b * c) return null;
      return [[a, b, c, d], [a, c, b, d], [d, b, c, a], [d, c, b, a]];
    },
    /** Split total in the ratio r1 : r2 (: r3). Returns { sum, unit, parts } with whole-number parts,
     *  or null if the total does not divide evenly (or the input is not whole numbers). */
    split: function (total, ratios) {
      if (!isInt(total) || total < 0 || !Array.isArray(ratios) || ratios.length < 2 || !ratios.every(function (r) { return isInt(r) && r > 0; })) return null;
      var sum = ratios.reduce(function (s, r) { return s + r; }, 0);
      if (total % sum !== 0) return null;
      var unit = total / sum;
      return { sum: sum, unit: unit, parts: ratios.map(function (r) { return r * unit; }) };
    },
    /** One part as an exact fraction, also when split() gives null: total / (r1 + r2 + ...). */
    unitExact: function (total, ratios) {
      var sum = ratios.reduce(function (s, r) { return s + r; }, 0);
      return model.frac(total, sum);
    },
    /** Equal ratios a/b = c/d (= e/f ...), pairs = [[a, b], [c, d], ...].
     *  Returns { num: a + c + ..., den: b + d + ..., value: (a + c + ...)/(b + d + ...), allEqual, holds }:
     *  allEqual = every ratio is the same; holds = the summed ratio equals that common ratio. */
    equalRatioSum: function (pairs) {
      if (!Array.isArray(pairs) || pairs.length < 2) return null;
      var num = 0, den = 0;
      pairs.forEach(function (p) { num += p[0]; den += p[1]; });
      var first = model.frac(pairs[0][0], pairs[0][1]);
      var allEqual = !!first && pairs.every(function (p) { return model.fracEq(model.frac(p[0], p[1]), first); });
      var value = model.frac(num, den);
      return { num: num, den: den, value: value, allEqual: allEqual, holds: allEqual && model.fracEq(value, first) };
    },
    /** The difference rule for two equal ratios: (a − c)/(b − d); null if b = d. */
    equalRatioDiff: function (p1, p2) { return model.frac(p1[0] - p2[0], p1[1] - p2[1]); },
    /** a/b + c/d (exact): shows that adding the fractions is NOT the same as (a + c)/(b + d). */
    addFractions: function (p1, p2) { return model.frac(p1[0] * p2[1] + p2[0] * p1[1], p1[1] * p2[1]); }
  };

  var COL = ['#2563eb', '#ea580c', '#15803d'], SOFT = ['#dbeafe', '#ffedd5', '#dcfce7'], DARK = ['#1d4ed8', '#c2410c', '#166534'];
  var NAMES = [{ vi: 'An', en: 'An' }, { vi: 'Bình', en: 'Binh' }, { vi: 'Chi', en: 'Chi' }];

  function ratioLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var st = { mode: 'split', total: 60, ratios: [1, 2], keep3: 3, a: 2, b: 3, c: 4, d: 7 };
    var seenTrue = false, seenFalse = false, touched = false;
    KL.ui.addStyle('m7-proportion', '.mp-lab .wk-btn.mp-big{min-height:48px;font-size:1rem;padding:.4rem 1rem}' +
      '.mp-pane[hidden]{display:none}.mp-row{display:flex;flex-wrap:wrap;gap:.6rem 1.2rem;align-items:flex-end;margin-top:.6rem}' +
      '.mp-step{display:flex;align-items:center;gap:.35rem}.mp-step .wk-btn{min-width:48px;min-height:48px;font-size:1.25rem}' +
      '.mp-num{min-width:2.2rem;text-align:center;font-weight:800;font-size:1.35rem}.mp-list{margin-top:.4rem;font-weight:800}');

    var root0 = h('div.mp-lab');
    host.appendChild(root0);

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, typeof o.label === 'string' ? o.label : bi(o.label)));
        });
      }
      draw();
      return { node: h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]), draw: draw };
    }
    function stepper(label, role, get, set, min, max, color) {
      var out = h('span.mp-num', { 'data-role': role + '-val', style: color ? 'color:' + color : null }, String(get()));
      function change(k) { var v = Math.max(min, Math.min(max, get() + k)); if (v === get()) return; set(v); out.textContent = String(v); }
      var minus = h('button.wk-btn', { type: 'button', 'data-role': role + '-minus', 'aria-label': KL.i18n.plain(label) + ' −1', onclick: function () { change(-1); } }, '−');
      var plus = h('button.wk-btn', { type: 'button', 'data-role': role + '-plus', 'aria-label': KL.i18n.plain(label) + ' +1', onclick: function () { change(1); } }, '+');
      return { node: h('div.wk-group', null, [bi(label, 'span', 'wk-label'), h('div.mp-step', null, [minus, out, plus])]),
        sync: function () { out.textContent = String(get()); } };
    }

    var modeSeg = seg({ vi: 'Chọn việc', en: 'Mode' }, [
      { value: 'split', label: { vi: 'Chia theo tỉ lệ', en: 'Split in a ratio' } },
      { value: 'check', label: { vi: 'Kiểm tỉ lệ thức', en: 'Check a proportion' } }
    ], function () { return st.mode; }, function (v) { st.mode = v; show(); }, 'mode');
    root0.appendChild(h('div.wk-controls', null, [modeSeg.node]));

    /* ---------- SPLIT pane ---------- */
    var spPane = h('div.mp-pane');
    var spSvg = S.create(400, 240, { alt: { vi: 'Một thanh chia thành các phần bằng nhau, mỗi người một màu', en: 'A bar cut into equal parts, one colour for each person' }, maxWidth: 560 });
    var spOut = h('div.wk-readout', { 'data-role': 'split-out' });
    var spMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var totalSeg = seg({ vi: 'Tổng cần chia', en: 'Total to share' }, model.TOTALS.map(function (t) { return { value: t, label: String(t) }; }),
      function () { return st.total; }, function (v) { st.total = v; touched = true; drawSplit(); }, 'total');
    var countSeg = seg({ vi: 'Số người', en: 'People' }, [{ value: 2, label: { vi: '2 người', en: '2 people' } }, { value: 3, label: { vi: '3 người', en: '3 people' } }],
      function () { return st.ratios.length; },
      function (v) { if (v === 3 && st.ratios.length === 2) st.ratios.push(st.keep3); if (v === 2 && st.ratios.length === 3) st.keep3 = st.ratios.pop(); touched = true; drawSteppers(); drawSplit(); }, 'count');
    var stepBox = h('div.mp-row', { 'data-role': 'ratios' });
    spPane.appendChild(spSvg);
    spPane.appendChild(h('div.mp-row', null, [totalSeg.node, countSeg.node]));
    spPane.appendChild(stepBox);
    spPane.appendChild(spOut);
    spPane.appendChild(spMsg);

    function drawSteppers() {
      KL.ui.clear(stepBox);
      st.ratios.forEach(function (r, i) {
        stepBox.appendChild(stepper({ vi: 'Phần của ' + NAMES[i].vi, en: NAMES[i].en + '\'s parts' }, 'ratio-' + i,
          function () { return st.ratios[i]; }, function (v) { st.ratios[i] = v; touched = true; drawSplit(); }, model.RATIO_MIN, model.RATIO_MAX, COL[i]).node);
      });
    }

    function bracket(g, x1, x2, y, up, color) {
      var m = (x1 + x2) / 2, k = up ? -8 : 8;
      g.appendChild(el('path', { d: 'M' + x1 + ',' + y + ' l0,' + k + ' L' + (m - 6) + ',' + (y + k) + ' l6,' + k + ' l6,' + (-k) + ' L' + x2 + ',' + (y + k) + ' l0,' + (-k),
        fill: 'none', stroke: color, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
    }

    function drawSplit() {
      var res = model.split(st.total, st.ratios), sum = st.ratios.reduce(function (s, r) { return s + r; }, 0);
      var unitF = model.unitExact(st.total, st.ratios);
      var X0 = 20, X1 = 380, Y0 = 70, BH = 52, cw = (X1 - X0) / sum;
      S.clear(spSvg);
      spSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 240, rx: 16, fill: '#f8fafc' }));
      bracket(spSvg, X0, X1, Y0 - 8, true, C.ink);
      spSvg.appendChild(el('text', { x: 200, y: 34, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 800, fill: C.ink, 'data-role': 'svg-total', text: String(st.total) }));
      var k = 0;
      st.ratios.forEach(function (r, i) {
        var segX = X0 + k * cw;
        for (var j = 0; j < r; j++) {
          var x = X0 + (k + j) * cw;
          spSvg.appendChild(el('rect', { x: x, y: Y0, width: cw, height: BH, fill: SOFT[i], stroke: COL[i], 'stroke-width': 2.5, class: 'mp-cell', 'data-person': i }));
          if (cw >= 30) spSvg.appendChild(el('text', { x: x + cw / 2, y: Y0 + BH / 2 + 7, 'text-anchor': 'middle', 'font-size': cw >= 40 ? 20 : 16, 'font-weight': 800, fill: DARK[i], text: res ? String(res.unit) : '?' }));
        }
        var segW = r * cw;
        bracket(spSvg, segX + 2, segX + segW - 2, Y0 + BH + 6, false, COL[i]);
        if (segW >= 56) {
          spSvg.appendChild(el('text', { x: segX + segW / 2, y: Y0 + BH + 42, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 800, fill: DARK[i], 'data-role': 'svg-part-' + i, text: res ? String(res.parts[i]) : '?' }));
          spSvg.appendChild(S.biText(segX + segW / 2, Y0 + BH + 66, NAMES[i], { size: 17, weight: 700, fill: C.ink }));
        }
        k += r;
      });
      spSvg.appendChild(el('rect', { x: X0, y: Y0, width: X1 - X0, height: BH, fill: 'none', stroke: C.ink, 'stroke-width': 3 }));

      KL.ui.clear(spOut);
      var ratioTxt = st.ratios.join(' : ');
      spOut.appendChild(bi({ vi: 'Tỉ lệ ' + ratioTxt + ': ' + st.ratios.join(' + ') + ' = ' + sum + ' phần', en: 'Ratio ' + ratioTxt + ': ' + st.ratios.join(' + ') + ' = ' + sum + ' parts' }, 'span', 'wk-value'));
      if (res) {
        spOut.appendChild(h('span.wk-value', { 'data-role': 'unit' }, bi({ vi: 'Một phần: ' + st.total + ' : ' + sum + ' = ' + res.unit, en: 'One part: ' + st.total + ' ÷ ' + sum + ' = ' + res.unit })));
        st.ratios.forEach(function (r, i) {
          spOut.appendChild(h('span.wk-value', { style: 'border-left:6px solid ' + COL[i], 'data-role': 'part-' + i },
            bi({ vi: NAMES[i].vi + ': ' + r + ' · ' + res.unit + ' = ' + res.parts[i], en: NAMES[i].en + ': ' + r + ' · ' + res.unit + ' = ' + res.parts[i] })));
        });
        spOut.appendChild(h('span.wk-value', { 'data-role': 'check-sum' }, res.parts.join(' + ') + ' = ' + st.total));
      } else {
        spOut.appendChild(h('span.wk-value', { 'data-role': 'unit' }, bi({ vi: 'Một phần: ' + st.total + ' : ' + sum + ' = ' + model.fracStr(unitF), en: 'One part: ' + st.total + ' ÷ ' + sum + ' = ' + model.fracStr(unitF) })));
      }
      var msg;
      if (!res) msg = { vi: st.total + ' không chia hết cho ' + sum + '. Một phần là ' + model.fracStr(unitF) + ', không phải số tự nhiên, nên không chia được ' + st.total + ' quyển vở như vậy. Con đổi tổng hoặc tỉ lệ nhé.', en: st.total + ' is not divisible by ' + sum + '. One part is ' + model.fracStr(unitF) + ', not a whole number, so ' + st.total + ' notebooks cannot be shared this way. Change the total or the ratio.' };
      else if (st.ratios.every(function (r) { return r === st.ratios[0]; })) msg = { vi: 'Các số trong tỉ lệ bằng nhau nên mọi người nhận bằng nhau. Con thử tỉ lệ khác nhau xem.', en: 'All the ratio numbers are equal, so everyone gets the same. Try different numbers.' };
      else msg = { vi: 'Tỉ lệ ' + ratioTxt + ' nghĩa là ' + sum + ' phần bằng nhau. Mỗi phần ' + res.unit + '. ' + NAMES[0].vi + ' nhận ' + st.ratios[0] + ' phần, tức ' + res.parts[0] + ', không phải ' + st.ratios[0] + '.', en: 'The ratio ' + ratioTxt + ' means ' + sum + ' equal parts. Each part is ' + res.unit + '. ' + NAMES[0].en + ' gets ' + st.ratios[0] + (st.ratios[0] === 1 ? ' part' : ' parts') + ', that is ' + res.parts[0] + ', not ' + st.ratios[0] + '.' };
      KL.ui.clear(spMsg).appendChild(bi(msg));
      if (touched) {
        if (!res) ctx.done('nodiv');
        else if (st.ratios.length === 2 && st.ratios[0] !== st.ratios[1]) ctx.done('split');
        else if (st.ratios.length === 3) ctx.done('three');
      }
    }

    /* ---------- CHECK pane ---------- */
    var ckPane = h('div.mp-pane');
    var ckSvg = S.create(400, 240, { alt: { vi: 'Hai tỉ số a/b và c/d với hai tích chéo a·d và b·c', en: 'Two ratios a/b and c/d with the cross products a·d and b·c' }, maxWidth: 560 });
    var ckOut = h('div.wk-readout', { 'data-role': 'check-out' });
    var ckList = h('div.mp-list', { 'data-role': 'four' });
    var ckMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'check-msg' });
    var steppers = ['a', 'b', 'c', 'd'].map(function (key) {
      return stepper({ vi: 'Số ' + key, en: 'Number ' + key }, 'num-' + key, function () { return st[key]; },
        function (v) { st[key] = v; solved = null; drawCheck(); }, model.NUM_MIN, model.NUM_MAX, key === 'a' || key === 'd' ? COL[0] : COL[1]);
    });
    var solved = null;
    var solveBtn = h('button.wk-btn.mp-big', { type: 'button', 'data-role': 'solve', onclick: function () {
      var x = model.solveX(4, st.a, st.b, st.c);
      solved = x;
      if (x && x.d === 1 && x.n >= model.NUM_MIN && x.n <= model.NUM_MAX) { st.d = x.n; steppers[3].sync(); }
      drawCheck();
    } }, bi({ vi: 'Tìm d cho đúng tỉ lệ thức', en: 'Find d to make a proportion' }));
    ckPane.appendChild(ckSvg);
    ckPane.appendChild(h('div.mp-row', null, steppers.map(function (s) { return s.node; })));
    ckPane.appendChild(h('div.mp-row', null, [solveBtn]));
    ckPane.appendChild(ckOut);
    ckPane.appendChild(ckList);
    ckPane.appendChild(ckMsg);

    function fracSvg(g, cx, n, d, color) {
      g.appendChild(el('text', { x: cx, y: 70, 'text-anchor': 'middle', 'font-size': 38, 'font-weight': 800, fill: color.n, text: String(n) }));
      g.appendChild(el('line', { x1: cx - 32, y1: 84, x2: cx + 32, y2: 84, stroke: C.ink, 'stroke-width': 4, 'stroke-linecap': 'round' }));
      g.appendChild(el('text', { x: cx, y: 124, 'text-anchor': 'middle', 'font-size': 38, 'font-weight': 800, fill: color.d, text: String(d) }));
    }

    function drawCheck() {
      var ok = model.isProportion(st.a, st.b, st.c, st.d), cr = model.cross(st.a, st.b, st.c, st.d);
      S.clear(ckSvg);
      ckSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 240, rx: 16, fill: '#f8fafc' }));
      // two crossing bands like the textbook picture: a with d (blue), b with c (orange)
      ckSvg.appendChild(el('ellipse', { cx: 200, cy: 84, rx: 112, ry: 22, fill: COL[0], 'fill-opacity': 0.16, transform: 'rotate(18 200 84)' }));
      ckSvg.appendChild(el('ellipse', { cx: 200, cy: 84, rx: 112, ry: 22, fill: COL[1], 'fill-opacity': 0.16, transform: 'rotate(-18 200 84)' }));
      fracSvg(ckSvg, 125, st.a, st.b, { n: DARK[0], d: DARK[1] });
      fracSvg(ckSvg, 275, st.c, st.d, { n: DARK[1], d: DARK[0] });
      ckSvg.appendChild(el('text', { x: 200, y: 98, 'text-anchor': 'middle', 'font-size': 40, 'font-weight': 800, fill: ok ? C.green : C.red, 'data-role': 'svg-sign', text: ok ? '=' : '≠' }));
      ckSvg.appendChild(el('text', { x: 200, y: 172, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 800, fill: DARK[0], 'data-role': 'svg-ad', text: 'a · d = ' + st.a + ' · ' + st.d + ' = ' + cr.ad }));
      ckSvg.appendChild(el('text', { x: 200, y: 210, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 800, fill: DARK[1], 'data-role': 'svg-bc', text: 'b · c = ' + st.b + ' · ' + st.c + ' = ' + cr.bc }));

      KL.ui.clear(ckOut);
      ckOut.appendChild(h('span.wk-value', { 'data-role': 'verdict' }, bi(ok
        ? { vi: cr.ad + ' = ' + cr.bc + ': ' + st.a + '/' + st.b + ' = ' + st.c + '/' + st.d + ' là tỉ lệ thức', en: cr.ad + ' = ' + cr.bc + ': ' + st.a + '/' + st.b + ' = ' + st.c + '/' + st.d + ' is a proportion' }
        : { vi: cr.ad + ' ≠ ' + cr.bc + ': ' + st.a + '/' + st.b + ' và ' + st.c + '/' + st.d + ' không bằng nhau', en: cr.ad + ' ≠ ' + cr.bc + ': ' + st.a + '/' + st.b + ' and ' + st.c + '/' + st.d + ' are not equal' })));
      KL.ui.clear(ckList);
      var four = ok ? model.fromProduct(st.a, st.b, st.c, st.d) : null;
      if (four) ckList.appendChild(bi({ vi: 'Từ ' + st.a + ' · ' + st.d + ' = ' + st.b + ' · ' + st.c + ' có 4 tỉ lệ thức: ', en: 'From ' + st.a + ' · ' + st.d + ' = ' + st.b + ' · ' + st.c + ' we get 4 proportions: ' }, 'span'));
      if (four) ckList.appendChild(h('span', { 'data-role': 'four-list' }, four.map(function (p) { return p[0] + '/' + p[1] + ' = ' + p[2] + '/' + p[3]; }).join(';  ')));
      var msg;
      if (solved && !(solved.d === 1 && solved.n >= model.NUM_MIN && solved.n <= model.NUM_MAX))
        msg = { vi: 'd = b · c : a = ' + st.b + ' · ' + st.c + ' : ' + st.a + ' = ' + model.fracStr(solved) + '. Số này không phải số tự nhiên từ 1 đến 30, nên các nút không đặt được. Con đổi a, b hoặc c nhé.', en: 'd = b · c ÷ a = ' + st.b + ' · ' + st.c + ' ÷ ' + st.a + ' = ' + model.fracStr(solved) + '. That is not a whole number from 1 to 30, so the buttons cannot set it. Change a, b or c.' };
      else if (solved) msg = { vi: 'Đã tìm d = b · c : a = ' + st.b + ' · ' + st.c + ' : ' + st.a + ' = ' + st.d + '. Hai tích chéo bây giờ bằng nhau.', en: 'Found d = b · c ÷ a = ' + st.b + ' · ' + st.c + ' ÷ ' + st.a + ' = ' + st.d + '. The cross products are now equal.' };
      else if (ok) msg = { vi: 'Hai tích chéo bằng nhau nên hai tỉ số bằng nhau. Con thử đổi một số xem dấu bằng còn không.', en: 'The cross products are equal, so the two ratios are equal. Change one number and see if the equals sign stays.' };
      else msg = { vi: 'Hai tích chéo khác nhau nên đây không phải tỉ lệ thức. Đổi các số, hoặc bấm “Tìm d”.', en: 'The cross products differ, so this is not a proportion. Change the numbers, or press “Find d”.' };
      KL.ui.clear(ckMsg).appendChild(bi(msg));
      if (ok) seenTrue = true; else seenFalse = true;
      if (seenTrue && seenFalse) ctx.done('check');
    }

    root0.appendChild(spPane);
    root0.appendChild(ckPane);
    function show() { spPane.hidden = st.mode !== 'split'; ckPane.hidden = st.mode !== 'check'; if (st.mode === 'split') drawSplit(); else drawCheck(); }
    drawSteppers();
    show();
    return { destroy: function () {} };
  }
  ratioLab.model = model;

  KL.registerWidget('m7-proportion/ratio-lab', ratioLab);
})(typeof window !== 'undefined' ? window : globalThis);
