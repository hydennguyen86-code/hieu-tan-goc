/* Phòng thử · Toán 3 · m3-clock-plan · bài m3-clock · kỹ năng ck-dur (Lô VD-1).
 * Backward planning: show starts 8:00 (480), arrive 15 min early -> 7:45 (465).
 * Controls: leave in [425, 435, 445, 450, 460] (7:05..7:40), travel in [15, 20, 30] min -> 15 combos.
 * Arrival = leave + travel. Statuses: <=465 on time to change (===465 exact); 466..480 on time for show only; >480 late.
 * SVG: timeline 7:00..8:15 (4 px/min), proportional colored travel bar, two small analog clocks (hands never overlap numerals).
 * Question ids xp-cp-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Toán 3 Kết nối tri thức (Thực hành xem đồng hồ, Bài toán liên quan đến thời gian), REPO-GOC commit 8f71218 (js/labs/m3-clock.js cho công thức kim đồng hồ); lời, số và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569', OK = '#15803d', WARN = '#b45309', LATE = '#b91c1c', BLUE = '#2563eb';
  var ARRIVE_NEED = 465; // 7:45
  var SHOW_START = 480;  // 8:00
  var AXIS_START = 420;  // 7:00
  var AXIS_END = 495;    // 8:15
  var AXIS_X0 = 50;      // 4 px per minute -> 300 px wide (50..350)
  var PX_PER_MIN = 4;

  function pad2(n) { return n < 10 ? '0' + n : String(n); }
  function fmtVi(totalMin) {
    var h = Math.floor(totalMin / 60);
    var m = totalMin % 60;
    return h + ' giờ ' + pad2(m);
  }
  function fmtEn(totalMin) {
    var h = Math.floor(totalMin / 60);
    var m = totalMin % 60;
    return h + ':' + pad2(m);
  }
  function fmtNum(x) { return String(Math.round(x * 100) / 100); }
  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function xOf(totalMin) { return AXIS_X0 + (totalMin - AXIS_START) * PX_PER_MIN; }

  function statusOf(arrive) {
    if (arrive < ARRIVE_NEED) return 'early';
    if (arrive === ARRIVE_NEED) return 'exact';
    if (arrive <= SHOW_START) return 'show_only';
    return 'late';
  }

  function statusColor(st) {
    if (st === 'early' || st === 'exact') return OK;
    if (st === 'show_only') return WARN;
    return LATE;
  }

  function drawClock(cx, cy, r, totalMin, tag) {
    var h = Math.floor(totalMin / 60) % 12;
    var m = totalMin % 60;
    var angH = (h + m / 60) * 30 - 90;
    var angM = m * 6 - 90;
    var radH = angH * Math.PI / 180;
    var radM = angM * Math.PI / 180;
    var lenH = r * 0.4;
    var lenM = r * 0.56;
    var hx = cx + lenH * Math.cos(radH);
    var hy = cy + lenH * Math.sin(radH);
    var mx = cx + lenM * Math.cos(radM);
    var my = cy + lenM * Math.sin(radM);

    var s = '<g data-clock="' + tag + '" data-minutes="' + totalMin + '">';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fffdf8" stroke="' + INK + '" stroke-width="2.5"/>';
    for (var i = 0; i < 12; i++) {
      var a = (i * 30 - 90) * Math.PI / 180;
      var major = (i % 3 === 0);
      var r1 = r - (major ? 7 : 5);
      var r2 = r - 2;
      s += '<line x1="' + fmtNum(cx + r1 * Math.cos(a)) + '" y1="' + fmtNum(cy + r1 * Math.sin(a)) +
        '" x2="' + fmtNum(cx + r2 * Math.cos(a)) + '" y2="' + fmtNum(cy + r2 * Math.sin(a)) +
        '" stroke="' + (major ? INK : '#94a3b8') + '" stroke-width="' + (major ? 2.2 : 1.4) + '"/>';
    }
    var nr = r - 17;
    var nums = [
      { n: '12', x: cx, y: cy - nr + 7 },
      { n: '3', x: cx + nr - 1, y: cy + 7 },
      { n: '6', x: cx, y: cy + nr + 7 },
      { n: '9', x: cx - nr + 1, y: cy + 7 }
    ];
    for (var k = 0; k < nums.length; k++) {
      s += '<text x="' + fmtNum(nums[k].x) + '" y="' + fmtNum(nums[k].y) +
        '" font-size="22" font-weight="700" fill="' + INK + '" text-anchor="middle">' + nums[k].n + '</text>';
    }
    s += '<line data-hand="hour" x1="' + cx + '" y1="' + cy + '" x2="' + fmtNum(hx) + '" y2="' + fmtNum(hy) +
      '" stroke="' + INK + '" stroke-width="4.5" stroke-linecap="round"/>';
    s += '<line data-hand="minute" x1="' + cx + '" y1="' + cy + '" x2="' + fmtNum(mx) + '" y2="' + fmtNum(my) +
      '" stroke="' + BLUE + '" stroke-width="3" stroke-linecap="round"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="' + INK + '"/>';
    s += '</g>';
    return s;
  }

  function drawTimelineBase(axisY) {
    var s = '';
    // Upper marker labels placed cleanly above dashed lines (no line crosses text)
    s += T(182, 72, 'Có mặt', 'Arrive', { size: 22, weight: 700, fill: OK, anchor: 'middle' });
    s += T(316, 72, 'Bắt đầu', 'Start', { size: 22, weight: 700, fill: LATE, anchor: 'middle' });

    // Dashed vertical markers strictly between labels (y=102..142)
    var xNeed = xOf(ARRIVE_NEED);
    var xShow = xOf(SHOW_START);
    s += '<line data-marker="need" x1="' + xNeed + '" y1="102" x2="' + xNeed + '" y2="142" stroke="' + OK + '" stroke-width="2.5" stroke-dasharray="5 4"/>';
    s += '<line data-marker="show" x1="' + xShow + '" y1="102" x2="' + xShow + '" y2="142" stroke="' + LATE + '" stroke-width="2.5" stroke-dasharray="5 4"/>';

    // Main horizontal axis
    s += '<line x1="' + AXIS_X0 + '" y1="' + axisY + '" x2="' + xOf(AXIS_END) + '" y2="' + axisY + '" stroke="' + INK + '" stroke-width="3"/>';

    // 5-minute ticks from 7:00 to 8:15
    for (var m = AXIS_START; m <= AXIS_END; m += 5) {
      var tx = xOf(m);
      var major = (m % 15 === 0);
      var th = major ? 9 : 5;
      s += '<line x1="' + tx + '" y1="' + (axisY - th) + '" x2="' + tx + '" y2="' + (axisY + th) + '" stroke="' + INK + '" stroke-width="' + (major ? 2.2 : 1.4) + '"/>';
    }

    // Bottom axis time labels (4 non-overlapping ticks at size 22)
    var tickLabels = [
      { m: 420, txt: '7:00', col: MUTED },
      { m: 465, txt: '7:45', col: OK },
      { m: 480, txt: '8:00', col: LATE },
      { m: 495, txt: '8:15', col: MUTED }
    ];
    for (var i = 0; i < tickLabels.length; i++) {
      var tl = tickLabels[i];
      s += '<text x="' + xOf(tl.m) + '" y="' + (axisY + 46) + '" font-size="22" font-weight="700" fill="' + tl.col + '" text-anchor="middle">' + tl.txt + '</text>';
    }
    return s;
  }

  KL.labs.define({
    id: 'm3-clock-plan',
    lesson: 'm3-clock',
    skill: 'ck-dur',
    minutes: [1, 3, 2],
    use: B('Tính lùi giờ rời nhà từ giờ phải có mặt (7 giờ 45) thay vì giờ bắt đầu (8 giờ 00) khi biết thời gian đi đường.',
      'Plan the latest departure time by counting back from the required arrival time (7:45) instead of the show start (8:00).'),
    hero: {
      tag: B('Lập kế hoạch giờ đi', 'Planning when to leave'),
      question: B('Buổi văn nghệ bắt đầu lúc 8 giờ. Con phải rời nhà lúc mấy giờ để kịp?',
        'The school show starts at 8:00. What time must you leave home to be on time?'),
      lead: B('Đổi giờ rời nhà và thời gian đi đường để xem khi nào Na kịp thay trang phục trước buổi diễn.',
        'Change the leave time and travel time to see when Na arrives in time to change costumes.')
    },
    base: {
      text: B('Buổi văn nghệ bắt đầu lúc 8 giờ 00. Các bạn diễn phải có mặt trước 15 phút (lúc 7 giờ 45) để thay trang phục. Từ nhà Na đến trường đi bộ mất 20 phút.',
        'The show starts at 8:00. Performers must arrive 15 minutes early (by 7:45) to change costumes. Walking from Na’s home to school takes 20 minutes.'),
      draw: function () {
        var s = T(200, 24, 'Lịch buổi văn nghệ sáng nay', 'This morning’s show schedule', { size: 22, weight: 700, fill: INK, anchor: 'middle' });
        s += drawTimelineBase(122);
        s += '<rect x="52" y="192" width="296" height="62" rx="12" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>';
        s += T(200, 218, 'Đi bộ tới trường: 20 phút', 'Walk to school: 20 min', { size: 22, weight: 700, fill: BLUE, anchor: 'middle' });
        return svg(400, 270, s);
      },
      alt: B('Trục thời gian từ 7:00 đến 8:15 có mốc có mặt 7:45, mốc bắt đầu 8:00 và ghi chú đi bộ 20 phút.',
        'Timeline from 7:00 to 8:15 with 7:45 arrival marker, 8:00 start marker, and a 20-minute walk note.')
    },
    predict: {
      question: B('Na tính "8 giờ trừ 20 phút là 7 giờ 40" rồi rời nhà lúc 7 giờ 40. Na có kịp thay trang phục không?',
        'Na calculates "8:00 minus 20 minutes is 7:40" and leaves at 7:40. Is Na on time to change costumes?'),
      options: [
        B('Không kịp thay trang phục', 'Too late to change costumes'),
        B('Kịp thay trang phục', 'On time to change costumes'),
        B('Vừa kịp thay trang phục', 'Just on time to change costumes')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi giờ rời nhà và thời gian đi đường', 'Change leave time and travel time'),
      keep: B('Giữ nguyên giờ phải có mặt là 7 giờ 45 và giờ bắt đầu buổi văn nghệ là 8 giờ 00.',
        'Keep the required arrival time at 7:45 and the show start time at 8:00.'),
      controls: [
        {
          id: 'leave', kind: 'range',
          label: B('Giờ rời nhà', 'Leave home'),
          values: [425, 435, 445, 450, 460], start: 460,
          text: function (m) { return B(fmtVi(m), fmtEn(m)); },
          spec: {
            change: B('giờ Na bắt đầu rời khỏi nhà', 'time Na leaves home'),
            unit: B('giờ và phút', 'hours and minutes'),
            range: B('7 giờ 05 đến 7 giờ 40', '7:05 to 7:40'),
            keep: B('thời gian đi đường đang chọn, mốc có mặt 7 giờ 45 và giờ diễn 8 giờ 00', 'selected travel time, 7:45 arrival target, and 8:00 show start'),
            rule: B('rời nhà sớm hơn bao nhiêu phút thì tới trường sớm hơn bấy nhiêu phút', 'leaving earlier by a number of minutes shifts arrival earlier by the same amount')
          }
        },
        {
          id: 'travel', kind: 'range',
          label: B('Thời gian đi đường', 'Travel time'),
          values: [15, 20, 30], start: 20,
          text: function (m) { return B(m + ' phút', m + ' min'); },
          spec: {
            change: B('số phút đi từ nhà tới trường', 'minutes spent traveling to school'),
            unit: B('phút', 'minutes'),
            range: B('15 phút, 20 phút hoặc 30 phút', '15, 20, or 30 minutes'),
            keep: B('giờ rời nhà đang chọn, mốc có mặt 7 giờ 45 và giờ diễn 8 giờ 00', 'selected leave time, 7:45 arrival target, and 8:00 show start'),
            rule: B('đi đường lâu hơn thì giờ tới trường bị đẩy muộn hơn đúng bằng số phút tăng thêm', 'longer travel pushes arrival later by the added minutes')
          }
        }
      ],
      draw: function (v) {
        var arrive = v.leave + v.travel;
        var st = statusOf(arrive);
        var col = statusColor(st);
        var hVi = (st === 'early' || st === 'exact')
          ? 'Kịp thay trang phục'
          : (st === 'show_only' ? 'Không kịp thay trang phục' : 'Trễ buổi văn nghệ');
        var hEn = (st === 'early' || st === 'exact')
          ? 'On time to change'
          : (st === 'show_only' ? 'Too late to change' : 'Late for the show');

        var s = T(200, 24, hVi, hEn, { size: 22, weight: 700, fill: col, anchor: 'middle' });
        var axisY = 122;
        s += drawTimelineBase(axisY);

        // Proportional colored travel bar
        var bx = xOf(v.leave);
        var bw = v.travel * PX_PER_MIN;
        s += '<rect data-travel-bar="1" data-leave="' + v.leave + '" data-arrive="' + arrive + '" x="' + bx + '" y="' + (axisY - 12) +
          '" width="' + bw + '" height="24" rx="6" fill="' + col + '" opacity="0.82"/>';
        s += '<circle cx="' + bx + '" cy="' + axisY + '" r="5" fill="#ffffff" stroke="' + col + '" stroke-width="2.5"/>';
        s += '<circle cx="' + (bx + bw) + '" cy="' + axisY + '" r="5" fill="#ffffff" stroke="' + col + '" stroke-width="2.5"/>';

        // Two small analog clocks
        s += T(104, 198, 'Rời nhà', 'Leave', { size: 22, weight: 700, fill: INK, anchor: 'middle' });
        s += T(296, 198, 'Tới trường', 'Arrive', { size: 22, weight: 700, fill: col, anchor: 'middle' });
        s += drawClock(104, 304, 70, v.leave, 'leave');
        s += drawClock(296, 304, 70, arrive, 'arrive');
        s += T(104, 402, fmtVi(v.leave), fmtEn(v.leave), { size: 22, weight: 700, fill: INK, anchor: 'middle' });
        s += T(296, 402, fmtVi(arrive), fmtEn(arrive), { size: 22, weight: 700, fill: col, anchor: 'middle' });
        return svg(400, 440, s);
      },
      alt: function (v) {
        var arrive = v.leave + v.travel;
        return B('Trục thời gian và hai mặt đồng hồ: rời nhà lúc ' + fmtVi(v.leave) + ', đi ' + v.travel + ' phút, tới trường lúc ' + fmtVi(arrive) + '.',
          'Timeline and two clocks: leave at ' + fmtEn(v.leave) + ', travel ' + v.travel + ' min, arrive at ' + fmtEn(arrive) + '.');
      },
      readout: function (v) {
        var arrive = v.leave + v.travel;
        var st = statusOf(arrive);
        var line1 = B('Rời nhà lúc ' + fmtVi(v.leave) + ', đi ' + v.travel + ' phút → tới trường lúc ' + fmtVi(arrive) + '.',
          'Leave at ' + fmtEn(v.leave) + ', travel ' + v.travel + ' min -> arrive at ' + fmtEn(arrive) + '.');
        var line2;
        if (st === 'early') {
          var spare = ARRIVE_NEED - arrive;
          line2 = B('Kịp thay trang phục (sớm hơn 7 giờ 45 là ' + spare + ' phút).',
            'On time to change costumes (' + spare + ' min before 7:45).');
        } else if (st === 'exact') {
          line2 = B('Kịp thay trang phục: tới đúng 7 giờ 45, vừa kịp, không dư phút nào.',
            'On time to change costumes: arrives at 7:45, just on time with no minutes to spare.');
        } else if (st === 'show_only') {
          line2 = B('Kịp buổi diễn nhưng không kịp thay trang phục (đã qua mốc 7 giờ 45).',
            'On time for the show, but too late to change costumes (past 7:45).');
        } else {
          var lateBy = arrive - SHOW_START;
          line2 = B('Trễ buổi diễn ' + lateBy + ' phút (qua cả mốc 8 giờ 00).',
            'Late for the show by ' + lateBy + ' min (past 8:00).');
        }
        return [line1, line2];
      }
    },
    explain: {
      title: B('Muốn biết giờ rời nhà muộn nhất, hãy lùi từ giờ phải có mặt', 'To find the latest leave time, count back from the required arrival time'),
      lines: [
        B('Buổi văn nghệ bắt đầu lúc 8 giờ 00 nhưng phải có mặt trước 15 phút để thay trang phục, nên mốc cần tới trường là 7 giờ 45.',
          'The show starts at 8:00, but arriving 15 minutes early to change means the target arrival time is 7:45.'),
        B('Lùi từ 7 giờ 45 đi 20 phút đi bộ: 7 giờ 45 trừ 20 phút là 7 giờ 25. Rời nhà lúc 7 giờ 25 là vừa kịp, không dư phút nào.',
          'Count back 20 minutes from 7:45: 7:45 minus 20 minutes is 7:25. Leaving at 7:25 arrives right on time with no spare minutes.'),
        B('Na lùi từ 8 giờ 00 nên tới đúng 8 giờ 00: kịp buổi diễn nhưng không còn thời gian thay trang phục.',
          'Na counted back from 8:00 and arrived at 8:00: on time for the show, but with no time to change.')
      ],
      limit: B('Phép tính này đúng khi thời gian đi đường đúng như dự tính. Ngoài thực tế có thể gặp mưa hoặc tắc đường nên thường rời nhà sớm hơn vài phút.',
        'This calculation holds when travel takes the expected time. In real life, rain or traffic can slow you down, so leaving a few minutes earlier helps.')
    },
    transfer: [
      {
        id: 'xp-cp-class',
        question: B('Tiết học bắt đầu lúc 7 giờ 30. Lớp cần có mặt trước 10 phút và đạp xe từ nhà mất 25 phút. Con phải rời nhà muộn nhất lúc mấy giờ?',
          'Class starts at 7:30. Students must arrive 10 minutes early, and biking takes 25 minutes. What is the latest time to leave home?'),
        options: [
          { text: B('6 giờ 55', '6:55') },
          { text: B('7 giờ 05', '7:05'),
            hint: B('7 giờ 05 là lúc lùi 25 phút từ 7 giờ 30. Con đã tính thêm 10 phút phải có mặt trước chưa?',
              '7:05 is 25 minutes before 7:30. Have you also counted the 10 minutes needed to arrive early?') },
          { text: B('7 giờ 20', '7:20'),
            hint: B('7 giờ 20 là giờ cần có mặt ở trường. Con cần lùi thêm 25 phút đạp xe nữa.',
              '7:20 is the time you must arrive at school. Now count back 25 more minutes for biking.') },
          { text: B('7 giờ 00', '7:00'),
            hint: B('Từ 7 giờ 00 đến giờ phải có mặt 7 giờ 20 là bao nhiêu phút? So với 25 phút đạp xe đã đủ chưa?',
              'How many minutes is it from 7:00 to the 7:20 arrival time? Is that enough for the 25-minute bike ride?') }
        ],
        correct: 0,
        proof: B('Bước 1: Giờ phải có mặt là 7 giờ 30 trừ 10 phút = 7 giờ 20. Bước 2: Lùi 25 phút từ 7 giờ 20 (lùi 20 phút tới 7 giờ 00, lùi thêm 5 phút) được 6 giờ 55.',
          'Step 1: Required arrival time is 7:30 - 10 min = 7:20. Step 2: Count back 25 min from 7:20 (20 min to 7:00, then 5 more min) to get 6:55.')
      },
      {
        id: 'xp-cp-error',
        question: B('Trận bóng bắt đầu lúc 5 giờ chiều, cần khởi động trước 20 phút và đi từ nhà mất 15 phút. Bin nói rời nhà lúc 4 giờ 45 là kịp. Nhận xét nào đúng?',
          'A match starts at 5:00 p.m., requires a 20-minute warm-up beforehand, and takes 15 minutes to reach. Bin says leaving at 4:45 is on time. Which statement is right?'),
        options: [
          { text: B('Bin sai, cần rời nhà muộn nhất lúc 4 giờ 25', 'Bin is wrong; leave by 4:25 at the latest') },
          { text: B('Bin đúng, rời nhà lúc 4 giờ 45 là kịp khởi động', 'Bin is right; leaving at 4:45 fits the warm-up'),
            hint: B('Nếu rời nhà lúc 4 giờ 45 và đi 15 phút thì Bin tới sân lúc 5 giờ 00. Khi đó còn thời gian khởi động không?',
              'If Bin leaves at 4:45 and travels 15 minutes, Bin arrives at 5:00. Is there any time left to warm up?') },
          { text: B('Bin sai, cần rời nhà muộn nhất lúc 4 giờ 40', 'Bin is wrong; leave by 4:40 at the latest'),
            hint: B('4 giờ 40 là giờ phải có mặt để khởi động. Con cần lùi thêm 15 phút đi đường từ nhà nữa.',
              '4:40 is the time to arrive for warm-up. You still need to count back the 15-minute trip.') },
          { text: B('Bin sai, cần rời nhà muộn nhất lúc 4 giờ 35', 'Bin is wrong; leave by 4:35 at the latest'),
            hint: B('Nếu rời nhà lúc 4 giờ 35 rồi đi 15 phút thì tới sân lúc mấy giờ? Khi đó còn đủ 20 phút khởi động trước 5 giờ không?',
              'If you leave at 4:35 and travel 15 minutes, what time do you reach the field? Is there a full 20 minutes to warm up before 5:00?') }
        ],
        correct: 0,
        proof: B('Bước 1: Cần có mặt trước trận 20 phút, tức là 5 giờ 00 trừ 20 phút = 4 giờ 40. Bước 2: Lùi 15 phút đi đường: 4 giờ 40 trừ 15 phút = 4 giờ 25. Bin quên trừ thời gian khởi động.',
          'Step 1: Arrive 20 min early -> 5:00 - 20 min = 4:40. Step 2: Count back 15 min travel -> 4:40 - 15 min = 4:25. Bin forgot the warm-up time.')
      },
      {
        id: 'xp-cp-detour',
        question: B('Na rời nhà lúc 7 giờ 25 để kịp có mặt lúc 7 giờ 45 trước buổi văn nghệ 8 giờ 00. Hôm nay đường sửa nên đi bộ 20 phút và phải đi vòng thêm 10 phút. Na tới trường sẽ thế nào?',
          'Na leaves at 7:25 to arrive by 7:45 before the 8:00 show. Roadwork adds 10 minutes to the 20-minute walk. What happens when Na arrives?'),
        options: [
          { text: B('Tới lúc 7 giờ 55, kịp buổi diễn nhưng không kịp thay trang phục', 'Arrives at 7:55, in time for the show but too late to change') },
          { text: B('Tới lúc 7 giờ 45, vừa kịp thay trang phục trước buổi diễn', 'Arrives at 7:45, just in time to change before the show'),
            hint: B('Hôm nay Na không chỉ đi 20 phút mà còn đi vòng thêm 10 phút nữa. Tổng thời gian đi đường là bao nhiêu phút?',
              'Today Na walks 20 minutes plus a 10-minute detour. What is the total travel time?') },
          { text: B('Tới lúc 8 giờ 05, trễ cả buổi văn nghệ lẫn giờ thay trang phục', 'Arrives at 8:05, late for both the show and changing'),
            hint: B('Tổng thời gian đi là 20 + 10 = 30 phút. Từ 7 giờ 25 cộng thêm 30 phút có vượt qua 8 giờ 00 không?',
              'Total travel is 20 + 10 = 30 minutes. Does 7:25 plus 30 minutes pass 8:00?') },
          { text: B('Tới lúc 7 giờ 55, vẫn kịp thay trang phục trước buổi diễn', 'Arrives at 7:55, still in time to change before the show'),
            hint: B('So sánh giờ tới 7 giờ 55 với mốc có mặt 7 giờ 45 và mốc bắt đầu 8 giờ 00 xem Na đã qua mốc nào.',
              'Compare 7:55 with the 7:45 arrival target and the 8:00 show start to see which deadline passed.') }
        ],
        correct: 0,
        proof: B('Bước 1: Tổng thời gian đi đường là 20 + 10 = 30 phút. Bước 2: 7 giờ 25 cộng 30 phút = 7 giờ 55. Mốc 7 giờ 55 đã qua 7 giờ 45 nhưng trước 8 giờ 00 nên kịp buổi diễn nhưng không kịp thay trang phục.',
          'Step 1: Total travel is 20 + 10 = 30 min. Step 2: 7:25 + 30 min = 7:55, which is past 7:45 but before 8:00, so Na makes the show but misses changing time.')
      }
    ],
    done: B('Muốn tính giờ rời nhà muộn nhất, luôn lùi thời gian đi đường từ giờ phải có mặt chứ không lùi từ giờ bắt đầu.',
      'To find the latest time to leave, always count back travel time from the required arrival time, not the start time.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
