/* Phòng thử · KHTN 7 · b7-fish-tank · kỹ năng b7-ft-gas (Lô PT-4).
 * Water temperature (20, 25, 30, 35 °C) x overnight aeration (on / off) -> 8 combos.
 * Pump ON values from U.S. Geological Survey (USGS) "Dissolved oxygen solubility tables" (freshwater, sea level): 9.1, 8.3, 7.6, 7.0 mg/L.
 * Pump OFF overnight (số giả sử, minus 2.5 mg/L): 6.6, 5.8, 5.1, 4.5 mg/L.
 * Safe threshold line: 5 mg/L (số giả sử); fish gasps at surface ONLY when O2 < 5 (35 °C, pump off -> 4.5 mg/L).
 * Question ids xp-ft-* are new and appear in no lesson.
 * Nguồn tham khảo: U.S. Geological Survey (USGS), "Dissolved oxygen solubility tables" (water.usgs.gov, nước ngọt, mực nước biển); SGK KHTN 7 Kết nối tri thức.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569', WATER = '#bae6fd', WATER_WARM = '#e0f2fe', O2_OK = '#0284c7', O2_LOW = '#dc2626', FISH = '#ea580c';

  // USGS freshwater dissolved oxygen at sea level (mg/L)
  var DO_ON = { 20: 9.1, 25: 8.3, 30: 7.6, 35: 7.0 };
  var DO_OFF = { 20: 6.6, 25: 5.8, 30: 5.1, 35: 4.5 };

  function getDO(temp, pump) { return pump === 'on' ? DO_ON[temp] : DO_OFF[temp]; }
  function viDec(x) { return x.toFixed(1).replace('.', ','); }
  function enDec(x) { return x.toFixed(1); }
  function fmt(x) { return String(Math.round(x * 100) / 100); }
  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function drawFish(cx, cy, gasping) {
    var s = '<g data-gasp="' + (gasping ? '1' : '0') + '" transform="translate(' + cx + ',' + cy + ')' + (gasping ? ' rotate(-22)' : '') + '">';
    s += '<polygon points="-24,0 -36,-10 -36,10" fill="' + FISH + '"/>';
    s += '<ellipse cx="0" cy="0" rx="22" ry="12" fill="' + FISH + '" stroke="#9a3412" stroke-width="2"/>';
    s += '<circle cx="11" cy="-3" r="2.6" fill="#ffffff"/>';
    s += '<circle cx="12" cy="-3" r="1.3" fill="' + INK + '"/>';
    if (gasping) {
      s += '<circle cx="24" cy="-6" r="3" fill="none" stroke="' + O2_LOW + '" stroke-width="2"/>';
      s += '<circle cx="29" cy="-12" r="2.2" fill="none" stroke="' + O2_LOW + '" stroke-width="1.8"/>';
    }
    s += '</g>';
    return s;
  }

  function drawTank(temp, pump, showBar) {
    var s = '';
    var doVal = getDO(temp, pump);
    var gasping = showBar && doVal < 5;
    var wCol = temp >= 30 ? '#fed7aa' : WATER;

    // Tank body (x=20..226, y=54..206)
    s += '<rect x="20" y="54" width="206" height="152" rx="10" fill="#ffffff" stroke="' + INK + '" stroke-width="2.6"/>';
    s += '<rect x="24" y="76" width="198" height="126" rx="6" fill="' + wCol + '" fill-opacity="0.55"/>';
    s += '<line x1="24" y1="76" x2="222" y2="76" stroke="#0284c7" stroke-width="2"/>';

    // Air pump bubbles if pump === 'on'
    if (pump === 'on') {
      s += '<g data-pump="on">';
      s += '<rect x="34" y="186" width="26" height="12" rx="4" fill="#475569"/>';
      var bys = [174, 156, 138, 118, 98];
      for (var i = 0; i < bys.length; i++) {
        s += '<circle cx="' + (44 + (i % 2) * 8) + '" cy="' + bys[i] + '" r="' + (3.2 + (i % 2)) + '" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>';
      }
      s += '</g>';
    } else {
      s += '<g data-pump="off"><rect x="34" y="186" width="26" height="12" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/></g>';
    }

    // Fish position: at waterline if gasping (< 5 mg/L), otherwise calmly in middle
    s += drawFish(134, gasping ? 92 : 142, gasping);
    if (gasping) {
      s += T(124, 152, 'Cá ngoi lên thở!', 'Fish gasping!', { size: 18, weight: 700, fill: O2_LOW, anchor: 'middle' });
    }

    // Thermometer tag inside top-left of tank
    s += '<rect x="158" y="168" width="58" height="28" rx="6" fill="#ffffff" stroke="' + INK + '" stroke-width="1.8"/>';
    s += T(187, 188, temp + ' °C', temp + ' °C', { size: 18, weight: 700, fill: temp >= 30 ? O2_LOW : INK, anchor: 'middle' });

    // Right: O2 bar chart using a single shared scale yOf(mgL) for bar top and 5 mg/L line (Rule 22)
    if (showBar) {
      var barBase = 200;
      var pxPerMg = 10;
      function yOf(mg) { return barBase - mg * pxPerMg; }
      var barY = yOf(doVal);
      var barH = barBase - barY;
      var threshY = yOf(5); // 150

      s += '<rect x="246" y="54" width="136" height="152" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
      s += '<line x1="258" y1="' + barBase + '" x2="370" y2="' + barBase + '" stroke="' + INK + '" stroke-width="2"/>';
      s += '<rect data-o2-bar="1" data-o2="' + enDec(doVal) + '" x="264" y="' + fmt(barY) + '" width="42" height="' + fmt(barH) + '" rx="4" fill="' + (gasping ? O2_LOW : O2_OK) + '"/>';
      // 5 mg/L safe threshold dashed line (label on right, clear of bar)
      s += '<line data-threshold="5" x1="254" y1="' + fmt(threshY) + '" x2="374" y2="' + fmt(threshY) + '" stroke="' + O2_LOW + '" stroke-width="2.2" stroke-dasharray="6 4"/>';
      s += T(374, threshY - 6, '5 mg/L', '5 mg/L', { size: 18, weight: 700, fill: O2_LOW, anchor: 'end' });
      s += T(314, 74, viDec(doVal) + ' mg/L', enDec(doVal) + ' mg/L', { size: 18, weight: 700, fill: gasping ? O2_LOW : INK, anchor: 'middle' });
    }
    return s;
  }

  KL.labs.define({
    lesson: 'b7-fish-tank',
    skill: 'b7-ft-gas',
    minutes: [1, 3, 2],
    use: B('Thay đổi nhiệt độ nước (20–35 °C) và bật/tắt sục khí qua đêm để thấy nước càng ấm càng giữ được ít oxygen hoà tan.',
      'Vary water temperature (20-35 °C) and overnight aeration to see how warmer water holds less dissolved oxygen.'),
    hero: {
      tag: B('Nhiệt độ và oxygen trong bể cá', 'Temperature and dissolved oxygen'),
      question: B('Nước bể cá ấm lên, trong nước có nhiều oxygen hơn hay ít hơn?',
        'When fish tank water warms up, does it hold more or less dissolved oxygen?'),
      lead: B('Kéo nhiệt độ từ 20 °C lên 35 °C và thử tắt máy sục khí qua đêm để xem khi nào cột oxygen tụt dưới ngưỡng 5 mg/L.',
        'Raise temperature from 20 °C to 35 °C and turn off the air pump overnight to see when oxygen drops below 5 mg/L.')
    },
    base: {
      text: B('Một bể cá nước ngọt đang ở 25 °C rồi trời nóng làm nước ấm dần lên 35 °C.',
        'A freshwater fish tank starts at 25 °C and warms up to 35 °C on a hot day.'),
      draw: function () {
        var s = T(200, 26, 'Nước bể cá ấm từ 25 °C lên 35 °C', 'Tank water warms 25 °C to 35 °C', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
        s += drawTank(25, 'on', false);
        // Right side: thermometer warming arrow only (no O2 bar outcome!)
        s += '<rect x="246" y="54" width="136" height="152" rx="10" fill="#fff7ed" stroke="#fdba74" stroke-width="2"/>';
        s += T(314, 96, '25 °C', '25 °C', { size: 20, weight: 700, fill: '#0284c7', anchor: 'middle' });
        s += '<line x1="314" y1="108" x2="314" y2="146" stroke="' + O2_LOW + '" stroke-width="3.5"/>';
        s += '<polygon points="306,144 322,144 314,156" fill="' + O2_LOW + '"/>';
        s += T(314, 184, '35 °C', '35 °C', { size: 20, weight: 700, fill: O2_LOW, anchor: 'middle' });
        s += T(200, 234, 'Oxygen trong nước tăng hay giảm?', 'Does dissolved oxygen rise or fall?', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
        return svg(400, 272, s);
      },
      alt: B('Bể cá nước ngọt với mũi tên nhiệt độ tăng từ 25 độ C lên 35 độ C, chưa hiện cột oxygen.',
        'A freshwater fish tank with an arrow showing temperature rising from 25 °C to 35 °C, without showing the oxygen level.')
    },
    predict: {
      question: B('Khi nước bể cá ấm từ 25 °C lên 35 °C, lượng oxygen hoà tan trong nước thay đổi thế nào?',
        'When fish tank water warms from 25 °C to 35 °C, how does dissolved oxygen change?'),
      options: [
        B('Ít hơn vì nước càng ấm càng hoà tan được ít khí oxygen', 'Less, because warmer water holds less dissolved oxygen'),
        B('Nhiều hơn vì nước ấm làm khí hoà tan nhanh như đường', 'More, because warm water dissolves gases faster like sugar'),
        B('Không đổi vì lượng nước trong bể vẫn giữ nguyên', 'Unchanged because the volume of water stays the same')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi nhiệt độ nước và sục khí qua đêm', 'Change water temperature and overnight air pump'),
      keep: B('Nước ngọt ở mực nước biển (bảng có sục khí theo USGS); mức giảm 2,5 mg/L khi tắt máy và ngưỡng an toàn 5 mg/L là số giả sử.',
        'Freshwater at sea level (aerated values from USGS); overnight drop of 2.5 mg/L without pump and 5 mg/L safe line are illustrative.'),
      controls: [
        {
          id: 'temp', kind: 'range',
          label: B('Nhiệt độ nước (°C)', 'Water temperature (°C)'),
          values: [20, 25, 30, 35], start: 30,
          text: function (t) { return B(t + ' °C', t + ' °C'); },
          spec: {
            change: B('nhiệt độ nước trong bể cá', 'water temperature in the tank'),
            unit: B('°C', '°C'),
            range: B('20, 25, 30 hoặc 35 °C', '20, 25, 30, or 35 °C'),
            keep: B('nước ngọt ở mực nước biển và chế độ sục khí', 'freshwater at sea level and pump state'),
            rule: B('nhiệt độ càng cao, độ tan của khí oxygen trong nước càng giảm', 'higher temperature lowers oxygen solubility in water')
          }
        },
        {
          id: 'pump', kind: 'choice',
          label: B('Sục khí qua đêm', 'Overnight air pump'),
          values: ['on', 'off'], start: 'off',
          text: function (p) { return p === 'on' ? B('Có sục khí', 'Pump on') : B('Tắt sục khí', 'Pump off'); },
          spec: {
            change: B('bật hay tắt máy sục khí qua một đêm', 'air pump on or off overnight'),
            unit: B('chế độ sục khí', 'aeration'),
            range: B('có sục khí hoặc tắt sục khí', 'pump on or pump off'),
            keep: B('nhiệt độ nước đã chọn', 'chosen water temperature'),
            rule: B('tắt sục khí qua đêm làm oxygen tụt thêm khoảng 2,5 mg/L (giả sử)', 'turning off the pump overnight drops oxygen by about 2.5 mg/L (illustrative)')
          }
        }
      ],
      draw: function (v) {
        var doVal = getDO(v.temp, v.pump);
        var pumpVi = v.pump === 'on' ? 'Có sục khí' : 'Tắt sục khí';
        var pumpEn = v.pump === 'on' ? 'Pump on' : 'Pump off';
        var s = T(200, 26, v.temp + ' °C · ' + pumpVi + ' · O₂: ' + viDec(doVal) + ' mg/L',
          v.temp + ' °C · ' + pumpEn + ' · O₂: ' + enDec(doVal) + ' mg/L', { size: 18, weight: 700, fill: doVal < 5 ? O2_LOW : INK, anchor: 'middle' });
        s += drawTank(v.temp, v.pump, true);
        s += T(200, 236, 'Mức an toàn giả sử: 5 mg/L', 'Illustrative safe line: 5 mg/L', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
        return svg(400, 274, s);
      },
      alt: function (v) {
        var doVal = getDO(v.temp, v.pump);
        return B('Bể cá ở ' + v.temp + ' độ C, ' + (v.pump === 'on' ? 'có sục khí' : 'tắt sục khí qua đêm') + ': oxygen hoà tan ' + viDec(doVal) + ' mg/L so với mức an toàn giả sử 5 mg/L' + (doVal < 5 ? ', cá ngoi lên mặt nước.' : '.'),
          'Fish tank at ' + v.temp + ' °C, ' + (v.pump === 'on' ? 'pump on' : 'pump off overnight') + ': dissolved oxygen ' + enDec(doVal) + ' mg/L vs 5 mg/L safe line' + (doVal < 5 ? ', fish gasping at surface.' : '.'));
      },
      readout: function (v) {
        var doVal = getDO(v.temp, v.pump);
        var statusVi = doVal < 5
          ? 'Dưới mức an toàn giả sử 5 mg/L: cá thiếu oxygen và phải ngoi lên mặt nước.'
          : 'Vẫn trên mức an toàn giả sử 5 mg/L; khi nước ấm dần, mức dự trữ an toàn thu hẹp lại.';
        var statusEn = doVal < 5
          ? 'Below the 5 mg/L illustrative safe line: fish lack oxygen and gasp at the surface.'
          : 'Still above the 5 mg/L illustrative safe line; warmer water leaves less safety margin.';
        return [
          B('Oxygen hoà tan: ' + viDec(doVal) + ' mg/L (' + v.temp + ' °C, ' + (v.pump === 'on' ? 'có sục khí — USGS' : 'tắt sục khí qua đêm — giả sử') + ').',
            'Dissolved oxygen: ' + enDec(doVal) + ' mg/L (' + v.temp + ' °C, ' + (v.pump === 'on' ? 'aerated — USGS' : 'pump off overnight — illustrative') + ').'),
          B(statusVi, statusEn)
        ];
      }
    },
    explain: {
      title: B('Khí tan ít hơn khi nước ấm lên', 'Gases dissolve less in warmer water'),
      lines: [
        B('Khác với muối hay đường, chất khí như oxygen hoà tan trong nước giảm dần khi nhiệt độ tăng: từ 9,1 mg/L (20 °C) xuống còn 7,0 mg/L (35 °C) ở nước ngọt mực nước biển.',
          'Unlike salt or sugar, dissolved oxygen drops as water warms: from 9.1 mg/L at 20 °C down to 7.0 mg/L at 35 °C in freshwater at sea level.'),
        B('Qua đêm, cá và vi sinh vật vẫn hô hấp tiêu thụ oxygen; nếu tắt máy sục khí, lượng oxygen giảm thêm (giả sử mất 2,5 mg/L).',
          'Overnight, fish and microbes still consume oxygen; without an air pump, oxygen drops further (illustrative -2.5 mg/L).'),
        B('Ở 35 °C và tắt sục khí, oxygen tụt xuống 4,5 mg/L — dưới mức an toàn giả sử 5 mg/L nên cá ngoi lên mặt nước.',
          'At 35 °C with the pump off, oxygen falls to 4.5 mg/L—below the 5 mg/L safe line, causing fish to gasp.')
      ],
      limit: B('Số có sục khí lấy theo bảng độ tan oxygen của USGS cho nước ngọt ở mực nước biển; mức giảm 2,5 mg/L khi tắt máy và ngưỡng 5 mg/L là số giả sử, thực tế còn phụ thuộc mật độ cá và loài cá.',
        'Aerated values follow USGS freshwater sea-level solubility tables; the 2.5 mg/L overnight drop and 5 mg/L threshold are illustrative and vary by species and stocking density.')
    },
    transfer: [
      {
        id: 'xp-ft-drop',
        question: B('Theo bảng USGS (nước ngọt, có sục khí), lượng oxygen bão hoà ở 20 °C là 9,1 mg/L và ở 35 °C là 7,0 mg/L. Khi nước ấm từ 20 °C lên 35 °C, oxygen bão hoà giảm bao nhiêu mg/L?',
          'From the USGS freshwater table, saturated oxygen is 9.1 mg/L at 20 °C and 7.0 mg/L at 35 °C. How much does it drop when water warms from 20 °C to 35 °C?'),
        options: [
          { text: B('2,1 mg/L', '2.1 mg/L') },
          { text: B('7,0 mg/L', '7.0 mg/L'),
            hint: B('7,0 mg/L là lượng oxygen còn lại ở 35 °C. Hãy lấy 9,1 trừ 7,0 để tìm độ giảm.',
              '7.0 mg/L is the remaining oxygen at 35 °C. Subtract 7.0 from 9.1.') },
          { text: B('2,5 mg/L', '2.5 mg/L'),
            hint: B('2,5 mg/L là mức giảm giả sử do tắt sục khí qua đêm, không phải hiệu giữa 9,1 và 7,0.',
              '2.5 mg/L is the illustrative pump-off drop, not 9.1 minus 7.0.') },
          { text: B('1,5 mg/L', '1.5 mg/L'),
            hint: B('9,1 − 7,6 = 1,5 mg/L là độ giảm từ 20 °C lên 30 °C, chưa tới 35 °C.',
              '9.1 - 7.6 = 1.5 mg/L is the drop from 20 °C to 30 °C, not 35 °C.') }
        ],
        correct: 0,
        proof: B('Độ giảm oxygen bão hoà từ 20 °C lên 35 °C là 9,1 − 7,0 = 2,1 mg/L.',
          'The drop in saturated oxygen from 20 °C to 35 °C is 9.1 - 7.0 = 2.1 mg/L.')
      },
      {
        id: 'xp-ft-night',
        question: B('Một bể cá đang ở 30 °C và tắt sục khí qua đêm (5,1 mg/L). Nếu hôm sau nước nóng lên 35 °C và vẫn tắt sục khí (4,5 mg/L), vì sao cá dễ ngoi lên mặt nước?',
          'A tank at 30 °C with the pump off overnight has 5.1 mg/L. If it warms to 35 °C with the pump still off (4.5 mg/L), why do fish gasp at the surface?'),
        options: [
          { text: B('Vì nước nóng giữ được ít oxygen hơn, làm nồng độ tụt dưới mức an toàn 5 mg/L', 'Because warmer water holds less oxygen, dropping below the 5 mg/L safe line') },
          { text: B('Vì nước nóng hoà tan nhiều oxygen hơn khiến cá bị thừa khí', 'Because warmer water dissolves more oxygen, giving fish too much gas'),
            hint: B('Xem lại số liệu trên mô hình: tắt máy ở 30 °C còn bao nhiêu mg/L, còn ở 35 °C còn bao nhiêu mg/L?',
              'Check the model numbers with the pump off: how many mg/L at 30 °C versus 35 °C?') },
          { text: B('Vì tắt máy sục khí làm oxygen luôn giảm về 0 mg/L ở mọi nhiệt độ', 'Because turning off the pump drops oxygen to 0 mg/L at all temperatures'),
            hint: B('Ở 20–30 °C khi tắt máy, oxygen vẫn còn 5,1–6,6 mg/L chứ không về 0.',
              'At 20-30 °C with the pump off, oxygen still stays at 5.1-6.6 mg/L, not 0.') },
          { text: B('Vì nhiệt độ nước không ảnh hưởng đến lượng oxygen hoà tan', 'Because water temperature does not affect dissolved oxygen'),
            hint: B('So sánh cột oxygen khi tắt máy ở 30 °C (5,1 mg/L) và 35 °C (4,5 mg/L) với đường ngưỡng 5 mg/L trên mô hình.',
              'Compare the pump-off oxygen bars at 30 °C (5.1 mg/L) and 35 °C (4.5 mg/L) against the 5 mg/L line in the model.') }
        ],
        correct: 0,
        proof: B('Nước ấm lên từ 30 °C đến 35 °C làm oxygen tụt từ 5,1 xuống 4,5 mg/L (< 5 mg/L), nên cá thiếu khí và ngoi lên mặt nước.',
          'Warming from 30 °C to 35 °C drops oxygen from 5.1 to 4.5 mg/L (< 5 mg/L), so fish gasp at the surface.')
      },
      {
        id: 'xp-ft-chart',
        question: B('Nhìn hai cột oxygen hoà tan của hai bể tắt sục khí qua đêm (ngưỡng an toàn giả sử 5 mg/L). Kết luận nào đúng?',
          'Look at the dissolved oxygen bars for two tanks with pumps off overnight (5 mg/L safe line). Which conclusion is correct?'),
        draw: function () {
          var s = T(200, 26, 'Hai bể tắt sục khí qua đêm', 'Two tanks with pump off overnight', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
          var baseY = 200, px = 14;
          var thY = baseY - 5 * px; // 130
          s += '<line x1="60" y1="' + baseY + '" x2="340" y2="' + baseY + '" stroke="' + INK + '" stroke-width="2.5"/>';
          // Bar A: 25 °C -> 5.8 mg/L
          var hA = 5.8 * px;
          s += '<rect x="106" y="' + fmt(baseY - hA) + '" width="54" height="' + fmt(hA) + '" rx="4" fill="' + O2_OK + '"/>';
          s += T(133, baseY - hA - 24, '5,8 mg/L', '5.8 mg/L', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
          s += T(133, baseY + 24, 'Bể 25 °C', '25 °C tank', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
          // Bar B: 35 °C -> 4.5 mg/L
          var hB = 4.5 * px;
          s += '<rect x="240" y="' + fmt(baseY - hB) + '" width="54" height="' + fmt(hB) + '" rx="4" fill="' + O2_LOW + '"/>';
          s += T(267, thY - 26, '4,5 mg/L', '4.5 mg/L', { size: 18, weight: 700, fill: O2_LOW, anchor: 'middle' });
          s += T(267, baseY + 24, 'Bể 35 °C', '35 °C tank', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
          // Threshold line
          s += '<line x1="60" y1="' + thY + '" x2="340" y2="' + thY + '" stroke="' + O2_LOW + '" stroke-width="2.2" stroke-dasharray="6 4"/>';
          s += T(346, thY + 6, '5', '5', { size: 18, weight: 700, fill: O2_LOW, anchor: 'start' });
          return svg(400, 260, s);
        },
        alt: B('Biểu đồ hai bể tắt sục khí: bể 25 độ C đạt 5,8 mg/L (trên vạch 5 mg/L), bể 35 độ C còn 4,5 mg/L (dưới vạch 5 mg/L).',
          'Chart of two unaerated tanks: 25 °C tank is 5.8 mg/L (above 5 mg/L line), 35 °C tank is 4.5 mg/L (below 5 mg/L line).'),
        options: [
          { text: B('Chỉ bể 35 °C tụt dưới ngưỡng 5 mg/L, cần bật sục khí và hạ nhiệt', 'Only the 35 °C tank falls below 5 mg/L and needs aeration and cooling') },
          { text: B('Cả hai bể đều dưới ngưỡng 5 mg/L nên cá ở cả hai bể đều thiếu oxygen', 'Both tanks are below 5 mg/L so fish lack oxygen in both'),
            hint: B('Nhìn đường nét đứt 5 mg/L: cột 5,8 mg/L của bể 25 °C nằm phía trên đường này.',
              'Check the dashed 5 mg/L line: the 5.8 mg/L bar for 25 °C is above it.') },
          { text: B('Bể 25 °C thiếu oxygen hơn vì nước mát hoà tan ít khí hơn', 'The 25 °C tank has less oxygen because cooler water dissolves less gas'),
            hint: B('5,8 mg/L lớn hơn 4,5 mg/L; nước mát giữ được nhiều oxygen hơn nước nóng.',
              '5.8 mg/L is higher than 4.5 mg/L; cooler water holds more oxygen.') },
          { text: B('Cả hai bể đều trên ngưỡng 5 mg/L nên không cần bật sục khí', 'Both tanks are above 5 mg/L so no aeration is needed'),
            hint: B('Cột 4,5 mg/L của bể 35 °C thấp hơn đường 5 mg/L.',
              'The 4.5 mg/L bar for the 35 °C tank is below the 5 mg/L line.') }
        ],
        correct: 0,
        proof: B('Bể 25 °C đạt 5,8 mg/L (> 5 mg/L), còn bể 35 °C tụt xuống 4,5 mg/L (< 5 mg/L) nên bể 35 °C cần bật sục khí và làm mát nước.',
          'The 25 °C tank is 5.8 mg/L (> 5), while the 35 °C tank is 4.5 mg/L (< 5) and needs aeration and cooling.')
      }
    ],
    done: B('Nước càng ấm càng giữ được ít oxygen hoà tan; những ngày nóng, giữ máy sục khí hoạt động giúp oxygen không tụt dưới ngưỡng an toàn.',
      'Warmer water holds less dissolved oxygen; on hot days, keeping the air pump running prevents oxygen from dropping below safe levels.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
