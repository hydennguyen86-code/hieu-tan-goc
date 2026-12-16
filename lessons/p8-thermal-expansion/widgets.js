/* [Gemini] p8-thermal-expansion/expand-lab — Mô phỏng sự nở vì nhiệt của rắn, lỏng, khí, băng kép đồng–sắt và nước ở 0–8 °C */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* Illustrative linear rates (magnified for visual clarity) preserving exact SGK Table 29.1 order:
     air (183) > liquid (58) > aluminum (3.45) > copper (2.55) > iron (1.80) per 1000 cm3 / +50 C */
  var MATERIALS = [
    { id: 'air', state: 'gas', name: { vi: 'Không khí', en: 'Air' }, rate: 1.8, color: '#0284c7' },
    { id: 'water', state: 'liquid', name: { vi: 'Chất lỏng', en: 'Liquid' }, rate: 0.9, color: '#0ea5e9' },
    { id: 'aluminum', state: 'solid', name: { vi: 'Nhôm', en: 'Aluminum' }, rate: 0.45, color: '#64748b' },
    { id: 'copper', state: 'solid', name: { vi: 'Đồng', en: 'Copper' }, rate: 0.32, color: '#d97706' },
    { id: 'iron', state: 'solid', name: { vi: 'Sắt', en: 'Iron' }, rate: 0.22, color: '#334155' }
  ];

  function lengthAt(materialId, tempC) {
    var m = MATERIALS.find(function (x) { return x.id === materialId; });
    if (!m) return null;
    var t = Math.max(0, Math.min(100, Number(tempC)));
    return Math.round((100 + m.rate * (t - 20)) * 100) / 100;
  }

  /* SGK KHTN 8 tr. 120: 0 -> 4 C density increases, 4 C max density, 4 -> 8 C density decreases */
  function densityTrend(tempC) {
    var t = Number(tempC);
    if (t < 0 || t > 10) return null;
    if (t < 4) return 'increase';
    if (t === 4) return 'max';
    return 'decrease';
  }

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

  function expandLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var state = {
      mode: 'bars', /* 'bars' | 'bimetallic' | 'water' */
      temp: 20,
      waterTemp: 0,
      testedHot: false,
      testedBimetallic: false,
      foundWater4C: false
    };

    var board = svg.create(400, 232, {
      alt: {
        vi: 'Phòng thí nghiệm mô phỏng sự nở vì nhiệt của khí, lỏng, nhôm, đồng, sắt, băng kép và nước ở 0 đến 8 độ C',
        en: 'Thermal expansion lab comparing gas, liquid, aluminum, copper, iron, bimetallic strip, and water from 0 to 8 C'
      }
    });
    var readout = h('p.wk-readout', { 'aria-live': 'polite' });
    var note = h('p.wk-msg', { 'aria-live': 'polite' });

    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) { if (done[id]) ctx.done(id); });
    }

    function drawBars() {
      var t = state.temp;
      board.appendChild(svg.biText(200, 22,
        { vi: 'Nhiệt độ: ' + t + ' °C (phóng đại để dễ thấy)', en: 'Temperature: ' + t + ' °C (magnified)' },
        { size: 18, weight: 700, fill: t >= 60 ? '#b91c1c' : '#1e293b' }
      ));
      var baseX = 122;
      MATERIALS.forEach(function (m, i) {
        var y = 44 + i * 35;
        var L = lengthAt(m.id, t);
        var w = Math.max(40, Math.min(254, Math.round(L * 1.0)));
        board.appendChild(svg.biText(112, y + 16, m.name, { size: 18, weight: 700, fill: '#334155', anchor: 'end' }));
        board.appendChild(el('rect', { x: baseX, y: y, width: w, height: 22, rx: 5, fill: m.color }));
        /* Reference line at 20 C (L = 100) */
        board.appendChild(el('line', { x1: baseX + 100, y1: y - 2, x2: baseX + 100, y2: y + 24, stroke: '#94a3b8', 'stroke-width': 1.5, 'stroke-dasharray': '3,3' }));
      });
    }

    function drawBimetallic() {
      var t = state.temp;
      var bend = bimetallicBend(t);
      board.appendChild(svg.biText(200, 24,
        { vi: 'Băng kép đồng – sắt ở ' + t + ' °C', en: 'Copper–iron strip at ' + t + ' °C' },
        { size: 18, weight: 700, fill: '#1e293b' }
      ));
      /* Clamp on left */
      board.appendChild(el('rect', { x: 34, y: 84, width: 22, height: 64, rx: 4, fill: '#475569' }));
      var dy = bend === 'iron' ? 42 : (bend === 'copper' ? -32 : 0);
      /* Top layer: Copper (orange), Bottom layer: Iron (slate) */
      board.appendChild(el('path', {
        d: 'M56,108 Q190,' + (108 + dy * 0.45) + ' 336,' + (108 + dy),
        fill: 'none', stroke: '#d97706', 'stroke-width': 12, 'stroke-linecap': 'round'
      }));
      board.appendChild(el('path', {
        d: 'M56,120 Q190,' + (120 + dy * 0.45) + ' 336,' + (120 + dy),
        fill: 'none', stroke: '#475569', 'stroke-width': 12, 'stroke-linecap': 'round'
      }));
      board.appendChild(svg.biText(118, 72, { vi: 'Đồng (nở nhiều)', en: 'Copper (more)' }, { size: 18, weight: 700, fill: '#b45309' }));
      board.appendChild(svg.biText(118, 174, { vi: 'Sắt (nở ít)', en: 'Iron (less)' }, { size: 18, weight: 700, fill: '#334155' }));
      board.appendChild(svg.biText(200, 212,
        bend === 'iron' ? { vi: 'Cong về phía sắt!', en: 'Bends toward iron!' } :
          (bend === 'copper' ? { vi: 'Cong về phía đồng!', en: 'Bends toward copper!' } :
            { vi: 'Đang thẳng (20 °C)', en: 'Straight (20 °C)' }),
        { size: 18, weight: 700, fill: bend === 'iron' ? '#b91c1c' : '#0369a1' }
      ));
    }

    function drawWater() {
      var wt = state.waterTemp;
      var trend = densityTrend(wt);
      board.appendChild(svg.biText(200, 24,
        { vi: 'Khối lượng riêng của nước ở ' + wt + ' °C', en: 'Water density at ' + wt + ' °C' },
        { size: 18, weight: 700, fill: '#0369a1' }
      ));
      /* Curve peaking at 4 C (x: 40..360 for 0..8 C; y: peak at 4 C = 64, ends at 142) */
      board.appendChild(el('line', { x1: 44, y1: 162, x2: 356, y2: 162, stroke: '#64748b', 'stroke-width': 2 }));
      board.appendChild(el('path', {
        d: 'M48,136 Q200,48 352,136',
        fill: 'none', stroke: '#0284c7', 'stroke-width': 4, 'stroke-linecap': 'round'
      }));
      /* Compute dot along quadratic curve for t in [0, 8] */
      var u = wt / 8;
      var px = 48 + u * 304;
      var py = (1 - u) * (1 - u) * 136 + 2 * (1 - u) * u * 48 + u * u * 136;
      board.appendChild(el('circle', { cx: Math.round(px), cy: Math.round(py), r: 8, fill: trend === 'max' ? '#dc2626' : '#0369a1' }));
      board.appendChild(el('text', { x: 48, y: 184, 'text-anchor': 'middle', fill: '#334155', 'font-size': 18, 'font-weight': 700 }, ['0°C']));
      board.appendChild(el('text', { x: 200, y: 184, 'text-anchor': 'middle', fill: '#b91c1c', 'font-size': 18, 'font-weight': 700 }, ['4°C']));
      board.appendChild(el('text', { x: 352, y: 184, 'text-anchor': 'middle', fill: '#334155', 'font-size': 18, 'font-weight': 700 }, ['8°C']));
      board.appendChild(svg.biText(200, 214,
        trend === 'max' ? { vi: 'Đỉnh 4 °C: nước nặng nhất!', en: 'Peak 4 °C: densest water!' } :
          (trend === 'increase' ? { vi: '0 → 4 °C: khối lượng riêng tăng', en: '0 → 4 °C: density rises' } :
            { vi: '4 → 8 °C: khối lượng riêng giảm', en: '4 → 8 °C: density drops' }),
        { size: 18, weight: 700, fill: trend === 'max' ? '#b91c1c' : '#0369a1' }
      ));
    }

    var slider = h('input', {
      type: 'range', min: '0', max: '80', step: '5', value: '20',
      'aria-label': 'Temperature',
      oninput: function () {
        if (state.mode === 'water') {
          state.waterTemp = Number(slider.value);
          if (densityTrend(state.waterTemp) === 'max') state.foundWater4C = true;
        } else {
          state.temp = Number(slider.value);
          if (state.mode === 'bars' && state.temp >= 60) state.testedHot = true;
          if (state.mode === 'bimetallic' && state.temp >= 60) state.testedBimetallic = true;
        }
        checkTasks();
        draw();
      }
    });

    function syncSlider() {
      if (state.mode === 'water') {
        slider.min = '0'; slider.max = '8'; slider.step = '1'; slider.value = String(state.waterTemp);
      } else {
        slider.min = '0'; slider.max = '80'; slider.step = '5'; slider.value = String(state.temp);
      }
    }

    function draw() {
      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 400, height: 232, rx: 14, fill: '#f8fafc' }));
      if (state.mode === 'bars') drawBars();
      else if (state.mode === 'bimetallic') drawBimetallic();
      else drawWater();

      KL.ui.clear(readout);
      KL.ui.clear(note);
      if (state.mode === 'bars') {
        readout.appendChild(bi({
          vi: state.temp >= 60 ? 'Ở ' + state.temp + ' °C: Không khí nở nhiều nhất, rồi chất lỏng, rồi Nhôm > Đồng > Sắt.' : 'Kéo nhiệt độ lên từ 60 °C trở lên để so sánh độ nở của 5 chất.',
          en: state.temp >= 60 ? 'At ' + state.temp + ' °C: Air expands most, then liquid, then Aluminum > Copper > Iron.' : 'Drag temperature to 60 °C or higher to compare all 5 materials.'
        }));
        note.appendChild(bi({
          vi: 'Ghi chú: độ dài thanh được phóng đại để dễ quan sát sự khác nhau giữa các chất.',
          en: 'Note: bar expansion is magnified so differences between materials are easy to see.'
        }));
      } else if (state.mode === 'bimetallic') {
        readout.appendChild(bi({
          vi: state.temp >= 60 ? 'Đúng rồi: đồng nở nhiều hơn sắt nên băng kép cong về phía thanh sắt.' : 'Kéo nhiệt độ lên 60 °C trở lên để xem băng kép đồng – sắt cong về phía nào.',
          en: state.temp >= 60 ? 'Right: copper expands more than iron, so the strip bends toward iron.' : 'Drag temperature to 60 °C or higher to watch the copper–iron strip bend.'
        }));
        note.appendChild(bi({
          vi: 'Ứng dụng: công tắc tự ngắt trong bàn là điện và thiết bị báo cháy.',
          en: 'Application: automatic thermal switches in electric irons and fire alarms.'
        }));
      } else {
        readout.appendChild(bi({
          vi: state.waterTemp === 4 ? 'Chính xác! Ở 4 °C, nước có khối lượng riêng lớn nhất nên chìm xuống đáy hồ.' : 'Kéo thanh trượt từ 0 °C đến 8 °C để tìm nhiệt độ nước có khối lượng riêng lớn nhất.',
          en: state.waterTemp === 4 ? 'Exact! At 4 °C, water is densest and sinks to the lake bottom.' : 'Slide from 0 °C to 8 °C to find where water reaches maximum density.'
        }));
        note.appendChild(bi({
          vi: 'Nhờ tính chất đặc biệt này, sinh vật dưới đáy hồ vẫn sống được vào mùa đông lạnh.',
          en: 'Because of this anomaly, aquatic life survives at the bottom of frozen winter lakes.'
        }));
      }
    }

    var modeBtns = [
      { id: 'bars', label: { vi: 'So sánh 5 chất', en: 'Compare 5 materials' } },
      { id: 'bimetallic', label: { vi: 'Băng kép', en: 'Bimetallic strip' } },
      { id: 'water', label: { vi: 'Nước 0–8 °C', en: 'Water 0–8 °C' } }
    ].map(function (m) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          state.mode = m.id;
          syncSlider();
          draw();
        }
      }, [bi(m.label)]);
    });

    host.appendChild(board);
    host.appendChild(h('div.wk-controls', null, modeBtns));
    host.appendChild(h('div.wk-controls', null, [slider]));
    host.appendChild(readout);
    host.appendChild(note);
    syncSlider();
    draw();
  }

  expandLab.model = {
    MATERIALS: MATERIALS,
    lengthAt: lengthAt,
    densityTrend: densityTrend,
    bimetallicBend: bimetallicBend,
    check: check,
    tasksDone: tasksDone
  };

  KL.registerWidget('p8-thermal-expansion/expand-lab', expandLab);
})(typeof window === 'undefined' ? globalThis : window);
