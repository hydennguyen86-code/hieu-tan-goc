(function (root) {
  'use strict';
  var KL = root.KL;

  var RANGES = {
    glucose: {
      min: 3.9,
      max: 6.4,
      diabetesFast: 7.0,
      scaleMin: 2.0,
      scaleMax: 10.0,
      step: 0.1,
      unit: 'mmol/L'
    },
    uricAcid: {
      male: { min: 210, max: 420 },
      female: { min: 150, max: 350 },
      scaleMin: 80,
      scaleMax: 520,
      step: 10,
      unit: 'μmol/L'
    }
  };

  function getBounds(test, sex) {
    if (test === 'glucose') {
      return { min: RANGES.glucose.min, max: RANGES.glucose.max, unit: RANGES.glucose.unit };
    }
    var s = sex === 'female' ? 'female' : 'male';
    return { min: RANGES.uricAcid[s].min, max: RANGES.uricAcid[s].max, unit: RANGES.uricAcid.unit };
  }

  function status(test, value, sex) {
    var b = getBounds(test, sex);
    if (value < b.min) return 'low';
    if (value > b.max) return 'high';
    return 'normal';
  }

  function tasksDone(state) {
    var s = state || {};
    var done = [];
    if (s.sawNormalGlucose) done.push('normal-glucose');
    if (s.sawHighGlucose) done.push('high-glucose');
    if (s.sawFemaleUric) done.push('female-uric');
    return done;
  }

  function labReader(host, ctx) {
    var h = KL.ui.h;
    var bi = KL.ui.bi;

    var state = {
      test: 'glucose',
      sex: 'male',
      value: 5.2,
      sawNormalGlucose: true,
      sawHighGlucose: false,
      sawFemaleUric: false
    };

    var stageEl = h('div', { className: 'kl-stage' });
    var infoEl = h('div', { className: 'kl-readout' });
    var ctrlEl = h('div', { className: 'kl-controls' });
    host.appendChild(stageEl);
    host.appendChild(infoEl);
    host.appendChild(ctrlEl);

    function recordFlags() {
      var st = status(state.test, state.value, state.sex);
      if (state.test === 'glucose' && st === 'normal') state.sawNormalGlucose = true;
      if (state.test === 'glucose' && state.value > RANGES.glucose.diabetesFast) state.sawHighGlucose = true;
      if (state.test === 'uricAcid' && state.sex === 'female' && st !== 'normal') state.sawFemaleUric = true;
      tasksDone(state).forEach(function (id) {
        if (ctx && ctx.done) ctx.done(id);
      });
    }

    function drawBar() {
      var cfg = state.test === 'glucose' ? RANGES.glucose : RANGES.uricAcid;
      var b = getBounds(state.test, state.sex);
      var xOf = function (v) {
        var clamped = Math.max(cfg.scaleMin, Math.min(cfg.scaleMax, v));
        return 30 + ((clamped - cfg.scaleMin) / (cfg.scaleMax - cfg.scaleMin)) * 320;
      };
      var xMin = xOf(b.min);
      var xMax = xOf(b.max);
      var xVal = xOf(state.value);
      var st = status(state.test, state.value, state.sex);
      var pinColor = st === 'normal' ? '#15803d' : (st === 'high' ? '#dc2626' : '#d97706');

      stageEl.innerHTML = '<svg viewBox="0 0 380 100" width="100%" style="max-width:420px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px">' +
        '<text x="' + xMin.toFixed(1) + '" y="22" font-size="17" font-weight="700" fill="#166534" text-anchor="middle">' + b.min + '</text>' +
        '<text x="' + xMax.toFixed(1) + '" y="22" font-size="17" font-weight="700" fill="#166534" text-anchor="middle">' + b.max + '</text>' +
        '<rect x="30" y="38" width="' + (xMin - 30).toFixed(1) + '" height="18" rx="3" fill="#fef3c7" stroke="#d97706" />' +
        '<rect x="' + xMin.toFixed(1) + '" y="38" width="' + (xMax - xMin).toFixed(1) + '" height="18" fill="#dcfce7" stroke="#15803d" />' +
        '<rect x="' + xMax.toFixed(1) + '" y="38" width="' + (350 - xMax).toFixed(1) + '" height="18" rx="3" fill="#fee2e2" stroke="#dc2626" />' +
        '<line x1="' + xVal.toFixed(1) + '" y1="28" x2="' + xVal.toFixed(1) + '" y2="64" stroke="' + pinColor + '" stroke-width="3" />' +
        '<circle cx="' + xVal.toFixed(1) + '" cy="28" r="5" fill="' + pinColor + '" />' +
        '<text x="30" y="88" font-size="17" fill="#475569">' + cfg.scaleMin + '</text>' +
        '<text x="350" y="88" font-size="17" fill="#475569" text-anchor="end">' + cfg.scaleMax + ' ' + b.unit + '</text>' +
        '</svg>';
    }

    function render() {
      drawBar();
      KL.ui.clear(infoEl);
      KL.ui.clear(ctrlEl);

      var b = getBounds(state.test, state.sex);
      var st = status(state.test, state.value, state.sex);
      var msgVi = '';
      var msgEn = '';
      if (st === 'normal') {
        msgVi = 'Trong khoảng bình thường (' + b.min + ' – ' + b.max + ' ' + b.unit + '). Số liệu ví dụ học tập; kết quả thật cần bác sĩ tư vấn.';
        msgEn = 'Within normal range (' + b.min + ' – ' + b.max + ' ' + b.unit + '). Educational example only; a doctor interprets real lab tests.';
      } else if (st === 'high') {
        msgVi = state.test === 'glucose'
          ? 'Cao hơn khoảng bình thường (' + b.min + ' – ' + b.max + ' ' + b.unit + '). Nhịn ăn 8 giờ mà > 7 mmol/L kéo dài có nguy cơ tiểu đường — cần gặp bác sĩ, không tự dùng thuốc.'
          : 'Cao hơn khoảng bình thường (' + b.min + ' – ' + b.max + ' ' + b.unit + '). Tăng kéo dài tăng nguy cơ viêm khớp, gout, suy thận — cần gặp bác sĩ.';
        msgEn = state.test === 'glucose'
          ? 'Above normal (' + b.min + ' – ' + b.max + ' ' + b.unit + '). Persistent fasting > 7 mmol/L signals diabetes risk — see a doctor; do not self-medicate.'
          : 'Above normal (' + b.min + ' – ' + b.max + ' ' + b.unit + '). Persistent high uric acid raises gout or kidney risk — see a doctor.';
      } else {
        msgVi = 'Thấp hơn khoảng bình thường (' + b.min + ' – ' + b.max + ' ' + b.unit + '). Khi bất thường kéo dài cần gặp bác sĩ kiểm tra.';
        msgEn = 'Below normal (' + b.min + ' – ' + b.max + ' ' + b.unit + '). Persistent low results should be reviewed by a doctor.';
      }
      infoEl.appendChild(bi({ vi: msgVi, en: msgEn }));

      var row1 = h('div', { className: 'kl-row' });
      [
        { id: 'glucose', vi: 'Glucose máu (mmol/L)', en: 'Blood glucose (mmol/L)', def: 5.2 },
        { id: 'uricAcid', vi: 'Uric acid máu (μmol/L)', en: 'Blood uric acid (μmol/L)', def: 300 }
      ].forEach(function (item) {
        var btn = h('button', { type: 'button', className: 'kl-btn' + (state.test === item.id ? ' is-active' : '') });
        btn.appendChild(bi({ vi: item.vi, en: item.en }));
        btn.addEventListener('click', function () {
          state.test = item.id;
          state.value = item.def;
          recordFlags();
          render();
        });
        row1.appendChild(btn);
      });
      ctrlEl.appendChild(row1);

      if (state.test === 'uricAcid') {
        var row2 = h('div', { className: 'kl-row' });
        [
          { id: 'male', vi: 'Nam (210 – 420 μmol/L)', en: 'Male (210 – 420 μmol/L)' },
          { id: 'female', vi: 'Nữ (150 – 350 μmol/L)', en: 'Female (150 – 350 μmol/L)' }
        ].forEach(function (s) {
          var btn = h('button', { type: 'button', className: 'kl-btn' + (state.sex === s.id ? ' is-active' : '') });
          btn.appendChild(bi({ vi: s.vi, en: s.en }));
          btn.addEventListener('click', function () {
            state.sex = s.id;
            recordFlags();
            render();
          });
          row2.appendChild(btn);
        });
        ctrlEl.appendChild(row2);
      }

      var cfg = state.test === 'glucose' ? RANGES.glucose : RANGES.uricAcid;
      var row3 = h('div', { className: 'kl-row' });
      row3.appendChild(bi({
        vi: 'Giá trị ví dụ: ' + state.value + ' ' + cfg.unit,
        en: 'Sample value: ' + state.value + ' ' + cfg.unit
      }));
      var input = h('input', {
        type: 'range',
        min: String(cfg.scaleMin),
        max: String(cfg.scaleMax),
        step: String(cfg.step),
        value: String(state.value),
        style: 'width:100%;max-width:360px'
      });
      input.addEventListener('input', function () {
        state.value = Number(input.value);
        recordFlags();
        render();
      });
      row3.appendChild(input);
      ctrlEl.appendChild(row3);
    }

    recordFlags();
    render();
  }

  labReader.model = {
    RANGES: RANGES,
    getBounds: getBounds,
    status: status,
    tasksDone: tasksDone
  };

  KL.registerWidget('b8-homeostasis/lab-reader', labReader);
})(typeof window === 'undefined' ? globalThis : window);
