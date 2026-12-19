/* Phòng thử · Toán 7 · m7-round-when · bài m7-real · kỹ năng real-round (Lô VD-6).
 * Rounding each addend then adding vs adding exact values first then rounding once at the end.
 * Simulated data ("Số giả sử"): mass in [2.2, 2.4, 2.6] kg x count in [2, 3, 4] bags -> 9 combos.
 * Integer tenths arithmetic prevents floating-point rounding bugs.
 * Coincide case: (2.2 kg, 2 bags) -> exact 4.4, both methods give 4 kg.
 * Round-up cases: mass = 2.6 kg -> rounding first gives a LARGER result than rounding at the end.
 * Grade 7 rules: font-size >= 18 in 400 px viewBox.
 * Hints never write out the calculation to the answer (luật 19).
 * Question ids xp-rw-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Toán 7 KNTT Tập 1 Bài 6 (Số vô tỉ. Căn bậc hai số học) & Bài 7 (Tập hợp các số thực — làm tròn và ước lượng), REPO-GOC commit 8f71218 (lessons/m7-real/lesson.js); lời, số giả sử, câu hỏi và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#c2410c';

  var MIN_KG = 3, MAX_KG = 13, X0 = 30, SCALE = 34; // 10 kg -> 340 px (30..370)

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function r1(x) { return Math.round(x * 10) / 10; }
  function fmt10(n10, sep) {
    var whole = Math.floor(n10 / 10);
    var dec = n10 % 10;
    return dec === 0 ? String(whole) : (whole + sep + dec);
  }
  function vi10(n10) { return fmt10(n10, ','); }
  function en10(n10) { return fmt10(n10, '.'); }
  function calc(mass, count) {
    var m10 = Math.round(mass * 10);
    var exact10 = m10 * count;
    var oneRound = Math.floor((m10 + 5) / 10);
    var roundFirst = oneRound * count;
    var roundEnd = Math.floor((exact10 + 5) / 10);
    return {
      m10: m10,
      exact10: exact10,
      oneRound: oneRound,
      roundFirst: roundFirst,
      roundEnd: roundEnd,
      errFirst10: Math.abs(roundFirst * 10 - exact10),
      errEnd10: Math.abs(roundEnd * 10 - exact10),
      gap: Math.abs(roundFirst - roundEnd)
    };
  }
  function xPos(val10) {
    return r1(X0 + ((val10 / 10) - MIN_KG) * SCALE);
  }

  function drawBase() {
    var s = '<rect width="400" height="344" rx="14" fill="#f8fafc"/>';
    s += T(200, 26, '3 túi gạo, mỗi túi 2,4 kg (số giả sử)', '3 rice bags, 2.4 kg each (sim.)', { size: 19, weight: 800, fill: INK, anchor: 'middle' });

    // Three schematic bags
    var xs = [46, 152, 258];
    for (var i = 0; i < 3; i++) {
      var bx = xs[i];
      s += '<rect x="' + bx + '" y="76" width="96" height="72" rx="12" fill="#fffbeb" stroke="#d97706" stroke-width="2.5"/>';
      s += '<rect x="' + (bx + 26) + '" y="68" width="44" height="12" rx="5" fill="#fde68a" stroke="#d97706" stroke-width="2"/>';
      s += '<text x="' + (bx + 48) + '" y="120" font-size="20" font-weight="800" fill="' + INK + '" text-anchor="middle">2,4 kg</text>';
    }

    s += '<rect x="22" y="168" width="356" height="66" rx="10" fill="#ffedd5" stroke="#fdba74" stroke-width="2"/>';
    s += T(200, 194, 'Lan làm tròn từng túi: 2 + 2 + 2 = 6 kg', 'Lan rounds each bag: 2 + 2 + 2 = 6 kg', { size: 18, weight: 800, fill: ORANGE, anchor: 'middle' });

    s += T(200, 262, 'Tổng làm tròn đến hàng đơn vị là mấy kg?', 'Total rounded to nearest whole kg?', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' });
    s += T(200, 310, 'Sơ đồ, không vẽ theo tỉ lệ', 'Sketch, not to scale', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
    return svg(400, 344, s);
  }

  function drawModel(mass, count) {
    var d = calc(mass, count);
    var xE = xPos(d.exact10);
    var xEnd = xPos(d.roundEnd * 10);
    var xFir = xPos(d.roundFirst * 10);

    var s = '<rect width="400" height="444" rx="14" fill="#f8fafc"/>';
    s += T(200, 26, count + ' túi × ' + vi10(d.m10) + ' kg = ' + vi10(d.exact10) + ' kg (số giả sử)',
      count + ' bags × ' + en10(d.m10) + ' kg = ' + en10(d.exact10) + ' kg (sim.)',
      { size: 19, weight: 800, fill: INK, anchor: 'middle' });

    // Number line plot area (y = 78 .. 214)
    s += '<rect x="14" y="68" width="372" height="176" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>';

    // Grid lines & countable integer ticks 3..13
    for (var k = MIN_KG; k <= MAX_KG; k++) {
      var xk = xPos(k * 10);
      s += '<line x1="' + xk + '" y1="84" x2="' + xk + '" y2="196" stroke="#e2e8f0" stroke-width="1.5"/>';
      s += '<line data-tick="' + k + '" x1="' + xk + '" y1="192" x2="' + xk + '" y2="206" stroke="' + INK + '" stroke-width="2"/>';
      s += '<text x="' + xk + '" y="228" font-size="18" font-weight="700" fill="' + MUTED + '" text-anchor="middle">' + k + '</text>';
    }
    // Axis baseline
    s += '<line x1="22" y1="198" x2="378" y2="198" stroke="' + INK + '" stroke-width="2.5"/>';

    // Vertical reference line at exact sum
    s += '<line x1="' + xE + '" y1="84" x2="' + xE + '" y2="198" stroke="' + BLUE + '" stroke-width="2" stroke-dasharray="4 3"/>';

    // Track 1 (y = 104): exact sum
    s += '<circle data-pt="exact" data-val="' + en10(d.exact10) + '" cx="' + xE + '" cy="104" r="8" fill="' + BLUE + '" stroke="#ffffff" stroke-width="2"/>';

    // Track 2 (y = 140): add first, then round (error bar + dot)
    s += '<line x1="' + xE + '" y1="140" x2="' + xEnd + '" y2="140" stroke="' + GREEN + '" stroke-width="4" stroke-linecap="round"/>';
    s += '<circle data-pt="end" data-val="' + d.roundEnd + '" cx="' + xEnd + '" cy="140" r="8" fill="' + GREEN + '" stroke="#ffffff" stroke-width="2"/>';

    // Track 3 (y = 176): round each first, then add (error bar + dot)
    s += '<line x1="' + xE + '" y1="176" x2="' + xFir + '" y2="176" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/>';
    s += '<circle data-pt="first" data-val="' + d.roundFirst + '" cx="' + xFir + '" cy="176" r="8" fill="' + ORANGE + '" stroke="#ffffff" stroke-width="2"/>';

    // Summary card below (3 rows, zero overlap)
    s += '<rect x="14" y="256" width="372" height="174" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>';

    s += '<circle cx="32" cy="282" r="7" fill="' + BLUE + '"/>';
    s += T(48, 286, 'Tổng đúng: ' + vi10(d.exact10) + ' kg', 'Exact sum: ' + en10(d.exact10) + ' kg', { size: 18, weight: 800, fill: BLUE, anchor: 'start' });

    s += '<line x1="26" y1="318" x2="374" y2="318" stroke="#e2e8f0" stroke-width="1.5"/>';
    s += '<circle cx="32" cy="340" r="7" fill="' + GREEN + '"/>';
    s += T(48, 344, 'Cộng rồi làm tròn: ' + d.roundEnd + ' kg (lệch ' + vi10(d.errEnd10) + ')',
      'Add then round: ' + d.roundEnd + ' kg (off ' + en10(d.errEnd10) + ')', { size: 18, weight: 800, fill: GREEN, anchor: 'start' });

    s += '<line x1="26" y1="376" x2="374" y2="376" stroke="#e2e8f0" stroke-width="1.5"/>';
    s += '<circle cx="32" cy="396" r="7" fill="' + ORANGE + '"/>';
    s += T(48, 400, 'Làm tròn trước: ' + d.roundFirst + ' kg (lệch ' + vi10(d.errFirst10) + ')',
      'Round first: ' + d.roundFirst + ' kg (off ' + en10(d.errFirst10) + ')', { size: 18, weight: 800, fill: ORANGE, anchor: 'start' });

    return svg(400, 444, s);
  }

  KL.labs.define({
    id: 'm7-round-when',
    lesson: 'm7-real',
    skill: 'real-round',
    minutes: [1, 3, 2],
    use: B('Đổi khối lượng mỗi túi và số túi để so sai số giữa làm tròn từng số rồi cộng với cộng các số đúng rồi làm tròn một lần ở cuối.',
      'Change bag mass and bag count to compare rounding each addend first against adding exact values and rounding once at the end.'),
    hero: {
      tag: B('Làm tròn và ước lượng', 'Rounding and estimation'),
      question: B('Làm tròn từng số rồi cộng, hay cộng xong mới làm tròn?',
        'Round each number then add, or add first then round?'),
      lead: B('Đổi khối lượng mỗi túi và số túi (số giả sử) rồi xem vị trí ba điểm trên trục số.',
        'Change each bag’s mass and the number of bags (simulated) and compare all three points on the number line.')
    },
    base: {
      text: B('Lan cân 3 túi gạo, mỗi túi nặng 2,4 kg (số giả sử), cần biết tổng khối lượng làm tròn đến hàng đơn vị. Lan làm tròn từng túi thành 2 kg rồi cộng: 2 + 2 + 2 = 6 kg.',
        'Lan weighs 3 rice bags of 2.4 kg each (simulated) and wants the total rounded to the nearest whole kg. Lan rounds each bag to 2 kg and adds: 2 + 2 + 2 = 6 kg.'),
      draw: drawBase,
      alt: B('Sơ đồ 3 túi gạo, mỗi túi ghi 2,4 kg; bên dưới ghi cách làm của Lan là 2 + 2 + 2 = 6 kg.',
        'Schematic of 3 rice bags labeled 2.4 kg each; below it shows Lan’s rounding 2 + 2 + 2 = 6 kg.')
    },
    predict: {
      question: B('Tổng khối lượng 3 túi gạo làm tròn đến hàng đơn vị là bao nhiêu?',
        'What is the total mass of the 3 rice bags rounded to the nearest whole kg?'),
      options: [
        B('7 kg', '7 kg'),
        B('6 kg', '6 kg'),
        B('8 kg', '8 kg')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi khối lượng mỗi túi và số túi gạo', 'Change bag mass and number of bags'),
      keep: B('Giữ nguyên quy tắc làm tròn đến hàng đơn vị (chữ số thập phân từ 5 trở lên tăng 1). Số liệu là số giả sử.',
        'Keep rounding to the nearest whole kg (tenths digit 5 or more rounds up). Values are simulated.'),
      controls: [
        {
          id: 'mass', kind: 'choice',
          label: B('Khối lượng mỗi túi', 'Mass per bag'),
          values: [2.2, 2.4, 2.6], start: 2.4,
          text: function (n) {
            var n10 = Math.round(n * 10);
            return B(vi10(n10) + ' kg', en10(n10) + ' kg');
          },
          spec: {
            change: B('khối lượng của mỗi túi gạo', 'mass of each rice bag'),
            unit: B('ki-lô-gam (kg)', 'kilograms (kg)'),
            range: B('2,2 kg, 2,4 kg hoặc 2,6 kg', '2.2 kg, 2.4 kg, or 2.6 kg'),
            keep: B('số túi gạo và quy tắc làm tròn đến hàng đơn vị', 'the number of bags and rounding to the nearest whole kg'),
            rule: B('túi 2,2 kg và 2,4 kg đều làm tròn xuống thành 2 kg nên sai số lệch xuống cộng dồn; túi 2,6 kg làm tròn lên thành 3 kg nên sai số lệch lên cộng dồn',
              '2.2 kg and 2.4 kg round down to 2 kg so downward errors accumulate; 2.6 kg rounds up to 3 kg so upward errors accumulate')
          }
        },
        {
          id: 'count', kind: 'choice',
          label: B('Số túi gạo', 'Number of bags'),
          values: [2, 3, 4], start: 3,
          text: function (n) { return B(n + ' túi', n + ' bags'); },
          spec: {
            change: B('số túi gạo được cộng lại', 'number of rice bags added'),
            unit: B('túi', 'bags'),
            range: B('2, 3 hoặc 4 túi', '2, 3, or 4 bags'),
            keep: B('khối lượng mỗi túi và quy tắc làm tròn đến hàng đơn vị', 'mass per bag and rounding to the nearest whole kg'),
            rule: B('càng nhiều túi giống nhau thì sai số khi làm tròn từng túi trước càng dễ cộng dồn lớn hơn 0,5 kg',
              'adding more identical bags makes per-bag rounding errors accumulate further beyond 0.5 kg')
          }
        }
      ],
      draw: function (v) { return drawModel(v.mass, v.count); },
      alt: function (v) {
        var d = calc(v.mass, v.count);
        return B('Trục số từ 3 đến 13 kg đánh dấu tổng đúng ' + vi10(d.exact10) + ' kg, cộng rồi làm tròn ' + d.roundEnd + ' kg, làm tròn trước ' + d.roundFirst + ' kg.',
          'Number line from 3 to 13 kg marking exact sum ' + en10(d.exact10) + ' kg, add-then-round ' + d.roundEnd + ' kg, and round-first ' + d.roundFirst + ' kg.');
      },
      readout: function (v) {
        var d = calc(v.mass, v.count);
        var line1 = B('Tổng đúng: ' + v.count + ' × ' + vi10(d.m10) + ' = ' + vi10(d.exact10) + ' kg.',
          'Exact sum: ' + v.count + ' × ' + en10(d.m10) + ' = ' + en10(d.exact10) + ' kg.');
        var line2 = B('Cộng rồi làm tròn: ' + d.roundEnd + ' kg (lệch ' + vi10(d.errEnd10) + ' kg). Làm tròn từng túi rồi cộng: ' + d.roundFirst + ' kg (lệch ' + vi10(d.errFirst10) + ' kg).',
          'Add then round: ' + d.roundEnd + ' kg (off by ' + en10(d.errEnd10) + ' kg). Round each then add: ' + d.roundFirst + ' kg (off by ' + en10(d.errFirst10) + ' kg).');
        var line3;
        if (d.gap === 0) {
          line3 = B('Ở ca này hai cách trùng nhau (cùng 4 kg), nhưng ở nhiều ca khác hai cách cho kết quả khác nhau.',
            'Here both methods give the same result (4 kg), though in other cases they differ.');
        } else if (d.roundFirst > d.roundEnd) {
          line3 = B('Làm tròn từng túi trước cho kết quả lớn hơn cách cộng rồi làm tròn ' + d.gap + ' kg vì mỗi túi ' + vi10(d.m10) + ' kg được làm tròn lên thành ' + d.oneRound + ' kg.',
            'Rounding each bag first gives ' + d.gap + ' kg more than adding then rounding, because each ' + en10(d.m10) + ' kg bag rounds up to ' + d.oneRound + ' kg.');
        } else {
          line3 = B('Làm tròn từng túi trước cho kết quả nhỏ hơn cách cộng rồi làm tròn ' + d.gap + ' kg vì sai số làm tròn xuống của từng túi cộng dồn lại.',
            'Rounding each bag first gives ' + d.gap + ' kg less than adding then rounding, because downward rounding errors add up.');
        }
        return [line1, line2, line3];
      }
    },
    explain: {
      title: B('Cộng số đúng trước, làm tròn một lần ở cuối', 'Add exact numbers first, round once at the end'),
      lines: [
        B('Cộng các số đúng rồi làm tròn một lần ở cuối thì kết quả lệch khỏi tổng đúng không quá 0,5 đơn vị.',
          'Adding exact values and rounding once at the end keeps the result within 0.5 of the exact sum.'),
        B('Làm tròn từng số trước khiến sai số của từng số cộng dồn (có thể lệch nhỏ hơn như ở 2,4 kg hoặc lệch lớn hơn như ở 2,6 kg). Hai cách có thể trùng nhau ở vài ca như 2 túi 2,2 kg nhưng không trùng ở mọi ca.',
          'Rounding each number first lets errors accumulate (either too low as with 2.4 kg or too high as with 2.6 kg). Both methods can match in some cases like two 2.2 kg bags, but not in all cases.'),
        B('Ngoài đời, khi tính tiền chợ, cộng khối lượng hàng hay tính điểm trung bình, làm tròn từng số trước vẫn hữu ích để ước lượng nhanh, miễn biết kết quả có thể lệch.',
          'In daily life—grocery bills, shipping weights, or grade averages—rounding each item first is still handy for quick mental estimates as long as you know it can drift.')
      ],
      limit: B('Bài này làm tròn đến hàng đơn vị theo quy tắc SGK (chữ số bỏ đi từ 5 trở lên thì tăng 1). Các khối lượng đều là số giả sử.',
        'This lab rounds to the nearest whole unit using the textbook rule (5 or higher rounds up). All masses are simulated.')
    },
    transfer: [
      {
        id: 'xp-rw-calc',
        question: B('Có 3 gói đường, mỗi gói nặng 1,6 kg (số giả sử). Tổng khối lượng 3 gói làm tròn đến hàng đơn vị là bao nhiêu?',
          'There are 3 packs of sugar weighing 1.6 kg each (simulated). What is the total mass rounded to the nearest whole kg?'),
        options: [
          { text: B('5 kg', '5 kg') },
          { text: B('6 kg', '6 kg'),
            hint: B('Bạn vừa làm tròn từng gói lên trước rồi mới cộng nên sai số cộng dồn tăng thêm. Hãy cộng khối lượng đúng của 3 gói trước rồi làm tròn một lần.',
              'You rounded each pack up before adding, so errors piled up. Find the exact sum of the 3 packs first, then round once.') },
          { text: B('4 kg', '4 kg'),
            hint: B('Hãy xem chữ số sau dấu phẩy của tổng khối lượng đúng: nếu từ 5 trở lên thì làm tròn lên hàng đơn vị.',
              'Check the tenths digit of the exact total: if it is 5 or greater, round up to the next whole kg.') },
          { text: B('3 kg', '3 kg'),
            hint: B('Bạn đang bỏ hết phần thập phân của từng gói trước khi cộng. Hãy cộng đủ cả phần thập phân của 3 gói trước.',
              'You dropped the decimal part of each pack before adding. Add the full decimal mass of all 3 packs first.') }
        ],
        correct: 0,
        proof: B('Tổng đúng là 3 × 1,6 = 4,8 kg. Chữ số thập phân là 8 nên làm tròn đến hàng đơn vị được 5 kg.',
          'The exact sum is 3 × 1.6 = 4.8 kg. Rounding to the nearest whole kg gives 5 kg.')
      },
      {
        id: 'xp-rw-error',
        question: B('Minh cộng 4 túi gạo, mỗi túi 2,4 kg (số giả sử). Minh làm tròn từng túi thành 2 kg rồi ghi "tổng làm tròn đến hàng đơn vị là 8 kg". Nhận xét nào đúng?',
          'Minh adds 4 rice bags of 2.4 kg each (simulated), rounds each bag to 2 kg, and writes "the rounded total is 8 kg." Which statement is right?'),
        options: [
          { text: B('Sai, tổng đúng là 9,6 kg nên làm tròn đến hàng đơn vị được 10 kg',
            'Wrong, the exact sum is 9.6 kg so rounding to the nearest whole kg gives 10 kg') },
          { text: B('Đúng, mỗi túi làm tròn thành 2 kg nên 4 túi cộng lại được 8 kg',
            'Right, each bag rounds to 2 kg so 4 bags add up to 8 kg'),
            hint: B('Mỗi túi bị bỏ bớt phần thập phân rồi cộng 4 lần khiến sai số bị cộng dồn. Hãy tìm tổng đúng của 4 túi trước rồi mới làm tròn.',
              'Dropping the decimal part on each of 4 bags stacks the error. Find the exact sum of all 4 bags before rounding.') },
          { text: B('Sai, tổng đúng là 9,6 kg nên làm tròn đến hàng đơn vị được 9 kg',
            'Wrong, the exact sum is 9.6 kg so rounding to the nearest whole kg gives 9 kg'),
            hint: B('Chữ số thập phân của tổng đúng lớn hơn 5 nên khi làm tròn đến hàng đơn vị cần tăng thêm 1.',
              'The tenths digit of the exact sum is above 5, so rounding to the nearest whole kg rounds up.') },
          { text: B('Sai, tổng đúng là 8,4 kg nên làm tròn đến hàng đơn vị được 8 kg',
            'Wrong, the exact sum is 8.4 kg so rounding to the nearest whole kg gives 8 kg'),
            hint: B('Hãy nhân lại phần thập phân của mỗi túi với 4 túi; phần thập phân cộng lại vượt quá 1 kg.',
              'Recalculate the decimal part across 4 bags; the tenths add up to more than 1 kg.') }
        ],
        correct: 0,
        proof: B('Tổng đúng của 4 túi là 4 × 2,4 = 9,6 kg. Làm tròn 9,6 đến hàng đơn vị được 10 kg (lệch 0,4 kg), còn cách của Minh ra 8 kg bị lệch tới 1,6 kg.',
          'The exact sum is 4 × 2.4 = 9.6 kg, which rounds to 10 kg (off by 0.4 kg), whereas Minh’s 8 kg is off by 1.6 kg.')
      },
      {
        id: 'xp-rw-best',
        question: B('Muốn tổng làm tròn đến hàng đơn vị lệch ít nhất khỏi tổng đúng, nên làm thế nào?',
          'To make a rounded sum deviate as little as possible from the exact sum, what should you do?'),
        options: [
          { text: B('Cộng các số đúng trước, làm tròn một lần ở cuối',
            'Add the exact numbers first, then round once at the end') },
          { text: B('Làm tròn từng số trước rồi mới cộng lại',
            'Round each number first, then add them'),
            hint: B('Khi làm tròn từng số trước, sai số của mỗi số có thể cộng dồn theo cùng một hướng làm kết quả lệch xa tổng đúng.',
              'Rounding each number first allows individual errors to accumulate in the same direction.') },
          { text: B('Làm tròn mọi số lên hàng đơn vị rồi cộng',
            'Round every number up to the next whole unit, then add'),
            hint: B('Làm tròn lên mọi số hạng khiến sai số dương cộng dồn liên tiếp, kéo tổng xa hẳn tổng đúng.',
              'Rounding every addend up stacks positive errors and pushes the total away from the exact sum.') },
          { text: B('Bỏ hết phần thập phân của từng số rồi cộng',
            'Drop the decimal part of every number, then add'),
            hint: B('Bỏ hết phần thập phân làm mất toàn bộ phần lẻ của từng số hạng nên tổng có thể hụt đi nhiều đơn vị.',
              'Truncating every decimal part discards all fractional amounts and can make the sum much too low.') }
        ],
        correct: 0,
        proof: B('Cộng các số đúng trước rồi làm tròn một lần ở cuối giữ sai số không quá 0,5 đơn vị, trong khi làm tròn từng số trước có thể cộng dồn sai số lớn hơn nhiều.',
          'Adding exact numbers first and rounding once at the end keeps the error within 0.5, whereas rounding each term first can accumulate much larger errors.')
      }
    ],
    done: B('Cộng các số đúng rồi làm tròn một lần ở cuối giữ kết quả lệch khỏi tổng đúng không quá 0,5 đơn vị; làm tròn từng số trước phù hợp để ước lượng nhanh nhưng sai số có thể cộng dồn.',
      'Adding exact values and rounding once at the end keeps the error within 0.5; rounding each term first works for quick estimates, but errors can accumulate.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
