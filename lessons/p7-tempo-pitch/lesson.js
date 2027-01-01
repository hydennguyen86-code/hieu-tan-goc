/* Lesson: p7-tempo-pitch — Tốc độ phách BPM và tần số âm Hz
 * Liên môn: KHTN 7 (Bài 13 Độ to và độ cao của âm — KNTT) × Âm nhạc (tốc độ phách BPM) × Toán 7 (đổi đơn vị thời gian, tỉ số).
 * Chủ đề: Ban nhạc lớp em — phân biệt tốc độ phách BPM (thang giây/phút) và tần số âm đơn Hz (thang ms),
 * thay từng biến độc lập so với mẫu gốc, đọc đồ thị sóng và dự đoán khi đổi cả hai biến.
 * Luật 91: mọi SVG dùng viewBox width <= 400, VI >= 21, EN >= 18, bi-svg gap >= 24, không chồng chữ.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function opt(vi, en, correct, feedback) {
    return { text: { vi: vi, en: en }, correct: !!correct, feedback: feedback };
  }
  function T(x, y, vi, en, opts) {
    var fs = (opts && opts.size) || 21;
    var enFs = Math.max(18, fs - 3);
    var gap = Math.max(24, Math.ceil(fs * 1.15));
    var anchor = (opts && opts.anchor) || 'middle';
    var weight = (opts && opts.weight) || '700';
    var fill = (opts && opts.fill) || '#0f172a';
    return '<g class="bi-svg">' +
      '<text x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '" class="vi">' + vi + '</text>' +
      '<text x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '" font-weight="' + weight + '" fill="' + fill + '" class="en">' + en + '</text>' +
      '</g>';
  }
  function P(x, y, text, opts) {
    var fs = (opts && opts.size) || 21;
    var anchor = (opts && opts.anchor) || 'middle';
    var weight = (opts && opts.weight) || '700';
    var fill = (opts && opts.fill) || '#475569';
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + text + '</text>';
  }

  function sinePoints(x0, yMid, width, amp, cycles) {
    var pts = [];
    var steps = 96;
    for (var i = 0; i <= steps; i++) {
      var frac = i / steps;
      var x = (x0 + frac * width).toFixed(1);
      var y = (yMid - Math.sin(frac * cycles * Math.PI * 2) * amp).toFixed(1);
      pts.push(x + ',' + y);
    }
    return pts.join(' ');
  }

  function line(x1, y1, x2, y2, color, w, extra) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (extra || '') + '/>';
  }
  function panel(x, y, w, h, stroke, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + (fill || '#ffffff') + '" stroke="' + stroke + '" stroke-width="2"/>';
  }
  /* Beat strip: a time axis of `seconds` seconds, one dot at the start of every beat (true to scale) */
  function beatStrip(name, x0, y, w, bpm, seconds, color) {
    var n = bpm / 60 * seconds, out = line(x0, y, x0 + w, y, '#64748b', 2) + line(x0, y - 9, x0, y + 9, '#64748b', 2) + line(x0 + w, y - 9, x0 + w, y + 9, '#64748b', 2);
    for (var k = 0; k < n; k++) out += '<circle data-beat="' + name + '" cx="' + (x0 + k / n * w).toFixed(1) + '" cy="' + y + '" r="8" fill="' + color + '"/>';
    return out;
  }
  /* Wave strip: `cycles` whole cycles over the width, with its mid line */
  function waveStrip(name, x0, y, w, amp, cycles, color) {
    return line(x0, y, x0 + w, y, '#cbd5e1', 1.5) + '<polyline data-wave="' + name + '" points="' + sinePoints(x0, y, w, amp, cycles) + '" fill="none" stroke="' + color + '" stroke-width="3"/>';
  }
  function card(h, body, stroke, fill) {
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="392" height="' + (h - 8) + '" rx="14" fill="' + (fill || '#f8fafc') + '" stroke="' + (stroke || '#cbd5e1') + '" stroke-width="1.5"/>' + body.join('') + '</svg>';
  }
  var GREY = { fill: '#475569', weight: '600' };

  function hookSvg() {
    return card(306, [
      T(200, 30, 'Cùng nốt 300 Hz: 60 → 120 BPM', 'Same 300 Hz note: 60 → 120 BPM', { fill: '#0c4a6e' }),
      panel(12, 72, 184, 172, '#0284c7'),
      P(104, 102, '60 BPM', { fill: '#0369a1' }),
      beatStrip('hook60', 32, 132, 144, 60, 2, '#0284c7'),
      P(32, 168, '0', GREY), P(188, 168, '2 s', { fill: '#475569', weight: '600', anchor: 'end' }),
      T(104, 204, 'Nốt 300 Hz', '300 Hz note', { fill: '#15803d', weight: '600' }),
      panel(204, 72, 184, 172, '#d97706'),
      P(296, 102, '120 BPM', { fill: '#b45309' }),
      beatStrip('hook120', 224, 132, 144, 120, 2, '#d97706'),
      P(224, 168, '0', GREY), P(380, 168, '2 s', { fill: '#475569', weight: '600', anchor: 'end' }),
      T(296, 204, 'Độ cao đổi?', 'Pitch changes?', { fill: '#b45309' }),
      T(200, 268, 'Con nghe nốt sáo thế nào?', 'How does the note sound?', { weight: '600' })
    ], '#bae6fd', '#f0f9ff');
  }

  function whyCard1Svg() {
    return card(256, [
      T(200, 32, 'Thang giây: đếm phách', 'Seconds scale: count beats', {}),
      P(16, 102, '90 BPM', { fill: '#0369a1', anchor: 'start' }), beatStrip('why90', 134, 95, 224, 90, 2, '#0284c7'),
      P(16, 148, '150 BPM', { fill: '#b45309', anchor: 'start' }), beatStrip('why150', 134, 141, 224, 150, 2, '#d97706'),
      P(134, 180, '0', GREY), P(246, 180, '1 s', GREY), P(358, 180, '2 s', GREY),
      T(200, 214, 'Nhịp nhanh hơn, độ cao như cũ', 'Faster beat, same pitch', { fill: '#14532d' })
    ]);
  }

  function whyCard2Svg() {
    return card(272, [
      T(200, 32, 'Thang mili-giây: đếm chu kì', 'Milliseconds: count cycles', {}),
      P(16, 104, '200 Hz', { fill: '#0369a1', anchor: 'start' }), waveStrip('why200', 112, 97, 240, 17, 2, '#0284c7'),
      P(16, 156, '500 Hz', { fill: '#15803d', anchor: 'start' }), waveStrip('why500', 112, 149, 240, 17, 5, '#15803d'),
      P(112, 194, '0', GREY), P(232, 194, '5 ms', GREY), P(352, 194, '10 ms', GREY),
      T(200, 230, 'Nhiều chu kì hơn, âm bổng hơn', 'More cycles, higher pitch', { fill: '#14532d' })
    ]);
  }

  function whyCard3Svg() {
    var rows = [['Mẫu gốc', 'Baseline', 90, 3, '#0f172a'], ['Đổi BPM', 'BPM only', 150, 3, '#b45309'], ['Đổi Hz', 'Hz only', 90, 5, '#15803d']];
    var out = [T(178, 32, 'Phách', 'Beats', { fill: '#0369a1' }), T(318, 32, 'Sóng', 'Wave', { fill: '#0369a1' })];
    rows.forEach(function (r, i) {
      var y = 96 + 64 * i;
      if (i) out.push(line(16, y - 32, 384, y - 32, '#e2e8f0', 1.5));
      out.push(T(56, y, r[0], r[1], { fill: r[4] }));
      out.push(beatStrip('fair' + i, 122, y + 4, 112, r[2], 2, i === 1 ? '#d97706' : '#94a3b8'));
      out.push(waveStrip('fair' + i, 262, y + 4, 112, 16, r[3], i === 2 ? '#15803d' : '#94a3b8'));
    });
    return card(266, out);
  }

  function connectP2Svg() {
    return card(264, [
      T(200, 30, 'Cùng 80 BPM · khung 10 ms', 'Same 80 BPM · 10 ms window', {}),
      waveStrip('A', 78, 116, 274, 18, 4, '#0284c7'), T(41, 114, 'Âm A', 'Tone A', { fill: '#0369a1' }),
      waveStrip('B', 78, 190, 274, 18, 8, '#15803d'), T(41, 188, 'Âm B', 'Tone B', { fill: '#15803d' }),
      P(78, 242, '0', GREY), P(215, 242, '5 ms', GREY), P(352, 242, '10 ms', GREY)
    ]);
  }

  function summarySvg() {
    return card(284, [
      T(200, 30, 'Hai thang thời gian khác nhau', 'Two different time scales', { fill: '#0c4a6e' }),
      panel(12, 72, 184, 142, '#0284c7'),
      P(104, 102, 'BPM', { fill: '#0c4a6e' }), beatStrip('sum', 32, 134, 144, 90, 2, '#0284c7'),
      T(104, 176, 'Nhịp: giây', 'Tempo: s', { fill: '#0369a1' }),
      panel(204, 72, 184, 142, '#d97706'),
      P(296, 102, 'Hz', { fill: '#92400e' }), waveStrip('sum', 224, 134, 144, 16, 3, '#d97706'),
      T(296, 176, 'Độ cao: ms', 'Pitch: ms', { fill: '#b45309' }),
      T(200, 244, 'Tai nghe được 20–20 000 Hz', 'We hear 20–20,000 Hz', { fill: '#0369a1', weight: '600' })
    ], '#bae6fd', '#f0f9ff');
  }

  /* Key point 1: one minute cut into 60 equal seconds, the first one coloured */
  function kpBpmSvg() {
    var out = [T(200, 34, '1 phút = 60 giây', '1 minute = 60 seconds', { fill: '#0c4a6e' }), '<rect data-second="1" x="35" y="78" width="5.5" height="24" fill="#d97706"/>'];
    for (var i = 0; i <= 60; i++) out.push(line(35 + 5.5 * i, i % 10 ? 84 : 78, 35 + 5.5 * i, 102, '#0284c7', i % 10 ? 1 : 2.5, ' data-tick="1"'));
    out.push(line(35, 102, 365, 102, '#0284c7', 2.5), T(200, 134, 'Phách mỗi giây = BPM / 60', 'Beats per second = BPM / 60', { fill: '#334155' }));
    return card(172, out, '#0284c7', '#e0f2fe');
  }
  function kpHzSvg() {
    return card(156, [T(60, 44, 'Trầm', 'Low', { fill: '#b45309' }), waveStrip('low', 120, 46, 250, 22, 2, '#d97706'),
      T(60, 110, 'Bổng', 'High', { fill: '#15803d' }), waveStrip('high', 120, 112, 250, 22, 6, '#15803d')], '#d97706', '#fffbeb');
  }
  /* Key point 3: two separate sliders */
  function kpFreeSvg() {
    function slider(y, name, knob, vi, en, color) {
      return P(20, y + 7, name, { fill: color, anchor: 'start' }) + line(84, y, 214, y, '#94a3b8', 6) + '<circle cx="' + knob + '" cy="' + y + '" r="12" fill="' + color + '"/>' +
        line(228, y, 262, y, color, 3) + '<polygon points="272,' + y + ' 260,' + (y - 6) + ' 260,' + (y + 6) + '" fill="' + color + '"/>' + T(332, y + 1, vi, en, { fill: color });
    }
    return card(152, [slider(42, 'BPM', 180, 'Nhịp', 'Tempo', '#0369a1'), slider(108, 'Hz', 112, 'Độ cao', 'Pitch', '#15803d')], '#15803d', '#f0fdf4');
  }

  KL.registerLesson({
    id: 'p7-tempo-pitch',
    version: 2,
    minutes: 25,
    grade: 7,
    subject: 'physics',
    summary: q(
      'Phân biệt tốc độ phách (BPM, thang giây) với tần số âm đơn (Hz, thang mili-giây); đọc đồ thị sóng, kiểm soát biến và dự đoán khi đổi một hoặc cả hai biến.',
      'Distinguish beat tempo (BPM, seconds scale) from pure-tone frequency (Hz, milliseconds scale); read waveforms, control variables, and predict single- or dual-variable changes.'
    ),
    terms: [
      { vi: 'tốc độ phách (BPM)', en: 'tempo (BPM)', note: q('số phách lặp lại trong một phút (beats per minute); chia cho 60 để ra số phách mỗi giây', 'number of beats per minute; divide by 60 to get beats per second') },
      { vi: 'tần số âm (Hz)', en: 'sound frequency (Hz)', note: q('số dao động nguồn âm thực hiện trong một giây; quyết định độ cao (trầm hay bổng) của âm', 'number of vibrations per second; determines the pitch (low or high) of a sound') },
      { vi: 'âm đơn', en: 'pure tone', note: q('âm chỉ có một tần số xác định; đồ thị là đường sóng lặp lại đều đặn', 'a sound with one single frequency; its graph is a wave that repeats evenly') },
      { vi: 'mẫu gốc đối chiếu', en: 'baseline reference', note: q('trạng thái ban đầu giữ cố định (ví dụ 90 BPM · 300 Hz) để so sánh công bằng khi chỉ đổi một biến mỗi lần', 'a fixed starting reference (e.g., 90 BPM · 300 Hz) used for fair comparison when changing one variable at a time') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-20', title: q('KHTN 7 Bài 13: Độ to và độ cao của âm', 'Loudness and pitch of sound (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ciMQbshlvrQ' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tempo BPM vs Pitch Frequency Hz physics of music (tiếng Anh)', 'Tempo BPM vs Pitch Frequency Hz physics of music (English)'), url: search('tempo BPM vs pitch frequency Hz sound wave physics') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Giả sử trong buổi tập ban nhạc, Minh thổi nốt sáo 300 Hz theo nhịp 60 BPM (1 phách mỗi giây). Thầy hô: "Vẫn nốt đó, nhưng nhanh gấp đôi: 120 BPM!"',
          'Suppose in band practice Minh plays a 300 Hz flute note at 60 BPM (1 beat per second). The teacher calls: "Same note, but twice as fast: 120 BPM!"'
        ),
        prompt: q(
          'Nhịp tăng từ 60 lên 120 BPM, nốt sáo vẫn 300 Hz. Độ cao (trầm hay bổng) của nốt nghe thế nào?',
          'Tempo goes from 60 to 120 BPM while the flute note is still 300 Hz. How does the pitch (low or high) of the note sound?'
        ),
        figure: {
          svg: hookSvg(),
          alt: q('Hai khung cùng nốt 300 Hz trong 2 giây: 60 BPM có 2 phách, 120 BPM có 4 phách; câu hỏi là độ cao có đổi không.', 'Two panels with the same 300 Hz note over 2 seconds: 60 BPM has 2 beats, 120 BPM has 4; the question is whether pitch changes.')
        },
        options: [
          opt('Bổng gấp đôi, vì nhịp nhanh gấp đôi', 'Twice as high, since the beat is twice as fast', false, q('Tăng BPM chỉ làm các phách đến nhanh hơn, không làm nguồn âm dao động nhanh hơn trong mỗi giây.', 'Raising BPM brings beats closer together without increasing the wave frequency.')),
          opt('Không đổi, vì sáo rung không nhanh hơn', 'No change, since the flute vibrates no faster', true, q('Đúng rồi! Tốc độ phách BPM và tần số dao động Hz là hai đại lượng độc lập; giữ 300 Hz thì độ cao giữ nguyên.', 'Right! Beat tempo (BPM) and wave frequency (Hz) are independent; keeping 300 Hz keeps the pitch unchanged.')),
          opt('Trầm hơn, vì mỗi phách ngắn đi một nửa', 'Lower, since each beat is only half as long', false, q('Thời gian mỗi phách ngắn lại chỉ là nhịp nhanh hơn, không làm giảm tần số 300 Hz.', 'Shorter beat intervals only speed up the rhythm; they do not lower the 300 Hz frequency.')),
          opt('Bổng hơn một chút, vì nhịp dồn nghe căng', 'Slightly higher, since rapid beats sound tense', false, q('Nhịp dồn dập chỉ làm bản nhạc nghe gấp gáp hơn; độ cao do tần số quyết định, mà nốt vẫn là 300 Hz nên không bổng lên chút nào.', 'Rapid beats only make the music feel more urgent; pitch is set by frequency, and the note is still 300 Hz, so it is not higher at all.'))
        ],
        answer: 1,
        reveal: q(
          'Độ cao của âm phụ thuộc vào tần số dao động (300 Hz), không phụ thuộc tốc độ phách (BPM). Tăng từ 60 BPM lên 120 BPM chỉ làm phách gõ dày gấp đôi, còn nốt nhạc vẫn giữ nguyên độ cao.',
          'Pitch depends on sound frequency (300 Hz), not beat tempo (BPM). Raising tempo from 60 to 120 BPM doubles the beat rate while leaving the note pitch unchanged.'
        )
      },

      explore: {
        intro: q(
          'Đi đủ 4 chặng: Dự đoán → Thử đổi từng biến BPM và Hz độc lập so với mẫu gốc trên 2 thang thời gian (s và ms) → Giải thích phép thử công bằng → Đọc đồ thị sóng mới.',
          'Complete all 4 stages: Predict → Vary BPM and Hz independently vs baseline on two timescales (s and ms) → Explain the fair test → Read a new waveform.'
        ),
        widget: 'p7-tempo-pitch/tempo-pitch-lab',
        tasks: [
          { id: 'predict', auto: true, text: q('Dự đoán thang nào thay đổi khi giữ 300 Hz và tăng nhịp từ 90 BPM lên 120 BPM.', 'Predict which timescale changes when keeping 300 Hz and raising tempo from 90 to 120 BPM.') },
          { id: 'try', auto: true, text: q('Thử hai phép thử độc lập so với mẫu gốc (90 BPM · 300 Hz): đổi riêng BPM và đổi riêng Hz.', 'Run two independent trials against baseline (90 BPM · 300 Hz): change BPM only, then change Hz only.') },
          { id: 'explain', auto: true, text: q('Giải thích vì sao cần về mẫu gốc để đổi từng biến một.', 'Explain why resetting to baseline isolates one variable at a time.') },
          { id: 'solve', auto: true, text: q('Đọc đồ thị sóng thang ms của Lan để tìm ra Lan đã đổi đại lượng nào.', 'Read Lan’s ms-scale wave graph to find which quantity she changed.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ba ý cốt lõi phân biệt BPM và Hz', 'Three core ideas separating BPM and Hz'),
            items: [
              {
                svg: whyCard1Svg(),
                alt: q('Hai dải phách trong 2 giây: 90 BPM có 3 chấm, 150 BPM có 5 chấm nằm sát nhau hơn.', 'Two beat strips over 2 seconds: 90 BPM has 3 dots, 150 BPM has 5 dots set closer together.'),
                text: q('BPM (phách/phút) đo tốc độ lặp nhịp trên thang giây (1 phút = 60 s); tăng BPM không làm đổi độ cao nốt.', 'BPM (beats/min) measures rhythm pace on the seconds scale (1 min = 60 s); raising BPM does not change pitch.')
              },
              {
                svg: whyCard2Svg(),
                alt: q('Hai sóng trong 10 ms: âm 200 Hz có 2 chu kì, âm 500 Hz có 5 chu kì.', 'Two waves over 10 ms: the 200 Hz tone has 2 cycles, the 500 Hz tone has 5.'),
                text: q('Tần số f (Hz = dao động/s) đo tốc độ rung nguồn âm trên thang ms và quyết định độ cao.', 'Frequency f (Hz = cycles/s) measures vibration rate on the ms scale and sets pitch.')
              },
              {
                svg: whyCard3Svg(),
                alt: q('Ba hàng: mẫu gốc 3 phách, 3 chu kì; đổi BPM thì 5 phách, vẫn 3 chu kì; đổi Hz thì vẫn 3 phách, 5 chu kì.', 'Three rows: baseline 3 beats, 3 cycles; changing BPM gives 5 beats, still 3 cycles; changing Hz gives still 3 beats, 5 cycles.'),
                text: q('Muốn kết luận nguyên nhân công bằng, phải giữ mẫu gốc và chỉ đổi từng biến một (BPM riêng, Hz riêng).', 'For a fair comparison, keep a baseline and change only one variable at a time (BPM alone, then Hz alone).')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Nguồn & mô hình: Theo KHTN 7 KNTT Bài 13, tần số là số dao động/s (Hz), tai người nghe khoảng 20–20 000 Hz. Số liệu bài là ví dụ giả sử với âm đơn và nhịp đều.',
              'Source and model: In Science 7 KNTT Lesson 13, frequency is the number of vibrations per second (Hz), and people hear about 20–20,000 Hz. The numbers here are assumed examples with pure tones and steady beats.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p7tp-w1',
              type: 'mcq',
              prompt: q(
                'Giả sử một đoạn nhạc sôi động có tốc độ phách 180 BPM. Quy đổi ra đơn vị giây, mỗi giây có bao nhiêu phách?',
                'Suppose a lively piece runs at 180 BPM. Converted to seconds, how many beats occur each second?'
              ),
              options: [
                opt('180 phách/s vì BPM đã tính theo giây', '180 beats/s as BPM is already per second', false, q('BPM là số phách trong một phút. Một phút dài bao nhiêu giây?', 'BPM is the number of beats in one minute. How many seconds is that?')),
                opt('3 phách/s vì lấy 180 chia cho 60 giây', '3 beats/s from dividing 180 beats by 60 s', true, q('Đúng! 1 phút = 60 s, nên 180 BPM = 180 / 60 = 3 phách mỗi giây.', 'Correct! 1 min = 60 s, so 180 BPM = 180 / 60 = 3 beats per second.')),
                opt('30 phách/s vì lấy 180 chia cho 6 giây', '30 beats/s from dividing 180 beats by 6 s', false, q('Kiểm lại: 1 phút có 6 giây hay nhiều hơn?', 'Check again: does 1 minute have 6 seconds, or more?')),
                opt('0,3 phách/s vì lấy 60 chia cho 180', '0.3 beats/s from dividing 60 s by 180', false, q('Phép chia bị ngược: hỏi số phách mỗi giây thì lấy số phách chia cho số giây.', 'The division is upside down: beats per second means beats divided by seconds.'))
              ],
              explain: q('Đổi từ phách/phút (BPM) sang phách/giây: lấy số BPM chia cho 60. Vậy 180 / 60 = 3 phách/s.', 'Convert beats/min (BPM) to beats/s by dividing by 60: 180 / 60 = 3 beats/s.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'p7tp-w2',
              type: 'mcq',
              prompt: q(
                'Bốn lần thử: (1) 60 BPM, 250 Hz; (2) 120 BPM, 250 Hz; (3) 60 BPM, 500 Hz; (4) 120 BPM, 500 Hz. Cặp nào cho biết BPM có đổi độ cao không?',
                'Four trials: (1) 60 BPM, 250 Hz; (2) 120 BPM, 250 Hz; (3) 60 BPM, 500 Hz; (4) 120 BPM, 500 Hz. Which pair shows whether BPM changes pitch?'
              ),
              options: [
                opt('Lần 1 và 4', 'Trials 1 and 4', false, q('Giữa hai lần này có mấy đại lượng thay đổi?', 'How many quantities change between these two?')),
                opt('Lần 2 và 3', 'Trials 2 and 3', false, q('Ở đây BPM giảm còn Hz tăng. Có biết được cái nào gây ra thay đổi không?', 'Here BPM falls while Hz rises. Can you tell which one caused the change?')),
                opt('Lần 1 và 2', 'Trials 1 and 2', true, q('Đúng! Chỉ BPM thay đổi, còn tần số giữ nguyên.', 'Right! Only BPM changes; the frequency stays the same.')),
                opt('Lần 1 và 3', 'Trials 1 and 3', false, q('Hai lần này cùng BPM. Vậy có thử được tác dụng của BPM không?', 'These share the same BPM. Can they test what BPM does?'))
              ],
              explain: q('Muốn thử BPM thì chỉ được đổi BPM. Lần 1 và 2 cùng 250 Hz nên so công bằng; lần 3 và 4 cũng dùng được.', 'To test BPM, change only BPM. Trials 1 and 2 share 250 Hz, so the test is fair; trials 3 and 4 would work too.')
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: summarySvg(),
          alt: q('Bên trái: dải phách BPM trên thang giây. Bên phải: đường sóng Hz trên thang mili-giây. Tai nghe được khoảng 20–20 000 Hz.', 'Left: a BPM beat strip on the seconds scale. Right: an Hz wave on the millisecond scale. We hear about 20–20,000 Hz.')
        },
        keyPoints: [
          {
            svg: kpBpmSvg(),
            alt: q('Một phút chia thành 60 giây; số phách mỗi giây bằng BPM chia cho 60.', 'One minute cut into 60 seconds; beats per second equal BPM divided by 60.'),
            text: q('BPM đo tốc độ phách (thang giây): số phách/s = BPM / 60.', 'BPM measures beat tempo (seconds scale): beats/s = BPM / 60.')
          },
          {
            svg: kpHzSvg(),
            alt: q('Âm trầm có sóng thưa, âm bổng có sóng dày trong cùng khoảng thời gian.', 'A low tone has a spread-out wave, a high tone a dense wave over the same time.'),
            text: q('Tần số Hz quyết định độ cao của âm (thang ms).', 'Frequency in Hz determines pitch (millisecond scale).')
          },
          {
            svg: kpFreeSvg(),
            alt: q('Hai thanh trượt riêng: thanh BPM chỉ chỉnh nhịp, thanh Hz chỉ chỉnh độ cao.', 'Two separate sliders: the BPM slider sets tempo only, the Hz slider sets pitch only.'),
            text: q('Đọc từng đại lượng trên thang thời gian riêng và kiểm soát biến.', 'Read each quantity on its own timescale and control variables.')
          }
        ],
        links: [
          { lesson: 'p7-sound', note: q('Ôn bản chất sóng âm, biên độ – độ to và tần số – độ cao.', 'Review sound waves, amplitude–loudness, and frequency–pitch.') },
          { lesson: 'm7-proportion', note: q('Ôn tỉ số và quy đổi đơn vị thời gian.', 'Review ratios and time unit conversion.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p7tp-p1',
            kind: 'compute',
            type: 'numeric',
            skills: ['compute', 'concept'],
            prompt: q(
              'Giả sử một bản hành khúc của ban nhạc trường có tốc độ phách đều là 96 BPM. Trong 15 giây, người đánh trống gõ được bao nhiêu phách?',
              'Suppose a school marching piece has a steady tempo of 96 BPM. In 15 seconds, how many even beats does the drummer play?'
            ),
            answer: 24,
            unit: q('phách', 'beats'),
            tolerance: 0,
            wrongFeedback: q('15 giây là mấy phần của 1 phút? Số phách cũng giảm theo như vậy.', 'What fraction of a minute is 15 seconds? The number of beats shrinks the same way.'),
            explain: q('Đổi 15 s = 15 / 60 = 0,25 phút (hoặc 96 / 60 = 1,6 phách/s). Số phách trong 15 s là 96 × 0,25 = 24 phách.', '15 s = 15 / 60 = 0.25 min (or 96 / 60 = 1.6 beats/s). Beats in 15 s = 96 × 0.25 = 24 beats.')
          },
          {
            id: 'p7tp-p2',
            kind: 'connect',
            type: 'mcq',
            skills: ['visual', 'concept'],
            figure: {
              svg: connectP2Svg(),
              alt: q('Hai đường sóng âm đơn trong khung 10 ms ở cùng nhịp 80 BPM: Âm A có 4 chu kì, Âm B có 8 chu kì.', 'Two pure-tone waveforms in a 10 ms window at the same 80 BPM: Tone A shows 4 cycles, Tone B shows 8 cycles.')
            },
            prompt: q(
              'Quan sát hai đường sóng âm đơn trong khung 10 ms ở trên (cùng nhịp 80 BPM). Nhận xét nào đúng về tần số và độ cao?',
              'Look at the two pure-tone waves in the 10 ms window above (both at 80 BPM). Which statement about frequency and pitch is right?'
            ),
            options: [
              opt('Âm A là 400 Hz, Âm B là 800 Hz; B bổng hơn', 'A is 400 Hz, B is 800 Hz; B is higher in pitch', true, q('Đúng! 10 ms = 0,01 s: Âm A có 4 / 0,01 = 400 Hz, Âm B có 8 / 0,01 = 800 Hz nên bổng hơn.', 'Right! 10 ms = 0.01 s: A has 4 / 0.01 = 400 Hz and B has 8 / 0.01 = 800 Hz, so B is higher.')),
              opt('Âm A là 40 Hz, Âm B là 80 Hz; B có nhịp nhanh hơn', 'A is 40 Hz, B is 80 Hz; B has a faster tempo', false, q('10 ms là mấy phần của 1 giây? Và đề cho nhịp của hai âm thế nào?', 'What part of 1 second is 10 ms? And what does the question say about the two tempos?')),
              opt('Hai âm có cùng độ cao vì đều chơi ở 80 BPM', 'Both have the same pitch as both are at 80 BPM', false, q('Cùng BPM chỉ là cùng nhịp. Hãy đếm số chu kì của mỗi sóng trong 10 ms.', 'The same BPM only means the same tempo. Count the cycles of each wave in 10 ms.')),
              opt('Âm A bổng hơn B vì sóng A thưa hơn trong 10 ms', 'A is higher as its wave is wider in 10 ms', false, q('Sóng thưa nghĩa là ít dao động hơn trong cùng thời gian. Âm như thế trầm hay bổng?', 'A spread-out wave means fewer vibrations in the same time. Is such a tone low or high?'))
            ],
            explain: q('Trong 10 ms = 0,01 s, Âm A có 4 chu kì (400 Hz), Âm B có 8 chu kì (800 Hz). Âm B bổng hơn dù cùng nhịp 80 BPM.', 'In 10 ms = 0.01 s, A has 4 cycles (400 Hz) and B has 8 cycles (800 Hz). B is higher in pitch even at the same 80 BPM.'),
            variants: [
              {
                prompt: q(
                  'Cũng với khung thời gian 10 ms (0,01 s) như hình trên, nếu một âm đơn khác vẽ được đúng 7 chu kì trọn vẹn thì tần số của nó là bao nhiêu?',
                  'Using the same 10 ms (0.01 s) window as above, if another pure tone completes exactly 7 full cycles, what is its frequency?'
                ),
                options: [
                  opt('70 Hz', '70 Hz', false, q('Con đang nhân 7 với 10. Trong 1 giây có bao nhiêu khung 10 ms?', 'You multiplied 7 by 10. How many 10 ms windows fit in 1 second?')),
                  opt('700 Hz', '700 Hz', true, q('Đúng! f = 7 / 0,01 s = 700 Hz.', 'Right! f = 7 / 0.01 s = 700 Hz.')),
                  opt('7 Hz', '7 Hz', false, q('7 là số chu kì trong 10 ms, không phải trong 1 giây.', '7 is the number of cycles in 10 ms, not in 1 second.')),
                  opt('7 000 Hz', '7,000 Hz', false, q('Con đang nhân 7 với 1 000. 1 giây gấp mấy lần 10 ms?', 'You multiplied 7 by 1,000. How many times longer than 10 ms is 1 second?'))
                ],
                explain: q('Vì 1 s = 1 000 ms = 100 × 10 ms, nên 7 chu kì trong 10 ms ứng với 7 × 100 = 700 dao động/s = 700 Hz.', 'Since 1 s = 1,000 ms = 100 × 10 ms, 7 cycles in 10 ms equal 7 × 100 = 700 cycles/s = 700 Hz.')
              }
            ]
          },
          {
            id: 'p7tp-p3',
            kind: 'find-error',
            type: 'mcq',
            skills: ['reason', 'concept'],
            prompt: q(
              'Lần 1: 90 BPM, 6 chu kì trong 20 ms. Lần 2: 120 BPM, 6 chu kì trong 20 ms. Lan nói lần 2 bổng hơn vì nhanh hơn. Điều gì cho thấy Lan sai?',
              'Trial 1: 90 BPM, 6 cycles in 20 ms. Trial 2: 120 BPM, 6 cycles in 20 ms. Lan says trial 2 is higher because it is faster. Which fact shows Lan is wrong?'
            ),
            options: [
              opt('Số chu kì trong 20 ms không đổi', 'The cycles in 20 ms stay the same', true, q('Đúng! Số chu kì không đổi nên tần số và độ cao cũng không đổi.', 'Right! The same cycle count means the same frequency and pitch.')),
              opt('Nhịp chỉ tăng thêm có 30 BPM', 'The tempo rises by only 30 BPM', false, q('Tăng nhiều hay ít thì BPM vẫn là số phách. Độ cao xem ở đâu?', 'Large or small, BPM counts beats. Where do you read pitch?')),
              opt('Khung 20 ms ngắn hơn một phách', '20 ms is shorter than one beat', false, q('Điều này đúng, nhưng nó có cho biết nốt nào bổng hơn không?', 'True, but does it tell you which note is higher?')),
              opt('Mỗi phút, lần 2 có nhiều phách hơn', 'Trial 2 has more beats per minute', false, q('Nhiều phách hơn nghĩa là nhanh hơn. Lan đã nói điều đó rồi.', 'More beats means faster. Lan has already said that.'))
            ],
            explain: q('Cả hai lần đều có 6 chu kì trong 0,02 s, tức 300 Hz. Nhịp nhanh lên mà độ cao vẫn vậy.', 'Both trials show 6 cycles in 0.02 s, which is 300 Hz. The tempo goes up but the pitch stays put.'),
            variants: [
              {
                prompt: q(
                  'Lần 1: 80 BPM, 4 chu kì trong 10 ms. Lần 2: 160 BPM, 4 chu kì trong 10 ms. Huy nói lần 2 bổng hơn vì nhanh gấp đôi. Điều gì cho thấy Huy sai?',
                  'Trial 1: 80 BPM, 4 cycles in 10 ms. Trial 2: 160 BPM, 4 cycles in 10 ms. Huy says trial 2 is higher because it is twice as fast. Which fact shows Huy is wrong?'
                ),
                options: [
                  opt('Số chu kì trong 10 ms không đổi', 'The cycles in 10 ms stay the same', true, q('Đúng! Số chu kì không đổi nên tần số và độ cao cũng không đổi.', 'Right! The same cycle count means the same frequency and pitch.')),
                  opt('Nhịp chỉ tăng thêm có 80 BPM', 'The tempo rises by only 80 BPM', false, q('Tăng nhiều hay ít thì BPM vẫn là số phách. Độ cao xem ở đâu?', 'Large or small, BPM counts beats. Where do you read pitch?')),
                  opt('Khung 10 ms ngắn hơn một phách', '10 ms is shorter than one beat', false, q('Điều này đúng, nhưng nó có cho biết nốt nào bổng hơn không?', 'True, but does it tell you which note is higher?')),
                  opt('Mỗi phút, lần 2 có nhiều phách hơn', 'Trial 2 has more beats per minute', false, q('Nhiều phách hơn nghĩa là nhanh hơn. Huy đã nói điều đó rồi.', 'More beats means faster. Huy has already said that.'))
                ],
                explain: q('Cả hai lần đều có 4 chu kì trong 0,01 s, tức 400 Hz. Nhịp nhanh lên mà độ cao vẫn vậy.', 'Both trials show 4 cycles in 0.01 s, which is 400 Hz. The tempo goes up but the pitch stays put.')
              }
            ]
          },
          {
            id: 'p7tp-p4',
            kind: 'what-if',
            type: 'mcq',
            skills: ['reason', 'concept'],
            prompt: q(
              'Từ mẫu gốc (60 BPM · 300 Hz), bạn An vừa tăng nhịp lên 120 BPM vừa chuyển sang phím 150 Hz. Hai thang thời gian (0–2 s và 0–10 ms) đổi thế nào?',
              'From a baseline (60 BPM · 300 Hz), An both raises tempo to 120 BPM and switches to a 150 Hz key. How do the two scales (0–2 s and 0–10 ms) change?'
            ),
            options: [
              opt('Cả số phách trong 2 s lẫn chu kì 10 ms tăng đôi', 'Both beats in 2 s and cycles in 10 ms double', false, q('Tần số giảm từ 300 Hz xuống 150 Hz nên số chu kì trên thang 10 ms giảm một nửa, không tăng đôi.', 'Frequency dropped from 300 to 150 Hz, so cycles in 10 ms halve rather than double.')),
              opt('Phách trong 2 s tăng đôi; sóng 10 ms giảm nửa', 'Beats in 2 s double; wave cycles in 10 ms halve', true, q('Đúng! Nhịp 60 → 120 BPM làm số phách trong 2 s tăng đôi (2 → 4), còn 300 → 150 Hz làm chu kì trong 10 ms giảm nửa (3 → 1,5).', 'Right! 60 → 120 BPM doubles beats in 2 s (2 → 4), while 300 → 150 Hz halves cycles in 10 ms (3 → 1.5).')),
              opt('Phách trong 2 s giảm nửa; sóng 10 ms tăng đôi', 'Beats in 2 s halve; wave cycles in 10 ms double', false, q('Ngược rồi: so sánh lại xem BPM đang tăng hay giảm (60 → 120) và Hz đang tăng hay giảm (300 → 150).', 'That is backwards: check again whether BPM goes up or down (60 to 120) and whether Hz goes up or down (300 to 150).')),
              opt('Cả số phách trong 2 s lẫn chu kì 10 ms giảm nửa', 'Both beats in 2 s and cycles in 10 ms halve', false, q('Nhịp tăng từ 60 lên 120 BPM nên số phách trong 2 s tăng gấp đôi chứ không giảm.', 'Tempo rose from 60 to 120 BPM, so beats in 2 s double rather than halve.'))
            ],
            explain: q('Khi đổi cả hai biến độc lập: 120 BPM làm phách trong 2 s gấp đôi, còn 150 Hz làm chu kì sóng trong 10 ms giảm nửa.', 'With both variables changed: 120 BPM doubles beats in 2 s, while 150 Hz halves wave cycles in 10 ms.')
          },
          {
            id: 'p7tp-p5',
            kind: 'explain',
            type: 'mcq',
            skills: ['concept', 'reason'],
            prompt: q(
              'Đoạn X chơi 120 BPM, đoạn Y chơi 60 BPM. Cần biết thêm điều gì để biết đoạn nào có nốt bổng hơn?',
              'Clip X plays at 120 BPM and Clip Y at 60 BPM. What else do you need to know to tell which has the higher note?'
            ),
            options: [
              opt('Số phách mỗi giây của hai đoạn', 'Beats per second in each clip', false, q('Số này suy ra được ngay từ BPM. Nó nói về nhịp hay về độ cao?', 'You can already get this from BPM. Is it about tempo or pitch?')),
              opt('Tần số Hz của nốt ở hai đoạn', 'The note’s frequency in each clip', true, q('Đúng! Nốt nào có tần số lớn hơn thì bổng hơn, bất kể nhịp.', 'Right! The note with the larger frequency is higher, whatever the tempo.')),
              opt('Độ to tính bằng dB ở hai đoạn', 'The loudness in dB of each clip', false, q('Độ to cho biết nghe mạnh hay nhẹ, không cho biết bổng hay trầm.', 'Loudness tells strong or soft, not high or low.')),
              opt('Thời lượng tính bằng giây hai đoạn', 'The length in seconds of each clip', false, q('Nghe lâu hay ngắn có làm nốt bổng lên không?', 'Does playing longer make a note higher?'))
            ],
            explain: q('BPM chỉ cho biết nhịp. Đoạn 120 BPM có thể có nốt cao hơn, thấp hơn hoặc bằng đoạn 60 BPM, tuỳ tần số.', 'BPM only tells the tempo. The 120 BPM clip may have a higher, lower or equal note, depending on frequency.')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng việc tách biệt tốc độ phách BPM và tần số âm Hz vào tình huống phòng tập ban nhạc và phát lại bản thu.', 'Apply the distinction between BPM and Hz to band practice and audio playback.'),
        questions: [
          {
            id: 'p7tp-a1',
            kind: 'real-world',
            type: 'mcq',
            skills: ['apply', 'compute'],
            prompt: q(
              'Tay trống giữ nhịp 120 BPM, bạn sáo thổi nốt 440 Hz. Mỗi giây, số lần lặp của sóng sáo so với số phách trống thế nào?',
              'A drummer keeps 120 BPM while a flute plays a 440 Hz note. Each second, how do the flute’s cycles compare with the drum’s beats?'
            ),
            options: [
              opt('Sóng sáo lặp 440 lần/s, gấp 220 lần nhịp 2 phách/s', 'Flute repeats 440/s, 220 times the 2 beats/s pace', true, q('Đúng! 440 / 2 = 220 lần.', 'Right! 440 ÷ 2 = 220 times.')),
              opt('Sóng sáo lặp 440 lần/s, gấp 3,7 lần số 120 BPM', 'Flute repeats 440/s, about 3.7 times the 120 BPM', false, q('120 BPM tính theo phút, còn 440 Hz tính theo giây; phải đổi 120 BPM = 2 phách/s trước khi chia.', '120 BPM is per minute while 440 Hz is per second; convert 120 BPM = 2 beats/s first.')),
              opt('Hai đại lượng bằng nhau vì chơi chung một bản nhạc', 'Both are equal because they play the exact same song', false, q('Cùng bản nhạc là cùng nhịp BPM (2 phách/s), còn sóng âm sáo rung 440 lần/s.', 'Playing together means sharing BPM (2 beats/s), while the flute wave vibrates 440 times/s.')),
              opt('Tốc độ trống lớn hơn vì 120 phách kéo dài cả phút', 'Drum rate is larger since 120 beats fill a minute', false, q('Quy về cùng 1 giây: trống có 2 phách/s, nhỏ hơn rất nhiều so với 440 dao động/s của sáo.', 'In the same 1 second: 2 beats/s is far smaller than the flute’s 440 cycles/s.'))
            ],
            explain: q('Đổi về cùng đơn vị giây: 120 BPM = 2 phách/s; sóng âm sáo có 440 dao động/s, gấp 440 / 2 = 220 lần tốc độ phách.', 'In the same 1 s unit: 120 BPM = 2 beats/s; the flute wave has 440 cycles/s, which is 440 ÷ 2 = 220 times faster.')
          },
          {
            id: 'p7tp-a2',
            kind: 'real-world',
            type: 'mcq',
            skills: ['apply', 'reason'],
            prompt: q(
              'Khi tua nhanh gấp đôi một băng ghi âm bài hát (từ 1× lên 2×), giọng ca sĩ vừa hát nhanh hơn vừa nghe the thé (bổng hơn). Vì sao xảy ra hiện tượng này?',
              'When an audio tape is played at double speed (2×), the singer’s voice sounds both faster and higher-pitched. Why does this happen?'
            ),
            options: [
              opt('Tua nhanh chỉ tăng BPM và độ cao luôn tăng theo', 'Speeding only raises BPM, and pitch always follows', false, q('BPM không tự làm tăng độ cao; tua băng làm thay đổi trực tiếp cả tần số sóng phát ra.', 'BPM does not inherently raise pitch; tape speed-up directly doubles the emitted wave frequency too.')),
              opt('Tua nhanh nén thời gian nên cả BPM lẫn Hz gấp đôi', 'Speeding compresses time, doubling both BPM and Hz', true, q('Đúng! Tua nhanh băng nén toàn bộ tín hiệu vào nửa thời gian nên đồng thời tăng đôi cả số phách/phút lẫn số dao động/s.', 'Right! Double-speed playback packs the whole waveform into half the time, doubling both beats/min and cycles/s.')),
              opt('Tua nhanh chỉ tăng tần số Hz còn nhịp BPM không đổi', 'Speeding only raises Hz while tempo BPM stays fixed', false, q('Khi tua băng 2×, bản nhạc cũng chạy hết trong nửa thời gian nên nhịp BPM cũng tăng gấp đôi.', 'At 2× playback, the song finishes in half the time, so tempo BPM also doubles.')),
              opt('Tua nhanh làm tăng biên độ nên giọng nghe bổng hơn', 'Speeding raises amplitude so the voice sounds high', false, q('Biên độ chỉ quyết định độ to, không quyết định độ cao; giọng bổng lên là do tần số Hz tăng gấp đôi.', 'Amplitude sets loudness, not pitch; higher pitch comes from doubled frequency Hz.'))
            ],
            explain: q('Tua nhanh băng ghi âm nén toàn bộ đường sóng theo thời gian nên cả tốc độ phách (BPM) lẫn tần số âm (Hz) cùng tăng gấp đôi.', 'Speeding up a recording compresses the waveform in time, doubling both tempo (BPM) and frequency (Hz) together.')
          },
          {
            id: 'p7tp-a3',
            kind: 'explain',
            type: 'open',
            skills: ['apply', 'concept'],
            prompt: q(
              'Vì sao trên hình minh họa vật lý, người ta vẽ sóng âm đơn (Hz) trên thang mili-giây (ms) còn nhịp phách (BPM) trên thang giây (s) hoặc phút?',
              'Why do physics diagrams plot pure-tone waves (Hz) on a millisecond (ms) scale while plotting beat tempo (BPM) on a seconds (s) or minutes scale?'
            ),
            points: [
              q('Nêu nhịp BPM chỉ lặp vài lần mỗi giây nên thang giây/phút dễ đếm.', 'State BPM repeats only a few times per second, fitting a seconds/minutes scale.'),
              q('Nêu sóng âm nghe được lặp hàng trăm lần/s nên cần thang ms để thấy từng chu kì.', 'State audible waves repeat hundreds of times/s, needing a ms scale to see cycles.')
            ],
            model: q(
              'Nhịp phách BPM chỉ lặp khoảng 1–3 lần mỗi giây nên vẽ trên thang giây (0–2 s) sẽ thấy rõ từng phách. Ngược lại, âm đơn nghe được dao động hàng trăm lần mỗi giây (ví dụ 300 Hz), nên phải phóng to sang thang mili-giây (0–10 ms) mới nhìn rõ từng chu kì sóng.',
              'Beat tempo repeats only about 1–3 times per second, so a seconds scale (0–2 s) shows each beat clearly. Audible pure tones vibrate hundreds of times per second (e.g., 300 Hz), so a millisecond scale (0–10 ms) is needed to see individual wave cycles.'
            ),
            explain: q('Mỗi giây chỉ có vài phách nhưng có hàng trăm dao động. Mỗi thứ cần một thang thời gian vừa với nó.', 'Each second holds only a few beats but hundreds of vibrations. Each needs a time scale that fits it.')
          }
        ],
        mission: q(
          'Nhiệm vụ thực tế: Nếu có sẵn một chiếc đàn phím hoặc ứng dụng máy đếm nhịp cùng người lớn, hãy bấm lặp một phím duy nhất lúc chậm rồi lúc nhanh dần để tự cảm nhận nhịp nhanh hơn nhưng độ cao nốt không đổi.',
          'Real-world mission: With an adult and a keyboard or metronome app, tap one single key slowly and then faster to observe directly that tempo increases while the note pitch stays unchanged.'
        )
      },

      review: {
        cards: [
          { id: 'p7tp-r1', front: q('Đơn vị BPM đo đại lượng gì và đổi sang phách/giây như thế nào?', 'What does BPM measure and how do you convert it to beats per second?'), back: q('BPM đo tốc độ phách (số phách mỗi phút); chia cho 60 để ra số phách mỗi giây.', 'BPM measures beat tempo (beats per minute); divide by 60 to get beats per second.') },
          { id: 'p7tp-r2', front: q('Tần số âm (Hz) đo đại lượng gì và quyết định đặc trưng nào của âm?', 'What does sound frequency (Hz) measure and which sound property does it set?'), back: q('Hz là số dao động nguồn âm thực hiện trong 1 giây; tần số quyết định độ cao (trầm/bổng) của âm.', 'Hz is vibrations per second of the sound source; frequency determines pitch (low/high).') },
          { id: 'p7tp-r3', front: q('Đếm được 4 chu kì sóng trong khung 10 ms (0,01 s) thì tần số âm bằng bao nhiêu?', 'If a wave completes 4 cycles in a 10 ms (0.01 s) window, what is its frequency?'), back: q('400 Hz (lấy 4 chu kì chia cho 0,01 giây = 400 dao động/s).', '400 Hz (4 cycles divided by 0.01 s = 400 cycles/s).') },
          { id: 'p7tp-r4', front: q('Muốn chứng minh tăng BPM không làm đổi độ cao, cần kiểm soát biến thế nào?', 'How should you control variables to show raising BPM does not change pitch?'), back: q('Giữ nguyên một nguồn âm cố định (cùng Hz), chỉ đổi BPM và giữ mẫu gốc để đối chiếu trực tiếp.', 'Keep one sound source fixed (same Hz), vary only BPM, and keep the baseline to compare directly.') },
          { id: 'p7tp-r5', front: q('Vì sao tua nhanh băng ghi âm 2× làm giọng ca sĩ vừa nhanh hơn vừa bổng hơn?', 'Why does 2× tape playback make a voice both faster and higher-pitched?'), back: q('Vì tua nhanh nén toàn bộ tín hiệu theo thời gian nên cả tốc độ phách (BPM) lẫn tần số sóng (Hz) đều tăng gấp đôi.', 'Because speeding compresses the waveform in time, doubling both tempo (BPM) and wave frequency (Hz).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
