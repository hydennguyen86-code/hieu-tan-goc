/* Phòng thử · TNXH 3 · s3-thermo-shade · bài s3-climate-temps · kỹ năng s3-ct-read (Lô VD-8).
 * Placing a thermometer in ventilated shade measures true air temperature; direct sun on grass or concrete
 * heats the thermometer and reads higher than air temperature.
 * Simulated data ("Số giả sử"), °C:
 *   shade (bóng râm thoáng gió): 7h -> 26, 12h -> 32, 16h -> 31
 *   grass (nắng trên cỏ):        7h -> 28 (+2), 12h -> 38 (+6), 16h -> 35 (+4)
 *   concrete (nắng trên xi măng):7h -> 29 (+3), 12h -> 42 (+10), 16h -> 37 (+6)
 * Grade 3 rules: font-size >= 22 in 400 px viewBox; no %, no decimals, no >=/<=.
 * Hints never write out the calculation to the answer (luật 19).
 * Question ids xp-ts-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Tự nhiên và Xã hội 3 KNTT (nhiệt độ không khí, đọc nhiệt kế), REPO-GOC commit 8f71218 (lessons/s3-climate-temps/lesson.js), Tổ chức Khí tượng Thế giới WMO-No. 8 (Guide to Instruments and Methods of Observation, ấn bản 2023 / cập nhật 2024, Tập I, Chương 2: Measurement of Temperature, đọc ngày 19/12/2026 — tham khảo nguyên tắc đo nhiệt độ không khí trong bóng râm thoáng gió ở độ cao 1,25–2 m, không sao chép nguyên văn); lời, số giả sử, câu hỏi và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BLUE = '#0369a1', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#b91c1c';

  var TABLE = {
    shade:    { 7: 26, 12: 32, 16: 31 },
    grass:    { 7: 28, 12: 38, 16: 35 },
    concrete: { 7: 29, 12: 42, 16: 37 }
  };
  var PLACE_LABELS = {
    shade:    B('Bóng râm', 'In shade'),
    grass:    B('Nắng trên cỏ', 'Sun on grass'),
    concrete: B('Nắng xi măng', 'Sun on concrete')
  };
  var PLACE_LONG = {
    shade:    B('trong bóng râm thoáng gió', 'in ventilated shade'),
    grass:    B('ngoài nắng trên bãi cỏ', 'in the sun on grass'),
    concrete: B('ngoài nắng trên sân xi măng', 'in the sun on concrete')
  };

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  // Thermometer geometry: 20 °C at y=295, 45 °C at y=70 -> 9 px per °C. Bulb at y=318.
  function tempY(t) { return 295 - (t - 20) * 9; }

  function drawThermometer(temp, accent) {
    var topY = tempY(temp);
    var liqH = 318 - topY;
    var s = '';
    // Outer glass tube
    s += '<rect x="64" y="60" width="24" height="252" rx="12" fill="#ffffff" stroke="#64748b" stroke-width="2.4"/>';
    // Ticks from 20 to 45 °C (26 countable 1 °C ticks)
    for (var t = 20; t <= 45; t++) {
      var y = tempY(t);
      var major = t % 5 === 0;
      var x2 = major ? 104 : 96;
      s += '<line data-tick="' + t + '" x1="88" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="#334155" stroke-width="' + (major ? '2.2' : '1.2') + '"/>';
      if (major) {
        s += '<text x="56" y="' + (y + 7) + '" font-size="22" font-weight="800" fill="' + INK + '" text-anchor="end">' + t + '</text>';
      }
    }
    // Proportional liquid column
    s += '<rect data-liquid="' + temp + '" x="70" y="' + topY + '" width="12" height="' + liqH + '" rx="6" fill="' + accent + '"/>';
    // Bulb
    s += '<circle cx="76" cy="318" r="17" fill="' + accent + '" stroke="#64748b" stroke-width="2.2"/>';
    return s;
  }

  function drawScene(place, hour) {
    var sky = hour === 12 ? '#e0f2fe' : '#fef9c3';
    var sunX = hour === 7 ? 172 : (hour === 12 ? 259 : 346);
    var sunY = hour === 12 ? 96 : 122;
    var s = '<rect x="134" y="64" width="250" height="164" rx="12" fill="' + sky + '" stroke="#cbd5e1" stroke-width="2"/>';
    // Sun
    s += '<circle data-sun-hour="' + hour + '" cx="' + sunX + '" cy="' + sunY + '" r="18" fill="#facc15" stroke="#d97706" stroke-width="2.2"/>';

    if (place === 'shade') {
      // Grass ground + tree trunk + shady canopy + wind waves
      s += '<rect x="135" y="196" width="248" height="31" rx="6" fill="#86efac"/>';
      s += '<rect x="249" y="142" width="18" height="58" fill="#92400e"/>';
      s += '<ellipse cx="258" cy="134" rx="56" ry="30" fill="#16a34a" stroke="#15803d" stroke-width="2"/>';
      // Shade shadow under tree
      s += '<ellipse cx="258" cy="204" rx="48" ry="8" fill="#15803d" fill-opacity="0.35"/>';
      // Breeze lines
      s += '<path d="M156 172 Q172 166 188 172" fill="none" stroke="#0284c7" stroke-width="2.4" stroke-linecap="round"/>';
      s += '<path d="M162 184 Q178 178 194 184" fill="none" stroke="#0284c7" stroke-width="2.4" stroke-linecap="round"/>';
    } else if (place === 'grass') {
      // Sun rays hitting grass
      s += '<line x1="' + sunX + '" y1="' + (sunY + 22) + '" x2="258" y2="188" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="5 4"/>';
      s += '<rect x="135" y="192" width="248" height="35" rx="6" fill="#4ade80"/>';
      // Grass blades
      s += '<path d="M180 192 L174 176 M192 192 L196 176 M248 192 L244 174 M262 192 L268 174 M320 192 L316 176 M332 192 L338 176" stroke="#15803d" stroke-width="2.4" stroke-linecap="round"/>';
    } else {
      // Sun rays hitting concrete + rising heat waves
      s += '<line x1="' + sunX + '" y1="' + (sunY + 22) + '" x2="258" y2="188" stroke="#ea580c" stroke-width="2.6" stroke-dasharray="5 4"/>';
      s += '<rect x="135" y="192" width="248" height="35" rx="6" fill="#94a3b8"/>';
      s += '<path d="M210 186 Q216 174 210 162 M258 186 Q264 174 258 162 M306 186 Q312 174 306 162" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-linecap="round"/>';
    }
    return s;
  }

  function drawBase() {
    var s = '<rect width="400" height="412" rx="14" fill="#f8fafc"/>';
    s += T(200, 28, '12 giờ trưa · 3 chỗ đặt (giả sử)', '12 noon · 3 spots (sim.)', { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Thermometer on left showing 42 °C
    s += drawThermometer(42, RED);

    // Right: 3 spot cards
    s += '<rect x="134" y="64" width="250" height="248" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(259, 98, '1. Bóng râm tán cây', '1. Under tree shade', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' });
    s += T(259, 168, '2. Nắng trên bãi cỏ', '2. Sun on grass', { size: 22, weight: 800, fill: ORANGE, anchor: 'middle' });
    s += T(259, 238, '3. Nắng sân xi măng', '3. Sun on concrete', { size: 22, weight: 800, fill: RED, anchor: 'middle' });

    // Bin's claim
    s += '<rect x="18" y="336" width="364" height="62" rx="10" fill="#fee2e2" stroke="#fca5a5" stroke-width="2"/>';
    s += T(200, 362, 'Bin: Trưa nay nóng 42 độ', 'Bin: Noon air is 42 °C', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    return svg(400, 412, s);
  }

  function drawModel(place, hour) {
    var temp = TABLE[place][hour];
    var shadeTemp = TABLE.shade[hour];
    var diff = temp - shadeTemp;
    var accent = place === 'shade' ? GREEN : (place === 'grass' ? ORANGE : RED);

    var s = '<rect width="400" height="456" rx="14" fill="#f8fafc"/>';
    s += T(200, 28, PLACE_LABELS[place].vi + ' · ' + hour + ' giờ (giả sử)',
      PLACE_LABELS[place].en + ' · ' + hour + ':00 (sim.)',
      { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Left: thermometer 20..45 °C
    s += drawThermometer(temp, accent);

    // Right top: sun + place scene
    s += drawScene(place, hour);

    // Right bottom: numeric reading card
    s += '<rect x="134" y="240" width="250" height="94" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += '<text x="259" y="274" font-size="28" font-weight="800" fill="' + accent + '" text-anchor="middle">' + temp + ' °C</text>';
    if (place === 'shade') {
      s += T(259, 306, 'Đúng cách đo khí', 'Proper air reading', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' });
    } else {
      s += T(259, 306, 'Hơn bóng râm ' + diff + ' °C', diff + ' °C above shade', { size: 22, weight: 800, fill: accent, anchor: 'middle' });
    }

    // Bottom info card
    s += '<rect x="18" y="348" width="364" height="92" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(200, 380, 'Mỗi vạch nhỏ trên ống = 1 °C', 'Each small tick = 1 °C', { size: 22, weight: 700, fill: BLUE, anchor: 'middle' });
    return svg(400, 456, s);
  }

  KL.labs.define({
    id: 's3-thermo-shade',
    lesson: 's3-climate-temps',
    skill: 's3-ct-read',
    minutes: [1, 3, 2],
    use: B('Đổi chỗ đặt nhiệt kế và giờ đo để thấy đặt nhiệt kế trong bóng râm thoáng gió mới đo đúng nhiệt độ không khí.',
      'Change thermometer placement and time of day to see why measuring true air temperature requires ventilated shade.'),
    hero: {
      tag: B('Đo nhiệt độ không khí', 'Measuring air temperature'),
      question: B('Để nhiệt kế ngoài nắng, số đo có phải là nhiệt độ không khí hôm nay không?',
        'If you leave a thermometer in the sun, does it show today’s air temperature?'),
      lead: B('Đổi chỗ đặt nhiệt kế và giờ đo (số giả sử) rồi so vạch cột chất lỏng giữa bóng râm, cỏ nắng và sân xi măng.',
        'Change the placement and time of day (simulated), then compare the liquid level across shade, sunny grass, and sunny concrete.')
    },
    base: {
      text: B('Lúc 12 giờ trưa, cô giáo đặt ba nhiệt kế giống nhau ở ba chỗ: dưới bóng râm thoáng gió của tán cây, ngoài nắng trên bãi cỏ và ngoài nắng trên sân xi măng (số giả sử). Nhiệt kế trên sân xi măng chỉ 42 °C. Bin nói: "Trưa nay trời nóng 42 độ."',
        'At 12 noon, the teacher places three identical thermometers in three spots: in ventilated tree shade, in the sun on grass, and in the sun on concrete (simulated). The concrete thermometer reads 42 °C. Bin says: "It is 42 degrees today."'),
      draw: drawBase,
      alt: B('Nhiệt kế từ 20 đến 45 độ C có vạch 1 độ C đếm được, ba vị trí đặt lúc 12 giờ trưa và câu nói của Bin.',
        'A 20 to 45 °C thermometer with countable 1 °C ticks, three placement spots at noon, and Bin’s claim.')
    },
    predict: {
      question: B('Nhiệt kế nào cho số đo gần nhiệt độ không khí nhất?',
        'Which thermometer gives the reading closest to the true air temperature?'),
      options: [
        B('Nhiệt kế dưới tán cây', 'The thermometer under tree shade'),
        B('Nhiệt kế trên sân xi măng', 'The thermometer on concrete'),
        B('Nhiệt kế nào cũng như nhau', 'All three thermometers read the same')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi chỗ đặt nhiệt kế và giờ đo', 'Change placement and time of day'),
      keep: B('Giữ nguyên cùng loại nhiệt kế, cùng ngày nắng và đọc khi cột chất lỏng đã đứng yên (số liệu giả sử).',
        'Keep the same thermometer type, the same sunny day, and read after the liquid settles (simulated values).'),
      controls: [
        {
          id: 'place', kind: 'choice',
          label: B('Chỗ đặt', 'Placement'),
          values: ['shade', 'grass', 'concrete'], start: 'concrete',
          text: function (v) { return PLACE_LABELS[v]; },
          spec: {
            change: B('nơi đặt nhiệt kế (bóng râm, nắng trên cỏ hay nắng trên xi măng)', 'where the thermometer is placed (shade, sun on grass, or sun on concrete)'),
            unit: B('vị trí đặt', 'placement'),
            range: B('bóng râm, nắng trên cỏ hoặc nắng trên xi măng', 'shade, sun on grass, or sun on concrete'),
            keep: B('cùng nhiệt kế, cùng ngày nắng và cùng giờ đo', 'same thermometer, same sunny day, and same hour'),
            rule: B('cùng một giờ trong bảng này, đặt ngoài nắng làm nhiệt kế chỉ cao hơn so với đặt trong bóng râm, cao nhất trên sân xi măng',
              'at the same hour in this table, sunlight makes the thermometer read higher than in shade, highest on concrete')
          }
        },
        {
          id: 'hour', kind: 'choice',
          label: B('Giờ đo', 'Time of day'),
          values: [7, 12, 16], start: 12,
          text: function (h) { return B(h + ' giờ', h + ':00'); },
          spec: {
            change: B('giờ đo trong ngày', 'hour of measurement'),
            unit: B('giờ', 'hour'),
            range: B('7 giờ, 12 giờ hoặc 16 giờ', '7:00, 12:00, or 16:00'),
            keep: B('cùng nhiệt kế, cùng ngày nắng và cùng chỗ đặt', 'same thermometer, same sunny day, and same placement'),
            rule: B('lúc 12 giờ trưa nắng gắt nhất nên chênh lệch giữa ngoài nắng và bóng râm lớn hơn so với lúc 7 giờ và 16 giờ',
              'at 12 noon sunlight is strongest, so the gap between sun and shade is larger than at 7:00 and 16:00')
          }
        }
      ],
      draw: function (v) { return drawModel(v.place, v.hour); },
      alt: function (v) {
        var temp = TABLE[v.place][v.hour];
        return B('Nhiệt kế từ 20 đến 45 °C có vạch 1 °C đếm được, cột chất lỏng ở mức ' + temp + ' °C khi đặt ' + PLACE_LONG[v.place].vi + ' lúc ' + v.hour + ' giờ.',
          '20 to 45 °C thermometer with countable 1 °C ticks, liquid at ' + temp + ' °C placed ' + PLACE_LONG[v.place].en + ' at ' + v.hour + ':00.');
      },
      readout: function (v) {
        var temp = TABLE[v.place][v.hour];
        var shadeTemp = TABLE.shade[v.hour];
        var diff = temp - shadeTemp;
        var lines = [
          B('Lúc ' + v.hour + ' giờ, nhiệt kế đặt ' + PLACE_LONG[v.place].vi + ' chỉ ' + temp + ' °C (số giả sử).',
            'At ' + v.hour + ':00, the thermometer ' + PLACE_LONG[v.place].en + ' reads ' + temp + ' °C (simulated).')
        ];
        if (v.place === 'shade') {
          lines.push(B('Đây là chỗ đặt đúng cách để đo nhiệt độ không khí: bóng râm thoáng gió, tránh nắng chiếu trực tiếp và cách xa mặt sân nóng.',
            'This is the proper placement for air temperature: ventilated shade, away from direct sunlight and hot ground.'));
        } else {
          lines.push(B('Số đo này cao hơn nhiệt kế trong bóng râm cùng giờ (' + shadeTemp + ' °C) là ' + diff + ' °C vì nắng chiếu trực tiếp và mặt đất nóng làm nóng nhiệt kế.',
            'This reading is ' + diff + ' °C higher than the shaded thermometer at the same hour (' + shadeTemp + ' °C) because direct sunlight and hot ground heat the thermometer.'));
        }
        return lines;
      }
    },
    explain: {
      title: B('Đo nhiệt độ không khí cần đặt nhiệt kế trong bóng râm thoáng gió', 'Measuring air temperature requires ventilated shade'),
      lines: [
        B('Muốn đo nhiệt độ không khí, cần đặt nhiệt kế trong bóng râm thoáng gió, không chạm vào tường hay mặt đất và chờ cột chất lỏng đứng yên rồi mới đọc.',
          'To measure air temperature, place the thermometer in ventilated shade, away from walls or ground, and wait for the liquid to settle before reading.'),
        B('Khi đặt ngoài nắng, ánh nắng chiếu thẳng vào thân nhiệt kế và hơi nóng từ sân xi măng hay bãi cỏ bốc lên làm số đo cao hơn nhiệt độ không khí thật.',
          'In direct sunlight, rays heat the thermometer and hot concrete or grass radiates extra heat, pushing the reading above the real air temperature.'),
        B('Ngoài đời: trạm khí tượng đặt nhiệt kế trong lều khí tượng màu trắng có khe thoáng gió, cao từ 125 cm đến 200 cm trên mặt đất. Trưa nắng sân xi măng rất nóng nên không đi chân trần.',
          'In real life: weather stations place thermometers inside white louvered shelters 125 cm to 200 cm above the ground. Sunny noon concrete gets very hot, so do not walk barefoot.')
      ],
      limit: B('Số °C trong bài là số giả sử cho một ngày nắng nhẹ gió. Ngày nhiều mây hoặc có gió mạnh, mức chênh lệch giữa ngoài nắng và bóng râm sẽ nhỏ hơn so với bảng này.',
        'These °C values are simulated for a sunny, calm day. On cloudy or windy days, the gap between sun and shade is smaller than in this table.')
    },
    transfer: [
      {
        id: 'xp-ts-diff',
        question: B('Lúc 16 giờ, nhiệt kế ngoài nắng trên sân xi măng chỉ 37 °C, còn nhiệt kế trong bóng râm chỉ 31 °C (số giả sử). Nhiệt kế trên sân xi măng chỉ cao hơn nhiệt kế trong bóng râm bao nhiêu độ C?',
          'At 16:00, the thermometer in the sun on concrete reads 37 °C, while the shaded thermometer reads 31 °C (simulated). How many °C higher is the concrete reading than the shaded reading?'),
        options: [
          { text: B('6 °C', '6 °C') },
          { text: B('68 °C', '68 °C'),
            hint: B('Tìm phần cao hơn là tìm hiệu giữa hai số đo, không phải cộng hai nhiệt độ lại.',
              'Finding how much higher means taking the difference between the two readings, not adding them.') },
          { text: B('4 °C', '4 °C'),
            hint: B('Con kiểm tra lại phép trừ giữa số đo trên sân xi măng và số đo trong bóng râm lúc 16 giờ nhé.',
              'Recheck the subtraction between the concrete reading and the shade reading at 16:00.') },
          { text: B('7 °C', '7 °C'),
            hint: B('Con đếm kỹ từ số đo trong bóng râm lên tới số đo trên sân xi măng để không lệch 1 độ nhé.',
              'Count carefully from the shade reading up to the concrete reading so you are not off by 1 degree.') }
        ],
        correct: 0,
        proof: B('Nhiệt kế trên sân xi măng chỉ cao hơn nhiệt kế trong bóng râm là 37 − 31 = 6 °C.',
          'The concrete thermometer reads 37 − 31 = 6 °C higher than the shaded thermometer.')
      },
      {
        id: 'xp-ts-error',
        question: B('Tí đặt nhiệt kế trên bậu cửa sổ có nắng chiếu vào, đọc 39 °C rồi ghi: "Nhiệt độ không khí hôm nay là 39 °C." Nhận xét nào đúng?',
          'Ti puts a thermometer on a sunny windowsill, reads 39 °C, and writes: "Today’s air temperature is 39 °C." Which statement is right?'),
        options: [
          { text: B('Chưa đúng, nhiệt kế bị nắng chiếu nên chỉ cao hơn nhiệt độ không khí; cần đặt trong bóng râm thoáng gió',
            'Not right; direct sun makes it read higher than the air temperature; place it in ventilated shade') },
          { text: B('Đúng rồi, đặt ở bậu cửa sổ vẫn ở trong nhà nên đo đúng nhiệt độ không khí ngoài trời',
            'Right; a windowsill is indoors so it accurately measures outdoor air temperature'),
            hint: B('Dù ở bậu cửa sổ, khi nắng chiếu trực tiếp vào thân nhiệt kế thì nhiệt kế vẫn bị làm nóng thêm.',
              'Even on a windowsill, direct sunlight hitting the thermometer heats it up.') },
          { text: B('Chưa đúng, đặt ngoài nắng làm nhiệt kế bị gió thổi nên chỉ thấp hơn nhiệt độ không khí',
            'Not right; sunlight brings wind that makes the thermometer read lower than air temperature'),
            hint: B('Ánh nắng chiếu vào làm nóng thân nhiệt kế, nên số đo sẽ tăng lên chứ không giảm xuống.',
              'Direct sunlight warms the thermometer, pushing the reading higher rather than lower.') },
          { text: B('Đúng rồi, mọi nhiệt kế còn hoạt động tốt đều chỉ đúng nhiệt độ không khí dù đặt ở đâu',
            'Right; any working thermometer shows the true air temperature no matter where you put it'),
            hint: B('Cùng một nhiệt kế nhưng đặt ngoài nắng và đặt trong bóng râm cho hai số đo khác hẳn nhau.',
              'The very same thermometer gives very different readings in direct sun versus ventilated shade.') }
        ],
        correct: 0,
        proof: B('Ánh nắng chiếu trực tiếp làm nhiệt kế nóng hơn không khí xung quanh; muốn đo nhiệt độ không khí cần đặt trong bóng râm thoáng gió.',
          'Direct sunlight heats the thermometer above the surrounding air; measuring air temperature requires ventilated shade.')
      },
      {
        id: 'xp-ts-place',
        question: B('Muốn đo nhiệt độ không khí ở sân trường, nên đặt nhiệt kế ở đâu?',
          'To measure the air temperature in the schoolyard, where should you place the thermometer?'),
        options: [
          { text: B('Trong bóng râm thoáng gió, cao ngang ngực, không chạm tường hay mặt đất',
            'In ventilated shade, chest-high, not touching walls or the ground') },
          { text: B('Đặt nằm trực tiếp trên mặt sân xi măng giữa trưa nắng',
            'Lying directly on sunny concrete at noon'),
            hint: B('Mặt sân xi măng giữa trưa nắng rất nóng và nắng chiếu thẳng vào nhiệt kế, làm số đo cao hơn nhiệt độ không khí nhiều.',
              'Noon concrete is very hot and direct sun hits the thermometer, pushing the reading well above air temperature.') },
          { text: B('Áp sát vào bức tường đang bị nắng chiếu thẳng',
            'Pressed flat against a sunlit wall'),
            hint: B('Bức tường ngoài nắng hấp thụ nhiệt rất nóng và truyền nhiệt sang nhiệt kế.',
              'A sunlit wall absorbs heat and conducts it into the thermometer.') },
          { text: B('Bỏ kín trong một chiếc hộp đóng nắp để ngoài nắng',
            'Sealed inside a closed box left in the sun'),
            hint: B('Hộp kín ngoài nắng không thoáng gió, không khí bên trong bị giữ nhiệt nên nóng hơn không khí bên ngoài.',
              'A closed box in the sun blocks airflow and traps heat, making the inside hotter than outside air.') }
        ],
        correct: 0,
        proof: B('Đặt nhiệt kế trong bóng râm thoáng gió, cách mặt đất và không chạm tường giúp nhiệt kế đo đúng nhiệt độ không khí thay vì nhiệt từ nắng hay mặt sân.',
          'Placing the thermometer in ventilated shade, off the ground and away from walls, measures true air temperature rather than sun or surface heat.')
      }
    ],
    done: B('Muốn đo đúng nhiệt độ không khí, cần đặt nhiệt kế trong bóng râm thoáng gió, không chạm tường hay mặt đất và chờ cột chất lỏng đứng yên; đặt ngoài nắng hay trên sân xi măng nóng làm số đo cao hơn nhiệt độ không khí thật.',
      'To measure true air temperature, place the thermometer in ventilated shade, away from walls or ground, and wait for the liquid to settle; direct sun or hot concrete pushes readings above the real air temperature.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
