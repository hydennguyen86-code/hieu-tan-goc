/* Phòng thử · TNXH 3 · s3-pulse-window · bài s3-pulse-count · kỹ năng s3-pc-count (Lô VD-3).
 * Is counting pulse for 6 seconds and multiplying by 10 as reliable as counting longer? (Simulated data: "Số giả sử").
 * True heart rate after light jogging: 120 bpm (2 beats/sec).
 * Controls: window in [6, 10, 15, 30, 60] (multipliers 10, 6, 4, 2, 1) x miss in ['exact', 'miss1'] -> 10 combos.
 * Equal case: when miss === 'exact', ALL 5 windows yield 120 bpm.
 * When miss === 'miss1', error = 1 * multiplier (10, 6, 4, 2, 1 bpm).
 * Grade 3 rules: all vi text font-size >= 22 in 400 px viewBox; no %, no decimals, no >=/<=.
 * Question ids xp-pw-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK TNXH 3 & Toán 3 Kết nối tri thức (Cơ quan tuần hoàn, bảng số liệu), REPO-GOC commit 8f71218 (lessons/s3-pulse-count/lesson.js); lời, số giả sử và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BLUE = '#2563eb', RED = '#dc2626', GREEN = '#15803d', ORANGE = '#ea580c';

  var TRUE_BPM = 120;

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function round2(x) { return Math.round(x * 100) / 100; }

  function calcPulse(win, miss) {
    var mult = 60 / win;
    var exactBeats = win * 2;
    var isMiss = (miss === 'miss1');
    var counted = isMiss ? exactBeats - 1 : exactBeats;
    var result = counted * mult;
    var err = TRUE_BPM - result;
    return {
      win: win,
      mult: mult,
      exactBeats: exactBeats,
      counted: counted,
      isMiss: isMiss,
      result: result,
      err: err
    };
  }

  function drawBase() {
    var s = '<rect width="400" height="332" rx="14" fill="#f8fafc"/>';
    s += T(200, 28, 'Số giả sử: 120 nhịp mỗi phút', 'Simulated: 120 beats per min', { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    var rows = [
      { vi: 'Tùng: 6 giây (nhân 10)', en: 'Tung: 6 s (× 10)', sec: 6, col: RED, y: 78 },
      { vi: 'Mai: 15 giây (nhân 4)', en: 'Mai: 15 s (× 4)', sec: 15, col: BLUE, y: 162 },
      { vi: 'Khôi: 60 giây (nhân 1)', en: 'Khoi: 60 s (× 1)', sec: 60, col: GREEN, y: 246 }
    ];
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      var bw = round2(r.sec * 340 / 60);
      s += T(200, r.y + 18, r.vi, r.en, { size: 22, weight: 700, fill: r.col, anchor: 'middle' });
      s += '<rect x="30" y="' + (r.y + 52) + '" width="340" height="16" rx="8" fill="#e2e8f0"/>';
      s += '<rect x="30" y="' + (r.y + 52) + '" width="' + bw + '" height="16" rx="8" fill="' + r.col + '"/>';
    }
    return svg(400, 332, s);
  }

  function drawModel(win, miss) {
    var p = calcPulse(win, miss);
    var s = '<rect width="400" height="436" rx="14" fill="#f8fafc"/>';

    s += T(200, 26, 'Số giả sử · Đếm ' + p.win + ' giây × ' + p.mult, 'Simulated · ' + p.win + ' s × ' + p.mult, { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    // Time bar (0..60 s, x=26..374, span=348 px)
    var x0 = 26, span = 348, barY = 74;
    var activeW = round2(p.win * span / 60);
    s += '<rect x="' + x0 + '" y="' + barY + '" width="' + span + '" height="20" rx="10" fill="#e2e8f0"/>';
    s += '<rect data-window-bar="1" x="' + x0 + '" y="' + barY + '" width="' + activeW + '" height="20" rx="10" fill="' + (p.isMiss ? ORANGE : BLUE) + '"/>';

    // Clean 15-second ticks (0, 15, 30, 45, 60)
    var ticks = [0, 15, 30, 45, 60];
    for (var ti = 0; ti < ticks.length; ti++) {
      var sec = ticks[ti];
      var tx = round2(x0 + sec * span / 60);
      s += '<line x1="' + tx + '" y1="' + (barY + 20) + '" x2="' + tx + '" y2="' + (barY + 26) + '" stroke="#64748b" stroke-width="2"/>';
      s += '<text x="' + tx + '" y="' + (barY + 46) + '" font-size="22" font-weight="700" fill="' + MUTED + '" text-anchor="middle">' + sec + '</text>';
    }

    // Countable beat dots in rows of 10 (y=138..288)
    var is120 = (p.exactBeats === 120);
    var rad = is120 ? 4.2 : 5.5;
    var colStep = is120 ? 26 : 28;
    var rowStep = is120 ? 11.5 : 18;
    var dotX0 = 200 - (9 * colStep) / 2;
    var rows = Math.ceil(p.exactBeats / 10);
    var gridH = (rows - 1) * rowStep;
    var dotY0 = round2(214 - gridH / 2);

    s += '<g data-beats-grid="1" data-total-beats="' + p.exactBeats + '">';
    for (var b = 0; b < p.exactBeats; b++) {
      var col = b % 10;
      var row = Math.floor(b / 10);
      var cx = round2(dotX0 + col * colStep);
      var cy = round2(dotY0 + row * rowStep);
      var isMissedDot = p.isMiss && (b === p.exactBeats - 1);
      if (isMissedDot) {
        s += '<circle data-beat="missed" cx="' + cx + '" cy="' + cy + '" r="' + rad + '" fill="#ffffff" stroke="' + RED + '" stroke-width="2.2"/>';
      } else {
        s += '<circle data-beat="counted" cx="' + cx + '" cy="' + cy + '" r="' + rad + '" fill="' + BLUE + '"/>';
      }
    }
    s += '</g>';

    // Count summary (noting rows of 10 for 120 dots so kids can count cleanly per luật 36)
    var cntVi = is120
      ? (p.isMiss ? '119 chấm + 1 sót (hàng 10)' : '120 chấm (12 hàng 10)')
      : ('Đếm: ' + p.counted + ' nhịp · Sót: ' + (p.isMiss ? 1 : 0));
    var cntEn = is120
      ? (p.isMiss ? '119 dots + 1 missed (rows of 10)' : '120 dots (12 rows of 10)')
      : ('Counted: ' + p.counted + ' · Missed: ' + (p.isMiss ? 1 : 0));
    s += T(200, 314, cntVi, cntEn, { size: 22, weight: 700, fill: INK, anchor: 'middle' });

    // Result box
    var resCol = p.err === 0 ? GREEN : RED;
    var resBg = p.err === 0 ? '#dcfce7' : '#fee2e2';
    s += '<rect x="18" y="360" width="364" height="64" rx="12" fill="' + resBg + '" stroke="' + resCol + '" stroke-width="2.2"/>';
    s += T(200, 388, p.counted + ' × ' + p.mult + ' = ' + p.result + ' nhịp/phút', p.counted + ' × ' + p.mult + ' = ' + p.result + ' bpm', { size: 22, weight: 800, fill: resCol, anchor: 'middle' });

    return svg(400, 436, s);
  }

  KL.labs.define({
    id: 's3-pulse-window',
    lesson: 's3-pulse-count',
    skill: 's3-pc-count',
    minutes: [1, 3, 2],
    use: B('Đổi khoảng thời gian đếm mạch (6, 10, 15, 30, 60 giây) khi đếm đủ và khi sót 1 nhịp để thấy vì sao đếm quá ngắn dễ lệch nhiều, còn vừa chạy xong đếm 15 giây nhân 4 là hợp lí.',
      'Compare pulse counting windows (6, 10, 15, 30, 60 s) with exact counts and 1 missed beat to see why short counts magnify errors and why 15 s × 4 works well after running.'),
    hero: {
      tag: B('Đếm mạch bao lâu?', 'How long to count?'),
      question: B('Đếm mạch 6 giây rồi nhân 10 cho nhanh, có được không?', 'Can you count your pulse for 6 seconds and multiply by 10 to be faster?'),
      lead: B('Đổi thời gian đếm và thử đếm sót 1 nhịp để xem kết quả 1 phút bị lệch bao nhiêu.',
        'Change the counting window and try missing 1 beat to see how far off the 1-minute result gets.')
    },
    base: {
      text: B('Sau khi chạy nhẹ tại chỗ, tim của Bống đập đều 120 nhịp mỗi phút (số giả sử). Ba bạn đếm mạch cổ tay của Bống theo ba cách: Tùng đếm 6 giây rồi nhân 10, Mai đếm 15 giây rồi nhân 4, Khôi đếm 60 giây.',
        'After light jogging in place, Bong’s heart beats steadily at 120 beats per minute (simulated). Three friends count Bong’s wrist pulse: Tung counts 6 s then × 10, Mai counts 15 s then × 4, Khoi counts 60 s.'),
      draw: drawBase,
      alt: B('Ba thanh thời gian so cách đếm mạch của Tùng (6 giây nhân 10), Mai (15 giây nhân 4) và Khôi (60 giây nhân 1) với nhịp tim giả sử 120 nhịp mỗi phút.',
        'Three time bars comparing Tung (6 s × 10), Mai (15 s × 4), and Khoi (60 s × 1) for a simulated 120 bpm heart rate.')
    },
    predict: {
      question: B('Nếu cả ba bạn đều đếm sót 1 nhịp, kết quả của bạn nào lệch nhiều nhất?',
        'If all three friends miss 1 beat, whose result is off by the most?'),
      options: [
        B('Tùng', 'Tung'),
        B('Mai', 'Mai'),
        B('Khôi', 'Khoi')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi thời gian đếm và thử đếm sót 1 nhịp', 'Change counting time and try missing 1 beat'),
      keep: B('Giữ nguyên nhịp tim thật giả sử của Bống là 120 nhịp mỗi phút (mỗi giây 2 nhịp).',
        'Keep Bong’s simulated heart rate fixed at 120 beats per minute (2 beats per second).'),
      controls: [
        {
          id: 'window', kind: 'choice',
          label: B('Thời gian đếm mạch', 'Counting window'),
          values: [6, 10, 15, 30, 60], start: 6,
          text: function (w) { return B(w + ' giây (× ' + (60 / w) + ')', w + ' s (× ' + (60 / w) + ')'); },
          spec: {
            change: B('thời gian đếm mạch và số nhân tương ứng để ra 1 phút', 'counting duration and matching multiplier to reach 1 minute'),
            unit: B('giây', 'seconds'),
            range: B('6, 10, 15, 30 hoặc 60 giây', '6, 10, 15, 30, or 60 seconds'),
            keep: B('nhịp tim giả sử 120 nhịp mỗi phút và chế độ đếm đủ/sót 1 nhịp đang chọn', 'simulated 120 bpm heart rate and selected exact/missed-beat mode'),
            rule: B('khi đếm đủ nhịp, mọi khoảng thời gian đều ra 120 nhịp mỗi phút; khi sót 1 nhịp, khoảng đếm càng ngắn thì số nhân càng lớn nên kết quả lệch càng nhiều', 'with no missed beats every window gives 120 bpm; with 1 missed beat, shorter windows have larger multipliers and larger errors')
          }
        },
        {
          id: 'miss', kind: 'choice',
          label: B('Cách đếm', 'Counting accuracy'),
          values: ['exact', 'miss1'], start: 'miss1',
          text: function (m) { return m === 'exact' ? B('Đếm đủ nhịp', 'Exact count') : B('Đếm sót 1 nhịp', 'Miss 1 beat'); },
          spec: {
            change: B('đếm đủ tất cả các nhịp hay đếm sót 1 nhịp', 'counting every beat or missing 1 beat'),
            unit: B('nhịp', 'beats'),
            range: B('đếm đủ hoặc sót 1 nhịp', 'exact or miss 1 beat'),
            keep: B('nhịp tim giả sử 120 nhịp mỗi phút và thời gian đếm đang chọn', 'simulated 120 bpm heart rate and selected counting window'),
            rule: B('sót 1 nhịp làm kết quả 1 phút hụt đi đúng bằng số nhân (10, 6, 4, 2 hoặc 1 nhịp mỗi phút)', 'missing 1 beat lowers the 1-minute result by the multiplier (10, 6, 4, 2, or 1 bpm)')
          }
        }
      ],
      draw: function (v) { return drawModel(v.window, v.miss); },
      alt: function (v) {
        var p = calcPulse(v.window, v.miss);
        return B('Đếm ' + p.win + ' giây (nhân ' + p.mult + '): đếm được ' + p.counted + ' chấm nhịp' + (p.isMiss ? ' và 1 chấm rỗng bị sót' : '') + ', ra ' + p.result + ' nhịp mỗi phút (lệch ' + p.err + ').',
          'Counting ' + p.win + ' s (× ' + p.mult + '): ' + p.counted + ' beat dots' + (p.isMiss ? ' and 1 hollow missed dot' : '') + ', giving ' + p.result + ' bpm (off by ' + p.err + ').');
      },
      readout: function (v) {
        var p = calcPulse(v.window, v.miss);
        var line1 = B('Đếm ' + p.counted + ' nhịp trong ' + p.win + ' giây → ' + p.counted + ' × ' + p.mult + ' = ' + p.result + ' nhịp mỗi phút (số giả sử).',
          'Counted ' + p.counted + ' beats in ' + p.win + ' s → ' + p.counted + ' × ' + p.mult + ' = ' + p.result + ' bpm (simulated).');
        var line2;
        if (!p.isMiss) {
          line2 = B('Đếm đủ nhịp nên lệch 0: khoảng ngắn hay dài đều ra đúng 120 nhịp mỗi phút.',
            'Exact count gives 0 error: every window gives 120 bpm.');
        } else {
          line2 = B('Sót 1 nhịp bị nhân ' + p.mult + ' nên kết quả hụt mất ' + p.err + ' nhịp mỗi phút so với 120.',
            'Missing 1 beat is multiplied by ' + p.mult + ', lowering the result by ' + p.err + ' bpm from 120.');
        }
        return [line1, line2];
      }
    },
    explain: {
      title: B('Đếm ngắn thì nhân số lớn, nên sót 1 nhịp làm kết quả lệch nhiều', 'Shorter counts use bigger multipliers, so 1 missed beat causes a bigger error'),
      lines: [
        B('Nếu đếm đủ không sót nhịp nào, cả 5 cách (6, 10, 15, 30, 60 giây) đều ra đúng 120 nhịp mỗi phút.',
          'If you count every beat with no mistake, all five windows (6, 10, 15, 30, 60 s) give 120 bpm.'),
        B('Khi đếm sót 1 nhịp, lỗi sót đó bị nhân lên theo số nhân: đếm 6 giây (nhân 10) lệch tới 10 nhịp mỗi phút, đếm 15 giây (nhân 4) lệch 4 nhịp, còn đếm 60 giây lệch 1 nhịp.',
          'When you miss 1 beat, that error is multiplied: 6 s (× 10) is off by 10 bpm, 15 s (× 4) by 4 bpm, and 60 s by 1 bpm.'),
        B('Vì vậy, thời gian đếm càng lâu thì mỗi lần sót nhịp làm kết quả lệch càng ít.',
          'So counting longer reduces how much a single missed beat shifts the 1-minute result.')
      ],
      limit: B('Sau khi chạy, tim chậm dần lại nên nếu đếm quá lâu (60 giây) thì những giây sau tim đã đập chậm hơn lúc vừa chạy xong. Vì vậy bài học dùng 15 giây rồi nhân 4: vừa ít lệch khi sót nhịp, vừa đếm kịp lúc tim còn nhanh.',
        'After running, the heart slows down, so counting for a full 60 s includes slower beats later on. That is why the lesson uses 15 s × 4: small error from a missed beat, yet quick enough to capture the post-run rate.')
    },
    transfer: [
      {
        id: 'xp-pw-calc',
        question: B('Nga đếm được 13 nhịp mạch trong 10 giây. Nhịp tim mỗi phút của Nga khoảng bao nhiêu?',
          'Nga counts 13 pulse beats in 10 seconds. About how many beats per minute is Nga’s heart rate?'),
        options: [
          { text: B('78 nhịp mỗi phút', '78 beats per minute') },
          { text: B('52 nhịp mỗi phút', '52 beats per minute'),
            hint: B('Con đã nhân 13 với 4. 1 phút có 60 giây, vậy 60 giây gấp mấy lần 10 giây?',
              'You multiplied 13 by 4. One minute has 60 seconds—how many 10-second blocks fit in 60 seconds?') },
          { text: B('130 nhịp mỗi phút', '130 beats per minute'),
            hint: B('Nhân 10 dùng cho khoảng 6 giây. Với 10 giây thì cần nhân mấy để đủ 60 giây?',
              'Multiplying by 10 is for 6 seconds. What do you multiply 10 seconds by to reach 60 seconds?') },
          { text: B('23 nhịp mỗi phút', '23 beats per minute'),
            hint: B('Con đã cộng 13 với 10. Muốn tìm số nhịp trong 60 giây từ 10 giây, ta cộng hay nhân?',
              'You added 13 and 10. To go from 10 seconds to 60 seconds, do you add or multiply?') }
        ],
        correct: 0,
        proof: B('1 phút có 60 giây, gấp 6 lần 10 giây (60 : 10 = 6). Nhịp tim của Nga khoảng 13 × 6 = 78 nhịp mỗi phút.',
          'One minute is 60 seconds, which is 6 times 10 seconds (60 ÷ 10 = 6). Nga’s heart rate is about 13 × 6 = 78 bpm.')
      },
      {
        id: 'xp-pw-error',
        question: B('Tùng nói: "Đếm 6 giây rồi nhân 10 cho nhanh, kết quả cũng chính xác như đếm 1 phút." Nhận xét nào đúng?',
          'Tung says: "Count 6 seconds and multiply by 10 to be faster—it is just as accurate as counting 1 minute." Which statement is right?'),
        options: [
          { text: B('Tùng nói sai vì sót 1 nhịp làm đếm 6 giây lệch 10 nhịp, đếm 1 phút lệch 1', 'Tung is wrong because 1 missed beat shifts 6 s by 10 bpm, vs 1 bpm for 60 s') },
          { text: B('Tùng nói đúng vì 6 giây nhân với 10 vừa tròn đúng 60 giây trong 1 phút', 'Tung is right because counting 6 seconds times 10 equals a full 60 seconds'),
            hint: B('6 × 10 đúng bằng 60 giây, nhưng con thử chọn "Đếm sót 1 nhịp" trên mô hình rồi so 6 giây với 60 giây xem sao.',
              '6 × 10 does equal 60 seconds, but try "Miss 1 beat" on the model and compare 6 s with 60 s.') },
          { text: B('Tùng nói sai vì đếm mạch 6 giây quá ngắn nên không thể nhân 10 ra 1 phút', 'Tung is wrong because a 6-second pulse count cannot be multiplied by 10'),
            hint: B('Nếu đếm đủ nhịp, 6 giây nhân 10 có ra 120 nhịp mỗi phút không? Lỗi của Tùng nằm ở chỗ nào khi có sót nhịp?',
              'If you count every beat, does 6 s × 10 give 120 bpm? Where does the problem appear when a beat is missed?') },
          { text: B('Tùng nói sai vì đếm mạch 6 giây phải nhân với 6 chứ không phải nhân 10', 'Tung is wrong because a 6-second count must be multiplied by 6, not 10'),
            hint: B('Con tính lại 6 × 6 và 6 × 10 xem số nào ra 60 giây.',
              'Check 6 × 6 and 6 × 10 to see which one equals 60 seconds.') }
        ],
        correct: 0,
        proof: B('Nếu đếm sót 1 nhịp, cách đếm 6 giây nhân 10 làm kết quả lệch 1 × 10 = 10 nhịp mỗi phút, còn đếm 60 giây chỉ lệch 1 nhịp mỗi phút.',
          'If 1 beat is missed, 6 s × 10 is off by 1 × 10 = 10 bpm, whereas counting 60 s is off by only 1 bpm.')
      },
      {
        id: 'xp-pw-choose',
        question: B('Vừa chạy nhẹ xong muốn đếm mạch lúc đó, nên chọn cách nào?',
          'Right after light jogging, which way is best to count your pulse?'),
        options: [
          { text: B('Đếm 15 giây ngay khi dừng chạy rồi nhân 4', 'Count 15 seconds right after stopping, then multiply by 4') },
          { text: B('Đếm 6 giây ngay khi dừng chạy rồi nhân 10', 'Count 6 seconds right after stopping, then multiply by 10'),
            hint: B('Đếm 6 giây rất nhanh nhưng nếu con lỡ sót 1 nhịp thì kết quả bị lệch bao nhiêu?',
              'Counting 6 s is quick, but if you miss 1 beat, how far off is the result?') },
          { text: B('Nghỉ 5 phút rồi mới đếm 15 giây nhân 4', 'Rest 5 minutes first, then count 15 seconds and multiply by 4'),
            hint: B('Sau khi ngồi nghỉ 5 phút, nhịp tim lúc đó có còn là nhịp tim lúc vừa chạy xong không?',
              'After resting for 5 minutes, is your heart still beating at its post-jogging rate?') },
          { text: B('Nghỉ 1 phút rồi mới đếm đủ 60 giây', 'Rest 1 minute first, then count a full 60 seconds'),
            hint: B('Nếu nghỉ 1 phút rồi mới bắt đầu đếm thì nhịp tim đã thay đổi thế nào so với lúc vừa dừng chạy?',
              'If you wait 1 minute before starting, how has your heart rate changed since stopping?') }
        ],
        correct: 0,
        proof: B('Đếm 15 giây ngay khi dừng chạy rồi nhân 4 giúp vừa giảm lệch khi lỡ sót 1 nhịp (lệch 4 thay vì 10), vừa đếm kịp trước khi tim chậm dần lại.',
          'Counting 15 s right after stopping and multiplying by 4 keeps missed-beat error small (4 instead of 10) while capturing the heart rate before it slows down.')
      }
    ],
    done: B('Khi đếm đủ nhịp thì đếm ngắn hay dài đều ra cùng kết quả; nhưng khi sót 1 nhịp, đếm càng ngắn thì số nhân càng lớn nên lệch càng nhiều. Vừa chạy xong, tim chậm dần lại nên đếm 15 giây ngay khi dừng rồi nhân 4 là cách hợp lí.',
      'With an exact count every window gives the same result; with 1 missed beat, shorter windows have bigger multipliers and bigger errors. Right after jogging, counting 15 s × 4 balances accuracy before the heart slows down.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
