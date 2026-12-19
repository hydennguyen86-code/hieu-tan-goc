/* Phòng thử · TNXH 3 · s3-mountain-cool · bài s3-mountain-heights · kỹ năng s3-mh-numbers (Lô VD-9).
 * Climbing higher makes air thinner and cooler (~6 °C cooler per 1 000 m, rounded average),
 * even though the peak is slightly closer to the Sun (negligible compared to Earth-Sun distance).
 * Simulated data ("Số giả sử"), °C:
 *   foot 30 °C: 0 m -> 30, 1 000 m -> 24 (-6), 2 000 m -> 18 (-12), 3 000 m -> 12 (-18)
 *   foot 25 °C: 0 m -> 25, 1 000 m -> 19 (-6), 2 000 m -> 13 (-12), 3 000 m ->  7 (-18)
 *   foot 20 °C: 0 m -> 20, 1 000 m -> 14 (-6), 2 000 m ->  8 (-12), 3 000 m ->  2 (-18)
 * Grade 3 rules: font-size >= 22 in 400 px viewBox; no %, no decimals, no >=/<=.
 * Hints never write out the calculation to the answer (luật 19).
 * Question ids xp-mc-* are new and appear in no lesson.
 * Nguồn tham khảo: REPO-GOC commit 8f71218 (lessons/s3-mountain-heights/lesson.js, độ cao Phan-xi-păng 3 143 m theo Bộ TN&MT 2010), SGK TNXH 3 KNTT (độ cao Sa Pa và Đà Lạt khoảng 1 500 m), trang giáo dục khí tượng NOAA SciJinks / Met Office về mức giảm nhiệt theo độ cao trong tầng đối lưu (đọc ngày 19/12/2026, làm tròn 6 °C mỗi 1 000 m cho lớp 3, không sao chép nguyên văn); lời, số giả sử, câu hỏi và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BLUE = '#0369a1', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#b91c1c';

  function fmtViM(h) {
    if (h === 0) return '0 m';
    return (h / 1000) + ' 000 m';
  }
  function fmtEnM(h) {
    if (h === 0) return '0 m';
    return (h / 1000) + ',000 m';
  }
  function calcTemp(foot, height) { return foot - (height / 1000) * 6; }
  function calcDrop(height) { return (height / 1000) * 6; }

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  // Altitude geometry: 0 m at y=292, 1000 m at 230, 2000 m at 168, 3000 m at 106 (62 px per 1000 m).
  function altY(h) { return 292 - (h / 1000) * 62; }
  function hikerX(h) { return 96 + (h / 3000) * 126; }

  // Thermometer geometry: 0 °C at y=292, 35 °C at y=82 -> 6 px per °C. Bulb at y=306.
  function tempY(t) { return 292 - t * 6; }

  function drawMountain(height, showHiker) {
    var s = '<rect x="14" y="64" width="234" height="254" rx="12" fill="#e0f2fe" stroke="#cbd5e1" stroke-width="2"/>';
    // Sun in top-left corner, far from the peak on the right
    s += '<circle cx="42" cy="84" r="11" fill="#facc15" stroke="#d97706" stroke-width="2"/>';
    // Mountain polygon rising from left foot (92,292) to right peak (222,106)
    s += '<polygon points="92,292 222,106 244,292" fill="#86efac" stroke="#15803d" stroke-width="2.2"/>';
    // Horizontal altitude ticks every 1 000 m
    var alts = [0, 1000, 2000, 3000];
    for (var i = 0; i < alts.length; i++) {
      var a = alts[i];
      var y = altY(a);
      s += '<line data-alt="' + a + '" x1="88" y1="' + y + '" x2="240" y2="' + y + '" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>';
      s += '<text x="82" y="' + (y + 7) + '" font-size="22" font-weight="800" fill="' + INK + '" text-anchor="end">' + (a === 0 ? '0' : (a / 1000) + ' 000') + '</text>';
    }
    if (showHiker) {
      var hx = hikerX(height);
      var hy = altY(height);
      s += '<g data-hiker-alt="' + height + '" data-hiker-y="' + hy + '">';
      s += '<circle cx="' + hx + '" cy="' + (hy - 14) + '" r="7" fill="#ea580c" stroke="#7c2d12" stroke-width="2"/>';
      s += '<line x1="' + hx + '" y1="' + (hy - 7) + '" x2="' + hx + '" y2="' + hy + '" stroke="#7c2d12" stroke-width="3.5" stroke-linecap="round"/>';
      s += '</g>';
    }
    return s;
  }

  function drawThermometer(temp, accent) {
    var topY = tempY(temp);
    var liqH = 306 - topY;
    var s = '<rect x="256" y="64" width="130" height="254" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    // Outer glass tube
    s += '<rect x="322" y="74" width="20" height="230" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="2.2"/>';
    // 36 countable 1 °C ticks (0..35 °C)
    for (var t = 0; t <= 35; t++) {
      var y = tempY(t);
      var major = t % 5 === 0;
      var x2 = major ? 356 : 349;
      s += '<line data-tick="' + t + '" x1="342" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="#334155" stroke-width="' + (major ? '2.2' : '1.1') + '"/>';
      if (major) {
        s += '<text x="314" y="' + (y + 7) + '" font-size="22" font-weight="800" fill="' + INK + '" text-anchor="end">' + t + '</text>';
      }
    }
    // Proportional liquid column
    s += '<rect data-liquid="' + temp + '" data-liquid-h="' + liqH + '" x="327" y="' + topY + '" width="10" height="' + liqH + '" rx="5" fill="' + accent + '"/>';
    s += '<circle cx="332" cy="304" r="12" fill="' + accent + '" stroke="#64748b" stroke-width="2"/>';
    return s;
  }

  function drawBase() {
    var s = '<rect width="400" height="412" rx="14" fill="#f8fafc"/>';
    s += T(200, 28, 'Chân núi 30 °C · Đỉnh 3 000 m', 'Foot 30 °C · Peak 3,000 m', { size: 22, weight: 800, fill: INK, anchor: 'middle' });
    s += drawMountain(0, true);
    s += drawThermometer(30, ORANGE);

    s += '<rect x="14" y="330" width="372" height="68" rx="10" fill="#fee2e2" stroke="#fca5a5" stroke-width="2"/>';
    s += T(200, 356, 'Bin: Lên cao gần Mặt Trời sẽ nóng', 'Bin: Closer to Sun means hotter', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    return svg(400, 412, s);
  }

  function drawModel(foot, height) {
    var temp = calcTemp(foot, height);
    var drop = calcDrop(height);
    var accent = temp <= 10 ? BLUE : (temp <= 20 ? GREEN : ORANGE);

    var s = '<rect width="400" height="456" rx="14" fill="#f8fafc"/>';
    s += T(200, 28, 'Chân ' + foot + ' °C · Cao ' + fmtViM(height) + ' (giả sử)',
      'Foot ' + foot + ' °C · ' + fmtEnM(height) + ' high (sim.)',
      { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    s += drawMountain(height, true);
    s += drawThermometer(temp, accent);

    // Bottom readout card
    s += '<rect x="14" y="330" width="372" height="114" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(200, 358, 'Nhiệt độ không khí: ' + temp + ' °C',
      'Air temperature: ' + temp + ' °C',
      { size: 22, weight: 800, fill: accent, anchor: 'middle' });
    if (height === 0) {
      s += T(200, 414, 'Tại chân núi (0 m)', 'At the mountain foot (0 m)',
        { size: 22, weight: 700, fill: GREEN, anchor: 'middle' });
    } else {
      s += T(200, 414, 'Lạnh hơn chân núi ' + drop + ' °C', drop + ' °C cooler than the foot',
        { size: 22, weight: 700, fill: BLUE, anchor: 'middle' });
    }
    return svg(400, 456, s);
  }

  KL.labs.define({
    id: 's3-mountain-cool',
    lesson: 's3-mountain-heights',
    skill: 's3-mh-numbers',
    minutes: [1, 3, 2],
    use: B('Đổi nhiệt độ chân núi và độ cao leo lên để thấy càng lên núi cao, không khí càng loãng và càng lạnh hơn so với chân núi.',
      'Change the foot temperature and altitude to see why air gets thinner and cooler higher up a mountain.'),
    hero: {
      tag: B('Nhiệt độ trên núi cao', 'Temperature on high mountains'),
      question: B('Lên núi cao thì gần Mặt Trời hơn, vậy có nóng hơn không?',
        'Climbing a high mountain puts you closer to the Sun, so is it hotter?'),
      lead: B('Đổi nhiệt độ chân núi và độ cao (số giả sử) rồi xem người leo núi và cột nhiệt kế thay đổi thế nào.',
        'Change the foot temperature and altitude (simulated), then watch the climber and thermometer change.')
    },
    base: {
      text: B('Đoàn leo núi xuất phát ở chân núi lúc trời 30 °C (số giả sử). Bin nói: "Lên đỉnh núi cao 3 000 m là gần Mặt Trời hơn, chắc nóng hơn chân núi."',
        'A hiking group starts at the mountain foot when it is 30 °C (simulated). Bin says: "At 3,000 m we are closer to the Sun, so it must be hotter than the foot."'),
      draw: drawBase,
      alt: B('Sườn núi có các vạch độ cao từ 0 đến 3 000 m, nhiệt kế ở 30 °C và câu nói của Bin rằng lên cao sẽ nóng hơn.',
        'A mountain slope marked from 0 to 3,000 m, a thermometer at 30 °C, and Bin’s claim that higher up is hotter.')
    },
    predict: {
      question: B('Lên cao 3 000 m, trời thế nào so với chân núi?',
        'At 3,000 m high, how is the air compared to the foot of the mountain?'),
      options: [
        B('Lạnh hơn nhiều so với chân núi', 'Much cooler than the foot'),
        B('Nóng hơn so với chân núi', 'Hotter than the foot'),
        B('Như nhau, không đổi', 'The same, unchanged')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi nhiệt độ chân núi và độ cao', 'Change foot temperature and altitude'),
      keep: B('Giữ mức giảm nhiệt trung bình làm tròn là khoảng 6 °C mỗi khi lên cao thêm 1 000 m (số liệu giả sử).',
        'Keep the rounded average cooling rate of about 6 °C per 1,000 m climbed (simulated values).'),
      controls: [
        {
          id: 'foot', kind: 'choice',
          label: B('Nhiệt độ chân núi', 'Foot temperature'),
          values: [20, 25, 30], start: 30,
          text: function (t) { return B(t + ' °C', t + ' °C'); },
          spec: {
            change: B('nhiệt độ không khí ở chân núi', 'air temperature at the mountain foot'),
            unit: B('°C', '°C'),
            range: B('20, 25 hoặc 30 °C', '20, 25, or 30 °C'),
            keep: B('độ cao đang chọn và mức giảm khoảng 6 °C mỗi 1 000 m', 'selected altitude and about 6 °C drop per 1,000 m'),
            rule: B('cùng độ cao, chân núi lạnh hơn thì trên núi cũng lạnh hơn so với ngày chân núi nóng',
              'at the same altitude, a cooler foot means a cooler peak than on a hotter day')
          }
        },
        {
          id: 'height', kind: 'choice',
          label: B('Độ cao leo lên', 'Altitude climbed'),
          values: [0, 1000, 2000, 3000], start: 3000,
          text: function (h) { return B(fmtViM(h), fmtEnM(h)); },
          spec: {
            change: B('độ cao so với chân núi', 'altitude above the foot'),
            unit: B('m', 'm'),
            range: B('0, 1 000, 2 000 hoặc 3 000 m', '0, 1,000, 2,000, or 3,000 m'),
            keep: B('nhiệt độ chân núi đang chọn và mức giảm khoảng 6 °C mỗi 1 000 m', 'selected foot temperature and about 6 °C drop per 1,000 m'),
            rule: B('cùng nhiệt độ chân núi trong bảng này, mỗi khi lên cao thêm 1 000 m thì nhiệt độ không khí giảm khoảng 6 °C so với mức thấp hơn liền trước',
              'for the same foot temperature in this table, every 1,000 m climbed lowers the air temperature by about 6 °C')
          }
        }
      ],
      draw: function (v) { return drawModel(v.foot, v.height); },
      alt: function (v) {
        var temp = calcTemp(v.foot, v.height);
        return B('Người leo núi ở độ cao ' + fmtViM(v.height) + ' với chân núi ' + v.foot + ' °C; nhiệt kế vạch 1 °C đếm được chỉ ' + temp + ' °C.',
          'Climber at ' + fmtEnM(v.height) + ' with foot at ' + v.foot + ' °C; thermometer with countable 1 °C ticks reads ' + temp + ' °C.');
      },
      readout: function (v) {
        var temp = calcTemp(v.foot, v.height);
        var drop = calcDrop(v.height);
        var lines = [
          B('Chân núi ' + v.foot + ' °C, ở độ cao ' + fmtViM(v.height) + ': nhiệt độ không khí khoảng ' + temp + ' °C (số giả sử).',
            'Foot ' + v.foot + ' °C, at ' + fmtEnM(v.height) + ': air temperature is about ' + temp + ' °C (simulated).')
        ];
        if (v.height === 0) {
          lines.push(B('Đây là chân núi (0 m), nên nhiệt độ bằng đúng nhiệt độ chân núi ' + v.foot + ' °C.',
            'This is the mountain foot (0 m), so the temperature equals the foot temperature of ' + v.foot + ' °C.'));
        } else {
          lines.push(B('Ở độ cao ' + fmtViM(v.height) + ', trời lạnh hơn chân núi ' + drop + ' °C (mỗi 1 000 m giảm khoảng 6 °C).',
            'At ' + fmtEnM(v.height) + ', the air is ' + drop + ' °C cooler than at the foot (about 6 °C cooler per 1,000 m).'));
        }
        return lines;
      }
    },
    explain: {
      title: B('Càng lên núi cao, không khí càng loãng và càng lạnh hơn chân núi', 'Higher up a mountain, air gets thinner and cooler than at the foot'),
      lines: [
        B('Càng lên cao, không khí càng loãng và giữ nhiệt kém hơn nên nhiệt độ giảm trung bình khoảng 6 °C mỗi khi lên cao 1 000 m (số làm tròn).',
          'Higher up, air is thinner and holds less heat, cooling by about 6 °C on average for each 1,000 m climbed (rounded).'),
        B('Mặt Trời ở rất, rất xa Trái Đất, nên leo cao thêm vài nghìn mét không làm ta gần Mặt Trời hơn đáng kể.',
          'The Sun is enormously far from Earth, so climbing a few thousand meters does not bring you noticeably closer to it.'),
        B('Ngoài đời: Sa Pa và Đà Lạt đều cao khoảng 1 500 m nên mát mẻ hơn vùng đồng bằng như Hà Nội; leo đỉnh Phan-xi-păng (cao 3 143 m) nên mang áo ấm dù dưới chân núi trời nóng.',
          'In real life: Sa Pa and Da Lat sit around 1,500 m high and stay cooler than lowland Hanoi; climbing Fansipan (3,143 m) calls for warm clothes even when the foot is hot.')
      ],
      limit: B('Con số giảm 6 °C mỗi 1 000 m là mức trung bình làm tròn; khi trời nắng gắt, có gió mạnh hay đổi mùa thì mức giảm thật sẽ khác. Số liệu chân núi trong bài là số giả sử.',
        'The 6 °C drop per 1,000 m is a rounded average; strong sun, wind, or seasons change the real drop. Foot temperatures here are simulated.')
    },
    transfer: [
      {
        id: 'xp-mc-calc',
        question: B('Chân núi có nhiệt độ 28 °C (số giả sử). Lên cao 2 000 m, biết mỗi 1 000 m không khí lạnh đi khoảng 6 °C. Trên độ cao 2 000 m trời khoảng bao nhiêu độ C?',
          'The mountain foot is 28 °C (simulated). Climbing 2,000 m cools the air by about 6 °C per 1,000 m. About what is the temperature at 2,000 m?'),
        options: [
          { text: B('16 °C', '16 °C') },
          { text: B('22 °C', '22 °C'),
            hint: B('Mức giảm 6 °C mới là cho 1 000 m đầu tiên. Ở đây leo lên tới 2 000 m, con tính đủ cả hai chặng nhé.',
              'Dropping 6 °C is only for the first 1,000 m. Here you climb 2,000 m, so count both steps.') },
          { text: B('40 °C', '40 °C'),
            hint: B('Càng lên cao trời càng lạnh hơn chân núi, nên phải trừ bớt đi chứ không cộng thêm vào nhiệt độ chân núi.',
              'Higher up is cooler than the foot, so you subtract the drop instead of adding it.') },
          { text: B('26 °C', '26 °C'),
            hint: B('Con xem lại số độ giảm ứng với mỗi 1 000 m độ cao thay vì trừ số 2.',
              'Check how many degrees the air cools for each 1,000 m instead of subtracting 2.') }
        ],
        correct: 0,
        proof: B('Lên cao 2 000 m lạnh đi khoảng 2 × 6 = 12 °C, nên nhiệt độ khoảng 28 − 12 = 16 °C.',
          'Climbing 2,000 m cools by about 2 × 6 = 12 °C, giving about 28 − 12 = 16 °C.')
      },
      {
        id: 'xp-mc-error',
        question: B('Tí nói: "Đỉnh núi gần Mặt Trời hơn nên trên đỉnh núi nóng hơn dưới chân núi." Nhận xét nào đúng?',
          'Ti says: "A mountain peak is closer to the Sun, so the peak is hotter than the foot." Which statement is right?'),
        options: [
          { text: B('Sai, càng lên cao không khí càng lạnh; lên núi gần Mặt Trời hơn không đáng kể',
            'Wrong; higher air is cooler, and climbing a mountain brings you negligibly closer to the Sun') },
          { text: B('Đúng, đỉnh núi cao hơn đồng bằng nên nhận nắng gần Mặt Trời hơn và nóng hơn',
            'Right; peaks are taller than plains so they sit closer to the Sun and get hotter'),
            hint: B('Mặt Trời cách Trái Đất rất xa, nên độ cao vài nghìn mét của ngọn núi hầu như không làm khoảng cách tới Mặt Trời thay đổi.',
              'The Sun is extremely far away, so a few thousand meters of mountain height barely changes the distance.') },
          { text: B('Sai, trên đỉnh núi và dưới chân núi lúc nào cũng có nhiệt độ bằng nhau',
            'Wrong; the peak and the foot always have the exact same temperature'),
            hint: B('Trong phòng thử, khi lên cao dần thì cột nhiệt kế hạ thấp dần so với chân núi.',
              'In the lab, the thermometer liquid drops steadily as you climb above the foot.') },
          { text: B('Đúng, chỉ có ban đêm trên núi mới mát còn ban ngày nóng hơn chân núi',
            'Right; mountains are cool only at night and hotter than the foot by day'),
            hint: B('Ngay cả giữa trưa nắng, không khí loãng trên núi cao vẫn lạnh hơn nhiều so với dưới chân núi.',
              'Even at sunny noon, thinner air high up stays much cooler than at the foot.') }
        ],
        correct: 0,
        proof: B('Mặt Trời ở rất xa nên lên núi không gần Mặt Trời hơn đáng kể; càng lên cao không khí càng loãng và lạnh hơn chân núi.',
          'The Sun is so far away that mountain height is negligible; higher air is thinner and cooler than at the foot.')
      },
      {
        id: 'xp-mc-pack',
        question: B('Mùa hè, cả nhà đi leo một ngọn núi cao 3 000 m. Dưới chân núi trời nóng 30 °C. Nên chuẩn bị gì?',
          'In summer, a family hikes a 3,000 m mountain. It is 30 °C at the foot. What should they pack?'),
        options: [
          { text: B('Mang thêm áo ấm, vì trên đỉnh lạnh hơn chân núi nhiều',
            'Pack warm clothes, because the peak is much cooler than the foot') },
          { text: B('Chỉ mặc áo cộc vì dưới chân núi trời đang rất nóng',
            'Wear only short sleeves because it is very hot at the foot'),
            hint: B('Nhiệt độ trên đỉnh núi cao 3 000 m giảm mạnh so với dưới chân núi nên mặc áo cộc sẽ bị lạnh.',
              'The temperature at 3,000 m is much lower than at the foot, so short sleeves will be cold.') },
          { text: B('Mang quạt vì lên cao gần Mặt Trời sẽ nóng hơn chân núi',
            'Bring fans because getting closer to the Sun makes it hotter than the foot'),
            hint: B('Càng lên núi cao trời càng lạnh hơn chân núi chứ không nóng hơn.',
              'Higher up a mountain is cooler than the foot, not hotter.') },
          { text: B('Không cần chuẩn bị gì vì núi cao có thời tiết giống hệt đồng bằng',
            'Prepare nothing because high mountains have the exact same weather as lowlands'),
            hint: B('Chênh lệch độ cao 3 000 m làm nhiệt độ trên đỉnh thấp hơn nhiều so với đồng bằng hay chân núi.',
              'A 3,000 m climb makes the peak far cooler than lowlands or the foot.') }
        ],
        correct: 0,
        proof: B('Ở độ cao 3 000 m, nhiệt độ thấp hơn chân núi khoảng 18 °C (từ 30 °C xuống khoảng 12 °C), nên cần mang thêm áo ấm.',
          'At 3,000 m, the air is about 18 °C cooler than the foot (from 30 °C down to about 12 °C), so warm clothes are needed.')
      }
    ],
    done: B('Càng lên núi cao, không khí càng loãng và càng lạnh hơn chân núi (trung bình khoảng 6 °C mỗi 1 000 m, số làm tròn). Lên núi gần Mặt Trời hơn không đáng kể nên đi núi cao nên chuẩn bị áo ấm.',
      'Higher up a mountain, air gets thinner and cooler than at the foot (about 6 °C per 1,000 m on average, rounded). Climbing brings you negligibly closer to the Sun, so pack warm clothes.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
