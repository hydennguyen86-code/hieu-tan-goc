/* Lesson: b8-cattle-egret — Cò đi theo trâu: bắt rận giúp hay kiếm ăn ké? /
 * The egret and the buffalo: helper, or just following lunch?
 * Bài mở rộng phần Quần thể, quần xã (KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-cz-why: b8cz-c1 b8cz-p1 b8cz-p2 b8cz-p3 b8cz-a1
 * - b8-cz-act: b8cz-c2 b8cz-p4 b8cz-p5 b8cz-p6 b8cz-a2 b8cz-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Grubb 1976, The Wilson Bulletin, https://digitalcommons.usf.edu/wilson_bulletin/vol88/iss1/17 [trích]:
 *   đo tháng 8 năm 1974 ở Mỹ; cò riêng một con bò 2,0 con mồi và 28,2 bước mỗi phút; chung bò 0,8 và 34,0; đi một mình 0,6 và 44,3; cò giữ chỗ gần đầu bò.
 * - Mukherjee 2000, Zoos Print Journal, https://doi.org/10.11609/jott.zpj.15.10.331-3 [trích]:
 *   ở Gujarat, Ấn Độ: 83% cò đứng gần đầu gia súc; 2,06 con mồi mỗi phút khi ở gần đầu; theo máy cày 2,68.
 * - Kour 2012, https://doi.org/10.5897/ijbc11.105 [trích]:
 *   ở Jammu, Ấn Độ: cò theo trâu nhiều nhất; được mồi do trâu khuấy cỏ, và có bắt ve trên da gia súc.
 * - Heatwole 1965, https://doi.org/10.1016/0003-3472(65)90075-8 [trích]:
 *   cò theo bò được nhiều thức ăn hơn và tốn khoảng hai phần ba sức.
 * - Hoang Dã V365, https://www.youtube.com/watch?v=qNymDNZjGD0 [xem]:
 *   cò ruồi ăn gì; ve chỉ là phần rất nhỏ trong dạ dày cò; bảng đếm mồi năm 1976; cò theo máy cày.
 * - Wild Coexist CTTV, https://www.youtube.com/watch?v=4ilAngktmJo [xem một phần]:
 *   trâu làm côn trùng bật khỏi cỏ; bên được lợi chủ yếu là cò.
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', BUFFALO = '#475569', GRASS = '#22c55e', BEAK = '#eab308', HOPPER = '#22c55e';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (con|phút|bước|giờ|câu)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (prey|min|steps?|hours?|sentences?)(?![a-z²])/g, '$1\u00a0$2');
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
  function path(d, stroke, sw, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  function grassRow(y, tall, x1, x2) {
    var h = tall ? 22 : 6, a = x1 || 24, b = x2 || 376;
    var s = rect(a, y, b - a, 8, '#bbf7d0', GREEN, 1, 3);
    for (var x = a + 10; x <= b - 10; x += 16) {
      s += path('M' + x + ',' + y + ' L' + (x - 2) + ',' + (y - h), GRASS, 2);
    }
    return s;
  }

  function buffalo(cx, cy, lying) {
    if (lying) {
      return rect(cx - 40, cy - 6, 76, 30, BUFFALO, LINE, 1.8, 12) +
        rect(cx + 28, cy - 4, 22, 18, BUFFALO, LINE, 1.6, 5) +
        path('M' + (cx + 34) + ',' + (cy - 4) + ' Q' + (cx + 42) + ',' + (cy - 16) + ' ' + (cx + 28) + ',' + (cy - 14), '#cbd5e1', 2.8);
    }
    return rect(cx - 42, cy - 26, 76, 38, BUFFALO, LINE, 1.8, 10) +
      rect(cx + 28, cy - 10, 22, 18, BUFFALO, LINE, 1.6, 5) +
      path('M' + (cx + 34) + ',' + (cy - 10) + ' Q' + (cx + 44) + ',' + (cy - 22) + ' ' + (cx + 30) + ',' + (cy - 20), '#cbd5e1', 2.8) +
      path('M' + (cx - 30) + ',' + (cy + 12) + ' L' + (cx - 30) + ',' + (cy + 34) +
        ' M' + (cx - 16) + ',' + (cy + 12) + ' L' + (cx - 16) + ',' + (cy + 34) +
        ' M' + (cx + 10) + ',' + (cy + 12) + ' L' + (cx + 10) + ',' + (cy + 34) +
        ' M' + (cx + 22) + ',' + (cy + 12) + ' L' + (cx + 22) + ',' + (cy + 34), BUFFALO, 3.6);
  }

  function egret(cx, cy, flip) {
    var dir = flip ? -1 : 1;
    return path('M' + (cx - 3) + ',' + (cy + 5) + ' L' + (cx - 3) + ',' + (cy + 24) +
      ' M' + (cx + 3) + ',' + (cy + 5) + ' L' + (cx + 3) + ',' + (cy + 24), SLATE, 1.8) +
      path('M' + (cx - 12 * dir) + ',' + (cy + 3) + ' Q' + cx + ',' + (cy - 9) + ' ' + (cx + 12 * dir) + ',' + (cy + 1) +
        ' Q' + cx + ',' + (cy + 12) + ' ' + (cx - 12 * dir) + ',' + (cy + 3) + ' Z', LINE, 1.4, '#ffffff') +
      path('M' + (cx + 7 * dir) + ',' + (cy - 2) + ' L' + (cx + 10 * dir) + ',' + (cy - 12), LINE, 2.8) +
      '<circle cx="' + (cx + 10 * dir) + '" cy="' + (cy - 14) + '" r="4.5" fill="#ffffff" stroke="' + LINE + '" stroke-width="1.3"/>' +
      path('M' + (cx + 14 * dir) + ',' + (cy - 15) + ' L' + (cx + 22 * dir) + ',' + (cy - 13) + ' L' + (cx + 14 * dir) + ',' + (cy - 11) + ' Z', BEAK, 1.1, BEAK);
  }

  function hopper(cx, cy) {
    return path('M' + cx + ',' + (cy - 5) + ' L' + (cx + 8) + ',' + cy + ' L' + cx + ',' + (cy + 5) + ' L' + (cx - 8) + ',' + cy + ' Z', GREEN, 1.2, HOPPER) +
      path('M' + (cx - 10) + ',' + (cy + 10) + ' Q' + (cx - 4) + ',' + (cy - 2) + ' ' + (cx - 2) + ',' + (cy + 2), GREEN, 1.6);
  }

  function tractor(cx, cy) {
    return rect(cx - 44, cy - 22, 62, 32, '#ef4444', LINE, 1.8, 5) +
      rect(cx - 34, cy - 42, 30, 20, '#fca5a5', LINE, 1.5, 4) +
      '<circle cx="' + (cx - 24) + '" cy="' + (cy + 16) + '" r="14" fill="#334155" stroke="' + LINE + '" stroke-width="1.6"/>' +
      '<circle cx="' + (cx + 10) + '" cy="' + (cy + 20) + '" r="10" fill="#334155" stroke="' + LINE + '" stroke-width="1.6"/>';
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    grassRow(124, true) +
    buffalo(154, 88, false) +
    egret(256, 98, true) +
    hopper(222, 76) +
    lab(200, 168, 'cò mổ xuống cỏ sát mõm', 'pecks grass near muzzle', GREEN, 22) +
    same(200, 218, '?', RED, 26),
    240
  );

  var figEgret = card(
    grassRow(124, true) +
    egret(168, 96, false) +
    hopper(248, 86) +
    lab(200, 168, 'cò ruồi mỏ vàng, ăn mồi', 'yellow beak, eats bugs', INK, 22),
    210
  );

  var figFlush = card(
    grassRow(124, true) +
    buffalo(144, 88, false) +
    hopper(224, 72) +
    hopper(248, 60) +
    egret(284, 98, true) +
    lab(200, 168, 'trâu khuấy cỏ, mồi bật', 'buffalo flushes insects', GREEN, 22),
    210
  );

  var figRel = card(
    rect(14, 44, 178, 72, '#f8fafc', GREEN, 1.8, 10) +
    rect(208, 44, 178, 72, '#f8fafc', SLATE, 1.8, 10) +
    lab(103, 86, 'cò có lợi', 'egret gains', GREEN, 22) +
    lab(297, 86, 'trâu ít đổi', 'buffalo same', SLATE, 22) +
    lab(200, 162, 'quan hệ một bên lợi', 'one-sided benefit', INK, 22),
    204
  );

  var figRealNum = card(
    lab(200, 26, 'Đo trên bò ở Mỹ (1974)', 'US cattle count (1974)', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', GREEN, 1.8, 10) +
    lab(200, 86, 'Theo bò: 2,0 · 28 bước', 'With cow: 2.0 · 28 steps', GREEN, 22) +
    rect(10, 132, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 154, 'Một mình: 0,6 · 44 bước', 'Alone: 0.6 · 44 steps', BLUE, 22),
    208
  );

  var figSummary = card(
    grassRow(112, true) +
    buffalo(150, 78, false) +
    egret(256, 86, true) +
    hopper(222, 66) +
    path('M200,136 V242', '#cbd5e1', 2) +
    lab(100, 166, 'trâu khuấy cỏ', 'stirs grass', BUFFALO, 22) +
    lab(300, 166, 'côn trùng lộ', 'bugs jump', GREEN, 22) +
    lab(100, 218, 'cò đỡ tốn sức', 'saves energy', BLUE, 22) +
    lab(300, 218, 'trâu ít đổi', 'buffalo same', SLATE, 22),
    260
  );

  var figC1 = card(
    grassRow(124, true, 16, 186) +
    buffalo(84, 88, false) +
    egret(158, 98, true) +
    grassRow(124, true, 214, 384) +
    buffalo(282, 98, true) +
    egret(352, 98, true) +
    lab(100, 164, 'trâu đi gặm', 'grazing', GREEN, 22) +
    lab(300, 164, 'trâu nằm yên', 'lying still', SLATE, 22) +
    lab(200, 226, 'sao bắt gấp ba lần?', 'why triple the catch?', RED, 22),
    264
  );

  var figC2 = card(
    grassRow(124, true) +
    buffalo(144, 88, false) +
    egret(244, 98, true) +
    rect(318, 74, 12, 50, '#78350f', LINE, 1.2) +
    '<circle cx="324" cy="58" r="22" fill="#22c55e" stroke="' + LINE + '" stroke-width="1.4"/>' +
    lab(200, 168, 'muốn cò về bãi nhiều hơn', 'draw more egrets here', INK, 22) +
    lab(200, 228, 'chọn cách nào?', 'which plan fits?', RED, 22),
    266
  );

  var figP1 = card(
    rect(24, 36, 164, 78, '#f8fafc', LINE, 1.6, 8) +
    rect(212, 36, 164, 78, '#f8fafc', LINE, 1.6, 8) +
    lab(106, 82, 'bên A: lợi', 'side A: +', GREEN, 22) +
    lab(294, 82, 'bên B: 0', 'side B: 0', SLATE, 22) +
    lab(200, 162, 'cặp nào giống cò – trâu?', 'which pair matches?', RED, 22),
    206
  );

  var figP2 = card(
    rect(12, 18, 376, 134, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Cò sống nhờ rận trâu,', 'Egrets live on ticks,', INK, 22) +
    lab(200, 108, 'hết rận là cò đói?', 'no ticks means hungry?', INK, 22) +
    lab(200, 190, 'Tí nhầm ở đâu?', 'Where is Ti wrong?', RED, 22),
    232
  );

  var figP3 = card(
    grassRow(124, true) +
    tractor(146, 92) +
    egret(344, 98, false) +
    lab(200, 168, 'chỉ còn máy cày xới đất', 'only tractors plough', INK, 22) +
    lab(200, 228, 'cò có theo không?', 'will egrets follow?', RED, 22),
    266
  );

  var figP4 = card(
    rect(10, 18, 380, 134, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 56, '180 mồi · trâu: 2/phút', '180 prey · buffalo: 2/min', GREEN, 22) +
    lab(200, 108, 'đi một mình: 0,6 mồi/phút', 'alone: 0.6 prey/min', BLUE, 22) +
    lab(200, 192, 'đỡ được bao nhiêu phút?', 'how many minutes saved?', RED, 22),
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
      ['A', '2,4', '38'],
      ['B', '0,7', '12'],
      ['C', '1,9', '15'],
      ['D', '1,1', '26']
    ];
    var s = lab(56, 28, 'Bãi', 'Site', SLATE, 22) +
      lab(178, 28, 'Mồi/phút', 'Prey/min', SLATE, 22) +
      lab(318, 28, 'Bước/mồi', 'Steps/prey', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 62, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-way="' + r[0] + '" data-prey="' + r[1] + '" data-step="' + r[2] + '"') +
        same(56, y0 + 38, r[0], INK, 22) +
        lab(178, y0 + 24, r[1], r[1].replace(',', '.'), INK, 22) +
        same(318, y0 + 38, r[2], INK, 22);
    });
    return card(s + lab(200, 354, '≥ 1,5 mồi và ≤ 20 bước: ?', '≥ 1.5 prey & ≤ 20 steps: ?', RED, 22), 394);
  })();

  var figA1 = card(
    grassRow(124, true, 16, 186) +
    buffalo(78, 88, false) +
    egret(148, 98, true) +
    egret(172, 98, true) +
    grassRow(124, false, 214, 384) +
    buffalo(292, 88, false) +
    lab(100, 164, 'cỏ cao', 'tall grass', GREEN, 22) +
    lab(300, 164, 'cỏ thưa', 'sparse grass', SLATE, 22) +
    lab(200, 224, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    262
  );

  var figA2 = card(
    rect(24, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(220, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    buffalo(84, 86, false) +
    egret(152, 94, true) +
    buffalo(272, 86, false) +
    egret(334, 94, true) +
    egret(358, 94, true) +
    lab(102, 162, 'nhóm A', 'group A', INK, 22) +
    lab(298, 162, 'nhóm B', 'group B', INK, 22) +
    lab(200, 220, 'quan sát công bằng sao?', 'fair watch how?', RED, 22),
    260
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Cò trả ơn trâu bằng', 'Egret repays buffalo', INK, 22) +
    lab(200, 106, 'cách bắt rận giúp?', 'by picking its ticks?', INK, 22) +
    lab(200, 188, 'Con giải thích sao?', 'How do you explain?', '#334155', 22),
    226
  );

  var altEgret = q('Cò ruồi trắng mỏ vàng đứng trên bãi cỏ xanh, phía trước có con châu chấu xanh lá bật lên.', 'White yellow-billed cattle egret standing on green grass with a green grasshopper hopping ahead.');
  var altFlush = q('Con trâu xám đen cúi đầu gặm cỏ làm hai con châu chấu bật lên, cò ruồi đứng sát đầu trâu chờ bắt.', 'Dark-grey buffalo grazing grass, flushing two green grasshoppers while a cattle egret waits near its head.');
  var altRel = q('Hai khung biểu diễn quan hệ: bên trái cò có lợi, bên phải trâu gần như ít đổi.', 'Two relationship boxes: left egret gains, right buffalo nearly unchanged.');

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
    id: 'b8-cattle-egret',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng quần xã: cò mỏ vàng đi sát mõm trâu đang gặm cỏ để bắt rận hay kiếm ăn ké?',
      'Extension on communities: yellow-billed egrets trot beside grazing buffalo to clean ticks or follow lunch?'
    ),
    terms: [
      q('quần xã', 'community'),
      q('quần thể', 'population'),
      q('loài', 'species'),
      q('quan hệ giữa các loài', 'species interaction'),
      q('thức ăn', 'food'),
      q('năng lượng', 'energy')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hoang Dã V365', verified: '2026-12-31', title: q('Cò ruồi trên lưng trâu: bắt rận hay bắt thứ gì khác?', 'Egrets on buffalo: catching ticks or something else? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=qNymDNZjGD0' },
      { kind: 'video', lang: 'en', source: 'Wild Coexist CTTV', verified: '2026-12-31', title: q('Cò có thật sự dọn sạch cho trâu không? (tiếng Anh)', 'Is the cattle egret really cleaning that buffalo?'), url: 'https://www.youtube.com/watch?v=4ilAngktmJo' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Chiều về quê, con thấy đàn trâu gặm cỏ trên đê, mấy con cò trắng mỏ vàng lon ton sát mõm trâu. Ngoại nói cò bắt rận cho trâu, nhưng con nhìn mãi thấy chúng toàn mổ xuống cỏ.',
          'Back in the village, buffalo graze on the dyke with yellow-billed white egrets trotting right by their muzzles. Grandma says they pick ticks, yet you see them pecking mostly into the grass.'
        ),
        prompt: q(
          'Vì sao đàn cò lại bám sát ngay chỗ đầu con trâu đang gặm cỏ?',
          'Why do the egrets crowd right beside the head of a grazing buffalo?'
        ),
        figure: {
          svg: figHook,
          alt: q('Trâu xám đen cúi đầu gặm cỏ làm châu chấu xanh bật lên, cò trắng mỏ vàng đứng sát mõm trâu mổ xuống cỏ, kèm dấu hỏi.', 'Grey buffalo grazing and flushing a green grasshopper while a yellow-billed egret waits by its muzzle, plus question mark.')
        },
        options: [
          { text: q('Cò muốn mổ chung những ngọn cỏ non mềm ngay trước miệng con trâu', 'Egrets want to share tender grass shoots right in front of the buffalo’s mouth') },
          { text: q('Trâu đi gặm làm côn trùng trong cỏ bật ra, cò dễ thấy và mổ kịp', 'Grazing buffalo flush hidden insects so egrets spot and catch them') },
          { text: q('Cò chỉ mượn bóng râm của cái đầu trâu để đứng tránh nắng chiều trên đê', 'Egrets only borrow the shadow of the buffalo’s head to stay out of the afternoon sun') }
        ],
        answer: 1,
        reveal: q(
          'Trâu nặng mấy trăm kí vừa đi vừa gặm làm cỏ rung mạnh, khiến châu chấu và dế ẩn trong cỏ giật mình bật lên, giúp cò ruồi nhìn thấy và mổ ngay.',
          'Heavy grazing buffalo shake tall grass with every step, startling hidden grasshoppers and crickets into jumping out where egrets can snap them up.'
        )
      },

      explore: {
        intro: q(
          'Cảnh mẫu giả sử: một con cò đi riêng với một con trâu đang gặm ở bãi cỏ vừa; các ca trò 1 đều là giả sử. Đoán trước rồi xem kết quả.',
          'Supposed baseline: one egret alone with one grazing buffalo on medium grass; game 1 cases are supposed. Guess first, then see.'
        ),
        widget: 'b8-cattle-egret/lab',
        tasks: [
          { id: 'b8cz-t1', auto: true, text: q('Mở Cò bắt được nhiều hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the egret catch more or fewer? Get 4 cases right on the first guess.') },
          { id: 'b8cz-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8cz-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao đổi màu dây buộc trâu không đổi số mồi cò bắt, còn thêm cò giành chung lại đổi?', 'Answer for yourself, then tick: why does changing rope color leave the catch unchanged while adding a rival egret changes it?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Trên bãi cỏ chuyện gì đang diễn ra?', 'What happens on the grassy pasture?'),
            items: [
              { svg: figEgret, alt: altEgret,
                text: q('Đó là cò ruồi, nặng chừng nửa kí, thích đồng cỏ hơn là lội nước.', 'This is a cattle egret, about half a kilo, preferring meadows over wading.') },
              { svg: figEgret, alt: altEgret,
                text: q('**Thức ăn** chính của cò ruồi là châu chấu, dế; thỉnh thoảng thêm nhện, ếch nhái nhỏ.', 'Cattle egrets feed mainly on grasshoppers and crickets, plus occasional spiders or small frogs.') },
              { svg: figFlush, alt: altFlush,
                text: q('Côn trùng đứng yên trong cỏ cao rất khó thấy; con nào bật động là lộ ngay.', 'Still insects hide well in tall grass, but any movement gives them away immediately.') },
              { svg: figFlush, alt: altFlush,
                text: q('Trâu nặng mấy trăm kí vừa đi vừa gặm khiến cỏ rung theo từng bước chân.', 'A heavy buffalo walking and grazing shakes the grass with every step.') },
              { svg: figRel, alt: altRel,
                text: q('Trong **quần xã**, hai **loài** sống cạnh nhau có thể một bên lợi, bên kia ít đổi.', 'In a **community**, two **species** living side by side can help one while leaving the other unchanged.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cò trắng nào ngoài đồng cũng là một loài? Không: cò ruồi nhỏ, cổ ngắn, mỏ vàng và thích bãi cỏ hơn cò lội nước.', 'Are all white egrets one species? No: cattle egrets are smaller, short-necked, yellow-billed meadow hunters.') },
          {
            type: 'check',
            question: mc('b8cz-c1', 'explain',
              q('Giả sử cùng bãi cỏ sáng đó: cò trái đi cạnh trâu đang gặm, cò phải đứng cạnh trâu nằm dưới bóng cây; sau 1 giờ cò trái bắt gấp ba. Vì sao?',
                'Suppose on one meadow that morning, left egret follows a grazing buffalo while right egret stands by a resting buffalo; after 1 hour left catches triple. Why?'),
              [
                [q('Con trâu nằm dưới bóng cây đuổi hết châu chấu bay sang phía con trâu đang đi gặm', 'The resting buffalo under the tree chased all grasshoppers over to the grazing one'),
                  q('Con trâu nằm yên một chỗ có tự đuổi được đàn châu chấu chạy sang chỗ khác không?', 'Can a buffalo lying still chase grasshoppers across the pasture?')],
                [q('Trâu đang bước và gặm khuấy cỏ làm mồi bật lộ, còn trâu nằm yên thì không', 'The grazing buffalo keeps shaking grass to flush prey, while the lying one stays still'),
                  q('Nhờ bước đi và gặm cỏ liên tục làm mồi giật mình bật lên, cò bên trâu đang gặm bắt nhiều gấp ba.', 'Walking and grazing continuously flushes hidden prey, giving that egret triple the catch.'), true],
                [q('Chỗ bóng cây mát nên cò phải đứng nghỉ, còn cò trái ở ngoài nắng nên siêng hơn', 'The shade is cool so the right egret rests, while the left one in the sun works harder'),
                  q('Giả sử cò phải cũng siêng như cò trái thì quanh nó có con mồi nào để thấy không?', 'Suppose the right egret tried just as hard: would it see any prey around it?')],
                [q('Trâu nằm đè lên cỏ nên côn trùng quanh đó bị đè hết, cò phải không còn gì để bắt', 'The lying buffalo squashes the insects around it, leaving the right egret nothing to catch'),
                  q('Trâu chỉ đè một khoảnh nhỏ. Cỏ xung quanh vẫn còn côn trùng, sao cò không thấy chúng?', 'It covers only a small patch. The grass around still holds insects, so why does the egret miss them?')]
              ],
              q('Cả hai con cò đều ở sát trâu, nhưng chỉ con trâu đang đi gặm mới làm cỏ rung mạnh khiến châu chấu, dế bật lộ ra liên tục. Trâu nằm yên không khuấy cỏ nên cò phải bắt ít hơn hẳn.',
                'Both egrets stay near a buffalo, yet only the walking, grazing buffalo shakes grass to flush insects continuously. A resting buffalo leaves grass still, so its egret catches far less.'),
              { svg: figC1, alt: q('Trái: trâu đi gặm cỏ có cò đi cạnh; phải: trâu nằm yên có cò đứng cạnh, hỏi sao bắt gấp ba lần.', 'Left: grazing buffalo with egret; right: lying buffalo with egret, asking why triple the catch.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật từ nghiên cứu ngoài đồng', 'Real field-study figures'),
            items: [
              { svg: figRealNum, alt: q('Đo trên bò ở Mỹ năm 1974: theo bò 2,0 mồi và 28 bước mỗi phút; đi một mình 0,6 mồi và 44 bước.', 'US cattle count 1974: with cow 2.0 prey and 28 steps per min; alone 0.6 prey and 44 steps.'),
                text: q('Đo trên bò ở Mỹ năm 1974: cò đi riêng với bò bắt 2,0 mồi và bước 28 bước/phút.', 'Measured on US cattle in 1974: solo with a cow, egrets caught 2.0 prey in 28 steps/min.') },
              { svg: figRealNum, alt: q('Cò đi một mình chỉ bắt 0,6 con mồi mỗi phút mà phải bước tới 44 bước.', 'A lone egret caught just 0.6 prey per min while walking 44 steps.'),
                text: q('Cò đi một mình chỉ bắt 0,6 mồi/phút mà phải đi 44 bước, tốn nhiều **năng lượng** hơn.', 'Alone, egrets caught 0.6 prey/min while taking 44 steps, spending much more **energy**.') },
              { svg: figRel, alt: altRel,
                text: q('Kết quả này đo ở Mỹ trên loài cò ruồi họ hàng rất gần với cò ở nước ta.', 'These numbers were measured in the US on a very close cattle-egret relative.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Hai loài hay đi cạnh nhau thì chắc chắn đang giúp nhau? Không: có khi một bên hưởng lợi còn bên kia gần như không đổi.', 'Do two species together always help each other? No: sometimes one benefits while the other is barely affected.') },
          {
            type: 'check',
            question: mc('b8cz-c2', 'real-world',
              q('Giả sử hợp tác xã muốn cò ruồi về bãi cỏ nhiều hơn để bớt châu chấu. Cách nào hợp nhất?',
                'Suppose a farming co-op wants more cattle egrets on its pasture to reduce grasshoppers. Which plan fits best?'),
              [
                [q('Giữ hàng cây cho cò ngủ đêm, giảm phun thuốc trừ sâu và vẫn thả trâu đi gặm cỏ', 'Keep roost trees, cut pesticide sprays, and keep grazing buffalo on the grass'),
                  q('Có chỗ ngủ, còn nguồn côn trùng sạch và có trâu khuấy cỏ thì đàn cò sẽ quay về kiếm ăn đều.', 'Roost trees, safe insect food, and grazing buffalo to flush prey keep egrets returning.'), true],
                [q('Phun thuốc trừ sâu cho sạch hết côn trùng trên bãi rồi mới chờ đàn cò bay về', 'Spray pesticides to wipe out all insects first, then wait for egrets to arrive'),
                  q('Phun sạch côn trùng thì đàn cò lấy thức ăn gì để ở lại, chưa kể nguy cơ nhiễm độc?', 'If insects are wiped out, what would egrets eat—and what about pesticide poisoning?')],
                [q('Rải thật nhiều hạt lúa khắp mặt bãi cỏ để dụ đàn cò ruồi kéo tới ăn hàng ngày', 'Scatter plenty of rice grains across the pasture to lure egrets every day'),
                  q('Thức ăn chính của cò ruồi là hạt lúa hay côn trùng như châu chấu, dế?', 'Is a cattle egret’s main food rice grains or insects like grasshoppers and crickets?')],
                [q('Cột hết đàn trâu đứng yên một chỗ quanh năm để cò dễ tìm thấy trâu hơn', 'Tie all buffalo still in one spot year-round so egrets find them more easily'),
                  q('Trâu bị cột đứng yên một chỗ có còn bước đi khuấy cỏ làm châu chấu bật lên không?', 'If buffalo are tied still in one spot, can they walk and flush grasshoppers?')]
              ],
              q('Muốn giữ đàn cò ruồi, bãi cỏ cần có hàng cây cho cò ngủ đêm, giảm thuốc trừ sâu để giữ nguồn mồi an toàn và vẫn thả trâu đi gặm khuấy cỏ.',
                'Attracting cattle egrets takes roost trees for sleeping, fewer pesticides to keep prey safe, and free-grazing buffalo to flush insects from the grass.'),
              { svg: figC2, alt: q('Bãi cỏ có trâu gặm, cò đi theo và hàng cây bên cạnh, hỏi cách nào kéo cò về bãi nhiều hơn.', 'Pasture with grazing buffalo, egret and nearby tree, asking which plan brings more egrets.') })
          },
          { type: 'callout', kind: 'warning', text: q('Trâu bò lạ có thể húc; chỉ đứng xa quan sát cùng người lớn, không đuổi, không bắt cò và không lại gần tổ chim.', 'Unfamiliar buffalo can charge; watch from afar with an adult, never chase or catch egrets, and stay away from nests.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: trâu khuấy cỏ, côn trùng lộ, cò đỡ tốn sức, trâu ít đổi.', 'Summary of four points: stirs grass, bugs jump, saves energy, buffalo same.') },
        keyPoints: [
          { svg: figEgret, alt: altEgret, text: q('Cò ruồi mỏ vàng ăn chủ yếu châu chấu, dế trên đồng cỏ.', 'Yellow-billed cattle egrets eat mainly grasshoppers and crickets on grass.') },
          { svg: figFlush, alt: altFlush, text: q('Trâu bước gặm làm cỏ rung, khiến côn trùng giật mình bật lộ.', 'Grazing buffalo shake grass, startling hidden insects into the open.') },
          { svg: figRealNum, alt: q('Theo bò bắt 2,0 mồi/phút và 28 bước; một mình 0,6 mồi và 44 bước.', 'With cow 2.0 prey/min and 28 steps; alone 0.6 prey and 44 steps.'), text: q('Đi theo gia súc giúp cò bắt nhiều mồi hơn và đỡ tốn sức.', 'Following livestock gives egrets more prey while saving walking energy.') },
          { svg: figRel, alt: altRel, text: q('Đây là quan hệ một bên hưởng lợi, bên kia gần như không đổi.', 'This interaction benefits one species while leaving the other nearly unchanged.') }
        ],
        links: [
          { lesson: 'b8-populations-communities', note: q('Nối Quần thể, quần xã: các kiểu quan hệ giữa hai loài sống cạnh nhau.', 'Links to Populations and communities: ways two coexisting species interact.') },
          { lesson: 'b8-ecosystem', note: q('Nối Hệ sinh thái: dòng thức ăn từ cỏ sang côn trùng rồi tới cò ruồi.', 'Links to Ecosystems: food flow from grass to insects to cattle egrets.') }
        ]
      },

      practice: {
        questions: [
          mc('b8cz-p1', 'connect',
            q('Nối Quần thể, quần xã: cặp loài nào có kiểu quan hệ giống cò ruồi và trâu nhất (một bên lợi, bên kia gần như không đổi)?',
              'Link to Populations and communities: which pair matches the egret and buffalo most closely (one benefits, the other is nearly unaffected)?'),
            [
              [q('Chim nhỏ làm tổ nghỉ trên cành của một cây cổ thụ lớn', 'A small bird nesting on a large tree’s branch'),
                q('Chim có chỗ ở an toàn trên cành, còn cây cổ thụ gần như không lợi cũng không hại gì.', 'The bird gains a safe nest site while the large tree is neither helped nor harmed.'), true],
              [q('Ong hút mật trên hoa, nhờ vậy phấn được mang sang hoa khác', 'A bee sips nectar and carries pollen to another flower'),
                q('Cả ong lẫn hoa đều được lợi — có giống kiểu chỉ một bên lợi còn bên kia không đổi không?', 'Both bee and flower benefit here—does that match a one-sided benefit?')],
              [q('Ve bám hút máu trên da của một con chó nhà', 'A tick feeding on blood from a dog’s skin'),
                q('Ve được lợi còn con chó bị hại mất máu — có phải bên kia không bị ảnh hưởng không?', 'The tick gains while the dog is harmed—is the second species unaffected?')],
              [q('Rắn săn bắt chuột đồng làm thức ăn vào ban đêm', 'A snake hunting field mice for food at night'),
                q('Chuột bị ăn thịt là bên chịu hại — điều đó khác gì với con trâu bên cạnh đàn cò?', 'The mouse is eaten and harmed—how does that differ from the buffalo?')]
            ],
            q('Chim làm tổ trên cành cây lớn giúp chim có chỗ ở, còn cây gần như không bị ảnh hưởng — đúng kiểu một bên lợi, bên kia không đổi như cò ruồi và trâu. Ong – hoa cùng lợi; ve – chó và rắn – chuột đều có một bên bị hại.',
              'A bird nesting on a large tree benefits while the tree is nearly unaffected, matching the egret and buffalo. Bee–flower helps both; tick–dog and snake–mouse harm one side.'),
            { svg: figP1, alt: q('Hai khung biểu diễn quan hệ một bên lợi và một bên không đổi, hỏi cặp loài nào giống cò và trâu.', 'Two boxes showing one side gains and other unchanged, asking which species pair matches.') }),
          mc('b8cz-p2', 'find-error',
            q('Bạn Tí nói: "Cò ruồi sống nhờ rận trên lưng trâu, nên hễ trâu hết sạch rận là cò sẽ chết đói". Tí nhầm ở đâu?',
              'Ti says: "Cattle egrets live off ticks on buffalo backs, so if buffalo have zero ticks, the egrets will starve." Where is Ti wrong?'),
            [
              [q('Cò ruồi không bao giờ mổ bất kì con ve hay ruồi nào trên da gia súc', 'Cattle egrets never peck any tick or fly off livestock skin at all'),
                q('Thực tế cò vẫn thỉnh thoảng mổ ve hay ruồi trên da gia súc — vậy cái sai của Tí nằm ở tỉ lệ nào?', 'Egrets do occasionally peck ticks or flies—so what is actually wrong with Ti’s claim?')],
              [q('Cò ruồi ăn hạt cỏ và ngọn cỏ non là chính, còn rận chỉ là món ăn thêm', 'Cattle egrets mainly eat grass seeds and young shoots, with ticks as an extra'),
                q('Cò ruồi ăn cỏ hay ăn côn trùng sống trong đám cỏ?', 'Do cattle egrets eat grass or insects living in the grass?')],
              [q('Trâu hết rận thì cò chuyển sang sống nhờ ruồi bám trên lưng trâu', 'With no ticks left, egrets switch to living on flies from the buffalo’s back'),
                q('Con nhớ lại cảnh trên đê: cò mổ lên lưng trâu hay mổ xuống cỏ nhiều hơn?', 'Think back to the dyke: did the egrets peck the buffalo’s back or the grass more often?')],
              [q('Thức ăn chính của cò là châu chấu, dế trong cỏ; ve trên da trâu chỉ là phần nhỏ', 'Egrets feed mainly on grasshoppers and crickets in grass; ticks are a small share'),
                q('Dù có bắt chút ve trên da gia súc, cò ruồi sống chủ yếu bằng côn trùng trong cỏ nên không đói.', 'Though they occasionally take ticks, grass insects are their main food so they will not starve.'), true]
            ],
            q('Cò ruồi thỉnh thoảng có mổ ve, ruồi trên da gia súc, nhưng đó chỉ là phần rất nhỏ. Thức ăn chính của chúng là châu chấu, dế trong cỏ nên trâu hết rận cò vẫn kiếm ăn bình thường.',
              'Cattle egrets occasionally pick ticks or flies off livestock, yet that is only a tiny fraction. Their main diet is grasshoppers and crickets in grass, so tick-free buffalo do not starve them.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Tí nói trâu hết rận là cò đói, hỏi Tí nhầm ở đâu.', 'Frame quoting Ti claiming tick-free buffalo starve egrets, asking where Ti is wrong.') }),
          mc('b8cz-p3', 'what-if',
            q('Giả sử cả xã bán hết trâu, chỉ còn máy cày chạy xới đất trên đồng. Cò ruồi có đi theo máy cày không, vì sao?',
              'Suppose the whole village sells all its buffalo and only tractors plough the fields. Will cattle egrets follow the tractors, and why?'),
            [
              [q('Không, vì cò ruồi chỉ biết đi theo loài vật có bốn chân và sừng cong', 'No, because cattle egrets only recognize four-legged animals with curved horns'),
                q('Cò cần hình dáng con trâu hay cần thứ gì bật ra khi mặt đất và cỏ bị khuấy động?', 'Do egrets need a buffalo’s shape, or the prey flushed when soil and grass are stirred?')],
              [q('Không, vì trên vỏ sắt của máy cày không hề có con ve hay con rận nào', 'No, because a metal tractor shell carries zero ticks or lice for egrets'),
                q('Cò đi theo trâu chủ yếu để bắt rận trên lưng hay bắt côn trùng bị khuấy lộ ra?', 'Do egrets mainly hunt ticks on skin or insects flushed out of grass and soil?')],
              [q('Có, vì máy cày lật đất và rẽ cỏ cũng làm giun, dế, châu chấu bật lộ ra', 'Yes, ploughing turns soil and grass, exposing worms and insects'),
                q('Miễn là có thứ làm cỏ và đất xới động để mồi lộ ra, cò ruồi vẫn bay theo kiếm ăn.', 'Whenever grass and soil are stirred to expose prey, cattle egrets happily follow to hunt.'), true],
              [q('Có, vì cò ruồi đã quen theo vật to lớn, thấy cái gì to chạy qua là theo', 'Yes, because egrets are used to big things and follow anything large that moves'),
                q('Nếu cái máy to ấy chạy trên đường nhựa thì cò theo để được gì?', 'If that big machine drove along a paved road, what would the egrets gain by following?')]
            ],
            q('Cò ruồi vẫn theo sát máy cày. Máy cày lật đất và rẽ cỏ khiến giun, dế, châu chấu bật lộ ra y như khi trâu bước qua, thậm chí ở Ấn Độ người ta đo cò bắt mồi theo máy cày còn nhanh hơn theo bò.',
              'Cattle egrets readily follow tractors. Ploughing turns soil and grass to expose worms, crickets and grasshoppers just like hooves do—studies in India even measured higher catch rates behind tractors.'),
            { svg: figP3, alt: q('Máy cày màu đỏ xới đất trên đồng, cò ruồi đứng ở đầu bờ, hỏi cò có đi theo máy cày không.', 'A red tractor ploughs the field while a cattle egret stands at the far edge; will it follow the tractor?') }),
          {
            id: 'b8cz-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử một con cò cần 180 con mồi mỗi buổi; đi theo trâu bắt 2 con mỗi phút, đi một mình bắt 0,6 con mỗi phút. Đi theo trâu đỡ được bao nhiêu phút?',
              'Suppose an egret needs 180 prey per session; with a buffalo it catches 2 prey per min, alone 0.6 prey per min. How many minutes does following the buffalo save?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi cần 180 mồi, theo trâu 2 con mỗi phút, đi một mình 0,6 con mỗi phút, hỏi đỡ được bao nhiêu phút.', 'Box showing 180 prey needed, 2 per min with buffalo, 0.6 per min alone, asking minutes saved.') },
            answer: 210, tolerance: 0, unit: q('phút', 'min'),
            commonErrors: [
              { value: 300, feedback: q('Đó mới là số phút khi cò đi một mình; con đã trừ đi số phút khi cò đi theo trâu chưa?', 'That is only the lone foraging time; have you subtracted the time spent following the buffalo?') },
              { value: 90, feedback: q('Đó mới là số phút khi cò đi theo trâu; đề hỏi đi theo trâu đỡ được bao nhiêu phút so với đi một mình nhé?', 'That is only the time with the buffalo; how many minutes are saved compared with going alone?') },
              { value: 390, feedback: q('Con đang cộng hai khoảng thời gian lại rồi; muốn tìm phần đỡ được thì cộng hay trừ hai số phút đó?', 'You added both durations together; to find time saved, should you add or subtract them?') }
            ],
            wrongFeedback: q('Kiểm lại từng bước: số phút đi một mình -> số phút đi theo trâu -> lấy hai số trừ nhau nhé?', 'Recheck step by step: lone minutes -> with-buffalo minutes -> subtract to find time saved?'),
            hint: q('Chia 180 cho 0,6 ra số phút đi một mình, chia 180 cho 2 ra số phút theo trâu rồi trừ nhau nhé?', 'Divide 180 by 0.6 for lone minutes, 180 by 2 for buffalo minutes, then subtract?'),
            explain: q('Đi theo trâu hết 180 : 2 = 90 phút. Đi một mình hết 180 : 0,6 = 300 phút. Đi theo trâu đỡ được 300 − 90 = 210 phút.',
              'With a buffalo takes 180 : 2 = 90 min. Alone takes 180 : 0.6 = 300 min. Following the buffalo saves 300 − 90 = 210 min.')
          },
          {
            id: 'b8cz-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng từ lúc trâu bước vào bãi cỏ tới khi cò bắt xong một con mồi.',
              'Put the 5 stages from the buffalo entering tall grass to the egret finishing a catch in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Trâu bước vào đám cỏ cao đang gặm', 'The grazing buffalo steps into tall grass') },
              { text: q('Cỏ rung mạnh, châu chấu giật mình bật lên', 'Grass shakes and a grasshopper jumps out') },
              { text: q('Cò nhìn thấy con mồi vừa cử động', 'The egret spots the moving insect') },
              { text: q('Cò vươn cổ lao nhanh tới mổ mồi', 'The egret lunges quickly to peck the prey') },
              { text: q('Cò nuốt mồi rồi bước tiếp theo trâu', 'The egret swallows it and follows the buffalo') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Trâu bước vào cỏ cao; cỏ rung làm châu chấu bật lên; cò thấy mồi cử động; cò lao tới mổ; sau cùng cò nuốt mồi rồi bước tiếp theo trâu.',
              'Buffalo enters tall grass; grass shakes and prey jumps; egret spots movement; egret strikes; finally it swallows and follows the buffalo.')
          },
          mc('b8cz-p6', 'real-world',
            q('Bảng bốn bãi cỏ giả sử: đàn cò cần ít nhất 1,5 con mồi mỗi phút và không quá 20 bước cho một con mồi. Chọn bãi nào?',
              'Table of four supposed pastures: egrets need at least 1.5 prey per min and at most 20 steps per prey. Which site fits?'),
            [
              [q('Bãi A, vì bắt được 2,4 mồi mỗi phút là nhiều nhất trong cả bốn bãi', 'Site A, catching 2.4 prey per min, the highest rate shown'),
                q('Bãi A có 2,4 mồi/phút cao thật, nhưng tốn tới 38 bước/mồi có đạt mức không quá 20 bước không?', 'Site A has 2.4 prey/min, yet do 38 steps per prey stay at or under 20?')],
              [q('Bãi B, vì chỉ mất 12 bước cho một con mồi, ít tốn sức nhất bảng', 'Site B, taking only 12 steps per prey, the lowest step count shown'),
                q('Bãi B tốn 12 bước ít thật, nhưng chỉ được 0,7 mồi/phút có đạt mức ít nhất 1,5 mồi không?', 'Site B takes 12 steps, yet does 0.7 prey/min reach at least 1.5?')],
              [q('Bãi C, với 1,9 mồi mỗi phút và 15 bước mỗi mồi, đạt cả hai yêu cầu', 'Site C, with 1.9 prey per min and 15 steps per prey, meeting both'),
                q('Bãi C đạt đồng thời hai điều kiện: 1,9 mồi/phút (≥ 1,5) và 15 bước/mồi (≤ 20).', 'Site C passes both targets: 1.9 prey/min (≥ 1.5) and 15 steps/prey (≤ 20).'), true],
              [q('Bãi D, với 1,1 mồi mỗi phút và 26 bước mỗi mồi nằm ở khoảng giữa', 'Site D, with 1.1 prey per min and 26 steps per prey in the middle'),
                q('So 1,1 với mốc ít nhất 1,5 và 26 với mốc không quá 20 xem bãi D có đạt điều kiện nào không?', 'Compare 1.1 against 1.5 and 26 against 20—does Site D meet either target?')]
            ],
            q('Chỉ bãi C đạt cả hai điều kiện: 1,9 mồi/phút (≥ 1,5) và 15 bước/mồi (≤ 20). A tốn quá nhiều bước (38), B quá ít mồi (0,7), D trượt cả hai.',
              'Only Site C meets both limits: 1.9 prey/min (≥ 1.5) and 15 steps/prey (≤ 20). A takes too many steps (38), B has too little prey (0.7), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn bãi cỏ giả sử: A 2,4 mồi và 38 bước; B 0,7 và 12; C 1,9 và 15; D 1,1 và 26.', 'Table of four supposed pastures: A 2.4 prey and 38 steps; B 0.7 and 12; C 1.9 and 15; D 1.1 and 26.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về hai con trâu cùng cỡ, cách đếm công bằng và câu nói của em nhỏ.',
          'Three supposed cases on two equal-sized buffalo, a fair count, and a sibling’s remark.'
        ),
        questions: [
          mc('b8cz-a1', 'real-world',
            q('Giả sử hai trâu cùng cỡ: trâu trái gặm bãi cỏ cao luôn có bảy tám cò theo, trâu phải gặm nền cỏ lơ thơ không có con nào. Nghi gì trước và kiểm sao?',
              'Suppose two equal buffalo differ: left on tall grass has seven or eight egrets, right on sparse ground has none. What to suspect first and how to test?'),
            [
              [q('Nghi trâu phải không có rận nên cò chê; nhờ chủ xem lông hai con trâu một lần rồi kết luận', 'Suspect the right buffalo has no ticks; have the owner check both coats once and conclude'),
                q('Xem lông trâu thì biết về con trâu. Còn chỗ cỏ hai bên khác nhau, đã kiểm chưa?', 'Checking coats tells you about the animals. But the two patches of grass differ: has that been tested?')],
              [q('Nghi nền cỏ thưa quá ít mồi; nhờ chủ đổi chỗ hai trâu rồi đếm cò cùng giờ nhiều ngày', 'Suspect bare grass lacks prey; have owner swap both buffalo, count same hour over days'),
                q('Đổi chỗ hai con trâu giúp tách riêng yếu tố bãi cỏ khỏi từng con trâu để kiểm trực tiếp.', 'Swapping the two buffalo separates pasture quality from the individual animals cleanly.'), true],
              [q('Nghi đàn cò đã quen trâu trái; hôm sau ra xem lại đúng chỗ cũ, cò vẫn theo trâu trái thì kết luận', 'Suspect the egrets know the left buffalo; look again next day at the same places and conclude if they still follow it'),
                q('Nếu để nguyên hai chỗ cũ thì làm sao biết cò theo con trâu hay theo bãi cỏ?', 'If both stay where they were, how can you tell whether egrets follow the buffalo or the grass?')],
              [q('Nghi trâu trái bước chậm hơn; chỉ đứng nhìn một phút vào buổi chiều muộn rồi kết luận ngay', 'Suspect the left buffalo walks slower; watch for just one minute late in the evening and decide'),
                q('Quan sát một phút lúc chiều muộn không đủ số liệu và chưa đổi vị trí để kiểm nguyên nhân.', 'A one-minute glance at dusk gives weak data and never tests swapping the two spots.')]
            ],
            q('Nên nghi nền đất cỏ lơ thơ có quá ít côn trùng chứ không phải do con trâu. Nhờ người chăn đổi chỗ hai con trâu rồi đứng xa đếm cò ở mỗi chỗ vào cùng khung giờ trong nhiều ngày sẽ kiểm ra ngay.',
              'First suspect sparse grass holds too few insects rather than the buffalo itself. Asking the owner to swap both buffalo and counting egrets from afar at the same hour over several days tests this directly.'),
            { svg: figA1, alt: q('Trái: trâu ở bãi cỏ cao có cò đi theo; phải: trâu ở nền cỏ thưa không có cò, hỏi nghi gì và kiểm sao.', 'Left: buffalo on tall grass with egrets; right: buffalo on bare ground with none, asking what to suspect and test.') }),
          mc('b8cz-a2', 'real-world',
            q('Giả sử một nhóm muốn biết số cò chung một con trâu nhiều hay ít ảnh hưởng số mồi mỗi con bắt được ra sao. Bày cách quan sát thế nào cho công bằng?',
              'Suppose a group wants to test how the number of egrets sharing one buffalo affects each bird’s catch. How should they observe fairly?'),
            [
              [q('Đếm nhóm 1 cò vào sáng sớm ở bãi cỏ cao, nhóm 4 cò vào trưa nắng ở bãi cỏ trụi rồi so sánh', 'Count 1-egret groups early on tall grass and 4-egret groups at noon on bare grass'),
                q('Đổi cùng lúc giờ trong ngày và độ cao bãi cỏ thì không biết số mồi khác đi do số cò hay do bãi cỏ.', 'Changing time of day and grass height together hides the effect of group size.')],
              [q('Mỗi mức chỉ đếm một con cò trong một phút, rồi lấy luôn số ấy mà so', 'At each level count just one egret for one minute, then compare those numbers'),
                q('Một con, một phút: nếu con ấy tình cờ gặp ổ châu chấu thì con số nói lên điều gì?', 'One bird, one minute: if it happened to meet a nest of grasshoppers, what would the number mean?')],
              [q('Đếm nhóm 1 cò ở con trâu đang đi gặm và nhóm 4 cò ở con trâu đang nằm nghỉ dưới bóng cây', 'Count 1 egret beside a grazing buffalo and 4 egrets beside a resting buffalo'),
                q('Một con trâu đang gặm và một con nằm yên khác hẳn lượng mồi bật lên, không công bằng.', 'Comparing a grazing buffalo with a resting one mixes activity with egret count.')],
              [q('Cùng bãi, cùng giờ, trâu cùng cỡ đang gặm; chỉ khác số cò quanh trâu; đếm nhiều con, đứng xa', 'Same site, same hour, same-size grazing buffalo; vary only egret count; time many birds from afar'),
                q('Giữ cố định bãi, giờ, cỡ trâu đang gặm và đứng xa đếm nhiều con cùng số phút giúp so sánh công bằng.', 'Holding meadow, hour and grazing buffalo equal while timing many birds from afar is fair.'), true]
            ],
            q('Cách quan sát công bằng là đứng xa cùng người lớn, chọn cùng bãi cỏ, cùng khung giờ và các con trâu cùng cỡ đang gặm; chỉ khác số cò quanh trâu; mỗi mức đếm nhiều con cò trong cùng số phút.',
              'A fair study watches from afar with an adult on the same meadow and hour with equal-sized grazing buffalo, varying only egret count and timing many birds per group for the same duration.'),
            { svg: figA2, alt: q('Hai khung trung tính nhóm A và nhóm B quanh trâu, hỏi bày cách quan sát công bằng.', 'Two neutral frames group A and group B around buffalo, asking how to observe fairly.') }),
          {
            id: 'b8cz-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Cò với trâu là bạn thân, cò trả ơn trâu bằng cách bắt rận giúp". Con giải thích lại cho em thế nào?',
              'A younger sibling says: "Egrets and buffalo are best friends—egrets repay buffalo by picking their ticks." How do you explain?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ nói cò trả ơn trâu bằng cách bắt rận giúp, hỏi con giải thích sao.', 'Neutral frame quoting sibling saying egrets repay buffalo by picking ticks, asking how you explain.') },
            points: [
              q('Cò chủ yếu mổ châu chấu, dế bị chân và mõm trâu khuấy bật ra từ cỏ.', 'Egrets mainly catch grasshoppers and crickets flushed from grass by the buffalo.'),
              q('Cò thỉnh thoảng có mổ chút ve trên da trâu, nhưng đó chỉ là phần rất nhỏ.', 'Egrets do occasionally pick ticks off skin, yet that is only a tiny share.'),
              q('Cò được lợi nhiều về thức ăn và sức lực, còn trâu gần như không đổi gì.', 'The egret gains food and saves energy, while the buffalo is nearly unaffected.')
            ],
            model: q(
              'Cò ruồi đi theo trâu chủ yếu để bắt châu chấu, dế bật ra khi trâu đi gặm làm rung cỏ, giúp cò no nhanh và đỡ tốn sức. Thỉnh thoảng cò có mổ vài con ve trên da trâu nhưng chỉ là phần nhỏ; thật ra cò được lợi nhiều, còn trâu gần như không thay đổi gì.',
              'Egrets follow buffalo mainly to catch grasshoppers and crickets flushed from shaken grass, saving time and energy. They occasionally pick a few ticks off skin, yet that is only a tiny share—mainly the egret benefits while the buffalo is barely affected.'
            ),
            explain: q('Câu trả lời cần nêu rõ: cò chủ yếu bắt côn trùng bật ra từ cỏ, có ăn chút ve nhưng rất ít, nên đây là quan hệ cò hưởng lợi còn trâu gần như không đổi.',
              'A clear reply notes egrets mainly catch flushed grass insects, eat only a tiny share of ticks, and thus gain while the buffalo is barely affected.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: xem một đoạn video đàn trâu có cò (hoặc nhìn từ xa cùng người lớn nếu ở quê); trong 2 phút đếm cò mổ xuống cỏ mấy lần, mổ lên lưng trâu mấy lần; vẽ chỗ cò đứng và viết 2 câu nói bên nào được lợi.',
          'At-home task: watch a short video of buffalo with egrets (or watch from afar with an adult in the countryside); in 2 min count pecks into grass versus onto buffalo backs; sketch where egrets stand and write 2 sentences on which side benefits.'
        )
      },

      review: {
        cards: [
          { id: 'b8cz-r1', front: q('Vì sao cò ruồi hay đứng sát ngay đầu con trâu đang gặm cỏ?', 'Why do cattle egrets stand right beside a grazing buffalo’s head?'),
            back: q('Mõm và chân trước trâu làm cỏ rung mạnh khiến châu chấu, dế giật mình bật lộ ra ngay chỗ đó, giúp cò mổ kịp.', 'The buffalo’s mouth and front hooves shake grass so hidden insects jump out right there for the egret to catch.') },
          { id: 'b8cz-r2', front: q('Cò ruồi sống chủ yếu nhờ rận trên lưng trâu hay nhờ nguồn thức ăn nào?', 'Do cattle egrets live mainly on ticks from buffalo backs or another food source?'),
            back: q('Cò ruồi thỉnh thoảng có bắt chút ve trên da gia súc, nhưng thức ăn chính là châu chấu, dế sống trong cỏ.', 'They occasionally pick ticks off skin, yet their main food is grasshoppers and crickets living in the grass.') },
          { id: 'b8cz-r3', front: q('Trong quan hệ giữa cò ruồi và trâu, mỗi loài được lợi hay chịu hại ra sao?', 'In the egret–buffalo interaction, how is each species affected?'),
            back: q('Cò ruồi được lợi vì bắt nhiều mồi hơn và đỡ tốn năng lượng đi lại; còn trâu gần như không bị ảnh hưởng.', 'The egret benefits with more prey and less walking energy, while the buffalo is nearly unaffected.') },
          { id: 'b8cz-r4', front: q('Vì sao cò ruồi vẫn bay theo máy cày trên đồng dù máy cày không phải con vật?', 'Why do cattle egrets still follow tractors even though tractors are not animals?'),
            back: q('Lưỡi cày lật đất và khuấy cỏ cũng làm giun, dế, châu chấu bật lộ ra cho cò bắt giống như bước chân trâu.', 'Ploughing turns soil and grass to expose worms, crickets and grasshoppers just like buffalo hooves do.') },
          { id: 'b8cz-r5', front: q('Cần giữ quy tắc an toàn nào khi quan sát đàn trâu và đàn cò ngoài đồng?', 'What safety rules matter when watching buffalo and egrets in a pasture?'),
            back: q('Trâu bò lạ có thể húc; chỉ đứng xa quan sát cùng người lớn, không đuổi, không bắt cò và không lại gần tổ chim.', 'Unfamiliar buffalo can charge; watch from afar with an adult, never chase or catch egrets, and stay away from nests.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
