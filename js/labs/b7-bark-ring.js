/* Phòng thử · KHTN 7 · b7-bark-ring · bài b7-plant-transport · kỹ năng b7-pt-vessels (Lô VD-9).
 * Bark-ringing (girdling) experiment: removing a 2 cm ring of outer bark cuts the phloem (organic matter
 * downward stream) while leaving the inner xylem (water upward stream) intact. Leaves stay fresh and
 * organic matter accumulates at the upper lip, causing swelling — the basis of air layering (chiết cành).
 * Simulated data ("Số giả sử"), upper-lip swelling (mm):
 *   intact (không khoanh): 1 wk -> 0, 2 wk -> 0, 4 wk -> 0
 *   ringed (khoanh vỏ):    1 wk -> 2, 2 wk -> 4, 4 wk -> 7
 * Leaves remain fresh across all 6 combos.
 * Grade 7 rules: font-size >= 18 in 400 px viewBox.
 * Hints never write out the calculation to the answer (luật 19).
 * Question ids xp-br-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Khoa học tự nhiên 7 KNTT Bài 28, 29, 30 (Trao đổi nước và chất dinh dưỡng ở thực vật), REPO-GOC commit 8f71218 (lessons/b7-plant-transport/lesson.js), tài liệu khuyến nông về kỹ thuật chiết cành (University of Florida IFAS Extension "Layering Propagation" / Trung tâm Khuyến nông Quốc gia, đọc ngày 19/12/2026, không sao chép nguyên văn); lời, số giả sử, câu hỏi và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BLUE = '#0369a1', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#b91c1c';

  var SWELL = {
    intact: { 1: 0, 2: 0, 4: 0 },
    ringed: { 1: 2, 2: 4, 4: 7 }
  };

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function arrowUp(x, y1, y2, color) {
    return '<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + (y2 + 6) + '" stroke="' + color + '" stroke-width="3" stroke-linecap="round"/>' +
      '<polygon points="' + x + ',' + y2 + ' ' + (x - 5) + ',' + (y2 + 9) + ' ' + (x + 5) + ',' + (y2 + 9) + '" fill="' + color + '"/>';
  }
  function arrowDown(x, y1, y2, color) {
    return '<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + (y2 - 6) + '" stroke="' + color + '" stroke-width="3" stroke-linecap="round"/>' +
      '<polygon points="' + x + ',' + y2 + ' ' + (x - 5) + ',' + (y2 - 9) + ' ' + (x + 5) + ',' + (y2 - 9) + '" fill="' + color + '"/>';
  }

  // Branch centered at cx=186: wood x=160..212 (w=52), bark left 142..160, bark right 212..230.
  function drawBranch(isRinged, mm) {
    var swellPx = mm * 3; // proportional: 0 -> 0 px, 2 -> 6 px, 4 -> 12 px, 7 -> 21 px
    var s = '';

    // Fresh green leaves at the top of the branch
    s += '<g data-leaves="fresh">';
    s += '<ellipse cx="152" cy="84" rx="28" ry="12" transform="rotate(-24 152 84)" fill="#22c55e" stroke="#15803d" stroke-width="2"/>';
    s += '<ellipse cx="220" cy="84" rx="28" ry="12" transform="rotate(24 220 84)" fill="#22c55e" stroke="#15803d" stroke-width="2"/>';
    s += '<ellipse cx="186" cy="70" rx="14" ry="22" fill="#4ade80" stroke="#15803d" stroke-width="2"/>';
    s += '</g>';

    // Inner wood (xylem) — continuous intact cylinder in all cases
    s += '<rect x="160" y="96" width="52" height="222" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>';
    // Upward blue xylem arrows inside wood
    s += '<g data-xylem="up">';
    s += arrowUp(176, 304, 248, BLUE) + arrowUp(176, 224, 168, BLUE) + arrowUp(176, 150, 104, BLUE);
    s += arrowUp(196, 304, 248, BLUE) + arrowUp(196, 224, 168, BLUE) + arrowUp(196, 150, 104, BLUE);
    s += '</g>';

    if (!isRinged) {
      // Intact outer bark strips (phloem) on both sides
      s += '<rect data-swell-mm="0" data-swell-px="0" x="142" y="96" width="18" height="222" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>';
      s += '<rect x="212" y="96" width="18" height="222" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>';
      s += '<g data-phloem="down">';
      s += arrowDown(151, 108, 164, ORANGE) + arrowDown(151, 184, 240, ORANGE) + arrowDown(151, 256, 308, ORANGE);
      s += arrowDown(221, 108, 164, ORANGE) + arrowDown(221, 184, 240, ORANGE) + arrowDown(221, 256, 308, ORANGE);
      s += '</g>';
    } else {
      // Upper bark with proportional swelling at upper lip (y=164..206)
      var lx = 142 - swellPx;
      var rx = 230 + swellPx;
      s += '<path data-swell-mm="' + mm + '" data-swell-px="' + swellPx + '" d="M142,96 L160,96 L160,206 L142,206 Q' + lx + ',186 142,162 Z" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>';
      s += '<path d="M212,96 L230,96 L230,162 Q' + rx + ',186 230,206 L212,206 Z" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>';
      // Lower bark below the 2 cm cut (y=242..318), no swelling
      s += '<rect x="142" y="242" width="18" height="76" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>';
      s += '<rect x="212" y="242" width="18" height="76" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>';
      // Cut ring markers
      s += '<line x1="138" y1="206" x2="160" y2="206" stroke="#b91c1c" stroke-width="2.5"/>';
      s += '<line x1="212" y1="206" x2="234" y2="206" stroke="#b91c1c" stroke-width="2.5"/>';
      s += '<line x1="138" y1="242" x2="160" y2="242" stroke="#b91c1c" stroke-width="2.5"/>';
      s += '<line x1="212" y1="242" x2="234" y2="242" stroke="#b91c1c" stroke-width="2.5"/>';
      // Downward orange phloem arrows stopping at upper lip
      s += '<g data-phloem="blocked">';
      s += arrowDown(151, 108, 162, ORANGE) + arrowDown(221, 108, 162, ORANGE);
      // Organic matter dots pooled at upper lip
      s += '<circle cx="' + (149 - Math.round(swellPx * 0.35)) + '" cy="186" r="4" fill="#ea580c"/>';
      s += '<circle cx="' + (152 - Math.round(swellPx * 0.2)) + '" cy="196" r="4" fill="#ea580c"/>';
      s += '<circle cx="' + (223 + Math.round(swellPx * 0.35)) + '" cy="186" r="4" fill="#ea580c"/>';
      s += '<circle cx="' + (220 + Math.round(swellPx * 0.2)) + '" cy="196" r="4" fill="#ea580c"/>';
      s += '</g>';
    }
    return s;
  }

  function drawBase() {
    var s = '<rect width="400" height="404" rx="14" fill="#f8fafc"/>';
    s += T(200, 26, 'Khoanh một vòng vỏ 2 cm (giả sử)', 'A 2 cm bark ring removed (sim.)', { size: 18, weight: 800, fill: INK, anchor: 'middle' });
    s += drawBranch(true, 0);

    // Side labels (well outside branch x=142..230)
    s += T(68, 140, 'Vỏ (mạch rây)', 'Bark (phloem)', { size: 18, weight: 800, fill: ORANGE, anchor: 'middle' });
    s += T(68, 224, 'Gỗ (mạch gỗ)', 'Wood (xylem)', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' });
    s += T(326, 224, 'Vết khoanh 2 cm', '2 cm cut ring', { size: 18, weight: 800, fill: RED, anchor: 'middle' });

    s += '<rect x="14" y="330" width="372" height="60" rx="10" fill="#fee2e2" stroke="#fca5a5" stroke-width="2"/>';
    s += T(200, 354, 'Bin: Bóc vỏ thì lá phía trên héo ngay', 'Bin: Removing bark wilts leaves fast', { size: 18, weight: 800, fill: RED, anchor: 'middle' });
    return svg(400, 404, s);
  }

  function drawModel(ring, weeks) {
    var isRinged = ring === 'ringed';
    var mm = SWELL[ring][weeks];
    var s = '<rect width="400" height="440" rx="14" fill="#f8fafc"/>';
    s += T(200, 26, (isRinged ? 'Khoanh vỏ · ' : 'Không khoanh · ') + weeks + ' tuần (giả sử)',
      (isRinged ? 'Bark ringed · ' : 'Intact bark · ') + weeks + (weeks === 1 ? ' week' : ' weeks') + ' (sim.)',
      { size: 18, weight: 800, fill: INK, anchor: 'middle' });

    s += drawBranch(isRinged, mm);

    // Left labels
    s += T(66, 134, 'Vỏ (mạch rây)', 'Bark (phloem)', { size: 18, weight: 800, fill: ORANGE, anchor: 'middle' });
    s += T(66, 224, 'Gỗ (mạch gỗ)', 'Wood (xylem)', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' });

    // Right labels (placed safely past max swell x=251)
    s += T(328, 134, 'Lá vẫn tươi', 'Leaves stay fresh', { size: 18, weight: 800, fill: GREEN, anchor: 'middle' });
    if (isRinged) {
      s += T(328, 198, 'Mép trên +' + mm + ' mm', 'Upper lip +' + mm + ' mm', { size: 18, weight: 800, fill: RED, anchor: 'middle' });
      s += T(328, 272, 'Mép dưới: 0 mm', 'Lower lip: 0 mm', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
    } else {
      s += T(328, 198, 'Vỏ liền: 0 mm', 'Intact: 0 mm', { size: 18, weight: 800, fill: MUTED, anchor: 'middle' });
      s += T(328, 272, 'Không phình', 'No swelling', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
    }

    // Bottom legend card
    s += '<rect x="14" y="332" width="372" height="94" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(200, 358, 'Xanh dương: nước đi lên trong gỗ', 'Blue: water goes up in xylem', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' });
    s += T(200, 400, 'Cam: chất hữu cơ đi xuống trong vỏ', 'Orange: organic matter down in phloem', { size: 18, weight: 800, fill: ORANGE, anchor: 'middle' });
    return svg(400, 440, s);
  }

  KL.labs.define({
    id: 'b7-bark-ring',
    lesson: 'b7-plant-transport',
    skill: 'b7-pt-vessels',
    minutes: [1, 3, 2],
    use: B('So sánh cành khoanh vỏ và cành để nguyên sau 1, 2 và 4 tuần để thấy nước đi lên qua mạch gỗ còn chất hữu cơ đi xuống qua mạch rây ở lớp vỏ, liên hệ kỹ thuật chiết cành.',
      'Compare a ringed branch with an intact branch after 1, 2, and 4 weeks to see water rises in xylem while organic matter moves down in bark phloem, linking to air layering.'),
    hero: {
      tag: B('Mạch gỗ, mạch rây và chiết cành', 'Xylem, phloem, and air layering'),
      question: B('Bóc một vòng vỏ cây thì lá có héo ngay không? Nước và chất hữu cơ đi đường nào?',
        'If you remove a ring of bark, do the leaves wilt right away? Which paths do water and organic matter take?'),
      lead: B('Đổi kiểu cành và số tuần (số giả sử) rồi quan sát trạng thái lá, độ phình mép trên vết khoanh và chiều mũi tên hai dòng vận chuyển.',
        'Change the branch treatment and weeks (simulated), then watch leaf freshness, upper-lip swelling, and both transport streams.')
    },
    base: {
      text: B('Trong vườn thí nghiệm, người lớn bóc một vòng vỏ rộng 2 cm quanh một cành cây, không chạm vào phần gỗ bên trong (số giả sử). Một cành khác cùng cây được để nguyên. Bin nói: "Nước đi lên trong vỏ cây, nên bóc vỏ thì lá phía trên héo ngay."',
        'In a garden experiment, an adult removes a 2 cm ring of bark around one branch without cutting the inner wood (simulated). Another branch on the same tree stays intact. Bin says: "Water goes up in the bark, so removing bark makes the upper leaves wilt immediately."'),
      draw: drawBase,
      alt: B('Đoạn cành cắt dọc thấy lớp vỏ ngoài (mạch rây) bị bóc một vòng 2 cm và phần gỗ bên trong (mạch gỗ) còn nguyên, cùng câu nói của Bin.',
        'A branch lengthwise section showing a 2 cm ring of outer bark (phloem) removed while inner wood (xylem) stays intact, with Bin’s claim.')
    },
    predict: {
      question: B('Sau vài tuần, cành bị khoanh vỏ sẽ thế nào?',
        'After a few weeks, what happens to the bark-ringed branch?'),
      options: [
        B('Lá vẫn tươi, mép trên vết khoanh phình to ra', 'Leaves stay fresh and the upper lip swells'),
        B('Lá héo ngay sau một ngày', 'Leaves wilt right away after one day'),
        B('Mép dưới vết khoanh phình to ra', 'The lower lip of the cut swells')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi cách xử lý cành và số tuần quan sát', 'Change branch treatment and weeks'),
      keep: B('Giữ nguyên hai cành cùng một cây, cùng điều kiện ánh sáng, nước tưới và độ rộng vết khoanh 2 cm ở cành khoanh vỏ (số liệu giả sử).',
        'Keep both branches on the same tree under the same light and water, with a 2 cm bark ring on the ringed branch (simulated values).'),
      controls: [
        {
          id: 'ring', kind: 'choice',
          label: B('Kiểu cành', 'Branch treatment'),
          values: ['intact', 'ringed'], start: 'ringed',
          text: function (v) { return v === 'ringed' ? B('Khoanh vỏ', 'Bark ringed') : B('Không khoanh', 'Intact bark'); },
          spec: {
            change: B('có bóc vòng vỏ rộng 2 cm hay để nguyên vỏ', 'whether a 2 cm bark ring is removed or left intact'),
            unit: B('trạng thái vỏ (không khoanh / khoanh vỏ)', 'bark state (intact / ringed)'),
            range: B('không khoanh hoặc khoanh vỏ', 'intact or ringed'),
            keep: B('cùng cây, cùng thời gian quan sát và phần gỗ bên trong nguyên vẹn', 'same tree, same duration, and intact inner wood'),
            rule: B('trong 6 ca này, cành không khoanh không phình (0 mm), còn cành khoanh vỏ phình ở mép trên trong khi lá ở cả hai cành vẫn tươi',
              'in these 6 cases, the intact branch does not swell (0 mm), while the ringed branch swells at the upper lip and leaves stay fresh on both')
          }
        },
        {
          id: 'weeks', kind: 'choice',
          label: B('Thời gian', 'Duration'),
          values: [1, 2, 4], start: 1,
          text: function (w) { return B(w + ' tuần', w + (w === 1 ? ' week' : ' weeks')); },
          spec: {
            change: B('số tuần theo dõi sau khi khoanh vỏ', 'number of weeks observed after ringing'),
            unit: B('tuần', 'weeks'),
            range: B('1, 2 hoặc 4 tuần', '1, 2, or 4 weeks'),
            keep: B('cùng cây và kiểu cành đang chọn', 'same tree and selected branch treatment'),
            rule: B('ở cành khoanh vỏ, càng để lâu (từ 1 đến 4 tuần) mép trên càng phình dày hơn so với tuần trước; ở cành không khoanh luôn giữ 0 mm',
              'on the ringed branch, longer time (1 to 4 weeks) makes the upper lip swell more than earlier weeks; the intact branch stays at 0 mm')
          }
        }
      ],
      draw: function (v) { return drawModel(v.ring, v.weeks); },
      alt: function (v) {
        var mm = SWELL[v.ring][v.weeks];
        return B((v.ring === 'ringed' ? 'Cành khoanh vỏ' : 'Cành không khoanh') + ' sau ' + v.weeks + ' tuần: lá xanh tươi, mạch gỗ còn nguyên, mép trên dày thêm ' + mm + ' mm.',
          (v.ring === 'ringed' ? 'Ringed branch' : 'Intact branch') + ' after ' + v.weeks + (v.weeks === 1 ? ' week' : ' weeks') + ': fresh green leaves, intact xylem, upper lip +' + mm + ' mm.');
      },
      readout: function (v) {
        var mm = SWELL[v.ring][v.weeks];
        if (v.ring === 'intact') {
          return [
            B('Cành không khoanh sau ' + v.weeks + ' tuần: lá vẫn tươi, mép trên dày thêm 0 mm và mép dưới cũng không phình (số giả sử).',
              'Intact branch after ' + v.weeks + (v.weeks === 1 ? ' week' : ' weeks') + ': leaves stay fresh, upper lip swells 0 mm and lower lip does not swell (simulated).'),
            B('Mạch gỗ ở phần gỗ đưa nước lên lá; mạch rây ở lớp vỏ vẫn liền mạch nên chất hữu cơ từ lá đi xuống bình thường, không bị dồn lại.',
              'Inner xylem carries water up to the leaves; outer bark phloem stays continuous so organic matter flows down normally without pooling.')
          ];
        }
        return [
          B('Cành khoanh vỏ sau ' + v.weeks + ' tuần: lá vẫn tươi, mép trên vết khoanh dày thêm ' + mm + ' mm, mép dưới không phình (0 mm, số giả sử).',
            'Ringed branch after ' + v.weeks + (v.weeks === 1 ? ' week' : ' weeks') + ': leaves stay fresh, upper lip swells +' + mm + ' mm, lower lip does not swell (0 mm, simulated).'),
          B('Mạch gỗ bên trong còn nguyên nên nước vẫn đi lên giữ lá tươi; mạch rây nằm ở lớp vỏ bị cắt nên chất hữu cơ từ lá đi xuống bị chặn lại và dồn ở mép trên.',
            'Inner xylem remains intact so water keeps rising to the leaves; bark phloem is cut so organic matter from the leaves is blocked and pools at the upper lip.')
        ];
      }
    },
    explain: {
      title: B('Mạch gỗ ở phần gỗ đưa nước lên; mạch rây ở vỏ đưa chất hữu cơ xuống', 'Wood xylem carries water up; bark phloem carries organic matter down'),
      lines: [
        B('Nước và chất khoáng đi lên theo mạch gỗ nằm ở phần gỗ bên trong thân. Chất hữu cơ do lá tạo ra đi theo mạch rây nằm ở lớp vỏ tới thân, rễ và các bộ phận khác.',
          'Water and minerals travel upward in the inner wood xylem. Organic matter made by leaves travels in the outer bark phloem toward stems, roots, and other organs.'),
        B('Khoanh bỏ một vòng vỏ chỉ cắt mạch rây mà còn nguyên mạch gỗ, nên lá vẫn nhận được nước để tươi trong vài tuần, còn chất hữu cơ bị chặn dồn lại làm mép trên vết khoanh phình to.',
          'Removing a ring of bark cuts the phloem while leaving xylem intact, so leaves stay fresh for weeks while blocked organic matter pools and swells the upper lip.'),
        B('Ứng dụng chiết cành: người làm vườn khoanh vỏ rồi bó bầu đất ẩm ở mép trên để rễ mọc ra nhờ chất hữu cơ dồn lại. Không bóc vỏ hay khắc tên lên thân cây ở công viên, vườn trường vì sẽ làm hại mạch rây.',
          'Air layering: gardeners ring the bark and wrap moist soil around the upper lip so pooled nutrients trigger new roots. Never peel or carve tree bark in parks or schoolyards because it damages the phloem.')
      ],
      limit: B('Số mm phình là số giả sử; ngoài đời tốc độ phình tùy loài cây, mùa và độ rộng vết khoanh. Về lâu dài (nhiều tháng), nếu vòng khoanh trên thân chính không liền, rễ thiếu chất hữu cơ khiến cả cây suy yếu và có thể chết. Thí nghiệm khoanh vỏ do người lớn thực hiện trên cành dành để thí nghiệm hoặc chiết.',
        'Swelling values in mm are simulated; real rates vary by species, season, and cut width. Over many months, if a main trunk ring never heals, starved roots can weaken and kill the tree. Bark ringing should be done by adults on designated experimental or layering branches.')
    },
    transfer: [
      {
        id: 'xp-br-calc',
        question: B('Trên cành khoanh vỏ, mép trên vết khoanh dày thêm 2 mm sau 1 tuần và dày thêm 7 mm sau 4 tuần so với ban đầu (số giả sử). Từ tuần 1 đến tuần 4, mép trên dày thêm bao nhiêu mm?',
          'On a ringed branch, the upper lip swells by 2 mm after 1 week and 7 mm after 4 weeks compared to the start (simulated). How many mm thicker does it grow from week 1 to week 4?'),
        options: [
          { text: B('5 mm', '5 mm') },
          { text: B('9 mm', '9 mm'),
            hint: B('Tìm phần tăng thêm giữa hai mốc thời gian là lấy mức ở tuần 4 trừ mức đã có ở tuần 1, không cộng dồn hai số.',
              'To find the increase between two time points, take the difference between week 4 and week 1 rather than adding them.') },
          { text: B('7 mm', '7 mm'),
            hint: B('7 mm là độ dày tăng thêm tính từ lúc bắt đầu đến tuần 4, chưa trừ phần đã dày thêm ở tuần 1.',
              '7 mm is the total swelling from the start to week 4, before subtracting what already grew by week 1.') },
          { text: B('3 mm', '3 mm'),
            hint: B('3 là số tuần trôi qua từ tuần 1 đến tuần 4, không phải số mm dày thêm ở mép trên.',
              '3 is the number of weeks elapsed from week 1 to week 4, not the mm of swelling.') }
        ],
        correct: 0,
        proof: B('Từ tuần 1 đến tuần 4, mép trên dày thêm 7 − 2 = 5 mm.',
          'From week 1 to week 4, the upper lip thickens by 7 − 2 = 5 mm.')
      },
      {
        id: 'xp-br-error',
        question: B('Lan nói: "Lá trên cành bị khoanh vỏ vẫn tươi, chứng tỏ chất hữu cơ đi lên trong phần gỗ." Nhận xét nào đúng?',
          'Lan says: "Leaves on the bark-ringed branch stay fresh, proving organic matter goes up in the wood." Which statement is right?'),
        options: [
          { text: B('Sai, lá tươi chứng tỏ nước vẫn lên qua mạch gỗ; chất hữu cơ đi trong mạch rây ở vỏ và bị chặn nên dồn ở mép trên',
            'Wrong; fresh leaves show water still rises in xylem, while organic matter moves in bark phloem and pools at the upper lip') },
          { text: B('Đúng, phần gỗ vừa đưa nước vừa đưa chất hữu cơ từ rễ lên nuôi lá tươi',
            'Right; wood carries both water and organic matter from roots up to keep leaves fresh'),
            hint: B('Chất hữu cơ do lá quang hợp tạo ra và đi trong mạch rây ở lớp vỏ, không phải đi từ rễ lên theo phần gỗ.',
              'Organic matter is made by leaves and travels in bark phloem, not upward from the roots in wood.') },
          { text: B('Sai, lá vẫn tươi chứng tỏ nước đi lên theo lớp vỏ còn phần gỗ không dẫn nước',
            'Wrong; fresh leaves show water goes up in the bark and wood does not carry water'),
            hint: B('Lớp vỏ đã bị bóc một vòng mà lá vẫn tươi, nên nước không thể đi lên qua lớp vỏ bị cắt.',
              'The bark ring was removed yet the leaves stayed fresh, so water cannot be traveling up through the cut bark.') },
          { text: B('Đúng, lớp vỏ chỉ có tác dụng che nắng cho thân cây chứ không có mạch dẫn chất',
            'Right; bark only shields the stem from sunlight and contains no transport vessels'),
            hint: B('Nếu lớp vỏ không dẫn chất thì mép trên vết khoanh đã không bị dồn chất hữu cơ và phình to ra.',
              'If bark carried nothing, organic matter would not pool and swell the upper lip of the cut.') }
        ],
        correct: 0,
        proof: B('Lá vẫn tươi chứng tỏ nước tiếp tục đi lên qua mạch gỗ ở phần gỗ; chất hữu cơ đi xuống theo mạch rây ở lớp vỏ bị cắt nên dồn lại ở mép trên.',
          'Fresh leaves show water continues rising through wood xylem; organic matter moving down in cut bark phloem pools at the upper lip.')
      },
      {
        id: 'xp-br-design',
        question: B('Muốn chứng tỏ nước đi lên qua phần gỗ chứ không qua lớp vỏ, nên thiết kế thí nghiệm so sánh thế nào?',
          'To show that water rises through the wood rather than the bark, how should you design the comparison?'),
        options: [
          { text: B('Trên cùng một cây, so cành khoanh bỏ lớp vỏ với cành để nguyên trong cùng thời gian rồi quan sát lá',
            'On the same tree, compare a bark-ringed branch with an intact branch over the same period and observe the leaves') },
          { text: B('So cành khoanh vỏ của cây này với cành để nguyên của một cây khác loài',
            'Compare a ringed branch on one tree with an intact branch on a tree of a different species'),
            hint: B('Khác loài cây thì tốc độ thoát hơi nước và khả năng chịu héo khác nhau, không biết kết quả do khoanh vỏ hay do khác loài.',
              'Different species vary in transpiration and wilting, so you cannot tell if differences come from ringing or species.') },
          { text: B('Khoanh vỏ rồi cắt đứt luôn cả phần gỗ bên trong cành thí nghiệm',
            'Remove the bark ring and also cut through the inner wood of the test branch'),
            hint: B('Nếu cắt cả phần gỗ lẫn lớp vỏ thì cả hai đường dẫn đều bị đứt, không tách riêng được vai trò của phần gỗ.',
              'Cutting both bark and wood severs both pathways, making it impossible to isolate the role of the wood.') },
          { text: B('Chỉ quan sát một cành khoanh vỏ, không cần cành để nguyên làm đối chứng',
            'Observe only one ringed branch without keeping an intact control branch'),
            hint: B('Không có cành đối chứng trên cùng cây thì khó biết lá tươi hay héo là do khoanh vỏ hay do thời tiết, tưới nước.',
              'Without an intact control branch on the same tree, you cannot rule out weather or watering effects.') }
        ],
        correct: 0,
        proof: B('So sánh công bằng giữ nguyên loài cây, cùng cây và cùng thời gian, chỉ khác ở việc khoanh bỏ lớp vỏ mà giữ nguyên phần gỗ, rồi so trạng thái lá với cành đối chứng để nguyên.',
          'A fair comparison uses the same tree and duration, differing only by removing the bark ring while leaving wood intact, then comparing leaves against the intact control.')
      }
    ],
    done: B('Trong thân cây, nước và chất khoáng đi lên theo mạch gỗ (phần gỗ), còn chất hữu cơ từ lá đi xuống theo mạch rây (lớp vỏ). Khoanh vỏ cắt mạch rây nhưng giữ nguyên mạch gỗ nên lá vẫn tươi trong vài tuần còn chất hữu cơ dồn làm phình mép trên, cơ sở của kỹ thuật chiết cành.',
      'In a stem, water and minerals rise in wood xylem while organic matter moves down in bark phloem. Bark ringing cuts phloem but keeps xylem intact, so leaves stay fresh for weeks while pooled nutrients swell the upper lip — the basis of air layering.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
