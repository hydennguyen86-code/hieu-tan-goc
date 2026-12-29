/* [Gemini] m2-chance widgets (grade 2, Toán 2 · Chắc chắn, có thể, không thể).
 * "m2-chance/box": two tabs (mỗi màn một việc):
 *   1. Xếp bóng (Build box): transparent box holding 0..6 balls (blue and yellow, starts at 2 blue + 2 yellow).
 *      Child adds/removes blue or yellow balls, picks 1 of 3 chance cards (Chắc chắn / Có thể / Không thể)
 *      for "getting a blue ball", then taps "Lấy thử" (Draw).
 *      - Empty box shows gentle message and cannot draw.
 *      - 'make-blue-sure': blue >= 1, yellow === 0, pick 'sure', tap Draw.
 *      - 'make-blue-never': blue === 0, yellow >= 1, pick 'never', tap Draw.
 *   2. Đoán trước (Predict): fixed transparent box with 2 blue + 3 yellow balls.
 *      Child picks a chance card (no pre-selection), then taps "Lấy thử" at least 2 times to see results
 *      -> completes 'predict-mixed'. Changing guess hides the previous draw result.
 * Pure model exposed at KL.widgets['m2-chance/box'].model:
 *   draw(box, r), judge(box, color), total(box).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var MAX_BALLS = 6;
  var LABELS = {
    sure: { vi: 'Chắc chắn', en: 'Certain' },
    maybe: { vi: 'Có thể', en: 'Possible' },
    never: { vi: 'Không thể', en: 'Impossible' }
  };

  var model = {
    W: 400,
    H: 184,
    MAX_BALLS: MAX_BALLS,
    INIT_BOX: { blue: 2, yellow: 2 },
    PREDICT_BOX: { blue: 2, yellow: 3 },
    total: function (box) {
      if (!box || typeof box !== 'object') return 0;
      var keys = Object.keys(box);
      var sum = 0;
      for (var i = 0; i < keys.length; i++) {
        var n = Math.max(0, Math.floor(Number(box[keys[i]]) || 0));
        sum += n;
      }
      return sum;
    },
    judge: function (box, color) {
      var tot = model.total(box);
      if (tot === 0) return 'never';
      var cnt = Math.max(0, Math.floor(Number(box[color]) || 0));
      if (cnt === 0) return 'never';
      if (cnt === tot) return 'sure';
      return 'maybe';
    },
    draw: function (box, r) {
      var tot = model.total(box);
      if (tot === 0) return null;
      var list = [];
      var keys = Object.keys(box);
      for (var i = 0; i < keys.length; i++) {
        var n = Math.max(0, Math.floor(Number(box[keys[i]]) || 0));
        for (var j = 0; j < n; j++) list.push(keys[i]);
      }
      var rv = Number(r);
      if (!(rv >= 0 && rv < 1)) rv = 0;
      var idx = Math.floor(rv * list.length);
      if (idx >= list.length) idx = list.length - 1;
      return list[idx];
    }
  };

  function ballSvg(cx, cy, color) {
    var fill = color === 'blue' ? '#3b82f6' : '#facc15';
    var stroke = color === 'blue' ? '#1e40af' : '#a16207';
    var shine = color === 'blue' ? '#93c5fd' : '#fef08a';
    return '<g class="obj-ball" data-color="' + color + '">' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="18" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>' +
      '<circle cx="' + (cx - 6) + '" cy="' + (cy - 6) + '" r="5" fill="' + shine + '"/>' +
      '</g>';
  }

  function renderBoxSvg(box, drawnColor) {
    var out = '<rect width="400" height="184" rx="14" fill="#f8fafc"/><g transform="translate(0 -24)">';
    // Transparent box
    out += '<rect x="34" y="42" width="236" height="148" rx="14" fill="#ffffff" fill-opacity="0.9" stroke="#64748b" stroke-width="3"/>';
    out += '<line x1="34" y1="70" x2="270" y2="70" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 4"/>';

    var balls = [];
    for (var b = 0; b < (box.blue || 0); b++) balls.push('blue');
    for (var y = 0; y < (box.yellow || 0); y++) balls.push('yellow');

    if (balls.length === 0) {
      out += KL.svg.t(152, 126, 'Hộp trống', 'Empty', { size: 24, weight: 700, fill: '#475569' });
    } else {
      var slots = [
        [78, 154], [152, 154], [226, 154],
        [78, 104], [152, 104], [226, 104]
      ];
      for (var i = 0; i < balls.length && i < slots.length; i++) {
        out += ballSvg(slots[i][0], slots[i][1], balls[i]);
      }
    }

    // Drawn result panel on the right
    out += '<rect x="288" y="42" width="96" height="148" rx="14" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>';
    out += KL.svg.t(336, 68, 'Lấy ra', 'Draw', { size: 22, weight: 800, fill: '#334155' });
    if (drawnColor) {
      out += ballSvg(336, 116, drawnColor);
      out += KL.svg.t(336, 158, drawnColor === 'blue' ? 'Xanh' : 'Vàng', drawnColor === 'blue' ? 'Blue' : 'Yellow', { size: 22, weight: 700, fill: '#1e293b' });
    } else {
      out += '<text x="336" y="134" text-anchor="middle" font-size="36" font-weight="800" fill="#64748b">?</text>';
    }
    return out + '</g>';
  }

  function boxWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m2-chance',
      '.ch{display:flex;flex-direction:column;gap:.7rem}.ch svg{width:100%;height:auto;display:block}' +
      '.ch-row{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center;align-items:center}' +
      '.ch .wk-btn{min-height:56px;min-width:56px;font-size:1rem;font-weight:800;padding:.45rem .8rem}' +
      '.ch .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}');

    var st = {
      tab: 'build',
      box: { blue: model.INIT_BOX.blue, yellow: model.INIT_BOX.yellow },
      choice: null,
      drawn: null,
      predictChoice: null,
      predictDrawn: null,
      predictDraws: 0
    };

    var wrap = h('div', { 'class': 'ch' }, []);
    var msg = h('div', { 'class': 'wk-msg', 'aria-live': 'polite', 'data-role': 'ch-msg' }, []);

    function showMsg(x, shouldSpeak) {
      KL.ui.clear(msg).appendChild(bi(x));
      if (shouldSpeak && KL.speak && KL.speak.say) KL.speak.say(x);
    }

    var svg = S.create(model.W, model.H, {
      alt: { vi: 'Hộp trong suốt chứa bóng xanh và bóng vàng để lấy thử', en: 'Clear box holding blue and yellow balls to draw from' }
    });
    svg.setAttribute('data-role', 'ch-board');

    function makeBtn(label, attrs, onClick) {
      var a = Object.assign({ type: 'button', 'class': 'wk-btn', onclick: onClick }, attrs || {});
      return h('button', a, [bi(label)]);
    }

    var tabBuild = makeBtn({ vi: 'Xếp bóng', en: 'Build box' }, { 'data-role': 'tab-build' }, function () {
      st.tab = 'build';
      draw();
      showMsg({ vi: 'Thêm hoặc bớt bóng trong hộp, chọn một thẻ rồi bấm Lấy thử.', en: 'Add or remove balls, pick a chance card, then tap Draw.' }, true);
    });

    var tabPredict = makeBtn({ vi: 'Đoán trước', en: 'Predict' }, { 'data-role': 'tab-predict' }, function () {
      st.tab = 'predict';
      draw();
      showMsg({ vi: 'Hộp có 2 bóng xanh và 3 bóng vàng. Đoán khả năng ra bóng xanh rồi lấy thử nhiều lần nhé.', en: 'The box has 2 blue and 3 yellow balls. Predict getting blue, then draw several times.' }, true);
    });

    function changeBall(color, delta) {
      var tot = model.total(st.box);
      if (delta > 0 && tot >= MAX_BALLS) {
        showMsg({ vi: 'Hộp đã đủ 6 quả bóng rồi. Con bớt bóng nếu muốn đổi màu nhé.', en: 'The box already has 6 balls. Remove one to change colours.' }, true);
        return;
      }
      if (delta < 0 && (st.box[color] || 0) <= 0) {
        showMsg({ vi: 'Trong hộp không còn quả nào màu đó.', en: 'There are no balls of that colour left to remove.' }, true);
        return;
      }
      st.box[color] = (st.box[color] || 0) + delta;
      st.drawn = null;
      draw();
      showMsg({
        vi: 'Trong hộp đang có ' + st.box.blue + ' bóng xanh và ' + st.box.yellow + ' bóng vàng.',
        en: 'The box now holds ' + st.box.blue + ' blue and ' + st.box.yellow + ' yellow balls.'
      }, true);
    }

    var addBlue = makeBtn({ vi: 'Thêm xanh', en: 'Add blue' }, { 'data-role': 'add-blue' }, function () { changeBall('blue', 1); });
    var subBlue = makeBtn({ vi: 'Bớt xanh', en: 'Take blue' }, { 'data-role': 'sub-blue' }, function () { changeBall('blue', -1); });
    var addYellow = makeBtn({ vi: 'Thêm vàng', en: 'Add yellow' }, { 'data-role': 'add-yellow' }, function () { changeBall('yellow', 1); });
    var subYellow = makeBtn({ vi: 'Bớt vàng', en: 'Take yellow' }, { 'data-role': 'sub-yellow' }, function () { changeBall('yellow', -1); });

    var choiceKeys = ['sure', 'maybe', 'never'];
    var buildChoiceBtns = choiceKeys.map(function (k) {
      return makeBtn(LABELS[k], { 'data-role': 'pick-' + k, 'data-pick': k }, function () {
        st.choice = k;
        st.drawn = null;
        draw();
        showMsg({
          vi: 'Con chọn: ' + LABELS[k].vi + ' lấy được bóng xanh. Bấm Lấy thử nhé.',
          en: 'You picked: ' + LABELS[k].en + ' to get blue. Now tap Draw.'
        }, true);
      });
    });

    var drawBuildBtn = makeBtn({ vi: 'Lấy thử', en: 'Draw' }, { 'data-role': 'draw-build' }, function () {
      if (model.total(st.box) === 0) {
        showMsg({ vi: 'Hộp đang trống nên chưa lấy được bóng. Con thêm bóng vào hộp nhé.', en: 'The box is empty, so you cannot draw. Add a ball first.' }, true);
        return;
      }
      if (!st.choice) {
        showMsg({ vi: 'Con chọn một trong ba thẻ Chắc chắn, Có thể hay Không thể trước nhé.', en: 'Pick Certain, Possible or Impossible first.' }, true);
        return;
      }
      var res = model.draw(st.box, Math.random());
      st.drawn = res;
      var actual = model.judge(st.box, 'blue');
      draw();
      var colorVi = res === 'blue' ? 'bóng xanh' : 'bóng vàng';
      var colorEn = res === 'blue' ? 'a blue ball' : 'a yellow ball';
      if (st.choice === actual) {
        showMsg({
          vi: 'Lấy ra ' + colorVi + '! Đúng rồi, với hộp này việc lấy bóng xanh là ' + LABELS[actual].vi.toLowerCase() + '.',
          en: 'Drew ' + colorEn + '! Right, with this box getting blue is ' + LABELS[actual].en.toLowerCase() + '.'
        }, true);
        if (actual === 'sure') ctx.done('make-blue-sure');
        if (actual === 'never') ctx.done('make-blue-never');
      } else {
        showMsg({
          vi: 'Lấy ra ' + colorVi + '. Nhìn lại hộp nhé: hộp có ' + st.box.blue + ' xanh và ' + st.box.yellow + ' vàng, nên là ' + LABELS[actual].vi.toLowerCase() + '.',
          en: 'Drew ' + colorEn + '. Check the box: ' + st.box.blue + ' blue and ' + st.box.yellow + ' yellow means ' + LABELS[actual].en.toLowerCase() + '.'
        }, true);
      }
    });

    var predictChoiceBtns = choiceKeys.map(function (k) {
      return makeBtn(LABELS[k], { 'data-role': 'pred-' + k, 'data-pred': k }, function () {
        st.predictChoice = k;
        st.predictDrawn = null;
        st.predictDraws = 0;
        draw();
        showMsg({
          vi: 'Con đoán: ' + LABELS[k].vi + ' lấy được bóng xanh. Bấm Lấy thử nhiều lần để xem nhé.',
          en: 'You predicted: ' + LABELS[k].en + ' to get blue. Tap Draw a few times to test.'
        }, true);
      });
    });

    var drawPredictBtn = makeBtn({ vi: 'Lấy thử', en: 'Draw' }, { 'data-role': 'draw-predict' }, function () {
      if (!st.predictChoice) {
        showMsg({ vi: 'Con chọn một thẻ dự đoán trước rồi bấm Lấy thử nhé.', en: 'Pick a prediction card first, then tap Draw.' }, true);
        return;
      }
      var res = model.draw(model.PREDICT_BOX, Math.random());
      st.predictDrawn = res;
      st.predictDraws += 1;
      draw();
      var colorVi = res === 'blue' ? 'bóng xanh' : 'bóng vàng';
      var colorEn = res === 'blue' ? 'a blue ball' : 'a yellow ball';
      if (st.predictDraws >= 2) {
        var actual = model.judge(model.PREDICT_BOX, 'blue');
        if (st.predictChoice === actual) {
          showMsg({
            vi: 'Lần ' + st.predictDraws + ' ra ' + colorVi + '. Đúng rồi, hộp có cả hai màu nên là có thể!',
            en: 'Draw ' + st.predictDraws + ': ' + colorEn + '. Right, with both colours it is possible!'
          }, true);
        } else {
          showMsg({
            vi: 'Lần ' + st.predictDraws + ' ra ' + colorVi + '. Hộp có cả xanh và vàng, nên lấy bóng xanh là có thể.',
            en: 'Draw ' + st.predictDraws + ': ' + colorEn + '. With both colours inside, getting blue is possible.'
          }, true);
        }
        ctx.done('predict-mixed');
      } else {
        showMsg({
          vi: 'Lần 1 ra ' + colorVi + '. Con bấm Lấy thử thêm lần nữa để xem nhé.',
          en: 'Draw 1 gave ' + colorEn + '. Tap Draw again to see what happens next.'
        }, true);
      }
    });

    var tabRow = h('div', { 'class': 'ch-row' }, [tabBuild, tabPredict]);
    var ballRow = h('div', { 'class': 'ch-row' }, [addBlue, subBlue, addYellow, subYellow]);
    var buildPickRow = h('div', { 'class': 'ch-row' }, buildChoiceBtns.concat([drawBuildBtn]));
    var predictRow = h('div', { 'class': 'ch-row' }, predictChoiceBtns.concat([drawPredictBtn]));

    function draw() {
      if (st.tab === 'build') {
        svg.innerHTML = renderBoxSvg(st.box, st.drawn);
        svg.setAttribute('data-blue', String(st.box.blue));
        svg.setAttribute('data-yellow', String(st.box.yellow));
        svg.setAttribute('data-drawn', st.drawn || '');
      } else {
        svg.innerHTML = renderBoxSvg(model.PREDICT_BOX, st.predictDrawn);
        svg.setAttribute('data-drawn', st.predictDrawn || '');
        svg.setAttribute('data-predict-draws', String(st.predictDraws));
      }
      tabBuild.setAttribute('aria-pressed', st.tab === 'build' ? 'true' : 'false');
      tabPredict.setAttribute('aria-pressed', st.tab === 'predict' ? 'true' : 'false');
      buildChoiceBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-pick') === st.choice ? 'true' : 'false');
      });
      predictChoiceBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-pred') === st.predictChoice ? 'true' : 'false');
      });
      ballRow.hidden = st.tab !== 'build';
      buildPickRow.hidden = st.tab !== 'build';
      predictRow.hidden = st.tab !== 'predict';
    }

    wrap.appendChild(tabRow);
    wrap.appendChild(svg);
    wrap.appendChild(ballRow);
    wrap.appendChild(buildPickRow);
    wrap.appendChild(predictRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    draw();
    // Initial visible instruction without speaking aloud
    showMsg({ vi: 'Thêm hoặc bớt bóng trong hộp, chọn một thẻ rồi bấm Lấy thử.', en: 'Add or remove balls in the box, pick a card, then tap Draw.' }, false);

    return { destroy: function () {} };
  }

  boxWidget.model = model;
  KL.registerWidget('m2-chance/box', boxWidget);
})(typeof window !== 'undefined' ? window : globalThis);
