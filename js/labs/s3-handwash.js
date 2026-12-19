/* Phòng thử · TNXH 3 · s3-handwash · bài s3-home-hygiene · kỹ năng s3-hh-clean (Lô VD-7).
 * Handwashing requires BOTH soap and scrubbing long enough (~20 s); neither alone is enough to remove the most glitter.
 * Simulated data ("Số giả sử"): 20 starting glitter specks on hand.
 *   water only: 5s -> 16 left, 10s -> 13 left, 20s -> 10 left.
 *   water + soap: 5s -> 10 left, 10s -> 6 left, 20s -> 2 left.
 * Equal case: (water, 20s) = (soap, 5s) = 10 specks left. No case reaches 0.
 * Grade 3 rules: font-size >= 22 in 400 px viewBox; no %, no decimals, no >=/<=.
 * Hints never write out the calculation to the answer (luật 19).
 * Question ids xp-hw-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Tự nhiên và Xã hội 3 KNTT Bài 3 (Vệ sinh xung quanh nhà), REPO-GOC commit 8f71218 (lessons/s3-home-hygiene/lesson.js), khuyến nghị chà tay với xà phòng ít nhất 20 giây của CDC Hoa Kỳ ("When and How to Wash Your Hands", đọc ngày 19/12/2026); lời, số giả sử, câu hỏi và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BLUE = '#0369a1', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#b91c1c';

  var START_DOTS = 20;
  var TABLE = {
    water: { 5: 16, 10: 13, 20: 10 },
    soap:  { 5: 10, 10: 6,  20: 2  }
  };

  // 20 well-spaced dot coordinates inside a friendly hand silhouette centered around x=132, y=188
  var DOTS = [
    [88, 128], [110, 106], [134, 100], [158, 108], [180, 130], // 5 fingertips
    [94, 152], [113, 134], [134, 130], [155, 136], [174, 156], // 5 mid-fingers
    [98, 184], [120, 178], [142, 178], [164, 184],             // upper palm
    [96, 208], [118, 206], [140, 206], [162, 208],             // mid palm
    [114, 232], [146, 232]                                     // lower palm
  ];

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function drawHandShape(ox, oy) {
    var s = '<g transform="translate(' + ox + ' ' + oy + ')">';
    // Palm & wrist
    s += '<rect x="82" y="160" width="98" height="94" rx="28" fill="#ffedd5" stroke="#c2410c" stroke-width="2.5"/>';
    s += '<rect x="102" y="236" width="58" height="32" rx="10" fill="#ffedd5" stroke="#c2410c" stroke-width="2.5"/>';
    // 5 fingers (thumb left, 4 fingers top)
    s += '<rect x="76" y="114" width="22" height="58" rx="11" fill="#ffedd5" stroke="#c2410c" stroke-width="2.5" transform="rotate(-18 87 143)"/>';
    s += '<rect x="100" y="92" width="20" height="74" rx="10" fill="#ffedd5" stroke="#c2410c" stroke-width="2.5"/>';
    s += '<rect x="124" y="86" width="20" height="80" rx="10" fill="#ffedd5" stroke="#c2410c" stroke-width="2.5"/>';
    s += '<rect x="148" y="94" width="20" height="72" rx="10" fill="#ffedd5" stroke="#c2410c" stroke-width="2.5"/>';
    s += '<rect x="169" y="116" width="19" height="58" rx="9.5" fill="#ffedd5" stroke="#c2410c" stroke-width="2.5" transform="rotate(14 178 145)"/>';
    // Re-fill palm interior so finger borders blend cleanly
    s += '<rect x="85" y="162" width="92" height="86" rx="24" fill="#ffedd5"/>';
    s += '</g>';
    return s;
  }

  function drawDots(leftCount, ox, oy, showWashed) {
    var s = '';
    for (var i = 0; i < DOTS.length; i++) {
      var cx = DOTS[i][0] + ox;
      var cy = DOTS[i][1] + oy;
      if (i < leftCount) {
        s += '<circle data-dot="left" cx="' + cx + '" cy="' + cy + '" r="5.5" fill="#d97706" stroke="#78350f" stroke-width="1.8"/>';
      } else if (showWashed) {
        s += '<circle data-dot="washed" cx="' + cx + '" cy="' + cy + '" r="4.5" fill="#e2e8f0" fill-opacity="0.7" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="2 2"/>';
      }
    }
    return s;
  }

  function drawBase() {
    var s = '<rect width="400" height="412" rx="14" fill="#f8fafc"/>';
    s += T(200, 28, 'Lúc đầu: 20 hạt kim tuyến', 'Start: 20 glitter specks', { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Hand centered horizontally (hand center is x=131 -> offset +69)
    s += drawHandShape(69, -4);
    s += drawDots(START_DOTS, 69, -4, false);

    s += '<rect x="18" y="280" width="364" height="62" rx="10" fill="#fee2e2" stroke="#fca5a5" stroke-width="2"/>';
    s += T(200, 306, 'Bin: Xà phòng 5 giây là sạch', 'Bin: Soap for 5 s is clean', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    s += T(200, 370, 'Số hạt giả sử · đếm được 20 hạt', 'Simulated · 20 countable specks', { size: 22, weight: 700, fill: MUTED, anchor: 'middle' });
    return svg(400, 412, s);
  }

  function drawModel(soap, secs) {
    var left = TABLE[soap][secs];
    var washed = START_DOTS - left;
    var isSoap = soap === 'soap';
    var s = '<rect width="400" height="444" rx="14" fill="#f8fafc"/>';
    s += T(200, 28, (isSoap ? 'Xà phòng · ' : 'Chỉ nước · ') + secs + ' giây (giả sử)',
      (isSoap ? 'Soap · ' : 'Water only · ') + secs + ' s (sim.)', { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Hand on left (offset ox = -38 -> centered at x=93)
    s += drawHandShape(-38, -2);
    s += drawDots(left, -38, -2, true);

    // Soap bubbles icon when soap is used
    if (isSoap) {
      s += '<circle cx="176" cy="108" r="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>';
      s += '<circle cx="192" cy="126" r="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>';
    }

    // Right panel: proportional time bar (0..20 s) + method tag
    s += '<rect x="210" y="84" width="172" height="178" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(296, 114, isSoap ? 'Có xà phòng' : 'Chỉ nước', isSoap ? 'With soap' : 'Water only', { size: 22, weight: 800, fill: isSoap ? BLUE : MUTED, anchor: 'middle' });

    // Proportional time bar: max 20 s -> width 136 px
    var barW = Math.round((secs / 20) * 136);
    s += T(296, 166, 'Chà ' + secs + ' giây', 'Scrub ' + secs + ' s', { size: 22, weight: 800, fill: ORANGE, anchor: 'middle' });
    s += '<rect x="228" y="216" width="136" height="22" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>';
    s += '<rect data-timebar="' + secs + '" x="228" y="216" width="' + barW + '" height="22" rx="6" fill="#38bdf8"/>';

    // Bottom count card
    s += '<rect x="18" y="280" width="364" height="146" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += '<circle cx="42" cy="316" r="7" fill="#d97706" stroke="#78350f" stroke-width="2"/>';
    s += T(60, 320, 'Còn lại: ' + left + ' hạt', 'Left: ' + left + ' specks', { size: 22, weight: 800, fill: left <= 2 ? GREEN : ORANGE, anchor: 'start' });
    s += '<line x1="32" y1="356" x2="368" y2="356" stroke="#e2e8f0" stroke-width="2"/>';
    s += '<circle cx="42" cy="386" r="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="2 2"/>';
    s += T(60, 390, 'Đã trôi: ' + washed + ' / 20 hạt', 'Washed off: ' + washed + ' / 20', { size: 22, weight: 800, fill: BLUE, anchor: 'start' });

    return svg(400, 444, s);
  }

  KL.labs.define({
    id: 's3-handwash',
    lesson: 's3-home-hygiene',
    skill: 's3-hh-clean',
    minutes: [1, 3, 2],
    use: B('Đổi cách rửa (chỉ nước hay có xà phòng) và thời gian chà để thấy rửa tay sạch cần cả xà phòng lẫn chà đủ lâu khoảng 20 giây.',
      'Compare water only vs soap and scrubbing time to see why clean hands need both soap and scrubbing for about 20 seconds.'),
    hero: {
      tag: B('Rửa tay đúng cách', 'Proper handwashing'),
      question: B('Có xà phòng là đủ sạch, rửa nhanh cũng được?',
        'Is soap alone enough, even with a quick wash?'),
      lead: B('Đổi cách rửa và thời gian chà tay (số giả sử) rồi đếm số hạt kim tuyến còn lại trên bàn tay.',
        'Change the washing method and scrubbing time (simulated), then count the glitter specks left on the hand.')
    },
    base: {
      text: B('Cô giáo rắc kim tuyến lên tay để thay cho vi khuẩn. Vi khuẩn thật quá nhỏ, mắt không thấy. Lúc đầu mỗi bàn tay có 20 hạt kim tuyến (số giả sử). Bin nói: "Có xà phòng là sạch rồi, rửa 5 giây cũng được."',
        'The teacher sprinkles glitter on hands to represent germs, which are too tiny to see. Each hand starts with 20 specks (simulated). Bin says: "With soap it is clean already, 5 seconds is enough."'),
      draw: drawBase,
      alt: B('Hình bàn tay có 20 hạt kim tuyến đếm được lúc đầu và câu nói của Bin rằng có xà phòng rửa 5 giây là sạch.',
        'A hand with 20 countable glitter specks at the start and Bin’s claim that soap for 5 seconds is clean.')
    },
    predict: {
      question: B('Rửa 5 giây có xà phòng thì tay còn kim tuyến thế nào?',
        'After washing with soap for 5 seconds, how much glitter stays on the hand?'),
      options: [
        B('Vẫn còn khá nhiều, chà lâu hơn mới bớt nhiều', 'Quite a lot remains; longer scrubbing removes much more'),
        B('Sạch hết không còn hạt nào', 'Completely clean with none left'),
        B('Còn nguyên như lúc đầu', 'All specks stay just like the start')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi cách rửa và thời gian chà tay', 'Change washing method and scrubbing time'),
      keep: B('Giữ nguyên lúc đầu bàn tay có 20 hạt kim tuyến và chà cùng kiểu trên bàn tay (số liệu giả sử).',
        'Keep 20 starting glitter specks and the same scrubbing coverage (simulated values).'),
      controls: [
        {
          id: 'soap', kind: 'choice',
          label: B('Cách rửa', 'Washing method'),
          values: ['water', 'soap'], start: 'soap',
          text: function (v) { return v === 'soap' ? B('Nước và xà phòng', 'Water and soap') : B('Chỉ nước', 'Water only'); },
          spec: {
            change: B('có dùng xà phòng hay chỉ dùng nước', 'whether soap is used or only water'),
            unit: B('cách rửa (chỉ nước / nước và xà phòng)', 'method (water only / water and soap)'),
            range: B('chỉ nước hoặc nước và xà phòng', 'water only or water and soap'),
            keep: B('20 hạt kim tuyến ban đầu và thời gian chà tay', '20 starting specks and the scrubbing time'),
            rule: B('cùng thời gian chà tay, dùng nước và xà phòng làm trôi nhiều hạt hơn so với chỉ dùng nước',
              'for the same scrubbing time, water and soap washes off more specks than water alone')
          }
        },
        {
          id: 'secs', kind: 'choice',
          label: B('Thời gian chà tay', 'Scrubbing time'),
          values: [5, 10, 20], start: 5,
          text: function (n) { return B(n + ' giây', n + ' seconds'); },
          spec: {
            change: B('thời gian chà tay', 'time spent scrubbing hands'),
            unit: B('giây', 'seconds'),
            range: B('5, 10 hoặc 20 giây', '5, 10, or 20 seconds'),
            keep: B('20 hạt kim tuyến ban đầu và cách rửa đã chọn', '20 starting specks and the chosen washing method'),
            rule: B('cùng cách rửa, chà càng lâu thì số hạt kim tuyến còn lại càng ít hơn so với chà nhanh',
              'with the same method, longer scrubbing leaves fewer glitter specks than a quick rinse')
          }
        }
      ],
      draw: function (v) { return drawModel(v.soap, v.secs); },
      alt: function (v) {
        var left = TABLE[v.soap][v.secs];
        var washed = START_DOTS - left;
        return B('Bàn tay rửa bằng ' + (v.soap === 'soap' ? 'nước và xà phòng' : 'chỉ nước') + ' trong ' + v.secs + ' giây: còn ' + left + ' hạt kim tuyến đếm được, đã trôi ' + washed + ' hạt.',
          'Hand washed with ' + (v.soap === 'soap' ? 'water and soap' : 'water only') + ' for ' + v.secs + ' s: ' + left + ' countable specks left, ' + washed + ' washed off.');
      },
      readout: function (v) {
        var left = TABLE[v.soap][v.secs];
        var washed = START_DOTS - left;
        var lines = [
          B('Còn lại ' + left + ' hạt kim tuyến, đã trôi đi ' + washed + ' hạt so với 20 hạt lúc đầu (số giả sử).',
            left + ' glitter specks left; ' + washed + ' washed off out of the starting 20 (simulated).')
        ];
        if ((v.soap === 'water' && v.secs === 20) || (v.soap === 'soap' && v.secs === 5)) {
          lines.push(B('Ca bằng nhau: chỉ nước 20 giây và xà phòng 5 giây đều còn 10 hạt. Có xà phòng mà chà quá nhanh thì kết quả cũng chỉ bằng rửa nước lâu.',
            'Equal case: plain water for 20 s and soap for 5 s both leave 10 specks. Soap scrubbed too quickly only matches a long water rinse.'));
        } else if (v.soap === 'soap' && v.secs === 20) {
          lines.push(B('Có xà phòng và chà 20 giây giúp bớt nhiều kim tuyến nhất trong 6 ca (còn ít nhất, 2 hạt).',
            'Soap plus 20 seconds removes the most glitter of all 6 cases (fewest left, 2 specks).'));
        } else if (v.soap === 'water') {
          lines.push(B('Chỉ dùng nước không có xà phòng nên còn nhiều hạt hơn so với dùng xà phòng trong cùng thời gian.',
            'Water alone leaves more specks than using soap for the same scrubbing time.'));
        } else {
          lines.push(B('Có xà phòng và chà 10 giây bớt nhiều hơn so với chà 5 giây, nhưng chà đủ 20 giây còn bớt nhiều hơn nữa.',
            'Soap for 10 s removes more than 5 s, yet scrubbing for 20 s removes even more.'));
        }
        return lines;
      }
    },
    explain: {
      title: B('Rửa tay sạch cần cả xà phòng lẫn chà đủ lâu', 'Clean hands need both soap and enough scrubbing time'),
      lines: [
        B('Rửa tay sạch cần có xà phòng và chà đủ lâu khoảng 20 giây, chà khắp lòng bàn tay, mu bàn tay, kẽ ngón và đầu ngón.',
          'Proper handwashing needs soap and scrubbing for about 20 seconds across palms, backs of hands, between fingers, and fingertips.'),
        B('Trong bài này, chỉ có xà phòng mà chà nhanh hay chỉ chà lâu với nước đều chưa đủ để bớt nhiều kim tuyến nhất.',
          'Here, having soap alone with a quick rinse or scrubbing longer with plain water alone is not enough to remove the most glitter.'),
        B('Nên rửa tay trước khi ăn, sau khi đi vệ sinh, sau khi dọn rác và sau khi chơi với thú nuôi. Mẹo canh 20 giây là đếm chậm từ 1 đến 20.',
          'Wash hands before eating, after the toilet, after handling trash, and after playing with pets. Counting slowly from 1 to 20 helps time 20 seconds.')
      ],
      limit: B('Kim tuyến chỉ là vật thay thế để mắt nhìn thấy, vì vi khuẩn thật quá nhỏ không đếm được bằng mắt. Số hạt trong bài là số giả sử, không phải đo thật. Rửa xong cần tráng sạch và lau khô bằng khăn sạch.',
        'Glitter only stands in so you can see it; real germs cannot be counted by eye. The numbers are simulated, not real lab measurements. Rinse well and dry with a clean towel afterward.')
    },
    transfer: [
      {
        id: 'xp-hw-calc',
        question: B('Lúc đầu trên tay có 20 hạt kim tuyến (số giả sử). Sau khi rửa với xà phòng trong 10 giây thì còn 6 hạt. Đã trôi đi bao nhiêu hạt kim tuyến?',
          'A hand starts with 20 glitter specks (simulated). After washing with soap for 10 seconds, 6 specks remain. How many specks washed off?'),
        options: [
          { text: B('14 hạt', '14 specks') },
          { text: B('26 hạt', '26 specks'),
            hint: B('Kim tuyến trôi đi nghĩa là bớt khỏi số hạt ban đầu, không phải cộng thêm. Con hãy lấy số hạt lúc đầu trừ số hạt còn lại.',
              'Washed-off specks are taken away from the starting count, not added. Subtract the remaining specks from the starting count.') },
          { text: B('6 hạt', '6 specks'),
            hint: B('6 hạt là số hạt còn lại trên tay, chưa phải số hạt đã trôi đi. Con xem lại câu hỏi nhé.',
              '6 is the number left on the hand, not the number washed off. Read the question again.') },
          { text: B('10 hạt', '10 specks'),
            hint: B('10 là số giây chà tay, không phải số hạt kim tuyến đã trôi đi. Con hãy dùng số hạt lúc đầu và số hạt còn lại.',
              '10 is the scrubbing time in seconds, not the number of specks washed off. Use the starting and remaining speck counts.') }
        ],
        correct: 0,
        proof: B('Số hạt kim tuyến đã trôi đi là 20 − 6 = 14 hạt.',
          'The number of specks washed off is 20 − 6 = 14 specks.')
      },
      {
        id: 'xp-hw-error',
        question: B('Tí rửa tay bằng xà phòng trong 3 giây rồi nói: "Có xà phòng rồi nên tay sạch hết." Nhận xét nào đúng?',
          'Ti washes with soap for 3 seconds and says: "I used soap, so my hands are completely clean." Which statement is right?'),
        options: [
          { text: B('Sai, có xà phòng mà chà quá nhanh thì tay vẫn còn nhiều kim tuyến',
            'Wrong, using soap with a quick scrub still leaves many specks on the hands') },
          { text: B('Đúng, chỉ cần xoa xà phòng lên tay là mọi hạt bẩn trôi sạch hết ngay',
            'Right, rubbing soap on hands washes every speck away right away'),
            hint: B('Xà phòng cần có đủ thời gian chà xát mới giúp cuốn trôi nhiều bụi bẩn. Con nhớ lại ca rửa xà phòng 5 giây nhé.',
              'Soap needs enough scrubbing time to lift dirt away. Recall the 5-second soap case.') },
          { text: B('Sai, xà phòng không giúp rửa trôi bụi bẩn nên chỉ cần xả nước là đủ',
            'Wrong, soap does not help remove dirt so plain water is enough'),
            hint: B('Khi cùng thời gian chà tay, có xà phòng làm trôi nhiều hạt hơn so với chỉ dùng nước.',
              'For the same scrubbing time, soap removes more specks than water alone.') },
          { text: B('Đúng, rửa với xà phòng trong thời gian ngắn đã làm tay sạch hết rồi',
            'Right, a short wash with soap already makes hands completely clean'),
            hint: B('Trong phòng thử, rửa xà phòng 5 giây vẫn còn 10 hạt kim tuyến, nên rửa 3 giây còn nhanh hơn nữa.',
              'In the lab, 5 seconds with soap still left 10 specks, and 3 seconds is even shorter.') }
        ],
        correct: 0,
        proof: B('Rửa tay sạch cần cả xà phòng lẫn chà đủ lâu khoảng 20 giây; có xà phòng mà chà 3 giây quá nhanh thì tay vẫn còn nhiều kim tuyến.',
          'Clean hands need both soap and scrubbing for about 20 seconds; 3 seconds is far too quick even with soap.')
      },
      {
        id: 'xp-hw-how',
        question: B('Cách rửa tay nào dưới đây làm tay bớt kim tuyến nhiều nhất?',
          'Which handwashing method removes the most glitter?'),
        options: [
          { text: B('Xoa xà phòng, chà khắp lòng bàn tay, mu bàn tay, kẽ ngón khoảng 20 giây rồi tráng sạch',
            'Lather with soap, scrub palms, backs, and between fingers for about 20 seconds, then rinse') },
          { text: B('Chỉ xả nước thật mạnh trong 5 giây mà không dùng xà phòng',
            'Rinse under strong water for 5 seconds without soap'),
            hint: B('Cách này vừa thiếu xà phòng vừa quá nhanh nên kim tuyến còn lại trên tay rất nhiều.',
              'This lacks soap and is too quick, leaving most specks behind.') },
          { text: B('Xoa thật nhiều xà phòng rồi tráng nước ngay lập tức',
            'Put on lots of soap and rinse it off immediately'),
            hint: B('Tráng ngay lập tức thì không có thời gian chà xát để xà phòng cuốn trôi bụi bẩn ở các kẽ ngón.',
              'Rinsing right away leaves no scrubbing time for soap to lift dirt from between fingers.') },
          { text: B('Không rửa nước mà lau hai bàn tay vào quần áo',
            'Skip water and wipe both hands on clothes'),
            hint: B('Lau vào quần áo không rửa trôi được bụi bẩn và vi khuẩn bám trên da tay.',
              'Wiping on clothes does not wash dirt and germs off your skin.') }
        ],
        correct: 0,
        proof: B('Cần kết hợp xà phòng và chà kỹ khắp lòng bàn tay, mu bàn tay, kẽ ngón, đầu ngón khoảng 20 giây rồi tráng sạch và lau khô.',
          'Combine soap and thorough scrubbing of palms, backs, fingers, and spaces between for about 20 seconds, then rinse and dry.')
      }
    ],
    done: B('Rửa tay sạch cần cả xà phòng và chà đủ lâu khoảng 20 giây khắp bàn tay rồi tráng sạch, lau khô; chỉ có xà phòng hoặc chỉ chà lâu với nước đều chưa đủ để bớt nhiều nhất.',
      'Clean hands need both soap and scrubbing for about 20 seconds all over the hands, then rinsing and drying; soap alone or long water rinsing alone is not enough to remove the most.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
