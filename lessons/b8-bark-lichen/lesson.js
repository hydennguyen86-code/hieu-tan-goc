/* Lesson: b8-bark-lichen — Đốm xám trên thân cây: sao nhìn địa y mà đoán được không khí? /
 * Grey patches on bark: how do lichens tell of the air?
 * Bài mở rộng phần Môi trường và các nhân tố sinh thái (KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-lx-why: b8lx-c1 b8lx-p1 b8lx-p2 b8lx-p3 b8lx-a1
 * - b8-lx-act: b8lx-c2 b8lx-p4 b8lx-p5 b8lx-p6 b8lx-a2 b8lx-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Forestry Commission, sổ tay Lichens, https://cdn.forestresearch.gov.uk/1989/03/fchb004.pdf [trích]:
 *   địa y hút nước và chất khoáng từ mưa, hơi ẩm qua khắp bề mặt; khô rồi gặp nước thì no nước sau 1 tới 2 phút; không lấy nhựa cây; nơi ô nhiễm nặng thì ít loài.
 * - Đại học Ramkhamhaeng, Thái Lan, http://www.lichen.ru.ac.th/images/data/IAL/IAL%207_ECOLOGICAL%20STUDY%20OF%20LICHENS%20IN%20THAILAND.pdf [trích]:
 *   mọc trung bình 6,3 mm mỗi năm (dạng lá), 2,8 mm mỗi năm (dạng vảy); đã dùng để theo dõi không khí Bangkok.
 * - Welden và cộng sự 2017, https://pubmed.ncbi.nlm.nih.gov/28967570/ [trích]:
 *   hơn 10 000 cây ở Anh; sát đường đông xe thì loài nhạy ít đi, loài chịu được nhiều lên; mưa, độ ẩm và nhiệt độ cũng ảnh hưởng.
 * - Hawksworth và McManus 1989, https://doi.org/10.1111/j.1095-8339.1989.tb01712.x [trích]:
 *   không khí London sạch hơn sau 1980, tới 1988 thấy lại nhiều loài đã vắng lâu năm.
 * - Hiền Ny, https://www.youtube.com/watch?v=n90DTKuw7Aw [xem, tiếng Việt]:
 *   địa y trên vỏ cây; nấm hút nước, tảo quang hợp; cộng sinh.
 * - Lichens of India, https://www.youtube.com/watch?v=fWw20C-mTlk [xem, tiếng Anh]:
 *   vì sao địa y nhạy với khói bụi: không rễ, không lớp che, mọc chậm.
 *
 * Quy ước số liệu: mọi số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình);
 * chuyện quét vôi che địa y (a1) là suy luận, chưa có nguồn riêng. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    LINE = '#334155', SLATE = '#64748b', BARK = '#78350f', BARK2 = '#92400e',
    LICHEN = '#94a3b8', LICHEN_G = '#86efac', YELLOW = '#eab308', SMOKE = '#64748b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|mm|cm|kiểu|năm|phút|câu|cây|tháng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|mm|cm|types?|years?|min|sentences?|trees?|months?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function ell(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.2) + '"' : '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  function trunk(x, y, w, h, limeBottom) {
    var s = rect(x, y, w, h, BARK, INK, 1.5, 6) +
      path('M' + (x + 12) + ',' + (y + 10) + ' V' + (y + h - 10) +
        ' M' + (x + w - 12) + ',' + (y + 12) + ' V' + (y + h - 12), BARK2, 1.4);
    if (limeBottom) {
      s += rect(x + 1, y + h - 56, w - 2, 55, '#f8fafc', '#94a3b8', 1.2, 4);
    }
    return s;
  }

  function lichenGroup(x, y, count) {
    var pts = [
      [18, 22, 11, 8, LICHEN],
      [44, 34, 10, 7, LICHEN_G],
      [22, 54, 11, 8, YELLOW],
      [46, 66, 10, 7, LICHEN],
      [22, 82, 10, 7, LICHEN_G],
      [44, 92, 9, 6, '#cbd5e1'],
      [34, 18, 8, 6, '#a7f3d0'],
      [34, 72, 9, 6, '#fde047'],
      [20, 38, 8, 6, '#bbf7d0']
    ];
    var s = '';
    for (var i = 0; i < count && i < pts.length; i++) {
      s += ell(x + pts[i][0], y + pts[i][1], pts[i][2], pts[i][3], pts[i][4], LINE, 1.1);
    }
    return s;
  }

  function rainDrops(x, y) {
    return path('M' + x + ',' + y + ' q-5,10 0,16 q5,-6 0,-16 Z', BLUE, 1.3, '#60a5fa') +
      path('M' + (x + 22) + ',' + (y + 8) + ' q-5,10 0,16 q5,-6 0,-16 Z', BLUE, 1.3, '#60a5fa') +
      path('M' + (x + 44) + ',' + (y + 2) + ' q-5,10 0,16 q5,-6 0,-16 Z', BLUE, 1.3, '#60a5fa');
  }

  function smokeCloud(x, y) {
    return rect(x, y + 54, 78, 20, '#94a3b8', LINE, 1.2, 4) +
      path('M' + (x + 8) + ',' + (y + 64) + ' H' + (x + 70), '#ffffff', 1.6, 'none', ' stroke-dasharray="7 5"') +
      ell(x + 22, y + 36, 14, 10, SMOKE, LINE, 1.2) +
      ell(x + 40, y + 28, 16, 11, SMOKE, LINE, 1.2) +
      ell(x + 56, y + 36, 13, 9, SMOKE, LINE, 1.2);
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    trunk(68, 14, 66, 106, false) + lichenGroup(68, 14, 7) +
    trunk(266, 14, 66, 106, false) + ell(298, 66, 13, 8, YELLOW, LINE, 1.2) +
    lab(101, 144, 'vườn quê', 'country yard', GREEN, 22) +
    lab(299, 144, 'phố đông xe', 'busy street', SLATE, 22) +
    lab(200, 196, 'sao khác hẳn nhau?', 'why so different?', RED, 22),
    236
  );

  var figSymbiosis = card(
    rect(82, 16, 236, 106, '#f8fafc', LINE, 1.8, 12) +
    path('M98,38 Q150,24 202,42 Q252,56 302,36 M98,70 Q154,56 206,74 Q256,88 302,68 M98,102 Q154,88 206,104 Q256,114 302,98', '#64748b', 2.2) +
    '<circle cx="136" cy="52" r="9" fill="#22c55e" stroke="#15803d" stroke-width="1.3"/>' +
    '<circle cx="182" cy="84" r="9" fill="#22c55e" stroke="#15803d" stroke-width="1.3"/>' +
    '<circle cx="228" cy="52" r="9" fill="#22c55e" stroke="#15803d" stroke-width="1.3"/>' +
    '<circle cx="268" cy="84" r="9" fill="#22c55e" stroke="#15803d" stroke-width="1.3"/>' +
    lab(200, 158, 'sợi nấm và tế bào tảo', 'fungus threads & green algae', GREEN, 22),
    198
  );

  var figSurface = card(
    trunk(166, 22, 68, 98, false) +
    ell(200, 70, 22, 15, LICHEN_G, GREEN, 1.6) +
    rainDrops(82, 34) +
    go(140, 62, 174, 68, BLUE, 3) +
    rainDrops(266, 34) +
    go(260, 62, 226, 68, BLUE, 3) +
    lab(200, 158, 'hút mưa, sương qua khắp mặt', 'absorbs rain across surface', BLUE, 22),
    198
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo thật về địa y', 'Measured lichen facts', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', GREEN, 1.8, 10) +
    lab(200, 86, 'Lá 6 mm, vảy 3 mm/năm', 'Leaf 6, crust 3 mm/yr', GREEN, 22) +
    rect(10, 132, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 154, 'Anh: hơn 10 000 cây', 'UK: over 10 000 trees', BLUE, 22),
    208
  );

  var figSummary = card(
    trunk(166, 12, 68, 100, false) + lichenGroup(166, 12, 6) +
    path('M200,126 V228', '#cbd5e1', 2) +
    lab(100, 150, 'nấm + tảo', 'fungus + algae', GREEN, 22) +
    lab(300, 150, 'hút qua mặt', 'surface intake', BLUE, 22) +
    lab(100, 200, 'mọc rất chậm', 'grows slowly', SLATE, 22) +
    lab(300, 200, 'xem an toàn', 'watch safely', RED, 22),
    244
  );

  var figC1 = card(
    trunk(54, 14, 60, 104, false) + ell(84, 64, 12, 8, YELLOW, LINE, 1.2) +
    smokeCloud(122, 42) +
    trunk(282, 14, 60, 104, false) + lichenGroup(282, 14, 9) +
    lab(100, 146, 'sát ngã tư', 'by junction', RED, 22) +
    lab(308, 146, 'vườn xa', 'far garden', GREEN, 22) +
    lab(200, 198, 'cùng ẩm, nắng: vì sao khác?', 'same sun & rain: why differ?', RED, 22),
    238
  );

  var figC2 = card(
    rect(18, 22, 166, 100, '#ffffff', LINE, 1.6, 8) +
    rect(216, 22, 166, 100, '#ffffff', LINE, 1.6, 8) +
    lab(101, 68, 'Khu phố 1', 'District 1', INK, 22) +
    lab(299, 68, 'Khu phố 2', 'District 2', INK, 22) +
    lab(200, 168, 'chọn cây đếm cách nào hợp?', 'which survey plan is fair?', RED, 22),
    210
  );

  var figP1 = card(
    trunk(162, 14, 76, 108, false) +
    ell(182, 40, 11, 8, LICHEN_G, LINE, 1.2) +
    ell(184, 66, 11, 8, LICHEN, LINE, 1.2) +
    ell(182, 92, 10, 7, LICHEN_G, LINE, 1.2) +
    '<circle cx="314" cy="48" r="20" fill="#fde047" stroke="#ca8a04" stroke-width="1.8"/>' +
    go(286, 56, 246, 66, '#ca8a04', 3) +
    lab(100, 148, 'mặt râm', 'shaded side', BLUE, 22) +
    lab(304, 148, 'nắng chiều', 'afternoon sun', RED, 22) +
    lab(200, 200, 'khói bụi như nhau, vì sao?', 'same air dust, why differ?', RED, 22),
    240
  );

  var figP2 = card(
    rect(14, 18, 372, 132, '#ffffff', LINE, 1.8, 12) +
    lab(200, 56, 'Địa y bám đầy là hút nhựa,', 'Lichens suck tree sap,', INK, 22) +
    lab(200, 104, 'cạo sạch cây mới khoẻ!', 'scrape off so tree thrives!', INK, 22) +
    lab(200, 186, 'Bạn Nhi nhầm ở chỗ nào?', 'Where is Nhi wrong?', RED, 22),
    228
  );

  var figP3 = card(
    rect(34, 48, 72, 64, '#cbd5e1', LINE, 1.6, 6) +
    rect(50, 18, 18, 30, '#94a3b8', LINE, 1.5, 2) +
    go(124, 78, 176, 78, GREEN, 3.2) +
    trunk(194, 20, 52, 92, false) + ell(220, 68, 10, 7, YELLOW, LINE, 1.2) +
    go(260, 78, 306, 78, BLUE, 3.2) +
    rect(318, 20, 52, 92, '#f8fafc', LINE, 1.6, 6) + same(344, 78, '?', RED, 26) +
    lab(200, 148, 'tháng sau và năm bảy năm sau', 'next month vs years later', INK, 22) +
    lab(200, 198, 'địa y đổi ra sao?', 'how do lichens change?', RED, 22),
    238
  );

  var figP4 = card(
    '<circle cx="200" cy="76" r="46" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>' +
    path('M154,76 H246', BLUE, 2.4) +
    rect(134, 130, 132, 16, YELLOW, '#a16207', 1.3, 2) +
    path('M150,130 V138 M174,130 V138 M200,130 V140 M226,130 V138 M250,130 V138', INK, 1.2) +
    lab(200, 174, 'ngang 48 mm · mép +3 mm/năm', 'width 48 mm · edge +3 mm/yr', BLUE, 22) +
    lab(200, 222, 'đã mọc chừng mấy năm?', 'about how many years?', RED, 22),
    260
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
      ['A', '25', '45'],
      ['B', '5', '600'],
      ['C', '14', '350'],
      ['D', '9', '120']
    ];
    var s = lab(56, 28, 'Điểm', 'Site', SLATE, 22) +
      lab(176, 28, 'Số cây', 'Trees', SLATE, 22) +
      lab(304, 28, 'Cách đường', 'Road (m)', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-site="' + r[0] + '" data-trees="' + r[1] + '" data-dist="' + r[2] + '"') +
        same(56, y0 + 24, r[0], INK, 22) +
        same(176, y0 + 24, r[1], INK, 22) +
        same(304, y0 + 24, r[2], INK, 22);
    });
    return card(s + lab(200, 352, '≥ 10 cây và ≥ 200 m: ?', '≥ 10 trees & ≥ 200 m: ?', RED, 22), 392);
  })();

  var figA1 = card(
    trunk(82, 14, 62, 106, true) + ell(112, 34, 11, 7, LICHEN_G, LINE, 1.2) +
    trunk(256, 14, 62, 106, false) + lichenGroup(256, 14, 6) +
    lab(113, 146, 'hàng trái', 'left row', SLATE, 22) +
    lab(287, 146, 'hàng phải', 'right row', GREEN, 22) +
    lab(200, 198, 'nghi gì và kiểm thế nào?', 'suspect and test how?', RED, 22),
    238
  );

  var figA2 = card(
    rect(14, 24, 172, 108, '#ffffff', LINE, 1.8, 8) +
    rect(214, 24, 172, 108, '#ffffff', LINE, 1.8, 8) +
    lab(100, 84, 'gần đường', 'near road', INK, 22) +
    lab(300, 84, 'xa đường', 'far from road', INK, 22) +
    lab(200, 182, 'bày thử công bằng sao?', 'fair test how?', RED, 22),
    226
  );

  var figA3 = card(
    rect(10, 18, 380, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Thân cây lốm đốm thấy ghê,', 'Spotted bark looks ugly,', INK, 22) +
    lab(200, 104, 'lấy bàn chải chà sạch đi!', 'scrub it clean with a brush!', INK, 22) +
    lab(200, 186, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altSymbiosis = q('Mặt cắt phóng to mảng địa y gồm các sợi nấm xám đan xen cùng những chấm tròn tế bào tảo màu xanh lá.', 'Magnified cross-section of a lichen patch showing grey fungal threads woven around green algal cells.');
  var altSurface = q('Thân cây nâu mang mảng địa y xanh xám đang đón những giọt mưa xanh từ hai bên qua khắp bề mặt.', 'Brown tree trunk with a grey-green lichen patch absorbing blue raindrops from both sides across its whole surface.');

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
    id: 'b8-bark-lichen',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Môi trường và các nhân tố sinh thái: sao nhìn mảng địa y trên vỏ cây mà đoán được không khí?',
      'Extension on Environment and ecological factors: how do bark lichens hint at air quality?'
    ),
    terms: [
      q('nhân tố sinh thái', 'ecological factor'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('môi trường sống', 'habitat'),
      q('ô nhiễm không khí', 'air pollution'),
      q('cộng sinh', 'symbiosis'),
      q('quang hợp', 'photosynthesis')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hiền Ny', verified: '2026-12-31', title: q('Địa y: nấm và tảo sống chung', 'Lichens: fungus and algae living together (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=n90DTKuw7Aw' },
      { kind: 'video', lang: 'en', source: 'Lichens of India', verified: '2026-12-31', title: q('Vì sao địa y nhạy với không khí bẩn? (tiếng Anh)', 'Why are lichens sensitive to air pollution?'), url: 'https://www.youtube.com/watch?v=fWw20C-mTlk' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Về quê ngoại ở Lấp Vò, con dựa gốc xoài già thấy thân cây lốm đốm xám xanh như ai chấm sơn. Con lấy móng tay khều thử, nó dính cứng. Cậu nói: "Địa y đó con. Cây trước nhà mình trên thành phố đâu có nhiều kiểu vậy". Về nhà ngó cây bàng ngoài đường, đúng là chỉ có lớp vàng vàng mỏng dính.',
          'At your grandparents’ yard in Lap Vo, an old mango trunk is dotted with grey-green patches stuck tight. Your uncle says: "Those are lichens. Trees by our city street rarely have so many kinds." Back home, the roadside tree shows only a thin yellow crust.'
        ),
        prompt: q('Vì sao cùng là thân cây mà gốc xoài vườn quê đủ kiểu địa y, còn cây bàng sát phố đông xe chỉ có một lớp mỏng?', 'Both are tree trunks, so why does the country mango carry many kinds of lichen while the city tree has one thin layer?'),
        figure: {
          svg: figHook,
          alt: q('Hai thân cây nâu so sánh: cây vườn quê phủ nhiều mảng địa y xám xanh, cây phố đông xe chỉ có một đốm vàng nhỏ kèm dấu hỏi.', 'Two brown trunks compared: country yard trunk has many grey-green patches while city street trunk has one small yellow patch with question mark.')
        },
        options: [
          { text: q('Cây ở phố còn non hơn cây ở quê, vỏ chưa đủ già để địa y chịu bám lên nhiều kiểu như vậy', 'City trees are younger than country trees, so their bark is not old enough for many kinds') },
          { text: q('Địa y sống nhờ mưa và không khí quanh nó, nên không khí khác thì địa y khác', 'Lichens live on the rain and air around them, so different air means different lichens') },
          { text: q('Hai cây khác loài, mà mỗi loài cây chỉ nuôi được đúng những kiểu địa y riêng của nó mà thôi', 'They are different trees, and each kind of tree can only feed its own special kinds of lichen') }
        ],
        answer: 1,
        reveal: q('Địa y lấy nước và chất khoáng từ mưa, sương và không khí quanh nó, nên không khí hai nơi khác nhau thì địa y cũng khác. Tuổi cây và loại vỏ cũng góp phần. Vì sao chỗ đông xe lại mất nhiều kiểu, lát nữa con tự tìm.', 'Lichens take water and minerals from the rain, dew and air around them, so different air brings different lichens. Tree age and bark matter too. Why busy roads lose so many kinds is for you to find out soon.')
      },

      explore: {
        intro: q(
          'Cây mẫu giả sử: cây me công viên, cách đường 100 m, có 6 kiểu địa y. Mọi ca trò 1 đều giả sử. Đoán trước rồi xem.',
          'Supposed baseline: park tamarind 100 m from road with 6 lichen types. Game 1 cases are supposed. Guess first.'
        ),
        widget: 'b8-bark-lichen/lab',
        tasks: [
          { id: 'b8lx-t1', auto: true, text: q('Mở Nhiều kiểu địa y hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or fewer lichen types? Get 4 cases right on the first guess.') },
          { id: 'b8lx-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8lx-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong sáu ca vừa đoán, những ca làm đổi số kiểu địa y có chung điều gì?', 'Answer for yourself, then tick: in the six cases, what do the ones that changed the number of kinds have in common?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Địa y sống thế nào trên vỏ cây?', 'How do lichens live on tree bark?'),
            items: [
              { svg: figSymbiosis, alt: altSymbiosis,
                text: q('Địa y không phải một cây riêng, mà là nấm và tảo sống **cộng sinh** cùng nhau.', 'A lichen is not one plant, but fungus and algae living together in **symbiosis**.') },
              { svg: figSymbiosis, alt: altSymbiosis,
                text: q('Sợi nấm che chở và giữ ẩm; tảo có diệp lục nên **quang hợp** tạo chất hữu cơ nuôi cả hai.', 'Fungal threads shelter and hold moisture; algae perform **photosynthesis** to feed both.') },
              { svg: figSurface, alt: altSurface,
                text: q('Địa y không có rễ thật; nó hút nước và chất khoáng từ mưa, sương và không khí qua khắp mặt.', 'Lichens have no true roots; they absorb water and minerals from rain, dew, and air all over.') },
              { svg: figSurface, alt: altSurface,
                text: q('Bề mặt địa y không có lớp sáp che như lá cây nên tiếp xúc thẳng với **môi trường sống**.', 'Their surface lacks a waxy coat like leaves, staying directly exposed to their **habitat**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Địa y với rêu là một? Không: rêu là thực vật, còn địa y là nấm và tảo sống chung.', 'Are lichens and moss the same? No: moss is a plant, whereas lichen is fungus and algae together.') },
          {
            type: 'check',
            question: mc('b8lx-c1', 'explain',
              q('Giả sử hai cây me cùng tuổi, cùng ẩm, cùng nắng; cây trái sát ngã tư kẹt xe chỉ có lớp vàng mỏng, cây phải vườn xa có chín kiểu địa y. Vì sao?',
                'Suppose two tamarinds share age, moisture, and sun; left by a jammed junction has one thin yellow crust, right in a far garden has nine types. Why?'),
              [
                [q('Đất cạnh ngã tư cứng và ít nước nên cây me yếu hẳn đi, trong thân không đủ nhựa để nuôi nhiều kiểu địa y', 'The soil by the junction is hard and dry, so the weak tree has too little sap to feed many lichens'),
                  q('Địa y có lấy thứ gì từ trong thân cây không? Coi lại nó nhận nước và chất khoáng từ đâu.', 'Does a lichen take anything from inside the tree? Check again where its water and minerals come from.')],
                [q('Người qua lại ở ngã tư đông nên hay quẹt vào thân cây, địa y chưa kịp lớn đã bị rụng', 'Many people pass the junction and brush the trunk, so lichens fall off before they grow'),
                  q('Vậy phần thân cao quá đầu người thì sao? Ở đó đâu có ai quẹt mà vẫn chỉ có một kiểu.', 'Then what about the trunk above head height? Nobody brushes it, yet there is still one kind.')],
                [q('Địa y hút chất qua khắp mặt nên nhận luôn chất bẩn khói xe; loài nhạy chết, chỉ còn loài chịu được', 'Surface intake pulls in exhaust pollutants too; sensitive kinds die, leaving hardy ones'),
                  q('Không có lớp sáp che nên địa y hút luôn chất ô nhiễm trong khói xe; loài nhạy không sống nổi, chỉ còn loài chịu được.', 'Without a waxy coat, lichens take in exhaust pollutants so only tolerant species remain.'), true],
                [q('Cây trong vườn được bón phân nên địa y hút phân mà lớn, còn cây ở ngã tư chẳng ai bón', 'The garden tree gets fertiliser that feeds the lichens, while nobody feeds the junction tree'),
                  q('Phân bón nằm dưới đất, địa y bám tuốt trên thân mà không có rễ. Vậy nó nhận chất từ đâu?', 'Fertiliser is in the soil, but lichens sit up the trunk with no roots. So where do they feed from?')]
              ],
              q('Địa y lấy nước và chất khoáng từ không khí qua khắp bề mặt không có lớp sáp che nên nhận luôn chất bẩn trong khói xe. Loài nhạy không sống nổi, chỉ còn lại loài chịu được.',
                'Lichens take water and minerals from air across an uncoated surface, pulling in exhaust pollutants too. Sensitive species die out, leaving only tolerant ones.'),
              { svg: figC1, alt: q('Hai thân cây me: trái sát ngã tư có khói xe và một đốm vàng, phải ở vườn xa có chín mảng địa y, hỏi vì sao khác.', 'Two tamarind trunks: left beside smoky road with one yellow patch, right in far garden with nine patches, asking why.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật và chuyện theo dõi không khí', 'Measured growth and air-watching'),
            items: [
              { svg: figRealNum, alt: q('Ở Thái Lan, địa y dạng lá mọc trung bình khoảng 6 mm mỗi năm, dạng vảy khoảng 3 mm mỗi năm.', 'In Thailand, leafy lichens grow roughly 6 mm per year and crusty lichens roughly 3 mm per year.'),
                text: q('Ở Thái Lan, địa y dạng lá mọc thêm khoảng 6 mm mỗi năm, dạng vảy chỉ khoảng 3 mm.', 'In Thailand, leafy lichens grow roughly 6 mm per year, and crusty ones roughly 3 mm.') },
              { svg: figRealNum, alt: q('Ở Anh, người dân đã cùng nhau quan sát địa y trên hơn 10 000 cây để theo dõi môi trường.', 'In the UK, citizens surveyed lichens on more than 10 000 trees to watch air quality.'),
                text: q('Ở Anh, người dân đã cùng quan sát địa y trên hơn 10 000 cây để theo dõi **ô nhiễm không khí**.', 'In the UK, citizens observed lichens on over 10 000 trees to track **air pollution**.') },
              { svg: figSurface, alt: altSurface,
                text: q('Nhiều **nhân tố sinh thái** gồm cả **nhân tố vô sinh** và **nhân tố hữu sinh** đều tác động lên địa y.', 'Beyond smoke, many **ecological factors**—both **abiotic** and **biotic**—affect lichens.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Thân cây càng lốm đốm địa y thì càng dơ? Không: nhiều kiểu địa y thường gặp ở nơi không khí thoáng sạch.', 'Do spotted trunks mean dirty air? No: rich lichen variety is usually found where air is cleaner.') },
          {
            type: 'check',
            question: mc('b8lx-c2', 'real-world',
              q('Giả sử lớp con muốn dùng địa y để so không khí hai khu phố. Làm cách nào hợp nhất?',
                'Suppose your class wants to compare air in two districts using lichens. Which plan works best?'),
              [
                [q('Ở mỗi khu chọn 10 cây cùng loài, cùng cỡ, đếm số kiểu địa y ở cùng độ cao', 'Pick 10 matching trees of equal size in each district and count types at equal height'),
                  q('Chọn nhiều cây cùng loài, cùng cỡ và đo ở cùng độ cao giúp giảm sai khác do vỏ cây hay nắng mưa.', 'Matching tree species, size, and height across 10 trees keeps the comparison fair.'), true],
                [q('Ở mỗi khu chỉ tìm đúng một cây có nhiều địa y nhất rồi đem hai cây ấy so với nhau', 'Pick only the single most lichen-covered tree in each district and compare those two'),
                  q('Chọn riêng một cây nhiều nhất có đại diện được cho cả khu phố không?', 'Can one single cherry-picked tree represent an entire district?')],
                [q('Khu phố này đếm địa y trên cây xoài, còn khu phố kia đếm trên cây dừa cho đa dạng loại cây', 'Count lichens on mango trees in one district and coconut palms in the other for variety'),
                  q('Vỏ xoài và vỏ dừa khác hẳn nhau — đổi loài cây thì còn biết khác biệt do không khí không?', 'Mango and coconut bark differ greatly—how would you tell air quality apart from bark type?')],
                [q('Ở mỗi khu chỉ đo bề ngang một mảng địa y to nhất, mảng nào to hơn thì khu ấy sạch hơn', 'Measure only the widest single patch in each district; wider patch means cleaner air'),
                  q('Một mảng to có thể chỉ là loài chịu khói sống lâu năm — đo một mảng có đủ so số kiểu không?', 'One wide patch might just be an old hardy species—does that show overall variety?')]
              ],
              q('Để so sánh công bằng, cần chọn nhiều cây cùng loài, cùng cỡ ở mỗi khu và đếm số kiểu địa y tại cùng một độ cao trên thân. Chọn một cây lẻ, đổi loài cây hay đo một mảng to đều dễ làm lệch kết quả.',
                'A fair survey compares many trees of the same species and size at the same trunk height in each district. Picking one tree, mixing tree species, or measuring a single patch skews the result.'),
              { svg: figC2, alt: q('Hai khung Khu phố 1 và Khu phố 2, hỏi chọn cây đếm địa y theo cách nào hợp nhất.', 'Two boxes for District 1 and District 2, asking which lichen survey plan is fair.') })
          },
          { type: 'callout', kind: 'warning', text: q('Xem địa y ở sân, công viên cùng người lớn, tránh lòng đường; không leo cây, không bỏ vào miệng; coi chừng kiến và sâu.', 'Check lichens in yards or parks with adults, off roads; never climb or taste; watch for ants and caterpillars.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: nấm và tảo cộng sinh, hút qua khắp mặt, mọc rất chậm và xem an toàn.', 'Summary of four points: fungus plus algae, surface intake, slow growth, safe watching.') },
        keyPoints: [
          { svg: figSymbiosis, alt: altSymbiosis, text: q('Địa y là nấm và tảo sống cộng sinh, không hút nhựa cây.', 'Lichens are fungus and algae in symbiosis, not sap-suckers.') },
          { svg: figSurface, alt: altSurface, text: q('Địa y không có rễ hay lớp sáp, hút mưa và khí qua mặt.', 'Without roots or wax, lichens absorb rain and air all over.') },
          { svg: figRealNum, alt: q('Địa y mọc vài milimét mỗi năm và thay đổi theo không khí.', 'Lichens grow a few millimetres yearly and reflect air quality.'),
            text: q('Địa y mọc chậm; nhiều kiểu hơn ở nơi không khí thoáng sạch.', 'Lichens grow slowly; cleaner air tends to hold more types.') },
          { svg: figHook, alt: q('Quan sát cùng người lớn ở sân, công viên; không leo hay cạo.', 'Observe with adults in parks; never climb or scrape bark.'),
            text: q('Nắng, ẩm, vỏ cây cũng ảnh hưởng; xem ở sân cùng người lớn.', 'Sun, moisture, and bark matter too; observe safely with adults.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Nối Nhân tố sinh thái: ánh sáng, độ ẩm và không khí cùng tác động lên địa y.', 'Links to Ecological factors: light, moisture, and air all shape lichen growth.') },
          { lesson: 'b8-environment', note: q('Nối Môi trường: theo dõi địa y giúp nhận biết dấu hiệu ô nhiễm không khí quanh ta.', 'Links to Environment: watching lichens helps spot signs of local air pollution.') }
        ]
      },

      practice: {
        questions: [
          mc('b8lx-p1', 'connect',
            q('Nối Nhân tố sinh thái: giả sử trên cùng một thân cây xa đường, mặt khuất nắng phủ nhiều địa y, mặt phơi nắng chiều gần như trơn dù khói bụi như nhau. Vì sao?',
              'Link to Ecological factors: suppose on one trunk far from roads, the shaded side holds many lichens while the afternoon-sun side is nearly bare despite identical dust. Why?'),
            [
              [q('Mặt phơi nắng nóng nên cây tự tróc vỏ ở phía đó, địa y không kịp bám', 'The sunny side is hot, so the tree sheds its bark there before lichens can hold on'),
                q('Đề có nói vỏ bị tróc không? Thử nghĩ xem nắng làm lượng nước trên mặt địa y ra sao.', 'Does the question say the bark peels? Think what sun does to the water on a lichen.')],
              [q('Nắng chiều gắt làm vỏ cây khô nóng, nên nhân tố vô sinh như ánh sáng và ẩm cũng chi phối địa y', 'Hot afternoon sun dries bark out, so abiotic light and moisture also shape lichens'),
                q('Cùng không khí sạch nhưng mặt nắng gắt quá khô nóng khiến địa y khó giữ ẩm để phát triển bằng mặt râm.', 'Even in clean air, hot sunlit bark dries out too fast for lichens to thrive as well as on the shaded side.'), true],
              [q('Mặt khuất nắng có nhiều nước chảy trong thân hơn nên địa y hút được nhiều hơn ở phía đó', 'More water flows inside the shaded side of the trunk, so lichens can draw more from it'),
                q('Địa y lấy nước và khoáng từ nhựa bên trong thân cây hay từ mưa, sương và không khí bên ngoài?', 'Do lichens draw water and minerals from tree sap or from rain, dew, and air?')],
              [q('Tảo trong địa y không cần ánh sáng, cứ gặp ánh sáng là yếu đi nên địa y tránh hẳn mặt có nắng', 'The algae do not need light and weaken whenever they meet it, so lichens avoid the sunny side'),
                q('Tảo cần ánh sáng dịu để quang hợp chứ đâu sống trong tối hoàn toàn — nắng chiều gắt gây ra điều gì cho vỏ cây?', 'Algae need light for photosynthesis—what does harsh afternoon sun do to moisture on the bark?')]
            ],
            q('Ngoài khói bụi, các nhân tố vô sinh như ánh sáng và độ ẩm cũng chi phối mạnh tới địa y. Mặt phơi nắng chiều gắt quá khô nóng nên địa y khó giữ ẩm và ít mọc hơn mặt râm mát.',
              'Beyond air dust, abiotic factors like light and moisture strongly affect lichens. Harsh afternoon sun dries and heats the bark, leaving far fewer lichens than on the cooler shaded side.'),
            { svg: figP1, alt: q('Một thân cây xa đường có mặt râm bên trái nhiều mảng địa y xanh xám và mặt nắng chiều bên phải trơn, hỏi vì sao.', 'One trunk far from roads with many grey-green lichens on the shaded left and bare bark facing afternoon sun on the right, asking why.') }),
          mc('b8lx-p2', 'find-error',
            q('Bạn Nhi nói: "Địa y bám đầy vậy là nó đang hút nhựa, cạo sạch thì cây mới khoẻ lại". Bạn Nhi nhầm ở chỗ nào?',
              'Nhi says: "All those lichens are sucking the tree’s sap—scrape them off so the tree gets healthy again!" Where is Nhi wrong?'),
            [
              [q('Địa y chỉ hút nhựa lúc còn nhỏ, lớn rồi thì tự nuôi mình, nên chỉ cần cạo những mảng nhỏ là đủ', 'Lichens suck sap only while small and later feed themselves, so only small patches need scraping'),
                q('Mảng nhỏ cũng mọc được trên đá và tường gạch. Ở đó thì lấy nhựa đâu ra?', 'Small patches grow on rocks and brick walls too. Where would the sap come from there?')],
              [q('Địa y có hút nhựa thật nhưng hút rất ít, cây lớn không thấy hề hấn gì nên cạo hay không cũng được', 'Lichens do suck sap but very little, so a big tree does not notice and scraping makes no difference'),
                q('Hãy nhớ lại cấu tạo địa y: nó lấy nước và chất khoáng từ đâu, có hút nhựa cây nào không?', 'Recall how lichens feed: where do they get water and minerals—do they ever suck tree sap?')],
              [q('Địa y lấy bớt ánh nắng của thân cây, nên cạo đi thì thân cây hứng được nắng nhiều hơn và khoẻ hơn', 'Lichens take sunlight away from the trunk, so scraping lets the trunk catch more light and grow strong'),
                q('Phần nào của cây làm việc quang hợp nhiều nhất: vỏ thân già hay tán lá?', 'Which part of a tree does most of the photosynthesis: the old bark or the leafy crown?')],
              [q('Địa y không có rễ hút nhựa mà lấy nước, khoáng từ mưa và không khí; cạo mạnh dễ làm xước vỏ cây', 'Lichens have no roots to take sap, using rain and air; scraping risks wounding bark'),
                q('Địa y chỉ bám nhờ vỏ cây chứ không hút nhựa; cạo mạnh bằng vật cứng còn làm trầy vỏ, hại cây.', 'Lichens only rest on bark without taking sap; hard scraping can damage the protective bark.'), true]
            ],
            q('Địa y không có rễ thật nên không hút nhựa của cây; nó tự lấy nước, chất khoáng từ mưa, sương, không khí và tự quang hợp nhờ tảo. Cạo mạnh còn dễ làm trầy xước vỏ bảo vệ của cây.',
              'Lichens have no true roots and do not take tree sap; they absorb rain and minerals from air while their algae photosynthesize. Scraping can wound the tree’s bark.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Nhi nói địa y hút nhựa nên cần cạo sạch, hỏi bạn Nhi nhầm ở chỗ nào.', 'Frame quoting Nhi saying lichens suck sap and must be scraped off, asking where Nhi is wrong.') }),
          mc('b8lx-p3', 'what-if',
            q('Giả sử nhà máy cạnh khu phố lắp bộ lọc, khói bớt hẳn. Sang tháng sau và năm bảy năm sau, địa y trên hàng cây đổi ra sao, vì sao?',
              'Suppose a nearby factory installs filters so smoke drops sharply. Next month versus several years later, how do lichens on local trees change, and why?'),
            [
              [q('Tháng sau gần như chưa đổi vì địa y mọc rất chậm; năm bảy năm sau nhiều loài nhạy mới trở lại dần', 'Almost unchanged next month because growth is slow; years later sensitive kinds return'),
                q('Mỗi năm địa y chỉ lan thêm vài milimét nên một tháng chưa kịp đổi, phải nhiều năm sau loài nhạy mới xuất hiện lại.', 'Lichens grow only millimetres a year, so one month is too short; sensitive species recover slowly over years.'), true],
              [q('Tháng sau đã có thêm nhiều kiểu vì khói vừa hết, năm bảy năm sau thì vẫn y như vậy, không thêm nữa', 'More kinds appear next month as the smoke clears, and five to seven years later nothing more is added'),
                q('Mỗi năm địa y chỉ mọc thêm khoảng vài milimét — một tháng có đủ phủ kín thân cây không?', 'Lichens expand only a few millimetres per year—could they cover whole trunks in one month?')],
              [q('Cả hai lúc đều không đổi, vì loài nhạy đã mất khỏi hàng cây thì không có đường nào quay lại được', 'Nothing changes, since sensitive kinds lost from those trees cannot come back'),
                q('Khi không khí sạch lên lâu dài, mẩu địa y theo gió và mưa có cơ hội bám lại trên vỏ cây không?', 'When air stays cleaner over years, can windborne lichen fragments settle on bark again?')],
              [q('Tháng sau địa y bớt đi vì thiếu khói quen thuộc, năm bảy năm sau thì hàng cây chỉ còn lại lớp vỏ trơn', 'Next month lichens shrink as they miss the smoke they were used to, and years later the bark is left bare'),
                q('Lớp vàng đang có là loài chịu được khói. Chịu được khói có giống với cần khói để sống không?', 'The yellow kind there now can stand smoke. Is standing smoke the same as needing it to live?')]
            ],
            q('Địa y mọc rất chậm (chỉ vài milimét mỗi năm), nên sau một tháng hàng cây gần như chưa có gì khác. Nhưng khi không khí sạch duy trì qua năm bảy năm, nhiều loài nhạy sẽ dần xuất hiện trở lại.',
              'Lichens grow very slowly (a few millimetres a year), so one month brings almost no visible change. Over several cleaner years, however, sensitive species gradually return.'),
            { svg: figP3, alt: q('Nhà máy giảm khói hướng mũi tên sang thân cây tháng sau và thân cây nhiều năm sau, hỏi địa y đổi ra sao.', 'Factory reducing smoke with arrows to a tree trunk next month and years later, asking how lichens change.') }),
          {
            id: 'b8lx-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử một mảng địa y tròn lan đều ra mọi phía, mép ngoài tiến thêm 3 mm mỗi năm; nay đo bề ngang mảng ấy được 48 mm. Nó đã mọc chừng bao nhiêu năm?',
              'Suppose a round lichen patch expands evenly outward with its outer edge advancing 3 mm each year; today its full width measures 48 mm. About how many years has it grown?'
            ),
            figure: { svg: figP4, alt: q('Mảng địa y tròn kèm thước vàng ghi bề ngang 48 mm và mép tiến thêm 3 mm mỗi năm, hỏi đã mọc mấy năm.', 'Round lichen patch with yellow ruler showing 48 mm width and edge advancing 3 mm per year, asking how many years it grew.') },
            answer: 8, tolerance: 0, unit: q('năm', 'years'),
            commonErrors: [
              { value: 16, feedback: q('Mảng lan đều ra hai bên nên 48 mm là cả bề ngang; từ tâm ra mép chỉ bằng mấy phần của 48 mm?', 'The patch grows outward in all directions so 48 mm is the full width; how far is the centre to one edge?') },
              { value: 144, feedback: q('Biết khoảng cách đã lan và tốc độ 3 mm mỗi năm, muốn tìm số năm ta chia hay nhân?', 'Given distance grown and a rate of 3 mm per year, should you divide or multiply to find years?') },
              { value: 4, feedback: q('Con mới chia đôi hai lần rồi; từ tâm ra mép là 48 chia 2, rồi lấy kết quả chia cho 3 nhé?', 'You halved twice; centre to edge is 48 divided by 2, then divide that by 3?') }
            ],
            wrongFeedback: q('Kiểm lại: mảng tròn lan đều từ tâm ra mép ngoài, vậy từ tâm tới mép là nửa bề ngang 48 mm; rồi chia cho 3 mm mỗi năm nhé?', 'Recheck: a round patch expands from centre to edge, so radius is half of 48 mm; then divide by 3 mm per year?'),
            hint: q('Từ giữa mảng ra mép ngoài dài bằng một nửa của 48 mm là bao nhiêu mm? Mỗi năm mép tiến thêm 3 mm thì mất mấy năm?', 'Half of 48 mm from centre to outer edge is how many mm? At 3 mm per year, how many years is that?'),
            explain: q('Mảng địa y tròn lan đều ra mọi phía nên từ tâm ra mép là 48 : 2 = 24 mm. Với tốc độ 3 mm mỗi năm, mảng đã mọc chừng 24 : 3 = 8 năm.',
              'The round patch grows outward from the centre, so the radius is 48 / 2 = 24 mm. At 3 mm per year, it has grown for about 24 / 3 = 8 years.')
          },
          {
            id: 'b8lx-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng hình thành một mảng địa y mới trên thân cây.',
              'Put the 5 stages of forming a new lichen patch on tree bark in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Một mẩu địa y nhỏ vỡ ra khỏi mảng cũ', 'A tiny lichen fragment breaks off an old patch') },
              { text: q('Gió hoặc nước mưa mang mẩu ấy đi', 'Wind or rainwater carries the fragment away') },
              { text: q('Mẩu ấy mắc lại trong khe vỏ cây', 'The fragment catches inside a bark crevice') },
              { text: q('Sợi nấm bám vào vỏ, tảo quang hợp nuôi cả hai', 'Fungal threads grip the bark while algae feed both') },
              { text: q('Mảng mới lan dần ra chung quanh', 'The new patch slowly spreads outward') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Mẩu vỡ khỏi mảng cũ -> gió hay mưa mang đi -> mắc trong khe vỏ cây -> sợi nấm bám vỏ, tảo quang hợp nuôi cả hai -> mảng mới lan dần ra chung quanh.',
              'Fragment breaks off -> carried by wind or rain -> lodges in bark crevice -> fungus grips bark and algae feed both -> new patch spreads outward.')
          },
          mc('b8lx-p6', 'real-world',
            q('Bảng bốn chỗ định đặt điểm theo dõi (giả sử): nhóm cần ít nhất 10 cây cùng loài và cách đường lớn ít nhất 200 m. Chọn chỗ nào?',
              'Table of four supposed monitoring sites: the team needs at least 10 trees of one species and at least 200 m from a main road. Which site fits?'),
            [
              [q('Chỗ A, vì có tới 25 cây cùng loài là nhiều cây nhất bảng', 'Site A, with 25 matching trees, the most trees listed'),
                q('Chỗ A nhiều cây nhưng cách đường lớn 45 m có đạt ít nhất 200 m không?', 'Site A has many trees, yet does 45 m from the road meet 200 m?')],
              [q('Chỗ B, vì cách đường lớn tới 600 m là xa đường nhất bảng', 'Site B, 600 m from the road, the furthest site listed'),
                q('Chỗ B rất xa đường nhưng chỉ có 5 cây có đạt ít nhất 10 cây không?', 'Site B is far from traffic, yet do 5 trees meet the 10-tree minimum?')],
              [q('Chỗ C, có 14 cây cùng loài và cách đường lớn 350 m, đạt cả hai', 'Site C, with 14 matching trees and 350 m from the road, meeting both'),
                q('Chỗ C đạt đồng thời hai điều kiện: 14 cây (≥ 10) và cách đường lớn 350 m (≥ 200 m).', 'Site C meets both targets: 14 trees (≥ 10) and 350 m from the road (≥ 200 m).'), true],
              [q('Chỗ D, có 9 cây cùng loài và cách đường lớn 120 m, ở mức vừa', 'Site D, with 9 matching trees and 120 m from the road, in the middle'),
                q('So 9 với 10 cây và 120 m với 200 m xem chỗ D có đạt mức nào không?', 'Compare 9 with 10 trees and 120 m with 200 m—does Site D pass either?')]
            ],
            q('Chỉ chỗ C đạt cả hai yêu cầu: 14 cây cùng loài (≥ 10) và cách đường lớn 350 m (≥ 200 m). Chỗ A quá sát đường (45 m), chỗ B quá ít cây (5 cây), chỗ D trượt cả hai.',
              'Only Site C passes both needs: 14 matching trees (≥ 10) and 350 m from a main road (≥ 200 m). Site A is too close (45 m), B has too few trees (5), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn chỗ giả sử: A 25 cây và 45 m; B 5 và 600; C 14 và 350; D 9 và 120.', 'Table of four supposed sites: A 25 trees and 45 m; B 5 and 600; C 14 and 350; D 9 and 120.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về hàng cây quét vôi gốc, phép thử cành khô có địa y và lời em nhỏ đòi lấy bàn chải chà sạch thân cây.',
          'Three supposed cases on lime-washed tree trunks, a fair test with fallen lichen twigs, and a sibling wanting to scrub bark clean.'
        ),
        questions: [
          mc('b8lx-a1', 'real-world',
            q('Giả sử hai hàng cây cùng loài bên con đường vắng; tháng này hàng trái mất địa y từ gốc lên ngang ngực và có lớp trắng, hàng phải còn nguyên. Nghi gì và kiểm sao?',
              'Suppose two rows of matching trees line a quiet road; this month the left row lost lichens up to chest height with a white coat, while the right row is fine. Suspect and check?'),
            [
              [q('Nghi khói xe làm chết địa y hàng trái; đếm số xe qua đường trong một tuần rồi so với tháng trước', 'Suspect exhaust killed the left row; count the cars for a week and compare that with last month'),
                q('Hai hàng nằm hai bên cùng một con đường. Xe chạy qua thì có gì chỉ đụng tới hàng trái?', 'Both rows line the same road. What would passing cars do to the left row alone?')],
              [q('Nghi có loài ốc ăn hết địa y ở phần thấp; tối rọi đèn đếm ốc trên hàng trái trong ba đêm liền', 'Suspect snails ate the low lichens; shine a lamp and count snails on the left row for three nights'),
                q('Ốc ăn được thật, nhưng ốc có để lại lớp trắng đều tới ngang ngực không?', 'Snails could eat some, but would they leave an even white layer up to chest height?')],
              [q('Nghi nắng tháng này gắt hơn làm địa y khô chết; đo nhiệt độ vỏ cây của cả hai hàng vào lúc trưa rồi so', 'Suspect fiercer sun dried the lichens; measure bark heat on both rows at noon'),
                q('Nắng thì chiếu cả phần thân cao. Sao chỉ phần từ gốc lên ngang ngực bị mất?', 'Sun hits the upper trunk too. So why did only the part up to chest height lose its lichens?')],
              [q('Nghi hàng trái mới quét vôi che địa y; soi thân trên vạch vôi so với hàng phải và hỏi người chăm cây', 'Suspect fresh limewash covered bark; check above white line against right row and ask staff'),
                q('Soi phần thân cao hơn vạch trắng đối chiếu với hàng phải và hỏi người chăm cây sẽ xác nhận ngay do quét vôi chứ chưa chắc do không khí.', 'Checking above the white line against the right row and asking caretakers confirms limewash rather than dirty air.'), true]
            ],
            q('Lớp trắng từ gốc lên ngang ngực rất giống vôi mới quét che mất địa y, chưa chắc do không khí bẩn. Ta quan sát phần thân phía trên vạch trắng so với hàng phải cùng độ cao và hỏi người chăm cây.',
              'The white coat up to chest height strongly suggests fresh limewash covering the lichens rather than dirty air. Inspect bark above the white line against the right row and ask the caretakers.'),
            { svg: figA1, alt: q('Hai hàng cây cùng loài: hàng trái có lớp trắng từ gốc lên ngang ngực và ít địa y dưới thấp, hàng phải phủ nhiều địa y, hỏi nghi gì và kiểm sao.', 'Two matching tree rows: left has a white base coat with lichens only above it, right has lichens all over, asking what to suspect and test.') }),
          mc('b8lx-a2', 'real-world',
            q('Giả sử một nhóm muốn biết khói xe có làm địa y xấu đi không, dùng nhiều mẩu cành khô có địa y rụng từ một cây. Bày thử sao cho công bằng?',
              'Suppose a team tests whether car exhaust harms lichens using fallen dry twigs with lichens from one tree. How to set up a fair test?'),
            [
              [q('Treo một mẩu cành nhỏ sát ống xả xe máy, còn treo bó cành to trong phòng kín rồi xem sau hai ngày', 'Hang one tiny twig by an exhaust pipe and a big bundle indoors, checking after two days'),
                q('Đổi cả cỡ cành, ánh sáng trong nhà và chỉ xem sau hai ngày thì có công bằng và đủ thời gian không?', 'Changing twig size, indoor shade, and waiting only two days—is that fair or long enough for lichens?')],
              [q('Các mẩu giống nhau, treo cùng độ cao, nắng, che mưa; chỉ khác gần hay xa đường; mỗi nơi nhiều mẩu; chụp mỗi tháng', 'Hang matching twigs at equal height, sun, cover; vary only road distance; photo monthly'),
                q('Giữ giống nhau mọi yếu tố nắng, mưa, độ cao, lặp nhiều mẩu và chụp ảnh định kì mỗi tháng, chỉ đổi gần hay xa đường là công bằng.', 'Holding twig type, height, sun, and rain cover equal across multiple twigs with monthly photos while varying only road distance is fair.'), true],
              [q('Treo các mẩu cành ở gần đường trên chỗ nắng gắt không che, còn các mẩu xa đường treo trong bóng râm mát', 'Hang roadside twigs in harsh open sun and far-from-road twigs under cool shade'),
                q('Để nắng khác nhau giữa hai nơi thì sao phân biệt được địa y xấu đi do khói xe hay do nắng gắt?', 'With different sunlight at the two spots, how could you tell exhaust apart from harsh sun?')],
              [q('Chỉ treo đúng một mẩu sát đường lớn rồi nhìn bằng mắt mỗi tuần mà không cần mẩu nào ở nơi xa đường để so', 'Hang just one twig by the main road and eyeball it weekly with no far-from-road twigs to compare'),
                q('Không có nhóm đối chứng ở xa đường thì sao biết thay đổi trên cành là do khói xe hay do cành khô tự héo?', 'Without far-from-road control twigs, how do you know changes come from exhaust rather than natural drying?')]
            ],
            q('Phép thử công bằng dùng các mẩu cành giống nhau, treo cùng độ cao, cùng nắng và độ che mưa, mỗi nơi nhiều mẩu và chụp ảnh mỗi tháng; chỉ khác nhau ở vị trí gần hay xa đường.',
              'A fair test hangs matching twigs at the same height, sun, and rain shelter, with several twigs at each spot photographed monthly—varying only near versus far from the road.'),
            { svg: figA2, alt: q('Hai khung trung tính gần đường và xa đường, hỏi bày thử công bằng với mẩu cành khô có địa y.', 'Two neutral frames for near road and far from road, asking how to run a fair test with lichen twigs.') }),
          {
            id: 'b8lx-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Thân cây lốm đốm thấy ghê, lấy bàn chải chà cho sạch đi!". Con trả lời em thế nào?',
              'A younger sibling says: "That spotted bark looks gross—let’s scrub it clean with a brush!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ đòi lấy bàn chải chà sạch đốm trên thân cây, hỏi con trả lời sao.', 'Neutral frame quoting sibling wanting to scrub bark spots clean with a brush, asking how you reply.') },
            points: [
              q('Ngăn em: đừng chà bàn chải vì đốm đó là địa y vô hại, không làm cây bệnh.', 'Stop them: do not scrub; those are harmless lichens, not a tree disease.'),
              q('Chà mạnh dễ làm xước vỏ bảo vệ của cây và phá mất mảng địa y mọc nhiều năm.', 'Scrubbing can scratch protective tree bark and destroy years-old lichens.'),
              q('Đứng xem nhẹ nhàng thôi, tránh kiến sâu trên thân cây và giữ nguyên cho cây.', 'Just observe gently, watch for ants or caterpillars, and leave bark intact.')
            ],
            model: q(
              'Khoan đã em ơi, đừng chà nha! Mấy đốm xám xanh đó là địa y, nó không phải bệnh cũng chẳng hút nhựa hại cây đâu. Lấy bàn chải chà mạnh dễ làm trầy lớp vỏ bảo vệ của cây, lại phá mất mảng địa y lớn cả mấy năm trời. Mình đứng ngắm nhẹ nhàng thôi, coi chừng kiến nữa nhé.',
              'Wait, do not scrub it! Those grey-green patches are lichens—they are harmless and do not steal sap from the tree. Scrubbing hard can scratch the tree’s protective bark and wipe out patches that took years to grow. Let’s just look gently and watch out for ants.'
            ),
            explain: q('Câu trả lời cần ngăn em chà vỏ cây, giải thích địa y vô hại và mất nhiều năm mới mọc, nhắc chà mạnh sẽ làm xước vỏ cây và khuyên quan sát nhẹ nhàng.',
              'A good reply stops the scrubbing, explains lichens are harmless and slow-growing, warns that scrubbing wounds tree bark, and suggests gentle observation.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: cùng người lớn chọn hai cây cùng loài, một cây gần đường, một cây xa đường; đứng trên lề hay trong sân, đếm số kiểu địa y (khác màu, khác dáng) trong một ô vuông 20 cm ở ngang ngực; ghi bảng, chụp hình; viết 2 câu nói con thấy gì và còn điều gì khác nhau giữa hai cây.',
          'At-home task: with an adult, pick two trees of the same species—one near a road, one far from roads; standing on the pavement or in a yard, count lichen types (different colour or shape) inside a 20 cm square at chest height; record a table, take photos, and write 2 sentences on what you saw and what else differed between the two trees.'
        )
      },

      review: {
        cards: [
          { id: 'b8lx-r1', front: q('Địa y thực chất là sinh vật nào sống chung với nhau?', 'Which organisms actually live together to form a lichen?'),
            back: q('Là nấm và tảo sống cộng sinh: sợi nấm giữ ẩm, che chở; tảo quang hợp nuôi cả hai.', 'Fungus and algae in symbiosis: fungal threads shelter and hold moisture; algae photosynthesize for both.') },
          { id: 'b8lx-r2', front: q('Địa y lấy nước và chất khoáng bằng cách nào, có hút nhựa cây không?', 'How do lichens take in water and minerals, and do they suck tree sap?'),
            back: q('Nó không có rễ và không hút nhựa cây, mà hút nước, chất khoáng từ mưa, sương và không khí qua khắp mặt.', 'They have no roots and take no sap; they absorb rain, dew, and minerals across their whole surface.') },
          { id: 'b8lx-r3', front: q('Vì sao địa y giúp gợi ý về tình trạng ô nhiễm không khí quanh thân cây?', 'Why can lichens hint at air pollution around a tree?'),
            back: q('Không có lớp sáp che nên địa y hút luôn chất bẩn trong không khí; mỗi loài chịu mức bẩn khác nhau.', 'Lacking a waxy coat, lichens take in airborne pollutants too, and species differ in tolerance.') },
          { id: 'b8lx-r4', front: q('Ở Thái Lan và Anh, người ta ghi nhận số đo thật nào về địa y?', 'What real measurements were recorded for lichens in Thailand and the UK?'),
            back: q('Ở Thái Lan dạng lá mọc khoảng 6 mm/năm, dạng vảy khoảng 3 mm/năm; ở Anh đã quan sát hơn 10 000 cây.', 'In Thailand leafy types grow ~6 mm/yr and crusty ~3 mm/yr; in the UK over 10 000 trees were surveyed.') },
          { id: 'b8lx-r5', front: q('Ngoài không khí, còn nhân tố nào ảnh hưởng địa y và cần lưu ý an toàn gì khi xem?', 'What else affects lichens besides air, and how should you observe them safely?'),
            back: q('Nắng, độ ẩm, loại vỏ cây đều ảnh hưởng; xem ở sân, công viên cùng người lớn, không leo, không bỏ miệng, tránh kiến sâu.', 'Sun, moisture, and bark type matter too; observe with adults in yards or parks, never climb or taste, watch for ants.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
