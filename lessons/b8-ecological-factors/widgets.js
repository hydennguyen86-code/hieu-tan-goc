(function (root) {
  'use strict';
  var KL = root.KL;

  var TILAPIA = {
    min: 5.6,
    optLow: 20,
    opt: 30,
    optHigh: 35,
    max: 42,
    scaleMin: 0,
    scaleMax: 50
  };

  function xOf(tempC) {
    return 40 + tempC * 6.4;
  }

  function zone(tempC, lim) {
    var L = lim || TILAPIA;
    if (tempC < L.min || tempC > L.max) return 'lethal';
    if (tempC >= L.optLow && tempC <= L.optHigh) return 'optimal';
    return 'stress';
  }

  function activityLevel(tempC, lim) {
    var L = lim || TILAPIA;
    if (tempC < L.min || tempC > L.max) return 0;
    if (tempC <= L.opt) {
      return Math.round(((tempC - L.min) / (L.opt - L.min)) * 100);
    }
    return Math.round(((L.max - tempC) / (L.max - L.opt)) * 100);
  }

  function tasksDone(state) {
    var s = state || {};
    var done = [];
    if (s.sawOptimal) done.push('optimal');
    if (s.sawStress) done.push('stress');
    if (s.sawLethal) done.push('lethal');
    return done;
  }

  function toleranceCurve(host, ctx) {
    var h = KL.ui.h;
    var bi = KL.ui.bi;

    var state = {
      temp: 30,
      sawOptimal: true,
      sawStress: false,
      sawLethal: false
    };

    var stageEl = h('div', { className: 'kl-stage' });
    var infoEl = h('div', { className: 'kl-readout' });
    var ctrlEl = h('div', { className: 'kl-controls' });
    host.appendChild(stageEl);
    host.appendChild(infoEl);
    host.appendChild(ctrlEl);

    function updateFlags() {
      var z = zone(state.temp);
      if (z === 'optimal') state.sawOptimal = true;
      if (z === 'stress') state.sawStress = true;
      if (z === 'lethal') state.sawLethal = true;
      tasksDone(state).forEach(function (id) {
        if (ctx && ctx.done) ctx.done(id);
      });
    }

    function drawGraph() {
      var xMin = xOf(TILAPIA.min);
      var xOptLow = xOf(TILAPIA.optLow);
      var xOpt = xOf(TILAPIA.opt);
      var xOptHigh = xOf(TILAPIA.optHigh);
      var xMax = xOf(TILAPIA.max);
      var xCur = xOf(state.temp);
      var act = activityLevel(state.temp);
      var yCur = 140 - (act / 100) * 90;
      var z = zone(state.temp);
      var pinColor = z === 'optimal' ? '#15803d' : (z === 'stress' ? '#d97706' : '#dc2626');

      var ticks = [0, 10, 20, 30, 40, 50].map(function (t) {
        var x = xOf(t);
        return '<line x1="' + x + '" y1="140" x2="' + x + '" y2="146" stroke="#475569" stroke-width="1.4" />' +
          '<text x="' + x + '" y="168" font-size="18" fill="#334155" text-anchor="middle">' + (t === 50 ? '50°C' : t + '°') + '</text>';
      }).join('');

      stageEl.innerHTML = '<svg viewBox="0 0 400 182" width="100%" style="max-width:460px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px">' +
        '<rect x="40" y="34" width="' + (xMin - 40).toFixed(1) + '" height="106" fill="#fee2e2" opacity="0.7" />' +
        '<rect x="' + xMin.toFixed(1) + '" y="34" width="' + (xOptLow - xMin).toFixed(1) + '" height="106" fill="#fef3c7" opacity="0.7" />' +
        '<rect x="' + xOptLow.toFixed(1) + '" y="34" width="' + (xOptHigh - xOptLow).toFixed(1) + '" height="106" fill="#dcfce7" opacity="0.8" />' +
        '<rect x="' + xOptHigh.toFixed(1) + '" y="34" width="' + (xMax - xOptHigh).toFixed(1) + '" height="106" fill="#fef3c7" opacity="0.7" />' +
        '<rect x="' + xMax.toFixed(1) + '" y="34" width="' + (360 - xMax).toFixed(1) + '" height="106" fill="#fee2e2" opacity="0.7" />' +
        '<line x1="40" y1="30" x2="40" y2="140" stroke="#334155" stroke-width="1.5" />' +
        '<line x1="40" y1="140" x2="365" y2="140" stroke="#334155" stroke-width="1.5" />' +
        '<path d="M ' + xMin.toFixed(1) + ' 140 Q ' + xOptLow.toFixed(1) + ' 62 ' + xOpt.toFixed(1) + ' 50 Q ' + xOptHigh.toFixed(1) + ' 62 ' + xMax.toFixed(1) + ' 140" fill="none" stroke="#1d4ed8" stroke-width="2.6" />' +
        '<line x1="' + xMin.toFixed(1) + '" y1="34" x2="' + xMin.toFixed(1) + '" y2="140" stroke="#dc2626" stroke-dasharray="3 2" />' +
        '<line x1="' + xOpt.toFixed(1) + '" y1="34" x2="' + xOpt.toFixed(1) + '" y2="140" stroke="#15803d" stroke-dasharray="3 2" />' +
        '<line x1="' + xMax.toFixed(1) + '" y1="34" x2="' + xMax.toFixed(1) + '" y2="140" stroke="#dc2626" stroke-dasharray="3 2" />' +
        '<text x="' + xMin.toFixed(1) + '" y="24" font-size="18" font-weight="700" fill="#b91c1c" text-anchor="middle">5.6°C</text>' +
        '<text x="' + xOpt.toFixed(1) + '" y="24" font-size="18" font-weight="700" fill="#15803d" text-anchor="middle">30°C</text>' +
        '<text x="' + xMax.toFixed(1) + '" y="24" font-size="18" font-weight="700" fill="#b91c1c" text-anchor="middle">42°C</text>' +
        '<line x1="' + xCur.toFixed(1) + '" y1="34" x2="' + xCur.toFixed(1) + '" y2="140" stroke="' + pinColor + '" stroke-width="2" />' +
        '<circle cx="' + xCur.toFixed(1) + '" cy="' + yCur.toFixed(1) + '" r="5.5" fill="' + pinColor + '" stroke="#ffffff" stroke-width="1.8" />' +
        ticks + '</svg>';
    }

    function render() {
      drawGraph();
      KL.ui.clear(infoEl);
      KL.ui.clear(ctrlEl);

      var z = zone(state.temp);
      var vi = '';
      var en = '';
      if (z === 'optimal') {
        vi = 'Khoảng thuận lợi (quanh cực thuận 30 °C; mốc 20 – 35 °C chỉ để minh hoạ): cá rô phi ăn khoẻ và sinh trưởng tốt nhất.';
        en = 'Favourable zone (around the 30 °C optimum; 20 – 35 °C is illustrative): tilapia feed actively and grow best.';
      } else if (z === 'stress') {
        vi = 'Khoảng chống chịu (trong 5,6 – 42 °C nhưng ngoài khoảng thuận lợi): cá vẫn sống nhưng sinh trưởng giảm, chưa chết ngay.';
        en = 'Stress zone (within 5.6 – 42 °C but outside optimal): tilapia survive with reduced growth, not instant death.';
      } else {
        vi = 'Ngoài giới hạn sinh thái (< 5,6 °C hoặc > 42 °C): vượt điểm gây chết, cá rô phi không thể tồn tại.';
        en = 'Beyond tolerance limits (< 5.6 °C or > 42 °C): past lethal points; tilapia cannot survive.';
      }
      infoEl.appendChild(bi({ vi: vi, en: en }));

      var row = h('div', { className: 'kl-row' });
      row.appendChild(bi({
        vi: 'Nhiệt độ nước ao: ' + state.temp + ' °C',
        en: 'Pond temperature: ' + state.temp + ' °C'
      }));
      var slider = h('input', {
        type: 'range',
        min: '0',
        max: '50',
        step: '1',
        value: String(state.temp),
        style: 'width:100%;max-width:360px'
      });
      slider.addEventListener('input', function () {
        state.temp = Number(slider.value);
        updateFlags();
        render();
      });
      row.appendChild(slider);
      ctrlEl.appendChild(row);
    }

    updateFlags();
    render();
  }

  toleranceCurve.model = {
    TILAPIA: TILAPIA,
    xOf: xOf,
    zone: zone,
    activityLevel: activityLevel,
    tasksDone: tasksDone
  };

  KL.registerWidget('b8-ecological-factors/tolerance-curve', toleranceCurve);
})(typeof window === 'undefined' ? globalThis : window);
