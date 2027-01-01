/* Lesson: c8-sun-print — Tranh in bằng nắng: sao chiếc lá để lại hình trắng trên nền xanh? /
 * Sun prints: why does a leaf leave a white shape on blue?
 * Mở rộng KHTN 8 — Hoá học: Phản ứng hoá học, Dung dịch.
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * một số liên kết ngoài trong đề bị bộ lọc URL chặn nên chỉ ghi tên tài liệu):
 * - RSC Education (The blueprint reaction, 3010606) [trích]:
 *   John Herschel nghĩ ra cách in năm 1842; nắng gắt khoảng 20 phút, trời mây mất mấy giờ;
 *   ánh sáng xanh và tử ngoại gây phản ứng; rửa nước cuốn chất chưa phản ứng.
 * - RSC Education (Making and using blueprint paper, 1591) [trích]:
 *   trong tối hai muối sắt không phản ứng; chất xanh không tan; an toàn đeo găng, kính, tránh trộn thêm acid.
 * - Science Museum Group (Album of cyanotypes of British and foreign ferns, co416960) [trích]:
 *   năm 1843, Anna Atkins làm cuốn sách đầu tiên dùng hình chụp, in hình rong biển bằng cách này.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + VTV4, https://www.youtube.com/watch?v=Fm0k1KXRzIk [đọc trọn lời thoại, tiếng Việt]
 *   + Natural History Museum, https://www.youtube.com/watch?v=xd1abDN51eI [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['c8-sun-print/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval, sun = D.sun, leafShape = D.leafShape, paper = D.paper, tray = D.tray;

  var INK = '#0f172a', BLUE = '#1d4ed8', DARKBLUE = '#1e3a8a', GREEN = '#16a34a',
    RED = '#dc2626', AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    PAPER = '#ecfccb', TRAY = '#bae6fd', SALT = '#eab308';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (phút|mức|g|ngày|tờ|miếng|lần|câu|cách|lọ|hộp|°C)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (min|level|g|days?|sheets?|pieces?|times?|cases?|ways?|jars?|boxes?|°C)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 4); }

  /* ===== Figures ===== */
  var figHook = card(
    rect(14, 14, 218, 160, '#fffbeb', LINE, 2, 10) +
    sun(62, 56, 15) + paper(96, 48, 114, 106, true, true) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'nắng vẽ tranh bằng cách nào?', 'how does sunlight print?', BLUE),
    246
  );

  var figReact = card(
    rect(14, 14, 372, 142, '#fffbeb', LINE, 2, 10) +
    sun(62, 54, 14) +
    rect(46, 84, 72, 54, PAPER, LINE, 1.8, 6) + dot(72, 111, 7, SALT, AMBER, 1.4) + dot(94, 111, 7, SALT, AMBER, 1.4) +
    go(130, 104, 186, 104, BLUE, 3.5) +
    rect(200, 52, 164, 86, DARKBLUE, LINE, 2, 6) +
    rect(224, 82, 18, 18, BLUE, '#93c5fd', 1.4, 2) +
    leafShape(296, 95, '#ffffff', DARKBLUE, 0.95) +
    lab(200, 192, 'nắng tạo chất xanh không tan', 'sun makes insoluble blue', DARKBLUE),
    226
  );

  var figRinse = card(
    rect(14, 14, 372, 142, '#eff6ff', LINE, 2, 10) +
    tray(44, 38, 186, 96, BLUE) + paper(86, 56, 102, 60, true, true) +
    go(244, 86, 294, 86, BLUE, 3.5) +
    dot(322, 74, 8, SALT, AMBER, 1.4) + dot(344, 98, 8, SALT, AMBER, 1.4) +
    lab(200, 192, 'nước rửa cuốn muối thừa đi', 'water rinses extra salts off', BLUE),
    226
  );

  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', INK) +
    rect(4, 62, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, '1842: Herschel (~20 phút)', '1842: Herschel (~20 min)', BLUE) +
    rect(4, 132, 392, 58, '#f0fdf4', GREEN, 2, 10) +
    lab(200, 154, '1843: sách ảnh rong biển', '1843: Atkins seaweed book', GREEN),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#fffbeb', LINE, 2, 10) +
    sun(60, 56, 12) + paper(86, 46, 80, 62, true, true) +
    rect(216, 18, 168, 108, '#eff6ff', LINE, 2, 10) +
    tray(238, 36, 124, 72, BLUE) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(102, 168, 'nắng tạo xanh', 'sun makes blue', DARKBLUE) +
    lab(296, 168, 'không tan', 'insoluble', BLUE) +
    lab(102, 228, 'lá che trắng', 'leaf white', GREEN) +
    lab(296, 228, 'găng, kính', 'gloves, eyes', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#e2e8f0', LINE, 2, 10) +
    tray(38, 52, 170, 90, BLUE) + paper(80, 68, 86, 58, false, false) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'chưa phơi đã rửa thì sao?', 'washed unexposed: what next?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#fffbeb', LINE, 2, 10) +
    sun(62, 54, 12) +
    rect(46, 92, 46, 52, PAPER, LINE, 1.6, 4) +
    rect(102, 92, 46, 52, PAPER, LINE, 1.6, 4) +
    rect(158, 92, 46, 52, PAPER, LINE, 1.6, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'thử 5, 10, 15 phút sao chắc?', 'how test 5, 10, 15 min?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    sun(122, 56, 14) +
    rect(40, 92, 66, 54, '#f8fafc', LINE, 1.8, 6) +
    rect(136, 92, 66, 54, '#f8fafc', LINE, 1.8, 6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nắng gây phản ứng hoá học?', 'sun causes chemical change?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(48, 44, 148, 98, '#334155', INK, 2, 8) +
    paper(88, 68, 68, 50, false, false) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Khoa nhầm ở đâu?', 'where is Khoa wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#fffbeb', LINE, 2, 10) +
    sun(122, 46, 13) +
    rect(34, 78, 178, 14, '#e0f2fe', BLUE, 1.8, 3) +
    paper(78, 102, 88, 52, false, true) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'kính chặn tử ngoại thì sao?', 'UV-blocking glass: what next?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 38, '18 g muối', '18 g salt', AMBER) +
    rect(206, 14, 186, 64, '#e0f2fe', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, 'nồng độ 12%', '12% strength', BLUE) +
    rect(8, 88, 186, 64, '#f8fafc', LINE, 2, 10, ' class="p4-tile"') +
    lab(101, 112, 'dung dịch ?', 'solution ?', INK) +
    rect(206, 88, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'nước mấy g?', 'water (g)?', GREEN) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'cần bao nhiêu gam nước?', 'how many grams of water?', RED),
    274
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '5', '3'],
      ['B', '45', '9'],
      ['C', '18', '8'],
      ['D', '30', '6']
    ];
    var s = lab(52, 28, 'Cách', 'Way', INK) +
      lab(168, 28, 'Phút', 'Min', BLUE) +
      lab(314, 28, 'Đậm (0–10)', 'Depth (0–10)', GREEN) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-way="' + r[0] + '" data-min="' + r[1] + '" data-depth="' + r[2] + '"') +
        same(52, y0 + 37, r[0], INK) +
        same(174, y0 + 37, r[1], INK) +
        same(318, y0 + 37, r[2], INK);
    });
    return card(s + lab(200, 340, 'cách nào đạt cả hai mức?', 'which way meets both?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(34, 52, 74, 88, '#475569', INK, 2, 6) +
    rect(136, 52, 74, 88, '#475569', INK, 2, 6) +
    path('M162,52 L176,72 L166,86', '#facc15', 3) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm thế nào?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(36, 54, 72, 78, '#fef3c7', AMBER, 2, 4) +
    rect(136, 54, 72, 78, '#f1f5f9', SLATE, 2, 4) +
    path('M146,66 H198 M146,84 H198 M146,102 H198 M146,120 H198', '#cbd5e1', 1.4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so giấy dó, lụa sao đều?', 'how test paper vs silk?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    rect(56, 68, 34, 62, '#cbd5e1', LINE, 1.8, 5) + rect(64, 56, 18, 12, '#94a3b8', LINE, 1.6, 2) +
    rect(108, 68, 34, 62, '#cbd5e1', LINE, 1.8, 5) + rect(116, 56, 18, 12, '#94a3b8', LINE, 1.6, 2) +
    rect(160, 74, 30, 56, '#e2e8f0', LINE, 1.8, 5) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altReact = q('Ánh nắng chiếu lên giấy quét chấm vàng muối sắt tạo chất mới màu xanh đậm không tan quanh hình lá trắng.',
    'Sunlight shining on paper with yellow iron salt dots creates insoluble dark-blue product around a white leaf shape.');
  var altRinse = q('Khay nước xanh nhạt rửa tờ tranh, cuốn các chấm muối vàng còn thừa ra khỏi giấy.',
    'A light-blue rinse tray washing the print, carrying leftover yellow salt dots off the paper.');
  var altReal = q('Hai khung số thật: năm 1842 John Herschel nghĩ ra, nắng gắt khoảng 20 phút; năm 1843 Anna Atkins in sách rong biển.',
    'Two real-number boxes: 1842 Herschel (~20 min sun) and 1843 Anna Atkins first photo book of ferns.');

  function mc(id, kind, prompt, options, explain, figure) {
    var o = {
      id: id, type: 'mcq', kind: kind, prompt: prompt,
      options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }),
      explain: explain
    };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c8-sun-print',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Phản ứng hoá học và Dung dịch: vì sao chỉ đặt chiếc lá lên giấy rồi phơi nắng lại ra bức tranh trắng trên nền xanh?',
      'A Chemical Reactions & Solutions extension: how can placing a leaf on paper in the sun create a white-on-blue print?'),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất phản ứng', 'reactant'),
      q('chất mới (sản phẩm)', 'product'),
      q('muối', 'salt'),
      q('dung dịch', 'solution'),
      q('tan', 'soluble'),
      q('không tan', 'insoluble'),
      q('nồng độ phần trăm', 'percentage concentration')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV4', verified: '2027-01-01',
        title: q('Sáng tạo với kĩ thuật in ảnh đơn sắc xanh', 'Creating with blue sun printing (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=Fm0k1KXRzIk' },
      { kind: 'video', lang: 'en', source: 'Natural History Museum', verified: '2027-01-01',
        title: q('Làm tranh in bằng nắng với giấy thủ công (tiếng Anh)', 'How to make an easy sun print'),
        url: 'https://www.youtube.com/watch?v=xd1abDN51eI' }
    ],
    steps: {
      hook: {
        scenario: q('Chị dẫn con đi coi triển lãm tranh. Có bức tranh nền xanh đậm, giữa là hình chiếc lá dương xỉ trắng rõ từng gân nhỏ. Chú hoạ sĩ nói không vẽ nét nào mà chỉ đặt lá lên giấy rồi phơi nắng.',
          'Your sister takes you to an art show. A deep-blue print has a crisp white fern leaf in the centre. The artist says he never drew a line—he just laid a leaf on paper in the sun.'),
        prompt: q('Ánh nắng không phải màu vẽ, sao chỉ đặt chiếc lá lên giấy rồi phơi nắng lại ra hình trắng trên nền xanh?',
          'Sunlight is not paint, so how does setting a leaf on paper in the sun leave a white shape on blue?'),
        figure: { svg: figHook, alt: q('Mặt trời vàng chiếu lên tờ tranh xanh đậm có hình chiếc lá trắng, bên cạnh dấu hỏi.', 'Yellow sun shining on a dark-blue print with a white leaf shape beside a question mark.') },
        options: [
          { text: q('Tờ giấy vốn nhuộm sẵn màu xanh đậm, nhựa tươi từ chiếc lá thấm xuống tẩy trắng chỗ nó nằm', 'The paper was already dyed dark blue and fresh sap from the leaf bleached the covered spot') },
          { text: q('Nắng gây phản ứng tạo chất xanh không tan ở chỗ hở, còn chỗ lá che vẫn giữ nguyên', 'Sunlight drives a reaction making insoluble blue while leaf-shaded spots stay unchanged') },
          { text: q('Ánh nắng làm cháy xém đều hết cả phần giấy hở quanh lá nên mặt giấy chuyển sang màu xanh đậm', 'Sunlight lightly scorches all the exposed paper around the leaf so the surface turns dark blue') }
        ],
        answer: 1,
        reveal: q('Giấy được quét sẵn dung dịch hai muối sắt màu vàng xanh nhạt. Ánh nắng làm hai muối phản ứng sinh chất mới màu xanh đậm không tan, còn chỗ bị lá che thì không.',
          'The paper is coated with two pale yellow-green iron salts. Sunlight makes them react into an insoluble dark-blue product, except where the leaf blocks light.')
      },
      explore: {
        intro: q('Tờ giấy mẫu phơi nắng 15 phút đạt độ đậm mức 5 ở trò 1 là tình huống giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The sample exposed 15 min to depth level 5 in game 1 is a supposed model. Pick a case, guess first, then see the result. Only your first guess counts.'),
        widget: 'c8-sun-print/lab',
        tasks: [
          { id: 'c8vd-t1', auto: true, text: q('Mở Xanh đậm hay nhạt? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Darker or lighter blue? Get 4 cases right on the first guess.') },
          { id: 'c8vd-t2', auto: true, text: q('Mở Ai làm việc này? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who does this job? Get 4 cases right on the first guess.') },
          { id: 'c8vd-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm tranh đậm hơn, nhạt hơn hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes make the print darker, lighter, or about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ánh nắng tạo ra chất mới màu xanh thế nào?', 'How does sunlight create the new blue product?'),
            items: [
              { svg: figReact, alt: altReact,
                text: q('Giấy quét sẵn **dung dịch** hai **muối** sắt màu vàng xanh nhạt, đều **tan** trong nước.', 'Paper is coated with a **solution** of two pale yellow-green iron **salts**, both **soluble** in water.') },
              { svg: figRinse, alt: altRinse,
                text: q('Nắng gây **phản ứng hoá học** tạo **chất mới (sản phẩm)** xanh đậm **không tan**; rửa nước cuốn muối thừa.', 'Sunlight drives a **chemical reaction** forming an **insoluble** dark-blue **product**; water rinses extra salts.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Màu xanh là mực pha sẵn trong giấy? Không: ban đầu giấy vàng xanh nhạt, màu xanh đậm là chất mới sinh ra.', 'Is blue pre-mixed ink in the paper? No: the paper starts pale yellow-green, and dark blue is a new product.') },
          {
            type: 'check',
            question: mc('c8vd-c1', 'explain',
              q('Giả sử chú hoạ sĩ lỡ đem tờ giấy vừa quét khô đi rửa nước ngay trong phòng tối, chưa phơi nắng phút nào. Rửa xong tờ giấy ra sao, vì sao?',
                'Suppose the artist accidentally rinses a freshly dried coated sheet in the darkroom with no sunlight at all. How does it look, and why?'),
              [
                [q('Xanh đậm đều cả tờ vì nước sạch làm hai muối sắt phản ứng liền với nhau', 'Uniformly dark blue because clean water immediately triggers the two iron salts to react'),
                  q('Lúc chú quét dung dịch lên giấy cũng có nước. Sao lúc đó giấy chưa xanh?', 'The solution brushed on also held water. Why was the paper not blue then?')],
                [q('Gần như trắng trơn vì hai muối sắt chưa phản ứng, còn tan được nên trôi hết theo nước', 'Nearly plain white because the unreacted iron salts stay soluble and wash away in water'),
                  q('Chưa phơi nắng nên chưa có chất xanh không tan; hai muối ban đầu tan hết theo nước rửa.', 'Without sunlight no insoluble blue forms, so the soluble starting salts wash right off.'), true],
                [q('Vẫn vàng xanh nhạt nguyên vẹn vì hai muối sắt đã khô thì bám chặt vô sợi giấy, nước không gỡ ra', 'Still pale yellow-green because dried iron salts lock onto the paper fibres'),
                  q('Muối ăn đã khô mà gặp lại nước thì sao? Hai muối sắt này lúc đầu được pha bằng gì?', 'What does dry table salt do when it meets water again? What were the iron salts mixed with?')],
                [q('Xanh đậm dần lúc đem phơi khô vì không khí trong phòng tối làm hai muối đổi màu', 'Slowly turns dark blue while drying because darkroom air makes both salts change colour'),
                  q('Tờ giấy đã để khô trong phòng tối đó rồi. Lúc ấy nó có tự xanh không?', 'The sheet already dried in that dark room. Did it turn blue by itself then?')]
              ],
              q('Chưa phơi nắng nên hai muối sắt chưa phản ứng tạo chất xanh không tan. Vì cả hai muối đều tan trong nước, rửa nước sẽ cuốn hết đi làm tờ giấy gần như trắng trơn.',
                'With no sunlight, no insoluble blue product forms. Because both starting iron salts dissolve in water, rinsing washes them away and leaves the sheet nearly white.'),
              { svg: figC1, alt: q('Tờ giấy vàng xanh nhạt nằm trong khay nước rửa trong phòng tối bên cạnh khung dấu hỏi.', 'A pale yellow-green sheet in a rinse tray inside a darkroom beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về lịch sử tranh in bằng nắng', 'Two real numbers from sun-print history'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Hội Hoá học Hoàng gia Anh: John Herschel nghĩ ra năm 1842; nắng gắt khoảng 20 phút, trời mây mất mấy giờ.', 'Royal Society of Chemistry: John Herschel invented it in 1842; ~20 min in bright sun, hours on cloudy days.') },
              { svg: figReact, alt: altReact,
                text: q('Bảo tàng Khoa học Anh: năm 1843, Anna Atkins làm cuốn sách đầu tiên dùng hình chụp in rong biển.', 'Science Museum: in 1843 Anna Atkins made the first photographically illustrated book of algae.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Rửa nước thì màu xanh trôi hết? Không: chất mới màu xanh đậm không tan trong nước nên bám lại trên giấy.', 'Does rinsing wash the blue away? No: the new dark-blue product is insoluble, so it stays on the paper.') },
          {
            type: 'check',
            question: mc('c8vd-c2', 'real-world',
              q('Giả sử nhóm học sinh muốn biết phơi lâu hơn có làm màu xanh đậm hơn không. Cách thử nào chắc nhất?',
                'Suppose students want to test whether longer sun exposure makes a darker blue. Which test is clearest?'),
              [
                [q('Phơi 1 miếng 5 phút lúc sáng sớm nắng dịu và phơi 1 miếng 15 phút lúc giữa trưa nắng gắt', 'Expose 1 piece for 5 min in gentle dawn light and 1 piece for 15 min at bright noon'),
                  q('Đổi cả thời gian lẫn độ gắt của nắng thì làm sao biết đậm hơn là do phơi lâu hay do nắng trưa?', 'Changing both time and sun brightness mixes two factors—how can you tell which caused the change?')],
                [q('Phơi 5 phút miếng giấy quét mỏng và phơi 15 phút miếng giấy quét dung dịch muối thật dày', 'Expose a thinly coated piece for 5 min and a thickly coated piece for 15 min'),
                  q('Khác cả độ dày lớp muối lẫn thời gian phơi thì kết quả có công bằng không?', 'Changing both coating thickness and exposure time makes the test unfair—what should stay equal?')],
                [q('Chỉ phơi đúng 1 miếng giấy trong 15 phút ngoài nắng rồi nhìn màu xanh là suy ra ngay được', 'Expose just 1 single sheet for 15 min in the sun and judge directly from its colour'),
                  q('Không có miếng phơi ngắn hơn để so bên cạnh thì làm sao biết phơi lâu có đậm hơn không?', 'Without shorter exposure times to compare beside it, how could 1 sheet show a trend?')],
                [q('Cắt tờ giấy quét sẵn thành miếng bằng nhau, phơi cùng chỗ lúc 5, 10, 15 phút, mỗi mức 4 miếng, rửa đều', 'Cut one sheet into equal pieces; expose 5, 10, 15 min (4 each) and rinse alike'),
                  q('Giữ cùng giấy, cùng nắng, cùng cách rửa, lặp 4 miếng mỗi mức 5, 10, 15 phút mới kết luận chắc.', 'Keeping paper, sun, and rinse identical across 4 pieces each at 5, 10, 15 min gives clear proof.'), true]
              ],
              q('Cắt cùng một tờ giấy quét sẵn, phơi cùng chỗ cùng lúc ở ba mức 5, 10, 15 phút (mỗi mức 4 miếng) và rửa như nhau giúp chỉ thay đổi đúng thời gian phơi.',
                'Cutting equal pieces from one coated sheet, exposing together for 5, 10, and 15 min (4 pieces each), and rinsing identically isolates exposure time cleanly.'),
              { svg: figC2, alt: q('Ba miếng giấy bằng nhau dưới cùng một mặt trời cạnh khung dấu hỏi.', 'Three equal paper pieces under the same sun beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Hoá chất in tranh để thầy cô pha, có găng và kính bảo hộ. Không nếm, không trộn thêm thứ gì. Đừng nhìn thẳng vô mặt trời.',
            'Teachers mix sun-print chemicals wearing gloves and goggles. Never taste or mix anything in. Never stare at the sun.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: nắng tạo chất xanh không tan, lá che vùng trắng và an toàn đeo găng kính.', 'Summary: sun makes insoluble blue, leaf leaves white, wear gloves and goggles.') },
        keyPoints: [
          { svg: figReact, alt: altReact, text: q('Ánh nắng làm hai muối sắt phản ứng tạo chất xanh không tan.', 'Sunlight makes iron salts react into an insoluble dark-blue product.') },
          { svg: figRinse, alt: altRinse, text: q('Chỗ lá che không đổi; nước rửa cuốn phần muối tan còn thừa.', 'Leaf-shaded spots stay unchanged; water rinses leftover soluble salts.') },
          { svg: figRealNum, alt: altReal, text: q('John Herschel nghĩ ra năm 1842; Anna Atkins in sách năm 1843.', 'John Herschel invented it in 1842; Anna Atkins printed her book in 1843.') },
          { svg: figHook, alt: q('Hoá chất để thầy cô pha có găng kính; đừng nhìn thẳng mặt trời.', 'Teachers mix chemicals with gloves and goggles; never stare at the sun.'), text: q('Hoá chất để thầy cô pha; không nếm, không trộn thêm thứ gì.', 'Teachers mix chemicals; never taste or mix anything else in.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Nối với bài Phản ứng hoá học: có chất mới màu xanh đậm, không tan sinh ra nhờ ánh nắng.', 'Links to Chemical reactions: sunlight drives formation of a new insoluble dark-blue product.') },
          { lesson: 'c8-solutions', note: q('Nối với bài Dung dịch: hai muối ban đầu tan nên bị rửa trôi, và tính nồng độ phần trăm khi pha.', 'Links to Solutions: soluble starting salts rinse away, and mixing uses percentage concentration.') }
        ]
      },
      practice: {
        questions: [
          mc('c8vd-p1', 'connect',
            q('Nối với bài Phản ứng hoá học: chuyện nào dưới đây cũng là ánh sáng gây ra phản ứng hoá học?',
              'Link to Chemical reactions: which event below is also a chemical reaction caused by light?'),
            [
              [q('Cái áo đỏ phơi ngoài nắng nhiều tháng liền bị bạc màu đi', 'A red shirt hung in sunlight for months slowly fades in colour'),
                q('Ánh sáng làm biến đổi chất màu trong sợi vải thành chất khác nên áo bạc màu, giống tranh in nắng.', 'Light breaks down dye molecules into new substances so the shirt fades—a chemical change.'), true],
              [q('Cục nước đá đặt trên bàn ngoài sân tan dần thành nước lỏng', 'An ice cube sitting on an outdoor table slowly melts into liquid water'),
                q('Nước đá tan thành nước lỏng có sinh ra chất mới không hay chỉ đổi thể?', 'Does melting ice into liquid water create a new substance or only change physical state?')],
              [q('Cái khăn ướt phơi ngoài sân nắng từ từ khô ráo hết nước', 'A wet towel hung out in the sunny yard slowly dries completely'),
                q('Nước trong khăn bay hơi đi có tạo ra chất hoá học mới nào không?', 'Does water evaporating from a towel form any new chemical substance?')],
              [q('Miếng tôn trên mái nhà hấp thụ nắng nên nóng lên lúc giữa trưa', 'A metal roof sheet absorbs sunlight and warms up at midday'),
                q('Miếng tôn nóng lên có biến thành chất mới khác tôn không?', 'Does a metal roof warming up turn into a different substance?')]
            ],
            q('Áo đỏ phơi nắng lâu bị bạc màu vì tia sáng làm biến đổi chất màu thành chất mới (phản ứng hoá học). Nước đá tan, khăn khô hay tôn nóng lên đều chỉ là biến đổi vật lí.',
              'A red shirt fades in sunlight because light chemically alters the dye. Melting ice, drying a towel, and warming metal are purely physical changes.'),
            { svg: figP1, alt: q('Mặt trời vàng chiếu xuống hai khung trung tính cạnh khung dấu hỏi.', 'Yellow sun shining over two neutral boxes beside a question mark box.') }),
          mc('c8vd-p2', 'find-error',
            q('Bạn Khoa nói: “Giấy xanh là nhờ hơi nóng của nắng, nên bỏ tờ giấy vô tủ sấy tối 50 °C cũng ra màu xanh y vậy.” Bạn Khoa nhầm ở đâu?',
              'Khoa says: “Heat from the sun turns the paper blue, so putting it in a dark 50 °C oven will make the same blue.” Where is Khoa wrong?'),
            [
              [q('Nhầm vì 50 °C quá thấp, phải sấy tới 200 °C trong tủ tối thì giấy mới hoá xanh', 'Wrong because 50 °C is too low; a dark oven needs 200 °C to turn the paper blue'),
                q('Ngoài trời trưa nắng có tới 200 °C không mà giấy vẫn xanh?', 'Does a sunny noon ever reach 200 °C? Yet the paper still turns blue.')],
              [q('Nhầm vì tủ sấy đóng kín làm thiếu không khí nên hai muối sắt không đổi màu được', 'Wrong because a closed oven lacks fresh air so the two iron salts cannot change colour'),
                q('Chỗ dưới chiếc lá với chỗ hở khác nhau ở điều gì, có phải ở không khí không?', 'What differs between the spot under the leaf and the open spot? Is it the air?')],
              [q('Nhầm vì thứ gây phản ứng là ánh sáng; tủ sấy tối có 50 °C nhưng không có ánh sáng', 'Wrong because light triggers the reaction; a dark 50 °C oven has heat without light'),
                q('Chính năng lượng ánh sáng làm hai muối sắt phản ứng; tủ sấy tối nóng 50 °C vẫn không tạo màu xanh.', 'Light energy drives the reaction; a dark 50 °C oven has heat yet lacks light.'), true],
              [q('Nhầm vì hơi nóng trong tủ sấy làm hai muối sắt bay hơi hết khỏi tờ giấy trước khi xanh', 'Wrong because oven heat makes both iron salts evaporate off the sheet before turning blue'),
                q('Muối ăn để trong tủ sấy ấm có bay mất không? Muối sắt thì sao?', 'Would table salt vanish in a warm oven? What about iron salts?')]
            ],
            q('Phản ứng tạo chất xanh cần năng lượng ánh sáng (nhất là tia tử ngoại), không phải hơi nóng. Tủ sấy tối 50 °C không có ánh sáng nên hai muối sắt không phản ứng.',
              'Forming the blue product needs light energy (especially UV), not heat. A dark 50 °C oven has no light, so the two iron salts do not react.'),
            { svg: figP2, alt: q('Tờ giấy vàng xanh nhạt nằm trong hộp tủ sấy tối màu xám đậm cạnh khung dấu hỏi.', 'A pale yellow-green sheet inside a dark-grey closed oven box beside a question mark box.') }),
          mc('c8vd-p3', 'what-if',
            q('Giả sử đặt tờ giấy quét muối sắt phơi dưới một tấm kính chặn gần hết tia tử ngoại trong cùng thời gian. Tờ giấy ra sao?',
              'Suppose you expose a coated sheet for the same time under glass that blocks nearly all ultraviolet light. What happens to the paper?'),
            [
              [q('Vẫn xanh đậm như cũ vì kính trong suốt, mắt nhìn qua vẫn thấy sáng y như không có kính', 'Just as dark blue, because clear glass looks as bright as having no glass at all'),
                q('Mắt mình có thấy được tia tử ngoại không? Vậy thấy sáng đã đủ để kết luận chưa?', 'Can our eyes see ultraviolet? So is looking bright enough to conclude?')],
              [q('Màu xanh nhạt hẳn vì ít năng lượng ánh sáng tới được lớp hai muối sắt trên giấy', 'Much lighter blue because far less light energy reaches the iron salt coating on the paper'),
                q('Tia tử ngoại đóng vai trò lớn trong phản ứng; chặn gần hết tia này làm chất xanh sinh ra rất ít.', 'UV light drives much of the reaction; blocking most of it leaves far less blue product.'), true],
              [q('Màu xanh đậm gấp đôi vì tấm kính giữ gọn ánh nắng lại không cho bay ra ngoài', 'Twice as dark blue because the glass traps sunlight inside so none can escape'),
                q('Kính có làm ra thêm ánh nắng không? Con so phần tới kính với phần lọt qua kính.', 'Does glass make more sunlight? Compare what reaches the glass with what gets through.')],
              [q('Xanh đậm hơn một chút vì dưới kính nóng hơn nên hai muối sắt phản ứng mau hơn', 'Slightly darker blue, because it is hotter under glass so the iron salts react faster'),
                q('Con nhớ lại: thứ cấp năng lượng cho phản ứng này là hơi nóng hay thứ khác?', 'Think back: is heat what gives this reaction its energy, or something else?')]
            ],
            q('Phản ứng tạo chất xanh nhận năng lượng chủ yếu từ tia tử ngoại trong ánh nắng. Tấm kính chặn gần hết tia tử ngoại khiến phản ứng yếu hẳn nên màu xanh nhạt hơn nhiều.',
              'Sunlight’s ultraviolet rays supply key energy for the reaction. Blocking nearly all UV light slows the reaction strongly, leaving a much paler blue.'),
            { svg: figP3, alt: q('Mặt trời chiếu qua tấm kính xanh nhạt xuống tờ giấy có chiếc lá bên cạnh khung dấu hỏi.', 'Sun shining through a pale-blue glass pane onto coated paper with a leaf beside a question mark.') }),
          {
            id: 'c8vd-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử thợ in có 18 g muối sắt, muốn pha thành dung dịch nồng độ 12%. Cần bao nhiêu gam nước?',
              'Suppose a printmaker has 18 g of iron salt and wants a 12% solution by mass. How many grams of water are needed?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu: 18 g muối, nồng độ 12%, dung dịch hỏi chấm, nước mấy g.', 'Four tiles: 18 g salt, 12% strength, unknown solution mass, asking grams of water.') },
            answer: 132, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 150, feedback: q('Con số này là khối lượng của thứ gì? Đề hỏi riêng phần nào?', 'What is this the mass of? Which part alone does the question ask for?') },
              { value: 216, feedback: q('Muối chỉ có 18 g. Nồng độ 12% nghĩa là trong 100 g dung dịch có gì?', 'There are only 18 g of salt. What does 12% mean for 100 g of solution?') },
              { value: 2.16, feedback: q('Phép này coi 18 g là cả dung dịch. Trong đề, 18 g là khối lượng của thứ gì?', 'This treats 18 g as the whole solution. What is the 18 g in the question?') }
            ],
            wrongFeedback: q('18 g muối là mấy phần trăm của cả dung dịch? Phần còn lại là gì?', 'What percentage of the whole solution is the 18 g of salt? What is the rest?'),
            hint: q('Con vẽ một thanh dài là cả dung dịch, tô phần muối. Phần không tô là gì?', 'Draw a bar for the whole solution and shade the salt. What is the unshaded part?'),
            explain: q('Khối lượng dung dịch: 18 ÷ 0,12 = 150 g. Khối lượng nước cần dùng: 150 − 18 = 132 g.',
              'Total solution mass: 18 ÷ 0.12 = 150 g. Water needed: 150 − 18 = 132 g.')
          },
          {
            id: 'c8vd-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng làm một bức tranh in bằng nắng theo đúng thứ tự xảy ra.',
              'Put these 5 stages of making a sun print in the right order.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Quét dung dịch muối sắt lên giấy', 'Coat the paper with iron salt solution') },
              { text: q('Để giấy khô trong phòng tối', 'Let the coated paper dry in a darkroom') },
              { text: q('Đặt chiếc lá lên mặt giấy', 'Place a leaf on top of the paper') },
              { text: q('Ánh nắng làm chỗ hở chuyển xanh', 'Sunlight turns the exposed areas dark blue') },
              { text: q('Nước rửa cuốn phần muối còn thừa đi', 'Rinse water washes the leftover salts away') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Ta quét dung dịch muối sắt, để khô trong phòng tối, đặt chiếc lá lên, đem phơi nắng cho chỗ hở chuyển xanh rồi rửa nước cuốn muối thừa.',
              'Coat the paper, dry it in the dark, place the leaf on top, expose in sunlight so open parts turn blue, then rinse leftover salts away.')
          },
          mc('c8vd-p6', 'real-world',
            q('Bảng bốn cách phơi giả sử: phơi 5 tới 45 phút, độ đậm 3 tới 9. Lớp chỉ còn nhiều nhất 20 phút và cần độ đậm ít nhất 7 để rõ gân lá. Chọn cách nào?',
              'Four supposed exposure ways: 5 to 45 min, depth 3 to 9. The class has at most 20 min and needs depth at least 7 for crisp leaf veins. Which way?'),
            [
              [q('Cách A, vì phơi nhanh nhất bảng chỉ mất có 5 phút', 'Way A, because it is fastest in the table at 5 min'),
                q('Cách A chỉ tốn 5 phút, nhưng độ đậm 3 có đạt ít nhất 7 để thấy rõ gân lá không?', 'Way A takes only 5 min, yet does depth 3 reach at least 7 for clear veins?')],
              [q('Cách B, vì cho độ đậm cao nhất bảng lên tới mức 9', 'Way B, because it reaches the highest depth of 9'),
                q('Cách B rất đậm ở mức 9, nhưng phơi 45 phút có kịp trong tối đa 20 phút của lớp không?', 'Way B hits depth 9, yet does 45 min fit within the class’s 20 min limit?')],
              [q('Cách C, vì phơi hết 18 phút và đạt độ đậm mức 8', 'Way C, taking 18 min and reaching depth level 8'),
                q('Cả hai yêu cầu đều đạt: phơi chưa tới 20 phút và độ đậm trên mức 7.', 'Both needs are met: under 20 minutes of sun and a depth above level 7.'), true],
              [q('Cách D, vì 30 phút và độ đậm 6 đều nằm khoảng giữa bảng', 'Way D, since 30 min and depth 6 sit near the middle'),
                q('So 30 với 20 phút và 6 với mức 7: cách D có đạt yêu cầu cột nào không?', 'Compare 30 against 20 min and 6 against depth 7: does Way D meet either?')]
            ],
            q('Cách A quá nhạt (độ đậm 3), cách B quá lâu (45 phút), cách D trượt cả hai (30 phút; độ đậm 6). Chỉ cách C (18 phút; độ đậm 8) đạt cả hai mức.',
              'Way A is too pale (depth 3), Way B is too slow (45 min), and Way D misses both (30 min, depth 6). Only Way C (18 min, depth 8) meets both.'),
            { svg: figP6, alt: q('Bảng bốn cách phơi giả sử A, B, C, D với thời gian phơi tính bằng phút và độ đậm từ 0 đến 10.', 'Table of four supposed ways A, B, C, D showing exposure time in minutes and depth from 0 to 10.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về kiểm tra tranh in bằng nắng và một tình huống an toàn thực tế ở lớp vẽ.',
          'Two supposed sun-print testing scenarios and one real-life art-room safety situation.'),
        questions: [
          mc('c8vd-a1', 'real-world',
            q('Giả sử hai bạn lấy giấy quét sẵn từ hai hộp: hộp trái kín, hộp phải nắp bị nứt. Tờ trái in lá rõ, tờ phải đã xanh gần hết lúc mới lấy ra. Nghi gì và kiểm sao?',
              'Suppose two students take coated paper from two boxes: left box sealed, right lid cracked. The left prints clearly; the right came out mostly blue already. Suspect what and test how?'),
            [
              [q('Nghi ánh sáng lọt vô hộp nứt; lấy 6 tờ mới cùng xấp, 3 tờ hộp kín, 3 tờ hộp nứt, cùng chỗ 2 ngày rồi so màu', 'Suspect light leak; put 6 fresh sheets—3 sealed, 3 cracked—in one spot 2 days'),
                q('Chia 6 tờ mới cùng xấp vô hộp kín và hộp nứt ở cùng chỗ 2 ngày sẽ kiểm rõ tác động của khe nứt.', 'Splitting 6 fresh sheets between sealed and cracked boxes in the same spot for 2 days tests the leak cleanly.'), true],
              [q('Nghi hộp phải quá cũ nên giấy tự hỏng; lấy 1 tờ hộp nứt đem đi rửa nước ngay rồi ghi kết luận', 'Suspect the right box is old; rinse 1 sheet from the cracked box immediately and conclude'),
                q('Hộp trái mua khi nào? Rửa một tờ có cho biết vì sao nó xanh trước không?', 'How old is the left box? Does rinsing one sheet show why it was already blue?')],
              [q('Nghi không khí lọt vô hộp nứt; đem cả hai hộp cất vô tủ tối suốt 2 ngày rồi mở ra xem màu', 'Suspect air entered the crack; store both boxes inside a dark cupboard for 2 days and compare'),
                q('Lúc hộp bị nứt nằm ngoài phòng thì có những thứ gì lọt qua khe? Tủ tối có đủ hết chưa?', 'In the room, what could pass through the crack? Does a dark cupboard have all of it?')],
              [q('Nghi tờ bên phải quét sai công thức; đem 3 tờ hộp kín phơi nắng 2 ngày rồi so với hộp nứt', 'Suspect wrong coating; leave 3 sheets from the sealed box in open sun for 2 days and compare'),
                q('Hai hộp có từng đem ra ngoài nắng không? Cách này có giống chuyện đã xảy ra không?', 'Were the boxes ever put out in the sun? Does this match what happened?')]
            ],
            q('Vết nứt trên nắp hộp phải dễ cho ánh sáng lọt vô làm hai muối sắt phản ứng trước. Lấy 6 tờ mới cùng xấp chia 3 tờ hộp kín, 3 tờ hộp nứt, để cùng chỗ 2 ngày rồi so màu.',
              'The cracked lid likely let light leak in and react the salts early. Put 6 fresh sheets from the same pack—3 in the sealed box, 3 in the cracked box—in the same spot for 2 days and compare.'),
            { svg: figA1, alt: q('Hai hộp đựng giấy màu xám: hộp trái kín, hộp phải có vết nứt vàng trên nắp, cạnh khung dấu hỏi.', 'Two grey storage boxes: sealed on the left, yellow crack on the right lid, beside a question mark.') }),
          mc('c8vd-a2', 'real-world',
            q('Giả sử lớp muốn biết in trên giấy dó hay trên vải lụa thì màu xanh đậm hơn. So sao cho công bằng?',
              'Suppose the class wants to test whether traditional do paper or silk gives a darker blue print. How compare fairly?'),
            [
              [q('Quét dung dịch thật dày lên vải lụa, quét mỏng lên giấy dó rồi phơi 15 phút để xem cái nào đậm hơn', 'Coat the silk thickly and the do paper thinly, then expose both for 15 min to see which is darker'),
                q('Nếu lụa đậm hơn, con biết là nhờ lụa hay nhờ lớp quét dày?', 'If silk comes out darker, is it the silk or the thicker coat?')],
              [q('Phơi giấy dó 10 phút lúc sáng và phơi vải lụa 20 phút lúc trưa rồi đem rửa sạch để so màu', 'Expose do paper 10 min in the morning and silk 20 min at noon, then rinse and compare'),
                q('Ngoài giấy và lụa, còn mấy thứ khác nhau nữa?', 'Besides paper and silk, how many other things differ?')],
              [q('Chỉ in thử đúng 1 miếng giấy dó nhỏ và 1 tấm vải lụa lớn, phơi ở hai góc sân khác nhau', 'Print just 1 small do-paper square and 1 large silk cloth in two different corners of the yard'),
                q('Hai góc sân có nắng như nhau không? Một mẫu mỗi loại đã đủ chưa?', 'Do both corners get the same sun? Is one sample of each enough?')],
              [q('Cô dùng cùng dung dịch, cắt miếng bằng nhau, phơi cùng lúc 15 phút, rửa như nhau, làm mỗi loại 5 miếng', 'Use the same solution, equal-sized pieces, expose together for 15 min, rinse alike, 5 pieces each'),
                q('Giữ cùng dung dịch, cùng cỡ, cùng 15 phút nắng, cùng cách rửa và lặp 5 miếng mỗi loại mới công bằng.', 'Matching solution, size, 15 min sun, and rinse across 5 pieces of each material is fair.'), true]
            ],
            q('Để so công bằng giấy dó với vải lụa, thầy cô dùng cùng một dung dịch, miếng bằng nhau, phơi cùng lúc 15 phút, rửa như nhau và lặp 5 miếng mỗi loại.',
              'To compare do paper and silk fairly, use the same solution, equal-sized pieces, simultaneous 15 min exposure, identical rinsing, and 5 pieces of each.'),
            { svg: figA2, alt: q('Một miếng giấy màu kem bên trái và một miếng vải lụa màu xám nhạt bên phải cạnh khung dấu hỏi.', 'A cream paper square on the left and a pale-grey woven silk square on the right beside a question mark.') }),
          {
            id: 'c8vd-a3', type: 'open', kind: 'explain',
            prompt: q('Ở lớp vẽ, em nhỏ thấy hai lọ hoá chất in tranh, tính đổ giấm vô khuấy thử cho ra màu lạ. Con nói gì và làm gì?',
              'In art class, a younger child spots two jars of sun-print chemicals and wants to pour vinegar in to make a cool colour. What do you say and do?'),
            figure: { svg: figA3, alt: q('Hai lọ hoá chất màu xám trung tính đứng cạnh một chai nhỏ và khung dấu hỏi.', 'Two neutral-grey chemical jars beside a smaller bottle next to a question mark box.') },
            points: [
              q('Ngăn em lại ngay, không cho đổ giấm hay trộn thêm bất kì thứ gì.', 'Stop the child right away; never pour vinegar or mix anything in.'),
              q('Nhắc không chạm tay, không nếm vì trộn lung tung có thể sinh khí độc.', 'Warn not to touch or taste; random mixing can release toxic gas.'),
              q('Gọi ngay cô hướng dẫn tới cất gọn hai lọ hoá chất an toàn.', 'Call the teacher immediately to put both chemical jars away safely.')
            ],
            model: q('Em dừng tay liền nha, đừng đổ giấm vô! Hoá chất in tranh không được tự trộn thêm thứ gì vì có thể sinh khí độc rất nguy hiểm. Em cũng đừng chạm tay hay nếm thử, mình đứng lùi ra gọi cô tới cất hai lọ này cho an toàn.',
              'Stop right away—do not pour vinegar in! You must never mix anything into sun-print chemicals because it can release dangerous toxic gas. Do not touch or taste them either; let us step back and call the teacher to put both jars away.'),
            explain: q('Câu trả lời tốt ngăn em ngay, giải thích không trộn thêm thứ gì vì có thể sinh khí độc, không chạm tay hay nếm, rồi gọi cô hướng dẫn tới cất hai lọ.',
              'A strong answer stops the child right away, warns that mixing can make toxic gas, reminds not to touch or taste, and calls the teacher to secure both jars.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm cùng người lớn, không dùng hoá chất): lấy một tờ giấy thủ công màu đậm; lượm vài chiếc lá đã rụng, ép phẳng; dán lá lên giấy bằng băng keo giấy, rồi dán tờ giấy vô mặt trong cửa sổ có nắng ở tầng trệt, mặt có lá quay ra ngoài; để 3 ngày; gỡ lá ra so màu chỗ bị che với chỗ hở; kẻ bảng; viết 2 câu: chỗ nào phai màu, và chuyện này giống tranh in bằng nắng ở chỗ nào.',
          'At-home task (with an adult, no chemicals): take dark construction paper; gather fallen leaves and press flat; tape leaves onto the paper with masking tape, then tape it inside a sunny ground-floor window facing outward; leave 3 days; remove leaves and compare covered vs exposed areas in a table; write 2 sentences: which part faded, and how this resembles sun printing.')
      },
      review: {
        cards: [
          { id: 'c8vd-r1', front: q('Vì sao tờ giấy vàng xanh nhạt lại hoá xanh đậm khi đem phơi nắng?', 'Why does pale yellow-green coated paper turn dark blue in sunlight?'),
            back: q('Ánh nắng (nhất là tia tử ngoại) cung cấp năng lượng cho hai muối sắt phản ứng tạo chất mới màu xanh đậm.', 'Sunlight (especially UV) supplies energy for the two iron salts to react into a new dark-blue product.') },
          { id: 'c8vd-r2', front: q('Vì sao rửa bằng nước sạch mà nền xanh đậm không bị trôi, còn chỗ bị lá che lại trắng?', 'Why does rinsing keep the dark-blue background while leaving the leaf shape white?'),
            back: q('Chất xanh mới sinh ra không tan nên bám lại; chỗ lá che còn muối sắt ban đầu tan được nên trôi theo nước.', 'The new blue product is insoluble so it stays; under the leaf, soluble starting salts wash away in water.') },
          { id: 'c8vd-r3', front: q('Dấu hiệu nào cho thấy tranh in bằng nắng là một phản ứng hoá học?', 'What clues show sun printing involves a chemical reaction?'),
            back: q('Màu đổi từ vàng xanh nhạt sang xanh đậm và chất mới có tính chất khác hẳn: không tan trong nước.', 'Colour changes from pale yellow-green to dark blue and the new product has a different property: insolubility.') },
          { id: 'c8vd-r4', front: q('Hai mốc lịch sử thật của kĩ thuật tranh in bằng nắng là gì?', 'What are two real historical milestones of sun printing?'),
            back: q('Năm 1842 John Herschel nghĩ ra (nắng gắt khoảng 20 phút); năm 1843 Anna Atkins in cuốn sách đầu tiên dùng hình chụp.', 'In 1842 John Herschel invented it (~20 min in bright sun); in 1843 Anna Atkins printed the first photo book.') },
          { id: 'c8vd-r5', front: q('Cần giữ nguyên tắc an toàn nào với hoá chất in tranh và ánh nắng?', 'What safety rule applies to sun-print chemicals and sunlight?'),
            back: q('Hoá chất để thầy cô pha có găng và kính bảo hộ; không nếm, không trộn thêm thứ gì; không nhìn thẳng mặt trời.', 'Teachers mix chemicals with gloves and goggles; never taste or mix anything in; never stare at the sun.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
