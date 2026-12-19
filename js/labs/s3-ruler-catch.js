/* Phòng thử · TNXH 3 · s3-ruler-catch · bài s3-nervous · kỹ năng s3-nv-apply (Lô VD-8).
 * Ruler-drop reaction game: distraction (talking or looking at a phone) usually slows reaction,
 * and 1 trial can mislead because of luck (trial 2 reversal: talk 14 cm < focus 15 cm).
 * Simulated data ("Số giả sử"), 30 cm ruler with 0 cm at the bottom (smaller cm = faster catch):
 *   focus: [12, 15, 12] -> totals 12, 27, 39 cm
 *   talk:  [18, 14, 19] -> totals 18, 32, 51 cm (diff vs focus: +6, +5, +12 cm)
 *   phone: [24, 20, 25] -> totals 24, 44, 69 cm (diff vs focus: +12, +17, +30 cm)
 * Grade 3 rules: font-size >= 22 in 400 px viewBox; no %, no decimals, no >=/<=.
 * Hints never write out the calculation to the answer (luật 19).
 * Question ids xp-rc-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Tự nhiên và Xã hội 3 KNTT Bài 22 (Cơ quan thần kinh), REPO-GOC commit 8f71218 (lessons/s3-nervous/lesson.js); trò bắt thước rơi (ruler-drop reaction test) phổ biến trong giáo dục khoa học phổ thông; lời, số giả sử, câu hỏi và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BLUE = '#0369a1', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#b91c1c';

  var SERIES = {
    focus: [12, 15, 12],
    talk:  [18, 14, 19],
    phone: [24, 20, 25]
  };
  var LABELS = {
    focus: B('Tập trung', 'Focused'),
    talk:  B('Nói chuyện', 'Talking'),
    phone: B('Nhìn điện thoại', 'Looking at phone')
  };
  var COLORS = {
    focus: GREEN,
    talk:  ORANGE,
    phone: RED
  };
  var STATES = ['focus', 'talk', 'phone'];

  function sumFirst(arr, n) {
    var total = 0;
    for (var i = 0; i < n; i++) total += arr[i];
    return total;
  }

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  // Ruler geometry: 0 cm at y=310 (bottom), 30 cm at y=70 (top), 8 px per cm.
  function rulerY(cm) { return 310 - cm * 8; }

  function drawRuler(ox, curCm, accent) {
    var s = '<g transform="translate(' + ox + ' 0)">';
    s += '<rect x="52" y="64" width="38" height="252" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>';
    for (var cm = 0; cm <= 30; cm++) {
      var y = rulerY(cm);
      var major = cm % 5 === 0;
      var x2 = major ? 76 : 66;
      s += '<line data-tick="' + cm + '" x1="52" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="#78350f" stroke-width="' + (major ? '2.2' : '1.2') + '"/>';
      if (major) {
        s += '<text x="44" y="' + (y + 7) + '" font-size="22" font-weight="800" fill="' + INK + '" text-anchor="end">' + cm + '</text>';
      }
    }
    if (curCm !== null && curCm !== undefined) {
      var py = rulerY(curCm);
      s += '<polygon data-pointer="' + curCm + '" points="92,' + py + ' 112,' + (py - 9) + ' 112,' + (py + 9) + '" fill="' + accent + '"/>';
      s += '<line x1="52" y1="' + py + '" x2="92" y2="' + py + '" stroke="' + accent + '" stroke-width="3"/>';
    }
    s += '</g>';
    return s;
  }

  function drawBase() {
    var s = '<rect width="400" height="412" rx="14" fill="#f8fafc"/>';
    s += T(200, 28, 'Trò bắt thước 30 cm (giả sử)', '30 cm ruler catch (sim.)', { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Ruler on left showing 14 cm
    s += drawRuler(8, 14, ORANGE);

    // Right explanation box
    s += '<rect x="138" y="76" width="246" height="198" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(261, 108, 'Mới thử 1 lần:', 'Only 1 trial:', { size: 22, weight: 800, fill: INK, anchor: 'middle' });
    s += T(261, 162, 'Vạch nhỏ = bắt nhanh', 'Lower cm = faster', { size: 22, weight: 700, fill: GREEN, anchor: 'middle' });
    s += T(261, 218, 'Thử 1 lần nói chuyện', '1 trial while talking', { size: 22, weight: 700, fill: ORANGE, anchor: 'middle' });

    // Bin's claim box
    s += '<rect x="18" y="330" width="364" height="66" rx="10" fill="#fee2e2" stroke="#fca5a5" stroke-width="2"/>';
    s += T(200, 356, 'Bin: Nói chuyện không chậm hơn', 'Bin: Talking is not slower', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    return svg(400, 412, s);
  }

  function drawModel(state, trials) {
    var curCm = SERIES[state][trials - 1];
    var curTotal = sumFirst(SERIES[state], trials);
    var accent = COLORS[state];
    var s = '<rect width="400" height="456" rx="14" fill="#f8fafc"/>';
    s += T(200, 28, LABELS[state].vi + ' · ' + trials + ' lần (giả sử)',
      LABELS[state].en + ' · ' + trials + (trials === 1 ? ' trial' : ' trials') + ' (sim.)',
      { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Left: 0..30 cm ruler with pointer at current trial's cm
    s += drawRuler(0, curCm, accent);

    // Right: proportional total comparison bars across all 3 states at the same trial count
    s += '<rect x="128" y="64" width="258" height="252" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    var rowYs = [94, 174, 254];
    var maxBarW = 148;
    var maxTotal = 70; // max possible total is 69 cm
    for (var i = 0; i < STATES.length; i++) {
      var st = STATES[i];
      var tot = sumFirst(SERIES[st], trials);
      var barW = Math.round((tot / maxTotal) * maxBarW);
      var ry = rowYs[i];
      var selected = st === state;
      s += T(140, ry, LABELS[st].vi, LABELS[st].en, {
        size: 22, weight: selected ? 800 : 700, fill: selected ? COLORS[st] : INK, anchor: 'start'
      });
      s += '<rect x="140" y="' + (ry + 28) + '" width="' + maxBarW + '" height="18" rx="5" fill="#f1f5f9"/>';
      s += '<rect data-bar="' + st + '" data-total="' + tot + '" x="140" y="' + (ry + 28) + '" width="' + barW + '" height="18" rx="5" fill="' + COLORS[st] + '"' + (selected ? ' stroke="#0f172a" stroke-width="2"' : '') + '/>';
      s += '<text x="376" y="' + (ry + 44) + '" font-size="22" font-weight="800" fill="' + (selected ? COLORS[st] : MUTED) + '" text-anchor="end">' + tot + ' cm</text>';
    }

    // Bottom readout card
    s += '<rect x="18" y="330" width="364" height="110" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(200, 358, 'Lần ' + trials + ': ' + curCm + ' cm · Tổng: ' + curTotal + ' cm',
      'Trial ' + trials + ': ' + curCm + ' cm · Total: ' + curTotal + ' cm',
      { size: 22, weight: 800, fill: accent, anchor: 'middle' });
    s += T(200, 412, 'Mũi tên chỉ lần ' + trials + ' trên thước',
      'Arrow marks trial ' + trials + ' on ruler',
      { size: 22, weight: 700, fill: MUTED, anchor: 'middle' });

    return svg(400, 456, s);
  }

  KL.labs.define({
    id: 's3-ruler-catch',
    lesson: 's3-nervous',
    skill: 's3-nv-apply',
    minutes: [1, 3, 2],
    use: B('Đổi trạng thái chú ý và số lần thử trong trò bắt thước rơi để thấy bị phân tâm thường làm phản ứng chậm hơn và vì sao nên thử nhiều lần rồi so tổng.',
      'Change attention state and number of trials in the ruler-drop test to see how distraction slows reaction and why comparing totals across multiple trials is more reliable.'),
    hero: {
      tag: B('Phản ứng của hệ thần kinh', 'Nervous system reaction'),
      question: B('Vừa nhìn điện thoại vừa làm việc khác thì phản ứng có chậm hơn không? Thử mấy lần mới biết?',
        'Does looking at a phone while doing another task slow reaction? How many trials do we need?'),
      lead: B('Đổi trạng thái và số lần bắt thước (số giả sử) rồi so vạch thước rơi và tổng số cm của ba cách.',
        'Change the attention state and number of trials (simulated), then compare the drop mark and total cm across all three states.')
    },
    base: {
      text: B('Trong trò bắt thước 30 cm, vạch 0 cm ở phía dưới giữa hai ngón tay. Thước rơi càng ít cm nghĩa là bắt càng nhanh. Bin thử 1 lần tập trung và 1 lần vừa nói chuyện, thấy lần nói chuyện rơi ít cm hơn liền nói: "Nói chuyện chẳng làm mình chậm đi."',
        'In the 30 cm ruler-drop game, 0 cm starts at the bottom between the fingers. Fewer cm fallen means a faster catch. Bin tries once focused and once while talking, sees fewer cm while talking, and says: "Talking does not slow me down."'),
      draw: drawBase,
      alt: B('Cây thước 30 cm có các vạch 1 cm đếm được, mũi tên chỉ vạch rơi và câu nói của Bin khi mới thử 1 lần.',
        'A 30 cm ruler with countable 1 cm ticks, a catch-mark arrow, and Bin’s claim after just 1 trial.')
    },
    predict: {
      question: B('Muốn biết nói chuyện có làm bắt thước chậm hơn so với tập trung không, nên làm gì?',
        'To tell whether talking slows ruler catching compared to focusing, what should you do?'),
      options: [
        B('Thử mỗi cách vài lần rồi so tổng', 'Try each way several times and compare totals'),
        B('Tin ngay lần thử đầu', 'Trust the very first trial right away'),
        B('Chỉ thử lúc tập trung', 'Test only while focused')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi trạng thái và số lần thử', 'Change attention state and number of trials'),
      keep: B('Giữ nguyên cùng một người bắt, cùng tay bắt, cùng cây thước 30 cm và thả thước từ cùng độ cao (số liệu giả sử).',
        'Keep the same catcher, same hand, same 30 cm ruler, and same drop height (simulated values).'),
      controls: [
        {
          id: 'state', kind: 'choice',
          label: B('Trạng thái', 'Attention state'),
          values: ['focus', 'talk', 'phone'], start: 'focus',
          text: function (v) { return LABELS[v]; },
          spec: {
            change: B('trạng thái chú ý khi bắt thước', 'attention state while catching the ruler'),
            unit: B('trạng thái (tập trung / nói chuyện / nhìn điện thoại)', 'state (focused / talking / phone)'),
            range: B('tập trung, vừa nói chuyện hoặc vừa nhìn điện thoại', 'focused, talking, or looking at a phone'),
            keep: B('người bắt, tay bắt, cây thước và số lần thử đang chọn', 'catcher, hand, ruler, and chosen number of trials'),
            rule: B('trong 3 lần thử giả sử này, tổng cm rơi khi nói chuyện lớn hơn khi tập trung, còn khi nhìn điện thoại lớn nhất',
              'across these 3 simulated trials, the talking total is larger than focused, and looking at a phone is largest')
          }
        },
        {
          id: 'trials', kind: 'choice',
          label: B('Số lần thử', 'Number of trials'),
          values: [1, 2, 3], start: 1,
          text: function (n) { return B(n + ' lần', n + (n === 1 ? ' trial' : ' trials')); },
          spec: {
            change: B('số lần bắt thước được cộng tổng', 'number of catch trials added into the total'),
            unit: B('lần', 'trials'),
            range: B('1, 2 hoặc 3 lần', '1, 2, or 3 trials'),
            keep: B('người bắt, tay bắt, cây thước và trạng thái đang chọn', 'catcher, hand, ruler, and chosen attention state'),
            rule: B('thử nhiều lần rồi so tổng cùng số lần giúp tránh bị đánh lừa bởi một lần may rủi',
              'testing several times and comparing equal-count totals avoids being misled by one lucky trial')
          }
        }
      ],
      draw: function (v) { return drawModel(v.state, v.trials); },
      alt: function (v) {
        var curCm = SERIES[v.state][v.trials - 1];
        var curTotal = sumFirst(SERIES[v.state], v.trials);
        return B('Thước 30 cm với mũi tên ở vạch ' + curCm + ' cm cho lần thử ' + v.trials + ' khi ' + LABELS[v.state].vi.toLowerCase() + '; tổng ' + v.trials + ' lần là ' + curTotal + ' cm.',
          '30 cm ruler with arrow at ' + curCm + ' cm for trial ' + v.trials + ' while ' + LABELS[v.state].en.toLowerCase() + '; ' + v.trials + '-trial total is ' + curTotal + ' cm.');
      },
      readout: function (v) {
        var arr = SERIES[v.state];
        var curTotal = sumFirst(arr, v.trials);
        var focusTotal = sumFirst(SERIES.focus, v.trials);
        var talkTotal = sumFirst(SERIES.talk, v.trials);
        var phoneTotal = sumFirst(SERIES.phone, v.trials);
        var listStr = arr.slice(0, v.trials).join(' cm, ') + ' cm';
        var lines = [
          B('Các lần đã thử: ' + listStr + '. Tổng ' + v.trials + ' lần là ' + curTotal + ' cm (số giả sử).',
            'Trials so far: ' + listStr + '. Total over ' + v.trials + (v.trials === 1 ? ' trial' : ' trials') + ' is ' + curTotal + ' cm (simulated).')
        ];
        if (v.trials === 2 && v.state !== 'phone') {
          lines.push(B('Lưu ý lần 2: nói chuyện rơi 14 cm, ít hơn tập trung (15 cm) là 1 cm nên nhìn riêng lần 2 dễ hiểu nhầm. Nhưng tổng 2 lần nói chuyện (32 cm) vẫn lớn hơn tổng 2 lần tập trung (27 cm) là 5 cm.',
            'Watch trial 2: talking is 14 cm, 1 cm less than focused (15 cm), so trial 2 alone can mislead. Yet the 2-trial talking total (32 cm) is still 5 cm larger than focused (27 cm).'));
        } else if (v.state === 'focus') {
          lines.push(B('Trong ' + v.trials + ' lần thử này, tổng khi tập trung (' + focusTotal + ' cm) nhỏ hơn tổng khi nói chuyện (' + talkTotal + ' cm) và tổng khi nhìn điện thoại (' + phoneTotal + ' cm).',
            'Across ' + v.trials + (v.trials === 1 ? ' trial' : ' trials') + ', the focused total (' + focusTotal + ' cm) is smaller than talking (' + talkTotal + ' cm) and phone (' + phoneTotal + ' cm).'));
        } else if (v.state === 'talk') {
          var diffT = curTotal - focusTotal;
          lines.push(B('Trong ' + v.trials + ' lần thử này, tổng khi nói chuyện (' + curTotal + ' cm) lớn hơn tổng khi tập trung (' + focusTotal + ' cm) là ' + diffT + ' cm.',
            'Across ' + v.trials + (v.trials === 1 ? ' trial' : ' trials') + ', the talking total (' + curTotal + ' cm) is ' + diffT + ' cm larger than focused (' + focusTotal + ' cm).'));
        } else {
          var diffP = curTotal - focusTotal;
          lines.push(B('Trong ' + v.trials + ' lần thử này, tổng khi nhìn điện thoại (' + curTotal + ' cm) lớn hơn tổng khi tập trung (' + focusTotal + ' cm) là ' + diffP + ' cm.',
            'Across ' + v.trials + (v.trials === 1 ? ' trial' : ' trials') + ', the phone total (' + curTotal + ' cm) is ' + diffP + ' cm larger than focused (' + focusTotal + ' cm).'));
        }
        return lines;
      }
    },
    explain: {
      title: B('Phân tâm thường làm phản ứng chậm hơn; thử nhiều lần mới đáng tin', 'Distraction slows reaction; multiple trials are more reliable'),
      lines: [
        B('Một lần thử có thể gặp may rủi, như ở lần 2 nói chuyện lại rơi ít hơn tập trung 1 cm. Thử nhiều lần rồi so tổng cùng số lần thử sẽ đáng tin hơn so với tin vào 1 lần.',
          'A single trial can be luck, like trial 2 where talking fell 1 cm less than focused. Comparing totals across the same number of trials is far more reliable than trusting 1 trial.'),
        B('Khi vừa nói chuyện hoặc vừa nhìn điện thoại, não phải chia chú ý nên phản ứng thường chậm hơn so với lúc tập trung. Trong 3 lần thử này, tổng nhìn điện thoại lớn nhất (69 cm), rồi tới nói chuyện (51 cm), nhỏ nhất là tập trung (39 cm).',
          'Talking or looking at a phone splits the brain’s attention, so reaction is usually slower than when focused. In these 3 trials, phone has the largest total (69 cm), talking is next (51 cm), and focused is smallest (39 cm).'),
        B('Ngoài đời: không nhìn điện thoại khi sang đường hay đạp xe; không đùa nghịch khi bắt bóng hoặc khi rót nước nóng. Khi tự chơi trò bắt thước, dùng thước nhựa và người thả đứng lệch sang một bên, không đưa thước sát mặt.',
          'In real life: never look at a phone when crossing streets or cycling, and stay focused when catching balls or pouring hot water. Use a plastic ruler and have the dropper stand to the side, away from the face.')
      ],
      limit: B('Số cm trong bài là số giả sử để minh họa. Ngoài đời mỗi người và mỗi lần bắt đều khác nhau. Để so công bằng, người thả cần thả bất ngờ từ cùng độ cao và người bắt dùng cùng một tay.',
        'These cm values are simulated for illustration. Real people and trials vary. For a fair test, drop unexpectedly from the same height while the catcher uses the same hand.')
    },
    transfer: [
      {
        id: 'xp-rc-sum',
        question: B('Na thử bắt thước 3 lần (số giả sử) được 13 cm, 16 cm và 11 cm. Tổng số cm thước rơi trong 3 lần thử của Na là bao nhiêu?',
          'Na tries the ruler catch 3 times (simulated) and gets 13 cm, 16 cm, and 11 cm. What is Na’s total cm over 3 trials?'),
        options: [
          { text: B('40 cm', '40 cm') },
          { text: B('29 cm', '29 cm'),
            hint: B('Con mới cộng hai lần thử đầu, còn thiếu lần thử thứ ba. Hãy cộng đủ cả ba số đo.',
              'That adds only the first two trials and misses the third. Add all three measurements.') },
          { text: B('39 cm', '39 cm'),
            hint: B('Con kiểm tra lại hàng đơn vị khi cộng ba số đo nhé.',
              'Recheck the ones digit when adding the three measurements.') },
          { text: B('30 cm', '30 cm'),
            hint: B('Số này nhỏ hơn tổng ba lần thử của Na. Con cộng lần lượt cả ba số đo rồi kiểm tra lại nhé.',
              'That is smaller than the sum of Na’s three trials. Add all three measurements carefully.') }
        ],
        correct: 0,
        proof: B('Tổng 3 lần thử của Na là 13 + 16 + 11 = 40 cm.',
          'Na’s 3-trial total is 13 + 16 + 11 = 40 cm.')
      },
      {
        id: 'xp-rc-error',
        question: B('Tí thử 1 lần tập trung được 17 cm và 1 lần vừa nhìn điện thoại được 16 cm, rồi nói: "Nhìn điện thoại còn nhanh hơn." Nhận xét nào đúng?',
          'Ti tries once focused (17 cm) and once looking at a phone (16 cm), then says: "Looking at a phone is even faster." Which statement is right?'),
        options: [
          { text: B('Chưa đủ, mỗi cách mới thử một lần nên dễ gặp may rủi; nên thử nhiều lần rồi so tổng',
            'Not enough; each way was tried only once so luck can mislead; try several times and compare totals') },
          { text: B('Đúng rồi, lần nhìn điện thoại rơi ít hơn lần tập trung nên kết luận ngay được',
            'Right; the phone trial fell fewer cm than the focused trial so we can conclude immediately'),
            hint: B('Một lần thử có thể do tình cờ bắt sớm hơn. Con nhớ lại lần 2 trong phòng thử khi nói chuyện rơi ít hơn tập trung nhưng tổng nhiều lần vẫn lớn hơn.',
              'One trial can be pure chance. Recall trial 2 in the lab where talking fell less than focused, yet the multi-trial total was still larger.') },
          { text: B('Đúng rồi, nhìn điện thoại giúp mắt tinh hơn nên tay bắt thước nhanh hơn',
            'Right; looking at a phone sharpens the eyes so the hand catches faster'),
            hint: B('Khi vừa nhìn điện thoại vừa bắt thước, não phải chia sự chú ý cho hai việc cùng lúc nên phản ứng thường chậm đi.',
              'Looking at a phone while catching splits the brain’s attention between two tasks, which usually slows reaction.') },
          { text: B('Chưa đủ, vì thước rơi càng nhiều cm thì phản ứng càng nhanh hơn',
            'Not enough, because more cm fallen means a faster reaction'),
            hint: B('Vạch 0 cm ở phía dưới. Thước rơi càng lâu thì vạch bắt được càng cao, nghĩa là số cm càng lớn thì phản ứng càng chậm.',
              '0 cm is at the bottom. The longer the ruler falls, the higher the mark, so larger cm means a slower reaction.') }
        ],
        correct: 0,
        proof: B('Mỗi cách mới thử 1 lần nên chưa đủ căn cứ; một lần may rủi không thay cho kết quả của nhiều lần thử cộng tổng.',
          'One trial per condition is not enough evidence; one lucky catch cannot replace comparing totals across multiple trials.')
      },
      {
        id: 'xp-rc-fair',
        question: B('Cách nào dưới đây so sánh công bằng nhất giữa lúc tập trung và lúc nhìn điện thoại?',
          'Which way compares focused vs looking at a phone most fairly?'),
        options: [
          { text: B('Cùng một người bắt, cùng tay, cùng cây thước, mỗi cách thử 3 lần rồi so tổng',
            'Same catcher, same hand, same ruler, 3 trials per condition, then compare totals') },
          { text: B('Thử lúc tập trung 3 lần, thử lúc nhìn điện thoại 1 lần rồi so tổng',
            'Try focused 3 times and phone 1 time, then compare totals'),
            hint: B('Muốn so tổng cho công bằng thì hai cách phải có cùng số lần thử.',
              'To compare totals fairly, both conditions must have the same number of trials.') },
          { text: B('Mỗi lần thử đổi sang một bạn khác nhau bắt thước cho vui',
            'Switch to a different catcher on every trial for fun'),
            hint: B('Mỗi người có tốc độ phản ứng khác nhau. Nếu đổi người bắt, ta không biết chênh lệch là do phân tâm hay do đổi người.',
              'People react at different speeds. Switching catchers makes it impossible to tell whether the difference comes from distraction or from changing people.') },
          { text: B('Lúc nhìn điện thoại thì đếm 1, 2, 3 báo trước rồi mới thả, còn lúc tập trung thả bất ngờ',
            'Count 1, 2, 3 before dropping in the phone test, but drop unexpectedly when focused'),
            hint: B('Nếu báo trước ở một cách mà không báo ở cách kia, người bắt đoán trước được lúc thả nên phép so sánh không còn công bằng.',
              'Warning in one condition but not the other lets the catcher anticipate the drop, making the comparison unfair.') }
        ],
        correct: 0,
        proof: B('So sánh công bằng giữ nguyên người bắt, tay bắt, cây thước và cách thả bất ngờ, rồi thử cùng số lần ở mỗi trạng thái để so tổng.',
          'A fair comparison keeps the catcher, hand, ruler, and unexpected drop the same, testing the same number of trials in each state before comparing totals.')
      }
    ],
    done: B('Trong trò bắt thước, 1 lần thử dễ bị may rủi đánh lừa; nên giữ nguyên người, tay, thước và thử nhiều lần cùng số lượt rồi so tổng. Khi bị phân tâm, phản ứng thường chậm hơn so với lúc tập trung.',
      'In the ruler-drop test, 1 trial can mislead by luck; keep the person, hand, and ruler the same, run equal numbers of trials, and compare totals. Distraction usually slows reaction compared to focusing.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
