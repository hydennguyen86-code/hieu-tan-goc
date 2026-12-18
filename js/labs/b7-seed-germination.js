/* Phòng thử · KHTN 7 · b7-seed-germination · kỹ năng b7-sg-conditions (Lô PT-3).
 * Three choice controls: water in {dry, moist, flood}, temp in {4, 28} C, seed in {good, bad} -> 12 combos.
 * Beaker after 3 days with mung bean seeds. Sprouts (`data-sprout="1"`) appear ONLY for (moist, 28, good).
 * Clearly separates necessary conditions (water, air, suitable temp, viable seed); notes 3-day model limit.
 * Question ids xp-gm-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK KHTN 7 Kết nối tri thức (Chương IX Sinh trưởng và phát triển ở sinh vật) và bài b7-seed-germination; lời và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', GLASS = '#64748b', WATER_C = '#7dd3fc', COTTON_DRY = '#f1f5f9', COTTON_WET = '#bae6fd';
  var SEED_OK = '#16a34a', SEED_BAD = '#78716c', SPROUT_C = '#15803d', COLD_C = '#0284c7', WARM_C = '#ea580c', NO_C = '#b91c1c';

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function missingList(v) {
    var vi = [], en = [];
    if (v.water === 'dry') { vi.push('thiếu nước'); en.push('no water'); }
    if (v.water === 'flood') { vi.push('thiếu không khí'); en.push('no air'); }
    if (v.temp === 4) { vi.push('quá lạnh (4 °C)'); en.push('too cold (4 °C)'); }
    if (v.seed === 'bad') { vi.push('hạt lép, hỏng'); en.push('damaged seeds'); }
    return { vi: vi, en: en };
  }

  function drawBeaker(v, showStatus) {
    var sprouts = (v.water === 'moist' && v.temp === 28 && v.seed === 'good');
    var miss = missingList(v);
    var s = '';

    if (showStatus) {
      var hVi = sprouts ? 'Sau 3 ngày: hạt nảy mầm' : 'Sau 3 ngày: không nảy mầm';
      var hEn = sprouts ? 'After 3 days: seeds sprout' : 'After 3 days: no sprouting';
      s += T(200, 22, hVi, hEn, { size: 18, weight: 700, fill: sprouts ? SPROUT_C : NO_C, anchor: 'middle' });
    } else {
      s += T(200, 22, 'Cốc đậu xanh ngập nước (28 °C)', 'Flooded mung beans (28 °C)', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
    }

    // Beaker geometry: x=110..270, y=72..218
    var bx = 110, bw = 160, by = 74, bh = 144;

    // Water fill if flooded
    if (v.water === 'flood') {
      s += '<rect x="' + (bx + 3) + '" y="102" width="' + (bw - 6) + '" height="' + (by + bh - 105) + '" fill="' + WATER_C + '" opacity="0.55"/>';
      s += '<line x1="' + (bx + 3) + '" y1="102" x2="' + (bx + bw - 3) + '" y2="102" stroke="#0284c7" stroke-width="2"/>';
    }

    // Cotton layer at bottom (for dry and moist)
    if (v.water !== 'flood') {
      var cFill = v.water === 'moist' ? COTTON_WET : COTTON_DRY;
      s += '<rect x="' + (bx + 4) + '" y="190" width="' + (bw - 8) + '" height="24" rx="6" fill="' + cFill + '" stroke="#94a3b8" stroke-width="1.5"/>';
    }

    // 3 seeds inside beaker
    var seedXs = [150, 190, 230];
    var seedY = v.water === 'flood' ? 202 : 182;
    for (var i = 0; i < seedXs.length; i++) {
      var sx = seedXs[i];
      if (v.seed === 'bad') {
        s += '<ellipse cx="' + sx + '" cy="' + seedY + '" rx="9" ry="5.5" fill="' + SEED_BAD + '" stroke="#44403c" stroke-width="1.5"/>';
      } else if (v.water === 'flood') {
        // Swollen but no sprout
        s += '<ellipse cx="' + sx + '" cy="' + seedY + '" rx="12" ry="8" fill="' + SEED_OK + '" stroke="#14532d" stroke-width="1.5"/>';
      } else {
        s += '<ellipse cx="' + sx + '" cy="' + seedY + '" rx="10" ry="7" fill="' + SEED_OK + '" stroke="#14532d" stroke-width="1.5"/>';
      }
      if (sprouts) {
        s += '<path data-sprout="1" d="M ' + sx + ' ' + (seedY - 6) + ' Q ' + (sx - 8) + ' ' + (seedY - 26) + ' ' + (sx + 6) + ' ' + (seedY - 38) + '" fill="none" stroke="' + SPROUT_C + '" stroke-width="3.5" stroke-linecap="round"/>';
        s += '<ellipse cx="' + (sx + 9) + '" cy="' + (seedY - 40) + '" rx="6" ry="3.5" fill="#22c55e" transform="rotate(-25 ' + (sx + 9) + ' ' + (seedY - 40) + ')"/>';
      }
    }

    // Beaker glass walls
    s += '<path d="M ' + bx + ' ' + by + ' L ' + bx + ' ' + (by + bh) + ' L ' + (bx + bw) + ' ' + (by + bh) + ' L ' + (bx + bw) + ' ' + by + '" fill="none" stroke="' + GLASS + '" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>';

    // Temperature badge on right (x = 290..388)
    var tCol = v.temp === 4 ? COLD_C : WARM_C;
    s += '<rect x="292" y="106" width="90" height="44" rx="10" fill="' + (v.temp === 4 ? '#e0f2fe' : '#ffedd5') + '" stroke="' + tCol + '" stroke-width="2"/>';
    s += T(337, 134, v.temp + ' °C', v.temp + ' °C', { size: 18, weight: 700, fill: tCol, anchor: 'middle' });

    // Bottom status note (missing conditions or all 4 met); hidden on the base picture so it does not answer the prediction
    if (!showStatus) {
      s += T(200, 246, 'Sau 3 ngày sẽ ra sao?', 'What happens after 3 days?', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
    } else if (sprouts) {
      s += T(200, 246, 'Đủ nước, không khí, 28 °C, hạt chắc', 'Water, air, 28 °C, viable seeds', { size: 18, weight: 700, fill: SPROUT_C, anchor: 'middle' });
    } else {
      var shortVi = miss.vi.map(function (x) { return x.replace('thiếu ', '').replace(' (4 °C)', '').replace('hạt lép, hỏng', 'hạt hỏng'); }).join(', ');
      var shortEn = miss.en.map(function (x) { return x.replace(' (4 °C)', ''); }).join(', ');
      s += T(200, 246, 'Thiếu/lỗi: ' + shortVi, 'Issue: ' + shortEn, { size: 18, weight: 700, fill: NO_C, anchor: 'middle' });
    }

    return svg(400, 282, s);
  }

  KL.labs.define({
    lesson: 'b7-seed-germination',
    skill: 'b7-sg-conditions',
    minutes: [1, 3, 2],
    use: B('Thử đổi độ ẩm, nhiệt độ và chất lượng hạt đậu xanh để thấy đủ cả bốn điều kiện cần thì hạt mới nảy mầm sau 3 ngày.',
      'Change moisture, temperature, and seed quality for mung beans to see that all four necessary conditions are needed to sprout in 3 days.'),
    hero: {
      tag: B('Điều kiện nảy mầm của hạt', 'Conditions for seed germination'),
      question: B('Hạt đậu xanh cần gì để nảy mầm? Chỉ có nước đã đủ chưa?',
        'What do mung bean seeds need to germinate? Is water alone enough?'),
      lead: B('Con thử đổi lượng nước, nhiệt độ và chất lượng hạt rồi xem cốc nào có rễ mầm sau 3 ngày nhé!',
        'Try changing water, temperature, and seed quality to see which cup sprouts after 3 days!')
    },
    base: {
      text: B('Đặt các hạt đậu xanh chắc, còn sống vào cốc ngập hẳn nước ở nhiệt độ phòng 28 °C trong 3 ngày.',
        'Place healthy mung bean seeds completely underwater in a cup at room temperature (28 °C) for 3 days.'),
      draw: function () { return drawBeaker({ water: 'flood', temp: 28, seed: 'good' }, false); },
      alt: B('Cốc thí nghiệm chứa hạt đậu xanh ngập hoàn toàn trong nước ở 28 °C.',
        'Experiment cup with mung bean seeds fully submerged in water at 28 °C.')
    },
    predict: {
      question: B('Sau 3 ngày, các hạt đậu xanh ngâm ngập hẳn trong cốc nước ở 28 °C sẽ ra sao?',
        'After 3 days, what happens to mung bean seeds kept fully underwater at 28 °C?'),
      options: [
        B('Không nảy mầm vì thiếu không khí', 'Do not sprout because they lack air'),
        B('Nảy mầm nhanh nhất vì có nhiều nước nhất', 'Sprout fastest because they have the most water'),
        B('Nảy mầm bình thường vì nhiệt độ 28 °C đã đủ ấm', 'Sprout normally because 28 °C is warm enough')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi nước, nhiệt độ và chất lượng hạt', 'Change water, temperature, and seed quality'),
      keep: B('Giữ nguyên giống hạt đậu xanh và thời gian theo dõi 3 ngày.',
        'Keep the mung bean variety and 3-day observation window fixed.'),
      controls: [
        {
          id: 'water', kind: 'choice',
          label: B('Nước và không khí', 'Water and air'),
          values: ['dry', 'moist', 'flood'], start: 'flood',
          text: function (w) {
            if (w === 'dry') return B('Khô', 'Dry');
            if (w === 'moist') return B('Bông ẩm', 'Moist cotton');
            return B('Ngập nước', 'Flooded');
          },
          spec: {
            change: B('độ ẩm và độ thoáng khí quanh hạt', 'moisture and air access around seeds'),
            unit: B('trạng thái', 'state'),
            range: B('khô, bông ẩm hoặc ngập nước', 'dry, moist cotton, or flooded'),
            keep: B('nhiệt độ và chất lượng hạt hiện chọn', 'selected temperature and seed quality'),
            rule: B('khô thì thiếu nước; ngập nước thì thiếu không khí (oxygen); chỉ bông ẩm mới đủ cả nước và không khí', 'dry lacks water; flooded lacks air (oxygen); only moist cotton gives both water and air')
          }
        },
        {
          id: 'temp', kind: 'choice',
          label: B('Nhiệt độ', 'Temperature'),
          values: [4, 28], start: 28,
          text: function (t) { return t === 4 ? B('4 °C (tủ lạnh)', '4 °C (fridge)') : B('28 °C (phòng)', '28 °C (room)'); },
          spec: {
            change: B('nhiệt độ đặt cốc hạt', 'temperature around the cup'),
            unit: B('°C', '°C'),
            range: B('4 °C hoặc 28 °C', '4 °C or 28 °C'),
            keep: B('lượng nước và chất lượng hạt hiện chọn', 'selected water and seed quality'),
            rule: B('28 °C thích hợp cho đậu xanh nảy mầm trong 3 ngày; 4 °C quá lạnh nên hạt chưa nảy mầm', '28 °C suits mung bean germination in 3 days; 4 °C is too cold for sprouting in 3 days')
          }
        },
        {
          id: 'seed', kind: 'choice',
          label: B('Chất lượng hạt', 'Seed quality'),
          values: ['good', 'bad'], start: 'good',
          text: function (sd) { return sd === 'good' ? B('Hạt chắc', 'Viable seeds') : B('Hạt lép, hỏng', 'Damaged seeds'); },
          spec: {
            change: B('chất lượng bên trong của hạt', 'internal quality of the seeds'),
            unit: B('loại hạt', 'seed state'),
            range: B('hạt chắc còn sống hoặc hạt lép, hỏng', 'viable seeds or damaged seeds'),
            keep: B('độ ẩm và nhiệt độ hiện chọn', 'selected moisture and temperature'),
            rule: B('hạt lép, hỏng mất phôi sống nên không thể nảy mầm dù bên ngoài đủ ẩm và ấm', 'damaged seeds lack a living embryo and cannot sprout even with moisture and warmth')
          }
        }
      ],
      draw: function (v) { return drawBeaker(v, true); },
      alt: function (v) {
        var sprouts = (v.water === 'moist' && v.temp === 28 && v.seed === 'good');
        return B('Cốc đậu xanh (' + v.water + ', ' + v.temp + ' °C, ' + v.seed + '): ' + (sprouts ? 'nảy mầm sau 3 ngày.' : 'không nảy mầm.'),
          'Mung bean cup (' + v.water + ', ' + v.temp + ' °C, ' + v.seed + '): ' + (sprouts ? 'sprouts after 3 days.' : 'does not sprout.'));
      },
      readout: function (v) {
        var sprouts = (v.water === 'moist' && v.temp === 28 && v.seed === 'good');
        if (sprouts) {
          return [
            B('Hạt nứt vỏ và mọc rễ mầm sau 3 ngày.', 'Seeds crack open and grow sprouts after 3 days.'),
            B('Đủ cả 4 điều kiện cần: nước, không khí, nhiệt độ 28 °C và hạt chắc còn sống.', 'All 4 necessary conditions are met: water, air, 28 °C warmth, and viable seeds.')
          ];
        }
        var miss = missingList(v);
        return [
          B('Hạt không nảy mầm sau 3 ngày.', 'Seeds do not sprout after 3 days.'),
          B('Nguyên nhân: ' + miss.vi.join('; ') + '.', 'Reason: ' + miss.en.join('; ') + '.')
        ];
      }
    },
    explain: {
      title: B('Nước chưa đủ: hạt cần đồng thời nước, không khí, nhiệt độ thích hợp và hạt còn sống', 'Water is not enough: seeds need water, air, suitable warmth, and a living embryo'),
      lines: [
        B('Nước, không khí (oxygen cho hô hấp tế bào) và nhiệt độ thích hợp là ba điều kiện cần bên ngoài; hạt chắc, còn sống là điều kiện cần bên trong.',
          'Water, air (oxygen for cellular respiration), and suitable temperature are external necessary conditions; a viable living seed is the internal condition.'),
        B('Khi hạt ngập hẳn trong nước, hạt hút nước trương lên nhưng bị thiếu không khí để hô hấp tạo năng lượng nên không mọc mầm.',
          'When fully submerged, seeds swell with water but lack oxygen for respiration, so they fail to sprout.'),
        B('Thiếu bất kì một trong bốn điều kiện cần nào thì hạt đậu xanh trong mô hình đều không nảy mầm sau 3 ngày.',
          'Missing any one of the four necessary conditions prevents the mung beans from sprouting in 3 days.')
      ],
      limit: B('Kết quả trên là của mô hình sau 3 ngày với đậu xanh. Loài hạt khác cần nhiệt độ khác; ở chỗ lạnh hạt có thể mọc rất chậm chứ không phải không bao giờ mọc.',
        'These results apply to this 3-day mung bean model. Other species need different temperatures; in cold conditions some seeds sprout very slowly rather than never.')
    },
    transfer: [
      {
        id: 'xp-gm-which-cup',
        question: B('Bốn cốc hạt đậu xanh đặt 3 ngày: Cốc 1 bông ẩm 28 °C hạt chắc; Cốc 2 bông khô 28 °C hạt chắc; Cốc 3 bông ẩm 4 °C hạt chắc; Cốc 4 bông ẩm 28 °C hạt lép hỏng. Cốc nào nảy mầm?',
          'Four cups of mung beans after 3 days: Cup 1 moist 28 °C viable; Cup 2 dry 28 °C viable; Cup 3 moist 4 °C viable; Cup 4 moist 28 °C damaged. Which cup sprouts?'),
        options: [
          { text: B('Chỉ Cốc 1', 'Only Cup 1') },
          { text: B('Cốc 1 và Cốc 3 vì cả hai đều có bông ẩm và hạt chắc', 'Cup 1 and Cup 3 because both have moist cotton and viable seeds'),
            hint: B('Cốc 3 đặt ở nhiệt độ 4 °C (tủ lạnh). Nhiệt độ đó có đủ ấm cho đậu xanh nảy mầm sau 3 ngày không?',
              'Cup 3 is at 4 °C (fridge). Is that warm enough for mung beans to sprout in 3 days?') },
          { text: B('Cốc 1 và Cốc 4 vì cả hai đều đủ bông ẩm và 28 °C', 'Cup 1 and Cup 4 because both have moist cotton and 28 °C'),
            hint: B('Nhìn kỹ chất lượng hạt của Cốc 4: hạt lép, hỏng có còn phôi sống để nảy mầm không?',
              'Check the seed quality in Cup 4: can damaged seeds without a living embryo sprout?') },
          { text: B('Cốc 1 và Cốc 2 vì cả hai đều đặt ở 28 °C với hạt chắc', 'Cup 1 and Cup 2 because both are at 28 °C with viable seeds'),
            hint: B('Cốc 2 dùng bông khô. Thiếu nước thì hạt có kích hoạt được quá trình nảy mầm không?',
              'Cup 2 has dry cotton. Without water, can germination begin?') }
        ],
        correct: 0,
        proof: B('Bước 1: Cốc 2 thiếu nước, Cốc 3 quá lạnh (4 °C), Cốc 4 hạt lép hỏng. Bước 2: Chỉ Cốc 1 đủ cả nước, không khí, 28 °C và hạt chắc nên nảy mầm.',
          'Step 1: Cup 2 lacks water, Cup 3 is too cold (4 °C), Cup 4 has damaged seeds. Step 2: Only Cup 1 meets all four conditions and sprouts.')
      },
      {
        id: 'xp-gm-flood-error',
        question: B('Tuấn nói: "Cốc đổ ngập nước có nhiều nước nhất nên hạt đậu xanh chắc chắn nảy mầm tốt nhất." Tuấn sai ở đâu?',
        'Tuan says: "A flooded cup has the most water, so mung beans will definitely sprout best." Where is Tuan wrong?'),
        options: [
          { text: B('Nước ngập kín làm hạt thiếu không khí để hô hấp nên không nảy mầm', 'Full water blocks air needed for respiration, so seeds do not sprout') },
          { text: B('Nước ngập làm nhiệt độ trong cốc tự giảm xuống 4 °C khiến hạt bị lạnh', 'Flooding makes the cup temperature drop to 4 °C so seeds freeze'),
            hint: B('Cốc ngập nước vẫn đặt ở nhiệt độ phòng 28 °C; thứ bị nước đẩy hết ra ngoài là gì?',
              'The flooded cup is still at 28 °C room temperature; what does full water block from reaching the seeds?') },
          { text: B('Hạt đậu xanh không cần nước, chỉ cần nhiệt độ ấm và không khí là đủ', 'Mung beans do not need water, only warmth and air are enough'),
            hint: B('Thử chọn trạng thái "Khô" ở 28 °C trên mô hình xem hạt không có nước có nảy mầm không?',
              'Try the "Dry" setting at 28 °C in the model: do seeds sprout without water?') },
          { text: B('Đổ ngập nước chỉ làm hạt nảy mầm chậm hơn 1 ngày chứ vẫn mọc bình thường', 'Flooding only delays sprouting by 1 day and seeds still grow normally'),
            hint: B('Hạt bị ngập kín nước thiếu oxygen để hô hấp tế bào; không có năng lượng thì rễ mầm có mọc nổi không?',
              'Submerged seeds lack oxygen for cellular respiration; without energy, can sprouts grow?') }
        ],
        correct: 0,
        proof: B('Bước 1: Nước là điều kiện cần nhưng chưa đủ để hạt nảy mầm. Bước 2: Đổ ngập kín nước làm hạt thiếu không khí (oxygen) cho hô hấp tế bào nên hạt chỉ trương lên mà không mọc mầm.',
          'Step 1: Water is necessary but not sufficient. Step 2: Flooding cuts off air (oxygen) for cellular respiration, so seeds swell without sprouting.')
      },
      {
        id: 'xp-gm-fair-test',
        question: B('Muốn làm thí nghiệm chứng minh nhiệt độ ảnh hưởng tới sự nảy mầm của hạt đậu xanh, hai cốc đối chứng cần khác nhau ở điều gì?',
          'To test whether temperature affects mung bean germination, what must differ between the two cups?'),
        options: [
          { text: B('Chỉ khác nhiệt độ; độ ẩm, không khí và chất lượng hạt giữ giống nhau', 'Only temperature differs; moisture, air, and seed quality stay the same') },
          { text: B('Một cốc bông ẩm 28 °C hạt chắc, cốc kia bông khô 4 °C hạt chắc', 'One cup moist 28 °C viable, the other dry 4 °C viable'),
            hint: B('Nếu đổi cả nhiệt độ lẫn độ ẩm cùng lúc, khi cốc kia không mọc con có biết là do lạnh hay do khô không?',
              'If both temperature and moisture change, can you tell whether cold or dryness stopped sprouting?') },
          { text: B('Đổi cả ba yếu tố nước, nhiệt độ và chất lượng hạt cho thấy rõ sự khác biệt', 'Change water, temperature, and seed quality together for a clear difference'),
            hint: B('Trong thí nghiệm khoa học, mỗi lần kiểm tra một yếu tố thì chỉ được thay đổi mấy yếu tố?',
              'In a fair scientific test, how many variables should you change at a time?') },
          { text: B('Hai cốc giữ cùng nhiệt độ 28 °C, chỉ thay đổi lượng nước để so sánh', 'Keep both cups at 28 °C and change only the amount of water'),
            hint: B('Nếu cả hai cốc cùng ở 28 °C thì thí nghiệm đang kiểm tra nước hay đang kiểm tra nhiệt độ?',
              'If both cups are at 28 °C, are you testing water or testing temperature?') }
        ],
        correct: 0,
        proof: B('Bước 1: Để kết luận riêng về nhiệt độ, phải giữ nguyên mọi yếu tố khác (bông ẩm, thoáng khí, hạt chắc). Bước 2: Chỉ cho hai cốc khác nhau duy nhất ở nhiệt độ (ví dụ 28 °C và 4 °C).',
          'Step 1: To isolate temperature, keep moisture, air, and seed quality identical. Step 2: Vary only temperature (e.g., 28 °C vs. 4 °C).')
      }
    ],
    done: B('Hạt đậu xanh cần đồng thời nước, không khí, nhiệt độ thích hợp và hạt chắc còn sống để nảy mầm; thiếu một điều kiện cần thì sau 3 ngày hạt chưa mọc mầm.',
      'Mung beans need water, air, suitable warmth, and viable seeds together to sprout; missing any necessary condition means no sprouting after 3 days.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
