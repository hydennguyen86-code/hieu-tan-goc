/* Phòng thử · Toán 4 · m4-million-count · bài m4-big-numbers · kỹ năng m4-bn-apply (Lô VD-14).
 * Counting 1 number per second up to 1 000 / 10 000 / 100 000 / 1 000 000 (continuous 24 h/day or 8 h/day).
 * Simulated data ("số giả sử"):
 *   1 hour = 3 600 s; 8 hours = 28 800 s; 24 hours = 86 400 s.
 *   target in [1000, 10000, 100000, 1000000] x plan in ['continuous', '8h'] -> 8 combos:
 *     1 000:     16 min 40 s                       | done in day 1
 *     10 000:    2 h 46 min 40 s                   | done in day 1
 *     100 000:   27 h 46 min 40 s = 1 d 3 h 46 m 40 s   | 3 full 8-h days + day 4: 3 h 46 m 40 s
 *     1 000 000: 277 h 46 min 40 s = 11 d 13 h 46 m 40 s | 34 full 8-h days + day 35: 5 h 46 m 40 s
 * SVG:
 *   - 1 000 and 10 000: zoomed-in Day 1 split into 24 countable hour boxes ("Phóng to"), partial hour proportional.
 *   - 100 000 and 1 000 000: day grid (1 box = 1 day of 24 h or 8 h), countable full days + proportional partial last day
 *     (e.g. 1 000 000 continuous draws 11 full day boxes + 1 partial day box, luật 36).
 *   - Base SVG does NOT reveal the > 11 days answer (luật 18). font-size >= 22.
 * Grade 4 constraints: no %, no decimals, no >= or <=. Spaces between thousands periods (1 000 000).
 * Hints never write out the calculation to the answer (luật 19). No parentheses on transfer options (luật 18).
 * Question ids xp-mc-* are new and appear in no lesson.
 * Nguồn tham khảo: Chương trình giáo dục phổ thông 2018 môn Toán (lớp 4: số đến lớp triệu, đơn vị đo thời gian giây)
 * và bài REPO-GOC/lessons/m4-big-numbers/lesson.js (commit 8f71218, widget place-board); lớp 4 không có SGK gốc trong dự án;
 * lời, số giả sử, câu hỏi và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BLUE = '#0284c7', BLUE_LIGHT = '#bae6fd', ORANGE = '#c2410c', ORANGE_LIGHT = '#fed7aa', GREEN = '#15803d', RED = '#b91c1c';

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function fmtNum(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  function decompose(sec, plan) {
    var totalHours = Math.floor(sec / 3600);
    var remAfterHours = sec % 3600;
    var mins = Math.floor(remAfterHours / 60);
    var secs = remAfterHours % 60;
    var daySec = plan === 'continuous' ? 86400 : 28800;
    var fullDays = Math.floor(sec / daySec);
    var remDaySec = sec % daySec;
    var remH = Math.floor(remDaySec / 3600);
    var remM = Math.floor((remDaySec % 3600) / 60);
    var remS = remDaySec % 60;
    return {
      sec: sec,
      daySec: daySec,
      totalHours: totalHours,
      mins: mins,
      secs: secs,
      fullDays: fullDays,
      remDaySec: remDaySec,
      remH: remH,
      remM: remM,
      remS: remS
    };
  }

  function fmtHmsVi(h, m, s) {
    return (h > 0 ? h + ' giờ ' : '') + m + ' phút ' + s + ' giây';
  }

  function fmtHmsEn(h, m, s) {
    return (h > 0 ? h + ' h ' : '') + m + ' min ' + s + ' s';
  }

  function drawBase() {
    var s = '<rect width="400" height="444" rx="14" fill="#f8fafc"/>';
    s += T(200, 26, 'Đếm mỗi giây một số', 'Count one number per second', { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Middle comparison card (no answer revealed, luật 18)
    s += '<rect x="14" y="64" width="372" height="218" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(200, 96, '1 giây → đếm 1 số', '1 second → 1 number', { size: 22, weight: 800, fill: BLUE, anchor: 'middle' });

    // Two target boxes: 100 000 vs 1 000 000 with question marks
    s += '<rect x="28" y="152" width="160" height="112" rx="10" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(108, 182, '100 000', '100 000', { size: 22, weight: 800, fill: INK, anchor: 'middle' });
    s += T(108, 232, 'Mất bao lâu?', 'How long?', { size: 22, weight: 700, fill: BLUE, anchor: 'middle' });

    s += '<rect x="212" y="152" width="160" height="112" rx="10" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += T(292, 182, '1 000 000', '1 000 000', { size: 22, weight: 800, fill: INK, anchor: 'middle' });
    s += T(292, 232, 'Mất bao lâu?', 'How long?', { size: 22, weight: 700, fill: ORANGE, anchor: 'middle' });

    // Bottom claim box (Bin's misconception)
    s += '<rect x="14" y="296" width="372" height="136" rx="12" fill="#fee2e2" stroke="#fca5a5" stroke-width="2"/>';
    s += T(200, 328, 'Bin: Một triệu chỉ hơn chút ít,', 'Bin: One million is barely more,', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    s += T(200, 382, 'đếm một buổi chiều là xong?', 'done in one afternoon?', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    return svg(400, 444, s);
  }

  function drawZoomedHours(info, plan) {
    // 24 hour boxes of Day 1: 3 rows x 8 cols
    var s = '<rect width="400" height="504" rx="14" fill="#f8fafc"/>';
    var planVi = plan === 'continuous' ? 'Liên tục' : '8 giờ mỗi ngày';
    var planEn = plan === 'continuous' ? 'Nonstop' : '8 hours per day';
    s += T(200, 26, 'Đếm tới ' + fmtNum(info.sec) + ' · ' + planVi,
      'Count to ' + fmtNum(info.sec) + ' · ' + planEn,
      { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Main zoomed card
    s += '<rect x="14" y="64" width="372" height="288" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(200, 92, 'Phóng to ngày 1: 1 ô = 1 giờ', 'Zoomed day 1: 1 box = 1 hour', { size: 22, weight: 800, fill: BLUE, anchor: 'middle' });

    var cols = 8, rows = 3;
    var cellW = 38, cellH = 34, gapX = 5, gapY = 10;
    var gridW = cols * cellW + (cols - 1) * gapX; // 339
    var startX = Math.round((400 - gridW) / 2);
    var startY = 148;

    // If 8h plan, softly highlight first row (8-hour daily limit)
    if (plan === '8h') {
      s += '<rect x="' + (startX - 5) + '" y="' + (startY - 5) + '" width="' + (gridW + 10) + '" height="' + (cellH + 10) + '" rx="6" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2" stroke-dasharray="5 3"/>';
    }

    var fullH = info.totalHours;
    var partialSec = info.sec % 3600;
    var fillColor = plan === 'continuous' ? BLUE : GREEN;

    for (var i = 0; i < 24; i++) {
      var r = Math.floor(i / cols);
      var c = i % cols;
      var x = startX + c * (cellW + gapX);
      var y = startY + r * (cellH + gapY);
      var idx = i + 1;
      var state = i < fullH ? 'full' : (i === fullH && partialSec > 0 ? 'partial' : 'empty');

      s += '<rect data-hour-cell="' + idx + '" data-hour-state="' + state + '" x="' + x + '" y="' + y + '" width="' + cellW + '" height="' + cellH + '" rx="4" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>';
      if (state === 'full') {
        s += '<rect x="' + x + '" y="' + y + '" width="' + cellW + '" height="' + cellH + '" rx="4" fill="' + fillColor + '" stroke="' + fillColor + '" stroke-width="1.5"/>';
      } else if (state === 'partial') {
        var pw = Math.max(4, Math.round(cellW * (partialSec / 3600)));
        s += '<rect data-partial-width="' + pw + '" x="' + x + '" y="' + y + '" width="' + pw + '" height="' + cellH + '" rx="3" fill="' + ORANGE + '"/>';
      }
    }

    var noteVi = plan === '8h' ? 'Khung xanh lá = 8 giờ ngày 1' : '24 ô = trọn 1 ngày (24 giờ)';
    var noteEn = plan === '8h' ? 'Green frame = 8 hours of day 1' : '24 boxes = 1 full day (24 hours)';
    s += T(200, 298, noteVi, noteEn, { size: 22, weight: 700, fill: (plan === '8h' ? GREEN : MUTED), anchor: 'middle' });

    // Bottom readout card
    s += '<rect x="14" y="364" width="372" height="128" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(200, 392, fmtHmsVi(info.totalHours, info.mins, info.secs),
      fmtHmsEn(info.totalHours, info.mins, info.secs),
      { size: 22, weight: 800, fill: ORANGE, anchor: 'middle' });
    s += T(200, 446, 'Xong ngay trong ngày thứ 1', 'Finished within day 1', { size: 22, weight: 700, fill: GREEN, anchor: 'middle' });

    return svg(400, 504, s);
  }

  function drawDayGrid(info, plan) {
    var fullDays = info.fullDays;
    var hasPartial = info.remDaySec > 0;
    var totalCells = fullDays + (hasPartial ? 1 : 0);
    var fillColor = plan === 'continuous' ? BLUE : GREEN;

    var s = '<rect width="400" height="516" rx="14" fill="#f8fafc"/>';
    var planVi = plan === 'continuous' ? 'Liên tục' : '8 giờ/ngày';
    var planEn = plan === 'continuous' ? 'Nonstop' : '8 hours/day';
    s += T(200, 26, 'Tới ' + fmtNum(info.sec) + ' · ' + planVi,
      'To ' + fmtNum(info.sec) + ' · ' + planEn,
      { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Main grid card
    s += '<rect x="14" y="64" width="372" height="300" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    var unitVi = plan === 'continuous' ? 'Mỗi ô = 1 ngày (24 giờ)' : 'Mỗi ô = 1 ngày (đếm 8 giờ)';
    var unitEn = plan === 'continuous' ? 'Each box = 1 day (24 hours)' : 'Each box = 1 day (8 hours)';
    s += T(200, 92, unitVi, unitEn, { size: 22, weight: 800, fill: fillColor, anchor: 'middle' });

    // Layout parameters tailored to exact cell count (2, 4, 12, or 35)
    var cols, cellW, cellH, gapX, gapY;
    if (totalCells <= 4) {
      cols = totalCells;
      cellW = totalCells === 2 ? 96 : 74;
      cellH = 48;
      gapX = 14;
      gapY = 12;
    } else if (totalCells <= 12) {
      cols = 6;
      cellW = 48;
      cellH = 38;
      gapX = 9;
      gapY = 12;
    } else {
      cols = 7;
      cellW = 42;
      cellH = 24;
      gapX = 7;
      gapY = 7;
    }
    var rows = Math.ceil(totalCells / cols);
    var gridW = cols * cellW + (cols - 1) * gapX;
    var gridH = rows * cellH + (rows - 1) * gapY;
    var startX = Math.round((400 - gridW) / 2);
    var startY = Math.round(142 + (170 - gridH) / 2);

    for (var i = 0; i < totalCells; i++) {
      var r = Math.floor(i / cols);
      var c = i % cols;
      var x = startX + c * (cellW + gapX);
      var y = startY + r * (cellH + gapY);
      var idx = i + 1;
      var isFull = i < fullDays;
      var state = isFull ? 'full' : 'partial';

      s += '<rect data-day-cell="' + idx + '" data-day-state="' + state + '" x="' + x + '" y="' + y + '" width="' + cellW + '" height="' + cellH + '" rx="4" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>';
      if (isFull) {
        s += '<rect x="' + x + '" y="' + y + '" width="' + cellW + '" height="' + cellH + '" rx="4" fill="' + fillColor + '" stroke="' + fillColor + '" stroke-width="1.5"/>';
      } else {
        var pw = Math.max(4, Math.round(cellW * (info.remDaySec / info.daySec)));
        s += '<rect data-partial-width="' + pw + '" x="' + x + '" y="' + y + '" width="' + pw + '" height="' + cellH + '" rx="3" fill="' + ORANGE + '"/>';
      }
    }

    var countVi = fullDays + ' ô ngày đủ + 1 ô ngày dở';
    var countEn = fullDays + (fullDays === 1 ? ' full day box + 1 partial box' : ' full day boxes + 1 partial box');
    s += T(200, 320, countVi, countEn, { size: 22, weight: 700, fill: MUTED, anchor: 'middle' });

    // Bottom readout card
    s += '<rect x="14" y="376" width="372" height="128" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    var line1Vi = plan === 'continuous'
      ? fullDays + ' ngày ' + info.remH + ' giờ ' + info.remM + ' phút ' + info.remS + ' giây'
      : fullDays + ' ngày đếm + ' + info.remH + ' giờ ' + info.remM + ' phút ' + info.remS + ' giây';
    var line1En = plan === 'continuous'
      ? fullDays + (fullDays === 1 ? ' day ' : ' days ') + info.remH + ' h ' + info.remM + ' min ' + info.remS + ' s'
      : fullDays + ' counting days + ' + info.remH + ' h ' + info.remM + ' min ' + info.remS + ' s';
    s += T(200, 404, line1Vi, line1En, { size: 22, weight: 800, fill: ORANGE, anchor: 'middle' });
    s += T(200, 458, 'Tổng: ' + info.totalHours + ' giờ ' + info.mins + ' phút ' + info.secs + ' giây',
      'Total: ' + info.totalHours + ' h ' + info.mins + ' min ' + info.secs + ' s',
      { size: 22, weight: 700, fill: INK, anchor: 'middle' });

    return svg(400, 516, s);
  }

  function drawModel(target, plan) {
    var info = decompose(target, plan);
    if (target <= 10000) return drawZoomedHours(info, plan);
    return drawDayGrid(info, plan);
  }

  KL.labs.define({
    id: 'm4-million-count',
    lesson: 'm4-big-numbers',
    skill: 'm4-bn-apply',
    minutes: [1, 3, 2],
    use: B('Đếm mỗi giây một số tới 1 000, 10 000, 100 000 và 1 000 000 (liên tục hoặc mỗi ngày 8 giờ) để cảm nhận độ lớn thật của số đến lớp triệu qua số ngày đếm.',
      'Count one number per second up to 1 000, 10 000, 100 000, and 1 000 000 (nonstop or 8 hours per day) to feel the true scale of millions through days spent counting.'),
    hero: {
      tag: B('Cảm nhận số đến lớp triệu', 'Feeling the size of one million'),
      question: B('Đếm từ 1 đến 1 000 000, mỗi giây một số, thì mất bao lâu?',
        'If you count from 1 to 1 000 000 at one number per second, how long does it take?'),
      lead: B('Chọn số cần đếm tới và cách đếm (số giả sử) rồi xem thanh thời gian chia theo giờ và theo ngày.',
        'Pick the target number and counting plan (simulated) to view the timeline split by hours and days.')
    },
    base: {
      text: B('Bin nói: "Một triệu chỉ lớn hơn một trăm nghìn một chút. Mình đếm một buổi chiều là tới một triệu!" Giả sử mỗi giây đếm được đúng một số (số giả sử).',
        'Bin says: "One million is only a little bigger than one hundred thousand. I can count to one million in one afternoon!" Assume you count exactly one number every second (simulated).'),
      draw: drawBase,
      alt: B('So sánh 100 000 và 1 000 000 với tốc độ giả sử mỗi giây một số cùng lời đoán của Bin.',
        'Comparison of 100 000 and 1 000 000 at one number per second alongside Bin’s claim.')
    },
    predict: {
      question: B('Đếm liên tục không nghỉ tới 1 000 000 (mỗi giây một số) thì mất khoảng bao lâu?',
        'Counting nonstop to 1 000 000 at one number per second takes about how long?'),
      options: [
        B('Hơn 11 ngày liên tục', 'More than 11 full days'),
        B('Khoảng một buổi chiều', 'About one afternoon'),
        B('Khoảng 1 ngày liên tục', 'About 1 full day')
      ],
      answer: 0
    },
    model: {
      title: B('Chọn số cần đếm tới và cách đếm', 'Choose target number and counting plan'),
      keep: B('Giữ nguyên tốc độ giả sử: mỗi giây đếm đúng một số, 1 giờ = 3 600 giây và 8 giờ = 28 800 giây (số giả sử).',
        'Keep the assumed pace of exactly 1 number per second, 1 hour = 3 600 seconds, and 8 hours = 28 800 seconds (simulated).'),
      controls: [
        {
          id: 'target', kind: 'choice',
          label: B('Đếm từ 1 tới số nào', 'Count from 1 up to'),
          values: [1000, 10000, 100000, 1000000], start: 100000,
          text: function (val) { return B(fmtNum(val), fmtNum(val)); },
          spec: {
            change: B('số cuối cùng cần đếm tới, mỗi mức gấp 10 lần mức trước', 'target number to count up to, each step 10 times the previous'),
            unit: B('số (tương ứng số giây)', 'numbers (seconds)'),
            range: B('1 000, 10 000, 100 000 hoặc 1 000 000', '1 000, 10 000, 100 000, or 1 000 000'),
            keep: B('tốc độ mỗi giây đếm đúng một số và cách đếm đã chọn', 'pace of exactly one number per second and chosen daily plan'),
            rule: B('khi giữ đúng tốc độ mỗi giây một số, số cần đếm gấp 10 lần thì thời gian đếm cũng gấp 10 lần; quy tắc này chỉ đúng khi mỗi giây đếm đúng một số, còn ngoài đời đọc số lớn lâu hơn nên thời gian thật lâu hơn',
              'at exactly one number per second, multiplying the target by 10 multiplies the time by 10; this holds only at one number per second, and real life takes longer because big numbers take longer to say')
          }
        },
        {
          id: 'plan', kind: 'choice',
          label: B('Cách đếm mỗi ngày', 'Daily counting plan'),
          values: ['continuous', '8h'], start: 'continuous',
          text: function (val) {
            return val === 'continuous'
              ? B('Liên tục không nghỉ', 'Nonstop 24 hours')
              : B('Mỗi ngày đếm 8 giờ', 'Count 8 hours a day');
          },
          spec: {
            change: B('số giờ dành để đếm trong mỗi ngày', 'hours spent counting each day'),
            unit: B('giờ mỗi ngày', 'hours per day'),
            range: B('đếm liên tục 24 giờ hoặc mỗi ngày chỉ đếm 8 giờ', 'nonstop 24 hours or 8 hours per day'),
            keep: B('số cần đếm tới và tốc độ giả sử mỗi giây một số', 'target number and assumed pace of one number per second'),
            rule: B('tổng số giây cần đếm không đổi, nhưng chia mỗi ngày 8 giờ (28 800 giây) thay vì 24 giờ (86 400 giây) làm số ngày lịch tăng lên gấp 3 lần',
              'total counting seconds stay the same, but limiting to 8 hours (28 800 s) instead of 24 hours (86 400 s) per day triples the number of calendar days')
          }
        }
      ],
      draw: function (v) { return drawModel(v.target, v.plan); },
      alt: function (v) {
        var info = decompose(v.target, v.plan);
        if (v.target <= 10000) {
          return B('Phóng to ngày thứ 1 gồm 24 ô giờ: đếm tới ' + fmtNum(v.target) + ' mất ' + fmtHmsVi(info.totalHours, info.mins, info.secs) + ', xong ngay trong ngày thứ 1.',
            'Zoomed day 1 with 24 hour boxes: counting to ' + fmtNum(v.target) + ' takes ' + fmtHmsEn(info.totalHours, info.mins, info.secs) + ', finishing within day 1.');
        }
        var unitVi = v.plan === 'continuous' ? '24 giờ' : '8 giờ';
        var unitEn = v.plan === 'continuous' ? '24 hours' : '8 hours';
        return B('Lưới ngày (mỗi ô ' + unitVi + '): đếm tới ' + fmtNum(v.target) + ' gồm ' + info.fullDays + ' ô ngày đủ và 1 ô ngày dở.',
          'Day grid (each box ' + unitEn + '): counting to ' + fmtNum(v.target) + ' fills ' + info.fullDays + ' full day boxes plus 1 partial box.');
      },
      readout: function (v) {
        var info = decompose(v.target, v.plan);
        var tStr = fmtNum(v.target);
        var line1, line2;

        if (v.target === 1000) {
          if (v.plan === 'continuous') {
            line1 = B('Đếm liên tục tới 1 000 (số giả sử): mất 1 000 giây = 16 phút 40 giây, xong ngay trong ngày thứ 1.',
              'Counting nonstop to 1 000 (simulated): takes 1 000 seconds = 16 min 40 s, done within day 1.');
          } else {
            line1 = B('Đếm mỗi ngày 8 giờ tới 1 000 (số giả sử): mất 1 000 giây = 16 phút 40 giây, xong trong ngày thứ 1 (chưa hết 1 giờ trong 8 giờ).',
              'Counting 8 hours a day to 1 000 (simulated): takes 1 000 seconds = 16 min 40 s, done in day 1.');
          }
          line2 = B('Đây là mốc xuất phát 1 000 giây để so sánh khi số cần đếm gấp 10 lần lên 10 000, 100 000 và 1 000 000.',
            'This 1 000-second baseline lets you compare when the target multiplies by 10 to 10 000, 100 000, and 1 000 000.');
        } else if (v.target === 10000) {
          if (v.plan === 'continuous') {
            line1 = B('Đếm liên tục tới 10 000 (số giả sử): mất 10 000 giây = 2 giờ 46 phút 40 giây, xong trong ngày thứ 1.',
              'Counting nonstop to 10 000 (simulated): takes 10 000 seconds = 2 h 46 min 40 s, done in day 1.');
          } else {
            line1 = B('Đếm mỗi ngày 8 giờ tới 10 000 (số giả sử): mất 10 000 giây = 2 giờ 46 phút 40 giây, xong trong ngày thứ 1.',
              'Counting 8 hours a day to 10 000 (simulated): takes 10 000 seconds = 2 h 46 min 40 s, done in day 1.');
          }
          line2 = B('Gấp 10 lần số trước (từ 1 000 lên 10 000) thì thời gian cũng gấp 10 lần: từ 16 phút 40 giây lên 2 giờ 46 phút 40 giây.',
            'Ten times the previous target (1 000 to 10 000) takes 10 times as long: from 16 min 40 s to 2 h 46 min 40 s.');
        } else if (v.target === 100000) {
          if (v.plan === 'continuous') {
            line1 = B('Đếm liên tục tới 100 000 (số giả sử): mất 100 000 giây = 27 giờ 46 phút 40 giây = 1 ngày 3 giờ 46 phút 40 giây.',
              'Counting nonstop to 100 000 (simulated): takes 100 000 seconds = 27 h 46 min 40 s = 1 day 3 h 46 min 40 s.');
          } else {
            line1 = B('Đếm mỗi ngày 8 giờ tới 100 000 (số giả sử): mất 100 000 giây = 27 giờ 46 phút 40 giây, gồm 3 ngày đủ 8 giờ, ngày thứ 4 thêm 3 giờ 46 phút 40 giây.',
              'Counting 8 hours a day to 100 000 (simulated): 100 000 seconds = 27 h 46 min 40 s, which is 3 full 8-hour days plus 3 h 46 min 40 s on day 4.');
          }
          line2 = v.plan === 'continuous'
            ? B('Gấp 10 lần số trước (từ 10 000 lên 100 000) thì thời gian cũng gấp 10 lần: đã vượt quá trọn 1 ngày đêm.',
              'Ten times the previous target (10 000 to 100 000) takes 10 times as long, already passing a full day.')
            : B('Gấp 10 lần số trước (từ 10 000 lên 100 000) thì thời gian cũng gấp 10 lần: nếu mỗi ngày chỉ đếm 8 giờ thì phải sang ngày thứ 4 mới xong.',
              'Ten times the previous target (10 000 to 100 000) takes 10 times as long: counting only 8 hours a day, you finish on day 4.');
        } else {
          if (v.plan === 'continuous') {
            line1 = B('Đếm liên tục tới 1 000 000 (số giả sử): mất 1 000 000 giây = 277 giờ 46 phút 40 giây = 11 ngày 13 giờ 46 phút 40 giây.',
              'Counting nonstop to 1 000 000 (simulated): takes 1 000 000 seconds = 277 h 46 min 40 s = 11 days 13 h 46 min 40 s.');
          } else {
            line1 = B('Đếm mỗi ngày 8 giờ tới 1 000 000 (số giả sử): mất 1 000 000 giây = 277 giờ 46 phút 40 giây, gồm 34 ngày đủ 8 giờ, ngày thứ 35 thêm 5 giờ 46 phút 40 giây.',
              'Counting 8 hours a day to 1 000 000 (simulated): 1 000 000 seconds = 277 h 46 min 40 s, which is 34 full 8-hour days plus 5 h 46 min 40 s on day 35.');
          }
          line2 = v.plan === 'continuous'
            ? B('Gấp 10 lần số trước (từ 100 000 lên 1 000 000) thì thời gian cũng gấp 10 lần: số giây tăng thêm 900 000 giây, tức thêm hơn 10 ngày đếm liên tục — bác lời Bin rằng một triệu chỉ hơn một trăm nghìn một chút.',
              'Ten times the previous target (100 000 to 1 000 000) takes 10 times as long: 900 000 more seconds, over 10 extra nonstop days—refuting Bin’s claim that one million is only a little bigger.')
            : B('Gấp 10 lần số trước (từ 100 000 lên 1 000 000) thì thời gian cũng gấp 10 lần: số giây tăng thêm 900 000 giây, tức thêm 31 ngày đếm đủ 8 giờ và 2 giờ nữa — bác lời Bin rằng một triệu chỉ hơn một trăm nghìn một chút.',
              'Ten times the previous target (100 000 to 1 000 000) takes 10 times as long: 900 000 more seconds, that is 31 more full 8-hour days and 2 more hours—refuting Bin’s claim that one million is only a little bigger.');
        }

        return [line1, line2];
      }
    },
    explain: {
      title: B('Mỗi lần gấp 10 số đếm, thời gian cũng gấp 10 lần', 'Multiplying the count by 10 multiplies the time by 10'),
      lines: [
        B('Khi mỗi giây đếm đúng một số, mỗi lần số cần đếm gấp 10 lần thì thời gian đếm cũng gấp 10 lần. Vì 1 000 000 = 10 × 100 000, nên nói một triệu "chỉ lớn hơn một trăm nghìn một chút" là sai: khoảng cách giữa hai số là 900 000 giây (thêm hơn 10 ngày đếm liên tục).',
          'At exactly one number per second, every 10× jump in the target multiplies the time by 10. Because 1 000 000 = 10 × 100 000, saying one million is "only a little bigger" is wrong—the gap is 900 000 seconds (over 10 extra nonstop days).'),
        B('Phép đổi này chỉ đúng khi mỗi giây đếm đúng một số. Ngoài đời, số càng lớn đọc càng dài (như "chín trăm chín mươi chín nghìn chín trăm chín mươi chín") mất hơn 1 giây, nên thời gian đếm thật còn lâu hơn nhiều.',
          'This conversion holds only when you count exactly one number every second. In real life, large numbers take longer to say aloud, so actual counting takes even longer.'),
        B('Ngoài đời, cảm nhận độ lớn giúp con đọc đúng số lớn trên báo (như dân số một thành phố, hay 1 000 000 đồng bằng 100 tờ 10 000 đồng) và biết ước lượng kiểm tra trước khi tin một lời nói.',
          'In daily life, number sense helps you grasp big figures in the news (like city populations or 1 000 000 VND equaling 100 notes of 10 000 VND) and sanity-check bold claims.')
      ],
      limit: B('Các con số thời gian trong bài là số giả sử với điều kiện mỗi giây đếm đúng một số và không nghỉ (hoặc nghỉ đúng theo kế hoạch 8 giờ mỗi ngày). Phép đổi chỉ đúng dưới điều kiện tốc độ đều đó; ngoài đời, đọc các số lớn mất nhiều hơn 1 giây và người đếm cần ăn ngủ nên thời gian thật lâu hơn.',
        'These times are simulated assuming exactly one number per second with no breaks (or a strict 8-hour daily schedule). The conversion holds only at that steady pace; in reality, saying big numbers takes over a second and people need rest, so real time is longer.')
    },
    transfer: [
      {
        id: 'xp-mc-hour',
        question: B('Giả sử mỗi giây đếm đúng một số, đếm liên tục từ 1 tới 3 600 thì mất bao lâu?',
          'Assuming one number per second nonstop, how long does it take to count from 1 to 3 600?'),
        options: [
          { text: B('1 giờ', '1 hour') },
          { text: B('36 phút', '36 minutes'),
            hint: B('Một phút có 60 giây chứ không phải 100 giây; con thử đổi 3 600 giây sang số phút trước.',
              'One minute has 60 seconds, not 100 seconds; convert 3 600 seconds into minutes first.') },
          { text: B('6 phút', '6 minutes'),
            hint: B('Một phút chỉ có 60 giây; 6 phút mới đếm được vài trăm số, chưa tới 3 600 số.',
              'One minute is only 60 seconds; 6 minutes reaches only a few hundred numbers, far short of 3 600.') },
          { text: B('1 ngày', '1 day'),
            hint: B('Một ngày có tới 24 giờ, nhiều hơn 3 600 giây rất nhiều; con thử đổi 3 600 giây ra phút trước.',
              'One day has 24 hours, far more than 3 600 seconds; convert 3 600 seconds into minutes first.') }
        ],
        correct: 0,
        proof: B('Một phút có 60 giây, một giờ có 60 phút nên 1 giờ = 60 × 60 = 3 600 giây. Vậy đếm mỗi giây một số tới 3 600 mất đúng 1 giờ.',
          'One minute is 60 seconds and one hour is 60 minutes, so 1 hour = 60 × 60 = 3 600 seconds. Counting to 3 600 takes exactly 1 hour.')
      },
      {
        id: 'xp-mc-error',
        question: B('Na nói: "Đếm tới 100 000 mất hơn 1 ngày, vậy đếm tới 1 000 000 chỉ mất khoảng 2 ngày." Nhận xét nào đúng?',
          'Na says: "Counting to 100 000 takes over 1 day, so counting to 1 000 000 takes only about 2 days." Which statement is right?'),
        options: [
          { text: B('Sai; 1 000 000 gấp 10 lần 100 000 nên thời gian cũng gấp 10 lần, hơn 11 ngày',
            'Wrong; 1 000 000 is 10 times 100 000, so the time is also 10 times as long, over 11 days') },
          { text: B('Đúng; thêm một chữ số 0 ở cuối chỉ làm số tăng gấp đôi nên thời gian khoảng 2 ngày',
            'Right; adding one zero at the end only doubles the number, so the time is about 2 days'),
            hint: B('Viết thêm một chữ số 0 vào bên phải một số tự nhiên thì số đó gấp mấy lần số cũ?',
              'When you append one zero to the right of a whole number, by what factor does it grow?') },
          { text: B('Sai; 1 000 000 gấp 100 lần 100 000 nên thời gian cũng gấp 100 lần, hơn 100 ngày',
            'Wrong; 1 000 000 is 100 times 100 000, so the time is 100 times as long, over 100 days'),
            hint: B('Con đếm số chữ số 0 của 100 000 và 1 000 000: hai số hơn nhau mấy chữ số 0?',
              'Count the zeros in 100 000 and 1 000 000: how many extra zeros does 1 000 000 have?') },
          { text: B('Sai; đếm tới 1 000 000 chỉ cần thêm khoảng một buổi chiều so với đếm tới 100 000',
            'Wrong; counting to 1 000 000 only adds about one afternoon compared to 100 000'),
            hint: B('Từ 100 000 lên 1 000 000 còn thiếu bao nhiêu số nữa? Một buổi chiều vài giờ có đủ không?',
              'How many more numbers lie between 100 000 and 1 000 000? Are a few afternoon hours enough?') }
        ],
        correct: 0,
        proof: B('Vì 1 000 000 = 10 × 100 000 nên khi mỗi giây đếm đúng một số, thời gian đếm tới 1 000 000 gấp 10 lần thời gian đếm tới 100 000, tức là hơn 11 ngày liên tục (11 ngày 13 giờ 46 phút 40 giây).',
          'Because 1 000 000 = 10 × 100 000, at one number per second the time is 10 times as long—over 11 nonstop days (11 days 13 h 46 min 40 s).')
      },
      {
        id: 'xp-mc-sense',
        question: B('Số nào hợp lí nhất cho số dân của một tỉnh?',
          'Which number is the most reasonable estimate for the population of a province?'),
        options: [
          { text: B('Khoảng 1 000 000 người', 'About 1 000 000 people') },
          { text: B('Khoảng 1 000 người, chỉ bằng một xóm nhỏ', 'About 1 000 people, like a small neighborhood'),
            hint: B('Một trường tiểu học đã có thể có khoảng 1 000 học sinh; cả một tỉnh rộng lớn hơn rất nhiều.',
              'A single primary school can have around 1 000 students; an entire province is far larger.') },
          { text: B('Khoảng 100 người, chỉ bằng vài lớp học', 'About 100 people, like a few classrooms'),
            hint: B('Con so với một xóm hay một trường học: 100 người còn ít hơn cả số học sinh một khối lớp.',
              'Compare with a neighborhood or school: 100 people is fewer than one grade level at a school.') },
          { text: B('Khoảng 10 000 000 000 người, nhiều hơn dân số cả thế giới', 'About 10 000 000 000 people, more than the whole world'),
            hint: B('Một tỉnh là một phần nhỏ của một đất nước, nên số dân không thể lớn hơn dân số cả Trái Đất.',
              'A province is one part of a country, so its population cannot exceed the entire Earth.') }
        ],
        correct: 0,
        proof: B('Một xóm nhỏ hay một trường học đã có khoảng 1 000 người, còn 10 000 000 000 lại lớn hơn cả dân số thế giới. Một tỉnh có rất nhiều xã, phường nên khoảng 1 000 000 người là mức hợp lí nhất.',
          'A neighborhood or school already has around 1 000 people, while 10 000 000 000 exceeds the world population. A province spans many towns and wards, so about 1 000 000 people is the most reasonable scale.')
      }
    ],
    done: B('Mỗi lần số cần đếm gấp 10 lần thì thời gian đếm (ở tốc độ mỗi giây đúng một số) cũng gấp 10 lần: 1 000 000 = 10 × 100 000 nên đếm liên tục mất hơn 11 ngày chứ không phải một buổi chiều. Nhớ rằng phép đổi chỉ đúng khi mỗi giây đếm đúng một số, còn ngoài đời đọc số lớn lâu hơn.',
      'Every 10× increase in the target multiplies counting time by 10 (at one number per second): 1 000 000 = 10 × 100 000, taking over 11 nonstop days rather than one afternoon. Remember this holds only at one number per second—real life takes even longer.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
