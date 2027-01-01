/* Lesson p8-brake-disc (v1): The motorbike brake disc: why is it full of holes?
 * Extension of Grade 8 Physics — Thermal Energy and Heat Transfer.
 * Sources checked on 2026-12-31:
 *   - PKTJ (Indonesia) motorbike brake disc hole study [trích tóm tắt]: braking from 40 km/h (initial ~35 °C):
 *     16-hole max 53.8 °C, 20-hole 45.9 °C, 56-hole 43.4 °C (different disc designs):
 *     http://eprints.pktj.ac.id/999/1/17020193-SKRIPSI-ABSTRAK.pdf
 *   - Park et al. (2022), Applied Sciences [trích tóm tắt]: simulation; optimized holed/slotted disc 39.33 °C vs solid 45.90 °C (~6.6 °C cooler):
 *     https://www.mdpi.com/2076-3417/12/3/1171
 *   - Safety: NHS Burns and scalds (cool running water for 20 minutes):
 *     https://www.nhs.uk/conditions/burns-and-scalds/
 *   - Videos (verified 2027-01-01): Bóc Tách (https://www.youtube.com/watch?v=ydCNPhp5ZJg),
 *     History of Simple Things (https://www.youtube.com/watch?v=rL17rfOC37Q).
 * All assumed scenario numbers (80 °C, 10 min, 100/50 °C, 5 times, 60 kJ, 90%, 3 stops, 4 discs, 80/40 °C, 3 runs) are marked giả sử / assumed.
 * All SVGs, questions and interactive cases were written from scratch for this lesson. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  var D = KL.widgets && KL.widgets['p8-brake-disc/lab'] && KL.widgets['p8-brake-disc/lab'].model.draw;
  var INK = '#0f172a', LINE = '#334155', GREY = '#64748b',
    GREEN = '#15803d', WIND = '#1d4ed8', HEAT = '#ea580c', RED = '#dc2626', PAD = '#92400e';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|kJ|km\/h|km|lỗ|lần|phút|ly|câu|nghìn|%)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|kJ|km\/h|km|holes?|times?|min|minutes?|cups?|sentences?|k|%)(?![a-z²³])/g, '$1\u00a0$2');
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
    var s = D.rect(0, 0, 400, 256, '#f8fafc', null, 0, 16);
    s += D.wheelWithDisc(176, 114, 72, { pad: true, holes: 12 });
    s += lab(318, 108, '?', '?', { size: 38, weight: 800, fill: RED });
    s += lab(200, 224, 'Đĩa thắng sao đục đầy lỗ?', 'Why all the disc holes?', { size: 22, weight: 700, fill: WIND });
    return wrap(400, 256, s);
  }

  function figChainClamp() {
    var s = D.rect(0, 0, 400, 256, '#f8fafc', null, 0, 16);
    s += D.wheelWithDisc(154, 136, 54, { pad: true, holes: 12 });
    s += KL.svg.arrow(244, 114, 212, 114, PAD, 3.2);
    s += KL.svg.arrow(258, 146, 314, 146, HEAT, 3.2);
    s += lab(200, 38, 'Má thắng kẹp đĩa đang quay', 'Pads clamp spinning disc', { size: 22, weight: 700, fill: INK });
    s += lab(200, 224, 'Động năng thành nhiệt ở đĩa', 'Motion turns to disc heat', { size: 22, weight: 700, fill: HEAT });
    return wrap(400, 256, s);
  }

  function figChainWind() {
    var s = D.rect(0, 0, 400, 256, '#f0f9ff', null, 0, 16);
    s += D.brakeDisc(200, 126, 56, { holes: 12 });
    s += KL.svg.arrow(64, 104, 144, 104, WIND, 3.2);
    s += KL.svg.arrow(256, 104, 336, 104, WIND, 3.2);
    s += KL.svg.arrow(64, 148, 144, 148, WIND, 3.2);
    s += KL.svg.arrow(256, 148, 336, 148, WIND, 3.2);
    s += lab(200, 38, 'Gió luồn mặt đĩa và qua lỗ', 'Wind flows past disc & holes', { size: 22, weight: 700, fill: INK });
    s += lab(200, 224, 'Thêm chỗ thoát nhiệt, nước', 'More room for heat & water', { size: 22, weight: 700, fill: WIND });
    return wrap(400, 256, s);
  }

  function figRealNum() {
    var s = D.rect(0, 0, 400, 208, '#f8fafc', null, 0, 16);
    s += lab(200, 34, 'Số liệu từ nghiên cứu thật', 'Real study measurements', { size: 22, weight: 800, fill: INK });
    s += D.rect(12, 62, 376, 58, '#dcfce7', '#16a34a', 2.2, 12);
    s += lab(200, 86, '16 lỗ 53,8; 56 lỗ 43,4 °C', '16 holes 53.8; 56 holes 43.4 °C', { size: 22, weight: 700, fill: GREEN });
    s += D.rect(12, 132, 376, 58, '#dbeafe', '#2563eb', 2.2, 12);
    s += lab(200, 154, '2022: có lỗ mát hơn 6,6 °C', '2022: holed 6.6 °C cooler', { size: 22, weight: 700, fill: WIND });
    return wrap(400, 208, s);
  }

  function figC1() {
    var s = D.rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16);
    s += D.rect(16, 46, 156, 132, '#f8fafc', LINE, 1.8, 10);
    s += D.brakeDisc(94, 112, 36, { holes: 10 });
    s += D.rect(228, 46, 156, 132, '#fef2f2', LINE, 1.8, 10);
    s += D.brakeDisc(306, 112, 36, { holes: 10 });
    s += KL.svg.arrow(252, 72, 274, 90, HEAT, 2.8) + KL.svg.arrow(360, 72, 338, 90, HEAT, 2.8);
    s += lab(200, 122, '?', '?', { size: 32, weight: 800, fill: RED });
    s += lab(200, 222, 'Thắng 10 phút: sao nóng?', 'Braking 10 min: why hot?', { size: 22, weight: 700, fill: WIND });
    return wrap(400, 256, s);
  }

  function figC2() {
    var s = D.rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16);
    s += D.rect(16, 46, 156, 132, '#f8fafc', LINE, 1.8, 10);
    s += D.brakeDisc(94, 112, 38, { holes: 12 });
    s += D.rect(228, 46, 156, 132, '#f8fafc', LINE, 1.8, 10);
    s += D.brakeDisc(306, 112, 38, { solid: true });
    s += lab(200, 122, '?', '?', { size: 32, weight: 800, fill: RED });
    s += lab(200, 222, 'So hai đĩa nguội sao chắc?', 'How to compare fairly?', { size: 22, weight: 700, fill: WIND });
    return wrap(400, 256, s);
  }

  function figP1() {
    var s = D.rect(0, 0, 400, 256, '#f8fafc', null, 0, 16);
    s += D.brakeDisc(132, 118, 46, { holes: 10 });
    s += KL.svg.arrow(194, 118, 266, 118, WIND, 3.2);
    s += lab(322, 124, '?', '?', { size: 36, weight: 800, fill: RED });
    s += lab(200, 224, 'Việc nào nguội cùng cách?', 'Which cools the same way?', { size: 22, weight: 700, fill: WIND });
    return wrap(400, 256, s);
  }

  function figP2() {
    var s = D.rect(0, 0, 400, 256, '#f8fafc', null, 0, 16);
    s += D.brakeDisc(164, 116, 56, { holes: 18 });
    s += lab(308, 116, '?', '?', { size: 38, weight: 800, fill: RED });
    s += lab(200, 224, 'Đục càng nhiều lỗ càng tốt?', 'Are more holes always best?', { size: 22, weight: 700, fill: WIND });
    return wrap(400, 256, s);
  }

  function figP3() {
    var s = D.rect(0, 0, 400, 256, '#f0f9ff', null, 0, 16);
    s += D.brakeDisc(164, 118, 54, { solid: true });
    for (var i = 0; i < 10; i++) {
      var a = (i / 10) * Math.PI * 2;
      s += D.circle(164 + Math.cos(a) * 38, 118 + Math.sin(a) * 38, 4.5, '#78350f', '#451a03', 1);
    }
    s += lab(308, 116, '?', '?', { size: 38, weight: 800, fill: RED });
    s += lab(200, 224, 'Bùn bít lỗ: thắng ra sao?', 'Mud clogs holes: effect?', { size: 22, weight: 700, fill: WIND });
    return wrap(400, 256, s);
  }

  function figP4() {
    var s = D.rect(0, 0, 400, 256, '#f8fafc', null, 0, 16);
    s += D.rect(12, 40, 376, 144, '#fff7ed', LINE, 1.8, 12);
    s += D.brakeDisc(74, 112, 34, { holes: 10 });
    s += lab(246, 82, '60 kJ x 90% / lần', '60 kJ x 90% / stop', { size: 22, weight: 700, fill: INK });
    s += lab(246, 146, '3 lần -> ? kJ', '3 stops -> ? kJ', { size: 22, weight: 800, fill: RED });
    s += lab(200, 222, 'Tính tổng nhiệt vô đĩa', 'Find total heat into disc', { size: 22, weight: 700, fill: WIND });
    return wrap(400, 256, s);
  }

  function figP5() {
    var s = D.rect(0, 0, 400, 224, '#f8fafc', null, 0, 16);
    s += lab(200, 34, 'Sắp xếp 5 chặng lần thắng', 'Order the 5 brake stages', { size: 22, weight: 700, fill: INK });
    for (var i = 0; i < 5; i++) {
      var x = 18 + i * 74;
      s += D.rect(x, 68, 62, 68, '#ffffff', '#94a3b8', 2, 10);
      s += lab(x + 31, 112, String(i + 1), String(i + 1), { size: 26, weight: 800, fill: LINE });
      if (i < 4) s += KL.svg.arrow(x + 63, 102, x + 73, 102, GREY, 2.5);
    }
    s += lab(200, 184, 'Từ lúc bóp thắng tới nguội', 'From squeeze to cooling', { size: 22, weight: 700, fill: GREY });
    return wrap(400, 224, s);
  }

  function figP6() {
    var rows = [
      ['A', 95, 10],
      ['B', 240, 60],
      ['C', 130, 45],
      ['D', 190, 25]
    ];
    var s = D.rect(0, 0, 400, 296, '#f8fafc', null, 0, 16);
    s += lab(62, 26, 'Đĩa', 'Disc', { size: 22, weight: 800, fill: INK });
    s += lab(186, 26, 'Nóng °C', 'Max °C', { size: 22, weight: 800, fill: INK });
    s += lab(322, 26, 'Nghìn km', '1,000 km', { size: 22, weight: 800, fill: INK });
    s += D.path('M16,64 H384', '#94a3b8', 2);
    rows.forEach(function (r, idx) {
      var y = 74 + idx * 52;
      s += '<rect class="trow" data-disc="' + r[0] + '" data-temp="' + r[1] + '" data-life="' + r[2] + '" x="16" y="' + y + '" width="368" height="44" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.6"/>';
      s += lab(62, y + 30, r[0], r[0], { size: 22, weight: 800, fill: INK });
      s += lab(186, y + 30, String(r[1]), String(r[1]), { size: 22, weight: 700, fill: LINE });
      s += lab(322, y + 30, String(r[2]), String(r[2]), { size: 22, weight: 700, fill: LINE });
    });
    return wrap(400, 296, s);
  }

  function figA1() {
    var s = D.rect(0, 0, 400, 268, '#f1f5f9', null, 0, 16);
    s += lab(100, 30, 'Xe trái', 'Left bike', { size: 22, weight: 700, fill: GREEN });
    s += lab(300, 30, 'Xe phải?', 'Right bike?', { size: 22, weight: 700, fill: RED });
    s += D.rect(16, 68, 164, 118, '#f8fafc', '#94a3b8', 2.2, 10);
    s += D.rect(220, 68, 164, 118, '#f8fafc', '#94a3b8', 2.2, 10);
    s += D.brakeDisc(98, 126, 36, { holes: 10 });
    s += D.brakeDisc(302, 126, 36, { holes: 10 });
    s += D.rect(262, 86, 80, 80, '#cbd5e1', '#475569', 2, 10);
    s += lab(200, 228, 'Gắn tấm che: kiểm ra sao?', 'Cover added: how to test?', { size: 22, weight: 700, fill: INK });
    return wrap(400, 268, s);
  }

  function figA2() {
    var s = D.rect(0, 0, 400, 256, '#f8fafc', null, 0, 16);
    s += D.rect(16, 46, 156, 132, '#f0f9ff', LINE, 1.8, 10);
    s += D.circle(64, 112, 22, '#e2e8f0', LINE, 1.8) + D.rect(118, 92, 34, 40, '#94a3b8', LINE, 1.6, 4);
    s += D.rect(228, 46, 156, 132, '#f0f9ff', LINE, 1.8, 10);
    s += D.circle(276, 112, 22, '#e2e8f0', LINE, 1.8) + D.rect(330, 92, 34, 40, '#94a3b8', LINE, 1.6, 4);
    s += lab(200, 122, '?', '?', { size: 32, weight: 800, fill: RED });
    s += lab(200, 222, 'So gió mạnh, yếu sao đều?', 'Compare wind speeds fairly?', { size: 22, weight: 700, fill: WIND });
    return wrap(400, 256, s);
  }

  function figA3() {
    /* Neutral greyscale / slate diagram — no bright cue colors, no hand touching disc */
    var s = D.rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16);
    s += D.rect(24, 48, 352, 134, '#e2e8f0', '#64748b', 2, 12);
    s += D.brakeDisc(132, 116, 44, { holes: 10, pale: true });
    s += lab(282, 124, '?', '?', { size: 38, weight: 800, fill: '#334155' });
    s += lab(200, 222, 'Xe vừa về: em đòi sờ đĩa?', 'Just parked: touch disc?', { size: 22, weight: 700, fill: '#0f172a' });
    return wrap(400, 256, s);
  }

  function figSummary() {
    var s = D.rect(0, 0, 400, 256, '#f0f9ff', null, 0, 16);
    s += D.wheelWithDisc(200, 132, 54, { pad: true, holes: 12 });
    s += lab(200, 38, 'Động năng biến thành nhiệt', 'Motion turns into heat', { size: 22, weight: 700, fill: INK });
    s += lab(200, 224, 'Lỗ giúp gió làm mát đĩa', 'Holes help wind cool disc', { size: 22, weight: 700, fill: GREEN });
    return wrap(400, 256, s);
  }

  /* ---------- Lesson object ---------- */
  KL.registerLesson({
    id: 'p8-brake-disc',
    version: 1,
    subject: 'physics',
    grade: 8,
    title: q('Đĩa thắng xe máy: sao đục đầy lỗ?', 'The motorbike brake disc: why is it full of holes?'),
    summary: q('Mở rộng bài Truyền nhiệt và Năng lượng nhiệt: vì sao đĩa thắng xe máy lại đục đầy lỗ nhỏ?',
      'Extension of Heat Transfer and Thermal Energy: why is a motorbike brake disc full of holes?'),
    terms: [
      q('năng lượng nhiệt', 'thermal energy'),
      q('động năng', 'kinetic energy'),
      q('truyền nhiệt', 'heat transfer'),
      q('dẫn nhiệt', 'conduction'),
      q('bức xạ nhiệt', 'thermal radiation'),
      q('ma sát', 'friction'),
      q('diện tích', 'surface area')
    ],
    videos: [
      {
        kind: 'video',
        lang: 'vi',
        source: 'Bóc Tách',
        verified: '2027-01-01',
        title: q('Tại sao đĩa phanh lại có lỗ?', 'Why does a brake disc have holes? (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=ydCNPhp5ZJg'
      },
      {
        kind: 'video',
        lang: 'en',
        source: 'History of Simple Things',
        verified: '2027-01-01',
        title: q('Vì sao đĩa thắng có lỗ (tiếng Anh)', 'Why do some car brake discs have holes in them?'),
        url: 'https://www.youtube.com/watch?v=rL17rfOC37Q'
      }
    ],
    steps: {
      hook: {
        scenario: q('Ba dựng xe máy trong sân để rửa. Con ngồi coi, thấy ở bánh trước có một miếng sắt tròn sáng bóng, đục đầy lỗ nhỏ xếp thành hàng rất đều. Con hỏi: miếng sắt này để thắng xe mà ba, sao người ta đục lỗ chi cho nó yếu đi vậy?',
          'Dad parks the motorbike in the yard to wash it. On the front wheel you spot a shiny round steel disc punched with neat rows of small holes. You ask: if this stops the bike, why punch holes in it?'),
        figure: {
          svg: figHook(),
          alt: q('Bánh xe máy vòng đen gắn đĩa thắng màu xám sáng có hàng lỗ tròn nhỏ và má thắng nâu kèm dấu hỏi.',
            'Black motorbike wheel with a light-grey holed brake disc, brown brake pad, and a question mark.')
        },
        prompt: q('Theo con, công dụng chính của những lỗ nhỏ trên đĩa thắng xe máy là gì?',
          'What do you think is the main job of the small holes on a motorbike brake disc?'),
        options: [
          { text: q('Giúp đĩa nguội mau hơn khi gió thổi qua và thoát nước mưa, bụi', 'Help the disc cool faster in moving air and clear rainwater and dust') },
          { text: q('Chủ yếu để đĩa trông đẹp mắt hơn và nhẹ hơn đáng kể khi lắp vào bánh', 'Mainly to make the disc look stylish and much lighter on the front wheel') },
          { text: q('Để gió thổi qua các lỗ cọ xát mạnh vào kim loại làm đĩa ấm lên đều', 'To let wind rub through the holes and warm the steel evenly while riding') }
        ],
        answer: 0,
        reveal: q('Khi thắng, động năng của xe chuyển thành năng lượng nhiệt làm đĩa rất nóng. Các lỗ giúp tăng chỗ kim loại chạm không khí để gió lấy nhiệt đi mau hơn, đồng thời thoát nước mưa và bụi.',
          'Braking turns kinetic energy into thermal energy that heats the disc. Holes add surface for moving air to carry heat away faster and let rain and dust escape.')
      },
      explore: {
        intro: q('Trước khi đọc giải thích, con thử hai trò đoán trước với tình huống giả sử quanh đĩa thắng. Hãy đoán trước khi xem kết quả.',
          'Before reading the explanation, try two predict-first games with assumed brake-disc cases. Predict before checking each result.'),
        widget: 'p8-brake-disc/lab',
        tasks: [
          {
            id: 'p8td-t1', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò "Đĩa nóng hơn hay mát hơn?".',
              'Guess right on the first try in 4 cases of "Hotter or cooler disc?".')
          },
          {
            id: 'p8td-t2', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò "Dấu này nói gì?".',
              'Guess right on the first try in 4 cases of "What does this clue say?".')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'text',
            text: q('Miếng sắt tròn đó là đĩa thắng, gắn chặt vô bánh và quay cùng bánh. Khi bóp thắng, hai má thắng kẹp hai mặt đĩa để ma sát làm bánh chậm lại.',
              'That steel ring is the brake disc, bolted to spin with the wheel. Squeezing the brake clamps two pads onto the disc so friction slows the wheel.')
          },
          {
            type: 'chain',
            items: [
              {
                svg: figChainClamp(),
                alt: q('Bánh xe và đĩa thắng bị má thắng nâu kẹp vào, mũi tên cam chỉ nhiệt sinh ra ở đĩa.',
                  'Wheel and brake disc clamped by brown pads, with an orange arrow showing heat generated in the disc.'),
                text: q('Xe đang chạy có động năng; khi thắng, phần lớn động năng chuyển thành năng lượng nhiệt làm đĩa nóng lên.',
                  'A moving bike has kinetic energy; braking turns most of it into thermal energy, heating the disc.')
              },
              {
                svg: figChainWind(),
                alt: q('Đĩa thắng xám sáng có lỗ với các mũi tên xanh dương chỉ gió luồn qua mặt đĩa và các lỗ.',
                  'Light-grey holed brake disc with blue arrows showing wind flowing across the face and through holes.'),
                text: q('Đĩa càng nóng thắng càng yếu; lỗ tăng chỗ chạm gió để mau nguội và thoát nước, bụi.',
                  'Hotter discs brake worse; holes add air contact area so wind carries heat away and clears water and dust.')
              }
            ]
          },
          {
            type: 'figure',
            svg: figRealNum(),
            alt: q('Hai số liệu thật: thử nghiệm Indonesia (16 lỗ 53,8 độ C so với 56 lỗ 43,4 độ C) và mô phỏng Hàn Quốc 2022 mát hơn 6,6 độ C.',
              'Two real figures: Indonesia test (16-hole 53.8 °C vs 56-hole 43.4 °C) and 2022 Korea simulation 6.6 °C cooler.')
          },
          {
            type: 'text',
            text: q('Thử ở Indonesia: đĩa 16 lỗ nóng nhất 53,8 °C, đĩa 56 lỗ 43,4 °C. Kiểu đĩa khác nhau nên chưa chắc do lỗ. Năm 2022, mô phỏng ở Hàn Quốc: có lỗ mát hơn 6,6 °C.', 'An Indonesian test: the 16-hole disc peaked at 53.8 °C, the 56-hole one at 43.4 °C. The designs differ, so holes may not explain it all. A 2022 Korean simulation: holes ran 6.6 °C cooler.')
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 1: Đục lỗ chỉ để đẹp hay cho nhẹ', 'Myth 1: Holes are only for looks or weight'),
            text: q('Không phải. Đĩa có nhẹ đi chút xíu, nhưng việc chính của các lỗ là giúp đĩa nguội mau hơn và thoát nước mưa, bụi.',
              'No. The disc is slightly lighter, yet the main job of the holes is faster cooling and clearing rain and dust.')
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 2: Gió thổi làm đĩa nóng thêm', 'Myth 2: Wind heats the disc by rubbing'),
            text: q('Không phải. Ở tốc độ xe máy chạy bình thường, luồng gió thổi qua luôn lấy bớt nhiệt của đĩa thắng đang nóng.',
              'No. At normal motorbike speeds, moving air blowing across a hot brake disc always carries heat away.')
          },
          {
            type: 'callout',
            kind: 'warning',
            title: q('An toàn quanh đĩa thắng', 'Safety around brake discs'),
            text: q('Xe vừa chạy xong, đĩa thắng có thể rất nóng: không chạm, không thò tay vô bánh xe. Bị bỏng: xả nước mát 20 phút, gọi người lớn.',
              'Right after a ride, the brake disc can be very hot: never touch or put fingers near the wheel. For a burn: run cool water 20 minutes and call an adult.')
          },
          {
            type: 'check',
            question: {
              id: 'p8td-c1',
              type: 'mcq',
              kind: 'explain',
              figure: {
                svg: figC1(),
                alt: q('Hai khung đĩa thắng: bên trái dừng một lần, bên phải mũi tên cam chỉ nhiệt dồn nhiều khi bóp thắng lâu kèm dấu hỏi.',
                  'Two brake discs: left after one stop, right with orange arrows showing heat buildup during long braking, with a question mark.')
              },
              prompt: q('Giả sử hai xe giống nhau: xe một dừng đèn đỏ một lần; xe hai xuống dốc dài, người lái bóp thắng gần suốt 10 phút. Vì sao đĩa xe hai nóng hơn nhiều?',
                'Assume two identical bikes: bike one stops once at a light; bike two brakes nearly continuously for 10 minutes downhill. Why is its disc much hotter?'),
              options: [
                opt('Mặt đường dốc dài hấp thụ nắng nóng nên truyền nhiệt thẳng từ lốp xe lên đĩa thắng',
                  'The long downhill road absorbs sunlight and conducts heat straight up into the brake disc',
                  'Hai xe chạy cùng trời nắng; khác nhau ở chuyện gì của tay thắng?', 'Both bikes ride under the same sun; what differs about the braking?'),
                opt('Nhiệt sinh ra liên tục, mau hơn lượng nhiệt gió kịp lấy đi nên dồn lại dần trong đĩa',
                  'Heat builds continuously faster than wind can remove it, so it keeps piling up in the disc',
                  'Bóp thắng suốt 10 phút tạo nhiệt không ngừng, vượt tốc độ gió lấy nhiệt đi nên đĩa nóng vọt lên.',
                  'Continuous braking generates heat faster than airflow removes it, so temperature climbs rapidly.', true),
                opt('Gió thổi mạnh khi xe xuống dốc cọ xát liên tục vào mặt đĩa nên làm đĩa nóng thêm',
                  'Strong downhill wind rubs continuously against the steel face and heats the disc up',
                  'Gió lấy bớt nhiệt đi hay làm đĩa nóng thêm?', 'Does the wind carry heat away or add heat?'),
                opt('Đĩa thắng chỉ bắt đầu chuyển động năng thành nhiệt khi xe chạy lâu hơn đúng 10 phút',
                  'A brake disc only starts turning kinetic energy into heat after riding longer than 10 minutes',
                  'Xe một chỉ thắng một lần ngắn thì đĩa có ấm lên chút nào không?', 'After just one short stop, does the disc of bike one warm up at all?')
              ],
              explain: q('Khi bóp thắng liên tục suốt 10 phút, ma sát sinh nhiệt không ngừng và nhanh hơn lượng nhiệt gió kịp mang đi, nên nhiệt dồn lại làm đĩa nóng hơn nhiều.',
                'Continuous braking for 10 minutes generates heat faster than wind can carry it away, so thermal energy builds up in the disc.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'p8td-c2',
              type: 'mcq',
              kind: 'real-world',
              figure: {
                svg: figC2(),
                alt: q('Hai khung đặt cạnh nhau: bên trái đĩa thắng có lỗ, bên phải đĩa thắng đặc không lỗ kèm dấu hỏi.',
                  'Two frames side by side: holed brake disc on left, solid brake disc on right, with a question mark.')
              },
              prompt: q('Giả sử thợ ở xưởng muốn kiểm đĩa có lỗ có nguội mau hơn đĩa đặc không. Cách thử nào chắc nhất?',
                'Assume a workshop mechanic wants to test if a holed disc cools faster than a solid one. Which test is most reliable?'),
              options: [
                opt('Hai đĩa cùng cỡ, kim loại, nóng 100 °C, quay như nhau, cùng quạt, bấm giờ tới 50 °C, mỗi đĩa 5 lần', 'Same size, metal, spin and fan; both start at 100 °C, timed down to 50 °C, 5 runs for each',
                  'Giữ cùng cỡ, kim loại, nhiệt độ đầu-cuối, tốc độ quay, quạt gió và lặp 5 lần giúp so công bằng.',
                  'Matching size, metal, start/end temperatures, spin speed, fan, and 5 runs makes the test fair.', true),
                opt('Cho đĩa có lỗ quay trước quạt gió mạnh, còn đĩa đặc đặt yên một chỗ không có quạt thổi',
                  'Spin the holed disc in front of a strong fan while leaving the solid disc still with no fan',
                  'Hai đĩa gặp gió khác hẳn nhau thì sao biết nguội mau hơn là nhờ lỗ hay nhờ quạt?',
                  'Giving only one disc a fan mixes airflow with hole design—what must stay equal?'),
                opt('Làm nóng đĩa có lỗ tới 80 °C còn đĩa đặc tới 120 °C rồi bấm giờ xem đĩa nào xuống 50 °C trước',
                  'Heat the holed disc to 80 °C and the solid disc to 120 °C, then time which hits 50 °C first',
                  'Đĩa đặc bắt đầu nóng hơn tận 40 °C thì mất nhiều thời gian hơn là đương nhiên, đâu công bằng?',
                  'Starting the solid disc 40 °C hotter naturally takes longer to cool; is that fair?'),
                opt('Làm nóng hai đĩa giống nhau tới 100 °C rồi đo mỗi đĩa đúng 1 lần duy nhất và kết luận ngay',
                  'Heat both matching discs to 100 °C, measure each one just 1 single time, and conclude at once',
                  'Đo 1 lần thì có chắc không phải do tình cờ không?', 'Could a result from just 1 run be down to chance?')
              ],
              explain: q('Cần giữ hai đĩa cùng cỡ, cùng kim loại, cùng từ 100 °C xuống 50 °C, quay cùng tốc độ trước cùng cái quạt và lặp 5 lần cho mỗi đĩa để kết quả tin cậy.',
                'Matching disc size, metal, 100 °C to 50 °C range, spin speed, fan, and 5 trials each isolates the effect of the holes.')
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8td-p1',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figP1(),
              alt: q('Đĩa thắng có lỗ cùng mũi tên xanh dương chỉ luồng gió mang nhiệt đi kèm dấu hỏi.',
                'Holed brake disc with a blue arrow showing airflow carrying heat away, and a question mark.')
            },
            prompt: q('Nối với bài Truyền nhiệt: gió thổi qua đĩa đang quay lấy nhiệt đi. Việc nào sau đây vật cũng nguội đi chủ yếu theo cách đó?',
              'Linking to Heat Transfer: wind blowing past the spinning disc carries heat away. Which case cools mainly the same way?'),
            options: [
              opt('Muỗng kim loại nóng dần từ đầu này tới đầu kia khi cắm vô ly nước nóng', 'A metal spoon warming from one end to the other when it stands in hot water',
                'Nhiệt đi dọc theo cán muỗng rắn, hay có dòng khí mang đi?', 'Does heat travel along the solid spoon, or does moving air carry it?'),
              opt('Đứng ngoài sân dưới nắng trưa gắt một lúc thấy da mặt rát nóng lên',
                'Standing outdoors in bright midday sun and feeling your face heat up',
                'Ở đây da nóng lên hay nguội đi? Có gió lấy nhiệt không?', 'Does the skin warm up or cool down here? Is moving air taking heat?'),
              opt('Bật quạt thổi luồng gió mát qua mặt tô cháo đang bốc khói nóng',
                'Turning a fan to blow cool air across a steaming bowl of hot porridge',
                'Luồng không khí chuyển động qua mặt tô cháo mang nhiệt đi (đối lưu), giống gió thổi qua đĩa thắng.',
                'Moving air from the fan carries heat away from the porridge (convection), just like wind past the disc.', true),
              opt('Đắp kín chiếc mền bông dày vào buổi tối mùa lạnh để giữ cơ thể ấm',
                'Wrapping up under a thick cotton blanket on a cold night to stay warm',
                'Cái mền giữ nhiệt lại hay giúp nhiệt đi mau hơn?', 'Does the blanket keep heat in or help it leave faster?')
            ],
            explain: q('Quạt thổi qua tô cháo nóng tạo dòng không khí chuyển động mang nhiệt đi (đối lưu), cùng cách truyền nhiệt chính khi gió thổi qua đĩa thắng đang quay.',
              'Blowing air across hot porridge removes heat by moving air (convection), the same main heat-transfer mode as wind past a spinning disc.')
          },
          {
            id: 'p8td-p2',
            type: 'mcq',
            kind: 'find-error',
            figure: {
              svg: figP2(),
              alt: q('Đĩa thắng bị đục rất nhiều lỗ dày đặc sát nhau kèm dấu hỏi đỏ.',
                'Brake disc punched with very many densely packed holes and a red question mark.')
            },
            prompt: q('Giả sử bạn Long nói: "Lỗ giúp đĩa mau nguội, vậy cứ đục càng nhiều lỗ thì thắng càng tốt." Long sai ở đâu?',
              'Assume Long says: "Holes help the disc cool faster, so punching as many holes as possible always makes braking better." Where is Long wrong?'),
            options: [
              opt('Sai vì đục thêm lỗ thì gió thổi qua mạnh hơn, cọ vô kim loại làm đĩa nóng thêm nhiều', 'Wrong because more holes let stronger wind rub the metal and heat the disc even more',
                'Gió thổi qua đĩa nóng thì lấy nhiệt đi hay thêm nhiệt vô?', 'Does wind passing a hot disc take heat away or add heat?'),
              opt('Sai vì mưa chui vô lỗ rồi đọng lại trong đó, làm đĩa luôn ướt và trơn hơn đĩa đặc', 'Wrong because rain gets into the holes and stays there, keeping the disc wetter than a solid one',
                'Đĩa quay nhanh thì nước trong lỗ thông hai đầu có đọng lại được không?', 'When the disc spins fast, can water stay in a hole that is open at both ends?'),
              opt('Sai vì đục quá nhiều lỗ làm đĩa nặng thêm khiến xe tốn xăng và khó quay bánh hơn',
                'Wrong because punching more holes makes the disc heavier and harder for the wheel to spin',
                'Khoan bỏ bớt kim loại thì đĩa nặng thêm hay nhẹ đi?', 'Does drilling metal out make the disc heavier or lighter?'),
              opt('Sai vì đục quá nhiều thì đĩa mất nhiều kim loại, yếu dễ nứt, má thắng còn ít mặt ép',
                'Wrong because too many holes leave less metal, weakening the disc and cutting pad contact',
                'Đĩa mất nhiều kim loại sẽ yếu, dễ nứt khi nóng và má thắng cũng ít bề mặt để ép tạo ma sát.',
                'Removing too much metal weakens the disc, risks cracking, and leaves less surface for pads to grip.', true)
            ],
            explain: q('Đục lỗ phải tính kĩ: nếu đục quá nhiều, đĩa mất nhiều kim loại nên yếu và dễ nứt, đồng thời má thắng còn ít diện tích tiếp xúc để ép vô.',
              'Holes must be balanced: too many remove too much metal, making the disc weak and crack-prone while leaving less contact area for the pads.')
          },
          {
            id: 'p8td-p3',
            type: 'mcq',
            kind: 'what-if',
            figure: {
              svg: figP3(),
              alt: q('Đĩa thắng có các lỗ bị bùn nâu bít kín hoàn toàn kèm dấu hỏi đỏ.',
                'Brake disc with all holes clogged completely by brown dried mud, with a red question mark.')
            },
            prompt: q('Giả sử bùn khô bít kín hết các lỗ trên đĩa thắng. Khi trời mưa và phải thắng nhiều lần, chuyện gì dễ xảy ra?',
              'Assume dried mud clogs every hole on the brake disc. In rain with repeated braking, what is likely to happen?'),
            options: [
              opt('Thắng ăn hơn vì bùn khô nhám làm tăng ma sát giữa má thắng với đĩa, càng mưa càng bám', 'It brakes better because rough dried mud adds friction between pads and disc, even more so in the rain',
                'Bùn gặp mưa thì nhám hay trơn? Nước trên đĩa thoát đi đường nào?', 'Is mud rough or slippery in the rain? Where would the water on the disc go?'),
              opt('Đĩa nguội chậm hơn, nước mưa khó thoát nên thắng dễ kém đi; cần đưa xe ra thợ rửa', 'The disc cools slower and water drains poorly, so braking weakens; let a mechanic clean it',
                'Bùn bít kín lỗ làm gió khó lấy nhiệt đi và nước mưa khó thoát khỏi mặt đĩa nên thắng dễ kém.',
                'Clogged holes slow cooling and trap rainwater on the face, reducing braking until cleaned by a mechanic.', true),
              opt('Bùn khô hút sạch nước mưa trên mặt đĩa giúp đĩa luôn khô ráo và mát hơn lúc mới mua',
                'Dried mud soaks up all rainwater, keeping the disc drier and cooler than when brand new',
                'Mưa nhiều lần thì lớp bùn mỏng hút được mãi không?', 'Could a thin layer of mud keep soaking up water through a long rain?'),
              opt('Các lỗ bị bít nên má thắng không chạm được vô đĩa, đĩa không nóng lên nữa',
                'Clogged holes keep pads from touching the disc, so the disc never warms up at all',
                'Má thắng ép vô mặt đĩa hay ép vô trong lỗ?', 'Do the pads press on the disc face or inside the holes?')
            ],
            explain: q('Khi bùn bít kín hết lỗ, gió không luồn qua được khiến đĩa nguội chậm hơn và nước mưa khó thoát khỏi mặt đĩa, làm thắng dễ kém đi; cần đưa xe ra thợ rửa sạch.',
              'Mud-clogged holes block airflow and rainwater escape, so the disc cools slower and braking weakens; a mechanic should clean it.')
          },
          {
            id: 'p8td-p4',
            type: 'numeric',
            kind: 'compute',
            figure: {
              svg: figP4(),
              alt: q('Khung số liệu giả sử cùng hình đĩa thắng: 60 kJ nhân 90% mỗi lần dừng, 3 lần dừng hỏi tổng kJ.',
                'Assumed numbers with a brake disc: 60 kJ times 90% per stop, 3 stops, asking total kJ.')
            },
            prompt: q('Giả sử mỗi lần dừng xe sinh 60 kJ nhiệt, 90% số nhiệt đó đi vô đĩa thắng. Xe dừng 3 lần liền nhau. Tổng nhiệt đi vô đĩa là bao nhiêu kJ?',
              'Assume each stop generates 60 kJ of heat, and 90% enters the brake disc. The bike stops 3 times in a row. How many kJ enter the disc in total?'),
            answer: 162,
            tolerance: 0,
            unit: q('kJ', 'kJ'),
            hint: q('Mỗi lần dừng, bao nhiêu kJ trong 60 kJ đi vô đĩa? Rồi có mấy lần dừng?', 'In each stop, how much of the 60 kJ enters the disc? And how many stops are there?'),
            wrongFeedback: q('Con thử làm từng bước: một lần dừng đĩa nhận mấy kJ, rồi mấy lần dừng?', 'Go step by step: how many kJ per stop, and then how many stops?'),
            commonErrors: [
              {
                value: 54,
                feedback: q('Con số này là của mấy lần dừng? Đề hỏi mấy lần?', 'How many stops does this number cover? How many does the question ask for?')
              },
              {
                value: 180,
                feedback: q('Có phải hết 60 kJ đều đi vô đĩa không?', 'Does all of the 60 kJ go into the disc?')
              },
              {
                value: 18,
                feedback: q('90% là phần đi vô đĩa hay phần đi chỗ khác?', 'Is 90% the part that enters the disc or the part that goes elsewhere?')
              }
            ],
            explain: q('Mỗi lần dừng có 60 × 90% = 54 kJ đi vô đĩa; sau 3 lần dừng liền nhau, tổng nhiệt đi vô đĩa là 54 × 3 = 162 kJ.',
              'Each stop puts 60 × 90% = 54 kJ into the disc; across 3 stops, total heat is 54 × 3 = 162 kJ.')
          },
          {
            id: 'p8td-p5',
            type: 'order',
            kind: 'explain',
            figure: {
              svg: figP5(),
              alt: q('Năm khung trống đánh số 1 đến 5 nối bằng mũi tên xám cho năm chặng một lần thắng xe.',
                'Five empty numbered boxes 1 to 5 linked by grey arrows for five braking stages.')
            },
            prompt: q('Sắp xếp 5 chặng của một lần thắng xe theo đúng thứ tự thời gian:',
              'Put the 5 stages of a single braking event in chronological order:'),
            items: [
              { text: q('Tay người lái bóp cần thắng', 'The rider squeezes the brake lever') },
              { text: q('Hai má thắng kẹp vô đĩa đang quay', 'Two brake pads clamp the spinning disc') },
              { text: q('Ma sát làm đĩa chậm lại và nóng lên', 'Friction slows the disc and heats it up') },
              { text: q('Gió luồn qua mặt đĩa và các lỗ, lấy nhiệt đi', 'Wind flows past the disc and holes, taking heat') },
              { text: q('Đĩa nguội dần về gần nhiệt độ không khí', 'The disc cools back near air temperature') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q('Thứ tự đúng: bóp cần thắng → hai má thắng kẹp đĩa → ma sát làm đĩa chậm và nóng → gió luồn qua lấy nhiệt đi → đĩa nguội dần về gần nhiệt độ không khí.',
              'Correct order: squeeze lever → pads clamp disc → friction slows and heats disc → wind removes heat → disc cools near air temperature.')
          },
          {
            id: 'p8td-p6',
            type: 'mcq',
            kind: 'real-world',
            figure: {
              svg: figP6(),
              alt: q('Bảng 4 đĩa thắng A, B, C, D với nhiệt độ tối đa °C (95, 240, 130, 190) và quãng đường nghìn km (10, 60, 45, 25).',
                'Table of 4 discs A, B, C, D with max °C (95, 240, 130, 190) and lifespan in 1,000 km (10, 60, 45, 25).')
            },
            prompt: q('Giả sử bảng 4 đĩa có nhiệt độ 95 tới 240 °C, dùng được 10 tới 60 nghìn km. Xưởng cần đĩa nóng không quá 150 °C và dùng ít nhất 40 nghìn km. Chọn đĩa nào?',
              'Assume the 4-disc table spans 95 to 240 °C and 10 to 60 thousand km. The shop needs max temperature at most 150 °C and life at least 40 thousand km. Which disc fits?'),
            options: [
              opt('Đĩa A, mát nhất trong bốn đĩa: 95 °C, 10 nghìn km', 'Disc A, the coolest of the four: 95 °C, 10 thousand km',
                'Đĩa A rất mát, còn số km dùng được thì có đạt không?', 'Disc A stays cool, but does its distance pass?'),
              opt('Đĩa B, bền nhất: 240 °C, 60 nghìn km', 'Disc B, the longest lasting: 240 °C, 60 thousand km',
                'Đĩa B rất bền, còn độ nóng thì có đạt không?', 'Disc B lasts longest, but does its temperature pass?'),
              opt('Đĩa C, nóng nhất 130 °C, 45 nghìn km', 'Disc C, peaking at 130 °C, 45 thousand km',
                'Đĩa C đạt cả hai mức: nóng nhất 130 °C (không quá 150) và bền 45 nghìn km (từ 40 trở lên).',
                'Disc C meets both targets: 130 °C max (at most 150) and 45 thousand km (at least 40).', true),
              opt('Đĩa D, vừa vừa: 190 °C, 25 nghìn km', 'Disc D, middling: 190 °C, 25 thousand km',
                'Con so từng số của đĩa D với hai mức yêu cầu: có số nào đạt không?', 'Compare each number for disc D with the two limits: does either pass?')
            ],
            explain: q('Chỉ có đĩa C đạt cả hai: nóng nhất 130 °C (không quá 150) và dùng 45 nghìn km (cần ít nhất 40).', 'Only disc C passes both: 130 °C at most (limit 150) and 45 thousand km (at least 40 needed).')
          }
        ]
      },
      apply: {
        intro: q('Bây giờ vận dụng cách kiểm tra công bằng và giữ an toàn nhiệt vào ba tình huống giả sử.',
          'Now apply fair testing and heat safety to three assumed situations.'),
        questions: [
          {
            id: 'p8td-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: {
              svg: figA1(),
              alt: q('Hai khung đĩa thắng: xe trái đĩa lộ ra ngoài, xe phải đĩa bị tấm che xám bọc kín kèm dấu hỏi.',
                'Two brake discs: left bike disc exposed, right bike disc covered by a grey guard, with a question mark.')
            },
            prompt: q('Giả sử hai xe cùng kiểu chạy cùng đường; xe phải từ hôm gắn tấm nhựa che kín quanh đĩa cho đẹp thì thợ đo thấy đĩa nóng hơn hẳn. Nghi gì và kiểm sao?',
              'Assume two identical bikes ride the same road; after adding a closed plastic cover around the right bike’s disc, a mechanic measures it much hotter. What to suspect and test?'),
            options: [
              opt('Nghi tấm che chặn gió; thợ đo 3 lần có che, 3 lần tháo che, cùng xe, cùng đường, cùng tốc độ', 'Suspect the cover blocks wind; a mechanic tests 3 runs on and 3 off, same bike, road and speed',
                'Tháo rồi gắn lại tấm che trên cùng xe, giữ nguyên đường, tốc độ, số lần thắng và đo 3 lần mỗi kiểu giúp kiểm chắc.',
                'Testing 3 runs off and 3 runs on with bike, road, speed, and stops held equal isolates the cover’s effect.', true),
              opt('Nghi tấm nhựa tự sinh nhiệt; đem xe phải đổi sang chạy đường dốc khác rồi đo thêm 1 lần để kiểm chứng',
                'Suspect plastic makes heat; ride the right bike on a different steep road and measure 1 more time',
                'Đổi sang con đường khác lại chỉ đo 1 lần thì làm sao biết chênh lệch là do tấm che hay do đường?',
                'Switching roads and taking 1 measurement mixes road slope with the cover.'),
              opt('Nghi màu tấm che quá tối; sơn lại tấm che thành màu trắng sáng rồi để xe đậu trong bóng râm đo lại',
                'Suspect dark cover color; paint the cover white and measure again while the bike stays parked in shade',
                'Xe đậu yên, không thắng, thì đĩa có nóng lên để mà đo không?', 'If the bike is parked and never brakes, does the disc get hot enough to compare?'),
              opt('Nghi bánh xe bơm căng quá; vừa tháo tấm che vừa xì bớt hơi lốp và chạy chậm hơn hẳn trong 1 lần thử',
                'Suspect high tire pressure; remove the cover while also letting air out and riding much slower for 1 run',
                'Đổi ba thứ cùng lúc thì biết đĩa mát hơn là nhờ đâu?', 'If three things change at once, how do you know what cooled the disc?')
            ],
            explain: q('Nghi tấm nhựa che kín đã chặn luồng gió lấy nhiệt; thợ tháo tấm che, giữ nguyên xe, đường, tốc độ, số lần thắng, đo 3 lần rồi gắn lại đo 3 lần để so sánh.',
              'Suspect the cover blocks cooling airflow; the mechanic tests 3 runs with it off and 3 runs with it on while keeping bike, road, speed, and stops identical.')
          },
          {
            id: 'p8td-a2',
            type: 'mcq',
            kind: 'real-world',
            figure: {
              svg: figA2(),
              alt: q('Hai khung đặt cạnh nhau vẽ quạt và miếng kim loại đặt cách nhau đều kèm dấu hỏi.',
                'Two frames side by side showing a fan and a metal piece at equal distance with a question mark.')
            },
            prompt: q('Giả sử lớp con muốn biết gió mạnh có làm miếng kim loại nóng nguội mau hơn gió yếu không. Cách so nào công bằng nhất?',
              'Assume your class wants to test whether strong wind cools a hot metal piece faster than gentle wind. Which plan is fairest?'),
            options: [
              opt('Cô giáo làm nóng hai miếng khác cỡ; miếng lớn đặt sát quạt số mạnh, miếng nhỏ đặt xa quạt số yếu, mỗi số 3 lần', 'The teacher heats two different-sized pieces; the big one close to the high fan, the small one far from the low fan, 3 runs each',
                'Khác cỡ miếng kim loại và khác khoảng cách tới quạt thì sao biết nguội mau hơn là do gió mạnh?',
                'Unequal metal sizes and fan distances mix other factors with wind speed.'),
              opt('Học sinh tự đun miếng kim loại rồi cầm tay đặt trước quạt số mạnh và quạt số yếu, mỗi số 1 lần',
                'Students heat the metal themselves and hold it by hand by high and low fan, 1 time each',
                'Vừa không an toàn vì tự đun và chạm vật nóng, vừa chỉ đo 1 lần chưa đủ tin cậy.',
                'Self-heating and holding hot metal is unsafe, and 1 trial each is not reliable.'),
              opt('Cô giáo làm nóng cùng miếng kim loại; gió mạnh đo từ 60 °C xuống 40 °C, gió yếu đo từ 90 °C xuống 40 °C',
                'Teacher heats the same metal; high fan timed from 60 °C to 40 °C, low fan timed from 90 °C to 40 °C',
                'Hai lần bắt đầu ở nhiệt độ khác nhau tận 30 °C nên khoảng cần giảm nhiệt không hề giống nhau.',
                'Starting 30 °C hotter gives a bigger drop to cover, so the times cannot be compared fairly.'),
              opt('Cô làm nóng cùng một miếng, từ 80 °C xuống 40 °C, cùng khoảng cách, chỉ đổi số quạt, mỗi số 3 lần', 'The teacher heats one piece; 80 °C to 40 °C, same distance, only fan speed changes, 3 runs each',
                'Đảm bảo an toàn nhờ cô làm nóng và giữ nguyên miếng kim loại, mốc 80 tới 40 °C, khoảng cách, lặp 3 lần mỗi số.',
                'Safe with teacher heating, and matching piece, 80 to 40 °C range, distance, and 3 runs per speed is fair.', true)
            ],
            explain: q('Cô giáo làm nóng và trò đứng xa cho an toàn; dùng cùng một miếng kim loại, bấm giờ từ 80 °C xuống 40 °C ở cùng khoảng cách tới quạt, chỉ đổi số quạt và lặp 3 lần mỗi số.',
              'The teacher heats while students stay back; using the same metal piece from 80 °C to 40 °C at the same distance, changing only fan speed for 3 runs each, is fair and safe.')
          },
          {
            id: 'p8td-a3',
            type: 'open',
            kind: 'explain',
            figure: {
              svg: figA3(),
              alt: q('Hình xám trung tính gồm đĩa thắng xe máy có lỗ và dấu hỏi khi em nhỏ muốn thò tay vào lỗ đĩa sau khi xe vừa về.',
                'Neutral grey diagram showing a holed brake disc and a question mark as a young child wants to poke the holes.')
            },
            prompt: q('Ba vừa chạy xe về, em nhỏ thấy đĩa thắng sáng bóng đòi đưa ngón tay vô mấy cái lỗ. Con trả lời em thế nào?',
              'Dad just rode home, and a younger child sees the shiny brake disc and wants to poke fingers into the holes. What do you say?'),
            points: [
              q('Khuyên không chạm vì đĩa có thể đang rất nóng mà mắt thường không thấy',
                'Say not to touch because the disc can be very hot without looking hot'),
              q('Nhắc lỗ và khe gần bánh xe rất dễ làm kẹt ngón tay',
                'Warn that holes and gaps near the wheel can easily pinch fingers'),
              q('Gợi ý đợi xe tắt máy, nguội hẳn, có người lớn rồi đứng nhìn thôi',
                'Suggest waiting until the bike is off and cool, then just looking with an adult')
            ],
            model: q('Đừng chạm tay vô đĩa thắng em ơi, ba mới chạy về nên đĩa có thể đang rất nóng mà mình nhìn không thấy đâu. Lỗ và khe gần bánh xe cũng dễ kẹt ngón tay lắm. Đợi xe tắt máy nguội hẳn, có người lớn ở bên rồi mình đứng nhìn thôi nhé.',
              'Do not touch the brake disc—Dad just rode home so it can be very hot even if it looks normal. The holes and wheel gaps can pinch your fingers too. Let us wait until the bike is off and completely cool, then just look with an adult.'),
            explain: q('Lời khuyên tốt cần đủ ba ý: không chạm vì đĩa đang rất nóng mà nhìn không thấy, lỗ và khe gần bánh dễ kẹt ngón tay, và đợi xe tắt máy nguội hẳn có người lớn rồi đứng nhìn.',
              'A complete reply covers all three points: do not touch because it can look normal while very hot, holes/gaps can pinch fingers, and wait until off and cool to just look with an adult.')
          }
        ],
        mission: q('Nhờ người lớn rót nước ấm vừa tay vô 2 ly giống nhau, cùng lượng; 1 ly để trước quạt, 1 ly để chỗ không gió; sau 10 phút nhờ người lớn đo nhiệt độ hoặc áp tay ngoài ly coi ly nào mát hơn; làm 3 lần, kẻ bảng; viết 2 câu: gió đã làm gì với nhiệt của ly nước, và ly nước khác đĩa thắng ở chỗ nào. Để quạt xa nước, tay khô khi bấm quạt.',
          'Ask an adult to pour equal amounts of warm water into 2 identical cups; place 1 cup by a fan and 1 in still air; after 10 minutes have the adult measure temperature or feel the outside to see which is cooler; repeat 3 times in a table; write 2 sentences: what the wind did to the water’s heat, and how the cup differs from a brake disc. Keep the fan away from water and use dry hands.')
      },
      summary: {
        figure: {
          svg: figSummary(),
          alt: q('Tóm tắt trực quan: bánh xe gắn đĩa thắng có lỗ và má thắng nâu.',
            'Visual summary: motorbike wheel with holed brake disc and brown brake pads.')
        },
        keyPoints: [
          {
            svg: figChainClamp(),
            alt: q('Má thắng kẹp đĩa làm động năng chuyển thành năng lượng nhiệt.', 'Pads clamp disc, turning kinetic energy into heat.'),
            text: q('Khi thắng, động năng chuyển thành nhiệt làm đĩa thắng nóng lên.',
              'Braking turns kinetic energy into heat that warms the disc.')
          },
          {
            svg: figChainWind(),
            alt: q('Gió luồn qua mặt đĩa và các lỗ giúp lấy nhiệt và thoát nước.', 'Wind flows past disc and holes to cool and drain.'),
            text: q('Lỗ tăng diện tích chạm gió để đĩa nguội mau, thoát nước bụi.',
              'Holes add airflow area for faster cooling and water drainage.')
          },
          {
            svg: figRealNum(),
            alt: q('Hai số liệu thật từ nghiên cứu Indonesia và mô phỏng Hàn Quốc 2022.', 'Real figures from Indonesia test and 2022 Korea simulation.'),
            text: q('Mô phỏng 2022: đĩa có lỗ mát hơn đĩa đặc khoảng 6,6 °C.',
              '2022 simulation: holed, slotted disc ran about 6.6 °C cooler.')
          },
          {
            svg: figHook(),
            alt: q('Đĩa thắng gắn chặt vô bánh trước xe máy, không chạm khi còn nóng.', 'Brake disc bolted to front wheel, never touch when hot.'),
            text: q('Đĩa sau khi chạy rất nóng: không chạm, không thò tay vô bánh.',
              'A recently used disc is very hot: never touch near the wheel.')
          }
        ],
        links: [
          {
            lesson: 'p8-heat-transfer',
            note: q('Ôn lại ba cách truyền nhiệt: dẫn nhiệt, đối lưu và bức xạ nhiệt trong đời sống.',
              'Review the three ways heat travels: conduction, convection, and thermal radiation.')
          },
          {
            lesson: 'p8-thermal-energy',
            note: q('Ôn lại năng lượng nhiệt, nội năng và cách cọ xát làm vật nóng lên.',
              'Review thermal energy, internal energy, and how friction warms objects.')
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'p8td-r1',
            front: q('Vì sao đĩa thắng xe máy nóng lên sau khi bóp thắng dừng xe?', 'Why does a motorbike brake disc heat up after braking?'),
            back: q('Khi hai má thắng kẹp vào đĩa đang quay, ma sát chuyển phần lớn động năng của xe thành năng lượng nhiệt ở đĩa.',
              'When brake pads clamp the spinning disc, friction turns most of the bike’s kinetic energy into thermal energy in the disc.')
          },
          {
            id: 'p8td-r2',
            front: q('Những lỗ nhỏ trên đĩa thắng xe máy có hai công dụng chính nào?', 'What are the two main jobs of the small holes in a brake disc?'),
            back: q('Tăng diện tích kim loại tiếp xúc không khí để gió lấy nhiệt đi mau hơn, và tạo chỗ cho nước mưa, bụi thoát ra.',
              'Add metal surface area so moving air removes heat faster, and give rainwater and dust a way to escape.')
          },
          {
            id: 'p8td-r3',
            front: q('Số liệu thử nghiệm Indonesia và mô phỏng Hàn Quốc (2022) cho thấy điều gì?', 'What did the Indonesian test and 2022 Korean simulation find?'),
            back: q('Thử nghiệm Indonesia: đĩa 16 lỗ 53,8 °C so với 56 lỗ 43,4 °C (khác kiểu dáng). Mô phỏng 2022: đĩa có lỗ và khe mát hơn đĩa đặc khoảng 6,6 °C.',
              'Indonesia test: 16-hole 53.8 °C vs 56-hole 43.4 °C (different designs). 2022 simulation: holed/slotted disc ~6.6 °C cooler than solid.')
          },
          {
            id: 'p8td-r4',
            front: q('Vì sao không nên đục quá nhiều lỗ trên đĩa thắng?', 'Why shouldn’t a brake disc have too many holes?'),
            back: q('Đục quá nhiều làm đĩa mất nhiều kim loại nên yếu và dễ nứt, đồng thời má thắng còn ít bề mặt để ép vô.',
              'Too many holes remove too much metal, weakening the disc so it cracks easily and leaving less surface for pads to press.')
          },
          {
            id: 'p8td-r5',
            front: q('Cần nhớ nguyên tắc an toàn nào quanh đĩa thắng xe vừa chạy xong?', 'What safety rule applies around a brake disc right after a ride?'),
            back: q('Không chạm, không thò tay vô bánh xe vì đĩa có thể rất nóng. Nếu bị bỏng: xả nước mát 20 phút và gọi người lớn.',
              'Never touch or put fingers near the wheel since the disc can be very hot. If burned: run cool water for 20 minutes and call an adult.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
