/* Phòng thử · KHTN 7 · p7-measure-repeat · bài p7-methods · kỹ năng p7-method-data (Lô VD-2, sửa VD-2-SUA).
 * Repeated measurements & when a trial may be dropped (simulated data, clearly labeled "số giả sử").
 * 6 trials in integer hundredths of a second: [79, 83, 78, 130, 83, 87] (0.79..0.87 s, trial 4 = 1.30 s with recorded error note).
 * Controls: n in [1, 3, 6] (from trial 1), bad in ['keep', 'drop'] -> 6 combos.
 * Exact averages: n=1 -> 0.79; n=3 -> 2.40/3 = 0.80; n=6 keep -> 5.40/6 = 0.90; n=6 drop -> 4.10/5 = 0.82.
 * SVG: proportional time axis 0.7..1.4 s, dots at exact x, dropped trial drawn hollow with strike line, solid average line never crosses text (luật 29).
 * Even when n < 6, bottom status line reflects bad selection (luật 16) and clarifies trial 4 is not yet included.
 * Question ids xp-mr-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK KHTN 7 Kết nối tri thức (Bài 1 Phương pháp và kĩ năng học tập môn Khoa học tự nhiên, mục lục OCR k7/005.txt), REPO-GOC commit 8f71218 (lessons/p7-methods/lesson.js); lời, số giả sử và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569', AXIS = '#334155';
  var DOT_C = '#2563eb', ERR_C = '#b91c1c', AVG_C = '#15803d', WARN = '#b45309';

  // Exact integer hundredths of a second (s * 100)
  var TRIALS_CENTS = [79, 83, 78, 130, 83, 87];
  var X0 = 36, X1 = 364, SPAN_X = X1 - X0; // 328 px for 0.70..1.40 s (70 hundredths)
  var Y_AXIS = 166;

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function round2(x) { return Math.round(x * 100) / 100; }
  function xOf(cents) { return round2(X0 + (cents - 70) * SPAN_X / 70); }
  function fmtCentsVi(c) { return (c / 100).toFixed(2).replace('.', ','); }
  function fmtCentsEn(c) { return (c / 100).toFixed(2); }

  function statsFor(n, bad) {
    var sum = 0, count = 0;
    for (var i = 0; i < n; i++) {
      if (i === 3 && bad === 'drop') continue;
      sum += TRIALS_CENTS[i];
      count++;
    }
    var avgCents = Math.round(sum / count);
    return { sum: sum, count: count, avgCents: avgCents, dropped4: (n >= 4 && bad === 'drop') };
  }

  function drawAxisBase() {
    var s = '<line x1="' + X0 + '" y1="' + Y_AXIS + '" x2="' + X1 + '" y2="' + Y_AXIS + '" stroke="' + AXIS + '" stroke-width="2.5"/>';
    // Ticks every 0.1 s (70..140); labels every 0.2 s (0.7, 0.9, 1.1, 1.3)
    var labeled = { 70: 1, 90: 1, 110: 1, 130: 1 };
    for (var c = 70; c <= 140; c += 10) {
      var tx = xOf(c);
      var major = !!labeled[c];
      s += '<line x1="' + tx + '" y1="' + (Y_AXIS - (major ? 7 : 4)) + '" x2="' + tx + '" y2="' + (Y_AXIS + (major ? 7 : 4)) + '" stroke="' + AXIS + '" stroke-width="' + (major ? 2.2 : 1.5) + '"/>';
      if (major) {
        s += T(tx, Y_AXIS + 26, (c / 100).toFixed(1).replace('.', ',') + ' s', (c / 100).toFixed(1) + ' s',
          { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
      }
    }
    return s;
  }

  function drawDots(n, dropped4) {
    var s = '';
    var seen = {};
    for (var i = 0; i < n; i++) {
      var c = TRIALS_CENTS[i];
      var level = seen[c] || 0;
      seen[c] = level + 1;
      var cx = xOf(c);
      var cy = Y_AXIS - 18 - level * 20;
      var isTrial4 = (i === 3);
      var isDropped = isTrial4 && dropped4;

      if (isDropped) {
        s += '<g data-trial="4" data-cents="' + c + '" data-dropped="1">';
        s += '<circle cx="' + cx + '" cy="' + cy + '" r="8" fill="#ffffff" stroke="' + ERR_C + '" stroke-width="2.5"/>';
        s += '<line x1="' + (cx - 6) + '" y1="' + (cy + 6) + '" x2="' + (cx + 6) + '" y2="' + (cy - 6) + '" stroke="' + ERR_C + '" stroke-width="2.5" stroke-linecap="round"/>';
        s += '</g>';
      } else {
        var fill = isTrial4 ? ERR_C : DOT_C;
        s += '<circle data-trial="' + (i + 1) + '" data-cents="' + c + '" data-dropped="0" cx="' + cx + '" cy="' + cy + '" r="7.5" fill="' + fill + '" stroke="#ffffff" stroke-width="1.8"/>';
      }
      if (isTrial4) {
        s += T(cx, 112, 'Lần 4', 'Trial 4', { size: 18, weight: 700, fill: ERR_C, anchor: 'middle' });
      }
    }
    return s;
  }

  function drawBase() {
    var s = T(200, 22, 'Số giả sử: 6 lần bấm giờ bóng rơi', 'Simulated data: 6 ball-drop timings', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
    s += T(200, 62, 'Lần 4 (1,30 s): bấm dừng muộn', 'Trial 4 (1.30 s): stopped late', { size: 18, weight: 700, fill: ERR_C, anchor: 'middle' });
    s += drawAxisBase();
    s += drawDots(6, false);
    return svg(400, 232, s);
  }

  function drawModel(n, bad) {
    var st = statsFor(n, bad);
    var avgX = xOf(st.avgCents);
    var avgVi = fmtCentsVi(st.avgCents);
    var avgEn = fmtCentsEn(st.avgCents);

    var s = T(200, 22, 'Số giả sử: thời gian bóng rơi', 'Simulated data: ball fall time', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
    s += T(200, 60, 'Trung bình: ' + avgVi + ' s (' + st.count + ' lần)', 'Average: ' + avgEn + ' s (' + st.count + (st.count === 1 ? ' trial)' : ' trials)'),
      { size: 18, weight: 700, fill: AVG_C, anchor: 'middle' });

    s += drawAxisBase();

    // Solid vertical average line strictly between y=98 and Y_AXIS (never crosses header or tick text)
    s += '<line data-avg-line="1" data-avg-cents="' + st.avgCents + '" x1="' + avgX + '" y1="98" x2="' + avgX + '" y2="' + Y_AXIS + '" stroke="' + AVG_C + '" stroke-width="3.5" stroke-linecap="round"/>';
    s += '<polygon points="' + avgX + ',96 ' + (avgX - 6) + ',106 ' + (avgX + 6) + ',106" fill="' + AVG_C + '"/>';

    s += drawDots(n, st.dropped4);

    // Bottom status note (always reflects both n and bad so every control change updates SVG per luật 16)
    var footVi, footEn, footCol;
    if (n < 6) {
      var actVi = bad === 'keep' ? 'giữ' : 'bỏ';
      var actEn = bad === 'keep' ? 'keep' : 'drop';
      footVi = 'Chưa tới lần 4 (đang chọn: ' + actVi + ')';
      footEn = 'Trial 4 not included (set: ' + actEn + ')';
      footCol = WARN;
    } else if (bad === 'keep') {
      footVi = 'Đang giữ lần 4 (1,30 s) trong 6 lần';
      footEn = 'Keeping trial 4 (1.30 s) in 6 trials';
      footCol = ERR_C;
    } else {
      footVi = 'Đã bỏ lần 4 (có ghi lỗi), còn 5 lần';
      footEn = 'Dropped trial 4 (error noted), 5 left';
      footCol = AVG_C;
    }
    s += T(200, 240, footVi, footEn, { size: 18, weight: 700, fill: footCol, anchor: 'middle' });

    return svg(400, 282, s);
  }

  KL.labs.define({
    id: 'p7-measure-repeat',
    lesson: 'p7-methods',
    skill: 'p7-method-data',
    minutes: [1, 3, 2],
    use: B('So sánh đo 1 lần, 3 lần và 6 lần (giữ hoặc bỏ lần 4 có ghi lỗi thao tác) để hiểu vì sao cần đo nhiều lần và khi nào được bỏ một lần đo.',
      'Compare 1, 3, and 6 trials (keeping or dropping trial 4 with a recorded error) to see why repeat trials matter and when a reading may be dropped.'),
    hero: {
      tag: B('Đo nhiều lần và bỏ lỗi', 'Repeat trials and errors'),
      question: B('Đo thời gian quả bóng rơi: đo một lần có đủ không? Lần đo nào được bỏ?',
        'Timing a falling ball: is one trial enough? Which trial can be dropped?'),
      lead: B('Đổi số lần đo đưa vào tính và chọn giữ hay bỏ lần đo thứ 4 để xem số trung bình thay đổi thế nào.',
        'Change how many trials are included and whether to keep or drop trial 4 to see how the average changes.')
    },
    base: {
      text: B('Nhóm của Minh thả một quả bóng từ ban công tầng 2 và bấm đồng hồ, đo 6 lần (số giả sử, đơn vị giây): 0,79; 0,83; 0,78; 1,30; 0,83; 0,87. Lần thứ 4 có ghi chú trong sổ: "bấm dừng muộn, mải nhìn bạn". Minh nói: "Đo một lần là đủ, lần đầu được 0,79 giây."',
        'Minh’s group drops a ball from a second-floor balcony and times 6 trials (simulated data, in seconds): 0.79, 0.83, 0.78, 1.30, 0.83, 0.87. Trial 4 has a notebook note: "stopped late, distracted." Minh says: "One trial is enough; the first trial gave 0.79 s."'),
      draw: drawBase,
      alt: B('Trục thời gian 0,7 đến 1,4 giây biểu diễn 6 chấm số đo giả sử, trong đó lần thứ 4 ở mức 1,30 giây có ghi chú bấm dừng muộn.',
        'Time axis from 0.7 to 1.4 s showing 6 simulated trial dots, with trial 4 at 1.30 s noted as stopped late.')
    },
    predict: {
      question: B('Nhóm của Minh nên báo cáo thời gian bóng rơi là bao nhiêu?',
        'What fall time should Minh’s group report?'),
      options: [
        B('0,82 giây', '0.82 s'),
        B('0,90 giây', '0.90 s'),
        B('0,79 giây', '0.79 s')
      ],
      answer: 0
    },
    model: {
      title: B('Chọn số lần đo và xử lí lần đo thứ 4', 'Choose trial count and how to handle trial 4'),
      keep: B('Giữ nguyên bảng 6 lần đo giả sử của nhóm Minh (0,79; 0,83; 0,78; 1,30; 0,83; 0,87 giây) và cùng thang trục thời gian 0,7–1,4 giây.',
        'Keep Minh’s 6 simulated readings (0.79, 0.83, 0.78, 1.30, 0.83, 0.87 s) and the shared 0.7–1.4 s axis fixed.'),
      controls: [
        {
          id: 'n', kind: 'choice',
          label: B('Số lần đo đưa vào tính (từ lần đầu)', 'Trials included (from trial 1)'),
          values: [1, 3, 6], start: 6,
          text: function (v) { return B(v + ' lần', v + (v === 1 ? ' trial' : ' trials')); },
          spec: {
            change: B('số lần đo đầu tiên được đưa vào phép tính trung bình', 'number of initial trials included in the average'),
            unit: B('lần đo', 'trials'),
            range: B('1 lần, 3 lần hoặc 6 lần', '1, 3, or 6 trials'),
            keep: B('bảng 6 số đo giả sử và lựa chọn giữ/bỏ lần 4 đang chọn', 'the 6 simulated readings and the selected keep/drop setting for trial 4'),
            rule: B('đo nhiều lần rồi lấy trung bình cộng giúp các sai lệch nhỏ khi bấm đồng hồ bù cho nhau', 'averaging more trials lets small random timing errors cancel out')
          }
        },
        {
          id: 'bad', kind: 'choice',
          label: B('Lần đo thứ 4 (1,30 s, có ghi lỗi)', 'Trial 4 (1.30 s, error noted)'),
          values: ['keep', 'drop'], start: 'keep',
          text: function (v) { return v === 'keep' ? B('Giữ lần 4', 'Keep trial 4') : B('Bỏ lần 4', 'Drop trial 4'); },
          spec: {
            change: B('giữ lại hay bỏ lần đo thứ 4 có ghi chú lỗi bấm dừng muộn', 'whether to keep or drop trial 4 with the recorded late-stop error'),
            unit: B('lựa chọn xử lí', 'handling choice'),
            range: B('giữ lần 4 hoặc bỏ lần 4', 'keep or drop trial 4'),
            keep: B('bảng 6 số đo giả sử và số lần đo đang chọn', 'the 6 simulated readings and the selected trial count'),
            rule: B('chỉ có tác dụng khi dùng đủ 6 lần; bỏ lần 4 có ghi lỗi hạ trung bình từ 0,90 s về 0,82 s', 'applies only when 6 trials are included; dropping the noted error shifts the average from 0.90 s to 0.82 s')
          }
        }
      ],
      draw: function (v) { return drawModel(v.n, v.bad); },
      alt: function (v) {
        var st = statsFor(v.n, v.bad);
        return B('Trục thời gian 0,7–1,4 giây với ' + v.n + ' lần đo' + (st.dropped4 ? ' (bỏ lần 4)' : '') + ', trung bình ' + fmtCentsVi(st.avgCents) + ' giây.',
          'Time axis 0.7–1.4 s with ' + v.n + ' trials' + (st.dropped4 ? ' (trial 4 dropped)' : '') + ', average ' + fmtCentsEn(st.avgCents) + ' s.');
      },
      readout: function (v) {
        var st = statsFor(v.n, v.bad);
        var sumVi = fmtCentsVi(st.sum), sumEn = fmtCentsEn(st.sum);
        var avgVi = fmtCentsVi(st.avgCents), avgEn = fmtCentsEn(st.avgCents);
        var line1 = B('Trung bình (' + st.count + ' lần): ' + sumVi + ' : ' + st.count + ' = ' + avgVi + ' giây (số giả sử).',
          'Average (' + st.count + (st.count === 1 ? ' trial' : ' trials') + '): ' + sumEn + ' ÷ ' + st.count + ' = ' + avgEn + ' s (simulated data).');
        var line2;
        if (v.n < 6) {
          line2 = B('Lần đo thứ 4 chưa nằm trong số lần dùng nên nút giữ/bỏ lần 4 chưa làm đổi kết quả.',
            'Trial 4 is not in the included readings yet, so keeping or dropping it does not change the result.');
        } else if (v.bad === 'keep') {
          line2 = B('Giữ lần 4 (1,30 s, đã ghi lỗi bấm muộn) làm số trung bình bị kéo lên 0,90 giây.',
            'Keeping trial 4 (1.30 s, noted late stop) pulls the average up to 0.90 s.');
        } else {
          line2 = B('Bỏ lần 4 vì lúc đo đã ghi rõ lỗi thao tác; trung bình 5 lần còn lại là 0,82 giây.',
            'Trial 4 is dropped because a handling error was recorded; the remaining 5 trials average 0.82 s.');
        }
        return [line1, line2];
      }
    },
    explain: {
      title: B('Đo nhiều lần để lấy trung bình; bỏ lần đo khi đã biết chắc mắc lỗi thao tác', 'Measure multiple times and average; drop a trial when a handling error is confirmed'),
      lines: [
        B('Một lần đo (như 0,79 giây) có thể lệch vì tay bấm đồng hồ sớm hay muộn một chút; đo nhiều lần rồi lấy trung bình cộng thì các sai lệch nhỏ ngược chiều bù cho nhau.',
          'A single trial (like 0.79 s) can be off if you press the stopwatch slightly early or late; averaging multiple trials lets small random errors cancel out.'),
        B('Lần đo thứ 4 (1,30 giây) được phép bỏ vì ngay lúc đo nhóm đã ghi lại lỗi thao tác ("bấm dừng muộn, mải nhìn bạn"), nhờ vậy trung bình 5 lần hợp lệ là 4,10 : 5 = 0,82 giây.',
          'Trial 4 (1.30 s) may be dropped because the group recorded a handling error during the trial ("stopped late, distracted"), giving 4.10 ÷ 5 = 0.82 s across the 5 valid trials.'),
        B('Nếu một số đo chỉ "khác hẳn các lần khác" mà không có ghi chép lỗi thao tác thì chưa đủ lý do để bỏ; cần đo thêm để kiểm tra xem đó là lỗi hay hiện tượng thật.',
          'A reading that merely looks different from the rest without a recorded error is not enough reason to drop it; take more trials to check.')
      ],
      limit: B('Lấy trung bình cộng chỉ giảm được sai lệch ngẫu nhiên (lúc sớm lúc muộn); nếu lần nào cũng bấm muộn như nhau (lệch cùng một phía) thì đo nhiều lần cũng không sửa được.',
        'Averaging reduces only random errors (sometimes early, sometimes late); if every trial is biased late in the same direction, repeating trials will not fix it.')
    },
    transfer: [
      {
        id: 'xp-mr-avg',
        question: B('Bốn lần đo thời gian một con lắc đi hết 1 dao động là 1,20; 1,24; 1,18; 1,22 giây (không có lỗi thao tác). Giá trị trung bình là bao nhiêu?',
          'Four trials measuring one swing of a pendulum give 1.20, 1.24, 1.18, and 1.22 s (no handling errors). What is the average?'),
        options: [
          { text: B('1,21 giây', '1.21 s') },
          { text: B('1,22 giây', '1.22 s'),
            hint: B('Con cộng cả bốn số đo rồi chia cho 4 xem kết quả có đúng 1,22 không.',
              'Add all four readings and divide by 4 to check whether you get 1.22.') },
          { text: B('1,20 giây', '1.20 s'),
            hint: B('1,20 giây mới là lần đo đầu tiên. Con hãy tính tổng cả bốn lần đo rồi chia đều cho 4.',
              '1.20 s is only the first reading. Find the sum of all four readings and divide by 4.') },
          { text: B('4,84 giây', '4.84 s'),
            hint: B('4,84 giây là tổng của cả bốn lần đo. Muốn tìm giá trị trung bình của một lần đo, con cần chia cho mấy?',
              '4.84 s is the total of all four trials. What must you divide by to find the average?') }
        ],
        correct: 0,
        proof: B('Tổng bốn lần đo là 1,20 + 1,24 + 1,18 + 1,22 = 4,84 giây. Trung bình cộng là 4,84 : 4 = 1,21 giây.',
          'The sum of the four trials is 1.20 + 1.24 + 1.18 + 1.22 = 4.84 s. The average is 4.84 ÷ 4 = 1.21 s.')
      },
      {
        id: 'xp-mr-once',
        question: B('Hùng thả quả bóng đo đúng một lần được 0,79 giây rồi ghi báo cáo: "Thời gian bóng rơi chính xác là 0,79 giây." Nhận xét nào đúng?',
          'Hung drops a ball once, times 0.79 s, and writes: "The exact fall time is 0.79 s." Which statement is right?'),
        options: [
          { text: B('Một lần đo có thể lệch do bấm đồng hồ, cần đo nhiều lần', 'One trial can be off from stopwatch timing; repeat trials are needed') },
          { text: B('Hùng làm đúng vì đồng hồ đã hiện rõ tới hai chữ số thập phân', 'Hung is right because the stopwatch displays two decimal places'),
            hint: B('Đồng hồ hiện nhiều chữ số thập phân có ngăn được việc tay bấm sớm hay muộn trong một lần đo không?',
              'Does showing two decimal places prevent pressing the stopwatch slightly early or late in one trial?') },
          { text: B('Hùng chỉ cần đổi sang đồng hồ khác rồi đo một lần là đủ', 'Hung just needs a different stopwatch and one single trial'),
            hint: B('Dù dùng đồng hồ khác, đo đúng một lần có kiểm tra được sai lệch ngẫu nhiên của thao tác bấm không?',
              'Even with another stopwatch, can a single trial catch random timing variation?') },
          { text: B('Một lần đo luôn cho kết quả nhỏ hơn thời gian rơi thật', 'A single trial always gives a value smaller than the true fall time'),
            hint: B('Tay bấm đồng hồ có thể lệch theo những chiều nào: chỉ bấm sớm hay có thể bấm muộn nữa?',
              'In which directions can stopwatch timing be off: only early, or late as well?') }
        ],
        correct: 0,
        proof: B('Một lần đo đơn lẻ luôn có thể lệch sớm hoặc muộn do phản xạ bấm đồng hồ; cần đo lặp lại nhiều lần rồi lấy trung bình cộng.',
          'A single trial can be early or late due to stopwatch reaction time; repeat trials and averaging are needed.')
      },
      {
        id: 'xp-mr-drop',
        question: B('Khi nào được bỏ một lần đo khỏi phép tính trung bình?',
          'When is it valid to drop a trial from the average?'),
        options: [
          { text: B('Khi lúc đo đã ghi lại lỗi thao tác', 'When a handling error was recorded during the trial') },
          { text: B('Khi số đo đó lớn nhất trong bảng', 'When that reading is the largest in the table'),
            hint: B('Trong mọi bảng số đo nhiều lần đều có một số lớn nhất. Nếu lần đo đó không mắc lỗi thì có được bỏ không?',
              'Every multi-trial table has a largest value. Should it be dropped if no error occurred?') },
          { text: B('Khi số đo đó làm trung bình khác dự đoán', 'When that reading makes the average differ from the prediction'),
            hint: B('Mục đích của thí nghiệm là kiểm tra dự đoán bằng số liệu thật hay sửa số liệu cho khớp dự đoán?',
              'Is an experiment meant to test a prediction with real data, or to trim data until it matches?') },
          { text: B('Khi số đo đó khác hẳn các lần còn lại', 'When that reading looks very different from the rest'),
            hint: B('Con đã biết vì sao lần đo đó khác các lần còn lại chưa?',
              'Do you know yet why that reading differs from the others?') }
        ],
        correct: 0,
        proof: B('Được bỏ một lần đo khi đã biết chắc nó mắc lỗi thao tác (như lúc đo đã ghi lại việc bấm muộn, bóng chạm lan can); số chỉ khác lạ mà chưa rõ nguyên nhân thì phải đo lại để kiểm tra, không tự bỏ.',
          'You may drop a trial when a handling error is confirmed (such as a late stop or rail hit recorded during measurement); an unusual reading with no known cause must be re-measured to check rather than dropped.')
      }
    ],
    done: B('Đo nhiều lần rồi lấy trung bình cộng giúp giảm sai lệch ngẫu nhiên; được bỏ một lần đo khi đã biết chắc nó mắc lỗi thao tác (như lúc đo đã ghi lại); số chỉ khác lạ mà chưa rõ nguyên nhân thì phải đo lại để kiểm tra, không tự bỏ.',
      'Measuring multiple times and averaging reduces random error; you may drop a trial when a handling error is confirmed (such as one recorded during measurement), while an unusual reading with no known cause must be re-measured to check rather than dropped.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
