/* Lesson: b8-clam-bed — Bãi nghêu Bến Tre: sao bắt được con nhỏ lại thả về? /
 * The Ben Tre clam beds: why put the small ones back?
 * Bài mở rộng phần Quần thể sinh vật (KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-nc-why: b8nc-c1 b8nc-p1 b8nc-p2 b8nc-p3 b8nc-a1
 * - b8-nc-act: b8nc-c2 b8nc-p4 b8nc-p5 b8nc-p6 b8nc-a2 b8nc-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Báo cáo đánh giá nghề nghêu Bến Tre cho Hội đồng Quản lý Biển MSC (2009), https://cert.msc.org/ [trích]:
 *   nghêu dài hơn 30 mm có thể sinh sản, cỡ ấy thường đạt trong năm thứ hai; mùa sinh sản chính tháng 3–7;
 *   mắt lưới 30 mm từ năm 1998; để lại khoảng 20% nghêu lớn; cấm máy; san thưa nhiều lần để nghêu có chỗ lớn.
 * - MSC, https://www.msc.org/what-we-are-doing/fishers-stories/ben-tre-clam-fishery-vietnam-2026 [trích]:
 *   chỉ bắt con đủ cỡ, con nhỏ để lại cho lớn; chừa khoảng 20% làm nghêu bố mẹ.
 * - MSC, https://ben-tre-clam-vietnam-stories.msc.org/ [trích]:
 *   mỗi thành viên có phiếu ghi số nghêu được bắt.
 * - Marine Stewardship Council, https://www.youtube.com/watch?v=tymOsSjNlBQ [xem]:
 *   trước kia bắt lung tung, có ghe cào và máy thổi làm cạn nghêu bố mẹ; nay bắt tay có chừa lại; nghêu lọc nước; chim về nhiều.
 * - Rye & Gin Living, https://www.youtube.com/watch?v=k6YSaK_o-3A [xem]:
 *   ở California, mỗi người chỉ được bắt 10 con nghêu Pismo, con chưa đủ 4,5 inch phải vùi lại xuống cát (loài khác nghêu Bến Tre).
 *
 * Quy ước số liệu: mọi số trong câu hỏi (trừ cỡ sinh sản ~3 cm, mắt lưới 3 cm và chừa ~20% có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình);
 * chuyện thả dày làm từng con chậm lớn (p3) suy từ việc hợp tác xã phải san thưa, chưa có số đo riêng; bảng p6 là giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', SAND = '#fde68a', WATER = '#bae6fd', SHELL = '#fef3c7',
    RIDGE = '#92400e', LARVA = '#2563eb';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (tấn|kg|ha|m²|cm|mm|%|con|giờ|tháng|năm|vỏ|câu|ô)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (tonnes?|kg|ha|m²|cm|mm|%|clams?|hours?|h|months?|years?|shells?|sentences?|boxes?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + '/>';
  }
  function clam(cx, cy, sc) {
    var w = Math.round(16 * sc), h = Math.round(12 * sc);
    return '<path d="M' + cx + ',' + (cy - h) + ' Q' + (cx + w) + ',' + (cy - 2) + ' ' + (cx + Math.round(w * 0.7)) + ',' + (cy + h) +
      ' Q' + cx + ',' + (cy + Math.round(h * 1.25)) + ' ' + (cx - Math.round(w * 0.7)) + ',' + (cy + h) +
      ' Q' + (cx - w) + ',' + (cy - 2) + ' ' + cx + ',' + (cy - h) + ' Z" fill="' + SHELL + '" stroke="' + RIDGE + '" stroke-width="1.6"/>' +
      path('M' + (cx - Math.round(w * 0.45)) + ',' + (cy + 2) + ' Q' + cx + ',' + (cy + Math.round(h * 0.7)) + ' ' + (cx + Math.round(w * 0.45)) + ',' + (cy + 2), RIDGE, 1.2);
  }
  function sieve(x, y, w, h) {
    var s = rect(x, y, w, h, '#ffffff', RIDGE, 2.4, 6);
    for (var gx = x + 16; gx < x + w; gx += 16) s += path('M' + gx + ',' + y + ' V' + (y + h), SLATE, 1.1);
    for (var gy = y + 14; gy < y + h; gy += 14) s += path('M' + x + ',' + gy + ' H' + (x + w), SLATE, 1.1);
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    rect(24, 96, 352, 34, SAND, '#ca8a04', 1.4, 6) +
    sieve(124, 24, 152, 42) +
    clam(166, 38, 1.15) + clam(228, 38, 1.15) +
    clam(180, 96, 0.55) + clam(222, 102, 0.55) +
    S.arrow(180, 68, 180, 86, BLUE, 2.4) + S.arrow(222, 68, 222, 90, BLUE, 2.4) +
    lab(200, 158, 'sao sàng thả nghêu nhỏ lại?', 'why drop small clams back?', RED, 22) +
    same(200, 204, '?', RED, 26),
    228
  );

  var figBuried = card(
    rect(34, 24, 332, 44, WATER, '#38bdf8', 1.3, 8) +
    rect(34, 68, 332, 54, SAND, '#ca8a04', 1.4, 8) +
    clam(140, 96, 1.1) + path('M136,84 V64 M144,84 V64', RIDGE, 2) +
    clam(260, 96, 1.1) + path('M256,84 V64 M264,84 V64', RIDGE, 2) +
    dot(110, 48, 3, LARVA) + dot(180, 40, 3, LARVA) + dot(240, 50, 3, LARVA) +
    lab(200, 156, 'nghêu vùi cát, lọc nước ăn', 'clams buried, filter food', INK, 22),
    196
  );

  var figPop = card(
    rect(34, 26, 332, 92, SAND, '#ca8a04', 1.4, 10) +
    clam(92, 74, 0.6) + clam(126, 80, 0.6) +
    clam(196, 72, 1.05) + clam(242, 76, 1.05) +
    clam(314, 72, 1.35) +
    lab(200, 156, 'quần thể có nhiều nhóm tuổi', 'population has age groups', BLUE, 22),
    196
  );

  var figCoop = card(
    sieve(48, 24, 116, 64) + clam(106, 46, 1.1) +
    rect(220, 22, 140, 68, '#ffffff', BLUE, 1.8, 8) +
    lab(290, 50, 'Phiếu bắt', 'Quota slip', BLUE, 22) +
    lab(200, 134, 'hợp tác xã định lưới, phiếu', 'co-op sets mesh and tickets', INK, 22),
    176
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo bãi nghêu Bến Tre', 'Measured Ben Tre clam rules', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, 'Đẻ ~3 cm; mắt lưới 3 cm', 'Breeds ~3 cm; 3 cm mesh', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', RED, 1.8, 10) +
    lab(200, 154, 'Chừa ~20% trên bãi', 'Leave about 20% on the bed', RED, 22),
    208
  );

  var figSummary = card(
    rect(44, 24, 312, 82, SAND, '#ca8a04', 1.4, 8) +
    clam(116, 66, 0.65) + clam(200, 64, 1.1) + clam(284, 64, 1.3) +
    path('M200,118 V226', '#cbd5e1', 2) +
    lab(100, 144, 'đủ nhóm tuổi', 'all age groups', INK, 22) +
    lab(300, 144, 'lưới cỡ 3 cm', '3 cm mesh', BLUE, 22) +
    lab(100, 196, 'chừa lại ~20%', 'leave ~20%', GREEN, 22) +
    lab(300, 196, 'có người lớn', 'with adults', RED, 22),
    240
  );

  var figC1 = card(
    rect(18, 24, 168, 92, SAND, '#ca8a04', 1.5, 8) +
    clam(102, 72, 0.55) +
    rect(214, 24, 168, 92, SAND, '#ca8a04', 1.5, 8) +
    clam(256, 72, 0.65) + clam(300, 68, 1.1) + clam(346, 72, 1.1) +
    lab(102, 146, 'trái: bắt hết', 'left: took all', RED, 22) +
    lab(298, 146, 'phải: có chừa', 'right: spared', BLUE, 22) +
    lab(200, 198, 'sao bãi trái gần trống?', 'why left nearly empty?', RED, 22),
    236
  );

  var figC2 = card(
    rect(44, 26, 312, 86, SAND, '#ca8a04', 1.5, 8) +
    sieve(144, 40, 112, 54) +
    lab(200, 146, 'muốn năm nào cũng có nghêu', 'want clams every year', INK, 22) +
    lab(200, 196, 'chọn cách khai thác nào?', 'which harvest rule fits?', RED, 22),
    234
  );

  var figP1 = card(
    rect(24, 22, 352, 108, '#ffffff', LINE, 1.6, 8) +
    rect(52, 92, 62, 26, '#38bdf8', BLUE, 1.4, 4) +
    rect(168, 66, 62, 52, '#60a5fa', BLUE, 1.4, 4) +
    rect(284, 34, 62, 84, '#94a3b8', LINE, 1.4, 4) +
    lab(83, 148, '8 non', '8 young', BLUE, 22) +
    lab(199, 148, '32 lớn', '32 mid', INK, 22) +
    lab(315, 148, '60 già', '60 old', SLATE, 22) +
    lab(200, 200, 'vài năm tới bãi ra sao?', 'how does bed change?', RED, 22),
    238
  );

  var figP2 = card(
    rect(12, 18, 376, 126, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Nghêu mẹ đẻ nhiều trứng,', 'One clam lays huge eggs,', INK, 22) +
    lab(200, 102, 'chừa vài con là đủ hết!', 'leave a few, take all!', INK, 22) +
    lab(200, 184, 'Bạn Tâm nhầm ở đâu?', 'Where is Tam wrong?', RED, 22),
    224
  );

  var figP3 = card(
    rect(28, 26, 344, 92, SAND, '#ca8a04', 1.5, 8) +
    clam(72, 56, 0.7) + clam(108, 56, 0.7) + clam(144, 56, 0.7) + clam(180, 56, 0.7) +
    clam(216, 56, 0.7) + clam(252, 56, 0.7) + clam(288, 56, 0.7) + clam(324, 56, 0.7) +
    clam(90, 90, 0.7) + clam(126, 90, 0.7) + clam(162, 90, 0.7) + clam(198, 90, 0.7) +
    clam(234, 90, 0.7) + clam(270, 90, 0.7) + clam(306, 90, 0.7) +
    lab(200, 150, 'thả rất dày, thức ăn cũ', 'very dense, same food', RED, 22) +
    lab(200, 200, 'về sau từng con ra sao?', 'each clam a year later?', RED, 22),
    238
  );

  var figP4 = card(
    rect(10, 16, 380, 146, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 54, '100 con/m² · 50 con = 1 kg', '100/m² · 50 clams = 1 kg', INK, 22) +
    lab(200, 110, 'Bãi 1 ha · chừa lại 20%', '1 ha bed · leave 20%', BLUE, 22) +
    lab(200, 194, 'Bắt nhiều nhất mấy tấn?', 'Max harvest (tonnes)?', RED, 22),
    236
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356], s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 68, 54, 62, '#dbeafe', BLUE, 2.4, 10) + same(cx, 108, String(i + 1), BLUE, 26);
      if (i < 4) s += S.arrow(cx + 30, 99, xs[i + 1] - 30, 99, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '3', '45'],
      ['B', '11', '90'],
      ['C', '5', '80'],
      ['D', '9', '60']
    ];
    var s = lab(56, 28, 'Bãi', 'Bed', SLATE, 22) +
      lab(176, 28, 'Phơi (giờ)', 'Dry (h)', SLATE, 22) +
      lab(314, 28, 'Cát (%)', 'Sand (%)', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-bed="' + r[0] + '" data-dry="' + r[1] + '" data-sand="' + r[2] + '"') +
        same(56, y0 + 24, r[0], INK, 22) +
        same(176, y0 + 24, r[1], INK, 22) +
        same(314, y0 + 24, r[2], INK, 22);
    });
    return card(s + lab(200, 352, '≤ 6 giờ và ≥ 70% cát: ?', '≤ 6 h & ≥ 70% sand: ?', RED, 22), 392);
  })();

  var figA1 = card(
    rect(14, 24, 172, 92, '#ffffff', LINE, 1.6, 8) +
    rect(214, 24, 172, 92, '#ffffff', LINE, 1.6, 8) +
    lab(100, 68, 'trái: mới', 'left: new net', RED, 22) +
    lab(300, 68, 'phải: cũ', 'right: old net', BLUE, 22) +
    lab(200, 148, 'bãi trái thưa hẳn con nhỏ', 'left bed lacks small clams', INK, 22) +
    lab(200, 198, 'nghi gì và kiểm thế nào?', 'suspect and test how?', RED, 22),
    236
  );

  var figA2 = card(
    rect(24, 24, 156, 106, SAND, '#ca8a04', 1.8, 8) +
    clam(72, 76, 0.7) + clam(132, 76, 0.7) +
    rect(220, 24, 156, 106, SAND, '#ca8a04', 1.8, 8) +
    clam(250, 60, 0.7) + clam(298, 60, 0.7) + clam(346, 60, 0.7) +
    clam(274, 96, 0.7) + clam(322, 96, 0.7) +
    lab(200, 182, 'bày thử công bằng sao?', 'fair test how?', RED, 22),
    224
  );

  var figA3 = card(
    rect(20, 18, 360, 132, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Nghêu nhỏ luộc cũng ngọt,', 'Small clams taste sweet,', INK, 22) +
    lab(200, 104, 'lấy luôn, thả chi uổng!', 'keep them, why drop back!', INK, 22) +
    lab(200, 186, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altBuried = q('Mặt cắt bãi cát vàng dưới lớp nước xanh, hai con nghêu vùi trong cát thò cặp ống nhỏ lọc hạt thức ăn xanh.', 'Cross-section of yellow sand under blue water with buried clams extending tiny siphons to filter food.');
  var altPop = q('Bãi cát có đủ nghêu non nhỏ, nghêu đang lớn và nghêu già lớn hơn rõ rệt.', 'Sand bed holding small young clams, medium adults, and larger old clams.');
  var altCoop = q('Lưới sàng khung nâu ô xám bên trái và tấm phiếu ghi số lượng bắt của hợp tác xã bên phải.', 'Brown-framed gray sieve on the left and a co-op harvest slip on the right.');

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
    id: 'b8-clam-bed',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Quần thể sinh vật: vì sao người cào nghêu Bến Tre lại sàng thả nghêu nhỏ về cát?',
      'Extension on Populations: why do Ben Tre clam harvesters drop small clams back on the sand?'
    ),
    terms: [
      q('quần thể', 'population'),
      q('kích thước quần thể', 'population size'),
      q('mật độ', 'density'),
      q('nhóm tuổi', 'age group'),
      q('sinh sản', 'reproduction'),
      q('hệ sinh thái', 'ecosystem'),
      q('thức ăn', 'food')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Marine Stewardship Council', verified: '2026-12-31', title: q('Nghề nghêu Bến Tre: bắt mà vẫn còn', 'The Ben Tre clam fishery (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=tymOsSjNlBQ' },
      { kind: 'video', lang: 'en', source: 'Rye & Gin Living', verified: '2026-12-31', title: q('Đi đào nghêu ở California: con nhỏ phải vùi lại (tiếng Anh)', 'Digging Pismo clams: small ones go back in the sand'), url: 'https://www.youtube.com/watch?v=k6YSaK_o-3A' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Nước ròng, bãi Thạnh Phú lộ ra mênh mông. Con theo dì Ba ra coi cào nghêu. Dì cào một đường, hất vô lưới rồi lắc lắc, nghêu con rớt lộp độp xuống cát lại. Con tiếc hùi hụi: "Sao dì bỏ nhiều vậy?". Dì cười: "Bỏ đâu mà bỏ, gửi lại đó con".',
          'At low tide, the vast Thanh Phu sand flats emerge. You watch Aunt Ba rake clams into a sieve and shake it—small clams tumble back onto the sand. You sigh: "Why throw so many away?" She smiles: "Not throwing away—saving them for later."'
        ),
        prompt: q(
          'Vì sao dì Ba lại lắc lưới cho những con nghêu nhỏ rớt trở lại xuống bãi cát?',
          'Why does Aunt Ba shake the sieve so small clams drop back onto the sand?'
        ),
        figure: {
          svg: figHook,
          alt: q('Lưới sàng giữ nghêu lớn bên trên và thả nghêu nhỏ rơi xuống bãi cát kèm dấu hỏi.', 'Sieve keeping large clams above while small ones drop back to the sand with a question mark.')
        },
        options: [
          { text: q('Nghêu nhỏ chưa nhả hết cát trong ruột, thả xuống vài bữa cho nó nhả rồi bắt lại ăn mới ngon', 'Small clams still hold sand inside; put back for a few days they spit it out and then taste better') },
          { text: q('Nghêu nhỏ còn đang lớn; gửi lại xuống bãi thì những mùa sau mới còn nghêu mà bắt', 'Small clams are still growing; left on the bed, they keep later seasons supplied with clams') },
          { text: q('Nghêu nhỏ nhẹ quá, cân lên bán chẳng được bao nhiêu nên dì bỏ bớt cho đỡ nặng tay xách', 'Small clams weigh so little that they earn almost nothing, so she drops them to carry less') }
        ],
        answer: 1,
        reveal: q('Nghêu nhỏ còn đang lớn, nên dì cho nó rớt lại xuống cát, để dành cho những mùa sau. Nếu bắt luôn con nhỏ thì vài năm sau bãi ra sao, lát nữa con tự tìm.', 'Small clams are still growing, so Aunt Ba lets them fall back and saves them for later seasons. What happens to a bed when small ones are taken too is for you to find out soon.')
      },

      explore: {
        intro: q(
          'Bãi mẫu giả sử: 100 con/m², lưới đúng cỡ, chừa 20% con lớn. Mọi ca trò 1 đều giả sử. Đoán trước rồi xem.',
          'Supposed baseline bed: 100 clams/m², standard mesh, 20% adults left. Game 1 cases are supposed. Guess first.'
        ),
        widget: 'b8-clam-bed/lab',
        tasks: [
          { id: 'b8nc-t1', auto: true, text: q('Mở Ba năm sau nghêu đông hơn hay thưa hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or fewer clams in three years? Get 4 cases right on the first guess.') },
          { id: 'b8nc-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8nc-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong sáu ca vừa đoán, những ca làm đổi số nghêu có chung điều gì?', 'Answer for yourself, then tick: in the six cases, what do the ones that changed the clam count have in common?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cuộc sống của quần thể nghêu trên bãi cát', 'Life of a clam population on the sand flats'),
            items: [
              { svg: figBuried, alt: altBuried,
                text: q('Nghêu sống vùi trong cát ở những bãi ven biển có nước lên xuống mỗi ngày.', 'Clams live buried in sand on coastal flats where tides rise and fall daily.') },
              { svg: figBuried, alt: altBuried,
                text: q('Nó hút nước biển vào, giữ lại các hạt **thức ăn** nhỏ rồi phun nước ra.', 'They draw in seawater, keep the tiny **food** particles, and push the water out again.') },
              { svg: figPop, alt: altPop,
                text: q('Những con nghêu cùng loài sống chung trên một bãi hợp thành một **quần thể**.', 'Clams of the same species living together on one tidal flat form a **population**.') },
              { svg: figPop, alt: altPop,
                text: q('Một quần thể gồm ba **nhóm tuổi**: con non, con đang tuổi **sinh sản** và con già.', 'A population holds three **age groups**: young, **reproducing** adults, and older clams.') },
              { svg: figCoop, alt: altCoop,
                text: q('Người Bến Tre lập hợp tác xã, chia phiếu cho từng nhà, định ngày bắt và cỡ lưới.', 'Ben Tre harvesters form co-ops, issue tickets per household, and set harvest days and mesh.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nghêu nhiều vô số, bắt bao nhiêu cũng còn? Không: từng có thời bắt lung tung làm bãi gần như cạn.', 'Clams are endless no matter how many you take? No: unchecked harvesting once nearly emptied the beds.') },
          {
            type: 'check',
            question: mc('b8nc-c1', 'explain',
              q('Giả sử hai bãi cùng bắt 10 tấn năm đầu; bãi trái bắt cả con dưới 3 cm, bãi phải chỉ bắt con lớn có chừa; 3 năm sau bãi trái gần trống. Vì sao?',
                'Suppose two equal beds yield 10 tonnes in year one; left takes clams under 3 cm too, while right takes adults and spares some; 3 years later left is nearly empty. Why?'),
              [
                [q('Bãi trái bị cào nhiều nên cát tơi ra, sóng cuốn đi dần, nghêu không còn chỗ vùi mình', 'The left bed was raked more, so loose sand washed away and clams had nowhere to dig in'),
                  q('Đề nói hai bãi bắt bao nhiêu tấn trong năm đầu? Vậy khác nhau ở số lần cào hay ở thứ được giữ lại?', 'How many tonnes did each bed give in year one? So is the difference the raking, or what was kept?')],
                [q('Con nhỏ bị bắt trước khi kịp sinh sản nên bãi trái thiếu lứa nghêu mới bù vào', 'Small clams were taken before breeding, leaving the left bed short of new young'),
                  q('Lấy luôn con dưới 3 cm trước khi kịp sinh sản khiến bãi trái không có lứa mới thay thế.', 'Taking clams under 3 cm before they breed starves the left bed of new generations.'), true],
                [q('Nghêu ở bãi trái bị động nhiều nên bò dần sang bãi phải yên hơn để sống', 'Clams on the left were disturbed, so they slowly crept to the calmer right bed'),
                  q('Nếu nghêu dồn hết qua bãi phải thì bên đó phải đông vọt lên. Đề có nói vậy không?', 'If they all moved, the right bed would be packed. Does the question say so?')],
                [q('Bãi trái bị một đợt bệnh làm chết nghêu, bãi phải may mắn nên không dính', 'A disease hit the left bed and killed the clams, while the right bed was lucky'),
                  q('Có thể có bệnh thật, nhưng đề đã cho sẵn một chỗ khác nhau giữa hai bãi. Chỗ nào?', 'Disease is possible, but the question already gives one difference between the beds. Which?')]
              ],
              q('Nghêu phải dài khoảng 3 cm mới bắt đầu sinh sản. Bãi trái bắt cả con nhỏ chưa kịp sinh sản nên không có lứa mới bù vào, khiến kích thước quần thể tụt mạnh sau 3 năm.',
                'Clams reach breeding size around 3 cm. Taking smaller clams before they can reproduce cuts off new generations, shrinking the population sharply within 3 years.'),
              { svg: figC1, alt: q('Bãi trái bắt hết nên thưa hẳn, bãi phải có chừa còn đông, hỏi vì sao 3 năm sau bãi trái gần trống.', 'Left bed nearly empty after taking all, right still rich, asking why left is nearly empty after 3 years.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật ở bãi nghêu Bến Tre', 'Measured facts from the Ben Tre clam beds'),
            items: [
              { svg: figRealNum, alt: q('Nghêu dài khoảng 3 cm mới bắt đầu sinh sản, thường sang năm thứ hai.', 'Clams start breeding around 3 cm long, usually in their second year.'),
                text: q('Nghêu dài khoảng 3 cm mới bắt đầu sinh sản, thường phải sang năm thứ hai.', 'Clams reach breeding size around 3 cm, usually during their second year.') },
              { svg: figRealNum, alt: q('Mắt lưới quy định khoảng 3 cm và người bắt để lại chừng 20% số nghêu trên bãi.', 'Mesh size is set around 3 cm and harvesters leave roughly 20% of clams behind.'),
                text: q('Ở Bến Tre mắt lưới quy định khoảng 3 cm; bắt xong người ta để lại chừng 20%.', 'Ben Tre sets mesh around 3 cm and leaves roughly 20% of clams after harvesting.') },
              { svg: figCoop, alt: altCoop,
                text: q('Bãi nghêu là một phần của **hệ sinh thái** ven biển cùng nước, cát và chim.', 'The clam bed belongs to a coastal **ecosystem** shared with water, sand, and birds.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Con nhỏ thả lại là bỏ phí? Không: chúng cần thêm thời gian mới lớn tới cỡ thu hoạch.', 'Dropping small clams back is wasteful? No: they need more time to reach harvest size.') },
          {
            type: 'check',
            question: mc('b8nc-c2', 'real-world',
              q('Giả sử tổ của dì Ba muốn năm nào cũng có nghêu bắt đều đặn. Chọn cách nào hợp nhất?',
                'Suppose Aunt Ba’s team wants steady clam harvests every year. Which plan works best?'),
              [
                [q('Dùng lưới đúng cỡ và để lại một phần nghêu lớn trên bãi sau mỗi đợt bắt', 'Use standard-size mesh and leave a share of adult clams after each harvest'),
                  q('Lưới đúng cỡ thả lại con nhỏ lớn tiếp và chừa một phần nghêu lớn giúp quần thể luôn có lứa mới.', 'Standard mesh spares young clams while leaving some adults keeps new generations coming.'), true],
                [q('Bắt hết con lớn trên bãi trong mùa này, chỉ để lại những con nhỏ cho năm sau', 'Take every large clam this season and leave only the small ones for next year'),
                  q('Mùa sinh sản tới thì những con để lại đã đủ cỡ chưa?', 'When the breeding season comes, will the ones left be big enough?')],
                [q('Nghỉ bắt một năm cho bãi đông lên, rồi năm sau bắt hết một lượt để bù lại', 'Rest for a year so the bed fills up, then take everything the next year to make up for it'),
                  q('Bắt sạch toàn bộ trong năm sau sẽ để lại bãi trống trơn — những năm kế tiếp bắt gì?', 'Clearing the whole bed next year leaves nothing behind—what will grow in the years after?')],
                [q('Năm nào cũng mua giống nơi khác về thả, cuối mùa bắt hết rồi năm sau mua tiếp', 'Buy young clams from elsewhere each year, take them all at the end and buy again'),
                  q('Năm nào nơi bán hết giống thì bãi mình còn lại gì?', 'What would be left on this bed in a year when nobody has young clams to sell?')]
              ],
              q('Dùng lưới đúng cỡ để con nhỏ lọt lại xuống cát và chừa lại một phần nghêu lớn làm bố mẹ giúp quần thể tự sinh sản, năm nào cũng có nghêu thu hoạch bền vững.',
                'Using standard mesh so small clams return to the sand and sparing a share of adults as breeders lets the population renew itself every year.'),
              { svg: figC2, alt: q('Bãi cát với lưới sàng, hỏi chọn cách khai thác nào để năm nào cũng có nghêu bắt.', 'Sand bed with sieve, asking which harvesting rule keeps clams available every year.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không ra bãi một mình; nước lớn lên rất nhanh, đi cùng người lớn rành giờ nước và vào bờ sớm; không vào khu có người giữ.', 'Never visit tidal flats alone; tides rise fast, go with tide-wise adults and return early; stay out of guarded beds.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: quần thể nghêu, lưới cỡ 3 cm, chừa lại 20%, đi cùng người lớn.', 'Summary of four points: clam group, 3 cm mesh, leave 20%, go with adults.') },
        keyPoints: [
          { svg: figBuried, alt: altBuried, text: q('Nghêu sống vùi cát bãi triều, hút nước lọc thức ăn.', 'Clams live buried in tidal sand and filter food from water.') },
          { svg: figPop, alt: altPop, text: q('Quần thể nghêu có con non, con sinh sản và con già.', 'A clam population holds young, breeding adults, and older clams.') },
          { svg: figRealNum, alt: q('Nghêu dài ~3 cm mới sinh sản; mắt lưới 3 cm và chừa ~20%.', 'Clams breed near 3 cm; 3 cm mesh and leaving ~20%.'),
            text: q('Dùng lưới cỡ 3 cm và chừa ~20% để bãi còn lâu dài.', 'Use 3 cm mesh and leave ~20% so beds last.') },
          { svg: figCoop, alt: altCoop, text: q('Đi cùng người lớn rành giờ nước, vào bờ sớm trước triều lên.', 'Go with tide-wise adults and return before the tide rises.') }
        ],
        links: [
          { lesson: 'b8-populations-communities', note: q('Nối Quần thể và quần xã: kích thước, mật độ và nhóm tuổi quyết định tương lai quần thể.', 'Links to Populations and communities: size, density, and age groups shape a population’s future.') },
          { lesson: 'b8-ecosystem', note: q('Nối Hệ sinh thái: nghêu lọc nước, gắn kết với cát, nước biển và chim di cư.', 'Links to Ecosystem: clams filter water and connect with sand, tides, and shorebirds.') }
        ]
      },

      practice: {
        questions: [
          mc('b8nc-p1', 'connect',
            q('Nối Quần thể: giả sử đếm một bãi thấy trong 100 con có 8 con non, 32 con tuổi sinh sản, 60 con già. Vài năm tới số nghêu bãi này dễ thay đổi ra sao?',
              'Link to Populations: suppose 100 sampled clams include 8 young, 32 breeders, and 60 old. How will clam numbers likely shift over the next few years?'),
            [
              [q('Tăng nhanh, vì con già to nhất nên mỗi con sẽ cho nhiều nghêu con nhất trong bãi', 'Rise fast, as the old clams are the largest and each will give the most young'),
                q('Đề xếp 60 con ấy vào nhóm nào: đang tuổi sinh sản hay đã qua?', 'Which group are those 60 in: breeding age, or past it?')],
              [q('Giữ nguyên quanh 100 con, vì con nào chết đi thì sẽ có một con non lớn lên thế chỗ', 'Stay around 100, because each clam that dies is replaced by a young one growing up'),
                q('Có mấy con non để thế chỗ, và có mấy con già?', 'How many young are there to take over, and how many old ones?')],
              [q('Giảm dần vì nhóm con non quá ít, không đủ bù lại lượng lớn con già sắp chết đi', 'Drop over time because too few young clams exist to replace the many aging ones'),
                q('Chỉ có 8 con non so với 60 con già là dạng tháp tuổi suy giảm nên kích thước quần thể dễ tụt dần.', 'Only 8 young clams versus 60 old clams signals a shrinking population size.'), true],
              [q('Không đoán được gì, vì số nghêu chỉ tuỳ vào nước và sóng chứ không tuỳ vào nhóm tuổi trong bãi', 'Nothing can be guessed, as numbers depend only on water and waves, not on the age groups'),
                q('Giả sử nước và sóng vẫn như mọi năm. Khi ấy ba con số trong đề cho con biết điều gì?', 'Suppose water and waves stay as usual. What do the three numbers then tell you?')]
            ],
            q('Số nghêu bãi này dễ giảm dần. Trong 100 con có tới 60 con già sắp kết thúc vòng đời trong khi chỉ có 8 con non, quá ít để thay thế cho lứa kế tiếp.',
              'Clam numbers will likely decline. With 60 old clams nearing the end of life and only 8 young clams, there are far too few recruits to replace them.'),
            { svg: figP1, alt: q('Biểu đồ ba cột giả sử: 8 con non, 32 con sinh sản, 60 con già, hỏi vài năm tới bãi ra sao.', 'Bar chart of 8 young, 32 breeders, 60 old clams, asking how the bed changes in coming years.') }),
          mc('b8nc-p2', 'find-error',
            q('Bạn Tâm nói: "Một con nghêu mẹ đẻ rất nhiều trứng, vậy chừa lại vài con là đủ, còn bao nhiêu cứ bắt hết!". Vì sao bạn Tâm nhầm?',
              'Tam says: "One mother clam lays tons of eggs, so leaving just a few is plenty—harvest all the rest!" Why is Tam wrong?'),
            [
              [q('Nghêu chỉ nhả trứng một lần trong đời nên vài con thì chỉ có thêm đúng một lứa', 'Clams release eggs only once in life, so a few clams give just one more batch'),
                q('Cho dù nhả trứng nhiều lần, có chắc trứng nào cũng lớn thành nghêu không?', 'Even with many batches, is every egg sure to become a grown clam?')],
              [q('Trứng nghêu mẹ nào thì nở ngay cạnh mẹ nấy nên chỉ đông được ở một góc bãi', 'Eggs hatch right beside each mother, so only one corner of the bed would fill up'),
                q('Trứng và ấu trùng nằm yên một chỗ hay theo nước mà đi?', 'Do eggs and larvae stay put, or go with the water?')],
              [q('Bạn Tâm tính đúng số trứng, chỉ quên là nghêu con lớn chậm nên phải chờ thêm vài năm', 'Tam counted the eggs right, but forgot that young clams grow slowly and need more years'),
                q('Chờ thêm vài năm thì liệu có đủ nghêu không? Trên đường từ trứng tới con lớn có chuyện gì xảy ra?', 'Would waiting give enough clams? What happens on the way from egg to grown clam?')],
              [q('Phần lớn trứng và ấu trùng bị ăn thịt hoặc trôi mất nên vài con bố mẹ không đủ bù', 'Most drifting eggs and larvae die or get eaten, so a few adults cannot restock the bed'),
                q('Tỉ lệ sống từ trứng tới nghêu lớn rất thấp, cộng thêm trứng và tinh trùng cần gặp nhau trong nước nên phải chừa đủ đông.', 'Survival from egg to adult is tiny and eggs must meet sperm in open water, so many adults are needed.'), true]
            ],
            q('Dù nghêu đẻ nhiều trứng, phần lớn trứng và ấu trùng trôi theo nước bị cá tôm ăn mất hoặc không bám được vào cát. Nếu chỉ chừa vài con bố mẹ, lứa mới sống sót sẽ quá ít để hồi lại bãi.',
              'Although clams release many eggs, most drifting eggs and larvae are eaten or fail to settle. Leaving only a few adults leaves too few survivors to restock the bed.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Tâm nói chừa vài con nghêu mẹ là đủ, hỏi bạn Tâm nhầm ở đâu.', 'Frame quoting Tam saying leaving a few mother clams is enough, asking where Tam is wrong.') }),
          mc('b8nc-p3', 'what-if',
            q('Giả sử thả giống dày gấp ba lần mức hay thả trên cùng một bãi, nước mang tới lượng thức ăn như cũ. Sau một năm từng con nghêu ra sao và vì sao?',
              'Suppose seed clams are stocked at triple normal density on the same bed with the same tidal food. How does each clam fare after a year, and why?'),
            [
              [q('Từng con lớn nhanh hơn vì đông nghêu cùng hút nước thì kéo được nhiều thức ăn về bãi', 'Each grows faster, since many clams pumping water together draw more food to the bed'),
                q('Đề nói nước mang tới bao nhiêu thức ăn? Giờ có mấy phần nghêu cùng chia nhau?', 'How much food does the water bring? And how many shares must it now be split into?')],
              [q('Từng con chậm lớn, nhỏ còi hơn vì mật độ quá cao phải chia nhau cùng lượng thức ăn', 'Each clam grows slower and stays smaller because high density splits the same food'),
                q('Mật độ quá dày khiến các con cạnh tranh thức ăn và chỗ ở nên từng con lớn chậm hơn hẳn.', 'Crowding forces clams to compete for the same limited food and space, slowing growth.'), true],
              [q('Từng con vẫn lớn như thường, vì nghêu chỉ hút nước biển mà nước biển thì có hết bao giờ', 'Each grows as usual, since clams only take in seawater and seawater never runs out'),
                q('Nghêu lớn lên nhờ nước hay nhờ những hạt nhỏ nằm trong nước?', 'Do clams grow on the water itself or on the tiny bits in it?')],
              [q('Từng con lớn như thường, chỉ có vài con ở rìa bãi bị thiếu ăn vì xa dòng nước', 'Each grows as usual, and only a few at the edge go hungry as they sit far from the current'),
                q('Đông gấp ba thì chỉ vài con bị thiếu, hay cả bãi cùng phải chia?', 'With three times as many, do only a few go short or must the whole bed share?')]
            ],
            q('Sau 1 năm, từng con nghêu sẽ nhỏ và chậm lớn hơn. Mật độ tăng gấp 3 trong khi lượng thức ăn nước biển mang tới như cũ làm mỗi con nhận được ít thức ăn và ít chỗ sống hơn.',
              'After 1 year, individual clams will be smaller and slower-growing. Tripling density with unchanged tidal food leaves less food and space for every clam.'),
            { svg: figP3, alt: q('Bãi cát có nghêu xếp ken dày gấp 3 với lượng thức ăn như cũ, hỏi sau 1 năm từng con ra sao.', 'Sand bed packed with 3x clam density and unchanged food, asking how each clam fares after 1 year.') }),
          {
            id: 'b8nc-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử đếm thấy trung bình 100 con nghêu lớn trên mỗi m², cứ 50 con nặng 1 kg; bãi rộng 1 ha (10 000 m²); tổ phải để lại 20%. Được bắt nhiều nhất mấy tấn?',
              'Suppose a 1 ha (10 000 m²) bed averages 100 adult clams per m², with 50 clams weighing 1 kg, and the team must leave 20%. What is the maximum harvest in tonnes?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 100 con/m², 50 con bằng 1 kg, bãi 1 ha, chừa lại 20%, hỏi bắt nhiều nhất mấy tấn.', 'Box showing 100 clams/m², 50 per kg, 1 ha bed, leave 20%, asking max tonnes harvested.') },
            answer: 16, tolerance: 0, unit: q('tấn', 'tonnes'),
            commonErrors: [
              { value: 20, feedback: q('Con tính đúng tổng 20 tấn trên cả bãi rồi; đề nói tổ phải để lại 20% nhé?', 'You found 20 tonnes total on the bed; remember the team must leave 20% behind?') },
              { value: 4, feedback: q('4 tấn là phần 20% để lại trên bãi; đề hỏi phần nhiều nhất được phép bắt nhé?', '4 tonnes is the 20% left behind; remember the question asks for the maximum harvested?') },
              { value: 16000, feedback: q('Con tính ra 16 000 kg rồi; đề hỏi đổi sang tấn (1 tấn bằng mấy kg)?', 'You found 16 000 kg; how many kilograms make 1 tonne?') }
            ],
            wrongFeedback: q('Kiểm lại từng bước: mỗi m² nặng mấy kg, cả bãi 10 000 m² nặng mấy tấn, rồi giữ lại 20% thì được bắt mấy phần trăm nhé?', 'Recheck step by step: kg per m², total tonnes on 10 000 m², then after leaving 20% what percentage is harvested?'),
            hint: q('100 con chia 50 con ra mấy kg mỗi m²? Nhân 10 000 m² ra mấy tấn? Lấy 80% của số tấn đó là mấy?', 'What is 100 divided by 50 in kg per m²? Times 10 000 m² in tonnes? What is 80% of those tonnes?'),
            explain: q('Mỗi m² có 100 : 50 = 2 kg nghêu lớn. Cả bãi 10 000 m² có 2 × 10 000 = 20 000 kg = 20 tấn. Để lại 20% nên được bắt nhiều nhất 20 × 80% = 16 tấn.',
              'Each m² holds 100 / 50 = 2 kg of adults. Across 10 000 m² that is 20 000 kg = 20 tonnes. Leaving 20% allows at most 20 × 80% = 16 tonnes.')
          },
          {
            id: 'b8nc-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng vòng đời của một lứa nghêu từ lúc thụ tinh tới lứa tiếp theo.',
              'Put the 5 stages of a clam generation from fertilization to the next generation in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Trứng gặp tinh trùng trong nước biển', 'Eggs meet sperm in the seawater') },
              { text: q('Ấu trùng nhỏ xíu trôi theo dòng nước', 'Tiny larvae drift along with currents') },
              { text: q('Nghêu con rơi xuống, vùi mình vào cát', 'Baby clams settle and burrow into sand') },
              { text: q('Nghêu lớn lên tới cỡ sinh sản', 'Clams grow until reaching breeding size') },
              { text: q('Nghêu lớn nhả trứng hoặc tinh trùng cho lứa sau', 'Adult clams release eggs or sperm for the next batch') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Trứng gặp tinh trùng -> ấu trùng trôi theo nước -> nghêu con rơi xuống vùi cát -> lớn tới cỡ sinh sản -> nhả trứng hoặc tinh trùng cho lứa sau.',
              'Eggs meet sperm -> larvae drift -> baby clams settle in sand -> grow to breeding size -> spawn the next generation.')
          },
          mc('b8nc-p6', 'real-world',
            q('Bảng bốn bãi định thả giống giả sử: tổ cần bãi phơi khô không quá 6 giờ mỗi ngày và đáy có ít nhất 70% là cát. Chọn bãi nào?',
              'Table of four supposed beds: the team needs at most 6 hours dry per day and at least 70% sand. Which bed fits?'),
            [
              [q('Bãi A, vì chỉ phơi khô 3 giờ mỗi ngày là ít bị nắng nhất bảng', 'Bed A, exposed only 3 hours daily, the shortest dry time'),
                q('Bãi A phơi 3 giờ nhưng phần cát chỉ có 45% có đạt ít nhất 70% cát không?', 'Bed A is dry 3 hours, yet does 45% sand meet the 70% minimum?')],
              [q('Bãi B, vì đáy có tới 90% là cát, cao nhất trong bốn bãi', 'Bed B, having 90% sand on the bottom, the highest in the table'),
                q('Bãi B có 90% cát nhưng phơi khô tới 11 giờ mỗi ngày có nằm trong mức không quá 6 giờ không?', 'Bed B has 90% sand, yet is 11 hours dry within the 6-hour limit?')],
              [q('Bãi C, phơi khô 5 giờ mỗi ngày và có 80% cát, đạt cả hai mức', 'Bed C: 5 hours dry daily and 80% sand, meeting both limits'),
                q('Bãi C đạt đồng thời hai điều kiện: phơi 5 giờ (≤ 6 giờ) và 80% cát (≥ 70%).', 'Bed C passes both rules: 5 hours dry (≤ 6 h) and 80% sand (≥ 70%).'), true],
              [q('Bãi D, phơi khô 9 giờ và có 60% cát, nằm ở khoảng giữa bảng', 'Bed D, 9 hours dry and 60% sand, sitting near the middle'),
                q('So 9 giờ với 6 giờ và 60% với 70% xem bãi D có đạt mức nào không?', 'Compare 9 h with 6 h and 60% with 70%—does Bed D pass either?')]
            ],
            q('Chỉ bãi C đạt cả hai điều kiện: phơi khô 5 giờ mỗi ngày (≤ 6 giờ) và có 80% cát (≥ 70%). Bãi A thiếu cát (45%), bãi B phơi quá lâu (11 giờ), bãi D trượt cả hai.',
              'Only Bed C satisfies both: 5 hours dry (≤ 6 h) and 80% sand (≥ 70%). A lacks sand (45%), B dries too long (11 h), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn bãi giả sử: A 3 giờ 45% cát; B 11 và 90; C 5 và 80; D 9 và 60.', 'Table of four supposed beds: A 3 h 45% sand; B 11 and 90; C 5 and 80; D 9 and 60.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về lưới sàng mới bên bãi trái, phép thử thả thưa của hợp tác xã và lời em nhỏ đòi giữ nghêu nhỏ.',
          'Three supposed cases on new mesh at the left bed, a co-op spacing test, and a sibling wanting to keep tiny clams.'
        ),
        questions: [
          mc('b8nc-a1', 'real-world',
            q('Giả sử hai bãi sát nhau cùng người và ngày bắt; nửa năm nay bãi trái thưa hẳn con nhỏ sau khi tổ trái thay mấy tấm lưới rách. Nghi gì và kiểm sao?',
              'Suppose two twin beds share harvest days; for half a year left lost small clams after replacing torn nets. Suspect and check how?'),
            [
              [q('Nghi lưới mới mắt nhỏ giữ luôn con nhỏ; đo mắt lưới hai tổ, đo cỡ 100 con trong giỏ cùng buổi rồi đổi lưới chuẩn đếm tiếp', 'Suspect finer new mesh keeps small clams; measure both nets and 100 basket clams on one day, then swap to standard mesh'),
                q('Đo trực tiếp mắt lưới và cỡ nghêu trong giỏ hai tổ rồi đổi lại lưới chuẩn giúp kiểm đúng nguyên nhân.', 'Measuring net mesh and basket clams across both teams, then restoring standard mesh, tests the cause directly.'), true],
              [q('Nghi chim về ăn mất nghêu con; đếm chim ở bãi trái mỗi buổi suốt một tháng rồi xem ngày nào đông chim nhất', 'Suspect birds ate the young; count birds on the left bed daily for a month and note the busiest day'),
                q('Chim bay qua được cả hai bãi sát nhau. Vậy có gì chỉ mới đổi ở riêng tổ trái?', 'Birds can reach both neighbouring beds. So what changed only for the left team?')],
              [q('Nghi năm nay nghêu bãi trái nhả trứng muộn; chờ thêm nửa năm nữa rồi đếm lại, tạm thời cứ bắt như cũ', 'Suspect late spawning on the left; wait half a year, count again and keep harvesting as before meanwhile'),
                q('Chờ mà vẫn bắt y như cũ, lỡ lỗi nằm ở cách bắt thì nửa năm nữa bãi ra sao?', 'If you keep harvesting the same way and that is the fault, what will the bed look like in half a year?')],
              [q('Nghi bãi trái thiếu giống; mua nghêu giống về thả thêm vào bãi trái rồi vài tháng sau đếm lại số con nhỏ', 'Suspect too few young on the left; buy young clams, release them there and count again in a few months'),
                q('Thả thêm mà số con nhỏ lại tụt nữa thì con biết thêm được gì về nguyên nhân?', 'If the young drop again after adding more, what have you learnt about the cause?')]
            ],
            q('Nghi mấy tấm lưới mới có mắt nhỏ hơn 3 cm nên giữ luôn nghêu con. Cần đo mắt lưới hai tổ và đo bề dài 100 con trong giỏ mỗi tổ cùng một buổi; nếu sai cỡ thì đổi lại lưới chuẩn và đếm tiếp.',
              'The new nets likely have mesh smaller than 3 cm, trapping young clams. Measure mesh size and 100 basket clams from each team on the same day, then restore standard mesh and keep tracking.'),
            { svg: figA1, alt: q('Bãi trái dùng lưới mới bị thưa hẳn con nhỏ so với bãi phải lưới cũ, hỏi nghi gì và kiểm sao.', 'Left bed with new net losing small clams compared to right with old net, asking what to suspect and test.') }),
          mc('b8nc-a2', 'real-world',
            q('Giả sử hợp tác xã muốn biết thả thưa có làm nghêu mau lớn hơn không. Bày thử sao cho công bằng?',
              'Suppose the co-op wants to test if sparser stocking helps clams grow faster. How to run a fair test?'),
            [
              [q('Thả thưa ở bãi gần mép nước ngập lâu, thả dày ở bãi cao phơi nắng nhiều rồi sau 3 tháng so cỡ', 'Stock sparsely near low water and densely high on dry sand, then compare size after 3 months'),
                q('Khác độ cao trên bãi tức khác thời gian ngập nước lọc ăn — sao biết chênh lệch là do thả thưa?', 'Different beach heights change feeding time underwater—can that isolate stocking density?')],
              [q('Thả thưa bằng giống to khoẻ mua riêng, thả dày bằng giống nhỏ hơn rồi cân cả hai ô sau 2 tháng', 'Stock sparse plots with larger seed and dense plots with smaller seed, weighing both after 2 months'),
                q('Cỡ giống ban đầu đã khác nhau thì làm sao so sánh công bằng tốc độ lớn?', 'Different starting seed sizes make it impossible to compare growth fairly.')],
              [q('Chỉ làm đúng 1 ô thả thưa rồi nhớ lại kích cỡ nghêu vụ trước để tự so sánh xem năm nay có to hơn', 'Run just 1 sparse plot and compare by memory with last year’s clams to see if these look bigger'),
                q('Không có ô thả dày đối chứng song song trong cùng mùa và cùng bãi thì có chắc chắn không?', 'Without parallel dense plots in the same season and bed, can you be sure?')],
              [q('Nhiều ô cùng cỡ, cùng độ cao, giống cùng lứa cỡ; chỉ đổi mật độ con/m²; đo cỡ sau cùng số tháng', 'Multiple equal plots at one beach height with matching seed; vary only density/m² and measure after equal months'),
                q('Giữ nguyên cỡ ô, độ cao bãi, cỡ giống và thời gian trên nhiều ô song song, chỉ đổi mật độ thả là công bằng.', 'Holding plot size, beach height, seed size, and duration equal across parallel plots while varying density is fair.'), true]
            ],
            q('Phép thử công bằng chọn nhiều ô cùng cỡ, cùng độ cao trên bãi, thả nghêu giống cùng lứa cùng cỡ; chỉ đổi mật độ (số con mỗi m²), rồi đo kích cỡ sau cùng số tháng.',
              'A fair test uses multiple equal plots at the same tidal height with identical seed clams, varying only stocking density per m², and measuring size after equal months.'),
            { svg: figA2, alt: q('Hai ô cát trung tính thả thưa và thả dày, hỏi bày thử công bằng so tốc độ lớn của nghêu.', 'Two neutral sand plots stocked sparsely and densely, asking how to run a fair growth test.') }),
          {
            id: 'b8nc-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Nghêu nhỏ luộc lên cũng ngọt nước, lấy luôn đi, thả chi uổng!". Con trả lời em thế nào?',
              'A younger sibling says: "Small clams make sweet broth too—keep them instead of dropping them back!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ đòi giữ luôn nghêu nhỏ luộc cho ngọt, hỏi con trả lời sao.', 'Neutral frame quoting sibling wanting to keep small clams, asking how you reply.') },
            points: [
              q('Nghêu dưới 3 cm chưa kịp sinh sản, bắt luôn sẽ làm bãi thiếu lứa nghêu mới.', 'Clams under 3 cm have not bred yet; taking them starves future seasons.'),
              q('Thả lại xuống cát không phải bỏ phí mà là gửi nuôi để sang năm chúng lớn hơn.', 'Dropping them back is not waste; they grow larger on the sand by next year.'),
              q('Chừa con nhỏ và phần nghêu lớn giúp cả xóm năm nào cũng có nghêu thu hoạch.', 'Sparing young and some adults keeps the whole village harvesting every year.')
            ],
            model: q(
              'Không uổng đâu em ơi! Nghêu nhỏ dưới 3 cm còn đang lớn, chưa kịp đẻ lứa mới. Mình ăn hôm nay được chút xíu mà mùa sau bãi trống trơn thì hết nghêu luôn. Thả xuống cát như gửi tiết kiệm vậy, sang năm chúng lớn gấp mấy lần, cả xóm năm nào cũng có nghêu bắt.',
              'It is not wasted at all! Clams under 3 cm are still growing and have not bred yet. Eating them today leaves the beach empty next year. Dropping them back on the sand is like saving them—by next year they grow much bigger so everyone keeps harvesting.'
            ),
            explain: q('Câu trả lời cần nêu nghêu nhỏ dưới 3 cm chưa kịp sinh sản và việc thả lại giúp chúng lớn lên, tạo lứa mới để bãi nghêu thu hoạch được lâu dài.',
              'A good reply explains that clams under 3 cm have not bred yet and returning them lets them grow and keep harvests sustainable.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: cùng người lớn đi chợ, xin xem một rổ nghêu, sò hay ốc; lấy thước đo bề dài 10 vỏ rỗng đã rửa, ghi thành bảng, khoanh các con dưới 3 cm; viết 2 câu nói theo con những con ấy đã kịp sinh sản chưa và vì sao; rửa tay sau khi đo.',
          'At-home task: visit a market with an adult and ask to view a basket of clams or shells; measure the length of 10 clean empty shells in a table, circle any under 3 cm; write 2 sentences on whether those could breed yet and why; wash hands afterward.'
        )
      },

      review: {
        cards: [
          { id: 'b8nc-r1', front: q('Nghêu sống ở đâu và kiếm thức ăn bằng cách nào?', 'Where do clams live and how do they get food?'),
            back: q('Nghêu sống vùi trong cát bãi triều, hút nước biển vào để lọc các hạt thức ăn nhỏ.', 'Clams live buried in tidal sand and draw in seawater to filter tiny food particles.') },
          { id: 'b8nc-r2', front: q('Nghêu Bến Tre dài khoảng bao nhiêu thì bắt đầu sinh sản?', 'Around what length do Ben Tre clams start reproducing?'),
            back: q('Khoảng 3 cm, thường đạt được khi sang năm thứ hai.', 'Around 3 cm long, typically reached in their second year.') },
          { id: 'b8nc-r3', front: q('Hai quy định chính ở bãi nghêu Bến Tre để giữ nghêu lâu dài là gì?', 'What are two key Ben Tre harvest rules to keep clam beds healthy?'),
            back: q('Dùng lưới mắt khoảng 3 cm thả con nhỏ lại và chừa khoảng 20% nghêu lớn trên bãi.', 'Use roughly 3 cm mesh to return small clams and leave about 20% of adults behind.') },
          { id: 'b8nc-r4', front: q('Một quần thể nghêu gồm ba nhóm tuổi nào?', 'What three age groups make up a clam population?'),
            back: q('Nhóm con non, nhóm đang tuổi sinh sản và nhóm con già.', 'Young clams, reproducing adults, and older clams.') },
          { id: 'b8nc-r5', front: q('Cần nhớ quy tắc an toàn nào khi đi tham quan bãi biển có bãi nghêu?', 'What safety rules matter when visiting coastal clam flats?'),
            back: q('Không ra bãi một mình, đi cùng người lớn rành giờ nước, vào bờ sớm và không vào khu có người giữ.', 'Never go alone, go with tide-wise adults, return early before tide rises, and respect guarded beds.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
