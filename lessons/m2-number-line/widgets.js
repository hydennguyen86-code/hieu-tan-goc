/* [Gemini] m2-number-line widgets (grade 2, Toán 2 · Tia số, số liền trước, số liền sau).
 * CHỜ ĐỐI CHIẾU SGK: Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * "hop": interactive frog hopping on a number line (step 1 and step 5) + Predict tab.
 * Exports KL.widgets['m2-number-line/hop'].model (pure) and .art (shared equal-spaced numberLine renderer).
 * All drawings and code are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', BLUE = '#2563eb', GREEN = '#15803d', GREY = '#475569';

  function f1(v) { return (Math.round(v * 10) / 10).toString(); }

  /** Cute frog sitting with its feet touching (x, y). */
  function frog(x, y, scale) {
    var k = scale || 1;
    var gx = f1(x), gy = f1(y);
    return '<g class="obj-frog" transform="translate(' + gx + ' ' + gy + ') scale(' + k + ')">' +
      '<ellipse cx="-11" cy="-2" rx="7" ry="4" fill="#16a34a" stroke="#14532d" stroke-width="2"/>' +
      '<ellipse cx="11" cy="-2" rx="7" ry="4" fill="#16a34a" stroke="#14532d" stroke-width="2"/>' +
      '<ellipse cx="0" cy="-12" rx="16" ry="11" fill="#4ade80" stroke="#14532d" stroke-width="2.4"/>' +
      '<circle cx="-7" cy="-23" r="6" fill="#ffffff" stroke="#14532d" stroke-width="2"/>' +
      '<circle cx="7" cy="-23" r="6" fill="#ffffff" stroke="#14532d" stroke-width="2"/>' +
      '<circle cx="-7" cy="-23" r="2.4" fill="#0f172a"/>' +
      '<circle cx="7" cy="-23" r="2.4" fill="#0f172a"/>' +
      '<path d="M-7,-10 Q0,-5 7,-10" fill="none" stroke="#14532d" stroke-width="2" stroke-linecap="round"/>' +
      '</g>';
  }

  /** Shared equal-spaced number line renderer.
   * opts: { start, step, count, x0, x1, y, broken, hide, mark, frog, hops, size }
   * Starts at 0 cleanly, or draws a left zigzag break when broken/start > 0.
   * Tick i has value start + i * step at x = x0 + i * dx (equal spacing verified by tests).
   */
  function numberLine(opts) {
    var start = opts.start || 0;
    var step = opts.step || 1;
    var count = opts.count || 6;
    var x0 = opts.x0 != null ? opts.x0 : (start > 0 || opts.broken ? 48 : 34);
    var x1 = opts.x1 != null ? opts.x1 : 356;
    var y = opts.y != null ? opts.y : 112;
    var dx = (x1 - x0) / count;
    var size = opts.size || 26;
    var hide = opts.hide || [];
    var s = '<g class="num-line" data-start="' + start + '" data-step="' + step + '" data-count="' + count + '">';

    // Left end: break zigzag if start > 0 or broken
    if (start > 0 || opts.broken) {
      s += '<path class="line-break" d="M' + f1(x0 - 36) + ',' + y + ' L' + f1(x0 - 28) + ',' + y + ' L' + f1(x0 - 24) + ',' + (y - 7) + ' L' + f1(x0 - 18) + ',' + (y + 7) + ' L' + f1(x0 - 14) + ',' + y + ' L' + f1(x0) + ',' + y + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    // Main horizontal ray + right arrowhead
    s += '<line x1="' + f1(x0) + '" y1="' + y + '" x2="' + f1(x1 + 22) + '" y2="' + y + '" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round"/>';
    s += '<path d="M' + f1(x1 + 12) + ',' + (y - 8) + ' L' + f1(x1 + 25) + ',' + y + ' L' + f1(x1 + 12) + ',' + (y + 8) + '" fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>';

    // Equal-spaced ticks and labels
    for (var i = 0; i <= count; i++) {
      var val = start + i * step;
      var tx = x0 + i * dx;
      var isHidden = hide.indexOf(val) >= 0;
      var isMarked = opts.mark === val;
      s += '<line class="nl-tick" data-val="' + val + '" data-x="' + f1(tx) + '" x1="' + f1(tx) + '" y1="' + (y - 9) + '" x2="' + f1(tx) + '" y2="' + (y + 9) + '" stroke="' + (isMarked ? BLUE : INK) + '" stroke-width="' + (isMarked ? 4 : 3) + '"/>';
      if (isHidden) {
        s += '<rect class="nl-blank" x="' + f1(tx - 19) + '" y="' + (y + 15) + '" width="38" height="30" rx="6" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2.8" stroke-dasharray="5 3"/>';
      } else {
        if (isMarked) {
          s += '<circle cx="' + f1(tx) + '" cy="' + (y + 30) + '" r="17" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>';
        }
        s += '<text class="nl-num" x="' + f1(tx) + '" y="' + (y + 39) + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="' + (isMarked ? BLUE : INK) + '">' + val + '</text>';
      }
    }

    // Optional jump arcs: { from, hops } where hops can be positive (right) or negative (left)
    if (opts.hops && opts.hops.hops !== 0) {
      var from = opts.hops.from;
      var nHops = opts.hops.hops;
      var dir = nHops > 0 ? 1 : -1;
      for (var j = 0; j < Math.abs(nHops); j++) {
        var va = from + j * dir * step;
        var vb = from + (j + 1) * dir * step;
        var xa = x0 + ((va - start) / step) * dx;
        var xb = x0 + ((vb - start) / step) * dx;
        var xm = (xa + xb) / 2;
        s += '<path class="nl-hop" d="M' + f1(xa) + ',' + (y - 11) + ' Q' + f1(xm) + ',' + (y - 50) + ' ' + f1(xb) + ',' + (y - 13) + '" fill="none" stroke="' + BLUE + '" stroke-width="3.2" stroke-linecap="round"/>';
        s += '<path d="M' + f1(xb - 7 * dir) + ',' + (y - 23) + ' L' + f1(xb) + ',' + (y - 13) + ' L' + f1(xb - 10 * dir) + ',' + (y - 12) + '" fill="none" stroke="' + BLUE + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
      }
    }

    // Optional frog seated right on its tick
    if (opts.frog != null) {
      var fx = x0 + ((opts.frog - start) / step) * dx;
      s += frog(fx, y - 9, opts.frogScale || 0.92);
    }

    return s + '</g>';
  }

  var model = {
    /** Number just after n (for non-negative integer n). */
    next: function (n) {
      if (typeof n !== 'number' || !isFinite(n) || Math.floor(n) !== n || n < 0) return null;
      return n + 1;
    },
    /** Number just before n; returns null for 0 (grade 2 starts at 0). */
    prev: function (n) {
      if (typeof n !== 'number' || !isFinite(n) || Math.floor(n) !== n || n <= 0) return null;
      return n - 1;
    },
    /** Value reached from `start` after `hops` jumps of size `step`. */
    at: function (start, step, hops) {
      if (typeof start !== 'number' || typeof step !== 'number' || typeof hops !== 'number') return null;
      if (!isFinite(start) || !isFinite(step) || !isFinite(hops) || step <= 0) return null;
      return start + step * hops;
    },
    /** Non-alternating rounds: forward, forward, back, back (last is step 5). */
    ROUNDS: [
      {
        id: 'r1', start: 0, step: 1, count: 8, frogStart: 4, target: 5,
        prompt: { vi: 'Đưa ếch tới số liền sau của 4.', en: 'Move the frog to the number just after 4.' }
      },
      {
        id: 'r2', start: 12, step: 1, count: 8, frogStart: 16, target: 17,
        prompt: { vi: 'Đưa ếch tới số liền sau của 16.', en: 'Move the frog to the number just after 16.' }
      },
      {
        id: 'r3', start: 24, step: 1, count: 8, frogStart: 29, target: 28,
        prompt: { vi: 'Đưa ếch tới số liền trước của 29.', en: 'Move the frog to the number just before 29.' }
      },
      {
        id: 'r4', start: 0, step: 5, count: 6, frogStart: 25, target: 20,
        prompt: { vi: 'Tia số đếm 5: lùi 1 bước từ số 25.', en: 'Count-by-5 line: hop back 1 step from 25.' }
      }
    ],
    PREDICT: {
      start: 0, step: 5, count: 6, hops: 3, target: 15,
      choices: [3, 15, 20]
    }
  };

  function setBi(el, obj) {
    KL.ui.clear(el).appendChild(KL.ui.bi(obj));
  }

  function hop(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg, T = KL.svg.t;
    KL.ui.addStyle('m2-number-line',
      '.nl{display:flex;flex-direction:column;gap:.65rem}' +
      '.nl svg{width:100%;height:auto;display:block;touch-action:manipulation}' +
      '.nl-row{display:flex;flex-wrap:wrap;gap:.55rem;justify-content:center;align-items:center}' +
      '.nl .wk-btn{min-height:56px;min-width:6rem;font-size:1.05rem;font-weight:800;padding:.45rem .85rem}' +
      '.nl .wk-btn.is-on{outline:3px solid #2563eb;background:#dbeafe;color:#1e3a8a}' +
      '.nl-stat{font-size:1.05rem;font-weight:800;text-align:center;color:#334155}'
    );

    var st = {
      tab: 'hop',
      roundIdx: 0,
      pos: model.ROUNDS[0].frogStart,
      solved: {},
      guess: null,
      tested: false
    };

    var wrap = h('div', { 'class': 'nl' });
    var stat = h('div', { 'class': 'nl-stat', 'data-role': 'nl-stat' });
    var msg = h('div', { 'class': 'wk-msg', 'aria-live': 'polite', 'data-role': 'nl-msg' });
    var svg = S.create(400, 215, { alt: { vi: 'Tia số và chú ếch nhảy theo vạch', en: 'Number line with a hopping frog' } });
    svg.setAttribute('data-role', 'nl-board');

    var tabHop = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'tab-hop', onclick: function () { switchTab('hop'); } }, [bi({ vi: 'Nhảy tìm số', en: 'Hop to find' })]);
    var tabPred = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'tab-predict', onclick: function () { switchTab('predict'); } }, [bi({ vi: 'Đoán trước', en: 'Predict' })]);

    var btnBack = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'btn-back', onclick: function () { move(-1); } }, [bi({ vi: 'Lùi 1 bước', en: 'Step back' })]);
    var btnFwd = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'btn-forward', onclick: function () { move(1); } }, [bi({ vi: 'Tiến 1 bước', en: 'Step forward' })]);
    var btnNextRound = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'btn-next', onclick: function () { nextRound(); } }, [bi({ vi: 'Màn tiếp', en: 'Next round' })]);
    var hopRow = h('div', { 'class': 'nl-row', 'data-role': 'hop-controls' }, [btnBack, btnFwd, btnNextRound]);

    var guessBtns = model.PREDICT.choices.map(function (val) {
      return h('button', {
        'class': 'wk-btn',
        type: 'button',
        'data-role': 'guess-' + val,
        onclick: function () { pickGuess(val); }
      }, [bi({ vi: 'Số ' + val, en: 'Number ' + val })]);
    });
    var btnTest = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'btn-test', onclick: function () { runPredict(); } }, [bi({ vi: 'Nhảy thử', en: 'Test hop' })]);
    var predRow = h('div', { 'class': 'nl-row', 'data-role': 'pred-controls', hidden: true }, guessBtns.concat([btnTest]));

    function showMsg(obj, speakNow) {
      setBi(msg, obj);
      if (speakNow && KL.speak) KL.speak.say(obj);
    }

    function curRound() { return model.ROUNDS[st.roundIdx]; }

    function draw() {
      tabHop.setAttribute('class', 'wk-btn' + (st.tab === 'hop' ? ' is-on' : ''));
      tabPred.setAttribute('class', 'wk-btn' + (st.tab === 'predict' ? ' is-on' : ''));
      hopRow.hidden = st.tab !== 'hop';
      predRow.hidden = st.tab !== 'predict';

      var out = '<rect width="400" height="215" rx="16" fill="#f8fafc"/>';
      if (st.tab === 'hop') {
        var r = curRound();
        out += numberLine({
          start: r.start, step: r.step, count: r.count,
          y: 102, broken: r.start > 0, frog: st.pos, mark: st.pos, size: 22
        });
        var labelVi = r.step === 1 ? ('Màn ' + (st.roundIdx + 1) + '/4 · Đếm 1') : ('Màn ' + (st.roundIdx + 1) + '/4 · Đếm 5');
        var labelEn = r.step === 1 ? ('Round ' + (st.roundIdx + 1) + '/4 · Count by 1') : ('Round ' + (st.roundIdx + 1) + '/4 · Count by 5');
        out += T(200, 174, labelVi, labelEn, { size: 26, weight: 800, fill: GREY });
        svg.setAttribute('data-round', r.id);
        svg.setAttribute('data-pos', String(st.pos));
        setBi(stat, r.prompt);
      } else {
        var p = model.PREDICT;
        var landed = st.tested ? p.target : p.start;
        out += numberLine({
          start: p.start, step: p.step, count: p.count,
          y: 102, broken: false,
          frog: landed,
          mark: st.tested ? p.target : p.start,
          hops: st.tested ? { from: p.start, hops: p.hops } : null,
          size: 24
        });
        out += T(200, 174, 'Đếm 5: từ 0 nhảy 3 bước', 'By 5s: 3 hops from 0', { size: 26, weight: 800, fill: GREY });
        svg.setAttribute('data-tested', st.tested ? '1' : '0');
        svg.setAttribute('data-pos', String(landed));
        for (var i = 0; i < guessBtns.length; i++) {
          var v = p.choices[i];
          guessBtns[i].setAttribute('class', 'wk-btn' + (st.guess === v ? ' is-on' : ''));
        }
        btnTest.disabled = st.guess === null;
        setBi(stat, { vi: 'Đoán số ếch tới sau 3 bước nhảy đếm 5, rồi bấm Nhảy thử.', en: 'Guess where 3 hops by 5s from 0 land, then tap Test hop.' });
      }
      svg.innerHTML = out;
    }

    function switchTab(tab) {
      st.tab = tab;
      draw();
      if (tab === 'hop') {
        showMsg(curRound().prompt, true);
      } else {
        showMsg({ vi: 'Con chọn một số con đoán, rồi bấm Nhảy thử để xem ếch nhảy tới đâu nhé.', en: 'Pick the number you guess, then tap Test hop to see where the frog lands.' }, true);
      }
    }

    function move(dir) {
      var r = curRound();
      var minVal = r.start;
      var maxVal = r.start + r.step * r.count;
      var nextVal = model.at(st.pos, r.step, dir);
      if (nextVal < minVal || nextVal > maxVal) {
        showMsg({ vi: 'Ếch đã tới mép đoạn tia số rồi. Con thử nhảy theo hướng ngược lại nhé.', en: 'The frog is at the edge of this number line. Try hopping the other way.' }, true);
        return;
      }
      st.pos = nextVal;
      draw();
      if (st.pos === r.target) {
        st.solved[r.id] = true;
        var step1Solved = (st.solved.r1 ? 1 : 0) + (st.solved.r2 ? 1 : 0) + (st.solved.r3 ? 1 : 0);
        if (step1Solved >= 2) ctx.done('hop-one');
        if (st.solved.r4) ctx.done('step-5');
        showMsg({ vi: 'Đúng rồi! Ếch đã tới số ' + st.pos + '. Con bấm Màn tiếp để chơi màn mới nhé.', en: 'Right! The frog landed on ' + st.pos + '. Tap Next round for another one.' }, true);
      } else {
        var dirTxt = dir > 0 ? { vi: 'tiến 1 bước tới số ', en: 'hopped forward to ' } : { vi: 'lùi 1 bước về số ', en: 'hopped back to ' };
        showMsg({ vi: 'Ếch ' + dirTxt.vi + st.pos + '. Chưa đúng đích, con thử nhảy tiếp nhé.', en: 'The frog ' + dirTxt.en + st.pos + '. Not the target yet, try hopping again.' }, true);
      }
    }

    function nextRound() {
      st.roundIdx = (st.roundIdx + 1) % model.ROUNDS.length;
      st.pos = curRound().frogStart;
      draw();
      showMsg(curRound().prompt, true);
    }

    function pickGuess(val) {
      st.guess = val;
      st.tested = false; // Hide previous test result when guessing again
      draw();
      showMsg({ vi: 'Con đoán số ' + val + '. Giờ bấm Nhảy thử để xem ếch nhảy tới số nào nhé.', en: 'You guessed ' + val + '. Now tap Test hop to see where the frog lands.' }, true);
    }

    function runPredict() {
      if (st.guess === null) {
        showMsg({ vi: 'Con chọn một số để đoán trước rồi mới bấm Nhảy thử nhé.', en: 'Pick a number to guess first, then tap Test hop.' }, true);
        return;
      }
      st.tested = true;
      draw();
      ctx.done('predict-5');
      if (st.guess === model.PREDICT.target) {
        showMsg({ vi: 'Đoán đúng rồi! Mỗi bước thêm 5, nhảy 3 bước từ 0 tới số 15.', en: 'Spot on! Each hop adds 5, so 3 hops from 0 land on 15.' }, true);
      } else {
        showMsg({ vi: 'Nhìn kìa: mỗi bước thêm 5 nên từ 0 nhảy 3 bước qua 5, 10 rồi dừng ở số 15.', en: 'Look: each hop adds 5, so 3 hops from 0 pass 5, 10 and land on 15.' }, true);
      }
    }

    wrap.appendChild(h('div', { 'class': 'nl-row' }, [tabHop, tabPred]));
    wrap.appendChild(stat);
    wrap.appendChild(svg);
    wrap.appendChild(hopRow);
    wrap.appendChild(predRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    showMsg({ vi: 'Con bấm Tiến 1 bước hoặc Lùi 1 bước để đưa ếch tới đúng số nhé.', en: 'Tap Step forward or Step back to move the frog to the right number.' }, false);

    return { destroy: function () {} };
  }

  hop.model = model;
  hop.art = {
    numberLine: numberLine,
    frog: frog
  };

  KL.registerWidget('m2-number-line/hop', hop);
})(typeof window !== 'undefined' ? window : globalThis);
