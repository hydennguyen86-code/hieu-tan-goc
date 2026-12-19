/* Phòng thử · Toán 7 · m7-chart-axis · bài m7-data-problems · kỹ năng dp-check (Lô VD-2, sửa VD-2-SUA).
 * Truncated vertical axis on a bar chart: Shop A fixed at 48 cartons; Shop B in [48, 52, 60]; axis start in [0, 20, 40, 46] -> 12 combos.
 * Bar height is strictly proportional to (value - start). Axis break (data-axis-break="1") drawn whenever start > 0.
 * Countable axis ticks (luật 36): start=46 step 1 (labels 46,48,...,60), start=40 step 2 (labels 40,44,48,52,56,60), start=20 step 5 (labels 20,30,...,60), start=0 step 10 (labels 0,10,...,60).
 * Grid lines split around bar-top value labels so no line crosses text (luật 29).
 * Exact visual ratios B:A = (b - start) : (48 - start); true ratios = b : 48 (no "= ≈").
 * When b = 48, bars are always equal (ratio 1): cutting the axis exaggerates a difference, never creates one.
 * Question ids xp-ca-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Toán 7 Kết nối tri thức (Chương V Thu thập và biểu diễn dữ liệu), REPO-GOC commit 8f71218 (lessons/m7-data-problems/lesson.js); lời, số và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569', GRID = '#e2e8f0', AXIS = '#334155';
  var COL_A = '#2563eb', COL_B = '#ea580c', WARN = '#b91c1c', OK = '#15803d';
  var A_VAL = 48, MAX_VAL = 60;
  var X_AXIS = 78, Y_BOT = 246, Y_TOP = 78, SPAN_Y = Y_BOT - Y_TOP; // 168 px

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function round2(x) { return Math.round(x * 100) / 100; }

  function fmtRatio(num, den, decSep) {
    if (num === den) return '1';
    var q = num / den;
    var r2 = round2(q);
    var exact = Math.abs(num - r2 * den) < 1e-9;
    var str = exact ? String(r2) : r2.toFixed(2);
    if (decSep === ',') str = str.replace('.', ',');
    return exact ? str : '≈ ' + str;
  }

  function fmtEqRatio(num, den, decSep) {
    var r = fmtRatio(num, den, decSep);
    return r.indexOf('≈') === 0 ? r : '= ' + r;
  }

  function barHeight(val, start) {
    return round2((val - start) * SPAN_Y / (MAX_VAL - start));
  }

  function tickSpecFor(start) {
    if (start === 0) return { step: 10, majorStep: 10 };
    if (start === 20) return { step: 5, majorStep: 10 };
    if (start === 40) return { step: 2, majorStep: 4 };
    return { step: 1, majorStep: 2 };
  }

  function drawChart(start, bVal) {
    var hA = barHeight(A_VAL, start);
    var hB = barHeight(bVal, start);
    var yA = round2(Y_BOT - hA);
    var yB = round2(Y_BOT - hB);
    var visVi = fmtRatio(bVal - start, A_VAL - start, ',');
    var visEn = fmtRatio(bVal - start, A_VAL - start, '.');
    var isExag = (bVal > A_VAL) && (start > 0);

    var headVi = 'Trục từ ' + start + ' · B trông gấp ' + visVi + ' lần A';
    var headEn = 'Axis from ' + start + ' · Bar B looks ' + visEn + 'x A';
    if (bVal === A_VAL) {
      headVi = 'Trục từ ' + start + ' · Hai cột bằng nhau';
      headEn = 'Axis from ' + start + ' · Both bars equal';
    }
    var s = T(200, 22, headVi, headEn, { size: 18, weight: 700, fill: isExag ? WARN : OK, anchor: 'middle' });

    var xA = 142, xB = 258, bw = 64;
    var spec = tickSpecFor(start);

    // Countable y-axis ticks and segmented grid lines (never cross bar-top value labels per luật 29)
    s += '<g data-ticks="1" data-tick-step="' + spec.step + '">';
    for (var tv = start; tv <= MAX_VAL; tv += spec.step) {
      var ty = round2(Y_BOT - barHeight(tv, start));
      var isMajor = ((tv - start) % spec.majorStep === 0);
      if (isMajor && tv > start) {
        var hitA = (ty >= yA - 28 && ty <= yA - 1);
        var hitB = (ty >= yB - 28 && ty <= yB - 1);
        if (!hitA && !hitB) {
          s += '<line x1="' + X_AXIS + '" y1="' + ty + '" x2="366" y2="' + ty + '" stroke="' + GRID + '" stroke-width="1.2"/>';
        } else {
          var segs = [[X_AXIS, 366]];
          if (hitA) {
            segs = [[X_AXIS, xA + 6], [xA + bw - 6, 366]];
          }
          if (hitB) {
            var nextSegs = [];
            for (var si = 0; si < segs.length; si++) {
              var p0 = segs[si][0], p1 = segs[si][1];
              var b0 = xB + 6, b1 = xB + bw - 6;
              if (p1 <= b0 || p0 >= b1) { nextSegs.push([p0, p1]); }
              else {
                if (p0 < b0) nextSegs.push([p0, b0]);
                if (p1 > b1) nextSegs.push([b1, p1]);
              }
            }
            segs = nextSegs;
          }
          for (var sj = 0; sj < segs.length; sj++) {
            s += '<line x1="' + segs[sj][0] + '" y1="' + ty + '" x2="' + segs[sj][1] + '" y2="' + ty + '" stroke="' + GRID + '" stroke-width="1.2"/>';
          }
        }
      }
      var tLen = isMajor ? 7 : 4;
      s += '<line data-tick="' + tv + '" x1="' + (X_AXIS - tLen) + '" y1="' + ty + '" x2="' + X_AXIS + '" y2="' + ty + '" stroke="' + AXIS + '" stroke-width="' + (isMajor ? '2' : '1.5') + '"/>';
      if (isMajor) {
        s += '<text x="' + (X_AXIS - 10) + '" y="' + (ty + 6) + '" font-size="18" font-weight="700" fill="' + (tv === start && start > 0 ? WARN : MUTED) + '" text-anchor="end">' + tv + '</text>';
      }
    }
    s += '</g>';

    // Vertical & horizontal axes
    s += '<line x1="' + X_AXIS + '" y1="' + (Y_TOP - 10) + '" x2="' + X_AXIS + '" y2="' + Y_BOT + '" stroke="' + AXIS + '" stroke-width="2.5"/>';
    s += '<line x1="' + X_AXIS + '" y1="' + Y_BOT + '" x2="368" y2="' + Y_BOT + '" stroke="' + AXIS + '" stroke-width="2.5"/>';

    // Axis break mark below Y_BOT when start > 0
    if (start > 0) {
      s += '<g data-axis-break="1">';
      s += '<line x1="' + X_AXIS + '" y1="' + Y_BOT + '" x2="' + X_AXIS + '" y2="' + (Y_BOT + 22) + '" stroke="' + WARN + '" stroke-width="2.2" stroke-dasharray="3 3"/>';
      s += '<line x1="' + (X_AXIS - 8) + '" y1="' + (Y_BOT + 10) + '" x2="' + (X_AXIS + 8) + '" y2="' + (Y_BOT + 4) + '" stroke="' + WARN + '" stroke-width="2.5"/>';
      s += '<line x1="' + (X_AXIS - 8) + '" y1="' + (Y_BOT + 18) + '" x2="' + (X_AXIS + 8) + '" y2="' + (Y_BOT + 12) + '" stroke="' + WARN + '" stroke-width="2.5"/>';
      s += '</g>';
    }

    // Bars (width 64)
    s += '<rect data-bar="a" data-value="' + A_VAL + '" data-start="' + start + '" x="' + xA + '" y="' + yA + '" width="' + bw + '" height="' + hA + '" rx="4" fill="' + COL_A + '"/>';
    s += '<rect data-bar="b" data-value="' + bVal + '" data-start="' + start + '" x="' + xB + '" y="' + yB + '" width="' + bw + '" height="' + hB + '" rx="4" fill="' + COL_B + '"/>';

    // Real values on top of each bar
    s += '<text x="' + (xA + bw / 2) + '" y="' + (yA - 8) + '" font-size="18" font-weight="700" fill="' + COL_A + '" text-anchor="middle">' + A_VAL + '</text>';
    s += '<text x="' + (xB + bw / 2) + '" y="' + (yB - 8) + '" font-size="18" font-weight="700" fill="' + COL_B + '" text-anchor="middle">' + bVal + '</text>';

    // Category labels below axis
    s += T(xA + bw / 2, 274, 'Cửa hàng A', 'Shop A', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
    s += T(xB + bw / 2, 274, 'Cửa hàng B', 'Shop B', { size: 18, weight: 700, fill: INK, anchor: 'middle' });

    return svg(400, 318, s);
  }

  KL.labs.define({
    id: 'm7-chart-axis',
    lesson: 'm7-data-problems',
    skill: 'dp-check',
    minutes: [1, 3, 2],
    use: B('Đổi mốc bắt đầu của trục đứng và số hộp của cửa hàng B để thấy cắt trục phóng đại chênh lệch nhưng không làm sai số liệu và không tạo ra chênh lệch khi hai số bằng nhau.',
      'Change the vertical axis baseline and shop B’s sales to see how truncating the axis exaggerates gaps without falsifying numbers or creating a gap when values are equal.'),
    hero: {
      tag: B('Biểu đồ gây hiểu lầm', 'Misleading charts'),
      question: B('Quảng cáo nói cửa hàng B bán gấp 3 lần cửa hàng A. Có thật không?',
        'An advert claims shop B sold 3 times as much as shop A. Is that true?'),
      lead: B('Đổi mốc bắt đầu trục đứng và số hộp của B để so chiều cao cột nhìn bằng mắt với số liệu thật.',
        'Change where the vertical axis starts and shop B’s sales to compare visual bar height with real values.')
    },
    base: {
      text: B('Tuần qua cửa hàng A bán 48 hộp sữa, cửa hàng B bán 52 hộp. Tờ quảng cáo của B vẽ biểu đồ cột có trục đứng bắt đầu từ 46, nên cột B (cao 52 − 46 = 6 vạch) trông cao gấp 3 cột A (48 − 46 = 2 vạch).',
        'Last week shop A sold 48 cartons of milk and shop B sold 52 cartons. Shop B’s advert draws a bar chart with its vertical axis starting at 46, so bar B (52 − 46 = 6 ticks) looks 3 times as tall as bar A (48 − 46 = 2 ticks).'),
      draw: function () { return drawChart(46, 52); },
      alt: B('Biểu đồ cột trục đứng bắt đầu từ 46 chia vạch mỗi 1 hộp có dấu ngắt trục: cột A ghi 48 cao 2 vạch, cột B ghi 52 cao 6 vạch trông gấp 3 lần cột A.',
        'Bar chart with vertical axis starting at 46 with 1-carton ticks and an axis break: bar A is 48 (2 ticks) and bar B is 52 (6 ticks), looking 3 times as tall.')
    },
    predict: {
      question: B('Tờ quảng cáo nói cửa hàng B bán gấp 3 lần cửa hàng A. Nhận xét nào đúng?',
        'The advert says shop B sold 3 times as much as shop A. Which statement is right?'),
      options: [
        B('Sai, cửa hàng B chỉ bán hơn cửa hàng A một ít', 'Wrong, shop B only sold a little more than shop A'),
        B('Đúng, cửa hàng B bán gấp 3 lần cửa hàng A', 'Right, shop B sold 3 times as much as shop A'),
        B('Chỉ đúng khi biểu đồ vẽ có màu nổi bật', 'Only right when the chart is drawn in bright colours')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi mốc bắt đầu trục đứng và số hộp của B', 'Change axis start and shop B’s cartons'),
      keep: B('Giữ nguyên số hộp bán được của cửa hàng A là 48 hộp sữa và giữ đỉnh trục ở mức 60 hộp.',
        'Keep shop A fixed at 48 cartons of milk and keep the top of the axis at 60 cartons.'),
      controls: [
        {
          id: 'start', kind: 'choice',
          label: B('Trục đứng bắt đầu từ', 'Vertical axis starts at'),
          values: [0, 20, 40, 46], start: 46,
          text: function (s) { return B(String(s), String(s)); },
          spec: {
            change: B('giá trị bắt đầu của trục đứng trên biểu đồ cột', 'starting value of the vertical axis'),
            unit: B('hộp sữa', 'cartons'),
            range: B('0, 20, 40 hoặc 46', '0, 20, 40, or 46'),
            keep: B('số hộp của cửa hàng A (48 hộp) và số hộp của cửa hàng B đang chọn', 'shop A’s sales (48 cartons) and the selected sales for shop B'),
            rule: B('chiều cao cột tỉ lệ với (số liệu − mốc bắt đầu); khi hai số liệu khác nhau, mốc càng sát 48 thì chênh lệch giữa B và A càng bị phóng đại', 'bar height is proportional to (value - start); when the two values differ, the closer start is to 48, the more the gap is exaggerated')
          }
        },
        {
          id: 'b', kind: 'choice',
          label: B('Số hộp sữa của cửa hàng B', 'Shop B milk cartons'),
          values: [48, 52, 60], start: 52,
          text: function (v) { return B(v + ' hộp', v + ' cartons'); },
          spec: {
            change: B('số hộp sữa bán được của cửa hàng B', 'number of cartons sold by shop B'),
            unit: B('hộp sữa', 'cartons'),
            range: B('48, 52 hoặc 60 hộp', '48, 52, or 60 cartons'),
            keep: B('số hộp của cửa hàng A (48 hộp) và mốc bắt đầu trục đứng đang chọn', 'shop A’s sales (48 cartons) and the selected vertical axis start'),
            rule: B('khi B = 48 hộp thì hai cột luôn cao bằng nhau ở mọi mốc trục; khi B khác 48 hộp thì chỉ trục bắt đầu từ 0 mới giữ đúng tỉ số chiều cao', 'when B = 48 both bars stay equal at any axis start; when B differs from 48, only starting at 0 keeps the bar height ratio true')
          }
        }
      ],
      draw: function (v) { return drawChart(v.start, v.b); },
      alt: function (v) {
        var visVi = fmtRatio(v.b - v.start, A_VAL - v.start, ',');
        var visEn = fmtRatio(v.b - v.start, A_VAL - v.start, '.');
        return B('Biểu đồ cột trục từ ' + v.start + ': cửa hàng A bán 48 hộp, cửa hàng B bán ' + v.b + ' hộp; cột B trông gấp ' + visVi + ' lần cột A.',
          'Bar chart starting at ' + v.start + ': shop A sold 48 cartons, shop B sold ' + v.b + ' cartons; bar B looks ' + visEn + ' times bar A.');
      },
      readout: function (v) {
        var diff = v.b - A_VAL;
        var trueEqVi = fmtEqRatio(v.b, A_VAL, ',');
        var trueEqEn = fmtEqRatio(v.b, A_VAL, '.');
        var visVi = fmtRatio(v.b - v.start, A_VAL - v.start, ',');
        var visEn = fmtRatio(v.b - v.start, A_VAL - v.start, '.');
        if (v.b === A_VAL) {
          return [
            B('Chênh lệch thật: 0 hộp (B bằng A, tỉ số thật = 1).', 'True gap: 0 cartons (B equals A, true ratio = 1).'),
            B('Cột B trông cao bằng cột A (tỉ số 1): không phóng đại vì cắt trục chỉ phóng đại chênh lệch, không tạo ra chênh lệch.',
              'Bar B looks equal to bar A (ratio 1): no exaggeration—cutting the axis only magnifies an existing gap, never creates one.')
          ];
        }
        var line1 = B('Chênh lệch thật: B hơn A ' + diff + ' hộp (tỉ số thật B : A ' + trueEqVi + ').',
          'True gap: B is ' + diff + ' cartons above A (true ratio B : A ' + trueEqEn + ').');
        var line2;
        if (v.start === 0) {
          line2 = B('Trục từ 0 nên cột B trông cao gấp ' + visVi + ' lần cột A: đúng tỉ lệ, không phóng đại.',
            'Axis starts at 0 so bar B looks ' + visEn + ' times bar A: true to scale, no exaggeration.');
        } else {
          line2 = B('Trục từ ' + v.start + ' làm cột B trông cao gấp ' + visVi + ' lần cột A: đã phóng đại chênh lệch.',
            'Axis starts at ' + v.start + ' so bar B looks ' + visEn + ' times bar A: exaggerates the gap.');
        }
        return [line1, line2];
      }
    },
    explain: {
      title: B('Khi hai số liệu khác nhau, chỉ trục đứng bắt đầu từ 0 mới giữ đúng tỉ số chiều cao', 'When two values differ, only a vertical axis starting at 0 keeps bar height ratios true'),
      lines: [
        B('Biểu đồ cột dùng chiều cao của cột để so sánh; khi trục đứng bắt đầu từ 0, tỉ số chiều cao cột B : cột A đúng bằng tỉ số số liệu thật (52 : 48 ≈ 1,08).',
          'Bar charts compare values by bar height; when the vertical axis starts at 0, the height ratio equals the true data ratio (52 : 48 ≈ 1.08).'),
        B('Khi hai số liệu khác nhau mà trục đứng bắt đầu từ số khác 0 (như 46), các số liệu ghi trên biểu đồ (48 và 52) vẫn đúng, nhưng mắt so chiều cao sẽ thấy chênh lệch lớn hơn thật (6 vạch so với 2 vạch, trông như gấp 3 lần).',
          'When two values differ and the axis starts above 0 (like 46), the plotted numbers (48 and 52) are still accurate, but visual bar heights exaggerate the gap (6 ticks vs 2 ticks looks like 3 times).'),
        B('Nếu hai cửa hàng bán bằng nhau (48 và 48), cắt trục ở đâu hai cột vẫn cao bằng nhau: cắt trục chỉ phóng đại chênh lệch sẵn có.',
          'If both shops sell the same amount (48 and 48), the bars stay equal for any axis start: cutting the axis only magnifies an existing difference.')
      ],
      limit: B('Biểu đồ đoạn thẳng theo dõi nhiệt độ hay chiều cao có thể không bắt đầu từ 0 khi người xem cần thấy sự thay đổi nhỏ, miễn là ghi rõ mốc trục; điều cần tránh là dùng chiều cao cột để so "gấp mấy lần" khi trục bị cắt.',
        'Line graphs tracking temperature or height may skip 0 to show small changes when the axis is clearly labeled; what to avoid is using truncated bar heights to claim "times as large."')
    },
    transfer: [
      {
        id: 'xp-ca-real',
        question: B('Một biểu đồ cột có trục đứng bắt đầu từ 90; lớp 7A thu 95 kg giấy vụn, lớp 7B thu 100 kg, nên cột 7B trông cao gấp đôi cột 7A (phần cột trên mốc 90 là 10 kg so với 5 kg). Thực ra lớp 7B thu hơn lớp 7A bao nhiêu?',
          'A bar chart starts its vertical axis at 90; class 7A collected 95 kg of waste paper and class 7B collected 100 kg, so bar 7B looks twice as tall (10 kg above 90 vs 5 kg). How much more did 7B actually collect than 7A?'),
        options: [
          { text: B('5 kg', '5 kg') },
          { text: B('Gấp đôi lớp 7A', 'Twice as much as 7A'),
            hint: B('Gấp đôi chỉ là tỉ số hai đoạn cột tính từ mốc 90. Con hãy đọc lại số kg thật của lớp 7A và lớp 7B.',
              'Twice as tall is only the ratio of bar heights above 90. Read the actual kilograms for 7A and 7B.') },
          { text: B('10 kg', '10 kg'),
            hint: B('10 là khoảng từ mốc 90 đến 100 của riêng lớp 7B. Muốn biết 7B hơn 7A bao nhiêu, con cần lấy số của 7B trừ cho số nào?',
              '10 is the height of 7B above 90. To find how much more 7B collected than 7A, subtract 7A’s value from 7B’s.') },
          { text: B('50 kg', '50 kg'),
            hint: B('Con kiểm tra lại hai số liệu thật trên đề: lớp 7A thu 95 kg, lớp 7B thu 100 kg.',
              'Check the two real figures again: class 7A collected 95 kg and class 7B collected 100 kg.') }
        ],
        correct: 0,
        proof: B('Lấy số liệu thật của lớp 7B trừ số liệu thật của lớp 7A: 100 − 95 = 5 kg. Cột 7B trông cao gấp đôi chỉ vì trục bị cắt ở mốc 90.',
          'Subtract class 7A’s true value from 7B’s: 100 − 95 = 5 kg. Bar 7B looks twice as tall only because the axis starts at 90.')
      },
      {
        id: 'xp-ca-claim',
        question: B('Khoa nói: "Biểu đồ cột có trục đứng không bắt đầu từ 0 thì số liệu ghi trên đó bị sai." Nhận xét nào đúng?',
          'Khoa says: "If a bar chart’s vertical axis does not start at 0, the data values on it are wrong." Which statement is right?'),
        options: [
          { text: B('Số liệu vẫn đúng, chỉ có chiều cao các cột làm chênh lệch trông lớn hơn', 'The data values are still right; only the bar heights make the gap look bigger') },
          { text: B('Khoa nói đúng, mọi con số ghi trên biểu đồ cắt trục đều sai', 'Khoa is right; every number on a truncated chart is wrong'),
            hint: B('Nhìn lại biểu đồ quảng cáo của cửa hàng B: số hộp 48 và 52 có bị đổi đi khi kéo mốc trục từ 46 về 0 không?',
              'Look back at shop B’s chart: do the numbers 48 and 52 change when you move the axis start from 46 to 0?') },
          { text: B('Khoa nói đúng khi hai cột trên biểu đồ có số liệu bằng nhau', 'Khoa is right when both bars have equal data values'),
            hint: B('Con thử chỉnh B = 48 hộp trên mô hình rồi đổi mốc trục đứng xem số liệu và chiều cao hai cột thay đổi thế nào.',
              'Try setting B = 48 cartons on the model and changing the axis start to see what happens to the values and bar heights.') },
          { text: B('Số liệu trên biểu đồ bị giảm đi một nửa so với thực tế', 'The data values on the chart are cut in half compared to reality'),
            hint: B('Cắt trục có làm thay đổi số ghi trên đỉnh cột không, hay chỉ làm thay đổi phần mắt nhìn chiều cao cột?',
              'Does cutting the axis change the numbers printed above the bars, or only how tall the bars look?') }
        ],
        correct: 0,
        proof: B('Đổi mốc bắt đầu trục đứng không làm thay đổi số liệu thật (48 và 52 vẫn giữ nguyên); nó chỉ làm tỉ số chiều cao các cột phóng đại phần chênh lệch.',
          'Changing the axis baseline does not alter the true values (48 and 52 stay the same); it only distorts the visual bar heights.')
      },
      {
        id: 'xp-ca-draw',
        question: B('Muốn người xem so bằng mắt đúng tỉ lệ doanh số hai cửa hàng trên biểu đồ cột, vẽ thế nào thì chắc chắn không phóng đại?',
          'To let viewers compare two shops’ sales accurately by eye on a bar chart, which choice is guaranteed not to exaggerate?'),
        options: [
          { text: B('Trục đứng bắt đầu từ 0 và chia vạch đều', 'Start the vertical axis at 0 with even ticks') },
          { text: B('Trục đứng bắt đầu từ 40 và chia vạch đều', 'Start the vertical axis at 40 with even ticks'),
            hint: B('Nếu trục đứng bắt đầu từ 40, phần chiều cao dưới 40 bị cắt mất nên tỉ số chiều cao hai cột có còn đúng tỉ số thật không?',
              'If the axis starts at 40, the height below 40 is cut off—does the bar height ratio still match the true ratio?') },
          { text: B('Trục đứng từ 46 và ghi rõ số trên đỉnh cột', 'Start at 46 and print values on top of each bar'),
            hint: B('Ghi số giúp đọc được số thật, nhưng khi trục bị cắt từ 46 thì nhìn bằng mắt chiều cao cột vẫn bị phóng đại.',
              'Printing numbers shows the real values, but cutting the axis at 46 still exaggerates the visual bar heights.') },
          { text: B('Vẽ cột cửa hàng B rộng gấp 2 lần cột A', 'Draw shop B’s bar 2 times as wide as shop A’s'),
            hint: B('Vẽ hai cột có bề rộng khác nhau không giúp so đúng tỉ lệ mà còn làm người xem dễ nhầm theo diện tích cột.',
              'Making bars different widths does not fix proportions—it distorts the visual area instead.') }
        ],
        correct: 0,
        proof: B('Khi trục đứng bắt đầu từ 0 (và chia vạch đều), chiều cao mỗi cột tỉ lệ đúng với giá trị của nó nên chắc chắn không phóng đại chênh lệch.',
          'Starting the vertical axis at 0 (with even ticks) makes each bar’s height proportional to its value, guaranteeing no exaggeration.')
      }
    ],
    done: B('Khi hai số liệu khác nhau, chỉ trục đứng bắt đầu từ 0 mới giữ đúng tỉ số chiều cao; nếu hai số bằng nhau thì hai cột luôn cao bằng nhau ở mọi mốc trục, và cắt trục không làm sai số liệu.',
      'When two values differ, only a vertical axis starting at 0 keeps bar height ratios true; equal values stay equal at any axis start, and truncating the axis does not change the underlying numbers.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
