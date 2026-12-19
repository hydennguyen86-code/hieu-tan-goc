/* Phòng thử · KHTN 7 · b7-label-energy · bài b7-meal-energy · kỹ năng b7-me-compare (Lô VD-4).
 * Reading nutrition labels: kcal per 100 g vs actual serving eaten (Simulated labels: "Số giả sử").
 * Snack X: 450 kcal / 100 g, 40 g per pack -> 180 kcal/pack.
 * Snack Y: 250 kcal / 100 g, 72 g per pack -> 180 kcal/pack.
 * Controls: nx in [1, 2, 3] x ny in [1, 2, 3] -> 9 combos.
 * Equal cases: whenever nx === ny (180=180, 360=360, 540=540 kcal).
 * Grade 7 rules: font-size >= 18 in 400 px viewBox; no brand/logo; sufficient condition "khi ... thì ... là đủ" (no "chỉ khi").
 * Hints never write out the calculation formula to the answer (luật 19).
 * Question ids xp-le-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK KHTN 7 & Toán 7 Kết nối tri thức (Trao đổi chất và năng lượng, đại lượng tỉ lệ thuận), REPO-GOC commit 8f71218 (lessons/b7-meal-energy/lesson.js); lời, nhãn giả sử và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BLUE = '#1d4ed8', ORANGE = '#c2410c', GREEN = '#15803d';

  var X_PER100 = 450, X_PACK = 40;
  var Y_PER100 = 250, Y_PACK = 72;

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function round2(x) { return Math.round(x * 100) / 100; }

  function calcEnergy(nx, ny) {
    var gx = nx * X_PACK;
    var gy = ny * Y_PACK;
    var ex = Math.round((X_PER100 * gx) / 100);
    var ey = Math.round((Y_PER100 * gy) / 100);
    return { nx: nx, ny: ny, gx: gx, gy: gy, ex: ex, ey: ey, diff: ex - ey };
  }

  function drawLabels(yTop) {
    var s = '';
    // Generic simulated label X (no brand, no logo)
    s += '<rect x="14" y="' + yTop + '" width="180" height="114" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(104, yTop + 22, 'Bánh X (giả sử)', 'Snack X (sim.)', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' });
    s += '<text x="104" y="' + (yTop + 62) + '" font-size="18" font-weight="700" fill="' + INK + '" text-anchor="middle">450 kcal / 100 g</text>';
    s += T(104, yTop + 86, '1 gói: 40 g', '1 pack: 40 g', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });

    // Generic simulated label Y
    s += '<rect x="206" y="' + yTop + '" width="180" height="114" rx="10" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += T(296, yTop + 22, 'Bánh Y (giả sử)', 'Snack Y (sim.)', { size: 18, weight: 800, fill: ORANGE, anchor: 'middle' });
    s += '<text x="296" y="' + (yTop + 62) + '" font-size="18" font-weight="700" fill="' + INK + '" text-anchor="middle">250 kcal / 100 g</text>';
    s += T(296, yTop + 86, '1 gói: 72 g', '1 pack: 72 g', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
    return s;
  }

  function drawBase() {
    var s = '<rect width="400" height="252" rx="14" fill="#f8fafc"/>';
    s += T(200, 24, 'Nhãn giả sử của hai loại bánh', 'Simulated labels of two snacks', { size: 18, weight: 800, fill: INK, anchor: 'middle' });
    s += drawLabels(60);
    s += T(200, 206, 'Minh nhìn 250 < 450: gói nào ít hơn?', 'Minh sees 250 < 450: which pack has less?', { size: 18, weight: 700, fill: GREEN, anchor: 'middle' });
    return svg(400, 252, s);
  }

  function drawModel(nx, ny) {
    var c = calcEnergy(nx, ny);
    var s = '<rect width="400" height="420" rx="14" fill="#f8fafc"/>';
    s += drawLabels(12);

    // Energy bar chart area (baseline y=344, max height 126 px for 540 kcal)
    var baseY = 344, maxH = 126, maxKcal = 540;
    var hx = round2((c.ex / maxKcal) * maxH);
    var hy = round2((c.ey / maxKcal) * maxH);
    var yx = round2(baseY - hx);
    var yy = round2(baseY - hy);

    // Baseline
    s += '<line x1="24" y1="' + baseY + '" x2="376" y2="' + baseY + '" stroke="#94a3b8" stroke-width="2"/>';

    // Bar X
    s += '<rect data-bar="x" data-kcal="' + c.ex + '" x="62" y="' + yx + '" width="84" height="' + hx + '" rx="8" fill="#60a5fa" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<text x="104" y="' + round2(yx - 10) + '" font-size="18" font-weight="800" fill="' + BLUE + '" text-anchor="middle">' + c.gx + ' g → ' + c.ex + ' kcal</text>';
    s += T(104, 372, 'X: ' + nx + ' gói', 'X: ' + nx + (nx === 1 ? ' pack' : ' packs'), { size: 18, weight: 700, fill: BLUE, anchor: 'middle' });

    // Bar Y
    s += '<rect data-bar="y" data-kcal="' + c.ey + '" x="254" y="' + yy + '" width="84" height="' + hy + '" rx="8" fill="#fb923c" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += '<text x="296" y="' + round2(yy - 10) + '" font-size="18" font-weight="800" fill="' + ORANGE + '" text-anchor="middle">' + c.gy + ' g → ' + c.ey + ' kcal</text>';
    s += T(296, 372, 'Y: ' + ny + ' gói', 'Y: ' + ny + (ny === 1 ? ' pack' : ' packs'), { size: 18, weight: 700, fill: ORANGE, anchor: 'middle' });

    // Comparison badge clearly between label boxes (ends 126) and max bar top label (starts 193)
    var cmpVi = c.diff === 0 ? 'Bằng nhau!' : (c.diff > 0 ? 'X nhiều hơn ' + c.diff + ' kcal' : 'Y nhiều hơn ' + (-c.diff) + ' kcal');
    var cmpEn = c.diff === 0 ? 'Equal energy!' : (c.diff > 0 ? 'X higher by ' + c.diff + ' kcal' : 'Y higher by ' + (-c.diff) + ' kcal');
    var cmpCol = c.diff === 0 ? GREEN : (c.diff > 0 ? BLUE : ORANGE);
    s += T(200, 152, cmpVi, cmpEn, { size: 18, weight: 800, fill: cmpCol, anchor: 'middle' });

    return svg(400, 420, s);
  }

  KL.labs.define({
    id: 'b7-label-energy',
    lesson: 'b7-meal-energy',
    skill: 'b7-me-compare',
    minutes: [1, 3, 2],
    use: B('Đổi số gói bánh X (450 kcal/100 g, gói 40 g) và bánh Y (250 kcal/100 g, gói 72 g) để thấy năng lượng đã ăn phụ thuộc cả mật độ năng lượng trên 100 g lẫn khối lượng phần ăn.',
      'Adjust packs of Snack X (450 kcal/100 g, 40 g pack) and Snack Y (250 kcal/100 g, 72 g pack) to see how energy eaten depends on both kcal per 100 g and serving mass.'),
    hero: {
      tag: B('Đọc nhãn năng lượng', 'Reading energy labels'),
      question: B('Nhãn ghi 250 kcal hay 450 kcal: ăn gói nào ít năng lượng hơn?',
        'Label says 250 kcal vs 450 kcal: which pack gives less energy?'),
      lead: B('Đổi số gói ăn của mỗi loại bánh để so năng lượng thực nhận chứ không chỉ nhìn số trên 100 g.',
        'Change how many packs of each snack are eaten to compare actual energy instead of only the per-100 g number.')
    },
    base: {
      text: B('Có hai loại bánh với nhãn giả sử. Bánh X ghi 450 kcal trong 100 g, một gói nặng 40 g. Bánh Y ghi 250 kcal trong 100 g, một gói nặng 72 g. Minh nói: "Ăn một gói bánh Y ít năng lượng hơn hẳn, vì Y chỉ có 250 kcal."',
        'Two snacks have simulated labels. Snack X lists 450 kcal per 100 g with a 40 g pack. Snack Y lists 250 kcal per 100 g with a 72 g pack. Minh says: "Eating one pack of Y gives much less energy because Y has only 250 kcal."'),
      draw: drawBase,
      alt: B('Hai nhãn giả sử: bánh X 450 kcal trong 100 g (1 gói 40 g), bánh Y 250 kcal trong 100 g (1 gói 72 g).',
        'Two simulated labels: Snack X 450 kcal per 100 g (40 g pack) and Snack Y 250 kcal per 100 g (72 g pack).')
    },
    predict: {
      question: B('Câu nói của Minh ("Ăn một gói bánh Y ít năng lượng hơn hẳn") thế nào?',
        'What do you think of Minh’s claim ("One pack of Snack Y gives much less energy")?'),
      options: [
        B('Sai, hai gói cho năng lượng bằng nhau', 'Wrong, both packs give the same energy'),
        B('Đúng, gói bánh Y ít năng lượng hơn', 'Right, Snack Y gives less energy'),
        B('Sai, gói bánh Y nhiều năng lượng hơn', 'Wrong, Snack Y gives more energy')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi số gói bánh X và bánh Y ăn vào', 'Change the number of packs eaten for X and Y'),
      keep: B('Giữ nguyên nhãn giả sử: bánh X 450 kcal/100 g (gói 40 g), bánh Y 250 kcal/100 g (gói 72 g).',
        'Keep the simulated labels fixed: Snack X 450 kcal/100 g (40 g pack), Snack Y 250 kcal/100 g (72 g pack).'),
      controls: [
        {
          id: 'nx', kind: 'choice',
          label: B('Số gói bánh X (40 g/gói)', 'Packs of Snack X (40 g each)'),
          values: [1, 2, 3], start: 1,
          text: function (n) { return B(n + ' gói (' + (n * X_PACK) + ' g)', n + (n === 1 ? ' pack (' : ' packs (') + (n * X_PACK) + ' g)'); },
          spec: {
            change: B('số gói bánh X ăn vào (từ 1 đến 3 gói)', 'number of packs of Snack X eaten (1 to 3)'),
            unit: B('gói', 'packs'),
            range: B('1, 2 hoặc 3 gói (40, 80 hoặc 120 g)', '1, 2, or 3 packs (40, 80, or 120 g)'),
            keep: B('nhãn giả sử của bánh X, bánh Y và số gói bánh Y đang chọn', 'simulated labels of X and Y, and selected packs of Y'),
            rule: B('mỗi gói bánh X nặng 40 g cho 450 × 40 : 100 = 180 kcal, nên năng lượng bánh X tỉ lệ thuận với số gói ăn vào', 'each 40 g pack of X gives 450 × 40 ÷ 100 = 180 kcal, proportional to packs eaten')
          }
        },
        {
          id: 'ny', kind: 'choice',
          label: B('Số gói bánh Y (72 g/gói)', 'Packs of Snack Y (72 g each)'),
          values: [1, 2, 3], start: 1,
          text: function (n) { return B(n + ' gói (' + (n * Y_PACK) + ' g)', n + (n === 1 ? ' pack (' : ' packs (') + (n * Y_PACK) + ' g)'); },
          spec: {
            change: B('số gói bánh Y ăn vào (từ 1 đến 3 gói)', 'number of packs of Snack Y eaten (1 to 3)'),
            unit: B('gói', 'packs'),
            range: B('1, 2 hoặc 3 gói (72, 144 hoặc 216 g)', '1, 2, or 3 packs (72, 144, or 216 g)'),
            keep: B('nhãn giả sử của bánh X, bánh Y và số gói bánh X đang chọn', 'simulated labels of X and Y, and selected packs of X'),
            rule: B('mỗi gói bánh Y nặng 72 g cho 250 × 72 : 100 = 180 kcal, bằng đúng 1 gói bánh X dù mật độ trên 100 g thấp hơn', 'each 72 g pack of Y gives 250 × 72 ÷ 100 = 180 kcal—matching 1 pack of X despite lower kcal per 100 g')
          }
        }
      ],
      draw: function (v) { return drawModel(v.nx, v.ny); },
      alt: function (v) {
        var c = calcEnergy(v.nx, v.ny);
        return B('Bánh X ăn ' + v.nx + ' gói (' + c.gx + ' g) cho ' + c.ex + ' kcal; bánh Y ăn ' + v.ny + ' gói (' + c.gy + ' g) cho ' + c.ey + ' kcal.',
          'Snack X: ' + v.nx + ' pack(s) (' + c.gx + ' g) = ' + c.ex + ' kcal; Snack Y: ' + v.ny + ' pack(s) (' + c.gy + ' g) = ' + c.ey + ' kcal.');
      },
      readout: function (v) {
        var c = calcEnergy(v.nx, v.ny);
        var line1 = B('X: ' + c.gx + ' g → 450 × ' + c.gx + ' : 100 = ' + c.ex + ' kcal · Y: ' + c.gy + ' g → 250 × ' + c.gy + ' : 100 = ' + c.ey + ' kcal.',
          'X: ' + c.gx + ' g → 450 × ' + c.gx + ' ÷ 100 = ' + c.ex + ' kcal · Y: ' + c.gy + ' g → 250 × ' + c.gy + ' ÷ 100 = ' + c.ey + ' kcal.');
        var line2;
        if (c.diff === 0) {
          line2 = B('Cùng số gói nên hai bên cho năng lượng bằng nhau (' + c.ex + ' kcal), dù nhãn 100 g của X và Y khác hẳn nhau.',
            'With the same number of packs, both give equal energy (' + c.ex + ' kcal) despite different per-100 g labels.');
        } else if (c.diff > 0) {
          line2 = B('Phần bánh X ăn vào nhiều hơn bánh Y là ' + c.diff + ' kcal vì ăn nhiều gói hơn.',
            'Snack X eaten gives ' + c.diff + ' kcal more than Y because more packs were eaten.');
        } else {
          line2 = B('Phần bánh Y ăn vào nhiều hơn bánh X là ' + (-c.diff) + ' kcal vì ăn nhiều gói hơn.',
            'Snack Y eaten gives ' + (-c.diff) + ' kcal more than X because more packs were eaten.');
        }
        return [line1, line2];
      }
    },
    explain: {
      title: B('Số trên 100 g chưa phải là năng lượng của phần mình ăn', 'The per-100 g number is not the energy of the serving you eat'),
      lines: [
        B('Con số "kcal trong 100 g" cho biết 100 g bánh có bao nhiêu năng lượng, chưa phải năng lượng của một gói hay phần mình ăn.',
          'The "kcal per 100 g" value tells how much energy is in 100 g, not in one pack or your serving.'),
        B('Muốn biết năng lượng đã ăn, ta lấy (kcal trong 100 g) nhân với khối lượng đã ăn rồi chia 100: 1 gói X (40 g) cho 180 kcal và 1 gói Y (72 g) cũng cho 180 kcal.',
          'To find energy eaten, multiply (kcal per 100 g) by serving mass and divide by 100: one 40 g pack of X gives 180 kcal and one 72 g pack of Y also gives 180 kcal.'),
        B('Khi hai phần ăn có khối lượng khác nhau, phần ghi ít kcal trên 100 g hơn vẫn có thể cho năng lượng bằng hoặc nhiều hơn nếu gói nặng hơn.',
          'When serving masses differ, a food with fewer kcal per 100 g can still give equal or more energy if the pack is heavier.')
      ],
      limit: B('Khi hai phần ăn nặng bằng nhau thì so theo "kcal trong 100 g" là đủ để biết phần nào nhiều năng lượng hơn. Ngoài đời nhãn thường ghi cả dòng "mỗi khẩu phần", nên đọc kĩ dòng nào. Năng lượng cũng mới là một mặt: bữa ăn còn cần xem chất béo, đường và chất xơ.',
        'When two servings have the same mass, comparing "kcal per 100 g" is enough to tell which has more energy. Real labels often list both per 100 g and per serving—read carefully. Energy is also just one factor alongside fat, sugar, and fiber.')
    },
    transfer: [
      {
        id: 'xp-le-yogurt',
        question: B('Nhãn một hộp sữa chua (giả sử) ghi 100 kcal trong 100 g; một hộp nặng 120 g. Ăn hết một hộp nhận bao nhiêu năng lượng?',
          'A simulated yogurt label lists 100 kcal per 100 g; one cup weighs 120 g. How much energy does eating one cup provide?'),
        options: [
          { text: B('120 kcal', '120 kcal') },
          { text: B('100 kcal', '100 kcal'),
            hint: B('100 kcal là năng lượng của 100 g sữa chua, còn hộp này nặng hơn 100 g.',
              '100 kcal is for 100 g of yogurt, whereas this cup weighs more than 100 g.') },
          { text: B('220 kcal', '220 kcal'),
            hint: B('Con đã cộng hai con số lại. Năng lượng tỉ lệ thuận với khối lượng chứ không cộng thẳng gam với kcal.',
              'You added the two numbers. Energy scales proportionally with mass rather than adding grams to kcal.') },
          { text: B('12 kcal', '12 kcal'),
            hint: B('Một hộp nặng hơn 100 g thì năng lượng nhận được phải lớn hơn mức của 100 g. Con kiểm tra lại dấu chia 100.',
              'A cup heavier than 100 g must give more energy than 100 g does. Recheck your division by 100.') }
        ],
        correct: 0,
        proof: B('Năng lượng nhận được là 100 × 120 : 100 = 120 kcal.',
          'The energy received is 100 × 120 ÷ 100 = 120 kcal.')
      },
      {
        id: 'xp-le-error',
        question: B('An so hai hộp sữa (giả sử): hộp P ghi 60 kcal trong 100 ml và có thể tích 220 ml; hộp Q ghi 90 kcal trong 100 ml và có thể tích 110 ml. An kết luận: "Uống một hộp Q chắc chắn nhiều năng lượng hơn một hộp P." Nhận xét nào đúng?',
          'An compares two simulated milk cartons: P lists 60 kcal per 100 ml (220 ml carton); Q lists 90 kcal per 100 ml (110 ml carton). An concludes: "Drinking one carton of Q definitely gives more energy than one carton of P." Which statement is right?'),
        options: [
          { text: B('Sai, hộp P cho 132 kcal còn hộp Q chỉ cho 99 kcal', 'Wrong, carton P gives 132 kcal while carton Q gives only 99 kcal') },
          { text: B('Đúng, hộp Q ghi 90 kcal lớn hơn 60 kcal của hộp P', 'Right, carton Q lists 90 kcal which is greater than 60 kcal for P'),
            hint: B('90 và 60 là năng lượng trên 100 ml. Hai hộp sữa này có thể tích giống nhau không?',
              '90 and 60 are per 100 ml. Do the two milk cartons have the same volume?') },
          { text: B('Sai, cả hai hộp sữa P và Q cho năng lượng bằng nhau', 'Wrong, both milk cartons P and Q provide equal energy'),
            hint: B('Con hãy tính năng lượng thực tế của mỗi hộp theo đúng thể tích rồi so hai kết quả đó với nhau.',
              'Calculate the actual energy for each carton’s full volume and compare the two totals.') },
          { text: B('Đúng, hộp Q nhỏ hơn nhưng đậm đặc nên nhiều năng lượng hơn', 'Right, carton Q is smaller yet denser so it gives more energy'),
            hint: B('Đậm đặc hơn trên 100 ml chưa tự quyết định năng lượng cả hộp khi thể tích chỉ bằng một nửa. Con tính lại từng hộp.',
              'Higher kcal per 100 ml does not automatically win when the volume is half as large. Compute each carton.') }
        ],
        correct: 0,
        proof: B('Hộp P cho 60 × 220 : 100 = 132 kcal, còn hộp Q cho 90 × 110 : 100 = 99 kcal. Vậy hộp P nhiều năng lượng hơn hộp Q.',
          'Carton P provides 60 × 220 ÷ 100 = 132 kcal, while carton Q provides 90 × 110 ÷ 100 = 99 kcal, so P has more energy.')
      },
      {
        id: 'xp-le-when',
        question: B('Trường hợp nào chỉ so "kcal trong 100 g" là đủ để biết phần ăn nào nhiều năng lượng hơn?',
          'In which case is comparing "kcal per 100 g" alone enough to tell which serving has more energy?'),
        options: [
          { text: B('Khi hai phần ăn nặng bằng nhau', 'When both servings have the same mass') },
          { text: B('Khi hai gói bánh có cùng giá tiền', 'When both snack packs cost the same'),
            hint: B('Cùng giá tiền có bảo đảm hai gói nặng bằng nhau không?',
              'Does having the same price guarantee both packs weigh the same?') },
          { text: B('Khi hai gói bánh có cùng kích thước vỏ', 'When both packs have the same wrapper size'),
            hint: B('Vỏ gói to bằng nhau có thể chứa khối lượng bánh bên trong khác nhau. Đại lượng nào nhân với mức kcal trên 100 g?',
              'Packages of the same wrapper size can hold different masses. What quantity multiplies kcal per 100 g?') },
          { text: B('Khi một gói nặng gấp đôi gói còn lại', 'When one pack weighs twice as much as the other'),
            hint: B('Nếu khối lượng hai gói khác nhau gấp đôi thì chỉ nhìn số trên 100 g có bỏ sót yếu tố khối lượng không?',
              'If one pack weighs twice as much, does looking only at per-100 g values ignore mass?') }
        ],
        correct: 0,
        proof: B('Vì năng lượng = (kcal trong 100 g) × khối lượng : 100, nên khi hai phần ăn nặng bằng nhau thì phần nào có kcal/100 g lớn hơn sẽ cho nhiều năng lượng hơn.',
          'Since energy = (kcal per 100 g) × mass ÷ 100, equal serving masses mean the higher kcal/100 g serving always has more energy.')
      }
    ],
    done: B('Số "kcal trong 100 g" chưa phải là năng lượng của phần mình ăn; muốn biết năng lượng thực nhận cần nhân với khối lượng đã ăn rồi chia 100. Khi hai phần ăn nặng bằng nhau thì so theo 100 g là đủ để biết phần nào nhiều năng lượng hơn.',
      'The "kcal per 100 g" figure is not the energy of your serving—multiply by serving mass and divide by 100. When two servings weigh the same, comparing per 100 g is enough to know which gives more energy.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
