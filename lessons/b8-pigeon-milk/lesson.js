/*
 * b8-pigeon-milk — Bồ câu mớm con: chim đâu có vú, sao có sữa?
 * Mở rộng cho Nhân tố sinh thái và Quần thể sinh vật (KHTN 8).
 *
 * Nguồn đã đọc (2026-12-31):
 * - Gillespie, M. J. et al., BMC Genomics 2011, https://doi.org/10.1186/1471-2164-12-452 [trích]:
 *   cả bồ câu trống và mái đều tạo sữa diều; thường đẻ 2 trứng, ấp 18 ngày;
 *   diều bắt đầu thay đổi 2 ngày trước khi nở; chất khô gồm khoảng 60% đạm và 32–36% chất béo.
 * - Gillespie, M. J. et al., PLoS ONE 2012, https://doi.org/10.1371/journal.pone.0048363 [trích]:
 *   thử nghiệm 7 ngày (8 con mỗi nhóm) cho thấy gà con ăn thêm sữa diều nặng hơn trung bình 12,5%;
 *   sữa diều tạo từ tế bào giàu đạm và chất béo bong ra từ lớp lót trong diều.
 * - Gillespie, M. J. et al., BMC Genomics 2013, https://doi.org/10.1186/1471-2164-14-169 [trích]:
 *   giai đoạn mớm sữa diều kéo dài khoảng 14 ngày rồi giảm dần khi chuyển sang hạt.
 * - Video VI (verified 2027-01-01): Khám Phá Thế Giới Động Vật,
 *   https://www.youtube.com/watch?v=Lw1dI_JaxsY
 * - Video EN (verified 2027-01-01): Pigeons Lovers Of All Kinds,
 *   https://www.youtube.com/watch?v=tVO_Gkvpi8A
 *
 * Các con số mô hình trong Trò 1 và bài tập có ghi rõ "giả sử".
 * Toàn bộ hình vẽ SVG và câu hỏi được soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, D = KL.widgets['b8-pigeon-milk/lab'].model.draw;

  var INK = '#0f172a', SLATE = '#64748b',
    CROP = '#fbcfe8', CROP_STROKE = '#db2777',
    MILK = '#fef08a', MILK_STROKE = '#ca8a04',
    GRAIN = '#92400e',
    BLUE = '#2563eb', RED = '#dc2626', GREEN = '#15803d', AMBER = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|m|ngày|con|trứng|lần|phút|câu|nhóm|tổ|%)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|m|days?|chicks?|eggs?|times?|min|cases?|groups?|nests?|%)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function box(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" class="kl-svg" role="img">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="#f8fafc"/>' + body + '</svg>';
  }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SLATE, w || 4); }
  function fig(svg, alt) { return { svg: svg, alt: alt }; }

  /* ===== Teaching & Hook SVGs ===== */
  var figHook = fig(box(400, 236,
    D.nest(200, 146, 1.3) +
    D.pigeon(132, 100, 1.1, { crop: true }) +
    D.chick(224, 128, 1.05, { fullCrop: true }) +
    same(320, 96, '?', RED, 44) +
    lab(200, 194, 'sữa từ đâu ra?', 'where is milk from?', INK)
  ), q('Bồ câu cha mẹ mớm cho chim non trong tổ với dấu hỏi về nguồn gốc sữa.', 'Parent pigeon feeding a chick in a nest with a question mark about where the milk comes from.'));

  var figCropLocation = box(400, 218,
    D.pigeon(130, 96, 1.35, { crop: true }) +
    go(178, 94, 236, 94, SLATE, 4) +
    D.crop(296, 86, 1.3, 'milk') +
    lab(130, 172, 'diều trước cổ', 'crop at neck', INK) +
    lab(296, 172, 'sữa diều', 'crop milk', CROP_STROKE)
  );

  var figLiningCells = box(400, 218,
    D.rect(30, 32, 134, 104, '#ffffff', CROP_STROKE, 2, 12) +
    D.path('M42,56 Q97,46 152,56 M42,74 Q97,64 152,74', CROP_STROKE, 3) +
    D.dot(74, 104, 7, MILK, MILK_STROKE) + D.dot(100, 112, 7, MILK, MILK_STROKE) + D.dot(126, 102, 7, MILK, MILK_STROKE) +
    go(176, 84, 224, 84, SLATE, 4) +
    D.rect(236, 32, 134, 104, '#fefce8', MILK_STROKE, 2, 12) +
    D.rect(256, 52, 60, 26, '#fb923c', '#c2410c', 1.6, 5) +
    D.rect(256, 90, 34, 26, '#facc15', '#a16207', 1.6, 5) +
    lab(97, 170, 'tế bào bong', 'cells slough', INK) +
    lab(294, 170, '60% đạm · béo', '60% prot · fat', INK)
  );

  var figTransition = box(400, 218,
    D.crop(76, 84, 1.05, 'milk') +
    go(114, 84, 152, 84, SLATE, 4) +
    D.crop(196, 84, 1.05, 'mix') +
    go(234, 84, 272, 84, SLATE, 4) +
    D.crop(316, 84, 1.05, 'grain') +
    lab(68, 168, 'sữa diều', 'crop milk', CROP_STROKE) +
    lab(200, 168, 'pha hạt', 'mixed', AMBER) +
    lab(332, 168, 'mổ hạt', 'grain', GRAIN)
  );

  var figBothParents = box(400, 218,
    D.pigeon(92, 84, 0.95, { crop: true }) +
    D.pigeon(308, 84, 0.95, { crop: true, flip: true }) +
    go(132, 106, 166, 118, SLATE, 3.5) +
    go(268, 106, 234, 118, SLATE, 3.5) +
    D.nest(200, 134, 1.05) + D.chick(188, 122, 0.72) + D.chick(212, 122, 0.72) +
    lab(92, 172, 'chim cha', 'father', INK) +
    lab(308, 172, 'chim mẹ', 'mother', INK)
  );

  var figRealNum = box(400, 224,
    lab(200, 26, 'Thử 7 ngày trên gà con', '7-day chicken trial', INK) +
    D.rect(24, 68, 195, 56, '#e2e8f0', SLATE, 1.8, 8) +
    lab(232, 92, 'chuẩn', 'control', SLATE, 'start') +
    D.rect(24, 138, 220, 56, '#bbf7d0', GREEN, 2, 8) +
    S.t(256, 172, '+12,5%', '+12.5%', { size: 22, weight: 800, fill: GREEN, anchor: 'start' })
  );

  var figTimeline14 = box(400, 218,
    D.path('M42,96 H358', SLATE, 4) +
    D.dot(76, 96, 10, '#cbd5e1', SLATE) +
    D.dot(186, 96, 10, CROP, CROP_STROKE) +
    D.dot(320, 96, 10, MILK, MILK_STROKE) +
    lab(76, 40, '18 ngày', '18 days', SLATE) +
    lab(186, 40, 'nở', 'hatch', CROP_STROKE) +
    lab(320, 40, '14 ngày', '14 days', AMBER) +
    lab(200, 166, 'mớm sữa diều rồi giảm dần', 'crop milk then tapers off', INK)
  );

  var figSummary = fig(box(400, 224,
    D.pigeon(106, 94, 1.05, { crop: true }) +
    go(152, 94, 198, 94, SLATE, 4) +
    D.nest(278, 126, 1.15) + D.chick(264, 114, 0.85, { fullCrop: true }) + D.chick(294, 114, 0.85) +
    lab(96, 178, 'cha mẹ mớm', 'parents feed', INK) +
    lab(296, 178, 'nuôi 2 con', '2 chicks', GREEN)
  ), q('Bồ câu cha mẹ tạo sữa diều nuôi 2 chim non trong tổ.', 'Parent pigeon making crop milk to raise 2 chicks in the nest.'));

  var altCropLoc = q('Bồ câu xám xanh có túi diều hồng ở trước cổ chứa chấm sữa vàng kem.', 'A slate-grey pigeon with a pink crop pouch at the front of the neck holding creamy yellow milk.');
  var altLining = q('Lớp lót trong diều bong tế bào giàu 60% đạm và 34% chất béo.', 'Cells from the inner crop lining slough off rich in 60% protein and 34% fat.');
  var altTrans = q('Ba túi diều chuyển từ sữa diều sang pha hạt mềm rồi hạt nguyên.', 'Three crop diagrams shifting from pure crop milk to mixed softened grain to grain.');
  var altParents = q('Cả bồ câu cha và mẹ cùng mớm cho 2 chim non trong tổ.', 'Both father and mother pigeons feeding 2 chicks in the nest.');
  var altReal = q('Biểu đồ thử nghiệm 7 ngày trên gà con: nhóm ăn thêm sữa diều nặng hơn 12,5%.', 'A 7-day trial on baby chickens: the group given added crop milk weighed 12.5% more.');
  var altTime14 = q('Đường thời gian 18 ngày ấp trứng rồi 14 ngày mớm sữa diều giảm dần.', 'Timeline showing 18 days of incubation followed by 14 days of tapering crop-milk feeding.');

  /* ===== Question SVGs ===== */
  var figC1 = fig(box(400, 224,
    D.rect(18, 28, 146, 114, '#f8fafc', SLATE, 1.8, 10) +
    D.nest(91, 110, 0.9) + D.chick(84, 98, 0.72) + D.chick(102, 98, 0.72) +
    D.rect(236, 28, 146, 114, '#fefce8', '#ca8a04', 1.8, 10) +
    D.dot(276, 98, 5, GRAIN) + D.dot(294, 104, 5, GRAIN) + D.dot(312, 96, 5, GRAIN) + D.dot(330, 104, 5, GRAIN) +
    same(200, 96, '?', RED, 34) +
    lab(91, 178, 'tổ 2 con', '2 chicks', INK) +
    lab(309, 178, 'nhiều hạt', 'plenty grain', GRAIN)
  ), q('Tổ 2 chim non bên trái và bãi hạt bên phải cùng dấu hỏi.', 'A nest with 2 chicks on the left and a pile of grain on the right with a question mark.'));

  var figC2 = fig(box(400, 224,
    D.rect(24, 30, 150, 112, '#f8fafc', SLATE, 1.8, 10) +
    D.chick(76, 92, 0.8) + D.chick(118, 92, 0.8) +
    D.rect(226, 30, 150, 112, '#f8fafc', SLATE, 1.8, 10) +
    D.chick(278, 92, 0.8) + D.chick(320, 92, 0.8) +
    same(200, 96, '?', RED, 36) +
    lab(99, 178, 'nhóm 1', 'group 1', INK) +
    lab(301, 178, 'nhóm 2', 'group 2', INK)
  ), q('Hai nhóm chim non để so sánh cách bố trí thử nghiệm công bằng.', 'Two groups of chicks for designing a fair growth test.'));

  var figP1 = fig(box(400, 236,
    D.rect(22, 22, 166, 62, '#ffffff', SLATE, 1.6, 8) +
    D.dot(48, 52, 4.5, GRAIN) + D.dot(60, 56, 4.5, GRAIN) + D.dot(72, 50, 4.5, GRAIN) +
    D.rect(212, 22, 166, 62, '#ffffff', SLATE, 1.6, 8) +
    D.dot(242, 54, 11, '#94a3b8', SLATE) + D.path('M234,44 L238,34 L244,44 M242,44 L248,34 L252,44', SLATE, 1.8) +
    D.rect(22, 104, 166, 62, '#ffffff', SLATE, 1.6, 8) +
    D.path('M48,118 V148', RED, 4) + D.dot(48, 150, 6, RED) +
    D.rect(212, 104, 166, 62, '#ffffff', SLATE, 1.6, 8) +
    D.pigeon(258, 138, 0.65) +
    lab(200, 194, '4 yếu tố quanh tổ?', '4 nest factors?', INK)
  ), q('Bốn ô minh họa hạt thóc, mèo, nhiệt kế trên gác và đôi bồ câu khác quanh tổ.', 'Four panels showing spilled rice, a cat, an attic thermometer, and another pigeon pair.'));

  var figP2 = fig(box(400, 224,
    D.pigeon(92, 92, 0.95, { crop: true }) +
    D.nest(240, 126, 1.1) + D.chick(226, 114, 0.8) + D.chick(254, 114, 0.8) +
    same(338, 96, '?', RED, 38) +
    lab(92, 178, 'chim mẹ', 'mother', INK) +
    lab(240, 178, 'mất chim cha?', 'father lost?', RED)
  ), q('Chim mẹ một mình nuôi hai chim non khi vắng chim cha cùng dấu hỏi.', 'Mother pigeon alone with two chicks when the father is missing, with a question mark.'));

  var figP3 = fig(box(400, 224,
    D.chick(96, 104, 1.2) +
    D.dot(244, 96, 11, '#eab308', '#a16207') +
    D.dot(272, 104, 11, '#eab308', '#a16207') +
    D.dot(258, 78, 11, '#eab308', '#a16207') +
    same(344, 98, '?', RED, 38) +
    lab(96, 178, 'mới 1 ngày', '1 day old', INK) +
    lab(290, 178, 'hạt ngô khô', 'dry corn', AMBER)
  ), q('Chim non mới nở 1 ngày đặt cạnh mấy hạt ngô nguyên lớn và dấu hỏi.', 'A 1-day-old chick next to whole corn kernels and a question mark.'));

  var figP4 = fig(box(400, 224,
    D.rect(20, 26, 168, 52, '#ffffff', SLATE, 1.6, 8, ' class="p4-tile"') +
    D.rect(212, 26, 168, 52, '#ffffff', SLATE, 1.6, 8, ' class="p4-tile"') +
    D.rect(20, 94, 168, 52, '#ffffff', SLATE, 1.6, 8, ' class="p4-tile"') +
    D.rect(212, 94, 168, 52, '#ffffff', SLATE, 1.6, 8, ' class="p4-tile"') +
    lab(104, 48, 'nở: 20 g', 'hatch: 20 g', INK) +
    lab(296, 48, 'sau: 100 g', 'later: 100 g', INK) +
    lab(104, 116, '5 ngày', '5 days', INK) +
    lab(296, 116, '? %', '? %', RED) +
    lab(200, 178, 'mỗi ngày tăng mấy %?', 'what % gain per day?', RED)
  ), q('Bốn thẻ dữ kiện bài tính từ 20 g lên 100 g sau 5 ngày.', 'Four data tiles for calculating daily percentage gain from 20 g to 100 g over 5 days.'));

  var figP5 = fig(box(400, 168,
    D.rect(18, 34, 62, 54, '#ffffff', SLATE, 1.8, 8) +
    D.rect(94, 34, 62, 54, '#ffffff', SLATE, 1.8, 8) +
    D.rect(170, 34, 62, 54, '#ffffff', SLATE, 1.8, 8) +
    D.rect(246, 34, 62, 54, '#ffffff', SLATE, 1.8, 8) +
    D.rect(322, 34, 62, 54, '#ffffff', SLATE, 1.8, 8) +
    same(49, 126, '1', INK, 24) +
    same(125, 126, '2', INK, 24) +
    same(201, 126, '3', INK, 24) +
    same(277, 126, '4', INK, 24) +
    same(353, 126, '5', INK, 24)
  ), q('Năm ô trống đánh số từ 1 đến 5 để sắp thứ tự quá trình nuôi con.', 'Five empty numbered boxes from 1 to 5 to order the chick-raising stages.'));

  var figP6 = fig(box(400, 266,
    lab(56, 28, 'Vị trí', 'Spot', INK) +
    lab(180, 28, 'Cao (m)', 'Height (m)', INK) +
    lab(312, 28, 'Xa hạt (m)', 'To grain', INK) +
    D.path('M18,64 H382', SLATE, 1.8) +
    same(56, 96, 'A', INK, 22) + same(180, 96, '6', INK, 22) + same(312, 96, '900', INK, 22) +
    same(56, 130, 'B', INK, 22) + same(180, 130, '1', INK, 22) + same(312, 130, '20', INK, 22) +
    same(56, 164, 'C', INK, 22) + same(180, 164, '5', INK, 22) + same(312, 164, '80', INK, 22) +
    same(56, 198, 'D', INK, 22) + same(180, 198, '2', INK, 22) + same(312, 198, '500', INK, 22) +
    lab(200, 228, 'Chỗ nào đạt cả hai mức?', 'Which spot meets both?', RED)
  ), q('Bảng 4 vị trí làm tổ A, B, C, D kèm độ cao và khoảng cách tới bãi hạt.', 'Table of 4 nesting spots A, B, C, D with height and distance to grain.'));

  var figA1 = fig(box(400, 224,
    D.rect(24, 30, 152, 112, '#f8fafc', SLATE, 1.8, 10) +
    D.nest(100, 116, 0.95) + D.chick(94, 104, 0.85) +
    D.rect(224, 30, 152, 112, '#f8fafc', SLATE, 1.8, 10) +
    D.nest(300, 116, 0.95) + D.chick(296, 106, 0.62) +
    same(200, 96, '?', RED, 36) +
    lab(100, 178, 'gác trái yên', 'quiet left', INK) +
    lab(300, 178, 'gác phải đông', 'busy right', AMBER)
  ), q('Hai gian gác cùng đàn bồ câu, bên trái yên tĩnh còn bên phải người ra vào liên tục.', 'Two attics with the same pigeon flock: quiet left attic versus busy right attic.'));

  var figA2 = fig(box(400, 224,
    D.rect(24, 30, 152, 112, '#e0f2fe', '#0284c7', 1.8, 10) +
    D.pigeon(100, 94, 0.85) +
    D.rect(224, 30, 152, 112, '#fef3c7', AMBER, 1.8, 10) +
    D.dot(344, 54, 11, '#f59e0b', '#b45309') +
    D.pigeon(294, 98, 0.85) +
    same(200, 96, '?', RED, 36) +
    lab(100, 178, 'ngày mát', 'cool day', BLUE) +
    lab(300, 178, 'ngày nóng', 'hot day', AMBER)
  ), q('So sánh số lần chim bố mẹ mớm con giữa ngày mát và ngày nắng nóng.', 'Comparing parent feeding counts on a cool day versus a hot day.'));

  var figA3 = fig(box(400, 224,
    D.nest(114, 120, 1.1) + D.chick(110, 106, 0.95) +
    D.rect(248, 56, 56, 78, '#ffffff', SLATE, 2, 6) +
    D.path('M248,74 H304', SLATE, 1.8) +
    same(348, 96, '?', RED, 36) +
    lab(114, 178, 'tổ trên gác', 'attic nest', INK) +
    lab(276, 178, 'hộp sữa bò?', 'cow milk?', RED)
  ), q('Tổ chim non trên gác và hộp sữa bò kèm dấu hỏi nên xử lí ra sao.', 'An attic nest with a chick next to a cow milk carton and a question mark.'));

  /* ===== Lesson Object ===== */
  KL.registerLesson({
    version: 1,
    id: 'b8-pigeon-milk',
    minutes: 30,
    title: q('Bồ câu mớm con: chim đâu có vú, sao có sữa?', 'Pigeon milk: how can a bird feed its chicks milk?'),
    summary: q(
      'Bài mở rộng từ Nhân tố sinh thái và Quần thể sinh vật: khám phá cách cả bồ câu cha lẫn mẹ tạo sữa diều nuôi con.',
      'An extension of Ecological Factors and Populations: explore how both parent pigeons make crop milk for chicks.'
    ),
    terms: [
      q('sữa diều', 'crop milk'),
      q('diều', 'crop'),
      q('lớp lót trong diều', 'inner crop lining'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('quần thể', 'population')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Khám Phá Thế Giới Động Vật', verified: '2027-01-01',
        url: 'https://www.youtube.com/watch?v=Lw1dI_JaxsY',
        title: q('Bồ câu nuôi con bằng sữa diều', 'Pigeons raise chicks on crop milk (in Vietnamese)')
      },
      {
        kind: 'video', lang: 'en', source: 'Pigeons Lovers Of All Kinds', verified: '2027-01-01',
        url: 'https://www.youtube.com/watch?v=tVO_Gkvpi8A',
        title: q('Bồ câu mớm con từ sữa diều tới hạt (tiếng Anh)', 'How parent pigeons feed their chicks')
      }
    ],
    steps: {
      hook: {
        scenario: q(
          'Chim bồ câu đẻ trứng, không có tuyến vú như bò hay chó. Vậy mà người nuôi chim hay nói bồ câu mới nở lớn rất nhanh nhờ "sữa bồ câu" do cha mẹ mớm.',
          'Pigeons lay eggs and have no mammary glands like cows or dogs. Yet keepers say newly hatched chicks grow fast on "pigeon milk" fed by both parents.'
        ),
        prompt: q(
          'Chim không có vú, theo con thứ "sữa" mớm cho chim non đó đến từ đâu?',
          'Birds have no udders—where do you think that "milk" fed to chicks comes from?'
        ),
        figure: figHook,
        options: [
          { text: q('Bồ câu mái có tuyến sữa nhỏ giấu dưới cánh để cho con bú', 'Mother pigeons hide tiny milk glands under their wings') },
          { text: q('Bồ câu uống nước mưa rồi ngậm với hạt khô thành nước trắng', 'Pigeons mix rainwater with dry seeds into a white drink') },
          { text: q('Lớp lót trong diều của cả cha lẫn mẹ bong ra tạo thành', 'Both parents\' inner crop linings slough off to form it') },
          { text: q('Bồ câu đi nhặt sữa dư hoặc vụn bánh mềm gần nhà dân đem về', 'Pigeons gather leftover milk or soft crumbs near houses') }
        ],
        answer: 2,
        reveal: q(
          'Đó là sữa diều: các tế bào giàu đạm và chất béo từ lớp lót trong diều của cả bồ câu cha lẫn mẹ bong ra thành lớp sệt màu vàng kem để mớm cho con.',
          'It is crop milk: protein- and fat-rich cells from the inner crop lining of both parent pigeons slough off into a creamy paste to feed chicks.'
        )
      },
      explore: {
        intro: q(
          'Thử hai trò chơi dưới đây. Trò 1 dùng một tổ mẫu giả sử có 2 chim non để đoán mức tăng cân sau 5 ngày; Trò 2 đọc các dấu hiệu có thật ở bồ câu.',
          'Try both games below. Game 1 uses a supposed 2-chick model nest to predict weight at 5 days; Game 2 reads real pigeon clues.'
        ),
        widget: 'b8-pigeon-milk/lab',
        tasks: [
          {
            id: 'b8bs-t1', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò "Chim non lớn mau hơn hay chậm hơn?"',
              'Get 4 cases right on the first try in "Do chicks grow faster or slower?"')
          },
          {
            id: 'b8bs-t2', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò "Dấu này nói gì?"',
              'Get 4 cases right on the first try in "What does this clue tell?"')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'text',
            text: q(
              'Bồ câu là loài chim, không có tuyến vú. Thay vào đó, ở phía trước cổ bồ câu có một túi nhỏ gọi là diều dùng để chứa và làm mềm hạt.',
              'Pigeons are birds and have no mammary glands. Instead, they have a small pouch at the front of the neck called the crop that holds and softens grain.'
            )
          },
          {
            type: 'chain',
            title: q('Từ lớp lót trong diều thành sữa diều', 'From crop lining to crop milk'),
            items: [
              {
                svg: figCropLocation, alt: altCropLoc,
                text: q('Trước khi 2 trứng nở sau 18 ngày ấp khoảng 2 ngày, diều cả cha lẫn mẹ dày lên rõ.',
                  'About 2 days before the 2 eggs hatch after 18 days of sitting, both parents\' crops thicken.')
              },
              {
                svg: figLiningCells, alt: altLining,
                text: q('Tế bào giàu đạm (khoảng 60% chất khô) và chất béo (32–36%) từ lớp lót diều bong thành sữa diều.',
                  'Cells rich in protein (about 60% dry weight) and fat (32–36%) slough off the crop lining as crop milk.')
              },
              {
                svg: figTransition, alt: altTrans,
                text: q('Mấy ngày đầu chim non ăn sữa diều, rồi cha mẹ pha dần hạt mềm trước khi con tự mổ.',
                  'Chicks eat pure crop milk at first, then parents mix in softened grain until chicks peck on their own.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q(
              'Không phải chỉ thú có vú mới tạo được thức ăn kiểu sữa. Cả bồ câu cha lẫn mẹ đều tự tạo sữa diều từ lớp lót trong diều.',
              'Mammals are not the only animals that make milk-like food. Both father and mother pigeons make crop milk in their crops.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b8bs-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Giả sử khô hạn làm sâu bọ quanh sân biến mất, còn hạt rơi vẫn nhiều. Chim sẻ chật vật nuôi con, còn bồ câu vẫn nuôi 2 con lớn đều. Vì sao?',
                'Suppose dry weeks wipe out yard insects while fallen grain stays plentiful. Sparrows struggle to raise chicks, yet pigeons raise 2 well. Why?'
              ),
              figure: figC1,
              options: [
                {
                  text: q('Bồ câu bay sang vùng có mưa để bắt sâu bọ mang về tổ cho hai con ăn mỗi ngày',
                    'Pigeons fly to rainy regions daily to catch insects and carry them back to chicks'),
                  feedback: q('Đề có nói bồ câu bay đi xa không? Quanh sân còn thứ gì cho chúng ăn?', 'Does the question say pigeons fly far away? What food is still left around the yard?')
                },
                {
                  text: q('Chim non bồ câu mới nở đã tự nhai nuốt được hạt thóc khô nên không cần sâu bọ',
                    'Newly hatched pigeon chicks can chew dry rice grains right away without needing any insects'),
                  feedback: q('Chim mới nở còn chưa mở mắt. Nó tự mổ hạt khô được không?', 'A newly hatched chick has not even opened its eyes. Could it peck dry grain?')
                },
                {
                  text: q('Bồ câu cha mẹ ăn hạt rồi tự tạo sữa diều giàu đạm nuôi con mà không lệ thuộc sâu bọ',
                    'Parent pigeons eat grain and make rich crop milk to feed chicks without yard insects'),
                  correct: true,
                  feedback: q('Nhờ ăn hạt và chuyển hoá thành sữa diều giàu đạm, bồ câu nuôi con ổn định ngay khi thiếu sâu bọ.',
                    'By eating grain and making protein-rich crop milk, pigeons raise chicks steadily even without insects.')
                },
                {
                  text: q('Bồ câu dự trữ sẵn sâu bọ khô trong túi diều từ mùa mưa trước để dùng suốt nhiều tuần',
                    'Pigeons store dried insects inside their crop from the last rainy season to use for weeks'),
                  feedback: q('Sâu khô để trong cổ nhiều tuần có được không? Diều để làm gì?', 'Could dried insects sit in the neck for weeks? What is the crop for?')
                }
              ],
              explain: q(
                'Bồ câu ăn hạt và tạo sữa diều giàu đạm, chất béo ngay trong diều. Vì vậy khi sâu bọ khan hiếm nhưng còn hạt, chúng vẫn nuôi con tốt.',
                'Pigeons eat grain and produce protein- and fat-rich crop milk in their crops. When insects vanish but grain stays, they still feed chicks well.'
              )
            }
          },
          {
            type: 'text',
            text: q(
              'Khác nhiều loài chim mà chỉ chim mái gánh việc chính, ở bồ câu cả cha và mẹ cùng ấp trứng và cùng tạo sữa diều trong khoảng 14 ngày đầu rồi giảm dần.',
              'Unlike many birds where the mother does most of the work, both father and mother pigeons incubate eggs and make crop milk for about 14 days before tapering off.'
            )
          },
          {
            type: 'chain',
            title: q('Con số đo thật từ thí nghiệm', 'Measured numbers from a real study'),
            items: [
              {
                svg: figBothParents, alt: altParents,
                text: q('Cả bồ câu cha lẫn mẹ thay phiên ấp 18 ngày và cùng mớm sữa diều cho ổ thường có 2 con.',
                  'Both father and mother share 18-day incubation and feed crop milk to a clutch of usually 2 chicks.')
              },
              {
                svg: figRealNum, alt: altReal,
                text: q('Thử 7 ngày trên gà con (8 con mỗi nhóm): nhóm ăn thêm sữa diều nặng hơn trung bình 12,5%.', 'In a 7-day trial on baby chickens (8 per group), those given crop milk weighed 12.5% more on average.')
              },
              {
                svg: figTimeline14, alt: altTime14,
                text: q('Giai đoạn mớm sữa diều kéo dài khoảng 14 ngày rồi giảm dần khi chim non quen ăn hạt.',
                  'Crop-milk feeding lasts about 14 days and tapers off as chicks shift to eating grain.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q(
              'Sữa diều không lỏng trắng như sữa bò và không phải thuốc bổ cho người. Nó sệt màu vàng kem, chỉ phù hợp để nuôi chim non.',
              'Crop milk is not thin white cow\'s milk or a human tonic. It is a creamy yellow paste suited only for pigeon chicks.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Không trèo gác hay mái nhà xem tổ, không bắt chim non; phân chim có thể mang mầm bệnh nên đứng xa ngắm rồi rửa tay xà phòng.',
              'Never climb attics or roofs to see nests or grab chicks; droppings can carry germs, so watch from afar and wash hands with soap.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b8bs-c2',
              type: 'mcq',
              kind: 'real-world',
              prompt: q('Giả sử một nhóm muốn kiểm xem cho gà con ăn thêm sữa diều thì có mau lớn hơn không. Cách bố trí nào công bằng nhất?', 'Suppose a team tests whether added crop milk helps baby chickens gain weight faster. Which test setup is fairest?'),
              figure: figC2,
              options: [
                {
                  text: q('Chọn 20 gà con cùng ngày nở và cân nặng, chia 2 nhóm ở chuồng ấm và cám giống nhau, một nhóm thêm sữa diều, cân mỗi ngày 7 ngày',
                    'Match 20 chicks by hatch day and weight in 2 equal warm-coop feed groups, add crop milk to one, weigh daily 7 days'),
                  correct: true,
                  feedback: q('Giữ giống hệt ngày nở, cân nặng đầu, chuồng và khẩu phần nền giúp thấy đúng tác động của sữa diều.',
                    'Matching hatch day, starting weight, coop, and base feed isolates the effect of crop milk.')
                },
                {
                  text: q('Chọn 20 gà con bất kì từ nhiều chuồng khác nhau, nhóm thêm sữa diều đặt chỗ ấm còn nhóm kia đặt góc gió, cân sau 7 ngày',
                    'Pick 20 random chicks from different coops, keep the crop-milk group warm and the other in a draft, then weigh after 7 days'),
                  feedback: q('Hai nhóm khác nhau mấy điều? Biết mau lớn là nhờ điều nào không?', 'In how many ways do the groups differ? Can you tell which one made them grow?')
                },
                {
                  text: q('Chỉ lấy 2 gà con to khoẻ nhất cho ăn thêm sữa diều suốt 7 ngày rồi so cân nặng cuối với một con nhỏ yếu hơn không ăn thêm',
                    'Take only the 2 biggest chicks for added crop milk for 7 days and compare them with a smaller weaker chick without it'),
                  feedback: q('Hai bên lúc đầu có nặng bằng nhau không? Vài con thì đã đủ tin chưa?', 'Did both sides start at the same weight? Are a few birds enough to trust?')
                },
                {
                  text: q('Cho cả 20 gà con ăn thêm sữa diều cùng lúc suốt 7 ngày rồi hỏi người nuôi xem đàn gà có vẻ lớn nhanh hơn lứa trước không',
                    'Give all 20 chicks added crop milk for 7 days and ask the keeper if they look faster-growing than the last batch'),
                  feedback: q('Con nào cũng được ăn thêm thì lấy nhóm nào ra mà so?', 'If every bird gets the extra food, which group is left to compare with?')
                }
              ],
              explain: q(
                'Thử nghiệm công bằng cần hai nhóm xuất phát giống nhau, chỉ khác đúng yếu tố thêm sữa diều và đo cân nặng đều trong 7 ngày.',
                'A fair test starts with matched groups, changes only the added crop milk, and weighs chicks consistently over 7 days.'
              )
            }
          }
        ]
      },
      summary: {
        figure: figSummary,
        keyPoints: [
          { svg: figCropLocation, alt: altCropLoc, text: q('Cả bồ câu cha lẫn mẹ tạo sữa diều từ lớp lót trong diều.', 'Both parent pigeons make crop milk from their inner crop lining.') },
          { svg: figLiningCells, alt: altLining, text: q('Chất khô sữa diều giàu đạm (khoảng 60%) và chất béo (32–36%).', 'Dry crop milk is rich in protein (~60%) and fat (32–36%).') },
          { svg: figTimeline14, alt: altTime14, text: q('Cha mẹ mớm sữa diều khoảng 14 ngày rồi pha dần hạt mềm.', 'Parents feed crop milk about 14 days, then mix in softened grain.') },
          { svg: figBothParents, alt: altParents, text: q('Đứng xa quan sát tổ chim và luôn rửa tay xà phòng sau đó.', 'Watch nests from afar and always wash hands with soap afterward.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Ôn lại nhân tố vô sinh và nhân tố hữu sinh tác động lên sinh vật.', 'Review abiotic and biotic factors acting on organisms.') },
          { lesson: 'b8-populations-communities', note: q('Ôn lại cách các cá thể trong quần thể hợp tác và duy trì đàn.', 'Review how individuals in a population cooperate and sustain numbers.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8bs-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: q(
              'Quanh tổ bồ câu trên gác có 4 yếu tố: hạt thóc rơi, con mèo rình, nhiệt độ trên gác và đôi bồ câu khác tranh chỗ. Yếu tố nào là nhân tố vô sinh?',
              'Around an attic pigeon nest are 4 factors: spilled rice, a stalking cat, attic temperature, and a rival pigeon pair. Which is abiotic?'
            ),
            figure: figP1,
            options: [
              {
                text: q('Con mèo hay rình gần cửa gác vì nó không phải loài chim',
                  'The stalking cat near the attic door because it is not a bird'),
                feedback: q('Con mèo có ăn, có thở, có lớn lên không? Vậy nó là vật sống hay không sống?', 'Does the cat eat, breathe and grow? So is it living or non-living?')
              },
              {
                text: q('Nhiệt độ không khí trên gác vì đây là yếu tố không sống',
                  'The air temperature in the attic because it is a non-living factor'),
                correct: true,
                feedback: q('Nhiệt độ là yếu tố vật lí không sống tác động tới chim, thuộc nhân tố vô sinh.',
                  'Temperature is a non-living physical condition affecting the birds, making it abiotic.')
              },
              {
                text: q('Đôi bồ câu khác tranh chỗ làm tổ vì chúng ở ngoài ổ',
                  'The rival pigeon pair competing for a ledge because they sit outside'),
                feedback: q('Đôi chim kia có phải là vật sống không? Ở trong hay ngoài ổ có đổi được điều đó không?', 'Is the other pair living? Does being outside the nest change that?')
              },
              {
                text: q('Hạt thóc rơi dưới sân vì hạt đã tách rời khỏi cây lúa',
                  'Spilled rice grains in the yard because they fell off the plant'),
                feedback: q('Hạt thóc từ đâu mà có? Nó sinh ra từ vật sống hay vật không sống?', 'Where does rice grain come from: a living thing or a non-living one?')
              }
            ],
            explain: q(
              'Nhân tố vô sinh là các yếu tố không sống của môi trường như nhiệt độ, ánh sáng, độ ẩm. Mèo, hạt thóc và đôi bồ câu khác đều thuộc nhân tố hữu sinh.',
              'Abiotic factors are non-living environmental conditions such as temperature, light, and humidity. The cat, rice, and rival pigeons are biotic.'
            )
          },
          {
            id: 'b8bs-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Bạn Vy nói: "Chỉ bồ câu mẹ mới có sữa diều, nên nếu mất chim cha thì lượng sữa mớm cho chim non vẫn giữ nguyên." Lời bạn Vy sai ở đâu?',
              'Vy says: "Only the mother pigeon makes crop milk, so losing the father will not cut how much milk chicks get." What is wrong?'
            ),
            figure: figP2,
            options: [
              {
                text: q('Bồ câu không dùng sữa diều mà chỉ mớm nước mưa trộn hạt khô cho con ngay từ ngày nở',
                  'Pigeons do not use crop milk; they only feed rainwater mixed with dry seeds from day one'),
                feedback: q('Con đọc lại phần Vì sao: mấy ngày đầu chim non ăn thứ gì?', 'Look back at Why: what do the chicks eat in the first days?')
              },
              {
                text: q('Chỉ bồ câu cha mới tạo sữa diều còn chim mẹ chỉ ấp trứng nên mất chim cha là hết sạch sữa',
                  'Only the father makes crop milk while the mother only sits on eggs, so losing him stops all milk'),
                feedback: q('Con xem lại hình chim cha và chim mẹ: diều của ai dày lên?', 'Look at the father and mother picture again: whose crop gets thicker?')
              },
              {
                text: q('Chim non sau khi nở tự đi tìm hạt mềm ngay nên không cần cả chim cha lẫn chim mẹ mớm',
                  'Newly hatched chicks walk out to find soft seeds themselves and need neither parent to feed them'),
                feedback: q('Chim mới nở chưa có lông, chưa mở mắt. Nó tự đi kiếm ăn được không?', 'A new chick has no feathers and closed eyes. Could it go and find food?')
              },
              {
                text: q('Cả bồ câu cha lẫn mẹ đều tạo sữa diều và thay phiên mớm, nên mất chim cha sẽ hụt hẳn công nuôi',
                  'Both father and mother make crop milk and share feeding, so losing the father cuts it hard'),
                correct: true,
                feedback: q('Cả cha lẫn mẹ đều tạo sữa diều và thay phiên ấp, mớm; vắng một bên thì phần sữa giảm.', 'Both parents make crop milk and share the sitting and feeding, so losing one cuts the supply.')
              }
            ],
            explain: q(
              'Ở bồ câu, cả trống và mái đều tạo sữa diều và chia nhau việc ấp lẫn mớm con. Mất chim cha làm chim mẹ phải gánh một mình và lượng mớm giảm mạnh.',
              'In pigeons, both male and female produce crop milk and share brooding and feeding. Losing the father forces the mother to work alone and cuts feeding.'
            )
          },
          {
            id: 'b8bs-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Giả sử một người thử cho chim bồ câu non mới nở 1 ngày ăn hạt ngô nguyên khô. Điều gì dễ xảy ra nhất?',
              'Suppose someone tries feeding whole dry corn kernels to a 1-day-old pigeon chick. What is most likely to happen?'
            ),
            figure: figP3,
            options: [
              {
                text: q('Chim non khó nuốt và không tiêu hoá nổi vì hệ tiêu hoá còn rất non, chỉ hợp sữa diều mềm',
                  'The chick struggles to swallow or digest them because its young gut only handles soft crop milk'),
                correct: true,
                feedback: q('Chim non 1 ngày tuổi chỉ tiêu hoá tốt sữa diều mềm giàu dinh dưỡng, chưa xử lí được hạt cứng nguyên.',
                  'A 1-day-old chick needs soft, nutrient-rich crop milk and cannot handle whole hard kernels yet.')
              },
              {
                text: q('Chim non lớn vọt gấp đôi bình thường vì hạt ngô cứng chứa nhiều tinh bột hơn hẳn sữa diều',
                  'The chick grows twice as fast as usual because hard corn kernels hold much more starch than crop milk'),
                feedback: q('Muốn lớn nhờ hạt ngô thì trước hết nó phải làm được gì với hạt đó?', 'To grow from corn, what must the chick first be able to do with it?')
              },
              {
                text: q('Hạt ngô tự biến thành sữa diều ngay trong họng chim non chỉ sau vài phút nuốt vào',
                  'The corn kernels turn into crop milk inside the chick\'s throat within minutes of being swallowed'),
                feedback: q('Sữa diều được làm từ thứ gì, trong cơ thể con chim nào?', 'What is crop milk made from, and in which bird’s body?')
              },
              {
                text: q('Chim non lập tức mọc đủ lông cánh sớm hơn 10 ngày nhờ nhai vỡ lớp vỏ hạt ngô cứng',
                  'The chick immediately grows full wing feathers 10 days early from chewing the hard corn shells'),
                feedback: q('Con có thấy chim nào có răng để nhai vỡ hạt chưa?', 'Have you ever seen a bird with teeth for crushing grain?')
              }
            ],
            explain: q(
              'Chim non 1 ngày tuổi chưa có khả năng nuốt hay tiêu hoá hạt ngô nguyên cứng. Cha mẹ luôn mớm sữa diều mềm trước rồi mới pha dần hạt làm mềm.',
              'A 1-day-old chick cannot swallow or digest whole hard corn. Parents always feed soft crop milk first before gradually mixing in softened grain.'
            )
          },
          {
            id: 'b8bs-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Giả sử một con bồ câu non nặng 20 g lúc mới nở và đạt 100 g sau 5 ngày. Trung bình mỗi ngày nó tăng thêm bao nhiêu phần trăm khối lượng lúc mới nở?',
              'Suppose a pigeon chick weighs 20 g at hatch and reaches 100 g after 5 days. On average, by what percent of its hatch weight does it gain each day?'
            ),
            figure: figP4,
            answer: 80,
            tolerance: 0,
            unit: q('%', '%'),
            hint: q('Đề hỏi phần tăng của mấy ngày? So phần tăng đó với cân nặng lúc nào?', 'How many days of gain does the question ask for? Which weight do you compare it with?'),
            wrongFeedback: q(
              'Chưa khớp. Con đã trừ đi khối lượng lúc mới nở rồi chia đều cho số ngày trước khi tính phần trăm chưa?',
              'Not quite. Did you subtract the hatch weight and divide by the days before finding the percentage?'
            ),
            commonErrors: [
              {
                value: 100,
                feedback: q('Lúc mới nở nó đã nặng sẵn rồi. Phần ấy có phải là tăng thêm không?', 'It already had some weight at hatching. Does that part count as gain?')
              },
              {
                value: 16,
                feedback: q('Số con vừa ra tính bằng gam hay bằng phần trăm?', 'Is the number you found in grams or in percent?')
              },
              {
                value: 400,
                feedback: q('Con tính cho mấy ngày? Đề hỏi cho mấy ngày?', 'How many days does your number cover? How many does the question ask about?')
              }
            ],
            explain: q(
              'Tổng tăng trong 5 ngày là 100 − 20 = 80 g, nên trung bình mỗi ngày tăng 80 / 5 = 16 g. So với 20 g lúc mới nở, mỗi ngày tăng 16 / 20 = 80%.',
              'Total gain over 5 days is 100 − 20 = 80 g, so daily gain averages 80 / 5 = 16 g. Compared with 20 g at hatch, that is 16 / 20 = 80% per day.'
            )
          },
          {
            id: 'b8bs-p5',
            type: 'order',
            kind: 'explain',
            prompt: q(
              'Xếp 5 giai đoạn nuôi con của đôi bồ câu theo đúng thứ tự thời gian từ lúc ấp trứng tới khi chim non tự kiếm ăn.',
              'Put these 5 stages of raising pigeon chicks in time order from incubating eggs to chicks feeding themselves.'
            ),
            figure: figP5,
            items: [
              { text: q('Chim cha và chim mẹ thay phiên nhau ấp trứng trong ổ', 'Father and mother pigeons take turns incubating the eggs') },
              { text: q('Lớp lót trong diều của cả cha lẫn mẹ bắt đầu dày lên trước ngày nở', 'The inner crop lining of both parents thickens before hatching') },
              { text: q('Trứng nở và chim non được cha mẹ mớm sữa diều nguyên chất', 'Eggs hatch and parents feed the chicks pure crop milk') },
              { text: q('Cha mẹ pha dần hạt đã làm mềm vào khẩu phần mớm cho con', 'Parents gradually mix softened grain into the chicks\' meals') },
              { text: q('Chim non đủ lông cứng cáp và tự mổ hạt ăn độc lập', 'Chicks fledge and peck grain on their own') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q(
              'Đôi chim ấp trứng trước; gần ngày nở lớp lót diều dày lên tạo sữa diều; chim non mới nở ăn sữa diều, rồi ăn pha hạt mềm và sau cùng tự mổ hạt.',
              'Parents incubate first; just before hatching the crop lining thickens; chicks eat pure crop milk, then mixed softened grain, and finally peck grain alone.'
            )
          },
          {
            id: 'b8bs-p6',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử đôi bồ câu cần chỗ làm tổ cao ít nhất 4 m để tránh mèo và cách bãi hạt tối đa 120 m để tiện mớm con. Theo bảng, chỗ nào đạt cả hai mức?',
              'Suppose a pigeon pair needs a nest at least 4 m high to avoid cats and within 120 m of grain to feed chicks easily. Which spot fits both?'
            ),
            figure: figP6,
            options: [
              {
                text: q('Chỗ A vì cao 6 m rất kín gió dù cách bãi hạt 900 m',
                  'Spot A because 6 m is very high even if grain is 900 m away'),
                feedback: q('Chỗ A cao đủ rồi. Còn đường đi kiếm hạt thì sao?', 'Spot A is high enough. What about the trip to the grain?')
              },
              {
                text: q('Chỗ B vì rất gần bãi hạt chỉ 20 m dù chỉ cao 1 m',
                  'Spot B because grain is just 20 m away even though height is 1 m'),
                feedback: q('Chỗ B gần hạt rồi. Con mèo có leo tới được không?', 'Spot B is close to grain. Could the cat reach it?')
              },
              {
                text: q('Chỗ C vì cao 5 m và cách bãi hạt 80 m đều đạt mức', 'Spot C because 5 m high and 80 m from the grain both pass'),
                correct: true,
                feedback: q('Chỗ C thoả cả hai điều kiện: cao 5 m (đạt từ 4 m) và cách hạt 80 m (trong mức 120 m).',
                  'Spot C meets both rules: 5 m high (at least 4 m) and 80 m to grain (within 120 m).')
              },
              {
                text: q('Chỗ D vì cao 2 m dễ bay xuống và cách bãi hạt 500 m',
                  'Spot D because 2 m is easy to reach and grain is 500 m away'),
                feedback: q('Con so từng số của chỗ D với hai điều kiện: số nào đạt?', 'Compare each number of spot D with the two rules: which one passes?')
              }
            ],
            explain: q(
              'Kiểm từng hàng: chỉ chỗ C cao 5 m (từ 4 m trở lên) và cách bãi hạt 80 m (không quá 120 m). Ba chỗ kia đều thiếu ít nhất một điều kiện.',
              'Checking each row: only Spot C is 5 m high (at least 4 m) and 80 m from grain (within 120 m). The other three miss at least one rule.'
            )
          }
        ]
      },
      apply: {
        intro: q(
          'Dùng kiến thức về sữa diều và nhân tố sinh thái để giải quyết ba tình huống giả sử dưới đây.',
          'Use what you learned about crop milk and ecological factors to tackle these three supposed scenarios.'
        ),
        questions: [
          {
            id: 'b8bs-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử hai gian gác cùng giống và hạt, nhưng gác phải đông người nên chim non còi hơn. Để kiểm tra có phải do bị động làm mớm ít, cách nào tốt nhất?',
              'Suppose two attics share breed and grain, yet chicks in the busy right attic are stunted. What is the best test to check if disturbance cuts feeding?'
            ),
            figure: figA1,
            options: [
              {
                text: q('Đổi loại hạt mới đắt tiền hơn cho cả hai gác rồi xem gác phải có béo lên không',
                  'Switch both attics to pricier grain and check whether the right attic chicks fatten up'),
                feedback: q('Đổi hạt thì người ta có còn ra vào như cũ không? Vậy con biết thêm điều gì?', 'If the grain changes, do people still walk in and out? So what would you learn?')
              },
              {
                text: q('Chuyển hết chim non ở gác phải sang gác trái rồi đóng cửa gác phải trong 3 ngày',
                  'Move all chicks from the right attic to the left attic and shut the right attic for 3 days'),
                feedback: q('Dời hết tổ đi rồi thì ở gác phải còn gì để so?', 'Once every nest is moved, what is left in the right loft to compare?')
              },
              {
                text: q('Tắt hết đèn ở gác phải vào ban ngày để người lạ không nhìn thấy tổ chim non nữa',
                  'Turn off all lights in the right attic by day so strangers cannot see the nests anymore'),
                feedback: q('Tắt đèn thì tiếng chân người có hết không? Con vừa đổi thêm điều gì nữa?', 'Do footsteps stop when the lights are off? What else did you just change?')
              },
              {
                text: q('Chặn người ra vào một nửa tổ gác phải, giữ nguyên nửa kia, đếm mớm và cân con mỗi ngày',
                  'Block entry to half the right-attic nests, leave half as is, count feeds and weigh daily'),
                correct: true,
                feedback: q('Chia đôi ngay trong gác phải giúp so trực tiếp nửa yên tĩnh với nửa đông người trên cùng điều kiện.',
                  'Splitting the right attic directly compares quiet versus disturbed nests under matching conditions.')
              }
            ],
            explain: q(
              'Khi giữ nguyên giống, hạt và vị trí gác phải mà chỉ chặn người ra vào ở một nửa số tổ, ta đo trực tiếp được sự khác biệt về số lượt mớm và cân nặng chim non.',
              'Keeping breed, grain, and attic fixed while blocking entry to half the nests directly tests how disturbance changes feeding counts and chick weight.'
            )
          },
          {
            id: 'b8bs-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử con muốn kiểm chứng xem trời nắng nóng có làm chim cha mẹ mớm con ít lượt hơn ngày mát không. Cách ghi chép nào đáng tin nhất?',
              'Suppose you want to test whether hot weather makes parent pigeons feed chicks fewer times than cool days. Which recording plan is most reliable?'
            ),
            figure: figA2,
            options: [
              {
                text: q('Đếm 1 cặp vào buổi sáng trời mát rồi đếm 1 cặp khác vào buổi trưa nắng gắt một ngày duy nhất',
                  'Count 1 pair on a cool morning and a different pair at hot noon on a single day'),
                feedback: q('Hai lần đếm khác nhau mấy điều? Một ngày đã đủ tin chưa?', 'In how many ways do the two counts differ? Is one day enough to trust?')
              },
              {
                text: q('Theo dõi cùng các cặp, cùng tuổi con, hạt và khung giờ, đếm mớm qua nhiều ngày mát và ngày nóng',
                  'Track the same pairs, chick age, grain, and time slot, counting feeds over cool and hot days'),
                correct: true,
                feedback: q('Giữ cố định cặp chim, tuổi con, hạt và khung giờ qua nhiều ngày giúp so sánh nhiệt độ công bằng.',
                  'Holding pairs, chick age, grain, and time window steady across many days fairly isolates temperature.')
              },
              {
                text: q('Chỉ nhìn lượng hạt còn dư trong máng vào cuối ngày nóng rồi suy ra chim cha mẹ mớm ít hơn',
                  'Look only at leftover grain in the tray at the end of a hot day and assume parents fed less'),
                feedback: q('Hạt còn dư nhiều có chắc là do mớm ít không? Còn lí do nào khác?', 'Does leftover grain prove less feeding? What else could explain it?')
              },
              {
                text: q('Hỏi cảm giác của hai người sống gần chuồng xem họ thấy chim bay về tổ buổi nóng có thưa hơn không',
                  'Ask two neighbors near the coop whether they feel pigeons fly back to nests less often on hot days'),
                feedback: q('Nhớ lại thì có chắc bằng đếm không?', 'Is memory as reliable as counting?')
              }
            ],
            explain: q(
              'Muốn kiểm chứng ảnh hưởng của nhiệt độ, cần giữ nguyên cặp chim, tuổi chim non, nguồn hạt và khung giờ quan sát, rồi đếm lặp lại qua nhiều ngày mát và ngày nóng.',
              'To test temperature\'s effect, keep pairs, chick age, grain, and time window constant, then count feedings repeatedly across multiple cool and hot days.'
            )
          },
          {
            id: 'b8bs-a3',
            type: 'open',
            kind: 'explain',
            prompt: q(
              'Em nhỏ nhà con thấy tổ bồ câu trên gác liền đòi trèo lên bắt chim non xuống cho uống sữa bò hộp. Con sẽ nói với em điều gì và xử lí ra sao?',
              'Your younger sibling spots a pigeon nest in the attic and wants to climb up, grab a chick, and feed it cow\'s milk. What do you say and do?'
            ),
            figure: figA3,
            points: [
              q('Ngăn em trèo gác và không bắt chim non vì dễ ngã và làm chim cha mẹ hoảng sợ', 'Stop them climbing or grabbing chicks due to fall risk and scaring parents'),
              q('Giải thích sữa bò không phải sữa diều nên không hợp với chim non bồ câu', 'Explain cow\'s milk is not crop milk and does not suit pigeon chicks'),
              q('Chỉ đứng từ xa quan sát; nếu thấy chim non rơi xuống đất thì báo người lớn xử lí', 'Watch from afar only; tell an adult if a chick ever falls to the ground')
            ],
            model: q(
              'Mình ngăn em không trèo gác hay bắt chim non vì dễ té ngã và làm chim cha mẹ hoảng sợ bỏ mớm. Mình giải thích sữa bò không giống sữa diều nên không cho chim non uống được. Mình chỉ đứng xa ngắm, rửa tay sau khi xem và báo người lớn nếu thấy chim rơi.',
              'I stop my sibling from climbing or grabbing chicks because of fall risk and scaring the parents away. I explain cow\'s milk is not crop milk and is unsafe for chicks. We only watch from afar, wash hands afterward, and call an adult if a chick falls.'
            ),
            explain: q(
              'Câu trả lời cần nêu đủ ba ý: ngăn trèo gác hay bắt chim non, giải thích sữa bò không phải sữa diều, và chỉ đứng xa quan sát hoặc báo người lớn nếu chim rơi.',
              'A good answer covers three points: stop climbing or grabbing chicks, explain cow\'s milk is not crop milk, and watch from afar or tell an adult if a chick falls.'
            )
          }
        ],
        mission: q(
          'Đứng dưới sân an toàn 15 phút buổi sáng và 15 phút buổi chiều, đếm số chim bay qua, ghi chúng đang ăn hay tha gì, lập bảng 2 buổi rồi viết 2 câu đoán con nào đang nuôi con và dựa vào dấu hiệu nào.',
          'Stand safely in the yard for 15 min in the morning and 15 min in the afternoon, count passing birds, note what they eat or carry, make a 2-session table, and write 2 sentences guessing which are raising chicks and from what signs.'
        )
      },
      review: {
        cards: [
          {
            id: 'b8bs-r1',
            front: q('Sữa diều bồ câu được tạo ra ở đâu?', 'Where is pigeon crop milk made?'),
            back: q('Từ lớp lót trong diều nằm phía trước cổ của cả bồ câu cha lẫn mẹ.', 'From the inner lining of the crop at the front of the neck in both father and mother pigeons.')
          },
          {
            id: 'b8bs-r2',
            front: q('Thành phần nổi bật trong chất khô của sữa diều là gì?', 'What stands out in the dry weight of crop milk?'),
            back: q('Khoảng 60% đạm và 32–36% chất béo, giúp chim non lớn rất nhanh.', 'About 60% protein and 32–36% fat, helping chicks grow rapidly.')
          },
          {
            id: 'b8bs-r3',
            front: q('Giai đoạn mớm sữa diều kéo dài khoảng bao lâu?', 'About how long does crop-milk feeding last?'),
            back: q('Khoảng 14 ngày đầu, giảm dần khi cha mẹ pha thêm hạt đã làm mềm.', 'About the first 14 days, tapering off as parents mix in softened grain.')
          },
          {
            id: 'b8bs-r4',
            front: q('Vì sao một ổ bồ câu thường chỉ có 2 trứng?', 'Why does a pigeon clutch usually have only 2 eggs?'),
            back: q('Ít con giúp cả chim cha lẫn mẹ tạo đủ sữa diều để mớm kịp.', 'A small clutch lets both parents produce enough crop milk to feed them.')
          },
          {
            id: 'b8bs-r5',
            front: q('Thấy tổ chim bồ câu trên cao cần giữ quy tắc an toàn nào?', 'What safety rule applies when you spot a high pigeon nest?'),
            back: q('Không trèo cao hay bắt chim non; đứng xa ngắm và rửa tay xà phòng sau đó.', 'Do not climb up or grab chicks; watch from afar and wash hands with soap afterward.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
