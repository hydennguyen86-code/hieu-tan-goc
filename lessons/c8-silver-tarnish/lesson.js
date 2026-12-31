/*
 * c8-silver-tarnish — Nhẫn bạc để lâu: sao đang sáng lại hoá đen?
 * Mở rộng cho Phản ứng hoá học, Tốc độ phản ứng và Tính theo phương trình hoá học (KHTN 8).
 *
 * Nguồn đã đọc (2026-12-31):
 * - Canadian Conservation Institute, Understanding how silver objects tarnish,
 *   https://www.canada.ca/en/conservation-institute/services/preventive-conservation/guidelines-collections/metal-objects/understanding-silver-tarnish.html [trích]:
 *   silver sulfide do khí chứa lưu huỳnh, phổ biến nhất là hydrogen sulfide (trứng luộc cũng toả ra);
 *   10–100 nm đổi từ vàng qua nâu đỏ tới xanh, trên khoảng 100 nm thì đen;
 *   bảo tàng mất vài tháng tới vài năm; bạc 925 xỉn mau hơn bạc nguyên chất vì có đồng; ẩm hơn thì mau hơn.
 * - Canadian Conservation Institute, Caring for metal objects,
 *   https://www.canada.ca/en/conservation-institute/services/preventive-conservation/guidelines-collections/metal-objects.html [trích]:
 *   nguồn khí chứa lưu huỳnh trong nhà có trứng, cao su, keo động vật, đất nặn.
 * - Canadian Conservation Institute, CCI Notes 9/11,
 *   https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/precipitated-calcium-carbonate-silver-polish.html [trích]:
 *   mỗi lần chùi lớp xỉn là mất phần bạc đã phản ứng.
 * - Video VI (verified 2027-01-01): Hóa học ABC, https://www.youtube.com/watch?v=SP5_jjyU5Qk [đọc trọn lời thoại, tiếng Việt; chỉ coi, không làm theo].
 * - Video EN (verified 2027-01-01): Atom to Alloy, https://www.youtube.com/watch?v=nPf4_3m1b8Q [đọc trọn lời thoại, tiếng Anh].
 *
 * Các con số mô hình trong Trò 1 và bài tập có ghi rõ "giả sử".
 * Toàn bộ hình vẽ SVG và câu hỏi được soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, D = KL.widgets['c8-silver-tarnish/lab'].model.draw;

  var INK = '#0f172a', SLATE = '#64748b', DARK_BOX = '#475569',
    SILVER = '#e2e8f0', TARNISH = '#0f172a',
    SULFUR = '#eab308', WATER = '#7dd3fc',
    BLUE = '#2563eb', RED = '#dc2626', GREEN = '#15803d', AMBER = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mol|nm|%|tháng|ngày|giờ|năm|câu|miếng|món)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|mol|nm|%|months?|days?|hours?|years?|cases?|pieces?)(?![a-z²³])/g, '$1\u00a0$2');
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
  var figHook = fig(box(400, 232,
    D.ring(98, 102, 34) +
    go(152, 102, 198, 102, SLATE, 4) +
    D.ring(250, 102, 34, { tarnish: 'black' }) +
    same(342, 110, '?', RED, 44) +
    lab(98, 186, 'lúc cất', 'stored', SLATE) +
    lab(250, 186, 'lâu ngày', 'years later', TARNISH)
  ), q('Chiếc nhẫn bạc sáng lúc cất trong tủ và mũi tên sang chiếc nhẫn hoá đen kèm dấu hỏi.', 'A shiny silver ring when stored with an arrow to a blackened ring and a question mark.'));

  var figGasMeet = box(400, 218,
    D.ring(108, 94, 30) +
    D.sulfurDots([[170, 62], [190, 92], [174, 120], [212, 76], [208, 112]]) +
    go(232, 94, 272, 94, SLATE, 4) +
    D.ring(316, 94, 30, { tarnish: 'black' }) +
    lab(108, 174, 'bạc sạch', 'clean silver', SLATE) +
    lab(300, 174, 'lớp xỉn đen', 'black tarnish', TARNISH)
  );

  var figThinFilm = box(400, 218,
    D.rect(38, 76, 324, 58, SILVER, SLATE, 2.2, 6) +
    D.rect(38, 66, 324, 10, TARNISH, TARNISH, 1.4, 3) +
    D.sulfurDots([[96, 38], [200, 32], [304, 38]]) +
    lab(118, 174, 'bạc bên dưới', 'silver below', SLATE) +
    lab(300, 174, 'lớp rất mỏng', 'very thin', TARNISH)
  );

  var figColorThick = box(400, 218,
    D.ring(82, 92, 26, { tarnish: 'yellow' }) +
    go(122, 92, 152, 92, SLATE, 4) +
    D.ring(196, 92, 26, { tarnish: 'brown' }) +
    go(236, 92, 266, 92, SLATE, 4) +
    D.ring(312, 92, 26, { tarnish: 'black' }) +
    lab(82, 174, 'vàng', 'yellow', AMBER) +
    lab(196, 174, 'nâu', 'brown', '#78350f') +
    lab(312, 174, 'đen', 'black', TARNISH)
  );

  var fig925 = box(400, 218,
    D.rect(36, 62, 300, 56, SILVER, SLATE, 2, 6) +
    D.rect(336, 62, 28, 56, '#fdba74', '#ea580c', 2, 4) +
    lab(168, 174, '92,5% bạc', '92.5% silver', INK) +
    lab(336, 174, '7,5%', '7.5%', '#ea580c')
  );

  var figRealNum = box(400, 208,
    lab(200, 26, 'Hai số thật có nguồn', 'Two sourced facts', INK) +
    D.rect(20, 62, 360, 58, '#fef9c3', AMBER, 2, 10) +
    lab(200, 86, '10–100 nm: vàng→xanh', '10–100 nm: yellow→blue', INK) +
    D.rect(20, 132, 360, 58, '#e0f2fe', BLUE, 2, 10) +
    lab(200, 154, 'Bảo tàng: tháng tới năm', 'Museums: months–years', INK)
  );

  var figSummary = fig(box(400, 224,
    D.ring(112, 96, 30) +
    D.sulfurDots([[168, 72], [182, 98], [166, 118]]) +
    go(198, 96, 240, 96, SLATE, 4) +
    D.ring(296, 96, 30, { tarnish: 'black' }) +
    lab(112, 178, 'bạc + khí S', 'silver + S gas', INK) +
    lab(296, 178, 'lớp xỉn đen', 'silver sulfide', TARNISH)
  ), q('Sơ đồ tổng hợp: bạc sạch gặp khí chứa lưu huỳnh và oxygen tạo lớp silver sulfide màu đen.', 'Summary diagram: clean silver meeting sulfur-containing gas and oxygen forms black silver sulfide.'));

  var altGas = q('Nhẫn bạc sạch gặp các chấm khí chứa lưu huỳnh tạo thành lớp xỉn màu đen.', 'A clean silver ring meeting yellow sulfur-gas dots forms a black tarnish layer.');
  var altThin = q('Lớp silver sulfide màu đen rất mỏng bám ngay trên mặt khối bạc sạch bên dưới.', 'A very thin black silver sulfide layer sitting right on top of clean silver.');
  var altColor = q('Ba chiếc nhẫn đổi màu theo độ dày lớp xỉn: vàng, nâu rồi đen.', 'Three rings changing colour as tarnish thickens: yellow, brown, then black.');
  var alt925 = q('Thanh tỉ lệ bạc 925 gồm 92,5 phần trăm bạc xám sáng và 7,5 phần trăm chủ yếu là đồng.', 'Bar showing 925 sterling silver: 92.5 percent light-grey silver and 7.5 percent mostly copper.');
  var altReal = q('Hai số thật từ Viện Bảo tồn Canada: lớp xỉn 10 đến 100 nanômét đổi màu và trong bảo tàng mất vài tháng tới vài năm.', 'Two facts from Canadian Conservation Institute: 10 to 100 nm colour shift and months to years in museums.');

  /* ===== Question SVGs ===== */
  var figC1 = fig(box(400, 224,
    D.rect(24, 34, 152, 116, '#ffffff', DARK_BOX, 2.2, 10) +
    D.spoon(74, 102, 0.9, { tarnish: 'yellow' }) +
    '<ellipse cx="134" cy="96" rx="22" ry="28" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    D.rect(224, 34, 152, 116, '#ffffff', DARK_BOX, 2.2, 10) +
    D.spoon(300, 102, 0.9) +
    same(200, 96, '?', RED, 36) +
    lab(100, 180, 'cạnh trứng', 'by egg', AMBER) +
    lab(300, 180, 'hộp trống?', 'empty box?', SLATE)
  ), q('Hai hộp kín: hộp trái có muỗng bạc xỉn vàng cạnh trứng luộc, hộp phải chỉ có muỗng bạc sáng kèm dấu hỏi.', 'Two sealed boxes: left holds a yellowed silver spoon beside a boiled egg, right holds a shiny spoon alone, with a question mark.'));

  var figC2 = fig(box(400, 224,
    D.rect(24, 34, 152, 116, '#ffffff', DARK_BOX, 2.2, 10) +
    D.rect(52, 78, 22, 42, SILVER, SLATE, 1.8, 3) +
    D.rect(86, 78, 22, 42, SILVER, SLATE, 1.8, 3) +
    D.rect(120, 78, 22, 42, SILVER, SLATE, 1.8, 3) +
    D.waterDots([[54, 54], [98, 52], [142, 58]]) +
    D.rect(224, 34, 152, 116, '#ffffff', DARK_BOX, 2.2, 10) +
    D.rect(252, 78, 22, 42, SILVER, SLATE, 1.8, 3) +
    D.rect(286, 78, 22, 42, SILVER, SLATE, 1.8, 3) +
    D.rect(320, 78, 22, 42, SILVER, SLATE, 1.8, 3) +
    same(200, 96, '?', RED, 36) +
    lab(100, 180, 'hộp ẩm', 'humid box', BLUE) +
    lab(300, 180, 'hộp khô?', 'dry box?', SLATE)
  ), q('Hộp ẩm có chấm hơi nước và hộp khô, mỗi hộp ba miếng bạc sáng cùng cỡ kèm dấu hỏi.', 'A humid box with light-blue vapour dots and a dry box, each holding three matching silver strips, with a question mark.'));

  var figP1 = fig(box(400, 224,
    D.ring(102, 96, 30, { tarnish: 'black' }) +
    D.dot(86, 82, 5, '#334155') + D.dot(118, 108, 5, '#334155') +
    D.ring(298, 96, 30, { tarnish: 'black' }) +
    same(200, 104, '?', RED, 40) +
    lab(102, 180, 'dính lọ nghẹ', 'soot coated', SLATE) +
    lab(298, 180, 'để tủ lâu?', 'old in box?', TARNISH)
  ), q('Hai chiếc nhẫn nhìn đều đen: trái dính lọ nghẹ, phải để tủ lâu ngày, ở giữa là dấu hỏi.', 'Two black-looking rings: left coated in soot, right stored for years, with a question mark between them.'));

  var figP2 = fig(box(400, 224,
    D.ring(104, 96, 30, { tarnish: 'black' }) +
    go(152, 96, 206, 96, SLATE, 4) +
    D.ring(258, 96, 30) +
    same(342, 104, '?', RED, 40) +
    lab(104, 180, 'trước chùi', 'before rub', TARNISH) +
    lab(258, 180, 'chùi sạch?', 'polished?', SLATE)
  ), q('Nhẫn bạc đen chuyển sang nhẫn sáng sau khi chùi bóng kèm dấu hỏi có mất bạc không.', 'A blackened ring arrowed to a shiny polished ring with a question mark about whether silver is lost.'));

  var figP3 = fig(box(400, 224,
    D.rect(72, 34, 152, 118, '#f1f5f9', DARK_BOX, 2.2, 10) +
    D.path('M72,54 H224', BLUE, 3) +
    D.ring(148, 102, 28) +
    same(320, 104, '?', RED, 40) +
    lab(200, 180, 'sau 1 năm?', 'after 1 year?', INK)
  ), q('Nhẫn bạc sáng bọc trong túi kín đã ép hết khí, bên cạnh là dấu hỏi sau 1 năm.', 'A shiny silver ring sealed in an air-pressed bag, with a question mark for after 1 year.'));

  var figP4 = fig(box(400, 240,
    D.rect(18, 18, 172, 66, '#ffffff', DARK_BOX, 1.6, 8) +
    D.rect(210, 18, 172, 66, '#ffffff', DARK_BOX, 1.6, 8) +
    D.rect(18, 98, 172, 66, '#ffffff', DARK_BOX, 1.6, 8) +
    D.rect(210, 98, 172, 66, '#ffffff', DARK_BOX, 1.6, 8) +
    lab(104, 44, '2,16 g Ag', '2.16 g Ag', INK) +
    same(296, 58, 'Ag = 108', INK, 22) +
    same(104, 138, 'S = 32', INK, 22) +
    same(296, 138, '4Ag → 2Ag₂S', INK, 22) +
    lab(200, 194, 'sinh ? g Ag₂S', 'forms ? g Ag₂S', RED)
  ), q('Bốn ô dữ kiện: 2,16 g Ag, Ag = 108, S = 32, tỉ lệ 4Ag tạo 2Ag2S và dấu hỏi số gam Ag2S sinh ra.', 'Four data boxes: 2.16 g Ag, Ag = 108, S = 32, ratio 4Ag to 2Ag2S, and a question mark for grams of Ag2S.'));

  var figP5 = fig(box(400, 168,
    D.rect(18, 34, 62, 54, '#ffffff', DARK_BOX, 1.8, 8) +
    D.rect(94, 34, 62, 54, '#ffffff', DARK_BOX, 1.8, 8) +
    D.rect(170, 34, 62, 54, '#ffffff', DARK_BOX, 1.8, 8) +
    D.rect(246, 34, 62, 54, '#ffffff', DARK_BOX, 1.8, 8) +
    D.rect(322, 34, 62, 54, '#ffffff', DARK_BOX, 1.8, 8) +
    same(49, 126, '1', INK, 24) +
    same(125, 126, '2', INK, 24) +
    same(201, 126, '3', INK, 24) +
    same(277, 126, '4', INK, 24) +
    same(353, 126, '5', INK, 24)
  ), q('Năm ô trống đánh số từ 1 đến 5 để sắp thứ tự năm chặng chiếc nhẫn hoá đen.', 'Five empty numbered boxes from 1 to 5 to order the five stages of a ring turning black.'));

  var figP6 = fig(box(400, 274,
    lab(56, 26, 'Chỗ', 'Spot', INK) +
    lab(176, 26, 'Độ ẩm (%)', 'Humid (%)', INK) +
    lab(314, 26, 'Khí S (%)', 'S gas (%)', INK) +
    D.rect(20, 62, 360, 36, '#ffffff', DARK_BOX, 1.4, 6, ' class="spot-row" data-spot="A" data-hum="30" data-gas="150"') +
    D.rect(20, 102, 360, 36, '#ffffff', DARK_BOX, 1.4, 6, ' class="spot-row" data-spot="B" data-hum="85" data-gas="5"') +
    D.rect(20, 142, 360, 36, '#ffffff', DARK_BOX, 1.4, 6, ' class="spot-row" data-spot="C" data-hum="40" data-gas="10"') +
    D.rect(20, 182, 360, 36, '#ffffff', DARK_BOX, 1.4, 6, ' class="spot-row" data-spot="D" data-hum="70" data-gas="100"') +
    same(56, 88, 'A', INK, 22) + same(176, 88, '30', INK, 22) + same(314, 88, '150', INK, 22) +
    same(56, 128, 'B', INK, 22) + same(176, 128, '85', INK, 22) + same(314, 128, '5', INK, 22) +
    same(56, 168, 'C', INK, 22) + same(176, 168, '40', INK, 22) + same(314, 168, '10', INK, 22) +
    same(56, 208, 'D', INK, 22) + same(176, 208, '70', INK, 22) + same(314, 208, '100', INK, 22) +
    lab(200, 240, 'Chọn chỗ nào?', 'Which spot fits?', RED)
  ), q('Bảng bốn chỗ cất bạc A, B, C, D với hai cột độ ẩm phần trăm và khí chứa lưu huỳnh phần trăm.', 'Table of four storage spots A, B, C, D showing percent humidity and percent sulfur gas.'));

  var figA1 = fig(box(400, 224,
    D.rect(24, 34, 152, 116, '#ffffff', DARK_BOX, 2.2, 10) +
    D.ring(74, 96, 24, { tarnish: 'black' }) +
    D.dot(132, 92, 16, 'none', AMBER, 3.2) +
    D.dot(138, 104, 14, 'none', '#b45309', 3.2) +
    D.rect(224, 34, 152, 116, '#ffffff', DARK_BOX, 2.2, 10) +
    D.ring(300, 96, 24) +
    same(200, 96, '?', RED, 36) +
    lab(100, 180, 'có dây thun', 'with bands', AMBER) +
    lab(300, 180, 'hộp trống?', 'empty box?', SLATE)
  ), q('Hộp trái có lắc bạc đen cạnh mớ dây thun cao su, hộp phải có lắc bạc sáng và dấu hỏi.', 'Left box holds a blackened silver bangle beside rubber bands, right box holds a bright bangle, with a question mark.'));

  var figA2 = fig(box(400, 224,
    D.rect(36, 34, 328, 116, '#ffffff', DARK_BOX, 2.2, 10) +
    D.rect(74, 62, 40, 62, SILVER, SLATE, 2, 4) +
    D.rect(128, 62, 40, 62, SILVER, SLATE, 2, 4) +
    D.rect(232, 62, 40, 62, SILVER, SLATE, 2, 4) +
    D.rect(286, 62, 40, 62, SILVER, SLATE, 2, 4) +
    same(200, 100, '?', RED, 36) +
    lab(120, 180, 'bạc 925', '925 silver', INK) +
    lab(280, 180, 'bạc nguyên?', 'pure silver?', SLATE)
  ), q('Cùng một hộp đựng các miếng bạc 925 và bạc gần nguyên chất cùng cỡ kèm dấu hỏi cách so công bằng.', 'One box holding equal-sized pieces of 925 silver and nearly pure silver with a question mark about a fair test.'));

  var figA3 = fig(box(400, 224,
    D.ring(126, 98, 32, { tarnish: 'black' }) +
    D.dot(268, 74, 22, '#f1f5f9', SLATE, 2) +
    D.path('M246,120 Q268,98 290,120', SLATE, 2.2) +
    same(200, 100, '?', RED, 38) +
    lab(200, 180, 'lắc đen có bệnh?', 'black means ill?', INK)
  ), q('Chiếc lắc bạc bị đen bên cạnh em nhỏ đang lo lắng và dấu hỏi.', 'A blackened silver bangle next to a worried younger sibling with a question mark.'));

  /* ===== Lesson Object ===== */
  KL.registerLesson({
    version: 1,
    id: 'c8-silver-tarnish',
    minutes: 30,
    title: q('Nhẫn bạc để lâu: sao đang sáng lại hoá đen?', 'Old silver: why does a shiny ring turn black?'),
    summary: q(
      'Mở rộng Phản ứng hoá học và Tính theo phương trình: nằm yên trong tủ, lớp đen trên bạc từ đâu ra?',
      'An extension of Chemical Reactions: sitting still in a drawer, where does silver\'s black layer come from?'
    ),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('silver sulfide', 'silver sulfide'),
      q('khí chứa lưu huỳnh', 'sulfur-containing gas'),
      q('tốc độ phản ứng', 'reaction rate'),
      q('bạc 925', '925 sterling silver'),
      q('khối lượng mol', 'molar mass')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Hóa học ABC', verified: '2027-01-01',
        title: q('Tại sao bạc bị đen? (chỉ coi, không làm theo)', 'Why does silver turn black? (in Vietnamese; watch only, do not try)'),
        url: 'https://www.youtube.com/watch?v=SP5_jjyU5Qk'
      },
      {
        kind: 'video', lang: 'en', source: 'Atom to Alloy', verified: '2027-01-01',
        title: q('Vì sao bạc bị xỉn màu? (tiếng Anh)', 'Why does silver tarnish?'),
        url: 'https://www.youtube.com/watch?v=nPf4_3m1b8Q'
      }
    ],
    steps: {
      hook: {
        scenario: q(
          'Tết này má mở hộc tủ lấy chiếc nhẫn bạc hồi cưới. Lúc cất nó sáng trưng, giờ thì xỉn vàng, có chỗ đen thui, y như dính lọ nghẹ. Con lấy nước rửa, đen vẫn còn đen. Má nói nhẫn nằm trong tủ có ai đụng tới đâu.',
          'This Tet, Mum opens a drawer to take out her wedding silver ring. Stored bright and shiny, it is now dull yellow and blackened like soot. Washing with water leaves the black untouched, even though nobody touched it.'
        ),
        prompt: q(
          'Không ai làm dơ mà rửa nước cũng không trôi, theo con lớp đen trên chiếc nhẫn bạc ở đâu ra?',
          'Nobody got it dirty and water will not wash it off—where do you think the black layer on the silver ring came from?'
        ),
        figure: figHook,
        options: [
          { text: q('Bụi trong hộc tủ bám lâu ngày thành mảng đen dày khó chùi bằng nước thường', 'Drawer dust settled over the years into a thick black crust water cannot rinse') },
          { text: q('Bạc bị gỉ nâu đen giống hệt đinh sắt vì nằm trong hộc tủ gỗ tối tăm', 'Silver rusted just like an iron nail because it lay inside a dark wooden drawer') },
          { text: q('Bạc phản ứng với khí chứa lưu huỳnh và oxygen tạo lớp chất đen mới', 'Silver reacted with sulfur-containing gas and oxygen to form a new black layer') },
          { text: q('Hộc tủ kín thiếu ánh sáng làm lớp bạc tự đổi màu xám đen từ bên trong', 'Lack of light in the closed drawer made silver turn dark grey from inside') }
        ],
        answer: 2,
        reveal: q(
          'Không khí quanh mình có lẫn rất ít khí chứa lưu huỳnh. Bạc gặp khí ấy và oxygen thì phản ứng, tạo lớp silver sulfide màu đen bám chặt ngay trên mặt nhẫn.',
          'Everyday air holds tiny traces of sulfur-containing gas. Silver reacts with it and oxygen, forming a tightly bonded black silver sulfide film.'
        )
      },
      explore: {
        intro: q(
          'Thử hai trò đoán trước dưới đây. Trò 1 dùng một chiếc nhẫn mẫu giả sử sẫm màu sau 6 tháng; Trò 2 đọc các dấu hiệu có thật trên đồ bạc.',
          'Try both predict-first games below. Game 1 uses a supposed ring that darkens in 6 months; Game 2 reads real clues on silver items.'
        ),
        widget: 'c8-silver-tarnish/lab',
        tasks: [
          {
            id: 'c8lo-t1', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò "Đen mau hơn hay lâu hơn?"',
              'Get 4 cases right on the first try in "Tarnish faster or slower?"')
          },
          {
            id: 'c8lo-t2', auto: true,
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
              'Dù chiếc nhẫn nằm yên trong tủ, không khí quanh nó không bao giờ hoàn toàn tinh khiết mà luôn có dấu vết của các chất khí khác.',
              'Even when a ring sits still in a drawer, the air around it always carries tiny traces of other gases.'
            )
          },
          {
            type: 'chain',
            title: q('Lớp đen trên mặt bạc hình thành ra sao?', 'How does the black layer form on silver?'),
            items: [
              {
                svg: figGasMeet, alt: altGas,
                text: q('Không khí có ít khí chứa lưu huỳnh (nhất là hydrogen sulfide); gặp oxygen nữa, bạc tạo silver sulfide đen.',
                  'Air holds traces of sulfur-containing gas (mostly hydrogen sulfide); with oxygen too, silver forms black silver sulfide.')
              },
              {
                svg: figThinFilm, alt: altThin,
                text: q('Chất mới này bám thành một lớp rất mỏng nằm ngay trên bề mặt tiếp xúc của chiếc nhẫn bạc.',
                  'This new substance clings as a very thin film directly onto the exposed surface of the silver ring.')
              },
              {
                svg: figColorThick, alt: altColor,
                text: q('Lớp xỉn mới mỏng thì nhìn vàng, dày thêm chút chuyển nâu, dày nữa mới hoá đen.',
                  'A very thin tarnish film looks yellow, turns brown as it thickens, and looks black when thicker still.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q(
              'Lớp đen trên bạc không phải bụi dơ bám ngoài: đó là chất mới gắn chặt trên mặt bạc nên rửa nước không hết.',
              'The black film on silver is not loose dust: it is a new substance bonded to the surface, so water cannot rinse it off.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'c8lo-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Giả sử hai muỗng bạc mới tinh: một cái để cạnh dĩa trứng luộc vừa bóc trong hộp kín, cái kia trong hộp kín trống. Vài giờ sau cái cạnh trứng xỉn vàng, vì sao?',
                'Suppose two shiny silver spoons sit in sealed boxes: one beside a freshly peeled boiled egg, one alone. Hours later the egg-side spoon yellows. Why?'
              ),
              figure: figC1,
              options: [
                {
                  text: q('Hơi ấm từ quả trứng luộc làm mặt bạc nóng chảy một lớp mỏng nên đổi sang màu vàng nhạt',
                    'Warmth from the boiled egg melts a thin film on the silver surface into pale yellow'),
                  feedback: q('Trứng luộc ấm khoảng mấy chục độ C có đủ nóng để làm kim loại bạc nóng chảy không?',
                    'A warm boiled egg is far below 100 °C—can it melt solid silver metal?')
                },
                {
                  text: q('Lòng đỏ trứng màu vàng bốc hơi rồi bay sang nhuộm màu lên bề mặt muỗng bạc bên cạnh',
                    'Yellow egg yolk evaporates and drifts over to dye the nearby silver spoon surface'),
                  feedback: q('Nếu đặt một cái muỗng nhựa trắng cạnh trứng luộc trong hộp kín thì muỗng nhựa có biến thành màu vàng không?',
                    'If you placed a white plastic spoon beside a boiled egg in a box, would it turn yellow?')
                },
                {
                  text: q('Trứng luộc toả ra lượng khí hydrogen sulfide cao hơn hẳn nên mặt bạc phản ứng mau hơn',
                    'A boiled egg gives off far more hydrogen sulfide gas, making silver react much faster'),
                  correct: true,
                  feedback: q('Nồng độ khí chứa lưu huỳnh trong hộp có trứng cao hơn nhiều nên lớp silver sulfide mỏng hiện ra chỉ sau vài giờ.',
                    'Higher sulfur-gas concentration in the egg box speeds up the reaction so a thin yellow sulfide film forms in hours.')
                },
                {
                  text: q('Hộp có trứng chứa ít không khí hơn hộp trống nên thiếu oxygen làm bạc mau đổi màu vàng',
                    'The egg box holds less air than the empty box, so less oxygen makes silver turn yellow fast'),
                  feedback: q('Phản ứng tạo silver sulfide có cần thêm khí oxygen cùng với khí chứa lưu huỳnh không?',
                    'Does forming silver sulfide actually need oxygen together with sulfur-containing gas?')
                }
              ],
              explain: q(
                'Trứng luộc toả ra lượng khí hydrogen sulfide cao hơn hẳn không khí thường. Nồng độ chất phản ứng tăng làm tốc độ phản ứng nhanh lên, tạo lớp silver sulfide mỏng màu vàng.',
                'Boiled eggs release much more hydrogen sulfide than normal air. Higher reactant concentration speeds up the reaction, forming a thin yellow silver sulfide layer.'
              )
            }
          },
          {
            type: 'text',
            text: q(
              'Trang sức bạc đeo hằng ngày hiếm khi là bạc 100%, và các bảo tàng cũng đã đo đạc rất kĩ độ dày lẫn thời gian xuất hiện lớp xỉn.',
              'Everyday silver jewellery is rarely 100% pure, and museums have measured both the thickness and pace of tarnish.'
            )
          },
          {
            type: 'chain',
            title: q('Bạc 925 và hai con số có nguồn', '925 silver and two sourced facts'),
            items: [
              {
                svg: fig925, alt: alt925,
                text: q('Nhẫn bạc thường là bạc 925, tức 92,5% là bạc, phần còn lại chủ yếu là đồng để cứng hơn.',
                  'Silver rings are usually 925 sterling: 92.5% silver, with the rest mostly copper for strength.')
              },
              {
                svg: figRealNum, alt: altReal,
                text: q('Viện Bảo tồn Canada: lớp 10–100 nm đổi vàng–nâu–xanh, dày nữa thì đen; bảo tàng mất vài tháng–vài năm.',
                  'Canadian Conservation Institute: 10–100 nm shifts yellow–brown–blue, thicker looks black; museums see it in months to years.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q(
              'Bạc không bị gỉ y như sắt: gỉ sắt tạo ra từ sắt gặp oxygen và nước, còn lớp đen trên bạc có thêm lưu huỳnh.',
              'Silver does not rust like iron: iron rust forms with oxygen and water, whereas silver tarnish involves sulfur.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Khí mùi trứng thối (hydrogen sulfide) rất độc, không tự làm để thử; nước chùi bạc là hoá chất, để người lớn dùng; đừng ngậm nhẫn hay lắc.',
              'Rotten-egg gas (hydrogen sulfide) is very toxic—never make it to test; silver polish is for adults only; never put rings in your mouth.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'c8lo-c2',
              type: 'mcq',
              kind: 'real-world',
              prompt: q(
                'Giả sử nhóm con muốn biết không khí ẩm có làm bạc mau đen hơn không. Cách kiểm chứng nào cho kết quả chắc chắn nhất?',
                'Suppose your group tests whether humid air makes silver darken faster. Which test gives the most reliable answer?'
              ),
              figure: figC2,
              options: [
                {
                  text: q('Sáu miếng bạc cùng cỡ đánh sáng, ba hộp ẩm ba hộp khô, cùng lượng khí lưu huỳnh do phòng thí nghiệm bơm, chụp mỗi ngày',
                    'Six equal polished strips, three in a humid box and three in a dry box, same lab-dosed sulfur gas, photographed daily'),
                  correct: true,
                  feedback: q('Chỉ thay đổi đúng độ ẩm, giữ nguyên cỡ miếng bạc, độ sáng đầu, lượng khí lưu huỳnh và lặp 3 mẫu mỗi bên.',
                    'Changing only humidity while matching strip size, polish, sulfur gas dose, and 3 replicates per side isolates its effect.')
                },
                {
                  text: q('Xem một chiếc nhẫn bạc để quên trong nhà tắm vài tháng thấy bị đen là đủ kết luận không khí ẩm làm đen nhanh',
                    'Check one silver ring left in a bathroom for months and see it darkened to prove humid air speeds tarnish'),
                  feedback: q('Không có chiếc nhẫn giống hệt để ở chỗ khô làm đối chứng thì làm sao biết ẩm hay khí khác gây ra?',
                    'Without a matching ring in a dry spot to compare, how do you separate humidity from other gases?')
                },
                {
                  text: q('Đặt ba miếng bạc cũ sẵn màu xỉn vào hộp ẩm và ba miếng bạc mới đánh bóng vào hộp khô rồi so sau một tuần',
                    'Place three already-tarnished old strips in the humid box and three freshly polished strips in the dry box for a week'),
                  feedback: q('Ban đầu hai nhóm miếng bạc đã khác hẳn tình trạng bề mặt thì phép so sánh có còn công bằng không?',
                    'When the two groups start with completely different surfaces, can the comparison stay fair?')
                },
                {
                  text: q('Ra hỏi chủ tiệm vàng xem mùa mưa hay mùa nắng có nhiều khách mang đồ bạc tới đánh bóng hơn rồi kết luận',
                    'Ask a jeweller whether more customers bring silver in during the rainy or dry season, then conclude'),
                  feedback: q('Số khách đi đánh bóng còn phụ thuộc dịp lễ Tết hay thói quen đeo, đâu chỉ riêng độ ẩm không khí?',
                    'Customer visits also depend on holidays and wearing habits, not air humidity alone—right?')
                }
              ],
              explain: q(
                'Thử nghiệm công bằng phải giữ giống hệt cỡ miếng bạc, độ sáng ban đầu và cùng lượng khí chứa lưu huỳnh do phòng thí nghiệm cấp, chỉ khác hộp ẩm với hộp khô trên 3 mẫu mỗi bên.',
                'A fair test matches strip size, initial polish, and lab-dosed sulfur gas, changing only humidity across 3 strips in each box.'
              )
            }
          }
        ]
      },
      summary: {
        figure: figSummary,
        keyPoints: [
          { svg: figGasMeet, alt: altGas, text: q('Bạc gặp khí chứa lưu huỳnh và oxygen tạo silver sulfide màu đen.', 'Silver meets sulfur-containing gas and oxygen to form black silver sulfide.') },
          { svg: figThinFilm, alt: altThin, text: q('Chất mới bám thành lớp rất mỏng trên mặt bạc, rửa nước không hết.', 'The new substance forms a thin bonded film that water cannot rinse.') },
          { svg: figColorThick, alt: altColor, text: q('Lớp xỉn dày dần làm bạc đổi từ vàng qua nâu rồi đen.', 'As tarnish thickens, silver shifts from yellow to brown and black.') },
          { svg: fig925, alt: alt925, text: q('Nhẫn bạc thường là bạc 925 gồm 92,5% bạc, còn lại chủ yếu đồng.', 'Silver rings are usually 925 sterling: 92.5% silver, mostly copper rest.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Ôn lại biến đổi vật lí và dấu hiệu nhận ra chất mới trong phản ứng.', 'Review physical changes and how to tell when a new substance forms.') },
          { lesson: 'c8-stoichiometry', note: q('Ôn lại đổi gam sang mol và tính khối lượng chất theo phương trình.', 'Review converting grams to moles and calculating mass from equations.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c8lo-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: q(
              'Nối với bài Phản ứng hoá học: giả sử hai chiếc nhẫn đều nhìn đen, một chiếc dính lọ nghẹ, một chiếc để tủ lâu ngày. Chiếc nào có chất mới tạo từ chính bạc?',
              'Linking to Chemical Reactions: suppose two rings both look black—one coated in soot, one stored for years. Which has a new substance made from the silver itself?'
            ),
            figure: figP1,
            options: [
              {
                text: q('Chiếc dính lọ nghẹ vì muội than bám lên đã biến bề mặt bạc thành chất rắn đen khác hẳn',
                  'The soot-coated ring because the soot turned the silver surface into a different black solid'),
                feedback: q('Khi con lấy khăn lau chiếc nhẫn dính lọ nghẹ, muội than có trôi ra và mặt bạc bên dưới còn nguyên không?',
                  'When you wipe soot off a ring with a cloth, does the soot come off leaving the silver unchanged?')
              },
              {
                text: q('Chiếc để tủ lâu ngày vì bạc đã phản ứng tạo silver sulfide, còn lọ nghẹ chỉ bám ngoài',
                  'The stored ring because silver reacted into silver sulfide, while soot only sits on top'),
                correct: true,
                feedback: q('Chiếc để tủ có phản ứng hoá học tạo chất mới từ bạc; chiếc dính lọ nghẹ chỉ bị bám bẩn ngoài mặt.',
                  'The stored ring underwent a chemical reaction forming silver sulfide; soot is only surface dirt that wipes away.')
              },
              {
                text: q('Cả hai chiếc đều có chất mới tạo từ bạc vì mắt thường nhìn thấy màu đen giống hệt nhau',
                  'Both rings formed a new substance from silver because both look identically black to the eye'),
                feedback: q('Màu đen nhìn giống nhau có đủ khẳng định cả hai đều trải qua phản ứng hoá học không?',
                  'Does looking equally black by itself prove that both rings underwent a chemical reaction?')
              },
              {
                text: q('Không chiếc nào có chất mới vì cả lớp đen để tủ lẫn lọ nghẹ đều chỉ là bụi bám tạm thời',
                  'Neither ring has a new substance because both tarnish and soot are just temporary dust'),
                feedback: q('Thử rửa nước chiếc nhẫn để tủ lâu ngày ở đầu bài: lớp đen có trôi đi như bụi không?',
                  'Remember washing the stored ring at the start of the lesson—did the black layer rinse away like dust?')
              }
            ],
            explain: q(
              'Chiếc để tủ lâu ngày đã có phản ứng hoá học biến lớp bạc bề mặt thành silver sulfide. Chiếc dính lọ nghẹ chỉ bị muội than bám ngoài, lau sạch là mặt bạc còn nguyên.',
              'The stored ring underwent a chemical reaction turning surface silver into silver sulfide. Soot only coats the outside and wipes clean.'
            )
          },
          {
            id: 'c8lo-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Bạn Lan nói: "Đánh bóng xong nhẫn bạc sáng lại y như mới, vậy đánh bao nhiêu lần cũng không mất chút bạc nào." Bạn Lan sai ở đâu?',
              'Lan says: "Polishing makes a silver ring look brand new, so polishing it over and over never loses any silver." Where is Lan wrong?'
            ),
            figure: figP2,
            options: [
              {
                text: q('Đánh bóng không làm nhẫn sáng lại được mà chỉ làm lớp đen chuyển sang màu xám nhạt hơn',
                  'Polishing cannot restore silver shine; it only turns the black layer into a lighter grey'),
                feedback: q('Ngoài đời khi đánh bóng đồ bạc bị xỉn, mặt bạc có thật sự sáng bóng trở lại không?',
                  'In real life, does polished silver actually turn bright and shiny again?')
              },
              {
                text: q('Mỗi lần đánh bóng nhẫn bạc lại nặng thêm vì chất đánh bóng ngấm sâu vào giữa khối bạc',
                  'Each polishing makes the ring heavier because polish soaks deep inside the solid silver'),
                feedback: q('Lúc chùi lớp xỉn, ta đang lấy bớt lớp trên mặt đi hay đang đắp thêm kim loại vào nhẫn?',
                  'When you rub tarnish off, are you removing surface material or adding new metal to the ring?')
              },
              {
                text: q('Đánh bóng chỉ lấy đi lớp bụi lưu huỳnh nằm riêng bên ngoài chứ không chạm vào nguyên tử bạc',
                  'Polishing removes only a separate sulfur dust coat without ever touching any silver atoms'),
                feedback: q('Lớp đen được tạo ra từ những chất nào? Chất nào là của chiếc nhẫn?', 'What was the black layer made from? Which part came from the ring?')
              },
              {
                text: q('Lớp đen silver sulfide chứa chính bạc của chiếc nhẫn nên chùi nó đi là mất luôn phần bạc đó',
                  'The black silver sulfide holds silver from the ring, so rubbing it off removes that silver too'),
                correct: true,
                feedback: q('Mỗi lần chùi sạch lớp silver sulfide là lấy đi một lớp cực mỏng nguyên tử bạc đã phản ứng của chiếc nhẫn.',
                  'Every time you rub away silver sulfide, you remove a tiny layer of silver atoms that had reacted from the ring.')
              }
            ],
            explain: q(
              'Lớp đen là silver sulfide tạo ra từ chính nguyên tử bạc trên mặt nhẫn. Chùi lớp đen đi làm lộ phần bạc sáng bên dưới nhưng đồng thời làm mất đi phần bạc đã hoá thành lớp xỉn.',
              'The black tarnish is silver sulfide made from the ring\'s own silver atoms. Polishing exposes fresh silver below while permanently removing the reacted silver.'
            )
          },
          {
            id: 'c8lo-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Giả sử con bọc chiếc nhẫn bạc mới đánh sáng trong túi ni lông kín, ép hết không khí ra rồi cất. Một năm sau chiếc nhẫn dễ ra sao?',
              'Suppose you seal a freshly polished silver ring in an airtight plastic bag with all air pressed out. What is it likely like one year later?'
            ),
            figure: figP3,
            options: [
              {
                text: q('Vẫn khá sáng vì túi ni lông kín đã chặn gần hết khí chứa lưu huỳnh không tới mặt bạc',
                  'Still fairly bright because the sealed bag keeps most sulfur-containing gas away from the silver'),
                correct: true,
                feedback: q('Khi khí chứa lưu huỳnh hầu như không tiếp xúc được với mặt bạc thì phản ứng tạo silver sulfide diễn ra cực chậm.',
                  'Blocking sulfur-containing gas from reaching the silver surface slows silver sulfide formation dramatically.')
              },
              {
                text: q('Đen nhanh gấp đôi so với để ngoài tủ vì thiếu không khí làm bạc tự phân huỷ thành chất đen',
                  'Blackens twice as fast as in a drawer because lack of air makes silver break down on its own'),
                feedback: q('Bạc có tự hoá đen khi không gặp khí chứa lưu huỳnh và oxygen không?',
                  'Can silver turn black all by itself without meeting sulfur-containing gas and oxygen?')
              },
              {
                text: q('Biến thành lớp bụi trắng xốp trên mặt nhẫn vì bạc phản ứng mạnh với túi ni lông kín',
                  'Turns into a flaky white powder because silver reacts strongly with the sealed plastic bag'),
                feedback: q('Túi ni lông sạch có chứa nhiều khí hydrogen sulfide để làm bạc phản ứng tạo lớp đen hay bột trắng không?',
                  'Does a clean plastic bag release sulfur gas to react with silver?')
              },
              {
                text: q('Đen y hệt như để hở ngoài bàn vì khí chứa lưu huỳnh đi xuyên qua túi ni lông dễ như không',
                  'Turns just as black as on an open table because sulfur gas passes freely through sealed plastic'),
                feedback: q('Quanh chiếc nhẫn trong túi kín còn lại gì để phản ứng không?', 'Inside the sealed bag, is there anything left around the ring to react with it?')
              }
            ],
            explain: q(
              'Bọc kín và ép hết không khí làm giảm mạnh lượng khí chứa lưu huỳnh và oxygen tiếp xúc với mặt bạc, nên sau một năm chiếc nhẫn vẫn giữ được độ sáng khá tốt.',
              'Sealing the ring with air pressed out keeps sulfur-containing gas and oxygen away from the silver surface, so it stays fairly bright after a year.'
            )
          },
          {
            id: 'c8lo-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Xét phương trình 4Ag + 2H₂S + O₂ → 2Ag₂S + 2H₂O. Giả sử 2,16 g bạc phản ứng hết (Ag = 108, S = 32). Có bao nhiêu gam silver sulfide sinh ra?',
              'Consider 4Ag + 2H₂S + O₂ → 2Ag₂S + 2H₂O. Suppose 2.16 g of silver reacts completely (Ag = 108, S = 32). How many grams of silver sulfide form?'
            ),
            figure: figP4,
            answer: 2.48,
            tolerance: 0,
            unit: q('g', 'g'),
            hint: q('Hệ số trong phương trình nói gì về số mol Ag và số mol Ag₂S?', 'What do the numbers in the equation tell you about moles of Ag and Ag₂S?'),
            wrongFeedback: q('Chưa khớp. Con coi lại: từ gam bạc đi tới gam silver sulfide phải qua mấy bước?', 'Not yet. Check again: how many steps lead from grams of silver to grams of silver sulfide?'),
            commonErrors: [
              {
                value: 4.96,
                feedback: q('Mấy mol Ag thì mới tạo được 1 mol Ag₂S? Con coi lại phương trình thử?', 'How many moles of Ag make 1 mole of Ag₂S? Check the equation again?')
              },
              {
                value: 0.01,
                feedback: q('Số con vừa ra tính bằng mol hay bằng gam?', 'Is the number you found in moles or in grams?')
              },
              {
                value: 2.16,
                feedback: q('Bạc có nhận thêm nguyên tử nào khác không? Vậy khối lượng có còn y như cũ?', 'Did the silver gain any other atoms? So can the mass stay the same?')
              }
            ],
            explain: q(
              'n(Ag) = 2,16 : 108 = 0,02 mol. Theo phương trình, n(Ag₂S) = 0,02 × 2 : 4 = 0,01 mol. Với M(Ag₂S) = 108 × 2 + 32 = 248 g/mol, khối lượng là 0,01 × 248 = 2,48 g.',
              'n(Ag) = 2.16 ÷ 108 = 0.02 mol. From the equation, n(Ag₂S) = 0.02 × 2 ÷ 4 = 0.01 mol. With M(Ag₂S) = 108 × 2 + 32 = 248 g/mol, mass = 0.01 × 248 = 2.48 g.'
            )
          },
          {
            id: 'c8lo-p5',
            type: 'order',
            kind: 'explain',
            prompt: q(
              'Xếp năm chặng làm chiếc nhẫn bạc hoá đen theo đúng thứ tự từ lúc mới cất vào tủ.',
              'Put these five stages of a silver ring turning black in order from when it is freshly stored.'
            ),
            figure: figP5,
            items: [
              { text: q('Nhẫn bạc vừa đánh sáng được cất vào trong hộc tủ', 'A freshly polished silver ring is stored in the drawer') },
              { text: q('Khí chứa lưu huỳnh trong không khí tìm tới chạm mặt bạc', 'Sulfur-containing gas in the air reaches the silver surface') },
              { text: q('Lớp silver sulfide đầu tiên cực mỏng bắt đầu hiện ra', 'The very first ultra-thin silver sulfide film begins to form') },
              { text: q('Lớp xỉn dày lên dần, nhìn bằng mắt thấy vàng rồi chuyển nâu', 'The tarnish layer thickens, looking yellow and then turning brown') },
              { text: q('Lớp xỉn dày thêm nữa làm chiếc nhẫn nhìn đen sẫm lại', 'The layer grows thicker still, making the ring look dark black') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q(
              'Chiếc nhẫn sáng được cất vô tủ, khí chứa lưu huỳnh tiếp xúc mặt bạc, lớp silver sulfide đầu tiên hình thành rồi dày dần từ vàng qua nâu tới đen.',
              'The shiny ring is stored, sulfur gas reaches the surface, the first silver sulfide film forms, then thickens from yellow to brown and finally black.'
            )
          },
          {
            id: 'c8lo-p6',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử bảng ghi bốn chỗ cất bạc: độ ẩm 30 tới 85%, khí 5 tới 150%. Muốn bạc lâu xỉn cần độ ẩm không quá 50% và khí không quá 20%. Chọn chỗ nào?',
              'Suppose the table lists four spots: humidity 30 to 85%, gas 5 to 150%. To slow tarnish, humidity must be at most 50% and gas at most 20%. Which fits?'
            ),
            figure: figP6,
            options: [
              {
                text: q('Chỗ A vì độ ẩm chỉ 30%, khô nhất trong cả bốn chỗ cất',
                  'Spot A because humidity is just 30%, the driest of all four spots'),
                feedback: q('Chỗ A khô rồi. Còn khí chứa lưu huỳnh thì sao?', 'Spot A is dry. What about the sulfur gas there?')
              },
              {
                text: q('Chỗ B vì khí chứa lưu huỳnh chỉ 5%, thấp nhất trong bảng',
                  'Spot B because sulfur gas is just 5%, the lowest in the table'),
                feedback: q('Chỗ B ít khí lưu huỳnh rồi. Còn độ ẩm thì sao?', 'Spot B has little sulfur gas. What about its humidity?')
              },
              {
                text: q('Chỗ C vì độ ẩm chỉ 40% và khí chứa lưu huỳnh chỉ mức 10%',
                  'Spot C because humidity is 40% and sulfur gas is only 10%'),
                correct: true,
                feedback: q('Chỗ C đạt cả hai điều kiện: độ ẩm 40% (không quá 50%) và khí 10% (không quá 20%).',
                  'Spot C satisfies both rules: 40% humidity (at most 50%) and 10% sulfur gas (at most 20%).')
              },
              {
                text: q('Chỗ D vì cả độ ẩm 70% lẫn lượng khí 100% đều ở mức giữa',
                  'Spot D because both 70% humidity and 100% gas sit in the middle'),
                feedback: q('Con so từng số của chỗ D với hai điều kiện: số nào đạt?', 'Compare each number of spot D with the two rules: which one passes?')
              }
            ],
            explain: q(
              'Kiểm từng hàng: chỉ chỗ C có độ ẩm 40% (không quá 50%) và khí chứa lưu huỳnh 10% (không quá 20%). Ba chỗ kia đều vượt ít nhất một ngưỡng.',
              'Checking each row: only Spot C has 40% humidity (at most 50%) and 10% sulfur gas (at most 20%). The other three miss at least one limit.'
            )
          }
        ]
      },
      apply: {
        intro: q(
          'Vận dụng phản ứng hoá học của bạc và cách thử công bằng cho ba tình huống giả sử dưới đây.',
          'Apply silver chemistry and fair testing to these three supposed scenarios.'
        ),
        questions: [
          {
            id: 'c8lo-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử hai chị em có hai chiếc lắc bạc mua cùng ngày, cùng tiệm. Lắc chị cất chung mớ dây thun cao su thì đen mau, lắc em ở hộp trống vẫn sáng. Nghi gì và kiểm ra sao?',
              'Suppose sisters have two identical silver bangles. One stored with rubber bands blackens fast; one in an empty box stays bright. What do you suspect and test?'
            ),
            figure: figA1,
            options: [
              {
                text: q('Nghi tiệm bán lắc chị là bạc giả; cất lại cả hai lắc vào đúng hộp cũ thêm nửa năm nữa để coi',
                  'Suspect the older sister got fake silver; put both bangles back in the same old boxes for six more months'),
                feedback: q('Để y như cũ thì làm sao tách được lỗi tại chiếc lắc hay tại mớ dây thun trong hộp?',
                  'Leaving them in the exact same boxes cannot tell whether the bangle or the rubber bands caused it.')
              },
              {
                text: q('Nghi dây thun cao su toả khí chứa lưu huỳnh; đánh sáng cả hai, đổi hộp cho nhau, giữ nguyên chỗ để xem',
                  'Suspect rubber bands release sulfur gas; polish both, swap their boxes, keep the same shelf, and check'),
                correct: true,
                feedback: q('Đánh sáng cả hai rồi đổi hộp cho nhau sẽ thấy ngay vết đen có đi theo hộp đựng dây thun hay không.',
                  'Polishing both and swapping boxes shows clearly whether fast tarnish follows the rubber-band box.')
              },
              {
                text: q('Nghi dây thun cọ làm tróc bạc; bỏ thêm trứng luộc vô hộp trống của em rồi so màu hai chiếc lắc',
                  'Suspect rubber bands scratched the silver; add a boiled egg to the empty box and compare both bangles'),
                feedback: q('Bỏ thêm món mới vô hộp của em thì hộp đó còn dùng để so được không?', 'If something new goes into the other box, can it still serve for comparison?')
              },
              {
                text: q('Nghi hộp của chị màu tối hơn; đem lắc của chị phơi ngoài nắng gắt còn lắc của em cất trong tủ mát',
                  'Suspect the sister\'s box is darker; leave her bangle in bright sun and keep the other in a cool drawer'),
                feedback: q('Hai chỗ khác nhau mấy điều? Con có tách riêng được chuyện dây thun không?', 'In how many ways do the two places differ? Can you single out the rubber bands?')
              }
            ],
            explain: q(
              'Cao su trong dây thun có thể toả ra khí chứa lưu huỳnh. Đánh sáng cả hai chiếc lắc, đổi hộp cho nhau và giữ nguyên chỗ để sẽ kiểm chứng ngay vết đen có đi theo hộp có dây thun không.',
              'Rubber bands can give off sulfur-containing gas. Polishing both bangles, swapping their boxes, and keeping the shelf identical tests whether the bands cause the tarnish.'
            )
          },
          {
            id: 'c8lo-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử nhóm con muốn biết bạc 925 có xỉn mau hơn bạc gần nguyên chất không. Cách so sánh nào công bằng nhất?',
              'Suppose your group tests whether 925 silver tarnishes faster than nearly pure silver. Which comparison is fairest?'
            ),
            figure: figA2,
            options: [
              {
                text: q('So một chiếc nhẫn bạc 925 cũ đã đeo ba năm với một miếng bạc nguyên chất mới mua sáng bóng trong tủ',
                  'Compare an old 925 ring worn for three years against a brand-new shiny pure silver strip in a cabinet'),
                feedback: q('Khác hẳn tuổi đồ, độ sáng ban đầu lẫn chỗ để thì làm sao kết luận do thành phần bạc?',
                  'Different age, starting polish, and storage spot make it impossible to isolate silver purity.')
              },
              {
                text: q('Để miếng bạc 925 ở phòng bếp hay nấu nướng, còn miếng bạc nguyên chất cất trong phòng ngủ khô thoáng',
                  'Keep the 925 strip in a busy kitchen and store the nearly pure silver strip in a dry bedroom'),
                feedback: q('Đặt ở hai căn phòng có lượng khí và độ ẩm khác nhau thì phép so sánh có còn công bằng không?',
                  'Placing the strips in two rooms with different gases and humidity spoils the fair test.')
              },
              {
                text: q('Chọn miếng bạc 925 nhỏ xíu và miếng bạc nguyên chất to gấp năm lần rồi coi sau đúng hai ngày thôi',
                  'Pick a tiny 925 strip and a pure silver strip five times bigger, then check after just two days'),
                feedback: q('Miếng to miếng nhỏ, mỗi loại một miếng, coi có hai ngày: vậy đã đủ tin chưa?', 'One big piece, one small piece, only two days: is that enough to trust?')
              },
              {
                text: q('Nhiều miếng cùng cỡ, cùng đánh sáng, cất chung một hộp cùng ngày, chỉ khác loại bạc, chụp cùng ánh đèn mỗi tuần',
                  'Several equal polished strips, same box and day, differing only in alloy, photographed weekly'),
                correct: true,
                feedback: q('Giữ cố định kích thước, độ sáng đầu, hộp, ngày và ánh đèn chụp, chỉ đổi loại bạc trên nhiều mẫu mới công bằng.',
                  'Matching size, polish, box, start date, and lighting across multiple strips isolates the silver alloy cleanly.')
              }
            ],
            explain: q(
              'Phép thử công bằng cần nhiều miếng cùng cỡ, cùng đánh sáng, đặt chung một hộp từ cùng ngày, chỉ khác bạc 925 với bạc gần nguyên chất rồi chụp hình dưới cùng ánh đèn mỗi tuần.',
              'A fair test uses multiple equal-sized polished strips in the same box from the same day, differing only in silver alloy, photographed weekly under the same light.'
            )
          },
          {
            id: 'c8lo-a3',
            type: 'open',
            kind: 'explain',
            prompt: q(
              'Em nhỏ thấy chiếc lắc bạc mình đang đeo bị đen, lo sợ là mình đang bị bệnh. Con sẽ trả lời em thế nào?',
              'Your younger sibling sees their silver bangle has turned black and worries they are sick. What do you say?'
            ),
            figure: figA3,
            points: [
              q('Bạc đen là do phản ứng với chất chứa lưu huỳnh trong không khí và mồ hôi', 'Silver blackens from reacting with sulfur compounds in air and sweat'),
              q('Không ai đoán bệnh hay thử độc bằng màu của đồ bạc', 'Nobody diagnoses illness or tests poison by silver colour'),
              q('Nếu em thấy mệt hoặc khó chịu thì nói ngay với người lớn', 'If you feel tired or unwell, tell an adult right away')
            ],
            model: q(
              'Em đừng lo nhé! Lắc bạc đen là do bạc phản ứng với chất chứa lưu huỳnh có trong không khí và mồ hôi thôi. Không ai đoán bệnh bằng màu của lắc bạc đâu. Nếu em thấy mệt hay khó chịu trong người thì cứ nói ngay với ba má nha.',
              'Don\'t worry! Silver turns black because it reacts with sulfur compounds in air and sweat. Nobody can tell if you are sick from a silver bangle\'s colour. If you ever feel tired or unwell, just tell Mum or Dad right away.'
            ),
            explain: q(
              'Câu trả lời cần đủ ba ý: bạc đen do phản ứng với chất chứa lưu huỳnh trong không khí và mồ hôi, không đoán bệnh bằng màu bạc, và nếu thấy mệt thì nói với người lớn.',
              'A full answer covers three points: silver blackens from sulfur compounds in air and sweat, silver colour does not diagnose illness, and tell an adult if feeling unwell.'
            )
          }
        ],
        mission: q(
          'Cùng người lớn chọn bốn món kim loại trong nhà (muỗng inox, chìa khoá đồng, đinh sắt, giấy nhôm); kẻ bảng ghi màu, chỗ để khô hay ẩm, có lớp đổi màu không, lau khăn khô có hết không; viết 2 câu nói món nào chỉ dính dơ và món nào có thể đã có chất mới.',
          'With an adult, pick four metal items at home (stainless spoon, brass/copper key, iron nail, aluminium foil); make a table of colour, dry or damp spot, any discoloured layer, and whether a dry cloth wipes it off; write 2 sentences on which is just dirt and which may have a new substance.'
        )
      },
      review: {
        cards: [
          {
            id: 'c8lo-r1',
            front: q('Vì sao chiếc nhẫn bạc để yên trong tủ lâu ngày vẫn hoá đen?', 'Why does a silver ring sitting still in a drawer still turn black?'),
            back: q('Bạc phản ứng với khí chứa lưu huỳnh (nhất là hydrogen sulfide) và oxygen trong không khí, tạo lớp silver sulfide đen.', 'Silver reacts with sulfur-containing gas (mainly hydrogen sulfide) and oxygen in air, forming black silver sulfide.')
          },
          {
            id: 'c8lo-r2',
            front: q('Màu của lớp xỉn trên bạc thay đổi thế nào khi lớp ấy dày lên?', 'How does silver tarnish colour change as the layer grows thicker?'),
            back: q('Mỏng (10–100 nm) nhìn vàng qua nâu đỏ tới xanh; dày hơn nữa thì nhìn đen.', 'Thin (10–100 nm) shifts from yellow through reddish-brown to blue; thicker still looks black.')
          },
          {
            id: 'c8lo-r3',
            front: q('Con số 925 khắc trên nhẫn bạc có nghĩa là gì?', 'What does the 925 stamp inside a silver ring mean?'),
            back: q('Hợp kim chứa 92,5% là bạc, phần còn lại chủ yếu là đồng để tăng độ cứng.', 'The alloy is 92.5% silver, with the rest mostly copper to make it harder.')
          },
          {
            id: 'c8lo-r4',
            front: q('Vì sao đánh bóng đồ bạc nhiều lần sẽ làm nhẫn mòn dần?', 'Why does polishing silver over and over slowly wear the ring down?'),
            back: q('Lớp đen silver sulfide chứa nguyên tử bạc của chính chiếc nhẫn; chùi nó đi là lấy luôn phần bạc đó.', 'Black silver sulfide contains silver atoms from the ring itself, so rubbing it off removes that silver too.')
          },
          {
            id: 'c8lo-r5',
            front: q('Cần nhớ quy tắc an toàn nào khi tìm hiểu về bạc bị đen?', 'What safety rules should you follow around silver tarnishing?'),
            back: q('Không tự tạo khí mùi trứng thối (rất độc); nước chùi bạc để người lớn dùng; đừng ngậm nhẫn hay lắc.', 'Never make rotten-egg gas (very toxic); leave silver polish to adults; never put rings or bangles in your mouth.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
