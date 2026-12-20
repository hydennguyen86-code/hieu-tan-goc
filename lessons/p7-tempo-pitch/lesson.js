/* Lesson: p7-tempo-pitch — Tốc độ phách BPM và tần số âm Hz
 * Liên môn: KHTN 7 (Bài 13 Độ to và độ cao của âm — KNTT) × Âm nhạc (tốc độ phách BPM) × Toán 7 (đổi đơn vị thời gian, tỉ số).
 * Chủ đề: Ban nhạc lớp em — phân biệt tốc độ phách BPM (thang giây/phút) và tần số âm đơn Hz (thang ms),
 * thay từng biến độc lập so với mẫu gốc, tránh nhầm tăng nhịp là tăng cao độ.
 * Luật 77: mọi SVG dùng viewBox 400, size 21 (>= 17.5 px trên điện thoại 390 px).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function opt(vi, en, correct, feedback) {
    return { text: { vi: vi, en: en }, correct: !!correct, feedback: feedback };
  }

  function sinePoints(x0, yMid, width, amp, cycles) {
    var pts = [];
    var steps = 60;
    for (var i = 0; i <= steps; i++) {
      var frac = i / steps;
      var x = (x0 + frac * width).toFixed(1);
      var y = (yMid - Math.sin(frac * cycles * Math.PI * 2) * amp).toFixed(1);
      pts.push(x + ',' + y);
    }
    return pts.join(' ');
  }

  function hookSvg() {
    return [
      '<svg viewBox="0 0 400 245" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="237" rx="14" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.5"/>',
      T(200, 28, 'Cùng nốt 300 Hz: 60 BPM → 120 BPM', 'Same 300 Hz note: 60 → 120 BPM', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      '<rect x="18" y="54" width="174" height="122" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>',
      T(105, 82, '60 BPM (1/s)', '60 BPM (1/s)', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '700' }),
      '<circle cx="65" cy="116" r="9" fill="#0284c7"/>',
      '<circle cx="145" cy="116" r="9" fill="#0284c7"/>',
      T(105, 156, 'Nốt 300 Hz', '300 Hz note', { size: 21, anchor: 'middle', fill: '#15803d', weight: '600' }),
      '<rect x="208" y="54" width="174" height="122" rx="10" fill="#ffffff" stroke="#d97706" stroke-width="2"/>',
      T(295, 82, '120 BPM (2/s)', '120 BPM (2/s)', { size: 21, anchor: 'middle', fill: '#b45309', weight: '700' }),
      '<circle cx="235" cy="116" r="9" fill="#d97706"/>',
      '<circle cx="275" cy="116" r="9" fill="#d97706"/>',
      '<circle cx="315" cy="116" r="9" fill="#d97706"/>',
      '<circle cx="355" cy="116" r="9" fill="#d97706"/>',
      T(295, 156, 'Độ cao đổi?', 'Pitch changes?', { size: 21, anchor: 'middle', fill: '#b45309', weight: '700' }),
      T(200, 212, 'Nhịp nhanh gấp đôi: nốt có bổng hơn?', 'Twice as fast: does the note go higher?', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '600' }),
      '</svg>'
    ].join('');
  }

  function whyCard1Svg() {
    return [
      '<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="217" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      T(200, 28, '1. Tốc độ phách BPM ở thang giây', '1. Tempo BPM lives on seconds', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      '<rect x="16" y="68" width="144" height="96" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
      T(88, 106, 'Tăng BPM', 'Raise BPM', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      T(88, 142, 'phách/phút', 'beats/min', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '600' }),
      '<line x1="166" y1="116" x2="216" y2="116" stroke="#0284c7" stroke-width="3"/>',
      '<polygon points="216,109 228,116 216,123" fill="#0284c7"/>',
      T(192, 92, 'Đổi', 'Shifts', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '700' }),
      '<rect x="234" y="68" width="150" height="96" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>',
      T(309, 106, 'Phách dày hơn', 'Closer beats', { size: 21, anchor: 'middle', fill: '#14532d', weight: '700' }),
      T(309, 142, 'cao độ giữ', 'pitch stays', { size: 21, anchor: 'middle', fill: '#166534', weight: '600' }),
      '</svg>'
    ].join('');
  }

  function whyCard2Svg() {
    return [
      '<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="217" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      T(200, 28, '2. Tần số Hz ở thang mili-giây', '2. Frequency Hz lives on ms', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      '<rect x="16" y="68" width="144" height="96" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(88, 106, 'Tăng tần số', 'Raise Hz', { size: 21, anchor: 'middle', fill: '#92400e', weight: '700' }),
      T(88, 142, 'dao động/s', 'cycles/sec', { size: 21, anchor: 'middle', fill: '#b45309', weight: '600' }),
      '<line x1="166" y1="116" x2="216" y2="116" stroke="#d97706" stroke-width="3"/>',
      '<polygon points="216,109 228,116 216,123" fill="#d97706"/>',
      T(192, 92, 'Đổi', 'Shifts', { size: 21, anchor: 'middle', fill: '#92400e', weight: '700' }),
      '<rect x="234" y="68" width="150" height="96" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
      T(309, 106, 'Âm bổng hơn', 'Higher pitch', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      T(309, 142, 'nhịp BPM giữ', 'BPM stays', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '600' }),
      '</svg>'
    ].join('');
  }

  function whyCard3Svg() {
    return [
      '<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="217" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      T(200, 28, '3. So sánh công bằng: đổi từng biến', '3. Fair test: vary one at a time', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      '<rect x="16" y="68" width="144" height="96" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
      T(88, 106, 'Giữ mẫu gốc', 'Keep base', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      T(88, 142, 'đổi 1 biến', 'change 1 var', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '600' }),
      '<line x1="166" y1="116" x2="216" y2="116" stroke="#15803d" stroke-width="3"/>',
      '<polygon points="216,109 228,116 216,123" fill="#15803d"/>',
      T(192, 92, 'Thấy', 'Shows', { size: 21, anchor: 'middle', fill: '#15803d', weight: '700' }),
      '<rect x="234" y="68" width="150" height="96" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>',
      T(309, 106, 'BPM ≠ Hz', 'BPM ≠ Hz', { size: 21, anchor: 'middle', fill: '#14532d', weight: '700' }),
      T(309, 142, 'độc lập nhau', 'independent', { size: 21, anchor: 'middle', fill: '#166534', weight: '600' }),
      '</svg>'
    ].join('');
  }

  function connectP2Svg() {
    var wA = sinePoints(64, 96, 280, 18, 3);
    var wB = sinePoints(64, 174, 280, 18, 6);
    return [
      '<svg viewBox="0 0 400 245" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="237" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      T(200, 26, 'Hai âm cùng 80 BPM · khung 10 ms', 'Two tones · 80 BPM · 10 ms', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      '<line x1="64" y1="96" x2="344" y2="96" stroke="#cbd5e1" stroke-width="1.5"/>',
      '<polyline points="' + wA + '" fill="none" stroke="#0284c7" stroke-width="3"/>',
      T(32, 102, 'Âm A', 'A', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '700' }),
      '<line x1="64" y1="174" x2="344" y2="174" stroke="#cbd5e1" stroke-width="1.5"/>',
      '<polyline points="' + wB + '" fill="none" stroke="#15803d" stroke-width="3"/>',
      T(32, 180, 'Âm B', 'B', { size: 21, anchor: 'middle', fill: '#15803d', weight: '700' }),
      T(64, 222, '0', '0', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      T(204, 222, '5 ms', '5 ms', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      T(344, 222, '10 ms', '10 ms', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      '</svg>'
    ].join('');
  }

  function summarySvg() {
    return [
      '<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="4" y="4" width="392" height="217" rx="14" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.5"/>',
      T(200, 28, 'Phân biệt BPM (s) và tần số Hz (ms)', 'BPM (s) vs frequency Hz (ms)', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      '<rect x="14" y="68" width="112" height="84" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>',
      T(70, 100, 'BPM', 'BPM', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      T(70, 134, 'nhịp (s)', 'pace (s)', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      '<line x1="130" y1="110" x2="156" y2="110" stroke="#0284c7" stroke-width="3"/>',
      '<polygon points="156,103 166,110 156,117" fill="#0284c7"/>',
      '<rect x="170" y="68" width="102" height="84" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>',
      T(221, 100, 'Độc lập', 'Separate', { size: 21, anchor: 'middle', fill: '#14532d', weight: '700' }),
      T(221, 134, 'so gốc', 'vs base', { size: 21, anchor: 'middle', fill: '#166534', weight: '600' }),
      '<line x1="276" y1="110" x2="298" y2="110" stroke="#d97706" stroke-width="3"/>',
      '<polygon points="298,103 308,110 298,117" fill="#d97706"/>',
      '<rect x="312" y="68" width="76" height="84" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
      T(350, 100, 'Hz', 'Hz', { size: 21, anchor: 'middle', fill: '#92400e', weight: '700' }),
      T(350, 134, 'cao độ', 'pitch', { size: 21, anchor: 'middle', fill: '#b45309', weight: '600' }),
      T(200, 194, 'Âm đơn · Tai nghe 20–20 000 Hz', 'Pure tone · Hearing 20–20,000 Hz', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '600' }),
      '</svg>'
    ].join('');
  }

  function kpSvg(titleVi, titleEn, subVi, subEn, bg, stroke) {
    return [
      '<svg viewBox="0 0 400 130" xmlns="http://www.w3.org/2000/svg">',
      '<rect x="6" y="6" width="388" height="118" rx="12" fill="' + bg + '" stroke="' + stroke + '" stroke-width="2"/>',
      T(200, 44, titleVi, titleEn, { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      T(200, 92, subVi, subEn, { size: 21, anchor: 'middle', fill: '#334155', weight: '600' }),
      '</svg>'
    ].join('');
  }

  KL.registerLesson({
    id: 'p7-tempo-pitch',
    version: 1,
    minutes: 25,
    grade: 7,
    subject: 'physics',
    summary: q(
      'Phân biệt tốc độ phách (BPM, thang giây) với tần số âm đơn (Hz, thang mili-giây); thay từng biến độc lập so với mẫu gốc để tránh nhầm tăng nhịp là tăng cao độ.',
      'Distinguish beat tempo (BPM, seconds scale) from pure-tone frequency (Hz, milliseconds scale); vary one variable at a time against a baseline to avoid confusing faster tempo with higher pitch.'
    ),
    terms: [
      { vi: 'tốc độ phách (BPM)', en: 'tempo (BPM)', note: q('số phách lặp lại trong một phút (beats per minute); chia cho 60 để ra số phách mỗi giây', 'number of beats per minute; divide by 60 to get beats per second') },
      { vi: 'tần số âm (Hz)', en: 'sound frequency (Hz)', note: q('số dao động nguồn âm thực hiện trong một giây; quyết định độ cao (trầm hay bổng) của âm', 'number of vibrations per second; determines the pitch (low or high) of a sound') },
      { vi: 'âm đơn', en: 'pure tone', note: q('âm thanh dao động điều hòa với một tần số xác định, biểu diễn bằng một đường hình sin đều', 'a sound oscillating at one single frequency, represented by a regular sine wave') },
      { vi: 'mẫu gốc đối chiếu', en: 'baseline reference', note: q('trạng thái ban đầu giữ cố định (ví dụ 90 BPM · 300 Hz) để so sánh công bằng khi chỉ đổi một biến mỗi lần', 'a fixed starting reference (e.g., 90 BPM · 300 Hz) used for fair comparison when changing one variable at a time') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-20', title: q('KHTN 7 Bài 13: Độ to và độ cao của âm', 'Loudness and pitch of sound (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ciMQbshlvrQ' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tempo BPM vs Pitch Frequency Hz physics of music (tiếng Anh)', 'Tempo BPM vs Pitch Frequency Hz physics of music (English)'), url: search('tempo BPM vs pitch frequency Hz sound wave physics') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Giả sử trong buổi tập ban nhạc lớp em, bạn Minh thổi một nốt sáo âm đơn 300 Hz theo nhịp 60 BPM (1 phách mỗi giây). Thầy giáo hô: "Giữ nguyên đúng nốt sáo đó, nhưng thổi nhanh nhịp gấp đôi lên 120 BPM!"',
          'Suppose in class band practice, Minh plays a 300 Hz pure flute note at 60 BPM (1 beat per second). The teacher calls: "Keep that exact same note, but play twice as fast at 120 BPM!"'
        ),
        prompt: q(
          'Khi tăng tốc độ nhịp từ 60 BPM lên 120 BPM mà giữ nguyên nốt sáo 300 Hz, độ cao (trầm/bổng) của nốt nhạc thay đổi thế nào?',
          'When tempo doubles from 60 BPM to 120 BPM while keeping the 300 Hz note, how does the pitch of the note change?'
        ),
        figure: {
          svg: hookSvg(),
          alt: q('Hai khung so sánh 60 BPM (1 phách/s) và 120 BPM (2 phách/s) cùng chơi nốt 300 Hz, đặt câu hỏi độ cao có đổi không.', 'Two panels comparing 60 BPM (1 beat/s) and 120 BPM (2 beats/s) on the same 300 Hz note, asking whether pitch changes.')
        },
        options: [
          opt('Bổng lên gấp đôi vì tốc độ nhịp đã tăng gấp đôi lên 120 BPM', 'Becomes twice as high in pitch because tempo doubled to 120 BPM', false, q('Tăng BPM chỉ làm các phách đến nhanh hơn, không làm nguồn âm dao động nhanh hơn trong mỗi giây.', 'Raising BPM brings beats closer together without increasing the wave frequency.')),
          opt('Giữ nguyên độ cao vì tần số dao động của nốt vẫn là 300 Hz', 'Pitch stays unchanged because the note frequency remains 300 Hz', true, q('Đúng rồi! Tốc độ phách BPM và tần số dao động Hz là hai đại lượng độc lập; giữ 300 Hz thì độ cao giữ nguyên.', 'Right! Beat tempo (BPM) and wave frequency (Hz) are independent; keeping 300 Hz keeps the pitch unchanged.')),
          opt('Trầm đi một nửa vì mỗi phách ngắn lại còn nửa giây', 'Drops to half the pitch because each beat lasts half a second', false, q('Thời gian mỗi phách ngắn lại chỉ là nhịp nhanh hơn, không làm giảm tần số 300 Hz.', 'Shorter beat intervals only speed up the rhythm; they do not lower the 300 Hz frequency.')),
          opt('Bổng hơn một chút vì gõ dồn dập nghe căng hơn', 'Slightly higher because rapid beats sound tenser', false, q('Nhịp dồn dập chỉ làm bản nhạc nghe gấp gáp hơn; độ cao do tần số quyết định, mà nốt vẫn là 300 Hz nên không bổng lên chút nào.', 'Rapid beats only make the music feel more urgent; pitch is set by frequency, and the note is still 300 Hz, so it is not higher at all.'))
        ],
        answer: 1,
        reveal: q(
          'Độ cao của âm phụ thuộc vào tần số dao động (300 Hz), không phụ thuộc tốc độ phách (BPM). Tăng từ 60 BPM lên 120 BPM chỉ làm phách gõ dày gấp đôi, còn nốt nhạc vẫn giữ nguyên độ cao.',
          'Pitch depends on sound frequency (300 Hz), not beat tempo (BPM). Raising tempo from 60 to 120 BPM doubles the beat rate while leaving the note pitch unchanged.'
        )
      },

      explore: {
        intro: q(
          'Đi đủ 4 chặng: Dự đoán → Thử đổi từng biến BPM và Hz độc lập so với mẫu gốc trên 2 thang thời gian (s và ms) → Giải thích → Tự giải câu mới.',
          'Complete all 4 stages: Predict → Vary BPM and Hz independently vs baseline on two timescales (s and ms) → Explain → Solve a new case.'
        ),
        widget: 'p7-tempo-pitch/tempo-pitch-lab',
        tasks: [
          { id: 'predict', auto: true, text: q('Dự đoán thang nào thay đổi khi giữ 300 Hz và tăng nhịp từ 90 BPM lên 120 BPM.', 'Predict which timescale changes when keeping 300 Hz and raising tempo from 90 to 120 BPM.') },
          { id: 'try', auto: true, text: q('Thử hai phép thử độc lập so với mẫu gốc (90 BPM · 300 Hz): đổi riêng BPM và đổi riêng Hz.', 'Run two independent trials against baseline (90 BPM · 300 Hz): change BPM only, then change Hz only.') },
          { id: 'explain', auto: true, text: q('Giải thích vì sao tăng BPM không làm tăng độ cao (Hz) của nốt nhạc.', 'Explain why raising BPM does not raise the pitch (Hz) of the note.') },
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
                alt: q('Tăng tốc độ phách BPM làm phách dày hơn trên thang giây nhưng không đổi cao độ.', 'Raising BPM packs beats closer on the seconds scale while pitch stays unchanged.'),
                text: q('BPM (phách/phút) đo tốc độ lặp nhịp trên thang giây (1 phút = 60 s); tăng BPM không làm đổi độ cao nốt.', 'BPM (beats/min) measures rhythm pace on the seconds scale (1 min = 60 s); raising BPM does not change pitch.')
              },
              {
                svg: whyCard2Svg(),
                alt: q('Tăng tần số Hz làm sóng âm dày hơn trên thang mili-giây và âm nghe bổng hơn, không đổi BPM.', 'Raising Hz packs more wave cycles on the millisecond scale for higher pitch without changing BPM.'),
                text: q('Tần số f (Hz = dao động/s) đo tốc độ rung nguồn âm trên thang ms và quyết định độ cao.', 'Frequency f (Hz = cycles/s) measures vibration rate on the ms scale and sets pitch.')
              },
              {
                svg: whyCard3Svg(),
                alt: q('Giữ mẫu gốc và đổi từng biến một cho thấy BPM và Hz độc lập nhau.', 'Keeping a baseline and changing one variable at a time shows BPM and Hz are independent.'),
                text: q('Muốn kết luận nguyên nhân công bằng, phải giữ mẫu gốc và chỉ đổi từng biến một (BPM riêng, Hz riêng).', 'For a fair comparison, keep a baseline and change only one variable at a time (BPM alone, then Hz alone).')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Nguồn & mô hình: Theo KHTN 7 KNTT Bài 13, tần số là số dao động/s (Hz), tai người nghe khoảng 20–20 000 Hz. Số liệu bài là ví dụ giả sử với âm đơn và nhịp đều.',
              'Source & model note: Frequency is cycles/s (Hz) and human hearing spans about 20–20,000 Hz (Science 7 KNTT Lesson 13; OpenStax Physics 13.2 & 14.1). Numbers are assumed pure-tone, steady-tempo examples.'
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
                opt('180 phách/s vì BPM đã tính theo giây', '180 beats/s because BPM is already per second', false, q('BPM là phách mỗi phút (60 giây), nên cần chia 180 cho 60.', 'BPM is beats per minute (60 s), so divide 180 by 60.')),
                opt('3 phách/s vì lấy 180 chia cho 60', '3 beats/s from dividing 180 by 60', true, q('Đúng! 1 phút = 60 s, nên 180 BPM = 180 / 60 = 3 phách mỗi giây.', 'Correct! 1 min = 60 s, so 180 BPM = 180 / 60 = 3 beats per second.')),
                opt('30 phách/s vì lấy 180 chia cho 6', '30 beats/s from dividing 180 by 6', false, q('1 phút có 60 giây, không phải 6 giây: 180 / 60 = 3 phách/s.', '1 minute has 60 seconds, not 6: 180 / 60 = 3 beats/s.')),
                opt('0,3 phách/s vì lấy 60 chia cho 180', '0.3 beats/s from dividing 60 by 180', false, q('Phải lấy số phách (180) chia cho 60 giây để ra 3 phách/s.', 'Divide beats (180) by 60 seconds to get 3 beats/s.'))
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
                'Giả sử phím đàn âm đơn 250 Hz được bấm tăng nhịp từ 60 BPM lên 120 BPM trên đúng phím đó. Cặp (dao động/s, phách/s) lúc sau là gì?',
                'Suppose a 250 Hz pure-tone key is played faster from 60 to 120 BPM on the exact same key. What is (vibrations/s, beats/s) afterward?'
              ),
              options: [
                opt('500 dao động/s và 2 phách/s vì cả hai cùng gấp đôi', '500 vibrations/s and 2 beats/s because both double', false, q('Đúng phím đàn đó nên tần số vẫn là 250 Hz (250 dao động/s), không tăng lên 500.', 'Same key means frequency stays 250 Hz (250 vibrations/s), not 500.')),
                opt('250 dao động/s và 120 phách/s', '250 vibrations/s and 120 beats/s', false, q('120 BPM là 120 phách mỗi phút, tức 120 / 60 = 2 phách mỗi giây.', '120 BPM is per minute, which is 120 / 60 = 2 beats per second.')),
                opt('250 dao động/s và 2 phách/s', '250 vibrations/s and 2 beats/s', true, q('Chuẩn! Tần số giữ nguyên 250 dao động/s (250 Hz), còn 120 BPM = 120 / 60 = 2 phách/s.', 'Spot on! Frequency remains 250 vibrations/s (250 Hz), while 120 BPM = 120 / 60 = 2 beats/s.')),
                opt('125 dao động/s và 2 phách/s', '125 vibrations/s and 2 beats/s', false, q('Tăng nhịp bấm phím không làm giảm tần số 250 Hz của phím đàn.', 'Playing faster does not halve the key frequency of 250 Hz.'))
              ],
              explain: q('Phím đàn không đổi nên tần số vẫn là 250 Hz (250 dao động/s); nhịp 120 BPM tương ứng 120 / 60 = 2 phách/s.', 'Same key keeps frequency at 250 Hz (250 vibrations/s); 120 BPM equals 120 / 60 = 2 beats/s.')
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: summarySvg(),
          alt: q('Sơ đồ tổng hợp: BPM đo nhịp trên thang giây, độc lập với tần số Hz đo cao độ trên thang mili-giây.', 'Summary diagram: BPM measures tempo on the seconds scale, independent of frequency Hz setting pitch on the ms scale.')
        },
        keyPoints: [
          {
            svg: kpSvg('BPM = phách / phút (thang s)', 'BPM = beats / min (s scale)', 'Đổi sang giây: lấy BPM : 60', 'Per second: divide BPM by 60', '#e0f2fe', '#0284c7'),
            alt: q('BPM là số phách mỗi phút trên thang giây; đổi ra phách/giây bằng cách chia cho 60.', 'BPM is beats per minute on the seconds scale; divide by 60 for beats per second.'),
            text: q('BPM đo tốc độ phách (thang giây): số phách/s = BPM / 60.', 'BPM measures beat tempo (seconds scale): beats/s = BPM / 60.')
          },
          {
            svg: kpSvg('Hz = dao động / s (thang ms)', 'Hz = cycles / s (ms scale)', 'Tần số càng lớn, âm càng bổng', 'Higher frequency, higher pitch', '#fef3c7', '#d97706'),
            alt: q('Tần số Hz là số dao động trong 1 giây, quyết định độ cao âm và quan sát trên thang mili-giây.', 'Frequency in Hz is cycles per second, determining pitch on the millisecond scale.'),
            text: q('Tần số Hz quyết định độ cao của âm (thang ms).', 'Frequency in Hz determines pitch (millisecond scale).')
          },
          {
            svg: kpSvg('BPM và Hz độc lập nhau', 'BPM and Hz are independent', 'Thang s cho nhịp, thang ms cho sóng', 's scale: beats · ms scale: waves', '#dcfce7', '#15803d'),
            alt: q('Tốc độ phách BPM và tần số Hz độc lập nhau; tăng nhịp không làm tăng cao độ.', 'Tempo BPM and frequency Hz are independent; faster tempo does not raise pitch.'),
            text: q('Mỗi đại lượng đọc trên thang thời gian riêng.', 'Read each quantity on its own time scale.')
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
            wrongFeedback: q('15 giây bằng 1/4 phút (15 / 60 = 0,25 phút), nên số phách là 96 × 15 / 60 = 24 phách.', '15 seconds is 1/4 of a minute (15 / 60 = 0.25 min), so beats = 96 × 15 / 60 = 24 beats.'),
            explain: q('Đổi 15 s = 15 / 60 = 0,25 phút (hoặc 96 / 60 = 1,6 phách/s). Số phách trong 15 s là 96 × 0,25 = 24 phách.', '15 s = 15 / 60 = 0.25 min (or 96 / 60 = 1.6 beats/s). Beats in 15 s = 96 × 0.25 = 24 beats.')
          },
          {
            id: 'p7tp-p2',
            kind: 'connect',
            type: 'mcq',
            skills: ['visual', 'concept'],
            figure: {
              svg: connectP2Svg(),
              alt: q('Hai đường sóng âm đơn trong khung 10 ms ở cùng nhịp 80 BPM: Âm A có 3 chu kì, Âm B có 6 chu kì.', 'Two pure-tone waveforms in a 10 ms window at the same 80 BPM: Sound A shows 3 cycles, Sound B shows 6 cycles.')
            },
            prompt: q(
              'Quan sát hai đường sóng âm đơn trong khung 10 ms ở trên (cả hai đều chơi ở cùng nhịp 80 BPM). Nhận xét nào đúng về tần số và độ cao?',
              'Inspect the two pure-tone waves in the 10 ms window above (both played at 80 BPM). Which statement about frequency and pitch is right?'
            ),
            options: [
              opt('Âm A là 300 Hz, Âm B là 600 Hz; Âm B bổng hơn còn tốc độ nhịp như nhau', 'Sound A is 300 Hz, Sound B is 600 Hz; B is higher in pitch at the same tempo', true, q('Đúng! 10 ms = 0,01 s: Âm A có 3 / 0,01 = 300 Hz, Âm B có 6 / 0,01 = 600 Hz (bổng hơn), còn nhịp cùng 80 BPM.', 'Correct! 10 ms = 0.01 s: A has 3 / 0.01 = 300 Hz, B has 6 / 0.01 = 600 Hz (higher pitch), both at 80 BPM.')),
              opt('Âm A là 30 Hz, Âm B là 60 Hz; Âm B có nhịp nhanh gấp đôi Âm A', 'Sound A is 30 Hz, Sound B is 60 Hz; B has twice the tempo of A', false, q('10 ms = 0,01 s nên phải chia cho 0,01 (ra 300 Hz và 600 Hz), và đề nêu cả hai cùng 80 BPM.', '10 ms = 0.01 s gives 300 Hz and 600 Hz, and both share 80 BPM.')),
              opt('Âm A và Âm B có cùng độ cao vì cùng chơi ở nhịp 80 BPM', 'Sound A and Sound B have the same pitch because both play at 80 BPM', false, q('Cùng BPM chỉ là cùng tốc độ nhịp; Âm B có số chu kì gấp đôi trong 10 ms nên bổng hơn.', 'Same BPM means same tempo; B has twice as many cycles in 10 ms so it is higher in pitch.')),
              opt('Âm A bổng hơn Âm B vì sóng của Âm A thưa hơn trong 10 ms', 'Sound A is higher in pitch because its wave is more spread out in 10 ms', false, q('Sóng càng thưa thì tần số càng nhỏ và âm càng trầm, không phải bổng hơn.', 'More spread-out waves mean lower frequency and lower pitch, not higher.'))
            ],
            explain: q('Trong 10 ms = 0,01 s, Âm A thực hiện 3 chu kì (300 Hz) và Âm B thực hiện 6 chu kì (600 Hz), nên Âm B bổng hơn dù cùng nhịp 80 BPM.', 'In 10 ms = 0.01 s, A completes 3 cycles (300 Hz) and B completes 6 cycles (600 Hz), so B is higher in pitch at the same 80 BPM.'),
            variants: [
              {
                prompt: q(
                  'Cũng với khung thời gian 10 ms (0,01 s) như hình trên, nếu một âm đơn khác vẽ được đúng 5 chu kì trọn vẹn thì tần số của nó là bao nhiêu?',
                  'Using the same 10 ms (0.01 s) window as above, if another pure tone completes exactly 5 full cycles, what is its frequency?'
                ),
                options: [
                  opt('50 Hz vì lấy 5 × 10', '50 Hz from 5 × 10', false, q('10 ms = 0,01 s, nên trong 1 giây (1 000 ms) có 5 × 100 = 500 chu kì (500 Hz).', '10 ms = 0.01 s, so 1 second (1,000 ms) holds 5 × 100 = 500 cycles (500 Hz).')),
                  opt('500 Hz vì 5 chu kì trong 0,01 s ứng với 500 chu kì trong 1 s', '500 Hz because 5 cycles in 0.01 s equals 500 cycles in 1 s', true, q('Chính xác! f = 5 / 0,01 s = 500 Hz.', 'Exact! f = 5 / 0.01 s = 500 Hz.')),
                  opt('5 Hz vì đếm được 5 chu kì trên hình', '5 Hz because there are 5 cycles shown', false, q('5 là số chu kì trong 10 ms, không phải trong 1 giây.', '5 is the cycles in 10 ms, not in 1 second.')),
                  opt('5 000 Hz vì lấy 5 × 1 000', '5,000 Hz from 5 × 1,000', false, q('1 giây gấp 100 lần 10 ms (1 000 / 10 = 100), nên 5 × 100 = 500 Hz.', '1 second is 100 times 10 ms (1,000 / 10 = 100), giving 5 × 100 = 500 Hz.'))
                ],
                explain: q('Vì 1 s = 1 000 ms = 100 × 10 ms, nên 5 chu kì trong 10 ms tương ứng 5 × 100 = 500 dao động/s = 500 Hz.', 'Since 1 s = 1,000 ms = 100 × 10 ms, 5 cycles in 10 ms equal 5 × 100 = 500 cycles/s = 500 Hz.')
              }
            ]
          },
          {
            id: 'p7tp-p3',
            kind: 'find-error',
            type: 'mcq',
            skills: ['reason', 'concept'],
            prompt: q(
              'Bạn Huy gõ một thanh kim loại phát âm đơn 500 Hz nhanh dần từ 70 BPM lên 140 BPM rồi kết luận: "Vì mình gõ nhanh gấp đôi nên tần số âm tăng lên 1 000 Hz và tiếng kêu bổng hơn." Huy sai ở điểm nào?',
              'Huy taps a 500 Hz metal bar faster from 70 BPM to 140 BPM and concludes: "Since I tapped twice as fast, the frequency doubled to 1,000 Hz and the pitch rose." Where is Huy wrong?'
            ),
            options: [
              opt('Huy nhầm BPM với tần số Hz; thanh vẫn rung 500 Hz', 'Huy mixed up BPM and Hz; the bar stays at 500 Hz', true, q('Đúng! Gõ nhanh hơn chỉ tăng BPM (số lần gõ/phút), còn tần số dao động riêng của thanh kim loại vẫn giữ 500 Hz.', 'Right! Tapping faster raises BPM only; the metal bar still vibrates at 500 Hz.')),
              opt('Huy nhân sai số học vì 140 không gấp đôi 70', 'Huy made an arithmetic mistake because 140 is not twice 70', false, q('140 đúng bằng 2 × 70; lỗi của Huy là cho rằng tăng BPM làm tăng tần số Hz.', '140 is indeed 2 × 70; Huy\'s error is thinking higher BPM raises Hz.')),
              opt('Huy quên rằng thanh kim loại 500 Hz nằm ngoài ngưỡng nghe của người', 'Huy forgot that a 500 Hz metal bar is outside human hearing', false, q('500 Hz nằm hoàn toàn trong ngưỡng nghe của người (20 Hz – 20 000 Hz).', '500 Hz sits well inside human hearing (20 Hz – 20,000 Hz).')),
              opt('Huy đúng vì gõ nhanh làm thanh rung mạnh nên bổng hơn', 'Huy is right: faster hits vibrate harder, so higher', false, q('Rung mạnh hơn (biên độ lớn) chỉ làm tiếng to hơn, không làm bổng hơn; thanh vẫn rung 500 Hz nên Huy chưa đúng.', 'Harder vibration (bigger amplitude) only makes it louder, not higher; the bar still vibrates at 500 Hz, so Huy is wrong.'))
            ],
            explain: q('Tốc độ gõ (BPM) chỉ đổi khoảng thời gian giữa các tiếng gõ; tần số dao động riêng (500 Hz) và độ cao của thanh kim loại không đổi.', 'Tapping tempo (BPM) changes only the gap between taps; the bar\'s natural frequency (500 Hz) and pitch stay unchanged.'),
            variants: [
              {
                prompt: q(
                  'Bạn Mai so sánh đoạn nhạc 1 (80 BPM, nốt 260 Hz) với đoạn nhạc 2 (120 BPM, nốt 520 Hz) rồi kết luận: "Tăng nhịp BPM làm nốt nhạc bổng hơn." Cách thí nghiệm của Mai sai ở chỗ nào?',
                  'Mai compares Clip 1 (80 BPM, 260 Hz) with Clip 2 (120 BPM, 520 Hz) and concludes: "Faster BPM makes notes higher in pitch." What is wrong with Mai\'s test?'
                ),
                options: [
                  opt('Mai đổi đồng thời cả BPM lẫn Hz nên không thể quy kết cao độ đổi do BPM', 'Mai changed both BPM and Hz together, so she cannot blame BPM for the pitch change', true, q('Chính xác! Muốn kiểm tra tác dụng của BPM, phải giữ nguyên 260 Hz và chỉ đổi BPM từ 80 lên 120.', 'Exact! To test BPM fairly, keep 260 Hz fixed and vary only BPM from 80 to 120.')),
                  opt('Mai chọn 80 BPM quá chậm nên không đo được độ cao của âm', 'Mai chose 80 BPM which is too slow to measure pitch', false, q('Độ cao phụ thuộc tần số Hz (260 Hz đo rất rõ), không phụ thuộc BPM chậm hay nhanh.', 'Pitch depends on Hz (260 Hz is easy to hear), not on slow or fast BPM.')),
                  opt('Mai quên đổi tần số 260 Hz sang đơn vị BPM trước khi so sánh', 'Mai forgot to convert 260 Hz into BPM before comparing', false, q('Lỗi cốt lõi là đổi cùng lúc hai biến độc lập khiến thí nghiệm không công bằng.', 'The core flaw is changing two independent variables at once, making the comparison unfair.')),
                  opt('Mai cần tăng BPM lên 260 BPM để khớp số 260 Hz', 'Mai must raise BPM to 260 BPM to match 260 Hz', false, q('BPM và Hz là hai đại lượng khác nhau, không cần có cùng con số.', 'BPM and Hz measure different things and do not need the same numerical value.'))
                ],
                explain: q('Khi hai biến (BPM và Hz) cùng thay đổi một lúc, không thể kết luận biến nào gây ra sự thay đổi độ cao; cần giữ nguyên một biến để so với mẫu gốc.', 'Changing both BPM and Hz simultaneously prevents isolating which variable caused the pitch change; keep one fixed against baseline.')
              }
            ]
          },
          {
            id: 'p7tp-p4',
            kind: 'what-if',
            type: 'mcq',
            skills: ['reason', 'concept'],
            prompt: q(
              'Giả sử trên đàn phím điện tử, em giữ nguyên máy đếm nhịp ở 100 BPM nhưng chuyển tay từ phím 262 Hz sang phím 524 Hz. Hai thang thời gian (s và ms) thay đổi thế nào?',
              'Suppose on a keyboard you keep the metronome fixed at 100 BPM but move from a 262 Hz key to a 524 Hz key. How do the two timescales (s and ms) change?'
            ),
            options: [
              opt('Khoảng cách phách trên thang s giảm nửa; sóng trên thang ms giữ nguyên', 'Beat spacing on the s scale halves; the wave on the ms scale stays unchanged', false, q('Máy đếm nhịp giữ nguyên 100 BPM nên thang phách (s) không đổi; chính thang sóng (ms) mới dày gấp đôi.', 'Metronome stays at 100 BPM so the s beat scale is unchanged; the ms wave doubles in density.')),
              opt('Sóng trên thang ms dày gấp đôi; khoảng phách trên thang s giữ nguyên', 'Wave cycles on ms double; beat spacing on s stays fixed', true, q('Đúng! 524 Hz gấp đôi 262 Hz nên sóng trong 10 ms dày gấp đôi (bổng hơn), còn 100 BPM giữ nguyên nhịp phách.', 'Right! 524 Hz is twice 262 Hz, doubling wave cycles in 10 ms (higher pitch), while 100 BPM keeps beat spacing fixed.')),
              opt('Cả số phách trên thang s lẫn số chu kì trên thang ms đều tăng gấp đôi', 'Both beats on the s scale and wave cycles on the ms scale double', false, q('Chỉ tần số tăng gấp đôi, còn BPM giữ nguyên 100 BPM.', 'Only frequency doubled; BPM stayed fixed at 100 BPM.')),
              opt('Cả hai thang s và ms đều giữ nguyên vì máy đếm nhịp không đổi', 'Both s and ms scales stay fixed because the metronome did not change', false, q('Đổi phím từ 262 Hz sang 524 Hz làm tần số sóng âm tăng gấp đôi trên thang ms.', 'Switching from 262 Hz to 524 Hz doubles the wave frequency on the ms scale.'))
            ],
            explain: q('Giữ nguyên 100 BPM thì khoảng cách phách trên thang giây không đổi; tăng tần số từ 262 Hz lên 524 Hz làm số chu kì trong 10 ms tăng gấp đôi nên âm bổng hơn.', 'Fixed 100 BPM keeps beat spacing on the s scale unchanged; doubling frequency from 262 to 524 Hz doubles cycles in 10 ms for higher pitch.')
          },
          {
            id: 'p7tp-p5',
            kind: 'explain',
            type: 'mcq',
            skills: ['concept', 'reason'],
            prompt: q(
              'Đoạn nhạc X có nhịp 120 BPM (nhanh hơn đoạn nhạc Y có nhịp 60 BPM). Có thể kết luận chắc chắn các nốt nhạc của đoạn X luôn bổng hơn đoạn Y không?',
              'Clip X runs at 120 BPM (faster than Clip Y at 60 BPM). Can we conclude with certainty that the notes in Clip X are always higher in pitch than in Clip Y?'
            ),
            options: [
              opt('Có, vì nhịp 120 BPM nhanh gấp đôi 60 BPM nên nốt luôn bổng hơn', 'Yes, because 120 BPM is twice 60 BPM so its notes are always higher', false, q('BPM chỉ cho biết nhịp nhanh hay chậm, không quy định tần số Hz của các nốt nhạc.', 'BPM tells rhythm pace only, not the Hz frequency of the notes.')),
              opt('Không: đoạn 120 BPM có thể thấp hơn hoặc bằng tần số đoạn 60 BPM', 'No: 120 BPM can have lower or equal Hz than 60 BPM', true, q('Chuẩn! Phản ví dụ: trống trầm 150 Hz ở 120 BPM thấp hơn sáo 600 Hz ở 60 BPM, hoặc cả hai cùng chơi 300 Hz (bằng nhau).', 'Spot on! Counterexample: a 150 Hz low drum at 120 BPM is lower than a 600 Hz flute at 60 BPM, or both can share 300 Hz (equal).')),
              opt('Có, trừ khi đoạn Y được chơi to hơn đoạn X nhiều lần', 'Yes, unless Clip Y is played much louder than Clip X', false, q('Độ to (biên độ) cũng không quyết định độ cao; chỉ tần số Hz mới quyết định độ cao.', 'Loudness (amplitude) does not set pitch either; only frequency in Hz does.')),
              opt('Không, vì đoạn có nhịp nhanh hơn thì nốt nhạc luôn trầm hơn', 'No, because a faster tempo always produces lower-pitched notes', false, q('BPM và Hz độc lập nhau: đoạn nhanh có thể cao hơn, bằng hoặc thấp hơn đoạn chậm.', 'BPM and Hz are independent: a faster clip can be higher, equal, or lower in pitch.'))
            ],
            explain: q('Vì BPM và tần số Hz độc lập nhau, đoạn 120 BPM hoàn toàn có thể có tần số thấp hơn (ví dụ 150 Hz < 600 Hz) hoặc bằng (cùng 300 Hz) đoạn 60 BPM.', 'Because BPM and Hz are independent, a 120 BPM clip can have lower (e.g., 150 Hz < 600 Hz) or equal (both 300 Hz) frequency compared to a 60 BPM clip.')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng việc tách biệt tốc độ phách BPM và tần số âm Hz để thiết kế thí nghiệm và đọc đúng thang thời gian trong phòng tập ban nhạc.', 'Apply the distinction between BPM and Hz to fair experiments and timescales in band practice.'),
        questions: [
          {
            id: 'p7tp-a1',
            kind: 'real-world',
            type: 'mcq',
            skills: ['apply', 'compute'],
            prompt: q(
              'Trong phòng tập, tay trống giữ nhịp 120 BPM (2 phách/s) trong khi bạn sáo thổi nốt âm đơn 440 Hz. So sánh số lần lặp mỗi giây của sóng âm sáo với tốc độ phách của trống?',
              'In band practice, the drummer keeps 120 BPM (2 beats/s) while the flute plays a 440 Hz pure note. Compare the flute\'s sound cycles per second to the drum\'s beats per second.'
            ),
            options: [
              opt('Sóng âm sáo lặp 440 lần/s, gấp 220 lần tốc độ phách 2 phách/s', 'The flute wave repeats 440 times/s, which is 220 times the 2 beats/s tempo', true, q('Đúng! 440 / 2 = 220 lần — đó là lý do sóng âm phải quan sát trên thang mili-giây còn phách trên thang giây.', 'Right! 440 / 2 = 220 times — which is why waves use a millisecond scale while beats use a seconds scale.')),
              opt('Sóng âm sáo lặp 440 lần/s, gấp khoảng 3,7 lần tốc độ trống 120', 'The flute repeats 440 times/s, about 3.7 times the drum\'s 120', false, q('120 BPM tính theo phút, còn 440 Hz tính theo giây; phải đổi 120 BPM = 2 phách/s trước khi chia.', '120 BPM is per minute while 440 Hz is per second; convert 120 BPM = 2 beats/s first.')),
              opt('Hai đại lượng bằng nhau vì trống và sáo chơi cùng một bản nhạc', 'Both are equal because the drum and flute play in the same song', false, q('Cùng bản nhạc là cùng nhịp BPM (2 phách/s), còn sóng âm sáo rung 440 lần/s.', 'Playing together means sharing BPM (2 beats/s), while the flute wave vibrates 440 times/s.')),
              opt('Tốc độ phách của trống lớn hơn vì 120 phách kéo dài cả một phút', 'The drum beat rate is larger because 120 beats span a whole minute', false, q('Quy về cùng 1 giây: trống có 2 phách/s, nhỏ hơn rất nhiều so với 440 dao động/s của sáo.', 'In the same 1 second: 2 beats/s is far smaller than the flute\'s 440 cycles/s.'))
            ],
            explain: q('Đổi về cùng đơn vị giây: 120 BPM = 2 phách/s; sóng âm sáo có 440 dao động/s, gấp 440 / 2 = 220 lần tốc độ phách.', 'In the same 1 s unit: 120 BPM = 2 beats/s; the flute wave has 440 cycles/s, which is 440 / 2 = 220 times faster.')
          },
          {
            id: 'p7tp-a2',
            kind: 'real-world',
            type: 'mcq',
            skills: ['apply', 'reason'],
            prompt: q(
              'Một học sinh muốn làm thí nghiệm chứng minh cho cả lớp thấy tăng nhịp BPM không làm tăng độ cao của nốt nhạc. Cách bố trí nào dưới đây là công bằng nhất?',
              'A student wants to demonstrate to the class that raising BPM does not raise note pitch. Which experimental setup is fairest?'
            ),
            options: [
              opt('Dùng âm thoa 440 Hz gõ 60 BPM, rồi đổi sang sáo 660 Hz thổi 120 BPM', 'Strike a 440 Hz tuning fork at 60 BPM, then play a 660 Hz flute at 120 BPM', false, q('Cách này đổi cả nguồn âm (440 → 660 Hz) lẫn BPM nên không tách được nguyên nhân.', 'Changing both source frequency (440 → 660 Hz) and BPM confounds the test.')),
              opt('Giữ âm thoa 440 Hz, chỉ đổi 60 → 120 BPM và giữ mẫu gốc để so', 'Keep 440 Hz fixed, vary 60 → 120 BPM only, keep baseline', true, q('Chính xác! Giữ cố định tần số 440 Hz, chỉ đổi biến BPM và đối chiếu với mẫu gốc 60 BPM là phép thử công bằng.', 'Exact! Keeping 440 Hz fixed, varying only BPM, and comparing against the 60 BPM baseline is a fair test.')),
              opt('Gõ trống mạnh dần lên ở cùng nhịp 90 BPM để xem tiếng có bổng hơn không', 'Hit a drum harder and harder at 90 BPM to see if the pitch rises', false, q('Gõ mạnh hơn chỉ đổi biên độ (độ to), không thử nghiệm việc tăng BPM.', 'Hitting harder changes amplitude (loudness), not tempo BPM.')),
              opt('Phát nhanh gấp đôi một băng ghi âm cũ rồi nghe độ cao thay đổi', 'Play back an audio tape at double speed and listen to the pitch change', false, q('Tua nhanh băng ghi âm nén cả sóng âm trong từng giây nên làm đổi đồng thời cả BPM lẫn tần số Hz.', 'Speeding up tape playback compresses the waveform itself, changing both BPM and Hz together.'))
            ],
            explain: q('Phép thử công bằng chỉ đổi một biến (BPM: 60 → 120), giữ nguyên nguồn âm 440 Hz và giữ mẫu gốc để cả lớp đối chiếu trực tiếp.', 'A fair test changes only one variable (BPM: 60 → 120), keeps the 440 Hz source fixed, and retains the baseline for direct comparison.')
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
            explain: q('Hai thang thời gian chênh nhau hàng trăm lần giúp phân biệt rõ nhịp phách vĩ mô (s) và dao động sóng âm vi mô (ms).', 'Two timescales differing by hundreds of times clearly separate macroscopic beat rhythm (s) from microscopic sound vibrations (ms).')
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
          { id: 'p7tp-r3', front: q('Khi giữ nguyên một nốt nhạc và tăng tốc độ phách BPM, độ cao nốt có đổi không?', 'When keeping the same note and raising BPM, does its pitch change?'), back: q('Không: BPM và Hz độc lập nhau, tăng BPM chỉ làm phách đến nhanh hơn chứ không làm âm bổng lên.', 'No: BPM and Hz are independent; raising BPM brings beats faster without raising pitch.') },
          { id: 'p7tp-r4', front: q('Muốn chứng minh tăng BPM không làm đổi độ cao, cần kiểm soát biến thế nào?', 'How should you control variables to show raising BPM does not change pitch?'), back: q('Giữ nguyên một nguồn âm cố định (cùng Hz), chỉ đổi BPM và giữ mẫu gốc để đối chiếu trực tiếp.', 'Keep one sound source fixed (same Hz), vary only BPM, and keep the baseline to compare directly.') },
          { id: 'p7tp-r5', front: q('Vì sao thang đo sóng âm dùng mili-giây (ms) còn thang đo nhịp phách dùng giây (s)?', 'Why do sound waves use milliseconds (ms) while beat timelines use seconds (s)?'), back: q('Vì sóng âm nghe được dao động hàng trăm đến hàng nghìn lần/s, nhanh gấp hàng trăm lần nhịp phách (vài phách/s).', 'Because audible waves vibrate hundreds to thousands of times per second, hundreds of times faster than beats per second.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
