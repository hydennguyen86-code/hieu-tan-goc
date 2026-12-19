/* Phòng thử · Toán 7 · m7-mean-typical · bài m7-data-problems · kỹ năng dp-check (Lô VD-11).
 * Does the mean tell us what most people in a group look like?
 * Simulated data ("số giả sử"): 5 students read [2, 3, 3, 4, 3] hours/week (sum = 15); 6th student An reads x hours.
 * Control: x in [3, 6, 9, 15, 21, 27] (6 combos). Mean = (15 + x) / 6:
 *   x =  3 -> sum 18, mean 3   (less: 1, equal: 4, more: 1)
 *   x =  6 -> sum 21, mean 3.5 (less: 4, equal: 0, more: 2) — nobody reads 3.5 h
 *   x =  9 -> sum 24, mean 4   (less: 4, equal: 1, more: 1)
 *   x = 15 -> sum 30, mean 5   (less: 5, equal: 0, more: 1)
 *   x = 21 -> sum 36, mean 6   (less: 5, equal: 0, more: 1)
 *   x = 27 -> sum 42, mean 7   (less: 5, equal: 0, more: 1)
 * Note: Do NOT use the term "trung vị" (not yet taught in Grade 7 KNTT).
 * Difference from VD-2/labs/p7-measure-repeat.js: p7-measure-repeat drops a recorded measurement error;
 * here An's 27 h is a real, valid value, so dropping it is wrong — report the mean together with the table/chart.
 * SVG: shared vertical axis 0..28 giờ (6 px per hour), proportional bars, An's bar highlighted, dashed mean line never crosses text (luật 29), font-size >= 22.
 * Hints never write out the calculation to the answer (luật 19).
 * Question ids xp-mt-* are new and appear in no lesson.
 * Nguồn tham khảo: REPO-GOC commit 8f71218 (lessons/m7-data-problems/lesson.js), SGK Toán 7 Kết nối tri thức tập 1 (Chương V: Thu thập và biểu diễn dữ liệu — chưa đối chiếu số trang cụ thể), Khan Academy (bài "Impact on median and mean when removing lowest value" / ảnh hưởng của giá trị khác hẳn lên số trung bình, chỉ lấy ý về độ nhạy của số trung bình, đọc đối chiếu ngày 19/12/2026); không dùng thuật ngữ trung vị; lời, số giả sử, câu hỏi và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569', AXIS = '#334155';
  var BLUE = '#0284c7', ORANGE = '#ea580c', RED = '#b91c1c', GREEN = '#15803d';

  var FIXED = [2, 3, 3, 4, 3]; // sum = 15
  var NAMES = ['B1', 'B2', 'B3', 'B4', 'B5', 'An'];
  var Y_TOP = 86;   // 28 giờ
  var Y_BASE = 254; // 0 giờ -> span = 168 px -> 6 px per hour
  var PX_PER_H = 6;
  var X_AXIS = 58;
  var BAR_XS = [76, 128, 180, 232, 284, 336];
  var BAR_W = 34;

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function statsFor(x) {
    var vals = FIXED.concat([x]);
    var sum = 15 + x;
    var mean = sum / 6;
    var less = 0, eq = 0, more = 0;
    for (var i = 0; i < vals.length; i++) {
      if (vals[i] < mean) less++;
      else if (vals[i] === mean) eq++;
      else more++;
    }
    return { vals: vals, sum: sum, mean: mean, less: less, eq: eq, more: more };
  }

  function fmtMeanVi(m) {
    return Number.isInteger(m) ? String(m) : String(m).replace('.', ',');
  }

  function fmtMeanEn(m) {
    return Number.isInteger(m) ? String(m) : String(m);
  }

  function drawAxis() {
    var s = '';
    // Vertical axis (0..28 giờ) and horizontal baseline
    s += '<line x1="' + X_AXIS + '" y1="' + Y_TOP + '" x2="' + X_AXIS + '" y2="' + Y_BASE + '" stroke="' + AXIS + '" stroke-width="2.5"/>';
    s += '<line x1="' + X_AXIS + '" y1="' + Y_BASE + '" x2="380" y2="' + Y_BASE + '" stroke="' + AXIS + '" stroke-width="2.5"/>';
    // Ticks every 7 hours (0, 7, 14, 21, 28); numeric labels at 0, 14, 28 (84 px apart -> zero overlap)
    var ticks = [0, 7, 14, 21, 28];
    for (var i = 0; i < ticks.length; i++) {
      var val = ticks[i];
      var y = Y_BASE - val * PX_PER_H;
      var major = (val === 0 || val === 14 || val === 28);
      s += '<line x1="' + (X_AXIS - (major ? 7 : 4)) + '" y1="' + y + '" x2="' + X_AXIS + '" y2="' + y + '" stroke="' + AXIS + '" stroke-width="' + (major ? 2.2 : 1.6) + '"/>';
      if (major) {
        s += '<text x="' + (X_AXIS - 11) + '" y="' + (y + 7) + '" text-anchor="end" font-size="22" font-weight="700" fill="' + MUTED + '">' + val + '</text>';
      }
    }
    return s;
  }

  function drawBase() {
    var s = '<rect width="400" height="422" rx="14" fill="#f8fafc"/>';
    s += T(200, 26, 'Số giờ đọc sách trong tuần (giờ)', 'Weekly reading hours (hours)', { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    s += drawAxis();

    // 5 known bars + 1 dashed "?" bar for An (does NOT reveal x = 27 mean)
    for (var i = 0; i < 5; i++) {
      var val = FIXED[i];
      var h = val * PX_PER_H;
      var y = Y_BASE - h;
      s += '<rect data-bar-idx="' + i + '" data-val="' + val + '" x="' + BAR_XS[i] + '" y="' + y + '" width="' + BAR_W + '" height="' + h + '" rx="4" fill="' + BLUE + '"/>';
      s += '<text x="' + (BAR_XS[i] + BAR_W / 2) + '" y="282" text-anchor="middle" font-size="22" font-weight="700" fill="' + INK + '">' + NAMES[i] + '</text>';
      s += '<text x="' + (BAR_XS[i] + BAR_W / 2) + '" y="310" text-anchor="middle" font-size="22" font-weight="700" fill="' + BLUE + '">' + val + '</text>';
    }
    // An's unknown bar placeholder
    s += '<rect x="' + BAR_XS[5] + '" y="146" width="' + BAR_W + '" height="108" rx="4" fill="#ffedd5" stroke="' + ORANGE + '" stroke-width="2.4" stroke-dasharray="6 4"/>';
    s += '<text x="' + (BAR_XS[5] + BAR_W / 2) + '" y="208" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">x?</text>';
    s += '<text x="' + (BAR_XS[5] + BAR_W / 2) + '" y="282" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">An</text>';
    s += '<text x="' + (BAR_XS[5] + BAR_W / 2) + '" y="310" text-anchor="middle" font-size="22" font-weight="800" fill="' + ORANGE + '">x</text>';

    s += '<rect x="14" y="330" width="372" height="80" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(200, 356, 'Tổ trưởng chỉ báo trung bình', 'Leader reports only the mean', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    return svg(400, 422, s);
  }

  function drawModel(x) {
    var st = statsFor(x);
    var meanVi = fmtMeanVi(st.mean);
    var meanEn = fmtMeanEn(st.mean);
    var yMean = Math.round((Y_BASE - st.mean * PX_PER_H) * 10) / 10;
    var anColor = x >= 15 ? RED : ORANGE;

    var s = '<rect width="400" height="456" rx="14" fill="#f8fafc"/>';
    s += T(200, 26, 'Số giờ đọc sách (giờ, giả sử)', 'Reading time (hours, simulated)', { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    s += drawAxis();

    // 6 proportional bars
    for (var i = 0; i < 6; i++) {
      var val = st.vals[i];
      var h = val * PX_PER_H;
      var y = Y_BASE - h;
      var fill = i === 5 ? anColor : BLUE;
      s += '<rect data-bar-idx="' + i + '" data-val="' + val + '" x="' + BAR_XS[i] + '" y="' + y + '" width="' + BAR_W + '" height="' + h + '" rx="4" fill="' + fill + '"/>';
      s += '<text x="' + (BAR_XS[i] + BAR_W / 2) + '" y="282" text-anchor="middle" font-size="22" font-weight="' + (i === 5 ? '800' : '700') + '" fill="' + (i === 5 ? anColor : INK) + '">' + NAMES[i] + '</text>';
      s += '<text x="' + (BAR_XS[i] + BAR_W / 2) + '" y="310" text-anchor="middle" font-size="22" font-weight="700" fill="' + fill + '">' + val + '</text>';
    }

    // Dashed horizontal mean line strictly inside plot area (never crosses any text, luật 29)
    s += '<line data-mean-line="1" data-mean="' + st.mean + '" x1="' + X_AXIS + '" y1="' + yMean + '" x2="380" y2="' + yMean + '" stroke="' + GREEN + '" stroke-width="3.2" stroke-dasharray="7 4"/>';

    // Bottom summary card
    s += '<rect x="14" y="330" width="372" height="114" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(200, 356, 'TB: ' + meanVi + ' giờ · Tổng: ' + st.sum + ' giờ',
      'Mean: ' + meanEn + ' h · Total: ' + st.sum + ' h',
      { size: 22, weight: 800, fill: GREEN, anchor: 'middle' });
    s += T(200, 410, 'Ít hơn TB: ' + st.less + ' · Bằng: ' + st.eq + ' · Hơn: ' + st.more,
      'Below: ' + st.less + ' · Equal: ' + st.eq + ' · Above: ' + st.more,
      { size: 22, weight: 700, fill: INK, anchor: 'middle' });

    return svg(400, 456, s);
  }

  KL.labs.define({
    id: 'm7-mean-typical',
    lesson: 'm7-data-problems',
    skill: 'dp-check',
    minutes: [1, 3, 2],
    use: B('Thay đổi số giờ đọc sách của An trong nhóm 6 bạn để thấy một số khác hẳn kéo số trung bình lên thế nào và số trung bình có đại diện cho phần lớn nhóm không.',
      'Change An’s reading hours in a group of 6 students to see how one unusual value pulls the mean up and whether the mean reflects most of the group.'),
    hero: {
      tag: B('Số trung bình và phần lớn nhóm', 'Mean vs. most of the group'),
      question: B('Trung bình nhóm đọc sách 7 giờ mỗi tuần, vậy phần lớn các bạn đọc khoảng 7 giờ?',
        'The group averages 7 hours of reading per week—do most students read about 7 hours?'),
      lead: B('Đổi số giờ đọc sách của An (số giả sử) rồi so đường trung bình với 6 cột của cả nhóm trên cùng một trục.',
        'Change An’s simulated reading hours and compare the mean line to all 6 bars on one shared axis.')
    },
    base: {
      text: B('Nhóm 6 bạn ghi số giờ đọc sách trong một tuần (số giả sử). Năm bạn đọc 2, 3, 3, 4, 3 giờ; bạn thứ sáu, An, đọc x giờ. Tổ trưởng chỉ báo cáo số trung bình.',
        'A group of 6 students records weekly reading hours (simulated). Five students read 2, 3, 3, 4, and 3 hours; the sixth student, An, reads x hours. The group leader reports only the mean.'),
      draw: drawBase,
      alt: B('Biểu đồ cột trục đứng 0 đến 28 giờ với 5 cột 2, 3, 3, 4, 3 giờ và cột thứ sáu của An ghi x chưa biết.',
        'Bar chart on a 0 to 28 hour vertical axis showing 5 bars (2, 3, 3, 4, 3 hours) and an unknown bar x for An.')
    },
    predict: {
      question: B('Nếu An đọc 27 giờ, có bao nhiêu bạn đọc ít hơn số trung bình?',
        'If An reads 27 hours, how many students read less than the mean?'),
      options: [
        B('Có 5 bạn ít hơn', 'Five students below'),
        B('Khoảng một nửa nhóm', 'About half the group'),
        B('Không có bạn nào', 'No students below')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi số giờ đọc sách của An (x)', 'Change An’s reading hours (x)'),
      keep: B('Giữ nguyên số giờ đọc sách giả sử của 5 bạn đầu là 2, 3, 3, 4, 3 giờ (tổng 15 giờ) và cùng trục đứng chia đều từ 0 đến 28 giờ.',
        'Keep the first 5 students’ simulated hours fixed at 2, 3, 3, 4, 3 (sum 15) and the shared 0 to 28 hour axis.'),
      controls: [
        {
          id: 'x', kind: 'choice',
          label: B('Số giờ An đọc (x)', 'An’s reading hours (x)'),
          values: [3, 6, 9, 15, 21, 27], start: 27,
          text: function (val) { return B(val + ' giờ', val + ' hours'); },
          spec: {
            change: B('số giờ đọc sách trong tuần của bạn thứ sáu (An)', 'weekly reading hours of the sixth student (An)'),
            unit: B('giờ', 'hours'),
            range: B('3, 6, 9, 15, 21 hoặc 27 giờ', '3, 6, 9, 15, 21, or 27 hours'),
            keep: B('5 số liệu 2, 3, 3, 4, 3 giờ của 5 bạn còn lại và trục đứng 0–28 giờ', 'the other 5 readings (2, 3, 3, 4, 3 hours) and the 0–28 hour axis'),
            rule: B('khi x tăng thêm 6 giờ thì số trung bình tăng thêm 1 giờ; trong nhóm chỉ có một số lớn hẳn lên như bảng này, số trung bình chỉ gần với phần lớn các bạn khi không có số nào khác hẳn các số còn lại',
              'each 6-hour rise in x raises the mean by 1 hour; in a group with one high value like this table, the mean stays close to most students only when no single value stands far apart from the rest')
          }
        }
      ],
      draw: function (v) { return drawModel(v.x); },
      alt: function (v) {
        var st = statsFor(v.x);
        return B('Biểu đồ 6 cột số giờ đọc sách 2, 3, 3, 4, 3 và An ' + v.x + ' giờ trên trục 0–28 giờ; đường trung bình ở mức ' + fmtMeanVi(st.mean) + ' giờ.',
          'Bar chart of 6 reading times (2, 3, 3, 4, 3, and An ' + v.x + ' hours) on a 0–28 hour axis with a dashed mean line at ' + fmtMeanEn(st.mean) + ' hours.');
      },
      readout: function (v) {
        var st = statsFor(v.x);
        var meanVi = fmtMeanVi(st.mean);
        var meanEn = fmtMeanEn(st.mean);
        var line1 = B('An đọc x = ' + v.x + ' giờ (số giả sử): tổng ' + st.sum + ' giờ, trung bình ' + st.sum + ' : 6 = ' + meanVi + ' giờ. Có ' + st.less + ' bạn ít hơn, ' + st.eq + ' bạn bằng và ' + st.more + ' bạn nhiều hơn trung bình.',
          'An reads x = ' + v.x + ' hours (simulated): total ' + st.sum + ' hours, mean ' + st.sum + ' ÷ 6 = ' + meanEn + ' hours. ' + st.less + ' below, ' + st.eq + ' equal to, and ' + st.more + ' above the mean.');

        var line2;
        if (v.x === 3) {
          line2 = B('Cả 6 số đều quanh mức 2 đến 4 giờ, không có số nào khác hẳn nên trung bình 3 giờ phản ánh khá sát phần lớn các bạn (4 bạn đọc đúng 3 giờ).',
            'All 6 values sit between 2 and 4 hours with no unusual value, so the 3-hour mean closely reflects most students (4 students read exactly 3 hours).');
        } else if (v.x === 6) {
          line2 = B('Ca x = 6 cho trung bình 3,5 giờ và không bạn nào đọc đúng 3,5 giờ; số trung bình không nhất thiết là số của ai trong nhóm.',
            'At x = 6, the mean is 3.5 hours and no student reads exactly 3.5 hours; the mean does not have to match any individual in the group.');
        } else if (v.x === 9) {
          line2 = B('Số 9 cao hơn hẳn nhóm 2–4 giờ nên đẩy trung bình lên 4 giờ; đã có 4 trong 6 bạn đọc ít hơn trung bình và chỉ 1 bạn đọc đúng 4 giờ.',
            '9 hours sits well above the 2–4 hour cluster and pulls the mean to 4 hours; 4 of 6 students are already below the mean and only 1 equals 4 hours.');
        } else if (v.x === 15) {
          line2 = B('Số 15 kéo trung bình lên 5 giờ, cao hơn cả 5 bạn đầu (2 đến 4 giờ); có tới 5 trong 6 bạn đọc ít hơn trung bình.',
            '15 hours pulls the mean up to 5 hours, higher than all 5 other students (2 to 4 hours); 5 of 6 students read less than the mean.');
        } else if (v.x === 21) {
          line2 = B('Số 21 kéo trung bình lên 6 giờ; 5 trong 6 bạn đọc không quá 4 giờ, nên chỉ nhìn số 6 giờ dễ tưởng phần lớn nhóm đọc nhiều hơn thực tế.',
            '21 hours pulls the mean up to 6 hours; 5 of 6 students read at most 4 hours, so reporting only 6 hours makes most students look like heavier readers.');
        } else {
          line2 = B('Trung bình 7 giờ nhưng 5 trong 6 bạn đọc không quá 4 giờ; số 27 kéo trung bình lên.',
            'The mean is 7 hours, yet 5 of 6 students read at most 4 hours; the 27 pulls the mean up.');
        }
        return [line1, line2];
      }
    },
    explain: {
      title: B('Một số khác hẳn có thể kéo số trung bình xa phần lớn nhóm', 'One unusual value can pull the mean far from most of the group'),
      lines: [
        B('Số trung bình cộng bằng tổng chia cho số bạn, nên một số lớn hẳn làm tổng tăng nhiều và kéo trung bình lên. Với nhóm như bảng này, trung bình chỉ gần với phần lớn các bạn khi không có số nào khác hẳn các số còn lại.',
          'The mean is the total divided by the number of members, so one much larger value raises the total a lot and pulls the mean up. For a group like this table, the mean stays near most members only when no value stands far apart from the rest.'),
        B('Không có số khác hẳn cũng mới là điều kiện cần, chưa đủ để trung bình trùng với số của một bạn cụ thể: ở ca x = 6, trung bình là 3,5 giờ nhưng không bạn nào đọc đúng 3,5 giờ.',
          'Having no extreme value is still not enough for the mean to equal any student’s reading: at x = 6, the mean is 3.5 hours yet nobody reads 3.5 hours.'),
        B('Ngoài đời: khi nghe "thu nhập bình quân của xóm" có một nhà rất giàu, "điểm trung bình của lớp" hay "trung bình mỗi bạn tiêu … nghìn đồng", hãy hỏi thêm dữ liệu gồm những số nào và có số nào khác hẳn không.',
          'In real life: when hearing an area’s average income with one very wealthy household, a class average, or average student spending, ask what the individual numbers are and whether any stand far apart.')
      ],
      limit: B('Số liệu trong bài là số giả sử. Nếu An thật sự đọc 27 giờ thì bỏ số 27 đi là không đúng, vì đó là số liệu thật chứ không phải lỗi đo. Cách báo cáo trung thực là nêu số trung bình kèm bảng số liệu hoặc biểu đồ của cả nhóm.',
        'The data here are simulated. If An truly read 27 hours, dropping 27 is wrong because it is a real measurement, not a recording error. The honest approach is to report the mean together with the table or chart.')
    },
    transfer: [
      {
        id: 'xp-mt-calc',
        question: B('Năm bạn tiết kiệm được 10, 10, 10, 10 và 60 nghìn đồng (số giả sử). Số trung bình là bao nhiêu, và có mấy bạn ít hơn số trung bình?',
          'Five students save 10, 10, 10, 10, and 60 thousand VND (simulated). What is the mean, and how many students saved less than the mean?'),
        options: [
          { text: B('20 nghìn đồng; 4 bạn', '20 thousand VND; 4 students') },
          { text: B('10 nghìn đồng; 0 bạn', '10 thousand VND; 0 students'),
            hint: B('10 nghìn đồng là số tiền lặp lại nhiều nhất, chưa phải số trung bình cộng của cả 5 bạn. Con cộng cả 5 số rồi chia cho 5.',
              '10 thousand is the most common value, not the mean of all 5 students. Add all 5 values and divide by 5.') },
          { text: B('20 nghìn đồng; 1 bạn', '20 thousand VND; 1 student'),
            hint: B('Con so từng số 10, 10, 10, 10 và 60 với số trung bình rồi đếm xem có mấy bạn nhỏ hơn số trung bình.',
              'Compare each of 10, 10, 10, 10, and 60 to the mean and count how many are below it.') },
          { text: B('60 nghìn đồng; 4 bạn', '60 thousand VND; 4 students'),
            hint: B('60 nghìn đồng là số lớn nhất của một bạn, không phải trung bình cộng của cả 5 bạn.',
              '60 thousand is one student’s largest amount, not the average of all 5 students.') }
        ],
        correct: 0,
        proof: B('Tổng tiền của 5 bạn là 10 + 10 + 10 + 10 + 60 = 100 nghìn đồng. Số trung bình là 100 : 5 = 20 nghìn đồng. Có 4 bạn (cùng 10 nghìn đồng) ít hơn 20 nghìn đồng.',
          'Total savings: 10 + 10 + 10 + 10 + 60 = 100 thousand VND. Mean: 100 ÷ 5 = 20 thousand VND. Four students (10 thousand each) are below 20 thousand.')
      },
      {
        id: 'xp-mt-error',
        question: B('Một báo cáo viết: "Trung bình mỗi nhà trong xóm có 2 xe đạp, nên hầu hết các nhà đều có 2 xe đạp." Nhận xét nào đúng?',
          'A report states: "On average each household in the lane owns 2 bicycles, so most households own 2 bicycles." Which comment is right?'),
        options: [
          { text: B('Sai; chỉ biết trung bình thì chưa biết phần lớn các nhà có bao nhiêu xe, cần xem số liệu từng nhà',
            'Wrong; knowing only the mean does not tell us what most households have—we need individual data') },
          { text: B('Đúng; trung bình bằng 2 thì chắc chắn hầu hết các nhà đều có đúng 2 xe đạp',
            'Right; a mean of 2 guarantees most households have exactly 2 bicycles'),
            hint: B('Hãy thử nghĩ một xóm có nhiều nhà 0 hoặc 1 xe đạp và một nhà có rất nhiều xe đạp: trung bình có thể vẫn bằng 2 không?',
              'Picture a lane where many homes have 0 or 1 bike and one home has many bikes: could the mean still be 2?') },
          { text: B('Đúng; trung bình bằng 2 nghĩa là nhà nào trong xóm cũng có ít nhất 2 xe đạp',
            'Right; a mean of 2 means every household has at least 2 bicycles'),
            hint: B('Trong bảng đọc sách khi trung bình là 7 giờ, có phải bạn nào cũng đọc ít nhất 7 giờ không?',
              'In the reading table when the mean was 7 hours, did every student read at least 7 hours?') },
          { text: B('Sai; trung bình 2 xe đạp nghĩa là không nhà nào trong xóm có đúng 2 xe đạp',
            'Wrong; a mean of 2 means no household owns exactly 2 bicycles'),
            hint: B('Trung bình có thể trùng với số của nhiều nhà (như khi mọi nhà đều có 2 xe) hoặc không trùng nhà nào; chỉ biết trung bình thì kết luận được không?',
              'The mean might match many homes (if all have 2) or none; can you know from the mean alone?') }
        ],
        correct: 0,
        proof: B('Chỉ có một con số trung bình không cho biết các số liệu phân bố ra sao (có thể nhiều nhà ít xe và một nhà rất nhiều xe), nên cần xem thêm bảng số liệu hoặc biểu đồ từng nhà.',
          'A single mean does not show how values are spread (many homes could have few bikes and one could have many), so we need the individual household data.')
      },
      {
        id: 'xp-mt-report',
        question: B('Muốn báo cáo trung thực việc đọc sách của nhóm 6 bạn (khi An thật sự đọc 27 giờ), tổ trưởng nên làm gì?',
          'To report the 6-student group’s reading honestly (when An genuinely read 27 hours), what should the leader do?'),
        options: [
          { text: B('Nêu trung bình kèm bảng hoặc biểu đồ số giờ từng bạn, và chỉ ra số khác hẳn',
            'Report the mean with a table or chart of each student’s hours, noting the unusual value') },
          { text: B('Chỉ nêu một con số trung bình là đủ',
            'State only the single mean number'),
            hint: B('Nếu chỉ nghe "trung bình 7 giờ", người nghe có biết 5 trong 6 bạn chỉ đọc từ 2 đến 4 giờ không?',
              'If listeners only hear "mean 7 hours," will they know 5 of 6 students read only 2 to 4 hours?') },
          { text: B('Bỏ số của An đi cho trung bình đẹp hơn',
            'Drop An’s number to make the mean look nicer'),
            hint: B('Số 27 giờ là lỗi đo hay là số giờ An thật sự đã đọc? Bỏ một số liệu thật có trung thực không?',
              'Is 27 hours a measurement mistake or An’s real reading? Is dropping real data honest?') },
          { text: B('Chỉ nêu số giờ lớn nhất của nhóm',
            'Report only the largest number in the group'),
            hint: B('Chỉ nêu 27 giờ có phản ánh đúng việc đọc sách của 5 bạn còn lại không?',
              'Does reporting only 27 hours reflect the reading of the other 5 students?') }
        ],
        correct: 0,
        proof: B('Số 27 giờ là số liệu thật của An nên không được tự ý bỏ; cách báo cáo trung thực là nêu trung bình kèm bảng hoặc biểu đồ từng bạn và chỉ rõ số khác hẳn.',
          '27 hours is An’s real value and must not be dropped; honest reporting gives the mean alongside the full table or chart and points out the unusual value.')
      }
    ],
    done: B('Số trung bình cộng dễ bị một số khác hẳn kéo lệch, và không nhất thiết là số của ai trong nhóm (như ca x = 6 cho trung bình 3,5 giờ). Khi đọc báo cáo chỉ có trung bình, hãy hỏi thêm bảng số liệu hoặc biểu đồ; và không tự ý bỏ số liệu thật khác hẳn.',
      'The mean is easily pulled by one unusual value and need not match anyone in the group (like x = 6 giving 3.5 hours). Ask for the table or chart alongside any reported mean, and do not drop genuine unusual values.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
