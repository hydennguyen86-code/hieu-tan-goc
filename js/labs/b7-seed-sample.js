/* Phòng thử · KHTN 7 · b7-seed-sample · bài b7-seed-germination · kỹ năng b7-sg-chance (Lô VD-3).
 * Sample size & experimental germination rate (Simulated data: "Số giả sử").
 * Controls: n in [4, 20, 100] x show in ['count', 'percent'] -> 6 combos.
 * Simulated data:
 *   n = 4:   A = 3 (75%),  B = 2 (50%)  — 1 seed = 25%
 *   n = 20:  A = 16 (80%), B = 15 (75%) — 1 seed = 5%
 *   n = 100: A = 79 (79%), B = 80 (80%) — 1 seed = 1%
 * SVG: side-by-side seed trays (2x2, 5x4, 10x10), exact countable dots & green sprouts (luật 36), font-size >= 18.
 * Never claims "chắc chắn biết gói nào tốt hơn": even 79% vs 80% at n=100 can still be random chance.
 * Question ids xp-ss-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK KHTN 7 & Toán 7 Kết nối tri thức (Nảy mầm của hạt, biến cố và xác suất), REPO-GOC commit 8f71218 (lessons/b7-seed-germination/lesson.js); lời, số giả sử và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var GREEN = '#15803d', LEAF = '#22c55e', SEED_OK = '#166534', SEED_NO = '#cbd5e1', SEED_NO_STROKE = '#94a3b8';
  var BLUE = '#1d4ed8', ORANGE = '#c2410c';

  var DATA = {
    4:   { a: 3,  b: 2,  cols: 2, rows: 2, r: 13, stepX: 60, stepY: 60 },
    20:  { a: 16, b: 15, cols: 5, rows: 4, r: 8,  stepX: 30, stepY: 36 },
    100: { a: 79, b: 80, cols: 10, rows: 10, r: 4.5, stepX: 16, stepY: 16 }
  };

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function round2(x) { return Math.round(x * 100) / 100; }

  function drawTray(x, y, w, h, packId, n, sprouted) {
    var d = DATA[n];
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#ffffff" stroke="' + (packId === 'a' ? BLUE : ORANGE) + '" stroke-width="2.2"/>';
    var gridW = (d.cols - 1) * d.stepX;
    var gridH = (d.rows - 1) * d.stepY;
    var x0 = round2(x + w / 2 - gridW / 2);
    var y0 = round2(y + h / 2 - gridH / 2 + (n === 4 ? 4 : 2));

    s += '<g data-tray="' + packId + '" data-n="' + n + '">';
    for (var i = 0; i < n; i++) {
      var col = i % d.cols;
      var row = Math.floor(i / d.cols);
      var cx = round2(x0 + col * d.stepX);
      var cy = round2(y0 + row * d.stepY);
      var ok = i < sprouted;
      if (ok) {
        s += '<g data-pack="' + packId + '" data-seed="1" data-sprouted="1">';
        s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + d.r + '" fill="' + LEAF + '" stroke="' + SEED_OK + '" stroke-width="' + (n === 100 ? '1' : '1.6') + '"/>';
        // Visible green sprout shoot on top of every sprouted seed
        if (n < 100) {
          var sh = n === 4 ? 10 : 6;
          s += '<path d="M' + cx + ',' + round2(cy - d.r) + ' Q' + round2(cx + sh * 0.7) + ',' + round2(cy - d.r - sh) + ' ' + round2(cx + sh) + ',' + round2(cy - d.r - sh * 0.4) + '" fill="none" stroke="' + SEED_OK + '" stroke-width="2" stroke-linecap="round"/>';
        } else {
          s += '<circle cx="' + cx + '" cy="' + round2(cy - 1.5) + '" r="1.4" fill="#dcfce7"/>';
        }
        s += '</g>';
      } else {
        s += '<circle data-pack="' + packId + '" data-seed="1" data-sprouted="0" cx="' + cx + '" cy="' + cy + '" r="' + d.r + '" fill="' + SEED_NO + '" stroke="' + SEED_NO_STROKE + '" stroke-width="' + (n === 100 ? '1' : '1.5') + '"/>';
      }
    }
    s += '</g>';
    return s;
  }

  function drawScene(n, show) {
    var d = DATA[n];
    var pctA = Math.round((d.a * 100) / n);
    var pctB = Math.round((d.b * 100) / n);
    var oneSeedPct = Math.round(100 / n);

    var s = '<rect width="400" height="332" rx="14" fill="#f8fafc"/>';
    s += T(200, 22, 'Số giả sử · Mỗi gói ' + n + ' hạt', 'Simulated · ' + n + ' seeds each', { size: 18, weight: 800, fill: INK, anchor: 'middle' });

    s += drawTray(14, 62, 178, 178, 'a', n, d.a);
    s += drawTray(208, 62, 178, 178, 'b', n, d.b);

    if (show === 'count') {
      s += T(103, 266, 'Gói A: ' + d.a + '/' + n + ' (' + pctA + '%)', 'Pack A: ' + d.a + '/' + n + ' (' + pctA + '%)', { size: 18, weight: 700, fill: BLUE, anchor: 'middle' });
      s += T(297, 266, 'Gói B: ' + d.b + '/' + n + ' (' + pctB + '%)', 'Pack B: ' + d.b + '/' + n + ' (' + pctB + '%)', { size: 18, weight: 700, fill: ORANGE, anchor: 'middle' });
    } else {
      s += T(103, 266, 'Gói A: ' + pctA + '%', 'Pack A: ' + pctA + '%', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' });
      s += T(297, 266, 'Gói B: ' + pctB + '%', 'Pack B: ' + pctB + '%', { size: 18, weight: 800, fill: ORANGE, anchor: 'middle' });
    }

    var footVi = show === 'percent'
      ? ('Mỗi hạt = ' + oneSeedPct + '% · Chênh lệch: ' + Math.abs(pctA - pctB) + '%')
      : ('Mỗi hạt ứng với ' + oneSeedPct + '% (cùng điều kiện)');
    var footEn = show === 'percent'
      ? ('1 seed = ' + oneSeedPct + '% · Gap: ' + Math.abs(pctA - pctB) + '%')
      : ('Each seed = ' + oneSeedPct + '% (same conditions)');
    s += T(200, 306, footVi, footEn, { size: 18, weight: 700, fill: GREEN, anchor: 'middle' });

    return svg(400, 332, s);
  }

  KL.labs.define({
    id: 'b7-seed-sample',
    lesson: 'b7-seed-germination',
    skill: 'b7-sg-chance',
    minutes: [1, 3, 2],
    use: B('So sánh gieo 4, 20 và 100 hạt mỗi gói (số giả sử) để thấy tỉ lệ nảy mầm trên ít hạt dao động mạnh chỉ vì 1 hạt, còn gieo nhiều hạt cùng điều kiện cho so sánh đáng tin hơn.',
      'Compare planting 4, 20, and 100 seeds per pack (simulated) to see how small samples swing widely from one seed while larger samples under identical conditions give steadier comparisons.'),
    hero: {
      tag: B('Gieo bao nhiêu hạt?', 'How many seeds to test?'),
      question: B('Gieo 4 hạt mỗi gói đã đủ để biết gói hạt giống nào tốt hơn chưa?',
        'Is planting 4 seeds per pack enough to tell which seed pack is better?'),
      lead: B('Tăng số hạt gieo mỗi gói từ 4 lên 20 rồi 100 để xem tỉ lệ thực nghiệm thay đổi thế nào.',
        'Increase the seeds per pack from 4 to 20 to 100 to see how the experimental ratio behaves.')
    },
    base: {
      text: B('Quân gieo hạt đậu xanh của hai gói A và B, mỗi gói 4 hạt (số giả sử), cùng đất, cùng nước, cùng nhiệt độ. Gói A nảy mầm 3 hạt, gói B nảy mầm 2 hạt. Quân kết luận: "Gói A tốt hơn hẳn: 75% so với 50%."',
        'Quan plants mung beans from packs A and B, 4 seeds each (simulated), with the same soil, water, and temperature. Pack A sprouts 3 seeds and pack B sprouts 2. Quan concludes: "Pack A is much better: 75% vs 50%."'),
      draw: function () { return drawScene(4, 'count'); },
      alt: B('Hai khay gieo 4 hạt giả sử: gói A có 3/4 hạt nảy mầm (75%), gói B có 2/4 hạt nảy mầm (50%).',
        'Two trays of 4 simulated seeds: pack A has 3/4 sprouted (75%), pack B has 2/4 sprouted (50%).')
    },
    predict: {
      question: B('Kết luận của Quân ("Gói A tốt hơn hẳn") thế nào?',
        'What do you think of Quan’s conclusion ("Pack A is much better")?'),
      options: [
        B('Chưa đủ căn cứ để kết luận', 'Not enough evidence to conclude'),
        B('Đúng, gói A tốt hơn hẳn gói B', 'Right, pack A is much better than pack B'),
        B('Sai, gói B mới là gói tốt hơn', 'Wrong, pack B is the better pack')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi số hạt gieo mỗi gói và cách hiện kết quả', 'Change seed count per pack and display mode'),
      keep: B('Giữ nguyên cùng đất, cùng nước, cùng nhiệt độ cho cả hai gói A và B (số liệu giả sử).',
        'Keep the same soil, water, and temperature for both packs A and B (simulated data).'),
      controls: [
        {
          id: 'n', kind: 'choice',
          label: B('Số hạt gieo mỗi gói', 'Seeds planted per pack'),
          values: [4, 20, 100], start: 4,
          text: function (v) { return B(v + ' hạt', v + ' seeds'); },
          spec: {
            change: B('số hạt gieo thử cho mỗi gói A và B', 'number of seeds planted in each pack A and B'),
            unit: B('hạt', 'seeds'),
            range: B('4, 20 hoặc 100 hạt mỗi gói', '4, 20, or 100 seeds per pack'),
            keep: B('cùng đất, cùng nước, cùng nhiệt độ và chế độ hiển thị đang chọn', 'identical soil, water, temperature, and selected display mode'),
            rule: B('gieo càng ít hạt thì 1 hạt đổi kết quả làm tỉ lệ % nhảy càng lớn (25% ở 4 hạt, 5% ở 20 hạt, 1% ở 100 hạt); gieo nhiều hạt giúp tỉ lệ ổn định hơn', 'fewer seeds mean 1 seed shifts the percentage more (25% at 4, 5% at 20, 1% at 100); more seeds give a steadier ratio')
          }
        },
        {
          id: 'show', kind: 'choice',
          label: B('Cách hiện kết quả', 'Result display'),
          values: ['count', 'percent'], start: 'count',
          text: function (m) { return m === 'count' ? B('Số hạt và %', 'Count & %') : B('Tỉ lệ % và 1 hạt', '% & 1-seed step'); },
          spec: {
            change: B('cách hiển thị nhãn dưới khay: số hạt nảy mầm hay tỉ lệ % và bước nhảy của 1 hạt', 'label below trays: sprouted count or percentage and single-seed step'),
            unit: B('chế độ hiển thị', 'display mode'),
            range: B('số hạt và % hoặc tỉ lệ % và 1 hạt', 'count & % or % & 1-seed step'),
            keep: B('số hạt gieo mỗi gói và cùng điều kiện thí nghiệm', 'seed count per pack and identical test conditions'),
            rule: B('hai cách ghi biểu diễn cùng một dữ liệu giả sử, giúp thấy rõ độ nhạy của tỉ lệ % với 1 hạt', 'both views show the same simulated trial while highlighting how much 1 seed moves the percentage')
          }
        }
      ],
      draw: function (v) { return drawScene(v.n, v.show); },
      alt: function (v) {
        var d = DATA[v.n];
        var pA = Math.round((d.a * 100) / v.n), pB = Math.round((d.b * 100) / v.n);
        return B('Hai khay gieo ' + v.n + ' hạt giả sử: gói A có ' + d.a + '/' + v.n + ' (' + pA + '%), gói B có ' + d.b + '/' + v.n + ' (' + pB + '%).',
          'Two trays of ' + v.n + ' simulated seeds: pack A ' + d.a + '/' + v.n + ' (' + pA + '%), pack B ' + d.b + '/' + v.n + ' (' + pB + '%).');
      },
      readout: function (v) {
        var d = DATA[v.n];
        var pA = Math.round((d.a * 100) / v.n), pB = Math.round((d.b * 100) / v.n);
        var step = Math.round(100 / v.n);
        var line1 = B('Gói A: ' + d.a + '/' + v.n + ' (' + pA + '%) · Gói B: ' + d.b + '/' + v.n + ' (' + pB + '%) — số giả sử.',
          'Pack A: ' + d.a + '/' + v.n + ' (' + pA + '%) · Pack B: ' + d.b + '/' + v.n + ' (' + pB + '%) — simulated.');
        var line2;
        if (v.n === 4) {
          line2 = B('Mỗi hạt chiếm tới ' + step + '%: chỉ hơn nhau 1 hạt mà tỉ lệ đã chênh 25%, chưa đủ căn cứ kết luận.',
            'Each seed is ' + step + '%: a 1-seed difference creates a 25% gap—far too small a sample to conclude.');
        } else if (v.n === 20) {
          line2 = B('Mỗi hạt là ' + step + '%: tỉ lệ ổn định hơn 4 hạt nhưng chênh lệch 1 hạt (80% so với 75%) vẫn dễ do ngẫu nhiên.',
            'Each seed is ' + step + '%: steadier than 4 seeds, yet a 1-seed gap (80% vs 75%) can still be chance.');
        } else {
          line2 = B('Mỗi hạt là ' + step + '%: tỉ lệ ổn định hơn nhiều; hai gói sát nhau (79% và 80%) nên chênh 1% vẫn có thể do may rủi.',
            'Each seed is ' + step + '%: much steadier; 79% vs 80% is so close that a 1% gap can still be random chance.');
        }
        return [line1, line2];
      }
    },
    explain: {
      title: B('Gieo nhiều hạt cùng điều kiện giúp tỉ lệ thực nghiệm ổn định và đáng tin hơn', 'Planting more seeds under identical conditions makes experimental ratios steadier and more reliable'),
      lines: [
        B('Khi gieo ít hạt, tỉ lệ nảy mầm nhảy rất mạnh chỉ vì 1 hạt: với 4 hạt mỗi hạt là 25%, nên 3/4 (75%) và 2/4 (50%) thực ra chỉ hơn nhau đúng 1 hạt.',
          'With few seeds, one seed swings the ratio sharply: at 4 seeds each seed is 25%, so 3/4 (75%) vs 2/4 (50%) is just a 1-seed difference.'),
        B('Khi tăng lên 20 hạt (mỗi hạt 5%) rồi 100 hạt (mỗi hạt 1%), tỉ lệ thực nghiệm ít bị dao động bởi vài hạt ngẫu nhiên nên việc so sánh đáng tin hơn.',
          'Increasing to 20 seeds (5% per seed) and 100 seeds (1% per seed) reduces random swings and makes the comparison more reliable.'),
        B('Ngay cả với 100 hạt mỗi gói, kết quả 79% và 80% vẫn rất sát nhau và có thể chỉ do may rủi, chứ không khẳng định chắc chắn gói nào tốt hơn.',
          'Even at 100 seeds per pack, 79% vs 80% is still close enough to be random chance rather than proof one pack is better.')
      ],
      limit: B('Gieo nhiều hạt chỉ có ích để so sánh khi hai gói vẫn giữ cùng điều kiện (đất, nước, nhiệt độ, ánh sáng); muốn tin cậy hơn nữa cần lặp lại thí nghiệm vài lần.',
        'Larger samples help compare packs only when both packs share the same conditions (soil, water, temperature, light); repeating the trial adds further confidence.')
    },
    transfer: [
      {
        id: 'xp-ss-rate',
        question: B('Gieo 50 hạt của gói C trong điều kiện thích hợp, có 42 hạt nảy mầm. Tỉ lệ nảy mầm thực nghiệm là bao nhiêu?',
          '50 seeds from pack C are planted in suitable conditions and 42 sprout. What is the experimental germination rate?'),
        options: [
          { text: B('84%', '84%') },
          { text: B('42%', '42%'),
            hint: B('42 là số hạt nảy mầm trên 50 hạt, chưa phải trên 100 hạt. Tỉ lệ % so số hạt nảy mầm với bao nhiêu hạt?',
              '42 is out of 50 seeds, not out of 100. A percentage compares the sprouted seeds with how many seeds?') },
          { text: B('8%', '8%'),
            hint: B('8 là số hạt không nảy mầm (50 − 42). Đề hỏi tỉ lệ % số hạt nảy mầm.',
              '8 is the number of unsprouted seeds (50 − 42). The question asks for the percentage that sprouted.') },
          { text: B('92%', '92%'),
            hint: B('92% là tỉ lệ của bao nhiêu hạt trên 50 hạt? Con so số đó với 42.',
              '92% would be how many seeds out of 50? Compare that number with 42.') }
        ],
        correct: 0,
        proof: B('Tỉ lệ nảy mầm thực nghiệm là (42 : 50) × 100% = 84/100 = 84%.',
          'The experimental germination rate is (42 ÷ 50) × 100% = 84/100 = 84%.')
      },
      {
        id: 'xp-ss-two',
        question: B('Vy gieo 2 hạt gói D, cả 2 hạt đều nảy mầm, rồi ghi: "Gói D chắc chắn nảy mầm 100%." Nhận xét nào đúng?',
          'Vy plants 2 seeds from pack D, both sprout, and writes: "Pack D is guaranteed to germinate 100%." Which statement is right?'),
        options: [
          { text: B('2 hạt quá ít, chỉ cần 1 hạt không nảy là tỉ lệ giảm xuống 50%', '2 seeds are too few; just 1 seed failing drops the rate to 50%') },
          { text: B('Vy kết luận đúng vì 2 trên 2 hạt là đủ 100%', 'Vy is right because 2 out of 2 seeds is 100%'),
            hint: B('Với mẫu chỉ có 2 hạt, nếu gieo thêm 100 hạt khác thì có chắc chắn không hạt nào hỏng không?',
              'With a sample of just 2 seeds, can you be sure none of the next 100 seeds will fail?') },
          { text: B('Vy chỉ cần gieo thêm 1 hạt nữa là chắc chắn biết tỉ lệ thật', 'Vy only needs 1 more seed to know the true rate for sure'),
            hint: B('Với 3 hạt, mỗi hạt vẫn chiếm khoảng 33%. Số lượng đó đã đủ ổn định chưa?',
              'With 3 seeds, each seed is still about 33%. Is that sample steady enough?') },
          { text: B('2 hạt đều nảy mầm chứng tỏ gói D luôn có tỉ lệ trên 90%', 'Both sprouting proves pack D is always above 90%'),
            hint: B('Thử nhớ lại mô hình 4 hạt so với 100 hạt: kết quả trên rất ít hạt có đại diện ổn định cho cả gói không?',
              'Compare 4 seeds vs 100 seeds on the model: does a tiny sample reliably represent the whole pack?') }
        ],
        correct: 0,
        proof: B('Mẫu 2 hạt quá nhỏ nên mỗi hạt chiếm tới 50%; một lần gieo 2/2 nảy mầm chưa đủ để khẳng định cả gói đạt 100%.',
          'A sample of 2 seeds is too small (50% per seed); 2/2 sprouting once is not enough to claim the whole pack is 100%.')
      },
      {
        id: 'xp-ss-design',
        question: B('Muốn so sánh tỉ lệ nảy mầm của hai gói hạt giống E và F, cách làm nào đáng tin nhất?',
          'To compare the germination rate of two seed packs E and F, which design is most reliable?'),
        options: [
          { text: B('Mỗi gói gieo 50 hạt, cùng đất, cùng nước, cùng nhiệt độ', 'Plant 50 seeds per pack with the same soil, water, and temperature') },
          { text: B('Mỗi gói gieo 1 hạt, cùng đất, cùng nước, cùng nhiệt độ', 'Plant 1 seed per pack with the same soil, water, and temperature'),
            hint: B('Gieo 1 hạt mỗi gói thì tỉ lệ chỉ có thể là 0% hoặc 100%. Cách đó có so sánh ổn định được không?',
              'With 1 seed per pack, the rate can only be 0% or 100%. Is that a steady comparison?') },
          { text: B('Mỗi gói gieo 50 hạt, gói E để chỗ ấm còn gói F để chỗ lạnh', 'Plant 50 seeds each, keeping pack E warm and pack F cold'),
            hint: B('Ở cách này có mấy điều kiện khác nhau giữa hai gói E và F? Nếu gói E nảy nhiều hơn, con biết do giống hay do nhiệt độ không?',
              'How many conditions differ between packs E and F? If E sprouts more, is it the seed pack or the temperature?') },
          { text: B('Gói E gieo 50 hạt còn gói F gieo 5 hạt, cùng điều kiện', 'Plant 50 seeds of E and 5 seeds of F under the same conditions'),
            hint: B('Ở gói F chỉ gieo 5 hạt, mỗi hạt làm tỉ lệ nhảy bao nhiêu phần trăm so với gói E?',
              'With only 5 seeds in pack F, how much does 1 seed swing its percentage compared with pack E?') }
        ],
        correct: 0,
        proof: B('Gieo đủ nhiều hạt cho cả hai gói (50 hạt mỗi gói) và giữ nguyên mọi điều kiện môi trường (đất, nước, nhiệt độ) giúp so sánh công bằng và ổn định.',
          'Planting enough seeds in both packs (50 each) while keeping soil, water, and temperature identical makes the comparison fair and steady.')
      }
    ],
    done: B('Tỉ lệ nảy mầm tính trên ít hạt thay đổi rất mạnh chỉ vì 1 hạt (4 hạt thì mỗi hạt là 25%). Gieo nhiều hạt trong cùng điều kiện giúp tỉ lệ thực nghiệm ổn định và so sánh đáng tin hơn, nhưng ngay cả với 100 hạt (79% so với 80%) chênh lệch nhỏ vẫn có thể do may rủi.',
      'Germination rates from small samples swing sharply from a single seed (25% per seed at n = 4). Planting many seeds under identical conditions yields steadier, more reliable comparisons, though even at 100 seeds (79% vs 80%) a small gap can still be chance.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
