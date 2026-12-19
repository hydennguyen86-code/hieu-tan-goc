/* Phòng thử · KHTN 7 · b7-leaf-water · kỹ năng b7-lw-transpire (Lô PT-4).
 * Fixed 10-leaf branch after 2 hours (số giả sử, mL): coat (none, top, bottom, both) x wind (still, windy) = 8 combos.
 * Droplets = 2 * mL (1..18 droplets) + leaf cross-section with 3 top stomata and 9 bottom stomata.
 * Wind arrow lines and label always change SVG even when coat='both' (Rule 16).
 * Question ids xp-lw-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Khoa học tự nhiên 7 Kết nối tri thức, tr. 103 (phân bố khí khổng, lá sen/súng) và Bài 30 tr. 128 (thoát hơi nước qua khí khổng).
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569', LEAF = '#15803d', LEAF_BG = '#dcfce7', DROP = '#0284c7', VASELINE = '#d97706';

  var ML = {
    still: { none: 6, top: 5, bottom: 1, both: 0.5 },
    windy: { none: 9, top: 8, bottom: 1.5, both: 0.5 }
  };

  function viNum(x) { return String(x).replace('.', ','); }
  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function drawScene(coat, wind, showDrops) {
    var s = '';
    // Left: translucent plastic bag with branch
    s += '<rect x="24" y="48" width="184" height="168" rx="18" fill="#f0f9ff" fill-opacity="0.7" stroke="#64748b" stroke-width="2.2"/>';
    // Branch stem + 4 stylized leaves
    s += '<line x1="116" y1="208" x2="116" y2="96" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>';
    s += '<ellipse cx="86" cy="146" rx="26" ry="12" transform="rotate(-24 86 146)" fill="' + LEAF + '"/>';
    s += '<ellipse cx="146" cy="146" rx="26" ry="12" transform="rotate(24 146 146)" fill="' + LEAF + '"/>';
    s += '<ellipse cx="90" cy="108" rx="22" ry="10" transform="rotate(-30 90 108)" fill="' + LEAF + '"/>';
    s += '<ellipse cx="142" cy="108" rx="22" ry="10" transform="rotate(30 142 108)" fill="' + LEAF + '"/>';

    // Wind lines indicator (always reflects wind state even when coat='both')
    if (wind === 'windy') {
      s += '<g data-wind="windy">';
      s += '<path d="M28,66 Q48,60 66,66" fill="none" stroke="#0284c7" stroke-width="2.5" stroke-linecap="round"/>';
      s += '<path d="M28,78 Q50,72 72,78" fill="none" stroke="#0284c7" stroke-width="2.5" stroke-linecap="round"/>';
      s += '<polygon points="72,74 80,78 72,82" fill="#0284c7"/>';
      s += '</g>';
      s += T(154, 74, 'Có gió', 'Windy', { size: 18, weight: 700, fill: '#0369a1', anchor: 'middle' });
    } else {
      s += '<g data-wind="still"></g>';
      s += T(116, 74, 'Lặng gió', 'Still air', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
    }

    // Water droplets strictly proportional to mL: 1 dot = 0.5 mL (1..18 dots)
    if (showDrops) {
      var ml = ML[wind][coat];
      var count = Math.round(ml * 2);
      var cols = 6;
      for (var i = 0; i < count; i++) {
        var r = Math.floor(i / cols);
        var c = i % cols;
        var dx = 42 + c * 28 + (r % 2 === 1 ? 6 : 0);
        var dy = 162 + r * 14;
        s += '<circle data-drop="1" cx="' + dx + '" cy="' + dy + '" r="4.2" fill="' + DROP + '"/>';
      }
      s += T(116, 232, '1 chấm = 0,5 mL', '1 dot = 0.5 mL', { size: 18, weight: 700, fill: DROP, anchor: 'middle' });
    }

    // Right: leaf cross-section showing 3 top stomata & 9 bottom stomata
    s += '<rect x="228" y="48" width="152" height="192" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(304, 68, 'Mặt cắt lá', 'Leaf section', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
    s += T(304, 108, 'Trên: ít (3)', 'Top: few (3)', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
    // Leaf blade slab (y=144..178)
    s += '<rect x="244" y="144" width="120" height="34" rx="6" fill="' + LEAF_BG + '" stroke="' + LEAF + '" stroke-width="2.2"/>';
    // 3 stomata on top surface
    var topXs = [266, 304, 342];
    for (var t = 0; t < topXs.length; t++) {
      s += '<ellipse data-stoma-top="1" cx="' + topXs[t] + '" cy="144" rx="5" ry="3.2" fill="#0f766e"/>';
    }
    // 9 stomata on bottom surface
    for (var b = 0; b < 9; b++) {
      var bx = 252 + b * 13;
      s += '<ellipse data-stoma-bottom="1" cx="' + bx + '" cy="178" rx="4.2" ry="3.2" fill="#0f766e"/>';
    }
    // Vaseline coating layers
    if (coat === 'top' || coat === 'both') {
      s += '<rect data-coat-top="1" x="242" y="132" width="124" height="10" rx="4" fill="' + VASELINE + '" fill-opacity="0.85"/>';
    }
    if (coat === 'bottom' || coat === 'both') {
      s += '<rect data-coat-bottom="1" x="242" y="180" width="124" height="10" rx="4" fill="' + VASELINE + '" fill-opacity="0.85"/>';
    }
    s += T(304, 212, 'Dưới: nhiều (9)', 'Bottom: many (9)', { size: 18, weight: 700, fill: LEAF, anchor: 'middle' });
    return s;
  }

  KL.labs.define({
    lesson: 'b7-leaf-water',
    skill: 'b7-lw-transpire',
    minutes: [1, 3, 2],
    use: B('Giữ nguyên cành 10 lá trong 2 giờ, thử bôi vaseline lên mặt trên, mặt dưới hoặc cả hai mặt lá khi lặng gió và có gió để thấy phần lớn nước thoát qua khí khổng ở mặt dưới.',
      'Keep a 10-leaf branch for 2 hours and coat top, bottom, or both leaf surfaces in still or windy air to see how most water escapes through bottom stomata.'),
    hero: {
      tag: B('Mặt lá và khí khổng', 'Leaf surfaces and stomata'),
      question: B('Nước thoát ra từ mặt trên hay mặt dưới của lá nhiều hơn?',
        'Does more water escape from the upper or lower surface of a leaf?'),
      lead: B('Bôi vaseline bịt kín từng mặt lá và bật tắt gió để xem lượng nước đọng trong túi thay đổi ra sao.',
        'Coat each leaf surface with vaseline and toggle wind to see how the water collected in the bag changes.')
    },
    base: {
      text: B('Cành cây trên cạn có 10 lá được bôi kín vaseline ở mặt dưới lá rồi bọc túi kín ở thời điểm 0 giờ.',
        'A 10-leaf land-plant branch has its lower leaf surfaces coated with vaseline and sealed in a bag at hour 0.'),
      draw: function () {
        var s = T(200, 26, 'Bôi mặt dưới · Lúc 0 giờ', 'Bottom coated · Hour 0', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
        s += drawScene('bottom', 'still', false);
        s += T(200, 266, 'Sau 2 giờ sẽ thu được nhiều hay ít nước?', 'After 2 hours, much or little water?', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
        return svg(400, 298, s);
      },
      alt: B('Cành 10 lá trong túi nilon ở 0 giờ, mặt dưới lá có lớp vaseline phủ kín; mặt cắt lá minh hoạ mặt trên 3 khí khổng, mặt dưới 9 khí khổng.',
        'A 10-leaf branch in a bag at hour 0 with vaseline on the underside; cross-section shows 3 top stomata and 9 bottom stomata.')
    },
    predict: {
      question: B('Với đa số cây trên cạn, nước thoát ra từ mặt nào của lá nhiều hơn?',
        'For most land plants, which leaf surface releases more water vapor?'),
      options: [
        B('Mặt dưới nhiều hơn vì mặt dưới có nhiều khí khổng hơn', 'Lower surface, because it has far more stomata'),
        B('Mặt trên nhiều hơn vì mặt trên đón trực tiếp ánh nắng', 'Upper surface, because it directly faces sunlight'),
        B('Hai mặt thoát nước bằng nhau vì độ dày lớp biểu bì như nhau', 'Both surfaces release equal water')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi mặt bôi vaseline và gió (10 lá · 2 giờ)', 'Change coated surface and wind (10 leaves · 2 h)'),
      keep: B('Giữ nguyên cành 10 lá trên cạn và thời gian 2 giờ; bảng mL là số giả sử minh hoạ.',
        'Keep a 10-leaf land-plant branch for 2 hours; mL figures are illustrative.'),
      controls: [
        {
          id: 'coat', kind: 'choice',
          label: B('Mặt bôi vaseline', 'Vaseline coating'),
          values: ['none', 'top', 'bottom', 'both'], start: 'bottom',
          text: function (c) {
            if (c === 'none') return B('Không bôi', 'None');
            if (c === 'top') return B('Bôi mặt trên', 'Top only');
            if (c === 'bottom') return B('Bôi mặt dưới', 'Bottom only');
            return B('Bôi cả hai mặt', 'Both sides');
          },
          spec: {
            change: B('mặt lá bị bịt kín khí khổng bằng vaseline', 'which leaf surface is sealed with vaseline'),
            unit: B('mặt bôi', 'coated surface'),
            range: B('không bôi, mặt trên, mặt dưới hoặc cả hai mặt', 'none, top, bottom, or both'),
            keep: B('cành 10 lá, thời gian 2 giờ và chế độ gió', '10-leaf branch, 2 hours, and wind setting'),
            rule: B('bịt mặt dưới làm lượng nước thoát giảm mạnh nhất vì mặt dưới tập trung nhiều khí khổng', 'sealing the underside cuts water loss most because most stomata are underneath')
          }
        },
        {
          id: 'wind', kind: 'choice',
          label: B('Chế độ gió', 'Wind'),
          values: ['still', 'windy'], start: 'still',
          text: function (w) { return w === 'still' ? B('Lặng gió', 'Still air') : B('Có gió', 'Windy'); },
          spec: {
            change: B('có hay không luồng gió thổi qua lá', 'still air vs blowing wind'),
            unit: B('trạng thái gió', 'wind state'),
            range: B('lặng gió hoặc có gió', 'still or windy'),
            keep: B('cành 10 lá, 2 giờ và mặt bôi vaseline', '10-leaf branch, 2 hours, and coating'),
            rule: B('có gió làm nước thoát qua khí khổng nhanh hơn; khi bịt cả hai mặt thì gió hầu như không đổi kết quả', 'wind speeds water loss through open stomata; with both sides sealed it barely changes')
          }
        }
      ],
      draw: function (v) {
        var ml = ML[v.wind][v.coat];
        var coatVi = { none: 'Không bôi', top: 'Bôi mặt trên', bottom: 'Bôi mặt dưới', both: 'Bôi hai mặt' }[v.coat];
        var coatEn = { none: 'No coat', top: 'Top coated', bottom: 'Bottom coated', both: 'Both coated' }[v.coat];
        var s = T(200, 26, coatVi + ' · ' + (v.wind === 'windy' ? 'Có gió' : 'Lặng gió'),
          coatEn + ' · ' + (v.wind === 'windy' ? 'Windy' : 'Still'), { size: 18, weight: 700, fill: INK, anchor: 'middle' });
        s += drawScene(v.coat, v.wind, true);
        s += T(200, 280, 'Nước thoát sau 2 giờ: ' + viNum(ml) + ' mL',
          'Water lost after 2 h: ' + ml + ' mL', { size: 18, weight: 700, fill: DROP, anchor: 'middle' });
        return svg(400, 314, s);
      },
      alt: function (v) {
        var ml = ML[v.wind][v.coat];
        return B('Cành 10 lá sau 2 giờ (' + v.coat + ', ' + (v.wind === 'windy' ? 'có gió' : 'lặng gió') + ') thoát ' + viNum(ml) + ' mL nước; mặt cắt lá có 3 khí khổng mặt trên và 9 khí khổng mặt dưới.',
          '10-leaf branch after 2 h (' + v.coat + ', ' + v.wind + ') releases ' + ml + ' mL water; cross-section shows 3 top and 9 bottom stomata.');
      },
      readout: function (v) {
        var ml = ML[v.wind][v.coat];
        var noteVi = v.coat === 'both'
          ? 'Đã bịt kín cả hai mặt khí khổng, vẫn còn 0,5 mL thấm qua lớp ngoài của lá.'
          : (v.coat === 'bottom'
            ? 'Bịt mặt dưới chặn phần lớn khí khổng nên lượng nước giảm rất mạnh.'
            : (v.coat === 'top'
              ? 'Mặt trên ít khí khổng nên bịt mặt trên chỉ làm giảm nhẹ (1 mL).'
              : 'Cả hai mặt mở tự do; có gió đẩy hơi nước đi nhanh làm tăng từ 6 lên 9 mL.'));
        var noteEn = v.coat === 'both'
          ? 'With both sides sealed, 0.5 mL still escapes through the outer leaf surface.'
          : (v.coat === 'bottom'
            ? 'Sealing the underside blocks most stomata, cutting water loss sharply.'
            : (v.coat === 'top'
              ? 'The upper side has few stomata, so sealing it lowers water loss by only 1 mL.'
              : 'Both sides are open; wind carries vapor away faster, raising loss from 6 to 9 mL.'));
        return [
          B('Sau 2 giờ (10 lá): thoát ' + viNum(ml) + ' mL nước.', 'After 2 h (10 leaves): ' + ml + ' mL of water lost.'),
          B(noteVi, noteEn)
        ];
      }
    },
    explain: {
      title: B('Phần lớn nước thoát qua khí khổng ở mặt dưới lá', 'Most water escapes through underside stomata'),
      lines: [
        B('Ở đa số cây trên cạn, mặt dưới lá có nhiều khí khổng hơn mặt trên.',
          'In most land plants, the lower leaf surface has more stomata than the upper surface.'),
        B('Khi lặng gió, bịt mặt trên chỉ giảm 6 → 5 mL, nhưng bịt mặt dưới giảm mạnh 6 → 1 mL.',
          'In still air, sealing the top drops loss only from 6 to 5 mL, whereas sealing the bottom drops it from 6 to 1 mL.'),
        B('Gió thổi mang hơi nước quanh lá đi nhanh nên khi khí khổng mở, lượng nước thoát tăng (6 → 9 mL).',
          'Wind blows humid air away, raising transpiration when stomata are open (6 -> 9 mL).')
      ],
      limit: B('Quy luật này đúng với đa số cây trên cạn; lá sen, lá súng (cây thuỷ sinh nổi trên mặt nước) có nhiều khí khổng ở mặt trên hơn (SGK KHTN 7 tr. 103). Khi bôi cả hai mặt vẫn còn 0,5 mL thoát qua lớp ngoài của lá.',
        'This holds for most land plants; floating aquatic leaves like lotus and water lily have more stomata on the upper surface. Coating both sides still leaves 0.5 mL escaping through the outer cuticle.')
    },
    transfer: [
      {
        id: 'xp-lw-drop',
        question: B('Theo bảng số giả sử lúc lặng gió: không bôi thoát 6 mL, chỉ bôi mặt trên thoát 5 mL, chỉ bôi mặt dưới còn 1 mL. Khi chỉ bôi mặt dưới, lượng nước thoát giảm bao nhiêu mL so với không bôi?',
          'In still air (illustrative): uncoated loses 6 mL, top-coated loses 5 mL, bottom-coated loses 1 mL. How many mL less does bottom-coated lose compared with uncoated?'),
        options: [
          { text: B('5 mL', '5 mL') },
          { text: B('1 mL', '1 mL'),
            hint: B('1 mL là lượng nước vẫn còn thoát ra khi bôi mặt dưới. Đề hỏi giảm đi bao nhiêu so với 6 mL.',
              '1 mL is what still escapes. Subtract 1 from 6 to find the reduction.') },
          { text: B('4 mL', '4 mL'),
            hint: B('Đó là phép trừ so với trường hợp bôi mặt trên; đề hỏi so với trường hợp không bôi (6 mL).',
              'That compares with the top-coated case; the question asks to compare with the uncoated 6 mL case.') },
          { text: B('5,5 mL', '5.5 mL'),
            hint: B('Đó là độ giảm khi bôi kín cả hai mặt; ở đây chỉ bôi mặt dưới nên vẫn còn lại 1 mL nước thoát ra.',
              'That is the drop when both sides are sealed; bottom-only coating still leaves 1 mL of water.') }
        ],
        correct: 0,
        proof: B('Không bôi thoát 6 mL, chỉ bôi mặt dưới còn 1 mL nên lượng nước giảm 6 − 1 = 5 mL.',
          'Uncoated loses 6 mL and bottom-coated loses 1 mL, a reduction of 6 - 1 = 5 mL.')
      },
      {
        id: 'xp-lw-lotus',
        question: B('Lá sen nổi sát mặt nước ao (mặt dưới chạm nước, mặt trên hướng ra không khí). Nếu bôi kín vaseline lên mặt trên lá sen, sự thoát hơi nước sẽ thế nào?',
          'A lotus leaf floats on pond water (underside touches water, upper side faces air). If you coat the upper surface with vaseline, what happens to transpiration?'),
        options: [
          { text: B('Giảm mạnh vì lá sen nổi trên nước nên khí khổng tập trung ở mặt trên', 'Drops sharply because floating lotus leaves have stomata mainly on top') },
          { text: B('Hầu như không đổi vì mọi loài cây đều có khí khổng chủ yếu ở mặt dưới', 'Barely changes because all plants keep stomata on the underside'),
            hint: B('Hãy xem mặt nào của lá sen tiếp xúc trực tiếp với không khí và mặt nào úp sát mặt nước ao.',
              'Check which side of a floating lotus leaf faces the air and which side rests on pond water.') },
          { text: B('Tăng mạnh vì vaseline hút nước từ mặt ao lên lá nhanh hơn', 'Increases sharply because vaseline pulls pond water upward'),
            hint: B('Trên mô hình, việc bôi lớp vaseline làm lượng nước thoát ra tăng lên hay giảm đi?',
              'In the model, did coating with vaseline increase or decrease water loss?') },
          { text: B('Không thể dự đoán vì lá sen không có khí khổng', 'Cannot tell because lotus leaves have no stomata'),
            hint: B('Lá sen vẫn cần trao đổi khí với không khí; hãy đối chiếu phần giới hạn của mô hình về cây thuỷ sinh nổi.',
              'A lotus leaf still exchanges gases with air; check the model limit note about floating aquatic plants.') }
        ],
        correct: 0,
        proof: B('Khác với cây trên cạn, lá sen nổi trên mặt nước nên khí khổng nằm chủ yếu ở mặt trên; bịt mặt trên làm thoát hơi nước giảm mạnh.',
          'Unlike land plants, floating lotus leaves have stomata mainly on top, so sealing the top sharply reduces transpiration.')
      },
      {
        id: 'xp-lw-cutin',
        question: B('Nhìn hình mặt cắt lá khi đã bôi kín vaseline cả hai mặt: cả lúc lặng gió lẫn có gió đều còn 0,5 mL nước. Kết luận nào đúng?',
          'Look at the leaf coated on both sides: both still and windy air still give 0.5 mL. Which conclusion is right?'),
        draw: function () {
          var s = T(200, 26, 'Bôi kín cả hai mặt · 0,5 mL', 'Both sides coated · 0.5 mL', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
          s += drawScene('both', 'windy', true);
          s += T(200, 280, 'Lặng gió: 0,5 mL · Có gió: 0,5 mL', 'Still: 0.5 mL · Windy: 0.5 mL', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
          return svg(400, 314, s);
        },
        alt: B('Cành 10 lá bôi kín vaseline cả hai mặt khi có gió vẫn chỉ thoát 0,5 mL nước.',
          'A 10-leaf branch coated on both surfaces in wind still releases only 0.5 mL of water.'),
        options: [
          { text: B('Khí khổng bị bịt kín gần hết; 0,5 mL còn lại thấm chậm qua lớp ngoài của lá', 'Stomata are sealed; the remaining 0.5 mL seeps slowly through the outer leaf surface') },
          { text: B('Gió không bao giờ ảnh hưởng đến lượng nước thoát ra của lá cây', 'Wind never affects how much water leaves lose'),
            hint: B('So sánh 6 mL (lặng gió) với 9 mL (có gió) khi chưa bôi vaseline trên mô hình.',
              'Compare 6 mL (still) and 9 mL (windy) when uncoated in the model.') },
          { text: B('Toàn bộ nước của cây thực ra thoát ra từ cành gỗ chứ không từ lá', 'All water actually escapes from the woody stem, not the leaves'),
            hint: B('So sánh lượng nước thoát khi không bôi (6 mL) với khi chỉ bôi mặt dưới lá (1 mL).',
              'Compare uncoated (6 mL) with bottom-coated only (1 mL).') },
          { text: B('Lớp vaseline tự tan chảy tạo thành 0,5 mL nước trong túi', 'The vaseline itself melts into 0.5 mL of water'),
            hint: B('Vaseline là lớp sáp không thấm nước và không biến thành nước; hãy xem phần giới hạn của mô hình về trường hợp bôi cả hai mặt.',
              'Vaseline is wax and does not turn into water; check the model limit note for coating both sides.') }
        ],
        correct: 0,
        proof: B('Khi khí khổng hai mặt bị bịt, sự thoát hơi nước qua khí khổng dừng lại, chỉ còn lượng nhỏ 0,5 mL thấm qua lớp ngoài của lá.',
          'With both sides sealed, stomatal transpiration stops and only 0.5 mL seeps through the outer leaf layer.')
      }
    ],
    done: B('Ở đa số cây trên cạn, khí khổng tập trung ở mặt dưới lá nên nước thoát chủ yếu qua mặt dưới và tăng nhanh hơn khi có gió.',
      'In most land plants, stomata are denser underneath, so most water escapes from the lower surface and faster in wind.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
