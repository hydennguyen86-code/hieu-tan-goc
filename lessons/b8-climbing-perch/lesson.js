/* Lesson: b8-climbing-perch — Cá rô đồng lên bờ: sao rời nước mà vẫn sống? /
 * The climbing perch ashore: how does it live out of water?
 * Bài mở rộng phần Môi trường và các nhân tố sinh thái (KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-cb-why: b8cb-c1 b8cb-p1 b8cb-p2 b8cb-p3 b8cb-a1
 * - b8-cb-act: b8cb-c2 b8cb-p4 b8cb-p5 b8cb-p6 b8cb-a2 b8cb-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Hughes và Singh 1970, Journal of Experimental Biology, https://doi.org/10.1242/jeb.53.2.265 [trích]:
 *   ở 25 °C cá rô lấy oxygen qua mang và qua cơ quan phụ gần bằng nhau; nước cạn oxygen thì lấy từ không khí nhiều hẳn lên;
 *   giữ cho khỏi khô thì sống ngoài nước 6–10 giờ.
 * - Pavlov và cộng sự 2021, Journal of Ichthyology, https://doi.org/10.1134/S003294522105012X [trích]:
 *   thí nghiệm ở Khánh Hoà; nước hạ còn khoảng 3 cm thì cá bắt đầu lên bờ; bò trung bình 4,3 cm/s;
 *   gặp bể có nước thì ở lại, gặp bể khô thì phần lớn đi tiếp.
 * - Davenport và Abdul Matin 1990, Journal of Fish Biology, https://doi.org/10.1111/j.1095-8649.1990.tb05938.x [trích]:
 *   cá tì gai nắp mang, quẫy đuôi đẩy mình; dốc vượt được chỉ 25–30 độ, không đủ để leo cây; cỏ đỡ cá đứng thẳng hơn bùn.
 * - Mộng Cầm, https://www.youtube.com/watch?v=jVA3je9Qcpk [xem]:
 *   cá rô tì nắp mang, uốn thân để đi; thở được không khí nhưng vẫn mất nước khi khô nóng; chuyện leo cây bị nói quá.
 * - Sauti Reese, https://www.youtube.com/watch?v=ade6qOQD5l0 [xem]:
 *   khoang nhiều mạch máu trên mang giúp lấy oxygen từ không khí, chỉ khi còn ẩm; đó không phải là phổi.
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình);
 * tình huống cá mòn gai nắp mang (p3) và cá trườn khỏi chậu đêm mưa (a1) là suy luận hợp lí, chưa có nguồn đo riêng. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', FISH = '#78716c', FISH_D = '#44403c', GILL = '#fca5a5',
    AIR = '#bae6fd', WATER = '#dbeafe', WATER_D = '#3b82f6', MUD = '#b45309', GRASS = '#22c55e';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|cm|m|lít|phút|giây|giờ|lần|con|lượt|câu|độ)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|cm|m|L|min|s|h|hours?|times?|bouts?|sentences?|degrees?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  function perch(cx, cy, opts) {
    opts = opts || {};
    var sc = opts.sc || 1;
    var rx = Math.round(36 * sc), ry = Math.round(15 * sc);
    var body = opts.pale ? '#cbd5e1' : FISH;
    var s = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + body + '" stroke="' + FISH_D + '" stroke-width="1.6"/>';
    s += path('M' + (cx - rx) + ',' + cy + ' L' + (cx - rx - Math.round(14 * sc)) + ',' + (cy - Math.round(11 * sc)) +
      ' Q' + (cx - rx - Math.round(18 * sc)) + ',' + cy + ' ' + (cx - rx - Math.round(14 * sc)) + ',' + (cy + Math.round(11 * sc)) + ' Z', FISH_D, 1.5, body);
    s += path('M' + (cx - Math.round(18 * sc)) + ',' + (cy - ry) + ' L' + (cx - Math.round(9 * sc)) + ',' + (cy - ry - Math.round(6 * sc)) +
      ' L' + cx + ',' + (cy - ry) + ' L' + (cx + Math.round(9 * sc)) + ',' + (cy - ry - Math.round(5 * sc)) + ' L' + (cx + Math.round(16 * sc)) + ',' + (cy - ry), FISH_D, 1.4);
    s += '<circle cx="' + (cx + Math.round(22 * sc)) + '" cy="' + (cy - Math.round(3 * sc)) + '" r="' + (2.5 * sc).toFixed(1) + '" fill="' + INK + '"/>';
    s += path('M' + (cx + Math.round(12 * sc)) + ',' + (cy - Math.round(8 * sc)) + ' Q' + (cx + Math.round(9 * sc)) + ',' + cy + ' ' + (cx + Math.round(12 * sc)) + ',' + (cy + Math.round(8 * sc)), FISH_D, 1.4);
    if (opts.spines !== false) {
      s += path('M' + (cx + Math.round(10 * sc)) + ',' + (cy + Math.round(4 * sc)) + ' L' + (cx + Math.round(5 * sc)) + ',' + (cy + Math.round(9 * sc)) +
        ' M' + (cx + Math.round(12 * sc)) + ',' + (cy + Math.round(7 * sc)) + ' L' + (cx + Math.round(8 * sc)) + ',' + (cy + Math.round(12 * sc)), FISH_D, 1.5);
    }
    if (opts.organs) {
      s += '<ellipse cx="' + (cx + Math.round(10 * sc)) + '" cy="' + (cy - Math.round(4 * sc)) + '" rx="' + Math.round(8 * sc) + '" ry="' + Math.round(4.5 * sc) + '" fill="' + AIR + '" stroke="' + BLUE + '" stroke-width="1.2"/>';
      s += '<ellipse cx="' + (cx + Math.round(10 * sc)) + '" cy="' + (cy + Math.round(5 * sc)) + '" rx="' + Math.round(7 * sc) + '" ry="' + Math.round(4.5 * sc) + '" fill="' + GILL + '" stroke="' + RED + '" stroke-width="1.1"/>';
    }
    if (opts.o2) {
      s += '<circle cx="' + (cx + rx + 12) + '" cy="' + (cy - 10) + '" r="4" fill="' + BLUE + '"/><circle cx="' + (cx + rx + 22) + '" cy="' + (cy - 10) + '" r="4" fill="' + BLUE + '"/>';
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    rect(20, 108, 360, 22, '#dcfce7', GRASS, 1.5, 4) +
    path('M48,108 L44,92 M88,108 L92,90 M290,108 L294,90 M340,108 L336,92', GREEN, 2) +
    perch(148, 96, { sc: 0.9 }) +
    perch(264, 96, { sc: 0.9 }) +
    lab(200, 160, 'rời nước sao vẫn sống?', 'out of water yet alive?', RED, 22) +
    same(200, 206, '?', RED, 26),
    230
  );

  var figOrgan = card(
    perch(196, 86, { sc: 1.45, organs: true, o2: true }) +
    lab(200, 158, 'mang + khoang khí trên mang', 'gills + air cavity above', BLUE, 22),
    200
  );

  var figCrawl = card(
    rect(24, 112, 352, 20, '#fde68a', MUD, 1.5, 4) +
    perch(196, 94, { sc: 1.25 }) +
    go(264, 94, 336, 94, GREEN, 3.2) +
    lab(200, 162, 'tì gai nắp mang, quẫy đuôi', 'brace gill spines, push tail', GREEN, 22),
    200
  );

  var figWater = card(
    rect(48, 42, 304, 84, '#fde68a', LINE, 1.8, 8) +
    perch(196, 90, { sc: 1.0, organs: true }) +
    lab(200, 158, 'nước tù ấm: ít oxygen tan', 'warm still water: low oxygen', RED, 22),
    200
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo thật trên cá rô đồng', 'Measured climbing perch data', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, '25 °C: ~nửa oxygen từ khí', '25 °C: ~half oxygen from air', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', GREEN, 1.8, 10) +
    lab(200, 154, 'Khánh Hoà: bò 4,3 cm/giây', 'Khanh Hoa: 4.3 cm/s crawl', GREEN, 22),
    208
  );

  var figSummary = card(
    perch(196, 78, { sc: 1.25, organs: true, o2: true }) +
    path('M200,126 V232', '#cbd5e1', 2) +
    lab(100, 156, 'khoang khí', 'air cavity', BLUE, 22) +
    lab(300, 156, 'gai và đuôi', 'spines & tail', GREEN, 22) +
    lab(100, 206, 'nước tù', 'still water', RED, 22) +
    lab(300, 206, '4,3 cm/giây', '4.3 cm/s', BLUE, 22),
    248
  );

  var figC1 = card(
    rect(26, 36, 152, 86, '#ffffff', LINE, 1.8, 8) +
    rect(28, 56, 148, 64, WATER, 'none', 0, 4) +
    path('M28,72 H176', RED, 2.4, 'none', ' stroke-dasharray="6,4"') +
    perch(102, 98, { sc: 0.72 }) +
    rect(222, 36, 152, 86, '#ffffff', LINE, 1.8, 8) +
    rect(224, 56, 148, 64, WATER, 'none', 0, 4) +
    perch(298, 92, { sc: 0.72 }) +
    lab(102, 150, 'có lưới chìm', 'submerged net', RED, 22) +
    lab(298, 150, 'không lưới', 'open top', BLUE, 22) +
    lab(200, 204, 'vì sao con trái đuối trước?', 'why does left fish weaken?', RED, 22),
    242
  );

  var figC2 = card(
    rect(128, 42, 144, 78, '#ffffff', LINE, 2, 8) +
    perch(200, 84, { sc: 0.9 }) +
    lab(200, 152, 'đi xe 2 tiếng, 1 thùng', '2 h ride, 1 box', INK, 22) +
    lab(200, 204, 'chuyển cá cách nào hợp?', 'which transport is best?', RED, 22),
    242
  );

  var figP1 = card(
    rect(24, 46, 352, 74, '#fde68a', LINE, 1.6, 8) +
    rect(26, 48, 348, 14, '#86efac', GREEN, 1.2, 4) +
    perch(118, 92, { sc: 0.78 }) +
    perch(284, 92, { sc: 0.78, pale: true, spines: false }) +
    lab(118, 150, 'cá rô: còn', 'perch: stays', GREEN, 22) +
    lab(284, 150, 'cá mè: mất', 'carp: gone', RED, 22) +
    lab(200, 204, 'nhân tố nào vượt giới hạn?', 'which factor passed limit?', RED, 22),
    242
  );

  var figP2 = card(
    rect(12, 18, 376, 132, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Cá rô thở không khí nên ở', 'Perch breathes air so dry', INK, 22) +
    lab(200, 106, 'nền khô cả ngày cũng ổn!', 'concrete all day is fine!', INK, 22) +
    lab(200, 188, 'Bạn Bảo nhầm ở chỗ nào?', 'Where is Bao wrong?', RED, 22),
    230
  );

  var figP3 = card(
    perch(102, 86, { sc: 0.9, organs: true, spines: false }) +
    perch(298, 86, { sc: 0.9, organs: true, spines: true }) +
    lab(102, 146, 'mòn hết gai', 'worn spines', RED, 22) +
    lab(298, 146, 'cá lành', 'healthy fish', BLUE, 22) +
    lab(200, 204, 'thở và bò khác sao?', 'breathe & crawl how?', RED, 22),
    242
  );

  var figP4 = card(
    rect(10, 18, 380, 134, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 56, '4 cm/giây; 5 phút/lượt', '4 cm/s; 5 min/bout', INK, 22) +
    lab(200, 108, 'bò tất cả 3 lượt', 'crawls 3 bouts total', BLUE, 22) +
    lab(200, 192, 'đi được mấy mét?', 'how many metres?', RED, 22),
    234
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356], s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 68, 54, 62, '#dbeafe', BLUE, 2.4, 10) + same(cx, 108, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 99, xs[i + 1] - 30, 99, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '80', '300'],
      ['B', '5', '20'],
      ['C', '60', '25'],
      ['D', '15', '150']
    ];
    var s = lab(56, 28, 'Ao', 'Pond', SLATE, 22) +
      lab(170, 28, 'Sâu (cm)', 'Depth (cm)', SLATE, 22) +
      lab(314, 28, 'Cách (m)', 'Dist (m)', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-pond="' + r[0] + '" data-depth="' + r[1] + '" data-dist="' + r[2] + '"') +
        same(56, y0 + 24, r[0], INK, 22) +
        same(170, y0 + 24, r[1], INK, 22) +
        same(314, y0 + 24, r[2], INK, 22);
    });
    return card(s + lab(200, 352, '≥ 40 cm và ≤ 50 m: ?', '≥ 40 cm & ≤ 50 m: ?', RED, 22), 392);
  })();

  var figA1 = card(
    rect(26, 36, 136, 78, '#ffffff', LINE, 1.8, 8) +
    rect(28, 44, 132, 68, WATER, 'none', 0, 4) +
    path('M162,114 Q182,126 202,118', WATER_D, 2.6, 'none', ' stroke-dasharray="5,4"') +
    rect(236, 36, 136, 78, '#ffffff', LINE, 1.8, 8) +
    rect(238, 68, 132, 44, WATER, 'none', 0, 4) +
    lab(94, 148, 'trái: mất 2', 'left: -2 fish', RED, 22) +
    lab(304, 148, 'phải: đủ', 'right: full', BLUE, 22) +
    lab(200, 204, 'nghi gì và kiểm thế nào?', 'suspect and test how?', RED, 22),
    244
  );

  var figA2 = card(
    rect(24, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(220, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    lab(102, 86, 'chậu A', 'tank A', INK, 22) +
    lab(298, 86, 'chậu B', 'tank B', INK, 22) +
    lab(200, 184, 'bày thử công bằng sao?', 'fair test how?', RED, 22),
    228
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Cá rô leo được lên tận', 'Climbing perch climbs right', INK, 22) +
    lab(200, 106, 'ngọn cây dừa đó!', 'up to coconut tops!', INK, 22) +
    lab(200, 188, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    226
  );

  var altOrgan = q('Cá rô đồng nhìn ngang với mảng mang đỏ nhạt bên dưới và khoang lấy khí xanh nhạt phía trên mang cùng chấm oxygen xanh dương.', 'Side view of climbing perch showing pale-red gills below, light-blue air cavity above, and blue oxygen dots.');
  var altCrawl = q('Cá rô đồng trên mặt bùn nâu, gai nắp mang tì xuống dưới và mũi tên xanh lá chỉ hướng đuôi đẩy thân tiến tới.', 'Climbing perch on brown mud with gill spines braced down and green arrow showing forward tail push.');
  var altWater = q('Chậu nước tù màu vàng nâu ấm có ít oxygen tan với cá rô đồng đang ở bên trong.', 'Tank of warm brownish still water with low dissolved oxygen and a climbing perch inside.');

  function mc(id, kind, prompt, options, explain, figure) {
    var o = {
      id: id, type: 'mcq', kind: kind, prompt: prompt,
      options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }),
      explain: explain
    };
    if (figure) o.figure = figure;
    return o;
  }

  /* ===== LESSON DATA ===== */
  KL.registerLesson({
    id: 'b8-climbing-perch',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Nhân tố sinh thái: sao cá rô đồng rời nước lên bờ cỏ ướt mà vẫn sống và bò đi được?',
      'Extension on Ecological factors: how can climbing perch leave water and crawl across wet grass?'
    ),
    terms: [
      q('môi trường', 'environment'),
      q('nhân tố sinh thái vô sinh', 'abiotic factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('giới hạn sinh thái', 'ecological tolerance'),
      q('thích nghi', 'adaptation'),
      q('hô hấp', 'respiration'),
      q('oxygen', 'oxygen'),
      q('mạch máu', 'blood vessel')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Mộng Cầm', verified: '2026-12-31', title: q('Cá rô đồng không có chân, sao đi được trên đất?', 'No legs: how does the climbing perch move on land? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=jVA3je9Qcpk' },
      { kind: 'video', lang: 'en', source: 'Sauti Reese', verified: '2026-12-31', title: q('Khoang lấy khí trên mang của một số loài cá (tiếng Anh)', 'Labyrinth organs: how some fish breathe air'), url: 'https://www.youtube.com/watch?v=ade6qOQD5l0' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Chiều đó mưa đầu mùa đổ xuống, con chạy ra sân thấy hai con cá rô đang lách từng chút trên bờ cỏ ướt, cách mương cả chục bước. Cá mè rớt khỏi nước một lát là nằm im, còn hai con cá rô này vẫn quẫy khoẻ re.',
          'When early rain poured down, two climbing perch were wriggling across the wet grass ten paces from the ditch. Carp go limp soon out of water, yet both climbing perch kept thrashing strongly.'
        ),
        prompt: q(
          'Nhờ đâu cá rô đồng rời khỏi nước lên bờ cỏ ướt mà vẫn lấy được oxygen và di chuyển tới trước?',
          'How does the climbing perch get oxygen and move forward across wet grass out of water?'
        ),
        figure: {
          svg: figHook,
          alt: q('Hai con cá rô đồng màu xám nâu có gai vây lưng trên bãi cỏ ướt xanh lá cùng dấu hỏi.', 'Two grey-brown climbing perch with spiny fins on wet green grass and a question mark.')
        },
        options: [
          { text: q('Cá rô nhịn thở như người đang lặn, rồi chống hai vây ngực xuống đất mà bước', 'The perch holds its breath like a diver and walks along on its two chest fins') },
          { text: q('Cá rô có khoang khí trên mang, tì gai nắp mang rồi quẫy đuôi đẩy mình', 'It has an air cavity above the gills, braces gill spines, and pushes with its tail') },
          { text: q('Da cá rô ướt nên thấm nước mưa thay cho thở, còn thân trượt theo dòng nước chảy', 'Its wet skin soaks up rain instead of breathing, and its body slides along with the runoff') }
        ],
        answer: 1,
        reveal: q(
          'Ngoài mang lấy oxygen trong nước, cá rô có thêm khoang nhiều mạch máu phía trên mang để lấy oxygen từ không khí, còn gai nắp mang và đuôi giúp nó tì bám rồi đẩy thân đi trên đất ướt.',
          'Besides gills for water oxygen, climbing perch has a blood-rich cavity above the gills to take oxygen from air, while gill spines and its tail anchor and push it over wet ground.'
        )
      },

      explore: {
        intro: q(
          'Chậu mẫu giả sử: một con cá rô, 10 lít nước 25 °C, 10 phút ngoi một lần; các ca trò 1 đều giả sử. Đoán trước rồi xem.',
          'Supposed baseline tank: one climbing perch, 10 L water at 25 °C, gulping every 10 min; game 1 cases are supposed. Guess first.'
        ),
        widget: 'b8-climbing-perch/lab',
        tasks: [
          { id: 'b8cb-t1', auto: true, text: q('Mở Cá ngoi lên đớp khí nhiều hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the fish gulp air more or less often? Get 4 cases right on the first guess.') },
          { id: 'b8cb-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8cb-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong sáu ca vừa đoán, những ca làm đổi số lần ngoi có chung điều gì?', 'Answer for yourself, then tick: in the six cases, what do the ones that changed the surfacing have in common?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cấu tạo nào giúp cá rô đồng thích nghi với nước thiếu khí và đất ướt?', 'What structures help climbing perch adapt to low-oxygen water and wet ground?'),
            items: [
              { svg: figOrgan, alt: altOrgan,
                text: q('Cá rô có mang như mọi loài cá khác để lấy **oxygen** tan trong nước.', 'Climbing perch has gills like other fish to absorb dissolved **oxygen** in water.') },
              { svg: figOrgan, alt: altOrgan,
                text: q('Phía trên mang có thêm khoang nhiều nếp mỏng đầy **mạch máu**: cơ quan hô hấp phụ.', 'Above the gills lies a cavity with thin folds rich in **blood vessels**: an extra breathing organ.') },
              { svg: figOrgan, alt: altOrgan,
                text: q('Khi cá ngoi lên đớp khí, **oxygen** từ không khí thấm vào máu ở khoang đó.', 'When the fish gulps air, **oxygen** from air passes straight into blood in that cavity.') },
              { svg: figCrawl, alt: altCrawl,
                text: q('Mép nắp mang có gai nhọn; trên đất, cá tì gai làm điểm bám rồi quẫy đuôi đẩy tới.', 'Gill covers carry sharp spines; on land it braces those spines and pushes with its tail.') },
              { svg: figWater, alt: altWater,
                text: q('Nước tù, ấm, nhiều cây cỏ mục thường có rất ít **oxygen** tan trong nước.', 'Warm, still water full of rotting plants holds very little dissolved **oxygen**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cá nào cũng chỉ thở bằng mang? Không: cá rô có thêm khoang trên mang lấy oxygen từ không khí khi ngoi lên.', 'All fish breathe only through gills? No: climbing perch also has a cavity above the gills that takes oxygen from air.') },
          {
            type: 'check',
            question: mc('b8cb-c1', 'explain',
              q('Giả sử hai chậu như nhau, mỗi chậu một cá rô; chậu trái có lưới ngăn ngoi, chậu phải mở; oxygen tan cạn dần; cá trái đuối trước dù mang khoẻ. Vì sao?',
                'Suppose two equal tanks hold one perch each; the left has a submerged net blocking air, the right is open; water oxygen drops and left weakens first despite healthy gills. Why?'),
              [
                [q('Tấm lưới làm nước chậu trái đứng yên nên không có nước mới chảy qua mang con cá', 'The net keeps the left water still, so no fresh water can flow over the gills'),
                  q('Cá há miệng, nắp mang đóng mở liên tục thì nước có chảy qua mang không?', 'When a fish opens its mouth and pumps its gill covers, does water move over the gills?')],
                [q('Lưới ngăn ngoi nên cá trái không dùng được khoang trên mang lấy khí từ không khí', 'Blocked from surfacing, it cannot use its upper cavity to take oxygen from air'),
                  q('Khi oxygen tan cạn dần, cá cần ngoi đớp khí; lưới chìm chặn đường nên cá chậu trái thiếu oxygen trước.', 'As water oxygen falls, surfacing is vital; blocking it starves the left fish of oxygen first.'), true],
                [q('Tấm lưới che bớt ánh sáng nên con cá trái hoảng, quẫy nhiều rồi mau mệt', 'The net blocks some light, so the left fish panics, thrashes and tires quickly'),
                  q('Cả hai chậu lúc đầu cá đều khoẻ. Điều gì trong nước đổi dần theo thời gian?', 'Both fish were strong at first. What in the water changed as time passed?')],
                [q('Tấm lưới chiếm chỗ nên chậu trái ít nước hơn, oxygen trong đó cạn sớm hơn hẳn', 'The net takes up room, so the left tank holds less water and runs out far sooner'),
                  q('Một tấm lưới mỏng chiếm được bao nhiêu chỗ trong cả chậu nước?', 'How much room does one thin net take up in a whole tank of water?')]
              ],
              q('Khi oxygen tan trong nước cạn dần, mang không còn lấy đủ. Lưới chìm ngăn con cá chậu trái ngoi lên dùng khoang khí trên mang để lấy oxygen từ không khí nên nó đuối trước.',
                'As dissolved oxygen drops, gills alone are not enough. The submerged net stops the left fish from surfacing to breathe air with its upper cavity, so it weakens first.'),
              { svg: figC1, alt: q('Chậu trái có lưới chìm ngăn cá rô ngoi lên, chậu phải mặt nước trống, hỏi vì sao con trái đuối trước.', 'Left tank has a submerged net blocking the perch, right tank is open, asking why the left weakens first.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật từ các thí nghiệm trên cá rô đồng', 'Measured figures from climbing perch studies'),
            items: [
              { svg: figRealNum, alt: q('Ở 25 °C, cá rô được ngoi đớp khí lấy khoảng một nửa lượng oxygen từ không khí, nửa kia qua mang.', 'At 25 °C, surfacing climbing perch take about half their oxygen from air and half through gills.'),
                text: q('Ở 25 °C, cá rô được ngoi đớp khí lấy chừng một nửa oxygen từ khí, nửa qua mang.', 'At 25 °C, surfacing perch draw roughly half their oxygen from air and half via gills.') },
              { svg: figRealNum, alt: q('Trong thí nghiệm ở Khánh Hoà, cá rô đồng bò trung bình 4,3 cm mỗi giây.', 'In a Khanh Hoa study, climbing perch crawled at an average speed of 4.3 cm per second.'),
                text: q('Trong thí nghiệm ở Khánh Hoà, cá rô đồng bò trung bình 4,3 cm mỗi giây.', 'In a Khanh Hoa experiment, climbing perch crawled at an average of 4.3 cm/s.') },
              { svg: figWater, alt: altWater,
                text: q('Khi nước hạ còn khoảng 3 cm, cá bắt đầu rời vũng; gặp nước mới thì ở lại.', 'When water falls to around 3 cm, fish leave; finding new water, they stay.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cá rô rời nước ở bao lâu cũng được? Không: dù lấy được oxygen từ không khí, nó vẫn là loài cá gắn với môi trường nước.', 'Can climbing perch stay out of water indefinitely? No: even breathing air, it remains a fish tied to water.') },
          {
            type: 'check',
            question: mc('b8cb-c2', 'real-world',
              q('Giả sử nhóm con chuyển mấy con cá rô từ nhà ngoại về, đi xe 2 tiếng, chỉ có một cái thùng. Cách nào hợp nhất?',
                'Suppose your group moves a few climbing perch home from Grandma’s on a 2 h ride with one box. Which way is best?'),
              [
                [q('Dùng thùng có nắp thoáng, lót cỏ ướt bên dưới và để ở chỗ mát', 'Use a vented box lined with wet grass and keep it in the shade'),
                  q('Nắp thoáng cấp không khí, cỏ ướt giữ ẩm và chỗ mát tránh nóng giúp cá khoẻ suốt chuyến đi.', 'Vents supply air, wet grass keeps moisture, and shade prevents overheating on the trip.'), true],
                [q('Đổ nước đầy sát miệng thùng rồi đậy kín nắp cho nước khỏi sóng sánh', 'Fill water right to the rim and seal the lid tight against splashing'),
                  q('Suốt 2 tiếng trong thùng ấy, khi nước thiếu oxygen thì cá rô sẽ muốn làm gì?', 'During 2 hours in that box, what will the perch want to do when oxygen runs low?')],
                [q('Để thùng khô ráo cho nhẹ tay rồi buộc phơi ngoài yên xe dưới nắng', 'Leave the box bone dry to keep it light and strap it on the sunny seat'),
                  q('Thùng khô lại phơi nắng suốt 2 tiếng sẽ làm mang và khoang khí của cá bị sao?', 'Dry and baking in sunlight for 2 hours—what happens to its gills and air cavity?')],
                [q('Bọc kín từng con cá trong túi ni lông nhỏ rồi cột thật chặt cho khỏi quẫy', 'Wrap each fish tightly in a small sealed plastic bag so it stops thrashing'),
                  q('Cột chặt túi ni lông kín thì oxygen cho cá thở lấy từ đâu ra?', 'Inside a tightly knotted plastic bag, where would fresh oxygen come from?')]
              ],
              q('Nên dùng thùng nắp thoáng lót cỏ ướt và để chỗ mát: nắp thoáng cho không khí vào để cá thở, còn cỏ ướt và bóng mát giữ ẩm cho mang và khoang lấy khí suốt 2 tiếng đi xe.',
                'A vented box lined with wet grass in the shade works best: vents supply air while wet grass and shade keep the gills and air cavity moist for the 2 h ride.'),
              { svg: figC2, alt: q('Một cái thùng chứa cá rô đồng cho chuyến xe 2 tiếng, hỏi chuyển cá cách nào hợp nhất.', 'One box holding climbing perch for a 2 h ride, asking which transport method is best.') })
          },
          { type: 'callout', kind: 'warning', text: q('Gai lưng và gai nắp mang cá rô đâm rất đau, không bắt tay không; trời mưa giông không ra mương hay ruộng, muốn xem hãy đi cùng người lớn.', 'Climbing perch spines jab hard—never grab bare-handed; stay off ditches and fields in storms, and go with an adult.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: khoang khí trên mang, gai nắp mang và đuôi, nước tù ít oxygen, tốc độ bò 4,3 cm/giây.', 'Summary of four points: upper air cavity, spines and tail, still water low O2, 4.3 cm/s crawl.') },
        keyPoints: [
          { svg: figOrgan, alt: altOrgan, text: q('Cá rô có mang và khoang nhiều mạch máu trên mang lấy khí.', 'Climbing perch has gills plus a blood-rich cavity taking air.') },
          { svg: figCrawl, alt: altCrawl, text: q('Trên đất ướt, cá tì gai nắp mang và quẫy đuôi đẩy tới.', 'On wet ground, it braces gill spines and pushes with its tail.') },
          { svg: figWater, alt: altWater, text: q('Nước tù, ấm, nhiều cỏ mục có rất ít oxygen tan.', 'Warm, still water with rotting plants holds very little oxygen.') },
          { svg: figRealNum, alt: q('Thí nghiệm ở Khánh Hoà ghi nhận cá rô bò trung bình 4,3 cm mỗi giây.', 'A Khanh Hoa study recorded an average crawl speed of 4.3 cm/s.'),
            text: q('Thí nghiệm ở Khánh Hoà đo cá bò trung bình 4,3 cm mỗi giây.', 'A Khanh Hoa study measured an average crawl of 4.3 cm/s.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Nối Nhân tố sinh thái: lượng oxygen tan trong nước là nhân tố vô sinh giới hạn loài cá.', 'Links to Ecological factors: dissolved oxygen is an abiotic factor limiting fish species.') },
          { lesson: 'b8-environment', note: q('Nối Môi trường: cá rô thích nghi với vùng nước cạn, thiếu khí nhờ khoang khí và gai nắp mang.', 'Links to Environment: climbing perch adapts to shallow, low-oxygen water via its air cavity and spines.') }
        ]
      },

      practice: {
        questions: [
          mc('b8cb-p1', 'connect',
            q('Nối Nhân tố sinh thái: giả sử đoạn mương đầy bèo che kín, nước ấm và hôi; cá rô vẫn còn, cá mè biến mất. Nhân tố nào vượt giới hạn của cá mè mà cá rô chịu được?',
              'Link to Ecological factors: suppose duckweed covers a warm, foul ditch; climbing perch stays while carp vanishes. Which factor passed carp’s limit yet climbing perch tolerated?'),
            [
              [q('Độ sâu của nước, vì bèo chiếm chỗ làm mương cạn quá mức cá mè cần', 'Water depth, since the floating weeds take up room and make the ditch too shallow'),
                q('Bèo nổi hay chìm? Đề có chỗ nào nói mương bị cạn không?', 'Do these weeds float or sink? Does the question say the ditch got shallow?')],
              [q('Ánh sáng, vì bèo che tối quá nên cá mè không thấy đường bơi', 'Light, since the weeds make it so dark that carp cannot see to swim'),
                q('Đêm nào mương cũng tối, cá mè có biến mất không? Đọc lại các dấu hiệu của nước.', 'The ditch is dark every night, yet do carp vanish? Reread the clues about the water.')],
              [q('Lượng oxygen tan trong nước quá thấp so với giới hạn chịu đựng của cá mè', 'Dissolved oxygen in the water fell below carp’s tolerance limit'),
                q('Cá mè chỉ thở bằng mang nên trượt giới hạn khi oxygen tan thấp; cá rô còn ngoi lấy khí được.', 'Carp relies solely on gills so low dissolved oxygen exceeds its limit, while perch breathes air.'), true],
              [q('Tốc độ dòng chảy trong mương quá xiết cuốn hết đàn cá mè ra sông lớn', 'Fast rushing currents swept the whole school of carp out to the river'),
                q('Đoạn mương đầy bèo che kín và có mùi hôi là nước chảy xiết hay nước tù đọng?', 'Is a duckweed-choked, foul ditch rushing water or stagnant water low in oxygen?')]
            ],
            q('Nước ấm, tù, đầy bèo che kín và bốc mùi hôi có lượng oxygen tan rất thấp. Mức này vượt giới hạn sinh thái của cá mè, còn cá rô chịu được vì ngoi lên đớp khí.',
              'Warm, stagnant, duckweed-covered foul water holds very little dissolved oxygen. That drops past carp’s ecological limit, whereas climbing perch copes by gulping air.'),
            { svg: figP1, alt: q('Đoạn mương đầy bèo che kín, nước ấm đục: cá rô còn, cá mè mất, hỏi nhân tố nào vượt giới hạn.', 'Duckweed-covered warm ditch: perch stays, carp gone, asking which factor passed the limit.') }),
          mc('b8cb-p2', 'find-error',
            q('Bạn Bảo nói: "Cá rô thở được không khí nên để trên nền xi măng khô cả ngày cũng chẳng sao!". Vì sao bạn Bảo nhầm?',
              'Bao says: "Climbing perch can breathe air, so leaving it on dry concrete all day is fine!" Why is Bao wrong?'),
            [
              [q('Nền xi măng nóng lên thì lớp không khí sát đất hết oxygen cho cá rô hít vào', 'As the concrete warms, the air near the ground runs out of oxygen for the fish'),
                q('Con ngồi chơi trên nền xi măng thì có thở được không?', 'Can you breathe while sitting and playing on a concrete floor?')],
              [q('Nền xi măng cứng làm gãy gai nắp mang, mà mất gai thì cá không thở được nữa', 'Hard concrete snaps the gill cover spines, and a fish without spines cannot breathe'),
                q('Gai nắp mang làm việc gì: lấy oxygen hay tì xuống đất?', 'What are the gill cover spines for: taking in oxygen or bracing on the ground?')],
              [q('Cá rô chỉ dùng được khoang khí vào ban đêm, còn ban ngày chỉ thở bằng mang', 'Climbing perch only uses its air cavity at night and relies on gills by day'),
                q('Đếm cá trong chậu lúc ban ngày, con có thấy nó ngoi lên đớp khí không?', 'Watching a perch in a tank by day, would you see it come up to gulp air?')],
              [q('Nền khô làm cá mất nước, khoang lấy khí khô đi nên không sống nổi cả ngày', 'Dry concrete dehydrates it and dries the air cavity, so it cannot last all day'),
                q('Khoang lấy khí và mang cần giữ ẩm; giữ ẩm kĩ cá mới sống ngoài nước được chừng 6–10 giờ.', 'Its air cavity and gills must stay moist; even kept wet it lasts only roughly 6–10 hours.'), true]
            ],
            q('Khoang lấy khí trên mang chỉ trao đổi khí được khi còn ẩm. Trên nền xi măng khô, cá mất nước nhanh và không sống nổi cả ngày (ngay cả khi giữ ẩm, thí nghiệm chỉ thấy nó sống ngoài nước 6–10 giờ).',
              'The air cavity only exchanges gas while moist. On dry concrete the fish dries out fast and cannot survive all day (even kept moist, tests show only 6–10 hours out of water).'),
            { svg: figP2, alt: q('Khung ghi lời bạn Bảo nói cá rô để trên nền xi măng khô cả ngày cũng ổn, hỏi bạn Bảo nhầm ở đâu.', 'Frame quoting Bao saying dry concrete all day is fine for climbing perch, asking where Bao is wrong.') }),
          mc('b8cb-p3', 'what-if',
            q('Giả sử một con cá rô bị mòn hết gai ở nắp mang nhưng khoang khí vẫn tốt; khi lên bãi cỏ ướt, nó thở và bò ra sao so với con lành?',
              'Suppose a climbing perch has worn down all its gill-cover spines while its air cavity works fine; on wet grass, how do its breathing and crawling compare to a healthy fish?'),
            [
              [q('Chết ngạt ngay vì gai nắp mang chính là bộ phận hút oxygen từ không khí vào máu', 'Suffocates at once because gill spines are what absorb oxygen from air into blood'),
                q('Bộ phận nào lấy oxygen từ không khí, còn gai nắp mang dùng để làm việc gì khi trên đất?', 'Which organ takes oxygen from air, and what job do the gill spines do on land?')],
              [q('Vẫn thở được bình thường, nhưng bò trượt yếu hơn vì mất gai tì làm điểm bám', 'Still breathes fine, yet crawls poorly because it lost the spines that anchor it'),
                q('Khoang khí vẫn tốt nên cá vẫn thở, nhưng thiếu gai nắp mang làm điểm tì nên quẫy đuôi khó đẩy tới.', 'Its air cavity still breathes fine, yet without spines to brace, tail pushes slip instead of moving forward.'), true],
              [q('Bò nhanh hơn hẳn con lành vì nắp mang trơn nhẵn nên ít bị vướng vào ngọn cỏ', 'Crawls much faster than healthy fish because smooth covers snag less on grass'),
                q('Con mang dép mòn đế đi trên sàn ướt thì nhanh hơn hay chậm hơn?', 'Do you walk faster or slower on a wet floor in shoes with worn-out soles?')],
              [q('Không khác gì con lành cả, vì cá rô chỉ dùng riêng cái đuôi để trườn trên đất', 'No different from healthy fish, because it uses only its tail to move on land'),
                q('Xem lại phần Vì sao: trước khi quẫy đuôi, cá rô làm gì?', 'Look back at the Why part: what does the perch do before it flicks its tail?')]
            ],
            q('Khoang khí trên mang vẫn tốt nên con cá vẫn lấy được oxygen từ không khí để thở. Tuy nhiên, vì mòn hết gai nắp mang nên nó mất điểm bám xuống đất ướt, bò trượt và chậm hơn hẳn con lành.',
              'With an intact air cavity it still breathes air normally. Without gill-cover spines to anchor on wet ground, however, its tail pushes slip and it crawls far worse than a healthy fish.'),
            { svg: figP3, alt: q('Trái: cá rô mòn hết gai nắp mang; phải: cá lành còn đủ gai, hỏi thở và bò khác sao.', 'Left: climbing perch with worn gill spines; right: healthy fish with spines, asking how breathing and crawling differ.') }),
          {
            id: 'b8cb-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử cá rô bò trung bình 4 cm mỗi giây, cứ bò 5 phút lại nghỉ; nó bò tất cả 3 lượt như vậy thì tới mương mới. Quãng đường dài bao nhiêu mét?',
              'Suppose a climbing perch crawls at 4 cm/s for 5 min before resting, completing 3 such bouts to reach a new ditch. How many metres did it crawl?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 4 cm mỗi giây, 5 phút mỗi lượt, bò tất cả 3 lượt, hỏi đi được mấy mét.', 'Box showing 4 cm/s, 5 min per bout, 3 bouts total, asking distance in metres.') },
            answer: 36, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 12, feedback: q('Con mới tính quãng đường của một lượt 5 phút (12 m); cá bò tất cả 3 lượt như vậy nhé?', 'You found one 5 min bout (12 m); remember the fish crawled 3 bouts total?') },
              { value: 3600, feedback: q('Con tính đúng số xăng-ti-mét rồi, nhưng đề hỏi quãng đường dài bao nhiêu mét — cần đổi đơn vị nhé?', 'You got the right number of centimetres, yet the question asks for metres—convert the unit?') },
              { value: 0.6, feedback: q('Con nhân thẳng số phút với 4 cm mỗi giây mà quên đổi 5 phút ra giây trước nhé?', 'You multiplied minutes straight by 4 cm/s without converting 5 min into seconds first?') }
            ],
            wrongFeedback: q('Kiểm lại ba bước: đổi 5 phút ra giây, nhân với 3 lượt rồi nhân 4 cm mỗi giây, xong đổi ra mét nhé?', 'Recheck three steps: convert 5 min to seconds, multiply by 3 bouts and 4 cm/s, then convert to metres?'),
            hint: q('Mỗi lượt 5 phút bằng bao nhiêu giây? 3 lượt tổng cộng bao nhiêu giây, đi được bao nhiêu cm rồi đổi ra mét?', 'How many seconds are in 5 min? How many total seconds in 3 bouts, how many cm, then metres?'),
            explain: q('Mỗi lượt 5 phút = 5 × 60 = 300 giây; 3 lượt = 900 giây. Quãng đường là 900 × 4 = 3 600 cm = 36 m.',
              'Each 5 min bout is 5 × 60 = 300 s; 3 bouts = 900 s. Distance is 900 × 4 = 3 600 cm = 36 m.')
          },
          {
            id: 'b8cb-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng một con cá rô đồng rời vũng cạn đi tìm chỗ nước mới.',
              'Put the 5 stages of a climbing perch leaving a drying puddle for new water in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Nước trong vũng cạn xuống còn một lớp mỏng', 'Water in the puddle shrinks to a thin shallow layer') },
              { text: q('Cá rô trườn ra khỏi vũng nước cạn', 'The climbing perch wriggles out of the shallow puddle') },
              { text: q('Gai nắp mang tì vào đất ướt làm điểm bám', 'Gill-cover spines dig into wet ground as an anchor') },
              { text: q('Đuôi quẫy đẩy thân cá tiến về phía trước', 'The tail pushes the fish’s body forward') },
              { text: q('Cá gặp vũng nước mới và ở lại đó', 'The fish reaches a new water pool and stays there') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Nước trong vũng cạn mỏng -> cá trườn ra khỏi vũng -> gai nắp mang tì vào đất ướt -> đuôi quẫy đẩy thân tới trước -> gặp vũng nước mới và ở lại.',
              'Puddle shrinks -> fish exits -> gill spines anchor on wet soil -> tail pushes body forward -> reaches new water and stays.')
          },
          mc('b8cb-p6', 'real-world',
            q('Bảng bốn cái ao giả sử: bác Tư muốn cá rô ở lại qua mùa khô và mùa mưa bò ra ruộng được, cần sâu ít nhất 40 cm và cách mương không quá 50 m. Chọn ao nào?',
              'Table of four supposed ponds: Uncle Tu wants perch to stay through dry season and crawl to fields in rain, needing depth ≥ 40 cm and distance to ditch ≤ 50 m. Which pond?'),
            [
              [q('Ao A, vì sâu tới 80 cm là sâu nhất trong cả bảng số liệu', 'Pond A, deepest of all at 80 cm in the whole table'),
                q('Ao A sâu 80 cm nhưng cách mương tới 300 m có nằm trong mức không quá 50 m không?', 'Pond A is 80 cm deep, yet is 300 m to the ditch within the 50 m limit?')],
              [q('Ao B, vì chỉ cách con mương gần nhất 20 m là gần nhất bảng', 'Pond B, closest to the ditch at just 20 m away'),
                q('Ao B cách mương 20 m nhưng cuối mùa khô chỉ sâu 5 cm có đạt ít nhất 40 cm không?', 'Pond B is 20 m away, yet does 5 cm dry-season depth meet the 40 cm minimum?')],
              [q('Ao C, sâu 60 cm và cách mương 25 m, đạt đủ cả hai mức', 'Pond C, 60 cm deep and 25 m from ditch, meeting both'),
                q('Ao C đạt đồng thời hai điều kiện: sâu 60 cm (≥ 40 cm) và cách mương 25 m (≤ 50 m).', 'Pond C meets both limits: 60 cm deep (≥ 40 cm) and 25 m away (≤ 50 m).'), true],
              [q('Ao D, sâu 15 cm cuối mùa khô và cách mương 150 m', 'Pond D, 15 cm deep in dry season and 150 m away'),
                q('So 15 cm với mốc 40 cm và 150 m với mốc 50 m xem ao D có đạt điều kiện nào không?', 'Compare 15 cm against 40 cm and 150 m against 50 m—does Pond D pass either?')]
            ],
            q('Chỉ ao C đạt cả hai điều kiện: sâu 60 cm (≥ 40 cm) và cách mương 25 m (≤ 50 m). Ao A quá xa mương (300 m), ao B quá nông (5 cm), ao D trượt cả hai.',
              'Only Pond C passes both limits: 60 cm deep (≥ 40 cm) and 25 m from the ditch (≤ 50 m). A is too far (300 m), B is too shallow (5 cm), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn cái ao giả sử: A 80 cm và 300 m; B 5 và 20; C 60 và 25; D 15 và 150.', 'Table of four supposed ponds: A 80 cm and 300 m; B 5 and 20; C 60 and 25; D 15 and 150.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về chậu cá sau đêm mưa, phép thử sục khí và lời em nhỏ về cá rô leo dừa.',
          'Three supposed cases on a rainy-night tank, an aeration fair test, and a sibling’s coconut-tree claim.'
        ),
        questions: [
          mc('b8cb-a1', 'real-world',
            q('Giả sử hai chậu cá rô cùng cỡ, cùng số cá, có mái che; sau đêm mưa lớn, chậu trái mất 2 con, quanh chậu có vệt ướt ra cỏ, chậu phải còn đủ. Nghi gì trước và kiểm sao?',
              'Suppose two covered equal tanks hold equal perch; after heavy rain, the left misses 2 fish with wet trails onto grass, while the right stays full. What to suspect and test?'),
            [
              [q('Nghi nước mưa dâng gần miệng chậu trái nên cá trườn ra; lần vệt ướt, đo mép nước hai chậu, đậy lưới một chậu vài đêm mưa để so', 'Suspect rain raised water near rim so fish crawled out; trace trails, check rims, cover one tank over rainy nights'),
                q('Lần vệt ướt, đo khoảng mép nước và so một chậu đậy lưới với chậu không đậy lưới kiểm trực tiếp giả thuyết.', 'Tracing trails, measuring water height, and comparing a mesh-covered tank over rainy nights tests the cause directly.'), true],
              [q('Nghi mèo hoang vào bắt mất cá; rào kín cả hai chậu cùng một lúc rồi chờ thêm một tuần xem cá ở hai chậu có còn bị mất nữa không', 'Suspect a stray cat took the fish; fence both tanks at the same time and wait a week to see if more fish go missing'),
                q('Rào cả hai chậu thì lấy gì mà so? Vệt ướt và mực nước trong hình kể thêm điều gì?', 'If both tanks are fenced, what do you compare? What do the wet trail and water levels tell you?')],
              [q('Nghi cá chậu trái bị bệnh, chết rồi chìm xuống đáy; thay hết nước ở cả hai chậu rồi vài ngày sau đếm lại xem còn sống bao nhiêu con', 'Suspect sick fish that died and sank in the left tank; change all the water in both tanks and count survivors days later'),
                q('Nếu cá chìm dưới đáy chậu thì vệt ướt ra tới bãi cỏ từ đâu mà có?', 'If the fish sank to the bottom, where did the wet trail to the grass come from?')],
              [q('Nghi ai đó đếm nhầm từ đầu; đếm lại chậu trái đúng một lần, nếu thấy vẫn còn thiếu thì mua thêm hai con thả vào cho đủ số', 'Suspect a wrong count from the start; recount the left tank once and buy two more fish to fill the gap if needed'),
                q('Mua thêm cá có cho con biết vì sao hai con kia mất không?', 'Does buying more fish tell you why the other two went missing?')]
            ],
            q('Nên nghi nước mưa hắt hoặc chảy vào làm mực nước chậu trái dâng gần miệng để cá trườn ra. Kiểm bằng cách lần theo vệt ướt, đo khoảng từ mặt nước tới miệng mỗi chậu, rồi đậy lưới một chậu và để chậu kia vài đêm mưa để so.',
              'Suspect rain raised water near the left rim so fish crawled out. Trace the wet trails, measure the gap from water to rim in both tanks, then cover one tank with mesh over rainy nights to compare.'),
            { svg: figA1, alt: q('Chậu trái mực nước sát miệng mất 2 con có vệt ướt ra ngoài; chậu phải nước thấp còn đủ, hỏi nghi gì và kiểm sao.', 'Left tank brimming with 2 fish missing and wet trail outside; right tank lower and full, asking what to suspect and test.') }),
          mc('b8cb-a2', 'real-world',
            q('Giả sử một nhóm muốn biết nước ít oxygen có làm cá rô ngoi đớp khí nhiều hơn không, chỉ đứng quan sát, không hại cá. Bày thử sao cho công bằng?',
              'Suppose a group wants to test if low-oxygen water makes climbing perch gulp air more, observing gently without harming fish. How should they set up a fair test?'),
            [
              [q('Chậu sục khí dùng cá rô lớn đặt trong bóng râm, chậu không sục khí dùng cá rô nhỏ phơi ngoài nắng gắt rồi đếm một lần', 'Put big perch in a shaded aerated tank and small perch in a sunny still tank, counting once'),
                q('Đổi cả cỡ cá lẫn nhiệt độ nắng thì làm sao biết số lần ngoi khác nhau là do lượng oxygen?', 'Changing both fish size and sunlight hides whether dissolved oxygen caused the difference.')],
              [q('Chậu không sục khí đậy tấm lưới sát mặt nước không cho cá ngoi, chậu sục khí mở trống rồi so xem cá bên nào mệt trước', 'Cover the still tank with a net blocking surfacing and leave the aerated tank open to see which tires first'),
                q('Đề dặn không làm hại cá và muốn đếm số lần ngoi — chặn cá ngoi vừa gây hại vừa không đếm được nhé?', 'The prompt says never harm fish and count surfacings—blocking air both harms fish and prevents counting.')],
              [q('Đếm số lần ngoi của một con cá rô trong chậu sục khí suốt 10 phút, rồi so với một con cá mè ở chậu khác suốt 5 phút', 'Count surfacings of one climbing perch in an aerated tank for 10 min versus one carp in another tank for 5 min'),
                q('Đổi cả loài cá lẫn thời gian đếm thì phép thử về lượng oxygen có còn công bằng không?', 'Changing both fish species and counting time breaks a fair test of oxygen level.')],
              [q('Cá cùng cỡ, chậu cùng cỡ, cùng lượng nước và nhiệt độ; chỉ khác bên sục khí; đếm lần ngoi cùng phút, lặp nhiều con, luôn để ngoi được', 'Equal fish, tanks, water, and temperature; vary only aeration; count gulps over equal time, open surface'),
                q('Giữ cố định cỡ cá, chậu, lượng nước, nhiệt độ, thời gian đếm trên nhiều con và luôn để mặt thoáng, chỉ đổi sục khí là công bằng và an toàn.', 'Fixing fish size, tank, water, temperature and time across fish with open surfaces while varying only aeration is fair and safe.'), true]
            ],
            q('Cách thử công bằng và an toàn là dùng cá cùng cỡ, chậu cùng cỡ, cùng lượng nước và nhiệt độ; chỉ khác một bên có sục khí; đếm số lần ngoi trong cùng số phút, lặp trên nhiều con và luôn để cá ngoi lên mặt nước được.',
              'A fair, safe test uses equal-sized fish, tanks, water volume, and temperature, differing only in aeration; count surfacings over equal minutes across multiple fish while always keeping the surface open.'),
            { svg: figA2, alt: q('Hai khung trung tính chậu A và chậu B, hỏi bày thử công bằng đo số lần cá rô ngoi đớp khí.', 'Two neutral frames tank A and tank B, asking how to set up a fair surfacing test.') }),
          {
            id: 'b8cb-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Cá rô leo được lên tận ngọn dừa đó!". Con trả lời em thế nào?',
              'A younger sibling says: "Climbing perch can climb right up to the top of a coconut tree!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ nói cá rô leo được lên tận ngọn cây dừa, hỏi con trả lời sao.', 'Neutral frame quoting sibling saying climbing perch climbs to coconut tops, asking how you reply.') },
            points: [
              q('Cá rô chỉ bò trên đất ướt nhờ gai nắp mang và đuôi, không có chân bám cây.', 'It crawls on wet ground using gill spines and tail, with no feet to grip trunks.'),
              q('Thí nghiệm chỉ thấy cá vượt được dốc thoai thoải khoảng 25–30 độ.', 'Experiments show it only climbs gentle slopes of about 25–30 degrees.'),
              q('Gặp thân cây dựng đứng, thân cá dễ ngã nghiêng, không leo lên ngọn dừa được.', 'On a vertical trunk its body tips over, so it cannot climb a coconut tree.')
            ],
            model: q(
              'Chuyện leo ngọn dừa bị nói quá đó em: cá rô không có chân bám, nó chỉ tì gai nắp mang và quẫy đuôi để bò trên đất ướt. Thí nghiệm chỉ thấy nó vượt được dốc thoai thoải chừng 25–30 độ, còn gặp thân cây đứng là thân dễ ngã nghiêng ngay.',
              'Climbing coconut trees is an exaggeration: climbing perch has no feet and only braces gill spines while pushing with its tail on wet ground. Tests show it manages only 25–30 degree slopes and easily tips over on steep trunks.'
            ),
            explain: q('Câu trả lời cần giải thích nhẹ nhàng: chuyện leo ngọn dừa bị nói quá; thí nghiệm chỉ thấy cá vượt dốc thoai thoải chừng 25–30 độ và thân dễ ngã nghiêng khi gặp dốc đứng.',
              'A good reply gently notes coconut-tree climbing is exaggerated: tests show climbing perch only handles gentle 25–30 degree slopes and tips over on vertical trunks.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: cùng người lớn xem cá rô, cá lóc hay cá lia thia trong chậu ở nhà hoặc ở chợ, đứng yên đếm số lần cá ngoi lên đớp khí trong 5 phút, làm 3 lần; viết 2 câu nói con thấy gì, vì sao; không vớt cá ra khỏi nước.',
          'At-home task: with an adult, watch climbing perch, snakehead, or betta in a basin at home or a market, stand still and count air-gulping surfacings in 5 min, repeat 3 times, and write 2 sentences on what you saw and why; never lift the fish out of water.'
        )
      },

      review: {
        cards: [
          { id: 'b8cb-r1', front: q('Ngoài mang, bộ phận nào giúp cá rô đồng lấy được oxygen từ không khí?', 'Besides gills, which structure lets climbing perch take oxygen from air?'),
            back: q('Một khoang có nhiều nếp mỏng đầy mạch máu nằm phía trên mang (cơ quan hô hấp phụ).', 'A cavity of thin blood-rich folds above the gills (an extra breathing organ).') },
          { id: 'b8cb-r2', front: q('Không có chân, cá rô đồng di chuyển tới trước trên đất ướt bằng cách nào?', 'With no legs, how does climbing perch move forward on wet ground?'),
            back: q('Nó tì gai cứng ở mép nắp mang xuống đất làm điểm bám rồi quẫy đuôi đẩy thân tiến tới.', 'It braces stiff spines on its gill covers against wet ground and pushes forward with its tail.') },
          { id: 'b8cb-r3', front: q('Vì sao trong mương tù, ấm và nhiều cây mục, cá rô sống được còn nhiều loài cá khác dễ ngạt?', 'Why does climbing perch survive in warm, still, decaying ditches where other fish suffocate?'),
            back: q('Nước tù ấm có rất ít oxygen tan, nhưng cá rô ngoi lên đớp khí bằng khoang trên mang được.', 'Warm still water holds little dissolved oxygen, yet climbing perch can surface and breathe air.') },
          { id: 'b8cb-r4', front: q('Vì sao cá rô đồng không sống nổi cả ngày trên nền xi măng khô?', 'Why cannot climbing perch survive all day on dry concrete?'),
            back: q('Nền khô làm cá mất nước nhanh, khoang lấy khí và mang khô đi nên không trao đổi khí được nữa.', 'Dry concrete dehydrates it so its gills and air cavity dry out and stop exchanging gas.') },
          { id: 'b8cb-r5', front: q('Cá rô đồng có thật sự leo được lên ngọn cây không, và cần nhớ quy tắc an toàn nào?', 'Can climbing perch really climb tree tops, and what safety rule applies?'),
            back: q('Không, nó chỉ vượt được dốc chừng 25–30 độ; không bắt tay không vì gai sắc, không ra mương khi mưa giông.', 'No, it only manages 25–30 degree slopes; never grab bare-handed due to sharp spines, and avoid ditches in storms.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
