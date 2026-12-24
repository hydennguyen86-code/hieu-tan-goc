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

  function fmtVi(n) { return String(n).replace('.', ','); }

  function buildBarSvg(test, sex, value) {
    var cfg = test === 'glucose' ? RANGES.glucose : RANGES.uricAcid;
    var b = getBounds(test, sex);
    var xOf = function (v) {
      var clamped = Math.max(cfg.scaleMin, Math.min(cfg.scaleMax, v));
      return 30 + ((clamped - cfg.scaleMin) / (cfg.scaleMax - cfg.scaleMin)) * 340;
    };
    var xMin = xOf(b.min);
    var xMax = xOf(b.max);
    var xVal = xOf(value);
    var st = status(test, value, sex);
    var pinColor = st === 'normal' ? '#15803d' : (st === 'high' ? '#dc2626' : '#d97706');
    var T = KL.svg.t;

    return '<svg viewBox="0 0 400 146" width="100%" style="max-width:440px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px">' +
      T(+xMin.toFixed(1), 24, fmtVi(b.min), String(b.min), { size: 23, weight: 700, fill: '#166534', anchor: 'middle' }) +
      T(+xMax.toFixed(1), 24, fmtVi(b.max), String(b.max), { size: 23, weight: 700, fill: '#166534', anchor: 'middle' }) +
      '<rect x="30" y="74" width="' + Math.max(4, xMin - 30).toFixed(1) + '" height="20" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
      '<rect x="' + xMin.toFixed(1) + '" y="74" width="' + Math.max(4, xMax - xMin).toFixed(1) + '" height="20" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>' +
      '<rect x="' + xMax.toFixed(1) + '" y="74" width="' + Math.max(4, 370 - xMax).toFixed(1) + '" height="20" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>' +
      '<line x1="' + xVal.toFixed(1) + '" y1="66" x2="' + xVal.toFixed(1) + '" y2="104" stroke="' + pinColor + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="' + xVal.toFixed(1) + '" cy="66" r="6" fill="' + pinColor + '"/>' +
      T(30, 132, fmtVi(cfg.scaleMin), String(cfg.scaleMin), { size: 23, fill: '#475569', anchor: 'start' }) +
      T(370, 132, fmtVi(cfg.scaleMax) + ' ' + b.unit, cfg.scaleMax + ' ' + b.unit, { size: 23, fill: '#475569', anchor: 'end' }) +
      '</svg>';
  }

  function labReader(host, ctx) {
    var h = KL.ui.h;
    var bi = KL.ui.bi;

    /* Default starts outside normal range (3.2) so 0 tasks fire on load and 5.2 (b8ho-p1) is not spoiled */
    var state = {
      test: 'glucose',
      sex: 'male',
      value: 3.2,
      sawNormalGlucose: false,
      sawHighGlucose: false,
      sawFemaleUric: false
    };
    var reported = {};
    function markDone(id) {
      if (!reported[id]) {
        reported[id] = true;
        if (ctx && ctx.done) ctx.done(id);
      }
    }

    KL.ui.addStyle('b8-homeostasis',
      '.ho8-lab .wk-seg button{min-height:44px}.ho8-row{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;margin-top:.6rem}' +
      '.ho8-lab .wk-btn{min-height:44px}.ho8-lab input[type=range]{width:100%;max-width:360px}');

    var wrap = h('div.ho8-lab');
    var stageEl = h('div', { class: 'kl-stage', 'data-role': 'stage', role: 'img', 'aria-label': 'Thang đo có vùng xanh là khoảng tham khảo và một cây kim / A scale with a green reference band and a pointer' });
    var infoEl = h('div', { class: 'wk-msg', 'aria-live': 'polite', 'data-role': 'readout' });
    var ctrlEl = h('div', { class: 'wk-controls' });

    /* Segmented control 1: test type */
    var testSeg = h('div.wk-seg', { role: 'group', 'data-role': 'test-seg', 'aria-label': 'Chọn chỉ số / Choose a test' });
    var bGlu = h('button', { type: 'button', 'data-role': 'test-glucose', 'aria-pressed': 'true', onclick: function () { setTest('glucose'); } },
      bi({ vi: 'Glucose máu lúc đói (mmol/L)', en: 'Fasting blood glucose (mmol/L)' }));
    var bUric = h('button', { type: 'button', 'data-role': 'test-uric', 'aria-pressed': 'false', onclick: function () { setTest('uricAcid'); } },
      bi({ vi: 'Uric acid máu (μmol/L)', en: 'Blood uric acid (μmol/L)' }));
    testSeg.appendChild(bGlu);
    testSeg.appendChild(bUric);

    /* Segmented control 2: sex (visible for uric acid) */
    var sexGroup = h('div.wk-group', { 'data-role': 'sex-group' });
    var sexSeg = h('div.wk-seg', { role: 'group', 'data-role': 'sex-seg', 'aria-label': 'Khoảng tham khảo của nam hay nữ / Male or female reference range' });
    var bMale = h('button', { type: 'button', 'data-role': 'sex-male', 'aria-pressed': 'true', onclick: function () { setSex('male'); } },
      bi({ vi: 'Nam (210–420 μmol/L)', en: 'Male (210–420 μmol/L)' }));
    var bFemale = h('button', { type: 'button', 'data-role': 'sex-female', 'aria-pressed': 'false', onclick: function () { setSex('female'); } },
      bi({ vi: 'Nữ (150–350 μmol/L)', en: 'Female (150–350 μmol/L)' }));
    sexSeg.appendChild(bMale);
    sexSeg.appendChild(bFemale);
    sexGroup.appendChild(bi({ vi: 'Khoảng tham khảo (theo SGK)', en: 'Reference range (from the textbook)' }, 'span', 'wk-label'));
    sexGroup.appendChild(sexSeg);

    /* Slider created ONCE and updated in place */
    var valLabel = h('div', { class: 'wk-label', 'data-role': 'val-label' });
    var slider = h('input', {
      type: 'range',
      'data-role': 'value-slider',
      'aria-label': 'Giá trị ví dụ trên thang đo / Sample value on the scale',
      min: String(RANGES.glucose.scaleMin),
      max: String(RANGES.glucose.scaleMax),
      step: String(RANGES.glucose.step),
      value: String(state.value),
      oninput: function () {
        state.value = Number(slider.value);
        updateView();
      },
      onchange: function () {
        state.value = Number(slider.value);
        updateView();
        commitReading();
      }
    });
    var readBtn = h('button.wk-btn', {
      type: 'button',
      'data-role': 'read-btn',
      onclick: function () {
        updateView();
        commitReading();
      }
    }, bi({ vi: 'Đọc vị trí kim', en: 'Read gauge' }));

    ctrlEl.appendChild(h('div.wk-group', null, [bi({ vi: 'Chọn chỉ số', en: 'Choose a test' }, 'span', 'wk-label'), testSeg]));
    ctrlEl.appendChild(sexGroup);
    ctrlEl.appendChild(h('div.ho8-row', null, [valLabel, slider, readBtn]));

    wrap.appendChild(stageEl);
    wrap.appendChild(infoEl);
    wrap.appendChild(ctrlEl);
    host.appendChild(wrap);

    function commitReading() {
      var st = status(state.test, state.value, state.sex);
      if (state.test === 'glucose' && st === 'normal') state.sawNormalGlucose = true;
      if (state.test === 'glucose' && state.value >= RANGES.glucose.diabetesFast) state.sawHighGlucose = true;
      if (state.test === 'uricAcid' && state.sex === 'female' && st !== 'normal') state.sawFemaleUric = true;
      tasksDone(state).forEach(markDone);
    }

    function setTest(t) {
      state.test = t;
      state.value = t === 'glucose' ? 3.2 : 260;
      var cfg = t === 'glucose' ? RANGES.glucose : RANGES.uricAcid;
      slider.setAttribute('min', String(cfg.scaleMin));
      slider.setAttribute('max', String(cfg.scaleMax));
      slider.setAttribute('step', String(cfg.step));
      slider.value = String(state.value);
      slider.setAttribute('value', String(state.value));
      updateView();
    }

    function setSex(s) {
      state.sex = s;
      updateView();
    }

    function updateView() {
      var cfg = state.test === 'glucose' ? RANGES.glucose : RANGES.uricAcid;
      var b = getBounds(state.test, state.sex);
      var st = status(state.test, state.value, state.sex);

      bGlu.setAttribute('aria-pressed', state.test === 'glucose' ? 'true' : 'false');
      bUric.setAttribute('aria-pressed', state.test === 'uricAcid' ? 'true' : 'false');
      bMale.setAttribute('aria-pressed', state.sex === 'male' ? 'true' : 'false');
      bFemale.setAttribute('aria-pressed', state.sex === 'female' ? 'true' : 'false');
      sexGroup.hidden = state.test !== 'uricAcid';

      KL.ui.clear(valLabel).appendChild(bi({
        vi: 'Giá trị ví dụ: ' + fmtVi(state.value) + ' ' + cfg.unit,
        en: 'Sample value: ' + state.value + ' ' + cfg.unit
      }));

      stageEl.innerHTML = buildBarSvg(state.test, state.sex, state.value);

      var glu = state.test === 'glucose', msgVi, msgEn;
      var bandVi = fmtVi(b.min) + ' – ' + fmtVi(b.max) + ' ' + b.unit + (glu ? ', đo lúc đói' : '') + ', theo SGK; mỗi phòng xét nghiệm có thể khác';
      var bandEn = b.min + ' – ' + b.max + ' ' + b.unit + (glu ? ', measured while fasting' : '') + ', from the textbook; each lab may differ';
      if (st === 'normal') {
        msgVi = 'Kim nằm trong vùng xanh (' + bandVi + '). Một con số chưa nói hết về sức khoẻ.';
        msgEn = 'The pointer is inside the green band (' + bandEn + '). One number does not tell everything about health.';
      } else if (st === 'high') {
        msgVi = 'Kim ở phía trên vùng xanh (' + bandVi + '). ' + (glu ? 'Lúc đói mà từ 7,0 mmol/L trở lên thì bác sĩ sẽ cho đo lại để biết chắc.' : 'Một lần đo chưa kết luận được bệnh, hãy đưa kết quả cho bác sĩ xem.');
        msgEn = 'The pointer is above the green band (' + bandEn + '). ' + (glu ? 'A fasting reading of 7.0 mmol/L or more means a doctor will test again to be sure.' : 'One test cannot show a disease; let a doctor look at the result.');
      } else {
        msgVi = 'Kim ở phía dưới vùng xanh (' + bandVi + '). Đây chỉ là số ví dụ; kết quả thật thì để bác sĩ đọc.';
        msgEn = 'The pointer is below the green band (' + bandEn + '). This is only a sample; let a doctor read real results.';
      }
      KL.ui.clear(infoEl).appendChild(bi({ vi: msgVi, en: msgEn }));
    }

    updateView();
    return { destroy: function () {} };
  }

  labReader.model = {
    RANGES: RANGES,
    getBounds: getBounds,
    status: status,
    tasksDone: tasksDone,
    buildBarSvg: buildBarSvg
  };

  KL.registerWidget('b8-homeostasis/lab-reader', labReader);
})(typeof window === 'undefined' ? globalThis : window);
