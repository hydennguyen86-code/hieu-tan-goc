/* Con thử làm thầy cô · KHTN 7 · p7-sound · kỹ năng p7-sound-pitch (Lô TC-2, Đợt B).
 * Khoa says: "A louder sound is always higher-pitched, because the source vibrates harder."
 * Reference wave A fixed: 200 Hz, 1 mm (2 full sine cycles in 0.01 s, 10 px amplitude).
 * Wave B controls: amp in {1, 3} mm (start 3), freq in {100, 200, 400} Hz (start 400) -> 6 settings.
 * Special (start): { amp: 3, freq: 400 } (louder AND higher pitch).
 * Counterexamples: { amp: 3, freq: 100 } (example: louder yet lower pitch!) and { amp: 3, freq: 200 } (louder yet same pitch).
 * Wave paths draw exact sine cycles (freq * 0.01 cycles over 320 px) with vertical amplitude 10 * amp px.
 * Question ids xp-tc-sd-* are new and appear in no lesson or existing lab.
 * Nguồn tham khảo: đề xuất TC-1 (PHONG-THU/TC-1/DE-XUAT-THAY-CO.md, mẫu 11, 18/12/2026), khuôn mẫu
 * REPO-GOC/js/labs/tc-m3-perimeter-area.js (commit 8f71218), SGK KHTN 7 Kết nối tri thức (Bài 13 Độ to và độ cao của âm);
 * đồ hoạ sóng dao động ký, lời và câu hỏi tự biên soạn.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569', AXIS = '#cbd5e1';
  var COL_A = '#b07246', COL_B = '#0f766e';
  var X0 = 40, W = 320, PX_PER_MM = 10;

  function fmt(x) { return String(Math.round(x * 100) / 100); }
  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function wavePath(cy, ampMm, freqHz) {
    var cycles = freqHz * 0.01;
    var ampPx = ampMm * PX_PER_MM;
    var steps = 96;
    var d = '';
    for (var i = 0; i <= steps; i++) {
      var u = i / steps;
      var x = X0 + u * W;
      var y = cy - ampPx * Math.sin(2 * Math.PI * cycles * u);
      d += (i === 0 ? 'M ' : ' L ') + fmt(x) + ' ' + fmt(y);
    }
    return d;
  }
  function scene(amp, freq) {
    var ya = 88, yb = 198;
    var cycB = freq * 0.01;
    var s = '';

    // Wave A (fixed: 200 Hz, 1 mm)
    s += T(X0, 26, 'Âm A (mốc): 200 Hz · biên độ 1 mm', 'Sound A (ref): 200 Hz · amp 1 mm', { size: 18, weight: 700, fill: COL_A, anchor: 'start' });
    s += '<line x1="' + X0 + '" y1="' + ya + '" x2="' + (X0 + W) + '" y2="' + ya + '" stroke="' + AXIS + '" stroke-width="1.5" stroke-dasharray="4,4"/>';
    s += '<path data-wave="a" data-freq="200" data-amp="1" data-cycles="2" d="' + wavePath(ya, 1, 200) + '" fill="none" stroke="' + COL_A + '" stroke-width="3"/>';

    // Wave B (adjustable)
    s += T(X0, 128, 'Âm B: ' + freq + ' Hz · biên độ ' + amp + ' mm', 'Sound B: ' + freq + ' Hz · amp ' + amp + ' mm', { size: 18, weight: 700, fill: COL_B, anchor: 'start' });
    s += '<line x1="' + X0 + '" y1="' + yb + '" x2="' + (X0 + W) + '" y2="' + yb + '" stroke="' + AXIS + '" stroke-width="1.5" stroke-dasharray="4,4"/>';
    s += '<path data-wave="b" data-freq="' + freq + '" data-amp="' + amp + '" data-cycles="' + cycB + '" d="' + wavePath(yb, amp, freq) + '" fill="none" stroke="' + COL_B + '" stroke-width="3"/>';

    s += T(200, 250, 'Khung thời gian: 0,01 giây', 'Time window: 0.01 s', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
    s += T(200, 294, 'A: 2 nhịp · B: ' + cycB + ' nhịp', 'A: 2 cycles · B: ' + cycB + ' cycles', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
    return svg(400, 334, s);
  }

  KL.labs.define({
    id: 'tc-p7-sound', kind: 'teacher',
    lesson: 'p7-sound', skill: 'p7-sound-pitch', minutes: [1, 3, 2],
    use: B('Giữ âm mẫu A (200 Hz, 1 mm) rồi đổi độc lập biên độ và tần số của âm B trên màn dao động ký để tách riêng độ to và độ cao.',
      'Keep reference sound A (200 Hz, 1 mm) fixed and vary sound B\'s amplitude and frequency independently to separate loudness from pitch.'),
    character: {
      name: B('Khoa', 'Khoa'),
      says: B('“Âm nào phát ra càng to thì chắc chắn càng cao (bổng), vì vật dao động càng mạnh.”',
        '“A louder sound is always higher-pitched, because the source vibrates harder.”')
    },
    hero: {
      tag: B('Con thử làm thầy cô', 'You be the teacher'),
      question: B('Khoa nói âm nào phát ra càng to thì chắc chắn càng cao (bổng). Bạn ấy nói đúng không?',
        'Khoa says a louder sound is always higher-pitched. Is Khoa right?'),
      lead: B('Giữ biên độ lớn (âm to) rồi thử giảm tần số của âm B xem âm to có thể trầm hơn âm A không nhé.',
        'Keep the amplitude large (louder) and lower sound B\'s frequency to see if a louder sound can have a lower pitch.')
    },
    base: {
      text: B('Âm mẫu A có tần số 200 Hz và biên độ 1 mm. Âm B đang ở 400 Hz và biên độ 3 mm nên vừa to hơn vừa cao hơn A. Con thử đổi tần số của B.',
        'Reference sound A is 200 Hz at 1 mm amplitude. Sound B starts at 400 Hz and 3 mm, so it is both louder and higher. Try changing B\'s frequency.'),
      draw: function () { return scene(3, 400); },
      alt: B('Hai đường sóng trong 0,01 giây: âm A có 2 nhịp biên độ 1 mm; âm B có 4 nhịp biên độ 3 mm.',
        'Two waveforms over 0.01 s: sound A has 2 cycles at 1 mm amplitude; sound B has 4 cycles at 3 mm amplitude.')
    },
    predict: {
      question: B('Khoa nói đúng không?', 'Is Khoa right?'),
      options: [
        B('Sai: độ to phụ thuộc biên độ dao động, còn độ cao phụ thuộc tần số dao động', 'Wrong: loudness depends on amplitude, while pitch depends on frequency'),
        B('Đúng: dao động càng mạnh thì vừa phát ra âm to hơn vừa làm âm cao hơn', 'Right: stronger vibration makes the sound both louder and higher-pitched'),
        B('Chỉ đúng với các nhạc cụ dây như đàn ghi-ta khi gảy nhẹ bằng tay', 'Only right for string instruments like a guitar plucked gently by hand')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi riêng biên độ (độ to) và tần số (độ cao) của âm B', 'Change amplitude (loudness) and frequency (pitch) of sound B'),
      keep: B('Giữ cố định âm mẫu A ở tần số 200 Hz, biên độ 1 mm và khung thời gian 0,01 giây.',
        'Keep reference sound A fixed at 200 Hz, 1 mm amplitude, and a 0.01 s time window.'),
      controls: [
        {
          id: 'amp', kind: 'choice',
          label: B('Biên độ âm B (độ to)', 'Sound B amplitude (loudness)'),
          values: [1, 3], start: 3,
          text: function (a) { return B(a + ' mm', a + ' mm'); },
          spec: {
            change: B('biên độ dao động (chiều cao đỉnh sóng) của âm B', 'oscillation amplitude (wave height) of sound B'),
            unit: B('mm', 'mm'),
            range: B('1 mm hoặc 3 mm', '1 mm or 3 mm'),
            keep: B('tần số âm B và âm mẫu A (200 Hz, 1 mm)', 'sound B frequency and reference sound A (200 Hz, 1 mm)'),
            rule: B('biên độ lớn hơn phát ra âm to hơn, không làm đổi số nhịp dao động',
              'larger amplitude makes a louder sound without changing the number of cycles')
          }
        },
        {
          id: 'freq', kind: 'choice',
          label: B('Tần số âm B (độ cao)', 'Sound B frequency (pitch)'),
          values: [100, 200, 400], start: 400,
          text: function (f) { return B(f + ' Hz', f + ' Hz'); },
          spec: {
            change: B('tần số dao động (số dao động mỗi giây) của âm B', 'oscillation frequency (cycles per second) of sound B'),
            unit: B('Hz', 'Hz'),
            range: B('100 Hz, 200 Hz hoặc 400 Hz', '100 Hz, 200 Hz, or 400 Hz'),
            keep: B('biên độ âm B và âm mẫu A (200 Hz, 1 mm)', 'sound B amplitude and reference sound A (200 Hz, 1 mm)'),
            rule: B('tần số lớn hơn phát ra âm cao (bổng) hơn, tần số nhỏ hơn phát ra âm trầm hơn',
              'higher frequency makes a higher pitch; lower frequency makes a lower pitch')
          }
        }
      ],
      /** Counterexample: sound B is strictly louder than A (3 mm > 1 mm) yet NOT higher-pitched (freq <= 200 Hz). */
      counter: function (v) { return v.amp > 1 && v.freq <= 200; },
      /** Special case: louder AND higher-pitched (3 mm, 400 Hz). */
      special: function (v) { return v.amp > 1 && v.freq > 200; },
      example: { amp: 3, freq: 100 },
      draw: function (v) { return scene(v.amp, v.freq); },
      alt: function (v) {
        return B('Sóng âm A (200 Hz, 1 mm, 2 nhịp) so với sóng âm B (' + v.freq + ' Hz, ' + v.amp + ' mm, ' + (v.freq * 0.01) + ' nhịp trong 0,01 giây).',
          'Sound A (200 Hz, 1 mm, 2 cycles) vs Sound B (' + v.freq + ' Hz, ' + v.amp + ' mm, ' + (v.freq * 0.01) + ' cycles in 0.01 s).');
      },
      readout: function (v) {
        var loudVi = v.amp > 1 ? 'to hơn A (3 mm > 1 mm)' : 'to bằng A (1 mm = 1 mm)';
        var loudEn = v.amp > 1 ? 'louder than A (3 mm > 1 mm)' : 'same loudness as A (1 mm = 1 mm)';
        var pitchVi = v.freq > 200 ? 'cao hơn A (400 Hz > 200 Hz)' : (v.freq < 200 ? 'trầm hơn A (100 Hz < 200 Hz)' : 'cao bằng A (200 Hz = 200 Hz)');
        var pitchEn = v.freq > 200 ? 'higher than A (400 Hz > 200 Hz)' : (v.freq < 200 ? 'lower than A (100 Hz < 200 Hz)' : 'same pitch as A (200 Hz = 200 Hz)');
        return [
          B('Âm B: biên độ ' + v.amp + ' mm (' + loudVi + ') · tần số ' + v.freq + ' Hz (' + pitchVi + ').',
            'Sound B: amplitude ' + v.amp + ' mm (' + loudEn + ') · frequency ' + v.freq + ' Hz (' + pitchEn + ').'),
          B('Trong 0,01 giây: âm A có 2 dao động, âm B có ' + (v.freq * 0.01) + ' dao động.',
            'In 0.01 s: sound A completes 2 cycles, sound B completes ' + (v.freq * 0.01) + ' cycles.')
        ];
      }
    },
    explain: {
      title: B('Độ to theo biên độ, độ cao theo tần số — hai yếu tố độc lập', 'Loudness follows amplitude, pitch follows frequency — two independent traits'),
      lines: [
        B('Khi chọn âm B biên độ 3 mm và tần số 100 Hz, sóng B cao gấp 3 lần sóng A (âm to hơn hẳn) nhưng chỉ có 1 nhịp thay vì 2 nhịp (âm trầm hơn A).',
          'At 3 mm and 100 Hz, wave B is 3 times taller than A (much louder) yet completes only 1 cycle instead of 2 (lower pitch).'),
        B('Một tiếng trống to có biên độ lớn nhưng tần số thấp nên vẫn rất trầm; tiếng còi nhẹ có thể nhỏ nhưng rất bổng.',
          'A loud bass drum has large amplitude yet low frequency (deep pitch); a soft whistle can be quiet yet high-pitched.'),
        B('Vì âm to hơn vẫn có thể trầm hơn hoặc cùng độ cao, câu nói của Khoa sai.',
          'Since a louder sound can still be lower or equal in pitch, Khoa is wrong.')
      ],
      limit: B('Độ to và độ cao chỉ cùng tăng khi ta đồng thời tăng cả biên độ lẫn tần số (như trường hợp 3 mm, 400 Hz), chứ tăng độ to không tự kéo độ cao tăng theo.',
        'Loudness and pitch rise together only when both amplitude and frequency are raised together (like 3 mm, 400 Hz); loudness alone does not raise pitch.')
    },
    transfer: [
      {
        id: 'xp-tc-sd-explain',
        question: B('Con sửa lại cho Khoa cách phân biệt độ to và độ cao của âm thế nào?',
          'How do you correct Khoa on what controls loudness versus pitch?'),
        options: [
          { text: B('Biên độ dao động quyết định độ to, còn tần số dao động quyết định độ cao của âm.',
            'Amplitude controls loudness, while frequency controls the pitch of the sound.') },
          { text: B('Tần số dao động quyết định độ to, còn biên độ dao động quyết định độ cao của âm.',
            'Frequency controls loudness, while amplitude controls pitch.'),
            hint: B('Trên mô hình, khi giữ tần số 100 Hz và tăng biên độ lên 3 mm, âm trở nên to hơn hay bổng hơn?',
              'On the model, keeping 100 Hz and raising amplitude to 3 mm makes the sound louder or higher-pitched?') },
          { text: B('Cả độ to lẫn độ cao đều chỉ phụ thuộc vào lực tác dụng mạnh hay nhẹ lên nguồn âm.',
            'Both loudness and pitch depend only on how hard the sound source is struck.'),
            hint: B('Đánh mạnh vào cùng một mặt trống làm trống kêu to hơn, nhưng mặt trống có đổi thành tiếng sáo bổng không?',
              'Hitting the same drum harder makes it louder, but does it turn into a high whistle?') }
        ],
        correct: 0,
        proof: B('Trong SGK KHTN 7: biên độ càng lớn âm càng to; tần số càng lớn âm càng cao (bổng).',
          'Larger amplitude gives a louder sound; higher frequency gives a higher pitch.')
      },
      {
        id: 'xp-tc-sd-drum',
        question: B('Khi đánh mạnh hơn vào cùng một mặt trống so với lúc đánh nhẹ, đại lượng nào tăng lên rõ rệt?',
          'When you strike the same drumhead harder instead of gently, which quantity clearly increases?'),
        options: [
          { text: B('Biên độ dao động của mặt trống, làm âm phát ra to hơn.',
            'The drumhead\'s amplitude of vibration, making the sound louder.') },
          { text: B('Tần số dao động của mặt trống, làm âm phát ra bổng hơn hẳn.',
            'The drumhead\'s frequency of vibration, making the sound much higher-pitched.'),
            hint: B('Đánh mạnh làm mặt trống rung lệch xa vị trí cân bằng hơn; đại lượng đó quyết định độ to hay độ cao của âm?',
              'Striking harder makes the drumhead swing further from rest; does that control loudness or pitch?') },
          { text: B('Tốc độ truyền âm trong không khí xung quanh chiếc trống.',
            'The speed of sound in the air around the drum.'),
            hint: B('Tốc độ truyền âm phụ thuộc môi trường truyền (không khí), không tăng theo lực đánh trống.',
              'Sound speed depends on the medium (air), not how hard you hit the drum.') }
        ],
        correct: 0,
        proof: B('Đánh mạnh làm mặt trống dao động với biên độ lớn hơn nên nghe to hơn, trong khi tần số riêng của mặt trống gần như không đổi.',
          'Striking harder increases amplitude so the sound is louder, while the drumhead\'s natural frequency stays nearly unchanged.')
      },
      {
        id: 'xp-tc-sd-compare',
        question: B('Vật X thực hiện 600 dao động trong 2 giây với biên độ 4 mm. Vật Y thực hiện 1 500 dao động trong 3 giây với biên độ 1 mm. Âm nào to hơn và âm nào cao (bổng) hơn?',
          'Object X makes 600 vibrations in 2 s with 4 mm amplitude. Object Y makes 1 500 vibrations in 3 s with 1 mm amplitude. Which sound is louder and which is higher-pitched?'),
        options: [
          { text: B('X to hơn, Y cao hơn', 'X is louder, Y is higher-pitched') },
          { text: B('Y to hơn, X cao hơn', 'Y is louder, X is higher-pitched'),
            hint: B('So biên độ (4 mm so với 1 mm) để biết âm nào to hơn, và tính tần số = số dao động : thời gian để biết âm nào cao hơn.',
              'Compare amplitudes (4 mm vs 1 mm) for loudness, and compute frequency = vibrations ÷ time for pitch.') },
          { text: B('X vừa to hơn vừa cao hơn', 'X is both louder and higher-pitched'),
            hint: B('Con hãy tính tần số của X (600 : 2) và tần số của Y (1 500 : 3) rồi so sánh xem vật nào dao động nhanh hơn.',
              'Calculate the frequency of X (600 ÷ 2) and Y (1 500 ÷ 3) to see which vibrates faster.') },
          { text: B('Y vừa to hơn vừa cao hơn', 'Y is both louder and higher-pitched'),
            hint: B('Con kiểm tra riêng từng đại lượng: độ to nhìn vào biên độ (mm), còn độ cao nhìn vào tần số (số dao động mỗi giây).',
              'Check each quantity separately: loudness follows amplitude (mm), while pitch follows frequency (vibrations per second).') }
        ],
        correct: 0,
        proof: B('Biên độ X (4 mm) > Y (1 mm) nên X to hơn. Tần số X = 600 : 2 = 300 Hz < tần số Y = 1 500 : 3 = 500 Hz nên Y cao hơn.',
          'X has larger amplitude (4 mm > 1 mm) so X is louder. Y has higher frequency (1 500 ÷ 3 = 500 Hz > 300 Hz) so Y is higher-pitched.')
      }
    ],
    done: B('Con đã giúp Khoa tách rạch ròi hai khái niệm: biên độ quyết định độ to, còn tần số quyết định độ cao của âm.',
      'You helped Khoa separate the two traits clearly: amplitude sets loudness and frequency sets pitch.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
