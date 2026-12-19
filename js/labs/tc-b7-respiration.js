/* Con thử làm thầy cô · KHTN 7 · b7-respiration · kỹ năng b7-resp-link (Lô TC-2, Đợt B).
 * Vy says: "Green plants only respire at night, and during the day they only photosynthesize."
 * Light control: light in ['dark', 'dim', 'bright'] (3 settings; start = 'dark' is special: photo = 0, resp = 2).
 * Counterexamples: 'dim' (photo = 2, resp = 2, net O2 = 0) and 'bright' (example: photo = 10, resp = 2, net O2 = +8).
 * All rates are explicitly labeled "đơn vị giả sử" / "illustrative units".
 * Photosynthesis depends on light (natural or artificial), never stated as "daytime only"; respiration runs continuously 24/24.
 * Question ids xp-tc-rp-* are new and appear in no lesson or existing lab.
 * Nguồn tham khảo: đề xuất TC-1 (PHONG-THU/TC-1/DE-XUAT-THAY-CO.md, mẫu 12, 18/12/2026) và TC-1/RA-SOAT-CLAUDE.md,
 * khuôn mẫu REPO-GOC/js/labs/tc-m3-perimeter-area.js (commit 8f71218), SGK KHTN 7 Kết nối tri thức (Bài 25 Hô hấp tế bào);
 * đồ hoạ thanh trao đổi khí, lời và câu hỏi tự biên soạn.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569', TRACK = '#e2e8f0';
  var PHOTO_C = '#16a34a', RESP_C = '#d97706', NET_POS = '#0284c7', NET_NEG = '#dc2626';
  var X0 = 40, SCALE = 30, MAX_U = 10;

  var MODES = {
    dark:   { vi: 'Trong tối (ban đêm)', en: 'In the dark (night)', photo: 0,  resp: 2, bg: '#1e293b', fg: '#f8fafc' },
    dim:    { vi: 'Ánh sáng yếu',        en: 'Dim light',           photo: 2,  resp: 2, bg: '#e2e8f0', fg: '#153b39' },
    bright: { vi: 'Ánh sáng mạnh',       en: 'Bright light',        photo: 10, resp: 2, bg: '#fef9c3', fg: '#153b39' }
  };

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function scene(mode) {
    var m = MODES[mode];
    var net = m.photo - m.resp;
    var s = '';

    // Header banner showing light condition
    s += '<rect x="20" y="10" width="360" height="50" rx="10" fill="' + m.bg + '"/>';
    s += T(200, 32, m.vi + ' · số giả sử', m.en + ' · illustrative units', { size: 18, weight: 700, fill: m.fg, anchor: 'middle' });

    // Bar 1: Photosynthesis
    s += T(X0, 84, 'Quang hợp (tạo O₂): ' + m.photo + ' đv', 'Photosynthesis (makes O₂): ' + m.photo + ' u', { size: 18, weight: 700, fill: PHOTO_C, anchor: 'start' });
    s += '<rect x="' + X0 + '" y="124" width="' + (MAX_U * SCALE) + '" height="22" rx="6" fill="' + TRACK + '"/>';
    s += '<rect data-rate="photo" data-val="' + m.photo + '" x="' + X0 + '" y="124" width="' + (m.photo * SCALE) + '" height="22" rx="6" fill="' + PHOTO_C + '"/>';

    // Bar 2: Cellular respiration (always 2!)
    s += T(X0, 168, 'Hô hấp tế bào (dùng O₂): ' + m.resp + ' đv', 'Respiration (uses O₂): ' + m.resp + ' u', { size: 18, weight: 700, fill: RESP_C, anchor: 'start' });
    s += '<rect x="' + X0 + '" y="208" width="' + (MAX_U * SCALE) + '" height="22" rx="6" fill="' + TRACK + '"/>';
    s += '<rect data-rate="resp" data-val="' + m.resp + '" x="' + X0 + '" y="208" width="' + (m.resp * SCALE) + '" height="22" rx="6" fill="' + RESP_C + '"/>';

    // Net gas exchange footer
    var netVi = net > 0 ? ('Trao đổi ròng: thải +' + net + ' đv O₂ ra ngoài')
      : (net < 0 ? ('Trao đổi ròng: lấy ' + Math.abs(net) + ' đv O₂ vào cây') : 'Trao đổi ròng: O₂ cân bằng (0 đv)');
    var netEn = net > 0 ? ('Net exchange: releases +' + net + ' u O₂')
      : (net < 0 ? ('Net exchange: takes in ' + Math.abs(net) + ' u O₂') : 'Net exchange: O₂ balanced (0 u)');
    var netCol = net > 0 ? NET_POS : (net < 0 ? NET_NEG : MUTED);
    s += '<g data-net-o2="' + net + '">' + T(200, 256, netVi, netEn, { size: 18, weight: 700, fill: netCol, anchor: 'middle' }) + '</g>';
    return svg(400, 296, s);
  }

  KL.labs.define({
    id: 'tc-b7-respiration', kind: 'teacher',
    lesson: 'b7-respiration', skill: 'b7-resp-link', minutes: [1, 3, 2],
    use: B('Đổi cường độ ánh sáng (trong tối, ánh sáng yếu, ánh sáng mạnh) để theo dõi đồng thời thanh quang hợp, thanh hô hấp tế bào và lượng O₂ trao đổi ròng.',
      'Switch light levels (dark, dim, bright) to track photosynthesis, cellular respiration, and net O₂ exchange side by side.'),
    character: {
      name: B('Vy', 'Vy'),
      says: B('“Cây xanh chỉ hô hấp vào ban đêm, còn ban ngày cây chỉ quang hợp.”',
        '“Green plants only respire at night, and during the day they only photosynthesize.”')
    },
    hero: {
      tag: B('Con thử làm thầy cô', 'You be the teacher'),
      question: B('Vy nói cây xanh chỉ hô hấp vào ban đêm, còn ban ngày cây chỉ quang hợp. Bạn ấy nói đúng không?',
        'Vy says green plants only respire at night and only photosynthesize during the day. Is Vy right?'),
      lead: B('Đổi mức ánh sáng rồi nhìn vào thanh hô hấp tế bào xem nó có bao giờ về 0 không nhé.',
        'Switch the light level and watch whether the respiration bar ever drops to 0.')
    },
    base: {
      text: B('Trong tối (ban đêm), không có ánh sáng nên quang hợp bằng 0, chỉ có hô hấp tế bào chạy (2 đơn vị giả sử). Con thử bật ánh sáng lên.',
        'In the dark (night), photosynthesis is 0 and only cellular respiration runs (2 illustrative units). Try turning on the light.'),
      draw: function () { return scene('dark'); },
      alt: B('Biểu đồ hai thanh số giả sử trong tối: quang hợp 0 đơn vị, hô hấp tế bào 2 đơn vị, cây lấy vào 2 đơn vị O₂.',
        'Two-bar chart in the dark: photosynthesis 0 units, respiration 2 units, net O₂ intake 2 units.')
    },
    predict: {
      question: B('Vy nói đúng không?', 'Is Vy right?'),
      options: [
        B('Sai: cây hô hấp liên tục cả ngày lẫn đêm, còn quang hợp diễn ra đồng thời khi có ánh sáng', 'Wrong: plants respire day and night, while photosynthesis runs alongside it in light'),
        B('Đúng: ban ngày cây tắt hô hấp để tập trung quang hợp, tối mới bật lại hô hấp', 'Right: plants switch off respiration in daylight to photosynthesize, turning it back on at night'),
        B('Chỉ đúng với các cây thân thảo có lá mỏng trồng ngoài nắng gắt', 'Only right for thin-leafed herbs grown in bright sunlight')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi điều kiện ánh sáng chiếu vào cây xanh', 'Change the light condition on the green plant'),
      keep: B('Giữ nguyên nhiệt độ và một cây xanh đang sống bình thường; các con số là đơn vị giả sử để so tỉ lệ.',
        'Keep temperature and a healthy living plant fixed; numbers are illustrative units to compare rates.'),
      controls: [
        {
          id: 'light', kind: 'choice',
          label: B('Điều kiện ánh sáng', 'Light condition'),
          values: ['dark', 'dim', 'bright'], start: 'dark',
          text: function (m) { return B(MODES[m].vi, MODES[m].en); },
          spec: {
            change: B('cường độ ánh sáng chiếu vào lá cây', 'light intensity shining on the plant'),
            unit: B('đơn vị giả sử', 'illustrative units'),
            range: B('trong tối, ánh sáng yếu hoặc ánh sáng mạnh', 'dark, dim light, or bright light'),
            keep: B('cây xanh còn sống ở cùng điều kiện nhiệt độ', 'the same living plant at constant temperature'),
            rule: B('hô hấp tế bào luôn chạy (2 đv) ở mọi điều kiện sáng tối; quang hợp tăng theo ánh sáng (0, 2, 10 đv)',
              'cellular respiration stays active (2 u) in all light levels; photosynthesis rises with light (0, 2, 10 u)')
          }
        }
      ],
      /** Counterexample: in light ('dim' or 'bright'), BOTH photosynthesis AND respiration run simultaneously. */
      counter: function (v) { return MODES[v.light].photo > 0 && MODES[v.light].resp > 0; },
      /** Special case: in the dark, photosynthesis stops (0) so only respiration runs. */
      special: function (v) { return v.light === 'dark'; },
      example: { light: 'bright' },
      draw: function (v) { return scene(v.light); },
      alt: function (v) {
        var m = MODES[v.light];
        return B(m.vi + ': quang hợp ' + m.photo + ' đơn vị giả sử, hô hấp tế bào ' + m.resp + ' đơn vị giả sử.',
          m.en + ': photosynthesis ' + m.photo + ' illustrative units, cellular respiration ' + m.resp + ' illustrative units.');
      },
      readout: function (v) {
        var m = MODES[v.light], net = m.photo - m.resp;
        var netVi = net > 0 ? ('thải ròng ' + net + ' đv O₂') : (net < 0 ? ('lấy vào ' + Math.abs(net) + ' đv O₂') : 'cân bằng 0 đv O₂');
        var netEn = net > 0 ? ('net release of ' + net + ' u O₂') : (net < 0 ? ('net uptake of ' + Math.abs(net) + ' u O₂') : 'balanced 0 u O₂');
        return [
          B(m.vi + ' (số giả sử): quang hợp = ' + m.photo + ' đv · hô hấp = ' + m.resp + ' đv.',
            m.en + ' (illustrative units): photosynthesis = ' + m.photo + ' u · respiration = ' + m.resp + ' u.'),
          B('Trao đổi khí ròng của cây: ' + netVi + ' (hô hấp vẫn đang chạy đều).',
            'Net gas exchange: ' + netEn + ' (respiration keeps running steadily).')
        ];
      }
    },
    explain: {
      title: B('Hô hấp tế bào chạy liên tục 24/24 để nuôi mọi tế bào sống', 'Cellular respiration runs 24/7 to power every living cell'),
      lines: [
        B('Mọi tế bào sống của cây cần năng lượng liên tục để sinh trưởng và vận chuyển chất, nên hô hấp tế bào không bao giờ tắt (luôn 2 đv giả sử trên mô hình).',
          'Every living plant cell needs continuous energy, so cellular respiration never switches off (always 2 illustrative units here).'),
        B('Khi có ánh sáng mạnh, quang hợp (10 đv) mạnh hơn hô hấp (2 đv) nên cây thải ròng 8 đv O₂, dễ làm ta tưởng lầm cây không hô hấp.',
          'In bright light, photosynthesis (10 u) outpaces respiration (2 u), releasing a net 8 u of O₂ and hiding ongoing respiration.'),
        B('Vì cây vẫn hô hấp cả khi có ánh sáng, câu nói của Vy sai.',
          'Because plants still respire in the light, Vy is wrong.')
      ],
      limit: B('Trong tối không có ánh sáng, quang hợp dừng (0 đv) nên chỉ còn hô hấp diễn ra — đó là vế duy nhất gần đúng. Lưu ý quang hợp phụ thuộc ánh sáng (cả ánh sáng Mặt Trời lẫn đèn đủ sáng), không nhất thiết chỉ ban ngày.',
        'In darkness photosynthesis stops (0 u) leaving only respiration—the one part close to right. Note that photosynthesis depends on light (sunlight or bright lamps), not strictly daytime.')
    },
    transfer: [
      {
        id: 'xp-tc-rp-explain',
        question: B('Vì sao ngoài trời nắng ta đo thấy lá cây thải ra khí O₂ dù hô hấp tế bào vẫn đang tiêu thụ O₂?',
          'Why do leaves release net O₂ in sunlight even though cellular respiration is still consuming O₂?'),
        options: [
          { text: B('Quang hợp tạo ra nhiều O₂ hơn lượng O₂ mà hô hấp tiêu thụ, nên lượng thải ròng vẫn là O₂.',
            'Photosynthesis produces more O₂ than respiration consumes, leaving a net release of O₂.') },
          { text: B('Tế bào lá tạm ngừng hô hấp khi có nắng và nhường toàn bộ khí O₂ cho quang hợp.',
            'Leaf cells pause respiration in sunlight and leave all O₂ for photosynthesis.'),
            hint: B('Nhìn thanh hô hấp màu cam trên mô hình khi chọn «Ánh sáng mạnh»: nó có giảm về 0 không?',
              'Look at the orange respiration bar in "Bright light" on the model: does it drop to 0?') },
          { text: B('Hô hấp tế bào ở cây xanh chỉ dùng khí CO₂ chứ không tiêu thụ khí O₂.',
            'Cellular respiration in green plants uses only CO₂ and does not consume O₂.'),
            hint: B('Hô hấp tế bào lấy O₂ để phân giải chất hữu cơ, tạo năng lượng và thải CO₂.',
              'Cellular respiration takes in O₂ to break down organic matter, releasing energy and CO₂.') }
        ],
        correct: 0,
        proof: B('Trên mô hình ánh sáng mạnh: quang hợp tạo 10 đv O₂, hô hấp dùng 2 đv O₂, nên thải ròng 10 − 2 = 8 đv O₂.',
          'In bright light on the model: photosynthesis makes 10 u O₂ and respiration uses 2 u, giving a net 10 - 2 = 8 u O₂.')
      },
      {
        id: 'xp-tc-rp-light',
        question: B('Nếu đặt một chậu cây xanh dưới ánh đèn trồng cây đủ sáng vào ban đêm, quá trình nào diễn ra trong lá cây?',
          'If a potted green plant is placed under a bright grow lamp at night, which processes take place in its leaves?'),
        options: [
          { text: B('Cả quang hợp và hô hấp tế bào đều diễn ra đồng thời.',
            'Both photosynthesis and cellular respiration take place at the same time.') },
          { text: B('Chỉ có hô hấp tế bào trong suốt ban đêm.',
            'Only cellular respiration throughout the night.'),
            hint: B('Lá cây quang hợp dựa vào đồng hồ hay dựa vào năng lượng ánh sáng chiếu tới diệp lục?',
              'Does photosynthesis depend on the clock or on light energy reaching chlorophyll?') },
          { text: B('Chỉ có quang hợp dưới ánh đèn chiếu sáng liên tục.',
            'Only photosynthesis under the continuous lamp light.'),
            hint: B('Hô hấp tế bào có bao giờ tắt khi cây còn sống không?',
              'Does cellular respiration ever switch off in a living plant?') }
        ],
        correct: 0,
        proof: B('Quang hợp cần ánh sáng (tự nhiên hay nhân tạo đủ mạnh), còn hô hấp tế bào luôn chạy liên tục suốt ngày đêm.',
          'Photosynthesis needs light (natural or artificial), while cellular respiration runs continuously day and night.')
      },
      {
        id: 'xp-tc-rp-root',
        question: B('Giữa trưa nắng, các tế bào rễ cây nằm sâu trong đất tối vẫn lớn lên và hút muối khoáng đều đặn. Quá trình nào và bào quan nào cung cấp năng lượng trực tiếp cho các tế bào rễ đó?',
          'At sunny noon, root cells deep in dark soil still grow and absorb minerals steadily. Which process and organelle directly supply their energy?'),
        options: [
          { text: B('Hô hấp tế bào ở ti thể', 'Cellular respiration in mitochondria') },
          { text: B('Quang hợp ở lục lạp', 'Photosynthesis in chloroplasts'),
            hint: B('Tế bào rễ nằm sâu trong đất tối, không có ánh sáng và không có lục lạp để quang hợp.',
              'Root cells sit in dark soil with no light and no chloroplasts for photosynthesis.') },
          { text: B('Thoát hơi nước ở khí khổng', 'Transpiration through stomata'),
            hint: B('Thoát hơi nước giúp kéo dòng nước từ rễ lên lá, không trực tiếp phân giải chất hữu cơ tạo năng lượng cho tế bào rễ.',
              'Transpiration pulls water upward rather than breaking down organic molecules for cellular energy.') },
          { text: B('Quang hợp ở ti thể', 'Photosynthesis in mitochondria'),
            hint: B('Quang hợp cần ánh sáng và lục lạp; tế bào rễ nằm trong đất tối dùng quá trình nào tại ti thể?',
              'Photosynthesis requires light and chloroplasts; which process takes place in mitochondria inside dark root cells?') }
        ],
        correct: 0,
        proof: B('Ngay giữa trưa, tế bào rễ vẫn thực hiện hô hấp tế bào tại ti thể để tạo năng lượng nuôi rễ sinh trưởng và hút khoáng.',
          'Even at noon, root cells perform cellular respiration in mitochondria to supply energy for growth and mineral uptake.')
      }
    ],
    done: B('Con đã giúp Vy hiểu rõ: hô hấp tế bào chạy liên tục cả ngày lẫn đêm, còn quang hợp diễn ra đồng thời khi có ánh sáng.',
      'You helped Vy see clearly: cellular respiration runs day and night, while photosynthesis runs alongside it whenever there is light.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
