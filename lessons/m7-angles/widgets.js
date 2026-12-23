/* [Sonnet-A] m7-angles widgets.
 *
 * "m7-angles/crossing": two lines crossing at O. The child turns one line and SEES
 *   - the four angles AOB, BOC, COD, DOA (pairs of vertical angles share a colour),
 *   - two adjacent angles filling a straight angle (a bar of 180 degrees),
 *   - a half-turn about O that carries AOB exactly onto COD (and BOC onto DOA),
 *   - a "predict first" challenge: one angle is given, the other three are guessed.
 * Pure model (no DOM) is exposed as KL.widgets['m7-angles/crossing'].model for unit tests.
 *
 * Geometry: ray OA points right (0 deg), OB at theta, OC at 180, OD at 180 + theta.
 * AOB = theta, BOC = 180 - theta, COD = theta, DOA = 180 - theta.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var NAMES = ['AOB', 'BOC', 'COD', 'DOA'];
  var model = {
    MIN: 10, MAX: 170,
    NAMES: NAMES,
    /** Adjacent supplementary pairs (share one ray; the two other rays are opposite). */
    ADJACENT: [['AOB', 'BOC'], ['BOC', 'COD'], ['COD', 'DOA'], ['DOA', 'AOB']],
    /** Vertical pairs. */
    VERTICAL: [['AOB', 'COD'], ['BOC', 'DOA']],
    /** Targets used by the "predict first" challenge (given angle AOB — distinct from lesson questions). */
    TARGETS: [25, 62, 134, 115, 58, 142],
    clamp: function (t) { return Math.max(model.MIN, Math.min(model.MAX, Math.round(t))); },
    angles: function (theta) { return { AOB: theta, BOC: 180 - theta, COD: theta, DOA: 180 - theta }; },
    /** Directions (degrees, maths convention) of the four rays OA, OB, OC, OD. */
    rays: function (theta) { return { OA: 0, OB: theta, OC: 180, OD: 180 + theta }; },
    /** Sector of an angle as [start, end] degrees, counter-clockwise. */
    sector: function (name, theta) {
      return { AOB: [0, theta], BOC: [theta, 180], COD: [180, 180 + theta], DOA: [180 + theta, 360] }[name];
    },
    /** The vertical partner of an angle (the image under a half-turn about O). */
    partner: function (name) { return { AOB: 'COD', COD: 'AOB', BOC: 'DOA', DOA: 'BOC' }[name]; },
    /** Angle (degrees, 10..170) of the dragged point relative to O (screen coordinates, y down). */
    fromPoint: function (dx, dy) {
      var deg = Math.atan2(-dy, dx) * 180 / Math.PI;      // -180..180, maths convention
      if (deg < 0) deg += 180;                             // the line has two ends: fold to 0..180
      return model.clamp(deg);
    },
    /** Check the three guessed angles BOC, COD, DOA when AOB = theta. */
    checkGuess: function (theta, guess) {
      var a = model.angles(theta), res = {};
      ['BOC', 'COD', 'DOA'].forEach(function (k) { res[k] = Number(guess[k]) === a[k]; });
      res.all = res.BOC && res.COD && res.DOA;
      return res;
    }
  };

  function crossing(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var W = 560, H = 408, OX = 280, OY = 148, R = 74;   // text in the SVG is 24 (about 14px on a 390px phone)
    var BLUE = C.blue, ORANGE = C.orange;
    var theta = 48, adj = 0, phi = 0, phiTarget = 0;
    var guess = null;            // { target, index } while the challenge is active
    var seenAngles = [];
    KL.ui.addStyle('m7-angles', '.ma-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;align-items:flex-end;margin-top:.6rem}' +
      '.ma-row .wk-range{flex:1;min-width:200px}.ma-guess{margin-top:.6rem;padding:.6rem .8rem;border:2px dashed var(--line);border-radius:14px}' +
      '.ma-guess[hidden]{display:none}.ma-guess-row{display:flex;flex-wrap:wrap;gap:.5rem .9rem;align-items:center;margin:.4rem 0}' +
      '.ma-guess label{display:flex;gap:.35rem;align-items:center;font-weight:800;font-size:.95rem}' +
      '.ma-guess input{width:5.2rem;min-height:40px;font-size:1rem;font-weight:800;border:2px solid var(--line);border-radius:10px;padding:.2rem .5rem}' +
      '.ma-guess input.ok{border-color:var(--ok)}.ma-guess input.no{border-color:var(--no)}');

    var svg = S.create(W, H, { alt: { vi: 'Hai đường thẳng AC và BD cắt nhau tại O tạo bốn góc; kéo điểm B để xoay', en: 'Two lines AC and BD crossing at O make four angles; drag point B to turn one of them' }, maxWidth: 640 });
    var gSect = el('g'), gGhost = el('g'), gLines = el('g'), gArcs = el('g'), gLabels = el('g'), gBar = el('g');
    [gSect, gGhost, gLines, gArcs, gLabels, gBar].forEach(function (n) { svg.appendChild(n); });
    var handle = el('circle', { r: 19, fill: '#fff', stroke: BLUE, 'stroke-width': 4, 'data-role': 'handle', 'aria-label': KL.i18n.plain({ vi: 'Kéo để xoay đường thẳng BD', en: 'Drag to turn line BD' }) });
    svg.appendChild(handle);
    // the name B is written inside the drag handle, so the handle never hides it
    var bName = el('text', { 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 800, fill: C.ink, 'pointer-events': 'none', text: 'B' });
    svg.appendChild(bName);

    var slider = h('input.wk-range', { type: 'range', min: model.MIN, max: model.MAX, step: 1, value: theta, 'data-role': 'angle', 'aria-label': KL.i18n.plain({ vi: 'Góc AOB (độ)', en: 'Angle AOB (degrees)' }) });
    slider.addEventListener('input', function () { setTheta(parseInt(slider.value, 10)); });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var sumLine = h('div.wk-value', { 'data-role': 'sumline', style: 'display:block;text-align:center;margin-top:.35rem;font-weight:800' });

    // ----- adjacent-pair selector, half-turn, challenge -----
    var adjBox = h('div.wk-seg', { role: 'group', 'data-role': 'adjpair' });
    function drawAdjBox() {
      KL.ui.clear(adjBox);
      model.ADJACENT.forEach(function (p, i) {
        adjBox.appendChild(h('button', { type: 'button', 'aria-pressed': adj === i ? 'true' : 'false', 'data-value': String(i),
          onclick: function () { adj = i; drawAdjBox(); draw(); } }, p[0] + ' + ' + p[1]));
      });
    }
    var spinBtn = h('button.wk-btn', { type: 'button', 'data-role': 'spin', onclick: function () {
      phiTarget = phiTarget >= 180 ? 0 : 180;
      if (S.reducedMotion()) { phi = phiTarget; lastKey = ''; if (phi >= 180) ctx.done('spin'); draw(); drawSpinLabel(); }
    } });
    var guessBtn = h('button.wk-btn', { type: 'button', 'data-role': 'guess-start', onclick: startGuess }, bi({ vi: 'Thử thách đoán trước 3 góc', en: 'Challenge: predict 3 angles first' }));
    var guessBox = h('div.ma-guess', { 'data-role': 'guess-box', hidden: true });
    var guessInfo = h('div', { 'data-role': 'guess-info', 'aria-live': 'polite' });
    var inputs = {};
    var guessRow = h('div.ma-guess-row');
    ['BOC', 'COD', 'DOA'].forEach(function (k) {
      inputs[k] = h('input', { type: 'number', inputmode: 'numeric', min: 0, max: 180, 'data-role': 'guess-' + k.toLowerCase(), 'aria-label': KL.i18n.plain({ vi: 'Góc ' + k + ' (độ)', en: 'Angle ' + k + ' (degrees)' }) });
      guessRow.appendChild(h('label', null, [h('span', null, k + ' ='), inputs[k], h('span', null, '°')]));
    });
    var checkBtn = h('button.wk-btn', { type: 'button', 'data-role': 'guess-check', onclick: checkGuess }, bi({ vi: 'Kiểm tra', en: 'Check' }));
    var nextBtn = h('button.wk-btn', { type: 'button', 'data-role': 'guess-next', onclick: nextGuess }, bi({ vi: 'Số khác', en: 'Another one' }));
    var stopBtn = h('button.wk-btn', { type: 'button', 'data-role': 'guess-stop', onclick: stopGuess }, bi({ vi: 'Thoát thử thách', en: 'Leave challenge' }));
    guessBox.appendChild(guessInfo); guessBox.appendChild(guessRow);
    guessBox.appendChild(h('div.wk-controls', null, [checkBtn, nextBtn, stopBtn]));

    host.appendChild(svg);
    host.appendChild(sumLine);
    host.appendChild(h('div.ma-row', null, [
      h('div.wk-group', { style: 'flex:1;min-width:220px' }, [bi({ vi: 'Xoay đường thẳng BD (hoặc kéo điểm B)', en: 'Turn line BD (or drag point B)' }, 'span', 'wk-label'), slider]),
      h('div.wk-group', null, [bi({ vi: 'Xem hai góc kề nhau', en: 'Look at two neighbouring angles' }, 'span', 'wk-label'), adjBox])
    ]));
    host.appendChild(h('div.wk-controls', null, [spinBtn, guessBtn]));
    host.appendChild(guessBox);
    host.appendChild(readout);
    host.appendChild(msg);

    // ----- helpers -----
    function P(r, deg) { return S.polar(OX, OY, r, deg); }
    function sectorPath(r, a0, a1) {
      var p0 = P(r, a0), p1 = P(r, a1);
      return 'M' + OX + ',' + OY + ' L' + p0.x.toFixed(1) + ',' + p0.y.toFixed(1) + ' A' + r + ',' + r + ' 0 ' + ((a1 - a0) > 180 ? 1 : 0) + ' 0 ' + p1.x.toFixed(1) + ',' + p1.y.toFixed(1) + ' Z';
    }
    function colorOf(name) { return (name === 'AOB' || name === 'COD') ? BLUE : ORANGE; }
    function lenFor(t) { return Math.min(205, 118 / Math.max(Math.sin(t * Math.PI / 180), 0.05)); }
    function txt(x, y, s, fill, size, anchor, role) {
      return el('text', { x: x, y: y, 'text-anchor': anchor || 'middle', 'font-size': size || 17, 'font-weight': 800, fill: fill || C.ink, stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke', 'stroke-linejoin': 'round', text: s, 'data-role': role || null });
    }

    function setTheta(t) {
      t = model.clamp(t);
      if (guess) return;                       // locked while the challenge is on
      theta = t; slider.value = t;
      if (seenAngles.every(function (a) { return Math.abs(a - t) >= 10; })) seenAngles.push(t);
      if (seenAngles.length >= 3) ctx.done('sum');
      if (t === 90) ctx.done('right');
      draw();
    }

    // ----- drawing -----
    function draw() {
      var a = model.angles(theta), hidden = !!guess && !guess.revealed;
      [gSect, gGhost, gLines, gArcs, gLabels, gBar].forEach(S.clear);
      // coloured sectors
      model.NAMES.forEach(function (n) {
        var s = model.sector(n, theta);
        gSect.appendChild(el('path', { d: sectorPath(R, s[0], s[1]), fill: colorOf(n), 'fill-opacity': 0.26, stroke: colorOf(n), 'stroke-width': 2, 'data-sector': n }));
      });
      // lines and rays
      var Lh = 205, Lb = lenFor(theta), A = P(Lh, 0), Cc = P(Lh, 180), B = P(Lb, theta), D = P(Lb, 180 + theta);
      gLines.appendChild(el('line', { x1: Cc.x, y1: Cc.y, x2: A.x, y2: A.y, stroke: C.ink, 'stroke-width': 4, 'stroke-linecap': 'round' }));
      gLines.appendChild(el('line', { x1: D.x, y1: D.y, x2: B.x, y2: B.y, stroke: C.ink, 'stroke-width': 4, 'stroke-linecap': 'round' }));
      [[A, 'A', 0, Lh], [B, 'B', theta, Lb], [Cc, 'C', 180, Lh], [D, 'D', 180 + theta, Lb]].forEach(function (p) {
        gLines.appendChild(el('circle', { cx: p[0].x, cy: p[0].y, r: 4.5, fill: C.ink }));
        if (p[1] === 'B') return;   // B is named inside the handle
        var q = P(p[3] + 20, p[2]);
        gLines.appendChild(txt(q.x, q.y + 8, p[1], C.ink, 24));
      });
      gLines.appendChild(el('circle', { cx: OX, cy: OY, r: 5.5, fill: C.ink }));
      var oDir = theta <= 90 ? 270 + theta / 2 : 180 + theta / 2, oP = P(44, oDir);   // O sits inside the wider lower angle, clear of both lines
      var oName = txt(oP.x, oP.y + 8, 'O', C.ink, 24);
      // arcs: one arc for the blue pair, two arcs for the orange pair (marks, not only colour)
      model.NAMES.forEach(function (n) {
        var s = model.sector(n, theta), double = colorOf(n) === ORANGE;
        if (theta === 90) return;
        gArcs.appendChild(el('path', { d: S.arcPath(OX, OY, 40, s[0] + 1, s[1] - 1), fill: 'none', stroke: colorOf(n), 'stroke-width': 3 }));
        if (double) gArcs.appendChild(el('path', { d: S.arcPath(OX, OY, 48, s[0] + 1, s[1] - 1), fill: 'none', stroke: colorOf(n), 'stroke-width': 3 }));
      });
      if (theta === 90) [0, 90, 180, 270].forEach(function (d) {
        var p1 = P(24, d), p2 = P(24 * Math.SQRT2, d + 45), p3 = P(24, d + 90);
        gArcs.appendChild(el('path', { d: 'M' + p1.x + ',' + p1.y + ' L' + p2.x.toFixed(1) + ',' + p2.y.toFixed(1) + ' L' + p3.x + ',' + p3.y, fill: 'none', stroke: C.ink, 'stroke-width': 2.5 }));
      });
      gLabels.appendChild(oName);
      // value labels
      model.NAMES.forEach(function (n) {
        var s = model.sector(n, theta), mid = (s[0] + s[1]) / 2, size = s[1] - s[0];
        var r = size < 26 ? 134 : (size < 45 ? 110 : 96), p = P(r, mid);
        gLabels.appendChild(txt(p.x, p.y + 8, hidden && n !== 'AOB' ? '?' : (a[n] + '°'), colorOf(n) === BLUE ? '#1d4ed8' : '#c2410c', 24, 'middle', 'val-' + n));
      });
      // handle
      handle.setAttribute('cx', B.x); handle.setAttribute('cy', B.y);
      bName.setAttribute('x', B.x.toFixed(1)); bName.setAttribute('y', (B.y + 8).toFixed(1));
      // half-turn ghost: copies of AOB and BOC turned by phi about O
      if (phi > 0.5) {
        var gg = el('g', { transform: 'rotate(' + (-phi).toFixed(1) + ' ' + OX + ' ' + OY + ')' });
        ['AOB', 'BOC'].forEach(function (n) {
          var s = model.sector(n, theta);
          gg.appendChild(el('path', { d: sectorPath(R + 8, s[0], s[1]), fill: colorOf(n), 'fill-opacity': 0.35, stroke: colorOf(n), 'stroke-width': 3, 'stroke-dasharray': '7 5' }));
        });
        gGhost.appendChild(gg);
      }
      drawBar(a);
      drawReadout(a, hidden);
      drawMsg(a, hidden);
    }

    function drawBar(a) {
      var pair = model.ADJACENT[adj], x0 = 70, w = 420, y = 362, hh = 36, hidden = !!guess && !guess.revealed;
      var w1 = w * a[pair[0]] / 180, w2 = w - w1;
      gBar.appendChild(S.biText(OX, y - 34, { vi: 'Góc bẹt = 180°', en: 'Straight angle = 180°' }, { size: 24, weight: 700, fill: C.muted, gap: 22 }));
      gBar.appendChild(el('rect', { x: x0, y: y, width: w1, height: hh, fill: colorOf(pair[0]), 'fill-opacity': 0.55, stroke: C.ink, 'stroke-width': 2.5 }));
      gBar.appendChild(el('rect', { x: x0 + w1, y: y, width: w2, height: hh, fill: colorOf(pair[1]), 'fill-opacity': 0.55, stroke: C.ink, 'stroke-width': 2.5 }));
      // the angle names sit in their part of the bar; a part too short for the name gets it just outside, at the bar's end
      gBar.appendChild(w1 >= 66 ? txt(x0 + w1 / 2, y + 27, pair[0], C.ink, 24) : txt(x0 - 6, y + 27, pair[0], C.ink, 24, 'end'));
      gBar.appendChild(w2 >= 66 ? txt(x0 + w1 + w2 / 2, y + 27, pair[1], C.ink, 24) : txt(x0 + w + 6, y + 27, pair[1], C.ink, 24, 'start'));
      // the sum is a sentence: it goes in HTML below the picture (full size on a phone)
      sumLine.textContent = hidden ? pair[0] + ' + ' + pair[1] + ' = ?' : (pair[0] + ' + ' + pair[1] + ' = ' + a[pair[0]] + '° + ' + a[pair[1]] + '° = ' + (a[pair[0]] + a[pair[1]]) + '°');
    }

    function drawReadout(a, hidden) {
      KL.ui.clear(readout);
      model.NAMES.forEach(function (n) {
        readout.appendChild(h('span.wk-value', { 'data-angle': n, style: 'border-left:6px solid ' + colorOf(n) }, n + ' = ' + (hidden && n !== 'AOB' ? '?' : a[n] + '°')));
      });
    }

    var lastKey = '';
    function drawMsg(a, hidden) {
      var key = guess ? 'guess' : (phi >= 179.5 ? 'half' : (theta === 90 ? 'right' : 'free'));
      var k2 = key + theta;
      if (k2 === lastKey) return; lastKey = k2;
      var t = {
        free: { vi: 'Con xoay BD và quan sát. Hai góc đối đỉnh (cùng màu) luôn bằng nhau. Hai góc kề nhau (khác màu) luôn cộng thành 180°.', en: 'Turn BD and watch: vertical angles (same colour) are always equal; two neighbouring angles (different colours) always add up to 180°.' },
        half: { vi: 'Sau khi xoay nửa vòng quanh O, góc AOB chồng khít lên góc COD, còn góc BOC chồng khít lên góc DOA. Chồng khít tức là bằng nhau.', en: 'A half-turn about O: angle AOB lands exactly on COD, and BOC lands exactly on DOA. Landing exactly means equal.' },
        right: { vi: 'Khi một góc bằng 90° thì cả bốn góc đều bằng 90°, tức là hai đường thẳng vuông góc với nhau.', en: 'When one angle is 90°, all four are 90°: the two lines are perpendicular.' },
        guess: { vi: guess && guess.revealed ? 'Đúng rồi! Con đã đoán trước mà không cần đo.' : 'Con chưa được nhìn số. Hãy suy luận xem góc nào kề bù với AOB, góc nào đối đỉnh với AOB.', en: guess && guess.revealed ? 'Correct! You predicted it without measuring.' : 'No peeking at numbers. Use reasoning: which angle is supplementary to AOB, and which is vertical to it?' }
      }[key];
      KL.ui.clear(msg).appendChild(bi(t));
      void a; void hidden;
    }

    // ----- half-turn animation -----
    function drawSpinLabel() {
      KL.ui.clear(spinBtn).appendChild(bi(phiTarget >= 180 ? { vi: 'Xoay ngược lại', en: 'Turn back' } : { vi: 'Xoay nửa vòng quanh O', en: 'Half-turn about O' }));
    }
    function frame(dt) {
      if (phi !== phiTarget) {
        var step = 150 * dt; // degrees per second
        phi = phi < phiTarget ? Math.min(phiTarget, phi + step) : Math.max(phiTarget, phi - step);
        if (phi >= 180) { phi = 180; ctx.done('spin'); }
        lastKey = '';
        draw(); drawSpinLabel();
      }
    }

    // ----- challenge -----
    var targetIdx = 0;
    function startGuess() {
      guess = { target: model.TARGETS[targetIdx % model.TARGETS.length], revealed: false };
      theta = guess.target; slider.value = theta; slider.disabled = true;
      phiTarget = 0; phi = 0; drawSpinLabel();
      guessBox.hidden = false; guessBox.setAttribute('data-target', String(guess.target));
      Object.keys(inputs).forEach(function (k) { inputs[k].value = ''; inputs[k].className = ''; });
      KL.ui.clear(guessInfo).appendChild(bi({ vi: 'Cho góc AOB = ' + guess.target + '°. Con đoán góc BOC, COD, DOA rồi bấm Kiểm tra.', en: 'Given: AOB = ' + guess.target + '°. Predict BOC, COD and DOA, then press Check.' }, 'strong'));
      lastKey = ''; draw();
    }
    function checkGuess() {
      if (!guess) return;
      var res = model.checkGuess(guess.target, { BOC: inputs.BOC.value, COD: inputs.COD.value, DOA: inputs.DOA.value });
      ['BOC', 'COD', 'DOA'].forEach(function (k) { inputs[k].className = res[k] ? 'ok' : (inputs[k].value === '' ? '' : 'no'); });
      if (res.all) { guess.revealed = true; ctx.done('predict'); lastKey = ''; draw(); }
      else KL.ui.clear(guessInfo).appendChild(bi({
        vi: 'Chưa đúng hết rồi. Con thử nghĩ xem, góc kề bù với AOB cộng với AOB bằng bao nhiêu? Góc đối đỉnh với AOB thì sao?',
        en: 'Not all correct yet. Hint: what must the angle supplementary to AOB add up to with AOB? And what about the vertical angle?' }, 'strong'));
    }
    function nextGuess() { targetIdx++; startGuess(); }
    function stopGuess() {
      guess = null; slider.disabled = false; guessBox.hidden = true; lastKey = '';
      theta = model.clamp(parseInt(slider.value, 10) || theta); draw();
    }

    // ----- drag -----
    var disposeDrag = S.drag(svg, handle, {
      move: function (pt) { setTheta(model.fromPoint(pt.x - OX, pt.y - OY)); },
      key: function (dx, dy) { setTheta(theta + (dx !== 0 ? dx : -dy)); }
    });

    drawAdjBox(); drawSpinLabel(); draw();
    var stopAnim = S.animate(host, frame);
    return { destroy: function () { stopAnim(); disposeDrag(); } };
  }
  crossing.model = model;

  KL.registerWidget('m7-angles/crossing', crossing);
})(typeof window !== 'undefined' ? window : globalThis);
