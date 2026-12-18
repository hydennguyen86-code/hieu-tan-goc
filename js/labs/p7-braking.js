/* Phòng thử · KHTN 7 · p7-braking · kỹ năng p7-road-safety (Lô PT-3).
 * Controls: v in {36, 54, 72} km/h (= 10, 15, 20 m/s, range); tr in {1, 2} s (choice: alert / looking at phone).
 * Reaction distance s = (v / 3.6) * tr -> 10, 15, 20, 20, 30, 40 m (illustrative numbers).
 * Scale: 8 px/m from X0 = 40 to X0 + 320 = 360 (ticks every 10 m: 0, 10, 20, 30, 40 m).
 * Strictly shows reaction distance BEFORE braking; limit explicitly states braking distance is extra and not drawn.
 * Question ids xp-bk-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK KHTN 7 Kết nối tri thức (Bài 11 Tốc độ và an toàn giao thông, tr. 56) và bài p7-braking; lời và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', ROAD_C = '#e2e8f0', BAR_OK = '#0284c7', BAR_WARN = '#dc2626', CAR_C = '#1e293b', MUTED = '#475569';
  var X0 = 40, SCALE = 8; // 8 px per m -> 40 m = 320 px (x = 40..360)

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function toMs(kmh) { return kmh / 3.6; }

  function drawRoad(vKmh, tr, showHeader) {
    var vMs = toMs(vKmh);
    var dist = vMs * tr;
    var barW = dist * SCALE;
    var col = tr === 2 ? BAR_WARN : BAR_OK;
    var s = '';

    if (showHeader) {
      s += T(200, 22, vKmh + ' km/h (' + vMs + ' m/s) · ' + tr + ' s → ' + dist + ' m',
        vKmh + ' km/h (' + vMs + ' m/s) · ' + tr + ' s → ' + dist + ' m', { size: 18, weight: 700, fill: col, anchor: 'middle' });
    } else {
      s += T(200, 22, 'Xe 54 km/h (15 m/s) · nhìn điện thoại 2 s', '54 km/h (15 m/s) · 2 s looking at phone', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
    }

    s += T(200, 68, 'Đoạn đi trước khi phanh (minh họa)', 'Distance before braking (illustrative)', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });

    // Road background track (0..40 m)
    s += '<rect x="' + X0 + '" y="132" width="' + (40 * SCALE) + '" height="34" rx="6" fill="' + ROAD_C + '" stroke="#94a3b8" stroke-width="1.5"/>';

    // Reaction distance colored segment
    s += '<rect data-react-bar="1" data-dist="' + dist + '" x="' + X0 + '" y="132" width="' + barW + '" height="34" rx="6" fill="' + col + '"/>';

    // Small car block at start (x = 12..38)
    s += '<rect x="12" y="137" width="26" height="24" rx="5" fill="' + CAR_C + '"/>';
    s += '<circle cx="19" cy="162" r="4" fill="#475569"/><circle cx="31" cy="162" r="4" fill="#475569"/>';

    // Distance value label centered above colored bar
    var lblX = Math.max(X0 + 36, Math.min(340, X0 + barW / 2));
    s += T(lblX, 122, dist + ' m', dist + ' m', { size: 18, weight: 700, fill: col, anchor: 'middle' });

    // Ruler ticks every 10 m
    s += '<line x1="' + X0 + '" y1="184" x2="' + (X0 + 40 * SCALE) + '" y2="184" stroke="#334155" stroke-width="2"/>';
    var ticks = [0, 10, 20, 30, 40];
    for (var i = 0; i < ticks.length; i++) {
      var tx = X0 + ticks[i] * SCALE;
      s += '<line x1="' + tx + '" y1="178" x2="' + tx + '" y2="190" stroke="#334155" stroke-width="2"/>';
      s += T(tx, 212, String(ticks[i]), String(ticks[i]), { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
    }
    s += T(396, 212, 'm', 'm', { size: 18, weight: 700, fill: INK, anchor: 'end' });

    s += T(200, 244, 'Chưa tính quãng đường phanh sau đó', 'Braking distance after this is not included', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });

    return svg(400, 276, s);
  }

  KL.labs.define({
    lesson: 'p7-braking',
    skill: 'p7-road-safety',
    minutes: [1, 3, 2],
    use: B('Đổi tốc độ xe và thời gian phản ứng để thấy xe trôi đi bao xa trước khi người lái kịp đạp phanh (số minh họa).',
      'Adjust speed and reaction time to see how far a vehicle travels before the driver hits the brakes (illustrative numbers).'),
    hero: {
      tag: B('Tốc độ và an toàn giao thông', 'Speed and road safety'),
      question: B('Đi xe 54 km/h mà nhìn điện thoại 2 giây thì xe đi thêm bao xa trước khi kịp đạp phanh?',
        'At 54 km/h, how far does a vehicle travel in 2 seconds looking at a phone before braking?'),
      lead: B('Con thử đổi tốc độ và thời gian phản ứng để đo đoạn đường xe đi trước khi phanh nhé!',
        'Try changing speed and reaction time to measure the distance covered before braking!')
    },
    base: {
      text: B('Một xe chạy đều 54 km/h (bằng 15 m/s). Nếu người lái nhìn điện thoại 2 giây mới kịp đạp phanh, xe đã đi thêm một đoạn đường dài (số minh họa).',
        'A vehicle travels at 54 km/h (15 m/s). If the driver glances at a phone for 2 s before braking, it travels a long distance first (illustrative).'),
      draw: function () { return drawRoad(54, 2, false); },
      alt: B('Thanh đường chia vạch mỗi 10 m thể hiện xe 54 km/h đi được 30 m trong 2 giây trước khi kịp đạp phanh.',
        'Road scale marked every 10 m showing a 54 km/h vehicle traveling 30 m in 2 s before braking.')
    },
    predict: {
      question: B('Giữ nguyên thời gian phản ứng, nếu tốc độ xe tăng gấp đôi thì quãng đường đi trong lúc phản ứng thay đổi thế nào?',
        'Keeping reaction time the same, if vehicle speed doubles, how does the reaction distance change?'),
      options: [
        B('Cũng tăng gấp đôi', 'Also doubles'),
        B('Không đổi vì thời gian phản ứng vẫn như nhau', 'Stays the same because reaction time is unchanged'),
        B('Tăng thêm đúng 2 m', 'Increases by exactly 2 m')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi tốc độ xe và thời gian phản ứng (số minh họa)', 'Change vehicle speed and reaction time (illustrative)'),
      keep: B('Giữ nguyên thước đo mặt đường từ 0 m đến 40 m; chỉ đo đoạn xe đi trước khi kịp đạp phanh.',
        'Keep the 0 m to 40 m road scale fixed; measure only the distance before braking.'),
      controls: [
        {
          id: 'v', kind: 'range',
          label: B('Tốc độ của xe', 'Vehicle speed'),
          values: [36, 54, 72], start: 54,
          text: function (v) { return B(v + ' km/h (' + toMs(v) + ' m/s)', v + ' km/h (' + toMs(v) + ' m/s)'); },
          spec: {
            change: B('tốc độ xe trước khi phanh', 'vehicle speed before braking'),
            unit: B('km/h (và m/s)', 'km/h (and m/s)'),
            range: B('36, 54 hoặc 72 km/h (10, 15, 20 m/s)', '36, 54, or 72 km/h (10, 15, 20 m/s)'),
            keep: B('thời gian phản ứng hiện chọn', 'selected reaction time'),
            rule: B('đổi tốc độ sang m/s rồi tính s = v × t phản ứng; tốc độ gấp đôi thì đoạn phản ứng gấp đôi', 'convert speed to m/s then s = v × reaction time; doubling speed doubles reaction distance')
          }
        },
        {
          id: 'tr', kind: 'choice',
          label: B('Thời gian phản ứng', 'Reaction time'),
          values: [1, 2], start: 2,
          text: function (t) { return t === 1 ? B('1 s (tỉnh táo)', '1 s (alert)') : B('2 s (nhìn điện thoại)', '2 s (phone)'); },
          spec: {
            change: B('thời gian từ lúc thấy nguy hiểm tới lúc đạp phanh', 'time from spotting hazard to pressing brake'),
            unit: B('giây (s)', 'seconds (s)'),
            range: B('1 s hoặc 2 s (số minh họa)', '1 s or 2 s (illustrative)'),
            keep: B('tốc độ xe hiện chọn', 'selected vehicle speed'),
            rule: B('mất tập trung làm thời gian phản ứng tăng gấp đôi nên quãng đường trước khi phanh cũng gấp đôi', 'distraction doubles reaction time, doubling the pre-braking distance')
          }
        }
      ],
      draw: function (v) { return drawRoad(v.v, v.tr, true); },
      alt: function (v) {
        var dist = toMs(v.v) * v.tr;
        return B('Xe đi ' + v.v + ' km/h (' + toMs(v.v) + ' m/s) với thời gian phản ứng ' + v.tr + ' s đi được ' + dist + ' m trước khi phanh.',
          'At ' + v.v + ' km/h (' + toMs(v.v) + ' m/s) with ' + v.tr + ' s reaction time, the vehicle covers ' + dist + ' m before braking.');
      },
      readout: function (v) {
        var vMs = toMs(v.v), dist = vMs * v.tr;
        return [
          B('Đổi đơn vị: ' + v.v + ' km/h = ' + vMs + ' m/s. Quãng đường phản ứng (minh họa): ' + vMs + ' × ' + v.tr + ' = ' + dist + ' m.',
            'Convert: ' + v.v + ' km/h = ' + vMs + ' m/s. Reaction distance (illustrative): ' + vMs + ' × ' + v.tr + ' = ' + dist + ' m.'),
          B('Đây mới là đoạn xe đi trước khi kịp đạp phanh, chưa cộng thêm quãng đường phanh.',
            'This is only the distance before hitting the brake, not including braking distance.')
        ];
      }
    },
    explain: {
      title: B('Đổi sang m/s trước khi tính: tốc độ cao và mất tập trung đều kéo dài đoạn trước khi phanh', 'Convert to m/s first: high speed and distraction both extend pre-braking distance'),
      lines: [
        B('Vì thời gian phản ứng tính bằng giây (s), ta phải đổi tốc độ từ km/h sang m/s (chia cho 3,6) rồi mới tính s = v × t.',
          'Since reaction time is in seconds (s), convert speed from km/h to m/s (divide by 3.6) before computing s = v × t.'),
        B('Khi thời gian phản ứng giữ nguyên, tăng tốc độ gấp đôi (từ 36 lên 72 km/h) làm quãng đường phản ứng tăng gấp đôi.',
          'With the same reaction time, doubling speed (36 to 72 km/h) doubles the reaction distance.'),
        B('Khi nhìn điện thoại, thời gian phản ứng tăng từ 1 s lên 2 s (số minh họa), khiến xe lao thêm gấp đôi quãng đường mà chưa hề đạp phanh.',
          'Looking at a phone raises reaction time from 1 s to 2 s (illustrative), doubling the distance before braking even begins.')
      ],
      limit: B('Công thức s = v × t chỉ tính quãng đường xe đi trước khi kịp đạp phanh. Quãng đường dừng hẳn còn phải cộng thêm quãng đường phanh, và phần phanh này dài hơn nhiều khi xe chạy nhanh hoặc đường trơn.',
        's = v × t covers only the distance traveled before braking starts. Total stopping distance also adds braking distance, which grows much longer at high speeds or on slippery roads.')
    },
    transfer: [
      {
        id: 'xp-bk-calc',
        question: B('Một ô tô chạy 90 km/h trên đường cao tốc. Nếu người lái mất 1,4 s mới kịp đạp phanh thì xe đã đi thêm bao xa trong lúc phản ứng?',
          'A car drives at 90 km/h on a highway. If the driver takes 1.4 s to hit the brake, how far does the car travel during reaction time?'),
        options: [
          { text: B('35 m', '35 m') },
          { text: B('126 m (lấy thẳng 90 × 1,4 mà quên đổi sang m/s)', '126 m (multiplying 90 × 1.4 without converting to m/s)'),
            hint: B('90 có đơn vị là km/h, còn 1,4 có đơn vị là giây! Cần đổi 90 km/h sang m/s bằng cách chia cho 3,6 trước.',
              '90 is in km/h while 1.4 is in seconds! Convert 90 km/h to m/s by dividing by 3.6 first.') },
          { text: B('25 m (mới đổi tốc độ ra 25 m/s mà chưa nhân với 1,4 s)', '25 m (converted to 25 m/s without multiplying by 1.4 s)'),
            hint: B('25 m là quãng đường xe đi trong 1 giây. Trong 1,4 giây xe đi được 25 × 1,4 bằng bao nhiêu mét?',
              '25 m is the distance in 1 second. How far does it travel in 1.4 s (25 × 1.4)?') },
          { text: B('26,4 m (lấy 25 + 1,4 thay vì nhân)', '26.4 m (adding 25 + 1.4 instead of multiplying)'),
            hint: B('Quãng đường đi đều bằng tốc độ nhân thời gian, không phải cộng tốc độ với thời gian.',
              'Distance equals speed times time, not speed plus time.') }
        ],
        correct: 0,
        proof: B('Bước 1: Đổi tốc độ 90 km/h = 90 : 3,6 = 25 m/s. Bước 2: Quãng đường phản ứng là 25 × 1,4 = 35 m.',
          'Step 1: Convert speed 90 km/h = 90 ÷ 3.6 = 25 m/s. Step 2: Reaction distance is 25 × 1.4 = 35 m.')
      },
      {
        id: 'xp-bk-unit-error',
        question: B('Minh tính quãng đường phản ứng của xe chạy 36 km/h trong 1 s như sau: "s = 36 × 1 = 36 m." Minh sai ở bước nào và đáp số đúng là bao nhiêu?',
          'Minh calculates the 1 s reaction distance at 36 km/h as "s = 36 × 1 = 36 m." What is Minh\'s mistake and the right answer?'),
        options: [
          { text: B('Quên đổi 36 km/h sang 10 m/s; đáp số đúng là 10 m', 'Forgot to convert 36 km/h to 10 m/s; right answer is 10 m') },
          { text: B('Minh tính đúng vì nhân 1 giây thì giữ nguyên số 36', 'Minh is right because multiplying by 1 s keeps 36'),
            hint: B('Nếu mỗi giây xe đi 36 m thì trong 1 giờ (3 600 s) xe đi gần 130 km, không phải 36 km!',
              'If a car went 36 m every second, in 1 hour (3,600 s) it would cover ~130 km, not 36 km!') },
          { text: B('Phải chia 36 cho 60 để đổi ra phút, được 0,6 m', 'Must divide 36 by 60 to get 0.6 m'),
            hint: B('1 giờ có 3 600 giây và 1 km có 1 000 m, nên đổi km/h sang m/s cần chia cho 3,6.',
              '1 hour is 3,600 s and 1 km is 1,000 m, so divide km/h by 3.6 to get m/s.') },
          { text: B('Phải nhân 36 với 3,6 nên đáp số đúng là 129,6 m', 'Must multiply 36 by 3.6 to get 129.6 m'),
            hint: B('Nhân với 3,6 là cách đổi từ m/s sang km/h; còn đổi từ km/h sang m/s phải làm phép tính ngược lại.',
              'Multiplying by 3.6 converts m/s to km/h; converting km/h to m/s uses division.') }
        ],
        correct: 0,
        proof: B('Bước 1: Đổi 36 km/h = 36 : 3,6 = 10 m/s. Bước 2: Trong 1 s, xe đi được 10 × 1 = 10 m, không phải 36 m.',
          'Step 1: Convert 36 km/h = 36 ÷ 3.6 = 10 m/s. Step 2: In 1 s, the vehicle travels 10 × 1 = 10 m, not 36 m.')
      },
      {
        id: 'xp-bk-obstacle',
        question: B('Xe chạy 54 km/h (15 m/s), cách đuôi xe phía trước 25 m. So sánh khi người lái tỉnh táo (phản ứng 1 s) và khi nhìn điện thoại (phản ứng 2 s): trường hợp nào xe đã chạm mức 25 m trước khi kịp đạp phanh?',
          'A car at 54 km/h (15 m/s) is 25 m behind the car ahead. Comparing alert (1 s) vs. phone distraction (2 s): in which case does it reach the 25 m mark before braking?'),
        options: [
          { text: B('Trường hợp nhìn điện thoại (30 m > 25 m), còn tỉnh táo đi 15 m', 'Phone distraction (30 m > 25 m), while alert covers 15 m') },
          { text: B('Cả hai trường hợp đều chưa chạm 25 m vì 54 km/h là tốc độ chậm', 'Neither reaches 25 m because 54 km/h is a slow speed'),
            hint: B('Thử tính quãng đường phản ứng khi nhìn điện thoại 2 s: 15 m/s × 2 s bằng bao nhiêu mét?',
              'Calculate reaction distance for 2 s on a phone: what is 15 m/s × 2 s?') },
          { text: B('Cả hai trường hợp đều vượt quá 25 m trước khi kịp đạp phanh', 'Both cases exceed 25 m before braking starts'),
            hint: B('Khi tỉnh táo (1 s), xe đi 15 × 1 = 15 m. So 15 m với 25 m xem đã vượt 25 m chưa?',
              'When alert (1 s), the car goes 15 × 1 = 15 m. Is 15 m greater than 25 m?') },
          { text: B('Chỉ trường hợp tỉnh táo vượt 25 m vì phản ứng nhanh hơn', 'Only the alert case exceeds 25 m because reaction is faster'),
            hint: B('Thời gian phản ứng ngắn hơn (1 s < 2 s) thì xe trôi đi ít hơn hay nhiều hơn?',
              'Does a shorter reaction time (1 s < 2 s) mean less distance or more distance?') }
        ],
        correct: 0,
        proof: B('Bước 1: Khi tỉnh táo (1 s), xe đi 15 × 1 = 15 m (< 25 m) trước khi bắt đầu phanh. Bước 2: Khi nhìn điện thoại (2 s), xe đi 15 × 2 = 30 m (> 25 m), vượt quá khoảng cách 25 m trước cả khi kịp đạp phanh.',
          'Step 1: Alert (1 s): 15 × 1 = 15 m (< 25 m) before braking. Step 2: Looking at phone (2 s): 15 × 2 = 30 m (> 25 m), exceeding 25 m before the brake is even touched.')
      }
    ],
    done: B('Quãng đường phản ứng s = v (m/s) × t tăng tỉ lệ thuận với tốc độ và thời gian phản ứng; tổng quãng đường dừng còn cộng thêm quãng đường phanh.',
      'Reaction distance s = v (m/s) × t grows directly with speed and reaction time; total stopping distance adds braking distance on top.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
