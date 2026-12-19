/* Con thử làm thầy cô · TNXH 3 · s3-sun-shadow · kỹ năng s3-ss-shadow (Lô TC-2, Đợt B).
 * Vịt Bông says: "The flagpole stays the same height, so its shadow on the yard always stays the same length."
 * Vertical 1 m pole (hPx = 42), control t in {7, 9, 12, 15, 17} hours (5 settings; start = 9h is reference ~1 m, West).
 * Angles: 7h/17h (~4 m), 9h/15h (~1 m), 12h (~0.4 m, ~17 px at 42 px/m, approximate for spring/autumn in Vietnam).
 * Counterexamples: t = 7 (~4 m, example), t = 12 (~0.4 m), t = 17 (~4 m).
 * Special case: t = 15 (~1 m, same length as 9h, opposite direction East).
 * Strictly no light ray through pole top to shadow tip and no East/West directional arrow; noon says Bắc–Nam (North–South).
 * Cách vẽ cột và bóng chép và chỉnh từ js/labs/s3-sun-shadow.js (giữ đúng luật không vẽ tia sáng hay mũi tên Đông–Tây,
 * thêm mốc so chiều dài bóng 9 giờ ~1 m).
 * Question ids xp-tc-ss-* are new and appear in no lesson or existing lab.
 * Nguồn tham khảo: đề xuất TC-1 (PHONG-THU/TC-1/DE-XUAT-THAY-CO.md, mẫu 5, 18/12/2026), khuôn mẫu
 * REPO-GOC/js/labs/tc-m3-perimeter-area.js (commit 8f71218), SGK TNXH 3 Kết nối tri thức (bài Phương hướng / Mặt Trời);
 * lời, số và câu hỏi tự biên soạn.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', SKY = '#e0f2fe', GROUND = '#d9f99d', POLE = '#475569', SHAD = '#334155', SUN = '#f59e0b';
  var PX = 200, GY = 196, HPX = 42;

  var STATES = {
    7:  { sunX: 350, sunY: 138, side: -1, lenPx: 168, lenM: '4 m',   lenEn: '4 m',   dirVi: 'hướng Tây',   dirEn: 'West' },
    9:  { sunX: 300, sunY: 84,  side: -1, lenPx: 45,  lenM: '1 m',   lenEn: '1 m',   dirVi: 'hướng Tây',   dirEn: 'West' },
    12: { sunX: 200, sunY: 50,  side: 0,  lenPx: 17,  lenM: '0,4 m', lenEn: '0.4 m', dirVi: 'Bắc–Nam',     dirEn: 'North–South' },
    15: { sunX: 100, sunY: 84,  side: 1,  lenPx: 45,  lenM: '1 m',   lenEn: '1 m',   dirVi: 'hướng Đông',  dirEn: 'East' },
    17: { sunX: 50,  sunY: 138, side: 1,  lenPx: 168, lenM: '4 m',   lenEn: '4 m',   dirVi: 'hướng Đông',  dirEn: 'East' }
  };

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function scene(t) {
    var st = STATES[t];
    var s = '';
    s += '<rect x="0" y="0" width="400" height="' + GY + '" fill="' + SKY + '"/>';
    s += '<rect x="0" y="' + GY + '" width="400" height="84" fill="' + GROUND + '"/>';
    s += '<line x1="0" y1="' + GY + '" x2="400" y2="' + GY + '" stroke="#65a30d" stroke-width="2"/>';

    // Sun icon (no rays drawn to pole/shadow)
    s += '<circle data-sun="true" cx="' + st.sunX + '" cy="' + st.sunY + '" r="15" fill="' + SUN + '" stroke="#fef08a" stroke-width="3"/>';

    // Shadow on ground
    var sx, sw;
    if (st.side === 0) {
      sx = PX - st.lenPx / 2;
      sw = st.lenPx;
    } else if (st.side < 0) {
      sx = PX - st.lenPx;
      sw = st.lenPx;
    } else {
      sx = PX;
      sw = st.lenPx;
    }
    s += '<rect data-shadow="true" data-hour="' + t + '" data-side="' + st.side + '" x="' + sx + '" y="' + (GY - 3) + '" width="' + sw + '" height="8" rx="3" fill="' + SHAD + '" opacity="0.82"/>';

    // 1 m flagpole
    s += '<rect data-pole="true" x="' + (PX - 3) + '" y="' + (GY - HPX) + '" width="6" height="' + HPX + '" fill="' + POLE + '"/>';
    s += '<polygon points="' + (PX + 3) + ',' + (GY - HPX) + ' ' + (PX + 21) + ',' + (GY - HPX + 6) + ' ' + (PX + 3) + ',' + (GY - HPX + 12) + '" fill="#dc2626"/>';

    // Compass labels (text only, no East/West arrows)
    s += T(34, 224, 'Tây', 'West', { size: 20, weight: 700, fill: INK, anchor: 'middle' });
    s += T(366, 224, 'Đông', 'East', { size: 20, weight: 700, fill: INK, anchor: 'middle' });
    s += T(200, 224, t + ' giờ · bóng ~' + st.lenM, t + ':00 · shadow ~' + st.lenEn, { size: 20, weight: 700, fill: INK, anchor: 'middle' });
    return svg(400, 266, s);
  }

  KL.labs.define({
    id: 'tc-s3-sun-shadow', kind: 'teacher',
    lesson: 's3-sun-shadow', skill: 's3-ss-shadow', minutes: [1, 3, 2],
    use: B('Giữ nguyên cột cờ cao 1 m và đổi giờ trong ngày để so chiều dài bóng với bóng lúc 9 giờ sáng.',
      'Keep the 1 m flagpole fixed and change the time of day to compare the shadow length with 9:00.'),
    character: {
      name: B('Vịt Bông', 'Cotton Duck'),
      says: B('“Cột cờ không đổi chiều cao nên bóng của nó ngoài sân lúc nào cũng dài bằng nhau.”',
        '“The flagpole stays the same height, so its shadow on the yard always stays the same length.”')
    },
    hero: {
      tag: B('Con thử làm thầy cô', 'You be the teacher'),
      question: B('Vịt Bông nói cột cờ không đổi chiều cao nên bóng của nó lúc nào cũng dài bằng nhau. Bạn ấy nói đúng không?',
        'Cotton Duck says the flagpole never changes height, so its shadow always stays the same length. Is that right?'),
      lead: B('Đổi giờ trong ngày rồi so chiều dài bóng với lúc 9 giờ sáng (~1 m) nhé.',
        'Change the time of day and compare the shadow length with 9:00 (~1 m).')
    },
    base: {
      text: B('Cột cờ ngoài sân cao 1 m, giữ nguyên không đổi. Lúc 9 giờ sáng, bóng dài khoảng 1 m về hướng Tây. Con thử đổi sang giờ khác.',
        'The yard flagpole is 1 m tall and never changes. At 9:00, its shadow is about 1 m long toward the West. Try other times.'),
      draw: function () { return scene(9); },
      alt: B('Cột cờ cao 1 m ngoài sân lúc 9 giờ sáng, Mặt Trời ở phía Đông, bóng dài khoảng 1 m ngả về hướng Tây.',
        'A 1 m flagpole at 9:00 with the Sun in the East and a ~1 m shadow pointing West.')
    },
    predict: {
      question: B('Vịt Bông nói đúng không?', 'Is Cotton Duck right?'),
      options: [
        B('Sai: bóng ngắn lại vào buổi trưa và dài ra vào sáng sớm, chiều muộn', 'Wrong: the shadow shrinks near noon and stretches in early morning and late afternoon'),
        B('Đúng: chiều cao cột cờ giữ nguyên nên độ dài bóng cũng giữ nguyên', 'Right: the flagpole height stays the same, so the shadow length stays the same'),
        B('Chỉ đúng khi sân trường phẳng và trời không có mây che', 'Only right when the yard is flat and there are no clouds')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi giờ trong ngày để quan sát bóng cột cờ', 'Change the time of day to observe the shadow'),
      keep: B('Giữ nguyên cột cờ cao 1 m dựng thẳng đứng ở giữa sân.',
        'Keep the 1 m flagpole upright at the center of the yard.'),
      controls: [
        {
          id: 't', kind: 'choice',
          label: B('Giờ trong ngày', 'Time of day'),
          values: [7, 9, 12, 15, 17], start: 9,
          text: function (t) { return B(t + ' giờ', t + ':00'); },
          spec: {
            change: B('giờ trong ngày (độ cao và vị trí Mặt Trời)', 'time of day (Sun height and position)'),
            unit: B('giờ', 'hour'),
            range: B('7, 9, 12, 15 hoặc 17 giờ', '7:00, 9:00, 12:00, 15:00, or 17:00'),
            keep: B('chiều cao cột cờ 1 m đứng yên giữa sân', 'the 1 m flagpole standing still in the yard'),
            rule: B('Mặt Trời càng thấp (7 giờ, 17 giờ) bóng càng dài; Mặt Trời lên cao nhất (12 giờ) bóng ngắn nhất',
              'the lower the Sun (7:00, 17:00) the longer the shadow; at highest Sun (12:00) the shadow is shortest')
          }
        }
      ],
      /** Counterexample: shadow length differs clearly from the 9:00 reference (~1 m). */
      counter: function (v) { return v.t === 7 || v.t === 12 || v.t === 17; },
      /** Special case: 15:00 has the same ~1 m length as 9:00, though pointing East instead of West. */
      special: function (v) { return v.t === 15; },
      example: { t: 7 },
      draw: function (v) { return scene(v.t); },
      alt: function (v) {
        var st = STATES[v.t];
        return B('Lúc ' + v.t + ' giờ, cột cờ 1 m có bóng dài khoảng ' + st.lenM + ' theo ' + st.dirVi + '.',
          'At ' + v.t + ':00, the 1 m pole casts a ~' + st.lenEn + ' shadow toward ' + st.dirEn + '.');
      },
      readout: function (v) {
        var st = STATES[v.t];
        var cmpVi = v.t === 12 ? 'ngắn hơn nhiều so với ~1 m lúc 9 giờ' : (v.t === 7 || v.t === 17 ? 'dài gấp khoảng 4 lần so với ~1 m lúc 9 giờ' : 'bằng độ dài ~1 m lúc 9 giờ');
        var cmpEn = v.t === 12 ? 'much shorter than ~1 m at 9:00' : (v.t === 7 || v.t === 17 ? 'about 4 times longer than ~1 m at 9:00' : 'about the same ~1 m length as at 9:00');
        var line1 = v.t === 12
          ? B('Lúc 12 giờ: bóng ngắn nhất trong ngày, khoảng 0,4 m (số gần đúng vào mùa xuân, mùa thu), theo ' + st.dirVi + '.',
              'At 12:00: shortest shadow of the day, about 0.4 m (approximate for spring/autumn), along ' + st.dirEn + '.')
          : B('Lúc ' + v.t + ' giờ: bóng dài khoảng ' + st.lenM + ', nằm theo ' + st.dirVi + '.',
              'At ' + v.t + ':00: shadow is about ' + st.lenEn + ' long, pointing ' + st.dirEn + '.');
        return [
          line1,
          B('So với lúc 9 giờ: bóng ' + cmpVi + '.',
            'Compared with 9:00: the shadow is ' + cmpEn + '.')
        ];
      }
    },
    explain: {
      title: B('Độ dài bóng đổi theo độ cao của Mặt Trời trên bầu trời', 'Shadow length changes with the Sun\'s height in the sky'),
      lines: [
        B('Cột cờ vẫn cao đúng 1 m, nhưng lúc 7 giờ sáng Mặt Trời còn thấp nên bóng dài tới khoảng 4 m.',
          'The pole stays 1 m tall, yet at 7:00 the Sun is low so the shadow stretches to about 4 m.'),
        B('Đến 12 giờ trưa, Mặt Trời lên cao nhất trong ngày nên bóng ngắn nhất, còn khoảng 0,4 m (số gần đúng vào mùa xuân, mùa thu).',
          'By 12:00 noon, the Sun reaches its highest point of the day so the shadow is shortest, about 0.4 m (approximate for spring/autumn).'),
        B('Chiều dài bóng đổi rất nhiều trong ngày, nên câu của Vịt Bông sai.',
          'Shadow length changes greatly across the day, so Cotton Duck is wrong.')
      ],
      limit: B('Chỉ có những cặp giờ đối xứng qua buổi trưa (như 9 giờ sáng và 15 giờ chiều) mới cho bóng dài gần bằng nhau, nhưng hướng bóng vẫn đổi ngược từ Tây sang Đông.',
        'Only symmetric morning and afternoon times (like 9:00 and 15:00) give nearly equal shadow lengths, and even then the direction flips from West to East.')
    },
    transfer: [
      {
        id: 'xp-tc-ss-explain',
        question: B('Con giải thích cho Vịt Bông vì sao bóng cột cờ dài ngắn khác nhau trong ngày?',
          'How do you explain to Cotton Duck why the flagpole\'s shadow changes length during the day?'),
        options: [
          { text: B('Chiều dài bóng phụ thuộc độ cao Mặt Trời: Mặt Trời thấp thì bóng dài, Mặt Trời cao thì bóng ngắn.',
            'Shadow length depends on the Sun\'s height: a low Sun makes a long shadow and a high Sun makes a short one.') },
          { text: B('Buổi trưa trời nóng làm cột cờ co ngắn lại, còn sáng sớm trời mát nên bóng dài ra.',
            'Midday heat shrinks the flagpole, while cool mornings stretch the shadow out.'),
            hint: B('Chiều cao cột cờ giữ nguyên 1 m cả ngày. Thứ thay đổi rõ nhất trên hình là vị trí của vật nào trên trời?',
              'The flagpole stays 1 m tall all day. What clearly changes position in the sky on the diagram?') },
          { text: B('Bóng chỉ đổi hướng từ Tây sang Đông, còn độ dài thực ra chỉ thay đổi khi có gió mạnh.',
            'The shadow only flips from West to East; its length changes only in strong wind.'),
            hint: B('Con so bóng lúc 7 giờ (~4 m) với lúc 12 giờ (~0,4 m) trên mô hình xem độ dài có đổi không.',
              'Compare the 7:00 shadow (~4 m) with the 12:00 shadow (~0.4 m) on the model.') }
        ],
        correct: 0,
        proof: B('Khi Mặt Trời ở thấp (sáng sớm, chiều muộn), ánh nắng chiếu xiên mạnh nên bóng dài; gần trưa Mặt Trời lên cao nhất nên bóng ngắn nhất.',
          'When the Sun is low, sunlight hits at a shallow angle making a long shadow; near noon the Sun is highest so the shadow is shortest.')
      },
      {
        id: 'xp-tc-ss-pair',
        question: B('Cặp thời điểm nào dưới đây cho bóng cột cờ dài gần bằng nhau dù hướng bóng ngược nhau?',
          'Which pair of times below gives nearly equal shadow lengths even though the shadows point in opposite directions?'),
        options: [
          { text: B('9 giờ sáng và 15 giờ chiều', '9:00 and 15:00') },
          { text: B('7 giờ sáng và 12 giờ trưa', '7:00 and 12:00'),
            hint: B('Lúc 7 giờ bóng rất dài (~4 m), còn lúc 12 giờ bóng ngắn nhất (~0,4 m).',
              'At 7:00 the shadow is very long (~4 m), while at 12:00 it is shortest (~0.4 m).') },
          { text: B('9 giờ sáng và 12 giờ trưa', '9:00 and 12:00'),
            hint: B('Lúc 9 giờ bóng dài ~1 m còn lúc 12 giờ bóng ngắn nhất (~0,4 m).',
              'At 9:00 the shadow is ~1 m, while at 12:00 it is shortest (~0.4 m).') },
          { text: B('12 giờ trưa và 17 giờ chiều', '12:00 and 17:00'),
            hint: B('12 giờ là bóng ngắn nhất, còn 17 giờ là bóng rất dài về phía Đông.',
              '12:00 gives the shortest shadow, while 17:00 gives a very long shadow to the East.') }
        ],
        correct: 0,
        proof: B('9 giờ sáng và 15 giờ chiều cách 12 giờ trưa đều 3 tiếng, nên Mặt Trời cao ngang nhau và bóng dài ~1 m (sáng hướng Tây, chiều hướng Đông).',
          '9:00 and 15:00 are both 3 hours from noon, so the Sun is at the same height and both shadows are ~1 m (West then East).')
      },
      {
        id: 'xp-tc-ss-ratio',
        question: B('Lúc 7 giờ sáng, bóng một cột cờ dài 240 cm. Đến 10 giờ sáng, bóng cột cờ đó chỉ còn 60 cm. Bóng lúc 7 giờ dài gấp mấy lần bóng lúc 10 giờ và ngả về hướng nào?',
          'At 7:00, a flagpole\'s shadow is 240 cm long. By 10:00, it is only 60 cm long. How many times longer is the 7:00 shadow than the 10:00 shadow, and which way does it point?'),
        options: [
          { text: B('Gấp 4 lần, hướng Tây', '4 times longer, West') },
          { text: B('Gấp 4 lần, hướng Đông', '4 times longer, East'),
            hint: B('Buổi sáng Mặt Trời mọc ở phía Đông, nên bóng của cột cờ ngả về phía ngược lại là hướng nào?',
              'In the morning the Sun rises in the East, so which opposite direction does the shadow point?') },
          { text: B('Gấp 3 lần, hướng Tây', '3 times longer, West'),
            hint: B('Con chia lại 240 : 60 xem được mấy lần nhé.',
              'Re-check 240 ÷ 60 to see how many times longer it is.') },
          { text: B('Gấp 6 lần, hướng Đông', '6 times longer, East'),
            hint: B('Con tính 240 : 60 trước, rồi nhớ buổi sáng bóng ngả về hướng Tây (ngược phía Mặt Trời).',
              'Compute 240 ÷ 60 first, and remember morning shadows point West (away from the Sun).') }
        ],
        correct: 0,
        proof: B('240 : 60 = 4 lần; buổi sáng Mặt Trời ở phía Đông nên bóng ngả về hướng Tây.',
          '240 ÷ 60 = 4 times; in the morning the Sun is in the East so the shadow points West.')
      }
    ],
    done: B('Con đã chỉ cho Vịt Bông: cột cờ giữ nguyên nhưng Mặt Trời lên cao hay xuống thấp làm bóng ngắn đi hoặc dài ra rất rõ.',
      'You showed Cotton Duck: the pole stays fixed, yet the Sun\'s height makes the shadow shrink or stretch dramatically.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
