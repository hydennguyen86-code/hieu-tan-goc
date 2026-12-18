/* Phòng thử · TN&XH 3 · s3-sun-shadow · kỹ năng s3-ss-shadow (Lô PT-3).
 * Side-view ground (West left, East right). Stick height h in {1, 2} m (choice), time in {7, 9, 12, 15, 17} h (range).
 * Sun elevation (approx. equinox in Central Vietnam): 7h -> 14 deg (E), 9h -> 43 deg (E), 15h -> 43 deg (W), 17h -> 14 deg (W).
 * At 12h: Sun overhead, tiny shadow patch (< hPx / 5) right at stick base with no direction arrow/label.
 * Scale: 20 px/m. Shadow len = hPx / tan(elev). Ray passes strictly through Sun -> stick top -> shadow tip.
 * Grade 3 readout uses comparisons (no decimals, no tan).
 * Question ids xp-ss-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK TN&XH 3 Kết nối tri thức (Mặt Trời và phương hướng) và bài s3-sun-shadow; số, lời và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', SUN_C = '#f59e0b', RAY_C = '#d97706', STICK_C = '#78350f', SHAD_C = '#334155', GND_C = '#64748b';
  var CX = 200, GY = 212, SCALE = 20; // 1 m = 20 px, 2 m = 40 px; max shadow 2/tan(14) * 20 = 160.4 px -> [39.6, 360.4]

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function fmt(x) { return String(Math.round(x * 100) / 100); }

  function elevDeg(time) {
    if (time === 7 || time === 17) return 14;
    if (time === 9 || time === 15) return 43;
    return 90;
  }

  function geom(time, h) {
    var hPx = h * SCALE;
    var topY = GY - hPx;
    if (time === 12) {
      return { isNoon: true, hPx: hPx, topY: topY, sunX: CX, sunY: 88, shadowLen: 3, shadowEnd: CX };
    }
    var deg = elevDeg(time);
    var rad = deg * Math.PI / 180;
    var sunSide = time < 12 ? 1 : -1; // +1 = East (right), -1 = West (left)
    var shadowLen = hPx / Math.tan(rad);
    var shadowEnd = CX - sunSide * shadowLen;
    // Place Sun along exact ray from shadowEnd through (CX, topY)
    var maxDy = topY - 86;
    var maxDx = 162;
    var dist = Math.min(maxDy / Math.sin(rad), maxDx / Math.cos(rad), 156);
    var sunX = CX + sunSide * dist * Math.cos(rad);
    var sunY = topY - dist * Math.sin(rad);
    return { isNoon: false, deg: deg, sunSide: sunSide, hPx: hPx, topY: topY, sunX: sunX, sunY: sunY, shadowLen: shadowLen, shadowEnd: shadowEnd };
  }

  function drawScene(time, h, showHead) {
    var g = geom(time, h);
    var s = '';
    if (showHead) {
      var dirVi = time < 12 ? 'bóng về phía Tây' : (time > 12 ? 'bóng về phía Đông' : 'bóng rất ngắn');
      var dirEn = time < 12 ? 'shadow points West' : (time > 12 ? 'shadow points East' : 'very short shadow');
      s += T(200, 26, time + ' giờ · ' + dirVi, time + ':00 · ' + dirEn, { size: 22, weight: 700, fill: INK, anchor: 'middle' });
    } else {
      s += T(200, 26, '7 giờ sáng · Mặt Trời ở phía Đông', '7:00 AM · Sun in the East', { size: 22, weight: 700, fill: INK, anchor: 'middle' });
    }

    // Ground
    s += '<line x1="20" y1="' + GY + '" x2="380" y2="' + GY + '" stroke="' + GND_C + '" stroke-width="3"/>';

    // Sun
    s += '<circle data-sun="1" data-sun-x="' + fmt(g.sunX) + '" data-sun-y="' + fmt(g.sunY) + '" cx="' + fmt(g.sunX) + '" cy="' + fmt(g.sunY) + '" r="14" fill="' + SUN_C + '" stroke="#b45309" stroke-width="2"/>';

    if (g.isNoon) {
      // Noon: vertical ray + tiny shadow patch at base (no direction arrow/label)
      s += '<line data-ray="1" x1="' + CX + '" y1="' + fmt(g.sunY + 14) + '" x2="' + CX + '" y2="' + fmt(g.topY) + '" stroke="' + RAY_C + '" stroke-width="2" stroke-dasharray="6,4"/>';
      s += '<line data-shadow="1" data-shadow-len="3" x1="' + fmt(CX - 1.5) + '" y1="' + GY + '" x2="' + fmt(CX + 1.5) + '" y2="' + GY + '" stroke="' + SHAD_C + '" stroke-width="8" stroke-linecap="round"/>';
    } else {
      // Exact straight ray from Sun through stick top to shadow end
      s += '<line data-ray="1" x1="' + fmt(g.sunX) + '" y1="' + fmt(g.sunY) + '" x2="' + fmt(g.shadowEnd) + '" y2="' + GY + '" stroke="' + RAY_C + '" stroke-width="2.2" stroke-dasharray="6,4"/>';
      // Shadow segment on ground
      var x1 = Math.min(CX, g.shadowEnd), x2 = Math.max(CX, g.shadowEnd);
      s += '<line data-shadow="1" data-shadow-len="' + fmt(g.shadowLen) + '" data-shadow-end="' + fmt(g.shadowEnd) + '" x1="' + fmt(x1) + '" y1="' + GY + '" x2="' + fmt(x2) + '" y2="' + GY + '" stroke="' + SHAD_C + '" stroke-width="8" stroke-linecap="round"/>';
    }

    // Stick
    s += '<line data-stick="1" data-tip-x="' + CX + '" data-tip-y="' + fmt(g.topY) + '" x1="' + CX + '" y1="' + GY + '" x2="' + CX + '" y2="' + fmt(g.topY) + '" stroke="' + STICK_C + '" stroke-width="6" stroke-linecap="round"/>';

    // Ground direction labels (West left, East right) and stick height label in center below ground
    s += T(24, 246, 'Tây', 'West', { size: 22, weight: 700, fill: INK, anchor: 'start' });
    s += T(200, 246, 'Que ' + h + ' m', 'Stick ' + h + ' m', { size: 22, weight: 700, fill: STICK_C, anchor: 'middle' });
    s += T(376, 246, 'Đông', 'East', { size: 22, weight: 700, fill: INK, anchor: 'end' });

    return svg(400, 286, s);
  }

  KL.labs.define({
    lesson: 's3-sun-shadow',
    skill: 's3-ss-shadow',
    minutes: [1, 3, 2],
    use: B('Đổi giờ trong ngày và chiều cao que để thấy bóng luôn nằm ngược phía Mặt Trời và đổi độ dài theo độ cao Mặt Trời.',
      'Change the time of day and stick height to see how shadows always point away from the Sun and change length.'),
    hero: {
      tag: B('Bóng nắng và phương hướng', 'Sunlight shadows and directions'),
      question: B('Buổi sáng bóng cây đổ về phía nào? Buổi chiều thì sao?',
        'Which way does a tree shadow point in the morning? What about in the afternoon?'),
      lead: B('Con thử đổi giờ trong ngày và chiều cao que rồi quan sát hướng và độ dài bóng nhé!',
        'Try changing the time of day and stick height, then watch the shadow direction and length!')
    },
    base: {
      text: B('Lúc 7 giờ sáng trời nắng, Mặt Trời ở phía Đông chiếu vào một cái que cao 1 m cắm thẳng trên sân.',
        'At 7:00 AM on a sunny morning, the Sun in the East shines on a 1 m upright stick in the yard.'),
      draw: function () { return drawScene(7, 1, false); },
      alt: B('Lúc 7 giờ sáng Mặt Trời ở phía Đông chiếu vào que cao 1 m, bóng đổ dài về phía Tây.',
        'At 7 AM the Sun in the East shines on a 1 m stick, casting a long shadow to the West.')
    },
    predict: {
      question: B('Từ 7 giờ đến 9 giờ sáng, Mặt Trời lên cao dần. Bóng của cái que sẽ thế nào?',
        'From 7:00 to 9:00 AM the Sun climbs higher. What happens to the stick shadow?'),
      options: [
        B('Ngắn đi', 'It gets shorter'),
        B('Dài ra', 'It gets longer'),
        B('Giữ nguyên vì que không đổi', 'It stays the same because the stick does not change')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi giờ trong ngày và chiều cao que', 'Change the time of day and stick height'),
      keep: B('Giữ nguyên mặt sân nằm ngang (Tây bên trái, Đông bên phải) và que cắm thẳng đứng.',
        'Keep the flat ground (West on left, East on right) and upright stick fixed.'),
      controls: [
        {
          id: 'time', kind: 'range',
          label: B('Giờ trong ngày nắng', 'Time on a sunny day'),
          values: [7, 9, 12, 15, 17], start: 7,
          text: function (t) { return B(t + ' giờ', t + ':00'); },
          spec: {
            change: B('giờ trong ngày (vị trí Mặt Trời)', 'time of day (Sun position)'),
            unit: B('giờ', 'hours'),
            range: B('7, 9, 12, 15, 17 giờ', '7, 9, 12, 15, 17 o\'clock'),
            keep: B('mặt sân Đông – Tây và que thẳng đứng', 'East-West ground and upright stick'),
            rule: B('sáng Mặt Trời ở Đông nên bóng về Tây; chiều Mặt Trời ở Tây nên bóng về Đông; Mặt Trời càng thấp bóng càng dài', 'morning Sun in East casts West shadow; afternoon Sun in West casts East shadow; lower Sun makes longer shadow')
          }
        },
        {
          id: 'h', kind: 'choice',
          label: B('Chiều cao của que', 'Height of the stick'),
          values: [1, 2], start: 1,
          text: function (h) { return B('Que cao ' + h + ' m', h + ' m stick'); },
          spec: {
            change: B('chiều cao của que chắn nắng', 'height of the stick'),
            unit: B('m', 'm'),
            range: B('1 m hoặc 2 m', '1 m or 2 m'),
            keep: B('vị trí Mặt Trời tại cùng một giờ', 'Sun position at the same time'),
            rule: B('cùng một giờ, que cao gấp đôi thì bóng cũng dài gấp đôi', 'at the same time, a stick twice as tall casts a shadow twice as long')
          }
        }
      ],
      draw: function (v) { return drawScene(v.time, v.h, true); },
      alt: function (v) {
        if (v.time === 12) return B('Lúc 12 giờ trưa, Mặt Trời ở trên cao, bóng que cao ' + v.h + ' m rất ngắn, nằm sát chân que.', 'At 12:00 noon, the Sun is high overhead and the ' + v.h + ' m stick casts a very short shadow right at its base.');
        var side = v.time < 12 ? 'Tây' : 'Đông';
        var sideEn = v.time < 12 ? 'West' : 'East';
        return B('Lúc ' + v.time + ' giờ, bóng của que cao ' + v.h + ' m đổ về phía ' + side + '.', 'At ' + v.time + ':00, the ' + v.h + ' m stick casts a shadow to the ' + sideEn + '.');
      },
      readout: function (v) {
        if (v.time === 12) {
          return [
            B('Lúc 12 giờ trưa: bóng rất ngắn, nằm sát chân que.', 'At 12:00 noon: the shadow is very short, right at the stick base.'),
            B('Không dùng bóng giữa trưa để tìm hướng Đông hay Tây.', 'Do not use the noon shadow to tell East or West.')
          ];
        }
        var dirVi = v.time < 12 ? 'Mặt Trời ở phía Đông nên bóng đổ về phía Tây.' : 'Mặt Trời ở phía Tây nên bóng đổ về phía Đông.';
        var dirEn = v.time < 12 ? 'The Sun is in the East, so the shadow points West.' : 'The Sun is in the West, so the shadow points East.';
        var cmpVi = (v.time === 7 || v.time === 17)
          ? 'Mặt Trời còn thấp nên bóng dài hơn que, gần gấp 4 lần chiều cao que.'
          : 'Mặt Trời lên cao hơn nên bóng dài gần bằng chiều cao que.';
        var cmpEn = (v.time === 7 || v.time === 17)
          ? 'The Sun is low, so the shadow is nearly 4 times as long as the stick.'
          : 'The Sun is higher, so the shadow is about as long as the stick.';
        return [B(dirVi, dirEn), B(cmpVi, cmpEn)];
      }
    },
    explain: {
      title: B('Bóng luôn nằm ngược phía Mặt Trời', 'Shadows always point away from the Sun'),
      lines: [
        B('Ánh sáng Mặt Trời đi thẳng, bị que chắn lại nên tạo ra bóng ở phía ngược với Mặt Trời.',
          'Sunlight travels in straight lines; the stick blocks it and casts a shadow on the opposite side.'),
        B('Buổi sáng Mặt Trời ở phía Đông nên bóng đổ về phía Tây; buổi chiều Mặt Trời ở phía Tây nên bóng đổ về phía Đông.',
          'In the morning the Sun is in the East so shadows point West; in the afternoon the Sun is in the West so shadows point East.'),
        B('Lúc sáng sớm và chiều muộn Mặt Trời ở thấp nên bóng dài; lúc gần trưa Mặt Trời lên cao nên bóng rất ngắn.',
          'Early and late in the day the Sun is low and shadows are long; around noon the Sun is high and shadows are very short.')
      ],
      limit: B('Bóng nằm ngược phía Mặt Trời. Ở Việt Nam, bóng lúc gần trưa rất ngắn và hướng của nó đổi theo mùa, nên không dùng bóng giữa trưa để tìm hướng; hãy dùng bóng buổi sáng hoặc buổi chiều.',
        'Shadows point away from the Sun. In Vietnam, noon shadows are very short and shift direction with the seasons, so do not use noon shadows to find direction; use morning or afternoon shadows.')
    },
    transfer: [
      {
        id: 'xp-ss-afternoon',
        question: B('Lúc 4 giờ chiều trời nắng, bóng của cột cờ trên sân trường đổ về phía nào?',
          'At 4:00 PM on a sunny afternoon, which way does the flagpole shadow point?'),
        options: [
          { text: B('Phía Đông', 'East') },
          { text: B('Phía Tây vì buổi chiều Mặt Trời ở phía Tây', 'West because the afternoon Sun is in the West'),
            hint: B('Đúng là buổi chiều Mặt Trời ở phía Tây, nhưng bóng nằm cùng phía hay ngược phía Mặt Trời?',
              'The afternoon Sun is in the West, but does the shadow point toward or away from the Sun?') },
          { text: B('Nằm thẳng đứng ngay dưới chân cột cờ', 'Straight under the base of the flagpole'),
            hint: B('Lúc 4 giờ chiều Mặt Trời đã xuống thấp, không còn ở trên đỉnh đầu như buổi trưa nữa.',
              'At 4:00 PM the Sun is low in the sky, no longer overhead like at noon.') },
          { text: B('Không thể biết vì cột cờ cao hơn cái que', 'Cannot tell because the flagpole is taller than a stick'),
            hint: B('Chiều cao của vật làm đổi độ dài bóng, có làm đổi hướng bóng không?',
              'Object height changes shadow length; does it change shadow direction?') }
        ],
        correct: 0,
        proof: B('Bước 1: Lúc 4 giờ chiều, Mặt Trời ở phía Tây. Bước 2: Bóng luôn đổ ngược phía Mặt Trời nên bóng cột cờ đổ về phía Đông.',
          'Step 1: At 4:00 PM the Sun is in the West. Step 2: Shadows point away from the Sun, so the flagpole shadow points East.')
      },
      {
        id: 'xp-ss-noon-error',
        question: B('Bình nói: "Lúc 12 giờ trưa nắng gắt nhất nên bóng cây trên sân cũng dài nhất." Bình sai ở đâu?',
          'Binh says: "At 12:00 noon the sun is brightest, so tree shadows are longest." Where is Binh wrong?'),
        options: [
          { text: B('Lúc 12 giờ trưa Mặt Trời lên cao nhất nên bóng rất ngắn', 'At 12:00 noon the Sun is highest, so shadows are very short') },
          { text: B('Lúc 12 giờ trưa bóng cây dài nhất nhưng đổ về phía Đông', 'At 12:00 noon the shadow is longest and points East'),
            hint: B('Con thử kéo giờ trên mô hình về 12 giờ xem vệt bóng dài ra hay ngắn lại sát chân que?',
              'Move the model to 12:00 and check whether the shadow gets longer or shrinks right to the base.') },
          { text: B('Nắng càng gắt thì bóng biến mất hoàn toàn không còn chút nào', 'Brighter sun makes shadows vanish completely'),
            hint: B('Khi có nắng và vật chắn sáng thì vẫn có bóng; lúc trưa bóng chỉ rất ngắn chứ không biến mất.',
              'With sunlight and a blocking object there is still a shadow; at noon it is just very short.') },
          { text: B('Bóng chỉ dài vào buổi sáng, còn từ trưa tới chiều bóng bằng nhau', 'Shadows are long only in the morning and stay equal all afternoon'),
            hint: B('Nhìn lại mô hình lúc 12 giờ và 17 giờ: buổi chiều khi Mặt Trời xuống thấp, bóng ngắn hay dài ra?',
              'Compare 12:00 and 17:00 in the model: as the Sun gets lower in the afternoon, what happens to shadow length?') }
        ],
        correct: 0,
        proof: B('Bước 1: Độ dài bóng phụ thuộc độ cao Mặt Trời, không phải độ nóng. Bước 2: Lúc 12 giờ trưa Mặt Trời ở cao nhất nên bóng rất ngắn, còn sáng sớm và chiều muộn bóng mới dài.',
          'Step 1: Shadow length depends on Sun height, not heat. Step 2: At noon the Sun is highest so the shadow is very short; shadows are long early and late in the day.')
      },
      {
        id: 'xp-ss-two-sticks',
        question: B('Cùng lúc 9 giờ sáng trên một sân nắng, que A cao 1 m và que B cao 2 m cùng cắm thẳng đứng. Nhận xét nào đúng về bóng của hai que?',
          'At 9:00 AM on the same sunny yard, stick A (1 m) and stick B (2 m) stand upright. Which statement about their shadows is right?'),
        options: [
          { text: B('Cả hai bóng đều đổ về phía Tây và bóng que B dài hơn', 'Both shadows point West and stick B has the longer shadow') },
          { text: B('Cả hai bóng dài bằng nhau vì cùng đo vào lúc 9 giờ sáng', 'Both shadows have the same length because both are at 9:00 AM'),
            hint: B('Thử đổi que từ 1 m sang 2 m ở cùng mốc 9 giờ trên mô hình xem độ dài bóng có giữ nguyên không?',
              'Switch between the 1 m and 2 m sticks at 9:00 in the model: does the shadow stay the same length?') },
          { text: B('Bóng que A đổ về phía Tây còn bóng que B đổ về phía Đông', 'Stick A shadow points West while stick B shadow points East'),
            hint: B('Cả hai que đều nhận ánh sáng từ cùng một Mặt Trời ở phía Đông lúc 9 giờ sáng!',
              'Both sticks are lit by the same Sun in the East at 9:00 AM!') },
          { text: B('Bóng que A dài hơn vì que A thấp hơn nên gần mặt đất hơn', 'Stick A has a longer shadow because it is closer to the ground'),
            hint: B('Que cao hơn chắn phần tia nắng cao hơn nên bóng trải trên mặt đất dài hơn hay ngắn hơn?',
              'A taller stick blocks higher rays, so does its shadow stretch farther or shorter on the ground?') }
        ],
        correct: 0,
        proof: B('Bước 1: Lúc 9 giờ sáng Mặt Trời ở phía Đông nên cả hai bóng cùng đổ về phía Tây. Bước 2: Que B cao gấp đôi que A nên bóng que B cũng dài gấp đôi bóng que A.',
          'Step 1: At 9:00 AM the Sun is in the East, so both shadows point West. Step 2: Stick B is twice as tall as stick A, so its shadow is twice as long.')
      }
    ],
    done: B('Bóng luôn nằm ngược phía Mặt Trời: sáng đổ về Tây, chiều đổ về Đông, trưa rất ngắn và không dùng bóng trưa để tìm hướng.',
      'Shadows always point away from the Sun: West in the morning, East in the afternoon, and very short at noon (not used for direction).')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
