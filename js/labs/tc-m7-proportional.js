/* Con thử làm thầy cô · Toán 7 · m7-proportional · kỹ năng pq-direct (Lô TC-2, Đợt B).
 * Nam says: "Traveling for twice as long always covers twice the distance."
 * Predict answer is "Chỉ đúng khi..." (only right when both trips keep the same constant speed with no stops).
 * Ride 1 fixed: 12 km/h for 1 h = 12 km. Ride 2 fixed total time: 2 h.
 * Controls: v in {6, 12, 18} km/h (start 12), rest in {0, 1} h (start 0) -> 6 settings.
 * s2 = v * (2 - rest). Special (start): { v: 12, rest: 0 } -> 24 km (exact double of 12 km).
 * Counterexamples: all other 5 combos where s2 !== 24 (example: { v: 6, rest: 0 } -> 12 km).
 * Question ids xp-tc-pq-* are new and appear in no lesson or existing lab.
 * Nguồn tham khảo: đề xuất TC-1 (PHONG-THU/TC-1/DE-XUAT-THAY-CO.md, mẫu 7, 18/12/2026), khuôn mẫu
 * REPO-GOC/js/labs/tc-m3-perimeter-area.js (commit 8f71218), SGK Toán 7 Kết nối tri thức (bài Đại lượng tỉ lệ thuận);
 * đồ hoạ đường chạy, lời và câu hỏi tự biên soạn.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569', TRACK = '#e2e8f0';
  var C1 = '#b07246', C2 = '#0f766e', REF_C = '#7c3aed';
  var X0 = 40, SCALE = 8.5, MAX_KM = 36, R1_KM = 12, TARGET_KM = 24;

  function dist2(v, rest) { return v * (2 - rest); }
  function fmt(x) { return String(Math.round(x * 100) / 100); }
  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function scene(v, rest) {
    var s2 = dist2(v, rest);
    var trackW = MAX_KM * SCALE;
    var refX = X0 + TARGET_KM * SCALE;
    var s = '';

    // Ride 1 (fixed 1 h, 12 km/h = 12 km)
    s += T(24, 26, 'Chuyến 1 (1 giờ, 12 km/h): 12 km', 'Trip 1 (1 h, 12 km/h): 12 km', { size: 18, weight: 700, fill: INK, anchor: 'start' });
    s += '<rect x="' + X0 + '" y="68" width="' + fmt(trackW) + '" height="24" rx="6" fill="' + TRACK + '"/>';
    s += '<rect data-bar="trip1" data-km="' + R1_KM + '" x="' + X0 + '" y="68" width="' + fmt(R1_KM * SCALE) + '" height="24" rx="6" fill="' + C1 + '"/>';
    s += '<line data-ref="double" x1="' + fmt(refX) + '" y1="64" x2="' + fmt(refX) + '" y2="96" stroke="' + REF_C + '" stroke-width="2.5" stroke-dasharray="6,4"/>';

    // Ride 2 (total 2 h, moving 2-rest h at v km/h)
    var restVi = rest === 1 ? 'nghỉ 1 giờ' : 'không nghỉ';
    var restEn = rest === 1 ? '1 h rest' : 'no rest';
    s += T(24, 122, 'Chuyến 2 (' + v + ' km/h, ' + restVi + '): ' + s2 + ' km', 'Trip 2 (' + v + ' km/h, ' + restEn + '): ' + s2 + ' km', { size: 18, weight: 700, fill: INK, anchor: 'start' });
    s += '<rect x="' + X0 + '" y="164" width="' + fmt(trackW) + '" height="24" rx="6" fill="' + TRACK + '"/>';
    s += '<rect data-bar="trip2" data-km="' + s2 + '" x="' + X0 + '" y="164" width="' + fmt(s2 * SCALE) + '" height="24" rx="6" fill="' + C2 + '"/>';
    s += '<line data-ref="double" x1="' + fmt(refX) + '" y1="160" x2="' + fmt(refX) + '" y2="196" stroke="' + REF_C + '" stroke-width="2.5" stroke-dasharray="6,4"/>';

    // Scale ticks 0, 12, 24, 36 km
    var ticks = [0, 12, 24, 36];
    for (var i = 0; i < ticks.length; i++) {
      var tx = X0 + ticks[i] * SCALE;
      s += '<line x1="' + fmt(tx) + '" y1="196" x2="' + fmt(tx) + '" y2="204" stroke="' + MUTED + '" stroke-width="2"/>';
      s += T(tx, 224, ticks[i] + ' km', ticks[i] + ' km', { size: 18, weight: 700, fill: ticks[i] === 24 ? REF_C : MUTED, anchor: 'middle' });
    }
    return svg(400, 264, s);
  }

  KL.labs.define({
    id: 'tc-m7-proportional', kind: 'teacher',
    lesson: 'm7-proportional', skill: 'pq-direct', minutes: [1, 3, 2],
    use: B('Giữ nguyên chuyến 1 đi 1 giờ được 12 km, rồi đổi tốc độ và thời gian nghỉ của chuyến 2 (tổng 2 giờ) để kiểm tra quãng đường có luôn bằng 24 km không.',
      'Keep trip 1 fixed at 12 km in 1 h, then vary speed and rest in trip 2 (2 h total) to check if distance always reaches 24 km.'),
    character: {
      name: B('Nam', 'Nam'),
      says: B('“Đi lâu gấp đôi thời gian thì đi được quãng đường xa gấp đôi.”',
        '“Travelling for twice as long always covers twice the distance.”')
    },
    hero: {
      tag: B('Con thử làm thầy cô', 'You be the teacher'),
      question: B('Nam nói đi lâu gấp đôi thời gian thì đi được quãng đường xa gấp đôi. Bạn ấy nói đúng không?',
        'Nam says travelling for twice as long always covers twice the distance. Is Nam right?'),
      lead: B('Đổi tốc độ hoặc thêm thời gian nghỉ ở chuyến 2 (2 giờ) rồi so với vạch 24 km nhé.',
        'Change the speed or add a rest stop on trip 2 (2 h) and compare with the 24 km mark.')
    },
    base: {
      text: B('Chuyến 1 đi 1 giờ với tốc độ 12 km/h nên được 12 km. Chuyến 2 đi tổng cộng 2 giờ, đang giữ 12 km/h và không nghỉ nên đạt đúng 24 km.',
        'Trip 1 goes 12 km/h for 1 h, covering 12 km. Trip 2 takes 2 h total; at 12 km/h with no rest it reaches 24 km.'),
      draw: function () { return scene(12, 0); },
      alt: B('Hai thanh quãng đường: chuyến 1 (1 giờ, 12 km/h) đạt 12 km; chuyến 2 (2 giờ, 12 km/h, không nghỉ) chạm đúng vạch 24 km.',
        'Two distance bars: trip 1 (1 h, 12 km/h) reaches 12 km; trip 2 (2 h, 12 km/h, no rest) hits the 24 km mark.')
    },
    predict: {
      question: B('Nam nói đúng không?', 'Is Nam right?'),
      options: [
        B('Sai: đi lâu gấp đôi thì quãng đường chỉ tăng thêm một đoạn nhỏ', 'Wrong: travelling twice as long only adds a small extra distance'),
        B('Đúng: thời gian tăng gấp đôi thì quãng đường lúc nào cũng tăng gấp đôi', 'Right: doubling travel time always doubles the distance covered'),
        B('Chỉ đúng khi cả hai chuyến đi cùng một tốc độ không đổi và không dừng nghỉ', 'Only right when both trips keep the same constant speed with no stops')
      ],
      answer: 2
    },
    model: {
      title: B('Đổi tốc độ và thời gian nghỉ của chuyến 2 (tổng 2 giờ)', 'Change speed and rest time of trip 2 (2 h total)'),
      keep: B('Giữ cố định chuyến 1 (1 giờ, 12 km/h, 12 km) và tổng thời gian chuyến 2 là 2 giờ.',
        'Keep trip 1 fixed (1 h, 12 km/h, 12 km) and trip 2 total time fixed at 2 h.'),
      controls: [
        {
          id: 'v', kind: 'choice',
          label: B('Tốc độ khi chạy ở chuyến 2', 'Moving speed on trip 2'),
          values: [6, 12, 18], start: 12,
          text: function (v) { return B(v + ' km/h', v + ' km/h'); },
          spec: {
            change: B('tốc độ di chuyển v của chuyến 2', 'moving speed v during trip 2'),
            unit: B('km/h', 'km/h'),
            range: B('6, 12 hoặc 18 km/h', '6, 12, or 18 km/h'),
            keep: B('tổng thời gian chuyến 2 là 2 giờ và thời gian nghỉ đang chọn', '2 h total time and selected rest duration'),
            rule: B('quãng đường s = v × (2 − nghỉ)', 'distance s = v × (2 − rest)')
          }
        },
        {
          id: 'rest', kind: 'choice',
          label: B('Thời gian dừng nghỉ trong 2 giờ', 'Rest time during the 2 hours'),
          values: [0, 1], start: 0,
          text: function (r) { return r === 0 ? B('Không nghỉ (0 giờ)', 'No rest (0 h)') : B('Nghỉ 1 giờ', 'Rest 1 h'); },
          spec: {
            change: B('thời gian dừng nghỉ giữa chuyến 2', 'stop time during trip 2'),
            unit: B('giờ', 'hours'),
            range: B('0 giờ hoặc 1 giờ', '0 h or 1 h'),
            keep: B('tổng thời gian 2 giờ và tốc độ v đang chọn', '2 h total time and selected speed v'),
            rule: B('thời gian thật sự chạy còn (2 − nghỉ) giờ nên quãng đường giảm tương ứng', 'actual moving time is (2 − rest) h, lowering distance accordingly')
          }
        }
      ],
      /** Counterexample: trip 2 takes 2 h (double trip 1) yet covers a distance different from 24 km. */
      counter: function (v) { return dist2(v.v, v.rest) !== TARGET_KM; },
      /** Special case: same speed 12 km/h and no rest -> exact 24 km. */
      special: function (v) { return v.v === 12 && v.rest === 0; },
      example: { v: 6, rest: 0 },
      draw: function (v) { return scene(v.v, v.rest); },
      alt: function (v) {
        var s2 = dist2(v.v, v.rest);
        return B('Chuyến 1 dài 12 km; chuyến 2 đi 2 giờ (tốc độ ' + v.v + ' km/h, nghỉ ' + v.rest + ' giờ) đạt ' + s2 + ' km so với mốc gấp đôi 24 km.',
          'Trip 1 covers 12 km; trip 2 takes 2 h (speed ' + v.v + ' km/h, rest ' + v.rest + ' h) and covers ' + s2 + ' km vs the 24 km double mark.');
      },
      readout: function (v) {
        var s2 = dist2(v.v, v.rest);
        var cmpVi = s2 === TARGET_KM ? 'bằng đúng mức gấp đôi 24 km' : (s2 < TARGET_KM ? ('ngắn hơn mức gấp đôi 24 km là ' + (TARGET_KM - s2) + ' km') : ('vượt mức gấp đôi 24 km là ' + (s2 - TARGET_KM) + ' km'));
        var cmpEn = s2 === TARGET_KM ? 'matches the 24 km double mark' : (s2 < TARGET_KM ? ((TARGET_KM - s2) + ' km short of 24 km') : ((s2 - TARGET_KM) + ' km past 24 km'));
        return [
          B('Chuyến 1: 12 km (1 giờ) · Chuyến 2: ' + v.v + ' × ' + (2 - v.rest) + ' = ' + s2 + ' km (tổng 2 giờ).',
            'Trip 1: 12 km (1 h) · Trip 2: ' + v.v + ' × ' + (2 - v.rest) + ' = ' + s2 + ' km (2 h total).'),
          B('So với mốc 24 km: chuyến 2 ' + cmpVi + '.',
            'Compared with 24 km: trip 2 ' + cmpEn + '.')
        ];
      }
    },
    explain: {
      title: B('Quãng đường chỉ tỉ lệ thuận với thời gian khi tốc độ không đổi', 'Distance is directly proportional to time only at constant speed'),
      lines: [
        B('Chuyến 2 vẫn mất 2 giờ (gấp đôi 1 giờ), nhưng nếu giảm tốc độ xuống 6 km/h thì chỉ đi được 6 × 2 = 12 km, không phải 24 km.',
          'Trip 2 still takes 2 h (double 1 h), yet slowing to 6 km/h covers only 6 × 2 = 12 km, not 24 km.'),
        B('Nếu vẫn chạy 12 km/h nhưng dừng nghỉ 1 giờ, thời gian chạy thật chỉ còn 1 giờ nên cũng chỉ đi được 12 km.',
          'Keeping 12 km/h while resting 1 h leaves only 1 h of moving time, again covering just 12 km.'),
        B('Muốn s = v × t tăng gấp đôi khi t tăng gấp đôi, hệ số tỉ lệ v phải giữ nguyên suốt chuyến và không dừng nghỉ.',
          'For s = v × t to double whenever t doubles, the constant of proportionality v must stay unchanged with no stops.')
      ],
      limit: B('Khi tốc độ v giữ nguyên (ở đây 12 km/h) và không dừng nghỉ (nghỉ 0 giờ), quãng đường đúng bằng 24 km: câu của Nam đúng trong điều kiện đó.',
        'When speed stays fixed (12 km/h) with zero rest, distance hits 24 km: Nam\'s claim holds under that exact condition.')
    },
    transfer: [
      {
        id: 'xp-tc-pq-explain',
        question: B('Con bổ sung điều kiện nào để câu của Nam trở thành một phát biểu đúng về hai đại lượng tỉ lệ thuận?',
          'Which condition makes Nam\'s statement a true rule of direct proportionality?'),
        options: [
          { text: B('Giữ nguyên tốc độ không đổi suốt cả hai chuyến và không dừng nghỉ.',
            'Keep the exact same constant speed throughout both trips with no stops.') },
          { text: B('Đi trên cùng một con đường thẳng dù tốc độ lúc nhanh lúc chậm.',
            'Travel along the same straight road even if speed changes along the way.'),
            hint: B('Thử đổi tốc độ chuyến 2 sang 6 km/h hoặc 18 km/h trên mô hình: đường vẫn thẳng nhưng quãng đường có bằng 24 km không?',
              'Try 6 km/h or 18 km/h on the model: even on a straight road, does distance still equal 24 km?') },
          { text: B('Tổng thời gian của chuyến sau phải là một số giờ chẵn.',
            'The total time of the second trip must be an even number of hours.'),
            hint: B('Chuyến 2 luôn là 2 giờ (số chẵn), nhưng chỉ cần nghỉ 1 giờ hoặc đổi tốc độ là quãng đường đã khác 24 km.',
              'Trip 2 is already 2 hours (even), yet resting 1 h or changing speed breaks the 24 km result.') }
        ],
        correct: 0,
        proof: B('Hai đại lượng y và x tỉ lệ thuận theo y = k × x khi hệ số tỉ lệ k (ở đây là tốc độ v) không đổi.',
          'Two quantities are directly proportional (y = k × x) only when the constant k (here speed v) stays fixed.')
      },
      {
        id: 'xp-tc-pq-check',
        question: B('Trong tình huống nào dưới đây, hai đại lượng thật sự tỉ lệ thuận với nhau?',
          'In which situation below are the two quantities truly directly proportional?'),
        options: [
          { text: B('Mua cùng một loại vở có đơn giá không đổi: số tiền phải trả và số quyển vở.',
            'Buying the same notebook at a fixed price each: total cost and number of notebooks.') },
          { text: B('Tuổi của một bạn học sinh và chiều cao của bạn đó qua các năm.',
            'A student\'s age and height over the years.'),
            hint: B('Khi tuổi tăng gấp đôi (ví dụ từ 7 lên 14 tuổi), chiều cao có tăng gấp đôi không?',
              'When age doubles (say from 7 to 14), does height double too?') },
          { text: B('Thời gian đi xe đạp và quãng đường đi được khi có lúc lên dốc, lúc dừng nghỉ.',
            'Cycling time and distance when riding uphill and taking rest stops.'),
            hint: B('Tốc độ thay đổi và có dừng nghỉ nên tỉ số quãng đường chia thời gian không giữ nguyên.',
              'Speed varies and stops occur, so the ratio of distance to time is not constant.') }
        ],
        correct: 0,
        proof: B('Khi đơn giá một quyển vở không đổi, số tiền = đơn giá × số quyển nên mua gấp đôi số quyển sẽ trả gấp đôi tiền.',
          'At a fixed price per notebook, total cost = unit price × quantity, so doubling quantity always doubles cost.')
      },
      {
        id: 'xp-tc-pq-trip',
        question: B('Chuyến 1 xe chạy 1 giờ với tốc độ 40 km/h nên đi được 40 km. Chuyến 2 xe chạy tổng cộng 2 giờ: giờ đầu chạy 35 km/h, giờ sau chạy 15 km/h. Chuyến 2 đi được bao nhiêu ki-lô-mét và kém mức gấp đôi chuyến 1 bao nhiêu ki-lô-mét?',
          'Trip 1 runs 1 h at 40 km/h covering 40 km. Trip 2 runs 2 h total: 35 km/h in hour 1 and 15 km/h in hour 2. How far does trip 2 go, and how far short is it of double trip 1?'),
        options: [
          { text: B('50 km, kém mức gấp đôi 30 km', '50 km, 30 km short of double') },
          { text: B('50 km, kém mức gấp đôi 10 km', '50 km, 10 km short of double'),
            hint: B('Con tính lại mức gấp đôi của chuyến 1 (40 km) trước, rồi lấy mức đó trừ đi quãng đường chuyến 2.',
              'First recompute double trip 1 (40 km), then subtract trip 2\'s distance from that value.') },
          { text: B('80 km, bằng đúng mức gấp đôi', '80 km, matching double exactly'),
            hint: B('Cộng quãng đường hai giờ của chuyến 2: 35 + 15 bằng bao nhiêu, có bằng 80 không?',
              'Add the two hours of trip 2: what is 35 + 15—does it reach 80?') },
          { text: B('35 km, kém mức gấp đôi 45 km', '35 km, 45 km short of double'),
            hint: B('35 km mới là quãng đường giờ đầu; con cộng thêm 15 km của giờ sau nữa.',
              '35 km is only hour 1; add the 15 km from hour 2 as well.') }
        ],
        correct: 0,
        proof: B('Chuyến 2 đi được 35 + 15 = 50 km. Mức gấp đôi chuyến 1 là 40 × 2 = 80 km, nên chuyến 2 kém 80 − 50 = 30 km.',
          'Trip 2 covers 35 + 15 = 50 km. Double trip 1 is 40 × 2 = 80 km, so trip 2 falls short by 80 − 50 = 30 km.')
      }
    ],
    done: B('Con đã giúp Nam bổ sung đúng điều kiện: đi lâu gấp đôi chỉ đi xa gấp đôi khi cả hai chuyến đi cùng một tốc độ không đổi và không dừng nghỉ.',
      'You helped Nam add the exact condition: twice the time gives twice the distance only when both trips keep the same constant speed with no stops.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
