/* Lesson b8-scorpion (v1): Dull brown scorpions: why do they glow green under a purple lamp?
 * Extension of Grade 8 Natural Science — Environment and ecological factors.
 * Sources checked on 2026-12-31:
 *   - Liu et al. (2024), Spectrochimica Acta A — scorpion fluorescence peak near 475 nm [tóm tắt]:
 *     https://pure.ecnu.edu.cn/en/publications/differential-fluorescence-features-and-recovery-speeds-of-differe/
 *   - Stachel et al. (1999), Chemistry and Biology — outermost fluorescent layer ~4 micrometres [trích]:
 *     https://www.cell.com/chemistry-biology/retrieve/pii/S1074552199800854
 *   - Gaffin et al. (2012), Animal Behaviour — whole-body light-sensing hypothesis [tóm tắt]:
 *     https://doi.org/10.1016/j.anbehav.2011.11.014
 *   - Safety: Vinmec (https://www.vinmec.com/vie/bai-viet/chan-doan-va-dieu-tri-bo-cap-can-vi),
 *     Mayo Clinic (https://www.mayoclinic.org/diseases-conditions/scorpion-stings/diagnosis-treatment/drc-20353865),
 *     Poison Control (https://www.poison.org/articles/scorpions),
 *     US Army Public Health (https://ph.health.mil/PHC%20Resource%20Library/HazardAlertforUltraviolet-AFlashlightsandBlackLightsUsedforInspections_FS_24-014-0815.pdf)
 *   - Videos (verified 2027-01-01): Trạm Tin Đó Đây (https://www.youtube.com/watch?v=eVwqWSnCaME),
 *     Veritasium (https://www.youtube.com/watch?v=f-Nr2z5X7Rs).
 * All assumed survey numbers (20 scorpions, 600 m², 50 m², 4 scorpions, 4 rocky sites) are marked giả sử / assumed.
 * All SVGs, questions and interactive cases were written from scratch for this lesson. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  var D = KL.widgets && KL.widgets['b8-scorpion/lab'] && KL.widgets['b8-scorpion/lab'].model.draw;
  var INK = '#0f172a', LINE = '#334155', GREY = '#64748b', SILVER = '#cbd5e1',
    SOIL = '#fef3c7', NIGHT = '#1e293b',
    GREEN = '#15803d', BLUE = '#1d4ed8', RED = '#dc2626';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (nm|m²|m|lux|con|phút|tối|đêm|câu|lần|ô|micromét)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (nm|m²|m|lux|scorpions|min|nights|sentences|times|micrometres)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function opt(vi, en, fbVi, fbEn, right) {
    return { text: q(vi, en), correct: !!right, feedback: q(fbVi, fbEn) };
  }
  function wrap(w, h, inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '">' + inner + '</svg>';
  }
  function lab(x, y, vi, en, opts) {
    return KL.svg.t(x, y, nbVi(vi), nbEn(en), opts);
  }

  /* ---------- Lesson SVG figures (Rule 91: text >= 22 on 400px width, clean margins) ---------- */
  function figHook() {
    var s = D.rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16);
    s += D.rect(18, 44, 168, 140, SOIL, LINE, 1.8, 12);
    s += D.lamp(102, 58, { uv: false, dir: 'down' });
    s += D.scorpion(102, 138, { scale: 0.78, glow: false });
    s += D.rect(214, 44, 168, 140, NIGHT, LINE, 1.8, 12);
    s += D.lamp(298, 58, { uv: true, dir: 'down' });
    s += D.scorpion(298, 138, { scale: 0.78, glow: true });
    s += lab(102, 220, 'Đèn thường', 'Normal lamp', { size: 22, weight: 700, fill: INK });
    s += lab(298, 220, 'Đèn tím (?)', 'UV lamp (?)', { size: 22, weight: 800, fill: GREEN });
    return wrap(400, 256, s);
  }

  function figChainUv() {
    var s = D.rect(0, 0, 400, 256, NIGHT, null, 0, 16);
    s += D.lamp(72, 114, { uv: true, dir: 'right' });
    s += D.scorpion(272, 114, { scale: 1.05, glow: true });
    s += lab(200, 220, 'Tia cực tím tới lớp vỏ', 'UV rays hit outer shell', { size: 22, weight: 700, fill: '#d8b4fe' });
    return wrap(400, 256, s);
  }

  function figChainGlow() {
    var s = D.rect(0, 0, 400, 256, NIGHT, null, 0, 16);
    s += D.scorpion(136, 112, { scale: 1.0, glow: true });
    s += KL.svg.arrow(204, 112, 268, 112, '#4ade80', 4);
    s += D.dot(316, 112, 26, '#ffffff', LINE, ' stroke-width="2.5"');
    s += D.dot(316, 112, 11, INK, null);
    s += lab(200, 220, 'Vỏ phát ánh sáng xanh lục', 'Shell emits green light', { size: 22, weight: 700, fill: '#86efac' });
    return wrap(400, 256, s);
  }

  function figChainSurvey() {
    var s = D.rect(0, 0, 400, 256, NIGHT, null, 0, 16);
    s += D.rock(28, 134, 62, 34);
    s += D.rock(176, 140, 56, 30);
    s += D.rock(308, 132, 64, 36);
    s += D.scorpion(126, 108, { scale: 0.72, glow: true });
    s += D.scorpion(262, 102, { scale: 0.72, glow: true });
    s += lab(200, 220, 'Dễ đếm bọ cạp ngoài bãi', 'Easy to count on rocks', { size: 22, weight: 700, fill: '#f8fafc' });
    return wrap(400, 256, s);
  }

  function figRealNum() {
    var s = D.rect(0, 0, 400, 208, '#f8fafc', null, 0, 16);
    s += lab(200, 34, 'Số đo phòng thí nghiệm', 'Real lab numbers', { size: 22, weight: 800, fill: INK });
    s += D.rect(12, 62, 376, 58, '#dcfce7', '#16a34a', 2.2, 12);
    s += lab(200, 86, 'Ánh xanh mạnh: ~475 nm', 'Peak glow: ~475 nm', { size: 22, weight: 700, fill: GREEN });
    s += D.rect(12, 132, 376, 58, '#ede9fe', '#7c3aed', 2.2, 12);
    s += lab(200, 154, 'Lớp vỏ sáng: ~4 micromét', 'Glow layer: ~4 micrometres', { size: 22, weight: 700, fill: '#6d28d9' });
    return wrap(400, 208, s);
  }

  function figC1() {
    var s = D.rect(0, 0, 400, 256, NIGHT, null, 0, 16);
    s += D.lamp(200, 44, { uv: true, dir: 'down' });
    s += D.scorpion(118, 138, { scale: 0.8, glow: true });
    s += D.scorpion(282, 138, { scale: 0.8, glow: false, faint: true });
    s += lab(118, 220, 'Vỏ cũ', 'Old shell', { size: 22, weight: 700, fill: '#86efac' });
    s += lab(282, 220, 'Mới lột (?)', 'Freshly molted (?)', { size: 22, weight: 700, fill: '#fca5a5' });
    return wrap(400, 256, s);
  }

  function figC2() {
    var s = D.rect(0, 0, 400, 256, NIGHT, null, 0, 16);
    s += D.rect(20, 42, 168, 142, '#0f172a', '#475569', 1.8, 10);
    s += D.dot(146, 72, 18, '#fef08a', '#facc15');
    s += D.rock(42, 144, 52, 26);
    s += D.rect(212, 42, 168, 142, '#0f172a', '#475569', 1.8, 10);
    s += D.rock(234, 144, 52, 26);
    s += lab(104, 126, '?', '?', { size: 34, weight: 800, fill: '#fca5a5' });
    s += lab(296, 126, '?', '?', { size: 34, weight: 800, fill: '#fca5a5' });
    s += lab(104, 220, 'Trăng tròn', 'Full moon', { size: 22, weight: 700, fill: '#fef08a' });
    s += lab(296, 220, 'Không trăng', 'No moon', { size: 22, weight: 700, fill: '#cbd5e1' });
    return wrap(400, 256, s);
  }

  function figP1() {
    var s = D.rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16);
    s += D.rect(20, 42, 360, 144, SOIL, LINE, 1.8, 12);
    s += D.rock(44, 118, 76, 44);
    s += D.scorpion(186, 122, { scale: 0.82, glow: false });
    s += D.cricket(312, 126);
    s += lab(200, 220, 'Nhân tố nào cùng nhóm? (?)', 'Which factor matches? (?)', { size: 22, weight: 700, fill: BLUE });
    return wrap(400, 256, s);
  }

  function figP2() {
    var s = D.rect(0, 0, 400, 256, NIGHT, null, 0, 16);
    s += D.lamp(84, 108, { uv: true, dir: 'right', on: false });
    s += D.path('M76,88 L112,128 M112,88 L76,128', RED, 3.2, ' stroke-linecap="round"');
    s += D.rect(212, 52, 132, 120, '#1e293b', '#94a3b8', 2, 12);
    s += lab(278, 124, '?', '', { size: 44, weight: 800, fill: '#fca5a5' });
    s += lab(200, 220, 'Tắt hết đèn: còn sáng (?)', 'All lamps off: glows (?)', { size: 22, weight: 700, fill: '#fca5a5' });
    return wrap(400, 256, s);
  }

  function figP3() {
    var s = D.rect(0, 0, 400, 256, NIGHT, null, 0, 16);
    s += D.lamp(200, 44, { uv: false, dir: 'down' });
    s += D.rock(46, 134, 62, 34);
    s += D.rock(292, 134, 62, 34);
    s += lab(200, 134, '?', '?', { size: 36, weight: 800, fill: RED });
    s += lab(200, 220, 'Đèn trắng sáng suốt đêm', 'Bright white lamp all night', { size: 22, weight: 700, fill: '#fef08a' });
    return wrap(400, 256, s);
  }

  function figP4() {
    var s = D.rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16);
    s += D.rect(24, 38, 352, 148, NIGHT, LINE, 2, 12);
    /* Grid showing sampled 50 m² inside 600 m² */
    s += D.rect(36, 54, 92, 58, '#14532d', '#4ade80', 2.2, 6);
    s += lab(82, 90, '50 m²', '50 m²', { size: 22, weight: 800, fill: '#86efac' });
    s += lab(252, 82, 'Bãi 600 m²', '600 m² patch', { size: 22, weight: 700, fill: '#f8fafc' });
    s += lab(252, 154, '? con', '? scorpions', { size: 24, weight: 800, fill: '#fca5a5' });
    s += lab(200, 222, 'Ô mẫu 50 m²: 4 con', '50 m² plot: 4 scorpions', { size: 22, weight: 700, fill: BLUE });
    return wrap(400, 256, s);
  }

  function figP5() {
    var s = D.rect(0, 0, 400, 224, '#f8fafc', null, 0, 16);
    s += lab(200, 34, 'Sắp xếp 5 chặng đúng thứ tự', 'Order the 5 steps', { size: 22, weight: 700, fill: INK });
    for (var i = 0; i < 5; i++) {
      var x = 18 + i * 74;
      s += D.rect(x, 68, 62, 68, '#ffffff', '#94a3b8', 2, 10);
      s += lab(x + 31, 112, String(i + 1), String(i + 1), { size: 26, weight: 800, fill: LINE });
      if (i < 4) s += KL.svg.arrow(x + 63, 102, x + 73, 102, GREY, 2.5);
    }
    s += lab(200, 184, 'Bấm đèn tới ghi sổ', 'Lamp on to notebook', { size: 22, weight: 700, fill: GREY });
    return wrap(400, 224, s);
  }

  function figP6() {
    var rows = [
      ['A', 9, 12],
      ['B', 2, 0],
      ['C', 8, 1],
      ['D', 5, 6]
    ];
    var s = D.rect(0, 0, 400, 296, '#f8fafc', null, 0, 16);
    s += lab(62, 26, 'Chỗ', 'Site', { size: 22, weight: 800, fill: INK });
    s += lab(184, 26, 'Khe đá', 'Crevices', { size: 22, weight: 800, fill: INK });
    s += lab(318, 26, 'Mức lux', 'Light lux', { size: 22, weight: 800, fill: INK });
    s += D.path('M16,64 H384', '#94a3b8', 2);
    rows.forEach(function (r, idx) {
      var y = 74 + idx * 52;
      s += '<rect class="trow" data-site="' + r[0] + '" data-crevice="' + r[1] + '" data-lux="' + r[2] + '" x="16" y="' + y + '" width="368" height="44" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.6"/>';
      s += lab(62, y + 30, r[0], r[0], { size: 22, weight: 800, fill: INK });
      s += lab(184, y + 30, String(r[1]), String(r[1]), { size: 22, weight: 700, fill: LINE });
      s += lab(318, y + 30, String(r[2]), String(r[2]), { size: 22, weight: 700, fill: LINE });
    });
    return wrap(400, 296, s);
  }

  function figA1() {
    var s = D.rect(0, 0, 400, 268, NIGHT, null, 0, 16);
    s += lab(103, 30, 'Hộp trái', 'Left box', { size: 22, weight: 700, fill: '#86efac' });
    s += lab(297, 30, 'Hộp phải (?)', 'Right box (?)', { size: 22, weight: 700, fill: '#fca5a5' });
    s += D.rect(22, 68, 162, 118, '#0f172a', '#94a3b8', 2.2, 10);
    s += D.rect(216, 68, 162, 118, '#0f172a', '#94a3b8', 2.2, 10);
    s += D.scorpion(103, 128, { scale: 0.76, glow: true });
    s += D.scorpion(297, 128, { scale: 0.76, glow: false, faint: true });
    s += lab(200, 228, 'Thử cách nào cho chắc?', 'How to test cleanly?', { size: 22, weight: 700, fill: '#f8fafc' });
    return wrap(400, 268, s);
  }

  function figA2() {
    var s = D.rect(0, 0, 400, 268, NIGHT, null, 0, 16);
    s += D.lamp(106, 36, { uv: true, dir: 'down' });
    s += D.lamp(294, 36, { uv: true, dir: 'down' });
    s += lab(200, 110, '?', '?', { size: 34, weight: 800, fill: '#fca5a5' });
    s += lab(106, 180, 'Đèn X', 'Lamp X', { size: 24, weight: 800, fill: '#d8b4fe' });
    s += lab(294, 180, 'Đèn Y', 'Lamp Y', { size: 24, weight: 800, fill: '#d8b4fe' });
    s += lab(200, 230, 'So hai đèn sao công bằng?', 'How to compare fairly?', { size: 22, weight: 700, fill: '#f8fafc' });
    return wrap(400, 268, s);
  }

  function figA3() {
    /* Neutral greyscale / slate diagram — no bright green/blue/purple/orange/red cue colors */
    var s = D.rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16);
    s += D.rect(28, 48, 344, 134, '#e2e8f0', '#64748b', 2, 12);
    s += D.rock(56, 114, 96, 48);
    s += D.rect(236, 84, 78, 24, '#94a3b8', '#334155', 2, 5);
    s += lab(200, 128, '?', '?', { size: 36, weight: 800, fill: '#334155' });
    s += lab(200, 220, 'Em đòi ra lật đá tìm', 'Child wants to flip rocks', { size: 22, weight: 700, fill: '#0f172a' });
    return wrap(400, 256, s);
  }

  function figSummary() {
    var s = D.rect(0, 0, 400, 256, NIGHT, null, 0, 16);
    s += D.lamp(72, 110, { uv: true, dir: 'right' });
    s += D.scorpion(258, 110, { scale: 1.0, glow: true });
    s += lab(200, 220, 'Tia cực tím -> Vỏ phát xanh', 'UV rays -> Shell glows green', { size: 22, weight: 700, fill: '#86efac' });
    return wrap(400, 256, s);
  }

  /* ---------- Lesson object ---------- */
  KL.registerLesson({
    id: 'b8-scorpion',
    version: 1,
    subject: 'biology',
    grade: 8,
    title: q('Bọ cạp nâu sì: sao soi đèn tím lại sáng xanh?', 'Dull brown scorpions: why do they glow green under a purple lamp?'),
    summary: q('Mở rộng bài Môi trường và các nhân tố sinh thái: vì sao bọ cạp phát xanh dưới tia cực tím.',
      'Extension of Environment and ecological factors: why scorpions glow green under UV light.'),
    terms: [
      q('môi trường sống', 'habitat'),
      q('nhân tố sinh thái', 'ecological factor'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('quần thể', 'population'),
      q('mật độ', 'density'),
      q('tia cực tím', 'ultraviolet rays'),
      q('lớp vỏ ngoài', 'outer shell'),
      q('giả thuyết', 'hypothesis')
    ],
    videos: [
      {
        kind: 'video',
        lang: 'vi',
        source: 'Trạm Tin Đó Đây',
        verified: '2027-01-01',
        title: q('Bọ cạp phát sáng xanh lục dưới đèn tia cực tím', 'Scorpions glowing green under a UV lamp'),
        url: 'https://www.youtube.com/watch?v=eVwqWSnCaME'
      },
      {
        kind: 'video',
        lang: 'en',
        source: 'Veritasium',
        verified: '2027-01-01',
        title: q('Vì sao bọ cạp phát sáng trong bóng tối dưới đèn cực tím?', 'Why do scorpions glow under UV light?'),
        url: 'https://www.youtube.com/watch?v=f-Nr2z5X7Rs'
      }
    ],
    steps: {
      hook: {
        scenario: q('Ban ngày trên bãi đất đá, bọ cạp có màu nâu sì gần giống cát sỏi. Thế mà ban đêm, hễ nhà nghiên cứu rọi đèn tia cực tím đi ngang, cả con bọ cạp lập tức sáng rực màu xanh lục.',
          'By day on rocky soil, a scorpion looks dull brown like sand and pebbles. Yet at night, as soon as a researcher sweeps a UV lamp across, the whole scorpion glows bright green.'),
        figure: {
          svg: figHook(),
          alt: q('Bên trái là đèn thường chiếu bọ cạp màu nâu; bên phải là đèn tia cực tím chiếu bọ cạp sáng xanh lục kèm dấu hỏi.',
            'Left: normal lamp on a brown scorpion; right: UV lamp on a bright green glowing scorpion with a question mark.')
        },
        prompt: q('Theo con, ánh sáng xanh lục ấy từ đâu ra?', 'Where do you think that green glow comes from?'),
        options: [
          { text: q('Chất sẵn trong lớp vỏ ngoài nhận tia cực tím rồi phát ánh xanh', 'A substance in the outer shell absorbs UV rays and emits green light') },
          { text: q('Bọ cạp tự bôi nhựa cây xanh lên lưng mỗi tối để dễ đi kiếm mồi', 'Scorpions smear green plant sap on their backs every night') },
          { text: q('Ánh đèn tím đổi màu toàn bộ đất đá xung quanh thành xanh lục', 'The purple lamp turns all nearby rocks and soil bright green') }
        ],
        reveal: q('Ánh xanh đến từ chất nằm sẵn trong lớp vỏ ngoài của bọ cạp khi nhận tia cực tím. Các hòn đá quanh nó không sáng xanh như vậy.',
          'The green glow comes from a substance built into the scorpion’s outer shell when ultraviolet rays hit it. Nearby rocks do not glow green like that.')
      },
      explore: {
        intro: q('Trước khi đọc lời giải thích, con thử hai trò ngắn với tình huống giả sử về bọ cạp trên bãi đá. Hãy đoán trước khi xem kết quả.',
          'Before reading the explanation, try two short games using assumed rocky-patch cases. Predict before seeing each result.'),
        widget: 'b8-scorpion/lab',
        tasks: [
          {
            id: 'b8bc-t1', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò "Ra ngoài nhiều hơn hay ít hơn?".',
              'Guess right on the first try in 4 cases of "More or fewer out tonight?".')
          },
          {
            id: 'b8bc-t2', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò "Dấu này nói gì?".',
              'Guess right on the first try in 4 cases of "What does this clue tell?".')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'text',
            text: q('Trong môi trường sống khô ráo nhiều đá, bọ cạp núp ban ngày dưới khe đá rồi ra ban đêm kiếm mồi. Ánh sáng là một nhân tố của môi trường tác động rõ tới nhịp hoạt động ấy.',
              'In dry rocky habitats, scorpions shelter under stones by day and come out at night to hunt. Light is an environmental factor that strongly shapes this rhythm.')
          },
          {
            type: 'chain',
            items: [
              {
                svg: figChainUv(),
                alt: q('Đèn tia cực tím chiếu chùm tím nhạt tới con bọ cạp.', 'A UV lamp shines a pale-purple beam onto a scorpion.'),
                text: q('Người khảo sát rọi đèn tia cực tím quét qua bãi đá vào ban đêm.', 'Trained adults sweep a UV lamp over rocky ground at night.')
              },
              {
                svg: figChainGlow(),
                alt: q('Con bọ cạp sáng xanh lục phát ánh sáng tới mắt người quan sát.', 'The glowing green scorpion sends green light to the observer’s eye.'),
                text: q('Chất trong lớp vỏ ngoài nhận tia cực tím rồi phát lại ánh sáng xanh lục.', 'A substance in the outer shell absorbs UV rays and emits green light.')
              },
              {
                svg: figChainSurvey(),
                alt: q('Hai con bọ cạp sáng xanh nổi bật giữa các khối đá tối màu.', 'Two bright green scorpions stand out clearly among dark rocks.'),
                text: q('Màu xanh nổi bật trên nền tối giúp người lớn khảo sát dễ đếm quần thể.', 'Bright green against dark rocks helps trained surveyors count the population.')
              }
            ]
          },
          {
            type: 'figure',
            svg: figRealNum(),
            alt: q('Hai số đo thật: ánh xanh mạnh nhất khoảng 475 nm và lớp vỏ phát sáng dày khoảng 4 micromét.',
              'Two real measurements: peak glow around 475 nm and glowing outer layer about 4 micrometres thick.')
          },
          {
            type: 'text',
            text: q('Đo trong phòng thí nghiệm: ánh sáng từ vỏ bọ cạp mạnh nhất ở khoảng 475 nm (vùng xanh lam ngả lục); lớp ngoài cùng chứa chất phát sáng chỉ dày khoảng 4 micromét, tức 4 phần nghìn milimét.', 'Lab measurements: scorpion shell light peaks near 475 nm (the blue-green region); the outermost glowing layer is only about 4 micrometres thick, or 4 thousandths of a millimetre.')
          },
          {
            type: 'text',
            text: q('Vì sao bọ cạp có tính chất này? Đến nay chưa ai chắc. Có giả thuyết cho rằng cả lớp vỏ giúp nó cảm nhận ánh sáng, nhưng còn phải kiểm chứng thêm.', 'Why do scorpions have this property? Nobody is sure yet. One hypothesis says the whole shell helps them sense light, but it still needs more testing.')
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 1: Sáng xanh là do nọc độc', 'Myth 1: Venom causes the glow'),
            text: q('Không phải. Ánh xanh phát ra từ chất nằm sẵn trong lớp vỏ ngoài khắp thân bọ cạp, không phải từ túi nọc ở đuôi.',
              'No. The green glow comes from a substance throughout the outer shell, not from the venom gland in the tail.')
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 2: Có người sơn màu lên thân nó', 'Myth 2: Someone painted it'),
            text: q('Không phải. Chất phát sáng có sẵn tự nhiên trong lớp vỏ ngoài; bọ cạp hoang dã ngoài tự nhiên cũng sáng như thế.',
              'No. The glowing substance forms naturally in the outer shell; wild scorpions glow the same way.')
          },
          {
            type: 'callout',
            kind: 'warning',
            title: q('Giữ an toàn với bọ cạp', 'Stay safe around scorpions'),
            text: q('Không bắt, không lật đá; giũ giày trước khi mang. Bị đốt: báo người lớn đưa đi khám, chườm mát. Khó thở, co giật: gọi 115 hoặc 113.', 'Never catch scorpions or flip rocks; shake out shoes first. If stung: tell an adult to get medical care, use a cool pack. Trouble breathing or seizures: call 115 or 113.')
          },
          {
            type: 'check',
            question: {
              id: 'b8bc-c1',
              type: 'mcq',
              kind: 'explain',
              figure: {
                svg: figC1(),
                alt: q('Bên trái là lớp vỏ cũ sáng xanh lục dưới đèn tia cực tím; bên phải là con bọ cạp vừa lột xác còn mờ với dấu hỏi.',
                  'Left: old shell glowing green under UV; right: freshly molted scorpion looking dim with a question mark.')
              },
              prompt: q('Giả sử bọ cạp nuôi phòng nghiên cứu vừa lột xác vài phút. Soi tia cực tím thì vỏ cũ sáng xanh, còn con bọ cạp gần như không sáng. Vì sao?',
                'Assume a lab scorpion finished molting a few minutes ago. Under a UV lamp the shed shell glows green while the scorpion barely glows. Why?'),
              options: [
                opt('Vì con bọ cạp đã chuyển toàn bộ nọc độc sang lớp vỏ cũ bỏ lại',
                  'Because the scorpion transferred all its venom into the shed shell',
                  'Ánh sáng xanh đến từ túi nọc hay từ bộ phận nào khác?', 'Does the green glow come from the venom sac or from another part?'),
                opt('Vì vỏ mới còn mềm chưa đủ chất phát sáng; chất ấy nằm ở vỏ cũ',
                  'Because the soft new shell lacks the glowing substance held in the old one',
                  'Lớp vỏ cứng cũ vẫn giữ chất phát sáng, còn vỏ mới vừa lộ ra cần thời gian cứng lại và tích đủ chất ấy.',
                  'The hard shed shell still holds the glowing substance, whereas the fresh soft shell needs time to harden and build it up.', true),
                opt('Vì đèn tia cực tím bị yếu pin ngay đúng lúc soi qua thân bọ cạp',
                  'Because the UV lamp battery suddenly faded right over the scorpion',
                  'Vỏ cũ nằm ngay bên cạnh, dưới cùng chiếc đèn đó, trông ra sao?', 'How does the old shell look right beside it under the same lamp?'),
                opt('Vì con bọ cạp tự tắt ánh sáng trên lưng đi để trốn người quan sát',
                  'Because the scorpion switches its back glow off to hide from observers',
                  'Vỏ cũ đã rời khỏi con vật mà vẫn sáng: vậy con vật có điều khiển được ánh sáng không?', 'The old shell still glows off the animal: so does the animal control the light?')
              ],
              explain: q('Chất phát sáng nằm trong lớp vỏ cứng cũ nên vỏ cũ sáng xanh; vỏ mới vừa lột còn mềm nên chưa có đủ chất phát sáng.',
                'The glowing substance sits in the old hard shell so it glows green; the freshly molted soft shell does not have enough of it yet.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'b8bc-c2',
              type: 'mcq',
              kind: 'real-world',
              figure: {
                svg: figC2(),
                alt: q('Hai khung đêm tối trên bãi đá: bên trái có trăng tròn, bên phải không trăng, cả hai có dấu hỏi.',
                  'Two dark night frames over a rocky patch: full moon on the left, moonless on the right, both with question marks.')
              },
              prompt: q('Giả sử nhóm nghiên cứu muốn thử xem đêm trăng tròn bọ cạp có ra ít hơn đêm không trăng không. Cách làm nào công bằng nhất?',
                'Assume researchers want to test whether fewer scorpions come out on full-moon nights than moonless nights. Which plan is fairest?'),
              options: [
                opt('Cùng bãi đá, cùng giờ, cùng số phút; đếm 6 đêm trăng tròn và 6 đêm không trăng thời tiết gần giống nhau',
                  'Same rocky patch, hour, and duration; count 6 full-moon and 6 moonless nights with similar weather',
                  'Giữ nguyên bãi đá, giờ đếm, thời lượng và thời tiết tương đương giúp tách riêng ảnh hưởng của ánh trăng.',
                  'Keeping patch, hour, duration, and weather matched isolates the effect of moonlight.', true),
                opt('Đếm 1 đêm trăng tròn ở bãi đá khô, rồi đếm 1 đêm không trăng ở bãi cỏ ẩm gần suối',
                  'Count 1 full-moon night on a dry rocky patch and 1 moonless night on a damp streamside meadow',
                  'Nếu số con khác nhau thì do trăng hay do hai bãi khác nhau?', 'If counts differ, is it the moon or the two different sites?'),
                opt('Đếm đêm trăng tròn lúc 19 giờ trong 15 phút, còn đêm không trăng lúc 23 giờ trong 60 phút',
                  'Count at 19:00 for 15 min on full moon, and at 23:00 for 60 min on moonless nights',
                  'Đếm 15 phút và đếm 60 phút thì có so thẳng hai số được không?', 'Can you directly compare a 15 min count with a 60 min count?'),
                opt('Chỉ chọn đêm trăng tròn có mưa rào, rồi so với đêm không trăng trời ấm và khô ráo',
                  'Pick rainy full-moon nights and compare them with warm dry moonless nights',
                  'Ngoài ánh trăng, hai đêm đó còn khác nhau điều gì?', 'Besides moonlight, what else differs between those nights?')
              ],
              explain: q('Phải giữ cố định bãi đá, khung giờ, số phút đếm và chọn nhiều đêm thời tiết gần giống nhau để chỉ đổi mức ánh trăng.',
                'Fix the rocky patch, hour, and counting time across multiple nights with similar weather so only moonlight varies.')
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8bc-p1',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figP1(),
              alt: q('Bãi đất đá có hòn đá, con bọ cạp và con dế kèm dấu hỏi về nhân tố cùng nhóm với ánh sáng.',
                'Rocky soil with a stone, a scorpion, and a cricket plus a question mark about the matching factor.')
            },
            prompt: q('Giả sử xét môi trường sống của bọ cạp, ánh sáng là một nhân tố vô sinh. Trong các yếu tố sau, yếu tố nào cũng là nhân tố vô sinh?',
              'Assume we look at a scorpion’s habitat where light is an abiotic factor. Which of the following is also an abiotic factor?'),
            options: [
              opt('Đàn dế nhỏ bò quanh bãi đá mà bọ cạp hay săn ăn',
                'The small crickets crossing the rocky patch that it hunts',
                'Dế là vật sống hay không sống?', 'Is a cricket living or non-living?'),
              opt('Con cú đêm đậu trên cành cây rình bắt bọ cạp dưới đất',
                'The night owl perched on a branch hunting scorpions below',
                'Con cú có ăn, thở, lớn lên không? Vậy xếp vô nhóm nào?', 'Does an owl eat, breathe and grow? So which group is it in?'),
              opt('Độ ẩm của lớp đất cát nằm ngay dưới hòn đá trú ẩn',
                'The moisture of the sandy soil right beneath its shelter rock',
                'Độ ẩm đất là yếu tố không sống của môi trường, cùng nhóm nhân tố vô sinh với ánh sáng.',
                'Soil moisture is a non-living environmental factor, in the same abiotic group as light.', true),
              opt('Đám cỏ bụi mọc rậm che khuất ngay trước miệng hang đá',
                'The thick clump of grass growing right across the crevice mouth',
                'Đám cỏ có phải sinh vật không?', 'Is the grass a living thing?')
            ],
            explain: q('Nhân tố vô sinh là các yếu tố không sống như ánh sáng, nhiệt độ, độ ẩm đất; còn dế, cú và cỏ là nhân tố hữu sinh.',
              'Abiotic factors are non-living conditions such as light, temperature, and soil moisture; crickets, owls, and grass are biotic.')
          },
          {
            id: 'b8bc-p2',
            type: 'mcq',
            kind: 'find-error',
            figure: {
              svg: figP2(),
              alt: q('Đèn tia cực tím bị gạch chéo là đã tắt, bên cạnh là một ô trống có dấu hỏi.', 'A crossed-out switched-off UV lamp beside an empty box with a question mark.')
            },
            prompt: q('Giả sử Khoa nói: "Bọ cạp tự sáng như đom đóm, tắt hết đèn đi vẫn thấy nó phát sáng xanh rực." Câu nói của Khoa sai ở đâu?',
              'Assume Khoa says: "Scorpions glow on their own like fireflies, so with all lamps off you still see them shine bright green." What is wrong?'),
            options: [
              opt('Sai ở thời gian, vì bọ cạp phải phơi nắng ban ngày để tích sáng rồi tối mới tự phát ra được', 'Wrong timing, because scorpions must soak up daylight first and then glow by themselves at night',
                'Bọ cạp núp dưới đá suốt ngày, vậy nó tích ánh nắng bằng cách nào?', 'Scorpions hide under rocks all day, so how would they soak up sunlight?'),
              opt('Sai ở vị trí, vì bọ cạp chỉ tự phát sáng xanh ở đúng hai chiếc càng phía trước',
                'Wrong body part, because scorpions only self-glow green on their two front pincers',
                'Trong hình giảng, phần nào của thân bọ cạp sáng lên khi có tia cực tím?', 'In the lesson picture, which parts of the body light up under UV rays?'),
              opt('Sai ở màu sắc, vì trong bóng tối bọ cạp tự phát ánh sáng trắng chứ không phải màu xanh', 'Wrong colour, because in the dark scorpions make white light by themselves, not green',
                'Cái gì chiếu vô vỏ thì vỏ mới phát sáng? Tắt hết đèn thì còn thứ đó không?', 'What must hit the shell to make it glow? Is it still there with all lamps off?'),
              opt('Bọ cạp chỉ phát xanh khi có tia cực tím chiếu vô vỏ, tắt đèn là thôi; đom đóm tự sáng',
                'Scorpions only glow under UV rays and stop when lamps turn off; fireflies make light',
                'Vỏ bọ cạp cần nguồn tia cực tím bên ngoài mới phát sáng xanh, khác với đom đóm tự tạo ánh sáng trong bụng.',
                'A scorpion’s shell needs outside UV rays to glow green, whereas fireflies generate light inside their bodies.', true)
            ],
            explain: q('Bọ cạp không tự phát sáng như đom đóm: tắt nguồn tia cực tím thì lớp vỏ hết phát ánh sáng xanh lục ngay.',
              'Scorpions do not make their own light like fireflies: switch off the UV source and the green glow stops immediately.')
          },
          {
            id: 'b8bc-p3',
            type: 'mcq',
            kind: 'what-if',
            figure: {
              svg: figP3(),
              alt: q('Bóng đèn trắng chiếu sáng xuống bãi đá ban đêm với hai hòn đá hai bên và dấu hỏi ở giữa.',
                'A bright white lamp shining down on a rocky patch at night with stones on both sides and a question mark.')
            },
            prompt: q('Giả sử người ta lắp một bóng đèn trắng sáng suốt đêm ngay phía trên một bãi đá có bọ cạp. Điều gì dễ xảy ra nhất với số con ra kiếm ăn sát dưới đèn?',
              'Assume a bright white lamp is installed to stay on all night right over a rocky scorpion patch. What most likely happens to the number foraging right under the lamp?'),
            options: [
              opt('Số con ra sát dưới đèn tăng gấp đôi vì đèn trắng làm vỏ chúng sáng xanh rực',
                'Counts right under the lamp double because white light makes their shells glow',
                'Ban ngày trời sáng thì bọ cạp thường ở đâu?', 'Where do scorpions usually stay when it is bright by day?'),
              opt('Số con ra sát đèn dễ ít đi, vì chúng tránh chỗ sáng nên núp lâu hay ra chỗ tối',
                'Counts right under the lamp likely drop, as scorpions avoid bright lit ground',
                'Bọ cạp hoạt động ban đêm và có xu hướng tránh nơi sáng chói, nên sát bóng đèn sáng dễ ít con ra hơn.',
                'Scorpions are nocturnal and tend to avoid bright spots, so fewer come out directly under a bright lamp.', true),
              opt('Số con ra sát đèn tăng lên vì chỗ sáng ấm áp và giúp chúng nhìn thấy mồi rõ hơn', 'Counts under the lamp go up because light warms them and helps them see prey',
                'Nếu thích chỗ sáng thì sao chúng lại đợi tới đêm mới đi kiếm mồi?', 'If they liked bright places, why would they wait for night to hunt?'),
              opt('Số con ra sát đèn vẫn y như cũ vì bọ cạp không cảm nhận được chỗ sáng hay chỗ tối', 'Counts stay the same because scorpions cannot sense light or dark places',
                'Nếu không biết sáng tối thì làm sao chúng chọn đúng ban đêm để ra?', 'If they could not sense light, how would they pick the night to come out?')
            ],
            explain: q('Vì bọ cạp hoạt động ban đêm và thường tránh vùng sáng chói, lắp đèn trắng sáng suốt đêm dễ làm số con ra sát đèn ít đi.',
              'Because scorpions are nocturnal and tend to avoid bright light, an all-night white lamp likely lowers counts right underneath it.')
          },
          {
            id: 'b8bc-p4',
            type: 'numeric',
            kind: 'compute',
            figure: {
              svg: figP4(),
              alt: q('Bãi đá giả sử rộng 600 m² với một ô mẫu 50 m² được khoanh xanh ở góc ghi 4 con và dấu hỏi cho cả bãi.',
                'An assumed 600 m² rocky patch with a green-outlined 50 m² sample plot holding 4 scorpions and a question mark for the whole patch.')
            },
            prompt: q('Giả sử một bãi đá rộng 600 m² có mật độ bọ cạp khá đều. Nhóm khảo sát soi kỹ một ô 50 m² đếm được 4 con. Ước tính cả bãi có khoảng bao nhiêu con bọ cạp?',
              'Assume a 600 m² rocky patch has fairly even scorpion density. Surveyors inspect a 50 m² plot and count 4 scorpions. About how many scorpions are on the whole patch?'),
            answer: 48,
            tolerance: 0,
            unit: q('con', 'scorpions'),
            hint: q('Một ô có 4 con. Cả bãi rộng bằng mấy ô như vậy?', 'One plot has 4 scorpions. How many such plots make up the whole patch?'),
            wrongFeedback: q('Bãi 600 m² gồm mấy ô 50 m²? Mỗi ô có khoảng mấy con?', 'How many 50 m² plots fit in 600 m²? About how many scorpions are in each?'),
            commonErrors: [
              {
                value: 12,
                feedback: q('Con số này là số ô mẫu hay số con bọ cạp?', 'Is this the number of plots or the number of scorpions?')
              },
              {
                value: 200,
                feedback: q('Trong một ô 50 m² có 4 con; vậy con đã tính cả bãi có mấy ô chưa?', 'There are 4 scorpions in one 50 m² plot; have you found how many plots fit the patch?')
              },
              {
                value: 150,
                feedback: q('4 là số con hay diện tích một ô? Muốn biết có mấy ô thì chia cho số nào?', 'Is 4 a count or a plot area? Which number tells you how many plots there are?')
              }
            ],
            explain: q('Cả bãi 600 m² gồm 600 / 50 = 12 ô mẫu; với mật độ đều 4 con mỗi ô thì ước tính có 12 × 4 = 48 con.',
              'A 600 m² patch holds 600 / 50 = 12 sample plots; at 4 scorpions per plot that gives 12 × 4 = 48 scorpions.')
          },
          {
            id: 'b8bc-p5',
            type: 'order',
            kind: 'explain',
            figure: {
              svg: figP5(),
              alt: q('Năm khung trống đánh số 1 đến 5 nối bằng mũi tên xám từ bấm đèn tới ghi sổ.',
                'Five numbered grey-bordered boxes 1 to 5 linked by arrows from switching on the lamp to recording.')
            },
            prompt: q('Sắp xếp 5 chặng theo đúng thứ tự từ lúc người khảo sát bấm đèn tia cực tím đến lúc ghi số liệu vào sổ:',
              'Put the 5 stages in order from switching on the UV lamp to recording the count in the notebook:'),
            items: [
              { text: q('Người khảo sát bấm mở đèn tia cực tím và quét chùm tia qua mặt bãi đá', 'The surveyor switches on the UV lamp and sweeps the beam across the rocks') },
              { text: q('Tia cực tím đi tới chiếu lên lớp vỏ ngoài của con bọ cạp', 'Ultraviolet rays reach and strike the scorpion’s outer shell') },
              { text: q('Chất trong lớp vỏ ngoài nhận tia cực tím rồi phát ra ánh sáng xanh lục', 'The substance in the outer shell absorbs UV rays and emits green light') },
              { text: q('Ánh sáng xanh lục từ thân bọ cạp đi tới mắt người khảo sát', 'Green light from the scorpion’s body travels to the surveyor’s eyes') },
              { text: q('Người khảo sát đếm số con nhìn thấy và ghi số liệu vô sổ', 'The surveyor counts the visible scorpions and records the number in the notebook') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q('Trình tự đi từ nguồn phát (bấm đèn) → tia cực tím tới vỏ → vỏ phát ánh sáng xanh lục → ánh xanh tới mắt → đếm và ghi sổ.',
              'The sequence runs from source (lamp on) → UV hits shell → shell emits green light → green light reaches eyes → count and record.')
          },
          {
            id: 'b8bc-p6',
            type: 'mcq',
            kind: 'real-world',
            figure: {
              svg: figP6(),
              alt: q('Bảng 4 chỗ khảo sát A, B, C, D với số khe đá trên 100 m² (9, 2, 8, 5) và độ sáng ban đêm (12, 0, 1, 6 lux).',
                'Table of 4 survey sites A, B, C, D showing rock crevices per 100 m² (9, 2, 8, 5) and night light (12, 0, 1, 6 lux).')
            },
            prompt: q('Giả sử nhóm khảo sát cần chọn một chỗ đạt cả hai mức: ít nhất 6 khe đá trên 100 m² và độ sáng ban đêm không quá 2 lux. Nhìn bảng, nhóm nên chọn chỗ nào?',
              'Assume surveyors need a site meeting both targets: at least 6 crevices per 100 m² and night light at most 2 lux. Which site fits?'),
            options: [
              opt('Chỗ A, có 9 khe đá và độ sáng 12 lux', 'Site A, with 9 crevices and 12 lux',
                'Chỗ A nhiều khe đá, còn độ sáng thì có đạt không?', 'Site A has many crevices, but does its light level pass?'),
              opt('Chỗ B, tối nhất với 0 lux và có 2 khe đá', 'Site B, the darkest at 0 lux, with 2 crevices',
                'Chỗ B rất tối, còn số khe đá thì có đạt không?', 'Site B is very dark, but does its crevice count pass?'),
              opt('Chỗ C, có 8 khe đá và độ sáng 1 lux', 'Site C, with 8 crevices and 1 lux',
                'Chỗ C đạt cả hai điều kiện: 8 khe đá (từ 6 trở lên) và độ sáng 1 lux (không quá 2 lux).',
                'Site C meets both targets: 8 crevices (at least 6) and 1 lux (at most 2 lux).', true),
              opt('Chỗ D, số khe và độ sáng đều vừa vừa: 5 khe, 6 lux', 'Site D, middling on both: 5 crevices, 6 lux',
                'Con so từng số của chỗ D với hai mức yêu cầu: có số nào đạt không?', 'Compare each number for site D with the two limits: does either pass?')
            ],
            explain: q('Chỉ có chỗ C đạt cả hai: 8 khe đá (cần ít nhất 6) và độ sáng 1 lux (không quá 2).', 'Only site C passes both: 8 crevices (at least 6 needed) and 1 lux (at most 2).')
          }
        ]
      },
      apply: {
        intro: q('Bây giờ vận dụng cách thử công bằng và nguyên tắc an toàn vào ba tình huống giả sử ngoài thực tế.',
          'Now apply fair testing and safety rules to three assumed real-world situations.'),
        questions: [
          {
            id: 'b8bc-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: {
              svg: figA1(),
              alt: q('Hai hộp kính giống nhau dưới đèn tia cực tím: hộp trái bọ cạp sáng xanh rõ, hộp phải mờ hẳn kèm dấu hỏi.',
                'Two identical glass boxes under UV light: left scorpion glows clearly, right looks dim with a question mark.')
            },
            prompt: q('Giả sử từ hôm thay kính mới cho hộp phải, soi đèn tím thấy con hộp phải mờ hẳn so với hộp trái. Nghi kính mới chặn bớt tia cực tím, thử cách nào chắc nhất?',
              'Assume since the right glass box got a new pane, its scorpion looks dim under UV compared with the left box. To test if the new pane blocks UV, which check is cleanest?'),
            options: [
              opt('Đổi hai tấm kính mặt trước cho nhau, giữ nguyên đèn, khoảng cách và hai con bọ cạp rồi coi con nào mờ',
                'Swap the two front glass panes while keeping lamp, distance, and both scorpions unchanged, then see which dims',
                'Đổi đúng hai tấm kính giúp kiểm tra ngay vết mờ có đi theo tấm kính mới không, không bị lẫn yếu tố khác.',
                'Swapping only the two panes shows right away whether dimness follows the new pane without confounding factors.', true),
              opt('Đem hộp phải ra giữa sân nắng gắt buổi trưa rồi soi lại đèn tím xem nó có sáng xanh hơn không',
                'Carry the right box into bright midday sunlight and shine the UV lamp again to see if it glows brighter',
                'Ra nắng thì con kiểm được tấm kính hay lại thêm một thứ mới thay đổi?', 'Does sunlight test the glass, or just add another change?'),
              opt('Thay luôn một con bọ cạp khác lớn hơn vào hộp phải đồng thời đổi sang loại đèn tím công suất khác',
                'Put a larger scorpion in the right box and switch to a different UV lamp at the same time',
                'Con vật, cái đèn đều đổi thì biết chỗ mờ là do đâu?', 'If the animal and the lamp both change, how do you know what caused the dimness?'),
              opt('Chùi thật sạch tấm kính mới rồi soi lại; nếu vẫn mờ thì kết luận luôn là con bọ cạp hộp phải đã yếu', 'Clean the new glass well and shine again; if still dim, conclude at once that the right scorpion is weak',
                'Kính sạch mà vẫn mờ thì đã loại được nguyên nhân nằm ở chính tấm kính chưa?', 'If clean glass still looks dim, have you ruled out the glass itself?')
            ],
            explain: q('Chỉ đổi hai tấm kính cho nhau và giữ nguyên đèn, khoảng cách, bọ cạp: nếu con bên hộp trái mờ đi thì đúng do tấm kính mới chặn bớt tia cực tím.',
              'Swap only the two panes while keeping lamp, distance, and scorpions fixed: if the left scorpion dims, the new pane blocks UV.')
          },
          {
            id: 'b8bc-a2',
            type: 'mcq',
            kind: 'real-world',
            figure: {
              svg: figA2(),
              alt: q('Hai chiếc đèn tia cực tím X và Y cùng rọi xuống nền đêm với dấu hỏi ở giữa.',
                'Two UV lamps X and Y shining down into a night scene with a question mark between them.')
            },
            prompt: q('Giả sử nhóm khảo sát muốn biết đèn tia cực tím loại X hay loại Y giúp đếm được nhiều bọ cạp hơn. Cách thử nào cho kết quả đáng tin nhất?',
              'Assume surveyors want to know whether UV lamp X or lamp Y helps count more scorpions. Which test gives the most trustworthy result?'),
            options: [
              opt('Dùng đèn X ở bãi đá nhiều khe, còn đèn Y ở bãi cát trống trong cùng một buổi tối rồi so số con',
                'Use lamp X on a crevice-rich rocky patch and lamp Y on open sand on one night, then compare counts',
                'Nếu số con khác nhau thì do đèn hay do bãi đá khác bãi cát?', 'If counts differ, is it the lamp or rocks versus sand?'),
              opt('Dùng đèn X vào đêm ấm khô, còn đèn Y vào đêm mưa rào lạnh rồi lấy luôn số đếm đó so sánh',
                'Use lamp X on a warm dry night and lamp Y on a cold rainy night, then compare directly',
                'Đêm mưa lạnh thì bọ cạp có ra nhiều như đêm ấm khô không?', 'Do as many scorpions come out on a cold rainy night as on a warm dry one?'),
              opt('Cho hai người khác nhau cầm hai đèn đi hai khung giờ khác nhau rồi chọn đèn có một đêm cao nhất',
                'Have two different people use the lamps at different hours and pick whichever had one highest night',
                'Một đêm cao nhất có đủ chắc không, khi người và giờ cũng khác?', 'Is one best night enough when the person and hour also differ?'),
              opt('Cùng 10 ô đá, cùng người, cùng giờ; luân phiên hai đèn trong 8 đêm thời tiết giống nhau rồi so trung bình',
                'Same 10 plots, observer, and hour; alternate lamps over 8 similar nights and compare averages',
                'Giữ cố định ô đá, người đếm, khung giờ và đổi luân phiên nhiều đêm giúp so công bằng hiệu quả hai đèn.',
                'Fixing plots, observer, and hour while alternating over 8 matched nights compares the two lamps fairly.', true)
            ],
            explain: q('So hai loại đèn công bằng cần giữ nguyên 10 ô đá, người khảo sát, khung giờ và đổi luân phiên qua nhiều đêm thời tiết tương đương rồi so số trung bình.',
              'A fair lamp comparison fixes the 10 plots, observer, and hour, alternates lamps across 8 similar-weather nights, and compares averages.')
          },
          {
            id: 'b8bc-a3',
            type: 'open',
            kind: 'explain',
            figure: {
              svg: figA3(),
              alt: q('Hình xám trung tính gồm hòn đá lớn, chiếc đèn pin và dấu hỏi khi em nhỏ đòi ra lật đá tìm bọ cạp.',
                'Neutral grey diagram showing a large rock, a torch, and a question mark as a young child asks to flip rocks.')
            },
            prompt: q('Em nhỏ nhà con thấy video bọ cạp sáng xanh nên đòi mượn đèn tím ra sân lật đá tìm bắt xem thử. Con sẽ khuyên em thế nào cho an toàn?',
              'A younger child sees a glowing scorpion video and asks to borrow a purple lamp to flip rocks outside and look for one. What safe advice do you give?'),
            points: [
              q('Khuyên em không lật đá hay bắt bọ cạp vì bị đốt rất đau và em nhỏ dễ nặng hơn',
                'Advise against flipping rocks or catching scorpions; stings hurt and hit children harder'),
              q('Nhắc không nhìn thẳng vào đèn tia cực tím vì đèn mạnh có thể hại mắt',
                'Warn never to stare straight into a UV lamp because strong UV can harm eyes'),
              q('Gợi ý cách xem an toàn: coi video hoặc đi nhà trưng bày cùng người lớn',
                'Suggest safe ways to watch: videos or visiting an exhibit with an adult')
            ],
            model: q('Em đừng lật đá hay tìm bắt bọ cạp vì bị đốt rất đau và em nhỏ dễ nặng hơn. Cũng không nhìn thẳng vô đèn tia cực tím vì đèn mạnh có thể hại mắt. Muốn coi nó sáng xanh, mình xem video hoặc đi nhà trưng bày cùng người lớn nhé.',
              'Do not flip rocks or look for scorpions, as stings hurt badly and hit young kids harder. Never look straight into a UV lamp either, since strong UV can harm eyes. To see one glow, let us watch a video or visit an exhibit with an adult.'),
            explain: q('Câu trả lời an toàn cần nêu đủ ba ý: không lật đá hay bắt bọ cạp vì nguy cơ bị đốt nặng ở trẻ nhỏ, không nhìn thẳng vô đèn tia cực tím hại mắt, và chọn cách quan sát an toàn như xem video hay đi nhà trưng bày cùng người lớn.',
              'A safe answer covers all three points: never flip rocks or catch scorpions due to sting risk, never stare into UV lamps that can harm eyes, and watch safely via videos or an exhibit with an adult.')
          }
        ],
        mission: q('Đứng trong nhà sau cửa kính hay cửa lưới cùng người lớn, nhìn ngọn đèn ngoài hiên 10 phút lúc trời vừa tối và 10 phút trước giờ ngủ, trong 3 tối; kẻ bảng ghi con vật nhỏ nào bay hay bò tới, mấy con, trời có gió hay mưa không; viết 2 câu: giờ nào đông hơn, và 3 tối đã đủ để nói chắc chưa. Chỉ nhìn, không bắt, không nhìn thẳng vô bóng đèn.',
          'Stand indoors behind glass or a mesh screen with an adult and watch an outdoor porch light for 10 min at dusk and 10 min before bedtime across 3 nights; make a table of which small creatures fly or crawl in, how many, and whether it is windy or rainy; write 2 sentences: which hour was busier, and whether 3 nights is enough to be sure. Only watch, never catch, and never stare straight into the bulb.')
      },
      summary: {
        figure: {
          svg: figSummary(),
          alt: q('Tóm tắt trực quan: đèn tia cực tím chiếu vào vỏ bọ cạp tạo ánh sáng xanh lục.',
            'Visual summary: UV rays hitting a scorpion’s outer shell make it glow green.')
        },
        keyPoints: [
          {
            svg: figChainUv(),
            alt: q('Đèn tia cực tím chiếu vào lớp vỏ bọ cạp.', 'UV lamp shining on a scorpion shell.'),
            text: q('Chất trong lớp vỏ ngoài nhận tia cực tím rồi phát sáng xanh.',
              'A substance in the outer shell absorbs UV rays and glows green.')
          },
          {
            svg: figRealNum(),
            alt: q('Hai số đo phòng thí nghiệm: 475 nm và 4 micromét.', 'Two lab measurements: 475 nm and 4 micrometres.'),
            text: q('Ánh xanh mạnh nhất quanh 475 nm từ lớp vỏ dày 4 micromét.',
              'The glow peaks near 475 nm from a 4-micrometre shell layer.')
          },
          {
            svg: figChainSurvey(),
            alt: q('Bọ cạp sáng xanh nổi bật giữa đá tối màu.', 'Glowing green scorpions standing out on dark rocks.'),
            text: q('Nguyên nhân còn chưa rõ; vỏ cảm nhận sáng mới là giả thuyết.',
              'Why scorpions glow stays uncertain; shell light-sensing is a hypothesis.')
          },
          {
            svg: figHook(),
            alt: q('So sánh đèn thường và đèn tia cực tím trên bọ cạp.', 'Comparing normal lamp and UV lamp on a scorpion.'),
            text: q('Không bắt hay lật đá tìm; giũ giày và hỏi người lớn.',
              'Never catch scorpions or flip rocks; shake out shoes first.')
          }
        ],
        links: [
          {
            lesson: 'b8-ecological-factors',
            note: q('Ôn lại các nhân tố của môi trường sống và tác động của ánh sáng tới sinh vật.',
              'Review environmental factors and how light shapes living things.')
          },
          {
            lesson: 'b8-populations-communities',
            note: q('Ôn lại quần thể, mật độ cá thể và cách ước tính số lượng trên một khu vực.',
              'Review populations, density, and how counts are estimated across an area.')
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'b8bc-r1',
            front: q('Vì sao bọ cạp nâu sì lại sáng xanh lục khi soi đèn tia cực tím?', 'Why does a dull brown scorpion glow green under a UV lamp?'),
            back: q('Chất sẵn trong lớp vỏ ngoài dày khoảng 4 micromét nhận tia cực tím rồi phát lại ánh sáng xanh, mạnh nhất quanh 475 nm.',
              'A substance in its ~4-micrometre outer shell absorbs UV rays and emits a green glow peaking near 475 nm.')
          },
          {
            id: 'b8bc-r2',
            front: q('Bọ cạp có tự phát sáng trong bóng tối hoàn toàn như đom đóm không?', 'Do scorpions glow in total darkness like fireflies?'),
            back: q('Không. Bọ cạp cần có tia cực tím chiếu vào lớp vỏ ngoài; tắt nguồn tia cực tím thì ánh xanh dừng lại ngay.',
              'No. Scorpions need outside UV rays hitting their shell; turn off the UV source and the green glow stops immediately.')
          },
          {
            id: 'b8bc-r3',
            front: q('Vì sao các nhà khoa học gọi ý tưởng "vỏ giúp cảm nhận ánh sáng" là giả thuyết?', 'Why do scientists call the shell light-sensing idea a hypothesis?'),
            back: q('Vì đến nay vẫn chưa có kết luận chắc chắn về lợi ích của việc phát sáng; ý tưởng ấy mới đang được kiểm chứng thêm.',
              'Because the reason scorpions glow is still uncertain; that idea is still being tested with more evidence.')
          },
          {
            id: 'b8bc-r4',
            front: q('Muốn ước tính mật độ bọ cạp trên bãi đá rộng hay so hai loại đèn, cần giữ điều gì?', 'What must stay fixed when estimating patch counts or comparing two UV lamps?'),
            back: q('Giữ cố định ô đá, khung giờ, thời lượng đếm và chọn nhiều đêm thời tiết gần giống nhau để tránh yếu tố môi trường làm lệch kết quả.',
              'Fix the plots, hour, and counting time across multiple similar-weather nights so environmental shifts do not skew results.')
          },
          {
            id: 'b8bc-r5',
            front: q('Cần làm gì để an toàn với bọ cạp và xử trí ra sao nếu không may bị đốt?', 'How do you stay safe around scorpions and respond if stung?'),
            back: q('Không bắt, không lật đá tìm; giũ giày trước khi mang. Bị đốt: rửa xà phòng, chườm mát, báo người lớn đưa đi khám; khó thở hay co giật thì gọi 115 hoặc 113; không rạch, không hút vết đốt.',
              'Never catch or flip rocks; shake out shoes first. If stung: wash with soap, cool pack, tell an adult for medical care; if breathing trouble or seizures occur call 115 or 113; never cut or suck the sting.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
