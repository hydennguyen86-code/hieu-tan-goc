/* Phòng thử · Toán 3 · m3-measure · kỹ năng ms-convert (Lô PT-2).
 * 1-liter bottle (1 000 ml = 160 px, 10 ticks of 100 ml) + n cups of size cup ml.
 * Water height is strictly proportional to min(n * cup, 1 000); overflow puddle appears iff n * cup > 1 000.
 * Question ids xp-ms-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Toán 3 Kết nối tri thức (bài Mi-li-lít, Lít); lời, số và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var WATER_C = '#38bdf8', WATER_EDGE = '#0284c7', OVER_C = '#b91c1c', OK_C = '#15803d';
  var CAP = 1000, BOTTLE_H = 160, Y_TOP = 92, Y_BOT = 252;

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function fmt(x) { return String(Math.round(x * 100) / 100); }
  function viNum(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function enNum(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  function drawBottle(fillMl, overflowMl) {
    var xL = 128, wB = 96;
    var waterH = (Math.min(fillMl, CAP) / CAP) * BOTTLE_H;
    var waterY = Y_BOT - waterH;
    var s = '';

    // Overflow puddle under bottle when overflowMl > 0
    if (overflowMl > 0) {
      var rx = Math.min(130, 56 + overflowMl * 0.12);
      s += '<ellipse data-overflow="' + overflowMl + '" cx="' + (xL + wB / 2) + '" cy="' + (Y_BOT + 14) + '" rx="' + fmt(rx) + '" ry="12" fill="' + WATER_C + '" opacity="0.6" stroke="' + WATER_EDGE + '" stroke-width="2"/>';
    }

    // Water inside bottle
    s += '<rect data-water="bottle" x="' + (xL + 2) + '" y="' + fmt(waterY) + '" width="' + (wB - 4) + '" height="' + fmt(waterH) + '" fill="' + WATER_C + '" opacity="0.82"/>';

    // Bottle outline + neck
    s += '<rect x="' + (xL + 28) + '" y="' + (Y_TOP - 18) + '" width="40" height="18" rx="3" fill="none" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<rect x="' + xL + '" y="' + Y_TOP + '" width="' + wB + '" height="' + BOTTLE_H + '" rx="8" fill="none" stroke="' + INK + '" stroke-width="2.5"/>';

    // 10 ticks: 100 ml to 1 000 ml
    for (var k = 1; k <= 10; k++) {
      var ml = k * 100;
      var ty = Y_BOT - (ml / CAP) * BOTTLE_H;
      var major = k === 5 || k === 10;
      s += '<line data-tick="' + ml + '" x1="' + xL + '" y1="' + fmt(ty) + '" x2="' + (xL + (major ? 16 : 9)) + '" y2="' + fmt(ty) +
        '" stroke="' + INK + '" stroke-width="' + (major ? 2.2 : 1.4) + '"/>';
    }
    // Labels outside left of bottle so ticks/water never overlap text
    s += T(xL - 8, Y_TOP + 7, '1 l (1 000)', '1 l (1,000)', { size: 20, weight: 700, fill: INK, anchor: 'end' });
    s += T(xL - 8, Y_BOT - BOTTLE_H / 2 + 7, '500 ml', '500 ml', { size: 20, weight: 700, fill: MUTED, anchor: 'end' });
    return s;
  }

  function drawCupIcon(cx, cy, cupMl, count) {
    var s = '<path d="M ' + (cx - 26) + ' ' + (cy - 22) + ' L ' + (cx + 26) + ' ' + (cy - 22) + ' L ' + (cx + 20) + ' ' + (cy + 24) + ' L ' + (cx - 20) + ' ' + (cy + 24) + ' Z" fill="#e0f2fe" stroke="' + WATER_EDGE + '" stroke-width="2.5"/>';
    s += '<path d="M ' + (cx - 23) + ' ' + (cy - 4) + ' L ' + (cx + 23) + ' ' + (cy - 4) + ' L ' + (cx + 20) + ' ' + (cy + 24) + ' L ' + (cx - 20) + ' ' + (cy + 24) + ' Z" fill="' + WATER_C + '" opacity="0.8"/>';
    s += T(cx, cy + 50, count + ' × ' + cupMl + ' ml', count + ' × ' + cupMl + ' ml', { size: 20, weight: 700, fill: INK, anchor: 'middle' });
    return s;
  }

  function drawModel(cup, n) {
    var total = cup * n;
    var over = Math.max(0, total - CAP);
    var headVi, headEn, headCol;
    if (over > 0) {
      headVi = 'Tràn ' + viNum(over) + ' ml (' + viNum(total) + ' ml > 1 l)';
      headEn = 'Overflow ' + enNum(over) + ' ml (' + enNum(total) + ' ml > 1 l)';
      headCol = OVER_C;
    } else if (total === CAP) {
      headVi = 'Vừa đầy chai 1 l (1 000 ml)';
      headEn = 'Exactly full: 1 l (1,000 ml)';
      headCol = OK_C;
    } else {
      headVi = 'Chưa đầy: ' + viNum(total) + ' ml / 1 000 ml';
      headEn = 'Not full: ' + enNum(total) + ' ml / 1,000 ml';
      headCol = WATER_EDGE;
    }
    var s = T(200, 26, headVi, headEn, { size: 21, weight: 700, fill: headCol, anchor: 'middle' });
    s += drawBottle(total, over);
    s += drawCupIcon(316, 152, cup, n);
    if (over > 0) {
      s += T(316, 238, 'Tràn ' + viNum(over) + ' ml', 'Spill ' + enNum(over) + ' ml', { size: 20, weight: 700, fill: OVER_C, anchor: 'middle' });
    }
    return svg(400, 286, s);
  }

  KL.labs.define({
    lesson: 'm3-measure',
    skill: 'ms-convert',
    minutes: [1, 3, 2],
    use: B('Thử rót nhiều cốc nước với cỡ cốc khác nhau vào chai 1 lít để thấy 1 lít = 1 000 ml và khi nào chai tràn.',
      'Pour cups of different sizes into a 1-liter bottle to see that 1 l = 1,000 ml and when the bottle overflows.'),
    hero: {
      tag: B('Rót nước vào chai 1 lít', 'Filling a 1-liter bottle'),
      question: B('Rót 5 cốc nước, mỗi cốc 250 ml, vào chai 1 lít: chai có tràn không?',
        'Pour 5 cups of 250 ml water into a 1-liter bottle: will it overflow?'),
      lead: B('Con thử đổi cỡ cốc và số cốc rồi nhìn mực nước trên vạch chia 100 ml của chai nhé!',
        'Try changing the cup size and number of cups and watch the water level against the 100 ml ticks!')
    },
    base: {
      text: B('Chai đựng tối đa 1 lít (có 10 vạch chia, mỗi vạch 100 ml). Bên cạnh là một cốc đầy 250 ml.',
        'The bottle holds 1 liter (10 ticks of 100 ml each). Beside it is one 250 ml cup.'),
      draw: function () {
        var s = T(200, 26, 'Chai 1 lít và cốc 250 ml', '1-liter bottle and 250 ml cup', { size: 22, weight: 700, fill: INK, anchor: 'middle' });
        s += drawBottle(0, 0);
        s += drawCupIcon(316, 152, 250, 1);
        return svg(400, 276, s);
      },
      alt: B('Chai rỗng 1 lít có 10 vạch chia mỗi 100 ml đặt cạnh một cốc nước 250 ml.',
        'An empty 1-liter bottle with 10 ticks of 100 ml next to a 250 ml cup.')
    },
    predict: {
      question: B('Rót 5 cốc nước, mỗi cốc 250 ml, vào chai 1 lít thì chai sẽ thế nào?',
        'If you pour 5 cups of 250 ml into a 1-liter bottle, what happens?'),
      options: [
        B('Tràn ra ngoài', 'It overflows'),
        B('Vừa đầy', 'It is just full'),
        B('Chưa đầy', 'It is not full yet')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi cỡ cốc và số cốc rót vào chai 1 lít', 'Change cup size and number of cups'),
      keep: B('Giữ nguyên chai dung tích 1 lít (1 000 ml) với 10 vạch chia đều nhau.',
        'Keep the 1-liter (1,000 ml) bottle with 10 equal ticks fixed.'),
      controls: [
        {
          id: 'cup', kind: 'choice',
          label: B('Dung tích mỗi cốc (ml)', 'Cup size (ml)'),
          values: [100, 200, 250], start: 250,
          text: function (c) { return B(c + ' ml', c + ' ml'); },
          spec: {
            change: B('lượng nước trong mỗi cốc', 'water volume in one cup'),
            unit: B('ml', 'ml'),
            range: B('100 ml, 200 ml hoặc 250 ml', '100 ml, 200 ml, or 250 ml'),
            keep: B('chai 1 lít (1 000 ml) và số cốc đang chọn', '1-liter (1,000 ml) bottle and number of cups'),
            rule: B('cốc càng to thì cần ít cốc hơn để đạt 1 000 ml', 'larger cups reach 1,000 ml in fewer pours')
          }
        },
        {
          id: 'n', kind: 'range',
          label: B('Số cốc rót vào (n)', 'Number of cups (n)'),
          values: [1, 2, 3, 4, 5, 6], start: 5,
          text: function (n) { return B(n + ' cốc', n + (n === 1 ? ' cup' : ' cups')); },
          spec: {
            change: B('số cốc nước rót vào chai', 'number of cups poured into the bottle'),
            unit: B('cốc', 'cups'),
            range: B('1 đến 6 cốc', '1 to 6 cups'),
            keep: B('dung tích chai 1 lít và cỡ mỗi cốc', '1-liter bottle and cup size'),
            rule: B('tổng lượng nước = n × cỡ cốc; vượt 1 000 ml thì phần thừa tràn ra ngoài', 'total water = n × cup size; anything above 1,000 ml overflows')
          }
        }
      ],
      draw: function (v) { return drawModel(v.cup, v.n); },
      alt: function (v) {
        var total = v.cup * v.n;
        var over = Math.max(0, total - CAP);
        if (over > 0) {
          return B('Rót ' + v.n + ' cốc ' + v.cup + ' ml được ' + viNum(total) + ' ml vào chai 1 lít: đầy chai và tràn ' + viNum(over) + ' ml.',
            'Pouring ' + v.n + ' cups of ' + v.cup + ' ml gives ' + enNum(total) + ' ml into a 1 l bottle: full with ' + enNum(over) + ' ml overflow.');
        }
        return B('Rót ' + v.n + ' cốc ' + v.cup + ' ml được ' + viNum(total) + ' ml vào chai 1 lít (1 000 ml).',
          'Pouring ' + v.n + ' cups of ' + v.cup + ' ml gives ' + enNum(total) + ' ml in the 1 l (1,000 ml) bottle.');
      },
      readout: function (v) {
        var total = v.cup * v.n;
        var diff = total - CAP;
        var cmpVi = diff > 0
          ? ('Lớn hơn 1 l = 1 000 ml nên tràn ' + viNum(diff) + ' ml.')
          : (diff === 0 ? 'Bằng đúng 1 l = 1 000 ml nên chai vừa đầy.' : ('Nhỏ hơn 1 l = 1 000 ml, còn thiếu ' + viNum(-diff) + ' ml mới đầy.'));
        var cmpEn = diff > 0
          ? ('Greater than 1 l = 1,000 ml, so ' + enNum(diff) + ' ml overflows.')
          : (diff === 0 ? 'Equals 1 l = 1,000 ml, so the bottle is just full.' : ('Less than 1 l = 1,000 ml; needs ' + enNum(-diff) + ' ml more to fill.'));
        return [
          B(v.n + ' × ' + v.cup + ' ml = ' + viNum(total) + ' ml (so với 1 l = 1 000 ml).',
            v.n + ' × ' + v.cup + ' ml = ' + enNum(total) + ' ml (compared with 1 l = 1,000 ml).'),
          B(cmpVi, cmpEn)
        ];
      }
    },
    explain: {
      title: B('Đổi về cùng đơn vị ml trước khi so sánh', 'Convert to ml before comparing'),
      lines: [
        B('1 lít bằng đúng 1 000 ml, nên chai 1 lít chứa được tối đa 1 000 ml nước.',
          '1 liter equals 1,000 ml, so a 1-liter bottle holds at most 1,000 ml.'),
        B('5 cốc 250 ml có tổng 5 × 250 = 1 250 ml; vì 1 250 ml lớn hơn 1 000 ml nên nước tràn ra 250 ml.',
          '5 cups of 250 ml total 5 × 250 = 1,250 ml; since 1,250 ml > 1,000 ml, 250 ml overflows.'),
        B('Với cốc 250 ml thì 4 cốc vừa đầy 1 lít; với cốc 200 ml thì 5 cốc vừa đầy 1 lít.',
          'With 250 ml cups, 4 cups fill 1 liter; with 200 ml cups, 5 cups fill 1 liter.')
      ],
      limit: B('Chỉ được cộng, trừ hoặc so sánh hai số đo dung tích sau khi đổi chúng về cùng một đơn vị (cùng lít hoặc cùng ml).',
        'You can add, subtract, or compare volumes only after converting them to the same unit (both liters or both ml).')
    },
    transfer: [
      {
        id: 'xp-ms-fill2l',
        question: B('Cần rót ít nhất mấy cốc nước loại 200 ml để đổ đầy một chai 2 lít?',
          'What is the fewest number of 200 ml cups needed to fill a 2-liter bottle?'),
        options: [
          { text: B('10 cốc', '10 cups') },
          { text: B('5 cốc (chỉ mới đầy chai 1 lít)', '5 cups (fills only a 1-liter bottle)'),
            hint: B('5 × 200 = 1 000 ml, mới bằng 1 lít thôi. Chai lần này đựng tới 2 lít (2 000 ml)!',
              '5 × 200 = 1,000 ml, which is only 1 liter. This bottle holds 2 liters (2,000 ml)!') },
          { text: B('20 cốc', '20 cups'),
            hint: B('Thử nhân ngược lại: 20 × 200 ml bằng bao nhiêu lít?',
              'Check by multiplying: how many liters is 20 × 200 ml?') },
          { text: B('100 cốc', '100 cups'),
            hint: B('2 lít = 2 000 ml. Lấy 2 000 : 200 được mấy cốc?',
              '2 liters = 2,000 ml. What is 2,000 ÷ 200?') }
        ],
        correct: 0,
        proof: B('Đổi 2 lít = 2 000 ml. Số cốc cần dùng là 2 000 : 200 = 10 cốc.',
          'Convert 2 l = 2,000 ml. Cups needed: 2,000 ÷ 200 = 10 cups.')
      },
      {
        id: 'xp-ms-error',
        question: B('Rót 3 ca nước, mỗi ca 400 ml. Minh tính 3 × 400 = 1 200 rồi viết đáp số là 1 200 lít. Minh sai ở đâu?',
          'Pouring 3 jugs of 400 ml each, Minh computes 3 × 400 = 1,200 and writes 1,200 liters. What is Minh\'s mistake?'),
        options: [
          { text: B('Kết quả là 1 200 ml, không phải 1 200 lít', 'The result is 1,200 ml, not 1,200 liters') },
          { text: B('Minh nhân nhầm, 3 × 400 phải bằng 120 lít', 'Minh multiplied wrong; 3 × 400 should be 120 liters'),
            hint: B('Phép nhân 3 × 400 = 1 200 là đúng số rồi, nhưng con hãy nhìn kỹ tên đơn vị của mỗi ca nước.',
              'The product 3 × 400 = 1,200 is right, so check the unit of each jug closely.') },
          { text: B('Phải lấy 400 : 3 vì đổi từ ca sang lít', 'You must divide 400 by 3 to convert jugs to liters'),
            hint: B('Có 3 ca giống nhau thì tổng lượng nước phải gấp 3 lần 1 ca, nên dùng phép nhân là đúng.',
              'With 3 identical jugs, total volume is 3 times one jug, so multiplying is right.') },
          { text: B('Minh viết đúng vì 1 lít bằng 1 ml', 'Minh is right because 1 liter equals 1 ml'),
            hint: B('Nhớ lại 1 lít bằng bao nhiêu mi-li-lít: hai đơn vị này có bằng nhau không?',
              'Recall how many milliliters are in 1 liter: are the two units equal?') }
        ],
        correct: 0,
        proof: B('Mỗi ca có đơn vị là ml nên 3 × 400 ml = 1 200 ml (nhiều hơn 1 lít một chút), hoàn toàn không phải 1 200 lít.',
          'Each jug is in ml, so 3 × 400 ml = 1,200 ml (1 liter and 200 ml), nowhere near 1,200 liters.')
      },
      {
        id: 'xp-ms-topup',
        question: B('Một bình 1 lít đang có sẵn 350 ml nước. Cần rót thêm bao nhiêu mi-li-lít nước nữa để bình vừa đầy?',
          'A 1-liter pitcher already holds 350 ml of water. How many more milliliters are needed to fill it?'),
        options: [
          { text: B('650 ml', '650 ml') },
          { text: B('750 ml (quên nhớ khi trừ hàng trăm)', '750 ml (forgetting to borrow in the hundreds place)'),
            hint: B('Thử cộng ngược lại: 350 + 750 bằng bao nhiêu ml? Có vượt quá 1 000 ml không?',
              'Check by adding back: what is 350 + 750 ml? Does it exceed 1,000 ml?') },
          { text: B('349 ml', '349 ml'),
            hint: B('Không thể lấy 350 trừ 1 vì hai số đang khác đơn vị (ml và lít). Hãy đổi 1 lít = 1 000 ml trước nhé.',
              'You cannot subtract 1 from 350 because they are in different units (ml and liters). Convert 1 l = 1,000 ml first.') },
          { text: B('1 350 ml', '1,350 ml'),
            hint: B('Bình chỉ chứa tối đa 1 000 ml, không thể rót thêm nhiều hơn sức chứa cả bình.',
              'The pitcher holds only 1,000 ml total, so you cannot add more than its full capacity.') }
        ],
        correct: 0,
        proof: B('Đổi 1 lít = 1 000 ml. Lượng nước cần rót thêm là 1 000 − 350 = 650 ml.',
          'Convert 1 l = 1,000 ml. Water to add: 1,000 - 350 = 650 ml.')
      }
    ],
    done: B('1 lít = 1 000 ml; luôn đổi về cùng đơn vị trước khi cộng, trừ hay kiểm tra xem chai có tràn không.',
      '1 liter = 1,000 ml; always convert to the same unit before adding, subtracting, or checking for overflow.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
