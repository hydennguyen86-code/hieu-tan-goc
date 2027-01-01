/* Lesson b8-pond-skater (v1): The pond skater: how does it stand on a pond with dry feet?
 * Extension of Grade 8 Natural Science — Habitat and Ecosystems.
 * Sources checked on 2026-12-31:
 *   - Gao & Jiang (2004), Nature — water dimple exceeds 4.38 mm before breaking; one leg supports ~15x body weight; tiny hairs trap air [trích]:
 *     https://www.nature.com/articles/432036a
 *   - Hu & Bush (2010), Journal of Fluid Mechanics — surfactant/detergent causes sinking mainly as leg hairs get wetted [trích]:
 *     https://thales.mit.edu/bush/wp-content/uploads/2012/04/striders-JFM.pdf
 *   - Black et al. (2021), Environmental Toxicology and Chemistry — oil slicks and detergents impair water strider movement [trích]:
 *     https://doi.org/10.1002/etc.4976
 *   - Safety: American Red Cross Whale Tales Lesson 8 (reach or throw, don't go; call an adult):
 *     https://www.redcross.org/content/dam/redcross/training-services/whale-tales/pdfs/Lesson_8_FINAL.pdf
 *   - Videos (verified 2027-01-01): Đăng Quang TV (https://www.youtube.com/watch?v=mCJ8zKvGkO0),
 *     Deep Look (https://www.youtube.com/watch?v=E2unnSK7WTE).
 * All assumed scenario numbers (20 skaters, 6+6 stretches, 3 days, 80 skaters, 35%, 12 arriving, 4 ponds, 10+10 leaves) are marked giả sử / assumed.
 * All SVGs, questions and interactive cases were written from scratch for this lesson. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  var D = KL.widgets && KL.widgets['b8-pond-skater/lab'] && KL.widgets['b8-pond-skater/lab'].model.draw;
  var INK = '#0f172a', LINE = '#334155', GREY = '#64748b',
    GREEN = '#15803d', BLUE = '#1d4ed8', RED = '#dc2626', AMBER = '#b45309';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (con|chân|cm|mm|ngày|tuần|giọt|lá|khúc|câu|lần|tháng|%)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (skaters|legs|cm|mm|days|weeks|drops|leaves|stretches|sentences|times|months|%)(?![a-z²³])/g, '$1\u00a0$2');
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
    var s = D.rect(0, 0, 400, 256, '#f0f9ff', null, 0, 16);
    s += D.pondWater(136, 120, [144, 244]);
    s += D.pondSkater(194, 124, { scale: 1.0 });
    s += D.circle(82, 184, 9, '#64748b', '#334155', 1.6);
    s += KL.svg.arrow(82, 146, 82, 170, GREY, 2.4);
    s += lab(326, 86, '?', '?', { size: 36, weight: 800, fill: RED });
    s += lab(200, 224, 'Sỏi chìm, sao gọng vó đứng?', 'Pebble sinks, skater stands?', { size: 22, weight: 700, fill: BLUE });
    return wrap(400, 256, s);
  }

  function figChainBody() {
    var s = D.rect(0, 0, 400, 256, '#f0f9ff', null, 0, 16);
    s += D.pondWater(146, 110, [144, 248]);
    s += D.pondSkater(200, 134, { scale: 1.05 });
    s += lab(200, 38, '6 chân: 2 ngắn, 4 dài rộng', '6 legs: 2 short, 4 wide', { size: 22, weight: 700, fill: INK });
    s += lab(200, 224, 'Thân luôn nằm trên mặt nước', 'Body stays above the water', { size: 22, weight: 700, fill: BLUE });
    return wrap(400, 256, s);
  }

  function figChainHairs() {
    var s = D.rect(0, 0, 400, 256, '#f8fafc', null, 0, 16);
    s += D.legHairs(200, 122);
    s += lab(200, 38, 'Lông nhỏ có sáp giữ khí', 'Tiny waxy hairs trap air', { size: 22, weight: 700, fill: INK });
    s += lab(200, 224, 'Nước không thấm ướt chân', 'Water cannot wet the feet', { size: 22, weight: 700, fill: GREEN });
    return wrap(400, 256, s);
  }

  function figChainRow() {
    var s = D.rect(0, 0, 400, 256, '#f0f9ff', null, 0, 16);
    s += D.pondWater(146, 110, [134, 238]);
    s += D.pondSkater(186, 134, { scale: 1.0 });
    s += KL.svg.arrow(238, 108, 304, 108, BLUE, 3.2);
    s += lab(200, 38, 'Mặt nước lõm, không thủng', 'Surface dips, unbroken', { size: 22, weight: 700, fill: INK });
    s += lab(200, 224, 'Đạp chân giữa lướt như chèo', 'Middle legs row to glide', { size: 22, weight: 700, fill: BLUE });
    return wrap(400, 256, s);
  }

  function figRealNum() {
    var s = D.rect(0, 0, 400, 208, '#f8fafc', null, 0, 16);
    s += lab(200, 34, 'Số liệu từ nghiên cứu thật', 'Real study measurements', { size: 22, weight: 800, fill: INK });
    s += D.rect(12, 62, 376, 58, '#dcfce7', '#16a34a', 2.2, 12);
    s += lab(200, 86, 'Lõm hơn 4 mm mới thủng', 'Dips > 4 mm before break', { size: 22, weight: 700, fill: GREEN });
    s += D.rect(12, 132, 376, 58, '#dbeafe', '#2563eb', 2.2, 12);
    s += lab(200, 154, '1 chân đỡ ~15 lần cân nặng', '1 leg holds ~15x weight', { size: 22, weight: 700, fill: BLUE });
    return wrap(400, 208, s);
  }

  function figC1() {
    var s = D.rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16);
    s += D.rect(16, 46, 156, 132, '#f0f9ff', LINE, 1.8, 10);
    s += D.rect(18, 122, 152, 54, '#bae6fd', null, 0, 4);
    s += D.pondSkater(94, 112, { scale: 0.72 });
    s += D.rect(228, 46, 156, 132, '#fef2f2', LINE, 1.8, 10);
    s += D.rect(230, 122, 152, 54, '#cbd5e1', null, 0, 4);
    s += D.pondSkater(306, 136, { scale: 0.68 });
    s += lab(200, 122, '?', '?', { size: 32, weight: 800, fill: RED });
    s += lab(200, 222, 'Có nước rửa chén: sao chìm?', 'Soap in pond: why sink?', { size: 22, weight: 700, fill: BLUE });
    return wrap(400, 256, s);
  }

  function figC2() {
    var s = D.rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16);
    s += D.rect(16, 46, 156, 132, '#f0f9ff', LINE, 1.8, 10);
    s += D.path('M28,124 H160', '#0284c7', 3);
    s += D.pondSkater(94, 114, { scale: 0.68 });
    s += D.rect(228, 46, 156, 132, '#f0f9ff', LINE, 1.8, 10);
    s += D.path('M240,124 Q264,114 288,124 Q312,134 336,124 Q354,116 372,124', '#0284c7', 3);
    s += KL.svg.arrow(266, 94, 344, 94, BLUE, 2.8);
    s += lab(200, 122, '?', '?', { size: 32, weight: 800, fill: RED });
    s += lab(200, 222, 'So khúc lặng, chảy sao chắc?', 'How to compare both fairly?', { size: 22, weight: 700, fill: BLUE });
    return wrap(400, 256, s);
  }

  function figP1() {
    var s = D.rect(0, 0, 400, 256, '#f8fafc', null, 0, 16);
    s += D.rect(14, 72, 74, 72, '#dcfce7', '#15803d', 1.8, 10);
    s += lab(51, 114, 'Lá', 'Leaf', { size: 22, weight: 700, fill: GREEN });
    s += KL.svg.arrow(90, 108, 108, 108, LINE, 2.4);
    s += D.rect(112, 72, 74, 72, '#fef9c3', '#a16207', 1.8, 10);
    s += lab(149, 114, 'Sâu', 'Worm', { size: 22, weight: 700, fill: AMBER });
    s += KL.svg.arrow(188, 108, 206, 108, LINE, 2.4);
    s += D.rect(210, 72, 78, 72, '#dbeafe', '#1d4ed8', 2.2, 10);
    s += lab(249, 114, '?', '?', { size: 30, weight: 800, fill: RED });
    s += KL.svg.arrow(290, 108, 308, 108, LINE, 2.4);
    s += D.rect(312, 72, 74, 72, '#ffedd5', '#c2410c', 1.8, 10);
    s += lab(349, 114, 'Cá', 'Fish', { size: 22, weight: 700, fill: '#c2410c' });
    s += lab(200, 212, 'Gọng vó thuộc bậc nào?', 'What role is the skater?', { size: 22, weight: 700, fill: BLUE });
    return wrap(400, 256, s);
  }

  function figP2() {
    var s = D.rect(0, 0, 400, 256, '#f0f9ff', null, 0, 16);
    s += D.pondWater(140, 116, [130, 232]);
    s += D.pondSkater(182, 128, { scale: 0.95 });
    s += D.fish(296, 178, 0.95);
    s += lab(326, 84, '?', '?', { size: 36, weight: 800, fill: RED });
    s += lab(200, 226, 'Thở bằng mang như cá?', 'Breathes with gills?', { size: 22, weight: 700, fill: BLUE });
    return wrap(400, 256, s);
  }

  function figP3() {
    var s = D.rect(0, 0, 400, 256, '#f0f9ff', null, 0, 16);
    s += D.pondWater(144, 112);
    for (var x = 28; x <= 372; x += 24) {
      s += D.duckweed(x, 144 + ((x / 24) % 2) * 5, 10);
    }
    s += D.pondSkater(188, 126, { scale: 0.85 });
    s += lab(324, 86, '?', '?', { size: 36, weight: 800, fill: RED });
    s += lab(200, 226, 'Bèo phủ kín ao: số con sao?', 'Duckweed covers pond?', { size: 22, weight: 700, fill: BLUE });
    return wrap(400, 256, s);
  }

  function figP4() {
    var s = D.rect(0, 0, 400, 256, '#f8fafc', null, 0, 16);
    s += D.rect(12, 40, 376, 144, '#f0f9ff', LINE, 1.8, 12);
    s += D.pondSkater(74, 116, { scale: 0.65 });
    s += lab(246, 82, '80 con -> còn 35%', '80 -> 35% remain', { size: 22, weight: 700, fill: INK });
    s += lab(246, 146, 'Thêm 12 -> ? con', 'Plus 12 -> ? total', { size: 22, weight: 800, fill: RED });
    s += lab(200, 222, 'Tính số gọng vó lúc này', 'Find the new skater count', { size: 22, weight: 700, fill: BLUE });
    return wrap(400, 256, s);
  }

  function figP5() {
    var s = D.rect(0, 0, 400, 224, '#f8fafc', null, 0, 16);
    s += lab(200, 34, 'Sắp xếp 5 chặng bữa ăn', 'Order the 5 meal stages', { size: 22, weight: 700, fill: INK });
    for (var i = 0; i < 5; i++) {
      var x = 18 + i * 74;
      s += D.rect(x, 68, 62, 68, '#ffffff', '#94a3b8', 2, 10);
      s += lab(x + 31, 112, String(i + 1), String(i + 1), { size: 26, weight: 800, fill: LINE });
      if (i < 4) s += KL.svg.arrow(x + 63, 102, x + 73, 102, GREY, 2.5);
    }
    s += lab(200, 184, 'Từ ruồi rớt tới ăn xong', 'From fly drop to meal end', { size: 22, weight: 700, fill: GREY });
    return wrap(400, 224, s);
  }

  function figP6() {
    var rows = [
      ['A', 2, 10],
      ['B', 40, 90],
      ['C', 5, 70],
      ['D', 25, 45]
    ];
    var s = D.rect(0, 0, 400, 296, '#f8fafc', null, 0, 16);
    s += lab(62, 26, 'Ao', 'Pond', { size: 22, weight: 800, fill: INK });
    s += lab(186, 26, 'Chảy cm/s', 'Flow cm/s', { size: 22, weight: 800, fill: INK });
    s += lab(322, 26, 'Trống %', 'Open %', { size: 22, weight: 800, fill: INK });
    s += D.path('M16,64 H384', '#94a3b8', 2);
    rows.forEach(function (r, idx) {
      var y = 74 + idx * 52;
      s += '<rect class="trow" data-pond="' + r[0] + '" data-flow="' + r[1] + '" data-open="' + r[2] + '" x="16" y="' + y + '" width="368" height="44" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.6"/>';
      s += lab(62, y + 30, r[0], r[0], { size: 22, weight: 800, fill: INK });
      s += lab(186, y + 30, String(r[1]), String(r[1]), { size: 22, weight: 700, fill: LINE });
      s += lab(322, y + 30, String(r[2]), String(r[2]), { size: 22, weight: 700, fill: LINE });
    });
    return wrap(400, 296, s);
  }

  function figA1() {
    var s = D.rect(0, 0, 400, 268, '#f1f5f9', null, 0, 16);
    s += lab(100, 30, 'Ao trái', 'Left pond', { size: 22, weight: 700, fill: GREEN });
    s += lab(300, 30, 'Ao phải?', 'Right pond?', { size: 22, weight: 700, fill: RED });
    s += D.rect(16, 68, 164, 118, '#f0f9ff', '#94a3b8', 2.2, 10);
    s += D.rect(220, 68, 164, 118, '#f0f9ff', '#94a3b8', 2.2, 10);
    s += D.path('M24,136 H172', '#0284c7', 2.5);
    s += D.pondSkater(98, 126, { scale: 0.72 });
    s += D.path('M228,136 Q248,124 268,136 Q288,148 308,136 Q328,124 348,136 Q362,144 376,136', '#0284c7', 2.5);
    s += D.circle(302, 112, 14, '#cbd5e1', '#475569', 2);
    s += lab(200, 228, 'Gắn máy quạt: kiểm ra sao?', 'Aerator added: how to test?', { size: 22, weight: 700, fill: INK });
    return wrap(400, 268, s);
  }

  function figA2() {
    var s = D.rect(0, 0, 400, 256, '#f8fafc', null, 0, 16);
    s += D.rect(16, 46, 156, 132, '#ecfdf5', LINE, 1.8, 10);
    s += D.path('M36,138 L152,96', '#15803d', 5);
    s += D.circle(94, 108, 7, '#0284c7', null, 0);
    s += D.rect(228, 46, 156, 132, '#ecfdf5', LINE, 1.8, 10);
    s += D.path('M248,138 L364,96', '#16a34a', 5);
    s += D.circle(306, 108, 7, '#0284c7', null, 0);
    s += lab(200, 122, '?', '?', { size: 32, weight: 800, fill: RED });
    s += lab(200, 222, 'So hai loại lá sao cho đều?', 'How to test both leaves?', { size: 22, weight: 700, fill: BLUE });
    return wrap(400, 256, s);
  }

  function figA3() {
    /* Neutral greyscale / slate diagram — no bright cue colors, no person near water */
    var s = D.rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16);
    s += D.rect(24, 48, 352, 134, '#e2e8f0', '#64748b', 2, 12);
    s += D.rect(72, 82, 42, 68, '#ffffff', '#475569', 2, 6);
    s += D.rect(84, 70, 18, 12, '#94a3b8', '#475569', 1.6, 3);
    s += D.pondSkater(282, 126, { scale: 0.78, pale: true });
    s += lab(200, 122, '?', '?', { size: 36, weight: 800, fill: '#334155' });
    s += lab(200, 222, 'Em đòi đổ chai xuống ao?', 'Pour soap into the pond?', { size: 22, weight: 700, fill: '#0f172a' });
    return wrap(400, 256, s);
  }

  function figSummary() {
    var s = D.rect(0, 0, 400, 256, '#f0f9ff', null, 0, 16);
    s += D.pondWater(146, 110, [144, 248]);
    s += D.pondSkater(200, 134, { scale: 1.05 });
    s += lab(200, 38, 'Chân khô, nhẹ, dang rộng', 'Dry, light, wide-spread legs', { size: 22, weight: 700, fill: INK });
    s += lab(200, 224, 'Đứng và lướt trên mặt ao', 'Stands and glides on water', { size: 22, weight: 700, fill: GREEN });
    return wrap(400, 256, s);
  }

  /* ---------- Lesson object ---------- */
  KL.registerLesson({
    id: 'b8-pond-skater',
    version: 1,
    subject: 'biology',
    grade: 8,
    title: q('Con gọng vó: đứng trên mặt ao sao chân không ướt?', 'The pond skater: how does it stand on a pond with dry feet?'),
    summary: q('Mở rộng bài Môi trường sống và Hệ sinh thái: vì sao con gọng vó đứng và lướt trên mặt ao mà chân vẫn khô.',
      'Extension of Habitat and Ecosystems: how a pond skater stands and glides on pond water with dry feet.'),
    terms: [
      q('môi trường sống', 'habitat'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('quần thể', 'population'),
      q('quần xã', 'community'),
      q('hệ sinh thái', 'ecosystem'),
      q('chuỗi thức ăn', 'food chain'),
      q('sinh vật tiêu thụ', 'consumer'),
      q('con mồi', 'prey'),
      q('thích nghi', 'adaptation'),
      q('ô nhiễm', 'pollution')
    ],
    videos: [
      {
        kind: 'video',
        lang: 'vi',
        source: 'Đăng Quang TV',
        verified: '2027-01-01',
        title: q('Vì sao nhện nước không bị chìm?', 'Why do pond skaters not sink? (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=mCJ8zKvGkO0'
      },
      {
        kind: 'video',
        lang: 'en',
        source: 'Deep Look',
        verified: '2027-01-01',
        title: q('Gọng vó đi trên mặt nước ra sao (tiếng Anh)', 'How water striders walk on water'),
        url: 'https://www.youtube.com/watch?v=E2unnSK7WTE'
      }
    ],
    steps: {
      hook: {
        scenario: q('Chiều chiều con theo ông nội ra ao sau nhà cho cá ăn. Mấy con côn trùng chân dài ngoằng đứng ngay trên mặt nước, lâu lâu lướt cái vèo. Viên sỏi nhỏ thả xuống thì chìm, còn nó đứng hoài không chìm. Ông nói: con gọng vó đó!',
          'In the afternoon you follow grandpa to feed fish at the back pond. Long-legged insects stand right on the water and zip across. A tiny pebble sinks, yet they stay up. Grandpa smiles: those are pond skaters!'),
        figure: {
          svg: figHook(),
          alt: q('Mặt ao xanh có một viên sỏi chìm xuống và một con gọng vó đứng trên mặt nước kèm dấu hỏi.',
            'Blue pond with a tiny pebble sinking and a pond skater standing on the surface with a question mark.')
        },
        prompt: q('Theo con, vì sao con gọng vó đứng trên mặt ao mà chân không bị ướt hay chìm?',
          'Why do you think a pond skater stands on the pond without getting wet feet or sinking?'),
        options: [
          { text: q('Lông nhỏ có sáp ở chân giữ khí, mặt nước chỉ lõm nhẹ', 'Waxy leg hairs trap air and the surface only dips') },
          { text: q('Thân nó chìm một phần trong nước nên nổi giống như một chiếc ghe nhỏ', 'Its body sits partly underwater and floats like a tiny wooden boat') },
          { text: q('Nó là một loài nhện giăng tơ trong suốt ngay sát mặt nước để đứng lên', 'It is a spider that spins invisible silk right on top of the water') }
        ],
        answer: 0,
        reveal: q('Gọng vó là côn trùng 6 chân rất nhẹ. Chân nó phủ hàng ngàn sợi lông nhỏ có sáp giữ không khí, nên nước không thấm ướt và mặt nước chỉ lõm nhẹ dưới chân.',
          'Pond skaters are very light 6-legged insects. Tiny waxy leg hairs trap air so water cannot wet them, and the surface only dips slightly.')
      },
      explore: {
        intro: q('Trước khi đọc giải thích, con thử hai trò đoán trước với tình huống giả sử trên mặt ao. Hãy đoán trước khi xem kết quả.',
          'Before reading the explanation, try two predict-first games with assumed pond cases. Predict before checking each result.'),
        widget: 'b8-pond-skater/lab',
        tasks: [
          {
            id: 'b8gv-t1', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò "Ao này nhiều hay ít gọng vó?".',
              'Guess right on the first try in 4 cases of "More or fewer pond skaters?".')
          },
          {
            id: 'b8gv-t2', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò "Dấu này nói gì?".',
              'Guess right on the first try in 4 cases of "What does this clue say?".')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'text',
            text: q('Gọng vó là côn trùng có sáu chân, sống ngay phía trên mặt ao. Hai chân trước ngắn để ôm giữ con mồi, còn bốn chân sau dài mảnh dang rộng ra bốn phía.',
              'Pond skaters are six-legged insects living right atop pond water. Two short front legs hold prey, while four long slim rear legs spread wide.')
          },
          {
            type: 'chain',
            items: [
              {
                svg: figChainBody(),
                alt: q('Con gọng vó thân nâu sẫm nằm trên mặt nước xanh với hai chân trước ngắn và bốn chân sau dài.',
                  'Dark-brown pond skater above blue water with two short front legs and four long rear legs.'),
                text: q('Gọng vó rất nhẹ, bốn chân sau dang rộng nên cân nặng chia đều ra nhiều điểm.',
                  'A pond skater is very light, and four wide legs spread its weight across the water.')
              },
              {
                svg: figChainHairs(),
                alt: q('Đoạn chân gọng vó phóng to có nhiều nét lông nâu ngắn và chấm trắng chỉ không khí ở giữa.',
                  'Close-up of a leg segment with short brown hairs and white air dots trapped between them.'),
                text: q('Chân phủ hàng ngàn sợi lông rất nhỏ có chất sáp, giữ không khí nên nước không thấm ướt.',
                  'Thousands of tiny waxy leg hairs trap air so pond water cannot wet its feet.')
              },
              {
                svg: figChainRow(),
                alt: q('Mặt nước xanh dương lõm nhẹ dưới chân con gọng vó đang lướt về phía trước theo mũi tên.',
                  'Blue water surface dipping slightly under a pond skater gliding forward along an arrow.'),
                text: q('Mặt nước giống lớp màng mỏng hơi căng; nó đạp cặp chân giữa để lướt như chèo ghe.',
                  'Water acts like a slightly stretched thin film; middle legs row backward so it glides.')
              }
            ]
          },
          {
            type: 'figure',
            svg: figRealNum(),
            alt: q('Hai số liệu thật (2004): mặt nước lõm sâu hơn 4 mm mới thủng; một chân đỡ khoảng 15 lần cân nặng cả con.',
              'Two real study figures (2004): water dips over 4 mm before breaking; one leg supports about 15 times body weight.')
          },
          {
            type: 'text',
            text: q('Nhóm nghiên cứu ở Trung Quốc (2004): mặt nước lõm sâu hơn 4 mm thì một chân mới chọc thủng; một chân đỡ được khoảng 15 lần cân nặng cả con.', 'A Chinese team (2004): the surface must dip deeper than 4 mm before one leg breaks through; one leg can support about 15 times the whole body weight.')
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 1: Gọng vó nổi giống chiếc ghe', 'Myth 1: It floats like a boat'),
            text: q('Không phải. Thân nó không chìm một phần trong nước mà nằm hẳn phía trên, chỉ mặt nước lõm nhẹ dưới đầu chân.',
              'No. Its body does not sit partly underwater; it stays completely above while water dips under its feet.')
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 2: Gọng vó là một loài nhện', 'Myth 2: A pond skater is a spider'),
            text: q('Không phải. Nhện có 8 chân, còn gọng vó có 6 chân nên thuộc nhóm côn trùng.',
              'No. Spiders have 8 legs, while pond skaters have 6 legs and belong to the insect group.')
          },
          {
            type: 'callout',
            kind: 'warning',
            title: q('Giữ an toàn khi xem ao nước', 'Stay safe near ponds'),
            text: q('Coi gọng vó phải có người lớn đi cùng, đứng xa mép nước. Có ai rớt xuống ao: la to gọi người lớn, đưa cây hoặc ném phao, đừng nhảy xuống.',
              'Watch pond skaters with an adult and stay back from the edge. If someone falls in: shout for an adult, reach a pole or throw a float, never jump in.')
          },
          {
            type: 'check',
            question: {
              id: 'b8gv-c1',
              type: 'mcq',
              kind: 'explain',
              figure: {
                svg: figC1(),
                alt: q('Hai khung ao: bên trái nước sạch có gọng vó đứng trên mặt nước, bên phải nước có chất rửa làm gọng vó chìm dần kèm dấu hỏi.',
                  'Two ponds: left clean water with skater standing on top, right soapy water where skater sinks, with a question mark.')
              },
              prompt: q('Giả sử ao trái nước sạch, gọng vó lướt bình thường; ao phải vừa bị xả nhiều nước rửa chén, mấy con ở đó ướt chân rồi chìm dần. Vì sao?',
                'Assume the left pond is clean and skaters glide normally; dish soap was dumped into the right pond, wetting their feet so they sink. Why?'),
              options: [
                opt('Nước có chất rửa thấm được vô giữa các sợi lông, đẩy lớp không khí ra nên chân ướt',
                  'Soapy water seeps between the tiny leg hairs, pushing trapped air out so feet get wet',
                  'Chất rửa giúp nước thấm lọt qua lớp lông sáp và đẩy không khí ra ngoài, làm chân mất khả năng giữ khô.',
                  'Detergent lets water soak past the waxy hairs and displace trapped air, so the feet lose dryness.', true),
                opt('Nước rửa chén đặc và nhớt nên dính vô chân, làm chân nặng thêm rồi kéo cả con chìm', 'Dish soap is thick and sticky, so it clings to the feet and its weight drags the skater down',
                  'Chân bị ướt trước rồi mới chìm: lớp lông giữ khí ở chân đã gặp chuyện gì?', 'The feet got wet first and then it sank: what happened to the air-trapping hairs?'),
                opt('Nước rửa chén làm nước ao loãng đi nên mặt ao không đỡ nổi bất cứ vật gì nữa', 'Dish soap thins the pond water, so the surface can no longer hold up anything at all',
                  'Lá khô trên ao phải có chìm theo không? Vậy khác nhau ở chỗ nào?', 'Would dry leaves on the right pond sink too? So what is different?'),
                opt('Gọng vó uống phải nước rửa chén nên bụng no đầy nước và thân nặng gấp nhiều lần',
                  'The pond skaters drink the soapy water, filling up until their bodies weigh much more',
                  'Chân ướt trước hay bụng no trước? Con đọc lại đề xem.', 'Which came first, wet feet or a full belly? Read the question again.')
              ],
              explain: q('Nước có chất rửa thấm được vô giữa hàng ngàn sợi lông nhỏ trên chân gọng vó, đẩy lớp không khí ra ngoài nên chân bị ướt và không còn đứng trên mặt nước.',
                'Detergent lets water soak between the tiny leg hairs and push out the trapped air, so the feet get wet and can no longer stay atop the water.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'b8gv-c2',
              type: 'mcq',
              kind: 'real-world',
              figure: {
                svg: figC2(),
                alt: q('Hai khung đặt cạnh nhau: bên trái khúc rạch nước lặng có gọng vó, bên phải khúc nước chảy có mũi tên dòng chảy kèm dấu hỏi.',
                  'Two frames side by side: calm creek stretch with skater on left, flowing stretch with current arrow on right, and a question mark.')
              },
              prompt: q('Giả sử một nhóm khảo sát người lớn muốn biết gọng vó ở khúc rạch nước lặng hay khúc nước chảy nhiều hơn. Cách đếm nào chắc nhất?', 'Suppose an adult survey team wants to know whether pond skaters are more common in calm or flowing creek stretches. Which count is most reliable?'),
              options: [
                opt('Đếm ở 6 khúc nước lặng vào buổi sáng sớm và đếm ở 6 khúc nước chảy vào buổi tối',
                  'Count 6 calm stretches early in the morning and count 6 flowing stretches in the evening',
                  'Hai nhóm khúc rạch đếm ở hai buổi khác nhau thì làm sao chắc chênh lệch là do nước chảy?',
                  'Counting the two stretch types at different times of day mixes time with water flow.'),
                opt('Người lớn đếm 6 khúc lặng, 6 khúc chảy cùng cỡ, cùng con rạch, cùng giờ, 3 ngày', 'Adults count 6 calm and 6 flowing stretches of equal size on one creek, same hour, for 3 days',
                  'Cùng con rạch, cùng cỡ khúc, cùng giờ và lặp 3 ngày thì chênh lệch mới đáng tin là do nước lặng hay chảy.', 'Same creek, equal stretches, same hour and 3 days make the difference more likely due to calm or flowing water.', true),
                opt('Chỉ chọn 1 khúc nước lặng và 1 khúc nước chảy rồi đứng đếm đúng một lần cho nhanh',
                  'Pick just 1 calm stretch and 1 flowing stretch and count them once to finish quickly',
                  'Đếm đúng 1 lần ở 1 khúc thì có chắc không phải do tình cờ không?', 'Could a count made just 1 time at 1 stretch be down to chance?'),
                opt('Chỉ chọn 12 khúc nước lặng trên rạch rồi đếm kỹ vì nước lặng dễ nhìn thấy gọng vó hơn',
                  'Pick only 12 calm stretches on the creek because skaters are easier to spot in calm water',
                  'Không đếm khúc nước chảy nào thì sao so sánh được giữa nước lặng với nước chảy?',
                  'Without counting any flowing stretches, how can you compare calm water with flowing water?')
              ],
              explain: q('Nhóm người lớn chọn 6 khúc lặng và 6 khúc chảy rộng bằng nhau trên cùng con rạch, rồi đếm cùng giờ trong 3 ngày để so công bằng.', 'The adult team picks 6 calm and 6 flowing stretches of equal size on one creek, then counts at the same hour for 3 days to compare fairly.')
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8gv-p1',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figP1(),
              alt: q('Sơ đồ chuỗi thức ăn bốn ô nối bằng mũi tên: Lá, Sâu, ô dấu hỏi cho gọng vó, Cá.',
                'Four-box food chain linked by arrows: Leaf, Worm, question-mark box for pond skater, Fish.')
            },
            prompt: q('Giả sử ở một cái ao có chuỗi thức ăn: lá cây → sâu ăn lá rớt xuống nước → gọng vó → cá. Trong chuỗi đó, gọng vó là gì?',
              'Assume a pond food chain runs: tree leaves → leaf-eating caterpillar falling into water → pond skater → fish. What is the pond skater here?'),
            options: [
              opt('Sinh vật sản xuất tự tổng hợp thức ăn cho cả chuỗi',
                'A producer that makes its own food for the whole chain',
                'Gọng vó có tự làm ra thức ăn từ ánh sáng như lá cây không?', 'Does a pond skater make its own food from light like a leaf?'),
              opt('Sinh vật tiêu thụ bậc 1 vì nó nhỏ hơn cá', 'A primary consumer (level 1) because it is smaller than the fish',
                'Xếp bậc theo cỡ to nhỏ hay theo con nào ăn con nào?', 'Are levels set by body size or by who eats whom?'),
              opt('Sinh vật tiêu thụ bậc 2 vì nó ăn con sâu ăn lá', 'A secondary consumer (level 2), as it eats caterpillars',
                'Lá là sinh vật sản xuất, sâu là tiêu thụ bậc một, nên gọng vó ăn sâu là sinh vật tiêu thụ bậc 2.',
                'Leaves are producers and caterpillars are primary consumers, making the skater a level 2 consumer.', true),
              opt('Sinh vật phân giải chuyển xác hữu cơ thành chất khoáng',
                'A decomposer breaking dead matter down into minerals',
                'Gọng vó ăn mồi hay làm mục xác lá và xác con vật?', 'Does a pond skater eat prey, or rot dead leaves and animals?')
            ],
            explain: q('Trong chuỗi lá cây → sâu ăn lá → gọng vó → cá, sâu là sinh vật tiêu thụ bậc một ăn lá, nên gọng vó ăn sâu là sinh vật tiêu thụ bậc 2.',
              'In leaves → caterpillar → pond skater → fish, the caterpillar is a primary consumer, so the pond skater eating it is a level 2 consumer.')
          },
          {
            id: 'b8gv-p2',
            type: 'mcq',
            kind: 'find-error',
            figure: {
              svg: figP2(),
              alt: q('Con gọng vó đứng hẳn trên mặt nước xanh trong khi con cá bơi dưới nước kèm dấu hỏi.',
                'A pond skater standing above the blue water surface while a fish swims below, with a question mark.')
            },
            prompt: q('Giả sử bạn Phúc nói: "Gọng vó sống ở ao nên chắc nó lấy oxygen trong nước bằng mang giống như cá." Phúc sai ở đâu?',
              'Assume Phuc says: "Pond skaters live at a pond, so they must take oxygen from water using gills like fish." Where is Phuc wrong?'),
            options: [
              opt('Sai vì gọng vó là côn trùng nên không cần lấy khí oxygen để duy trì sự sống',
                'Wrong because pond skaters are insects and do not need oxygen to stay alive',
                'Côn trùng có cần thở không? Con thử nghĩ tới con kiến bị nhốt kín.', 'Do insects need to breathe? Think of an ant sealed in a jar.'),
              opt('Sai vì nó thở như cá nhưng dùng lông chân để lọc oxygen trong nước chứ không có mang', 'Wrong because it does take oxygen from water, but with its leg hairs rather than gills',
                'Lớp lông ở chân giữ nước hay giữ không khí?', 'Do the leg hairs hold water or air?'),
              opt('Sai vì nó chỉ lấy oxygen bằng cách uống nước ao vào bụng giống như con cá',
                'Wrong because it only gets oxygen by swallowing pond water into its stomach',
                'Thân gọng vó nằm trong nước hay phía trên mặt nước?', 'Is the body of a pond skater in the water or above it?'),
              opt('Sai vì cả thân nó nằm hẳn phía trên mặt nước nên nó lấy oxygen từ không khí',
                'Wrong because its body stays above the water surface, so it takes oxygen from air',
                'Gọng vó không lặn sống trong nước như cá; thân nó ở trong không khí nên lấy oxygen từ không khí.',
                'A pond skater lives atop the water rather than submerged, so it breathes oxygen from the air.', true)
            ],
            explain: q('Khác với cá bơi trong nước, cả thân con gọng vó nằm phía trên mặt ao nên nó lấy oxygen trực tiếp từ không khí chứ không dùng mang trong nước.',
              'Unlike submerged fish, a pond skater’s whole body sits above the water, so it takes oxygen directly from the air.')
          },
          {
            id: 'b8gv-p3',
            type: 'mcq',
            kind: 'what-if',
            figure: {
              svg: figP3(),
              alt: q('Mặt ao bị nhiều lá bèo tròn màu xanh lá phủ kín sát nhau bên dưới con gọng vó kèm dấu hỏi.',
                'Pond surface covered tightly by round green duckweed leaves beneath a pond skater with a question mark.')
            },
            prompt: q('Giả sử bèo mọc phủ kín gần hết mặt ao suốt mấy tháng. Số gọng vó ở ao đó dễ thay đổi ra sao và vì sao?',
              'Assume duckweed covers almost the entire pond surface for several months. How will pond skater numbers likely change, and why?'),
            options: [
              opt('Dễ tăng mạnh vì lá bèo xanh làm mặt nước êm hơn cho chúng đậu nghỉ cả ngày',
                'Likely rises sharply because green duckweed gives them soft pads to rest on all day',
                'Gọng vó lướt trên mặt nước hay bò trên lá? Bèo phủ kín thì lướt ở đâu?', 'Does a skater glide on water or crawl on leaves? Where would it glide if duckweed covers all?'),
              opt('Dễ ít đi, vì mặt ao mất khoảng nước trống để chúng lướt đi bắt mồi',
                'Likely drops, because they lose open water needed to glide and catch prey',
                'Khi bèo phủ kín mặt ao, gọng vó mất mặt nước thoáng để chèo lướt và săn côn trùng rơi xuống.',
                'A solid duckweed cover removes the open water surface skaters need to row and hunt.', true),
              opt('Giữ nguyên vì chúng đứng trên lá bèo cũng được, đâu cần mặt nước', 'Stays the same because skaters can stand on duckweed just as well and need no water',
                'Ruồi rớt lên lá bèo thì có bị ướt cánh, vùng vẫy như rớt xuống nước không?', 'Would a fly landing on duckweed get wet wings and struggle as it does on water?'),
              opt('Dễ tăng gấp đôi vì bèo che nắng khiến nước ao lạnh đi và không có cá bơi lên',
                'Likely doubles because shade cools the pond and keeps fish from swimming up',
                'Bớt cá ăn nó là có lợi, nhưng nó còn chỗ nào để lướt đi kiếm mồi?', 'Fewer fish would help, but where could it still glide to hunt?')
            ],
            explain: q('Khi bèo phủ kín gần hết mặt ao suốt nhiều tháng, gọng vó mất khoảng mặt nước trống để lướt đi bắt mồi nên số lượng dễ ít đi.',
              'When duckweed covers nearly the whole pond for months, pond skaters lose open water to glide and hunt, so numbers likely drop.')
          },
          {
            id: 'b8gv-p4',
            type: 'numeric',
            kind: 'compute',
            figure: {
              svg: figP4(),
              alt: q('Khung minh họa con gọng vó cùng hai dòng số liệu giả sử: 80 con còn 35%, thêm 12 con hỏi tổng số.',
                'Diagram with a pond skater and two assumed lines: 80 skaters down to 35%, plus 12 arriving, asking the total.')
            },
            prompt: q('Giả sử ao có 80 con gọng vó; sau đợt nước bẩn chỉ còn 35% số con; vài tuần sau nước sạch lại, thêm 12 con từ ao khác tới. Lúc này ao có bao nhiêu con?',
              'Assume a pond has 80 pond skaters; after dirty water enters, only 35% remain; weeks later water clears and 12 more arrive. How many skaters are there now?'),
            answer: 40,
            tolerance: 0,
            unit: q('con', 'skaters'),
            hint: q('Sau đợt nước bẩn ao còn mấy con? Rồi số con trong ao tăng hay giảm?', 'How many are left after the dirty water? Then does the number go up or down?'),
            wrongFeedback: q('Con thử làm từng bước: 35% của 80 là mấy con, rồi có mấy con tới thêm?', 'Go step by step: how many is 35% of 80, and how many more arrive?'),
            commonErrors: [
              {
                value: 28,
                feedback: q('Con số này là lúc trước hay sau khi có thêm con từ ao khác tới?', 'Is this number before or after the newcomers arrive?')
              },
              {
                value: 64,
                feedback: q('35% là phần còn lại hay phần đã mất?', 'Is 35% the part that remains or the part that was lost?')
              },
              {
                value: 16,
                feedback: q('12 con này tới thêm hay bỏ đi?', 'Are these 12 arriving or leaving?')
              }
            ],
            explain: q('Số gọng vó còn lại sau đợt nước bẩn là 80 × 35% = 28 con; cộng thêm 12 con mới tới được 28 + 12 = 40 con.',
              'Survivors after dirty water: 80 × 35% = 28 skaters; adding 12 newcomers gives 28 + 12 = 40 skaters.')
          },
          {
            id: 'b8gv-p5',
            type: 'order',
            kind: 'explain',
            figure: {
              svg: figP5(),
              alt: q('Năm khung trống đánh số 1 đến 5 nối bằng mũi tên xám cho năm chặng bữa ăn của gọng vó.',
                'Five numbered grey-bordered boxes 1 to 5 linked by arrows for the five meal stages.')
            },
            prompt: q('Sắp xếp 5 chặng một bữa ăn của con gọng vó theo đúng thứ tự thời gian:',
              'Put the 5 stages of a pond skater’s meal in chronological order:'),
            items: [
              { text: q('Con ruồi lỡ rớt xuống mặt ao', 'A fly accidentally falls onto the pond surface') },
              { text: q('Ruồi bị ướt cánh, vùng vẫy trên nước', 'The fly gets wet wings and struggles on the water') },
              { text: q('Gọng vó lướt tới chỗ con ruồi', 'The pond skater glides over to the fly') },
              { text: q('Gọng vó chích vòi vô con ruồi', 'The pond skater pierces the fly with its beak') },
              { text: q('Gọng vó hút xong, bỏ lại cái vỏ khô', 'The pond skater finishes feeding and leaves the dry shell') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q('Thứ tự đúng: ruồi rớt xuống ao → ướt cánh vùng vẫy → gọng vó lướt tới → chích vòi → hút xong bỏ lại cái vỏ khô.',
              'Correct order: fly falls in → wet wings struggle → skater glides over → pierces with beak → finishes and leaves the dry shell.')
          },
          {
            id: 'b8gv-p6',
            type: 'mcq',
            kind: 'real-world',
            figure: {
              svg: figP6(),
              alt: q('Bảng 4 ao A, B, C, D với tốc độ nước chảy cm/s (2, 40, 5, 25) và phần mặt nước trống % (10, 90, 70, 45).',
                'Table of 4 ponds A, B, C, D showing water flow cm/s (2, 40, 5, 25) and open surface % (10, 90, 70, 45).')
            },
            prompt: q('Giả sử bảng 4 ao có nước chảy 2 tới 40 cm/s, mặt trống 10 tới 90%. Nhóm bảo tồn cần ao chảy không quá 10 cm/s và trống ít nhất 60%. Chọn ao nào?',
              'Assume the 4-pond table spans flow 2 to 40 cm/s and open surface 10 to 90%. Conservation staff need flow at most 10 cm/s and open surface at least 60%. Which pond fits?'),
            options: [
              opt('Ao A, chảy chậm nhất: 2 cm/s, trống 10%', 'Pond A, the slowest: 2 cm/s, open 10%',
                'Ao A chảy chậm, còn phần mặt trống thì có đạt không?', 'Pond A flows slowly, but does its open surface pass?'),
              opt('Ao B, thoáng nhất trong bốn ao: 40 cm/s, trống 90%', 'Pond B, the most open: 40 cm/s, open 90%',
                'Ao B rất thoáng, còn tốc độ chảy thì có đạt không?', 'Pond B is very open, but does its flow pass?'),
              opt('Ao C, nước chảy 5 cm/s, mặt ao trống 70%', 'Pond C, flowing at 5 cm/s, with open surface 70%',
                'Ao C đạt cả hai mức: chảy 5 cm/s (không quá 10) và trống 70% mặt nước (từ 60% trở lên).',
                'Pond C meets both limits: 5 cm/s flow (at most 10) and 70% open surface (at least 60%).', true),
              opt('Ao D, vừa vừa: 25 cm/s, trống 45%', 'Pond D, middling: 25 cm/s, open 45%',
                'Con so từng số của ao D với hai mức yêu cầu: có số nào đạt không?', 'Compare each number for pond D with the two limits: does either pass?')
            ],
            explain: q('Chỉ có ao C đạt cả hai: chảy 5 cm/s (không quá 10) và trống 70% mặt nước (cần ít nhất 60%).', 'Only pond C passes both: flow 5 cm/s (at most 10) and open surface 70% (at least 60% needed).')
          }
        ]
      },
      apply: {
        intro: q('Bây giờ vận dụng cách kiểm tra công bằng và giữ an toàn môi trường nước vào ba tình huống giả sử.',
          'Now apply fair testing and water safety to three assumed situations.'),
        questions: [
          {
            id: 'b8gv-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: {
              svg: figA1(),
              alt: q('Hai ao cạnh nhau: ao trái mặt nước êm có gọng vó, ao phải có máy quạt tạo sóng mặt nước kèm dấu hỏi.',
                'Two adjacent ponds: left calm with pond skater, right with aerator churning waves and a question mark.')
            },
            prompt: q('Giả sử hai ao giống nhau cạnh nhau; ao trái nhiều gọng vó, ao phải từ hôm gắn máy quạt nước chạy cả ngày thì gần như vắng bóng. Nghi điều gì và kiểm sao?',
              'Assume two identical ponds sit side by side; the left has many skaters, while the right almost lost them after adding a daytime aerator. What to suspect and test?'),
            options: [
              opt('Nghi mặt nước bị khuấy động; nhờ người lớn tắt máy 1 tuần, bật lại 1 tuần, giữ nguyên thứ khác, đếm mỗi ngày',
                'Suspect churning water; have an adult turn it off 1 week then on 1 week, keeping all else equal',
                'Bật và tắt máy luân phiên mỗi giai đoạn 1 tuần, giữ nguyên yếu tố khác và đếm cùng giờ giúp tách riêng ảnh hưởng của máy.',
                'Alternating 1 week off and 1 week on while holding other factors steady isolates the aerator’s effect.', true),
              opt('Nghi ao phải thiếu thức ăn; đổ thêm thật nhiều cám cá xuống ao phải trong 1 tuần rồi đếm lại một lần',
                'Suspect lack of food; dump plenty of fish pellets into the right pond for 1 week and count once',
                'Từ hôm gắn thứ gì thì gọng vó vắng đi? Cách này có thử đúng thứ đó không?', 'What was added the day the skaters left? Does this test that thing?'),
              opt('Nghi tiếng máy làm gọng vó sợ; tắt máy hẳn, sang năm sau mới ra đếm lại một lần', 'Suspect the noise scares the skaters; switch the machine off for good and count once again next year',
                'Sau cả năm thì ao còn đổi những gì khác nữa?', 'After a whole year, what else might have changed in the pond?'),
              opt('Nghi nước ao phải quá ấm; vừa tắt máy quạt vừa thả thêm bèo phủ nửa ao trong 1 tuần xem sao',
                'Suspect warm water; switch off the aerator while also adding duckweed over half the pond for 1 week',
                'Đổi hai thứ cùng lúc thì biết gọng vó trở lại là do đâu?', 'If two things change at once, how do you know why the skaters came back?')
            ],
            explain: q('Nghi mặt nước bị khuấy động làm gọng vó khó đứng và săn mồi; nhờ người lớn tắt máy 1 tuần rồi bật lại 1 tuần, giữ nguyên thứ khác và đếm cùng giờ mỗi ngày.',
              'Suspect surface agitation; have an adult turn the aerator off for 1 week then on for 1 week, holding all else steady and counting at the same hour daily.')
          },
          {
            id: 'b8gv-a2',
            type: 'mcq',
            kind: 'real-world',
            figure: {
              svg: figA2(),
              alt: q('Hai khung đặt cạnh nhau vẽ hai chiếc lá đặt nghiêng cùng độ dốc với một giọt nước xanh trên mỗi lá kèm dấu hỏi.',
                'Two frames side by side showing two tilted leaves at the same slope with one blue water drop on each and a question mark.')
            },
            prompt: q('Giả sử nhóm con muốn biết lá môn hay lá chuối ít bị thấm nước hơn. Cách so sánh nào công bằng nhất?',
              'Assume your group wants to test whether taro leaves or banana leaves repel water better. Which comparison is fairest?'),
            options: [
              opt('Chọn 10 lá môn tươi để nghiêng dốc đứng và 10 lá chuối khô đặt nằm ngang, mỗi lá nhỏ 1 giọt nước',
                'Take 10 fresh steep taro leaves and 10 dry flat banana leaves, adding 1 water drop to each',
                'Lá dốc và lá nằm ngang, lá nào giọt nước dễ lăn hơn, dù cùng một loại lá?', 'Steep or flat: on which would a drop roll more easily, even on the same kind of leaf?'),
              opt('Chọn 1 lá môn lớn nhỏ 5 giọt nước và 1 lá chuối nhỏ nhỏ 1 giọt nước rồi nhìn xem lá nào ướt hơn',
                'Take 1 big taro leaf with 5 drops and 1 small banana leaf with 1 drop and compare wetness',
                'Mỗi loại chỉ thử 1 lá lại khác số giọt nước thì kết quả có đủ công bằng và tin cậy không?',
                'Testing only 1 leaf each with unequal drop counts cannot give a fair comparison.'),
              opt('Lau khô 10 lá môn rồi nhỏ nước từ cao 20 cm, còn 10 lá chuối để ướt sẵn và nhỏ sát mặt lá',
                'Dry 10 taro leaves and drop water from 20 cm, while leaving 10 banana leaves damp and dropping close',
                'Lá đã ướt sẵn thì còn biết nước có thấm không?', 'If a leaf is already wet, can you still tell whether water wets it?'),
              opt('10 lá môn và 10 lá chuối tươi, lau khô, nghiêng như nhau, 1 giọt cùng cỡ và độ cao, đếm giọt lăn',
                '10 fresh taro and 10 banana leaves, dried, same tilt, 1 equal drop from same height, count rolls',
                'Giữ bằng nhau số lá (10 mỗi loại), độ tươi, độ khô, độ nghiêng, cỡ giọt và độ cao thả giúp so công bằng.',
                'Matching leaf count (10 each), freshness, dryness, tilt, drop size, and height makes the test fair.', true)
            ],
            explain: q('Phải giữ đều số lá (10 mỗi loại), còn tươi, lau khô, đặt nghiêng như nhau, nhỏ 1 giọt cùng cỡ từ cùng độ cao rồi đếm số giọt lăn đi hết.',
              'Keep 10 fresh wiped-dry leaves of each kind at the same tilt, add 1 equal drop from the same height, and count how many roll clean off.')
          },
          {
            id: 'b8gv-a3',
            type: 'open',
            kind: 'explain',
            figure: {
              svg: figA3(),
              alt: q('Hình xám trung tính gồm chai nước rửa chén, con gọng vó và dấu hỏi khi em nhỏ muốn đổ xuống ao.',
                'Neutral grey diagram showing a bottle of dish soap, a pond skater, and a question mark as a child wants to pour it.')
            },
            prompt: q('Em nhỏ muốn đổ chai nước rửa chén xuống ao để coi con gọng vó chìm. Con sẽ trả lời em thế nào?',
              'A younger child wants to pour a bottle of dish soap into the pond to watch pond skaters sink. What do you say?'),
            points: [
              q('Khuyên không đổ vì làm hại gọng vó và nhiều con vật khác trong ao',
                'Say not to pour it because it harms pond skaters and other pond life'),
              q('Nhắc đem chai nước rửa chén cất lại đúng chỗ cũ trong nhà',
                'Remind them to put the dish-soap bottle back where it belongs indoors'),
              q('Gợi ý muốn coi gọng vó thì đi cùng người lớn, đứng xa mép nước nhìn',
                'Suggest watching pond skaters with an adult from back from the water edge')
            ],
            model: q('Đừng đổ nước rửa chén xuống ao em ơi, làm vậy sẽ hại con gọng vó và cả cá tôm trong ao nữa. Mình đem chai này cất lại chỗ cũ nhé. Em muốn coi gọng vó thì đợi người lớn đi cùng rồi mình đứng xa mép nước nhìn cho an toàn.',
              'Please do not pour dish soap into the pond—it harms pond skaters and other pond animals too. Let us put the bottle back where it belongs. If you want to watch pond skaters, we can go with an adult and look safely back from the edge.'),
            explain: q('Lời khuyên tốt cần đủ ba ý: không đổ vì hại gọng vó và sinh vật trong ao, đem cất chai nước rửa chén lại chỗ cũ, và muốn coi gọng vó thì đi cùng người lớn, đứng xa mép nước.',
              'A complete answer covers all three points: do not pour because it harms pond life, put the bottle back, and watch with an adult safely back from the edge.')
          }
        ],
        mission: q('Chọn 5 loại lá trong sân hay ngoài vườn; nhỏ lên mỗi lá 3 giọt nước sạch; kẻ bảng ghi tên lá, giọt nước tròn lăn đi hay bẹt ra thấm ướt; viết 2 câu: lá nào giống chân gọng vó nhất, và 3 giọt mỗi lá đã đủ nói chắc chưa. Không chạm lá có gai hay có mủ; lá môn thì chỉ nhỏ nước lên, không ngắt, xong rửa tay.',
          'Pick 5 kinds of leaves in your yard or garden; place 3 drops of clean water on each leaf; table each leaf name and whether drops bead up and roll or flatten and soak in; write 2 sentences: which leaf acts most like pond skater feet, and whether 3 drops per leaf is enough to be sure. Avoid thorny or milky-sap leaves; do not pick taro leaves—just drop water and wash your hands after.')
      },
      summary: {
        figure: {
          svg: figSummary(),
          alt: q('Tóm tắt trực quan: con gọng vó 6 chân thân nằm trên mặt nước xanh dương lõm nhẹ dưới đầu chân.',
            'Visual summary: six-legged pond skater resting above blue water dipping gently under its feet.')
        },
        keyPoints: [
          {
            svg: figChainBody(),
            alt: q('Con gọng vó có 6 chân, thân nhẹ nằm trên mặt ao.', 'Light six-legged pond skater above pond water.'),
            text: q('Gọng vó là côn trùng 6 chân, rất nhẹ, thân trên mặt nước.',
              'Pond skaters are very light 6-legged insects staying above water.')
          },
          {
            svg: figChainHairs(),
            alt: q('Lông nhỏ có chất sáp giữ không khí trên đoạn chân phóng to.', 'Tiny waxy leg hairs trapping air dots.'),
            text: q('Lông nhỏ có sáp giữ không khí nên nước không thấm ướt chân.',
              'Tiny waxy leg hairs trap air so water cannot wet their feet.')
          },
          {
            svg: figRealNum(),
            alt: q('Hai số liệu thật: lõm hơn 4 mm mới thủng, 1 chân đỡ 15 lần cân nặng.', 'Two real figures: dips over 4 mm, 1 leg holds 15x weight.'),
            text: q('Mặt nước lõm hơn 4 mm mới thủng; một chân đỡ 15 lần nặng.',
              'Water dips over 4 mm before breaking; one leg holds 15x weight.')
          },
          {
            svg: figChainRow(),
            alt: q('Gọng vó đạp cặp chân giữa để lướt đi trên mặt ao.', 'Pond skater rowing forward with middle legs.'),
            text: q('Gọng vó đạp cặp chân giữa để lướt trên mặt ao như chèo ghe.',
              'Pond skaters row with their middle legs to glide across ponds.')
          }
        ],
        links: [
          {
            lesson: 'b8-ecosystem',
            note: q('Ôn lại chuỗi thức ăn, sinh vật sản xuất và các bậc sinh vật tiêu thụ trong hệ sinh thái ao.',
              'Review food chains, producers, and consumer levels in a pond ecosystem.')
          },
          {
            lesson: 'b8-environment',
            note: q('Ôn lại cân bằng tự nhiên, tác động của ô nhiễm nước và cách bảo vệ môi trường sống.',
              'Review natural balance, water pollution impacts, and how to protect habitats.')
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'b8gv-r1',
            front: q('Vì sao gọng vó đứng được trên mặt ao mà chân không bị ướt?', 'Why can a pond skater stand on pond water with dry feet?'),
            back: q('Nó rất nhẹ, bốn chân sau dang rộng, và chân phủ hàng ngàn sợi lông nhỏ có chất sáp giữ không khí nên nước không thấm ướt.',
              'It is very light with four wide rear legs covered in tiny waxy hairs that trap air so water cannot wet them.')
          },
          {
            id: 'b8gv-r2',
            front: q('Nghiên cứu năm 2004 đo được hai con số thật nào về chân con gọng vó?', 'What two real measurements did the 2004 study report for a pond skater leg?'),
            back: q('Mặt nước phải lõm sâu hơn 4 mm thì một chân mới chọc thủng, và một chân đỡ được khoảng 15 lần cân nặng cả con.',
              'Water must dip deeper than 4 mm before one leg breaks through, and one leg supports about 15 times body weight.')
          },
          {
            id: 'b8gv-r3',
            front: q('Vì sao gọng vó không phải loài nhện và không nổi giống chiếc ghe?', 'Why is a pond skater neither a spider nor floating like a boat?'),
            back: q('Nhện có 8 chân còn gọng vó có 6 chân (côn trùng). Thân nó nằm hẳn phía trên mặt nước chứ không chìm một phần như ghe.',
              'Spiders have 8 legs while pond skaters have 6 (insects). Its body sits entirely above the surface instead of partly submerged.')
          },
          {
            id: 'b8gv-r4',
            front: q('Khi nước ao có lẫn nước rửa chén, vì sao gọng vó bị ướt chân rồi chìm?', 'Why do pond skaters get wet feet and sink when dish soap enters the pond?'),
            back: q('Nước có chất rửa thấm được vô giữa các sợi lông nhỏ, đẩy lớp không khí ra ngoài nên chân không còn giữ khô được nữa.',
              'Soapy water seeps between the tiny leg hairs and pushes out the trapped air, so the feet can no longer stay dry.')
          },
          {
            id: 'b8gv-r5',
            front: q('Cần nhớ nguyên tắc an toàn nào khi đi coi gọng vó ở ao nước?', 'What safety rule must you follow when watching pond skaters at a pond?'),
            back: q('Phải có người lớn đi cùng, đứng xa mép nước. Nếu có ai rớt xuống ao: la to gọi người lớn, đưa cây hoặc ném phao, đừng nhảy xuống.',
              'Always go with an adult and stay back from the edge. If someone falls in: shout for an adult, reach a pole or throw a float, never jump in.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
