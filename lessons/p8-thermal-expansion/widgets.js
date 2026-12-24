/* [Gemini] p8-thermal-expansion/expand-lab — Mô phỏng sự nở vì nhiệt của rắn, lỏng, khí, băng kép đồng–sắt và nước ở 0–8 °C */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var INK = '#334155', RED = '#b91c1c', BLUE = '#0369a1', COPPER = '#d97706', IRON = '#475569';

  /* Rates for the picture only: they keep the real order gas > liquid > aluminum > copper > iron, not the real ratio.
     The note under the picture says so. */
  var MATERIALS = [
    { id: 'air', state: 'gas', name: { vi: 'Không khí', en: 'Air' }, rate: 1.8, color: '#0284c7' },
    { id: 'water', state: 'liquid', name: { vi: 'Chất lỏng', en: 'Liquid' }, rate: 0.9, color: '#0ea5e9' },
    { id: 'aluminum', state: 'solid', name: { vi: 'Nhôm', en: 'Aluminum' }, rate: 0.45, color: '#64748b' },
    { id: 'copper', state: 'solid', name: { vi: 'Đồng', en: 'Copper' }, rate: 0.32, color: COPPER },
    { id: 'iron', state: 'solid', name: { vi: 'Sắt', en: 'Iron' }, rate: 0.22, color: '#334155' }
  ];
  /* Slider range of each mode. The strip starts at 20 °C, where it is straight. */
  var MODES = {
    bars: { min: 0, max: 80, step: 5, start: 20, name: { vi: 'So sánh 5 chất', en: 'Compare 5 materials' } },
    bimetallic: { min: 20, max: 80, step: 5, start: 20, name: { vi: 'Băng kép', en: 'Bimetallic strip' } },
    water: { min: 0, max: 8, step: 1, start: 0, name: { vi: 'Nước 0–8 °C', en: 'Water 0–8 °C' } }
  };

  function lengthAt(materialId, tempC) {
    var m = MATERIALS.find(function (x) { return x.id === materialId; });
    if (!m) return null;
    var t = Math.max(0, Math.min(100, Number(tempC)));
    return Math.round((100 + m.rate * (t - 20)) * 100) / 100;
  }

  /* 0 -> 4 C density increases, 4 C max density, 4 -> 8 C density decreases */
  function densityTrend(tempC) {
    var t = Number(tempC);
    if (t < 0 || t > 10) return null;
    if (t < 4) return 'increase';
    if (t === 4) return 'max';
    return 'decrease';
  }

  /** The metal on the inside of the curve. */
  function bimetallicBend(tempC) {
    var t = Number(tempC);
    if (t > 20) return 'iron';
    if (t < 20) return 'copper';
    return 'straight';
  }

  function check(task, answer) {
    if (task === 'most-expand') return answer === 'air';
    if (task === 'bimetallic-heat') return answer === 'iron';
    if (task === 'water-max-density') return Number(answer) === 4;
    return false;
  }

  function tasksDone(state) {
    var out = {};
    if (state.testedHot) out['t-compare'] = true;
    if (state.testedBimetallic) out['t-bimetallic'] = true;
    if (state.foundWater4C) out['t-water4c'] = true;
    return out;
  }

  /* ---------- drawings ---------- */
  function label(x, y, vi, en, color, anchor) { return S.t(x, y, vi, en, { size: 23, weight: 800, fill: color || INK, anchor: anchor || 'middle' }); }
  function swatch(x, y, color) { return '<rect x="' + x + '" y="' + y + '" width="24" height="12" fill="' + color + '"/>'; }

  function barsPicture(t) {
    return label(200, 28, t + ' °C', t + ' °C', t >= 60 ? RED : INK) + MATERIALS.map(function (m, i) {
      var y = 48 + i * 52;
      return label(122, y + 20, m.name.vi, m.name.en, INK, 'end') +
        '<rect class="bar" x="132" y="' + y + '" width="' + lengthAt(m.id, t) + '" height="26" rx="4" fill="' + m.color + '"/>' +
        '<line class="start" x1="232" y1="' + (y - 5) + '" x2="232" y2="' + (y + 31) + '" stroke="#0f172a" stroke-width="2" stroke-dasharray="4 4"/>';
    }).join('');
  }
  /** Middle line of one metal, `side` px above (+) or below (-) the joint. The strip is an arc of 1 degree per °C above 20 °C. */
  function stripLine(t, side) {
    var x0 = 62, y0 = 74, len = 270, turn = (t - 20) * Math.PI / 180, pts = [];
    for (var i = 0; i <= 30; i++) {
      var a = turn * i / 30, r = turn ? len / turn : 0;
      var x = turn ? x0 + r * Math.sin(a) : x0 + len * i / 30, y = turn ? y0 + r * (1 - Math.cos(a)) : y0;
      pts.push((x + side * Math.sin(a)).toFixed(1) + ',' + (y - side * Math.cos(a)).toFixed(1));
    }
    return pts.join(' ');
  }
  function stripPicture(t) {
    return label(200, 28, t + ' °C', t + ' °C', t >= 60 ? RED : INK) +
      '<polyline class="copper" points="' + stripLine(t, 6) + '" fill="none" stroke="' + COPPER + '" stroke-width="12"/>' +
      '<polyline class="iron" points="' + stripLine(t, -6) + '" fill="none" stroke="' + IRON + '" stroke-width="12"/>' +
      '<rect class="clamp" x="40" y="46" width="24" height="56" rx="4" fill="#0f172a"/>' +
      swatch(20, 256, COPPER) + label(52, 270, 'Đồng nở nhiều', 'Copper: more', '#b45309', 'start') + swatch(250, 256, IRON) + label(282, 270, 'Sắt nở ít', 'Iron: less', INK, 'start');
  }
  /** Height of the density dot: real shape (almost a parabola with its top at 4 °C), stretched to be seen. */
  function dot(t) { return { x: 72 + t * 36, y: 84 + Math.pow(t - 4, 2) * 9 }; }
  function waterPicture(t, seen, found) {
    var out = label(24, 28, 'Khối lượng riêng của nước', 'Density of water', BLUE, 'start') +
      S.arrow(44, 256, 44, 64, INK, 3).replace('<path ', '<path class="axis" ') + '<line class="axis" x1="44" y1="256" x2="384" y2="256" stroke="' + INK + '" stroke-width="3"/>';
    [0, 2, 4, 6, 8].forEach(function (v) {
      out += '<line class="tick" x1="' + dot(v).x + '" y1="251" x2="' + dot(v).x + '" y2="261" stroke="' + INK + '" stroke-width="3"/>' + label(dot(v).x, 286, String(v), String(v));
    });
    if (found) {
      var c = [];
      for (var k = 0; k <= 32; k++) { var p = dot(k / 4); c.push(p.x + ',' + p.y.toFixed(1)); }
      out += '<polyline class="curve" points="' + c.join(' ') + '" fill="none" stroke="#7dd3fc" stroke-width="4"/>';
    }
    Object.keys(seen).forEach(function (v) { if (Number(v) !== t) out += '<circle class="seen" cx="' + dot(+v).x + '" cy="' + dot(+v).y + '" r="6" fill="#93c5fd"/>'; });
    return out + '<circle class="now" cx="' + dot(t).x + '" cy="' + dot(t).y + '" r="10" fill="' + (found && t === 4 ? '#dc2626' : BLUE) + '"/>' + label(214, 312, 'Nhiệt độ (°C)', 'Temperature (°C)');
  }
  function picture(s) {
    var inner = s.mode === 'bars' ? barsPicture(s.temp) : s.mode === 'bimetallic' ? stripPicture(s.temp) : waterPicture(s.temp, s.seen || {}, s.foundWater4C);
    return S.card(inner, s.mode === 'bars' ? 324 : s.mode === 'bimetallic' ? 306 : 348).replace('<svg ', '<svg class="kl-svg" ');
  }

  /* ---------- words ---------- */
  function message(s) {
    var t = s.temp;
    if (s.mode === 'bars') return t >= 60 ? {
      vi: 'Ở ' + t + ' °C: thanh nào dài ra nhiều nhất, thanh nào ít nhất? Vạch đứt là độ dài lúc 20 °C.',
      en: 'At ' + t + ' °C: which bar has grown most, and which least? The dashed line marks the length at 20 °C.'
    } : { vi: 'Vạch đứt là độ dài lúc 20 °C. Kéo nhiệt độ lên 60 °C hoặc cao hơn rồi thả tay.', en: 'The dashed line marks the length at 20 °C. Drag to 60 °C or higher, then let go.' };
    if (s.mode === 'bimetallic') {
      if (t === 20) return { vi: 'Ở 20 °C băng kép thẳng. Đoán xem khi nóng lên nó cong về phía nào, rồi kéo lên 60 °C hoặc cao hơn.', en: 'At 20 °C the strip is straight. Guess which way it bends when heated, then drag to 60 °C or higher.' };
      if (t < 60) return { vi: 'Ở ' + t + ' °C băng kép đã bắt đầu cong. Kéo nóng thêm nữa.', en: 'At ' + t + ' °C the strip has begun to bend. Make it hotter.' };
      return { vi: 'Ở ' + t + ' °C: đồng dài ra nhiều hơn nên nằm phía ngoài, băng kép cong về phía sắt.', en: 'At ' + t + ' °C: copper has grown longer, so it lies outside and the strip bends toward iron.' };
    }
    if (s.verdict === 'right') return { vi: 'Đúng! Nước đặc nhất ở 4 °C. Lạnh hơn hay nóng hơn 4 °C, nước đều kém đặc hơn.', en: 'Right! Water is densest at 4 °C. Colder or warmer than 4 °C, it is less dense.' };
    if (s.verdict === 'wrong') return { vi: 'Chưa phải ' + t + ' °C. Kéo thử thêm các nhiệt độ khác: chấm nào cao nhất?', en: 'Not ' + t + ' °C. Try more temperatures: which dot is highest?' };
    if (s.foundWater4C) return { vi: 'Nước đang ở ' + t + ' °C. Con đã tìm ra nhiệt độ nước đặc nhất.', en: 'The water is at ' + t + ' °C. You have already found where it is densest.' };
    return { vi: 'Nước đang ở ' + t + ' °C. Chấm càng cao thì nước càng đặc. Tìm được chỗ đặc nhất thì bấm nút.', en: 'The water is at ' + t + ' °C. The higher the dot, the denser the water. Press the button where it is densest.' };
  }
  var NOTES = {
    bars: { vi: 'Hình chỉ đúng thứ tự nhiều – ít, không theo tỉ lệ thật. Áp suất chất khí không đổi.', en: 'The picture shows the correct order only, not the true ratio. The gas stays at constant pressure.' },
    bimetallic: { vi: 'Vẽ phóng đại. Bàn là điện có loại công tắc tự ngắt dùng băng kép.', en: 'Exaggerated drawing. Some electric irons use a bimetallic strip as an automatic switch.' },
    water: { vi: 'Vẽ phóng đại: từ 0 °C đến 8 °C, khối lượng riêng của nước chỉ thay đổi rất ít.', en: 'Exaggerated drawing: between 0 °C and 8 °C the density of water changes only very slightly.' }
  };
  var ALTS = {
    bars: { vi: 'Năm thanh: không khí, chất lỏng, nhôm, đồng, sắt; vạch đứt chỉ độ dài lúc 20 độ C.', en: 'Five bars: air, liquid, aluminum, copper, iron; a dashed line marks the length at 20 °C.' },
    bimetallic: { vi: 'Băng kép kẹp chặt ở đầu trái: thanh đồng ở trên, thanh sắt ở dưới.', en: 'A bimetallic strip clamped at its left end: copper on top, iron below.' },
    water: { vi: 'Đồ thị khối lượng riêng của nước theo nhiệt độ từ 0 đến 8 độ C, mỗi nhiệt độ đã thử là một chấm.', en: 'A graph of the density of water from 0 to 8 °C, with one dot for each temperature tried.' }
  };

  function expandLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, reported = {};
    var state = { mode: 'bars', temp: 20, seen: {}, verdict: null, testedHot: false, testedBimetallic: false, foundWater4C: false };
    var scene = h('div', { role: 'img', 'data-role': 'scene' });
    var readout = h('p.wk-msg', { 'aria-live': 'polite' });
    var note = h('p.wk-label');

    function report() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) { if (!reported[id]) { reported[id] = true; ctx.done(id); } });
    }
    var modeBtns = Object.keys(MODES).map(function (id) {
      return h('button.wk-btn', { type: 'button', 'data-mode': id, 'aria-pressed': 'false', onclick: function () { if (state.mode !== id) open(id); } }, [bi(MODES[id].name)]);
    });
    /* One slider for all modes, built once. Heating counts when the slider is let go (change), not while it passes a value. */
    var slider = h('input', {
      type: 'range', min: '0', max: '80', step: '5', value: '20', 'data-slider': 'temp', style: 'width:100%',
      'aria-label': KL.i18n.plain({ vi: 'Nhiệt độ', en: 'Temperature' }),
      oninput: function () { move(); draw(); },
      onchange: function () {
        move();
        if (state.mode === 'bars' && state.temp >= 60) state.testedHot = true;
        if (state.mode === 'bimetallic' && state.temp >= 60) state.testedBimetallic = true;
        draw(); report();
      }
    });
    var checkBtn = h('button.wk-btn', {
      type: 'button', 'data-role': 'check-density', 'data-check-density': '1',
      onclick: function () {
        if (state.mode !== 'water') return;
        state.verdict = check('water-max-density', state.temp) ? 'right' : 'wrong';
        if (state.verdict === 'right') state.foundWater4C = true;
        draw(); report();
      }
    }, [bi({ vi: 'Nước đặc nhất ở đây', en: 'Densest here' })]);

    function move() {
      var t = Number(slider.value);
      if (t !== state.temp) state.verdict = null;
      state.temp = t;
      if (state.mode === 'water') state.seen[t] = true;
    }
    function open(id) {   // every mode starts from its own first temperature, so no result is waiting there
      var m = MODES[id];
      state.mode = id; state.temp = m.start; state.verdict = null; state.seen = id === 'water' ? { 0: true } : {};
      slider.setAttribute('max', m.max); slider.setAttribute('min', m.min); slider.setAttribute('step', m.step); slider.value = String(m.start);
      draw();
    }
    function draw() {
      scene.innerHTML = picture(state);
      scene.setAttribute('aria-label', KL.i18n.plain(ALTS[state.mode]));
      slider.setAttribute('aria-valuetext', state.temp + ' °C');
      modeBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-mode') === state.mode ? 'true' : 'false'); });
      checkBtn.setAttribute('style', state.mode === 'water' ? '' : 'display:none');
      KL.ui.clear(readout); readout.appendChild(bi(message(state)));
      KL.ui.clear(note); note.appendChild(bi(NOTES[state.mode]));
    }

    host.appendChild(scene);
    host.appendChild(h('div.wk-controls', null, [h('div.wk-seg', { role: 'group', 'aria-label': KL.i18n.plain({ vi: 'Chế độ', en: 'Mode' }) }, modeBtns)]));
    host.appendChild(h('div.wk-controls', null, [slider, checkBtn]));
    host.appendChild(readout);
    host.appendChild(note);
    open('bars');
  }

  expandLab.model = {
    MATERIALS: MATERIALS, MODES: MODES, lengthAt: lengthAt, densityTrend: densityTrend, bimetallicBend: bimetallicBend,
    check: check, tasksDone: tasksDone, picture: picture, message: message
  };

  KL.registerWidget('p8-thermal-expansion/expand-lab', expandLab);
})(typeof window === 'undefined' ? globalThis : window);
