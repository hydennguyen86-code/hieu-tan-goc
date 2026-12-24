/* b8-ecological-factors/tolerance-curve: predict first, then compare with the tolerance curve of the textbook.
 * One function act() gives both the curve and the moving dot, so the dot is on the curve at every temperature.
 * A task is finished only by a right prediction. After a wrong one the result is shown and that temperature no longer
 * counts: the child must choose another temperature.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var TILAPIA = { min: 5.6, optLow: 20, opt: 30, optHigh: 35, max: 42, scaleMin: 0, scaleMax: 50 };   // 5.6, 30, 42: textbook; 20 and 35: assumed
  var BASE_Y = 238, HEIGHT = 120;

  function xOf(tempC) { return 60 + tempC * 6.4; }

  function zone(tempC, lim) {
    var L = lim || TILAPIA;
    if (tempC < L.min || tempC > L.max) return 'lethal';
    if (tempC >= L.optLow && tempC <= L.optHigh) return 'optimal';
    return 'stress';
  }

  /** How well the fish live, 0 to 1: 0 at both limits, 1 at the optimum, smooth in between. */
  function act(tempC) {
    var L = TILAPIA;
    if (tempC <= L.min || tempC >= L.max) return 0;
    var u = tempC <= L.opt ? (tempC - L.min) / (L.opt - L.min) : (L.max - tempC) / (L.max - L.opt);
    return u * u * (3 - 2 * u);
  }
  function activityLevel(tempC) { return Math.round(act(tempC) * 100); }
  function yOf(tempC) { return BASE_Y - HEIGHT * act(tempC); }
  function curvePath() {
    var d = '';
    for (var i = 0; i <= 182; i++) { var T = TILAPIA.min + i * 0.2; d += (i ? 'L' : 'M') + xOf(T).toFixed(2) + ',' + yOf(T).toFixed(2); }
    return d;
  }

  function tasksDone(state) {
    var s = state || {}, done = [];
    if (s.sawOptimal) done.push('optimal');
    if (s.sawStress) done.push('stress');
    if (s.sawLethal) done.push('lethal');
    return done;
  }

  var ZONES = {
    optimal: { vi: 'Thuận lợi', en: 'Optimal', inVi: 'nằm trong khoảng thuận lợi', inEn: 'the optimal range', color: '#15803d' },
    stress: { vi: 'Chống chịu', en: 'Stress zone', inVi: 'nằm trong khoảng chống chịu', inEn: 'the stress zone', color: '#b45309' },
    lethal: { vi: 'Ngoài giới hạn', en: 'Beyond limits', inVi: 'nằm ngoài giới hạn', inEn: 'beyond the limits', color: '#b91c1c' }
  };

  function draw(temp, revealed) {
    var K = '#334155', x = xOf(temp), s = '';
    function T(px, y, vi, en, fill, anchor, size) { return KL.svg.t(px, y, vi, en, { size: size || 23, weight: 800, fill: fill, anchor: anchor || 'middle' }); }
    function band(a, b, fill) { return '<rect x="' + xOf(a).toFixed(2) + '" y="118" width="' + (xOf(b) - xOf(a)).toFixed(2) + '" height="120" fill="' + fill + '"/>'; }
    function line(x1, y1, x2, y2, stroke, w, extra) { return '<line x1="' + x1.toFixed(2) + '" y1="' + y1 + '" x2="' + x2.toFixed(2) + '" y2="' + y2 + '" stroke="' + stroke + '" stroke-width="' + w + '"' + (extra || '') + '/>'; }
    if (revealed) {
      s += band(0, TILAPIA.min, '#fee2e2') + band(TILAPIA.min, TILAPIA.optLow, '#fef3c7') + band(TILAPIA.optLow, TILAPIA.optHigh, '#dcfce7') +
        band(TILAPIA.optHigh, TILAPIA.max, '#fef3c7') + band(TILAPIA.max, 50, '#fee2e2');
    }
    s += line(60, 238, 392, 238, K, 3) + line(60, 238, 60, 62, K, 3) + '<path d="M54,72L60,60L66,72" fill="none" stroke="' + K + '" stroke-width="3"/>';
    [0, 10, 20, 30, 40, 50].forEach(function (t) { s += line(xOf(t), 238, xOf(t), 244, K, 2) + T(xOf(t), 266, String(t), String(t), K, 'middle', 21); });
    s += T(24, 28, 'Mức sống khoẻ của cá', 'How well the fish live', K, 'start') + T(226, 294, 'Nhiệt độ nước (°C)', 'Water temperature (°C)', K);
    if (revealed) {
      [['min', '#b91c1c'], ['opt', '#15803d'], ['max', '#b91c1c']].forEach(function (m) { s += line(xOf(TILAPIA[m[0]]), 118, xOf(TILAPIA[m[0]]), 238, m[1], 2, ' stroke-dasharray="5 5"'); });
      s += '<path d="' + curvePath() + '" fill="none" stroke="#1d4ed8" stroke-width="4" data-role="curve"/>' +
        line(x, 238, x, 118, '#7c3aed', 2) +
        T(xOf(TILAPIA.min) + 4, 80, '5,6', '5.6', '#b91c1c') + T(xOf(TILAPIA.opt) - 10, 80, 'Cực thuận', 'Optimum', '#15803d') + T(xOf(TILAPIA.max), 80, '42', '42', '#b91c1c') +
        '<circle cx="' + x.toFixed(2) + '" cy="' + yOf(temp).toFixed(2) + '" r="8" fill="' + ZONES[zone(temp)].color + '" stroke="#ffffff" stroke-width="2.5" data-role="dot"/>';
    } else {
      s += line(x, 238, x, 118, '#7c3aed', 3) + '<circle cx="' + x.toFixed(2) + '" cy="238" r="7" fill="#7c3aed"/>' + T(temp <= 25 ? 300 : 140, 190, '?', '?', '#7c3aed', 'middle', 44);
    }
    return KL.svg.card(s, 332);
  }

  /** What the textbook curve says at this temperature. True for every whole degree from 0 to 50. */
  function facts(temp) {
    var z = zone(temp);
    if (z === 'optimal') {
      return temp === TILAPIA.opt ? { vi: 'Đây là điểm cực thuận theo SGK: cá sống khoẻ nhất.', en: 'This is the optimum in the textbook: the fish live best.' }
        : { vi: 'Cá sống khoẻ và lớn tốt, tốt nhất là ở 30 °C.', en: 'The fish live well and grow well, best of all at 30 °C.' };
    }
    if (temp === TILAPIA.max) return { vi: 'Đây đúng là giới hạn trên theo SGK: cá rất yếu, nóng thêm là vượt sức chịu đựng.', en: 'This is exactly the upper limit in the textbook: the fish are very weak, and any more heat is too much.' };
    if (z === 'stress') {
      return temp < TILAPIA.opt ? { vi: 'Nước lạnh làm cá yếu đi và lớn chậm. Càng lạnh, cá càng dễ gặp nguy.', en: 'Cool water weakens the fish and slows their growth. The colder it is, the greater the danger.' }
        : { vi: 'Nước nóng làm cá yếu đi và lớn chậm. Càng nóng, cá càng dễ gặp nguy.', en: 'Hot water weakens the fish and slows their growth. The hotter it is, the greater the danger.' };
    }
    return temp < TILAPIA.min ? { vi: 'Lạnh hơn giới hạn dưới 5,6 °C (theo SGK). Lạnh kéo dài thì cá chết.', en: 'Colder than the lower limit of 5.6 °C (textbook). If this lasts, the fish die.' }
      : { vi: 'Nóng hơn giới hạn trên 42 °C (theo SGK). Nóng kéo dài thì cá chết.', en: 'Hotter than the upper limit of 42 °C (textbook). If this lasts, the fish die.' };
  }

  function toleranceCurve(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var state = { temp: 25, guess: null, revealed: false, correct: false, sawOptimal: false, sawStress: false, sawLethal: false };
    var reported = {}, shown = {}, nudge = null;   // shown[T]: the answer at T was seen after a wrong prediction, so T no longer counts

    var tempLabel = h('div.wk-label', { 'data-role': 'temp' });
    var slider = h('input.wk-range', {
      type: 'range', min: '0', max: '50', step: '1', value: String(state.temp), 'data-role': 'temp-slider', 'aria-label': 'Nhiệt độ nước (°C) / Water temperature (°C)',
      oninput: function () {
        var t = Number(slider.value);
        if (t === state.temp) return;
        state.temp = t; state.guess = null; state.revealed = false; state.correct = false; nudge = null;
        render();
      }
    });
    var picture = h('div', { 'data-role': 'picture', role: 'img' });
    var guessBtns = {};
    Object.keys(ZONES).forEach(function (id) {
      guessBtns[id] = h('button', { type: 'button', 'data-zone': id, 'aria-pressed': 'false', onclick: function () {
        if (locked()) { nudge = 'move'; render(); return; }
        state.guess = id; nudge = null; render();
      } }, bi({ vi: ZONES[id].vi, en: ZONES[id].en }));
    });
    var checkBtn = h('button.wk-btn', { type: 'button', 'data-action': 'check', onclick: check }, bi({ vi: 'Kiểm tra dự đoán', en: 'Check prediction' }));
    var message = h('div.wk-msg', { 'data-role': 'message', 'aria-live': 'polite' });

    [
      h('div.wk-group', null, [tempLabel, slider,
        bi({ vi: 'Trong trò này, giả sử khoảng thuận lợi là 20–35 °C.', en: 'In this game, assume the optimal range is 20–35 °C.' }, 'div', 'muted small')]),
      picture,
      h('div.wk-group', null, [
        bi({ vi: 'Con đoán: ở nhiệt độ này, cá rô phi ở khoảng nào?', en: 'Predict: which zone are the tilapia in at this temperature?' }, 'div', 'wk-label'),
        h('div.wk-seg', { role: 'group', 'aria-label': 'Dự đoán / Prediction' }, Object.keys(guessBtns).map(function (k) { return guessBtns[k]; }))
      ]),
      h('div.wk-controls', null, [checkBtn]), message,
      bi({ vi: 'Số theo SGK, chỉ để học về giới hạn. Cá nuôi thật cần nước ấm hơn mức giới hạn dưới nhiều.', en: 'Textbook numbers, only for learning about limits. Real farmed fish need water much warmer than the lower limit.' }, 'div', 'muted small')
    ].forEach(function (el) { host.appendChild(el); });

    function locked() { return state.revealed || !!shown[state.temp]; }

    function check() {
      if (locked()) { nudge = 'move'; render(); return; }
      if (!state.guess) { nudge = 'guess'; render(); return; }
      var actual = zone(state.temp);
      nudge = null; state.revealed = true; state.correct = state.guess === actual;
      if (!state.correct) shown[state.temp] = true;
      else {
        state[{ optimal: 'sawOptimal', stress: 'sawStress', lethal: 'sawLethal' }[actual]] = true;
        tasksDone(state).forEach(function (id) { if (!reported[id]) { reported[id] = true; if (ctx && ctx.done) ctx.done(id); } });
      }
      render();
    }

    function say(el, text) { KL.ui.clear(el); el.appendChild(bi(text)); }

    function words() {
      var t = state.temp, z = ZONES[zone(t)], f = facts(t);
      if (state.revealed) {
        var g = ZONES[state.guess];
        return state.correct
          ? { vi: 'Đúng như con đoán: ' + t + ' °C ' + z.inVi + '. ' + f.vi + ' Kéo sang nhiệt độ khác để thử tiếp.', en: 'As you predicted: ' + t + ' °C is ' + (z === ZONES.lethal ? '' : 'in ') + z.inEn + '. ' + f.en + ' Move to another temperature to go on.' }
          : { vi: 'Khác dự đoán: con đoán "' + g.vi + '", còn ' + t + ' °C ' + z.inVi + '. ' + f.vi + ' Con kéo sang nhiệt độ khác rồi đoán lại.', en: 'Not as predicted: you chose "' + g.en + '", but ' + t + ' °C is ' + (z === ZONES.lethal ? '' : 'in ') + z.inEn + '. ' + f.en + ' Move to another temperature and predict again.' };
      }
      if (shown[t]) return { vi: 'Con đã xem kết quả ở ' + t + ' °C rồi. Hãy chọn một nhiệt độ khác.', en: 'You have already seen the result at ' + t + ' °C. Choose another temperature.' };
      if (nudge === 'guess' || !state.guess) return { vi: 'Con chọn một dự đoán trước, rồi bấm Kiểm tra dự đoán.', en: 'Choose a prediction first, then press Check prediction.' };
      return { vi: 'Con đoán "' + ZONES[state.guess].vi + '". Bấm Kiểm tra dự đoán để xem đường cong.', en: 'You predict "' + ZONES[state.guess].en + '". Press Check prediction to see the curve.' };
    }

    function render() {
      say(tempLabel, { vi: 'Nhiệt độ nước: ' + state.temp + ' °C', en: 'Water temperature: ' + state.temp + ' °C' });
      Object.keys(guessBtns).forEach(function (k) { guessBtns[k].setAttribute('aria-pressed', String(state.guess === k)); });
      picture.innerHTML = draw(state.temp, state.revealed);
      picture.setAttribute('aria-label', state.revealed ? 'Đường cong giới hạn của cá, chấm ở ' + state.temp + ' °C / Tolerance curve of the fish, dot at ' + state.temp + ' °C'
        : 'Trục nhiệt độ, vạch ở ' + state.temp + ' °C, chưa có đường cong / Temperature axis, mark at ' + state.temp + ' °C, no curve yet');
      var w = words();
      if (nudge === 'move' && state.revealed) w = { vi: 'Kéo sang nhiệt độ khác trước đã nhé. ' + w.vi, en: 'Move to another temperature first. ' + w.en };
      say(message, w);
    }

    render();
  }

  toleranceCurve.model = { TILAPIA: TILAPIA, xOf: xOf, yOf: yOf, act: act, zone: zone, activityLevel: activityLevel, curvePath: curvePath, facts: facts, tasksDone: tasksDone };

  KL.registerWidget('b8-ecological-factors/tolerance-curve', toleranceCurve);
})(typeof window === 'undefined' ? globalThis : window);
