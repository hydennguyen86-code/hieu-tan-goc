/* Phòng thử · Toán 3 · m3-clock · kỹ năng ck-dur (Lô PT-1).
 * Two analog clocks (start and end) + a 2-hour timeline bar with 5-minute ticks and whole-hour mark.
 * Exact hand geometry: minAngle = min * 6 deg, hourAngle = (h % 12) * 30 + min * 0.5 deg clockwise from 12.
 * Question ids xp-ck-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Toán 3 Kết nối tri thức (bài Xem đồng hồ); lời, số và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569', FACE = '#fffdf8', RIM = '#1e5b54';
  var HOUR_C = '#153b39', MIN_C = '#c2410c', BAR_BG = '#e2e8f0', BAR_FG = '#2a7b6f', MARK_C = '#b45309';

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function fmt(x) { return String(Math.round(x * 100) / 100); }
  function pad2(n) { return n < 10 ? '0' + n : String(n); }
  function hm(totalMin) {
    var h = Math.floor(totalMin / 60);
    var m = totalMin % 60;
    return { h: h, m: m };
  }
  function viTime(totalMin) {
    var t = hm(totalMin);
    return t.m === 0 ? (t.h + ' giờ') : (t.h + ' giờ ' + pad2(t.m));
  }
  function colonTime(totalMin) {
    var t = hm(totalMin);
    return t.h + ':' + pad2(t.m);
  }

  function drawClock(cx, cy, r, totalMin, tag) {
    var t = hm(totalMin);
    var minDeg = t.m * 6;
    var hourDeg = (t.h % 12) * 30 + t.m * 0.5;
    var minRad = minDeg * Math.PI / 180;
    var hourRad = hourDeg * Math.PI / 180;
    var lenH = r * 0.4;
    var lenM = r * 0.56;
    var hx2 = cx + lenH * Math.sin(hourRad);
    var hy2 = cy - lenH * Math.cos(hourRad);
    var mx2 = cx + lenM * Math.sin(minRad);
    var my2 = cy - lenM * Math.cos(minRad);

    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + FACE + '" stroke="' + RIM + '" stroke-width="3"/>';
    for (var k = 0; k < 12; k++) {
      var a = k * 30 * Math.PI / 180;
      var major = k % 3 === 0;
      var r1 = r - (major ? 10 : 6);
      var r2 = r - 2;
      s += '<line x1="' + fmt(cx + r1 * Math.sin(a)) + '" y1="' + fmt(cy - r1 * Math.cos(a)) +
        '" x2="' + fmt(cx + r2 * Math.sin(a)) + '" y2="' + fmt(cy - r2 * Math.cos(a)) +
        '" stroke="' + (major ? INK : '#94a3b8') + '" stroke-width="' + (major ? 2.5 : 1.5) + '"/>';
    }
    var nr = r - 18;
    s += T(cx, cy - nr + 7, '12', '12', { size: 20, weight: 700, fill: MUTED, anchor: 'middle' });
    s += T(cx + nr, cy + 7, '3', '3', { size: 20, weight: 700, fill: MUTED, anchor: 'middle' });
    s += T(cx, cy + nr + 7, '6', '6', { size: 20, weight: 700, fill: MUTED, anchor: 'middle' });
    s += T(cx - nr, cy + 7, '9', '9', { size: 20, weight: 700, fill: MUTED, anchor: 'middle' });

    s += '<line data-clock="' + tag + '" data-hand="hour" x1="' + cx + '" y1="' + cy +
      '" x2="' + fmt(hx2) + '" y2="' + fmt(hy2) + '" stroke="' + HOUR_C + '" stroke-width="5" stroke-linecap="round"/>';
    s += '<line data-clock="' + tag + '" data-hand="min" x1="' + cx + '" y1="' + cy +
      '" x2="' + fmt(mx2) + '" y2="' + fmt(my2) + '" stroke="' + MIN_C + '" stroke-width="3.2" stroke-linecap="round"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="' + INK + '"/>';
    return s;
  }

  function drawTimeline(startMin, durMin) {
    var winStart = Math.floor(startMin / 60) * 60;
    var winSpan = 120;
    var x0 = 30, barW = 340, yBar = 262, barH = 18;
    var xS = x0 + ((startMin - winStart) / winSpan) * barW;
    var wD = (durMin / winSpan) * barW;
    var h0 = Math.floor(winStart / 60);
    var midHourMin = winStart + 60;
    var crosses = startMin < midHourMin && (startMin + durMin) >= midHourMin;

    var s = '';
    var titleVi = crosses
      ? ('Thêm ' + durMin + ' phút (qua mốc ' + (h0 + 1) + ':00)')
      : ('Thêm ' + durMin + ' phút');
    var titleEn = crosses
      ? ('Add ' + durMin + ' min (past ' + (h0 + 1) + ':00)')
      : ('Add ' + durMin + ' min');
    s += T(200, 224, titleVi, titleEn, { size: 20, weight: 700, fill: INK, anchor: 'middle' });

    s += '<rect x="' + x0 + '" y="' + yBar + '" width="' + barW + '" height="' + barH + '" rx="4" fill="' + BAR_BG + '" stroke="#94a3b8" stroke-width="1.5"/>';
    s += '<rect data-timeline="dur" x="' + fmt(xS) + '" y="' + yBar + '" width="' + fmt(wD) + '" height="' + barH + '" rx="3" fill="' + BAR_FG + '"/>';

    for (var m = 0; m <= winSpan; m += 5) {
      var tx = x0 + (m / winSpan) * barW;
      var isHour = m % 60 === 0;
      var isQuarter = m % 15 === 0;
      var topY = isHour ? (yBar - 6) : (isQuarter ? (yBar - 2) : yBar);
      var botY = isHour ? (yBar + barH + 6) : (isQuarter ? (yBar + barH + 3) : (yBar + barH));
      s += '<line x1="' + fmt(tx) + '" y1="' + topY + '" x2="' + fmt(tx) + '" y2="' + botY +
        '" stroke="' + (isHour ? MARK_C : '#64748b') + '" stroke-width="' + (isHour ? 2.8 : 1) + '"/>';
    }
    s += T(x0, 308, h0 + ':00', h0 + ':00', { size: 20, weight: 700, fill: MUTED, anchor: 'start' });
    s += T(x0 + barW / 2, 308, (h0 + 1) + ':00', (h0 + 1) + ':00', { size: 20, weight: 700, fill: MARK_C, anchor: 'middle' });
    s += T(x0 + barW, 308, (h0 + 2) + ':00', (h0 + 2) + ':00', { size: 20, weight: 700, fill: MUTED, anchor: 'end' });
    return s;
  }

  KL.labs.define({
    lesson: 'm3-clock',
    skill: 'ck-dur',
    minutes: [1, 3, 2],
    use: B('Thử cộng thêm phút trên hai đồng hồ và thanh thời gian để thấy đủ 60 phút thì đổi sang giờ mới.',
      'Add minutes across two clocks and a timeline bar to see how 60 minutes roll over into the next hour.'),
    hero: {
      tag: B('Giờ chiếu phim', 'Movie time'),
      question: B('Phim bắt đầu lúc 7 giờ 45, dài 30 phút. Phim kết thúc lúc 8 giờ 15 hay 7 giờ 75?',
        'A movie starts at 7:45 and lasts 30 minutes. Does it end at 8:15 or 7:75?'),
      lead: B('Con thử đổi giờ bắt đầu và thời lượng rồi nhìn kim phút quay qua số 12 nhé!',
        'Try changing the start time and duration, and watch the minute hand pass 12!')
    },
    base: {
      text: B('Đồng hồ đang chỉ 7 giờ 45 (kim giờ gần số 8, kim phút chỉ số 9). Phim dài 30 phút nữa mới hết.',
        'The clock shows 7:45 (hour hand near 8, minute hand at 9). The movie runs for 30 more minutes.'),
      draw: function () {
        return svg(400, 228,
          T(200, 26, 'Bắt đầu: 7 giờ 45', 'Start: 7:45', { size: 22, weight: 700, fill: INK, anchor: 'middle' }) +
          drawClock(200, 140, 72, 465, 'base'));
      },
      alt: B('Mặt đồng hồ kim chỉ 7 giờ 45: kim giờ gần số 8, kim phút chỉ số 9.',
        'An analog clock showing 7:45: hour hand near 8, minute hand pointing to 9.')
    },
    predict: {
      question: B('7 giờ 45 cộng thêm 30 phút thì thành mấy giờ?',
        'What time is 30 minutes after 7:45?'),
      options: [
        B('8 giờ 15', '8:15'),
        B('7 giờ 75', '7:75'),
        B('8 giờ 45', '8:45')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi giờ bắt đầu và thời lượng', 'Change start time and duration'),
      keep: B('Giữ nguyên quy tắc 1 giờ = 60 phút: mỗi lần kim phút qua số 12 là tăng thêm 1 giờ và phút quay về 00.',
        'Keep 1 hour = 60 minutes: each time the minute hand passes 12, the hour increases by 1 and minutes reset to 00.'),
      controls: [
        {
          id: 'start', kind: 'choice',
          label: B('Giờ bắt đầu', 'Start time'),
          values: [450, 465, 530], start: 465,
          text: function (m) { return B(viTime(m), colonTime(m)); },
          spec: {
            change: B('mốc giờ bắt đầu', 'starting clock time'),
            unit: B('giờ và phút', 'hours and minutes'),
            range: B('7 giờ 30, 7 giờ 45 hoặc 8 giờ 50', '7:30, 7:45, or 8:50'),
            keep: B('thời lượng đã chọn và 1 giờ = 60 phút', 'chosen duration and 1 hour = 60 minutes'),
            rule: B('càng gần giờ đúng thì chỉ cần cộng ít phút là đã sang giờ mới', 'closer to the next hour, fewer minutes trigger an hour rollover')
          }
        },
        {
          id: 'dur', kind: 'range',
          label: B('Thời lượng thêm (phút)', 'Added duration (minutes)'),
          values: [10, 15, 20, 30, 45, 60], start: 30,
          text: function (d) { return B(d + ' phút', d + ' min'); },
          spec: {
            change: B('số phút cộng thêm', 'minutes added'),
            unit: B('phút', 'minutes'),
            range: B('10, 15, 20, 30, 45 hoặc 60 phút', '10, 15, 20, 30, 45, or 60 minutes'),
            keep: B('giờ bắt đầu và 1 giờ = 60 phút', 'start time and 1 hour = 60 minutes'),
            rule: B('cộng tới 60 phút thì đổi thành 1 giờ, phần dư giữ lại ở phút', 'every 60 minutes converts to 1 hour, leaving the remainder as minutes')
          }
        }
      ],
      draw: function (v) {
        var endMin = v.start + v.dur;
        var s = T(102, 26, 'Bắt đầu ' + colonTime(v.start), 'Start ' + colonTime(v.start), { size: 21, weight: 700, fill: INK, anchor: 'middle' });
        s += T(298, 26, 'Kết thúc ' + colonTime(endMin), 'End ' + colonTime(endMin), { size: 21, weight: 700, fill: BAR_FG, anchor: 'middle' });
        s += drawClock(102, 130, 66, v.start, 'start');
        s += '<line x1="178" y1="130" x2="216" y2="130" stroke="' + INK + '" stroke-width="3"/>';
        s += '<polygon points="216,124 226,130 216,136" fill="' + INK + '"/>';
        s += drawClock(298, 130, 66, endMin, 'end');
        s += drawTimeline(v.start, v.dur);
        return svg(400, 324, s);
      },
      alt: function (v) {
        var endMin = v.start + v.dur;
        return B('Hai đồng hồ: bắt đầu lúc ' + viTime(v.start) + ', cộng ' + v.dur + ' phút thành ' + viTime(endMin) + ', kèm thanh thời gian.',
          'Two clocks: start at ' + colonTime(v.start) + ', add ' + v.dur + ' minutes to reach ' + colonTime(endMin) + ', with a timeline bar.');
      },
      readout: function (v) {
        var endMin = v.start + v.dur;
        var sT = hm(v.start), eT = hm(endMin);
        var toNext = 60 - sT.m;
        var stepVi, stepEn;
        if (v.dur >= toNext) {
          var rem = v.dur - toNext;
          stepVi = 'Tách ' + v.dur + ' phút = ' + toNext + ' phút (tới ' + (sT.h + 1) + ' giờ) + ' + rem + ' phút.';
          stepEn = 'Split ' + v.dur + ' min = ' + toNext + ' min (to ' + (sT.h + 1) + ':00) + ' + rem + ' min.';
        } else {
          stepVi = 'Chưa vượt mốc ' + (sT.h + 1) + ' giờ: ' + sT.m + ' + ' + v.dur + ' = ' + eT.m + ' phút.';
          stepEn = 'Before ' + (sT.h + 1) + ':00: ' + sT.m + ' + ' + v.dur + ' = ' + eT.m + ' minutes.';
        }
        return [
          B(viTime(v.start) + ' + ' + v.dur + ' phút = ' + viTime(endMin) + '.',
            colonTime(v.start) + ' + ' + v.dur + ' min = ' + colonTime(endMin) + '.'),
          B(stepVi, stepEn)
        ];
      }
    },
    explain: {
      title: B('Đủ 60 phút thì sang giờ mới', 'Sixty minutes roll into the next hour'),
      lines: [
        B('Một giờ chỉ có 60 phút, nên phút không bao giờ viết là 75.',
          'An hour has only 60 minutes, so minutes are never written as 75.'),
        B('Cách tính nhanh là tách quãng thời gian tại giờ đúng: từ 7 giờ 45 đến 8 giờ là 15 phút, còn dư 15 phút nữa thành 8 giờ 15.',
          'A fast way is to bridge the whole hour: 7:45 to 8:00 takes 15 minutes, leaving 15 more minutes to reach 8:15.'),
        B('Khi kim phút quay qua số 12, số giờ tăng thêm 1 và số phút bắt đầu đếm lại từ 00.',
          'When the minute hand crosses 12, the hour increases by 1 and minutes count again from 00.')
      ],
      limit: B('Cách tính này dùng khi hai mốc cùng trong nửa ngày; nếu qua 12 giờ trưa hoặc 12 giờ đêm cần xem rõ sáng hay chiều.',
        'This works within the same half-day; crossing noon or midnight requires tracking AM and PM.')
    },
    transfer: [
      {
        id: 'xp-ck-span',
        question: B('Tiết vẽ bắt đầu lúc 9 giờ 40 và kết thúc lúc 10 giờ 10. Tiết vẽ kéo dài bao lâu?',
          'Art class starts at 9:40 and ends at 10:10. How long does the class last?'),
        options: [
          { text: B('30 phút', '30 minutes') },
          { text: B('70 phút (lấy 1010 trừ 940)', '70 minutes (subtracting 940 from 1010)'),
            hint: B('Giờ và phút không trừ như số có ba, bốn chữ số vì 1 giờ chỉ có 60 phút. Hãy đếm từ 9 giờ 40 tới 10 giờ, rồi cộng thêm phần sau 10 giờ.',
              'Hours and minutes do not subtract like base-10 numbers because 1 hour is 60 minutes. Count from 9:40 to 10:00, then add the minutes after 10:00.') },
          { text: B('20 phút', '20 minutes'),
            hint: B('20 phút mới đưa từ 9 giờ 40 tới đúng 10 giờ. Sau 10 giờ tiết vẽ còn kéo dài thêm bao nhiêu phút nữa?',
              '20 minutes only gets from 9:40 to 10:00. How many more minutes pass after 10:00?') },
          { text: B('40 phút', '40 minutes'),
            hint: B('Từ 9 giờ 40 tới 10 giờ cần 20 phút, từ 10 giờ tới 10 giờ 10 cần 10 phút. Cộng hai khoảng đó lại được mấy?',
              'From 9:40 to 10:00 is 20 minutes, and from 10:00 to 10:10 is 10 minutes. What is their sum?') }
        ],
        correct: 0,
        proof: B('Từ 9 giờ 40 đến 10 giờ là 20 phút; từ 10 giờ đến 10 giờ 10 là 10 phút; tổng cộng 20 + 10 = 30 phút.',
          'From 9:40 to 10:00 is 20 minutes; from 10:00 to 10:10 is 10 minutes; total 20 + 10 = 30 minutes.')
      },
      {
        id: 'xp-ck-wrap',
        question: B('Xe buýt rời bến lúc 6 giờ 50 và chạy hết 25 phút. Xe tới trạm lúc mấy giờ?',
          'A bus leaves the station at 6:50 and travels for 25 minutes. What time does it arrive?'),
        options: [
          { text: B('7 giờ 15', '7:15') },
          { text: B('6 giờ 75', '6:75'),
            hint: B('Số phút không vượt quá 59: khi 50 cộng 25 được 75 phút, con đổi 60 phút thành 1 giờ rồi xem còn dư mấy phút nhé.',
              'Minutes never exceed 59: when 50 + 25 gives 75 minutes, convert 60 minutes into 1 hour and check how many minutes remain.') },
          { text: B('7 giờ 25 (tăng 1 giờ rồi giữ 25 phút)', '7:25 (add 1 hour and keep 25 minutes)'),
            hint: B('Trong 25 phút đó, xe đã dùng mất 10 phút để đi từ 6 giờ 50 tới 7 giờ. Sau 7 giờ chỉ còn lại bao nhiêu phút?',
              'Out of the 25 minutes, 10 minutes are used getting from 6:50 to 7:00. How many minutes remain after 7:00?') },
          { text: B('7 giờ 05', '7:05'),
            hint: B('Từ 6 giờ 50 tới 7 giờ hết 10 phút. Lấy 25 trừ 10 thì sau 7 giờ còn mấy phút?',
              'From 6:50 to 7:00 uses 10 minutes. Subtract 10 from 25 to find the minutes after 7:00.') }
        ],
        correct: 0,
        proof: B('6 giờ 50 + 10 phút = 7 giờ; còn 25 − 10 = 15 phút nữa nên xe tới trạm lúc 7 giờ 15.',
          '6:50 + 10 min = 7:00; 25 - 10 = 15 min left, so the bus arrives at 7:15.')
      },
      {
        id: 'xp-ck-face',
        question: B('Nhìn đồng hồ lúc bắt đầu tập bơi. Buổi tập kéo dài 20 phút thì kết thúc lúc mấy giờ?',
          'Look at the clock when swim practice starts. If practice lasts 20 minutes, what time does it end?'),
        draw: function () {
          return svg(400, 228,
            T(200, 26, 'Lúc bắt đầu tập bơi', 'When practice starts', { size: 22, weight: 700, fill: INK, anchor: 'middle' }) +
            drawClock(200, 140, 72, 650, 'q3-start'));
        },
        alt: B('Đồng hồ kim chỉ lúc bắt đầu là 10 giờ 50: kim giờ gần số 11, kim phút chỉ số 10.',
          'An analog clock showing the start time 10:50: hour hand near 11, minute hand pointing to 10.'),
        options: [
          { text: B('11 giờ 10', '11:10') },
          { text: B('10 giờ 70 (cộng thẳng 50 với 20)', '10:70 (adding 50 and 20 directly)'),
            hint: B('Khi kim phút đi từ số 10 qua số 12 là đã sang giờ mới, 60 phút đổi thành 1 giờ rồi phần dư mới là số phút.',
              'When the minute hand moves from 10 past 12, a new hour starts: 60 minutes become 1 hour and only the remainder stays as minutes.') },
          { text: B('11 giờ 20', '11:20'),
            hint: B('Từ 10 giờ 50 tới 11 giờ đã mất 10 phút trong tổng 20 phút. Sau 11 giờ chỉ còn thêm bao nhiêu phút?',
              'From 10:50 to 11:00 already uses 10 of the 20 minutes. How many minutes are left after 11:00?') },
          { text: B('10 giờ 30', '10:30'),
            hint: B('Buổi tập diễn ra sau giờ bắt đầu nên phải cộng thêm 20 phút chứ không trừ đi.',
              'Practice happens after the start time, so add 20 minutes instead of subtracting.') }
        ],
        correct: 0,
        proof: B('Đồng hồ chỉ 10 giờ 50. Cộng 10 phút tới 11 giờ, còn 10 phút nữa nên kết thúc lúc 11 giờ 10.',
          'The clock shows 10:50. Adding 10 minutes reaches 11:00, and the remaining 10 minutes give 11:10.')
      }
    ],
    done: B('Khi tính giờ qua một giờ đúng, tách thời gian tại giờ đúng hoặc đổi 60 phút thành 1 giờ.',
      'To calculate time across a whole hour, convert 60 minutes to 1 hour or split the duration at the whole hour.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
