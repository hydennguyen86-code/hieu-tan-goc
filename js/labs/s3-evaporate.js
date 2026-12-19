/* Phòng thử · TNXH 3 · s3-evaporate · bài s3-states · kỹ năng s3-st-change (Lô VD-5).
 * Water evaporates even without boiling (Simulated data: "Số giả sử").
 * Starting amount: 100 ml in identical open dishes.
 * Controls: place in ['fridge', 'room', 'sun'] x days in [1, 2, 3] -> 9 combos.
 * Daily loss (simulated): fridge 5 ml/day, room 15 ml/day, sun 30 ml/day.
 * Grade 3 rules: font-size >= 22 in 400 px viewBox; no %, no decimals, no >=/<=; countable 10 ml ticks (luật 36).
 * No new "chỉ ... khi" claim for evaporation (luật 31, 35). Hints never write calculations to the answer (luật 19).
 * Question ids xp-ev-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Khoa học 4 KNTT Bài 2 (Sự chuyển thể của nước — mở rộng cho lớp 3), REPO-GOC commit 8f71218 (lessons/s3-states/lesson.js); lời, số giả sử, câu hỏi và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BLUE = '#0369a1', SKY = '#38bdf8', ORANGE = '#c2410c', GREEN = '#15803d', TEAL = '#0f766e';

  var START_ML = 100;
  var PLACES = {
    fridge: { rate: 5,  vi: 'Tủ lạnh',    en: 'In the fridge', color: BLUE,   bg: '#eff6ff', waves: 1 },
    room:   { rate: 15, vi: 'Trong phòng', en: 'In the room',   color: TEAL,   bg: '#f0fdfa', waves: 2 },
    sun:    { rate: 30, vi: 'Ngoài nắng',  en: 'In the sun',    color: ORANGE, bg: '#fff7ed', waves: 3 }
  };

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function r1(x) { return Math.round(x * 10) / 10; }

  function calcWater(place, days) {
    var p = PLACES[place];
    var lost = p.rate * days;
    var left = START_ML - lost;
    return { place: place, days: days, rate: p.rate, lost: lost, left: left, info: p };
  }

  function drawBase() {
    var s = '<rect width="400" height="318" rx="14" fill="#f8fafc"/>';
    s += T(200, 28, 'Ba đĩa mở nắp: 100 ml (giả sử)', 'Three open dishes: 100 ml (sim.)', { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    var items = [
      { cx: 74,  vi: 'Tủ lạnh',    en: 'Fridge', col: BLUE,   bg: '#eff6ff' },
      { cx: 200, vi: 'Trong phòng', en: 'Room',   col: TEAL,   bg: '#f0fdfa' },
      { cx: 326, vi: 'Ngoài nắng',  en: 'Sun',    col: ORANGE, bg: '#fff7ed' }
    ];
    items.forEach(function (it) {
      s += '<rect x="' + (it.cx - 56) + '" y="76" width="112" height="170" rx="12" fill="' + it.bg + '" stroke="' + it.col + '" stroke-width="2"/>';
      // Identical open dish filled to 100 ml (initial state, no answer spoiled)
      var dx = it.cx - 34, dy = 110, dw = 68, dh = 62;
      s += '<rect x="' + (dx + 3) + '" y="' + (dy + 14) + '" width="' + (dw - 6) + '" height="' + (dh - 16) + '" rx="4" fill="' + SKY + '" fill-opacity="0.75"/>';
      s += '<path d="M' + dx + ',' + dy + ' V' + (dy + dh) + ' H' + (dx + dw) + ' V' + dy + '" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>';
      s += '<text x="' + it.cx + '" y="152" font-size="22" font-weight="800" fill="' + INK + '" text-anchor="middle">100 ml</text>';
      s += T(it.cx, 204, it.vi, it.en, { size: 22, weight: 800, fill: it.col, anchor: 'middle' });
    });

    s += T(200, 282, 'Không đun · Sau 3 ngày: ?', 'Not boiled · After 3 days: ?', { size: 22, weight: 800, fill: GREEN, anchor: 'middle' });
    return svg(400, 318, s);
  }

  function drawModel(place, days) {
    var c = calcWater(place, days);
    var p = c.info;
    var s = '<rect width="400" height="416" rx="14" fill="#f8fafc"/>';
    var dayVi = days + ' ngày';
    var dayEn = days + (days === 1 ? ' day' : ' days');
    s += T(200, 28, p.vi + ' · sau ' + dayVi + ' (giả sử)', p.en + ' · after ' + dayEn + ' (sim.)', { size: 22, weight: 800, fill: p.color, anchor: 'middle' });

    // Side-view dish/container with straight vertical walls:
    // bottom y = 278, top (100 ml) y = 118 -> height = 160 px (1.6 px per ml; 16 px per 10 ml)
    var xL = 118, xR = 328, yTop = 118, yBot = 278, hMax = 160;
    var waterH = r1((c.left / START_ML) * hMax);
    var waterY = r1(yBot - waterH);

    // Subtle background panel behind dish
    s += '<rect x="18" y="80" width="364" height="218" rx="12" fill="' + p.bg + '" stroke="#e2e8f0" stroke-width="1.5"/>';

    // Water rectangle (exact proportional height)
    s += '<rect data-water="1" data-ml="' + c.left + '" x="' + (xL + 3) + '" y="' + waterY + '" width="' + (xR - xL - 6) + '" height="' + waterH + '" fill="' + SKY + '" fill-opacity="0.75"/>';
    s += '<line x1="' + (xL + 3) + '" y1="' + waterY + '" x2="' + (xR - 3) + '" y2="' + waterY + '" stroke="' + BLUE + '" stroke-width="3"/>';

    // Dish walls (open top)
    s += '<path d="M' + xL + ',' + (yTop - 10) + ' V' + yBot + ' H' + xR + ' V' + (yTop - 10) + '" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>';

    // 10 countable ticks (10, 20, ..., 100 ml), 16 px apart along left wall
    for (var ml = 10; ml <= 100; ml += 10) {
      var ty = r1(yBot - (ml / START_ML) * hMax);
      var major = (ml === 50 || ml === 100);
      var tickLen = major ? 16 : 10;
      s += '<line data-tick="10ml" data-ml="' + ml + '" x1="' + (xL - tickLen) + '" y1="' + ty + '" x2="' + xL + '" y2="' + ty + '" stroke="' + INK + '" stroke-width="' + (major ? 3 : 2) + '"/>';
    }
    // Scale numbers on left (clear of ticks)
    s += '<text x="94" y="126" font-size="22" font-weight="700" fill="' + INK + '" text-anchor="end">100 ml</text>';
    s += '<text x="94" y="206" font-size="22" font-weight="700" fill="' + MUTED + '" text-anchor="end">50 ml</text>';
    s += '<text x="94" y="284" font-size="22" font-weight="700" fill="' + MUTED + '" text-anchor="end">0 ml</text>';

    // Vapour wavy arrows above the dish (1, 2, or 3 waves matching place warmth)
    var waveXs = p.waves === 1 ? [223] : (p.waves === 2 ? [193, 253] : [168, 223, 278]);
    waveXs.forEach(function (wx) {
      s += '<path d="M' + wx + ',112 q7,-7 0,-14 q-7,-7 0,-12" fill="none" stroke="' + p.color + '" stroke-width="3" stroke-linecap="round"/>';
    });

    // Bottom readout labels inside SVG (font-size 22)
    s += T(200, 326, 'Còn ' + c.left + ' ml · bay hơi ' + c.lost + ' ml', 'Left ' + c.left + ' ml · lost ' + c.lost + ' ml', { size: 22, weight: 800, fill: INK, anchor: 'middle' });
    s += T(200, 376, 'Mỗi vạch nhỏ: 10 ml', 'Each tick: 10 ml', { size: 22, weight: 700, fill: MUTED, anchor: 'middle' });

    return svg(400, 416, s);
  }

  KL.labs.define({
    id: 's3-evaporate',
    lesson: 's3-states',
    skill: 's3-st-change',
    minutes: [1, 3, 2],
    use: B('Đổi chỗ đặt đĩa nước mở nắp (tủ lạnh, trong phòng, ngoài nắng) và số ngày (1–3 ngày) để thấy nước bay hơi cả khi không sôi, và chỗ càng nóng thì bay hơi càng nhanh.',
      'Change where an open dish of water sits (fridge, room, sun) and the number of days (1–3) to see that water evaporates without boiling, and faster in warmer places.'),
    hero: {
      tag: B('Nước bay hơi không cần sôi', 'Evaporation without boiling'),
      question: B('Nước chỉ bay hơi khi đun sôi?',
        'Does water evaporate only when boiled?'),
      lead: B('Đổi chỗ đặt đĩa nước mở nắp và số ngày (số giả sử) để xem mực nước thay đổi thế nào.',
        'Change the place and days for an open dish of water (simulated amounts) to watch the water level change.')
    },
    base: {
      text: B('Mai đổ 100 ml nước (số giả sử) vào ba đĩa giống nhau, không đậy nắp: đĩa 1 trong tủ lạnh, đĩa 2 trên bàn trong phòng, đĩa 3 ngoài nắng. Không đĩa nào được đun. Bin nói: "Nước chỉ bay hơi khi sôi, nên không đĩa nào bớt nước."',
        'Mai pours 100 ml of water (simulated) into three identical open dishes: dish 1 in the fridge, dish 2 on a room table, dish 3 in the sun. None is heated. Bin says: "Water evaporates only when boiling, so no dish loses water."'),
      draw: drawBase,
      alt: B('Ba đĩa giống nhau mở nắp đều có 100 ml nước lúc đầu: trong tủ lạnh, trong phòng và ngoài nắng; không đĩa nào được đun.',
        'Three identical open dishes each starting with 100 ml of water: in the fridge, in the room, and in the sun; none is boiled.')
    },
    predict: {
      question: B('Sau 3 ngày không đậy nắp, lượng nước trong ba đĩa thế nào?',
        'After 3 days uncovered, what happens to the water in the three dishes?'),
      options: [
        B('Cả ba đĩa đều bớt nước, đĩa ngoài nắng bớt nhiều nhất', 'All three dishes lose water, and the dish in the sun loses the most'),
        B('Không đĩa nào bớt nước vì nước không sôi', 'No dish loses water because the water is not boiling'),
        B('Chỉ đĩa ngoài nắng bớt nước, hai đĩa kia giữ nguyên', 'Only the dish in the sun loses water; the other two stay full')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi chỗ đặt đĩa nước và số ngày', 'Change the place and the number of days'),
      keep: B('Giữ nguyên ba đĩa giống nhau, mở nắp, bắt đầu cùng 100 ml nước và không đun (số giả sử).',
        'Keep identical open dishes starting at 100 ml with no boiling (simulated amounts).'),
      controls: [
        {
          id: 'place', kind: 'choice',
          label: B('Chỗ đặt đĩa nước', 'Where the dish sits'),
          values: ['fridge', 'room', 'sun'], start: 'fridge',
          text: function (k) { return B(PLACES[k].vi, PLACES[k].en); },
          spec: {
            change: B('chỗ đặt đĩa nước (tủ lạnh, trong phòng hoặc ngoài nắng)', 'where the open dish sits (fridge, room, or sun)'),
            unit: B('chỗ đặt', 'location'),
            range: B('tủ lạnh, trong phòng, ngoài nắng', 'fridge, room, sun'),
            keep: B('đĩa giống nhau mở nắp, lượng nước ban đầu 100 ml và số ngày đang chọn', 'identical open dish, 100 ml starting water, and selected days'),
            rule: B('cả ba chỗ nước đều bay hơi dù không sôi; chỗ càng nóng thì mỗi ngày bay hơi càng nhiều (giả sử: 5, 15, 30 ml/ngày)', 'water evaporates in all three places without boiling; warmer places lose more each day (simulated: 5, 15, 30 ml/day)')
          }
        },
        {
          id: 'days', kind: 'choice',
          label: B('Số ngày để mở nắp', 'Days left open'),
          values: [1, 2, 3], start: 3,
          text: function (d) { return B(d + ' ngày', d + (d === 1 ? ' day' : ' days')); },
          spec: {
            change: B('số ngày để đĩa nước mở nắp (từ 1 đến 3 ngày)', 'number of days the dish stays open (1 to 3 days)'),
            unit: B('ngày', 'days'),
            range: B('1, 2 hoặc 3 ngày', '1, 2, or 3 days'),
            keep: B('chỗ đặt đĩa nước đang chọn và lượng nước ban đầu 100 ml', 'selected location and 100 ml starting water'),
            rule: B('để càng nhiều ngày thì lượng nước bay hơi càng tăng và lượng nước còn lại càng ít đi', 'more days mean more water evaporates and less remains')
          }
        }
      ],
      draw: function (v) { return drawModel(v.place, v.days); },
      alt: function (v) {
        var c = calcWater(v.place, v.days);
        return B('Đĩa đặt ở ' + c.info.vi + ' sau ' + v.days + ' ngày: còn ' + c.left + ' ml nước, đã bay hơi ' + c.lost + ' ml (trên đĩa có 10 vạch mỗi vạch 10 ml).',
          'Dish ' + c.info.en + ' after ' + v.days + ' day(s): ' + c.left + ' ml left, ' + c.lost + ' ml evaporated (10 ticks of 10 ml shown).');
      },
      readout: function (v) {
        var c = calcWater(v.place, v.days);
        var line1 = B(c.info.vi + ' sau ' + v.days + ' ngày: còn ' + c.left + ' ml, đã bay hơi ' + c.lost + ' ml (số giả sử: mỗi ngày bớt ' + c.rate + ' ml).',
          c.info.en + ' after ' + v.days + (v.days === 1 ? ' day' : ' days') + ': ' + c.left + ' ml left, ' + c.lost + ' ml evaporated (simulated: ' + c.rate + ' ml/day).');
        var line2;
        if (v.place === 'fridge') {
          line2 = B('Ngay trong tủ lạnh mát và không đun sôi, nước vẫn bay hơi và vơi đi.',
            'Even in a cool fridge without boiling, water still evaporates and drops.');
        } else if (v.place === 'room') {
          line2 = B('Trong phòng ấm hơn tủ lạnh nên nước bay hơi nhanh hơn (mất nhiều nước hơn sau cùng số ngày).',
            'The room is warmer than the fridge, so water evaporates faster over the same days.');
        } else {
          line2 = B('Ngoài nắng ấm nhất trong ba chỗ nên nước bay hơi nhanh nhất và còn lại ít nước nhất.',
            'In the sun is the warmest of the three places, so water evaporates fastest and leaves the least.');
        }
        return [line1, line2];
      }
    },
    explain: {
      title: B('Nước bay hơi cả khi không sôi', 'Water evaporates even without boiling'),
      lines: [
        B('Nước bay hơi cả ở nhiệt độ thường, kể cả trong tủ lạnh mát; nước không cần sôi mới bay hơi.',
          'Water evaporates at everyday temperatures, even in a cool fridge; it does not need to boil to evaporate.'),
        B('Chỗ càng nóng thì nước bay hơi càng nhanh (ngoài nắng bớt nhiều nhất, rồi đến trong phòng, tủ lạnh bớt ít nhất). Đun sôi chỉ làm nước bay hơi rất nhanh.',
          'Warmer places make water evaporate faster (most in the sun, then the room, least in the fridge). Boiling simply makes evaporation very fast.'),
        B('Câu "nước chỉ bay hơi khi sôi" sai vì coi sôi là điều kiện cần; đĩa nước trong tủ lạnh vẫn bớt nước là bằng chứng bác bỏ.',
          'Saying "water evaporates only when boiling" treats boiling as necessary; the fridge dish losing water disproves that.')
      ],
      limit: B('Thí nghiệm này giữ ba đĩa giống nhau và mở nắp; nếu đậy nắp kín thì hơi nước đọng lại nên nước gần như không mất đi. Ngoài nhiệt độ, gió và mặt nước trải rộng cũng làm bay hơi nhanh hơn. Các số liệu trên là số giả sử, ngoài đời mỗi ngày mỗi khác.',
        'This experiment keeps three identical open dishes; a tight lid traps vapour so almost no water leaves. Wind and a wider water surface also speed up evaporation. These numbers are simulated; real days vary.')
    },
    transfer: [
      {
        id: 'xp-ev-left',
        question: B('Một cốc có 200 ml nước để trong phòng, giả sử mỗi ngày bay hơi 20 ml. Sau 3 ngày trong cốc còn bao nhiêu ml nước?',
          'A cup holds 200 ml of water in a room and loses a simulated 20 ml per day. How many ml remain after 3 days?'),
        options: [
          { text: B('140 ml', '140 ml') },
          { text: B('60 ml', '60 ml'),
            hint: B('Con vừa tìm ra lượng nước đã bay hơi sau 3 ngày, chưa phải lượng nước còn lại trong cốc.',
              'That is the amount evaporated after 3 days, not the water still left in the cup.') },
          { text: B('180 ml', '180 ml'),
            hint: B('Con mới trừ lượng nước bay hơi của 1 ngày. Đề bài hỏi sau 3 ngày cơ mà.',
              'You subtracted only 1 day of evaporation. The question asks for after 3 days.') },
          { text: B('197 ml', '197 ml'),
            hint: B('Con vừa trừ số ngày khỏi lượng nước ban đầu. Hãy tính lượng nước bay hơi trong 3 ngày trước rồi mới trừ.',
              'You subtracted the number of days from the starting ml. Find how much evaporates over 3 days first.') }
        ],
        correct: 0,
        proof: B('Lượng nước bay hơi sau 3 ngày là 20 × 3 = 60 ml. Lượng nước còn lại trong cốc là 200 − 60 = 140 ml.',
          'Water evaporated in 3 days is 20 × 3 = 60 ml. Water remaining is 200 − 60 = 140 ml.')
      },
      {
        id: 'xp-ev-error',
        question: B('Tí nói: "Vũng nước ngoài sân khô đi là vì nước thấm hết xuống đất, chứ nước không sôi thì không bay hơi." Nhận xét nào đúng?',
          'Ti says: "A puddle in the yard dries because it all soaks into the ground; water that does not boil cannot evaporate." Which statement is right?'),
        options: [
          { text: B('Sai, nước bay hơi cả khi không sôi; đĩa trong tủ lạnh vẫn bớt nước dù không có đất', 'Wrong, water evaporates without boiling; the fridge dish still loses water with no soil') },
          { text: B('Đúng, nước không đun sôi thì không bao giờ bay hơi vào không khí được', 'Right, water that is not boiled can never evaporate into the air'),
            hint: B('Con nhìn lại đĩa nước trong phòng và trong tủ lạnh ở mô hình: không đĩa nào được đun nhưng mực nước có giảm không?',
              'Look back at the room and fridge dishes in the model: neither was boiled, yet did the water level drop?') },
          { text: B('Sai, nước không thấm xuống đất mà chỉ bay hơi khi đặt ngoài trời nắng gắt', 'Wrong, water does not soak into soil and evaporates only in strong sunlight'),
            hint: B('Đĩa nước đặt trên bàn trong phòng hoặc trong tủ lạnh không có nắng nhưng có bớt nước không?',
              'Dishes in a room or fridge have no sunlight—do they still lose water?') },
          { text: B('Đúng, đĩa nước để mở nắp ngoài sân hay trong phòng đều không tự vơi đi', 'Right, open dishes of water outdoors or indoors never lose water on their own'),
            hint: B('Đĩa không thấm nước như đất, nhưng khi mở nắp nhiều ngày lượng nước trong đĩa thay đổi thế nào?',
              'A dish does not soak up water like soil, yet how does its water level change when left open for days?') }
        ],
        correct: 0,
        proof: B('Nước bay hơi cả khi không sôi. Đĩa nước không thấm đặt trong tủ lạnh vẫn bớt nước chứng tỏ nước tự bay hơi vào không khí mà không cần sôi hay thấm xuống đất.',
          'Water evaporates even without boiling. A non-porous dish in a fridge still loses water, showing water evaporates into the air without boiling or soaking into soil.')
      },
      {
        id: 'xp-ev-dry',
        question: B('Muốn phơi một chiếc khăn ướt cho mau khô nhất, nên phơi thế nào?',
          'How should you hang a wet towel so it dries the fastest?'),
        options: [
          { text: B('Trải rộng khăn ở chỗ nắng, có gió', 'Spread the towel wide in a sunny, breezy spot') },
          { text: B('Vo tròn khăn rồi đặt ở chỗ nắng', 'Bunch the towel into a ball in the sun'),
            hint: B('Khi vo tròn, phần nước bên trong bị che kín và mặt thoáng rất nhỏ nên hơi nước khó thoát ra.',
              'Bunching hides the inner wet cloth and shrinks the exposed surface, slowing evaporation.') },
          { text: B('Trải rộng khăn rồi cất trong tủ kín', 'Spread the towel wide inside a closed cupboard'),
            hint: B('Trong tủ kín hơi nước không thoát đi được và cũng không có nắng hay gió.',
              'Inside a closed cupboard vapour cannot escape and there is no sun or breeze.') },
          { text: B('Gấp gọn khăn lại rồi để trong bóng râm', 'Fold the towel neatly and leave it in the shade'),
            hint: B('Gấp gọn làm nhỏ mặt thoáng, còn bóng râm lại mát hơn chỗ nắng nên bay hơi chậm.',
              'Folding shrinks the exposed surface and shade is cooler than sunlight, so drying is slow.') }
        ],
        correct: 0,
        proof: B('Trải rộng khăn làm tăng mặt thoáng, kết hợp với chỗ nắng ấm và có gió giúp nước bay hơi nhanh nhất.',
          'Spreading the towel increases surface area, and warmth plus wind make water evaporate fastest.')
      }
    ],
    done: B('Nước bay hơi cả khi không sôi, kể cả ở chỗ mát như tủ lạnh; chỗ càng nóng thì nước bay hơi càng nhanh, còn đậy nắp kín thì hơi nước bị giữ lại.',
      'Water evaporates even without boiling, including in cool places like a fridge; warmer places speed up evaporation, while a tight lid traps the vapour.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
