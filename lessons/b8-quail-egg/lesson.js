/* Lesson: b8-quail-egg — Trứng cút lốm đốm: đốm để làm gì? /
 * Speckled quail eggs: what are the spots for?
 * Bài mở rộng phần Nhân tố sinh thái (KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-tc-why: b8tc-c1 b8tc-p1 b8tc-p2 b8tc-p3 b8tc-a1
 * - b8-tc-act: b8tc-c2 b8tc-p4 b8tc-p5 b8tc-p6 b8tc-a2 b8tc-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31):
 * - Lovell và cộng sự, Current Biology 2013, https://www.cell.com/current-biology/fulltext/S0960-9822(12)01504-7 [trích]:
 *   15 chim cút mái chọn chỗ đẻ trên cát bốn màu; phần lớn trứng nằm ở chỗ khó nhận ra viền nhất;
 *   nhóm ít đốm nhất trung bình phủ 19% vỏ, các nhóm còn lại phủ 26–66% vỏ.
 * - Duval, luận án Đại học Birmingham, https://etheses.bham.ac.uk/4825/1/Duval14PhD.pdf [trích]:
 *   cút Nhật đẻ khoảng 8 trứng một ổ, ấp 16–18 ngày; đốm nâu do sắc tố chim mẹ phủ lên vỏ.
 * - Alothyqi và cộng sự, Current Biology 2024, https://www.cell.com/current-biology/fulltext/S0960-9822(24)00823-6 [tóm tắt]:
 *   chim mái đẻ lần đầu lẫn đã đẻ nhiều đều chọn nền làm trứng khó thấy hơn.
 * - Lâm Đồng 365, https://www.youtube.com/watch?v=SFTKn2xcXds [đọc phụ đề, tiếng Việt]: trại cút 30 000 con, thu 25–27 nghìn trứng mỗi ngày.
 * - Million Whys Press, https://www.youtube.com/watch?v=9aElvwis03M [đọc phụ đề, tiếng Anh]: màu và đốm trên vỏ trứng do sắc tố.
 *
 * Quy ước số liệu: số trong câu hỏi tính toán, bảng bốn chỗ đẻ và Phòng thử là giả sử, trừ số thật có nguồn. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#2563eb', GREEN = '#15803d',
    AMBER = '#ea580c', LINE = '#334155', SLATE = '#64748b',
    EGG = '#fef3c7', SPOT = '#451a03', SOIL = '#a16207', SAND = '#f1f5f9',
    LEAF = '#c2410c', QUAIL = '#92400e';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (giây|m|cm|quả|con|lượt|ngày|câu)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (s|m|cm|eggs?|chicks?|visits?|days?|sentences?)(?![a-z])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function rect(x, y, w, h0, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') + (extra || '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || INK, w || 3); }

  function egg(cx, cy, rx, ry, spots, dashed) {
    var s = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + EGG + '" stroke="' + (dashed ? BLUE : LINE) + '" stroke-width="' + (dashed ? 2 : 1.6) + '"' + (dashed ? ' stroke-dasharray="4 3"' : '') + '/>';
    if (spots === 'heavy') {
      s += '<ellipse cx="' + (cx - Math.round(rx * 0.3)) + '" cy="' + (cy - Math.round(ry * 0.2)) + '" rx="5" ry="4" fill="' + SPOT + '"/>' +
        '<ellipse cx="' + (cx + Math.round(rx * 0.28)) + '" cy="' + (cy + Math.round(ry * 0.2)) + '" rx="5.5" ry="3.8" fill="' + SPOT + '"/>' +
        '<circle cx="' + cx + '" cy="' + (cy - Math.round(ry * 0.35)) + '" r="3.2" fill="' + SPOT + '"/>' +
        '<circle cx="' + (cx - Math.round(rx * 0.1)) + '" cy="' + (cy + Math.round(ry * 0.32)) + '" r="3.6" fill="' + SPOT + '"/>';
    } else if (spots === 'light') {
      s += '<circle cx="' + (cx - Math.round(rx * 0.25)) + '" cy="' + (cy - Math.round(ry * 0.15)) + '" r="2.2" fill="' + SPOT + '"/>' +
        '<circle cx="' + (cx + Math.round(rx * 0.22)) + '" cy="' + (cy + Math.round(ry * 0.2)) + '" r="1.8" fill="' + SPOT + '"/>';
    }
    return s;
  }
  function crow(cx, cy) {
    return '<path d="M' + (cx - 22) + ',' + (cy + 2) + ' Q' + (cx - 10) + ',' + (cy - 12) + ' ' + cx + ',' + (cy - 2) +
      ' Q' + (cx + 10) + ',' + (cy - 12) + ' ' + (cx + 22) + ',' + (cy + 2) + ' Q' + (cx + 8) + ',' + (cy - 2) + ' ' + cx + ',' + (cy + 4) +
      ' Q' + (cx - 8) + ',' + (cy - 2) + ' ' + (cx - 22) + ',' + (cy + 2) + ' Z" fill="' + INK + '"/>';
  }
  function leaf(cx, cy, rot) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="16" ry="7" transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')" fill="' + LEAF + '"/>';
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    rect(16, 16, 174, 108, '#ffffff', LINE, 1.6, 10) +
    egg(103, 70, 26, 34, 'none', false) +
    rect(210, 16, 174, 108, '#ffffff', LINE, 1.6, 10) +
    egg(266, 74, 15, 20, 'heavy', false) +
    egg(326, 74, 15, 20, 'light', false) +
    lab(103, 146, 'trứng gà trơn', 'plain chicken egg', SLATE, 22) +
    lab(297, 146, 'trứng cút đốm', 'speckled quail', AMBER, 22) +
    lab(200, 196, 'đốm để làm gì?', 'what are spots for?', RED, 22),
    238
  );

  var figGround = card(
    rect(16, 56, 368, 66, SOIL, LINE, 1.4, 8) +
    leaf(76, 86, -15) + leaf(316, 94, 18) +
    egg(172, 92, 16, 12, 'heavy', true) + egg(224, 90, 16, 12, 'heavy', true) +
    crow(200, 28) +
    lab(200, 146, 'ổ đất · quạ tìm bằng mắt', 'ground nest · crow by eye', INK, 22) +
    lab(200, 196, 'đốm làm khó nhận viền trứng', 'spots blur egg outline', BLUE, 22),
    238
  );

  var figRealNum = card(
    lab(200, 26, 'Số thật (Current Biol. 2013)', 'Real data (Current Biol. 2013)', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', AMBER, 1.8, 10) +
    lab(200, 86, '15 mái cút · 4 màu cát', '15 quail hens · 4 sand colors', AMBER, 22) +
    rect(10, 132, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 154, 'Đốm phủ 19%–66% mặt vỏ', 'Spots cover 19%–66% of shell', BLUE, 22),
    208
  );

  var figSummary = card(
    rect(16, 34, 174, 84, SOIL, LINE, 1.4, 8) +
    leaf(64, 72, -16) + egg(116, 76, 16, 12, 'heavy', true) + crow(146, 20) +
    rect(210, 34, 174, 84, '#ffffff', LINE, 1.4, 8) +
    egg(266, 76, 15, 20, 'heavy', false) + egg(326, 76, 15, 20, 'light', false) +
    lab(103, 146, 'ổ trên đất', 'ground nest', AMBER, 22) +
    lab(297, 146, 'đốm 19%–66%', 'spots 19–66%', BLUE, 22) +
    lab(200, 198, 'khó nhận viền trứng', 'hard to spot outline', GREEN, 22),
    240
  );

  var figC1 = card(
    rect(16, 26, 84, 88, SAND, LINE, 1.4, 6) +
    rect(110, 26, 84, 88, '#fde68a', LINE, 1.4, 6) +
    rect(204, 26, 84, 88, '#cbd5e1', LINE, 1.4, 6) +
    rect(298, 26, 86, 88, '#57361a', LINE, 1.4, 6) +
    egg(341, 70, 16, 12, 'heavy', true) +
    lab(200, 144, 'trứng nằm khay cát nâu đen', 'eggs on dark brown sand', INK, 22) +
    lab(200, 196, 'chọn vậy lợi gì cho trứng?', 'how does this help the eggs?', RED, 22),
    238
  );

  var figC2 = card(
    rect(24, 26, 152, 86, '#ffffff', LINE, 1.6, 8) +
    rect(34, 38, 56, 26, SAND, LINE, 1.2, 4) + rect(108, 38, 56, 26, '#57361a', LINE, 1.2, 4) +
    rect(34, 74, 56, 26, '#fde68a', LINE, 1.2, 4) + rect(108, 74, 56, 26, '#cbd5e1', LINE, 1.2, 4) +
    go(182, 69, 218, 69, AMBER, 3) +
    rect(224, 26, 152, 86, '#ffffff', LINE, 1.6, 8) +
    rect(234, 38, 56, 26, '#57361a', LINE, 1.2, 4) + rect(308, 38, 56, 26, '#cbd5e1', LINE, 1.2, 4) +
    rect(234, 74, 56, 26, SAND, LINE, 1.2, 4) + rect(308, 74, 56, 26, '#fde68a', LINE, 1.2, 4) +
    lab(200, 144, 'theo màu cát hay quen góc?', 'sand color or corner habit?', BLUE, 22) +
    lab(200, 196, 'cách kiểm nào chắc nhất?', 'which test is most reliable?', RED, 22),
    238
  );

  var figP1 = card(
    rect(128, 16, 144, 108, '#78350f', LINE, 1.8, 12) +
    '<ellipse cx="200" cy="70" rx="44" ry="34" fill="#1e293b"/>' +
    egg(186, 78, 11, 14, 'none', false) + egg(214, 78, 11, 14, 'none', false) +
    lab(200, 148, 'hốc cây tối · trứng trắng', 'dark hole · white eggs', INK, 22) +
    lab(200, 198, 'vì sao không cần đốm?', 'why no spots needed?', RED, 22),
    240
  );

  var figP2 = card(
    rect(12, 18, 376, 122, '#ffffff', LINE, 1.8, 12) +
    lab(200, 56, 'Đốm do cút con hiện ra;', 'Spots are the chick showing;', INK, 22) +
    lab(200, 106, 'nhiều đốm thì cút lớn!', 'more spots, bigger chick!', BLUE, 22) +
    lab(200, 184, 'Bạn Phúc sai ở đâu?', 'Where is Phuc wrong?', RED, 22),
    228
  );

  var figP3 = card(
    rect(16, 26, 164, 88, SOIL, LINE, 1.4, 8) +
    egg(98, 70, 16, 12, 'heavy', false) +
    go(186, 70, 214, 70, AMBER, 3) +
    rect(220, 26, 164, 88, SAND, LINE, 1.4, 8) +
    egg(302, 70, 16, 12, 'heavy', false) +
    lab(98, 142, 'đất nâu', 'brown soil', SLATE, 22) +
    lab(302, 142, 'rải đá trắng', 'white gravel', BLUE, 22) +
    lab(200, 196, 'vài mùa sau đàn cút ra sao?', 'what happens to the flock?', RED, 22),
    238
  );

  var figP4 = card(
    rect(10, 14, 380, 168, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 44, '120 trứng/nhóm · nở 2/3', '120 eggs/group · 2/3 hatch', INK, 22) +
    lab(200, 92, 'Hợp màu: mất 25%', 'Matching: 25% eaten', GREEN, 22) +
    lab(200, 140, 'Khác màu: mất 60%', 'Mismatch: 60% eaten', AMBER, 22) +
    lab(200, 204, 'nở hơn bao nhiêu cút con?', 'how many more chicks hatch?', RED, 22),
    248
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
      ['A', '85%', '9'],
      ['B', '30%', '1'],
      ['C', '78%', '2'],
      ['D', '40%', '7']
    ];
    var s = lab(52, 28, 'Chỗ', 'Site', SLATE, 22) +
      lab(176, 28, 'Giống màu', 'Match (%)', SLATE, 22) +
      lab(308, 28, 'Lượt/ngày', 'Visits/day', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 58, '#ffffff', '#94a3b8', 1.4, 8, ' class="site-row" data-site="' + r[0] + '"') +
        same(52, y0 + 24, r[0], INK, 22) +
        same(176, y0 + 24, r[1], INK, 22) +
        same(308, y0 + 24, r[2], INK, 22);
    });
    return card(s + lab(200, 354, 'chọn chỗ ≥ 70% và ≤ 3 lượt?', 'pick ≥ 70% and ≤ 3 visits?', RED, 22), 398);
  })();

  var figA1 = card(
    rect(16, 26, 170, 88, '#fef08a', LINE, 1.4, 8) +
    egg(74, 72, 14, 10, 'heavy', false) + egg(124, 72, 14, 10, 'heavy', false) +
    rect(214, 26, 170, 88, SOIL, LINE, 1.4, 8) +
    leaf(266, 68, -12) + egg(312, 72, 14, 10, 'heavy', false) +
    lab(101, 142, 'trấu: mất 10', 'husk: 10 lost', RED, 22) +
    lab(299, 142, 'đất: mất 1–2', 'soil: 1–2 lost', GREEN, 22) +
    lab(200, 196, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    238
  );

  var figA2 = card(
    rect(16, 26, 368, 86, SOIL, LINE, 1.4, 8) +
    leaf(74, 62, -16) + leaf(186, 78, 18) + leaf(314, 64, -12) +
    egg(124, 70, 15, 11, 'heavy', false) + egg(254, 70, 15, 11, 'none', false) +
    lab(200, 144, 'trứng giấy đốm vs trơn', 'spotted vs plain paper eggs', BLUE, 22) +
    lab(200, 196, 'so sao cho công bằng?', 'how to compare fairly?', RED, 22),
    238
  );

  var figA3 = card(
    rect(10, 18, 380, 126, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Bờ ruộng có ổ trứng đốm,', 'Speckled nest by the field,', INK, 22) +
    lab(200, 106, 'lượm về nhà ấp đi!', 'take them home to hatch!', INK, 22) +
    lab(200, 186, 'Con trả lời em nhỏ sao?', 'How do you reply?', '#334155', 22),
    230
  );

  var altGround = q('Ổ trứng cút kem đốm nâu đậm nằm giữa đất nâu và lá khô cam nâu, phía trên có bóng quạ đen bay ngang.', 'Cream quail eggs with dark brown spots on brown soil and dry leaves, with a black crow flying above.');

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
    id: 'b8-quail-egg',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Nhân tố sinh thái: trứng gà trơn láng, sao trứng cút lại lốm đốm nâu đen mỗi quả một kiểu?',
      'Ecological factors extension: chicken eggs are plain—why are quail eggs speckled brown-black, each with its own pattern?'
    ),
    terms: [
      q('nhân tố hữu sinh', 'biotic factor'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('môi trường', 'environment'),
      q('kẻ săn mồi', 'predator'),
      q('con mồi', 'prey'),
      q('sắc tố', 'pigment'),
      q('thích nghi', 'adaptation'),
      q('quần thể', 'population')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Lâm Đồng 365', verified: '2026-12-31', title: q('Trại nuôi chim cút lấy trứng', 'A quail egg farm (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=SFTKn2xcXds' },
      { kind: 'video', lang: 'en', source: 'Million Whys Press', verified: '2026-12-31', title: q('Vì sao trứng chim nhiều màu? (tiếng Anh)', 'Why do bird eggs come in different colors?'), url: 'https://www.youtube.com/watch?v=9aElvwis03M' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Cô Năm bán trứng cút đầu chợ. Con phụ cô đếm trứng vô bịch, thấy trứng nào cũng lốm đốm nâu đen mà không quả nào giống nhau, còn trứng gà lại trơn láng.',
          'Aunt Nam sells quail eggs at the market gate. Helping pack them, you see every quail egg has brown-black spots and no two match, while chicken eggs are plain.'
        ),
        prompt: q(
          'Những đốm nâu đen trên vỏ trứng cút ở đâu ra và để làm gì?',
          'Where do the brown-black spots on quail eggs come from, and what are they for?'
        ),
        figure: { svg: figHook, alt: q('Trứng gà trơn bên trái và hai trứng cút kem đốm nâu đậm nhiều ít khác nhau bên phải, hỏi đốm để làm gì.', 'Plain chicken egg on left and two speckled quail eggs on right, asking what the spots are for.') },
        options: [
          { text: q('Vết dơ từ đất chuồng dính lên vỏ trứng sau khi chim mẹ đẻ ra ngoài trời nắng gió', 'Dirt from coop soil stuck onto the eggshell after the mother hen lays it outdoors') },
          { text: q('Sắc tố chim mẹ phủ lên vỏ, giúp trứng khó lộ trước mắt kẻ săn mồi ngoài đồng', 'Pigment coated by the hen, helping eggs hide from predators') },
          { text: q('Dấu báo trứng sắp hư nên người bán luôn phải loại bỏ những quả có nhiều chấm đậm', 'Signs of spoilage, so sellers always throw away eggs covered in dark brown patches') }
        ],
        answer: 1,
        reveal: q(
          'Trong bụng chim mẹ, sắc tố nâu được phủ lên vỏ thành đốm trước khi đẻ. Chim cút hoang đẻ ngay trên mặt đất nên đốm giúp trứng khó lộ trước mắt quạ và thú săn mồi.',
          'Inside the hen, brown pigment coats the shell into spots before laying. Wild quail nest right on the ground, so spots help hide eggs from crows and small predators.'
        )
      },

      explore: {
        intro: q(
          'Ổ mẫu giả sử: ba trứng đốm đậm trên đất nâu, trời sáng, chim mẹ đi vắng, quạ bay ngang mất 40 giây mới thấy. Đoán trước rồi xem.',
          'Supposed baseline: three speckled eggs on brown soil, bright day, hen away, a crow takes 40 s to spot them. Guess first.'
        ),
        widget: 'b8-quail-egg/lab',
        tasks: [
          { id: 'b8tc-t1', auto: true, text: q('Mở Quạ tìm ra trứng mau hơn hay lâu hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does a crow spot eggs faster or slower? Get 4 cases right on the first guess.') },
          { id: 'b8tc-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8tc-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: đốm trên vỏ trứng cút có từ lúc nào, và nó giúp ích gì khi ổ nằm trên mặt đất?', 'Answer for yourself, then tick: when do quail eggs get their spots, and how do spots help a nest on the ground?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Ổ trên đất, sắc tố vỏ trứng và kẻ săn mồi', 'Ground nests, shell pigment and predators'),
            items: [
              { svg: figGround, alt: altGround,
                text: q('Chim cút hoang không làm tổ trên cây; nó đẻ ngay trên mặt đất, giữa cỏ và lá khô.', 'Wild quail do not nest in trees; they lay right on the ground among grass and dry leaves.') },
              { svg: figGround, alt: altGround,
                text: q('Quạ và thú nhỏ tìm trứng bằng mắt: chúng là **kẻ săn mồi**, **nhân tố hữu sinh** của **môi trường**.', 'Crows and small mammals hunt eggs by sight: they are **predators**, a **biotic factor** in the **environment**.') },
              { svg: figGround, alt: altGround,
                text: q('Trước khi đẻ, trong bụng chim mẹ, **sắc tố** nâu phủ lên vỏ; mỗi chim mái có kiểu đốm riêng.', 'Before laying, brown **pigment** coats the shell inside the hen; each hen has its own spot pattern.') },
              { svg: figGround, alt: altGround,
                text: q('Đốm đậm nhạt xen nhau giúp nguỵ trang, làm mắt khó nhận ra đường viền tròn của quả trứng.', 'Dark and light spots aid camouflage, making it hard for eyes to pick out the round egg outline.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Đốm là vết dơ rửa được? Không: sắc tố dính chặt trong lớp vỏ ngoài từ trước khi trứng ra ngoài.', 'Are spots dirt you can wash off? No: pigment sits locked inside the outer shell before laying.') },
          {
            type: 'check',
            question: mc('b8tc-c1', 'explain',
              q('Giả sử chim mái đẻ trứng nhiều đốm nâu đen; trước bốn khay cát trắng, vàng, xám, nâu đen, phần lớn trứng ở khay nâu đen. Chọn vậy lợi gì?',
                'Suppose a hen lays heavily dark-spotted eggs; given white, yellow, light grey, and dark brown sand trays, most eggs land in dark brown sand. How does that help?'),
              [
                [q('Cát nâu đen giữ ấm cho trứng suốt đêm lạnh nên chim mẹ không cần quay về ấp nữa', 'Dark brown sand keeps eggs warm all night so the mother never needs to incubate'),
                  q('Màu cát nâu đen không tự làm ấm trứng thay chim mẹ ấp — kẻ săn mồi ngoài đồng tìm trứng bằng giác quan nào?', 'Dark sand cannot replace incubation—which sense do crows and predators use to find ground eggs?')],
                [q('Cát nâu đen mềm và tơi hơn các màu cát khác nên vỏ trứng không bao giờ bị nứt vỡ', 'Dark brown sand is softer than other sand colors so the shells can never crack'),
                  q('Bốn khay chỉ khác màu cát chứ không khác độ mềm — nhìn quả trứng đốm đậm trên nền nâu đen thì mắt thấy gì?', 'The trays differ in color, not softness—how does a dark-spotted egg look against dark brown sand?')],
                [q('Đốm lẫn vào nền cát đậm, viền trứng bị cắt vụn nên kẻ săn mồi khó nhận ra', 'Spots blend into dark sand, hiding the outline from predators'),
                  q('Đặt trứng nhiều đốm lên nền đậm làm mờ viền tròn, giúp trứng đỡ lộ trước mắt kẻ săn mồi.', 'Laying heavily spotted eggs on dark sand blurs their round outline against hunting eyes.'), true],
                [q('Cát nâu đen chứa thêm sắc tố thấm qua vỏ giúp trứng đổi màu đậm thêm theo ngày', 'Dark brown sand adds pigment through the shell so eggs grow darker each day'),
                  q('Sắc tố đã được phủ lên vỏ từ trong bụng chim mẹ trước khi đẻ — cát nâu đen giúp gì cho mắt nhìn?', 'Pigment was already coated inside the hen before laying—how does dark sand affect visibility?')]
              ],
              q('Khi trứng nhiều đốm nâu đen nằm trên nền cát đậm, các đốm lẫn vào nền làm đường viền tròn của trứng khó nhận ra hơn, nhờ vậy kẻ săn bằng mắt khó phát hiện.',
                'On dark sand, heavy dark spots blend into the background and break up the egg’s round outline, making it much harder for visual predators to spot.'),
              { svg: figC1, alt: q('Bốn khay cát trắng, vàng, xám nhạt và nâu đen; trứng đốm đậm nằm ở khay nâu đen, hỏi chọn vậy lợi gì.', 'Four trays of white, yellow, light grey, and dark brown sand with a dark-spotted egg on dark brown sand, asking how it helps.') })
          },
          {
            type: 'chain',
            title: q('Thí nghiệm trên bốn màu cát — số thật từ Current Biology', 'Four-color sand test—real data from Current Biology'),
            items: [
              { svg: figRealNum, alt: q('Số thật Current Biology 2013: 15 chim cút mái chọn trên 4 màu cát; đốm phủ từ 19% đến 66% mặt vỏ.', 'Current Biology 2013 real data: 15 quail hens on 4 sand colors; spots cover 19% to 66% of the shell.'),
                text: q('Tạp chí Current Biology (2013) cho 15 chim cút mái chọn chỗ đẻ trên bốn màu cát khác nhau.', 'Current Biology (2013) gave 15 quail hens a choice of four different sand colors for laying.') },
              { svg: figRealNum, alt: altGround,
                text: q('Kết quả: phần lớn trứng được chim chọn đẻ ở chỗ khó nhìn ra nhất, một kiểu **thích nghi**.', 'Result: most eggs were laid where they were hardest to see—a form of **adaptation**.') },
              { svg: figRealNum, alt: altGround,
                text: q('Cũng trong nghiên cứu đó, có trứng đốm phủ chừng 19% vỏ, có trứng phủ tới 66% vỏ.', 'In the same study, spots covered about 19% of some shells and up to 66% of others.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Chim mẹ tự vẽ đốm theo màu đất? Không: kiểu đốm gần như có sẵn của từng con mái, nó chỉ chọn được chỗ đẻ.', 'Does the hen paint spots to match soil? No: each hen’s pattern is largely set; it can only choose where to lay.') },
          {
            type: 'check',
            question: mc('b8tc-c2', 'real-world',
              q('Giả sử nhóm nghiên cứu muốn biết chim chọn chỗ đẻ theo màu cát hay chỉ vì quen góc chuồng. Cách kiểm nào chắc nhất?',
                'Suppose researchers want to know if quail pick by sand color or just a favorite coop corner. Which test is best?'),
              [
                [q('Nhiều chim mái, đủ bốn màu cát, mỗi ngày đổi vị trí các khay, ghi trứng ở màu nào nhiều ngày', 'Many hens, four sand colors, swap trays daily, log egg color'),
                  q('Đổi vị trí các khay mỗi ngày tách riêng màu cát khỏi góc chuồng quen, đo trên nhiều chim giúp kết luận chắc.', 'Swapping tray spots daily separates sand color from corner habit across many hens.'), true],
                [q('Đặt yên một khay cát nâu ở góc tối nhất trong chuồng suốt một tuần rồi đếm số trứng trong khay', 'Leave one brown sand tray in the darkest corner all week and count how many eggs appear'),
                  q('Chỉ có một khay ở góc tối thì làm sao biết chim chọn vì màu nâu hay vì thích góc tối?', 'With only one tray in a dark corner, how can you tell color apart from the dark corner?')],
                [q('Mỗi con chim mái chỉ được phát đúng một màu cát riêng trong chuồng rồi xem con nào đẻ sớm hơn', 'Give each hen only one single sand color in its pen and see which hen lays earlier'),
                  q('Không cho chim chọn giữa các màu thì làm sao kiểm được chim có ưu tiên màu cát nào không?', 'Without giving a choice of colors, how can you test whether hens prefer a sand color?')],
                [q('Đi hỏi các chủ trại nuôi cút xem theo kinh nghiệm họ thấy chim cút thường thích cát màu nào', 'Ask quail farmers which sand color they think quail usually prefer based on memory'),
                  q('Lời kể cảm tính có tách được chuyện chim chọn màu cát hay quen góc chuồng không?', 'Can informal impressions separate sand color preference from a habit of using one corner?')]
              ],
              q('Cho nhiều chim mái chọn giữa đủ bốn màu cát, mỗi ngày hoán đổi vị trí các khay và ghi màu cát có trứng suốt nhiều ngày để tách hẳn yếu tố màu khỏi góc chuồng.',
                'Test many hens with all four sand colors, swap tray positions daily, and record which color holds eggs over many days to separate color from corner habit.'),
              { svg: figC2, alt: q('Sơ đồ chuồng bốn khay cát đổi vị trí giữa hai ngày, hỏi cách kiểm nào chắc nhất để tách màu cát khỏi góc chuồng.', 'Diagram of four colored sand trays swapped between days, asking which test best separates color from corner habit.') })
          },
          { type: 'callout', kind: 'warning', text: q('Rửa tay xà bông sau khi cầm trứng sống; không ăn trứng sống; không bắt chim, không lấy trứng ngoài đồng.', 'Wash hands with soap after holding raw eggs; never eat raw eggs; never catch wild birds or take field eggs.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: ổ cút trên đất có quạ săn, sắc tố tạo đốm phủ 19%–66% vỏ, giúp khó nhận viền trứng.', 'Summary: ground nest with hunting crow, pigment spots covering 19–66% of shell, making outlines hard to spot.') },
        keyPoints: [
          { svg: figGround, alt: altGround,
            text: q('Chim cút hoang đẻ trên đất, đối mặt quạ săn mồi.', 'Wild quail lay on the ground, facing hunting crows.') },
          { svg: figHook, alt: altGround,
            text: q('Sắc tố trong bụng mẹ phủ đốm; mỗi mái một kiểu.', 'Pigment inside the hen coats spots; each hen has a pattern.') },
          { svg: figGround, alt: altGround,
            text: q('Đốm đậm nhạt làm mắt khó nhận viền tròn quả trứng.', 'Dark and light spots make the round egg outline hard to spot.') },
          { svg: figRealNum, alt: altGround,
            text: q('15 mái cút chọn chỗ khó thấy; đốm phủ 19%–66% vỏ.', '15 hens chose hidden spots; spots cover 19%–66% of shells.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Nối Môi trường và nhân tố sinh thái: ôn nhân tố hữu sinh, vô sinh và thích nghi.', 'Links to Habitats and ecological factors: review biotic, abiotic factors and adaptation.') },
          { lesson: 'b8-ecosystem', note: q('Nối Hệ sinh thái và chuỗi thức ăn: ôn quan hệ kẻ săn mồi và con mồi.', 'Links to Ecosystems and food chains: review predator and prey relationships.') }
        ]
      },

      practice: {
        questions: [
          mc('b8tc-p1', 'connect',
            q('Nối bài Nhân tố sinh thái: giả sử một loài chim đẻ trong hốc cây sâu và tối, trứng của nó trắng trơn. Vì sao trứng ấy không cần đốm mà vẫn ít bị phát hiện?',
              'Link to Ecological factors: suppose a bird nests inside a deep dark tree hole and lays plain white eggs. Why do its eggs stay hidden without spots?'),
            [
              [q('Vỏ trứng trắng trơn cứng gấp nhiều lần trứng đốm nên quạ mổ vào cũng không bể nổi', 'White shells are harder so crows cannot crack them'),
                q('Màu vỏ có làm vỏ cứng hơn không? Con thử tưởng tượng mình là con quạ đứng trước miệng hốc.', 'Does shell color make a shell harder? Imagine you are a crow at the mouth of the hollow.')],
              [q('Trong hốc sâu và tối, kẻ săn bằng mắt không nhìn thấy trứng nên màu vỏ ít quan trọng', 'In a dark hole, predators cannot see eggs so shell color matters less'),
                q('Khi ánh sáng gần như không lọt vào hốc cây, kẻ săn mồi bằng mắt khó thấy trứng dù vỏ trắng trơn.', 'Where light barely enters a tree hole, sight-hunting predators cannot see eggs even if plain white.'), true],
              [q('Trứng trắng trơn toả mùi gỗ hốc cây làm mọi loài chim săn mồi bay ngang đều tránh xa', 'Plain white eggs give off tree-bark scent that drives all passing predators away'),
                q('Kẻ săn trứng như quạ chủ yếu tìm bằng mắt — trong hốc cây tối thì điều kiện nhìn thấy thế nào?', 'Predators like crows hunt mainly by sight—what happens to visibility inside a dark hollow?')],
              [q('Trong hốc cây có bóng râm mát nên sắc tố nâu bị phai hết thành màu trắng sau khi đẻ', 'Shade inside the tree hollow fades all brown pigment back to white after laying'),
                q('Sắc tố có phai được sau khi trứng đã đẻ không? Con so hốc cây với mặt đất trống xem khác nhau điều gì.', 'Can the pigment fade after laying? Compare a tree hollow with open ground: what is different?')]
            ],
            q('Ánh sáng là nhân tố vô sinh; trong hốc cây sâu và tối, kẻ săn bằng mắt không nhìn thấy trứng bên trong nên trứng không cần đốm nguỵ trang mà vẫn ít bị phát hiện.',
              'Light is an abiotic factor; inside a deep dark tree hollow, visual predators cannot see the eggs, so they stay well hidden without needing spotted camouflage.'),
            { svg: figP1, alt: q('Hốc cây màu nâu sâu và tối bên trong có hai quả trứng trắng trơn, hỏi vì sao không cần đốm.', 'Deep dark tree hollow holding two plain white eggs, asking why they need no spots.') }),
          mc('b8tc-p2', 'find-error',
            q('Bạn Phúc nói: "Đốm trên vỏ là do cút con bên trong hiện ra; trứng càng nhiều đốm thì cút con càng lớn." Phúc sai ở đâu?',
              'Phuc says: "Spots on the shell are the chick showing through; more spots mean a bigger chick." Where is Phuc wrong?'),
            [
              [q('Đốm nâu thực ra là vết móng chân của chim cút mẹ giẫm lên vỏ khi ngồi ấp trên đất', 'Brown spots are actually mud footprints left by the hen’s claws during incubation'),
                q('Đốm không phải vết bẩn ngoài vỏ — các đốm nâu xuất hiện vào thời điểm nào của quả trứng?', 'Spots are not surface dirt—when do the brown spots actually appear on the eggshell?')],
              [q('Chỉ trứng gà mới có phôi bên trong, còn trứng cút bán ngoài chợ luôn không có phôi', 'Only chicken eggs hold embryos, not quail eggs'),
                q('Trứng cút được thụ tinh vẫn nở ra cút con bình thường — đốm trên vỏ có trước hay sau khi cút con lớn?', 'Fertilized quail eggs hatch into chicks—do the spots appear before or after a chick grows?')],
              [q('Trứng càng ít đốm thì cút con bên trong mới càng lớn vì đốm che mất ánh nắng vào vỏ', 'Fewer spots mean a bigger chick because spots block sunlight from reaching inside'),
                q('Cút con lớn nhờ chất dinh dưỡng trong trứng và nhiệt ấp, không phụ thuộc số đốm — đốm có từ lúc nào?', 'Chicks grow from egg nutrients and warmth, not spot count—when are spots placed on the shell?')],
              [q('Đốm do sắc tố phủ lên vỏ trước khi đẻ; trứng không có phôi bên trong vẫn có đốm y như vậy', 'Pigment coats the shell before laying; eggs with no embryo have spots'),
                q('Sắc tố phủ lên vỏ từ trong bụng mẹ trước khi đẻ, nên đốm không liên quan kích cỡ hay sự có mặt của phôi.', 'Pigment coats the shell inside the hen before laying, regardless of whether an embryo is inside.'), true]
            ],
            q('Các đốm là sắc tố chim mẹ phủ lên vỏ trước khi trứng ra ngoài. Cả những quả trứng không có phôi bên trong vẫn có đốm nâu đen, nên đốm không phải cút con hiện ra.',
              'Spots are pigment coated onto the shell before laying. Even unfertilized eggs with no embryo have the same spots, so spots do not show chick size.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Phúc nói đốm do cút con hiện ra, càng nhiều đốm cút càng lớn, hỏi Phúc sai ở đâu.', 'Box quoting Phuc saying spots are the chick showing through, asking where Phuc is wrong.') }),
          mc('b8tc-p3', 'what-if',
            q('Giả sử bãi cỏ khô màu nâu, nơi một quần thể cút đẻ trứng đốm đậm, bị rải đá trắng khắp nơi. Vài mùa sau chuyện gì dễ xảy ra với đàn cút, vì sao?',
              'Suppose a brown dry-grass patch where a quail population lays dark-spotted eggs is covered in white gravel. What likely happens to the flock after several seasons, and why?'),
            [
              [q('Trứng đốm đậm nổi bật trên nền đá trắng, bị ăn nhiều hơn, ít con nở nên đàn dễ giảm hoặc dời chỗ', 'Dark eggs stand out on white gravel, more get eaten, flock shrinks'),
                q('Khi nền đổi sang trắng, trứng đốm đậm dễ lộ trước kẻ săn mồi làm giảm số con nở và kéo quần thể giảm hoặc dời đi.', 'On white gravel, dark-spotted eggs stand out to predators, cutting hatches so the flock shrinks or relocates.'), true],
              [q('Đàn cút tăng gấp đôi vì nền đá trắng sáng sủa giúp chim mẹ dễ tìm lại ổ sau khi kiếm ăn', 'The flock doubles because bright white gravel helps hens find their nests more easily'),
                q('Chim mẹ vốn nhớ chỗ ổ, nhưng khi trứng đốm đậm nằm trên nền trắng thì ai mới là kẻ dễ nhìn thấy ổ hơn?', 'Hens already know their nests—on bright white gravel, who spots the dark eggs much more easily?')],
              [q('Trứng của các con mái lập tức chuyển sang vỏ trắng tinh ngay mùa sau để hợp với đá trắng', 'The hens’ eggs immediately turn plain white the very next season to match the gravel'),
                q('Mỗi chim mái có kiểu đốm gần như cố định sẵn — nó có tự đổi màu vỏ trứng theo nền đất được không?', 'Each hen’s spot pattern is largely fixed—can a hen simply change its eggshell color to match rocks?')],
              [q('Đàn cút giữ nguyên y số lượng vì quạ và thú săn mồi không bao giờ đi vào bãi có rải đá trắng', 'Flock stays the same since crows avoid white gravel'),
                q('Quạ bay tìm mồi bằng mắt từ trên cao — nền trắng làm trứng đốm đậm khó thấy hơn hay dễ thấy hơn?', 'Crows search from above by sight—does white gravel hide dark-spotted eggs or expose them?')]
            ],
            q('Trên nền đá trắng, trứng đốm đậm lộ rõ hơn nên kẻ săn mồi tìm thấy và ăn nhiều hơn. Ít trứng nở thành cút con khiến quần thể dễ giảm dần hoặc phải dời sang nơi khác.',
              'On white gravel, dark-spotted eggs stand out so predators eat more of them. With fewer chicks hatching, the population tends to shrink or move elsewhere.'),
            { svg: figP3, alt: q('Bên trái là trứng đốm đậm trên đất nâu, mũi tên sang phải là trứng đốm đậm trên nền đá trắng, hỏi vài mùa sau đàn cút ra sao.', 'Dark-spotted egg on brown soil on left, arrow to dark-spotted egg on white gravel on right, asking what happens to the flock.') }),
          {
            id: 'b8tc-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử hai nhóm có 120 quả mỗi bên. Nhóm hợp màu bị ăn 25%, nhóm kia bị ăn 60%. Số còn lại nở 2/3. Nhóm hợp màu nở hơn nhóm kia bao nhiêu cút con?',
              'Suppose two groups start with 120 eggs each. Predators eat 25% of the matching group and 60% of the mismatched group. Of remaining eggs, 2 in 3 hatch. How many more chicks hatch in the matching group?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi mỗi nhóm 120 trứng, hợp màu mất 25%, khác màu mất 60%, số còn lại nở 2/3, hỏi nở hơn bao nhiêu cút con.', 'Box showing 120 eggs each, matching loses 25%, mismatch loses 60%, 2/3 of remaining hatch, asking how many more chicks.') },
            answer: 28, tolerance: 0, unit: q('con', 'chicks'),
            commonErrors: [
              { value: 42, feedback: q('42 là hiệu số trứng còn lại giữa hai nhóm — có phải mọi quả trứng còn lại đều nở thành cút con không?', '42 is the difference in remaining eggs—do all remaining eggs hatch into chicks?') },
              { value: 60, feedback: q('60 con mới là số cút con nở của riêng nhóm hợp màu — đề hỏi nhóm hợp màu nở NHIỀU HƠN nhóm kia bao nhiêu con?', '60 chicks is only the matching group’s total—how many MORE chicks than the other group?') },
              { value: 14, feedback: q('14 con là con đã lấy 1/3 thay vì 2/3 — đề cho cứ 3 quả còn lại thì mấy quả nở?', '14 chicks uses 1/3 instead of 2/3—how many out of every 3 remaining eggs hatch?') }
            ],
            wrongFeedback: q('Con thử kể chuyện từng nhóm: lúc đầu có mấy quả, mấy quả bị ăn, rồi trong số còn lại mấy quả nở?', 'Tell the story of each group: how many eggs at first, how many eaten, and how many of the rest hatch?'),
            hint: q('Phần 2/3 trong đề là 2/3 của số trứng lúc đầu hay của số trứng còn lại?', 'Is the 2/3 in the question a share of the starting eggs or of the eggs that remain?'),
            explain: q('Nhóm hợp màu nở: 120 × 75% × 2/3 = 60 con. Nhóm khác màu nở: 120 × 40% × 2/3 = 32 con. Nhóm hợp màu nở nhiều hơn: 60 − 32 = 28 con.',
              'Matching group hatches: 120 × 75% × 2/3 = 60 chicks. Mismatched group hatches: 120 × 40% × 2/3 = 32 chicks. Difference: 60 − 32 = 28 chicks.')
          },
          {
            id: 'b8tc-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng của một ổ trứng cút ngoài đồng từ lúc vỏ trứng có đốm tới lúc cút con nở.',
              'Put the 5 stages of a wild quail nest in order from spots forming on the shell to chicks hatching.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 joined by arrows for ordering five stages.') },
            items: [
              { text: q('Sắc tố phủ lên vỏ trong bụng chim mẹ', 'Pigment coats the shell inside the mother quail') },
              { text: q('Chim mẹ đi tìm chỗ đất để đẻ', 'The mother searches for a ground spot to lay') },
              { text: q('Trứng nằm giữa lá khô cùng màu', 'Eggs rest among matching dry leaves') },
              { text: q('Quạ bay ngang mà không nhận ra', 'A crow flies past without noticing the eggs') },
              { text: q('Đủ ngày ấp, cút con mổ vỏ chui ra', 'After incubation, quail chicks pip out of the shells') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Sắc tố phủ lên vỏ trong bụng chim mẹ -> chim mẹ tìm chỗ đất để đẻ -> trứng nằm giữa lá khô cùng màu -> quạ bay ngang không nhận ra -> đủ ngày ấp, cút con mổ vỏ chui ra.',
              'Pigment coats shell -> hen finds laying spot -> eggs rest among dry leaves -> crow misses them -> chicks hatch after incubation.')
          },
          mc('b8tc-p6', 'real-world',
            q('Bảng bốn chỗ đẻ giả sử (giống màu 30 tới 85%, 1 tới 9 lượt quạ, chồn mỗi ngày): ổ trứng cần giống màu ít nhất 70% và không quá 3 lượt mỗi ngày. Chọn chỗ nào?',
              'Table of four supposed nest sites (30 to 85% color match, 1 to 9 predator visits per day): the nest needs at least 70% match and at most 3 visits daily. Which site?'),
            [
              [q('Chỗ A, vì đất giống màu đốm trứng tới 85%, cao nhất trong cả bốn chỗ', 'Site A, since 85% match is highest'),
                q('Chỗ A có 85% đạt mức ít nhất 70%, nhưng 9 lượt quạ, chồn mỗi ngày có không quá 3 lượt không?', 'Site A passes 70% with 85%, yet are 9 daily visits at most 3 visits?')],
              [q('Chỗ B, vì chỉ có 1 lượt quạ, chồn đi qua mỗi ngày, ít nhất bảng', 'Site B, because only 1 predator visit daily is the lowest in the table'),
                q('Chỗ B có 1 lượt đạt mức ít kẻ săn, nhưng giống màu 30% có đạt ít nhất 70% không?', 'Site B passes the 3-visit limit with 1, yet does 30% reach at least 70%?')],
              [q('Chỗ C, vì đạt cả hai mức: giống màu 78% (≥ 70%) và chỉ 2 lượt (≤ 3)', 'Site C, meeting both: 78% match (≥ 70%) and 2 visits (≤ 3)'),
                q('Chỗ C đạt cả hai điều kiện an toàn cho ổ trứng: giống màu 78% (≥ 70%) và 2 lượt/ngày (≤ 3).', 'Site C satisfies both safety rules: 78% match (≥ 70%) and 2 visits/day (≤ 3).'), true],
              [q('Chỗ D, vì mức giống màu 40% và 7 lượt đều nằm khoảng giữa bốn chỗ', 'Site D, since 40% match and 7 visits sit near the middle of the table'),
                q('So 40% với 70% và 7 lượt với 3 lượt xem Chỗ D có đạt điều kiện nào không?', 'Compare 40% with 70% and 7 visits with 3—does Site D meet either rule?')]
            ],
            q('Chỉ Chỗ C đạt cả hai yêu cầu: giống màu 78% (≥ 70%) và 2 lượt mỗi ngày (≤ 3). Chỗ A quá nhiều lượt (9), Chỗ B quá lệch màu (30%), Chỗ D không đạt cả hai.',
              'Only Site C meets both limits: 78% match (≥ 70%) and 2 visits/day (≤ 3). Site A has too many visits (9), B has too low a match (30%), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn chỗ đẻ giả sử: A 85% 9 lượt; B 30% 1 lượt; C 78% 2 lượt; D 40% 7 lượt.', 'Table of four supposed sites: A 85% 9 visits; B 30% 1 visit; C 78% 2 visits; D 40% 7 visits.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử quanh trứng cút: hai chuồng thả nền mất trứng khác nhau, thí nghiệm trứng giấy và câu hỏi của em nhỏ ngoài bờ ruộng.',
          'Three supposed cases around quail eggs: two open-floor pens losing eggs at different rates, a paper-egg test, and a kid spotting a field nest.'
        ),
        questions: [
          mc('b8tc-a1', 'real-world',
            q('Giả sử hai chuồng cút thả nền cùng số chim, cùng gần cây có quạ; chuồng trái trải trấu vàng nhạt mất 10 trứng/ngày, chuồng phải đất nâu lá khô mất 1–2 trứng. Nghi gì, kiểm sao?',
              'Suppose two open pens with equal hens sit near a crow tree; the left pen on pale yellow husks loses 10 eggs/day, the right on brown soil loses 1–2. Suspect and test?'),
            [
              [q('Nghi chim chuồng trái không biết giấu trứng; bắt đổi chim mới mà vẫn giữ y lớp trấu vàng nhạt', 'Suspect left hens hide poorly; replace hens while keeping pale yellow husks unchanged'),
                q('Đổi chim mà giữ nguyên chuồng thì con kiểm được điều gì? Con tìm xem hai chuồng khác nhau ở đâu.', 'What does swapping birds but keeping the pen let you test? Look for how the two pens differ.')],
              [q('Nghi nền trấu nhạt làm trứng đốm đậm lộ rõ; tuần sau đổi nền hai chuồng, giữ y thứ khác, đếm lại', 'Suspect pale husks expose dark eggs; swap pen floors next week, keep all else equal, recount'),
                q('Đổi nền hai chuồng cho nhau và giữ y mọi yếu tố khác kiểm chắc xem mất trứng do màu nền hay do vị trí.', 'Swapping the two floors with everything else fixed cleanly tests if floor color caused the losses.'), true],
              [q('Nghi chuồng phải có lá khô nên mùi lá đuổi quạ đi; rắc nước thơm lên trấu vàng rồi đếm lại', 'Suspect dry leaves repel crows by smell; spray scent on the pale husks and recount'),
                q('Quạ tìm trứng chủ yếu bằng mắt từ trên cây — cách nào tách thẳng ảnh hưởng của màu nền?', 'Crows hunt eggs mainly by sight from trees—what test directly checks the effect of floor color?')],
              [q('Nghi đàn quạ chỉ quen bay qua bên trái; dời cả hai chuồng sang chỗ khác mà không đổi màu nền', 'Suspect crows only fly left; move both pens elsewhere without changing either floor color'),
                q('Dời cả hai chuồng đi thì chỗ khác nhau giữa hai chuồng có thay đổi không?', 'If both pens move, does the difference between the two pens change at all?')]
            ],
            q('Nghi lớp trấu vàng nhạt làm trứng đốm đậm nổi bật trước mắt quạ. Kiểm bằng cách tuần sau hoán đổi nền hai chuồng cho nhau, giữ nguyên số chim và vị trí rồi đếm lại số trứng mất.',
              'Suspect pale yellow husks make dark-spotted eggs stand out to crows. Test by swapping the two pen floors next week while keeping bird count and location fixed, then recounting lost eggs.'),
            { svg: figA1, alt: q('Chuồng trái nền trấu vàng nhạt mất 10 trứng, chuồng phải đất nâu lá khô mất 1–2 trứng, hỏi nghi gì và kiểm sao.', 'Left pen on pale husks losing 10 eggs vs right pen on brown soil losing 1–2, asking suspect and test.') }),
          mc('b8tc-a2', 'real-world',
            q('Giả sử nhóm con làm trứng giấy để coi trứng có đốm hay trứng trơn khó tìm hơn trên bãi lá khô. So sao cho công bằng?',
              'Suppose your group makes paper eggs to test whether spotted or plain eggs are harder to find on dry leaves. How do you compare fairly?'),
            [
              [q('Làm trứng đốm nhỏ xíu giấu dưới lá dày, còn trứng trơn làm to hơn đặt ngay trên mặt lá', 'Make spotted eggs tiny under thick leaves and plain eggs larger right on top of leaves'),
                q('Đổi cả kích cỡ và độ che phủ thì sao biết khó tìm hơn là do đốm hay do trứng nhỏ hơn?', 'Changing size and cover mixes up the effect of spots with egg size and hiding depth.')],
              [q('Cho một bạn tự tay giấu cả hai loại trứng rồi chính bạn ấy đi tìm lại và bấm đồng hồ', 'Let one classmate hide both kinds of eggs and then search for them while timing'),
                q('Người tự giấu đã nhớ chỗ đặt trứng rồi — kết quả bấm giờ đó có công bằng cho hai loại không?', 'The person who hid the eggs already knows where they are—would that timing be fair?')],
              [q('Thả trứng đốm ở bãi lá khô trong râm, còn thả trứng trơn ở sân gạch ngoài nắng rồi so giờ', 'Scatter spotted eggs on shaded dry leaves and plain eggs on a sunny tiled yard, then compare'),
                q('Hai bãi nền và ánh sáng khác hẳn nhau thì có so được riêng vai trò của đốm trên trứng không?', 'Different grounds and lighting mix up background differences with the effect of egg spots.')],
              [q('Cùng cỡ, màu nền, số quả, bãi lá; giấu ngẫu nhiên, nhiều người tìm, bấm giờ vài lượt', 'Same size, base color, count, and leaf patch, hidden randomly, timed across several seekers and rounds'),
                q('Giữ giống cỡ, màu nền, số quả và bãi lá, giấu ngẫu nhiên và cho nhiều người tìm lặp lượt mới công bằng.', 'Matching size, base color, count, and patch with random hiding and multiple timed seekers is fair.'), true]
            ],
            q('Làm trứng giấy cùng cỡ, cùng màu nền, cùng số quả trên cùng bãi lá khô; giấu ngẫu nhiên, cho nhiều người chưa biết chỗ tìm có bấm giờ và lặp lại vài lượt.',
              'Make equal-sized paper eggs with the same base color and count on one dry-leaf patch; hide them randomly, time several seekers who did not watch, and repeat for several rounds.'),
            { svg: figA2, alt: q('Bãi đất nâu có lá khô đặt một trứng giấy đốm và một trứng giấy trơn cùng cỡ, hỏi so sao cho công bằng.', 'Brown soil with dry leaves holding one spotted and one plain paper egg of equal size, asking how to compare fairly.') }),
          {
            id: 'b8tc-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Ở bờ ruộng có ổ trứng chim đốm, mình lượm về nhà ấp đi!" Con trả lời em nhỏ thế nào?',
              'A younger child says: "There is a nest of speckled bird eggs by the field—let’s take them home to hatch!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ đòi lượm ổ trứng chim đốm ngoài bờ ruộng về ấp, hỏi con trả lời sao.', 'Neutral frame quoting a child wanting to take speckled field eggs home to hatch, asking how you reply.') },
            points: [
              q('Đừng đụng vào ổ: chim mẹ thường ở gần đó và sẽ quay lại ấp trứng.', 'Do not touch the nest: the mother bird is nearby and will return.'),
              q('Trứng rất khó thấy nên bước lui theo dấu chân cũ kẻo đạp bể ổ.', 'Eggs are hard to spot, so back away along your footsteps to avoid stepping on them.'),
              q('Đứng từ xa mà ngắm, không lấy trứng và không chỉ chỗ cho người bắt chim.', 'Watch quietly from afar; never take eggs or tell bird catchers where it is.')
            ],
            model: q(
              'Đừng đụng vô ổ trứng nha em! Chim mẹ thường nằm gần đó thôi, mình đi khỏi là nó quay lại ấp liền. Trứng đốm khó thấy lắm nên mình bước lui theo dấu chân cũ kẻo đạp trúng; mình đứng xa coi một chút rồi đi, không lấy trứng và không chỉ chỗ cho người bắt chim.',
              'Do not touch those eggs! The mother bird is usually nearby and will come back once we leave. Speckled eggs are hard to see, so let’s step back along our footprints so we do not crush any; we can look from afar and never take eggs or show bird catchers.'
            ),
            explain: q('Câu trả lời tốt nêu đủ ba ý: không đụng ổ vì chim mẹ sẽ quay lại; bước lui theo dấu chân cũ kẻo đạp trúng trứng khó thấy; đứng xa ngắm và không chỉ chỗ cho người bắt chim.',
              'A strong reply covers three points: leave the nest alone so the mother returns, back out along your footprints to avoid crushing camouflaged eggs, and watch from afar without telling bird catchers.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: xin người lớn 6 trứng cút mua ở chợ, xếp từ ít đốm tới nhiều đốm; đặt lần lượt lên giấy trắng rồi lên lá khô hay vải nâu, đứng xa 3 m, ghi quả nào khó thấy nhất trên từng nền; rửa tay xà bông xong viết 2 câu nối điều đó với chim cút đẻ trên đất.',
          'At-home task: ask an adult for 6 store-bought quail eggs and line them up from fewest to most spots; place them on white paper, then on dry leaves or brown cloth, step 3 m back, and note which egg is hardest to spot on each surface; wash hands with soap and write 2 sentences linking this to ground-nesting quail.'
        )
      },

      review: {
        cards: [
          { id: 'b8tc-r1', front: q('Đốm nâu đen trên vỏ trứng cút từ đâu mà có?', 'Where do the brown-black spots on a quail eggshell come from?'),
            back: q('Trước khi trứng ra ngoài, trong bụng chim mẹ, sắc tố nâu được phủ lên lớp vỏ ngoài thành đốm; mỗi chim mái có kiểu đốm gần như riêng.', 'Before laying, brown pigment coats the outer shell inside the hen; each quail hen tends to lay eggs with its own spot pattern.') },
          { id: 'b8tc-r2', front: q('Vì sao chim cút hoang cần lớp đốm nguỵ trang trên vỏ trứng?', 'Why do wild quail need speckled camouflage on their eggshells?'),
            back: q('Chim cút hoang đẻ ngay trên mặt đất giữa cỏ và lá khô; đốm đậm nhạt làm mắt quạ và thú săn mồi khó nhận ra đường viền tròn của trứng.', 'Wild quail lay right on the ground among grass and dry leaves; dark and light spots make it hard for crows and small predators to see the round egg outline.') },
          { id: 'b8tc-r3', front: q('Nghiên cứu trên tạp chí Current Biology (2013) cho thấy hai số thật nào về trứng cút?', 'What two real findings did the Current Biology (2013) quail egg study report?'),
            back: q('15 chim cút mái chọn chỗ trên bốn màu cát thì phần lớn trứng nằm ở nơi khó nhìn ra nhất; diện tích đốm phủ từ khoảng 19% tới 66% mặt vỏ.', 'Among 15 hens given four sand colors, most eggs were laid where hardest to spot; spots covered roughly 19% to 66% of the shell surface.') },
          { id: 'b8tc-r4', front: q('Chim cút mẹ có tự vẽ đốm đổi theo màu đất không?', 'Can a mother quail paint different spots to match the soil?'),
            back: q('Không: kiểu đốm gần như có sẵn của từng chim mái, chim mẹ chỉ chọn được chỗ đất phù hợp để đẻ trứng.', 'No: each hen’s spot pattern is largely fixed; the hen can only choose a matching spot on the ground to lay.') },
          { id: 'b8tc-r5', front: q('Cần nhớ quy tắc an toàn và bảo vệ động vật nào với trứng cút và ổ chim ngoài đồng?', 'What safety and wildlife rules apply to raw quail eggs and wild nests?'),
            back: q('Rửa tay xà bông sau khi cầm trứng sống, không ăn trứng sống; ngoài đồng không bắt chim, không lấy trứng và đứng xa quan sát.', 'Wash hands with soap after handling raw eggs, never eat raw eggs; outdoors, never catch wild birds or take eggs, and watch from afar.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
