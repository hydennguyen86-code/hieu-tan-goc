/* [Gemini] m2-add-sub-1000 widgets (grade 2, Toán 2 · Cộng, trừ trong phạm vi 1 000).
 * "m2-add-sub-1000/blocks": two tabs (mỗi màn một việc):
 *   1. Gộp và đổi (Combine & swap): base-ten blocks (tấm trăm, thanh chục, khối đơn vị)
 *      for 246 + 138 (1 carry in ones) and 360 + 250 (1 carry in tens).
 *      Child taps "Gộp cột" (Combine) first, then taps "Đổi 10 lấy 1" (Swap 10 for 1)
 *      when a column has 10 or more -> completes ctx.done('combine-swap').
 *      Tapping Swap before Combine reminds gently without completing.
 *   2. Đoán trước (Predict): 318 + 209 vs 500. Child predicts More or Less than 500,
 *      then taps "Tính thử" (Calculate) -> shows 527 > 500 and completes ctx.done('predict-est').
 *      Changing guess hides the previous reveal.
 * Pure model exposed at KL.widgets['m2-add-sub-1000/blocks'].model:
 *   add(a, b) -> { sum, carries }, sub(a, b) -> { diff, regroups }, estimate(a, b) -> { aRound, bRound, sum }.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function digits3(n) {
    return [Math.floor(n / 100), Math.floor((n % 100) / 10), n % 10];
  }

  var model = {
    W: 400,
    H: 320,
    add: function (a, b) {
      var da = digits3(a), db = digits3(b);
      var c = 0, carries = 0;
      for (var i = 2; i >= 0; i--) {
        if (da[i] + db[i] + c >= 10) {
          c = 1;
          carries += 1;
        } else {
          c = 0;
        }
      }
      return { sum: a + b, carries: carries };
    },
    sub: function (a, b) {
      var da = digits3(a), db = digits3(b);
      var borrow = 0, regroups = 0;
      for (var i = 2; i >= 0; i--) {
        if (da[i] - borrow < db[i]) {
          borrow = 1;
          regroups += 1;
        } else {
          borrow = 0;
        }
      }
      return { diff: a - b, regroups: regroups };
    },
    estimate: function (a, b) {
      var ar = Math.round(a / 100) * 100;
      var br = Math.round(b / 100) * 100;
      return { aRound: ar, bRound: br, sum: ar + br };
    }
  };

  /* Base-ten block drawing kit (countable obj-flat, obj-rod, obj-cube) */
  function flat(x, y, sz, fill) {
    var f = fill || '#fed7aa';
    return '<g class="obj-flat" transform="translate(' + x + ' ' + y + ')">' +
      '<rect x="0" y="0" width="' + sz + '" height="' + sz + '" rx="2" fill="' + f + '" stroke="#1e293b" stroke-width="1.6"/>' +
      '<line x1="' + (sz / 3) + '" y1="0" x2="' + (sz / 3) + '" y2="' + sz + '" stroke="#9a3412" stroke-width="0.9" opacity="0.5"/>' +
      '<line x1="' + (2 * sz / 3) + '" y1="0" x2="' + (2 * sz / 3) + '" y2="' + sz + '" stroke="#9a3412" stroke-width="0.9" opacity="0.5"/>' +
      '<line x1="0" y1="' + (sz / 3) + '" x2="' + sz + '" y2="' + (sz / 3) + '" stroke="#9a3412" stroke-width="0.9" opacity="0.5"/>' +
      '<line x1="0" y1="' + (2 * sz / 3) + '" x2="' + sz + '" y2="' + (2 * sz / 3) + '" stroke="#9a3412" stroke-width="0.9" opacity="0.5"/>' +
      '</g>';
  }

  function rod(x, y, w, h, fill) {
    var f = fill || '#fdba74';
    return '<g class="obj-rod" transform="translate(' + x + ' ' + y + ')">' +
      '<rect x="0" y="0" width="' + w + '" height="' + h + '" rx="2" fill="' + f + '" stroke="#1e293b" stroke-width="1.4"/>' +
      '<line x1="0" y1="' + (h / 2) + '" x2="' + w + '" y2="' + (h / 2) + '" stroke="#9a3412" stroke-width="0.9" opacity="0.5"/>' +
      '</g>';
  }

  function cube(x, y, sz, fill) {
    var f = fill || '#fdba74';
    return '<g class="obj-cube" transform="translate(' + x + ' ' + y + ')">' +
      '<rect x="0" y="0" width="' + sz + '" height="' + sz + '" rx="2" fill="' + f + '" stroke="#1e293b" stroke-width="1.4"/>' +
      '</g>';
  }

  /* Short label: English shows in place of the Vietnamese (EN mode only), never as a second line */
  function sw(x, y, vi, en, o) {
    return KL.svg.t(x, y, vi, en, o).replace(/<text class="en"([^>]*?) y="[^"]*" font-size="[^"]*"/, '<text class="en en-swap"$1 y="' + y + '" font-size="' + o.size + '"');
  }

  /* Draws [h, t, o] groups inside a 3-column mat (x=12..388, y=46..218) */
  function drawMatBlocks(groups, yTop, hMat) {
    var out = '<rect x="12" y="' + yTop + '" width="376" height="' + hMat + '" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' +
      '<line x1="138" y1="' + yTop + '" x2="138" y2="' + (yTop + hMat) + '" stroke="#cbd5e1" stroke-width="2"/>' +
      '<line x1="264" y1="' + yTop + '" x2="264" y2="' + (yTop + hMat) + '" stroke="#cbd5e1" stroke-width="2"/>';
    var hi = 0, ti = 0, oi = 0;
    for (var g = 0; g < groups.length; g++) {
      var h = groups[g][0], t = groups[g][1], o = groups[g][2], fill = groups[g][3];
      for (var i = 0; i < h; i++, hi++) {
        out += flat(20 + (hi % 3) * 38, yTop + 12 + Math.floor(hi / 3) * 38, 32, fill);
      }
      for (var j = 0; j < t; j++, ti++) {
        out += rod(146 + (ti % 6) * 19, yTop + 10 + Math.floor(ti / 6) * 66, 13, 58, fill);
      }
      for (var k = 0; k < o; k++, oi++) {
        out += cube(272 + (oi % 5) * 22, yTop + 12 + Math.floor(oi / 5) * 22, 16, fill);
      }
    }
    return out;
  }

  var EXAMPLES = [
    { a: 246, b: 138, swapCol: 'ones' },
    { a: 360, b: 250, swapCol: 'tens' }
  ];

  function renderBoard(st) {
    var T = KL.svg.t;
    var out = '<rect width="400" height="320" rx="14" fill="#f8fafc"/>';
    if (st.tab === 'build') {
      var ex = EXAMPLES[st.exIdx];
      var da = digits3(ex.a), db = digits3(ex.b);
      out += sw(75, 32, 'Trăm', 'Hundreds', { size: 24, weight: 800, fill: '#334155' });
      out += sw(201, 32, 'Chục', 'Tens', { size: 24, weight: 800, fill: '#334155' });
      out += sw(326, 32, 'Đơn vị', 'Ones', { size: 24, weight: 800, fill: '#334155' });

      if (st.phase === 'split') {
        out += drawMatBlocks([[da[0], da[1], da[2], '#fdba74']], 44, 88);
        out += drawMatBlocks([[db[0], db[1], db[2], '#93c5fd']], 138, 88);
        out += T(200, 282, ex.a + ' + ' + ex.b + ': bấm Gộp cột', ex.a + ' + ' + ex.b + ': tap Combine', { size: 24, weight: 800, fill: '#1e293b' });
      } else if (st.phase === 'combined') {
        out += drawMatBlocks([[da[0], da[1], da[2], '#fdba74'], [db[0], db[1], db[2], '#93c5fd']], 44, 182);
        var needTxtVi = ex.swapCol === 'ones' ? 'Đủ 10 đơn vị: bấm Đổi' : 'Đủ 10 chục: bấm Đổi';
        var needTxtEn = ex.swapCol === 'ones' ? '10+ ones: tap Swap' : '10+ tens: tap Swap';
        out += T(200, 282, needTxtVi, needTxtEn, { size: 24, weight: 800, fill: '#2563eb' });
      } else {
        var res = digits3(ex.a + ex.b);
        out += drawMatBlocks([[res[0], res[1], res[2], '#86efac']], 44, 182);
        out += T(200, 282, ex.a + ' + ' + ex.b + ' = ' + (ex.a + ex.b), ex.a + ' + ' + ex.b + ' = ' + (ex.a + ex.b), { size: 26, weight: 800, fill: '#15803d' });
      }
    } else {
      // Predict tab: 318 + 209 vs 500
      out += '<rect x="16" y="16" width="368" height="224" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2.2"/>';
      out += T(200, 68, '318 + 209', '318 + 209', { size: 36, weight: 800, fill: '#1e293b' });
      out += T(200, 126, 'So với mốc 500', 'Compare with 500', { size: 24, weight: 800, fill: '#334155' });
      if (!st.predictShown) {
        out += '<rect x="120" y="156" width="160" height="62" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2.2"/>';
        out += T(200, 198, '?', '?', { size: 36, weight: 800, fill: '#2563eb' });
        out += T(200, 282, 'Lớn hơn hay bé hơn 500?', 'More or less than 500?', { size: 24, weight: 800, fill: '#1e293b' });
      } else {
        out += '<rect x="64" y="156" width="272" height="62" rx="12" fill="#ffffff" stroke="#16a34a" stroke-width="2.6"/>';
        out += T(200, 196, '318 + 209 = 527', '318 + 209 = 527', { size: 28, weight: 800, fill: '#15803d' });
        out += T(200, 282, '527 lớn hơn 500!', '527 is more than 500!', { size: 24, weight: 800, fill: '#15803d' });
      }
    }
    return out;
  }

  function blocksWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m2-add-sub-1000',
      '.ab{display:flex;flex-direction:column;gap:.65rem}.ab svg{width:100%;height:auto;display:block}' +
      '.ab-row{display:flex;flex-wrap:wrap;gap:.45rem;justify-content:center;align-items:center}' +
      '.ab .wk-btn{min-height:56px;min-width:56px;font-size:1rem;font-weight:800;padding:.45rem .8rem}' +
      '.ab .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}');

    var st = {
      tab: 'build',
      exIdx: 0,
      phase: 'split',
      predictGuess: null,
      predictShown: false
    };

    var wrap = h('div', { 'class': 'ab' }, []);
    var msg = h('div', { 'class': 'wk-msg', 'aria-live': 'polite', 'data-role': 'ab-msg' }, []);

    function showMsg(x, shouldSpeak) {
      KL.ui.clear(msg).appendChild(bi(x));
      if (shouldSpeak && KL.speak && KL.speak.say) KL.speak.say(x);
    }

    var svg = S.create(model.W, model.H, {
      alt: { vi: 'Bảng ba cột trăm, chục, đơn vị với tấm trăm, thanh chục và khối đơn vị', en: 'Three-column place-value mat with hundreds flats, tens rods and ones cubes' }
    });
    svg.setAttribute('data-role', 'ab-board');

    function makeBtn(label, attrs, onClick) {
      var a = Object.assign({ type: 'button', 'class': 'wk-btn', onclick: onClick }, attrs || {});
      return h('button', a, [bi(label)]);
    }

    var tabBuild = makeBtn({ vi: 'Gộp và đổi', en: 'Combine & swap' }, { 'data-role': 'tab-build' }, function () {
      st.tab = 'build';
      draw();
      showMsg({ vi: 'Bấm Gộp cột để dồn khối hai số, rồi bấm Đổi khi có đủ 10 khối ở một cột.', en: 'Tap Combine to merge both numbers, then tap Swap when a column reaches 10.' }, true);
    });

    var tabPredict = makeBtn({ vi: 'Đoán trước', en: 'Predict' }, { 'data-role': 'tab-predict' }, function () {
      st.tab = 'predict';
      draw();
      showMsg({ vi: 'Con ước lượng tổng 318 cộng 209 lớn hơn hay bé hơn 500, rồi bấm Tính thử nhé.', en: 'Estimate if 318 plus 209 is more or less than 500, then tap Calculate.' }, true);
    });

    var combineBtn = makeBtn({ vi: 'Gộp cột', en: 'Combine' }, { 'data-role': 'combine' }, function () {
      var ex = EXAMPLES[st.exIdx];
      if (st.phase === 'swapped') {
        showMsg({ vi: 'Phép tính này đã đổi xong rồi. Con bấm Đổi bài hoặc Làm lại nhé.', en: 'This sum is already swapped. Tap Next sum or Reset.' }, true);
        return;
      }
      st.phase = 'combined';
      draw();
      if (ex.swapCol === 'ones') {
        showMsg({ vi: 'Đã gộp! Cột đơn vị có 14 khối, đủ 10 rồi. Con bấm Đổi để lấy 1 thanh chục nhé.', en: 'Combined! The ones column has 14 cubes. Tap Swap to trade 10 for 1 ten rod.' }, true);
      } else {
        showMsg({ vi: 'Đã gộp! Cột chục có 11 thanh, đủ 10 rồi. Con bấm Đổi để lấy 1 tấm trăm nhé.', en: 'Combined! The tens column has 11 rods. Tap Swap to trade 10 for 1 hundred flat.' }, true);
      }
    });

    var swapBtn = makeBtn({ vi: 'Đổi 10 lấy 1', en: 'Swap 10 for 1' }, { 'data-role': 'swap' }, function () {
      var ex = EXAMPLES[st.exIdx];
      if (st.phase === 'split') {
        showMsg({ vi: 'Con bấm Gộp cột trước để xem cột nào có đủ 10 khối nhé.', en: 'Tap Combine first to see which column reaches 10.' }, true);
        return;
      }
      if (st.phase === 'swapped') {
        showMsg({ vi: 'Đã đổi xong kết quả ' + (ex.a + ex.b) + '. Bấm Đổi bài để thử phép cộng khác nhé.', en: 'Already swapped to ' + (ex.a + ex.b) + '. Tap Next sum to try another.' }, true);
        return;
      }
      st.phase = 'swapped';
      draw();
      showMsg({
        vi: 'Đúng rồi! Sau khi đổi 10 lấy 1 hàng lớn hơn, kết quả là ' + (ex.a + ex.b) + '.',
        en: 'Right! After swapping 10 for 1 of the next place, the total is ' + (ex.a + ex.b) + '.'
      }, true);
      ctx.done('combine-swap');
    });

    var nextBtn = makeBtn({ vi: 'Đổi bài', en: 'Next sum' }, { 'data-role': 'next-sum' }, function () {
      st.exIdx = (st.exIdx + 1) % EXAMPLES.length;
      st.phase = 'split';
      draw();
      var ex = EXAMPLES[st.exIdx];
      showMsg({ vi: 'Phép tính mới: ' + ex.a + ' cộng ' + ex.b + '. Con bấm Gộp cột nhé.', en: 'New sum: ' + ex.a + ' plus ' + ex.b + '. Tap Combine.' }, true);
    });

    var resetBtn = makeBtn({ vi: 'Làm lại', en: 'Reset' }, { 'data-role': 'reset-build' }, function () {
      st.phase = 'split';
      draw();
      var ex = EXAMPLES[st.exIdx];
      showMsg({ vi: 'Bắt đầu lại với ' + ex.a + ' cộng ' + ex.b + '. Bấm Gộp cột trước nhé.', en: 'Starting again with ' + ex.a + ' plus ' + ex.b + '. Tap Combine first.' }, true);
    });

    var guessMoreBtn = makeBtn({ vi: 'Lớn hơn 500', en: 'More than 500' }, { 'data-role': 'guess-more' }, function () {
      st.predictGuess = 'more';
      st.predictShown = false;
      draw();
      showMsg({ vi: 'Con đoán lớn hơn 500. Bấm Tính thử để kiểm tra nhé.', en: 'You guessed more than 500. Tap Calculate to check.' }, true);
    });

    var guessLessBtn = makeBtn({ vi: 'Bé hơn 500', en: 'Less than 500' }, { 'data-role': 'guess-less' }, function () {
      st.predictGuess = 'less';
      st.predictShown = false;
      draw();
      showMsg({ vi: 'Con đoán bé hơn 500. Bấm Tính thử để kiểm tra nhé.', en: 'You guessed less than 500. Tap Calculate to check.' }, true);
    });

    var calcBtn = makeBtn({ vi: 'Tính thử', en: 'Calculate' }, { 'data-role': 'calc-predict' }, function () {
      if (!st.predictGuess) {
        showMsg({ vi: 'Con chọn một ô dự đoán trước rồi bấm Tính thử nhé.', en: 'Pick a prediction first, then tap Calculate.' }, true);
        return;
      }
      st.predictShown = true;
      draw();
      if (st.predictGuess === 'more') {
        showMsg({
          vi: 'Đúng rồi! 318 hơn 300, 209 hơn 200 nên tổng 527 chắc chắn lớn hơn 500.',
          en: 'Right! 318 is over 300 and 209 is over 200, so 527 is more than 500.'
        }, true);
      } else {
        showMsg({
          vi: 'Xem nhé: 300 cộng 200 đã bằng 500, hai số đều nhỉnh hơn thế, nên 318 cộng 209 bằng 527, lớn hơn 500.',
          en: 'Look: 300 plus 200 is already 500 and both numbers are bigger than that, so 318 plus 209 equals 527, more than 500.'
        }, true);
      }
      ctx.done('predict-est');
    });

    var tabRow = h('div', { 'class': 'ab-row' }, [tabBuild, tabPredict]);
    var buildRow = h('div', { 'class': 'ab-row' }, [combineBtn, swapBtn, nextBtn, resetBtn]);
    var predictRow = h('div', { 'class': 'ab-row' }, [guessMoreBtn, guessLessBtn, calcBtn]);

    function draw() {
      svg.innerHTML = renderBoard(st);
      svg.setAttribute('data-phase', st.phase);
      svg.setAttribute('data-predict-shown', st.predictShown ? '1' : '0');
      tabBuild.setAttribute('aria-pressed', st.tab === 'build' ? 'true' : 'false');
      tabPredict.setAttribute('aria-pressed', st.tab === 'predict' ? 'true' : 'false');
      guessMoreBtn.setAttribute('aria-pressed', st.predictGuess === 'more' ? 'true' : 'false');
      guessLessBtn.setAttribute('aria-pressed', st.predictGuess === 'less' ? 'true' : 'false');
      buildRow.hidden = st.tab !== 'build';
      predictRow.hidden = st.tab !== 'predict';
    }

    wrap.appendChild(tabRow);
    wrap.appendChild(svg);
    wrap.appendChild(buildRow);
    wrap.appendChild(predictRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    draw();
    showMsg({ vi: 'Bấm Gộp cột để dồn khối của 246 và 138, rồi bấm Đổi 10 lấy 1 nhé.', en: 'Tap Combine to merge blocks for 246 and 138, then tap Swap 10 for 1.' }, false);

    return { destroy: function () {} };
  }

  blocksWidget.model = model;
  blocksWidget.art = { flat: flat, rod: rod, cube: cube, sw: sw, drawMatBlocks: drawMatBlocks };
  KL.registerWidget('m2-add-sub-1000/blocks', blocksWidget);
})(typeof window !== 'undefined' ? window : globalThis);
