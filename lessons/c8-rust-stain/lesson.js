/* Lesson: c8-rust-stain — Vết gỉ trên áo trắng: sao xà phòng thua mà chanh lại tẩy được? /
 * A rust stain on a white shirt: why does lemon work when soap fails?
 * Bài mở rộng phần Acid và oxide (KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-vg-why: c8vg-c1 c8vg-p1 c8vg-p2 c8vg-p3 c8vg-a1
 * - c8-vg-act: c8vg-c2 c8vg-p4 c8vg-p5 c8vg-p6 c8vg-a2 c8vg-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Đại học Georgia, https://site.extension.uga.edu/textiles/care/stain-removal/remove-stains-from-iron-rust/ [trích]:
 *   rắc muối, vắt chanh, để khô rồi xả kĩ; không dùng thuốc tẩy có chlorine vì vết gỉ bám chặt; thử trước ở chỗ khuất.
 * - Đại học Bang Iowa, https://cedarfallslibrary.org/wp-content/uploads/2018/07/stain-removal.pdf [trích]:
 *   giặt thường không hết vết gỉ; chanh có thể làm phai vài màu; có vệt màu gỉ không phải gỉ; đừng sấy nóng khi vết chưa hết; không trộn chất tẩy.
 * - Viện Bảo tồn Smithsonian, https://mci.si.edu/stain-removal [trích]:
 *   nước chanh có acid nên không được để lại trong vải.
 * - Gabriele và cộng sự (2024), Molecules, https://doi.org/10.3390/molecules29030624 [trích]:
 *   acid giúp gỉ sắt khó tan chuyển thành chất dễ tan hơn; citric acid yếu hơn oxalic acid trên vải lanh.
 * - Penniston và cộng sự (2008), Journal of Endourology, https://doi.org/10.1089/end.2007.0304 [trích]:
 *   nước chanh vắt tươi có khoảng 46–48 gam citric acid trong một lít (gần 5 g trong 100 mL).
 * - Mẹo Vặt Cuộc Sống, https://www.youtube.com/watch?v=xupT3AW7pZs [xem]:
 *   rắc muối, chà chanh, chờ khoảng 30 phút rồi giặt lại; giấm trắng 20–30 phút.
 * - DIY Why It Works, https://www.youtube.com/watch?v=efpzB_IeHu0 [xem]:
 *   gỉ là oxide của sắt, acid phản ứng làm tan lớp oxide; citric acid giữ sắt để nước xả cuốn đi; không trộn chất tẩy.
 *
 * Quy ước số liệu: con số 1,5 g, các phần trăm trong bảng p6 và mọi số trong đề (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', RUST = '#c2410c', LEMON = '#eab308', LEMON_G = '#84cc16',
    OIL = '#f59e0b', SOAP = '#38bdf8', CLOTH = '#ffffff';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|mL|g|%|phút|giọt|lần|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|mL|g|%|min|drops?|times?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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

  function shirt(cx, cy, opts) {
    opts = opts || {};
    var s = path('M' + (cx - 34) + ',' + (cy - 36) + ' L' + (cx - 56) + ',' + (cy - 18) + ' L' + (cx - 44) + ',' + (cy - 2) +
      ' L' + (cx - 34) + ',' + (cy - 12) + ' V' + (cy + 38) + ' H' + (cx + 34) + ' V' + (cy - 12) +
      ' L' + (cx + 44) + ',' + (cy - 2) + ' L' + (cx + 56) + ',' + (cy - 18) + ' L' + (cx + 34) + ',' + (cy - 36) + ' Z', LINE, 1.8, CLOTH);
    if (opts.rust !== false) {
      s += rect(cx - 24, cy - 28, 48, 10, RUST, null, 0, 4);
    }
    if (opts.faded) {
      s += rect(cx - 24, cy - 28, 48, 10, '#fed7aa', null, 0, 4);
    }
    return s;
  }
  function lemon(cx, cy, r) {
    r = r || 22;
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + LEMON + '" stroke="' + LEMON_G + '" stroke-width="4"/>' +
      path('M' + (cx - r + 5) + ',' + cy + ' H' + (cx + r - 5) + ' M' + cx + ',' + (cy - r + 5) + ' V' + (cy + r - 5), '#fef9c3', 1.5);
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    path('M44,34 H356', '#94a3b8', 4) +
    shirt(146, 86, {}) +
    lemon(278, 86, 24) +
    lab(200, 156, 'xà phòng thua, chanh được?', 'soap fails, why lemon?', RED, 22) +
    same(200, 204, '?', RED, 26),
    228
  );

  var figRust = card(
    rect(82, 34, 236, 92, CLOTH, SLATE, 1.6, 8) +
    path('M96,60 H304 M96,82 H304 M96,104 H304', '#cbd5e1', 1.5) +
    '<circle cx="176" cy="78" r="14" fill="' + RUST + '"/>' +
    '<circle cx="204" cy="84" r="16" fill="#9a3412"/>' +
    '<circle cx="226" cy="74" r="11" fill="' + RUST + '"/>' +
    lab(200, 162, 'gỉ sắt không tan trong nước', 'rust is insoluble in water', RUST, 22),
    200
  );

  var figSoap = card(
    rect(86, 36, 228, 88, '#e0f2fe', SOAP, 1.8, 10) +
    '<circle cx="164" cy="80" r="14" fill="' + OIL + '"/>' +
    '<circle cx="164" cy="80" r="22" fill="none" stroke="' + BLUE + '" stroke-width="2" stroke-dasharray="4 3"/>' +
    go(196, 80, 264, 80, BLUE, 3) +
    lab(200, 162, 'xà phòng kéo dầu mỡ đi', 'soap lifts oil into water', BLUE, 22),
    200
  );

  var figLemon = card(
    lemon(102, 74, 24) +
    go(138, 74, 186, 74, '#ca8a04', 3) +
    rect(198, 42, 114, 66, '#fef9c3', LINE, 1.6, 8) +
    '<circle cx="255" cy="75" r="14" fill="#fdba74"/>' +
    lab(200, 158, 'acid biến gỉ thành muối tan', 'acid turns rust soluble', GREEN, 22),
    200
  );

  var figRealNum = card(
    lab(200, 26, 'Số thật về nước chanh', 'Measured lemon juice data', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, 'Chanh: ~5 g acid/100 mL', 'Lemon: ~5 g/100 mL', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', RED, 1.8, 10) +
    lab(200, 154, 'Thử góc khuất; đừng sấy', 'Test corner; no hot dry', RED, 22),
    208
  );

  var figSummary = card(
    shirt(200, 66, { faded: true }) +
    path('M200,126 V232', '#cbd5e1', 2) +
    lab(100, 156, 'gỉ không tan', 'rust insoluble', RUST, 22) +
    lab(300, 156, 'xà phòng: dầu', 'soap: grease', BLUE, 22) +
    lab(100, 206, 'acid làm tan', 'acid dissolves', GREEN, 22) +
    lab(300, 206, 'đừng trộn tẩy', 'no bleach mix', RED, 22),
    248
  );

  var figC1 = card(
    rect(46, 30, 116, 84, CLOTH, SLATE, 1.6, 8) +
    '<circle cx="82" cy="72" r="14" fill="' + OIL + '" opacity="0.2"/>' +
    '<circle cx="128" cy="72" r="14" fill="' + RUST + '"/>' +
    rect(238, 30, 116, 84, CLOTH, SLATE, 1.6, 8) +
    '<circle cx="274" cy="72" r="14" fill="' + OIL + '"/>' +
    '<circle cx="320" cy="72" r="14" fill="' + RUST + '" opacity="0.2"/>' +
    lab(104, 146, 'xà phòng', 'soap', BLUE, 22) +
    lab(296, 146, 'nước chanh', 'lemon', '#b45309', 22) +
    lab(200, 202, 'vì sao kết quả ngược nhau?', 'why opposite results?', RED, 22),
    240
  );

  var figC2 = card(
    shirt(140, 74, {}) +
    lemon(278, 74, 22) +
    lab(200, 152, 'vết gỉ mới trên áo trắng', 'fresh rust on white shirt', RUST, 22) +
    lab(200, 204, 'chọn cách nào hợp nhất?', 'which method is best?', RED, 22),
    242
  );

  var figP1 = card(
    rect(18, 34, 170, 78, '#fef3c7', LINE, 1.6, 8) +
    rect(212, 34, 170, 78, '#e2e8f0', LINE, 1.6, 8) +
    lab(103, 78, 'gỉ: tan', 'rust: reacts', RUST, 22) +
    lab(297, 78, 'cát: trơ', 'sand: inert', SLATE, 22) +
    lab(200, 154, 'khi gặp giấm (acid)', 'when meeting vinegar', BLUE, 22) +
    lab(200, 202, 'loại oxide nào và vì sao?', 'which oxides and why?', RED, 22),
    240
  );

  var figP2 = card(
    rect(12, 18, 376, 132, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Chanh tẩy được vết gỉ nên', 'Lemon lifts rust so it can', INK, 22) +
    lab(200, 106, 'tẩy trắng hết mọi vết ố!', 'bleach every stain away!', INK, 22) +
    lab(200, 188, 'Bạn Linh nhầm ở chỗ nào?', 'Where is Linh wrong?', RED, 22),
    230
  );

  var figP3 = card(
    rect(22, 34, 162, 74, '#fef08a', LINE, 1.6, 8) +
    rect(216, 34, 162, 74, '#fefce8', LINE, 1.6, 8) +
    lab(103, 78, 'chanh đặc', 'pure', '#b45309', 22) +
    lab(297, 78, 'loãng 10×', '10× thin', BLUE, 22) +
    lab(200, 150, 'cùng giọt, chờ 20 phút', 'same drops, wait 20 min', INK, 22) +
    lab(200, 202, 'vết gỉ sẽ ra sao, vì sao?', 'what happens and why?', RED, 22),
    240
  );

  var figP4 = card(
    rect(10, 18, 380, 134, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 56, '0,3 g gỉ; 1 g: 1,5 g acid', '0.3 g rust; 1 g: 1.5 g acid', INK, 22) +
    lab(200, 108, '1 mL chanh có 0,05 g acid', '1 mL lemon has 0.05 g acid', BLUE, 22) +
    lab(200, 192, 'cần ít nhất mấy mL chanh?', 'least mL of lemon juice?', RED, 22),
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
      ['A', '98', '60'],
      ['B', '20', '99'],
      ['C', '88', '96'],
      ['D', '65', '85']
    ];
    var s = lab(56, 28, 'Cách', 'Way', SLATE, 22) +
      lab(170, 28, 'Hết (%)', 'Gone (%)', SLATE, 22) +
      lab(314, 28, 'Bền (%)', 'Strong', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-way="' + r[0] + '" data-clean="' + r[1] + '" data-strength="' + r[2] + '"') +
        same(56, y0 + 24, r[0], INK, 22) +
        same(170, y0 + 24, r[1], INK, 22) +
        same(314, y0 + 24, r[2], INK, 22);
    });
    return card(s + lab(200, 352, '≥ 80% hết và ≥ 90% bền: ?', '≥ 80% off & ≥ 90% strong: ?', RED, 22), 392);
  })();

  var figA1 = card(
    shirt(102, 74, { faded: true }) +
    shirt(298, 74, {}) +
    lab(102, 148, 'trái: sạch', 'left: clean', GREEN, 22) +
    lab(298, 148, 'phải: còn', 'right: stays', RUST, 22) +
    lab(200, 202, 'nghi gì và kiểm thế nào?', 'suspect and test how?', RED, 22),
    240
  );

  var figA2 = card(
    rect(24, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(220, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    lab(102, 86, 'mức A', 'level A', INK, 22) +
    lab(298, 86, 'mức B', 'level B', INK, 22) +
    lab(200, 184, 'bày thử công bằng sao?', 'fair test how?', RED, 22),
    228
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Đổ chung chanh với thuốc', 'Mix lemon and bleach', INK, 22) +
    lab(200, 106, 'tẩy là sạch nhất luôn!', 'together for best results!', INK, 22) +
    lab(200, 188, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    226
  );

  var altRust = q('Miếng vải trắng có vết nâu cam của gỉ sắt bám giữa các sợi vải.', 'White cloth with an orange-brown rust stain trapped among the fibres.');
  var altSoap = q('Xà phòng bao quanh giọt dầu màu vàng cam rồi kéo đi theo dòng nước.', 'Soap surrounding an orange oil droplet and carrying it away in water.');
  var altLemon = q('Nửa trái chanh xanh vàng nhỏ nước chanh lên vết gỉ làm gỉ chuyển sang dạng tan.', 'Half a yellow-green lemon dripping juice onto rust so it dissolves.');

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
    id: 'c8-rust-stain',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Acid và oxide: sao xà phòng chịu thua vết gỉ sắt mà chanh tẩy được?',
      'Extension on Acids and oxides: why does lemon lift a rust stain when soap fails?'
    ),
    terms: [
      q('acid', 'acid'),
      q('oxide', 'oxide'),
      q('oxide base', 'basic oxide'),
      q('muối', 'salt'),
      q('dung dịch', 'solution'),
      q('tan', 'soluble'),
      q('không tan', 'insoluble'),
      q('chất phản ứng', 'reactant'),
      q('chất sản phẩm', 'product'),
      q('tốc độ phản ứng', 'reaction rate')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Mẹo Vặt Cuộc Sống', verified: '2026-12-31', title: q('Tẩy vết gỉ trên áo bằng chanh và muối', 'Lifting a rust stain with lemon and salt (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=xupT3AW7pZs' },
      { kind: 'video', lang: 'en', source: 'DIY Why It Works', verified: '2026-12-31', title: q('Năm loại acid làm tan gỉ ra sao? (tiếng Anh)', 'How five different acids loosen rust'), url: 'https://www.youtube.com/watch?v=efpzB_IeHu0' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Áo trắng đi học phơi trên sợi kẽm cũ, sáng ra có một vệt nâu cam ngang vai. Mẹ vò xà phòng hai lần, vệt đó vẫn y nguyên. Bà ngoại cắt trái chanh, nặn lên, rắc chút muối rồi để đó. Chừng nửa tiếng sau xả nước, vệt nâu lợt hẳn.',
          'A white school shirt hung on an old wire line wakes up with an orange-brown streak across the shoulder. Mom scrubs twice with soap, yet it stays. Grandma squeezes lemon, sprinkles salt, waits half an hour, rinses, and it fades sharply.'
        ),
        prompt: q(
          'Vì sao xà phòng vò kĩ vẫn thua, còn nước chanh lại làm vệt gỉ trên áo trắng lợt hẳn?',
          'Why does scrubbing with soap fail, while lemon juice makes the rust stain fade sharply?'
        ),
        figure: {
          svg: figHook,
          alt: q('Áo trắng có vệt gỉ nâu cam phơi trên dây kẽm cạnh nửa trái chanh và dấu hỏi.', 'White shirt with an orange-brown rust streak on a wire beside half a lemon and a question mark.')
        },
        options: [
          { text: q('Nước chanh có hương thơm tự nhiên át mùi sắt nên mắt nhìn tưởng vết gỉ biến mất', 'Lemon juice has a strong scent that hides the iron smell so the stain seems gone') },
          { text: q('Citric acid trong chanh phản ứng với oxide sắt thành chất tan trôi theo nước', 'Citric acid in lemon reacts with iron oxide into a soluble salt that rinses out') },
          { text: q('Hạt muối nhám chà lớp gỉ rời khỏi sợi vải, còn nước chanh chỉ làm ướt áo', 'Rough salt grains scrub the rust off the fibres; the lemon juice only wets the shirt') }
        ],
        answer: 1,
        reveal: q(
          'Vệt nâu cam là gỉ sắt không tan trong nước. Xà phòng chỉ hợp kéo dầu mỡ, còn citric acid trong chanh phản ứng với oxide của sắt tạo chất tan để nước xả cuốn đi.',
          'The streak is water-insoluble rust. Soap targets grease, whereas citric acid in lemon reacts with iron oxide to form soluble products that rinse out.'
        )
      },

      explore: {
        intro: q(
          'Miếng vải mẫu giả sử: vết gỉ mới, 10 giọt nước chanh vắt, 25 °C, 30 phút thì lợt gần hết. Đoán trước rồi xem.',
          'Supposed baseline cloth: fresh rust, 10 drops lemon juice, 25 °C, 30 min to fade mostly. Guess first.'
        ),
        widget: 'c8-rust-stain/lab',
        tasks: [
          { id: 'c8vg-t1', auto: true, text: q('Mở Vết gỉ hết nhanh hơn hay chậm hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the rust stain lift faster or slower? Get 4 cases right on the first guess.') },
          { id: 'c8vg-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8vg-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong sáu ca vừa đoán, những ca làm đổi thời gian lợt có chung điều gì?', 'Answer for yourself, then tick: in the six cases, what do the ones that changed the fading time have in common?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao xà phòng khó rửa vết gỉ còn nước chanh lại tẩy được?', 'Why does soap struggle on rust while lemon juice lifts it?'),
            items: [
              { svg: figRust, alt: altRust,
                text: q('Vệt nâu cam là gỉ sắt: chủ yếu là **oxide** của sắt có ngậm nước.', 'The orange-brown streak is rust: mainly hydrated iron **oxide**.') },
              { svg: figRust, alt: altRust,
                text: q('Gỉ sắt **không tan** trong nước, bám chặt vào giữa các sợi vải.', 'Iron rust is **insoluble** in water and clings between fabric fibres.') },
              { svg: figSoap, alt: altSoap,
                text: q('Xà phòng bao lấy dầu mỡ rồi kéo dầu mỡ ra theo nước xả.', 'Soap surrounds oil and grease, then pulls them away in rinse water.') },
              { svg: figLemon, alt: altLemon,
                text: q('Nước chanh có citric **acid**; acid phản ứng với oxide của sắt thành **muối** và nước.', 'Lemon juice contains citric **acid**, reacting with iron oxide to form **salt** and water.') },
              { svg: figLemon, alt: altLemon,
                text: q('Vài acid trong trái cây còn giữ được sắt ở dạng **tan** khá lâu để nước cuốn đi.', 'Some fruit acids also keep iron **soluble** long enough for rinse water to carry it out.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Chanh tẩy được vết gỉ nhờ mùi thơm? Không: chính citric acid trong nước chanh mới phản ứng làm tan gỉ.', 'Does lemon lift rust because of its scent? No: citric acid in lemon juice reacts to dissolve rust.') },
          {
            type: 'check',
            question: mc('c8vg-c1', 'explain',
              q('Giả sử miếng vải có hai vết: dầu ăn và gỉ sắt; giặt xà phòng thì hết dầu, còn gỉ; nhỏ nước chanh lên miếng giống vậy thì hết gỉ, còn dầu. Vì sao?',
                'Suppose a cloth has two stains: cooking oil and rust; soap removes oil leaving rust, while lemon removes rust leaving oil on an identical cloth. Why?'),
              [
                [q('Xà phòng có nhiều bọt nên chỉ đẩy được vết nhẹ, mà dầu thì nhẹ hơn gỉ sắt', 'Soap has many bubbles, so it only lifts light stains, and oil is lighter than rust'),
                  q('Nếu chỉ do nặng nhẹ thì sao nước chanh lại làm hết vết nặng mà chừa vết nhẹ?', 'If weight were the reason, why would lemon remove the heavy stain and leave the light one?')],
                [q('Xà phòng kéo dầu mỡ nhưng không tan gỉ; chanh có acid tan gỉ không kéo dầu', 'Soap lifts oil without dissolving rust; lemon acid dissolves rust, not oil'),
                  q('Mỗi chất tẩy chỉ hợp đúng bản chất vết bẩn: xà phòng kéo dầu mỡ, còn acid trong chanh làm tan gỉ.', 'Each cleaner matches one stain type: soap lifts grease, whereas lemon acid dissolves rust.'), true],
                [q('Nước chanh quá lỏng nên chảy tuột qua vết dầu ăn mà không kịp chạm vào sợi vải', 'Lemon juice is too watery so it slides straight past oil before touching the cloth'),
                  q('Nước xà phòng cũng lỏng như nước chanh, vậy độ lỏng có giải thích được không?', 'Soapy water is just as runny as lemon juice, so can runniness explain it?')],
                [q('Xà phòng chỉ tẩy được vết mới dính, còn gỉ sắt nào cũng là vết cũ lâu ngày', 'Soap only removes fresh stains, and every rust stain is an old one'),
                  q('Đề có nói vết nào dính trước không? Vết gỉ mới một đêm thì xà phòng tẩy được chưa?', 'Does the question say which came first? Did soap work on a one-night-old rust stain?')]
              ],
              q('Xà phòng bao lấy và kéo dầu mỡ theo nước nhưng không phản ứng với gỉ sắt. Ngược lại, citric acid trong chanh phản ứng làm tan gỉ sắt nhưng không kéo được dầu mỡ ra khỏi vải.',
                'Soap surrounds and lifts grease into water but does not dissolve iron rust. Conversely, citric acid in lemon reacts with rust to dissolve it yet cannot lift cooking oil.'),
              { svg: figC1, alt: q('Hai miếng vải có vết dầu và vết gỉ: miếng giặt xà phòng hết dầu còn gỉ; miếng nhỏ chanh hết gỉ còn dầu.', 'Two cloths with oil and rust stains: soap leaves rust; lemon leaves oil, asking why.') })
          },
          {
            type: 'chain',
            title: q('Số thật và lưu ý khi dùng chanh trên vải', 'Measured figures and care tips for lemon on fabric'),
            items: [
              { svg: figRealNum, alt: q('Nước chanh vắt tươi có gần 5 gam citric acid trong 100 mL nước.', 'Freshly squeezed lemon juice has nearly 5 g of citric acid per 100 mL.'),
                text: q('Nước chanh vắt tươi có gần 5 g citric acid trong mỗi 100 mL.', 'Freshly squeezed lemon juice contains nearly 5 g of citric acid per 100 mL.') },
              { svg: figRealNum, alt: q('Nên thử trước ở góc khuất của áo rồi mới nhỏ nước chanh lên vết gỉ.', 'Test first on a hidden corner of the shirt before applying lemon juice.'),
                text: q('Nên thử trước ở góc khuất của áo rồi mới nhỏ nước chanh lên vết gỉ.', 'Test on a hidden corner first before applying lemon juice to the stain.') },
              { svg: figRealNum, alt: q('Xả sạch acid khỏi vải và đừng sấy nóng khi vết gỉ chưa ra hết.', 'Rinse acid thoroughly out of fabric and avoid hot drying before the stain lifts.'),
                text: q('Xả thật sạch sau khi tẩy và đừng sấy nóng khi vết chưa ra hết.', 'Rinse well after treating and avoid hot drying before the stain lifts.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Sấy thật nóng ngay giúp vết gỉ bay nhanh hơn? Không: đừng sấy nóng hay ủi nóng khi vết chưa ra hết.', 'Does hot drying lift a rust stain faster? No: never tumble-dry or iron hot before the stain is gone.') },
          {
            type: 'check',
            question: mc('c8vg-c2', 'real-world',
              q('Giả sử áo trắng con dính vết gỉ mới; trong nhà có chanh, xà phòng, thuốc tẩy chứa chlorine. Chọn cách nào hợp nhất?',
                'Suppose your white shirt gets a fresh rust stain; at home are lemon, soap, and chlorine bleach. Which method is best?'),
              [
                [q('Thử chanh ở góc khuất của áo, nhỏ lên vết gỉ, chờ rồi xả thật sạch bằng nước', 'Test lemon on a hidden corner, apply to the stain, wait, then rinse thoroughly'),
                  q('Thử trước ở góc khuất, nhỏ chanh chờ phản ứng rồi xả kĩ giúp tan gỉ và không đọng acid.', 'Testing a hidden corner, letting lemon react, and rinsing well removes rust without leaving acid.'), true],
                [q('Đổ thuốc tẩy chứa chlorine đậm đặc trực tiếp lên vết gỉ rồi ngâm áo qua đêm', 'Pour concentrated chlorine bleach straight onto the rust stain and soak overnight'),
                  q('Thuốc tẩy chứa chlorine có làm tan vết gỉ sắt hay khiến vết gỉ bám chặt hơn và hại vải?', 'Does chlorine bleach dissolve iron rust, or can it set the rust stain and damage fabric?')],
                [q('Vò xà phòng thêm năm sáu lần thật mạnh tay cho tới khi vết gỉ mòn hết', 'Scrub hard with soap five or six more times until the rust stain wears away'),
                  q('Mẹ trong câu chuyện đầu bài đã vò xà phòng hai lần, vết gỉ ra sao?', 'In the opening story, soap was used twice. What happened to the rust stain?')],
                [q('Đặt bàn ủi thật nóng ép trực tiếp lên vết gỉ cho gỉ khô giòn rồi tự bong ra', 'Press a very hot iron directly onto the rust stain so it dries brittle and flakes off'),
                  q('Nhiệt cao khi vết chưa ra hết có làm gỉ bong ra hay khiến vết bám sâu hơn vào sợi vải?', 'Does high heat flake rust off, or can it lock an unremoved stain deeper into fabric?')]
              ],
              q('Cách hợp nhất là thử chanh ở góc khuất, nhỏ lên vết gỉ, chờ acid phản ứng rồi xả thật sạch. Thuốc tẩy chứa chlorine làm gỉ bám chặt hơn, ủi nóng làm vết khó ra, còn trộn chanh với thuốc tẩy sinh khí độc.',
                'Testing lemon on a hidden corner, applying it, waiting, and rinsing thoroughly is safest and works. Chlorine bleach can set rust, hot ironing locks it in, and mixing lemon with bleach makes toxic gas.'),
              { svg: figC2, alt: q('Áo trắng dính vết gỉ mới đặt cạnh nửa trái chanh, hỏi chọn cách nào hợp nhất.', 'White shirt with fresh rust stain beside half a lemon, asking which method is best.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không trộn chanh hay giấm với thuốc tẩy (sinh khí độc); tránh bắn vào mắt; dính tay thì rửa sạch trước khi ra nắng kẻo rộp da.', 'Never mix lemon or vinegar with bleach (toxic gas); keep out of eyes; wash lemon off skin before sunlight to avoid blisters.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: gỉ không tan, xà phòng kéo dầu, acid làm tan, không trộn thuốc tẩy.', 'Summary of four points: rust insoluble, soap lifts oil, acid dissolves rust, never mix bleach.') },
        keyPoints: [
          { svg: figRust, alt: altRust, text: q('Gỉ sắt là oxide của sắt, không tan trong nước sạch.', 'Iron rust is an iron oxide, insoluble in plain water.') },
          { svg: figSoap, alt: altSoap, text: q('Xà phòng kéo dầu mỡ tốt nhưng không làm tan gỉ sắt.', 'Soap lifts grease well yet cannot dissolve iron rust.') },
          { svg: figLemon, alt: altLemon, text: q('Citric acid trong chanh phản ứng với gỉ thành chất tan.', 'Citric acid in lemon reacts with rust into soluble salt.') },
          { svg: figRealNum, alt: q('Thử góc khuất, xả sạch và không bao giờ trộn chanh với thuốc tẩy.', 'Test a hidden corner, rinse well, and never mix lemon with bleach.'),
            text: q('Thử góc khuất, xả kĩ, tránh trộn chanh với thuốc tẩy.', 'Test a hidden corner, rinse well, never mix with bleach.') }
        ],
        links: [
          { lesson: 'c8-acids-bases', note: q('Nối Acid và base: citric acid trong nước chanh mang tính acid làm tan vết gỉ.', 'Links to Acids and bases: citric acid gives lemon juice its rust-dissolving acidity.') },
          { lesson: 'c8-oxides', note: q('Nối Oxide: gỉ sắt là oxide của sắt, phản ứng được với dung dịch acid.', 'Links to Oxides: iron rust is an iron oxide that reacts with acidic solutions.') }
        ]
      },

      practice: {
        questions: [
          mc('c8vg-p1', 'connect',
            q('Nối bài Oxide: giả sử gỉ sắt và gỉ xanh của đồng đều tan khi gặp giấm (acid), còn hạt cát dính trên áo thì không. Gỉ sắt thuộc loại oxide nào, sao cát (silicon dioxide) trơ ra?',
              'Link to Oxides: suppose iron rust and green copper rust dissolve in vinegar (acid), while sand grains on the shirt do not. Which oxide type is rust, and why does sand (silicon dioxide) stay inert?'),
            [
              [q('Gỉ sắt là oxide acid nên tan trong giấm, còn hạt cát là oxide base nên không phản ứng', 'Iron rust is an acidic oxide that dissolves in vinegar, while sand is a basic oxide'),
                q('Trong bài Oxide, loại oxide nào mới phản ứng với dung dịch acid để tạo muối và nước?', 'In Oxides, which oxide class reacts with acid to form salt and water—basic or acidic?')],
              [q('Gỉ sắt là oxide base nên tan trong giấm; cát cũng là oxide base nhưng hạt quá to nên chưa tan', 'Rust is a basic oxide so it dissolves; sand is basic too, but its grains are too big to dissolve'),
                q('Silicon là kim loại hay phi kim? Oxide của nó thường thuộc loại nào?', 'Is silicon a metal or a non-metal? Which type is its oxide usually?')],
              [q('Gỉ sắt là oxide base nên phản ứng với acid; cát là oxide acid nên không phản ứng với acid', 'Iron rust is a basic oxide reacting with acid; sand is an acidic oxide that does not'),
                q('Oxide base phản ứng với acid tạo muối và nước, còn oxide acid như silicon dioxide không phản ứng với acid.', 'Basic oxides react with acids into salt and water, whereas acidic oxides like silicon dioxide do not.'), true],
              [q('Cả hai đều là oxide không tan, nhưng hạt cát trơ vì không thấm nước giấm vào bên trong', 'Both are insoluble oxides, yet sand stays inert merely because vinegar cannot soak inside'),
                q('Giấm chạm được mặt ngoài hạt cát, vậy ở mặt ngoài ấy có phản ứng gì xảy ra không?', 'Vinegar does touch the outside of a sand grain, so does anything react there?')]
            ],
            q('Gỉ sắt là oxide base (oxide của kim loại) nên phản ứng với acid tạo muối và nước. Cát là silicon dioxide, thuộc loại oxide acid nên không phản ứng với acid như giấm.',
              'Iron rust is a basic oxide (metal oxide), so it reacts with acid to form salt and water. Sand is silicon dioxide, an acidic oxide, so it does not react with vinegar.'),
            { svg: figP1, alt: q('Gỉ sắt tan khi gặp giấm, còn hạt cát trơ ra, hỏi thuộc loại oxide nào và vì sao.', 'Rust dissolves in vinegar while sand stays inert, asking which oxide types they are and why.') }),
          mc('c8vg-p2', 'find-error',
            q('Bạn Linh nói: "Chanh tẩy được vết gỉ thì chanh cũng tẩy trắng mọi vết ố, cứ nhỏ lên hết cả áo!". Vì sao bạn Linh nhầm?',
              'Linh says: "Since lemon lifts rust stains, it must bleach every stain white—just drip it over the whole shirt!" Why is Linh wrong?'),
            [
              [q('Nước chanh chỉ tẩy được vết còn ướt, vết nào đã khô thì phải dùng nước nóng', 'Lemon juice only works on stains still wet; any dried stain needs hot water'),
                q('Vết gỉ trên áo ở đầu bài đã khô qua đêm chưa, mà chanh có tẩy được không?', 'Had the rust stain in the story dried overnight, and did lemon still work?')],
              [q('Nước chanh tẩy được mọi vết ố, nhưng một trái chanh thì không đủ nước cho cả áo', 'Lemon juice does remove every stain, but one lemon has too little juice for a shirt'),
                q('Nhớ lại miếng vải có hai vết ở phần trước: chanh có làm hết cả hai không?', 'Remember the cloth with two stains earlier: did lemon remove both of them?')],
              [q('Nước chanh có màu vàng nên nhỏ lên cả áo trắng thì áo sẽ bị nhuộm vàng hết', 'Lemon juice is yellow, so putting it all over a white shirt would dye it yellow'),
                q('Xả nước rồi thì màu của nước chanh còn không? Bạn Linh còn quên loại vết nào?', 'Does the juice colour stay after rinsing? Which kind of stain did Linh forget?')],
              [q('Chanh không tẩy được mọi vết như dầu mỡ, lại có thể làm phai màu hay yếu sợi vải', 'Lemon fails on stains like grease and can fade dye or weaken fabric if left on'),
                q('Chanh chỉ phản ứng với chất hợp acid như gỉ sắt, không kéo được dầu mỡ và có thể làm phai màu vải.', 'Lemon reacts with acid-soluble stains like rust, misses grease, and can fade dye or weaken fibres.'), true]
            ],
            q('Nước chanh không tẩy được mọi vết ố (chẳng hạn dầu mỡ hay nhiều vết màu khác). Hơn nữa acid trong chanh có thể làm phai màu nhuộm hoặc hại sợi vải nếu không thử trước và xả kĩ.',
              'Lemon cannot remove every stain (such as oil or many food dyes). Moreover, its acid can fade fabric dyes or weaken fibres if applied everywhere without testing and rinsing.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Linh nói chanh tẩy trắng mọi vết ố, hỏi bạn Linh nhầm ở chỗ nào.', 'Frame quoting Linh saying lemon bleaches every stain away, asking where Linh is wrong.') }),
          mc('c8vg-p3', 'what-if',
            q('Giả sử pha loãng nước chanh gấp 10 lần bằng nước lã rồi nhỏ cùng số giọt lên vết gỉ y hệt, cũng chờ 20 phút. Vết sẽ ra sao, vì sao?',
              'Suppose you dilute lemon juice 10 times with plain water, apply the same number of drops to an identical rust stain, and wait 20 min. What happens and why?'),
            [
              [q('Vết gỉ sạch nhanh hơn hẳn vì có thêm nhiều nước lã đẩy gỉ sắt trôi khỏi vải ngay', 'The rust clears much faster because extra plain water pushes rust off immediately'),
                q('Đêm mưa áo cũng ướt nước lã mà vết gỉ có trôi đi không?', 'On the rainy night the shirt was wet with plain water too. Did the rust wash away?')],
              [q('Vết lợt rất ít hoặc gần như còn nguyên vì ít acid hơn nên phản ứng chậm và yếu', 'The stain fades very little because far less acid makes the reaction slow and weak'),
                q('Pha loãng gấp 10 lần làm lượng citric acid trong mỗi giọt giảm mạnh nên tốc độ phản ứng chậm hẳn.', 'Tenfold dilution slashes citric acid per drop, slowing the reaction so little rust dissolves in 20 min.'), true],
              [q('Vết gỉ sạch y hệt lúc dùng nước chanh nguyên chất vì số giọt và thời gian đều bằng nhau', 'The stain clears identically to pure lemon juice because drop count and time match'),
                q('Cùng số giọt, nhưng trong mỗi giọt có gì khác trước?', 'Same number of drops, but what is different inside each drop?')],
              [q('Vết loang rộng và đậm màu hơn vì nước lã làm sắt trong vải gỉ thêm ngay trong 20 phút', 'The stain spreads and darkens because plain water makes the iron rust more within 20 min'),
                q('Vết trên áo là gỉ sẵn rồi hay còn là miếng sắt? 20 phút có đủ để gỉ thêm không?', 'Is the stain already rust or still a piece of iron? Is 20 minutes long enough to rust?')]
            ],
            q('Vết gỉ chỉ lợt rất ít hoặc gần như còn nguyên. Pha loãng gấp 10 lần khiến lượng citric acid trong cùng số giọt giảm mạnh, làm tốc độ phản ứng chậm đi rõ rệt trong 20 phút.',
              'The stain fades very little. Diluting 10 times sharply reduces citric acid in the same drops, slowing the reaction so far less rust dissolves in 20 min.'),
            { svg: figP3, alt: q('Nước chanh nguyên chất so với pha loãng 10 lần, cùng số giọt, chờ 20 phút, hỏi vết gỉ ra sao.', 'Pure lemon juice vs 10× diluted, same drops and 20 min wait, asking what happens to the stain.') }),
          {
            id: 'c8vg-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử vết gỉ có 0,3 g gỉ sắt; cứ 1 g gỉ cần 1,5 g citric acid; mỗi mL nước chanh có 0,05 g citric acid. Cần ít nhất bao nhiêu mL nước chanh?',
              'Suppose a stain has 0.3 g of rust; 1 g of rust needs 1.5 g of citric acid; each mL of lemon juice holds 0.05 g of citric acid. At least how many mL are needed?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 0,3 g gỉ, 1 g cần 1,5 g acid, 1 mL chanh có 0,05 g acid, hỏi cần ít nhất mấy mL.', 'Box showing 0.3 g rust, 1.5 g acid per 1 g, 0.05 g acid per mL, asking least mL needed.') },
            answer: 9, tolerance: 0, unit: q('mL', 'mL'),
            commonErrors: [
              { value: 0.45, feedback: q('Con mới tính ra số gam citric acid cần dùng; đề hỏi bao nhiêu mL nước chanh nhé?', 'That is the grams of citric acid needed; how many mL of lemon juice supply that?') },
              { value: 6, feedback: q('Con lấy 0,3 g gỉ chia thẳng cho 0,05 mà quên nhân với 1,5 g acid cho mỗi gam gỉ rồi?', 'You divided 0.3 g of rust by 0.05 without multiplying by 1.5 g of acid per gram of rust?') },
              { value: 30, feedback: q('Con mới tính cho cả 1 g gỉ sắt; vết gỉ trong đề chỉ nặng 0,3 g thôi nhé?', 'That is for a full 1 g of rust; remember this stain has only 0.3 g of rust?') }
            ],
            wrongFeedback: q('Kiểm lại hai bước: tìm số gam citric acid cho 0,3 g gỉ trước, rồi chia cho lượng acid trong 1 mL nước chanh nhé?', 'Recheck two steps: find grams of citric acid for 0.3 g of rust first, then divide by acid per 1 mL?'),
            hint: q('0,3 g gỉ cần bao nhiêu gam citric acid? Mỗi mL chanh có 0,05 g thì cần mấy mL?', 'How many grams of citric acid do 0.3 g of rust need? At 0.05 g per mL, how many mL?'),
            explain: q('Lượng citric acid cần là 0,3 × 1,5 = 0,45 g. Số mL nước chanh ít nhất là 0,45 : 0,05 = 9 mL.',
              'Citric acid needed is 0.3 × 1.5 = 0.45 g. Minimum lemon juice is 0.45 ÷ 0.05 = 9 mL.')
          },
          {
            id: 'c8vg-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng từ lúc dây phơi đọng nước mưa tới khi vết gỉ trôi khỏi áo.',
              'Put the 5 stages from rainwater on the wire to the rust washing out in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Nước mưa đọng trên dây phơi kẽm đã tróc lớp bọc', 'Rainwater sits on a bare patch of the wire clothesline') },
              { text: q('Gỉ sắt từ dây phơi thấm vào giữa các sợi vải áo', 'Iron rust from the wire transfers into the shirt fibres') },
              { text: q('Nước chanh ngấm vào đúng chỗ vết nâu cam trên áo', 'Lemon juice soaks into the orange-brown stain on the shirt') },
              { text: q('Citric acid phản ứng với oxide của sắt thành chất tan được', 'Citric acid reacts with iron oxide to form a soluble product') },
              { text: q('Nước xả cuốn chất tan ra khỏi các sợi vải', 'Rinse water carries the soluble product out of the fibres') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Nước mưa đọng trên dây -> gỉ thấm vào vải -> nước chanh ngấm vào vết -> citric acid phản ứng tạo chất tan -> nước xả cuốn đi.',
              'Rainwater on wire -> rust enters cloth -> lemon soaks stain -> citric acid forms soluble product -> rinse carries it out.')
          },
          mc('c8vg-p6', 'real-world',
            q('Bảng bốn cách tẩy giả sử sau 30 phút: mẹ cần hết ít nhất 80% vết gỉ và vải còn ít nhất 90% độ bền. Chọn cách nào?',
              'Table of four supposed methods after 30 min: Mom needs at least 80% stain gone and at least 90% fabric strength left. Which method fits?'),
            [
              [q('Cách A, vì tẩy hết 98% vết gỉ là sạch nhất trong cả bốn cách', 'Method A, removing 98% of the stain, the cleanest of all four'),
                q('Cách A tẩy hết 98% nhưng độ bền vải chỉ còn 60% có đạt mức ít nhất 90% không?', 'Method A removes 98%, yet does 60% remaining strength meet the 90% minimum?')],
              [q('Cách B, vì giữ lại tới 99% độ bền của sợi vải sau khi tẩy', 'Method B, keeping 99% of the fabric strength after treatment'),
                q('Cách B giữ vải bền 99% nhưng mới hết 20% vết gỉ có đạt mức ít nhất 80% không?', 'Method B keeps 99% strength, yet does 20% stain removal meet the 80% minimum?')],
              [q('Cách C, tẩy hết 88% vết gỉ và giữ 96% độ bền, đạt cả hai mức', 'Method C, removing 88% of stain and keeping 96% strength, passing both'),
                q('Cách C đạt đồng thời cả hai điều kiện: 88% (≥ 80%) vết hết và 96% (≥ 90%) độ bền.', 'Method C meets both limits: 88% (≥ 80%) stain gone and 96% (≥ 90%) strength.'), true],
              [q('Cách D, tẩy hết 65% vết gỉ và giữ 85% độ bền, nằm ở mức giữa', 'Method D, removing 65% of stain and keeping 85% strength, near the middle'),
                q('So 65% với mốc 80% và 85% với mốc 90% xem cách D có đạt điều kiện nào không?', 'Compare 65% against 80% and 85% against 90%—does Method D pass either?')]
            ],
            q('Chỉ cách C đạt cả hai điều kiện: hết 88% vết gỉ (≥ 80%) và vải còn 96% độ bền (≥ 90%). Cách A hại vải (60%), cách B tẩy kém (20%), cách D trượt cả hai.',
              'Only Method C passes both limits: 88% stain gone (≥ 80%) and 96% strength left (≥ 90%). A weakens fabric (60%), B barely cleans (20%), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn cách tẩy giả sử: A 98% hết và 60% bền; B 20 và 99; C 88 và 96; D 65 và 85.', 'Table of four supposed methods: A 98% gone and 60% strength; B 20 and 99; C 88 and 96; D 65 and 85.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về hai vệt nâu giống nhau, phép thử thời gian chờ và lời em nhỏ về trộn chất tẩy.',
          'Three supposed cases on two similar brown stains, a wait-time fair test, and mixing cleaners.'
        ),
        questions: [
          mc('c8vg-a1', 'real-world',
            q('Giả sử hai áo cùng loại dính vệt nâu nhìn giống nhau; nhỏ chanh và chờ như nhau thì áo trái sạch, áo phải vẫn nguyên (hôm qua áo phải dính nước màu kho cá). Nghi gì và kiểm sao?',
              'Suppose two identical shirts have similar brown streaks; equal lemon and wait clean the left shirt, while the right stays (it got braised-fish caramel yesterday). What to suspect and test?'),
            [
              [q('Nghi vệt áo phải không phải gỉ sắt; chấm nước màu lên vải cũ này, gỉ lên vải kia, thử chanh và xà phòng rồi so', 'Suspect the right stain is not rust; put caramel on one scrap and rust on another, test lemon and soap, and compare'),
                q('So sánh trực tiếp mẫu vải chấm nước màu và mẫu dính gỉ với cả chanh lẫn xà phòng kiểm đúng giả thuyết.', 'Comparing caramel and rust scraps side by side with lemon and soap directly tests the cause.'), true],
              [q('Nghi chanh bên áo phải yếu hơn; vắt thêm chanh mới lên riêng áo phải, chờ lâu gấp đôi rồi xem vệt có lợt không', 'Suspect weaker lemon on the right shirt; add fresh juice to that shirt only, wait twice as long and look again'),
                q('Đề nói hai áo nhỏ chanh như nhau. Hôm qua áo phải có gì khác áo trái?', 'Both shirts got the same lemon. What was different about the right shirt yesterday?')],
              [q('Nghi vải áo phải dày hơn; đổi sang chỗ ấm, vò mạnh tay hơn và nhỏ nhiều chanh hơn cùng một lúc xem sao', 'Suspect thicker cloth on the right; move it somewhere warm, rub harder and add more lemon all at once'),
                q('Đề nói hai áo cùng loại. Đổi ba thứ cùng lúc thì con biết nhờ thứ nào?', 'The shirts are the same kind. If you change three things at once, which one did it?')],
              [q('Nghi áo phải dính gỉ lâu hơn; ngâm áo phải trong nước lã qua đêm rồi hôm sau nhỏ chanh lại đúng một lần', 'Suspect older rust on the right shirt; soak it in plain water overnight and add lemon once more next day'),
                q('Nếu lần này vẫn không sạch thì con biết thêm được gì về vệt nâu đó?', 'If it still fails this time, what more would you know about that brown mark?')]
            ],
            q('Nên nghi vệt nâu trên áo phải là nước màu kho cá chứ không phải gỉ sắt. Kiểm bằng cách cắt vài miếng vải cũ, chấm nước màu lên miếng này, gỉ lên miếng kia, thử nước chanh rồi thử xà phòng để so sánh.',
              'Suspect the right streak is braised-fish caramel, not iron rust. Test on old cloth scraps—caramel on one, rust on another—trying lemon and soap on each to compare.'),
            { svg: figA1, alt: q('Áo trái nhỏ chanh sạch, áo phải vẫn còn vệt nâu, hỏi nghi gì và kiểm thế nào.', 'Left shirt clean after lemon, right shirt still stained, asking what to suspect and test.') }),
          mc('c8vg-a2', 'real-world',
            q('Giả sử một nhóm muốn biết chờ nước chanh lâu hơn có sạch hơn không. Bày thử sao cho công bằng?',
              'Suppose a group wants to test if waiting longer with lemon juice cleans better. How should they run a fair test?'),
            [
              [q('Dùng ba loại vải khác nhau, mỗi miếng nhỏ số giọt chanh khác nhau rồi chờ đúng 15 phút để xem miếng nào sáng nhất', 'Use three different fabrics, drip different amounts of lemon on each, and wait 15 min to see which is brightest'),
                q('Đổi cả loại vải lẫn số giọt chanh mà giữ nguyên thời gian thì có kiểm được ảnh hưởng của thời gian chờ không?', 'Changing fabric and drop count while fixing wait time cannot test how waiting longer affects cleaning.')],
              [q('Đặt miếng chờ 5 phút trong tủ lạnh, miếng chờ 15 phút trong phòng và miếng chờ 30 phút ngoài nắng rồi so độ sạch', 'Put the 5 min cloth in a fridge, the 15 min cloth indoors, and the 30 min cloth in sunlight to compare'),
                q('Đổi cả nhiệt độ lẫn thời gian chờ thì làm sao biết vết sạch hơn là do chờ lâu hay do nóng hơn?', 'Changing temperature along with wait time hides whether time or warmth made the difference.')],
              [q('Chỉ làm đúng một miếng vải: sau 5 phút xả nước xem thử, rồi để nguyên đó không nhỏ thêm chanh chờ tới 30 phút', 'Use just one cloth: rinse after 5 min to check, then wait to 30 min without adding more lemon juice'),
                q('Sau khi xả nước ở phút thứ 5 thì acid đã trôi đi hết rồi — phép so sánh tới 30 phút có còn công bằng không?', 'Rinsing at 5 min washes the acid away—can waiting to 30 min still test reaction time fairly?')],
              [q('Cùng loại vải, vết gỉ làm cùng cách, cùng số giọt cùng trái chanh, cùng chỗ mát; chỉ đổi 5, 15, 30 phút; nhiều miếng, xả như nhau', 'Same fabric, identical rust, same drops from one lemon, same cool spot; vary only 5, 15, 30 min; multiple scraps, equal rinse'),
                q('Giữ cố định vải, vết gỉ, nước chanh, nhiệt độ và cách xả, chỉ đổi 5, 15, 30 phút trên nhiều miếng là công bằng.', 'Fixing cloth, rust, lemon, temperature, and rinse while varying only 5, 15, 30 min across multiple scraps is fair.'), true]
            ],
            q('Phép thử công bằng là dùng nhiều miếng cùng loại vải, làm vết gỉ cùng cách, nhỏ cùng số giọt từ cùng trái chanh ở cùng chỗ mát; chỉ đổi thời gian 5, 15, 30 phút; mỗi mức nhiều miếng, xả như nhau rồi so với bảng màu.',
              'A fair test uses multiple scraps of one fabric, identical rust stains, equal drops from one lemon in the same cool spot, varying only 5, 15, and 30 min, rinsing equally and comparing with a colour chart.'),
            { svg: figA2, alt: q('Hai khung trung tính mức A và mức B, hỏi bày thử công bằng đo ảnh hưởng thời gian chờ ra sao.', 'Two neutral frames level A and level B, asking how to set up a fair wait-time test.') }),
          {
            id: 'c8vg-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Vậy đổ chung chanh với thuốc tẩy là sạch nhất!". Con trả lời em thế nào?',
              'A younger sibling says: "Then pouring lemon and bleach together cleans best!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ nói đổ chung chanh với thuốc tẩy là sạch nhất, hỏi con trả lời sao.', 'Neutral frame quoting sibling saying mixing lemon and bleach cleans best, asking how you reply.') },
            points: [
              q('Không bao giờ trộn chanh với thuốc tẩy vì phản ứng tạo khí độc rất nguy hiểm.', 'Never mix lemon with bleach because they react to release dangerous toxic gas.'),
              q('Thuốc tẩy chứa chlorine còn làm vết gỉ bám chặt hơn chứ không giúp sạch hơn.', 'Chlorine bleach can also set rust stains harder instead of lifting them.'),
              q('Chỉ dùng riêng từng cách an toàn, xả sạch nước và luôn nhờ người lớn khi dùng hoá chất.', 'Use one safe method alone, rinse thoroughly, and ask an adult before using chemicals.')
            ],
            model: q(
              'Không được đâu em, đừng bao giờ trộn chanh với thuốc tẩy! Hai thứ đó gặp nhau sẽ sinh ra khí độc rất nguy hiểm cho đường thở. Với vết gỉ sắt, thuốc tẩy còn làm vết bám chặt hơn nữa; mình chỉ dùng riêng chanh rồi xả thật sạch, còn hoá chất tẩy phải để người lớn xử lí.',
              'No, never mix lemon and bleach! Mixing them releases dangerous toxic gas that harms your lungs. Chlorine bleach can even set rust stains harder; use lemon alone, rinse well, and let an adult handle household cleaners.'
            ),
            explain: q('Câu trả lời cần nhấn mạnh: không bao giờ trộn chanh với thuốc tẩy vì sinh khí độc nguy hiểm; thuốc tẩy chứa chlorine cũng không hợp với vết gỉ sắt; chỉ dùng riêng từng cách an toàn và nhờ người lớn.',
              'A good reply stresses never mixing lemon and bleach due to toxic gas, notes chlorine bleach is unsuited for rust, and recommends one safe method with adult help.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: cùng người lớn (đinh để người lớn cầm), kẹp cây đinh gỉ ướt giữa hai miếng vải trắng cũ qua đêm; hôm sau nhỏ nước chanh lên miếng này, nước lã lên miếng kia, chờ 30 phút trong bóng râm rồi xả; làm 3 cặp và viết 2 câu nói vì sao khác nhau.',
          'At-home task: with an adult handling the nail, press a wet rusty nail between two old white cloth scraps overnight; next day put lemon juice on one and plain water on the other, wait 30 min in shade, rinse; repeat 3 pairs and write 2 sentences on why they differ.'
        )
      },

      review: {
        cards: [
          { id: 'c8vg-r1', front: q('Vệt nâu cam từ dây phơi kẽm cũ trên áo trắng là chất gì và tan trong nước không?', 'What is the orange-brown streak from an old wire clothesline, and does it dissolve in water?'),
            back: q('Là gỉ sắt (chủ yếu là oxide của sắt có ngậm nước), không tan trong nước sạch.', 'It is iron rust (mainly hydrated iron oxide), which is insoluble in plain water.') },
          { id: 'c8vg-r2', front: q('Vì sao giặt xà phòng hai lần vẫn không hết vết gỉ sắt trên áo?', 'Why does scrubbing twice with soap fail to remove an iron rust stain?'),
            back: q('Xà phòng chỉ bao lấy và kéo dầu mỡ theo nước, không phản ứng làm tan gỉ sắt.', 'Soap surrounds and lifts grease into water, but cannot react to dissolve iron rust.') },
          { id: 'c8vg-r3', front: q('Vì sao nước chanh lại tẩy được vết gỉ sắt trên áo trắng?', 'Why can lemon juice remove an iron rust stain from a white shirt?'),
            back: q('Citric acid trong nước chanh phản ứng với oxide của sắt thành muối tan để nước xả cuốn đi.', 'Citric acid in lemon reacts with iron oxide to form soluble salt that rinse water carries away.') },
          { id: 'c8vg-r4', front: q('Trước và sau khi dùng nước chanh tẩy vết gỉ trên áo cần lưu ý hai việc gì?', 'What two precautions matter before and after using lemon juice on a stained shirt?'),
            back: q('Thử trước ở góc khuất vì chanh có thể phai màu, xả thật sạch và không sấy nóng khi vết chưa hết.', 'Test a hidden corner first since lemon can fade dye, rinse well, and avoid hot drying before it lifts.') },
          { id: 'c8vg-r5', front: q('Vì sao không bao giờ được trộn nước chanh hay giấm với thuốc tẩy?', 'Why must you never mix lemon juice or vinegar with household bleach?'),
            back: q('Acid gặp thuốc tẩy sinh ra khí độc rất nguy hiểm, không bao giờ trộn các chất tẩy với nhau.', 'Acid meeting bleach releases dangerous toxic gas; never mix household cleaners together.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
