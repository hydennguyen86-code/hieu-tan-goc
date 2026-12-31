/* Lesson: b8-stork-garden — Vườn cò: đất lành chim đậu, sao bụi tre lại héo? /
 * The egret garden: why does the bamboo wither where the birds settle?
 * Bài mở rộng phần Quần thể và Môi trường sống (KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-vk-why: b8vk-c1 b8vk-p1 b8vk-p2 b8vk-p3 b8vk-a1
 * - b8-vk-act: b8vk-c2 b8vk-p4 b8vk-p5 b8vk-p6 b8vk-a2 b8vk-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Mizota và cộng sự 2007, Japanese Journal of Ornithology, https://doi.org/10.2326/jjo.56.115 [trích]:
 *   đất dưới tổ vạc ngày 17 tháng 6 có 1290 mg/kg nitrogen dạng ammonium, đất không có tổ cùng ngày 90 mg/kg; chim đi thì lượng này giảm nhanh.
 * - Bogachev và cộng sự 2023, Frontiers in Environmental Science, https://www.frontiersin.org/journals/environmental-science/articles/10.3389/fenvs.2023.1197657/full [trích]:
 *   280 tổ diệc xám trên rừng thông; thông dưới các tổ đầu tiên chết, vùng tổ lan rộng dần ra vòng ngoài; phosphorus trong đất cao tới 10 lần.
 * - Breuning-Madsen và cộng sự 2010, https://doi.org/10.1080/00167223.2010.10669494 [trích]:
 *   đất dưới tổ chim cốc nhiều muối tan, có thể xếp là đất mặn.
 * - Kolb và cộng sự 2013, PLOS One, https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0061772 [trích]:
 *   đảo chim đã bỏ đi: nitrogen trở về ngang đảo thường, phosphorus vẫn cao gấp khoảng 10 lần.
 * - Báo Cần Thơ 2008, https://baocantho.com.vn/vuon-co-dang-keu-cuu--a19136.html [trích]:
 *   chim cò xây tổ nên cây cối chết dần, chủ vườn trồng thêm cây;
 *   Báo Cần Thơ 2023, https://baocantho.com.vn/ve-dep-thien-nhien-o-vuon-co-bang-lang-a158289.html [trích]: gần 17 000 mét vuông, khoảng 300 000 con.
 * - Độc Lạ Bình Dương, https://www.youtube.com/watch?v=_D9wzmZzS0A [xem]:
 *   người giữ vườn kể phân cò làm chết cây, năm nào cũng phải trồng lại; phân phủ trắng lá làm cây khó quang hợp.
 * - MinuteEarth, https://www.youtube.com/watch?v=ARU1WbtO7qQ [xem]:
 *   phân chim giàu nitrogen và phosphorus, là chất cây cần.
 * - Kiến thức chung: bụi ít tổ xanh hơn bụi quá dày tổ và đất trũng đọng muối tan lâu hơn bờ dốc.
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', BAMBOO = '#22c55e', BAMBOO_DARK = '#166534',
    YELLOW = '#ca8a04', SOIL = '#92400e', WATER = '#38bdf8', AMBER = '#f59e0b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m²|kg|g|mg|%|con|tổ|ô|hạt|câu|năm|tháng|đêm)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m²|kg|g|mg|%|birds?|nests?|cells?|beans?|sentences?|years?|months?|nights?)(?![a-z²])/g, '$1\u00a0$2');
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
  function path(d, stroke, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.3) + '"' : '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  function egret(x, y) {
    return path('M' + x + ',' + (y + 5) + ' V' + (y + 12) + ' M' + (x + 4) + ',' + (y + 5) + ' V' + (y + 12), INK, 1.2) +
      '<ellipse cx="' + (x + 2) + '" cy="' + (y + 2) + '" rx="7" ry="4" fill="#ffffff" stroke="' + INK + '" stroke-width="1.2"/>' +
      path('M' + (x + 7) + ',' + y + ' Q' + (x + 11) + ',' + (y - 6) + ' ' + (x + 8) + ',' + (y - 10), '#ffffff', 3) +
      path('M' + (x + 7) + ',' + y + ' Q' + (x + 11) + ',' + (y - 6) + ' ' + (x + 8) + ',' + (y - 10), INK, 1.1) +
      path('M' + (x + 9) + ',' + (y - 10) + ' L' + (x + 15) + ',' + (y - 9), AMBER, 1.8);
  }

  function clump(x, y, w, h, opts) {
    opts = opts || {};
    var s = rect(x, y, w, h, '#f8fafc', LINE, 1.6, 8);
    var gy = y + h - 24;
    s += rect(x + 1, gy, w - 2, 23, '#d6b28d', null);
    if (opts.dip) s += rect(x + Math.round(w * 0.25), gy - 2, Math.round(w * 0.5), 10, WATER, BLUE, 1.1, 3);
    if (opts.canal) s += rect(x + w - 34, gy, 33, 18, WATER, BLUE, 1, 2);
    var cx = x + Math.round(w * 0.5);
    s += path('M' + cx + ',' + gy + ' L' + (cx - 14) + ',' + (gy + 16) + ' M' + cx + ',' + gy + ' L' + (cx + 14) + ',' + (gy + 16), SOIL, 1.6);
    var leafCol = opts.weak ? YELLOW : BAMBOO;
    var stalkCol = opts.weak ? '#a3a332' : BAMBOO_DARK;
    [-16, 0, 16].forEach(function (dx) {
      var sx = cx + dx, topY = y + 32;
      s += path('M' + sx + ',' + gy + ' V' + topY, stalkCol, 3.6);
      s += path('M' + (sx - 2) + ',' + (gy - 22) + ' H' + (sx + 2) + ' M' + (sx - 2) + ',' + (gy - 46) + ' H' + (sx + 2), '#ffffff', 1.2);
      s += path('M' + sx + ',' + (topY + 12) + ' L' + (sx - 14) + ',' + (topY + 6) + ' L' + (sx - 4) + ',' + (topY + 16), leafCol, 2.6);
      s += path('M' + sx + ',' + (topY + 20) + ' L' + (sx + 14) + ',' + (topY + 14) + ' L' + (sx + 4) + ',' + (topY + 24), leafCol, 2.6);
    });
    var nN = opts.nests !== undefined ? opts.nests : 2;
    if (nN >= 1) s += path('M' + (cx - 22) + ',' + (y + 46) + ' Q' + (cx - 14) + ',' + (y + 52) + ' ' + (cx - 6) + ',' + (y + 46), SOIL, 3);
    if (nN >= 2) s += path('M' + (cx + 6) + ',' + (y + 42) + ' Q' + (cx + 14) + ',' + (y + 48) + ' ' + (cx + 22) + ',' + (y + 42), SOIL, 3);
    if (nN >= 3) s += path('M' + (cx - 8) + ',' + (y + 36) + ' Q' + cx + ',' + (y + 42) + ' ' + (cx + 8) + ',' + (y + 36), SOIL, 3);
    var nB = opts.birds !== undefined ? opts.birds : 2;
    if (nB >= 1) s += egret(cx - 22, y + 30);
    if (nB >= 2) s += egret(cx + 8, y + 26);
    if (nB >= 3) s += egret(cx - 6, y + 20);
    if (opts.specks) {
      for (var i = 0; i < 6; i++) {
        s += dot(cx - 16 + i * 6, gy - 2, 2.1, '#ffffff', LINE, 0.7);
        s += dot(cx - 14 + (i % 3) * 12, y + 54 + Math.floor(i / 3) * 14, 2.2, '#ffffff', LINE, 0.7);
      }
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    clump(14, 16, 174, 142, { nests: 3, birds: 3, specks: true, canal: true }) +
    clump(212, 16, 174, 142, { nests: 3, birds: 2, specks: true, weak: true, canal: true }) +
    lab(101, 190, 'đầu: xanh tốt', 'start: green', GREEN, 22) +
    lab(299, 190, 'sau: vàng lá', 'later: yellow', RED, 22) +
    same(200, 236, '?', RED, 26),
    250
  );

  var figBring = card(
    rect(18, 16, 364, 138, '#f8fafc', LINE, 1.6, 8) +
    rect(28, 108, 118, 36, '#bbf7d0', GREEN, 1.3, 4) +
    egret(76, 84) +
    go(152, 86, 214, 86, BLUE, 3.4) +
    clump(224, 24, 148, 122, { nests: 2, birds: 2, specks: true }) +
    lab(106, 190, 'ăn ngoài đồng', 'feed outside', GREEN, 22) +
    lab(296, 190, 'về vườn tre', 'back to trees', BLUE, 22),
    232
  );

  var figSalt = card(
    clump(18, 16, 364, 138, { nests: 3, birds: 2, specks: true, weak: true }) +
    lab(200, 190, 'nhiều muối tan → rễ khó hút', 'excess salts → hard uptake', RED, 22),
    232
  );

  var figShade = card(
    clump(18, 16, 364, 138, { nests: 3, birds: 3, specks: true, weak: true }) +
    lab(200, 190, 'phân che lá · cò bẻ que', 'coat shades · twigs snapped', CLAY_TEXT(), 22),
    232
  );
  function CLAY_TEXT() { return '#b45309'; }

  /* Exact prompt spec for figRealNum: box 1 y=62 h=58 text y=86; box 2 y=132 h=58 text y=154; height 208 */
  var figRealNum = card(
    lab(200, 26, 'Số đo thật ở vườn chim', 'Real bird-colony data', INK, 22) +
    rect(10, 62, 380, 146, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 102, 'tổ 1 290, ngoài 90 mg/kg', 'nest 1 290, away 90 mg/kg', BLUE, 22) +
    path('M24,134 H376', '#cbd5e1', 1.6) +
    lab(200, 174, '~17 000 m² · ~300 000 con', '~17 000 m² · ~300 000 birds', SOIL, 22),
    222
  );

  var figSummary = card(
    clump(18, 16, 364, 122, { nests: 3, birds: 3, specks: true, weak: true, canal: true }) +
    path('M200,152 V244', '#cbd5e1', 2) +
    lab(104, 176, 'dồn chất bổ', 'nutrients', BLUE, 22) +
    lab(296, 176, 'muối cản rễ', 'salts block', RED, 22) +
    lab(104, 220, 'che nắng lá', 'shade leaves', SOIL, 22) +
    lab(296, 220, 'hai chiều', 'two-way', GREEN, 22),
    258
  );

  var figC1 = card(
    clump(14, 16, 114, 138, { nests: 0, birds: 0 }) +
    clump(143, 16, 114, 138, { nests: 1, birds: 1 }) +
    clump(272, 16, 114, 138, { nests: 3, birds: 3, specks: true, weak: true }) +
    lab(71, 178, '0 tổ', '0 nests', INK, 22) +
    lab(200, 178, '10 tổ', '10 nests', GREEN, 22) +
    lab(329, 178, '200 tổ', '200 nests', RED, 22) +
    lab(200, 234, 'cùng phân cò, sao khác?', 'same droppings, why differ?', RED, 22),
    272
  );

  var figC2 = card(
    clump(18, 16, 364, 138, { nests: 3, birds: 3, specks: true, weak: true, canal: true }) +
    lab(200, 192, 'tre bắt đầu vàng: làm gì?', 'bamboo yellowing: do first?', RED, 22),
    234
  );

  var figP1 = card(
    rect(22, 18, 160, 136, '#ffffff', LINE, 1.6, 10) +
    lab(102, 54, '10 000 con', '10 000 birds', INK, 22) +
    lab(102, 108, '2 000 m²', '2 000 m²', BLUE, 22) +
    rect(218, 18, 160, 136, '#ffffff', LINE, 1.6, 10) +
    lab(298, 54, '12 000 con', '12 000 birds', INK, 22) +
    lab(298, 108, '6 000 m²', '6 000 m²', BLUE, 22) +
    lab(200, 196, 'vườn nào dễ yếu hơn?', 'which garden weakens?', RED, 22),
    238
  );

  var figP2 = card(
    rect(10, 18, 380, 136, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Cò làm tre héo nên hại,', 'Egrets harm bamboo, so', INK, 22) +
    lab(200, 108, 'đuổi hết thì tốt hơn?', 'chase all away for good?', INK, 22) +
    lab(200, 192, 'Phát nhầm ở đâu?', 'Where is Phat wrong?', RED, 22),
    234
  );

  var figP3 = card(
    clump(18, 16, 364, 138, { nests: 1, birds: 0, weak: true }) +
    lab(200, 192, 'cả đàn đi 3 năm: đất sao?', 'flock gone 3 years: soil?', RED, 22),
    234
  );

  var figP4 = card(
    rect(18, 18, 364, 138, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 54, '3 000 con · 20 g/đêm', '3 000 birds · 20 g/night', BLUE, 22) +
    lab(200, 108, '10% là nitrogen', '10% is nitrogen', SOIL, 22) +
    lab(200, 194, 'mỗi đêm bao nhiêu kg?', 'how many kg per night?', RED, 22),
    236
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
      ['A', '95%', '20%'],
      ['B', '40%', '98%'],
      ['C', '85%', '90%'],
      ['D', '70%', '60%']
    ];
    var s = lab(56, 28, 'Cách', 'Plan', SLATE, 22) +
      lab(178, 28, 'Tre xanh', 'Green', SLATE, 22) +
      lab(318, 28, 'Cò ở lại', 'Egrets', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 62;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="plan-row" data-plan="' + r[0] + '"') +
        same(56, y0 + 36, r[0], INK, 22) +
        same(178, y0 + 36, r[1], INK, 22) +
        same(318, y0 + 36, r[2], INK, 22);
    });
    return card(s + lab(200, 326, '≥ 80% và ≥ 75%: ?', '≥ 80% & ≥ 75%: ?', RED, 22), 366);
  })();

  var figA1 = card(
    lab(104, 28, 'chỗ trũng', 'low dip', INK, 22) +
    lab(296, 28, 'bờ dốc', 'slope', INK, 22) +
    clump(14, 60, 174, 120, { nests: 2, birds: 2, weak: true, dip: true }) +
    clump(212, 60, 174, 120, { nests: 2, birds: 2, canal: true }) +
    lab(200, 212, 'cùng số tổ: nghi gì?', 'same nests: suspect?', RED, 22),
    252
  );

  var figA2 = card(
    rect(24, 18, 156, 114, '#ffffff', LINE, 1.8, 10) +
    rect(220, 18, 156, 114, '#ffffff', LINE, 1.8, 10) +
    rect(82, 82, 40, 36, '#b45309', INK, 1.5, 4) +
    path('M102,82 V42', BAMBOO_DARK, 3.2) +
    rect(278, 82, 40, 36, '#b45309', INK, 1.5, 4) +
    path('M298,82 V42', BAMBOO_DARK, 3.2) +
    lab(102, 158, 'chậu A', 'pot A', INK, 22) +
    lab(298, 158, 'chậu B', 'pot B', INK, 22) +
    lab(200, 216, 'thử công bằng sao?', 'fair test how?', RED, 22),
    256
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Cò về nhiều là sướng rồi,', 'Lots of egrets is great,', INK, 22) +
    lab(200, 104, 'sao chủ vườn còn lo?', 'why does keeper worry?', INK, 22) +
    lab(200, 186, 'Con trả lời bạn sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altBring = q('Cò trắng kiếm ăn ngoài cánh đồng xanh rồi bay về đậu trên bụi tre trong vườn, mang theo chất dinh dưỡng.', 'White egrets feed in green fields and fly back to roost in garden bamboo, bringing nutrients in.');
  var altSalt = q('Bụi tre có nhiều đốm trắng trên lá và đất nâu dưới rễ, lá ngả vàng vì đất nhiều muối tan làm rễ khó hút nước.', 'Bamboo clump with white specks on leaves and brown soil, yellowing because excess soluble salts hinder roots.');
  var altShade = q('Cò đậu dày trên ngọn tre, phân phủ trắng lá che ánh sáng và nhiều que bị bẻ làm tổ.', 'Egrets perched densely on bamboo tips, droppings shading leaves and twigs broken for nests.');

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
    id: 'b8-stork-garden',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng quần thể và môi trường sống: đất lành chim đậu, sao đúng những bụi tre cò thích nhất lại vàng lá?',
      'Extension on populations and habitat: why do the very bamboo clumps egrets favour start turning yellow?'
    ),
    terms: [
      q('quần thể', 'population'),
      q('mật độ', 'density'),
      q('môi trường sống', 'habitat'),
      q('nhân tố sinh thái', 'ecological factor'),
      q('chất dinh dưỡng', 'nutrients'),
      q('muối tan', 'soluble salts'),
      q('quang hợp', 'photosynthesis')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Độc Lạ Bình Dương', verified: '2026-12-31', title: q('Vườn cò Bằng Lăng: người giữ vườn kể chuyện cò và cây', 'Bang Lang egret garden: its keeper on the birds and the trees (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=_D9wzmZzS0A' },
      { kind: 'video', lang: 'en', source: 'MinuteEarth', verified: '2026-12-31', title: q('Trong phân chim có gì mà cây cần? (tiếng Anh)', 'The bird poop that changed the world'), url: 'https://www.youtube.com/watch?v=ARU1WbtO7qQ' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Chiều ở vườn cò Bằng Lăng, Cần Thơ, cò bay về trắng ngọn tre, kêu ran cả vườn. Sáng ra lá tre lấm tấm trắng. Vài năm sau, đúng những bụi cò thích nhất lại vàng lá và ông chủ vườn phải lo trồng thêm cây.',
          'At dusk in Bang Lang egret garden, Can Tho, white egrets fill the bamboo tips. By morning leaves are speckled white. Years later, the birds’ favourite clumps turn yellow and the keeper must plant more.'
        ),
        prompt: q(
          'Vì sao chính những bụi tre cò về đậu đông nhất lại dễ vàng lá và yếu đi?',
          'Why do the very bamboo clumps where egrets roost most densely turn yellow and weaken?'
        ),
        figure: {
          svg: figHook,
          alt: q('Trái: bụi tre ban đầu xanh tốt có cò đậu. Phải: vài năm sau lá ngả vàng và thưa hơn, kèm dấu hỏi.', 'Left: green bamboo with roosting egrets at first. Right: yellowed sparser leaves later, with a question mark.')
        },
        options: [
          { text: q('Đàn cò nặng tới mức đè gãy hết rễ tre dưới mặt đất khiến cây không đứng nổi', 'The flock is so heavy it crushes the underground roots so the bamboo cannot stand') },
          { text: q('Phân cò dồn dày làm đất thừa muối tan, che nắng lá và cò còn bẻ que làm tổ', 'Thick droppings pack soil with soluble salts, shade leaves, and birds snap twigs') },
          { text: q('Phân chim là chất độc hoàn toàn khiến hễ chạm một giọt vào lá là tre chết ngay', 'Bird droppings are pure poison that kills any bamboo clump on a single drop') }
        ],
        answer: 1,
        reveal: q(
          'Cò ăn ngoài đồng rồi về vườn ngủ nên phân dồn rất dày dưới gốc tre. Đất quá nhiều muối tan làm rễ khó hút nước, phân phủ lá che ánh sáng, thêm cò bẻ que làm tổ nên tre dần yếu.',
          'Egrets feed in fields and roost in the garden, piling droppings under bamboo. Excess soluble salts hinder roots from taking water, droppings shade leaves, and birds snap twigs for nests.'
        )
      },

      explore: {
        intro: q(
          'Bụi tre mẫu giả sử nằm giữa vườn, có khá nhiều tổ và lá đã hơi vàng; các ca ở trò 1 đều là giả sử. Con đoán trước rồi mới xem kết quả.',
          'The supposed baseline clump sits mid-garden with many nests and slightly yellow leaves; game 1 cases are supposed. Guess first, then see the result.'
        ),
        widget: 'b8-stork-garden/lab',
        tasks: [
          { id: 'b8vk-t1', auto: true, text: q('Mở Bụi tre khoẻ hơn hay yếu hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is the bamboo clump healthier or weaker? Get 4 cases right on the first guess.') },
          { id: 'b8vk-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8vk-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao đổi bảng cổng hay sơn chòi không đổi sức tre, còn mưa to rửa lá lại đổi?', 'Answer for yourself, then tick: why do a gate sign or hut paint change nothing while heavy rain does?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cò mang gì từ cánh đồng về vườn tre?', 'What do egrets bring from the fields to the bamboo?'),
            items: [
              { svg: figBring, alt: altBring,
                text: q('Cò kiếm cá, tép ngoài đồng rồi tối về vườn ngủ, dồn **chất dinh dưỡng** vào một mảnh vườn nhỏ.', 'Egrets feed in wide fields and roost at night, concentrating **nutrients** into one small garden.') },
              { svg: figSalt, alt: altSalt,
                text: q('Phân có nitrogen, phosphorus và nhiều **muối tan**; đất quá nhiều muối tan khiến rễ khó hút nước dù đất ướt.', 'Droppings hold nitrogen, phosphorus and **soluble salts**; too much salt makes water uptake hard even in wet soil.') },
              { svg: figShade, alt: altShade,
                text: q('Lớp phân che nắng làm lá **quang hợp** kém; cò còn bẻ que làm tổ. Tre và cò tác động hai chiều.', 'Droppings shade leaves, slowing **photosynthesis**; birds snap twigs too. Bamboo and egrets affect each other.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Tre héo vì cò nặng quá? Không: mỗi con cò chỉ chừng nửa kilôgam, thân tre dẻo đỡ được cả đàn.', 'Do heavy birds crush the bamboo? No: an egret weighs about half a kilogram, and springy bamboo can hold the flock.') },
          {
            type: 'check',
            question: mc('b8vk-c1', 'explain',
              q('Giả sử ba bụi tre giống nhau: bụi 0 tổ, bụi 10 tổ, bụi 200 tổ. Sau hai năm bụi 10 tổ xanh nhất, bụi 200 tổ vàng lá. Vì sao?',
                'Suppose three identical clumps have 0, 10, and 200 nests. After two years, 10 nests is greenest while 200 nests turns yellow. Why?'),
              [
                [q('Bụi 10 tổ được tưới kĩ hơn, còn bụi 200 tổ rậm quá nên nước tưới không tới gốc', 'The 10-nest clump got watered better, while the 200-nest clump was too thick for water'),
                  q('Đề nói ba bụi giống nhau, chỉ khác số tổ. Số tổ nhiều lên thì thứ gì rơi xuống đất nhiều lên?', 'The clumps are the same except for nests. With more nests, what lands on the soil more?')],
                [q('Cò ở bụi 200 tổ ăn loại cá khác nên phân bị biến thành chất độc hại cây tre', 'Birds in the 200-nest clump eat different fish that turn droppings into poison'),
                  q('Đề nói cùng là phân cò — sự khác nhau giữa 10 tổ và 200 tổ là loại phân hay lượng phân?', 'The prompt says it is the same droppings — what differs between 10 and 200 nests?')],
                [q('Lượng vừa đủ nuôi tre xanh tốt, còn dồn quá dày làm thừa muối và che nắng lá', 'Modest droppings supply nutrients, while heavy buildup adds too much salt and shade'),
                  q('Lượng phân vừa phải giúp tre đủ chất, còn quá dày làm đất thừa muối tan và che nắng lá.', 'Moderate droppings feed the bamboo, whereas heavy buildup overloads salts and shades leaves.'), true],
                [q('Bụi 200 tổ già hơn nên vàng lá trước, còn phân cò không liên quan gì tới lá', 'The 200-nest clump was older and yellowed first; droppings had nothing to do with it'),
                  q('Ba bụi giống nhau từ đầu, cả tuổi cũng vậy. Bụi 10 tổ còn xanh hơn bụi 0 tổ, vì sao nhỉ?', 'The clumps started alike, age included. The 10-nest clump even beat the 0-nest one; why?')]
              ],
              q('Cùng một loại phân cò: ở mức vừa phải (10 tổ), nitrogen và phosphorus giúp tre xanh tốt hơn; nhưng khi dồn quá dày (200 tổ), muối tan làm rễ khó hút nước, phân che lá và cò bẻ nhiều cành.',
                'The same droppings help in moderation (10 nests add nutrients), yet at 200 nests excess soluble salts hinder roots, droppings shade leaves, and birds snap twigs.'),
              { svg: figC1, alt: q('Ba bụi tre có 0 tổ, 10 tổ xanh tốt và 200 tổ vàng lá, hỏi vì sao cùng phân cò mà kết quả khác.', 'Three clumps with 0 nests, 10 green nests, and 200 yellowed nests, asking why the same droppings give different results.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật và nhiều nhân tố trong vườn', 'Real measurements and multiple factors in the garden'),
            items: [
              { svg: figRealNum, alt: q('Hai khung số đo thật: đất dưới tổ vạc có 1 290 so với 90 mg mỗi kg ngoài tổ; vườn cò Bằng Lăng gần 17 000 mét vuông, khoảng 300 000 con.', 'Two real-data boxes: 1 290 vs 90 mg/kg under nests; Bang Lang garden about 17 000 m2 and 300 000 birds.'),
                text: q('Đất dưới tổ vạc: 1 290 mg/kg nitrogen (ngoài tổ 90); Bằng Lăng ~17 000 m², ước ~300 000 con.', 'Under heron nests: 1 290 mg/kg nitrogen (90 away); Bang Lang ~17 000 m², est. ~300 000 birds.') },
              { svg: figBring, alt: altBring,
                text: q('Ngoài cò, **môi trường sống** còn chịu **nhân tố sinh thái** khác như ngập lũ và tuổi cây tre.', 'Beyond birds, the **habitat** also faces other **ecological factors** like floods and bamboo age.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Con số 300 000 là đếm từng con? Không: đó là số chủ vườn ước chừng, mỗi tờ báo ghi một khác.', 'Was 300 000 counted bird by bird? No: it is the keeper’s estimate, and each newspaper gives a different one.') },
          {
            type: 'check',
            question: mc('b8vk-c2', 'real-world',
              q('Giả sử sắp hết mùa làm tổ, một góc vườn cò đậu dày và tre bắt đầu vàng. Việc nào nên làm trước?',
                'Suppose nesting season is almost over, one corner is crowded and bamboo begins yellowing. What should be done first?'),
              [
                [q('Trồng sẵn cụm tre mới ở khoảnh trống gần đó để đàn cò có chỗ giãn ra dần', 'Plant new bamboo clumps in nearby open space so the flock can spread out'),
                  q('Tạo thêm chỗ đậu mới giúp giảm mật độ ở góc đang quá tải mà vẫn giữ được đàn cò.', 'Adding new bamboo lowers density in the overloaded corner while keeping the flock safe.'), true],
                [q('Bón thêm thật nhiều phân đạm vào gốc các bụi tre vàng cho lá mau xanh trở lại', 'Add extra nitrogen fertiliser around the yellow clumps to green them up quickly'),
                  q('Đất dưới góc cò đậu dày đang thiếu nitrogen hay đang thừa quá nhiều muối tan rồi?', 'Is soil under crowded nests short on nitrogen, or already overloaded with soluble salts?')],
                [q('Đốn bỏ ngay các bụi tre vàng trong lúc trên ngọn vẫn còn nhiều cò non chưa bay', 'Cut down the yellowing clumps immediately while unfledged chicks are still in nests'),
                  q('Đốn cây khi còn cò non trên tổ sẽ gây nguy hiểm trực tiếp cho đàn chim non.', 'Felling trees while chicks remain in nests directly endangers the young birds.')],
                [q('Đốt pháo thật to quanh vườn để đuổi sạch đàn cò bay đi nơi khác không quay lại', 'Set off loud firecrackers around the garden to drive the entire flock away forever'),
                  q('Đuổi hết đàn cò làm mất cả vườn chim, trong khi vấn đề chỉ là mật độ dồn quá dày một góc.', 'Chasing the whole flock away destroys the sanctuary when the real issue is local crowding.')]
              ],
              q('Trồng sẵn cụm tre mới ở khoảnh trống giúp đàn cò có chỗ giãn ra, giảm quá tải ở góc cũ mà không hại cò non. Không bón thêm phân đạm vào đất đang thừa muối.',
                'Planting new bamboo nearby gives birds room to spread out and eases crowding without harming chicks. Never add more fertiliser to already salt-heavy soil.'),
              { svg: figC2, alt: q('Bụi tre có nhiều cò đậu và lá bắt đầu ngả vàng cạnh mương nước, hỏi nên làm gì trước.', 'Crowded bamboo clump starting to yellow beside a canal, asking what to do first.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không chạm phân chim, chim non, tổ chim; đi vườn cùng người lớn, đội nón, giữ khoảng cách, nói khẽ; rửa tay sau khi về.', 'Do not touch droppings, chicks or nests; visit with adults, wear a hat, keep distance, speak softly; wash hands after.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: cò dồn dinh dưỡng về vườn, muối tan cản rễ, phân che lá và bẻ que, tác động hai chiều.', 'Summary of four points: nutrients pile up, salts hinder roots, droppings shade leaves and break twigs, two-way effect.') },
        keyPoints: [
          { svg: figBring, alt: altBring, text: q('Cò kiếm ăn ngoài đồng, mang chất dinh dưỡng dồn về vườn.', 'Egrets feed in fields and concentrate nutrients in the garden.') },
          { svg: figSalt, alt: altSalt, text: q('Đất quá nhiều muối tan khiến rễ tre khó hút nước.', 'Excess soluble salts make it hard for roots to absorb water.') },
          { svg: figShade, alt: altShade, text: q('Phân phủ lá che ánh sáng; cò còn bẻ que làm tổ.', 'Droppings shade leaves; egrets also snap twigs to build nests.') },
          { svg: figRealNum, alt: q('Số đo thật: nitrogen dưới tổ cao gấp hơn mười lần ngoài tổ.', 'Real data: nitrogen under nests is over ten times higher than away.'), text: q('Tre cho cò chỗ ở; cò lại làm đổi môi trường sống.', 'Bamboo shelters egrets; egrets in turn reshape their habitat.') }
        ],
        links: [
          { lesson: 'b8-populations-communities', note: q('Nối bài Quần thể và Quần xã: mật độ cá thể quyết định mức độ quá tải của mảnh vườn.', 'Links to Populations and communities: population density determines how heavily a patch is loaded.') },
          { lesson: 'b8-ecological-factors', note: q('Nối bài Nhân tố sinh thái: ánh sáng, muối trong đất, lũ và sinh vật cùng tác động lên cây.', 'Links to Ecological factors: light, soil salts, floods and living organisms act together on plants.') }
        ]
      },

      practice: {
        questions: [
          mc('b8vk-p1', 'connect',
            q('Nối Quần thể: giả sử vườn trái 10 000 con trên 2 000 m², vườn phải 12 000 con trên 6 000 m², đất cây như nhau. Vườn nào dễ yếu hơn, vì sao?',
              'Link to Populations: suppose the left garden has 10 000 birds on 2 000 m² and the right has 12 000 on 6 000 m², same trees and soil. Which weakens faster, and why?'),
            [
              [q('Vườn phải dễ yếu hơn vì tổng số cò 12 000 con lớn hơn 10 000 con ở vườn trái', 'The right garden weakens faster because 12 000 total birds exceeds 10 000 on the left'),
                q('Vườn phải rộng gấp ba lần vườn trái — hãy tính xem mỗi mét vuông có mấy con cò?', 'The right garden is three times wider — how many birds share each square metre?')],
              [q('Vườn trái dễ yếu hơn vì mật độ 5 con/m² cao hơn hẳn 2 con/m² ở vườn phải', 'The left garden weakens faster because 5 birds/m² exceeds 2 birds/m² on the right'),
                q('Tính mật độ: 10 000 / 2 000 = 5 con/m², lớn hơn 12 000 / 6 000 = 2 con/m².', 'Check density: 10 000 / 2 000 = 5 birds/m², higher than 12 000 / 6 000 = 2 birds/m².'), true],
              [q('Hai vườn có sức tre hệt nhau vì cả hai đều có trên mười nghìn con cò đậu ngủ', 'Both gardens weaken equally because both host over ten thousand roosting birds'),
                q('Cùng trên mười nghìn con nhưng rải rộng gấp ba thì lượng phân trên mỗi gốc tre có như nhau không?', 'With triple the space, does each bamboo clump receive the same droppings per square metre?')],
              [q('Vườn phải dễ yếu hơn vì diện tích 6 000 m² quá rộng nên mưa không đủ rửa sạch phân', 'The right garden weakens faster because 6 000 m² is too wide for rain to rinse'),
                q('Mưa rơi đều trên cả diện tích — vườn rộng hơn làm phân dồn đặc hơn hay trải loãng hơn?', 'Rain falls across the whole area — does a larger area pack droppings thicker or thinner?')]
            ],
            q('Vườn trái có mật độ 10 000 : 2 000 = 5 con/m², cao gấp 2,5 lần vườn phải (12 000 : 6 000 = 2 con/m²). Mật độ càng dày thì phân và muối tan dồn trên mỗi gốc tre càng lớn.',
              'The left garden has 10 000 / 2 000 = 5 birds/m², 2.5 times denser than the right (12 000 / 6 000 = 2 birds/m²). Higher density packs more droppings and salts per clump.'),
            { svg: figP1, alt: q('Hai khung trung tính: trái 10 000 con trên 2 000 m2; phải 12 000 con trên 6 000 m2, hỏi vườn nào dễ yếu hơn.', 'Two neutral boxes: left 10 000 birds on 2 000 m2; right 12 000 birds on 6 000 m2, asking which weakens faster.') }),
          mc('b8vk-p2', 'find-error',
            q('Bạn Phát nói: "Cò làm tre héo, vậy cò là loài có hại, đuổi hết đi thì thiên nhiên tốt hơn." Phát nhầm ở đâu?',
              'Phat says: "Egrets wither bamboo, so egrets are harmful pests; chasing them all away helps nature." Where is Phat wrong?'),
            [
              [q('Cò không hề làm ảnh hưởng gì tới tre; tre vàng hoàn toàn chỉ do đất xấu sẵn', 'Egrets do not affect bamboo at all; yellowing comes solely from poor native soil'),
                q('Đất dưới tổ có lượng nitrogen cao gấp hơn mười lần đất ngoài tổ — cò có tác động không?', 'Soil under nests has over ten times the nitrogen outside — do egrets really have no effect?')],
              [q('Cò chỉ có hại cho tre, nên đuổi ra ngủ hẳn ngoài đồng trống là cả hai cùng khoẻ', 'Egrets harm only bamboo, so chasing them to sleep in open fields helps everyone'),
                q('Giữa đồng trống không cây, cò lấy chỗ nào để đậu ngủ và làm tổ?', 'In an open field with no trees, where would egrets roost and build nests?')],
              [q('Phát nói đúng, vì loài nào làm cây yếu đi thì đều là loài có hại cho thiên nhiên', 'Phat is right, since any species that weakens a plant is harmful to nature'),
                q('Hươu gặm cành, sâu ăn lá cũng làm cây yếu bớt. Rừng thiếu hẳn chúng thì có tốt hơn không?', 'Deer browse twigs and caterpillars eat leaves too. Would a forest be better with none of them?')],
              [q('Cò không phải loài có hại; tre chỉ héo khi đàn cò đậu dồn quá dày vào một chỗ', 'Egrets are not pests; bamboo only withers when birds crowd too thick in one spot'),
                q('Cò là một mắt xích tự nhiên ăn côn trùng, cá nhỏ; chỉ khi mật độ dồn quá dày một chỗ tre mới yếu.', 'Egrets are part of nature eating insects and small prey; bamboo weakens only when overcrowded.'), true]
            ],
            q('Cò không phải loài có hại: cò ăn côn trùng, cá tép ngoài đồng và là một phần của tự nhiên. Tre chỉ yếu khi đàn cò dồn mật độ quá dày ở một chỗ hẹp.',
              'Egrets are not pests: they eat field insects and small prey as part of nature. Bamboo weakens only when roosting density gets too high in a small patch.'),
            { svg: figP2, alt: q('Khung ghi câu nói của bạn Phát cò làm tre héo nên có hại đuổi hết thì tốt hơn kèm dấu hỏi.', 'Frame quoting Phat that egrets are harmful pests to chase away, with a question mark.') }),
          mc('b8vk-p3', 'what-if',
            q('Giả sử năm nay cả đàn cò dời sang vườn khác; ba năm sau đất dưới bụi tre cũ có thể ra sao?',
              'Suppose the entire flock moves to another garden this year; three years later, what might the soil under the old bamboo be like?'),
            [
              [q('Nitrogen có thể giảm dần nhờ mưa rửa và cây hút, cây con mọc lại chậm, còn phosphorus vẫn cao lâu hơn', 'Nitrogen drops via rain as saplings return slowly, yet phosphorus stays high for longer'),
                q('Nghiên cứu ở đảo chim bỏ hoang cho thấy nitrogen giảm nhanh, còn phosphorus giữ mức cao lâu hơn nhiều.', 'Studies of abandoned colonies show nitrogen drops quickly while phosphorus stays elevated much longer.'), true],
              [q('Chỉ sau một trận mưa đầu tiên, cả nitrogen lẫn phosphorus lập tức về y như đất chưa từng có cò', 'After just the very first rain shower, both nitrogen and phosphorus instantly return to normal'),
                q('Mưa rửa trôi nitrogen khá nhanh, nhưng phosphorus bám đất có biến mất ngay sau một cơn mưa không?', 'Rain washes nitrogen down quickly, yet does phosphorus vanish after a single shower?')],
              [q('Đất vẫn thừa đủ thứ y như lúc còn cò, vì chất đã ngấm xuống thì không đi đâu được nữa', 'The soil stays exactly as overloaded as before, because whatever soaked in can never leave'),
                q('Mưa thấm qua đất, rễ cây hút lên: hai việc ấy có lấy bớt chất trong đất không?', 'Rain seeps through soil and roots draw from it: do these two take anything away?')],
              [q('Nitrogen và phosphorus cùng giảm nhanh như nhau, vì mưa rửa chất nào cũng dễ như nhau', 'Nitrogen and phosphorus drop equally fast, because rain washes every substance away equally'),
                q('Phosphorus bám vào hạt đất chặt hơn. Vậy mưa rửa hai chất có nhanh như nhau không?', 'Phosphorus clings to soil grains more tightly. So does rain wash both away equally fast?')]
            ],
            q('Khi đàn cò rời đi, nitrogen trong đất có thể giảm dần nhờ mưa rửa trôi và cây hút, cây con mọc lại từ từ; tuy nhiên phosphorus thường còn ở mức cao lâu hơn chứ đất không trở lại như cũ ngay.',
              'After the flock leaves, soil nitrogen can fall via rain and plant uptake as saplings slowly return, though phosphorus stays high much longer rather than resetting at once.'),
            { svg: figP3, alt: q('Bụi tre cũ không còn cò đậu trên ngọn, kèm dấu hỏi đất sau 3 năm ra sao.', 'Old bamboo clump with no egrets left, with a question mark on soil after 3 years.') }),
          {
            id: 'b8vk-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử vườn nhỏ có 3 000 con cò. Mỗi con để lại 20 g phân khô mỗi đêm, trong phân có 10% nitrogen. Mỗi đêm vườn nhận bao nhiêu kilôgam nitrogen?',
              'Suppose a small garden holds 3 000 egrets. Each leaves 20 g dry droppings per night containing 10% nitrogen. How many kilograms of nitrogen does the garden receive each night?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 3 000 con cò, 20 g phân khô mỗi đêm, 10 phần trăm nitrogen, hỏi mỗi đêm bao nhiêu kg.', 'Box showing 3 000 birds, 20 g/night, 10 percent nitrogen, asking kg per night.') },
            answer: 6, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 60, feedback: q('Đó là tổng khối lượng phân khô tính theo kg; con đã nhân thêm 10% nitrogen chưa?', 'That is total dry droppings in kg; have you taken 10% for nitrogen yet?') },
              { value: 6000, feedback: q('Con tính ra số gam nitrogen rồi; đề hỏi đơn vị là kilôgam (1 kg = 1 000 g) nhé?', 'You found grams of nitrogen; does the prompt ask for kilograms (1 kg = 1 000 g)?') },
              { value: 54, feedback: q('Con đang tính 90% phần còn lại của phân; đề hỏi riêng 10% nitrogen cơ mà?', 'You computed the remaining 90% of droppings; does the prompt ask for the 10% nitrogen?') }
            ],
            wrongFeedback: q('Kiểm lại ba bước: tính tổng gam phân của cả đàn, đổi sang kg, rồi lấy 10% lượng phân đó?', 'Recheck three steps: total grams of droppings, convert to kg, then take 10% of that mass?'),
            hint: q('Nhân 3 000 với 20 g rồi đổi ra kg (chia 1 000), sau đó tính 10% của kết quả nhé?', 'Multiply 3 000 by 20 g, convert to kg (divide by 1 000), then take 10% of that?'),
            explain: q('Tổng phân khô mỗi đêm là 3 000 · 20 = 60 000 g = 60 kg. Lượng nitrogen mỗi đêm là 60 · 10% = 6 kg.',
              'Total dry droppings per night is 3 000 · 20 = 60 000 g = 60 kg. Nitrogen per night is 60 · 10% = 6 kg.')
          },
          {
            id: 'b8vk-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng đưa chất dinh dưỡng từ ngoài cánh đồng xuống tới rễ bụi tre trong vườn cò.',
              'Put the 5 stages in order showing how nutrients move from the fields down to bamboo roots in the garden.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Cò ăn cá, tép ngoài đồng', 'Egrets eat fish and shrimp in the fields') },
              { text: q('Cò bay về đậu kín ngọn tre', 'Egrets fly back and crowd the bamboo tips') },
              { text: q('Phân rơi xuống lá và mặt đất', 'Droppings fall onto leaves and the ground') },
              { text: q('Mưa hoà chất trong phân ngấm xuống đất', 'Rain dissolves substances in droppings into soil') },
              { text: q('Rễ tre gặp chất vừa ngấm xuống', 'Bamboo roots meet the dissolved substances') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Cò ăn cá, tép ngoài đồng rồi bay về đậu kín ngọn tre; phân rơi xuống lá và đất; mưa hoà chất ngấm xuống để rễ tre gặp.',
              'Egrets feed in fields and fly back to roost; droppings fall onto leaves and ground; rain dissolves substances into soil where roots meet them.')
          },
          mc('b8vk-p6', 'real-world',
            q('Bảng bốn cách giữ vườn giả sử sau ba năm: chủ vườn cần tre xanh ít nhất 80% và cò ở lại ít nhất 75%. Chọn cách nào?',
              'Table of four supposed garden plans after three years: the keeper needs at least 80% green bamboo and at least 75% egrets staying. Which plan fits?'),
            [
              [q('Cách A, vì tre còn xanh tới 95% là cao nhất trong cả bốn cách thử nghiệm', 'Plan A, keeping 95% green bamboo, the highest greenery of all four'),
                q('Cách A tre rất xanh thật, nhưng tỉ lệ cò ở lại 20% có đạt mốc ít nhất 75% không?', 'Plan A keeps trees very green, yet does 20% egrets staying meet the 75% goal?')],
              [q('Cách B, vì tỉ lệ cò ở lại tới 98%, giữ được gần trọn đàn cò trong vườn', 'Plan B, keeping 98% of the egrets, nearly the whole flock in the garden'),
                q('Cách B giữ được nhiều cò thật, nhưng tre xanh chỉ còn 40% có đạt mốc 80% không?', 'Plan B keeps almost all birds, yet does 40% green bamboo meet the 80% goal?')],
              [q('Cách C, vì tre xanh 85% và cò ở lại 90%, đạt cả hai điều kiện đặt ra', 'Plan C, with 85% green bamboo and 90% egrets staying, meeting both targets'),
                q('Cách C đạt cả hai mốc: tre xanh 85% (≥ 80%) và cò ở lại 90% (≥ 75%).', 'Plan C passes both targets: 85% green bamboo (≥ 80%) and 90% egrets staying (≥ 75%).'), true],
              [q('Cách D, vì tre xanh 70% và cò ở lại 60% cân đối ở khoảng giữa bảng', 'Plan D, with 70% green bamboo and 60% egrets staying in the middle'),
                q('So 70% với mốc 80% và 60% với mốc 75% xem cách D có đạt điều kiện nào không?', 'Compare 70% with 80% and 60% with 75% — does Plan D meet either target?')]
            ],
            q('Chỉ cách C đạt cả hai điều kiện: tre xanh 85% (≥ 80%) và cò ở lại 90% (≥ 75%). A mất quá nhiều cò (20%), B tre héo quá nửa (40%), D trượt cả hai.',
              'Only Plan C meets both targets: 85% green bamboo (≥ 80%) and 90% egrets staying (≥ 75%). A loses most birds (20%), B loses over half the bamboo (40%), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn cách giữ vườn giả sử A, B, C, D: A 95 và 20 phần trăm; B 40 và 98 phần trăm; C 85 và 90 phần trăm; D 70 và 60 phần trăm.', 'Table of four supposed garden plans: A 95% and 20%; B 40% and 98%; C 85% and 90%; D 70% and 60%.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về bụi tre chỗ trũng, phép thử lượng phân trên tre con và nỗi lo của chủ vườn cò.',
          'Three supposed cases on a low-lying bamboo clump, a fair test on young bamboo, and why a garden keeper worries.'
        ),
        questions: [
          mc('b8vk-a1', 'real-world',
            q('Giả sử hai bụi tre cùng tuổi, cùng số tổ. Bụi trái ở chỗ trũng đọng nước mưa lại vàng lá; bụi phải ở bờ dốc thoát nước vẫn xanh. Nghi gì và kiểm sao?',
              'Suppose two same-age clumps have equal nests. The left in a low dip holding rainwater yellows; the right on a draining slope stays green. What to suspect and check?'),
            [
              [q('Nghi bụi trái thiếu ánh sáng vì mọc thấp hơn bờ dốc vài tấc; chặt bớt ngọn bụi phải cho bằng nhau', 'Suspect the left clump lacks light from sitting slightly lower; trim the right clump to match'),
                q('Chênh nhau vài tấc đất không che hết nắng ngọn tre, mà điểm khác rõ nhất là nước đọng lại chỗ trũng.', 'A slight height dip does not block sunlight at the tips; pooled water in the dip is the key clue.')],
              [q('Nghi cò bụi trái ăn nhiều hơn nên thải nhiều hơn; đếm lại số tổ hai bụi suốt một tuần rồi so', 'Suspect the left birds eat and drop more; recount the nests in both clumps for a week, then compare'),
                q('Số tổ đã đếm và bằng nhau rồi. Mưa xong, nước ở hai chỗ đi đâu, chất tan đi đâu?', 'The nests were counted and match. After rain, where do the water and dissolved stuff go in each spot?')],
              [q('Nghi đất bờ dốc thiếu nước nên tre phải tự giữ lá xanh; chặn mương cho nước ngập cả bụi phải', 'Suspect the slope lacks water so bamboo stays green; dam the ditch to flood the right clump'),
                q('Chặn nước cho ngập bụi phải dễ làm muối tan đọng thêm ở đó thay vì giúp kiểm tra nguyên nhân.', 'Flooding the right clump risks trapping soluble salts there rather than testing the cause safely.')],
              [q('Nghi chất tan từ phân đọng ở chỗ trũng; nhờ người lớn lấy đất cùng độ sâu hai chỗ đo muối tan', 'Suspect dissolved salts pooled in the dip; have an adult test both soils for salts at equal depth'),
                q('Nước mưa ở chỗ trũng cạn dần để lại muối tan tích tụ; lấy đất cùng độ sâu đo muối tan giúp kiểm chứng.', 'Evaporating water in the dip leaves soluble salts behind; equal-depth soil tests verify this.'), true]
            ],
            q('Cùng số tổ nhưng ở chỗ trũng nước mưa đọng rồi cạn dần khiến chất tan từ phân tích tụ lại quanh rễ. Kiểm bằng cách nhờ người lớn lấy đất cùng độ sâu ở hai chỗ rồi đo lượng muối tan để so.',
              'With equal nests, rainwater pooling and evaporating in the dip concentrates soluble salts from droppings. Have an adult sample equal soil depths at both spots and compare soluble salts.'),
            { svg: figA1, alt: q('Trái: bụi tre vàng lá ở chỗ trũng có nước đọng; phải: bụi tre xanh ở bờ dốc cạnh mương, kèm dấu hỏi.', 'Left: yellowed bamboo in a low dip with pooled water; right: green bamboo on a draining slope, with a question mark.') }),
          mc('b8vk-a2', 'real-world',
            q('Giả sử một nhà nghiên cứu muốn biết lượng phân cò nhiều hay ít ảnh hưởng tre con ra sao. Bày phép thử thế nào cho công bằng?',
              'Suppose a researcher wants to test how different amounts of egret droppings affect young bamboo. How should they set up a fair test?'),
            [
              [q('Bón nhiều phân cho tre con trồng ngoài nắng gắt và bón ít phân cho tre trồng trong bóng râm', 'Give heavy droppings to sunlit saplings and light droppings to shaded saplings'),
                q('Đổi cả lượng nắng lẫn lượng phân thì sao biết tre vàng do phân nhiều hay do nắng gắt?', 'Changing both sunlight and droppings hides which factor caused any difference.')],
              [q('Giữ cùng loại tre, chậu, đất, nước, nắng; chỉ đổi lượng phân (có nhóm không bón), nhiều chậu, đo cây', 'Use same bamboo, pots, soil, water, sun; vary only dropping amount (plus zero group), multiple pots, measure'),
                q('Giữ mọi nhân tố khác như nhau, có nhóm đối chứng không bón và lặp lại nhiều chậu giúp kết quả công bằng.', 'Holding every other factor constant, including a zero-dropping control and multiple pots, makes a fair test.'), true],
              [q('Chỉ trồng đúng hai chậu tre con, chậu này bón ít chậu kia bón nhiều rồi nhìn màu lá sau ba ngày', 'Grow just two pots, one low and one high droppings, and eyeball leaf colour after three days'),
                q('Chỉ hai chậu và ba ngày chưa đủ loại trừ sai khác ngẫu nhiên và chưa có nhóm không bón để so.', 'Just two pots over three days cannot rule out chance and lacks an unfertilised control.')],
              [q('Chọn tre con giống to cho chậu bón ít và tre con giống nhỏ cho chậu bón nhiều rồi đo chiều cao', 'Pick a tall bamboo variety for low droppings and a small variety for high droppings, then measure height'),
                q('Dùng hai giống tre khác nhau ngay từ đầu thì phép đo chiều cao còn công bằng nữa không?', 'Using two different bamboo varieties from the start spoils any fair height comparison.')]
            ],
            q('Phép thử công bằng phải giữ cùng loại tre, cùng chậu, đất, nước, nắng; chỉ đổi lượng phân (có nhóm không bón); mỗi mức nhiều chậu; đo chiều cao và đếm lá vàng.',
              'A fair test keeps bamboo type, pots, soil, water and sunlight identical, varies only dropping amounts with a zero-dropping control across multiple pots, and measures height and yellow leaves.'),
            { svg: figA2, alt: q('Hai chậu tre con trung tính chậu A và chậu B, kèm dấu hỏi cách thử công bằng.', 'Two neutral young bamboo pots A and B, with a question mark on setting up a fair test.') }),
          {
            id: 'b8vk-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Bạn con hỏi: "Chủ vườn được cò về nhiều là sướng rồi, sao còn phải lo?" Con trả lời bạn thế nào?',
              'A friend asks: "Getting so many egrets sounds wonderful — why does the garden keeper still worry?" How do you answer?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi câu hỏi Cò về nhiều là sướng rồi sao chủ vườn còn lo kèm dấu hỏi.', 'Neutral frame quoting Lots of egrets is great why does keeper worry, with a question mark.') },
            points: [
              q('Cò về đông nhưng dồn vào mảnh vườn nhỏ làm phân phủ lá và đất thừa muối tan.', 'Crowding a small garden coats leaves with droppings and overloads soil with salts.'),
              q('Cò còn bẻ que làm tổ nên bụi tre héo dần, chủ vườn phải trồng thay cây mới.', 'Egrets also snap twigs so clumps wither, forcing the keeper to replant bamboo.'),
              q('Nếu không chăm và trồng thêm tre, vườn mất chỗ đậu thì đàn cò cũng bỏ đi.', 'Without replanting and care, losing bamboo perches will make the flock leave too.')
            ],
            model: q(
              'Cò về nhiều vui thật, nhưng dồn quá đông vào mảnh vườn nhỏ thì phân phủ lá che nắng, đất thừa muối tan làm rễ khó hút nước, thêm cò bẻ que nên tre cứ héo dần. Nếu chủ vườn không lo trồng thêm tre giữ chỗ ở thì tre chết, đàn cò cũng bỏ đi mất.',
              'Lots of egrets are lovely, yet crowding a small garden shades leaves, packs soil with soluble salts so roots struggle, and breaks twigs until bamboo withers. If the keeper does not keep planting new bamboo, the trees die and the flock leaves too.'
            ),
            explain: q('Câu trả lời cần chỉ ra cò dồn quá đông làm tre yếu (phân che lá, thừa muối tan, bẻ que) và nếu không trồng thêm cây giữ chỗ ở thì vườn mất tre, đàn cò cũng không ở lại.',
              'A complete reply explains that heavy crowding weakens bamboo (shaded leaves, excess salts, broken twigs) and without replanting, losing bamboo means losing the flock too.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (không cần phân chim): vẽ một mảnh vườn 10 ô trên 10 ô; rải 30 hạt đậu làm cò, lượt đầu dồn vào 6 ô, lượt sau trải đều 30 ô; đếm số hạt đông nhất trong một ô, tô đậm ô ấy; viết 2 câu xem cách nào dễ làm một bụi tre quá tải.',
          'At-home task (no bird droppings needed): draw a 10-by-10 garden grid; scatter 30 beans as egrets — first crowded into 6 squares, next spread over 30 squares; count the highest beans in one square, shade it, and write 2 sentences on which way overloads a clump.'
        )
      },

      review: {
        cards: [
          { id: 'b8vk-r1', front: q('Vì sao đất dưới tổ cò trong vườn lại giàu chất dinh dưỡng hơn đất ngoài vườn?', 'Why is soil under egret nests much richer in nutrients than open ground?'),
            back: q('Cò kiếm cá, tép, côn trùng ngoài cánh đồng rộng rồi tối về ngủ trong vườn nên chất dinh dưỡng từ cả đồng dồn về mảnh vườn nhỏ qua phân.', 'Egrets feed across wide fields and roost in the garden, concentrating field nutrients into a small patch through their droppings.') },
          { id: 'b8vk-r2', front: q('Ba nguyên nhân chính nào làm bụi tre có cò đậu quá dày bị vàng lá và yếu đi?', 'What three main reasons make overcrowded bamboo clumps yellow and weaken?'),
            back: q('Đất quá nhiều muối tan làm rễ khó hút nước dù đất ướt; lớp phân trắng phủ lá che ánh sáng giảm quang hợp; và cò bẻ que, đạp ngọn làm tổ.', 'Excess soluble salts hinder roots even in wet soil; white droppings shade leaves and slow photosynthesis; birds snap twigs and trample tips.') },
          { id: 'b8vk-r3', front: q('Tại sao nói mối quan hệ giữa tre và đàn cò là tác động hai chiều?', 'Why is the relationship between bamboo and egrets a two-way effect?'),
            back: q('Bụi tre cho đàn cò chỗ ngủ và làm tổ, nhưng đàn cò lại làm biến đổi chính môi trường sống (đất, ánh sáng trên lá, cành) của bụi tre.', 'Bamboo gives egrets shelter and nesting sites, while egrets alter that very habitat (soil salts, leaf light, and branches).') },
          { id: 'b8vk-r4', front: q('Khi so hai vườn cò, vì sao không chỉ nhìn tổng số cò mà phải xem mật độ?', 'When comparing two egret gardens, why check density instead of total birds alone?'),
            back: q('Mật độ (số con trên mỗi mét vuông) mới cho biết phân và áp lực làm tổ dồn đặc tới mức nào trên từng bụi tre.', 'Density (birds per square metre) shows how heavily droppings and nesting pressure load each bamboo clump.') },
          { id: 'b8vk-r5', front: q('Khi đi thăm vườn chim cùng người lớn, cần giữ những quy tắc an toàn nào?', 'What safety rules matter when visiting a bird sanctuary with adults?'),
            back: q('Không chạm vào phân chim, chim non hay tổ chim; đội nón, giữ khoảng cách, nói khẽ và rửa tay sạch sau khi về.', 'Never touch droppings, chicks or nests; wear a hat, keep distance, speak softly, and wash hands afterwards.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
