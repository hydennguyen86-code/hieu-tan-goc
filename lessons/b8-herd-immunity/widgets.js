/* b8-herd-immunity widget: "b8-herd-immunity/herd-grid"
 * Simple epidemiological model (50 people, uniform mixing, 2% steps).
 * Neutral until a prediction is chosen. While the thumb moves (input) only the numbers and the drawing change; a task is
 * judged when the thumb is let go (change, or key-up after arrow keys) at the LOWEST level where the chain fades out.
 * Sweeping past that level, stopping above it, or standing on it before the prediction does not count.
 */
(function () {
  'use strict';

  var TOTAL_DOTS = 50; // lưới 10 × 5 (mô hình đơn giản, mỗi hình người = 2%)

  var DISEASES = {
    r2: {
      id: 'r2',
      r0: 2,
      label: { vi: 'R₀ ≈ 2 (cúm)', en: 'R₀ ≈ 2 (flu)' }
    },
    r6: {
      id: 'r6',
      r0: 6,
      label: { vi: 'R₀ ≈ 6 (bại liệt)', en: 'R₀ ≈ 6 (polio)' }
    },
    r15: {
      id: 'r15',
      r0: 15,
      label: { vi: 'R₀ ≈ 15 (sởi)', en: 'R₀ ≈ 15 (measles)' }
    }
  };

  function evaluateHerdGrid(input) {
    var d = DISEASES[input && input.disease] || DISEASES.r6;
    var rawCov = Number(input && input.coverage);
    var coverage = Number.isFinite(rawCov) ? Math.max(0, Math.min(100, Math.round(rawCov / 2) * 2)) : 70;
    var immuneRatio = coverage / 100;
    var reff = Number((d.r0 * (1 - immuneRatio)).toFixed(2));
    var stopped = reff < 1;
    var immuneDots = Math.round(TOTAL_DOTS * immuneRatio);
    var susceptibleDots = TOTAL_DOTS - immuneDots;
    var infectedDots = stopped
      ? (susceptibleDots > 0 ? 1 : 0)
      : Math.min(susceptibleDots, Math.max(2, Math.round(susceptibleDots * Math.min(1, reff / 4))));
    return {
      disease: d.id,
      r0: d.r0,
      coverage: coverage,
      reff: reff,
      stopped: stopped,
      totalDots: TOTAL_DOTS,
      immuneDots: immuneDots,
      infectedDots: infectedDots,
      susceptibleDots: susceptibleDots
    };
  }

  function fmtVi(n) { return String(n).replace('.', ','); }

  /** Lowest 2%-step level at which the chain fades out (each case infects fewer than one person). */
  function lowestStop(disease) {
    for (var c = 0; c <= 100; c += 2) if (evaluateHerdGrid({ disease: disease, coverage: c }).stopped) return c;
    return 100;
  }

  var IMMUNE = '#15803d', NOT_YET = '#f59e0b', SICK = '#dc2626', HIDDEN = '#cbd5e1';
  function man(x, y, k, fill, cls) {
    var mark = fill === IMMUNE ? '<path d="M-5,6 L-1,10 L6,1" fill="none" stroke="#ffffff" stroke-width="3"/>'
      : fill === SICK ? '<path d="M-5,3 L5,3 M0,-2 L0,8" fill="none" stroke="#ffffff" stroke-width="3"/>' : '';
    return '<g' + (cls ? ' class="' + cls + '"' : '') + ' transform="translate(' + x + ',' + y + ') scale(' + k + ')"><circle cx="0" cy="-13" r="8" fill="' + fill + '"/>'
      + '<path d="M-13,14 C-13,-4 13,-4 13,14 Z" fill="' + fill + '"/>' + mark + '</g>';
  }

  function draw(res, predicted) {
    function T(x, y, bi, fill, anchor) { return KL.svg.t(x, y, bi.vi, bi.en, { size: 23, weight: 800, fill: fill, anchor: anchor || 'middle' }); }
    var s = T(200, 30, DISEASES[res.disease].label, '#0f172a');
    for (var i = 0; i < TOTAL_DOTS; i++) {
      var fill = !predicted ? HIDDEN : i < res.immuneDots ? IMMUNE : i < res.immuneDots + res.infectedDots ? SICK : NOT_YET;
      s += man(38 + (i % 10) * 36, 82 + Math.floor(i / 10) * 32, 0.76, fill, 'person-dot');
    }
    if (!predicted) s += T(200, 252, { vi: 'Con dự đoán trước nhé', en: 'Predict first' }, '#475569');
    else {
      s += T(200, 248, res.stopped ? { vi: 'Chuỗi lây tắt dần', en: 'The chain fades out' }
        : res.reff === 1 ? { vi: 'Số ca giữ nguyên, chưa tắt', en: 'Cases stay level and do not fade' }
        : { vi: 'Chuỗi lây vẫn lan', en: 'The chain still spreads' }, res.stopped ? '#15803d' : '#b91c1c');
      s += man(16, 304, 0.7, IMMUNE) + T(28, 306, { vi: 'Miễn dịch', en: 'Immune' }, '#15803d', 'start')
        + man(155, 304, 0.7, NOT_YET) + T(168, 306, { vi: 'Chưa', en: 'Not yet' }, '#c2410c', 'start')
        + man(268, 304, 0.7, SICK) + T(281, 306, { vi: 'Mắc bệnh', en: 'Ill' }, '#b91c1c', 'start');
    }
    return KL.svg.card(s, predicted ? 342 : 290);
  }

  function mountHerdGrid(container, ctx) {
    var U = KL.ui, h = U.h;
    var state = { predicted: null, disease: 'r6', coverage: 70 };
    var reported = {}, moved = false, keyHeld = false, result = null;

    function say(el, bi) { U.clear(el); if (bi) el.appendChild(U.bi(bi)); el.hidden = !bi; }
    function button(attrs, bi, onclick) {
      attrs.type = 'button'; attrs['aria-pressed'] = 'false'; attrs.onclick = onclick;
      return h('button', attrs, U.bi(bi));
    }

    var predBtns = {
      same: button({ 'data-role': 'pred-same' }, { vi: 'Bằng nhau', en: 'The same share' }, function () { predict('same'); }),
      higher: button({ 'data-role': 'pred-higher' }, { vi: 'Bệnh lây mạnh cần nhiều hơn', en: 'The faster one needs more' }, function () { predict('higher'); }),
      lower: button({ 'data-role': 'pred-lower' }, { vi: 'Bệnh lây mạnh cần ít hơn', en: 'The faster one needs less' }, function () { predict('lower'); })
    };
    var disBtns = {};
    Object.keys(DISEASES).forEach(function (key) {
      disBtns[key] = button({ 'data-disease': key }, DISEASES[key].label, function () { state.disease = key; moved = false; result = null; render(); });
    });

    /* one slider for the whole life of the widget */
    var slider = h('input.wk-range', { type: 'range', min: '0', max: '100', step: '2', value: String(state.coverage),
      'data-role': 'cov-slider', 'aria-label': 'Tỉ lệ có miễn dịch / Immune share',
      oninput: function () { state.coverage = Number(slider.value) || 0; moved = !!state.predicted; result = null; render(); },
      onchange: function () { if (!keyHeld) release(); },
      onkeydown: function () { keyHeld = true; },                       // a held arrow key glides through many levels
      onkeyup: function () { keyHeld = false; release(); },
      onblur: function () { keyHeld = false; } });

    var picture = h('div', { 'data-role': 'picture', role: 'img', 'aria-label': '50 người trong mô hình đơn giản / 50 people in a simple model' });
    var readout = h('span.wk-value', { 'data-role': 'coverage' });
    var spread = h('span.wk-value', { 'data-role': 'spread' });
    var message = h('div.wk-msg', { 'data-role': 'message', 'aria-live': 'polite' });
    var note = h('div.muted.small', { 'data-role': 'note' });
    var compare = h('div.wk-msg', { 'data-role': 'compare' });

    [
      h('div.wk-group', null, [
        U.bi({ vi: 'Dự đoán: để chuỗi lây tắt dần, bệnh lây mạnh và bệnh lây yếu cần tỉ lệ miễn dịch thế nào?', en: 'Predict: to make the chain fade out, what immune share do a fast-spreading and a slow-spreading disease need?' }, 'div', 'wk-label'),
        h('div.wk-seg', { role: 'group', 'aria-label': 'Dự đoán / Prediction' }, [predBtns.same, predBtns.higher, predBtns.lower])
      ]),
      picture,
      h('div.wk-seg', { role: 'group', 'aria-label': 'Chọn bệnh / Choose a disease' }, Object.keys(disBtns).map(function (k) { return disBtns[k]; })),
      h('div.wk-group', null, [U.bi({ vi: 'Tỉ lệ có miễn dịch (kéo rồi thả tay)', en: 'Immune share (drag, then let go)' }, 'div', 'wk-label'), slider]),
      h('div.wk-readout', null, [readout, spread]), message, compare, note
    ].forEach(function (el) { container.appendChild(el); });

    function predict(id) { state.predicted = id; moved = false; result = null; render(); }

    /** The thumb was let go: the only place where a task can be finished. */
    function release() {
      if (!moved || !state.predicted) return;
      moved = false;
      var res = evaluateHerdGrid(state), low = lowestStop(state.disease);
      if (res.coverage === low) {
        result = { vi: 'Đúng rồi: đây là mức thấp nhất làm chuỗi lây tắt dần.', en: 'Yes: this is the lowest level that makes the chain fade out.' };
        var task = { r6: 'herd-r6', r15: 'herd-r15' }[state.disease];
        if (task && !reported[task]) { reported[task] = true; if (ctx && typeof ctx.done === 'function') ctx.done(task); }
      } else if (res.stopped) {
        result = { vi: 'Đã tắt dần, nhưng đây chưa phải mức thấp nhất. Con lùi lại từng chút xem sao.', en: 'It fades out, but this is not the lowest level yet. Move back a little at a time.' };
      } else {
        result = { vi: 'Ở mức này chuỗi lây chưa tắt. Con kéo tiếp rồi thả tay.', en: 'At this level the chain does not fade out. Drag further and let go.' };
      }
      render();
    }

    function render() {
      var res = evaluateHerdGrid(state), on = !!state.predicted;
      Object.keys(predBtns).forEach(function (k) { predBtns[k].setAttribute('aria-pressed', String(k === state.predicted)); });
      Object.keys(disBtns).forEach(function (k) { disBtns[k].setAttribute('aria-pressed', String(k === res.disease)); });
      picture.innerHTML = draw(res, on);
      say(readout, { vi: res.coverage + '% có miễn dịch', en: res.coverage + '% immune' });
      say(spread, on ? { vi: 'Mỗi ca lây cho khoảng ' + fmtVi(res.reff) + ' người', en: 'Each case infects about ' + res.reff + ' people' } : null);
      say(message, !on ? { vi: 'Con chọn một dự đoán, rồi hãy kéo thanh trượt.', en: 'Choose a prediction, then move the slider.' }
        : result || { vi: 'Kéo thanh trượt rồi thả tay để kiểm tra.', en: 'Drag the slider and let go to check.' });
      say(compare, reported['herd-r6'] && reported['herd-r15'] ? { vi: 'Con so lại với dự đoán: mức cần cho sởi và cho bại liệt có bằng nhau không?', en: 'Compare with your prediction: is the level needed for measles the same as for polio?' } : null);
      say(note, !on ? null : res.stopped && res.infectedDots ? { vi: 'Hình minh hoạ. Người màu đỏ là ca đầu tiên.', en: 'Illustration. The red person is the first case.' }
        : { vi: 'Hình minh hoạ, không phải số ca thật.', en: 'Illustration, not real case numbers.' });
    }

    render();
    return { destroy: function () {} };
  }

  KL.models = KL.models || {};
  KL.models['b8-herd-immunity/herd-grid'] = {
    TOTAL_DOTS: TOTAL_DOTS,
    DISEASES: DISEASES,
    evaluateHerdGrid: evaluateHerdGrid,
    lowestStop: lowestStop
  };
  KL.registerWidget('b8-herd-immunity/herd-grid', mountHerdGrid);
})();
