/* Lesson: c8-seed-brine — Ngâm lúa giống: sao phải pha nước muối? /
 * Sorting rice seed: why use salty water?
 * Bài mở rộng phần Dung dịch và nồng độ (KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-hl-why: c8hl-c1 c8hl-p1 c8hl-p2 c8hl-p3 c8hl-a1
 * - c8-hl-act: c8hl-c2 c8hl-p4 c8hl-p5 c8hl-p6 c8hl-a2 c8hl-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Sở Nông nghiệp tỉnh Hiroshima, https://www.pref.hiroshima.lg.jp/uploaded/attachment/568086.pdf [trích, tiếng Nhật]:
 *   lúa tẻ dùng nước muối 1,13 g/mL, lúa nếp 1,08 g/mL; khoảng 2,21 kg và 1,36 kg muối cho 10 lít nước;
 *   nên thử bằng phù kế hoặc trứng gà tươi vì cân muối không thật chính xác.
 * - Sung & Delouche, Đại học bang Mississippi, https://scholarsjunction.msstate.edu/cgi/viewcontent.cgi?article=1145&context=seedtechpapers [trích]:
 *   ở Đài Loan trung bình khoảng 25% lúa giống nhẹ hơn 1,13 g/mL; hạt nặng hơn nảy mầm nhiều hơn, cây mạ mọc khoẻ đều;
 *   hạt nhẹ hơn 1,00 g/mL chỉ nảy mầm 48 tới 67%.
 * - Báo Cần Thơ dẫn Viện Lúa ĐBSCL, https://beta2.baocantho.com.vn/khuyen-cao-cac-giai-phap-san-xuat-vu-lua-dong-xuan-dat-hieu-qua-a18412.html [trích]:
 *   nước muối 15%, 1 phần lúa với 3 phần nước muối, 10 tới 15 phút, đãi nước sạch nhiều lần cho hết muối.
 * - Bài khuyến nông trong nước, https://binhdien.vn/dong-hanh-cung-nha-nong/chuong-trinh-canh-tac-thong-minh/kinh-nghiem-xu-ly-thoc-giong-truoc-khi-gieo-ma-20042007.html [trích]:
 *   hoà 150 g muối vào 1 lít nước, thử bằng trứng gà tươi, vớt bỏ hạt nổi (tính đúng theo sách lớp 8 là 150 : 1 150 ≈ 13%).
 * - Kiến Thức Tự Tôi (YouTube), https://www.youtube.com/watch?v=APz8sriEJQo [xem, tiếng Việt]:
 *   đổ nước ngập lúa giống, vớt bỏ hạt nổi và hạt lơ lửng, rửa nhiều lần (dùng nước lã).
 * - Gurusinghe Foundation (YouTube), https://www.youtube.com/watch?v=I7B1-RBN7VM [xem, tiếng Anh]:
 *   thả trứng vào nước lã chìm, thêm muối tới khi trứng nổi, đổ lúa, vớt hạt nổi, rửa hạt chìm bằng nước sạch rồi phơi.
 *
 * Quy ước số liệu: mọi số trong câu hỏi, bảng 4 xô và Phòng thử (trừ số đo thật có nguồn ở trên) đều là giả sử;
 * nguồn Nhật dùng 1,13 còn nguồn Việt Nam pha nhạt hơn nên bài nói mỗi nơi chọn một mức;
 * bọt khí kéo hạt chắc nổi ở Trò 2 là suy luận. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', LINE = '#334155', SLATE = '#64748b',
    BUCKET = '#e2e8f0', BUCKET_ST = '#64748b',
    FRESH = '#bae6fd', BRINE = '#7dd3fc', WATER_ST = '#0284c7',
    GRAIN = '#eab308', GRAIN_ST = '#a16207', EGG = '#fed7aa';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g\/mL|kg|g|mL|L|lít|cm|hạt|phút|lần|câu|muỗng)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g\/mL|kg|g|mL|L|litres?|cm|grains?|seeds?|beans?|min|times?|sentences?|tbsp)(?![a-z])/g, '$1\u00a0$2');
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
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function circ(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.2) + '"' : '') + '/>';
  }
  function path(d, stroke, sw, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  function grain(cx, cy, kind, rx, ry) {
    var a = rx || 9, b = ry || 5;
    if (kind === 'full') {
      return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + a + '" ry="' + b + '" fill="' + GRAIN + '" stroke="' + GRAIN_ST + '" stroke-width="1.5"/>';
    }
    if (kind === 'half') {
      return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + a + '" ry="' + b + '" fill="#ffffff" stroke="' + GRAIN_ST + '" stroke-width="1.5"/>' +
        '<path d="M' + (cx - a) + ',' + cy + ' Q' + cx + ',' + (cy + Math.round(b * 1.5)) + ' ' + (cx + a) + ',' + cy + ' Z" fill="' + GRAIN + '"/>';
    }
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + a + '" ry="' + b + '" fill="#ffffff" stroke="' + GRAIN_ST + '" stroke-width="1.5"/>';
  }
  function egg(cx, cy) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="12" ry="9" fill="' + EGG + '" stroke="' + AMBER + '" stroke-width="1.6"/>';
  }
  function saltDots(x0, y0, w, h0, count) {
    var s = '', i;
    for (i = 0; i < count; i++) {
      var x = x0 + ((i * 29 + 9) % w);
      var y = y0 + ((i * 17 + 7) % h0);
      s += circ(x, y, 2, '#ffffff');
    }
    return s;
  }
  function bucket(x, y, w, h0, opts) {
    var o = opts || {};
    var topL = x, topR = x + w, botL = x + 12, botR = x + w - 12, botY = y + h0;
    var liqY = y + (o.liqTop || 20);
    var liqFill = o.fresh ? FRESH : BRINE;
    var s = '<polygon points="' + topL + ',' + y + ' ' + topR + ',' + y + ' ' + botR + ',' + botY + ' ' + botL + ',' + botY + '" fill="' + BUCKET + '" stroke="' + BUCKET_ST + '" stroke-width="2"/>';
    s += '<polygon points="' + (topL + 4) + ',' + liqY + ' ' + (topR - 4) + ',' + liqY + ' ' + (botR - 2) + ',' + (botY - 3) + ' ' + (botL + 2) + ',' + (botY - 3) + '" fill="' + liqFill + '" stroke="' + WATER_ST + '" stroke-width="1.2"/>';
    if (!o.fresh) s += saltDots(botL + 6, liqY + 8, w - 36, h0 - (o.liqTop || 20) - 18, o.dots || 12);
    if (o.undissolved) {
      var i;
      for (i = 0; i < 9; i++) s += circ(botL + 8 + i * ((w - 40) / 8), botY - 8, 2.5, '#ffffff', SLATE, 0.8);
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    bucket(34, 16, 134, 98, { fresh: true }) +
    grain(82, 42, 'empty', 7, 4) + grain(118, 42, 'empty', 7, 4) +
    grain(82, 98, 'half', 7, 4) + grain(118, 98, 'full', 7, 4) +
    go(176, 66, 224, 66, BLUE, 3) +
    bucket(232, 16, 134, 98, { dots: 14 }) +
    grain(280, 42, 'half', 7, 4) + grain(316, 42, 'half', 7, 4) +
    grain(298, 98, 'full', 7, 4) + egg(336, 46) +
    lab(200, 146, 'sao lại ngâm nước muối?', 'why use salty water?', RED, 22) +
    same(200, 194, '?', RED, 26),
    220
  );

  var figGrains = card(
    rect(12, 18, 114, 96, '#f8fafc', SLATE, 1.4, 8) +
    rect(143, 18, 114, 96, '#f8fafc', SLATE, 1.4, 8) +
    rect(274, 18, 114, 96, '#f8fafc', SLATE, 1.4, 8) +
    grain(69, 66, 'empty', 22, 12) +
    grain(200, 66, 'half', 22, 12) +
    grain(331, 66, 'full', 22, 12) +
    lab(69, 146, 'hạt lép', 'empty', AMBER, 22) +
    lab(200, 146, 'hạt lửng', 'half-full', BLUE, 22) +
    lab(331, 146, 'hạt chắc', 'full', GREEN, 22),
    188
  );

  var figBrine = card(
    bucket(34, 18, 134, 96, { fresh: true }) +
    bucket(232, 18, 134, 96, { dots: 16 }) +
    go(176, 66, 224, 66, BLUE, 3) +
    lab(101, 146, 'nước lã', 'plain', WATER_ST, 22) +
    lab(299, 146, 'nước muối', 'brine', BLUE, 22),
    188
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo thật (Nhật, Đài Loan)', 'Measured (Japan, Taiwan)', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, 'Tẻ 1,13 · Nếp 1,08 g/mL', 'Plain 1.13 · Sticky 1.08 g/mL', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', AMBER, 1.8, 10) +
    lab(200, 154, 'Khoảng 25% nhẹ hơn 1,13', 'About 25% below 1.13', AMBER, 22),
    208
  );

  var figSummary = card(
    bucket(28, 16, 140, 92, { fresh: true }) + grain(98, 42, 'empty', 8, 4.5) + grain(98, 92, 'half', 8, 4.5) +
    bucket(232, 16, 140, 92, { dots: 16 }) + grain(284, 42, 'half', 8, 4.5) + grain(320, 92, 'full', 8, 4.5) +
    path('M200,122 V222', '#cbd5e1', 2) +
    lab(100, 148, 'hạt lửng nhẹ', 'half-full light', AMBER, 22) +
    lab(296, 148, 'muối nặng hơn', 'denser brine', BLUE, 22) +
    lab(100, 198, 'mỗi nơi 1 mức', 'rates vary', INK, 22) +
    lab(300, 198, 'rửa sạch muối', 'rinse clean', GREEN, 22),
    236
  );

  var figC1 = card(
    bucket(30, 16, 144, 94, { fresh: true }) +
    '<ellipse cx="84" cy="42" rx="7" ry="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>' + '<ellipse cx="120" cy="42" rx="7" ry="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>' +
    bucket(226, 16, 144, 94, { dots: 14 }) +
    '<ellipse cx="258" cy="42" rx="7" ry="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>' + '<ellipse cx="284" cy="42" rx="7" ry="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>' + '<ellipse cx="310" cy="42" rx="7" ry="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>' + '<ellipse cx="336" cy="42" rx="7" ry="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>' +
    lab(102, 138, '1,00: 20 nổi', '1.00: 20', WATER_ST, 22) +
    lab(298, 138, '1,10: 55 nổi', '1.10: 55', BLUE, 22) +
    lab(200, 184, '35 hạt nổi thêm là gì?', 'what are the extra 35?', RED, 22),
    224
  );

  var figC2 = card(
    rect(20, 18, 166, 90, '#f8fafc', SLATE, 1.5, 8) +
    rect(214, 18, 166, 90, '#f8fafc', SLATE, 1.5, 8) +
    grain(76, 62, 'full', 11, 6) + grain(128, 62, 'full', 11, 6) +
    grain(272, 62, 'half', 11, 6) + grain(324, 62, 'empty', 11, 6) +
    lab(103, 138, 'mớ hạt chìm', 'sunk batch', BLUE, 22) +
    lab(297, 138, 'mớ hạt nổi', 'floated', AMBER, 22) +
    lab(200, 184, 'thử nảy mầm cách nào?', 'how to test sprouting?', RED, 22),
    224
  );

  var figP1 = card(
    bucket(30, 16, 144, 94, { liqTop: 18, dots: 12 }) + egg(102, 62) +
    go(182, 64, 218, 64, AMBER, 3) +
    bucket(226, 16, 144, 94, { liqTop: 34, dots: 16 }) + egg(298, 54) +
    lab(102, 138, 'trưa nắng', 'at noon', SLATE, 22) +
    lab(292, 138, 'chiều: cao hơn', 'later: higher', BLUE, 22) +
    lab(200, 184, 'vì sao trứng nổi cao?', 'why does egg sit higher?', RED, 22),
    224
  );

  var figP2 = card(
    rect(12, 18, 376, 130, '#ffffff', LINE, 1.8, 12) +
    lab(200, 56, '150 g muối + 1 kg nước', '150 g salt + 1 kg water', INK, 22) +
    lab(200, 102, '150 : 1 000 = 15%!', '150 / 1,000 = 15%!', BLUE, 22) +
    lab(200, 184, 'Bạn Phúc sai ở đâu?', 'Where is Phuc wrong?', RED, 22),
    224
  );

  var figP3 = card(
    bucket(30, 16, 144, 94, { dots: 14 }) +
    bucket(226, 16, 144, 94, { dots: 14 }) +
    lab(102, 138, 'muối: 1,10', 'salt: 1.10', BLUE, 22) +
    lab(298, 138, 'đường: 1,10', 'sugar: 1.10', AMBER, 22) +
    lab(200, 184, 'số hạt nổi ra sao?', 'how many grains float?', RED, 22),
    224
  );

  var figP4 = card(
    rect(10, 16, 380, 148, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 54, '10 kg nước muối 15%', '10 kg of 15% brine', INK, 22) +
    lab(200, 110, '+ 5 kg nước lã từ lúa ướt', '+ 5 kg water on wet seed', BLUE, 22) +
    lab(200, 194, 'nồng độ mới bao nhiêu %?', 'what is the new %?', RED, 22),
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
      ['A', '1,02', '1.02', '12', '12'],
      ['B', '1,10', '1.10', '90', '90'],
      ['C', '1,11', '1.11', '12', '12'],
      ['D', '1,20', '1.20', '40', '40']
    ];
    var s = lab(56, 28, 'Xô', 'Bucket', SLATE, 22) +
      lab(182, 28, 'g/mL', 'g/mL', SLATE, 22) +
      lab(316, 28, 'Phút', 'Min', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-bucket="' + r[0] + '"') +
        same(56, y0 + 24, r[0], INK, 22) +
        lab(182, y0 + 24, r[1], r[2], INK, 22) +
        same(316, y0 + 24, r[3], INK, 22);
    });
    return card(s + lab(200, 352, '1,08–1,13 · 10–15 ph: ?', '1.08–1.13 · 10–15 min: ?', RED, 22), 392);
  })();

  var figA1 = card(
    bucket(30, 16, 144, 94, { dots: 14 }) + egg(102, 48) +
    bucket(226, 16, 144, 94, { dots: 6, undissolved: true }) + egg(298, 88) +
    lab(102, 138, 'trái: nổi', 'left: floats', BLUE, 22) +
    lab(298, 138, 'phải: lạo xạo', 'right: gritty', AMBER, 22) +
    lab(200, 184, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    224
  );

  var figA2 = card(
    bucket(20, 18, 104, 88, { dots: 12 }) +
    bucket(148, 18, 104, 88, { dots: 12 }) +
    bucket(276, 18, 104, 88, { dots: 12 }) +
    lab(72, 136, '10 ph', '10 min', BLUE, 22) +
    lab(200, 136, '30 ph', '30 min', AMBER, 22) +
    lab(328, 136, '60 ph', '60 min', RED, 22) +
    lab(200, 184, 'thử sao cho công bằng?', 'how to test fairly?', RED, 22),
    224
  );

  var figA3 = card(
    rect(10, 18, 380, 132, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Đổ hết hũ muối vô đi,', 'Dump the whole salt jar,', INK, 22) +
    lab(200, 104, 'càng mặn lọc càng kĩ!', 'saltier sorts better!', INK, 22) +
    lab(200, 186, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altBucket = q('Xô xám đựng nước muối xanh dương có chấm trắng và hạt lúa vàng.', 'Grey bucket of blue brine with white salt dots and yellow rice grains.');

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
    id: 'c8-seed-brine',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Dung dịch: lúa trồng ở ruộng nước ngọt, sao trước vụ ông ngoại lại ngâm lúa giống trong nước muối?',
      'Solutions extension: rice grows in fresh water, so why do farmers sort rice seed in salty water first?'
    ),
    terms: [
      q('dung dịch', 'solution'),
      q('dung môi', 'solvent'),
      q('chất tan', 'solute'),
      q('nồng độ phần trăm', 'mass percent'),
      q('khối lượng riêng', 'density'),
      q('bão hoà', 'saturated')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Kiến Thức Tự Tôi', verified: '2026-12-31', title: q('Ngâm lúa giống và vớt bỏ hạt lép', 'Soaking rice seed and skimming off empty grains (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=APz8sriEJQo' },
      { kind: 'video', lang: 'en', source: 'Gurusinghe Foundation', verified: '2026-12-31', title: q('Thử nước muối bằng quả trứng rồi lọc lúa giống (tiếng Anh)', 'Testing brine with an egg, then sorting paddy seed'), url: 'https://www.youtube.com/watch?v=I7B1-RBN7VM' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Sắp vô vụ, ông ngoại đem bao lúa giống ra sân. Ông đổ lúa vào xô nước lã, vớt bỏ lớp hạt nổi. Tưởng vậy là xong, ai ngờ ông lấy hũ muối hột đổ vào xô khác, khuấy tan, thả thử quả trứng gà, rồi trút mớ lúa vừa chìm vào đó. Lại thêm một lớp hạt nổi lên.',
          'Before planting season, Grandpa brings out a bag of rice seed. He pours it into plain water and skims off the floaters. Then he dissolves salt in another bucket, tests it with an egg, and pours in the sunk seeds—and another layer floats up.'
        ),
        prompt: q(
          'Lúa trồng ở ruộng nước ngọt, sao ông ngoại lại đem lúa giống ngâm nước muối?',
          'Rice grows in fresh water, so why does Grandpa sort rice seed in salty water?'
        ),
        figure: {
          svg: figHook,
          alt: q('Xô nước lã lọc hạt lép mũi tên sang xô nước muối có trứng gà và thêm hạt nổi, hỏi sao ngâm nước muối.', 'Plain water bucket pointing to brine bucket with an egg and more floating grains, asking why use salty water.')
        },
        options: [
          { text: q('Để muối thấm vào vỏ hạt làm hạt nảy mầm nhanh gấp đôi ngoài ruộng', 'So salt soaks into husks and makes seeds sprout twice as fast outdoors') },
          { text: q('Để nước muối đẩy lên mạnh hơn, tách thêm các hạt chưa đầy ruột', 'So denser brine pushes harder, floating grains with half-empty kernels') },
          { text: q('Để rửa sạch lớp đất cát bám trên vỏ trấu trước khi đem đi gieo', 'So salty water washes off soil dust stuck to husks before sowing') }
        ],
        answer: 1,
        reveal: q(
          'Nước muối đẩy lên mạnh hơn nước lã, nên những hạt có ruột nhưng chưa đầy cũng nổi lên theo để ông vớt bỏ, chỉ giữ lại hạt chắc khoẻ.',
          'Salty water pushes upward more strongly than plain water, floating grains that are not completely full so only heavy, full seeds stay at the bottom.'
        )
      },

      explore: {
        intro: q(
          'Xô mẫu giả sử: 10 kg nước, 1,5 kg muối tan hết, thả 200 hạt có 50 hạt nổi. Đoán trước rồi xem.',
          'Supposed baseline: 10 kg water, 1.5 kg dissolved salt, 50 of 200 grains float. Guess first.'
        ),
        widget: 'c8-seed-brine/lab',
        tasks: [
          { id: 'c8hl-t1', auto: true, text: q('Mở Hạt nổi nhiều hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Do more or fewer grains float? Get 4 cases right on the first guess.') },
          { id: 'c8hl-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8hl-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong trò 1, hai ca nào số hạt nổi như cũ, và vì sao?', 'Answer, then tick: in game 1, which two cases leave the number of floating grains unchanged, and why?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Trong bao lúa giống có mấy kiểu hạt?', 'What kinds of grains sit inside a seed bag?'),
            items: [
              { svg: figGrains, alt: q('Ba kiểu hạt lúa: hạt lép rỗng, hạt lửng tô nửa, hạt chắc tô kín màu vàng.', 'Three rice grains: empty husk, half-filled grain, and solid full yellow grain.'),
                text: q('Hạt lép chỉ có vỏ trấu; hạt lửng có ruột chưa đầy; hạt chắc thì ruột đầy hẳn.', 'Empty grains hold only husk; half-full grains lack a full kernel; full grains are packed solid.') },
              { svg: figGrains, alt: q('Hạt lửng còn khoảng trống khí nên nhẹ hơn hạt chắc cùng cỡ.', 'Half-full grain has an air pocket so it is lighter than a full grain of the same size.'),
                text: q('Trong vỏ hạt lửng còn khoảng trống khí, nên cả hạt nhẹ hơn hạt chắc cùng cỡ.', 'Air space inside a half-full grain makes it lighter than a full grain of the same size.') },
              { svg: figGrains, alt: q('Ruột hạt là thức ăn dự trữ nuôi cây mạ lúc mới nhú.', 'The kernel stores food to nourish the young rice seedling.'),
                text: q('Ruột hạt là phần thức ăn để dành nuôi cây mạ non lúc mới nhú lên.', 'The kernel stores food that feeds the young rice seedling when it first sprouts.') },
              { svg: figGrains, alt: altBucket,
                text: q('Hạt chắc có đủ thức ăn nuôi mạ non mọc khoẻ và đều hơn ngoài ruộng.', 'Full grains store enough food for young seedlings to grow stronger and more evenly.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Muối thấm vào làm hạt lúa nhẹ đi? Không: hạt vẫn vậy, chỉ có nước muối nặng hơn nước lã.', 'Does salt soak in to make seeds lighter? No: seeds stay the same; the brine itself is heavier.') },
          {
            type: 'check',
            question: mc('c8hl-c1', 'explain',
              q('Giả sử 200 hạt thả nước lã 1,00 g/mL có 20 hạt nổi; vớt lên thả nước muối 1,10 g/mL thì 55 hạt nổi. 35 hạt nổi thêm là hạt gì?',
                'Suppose 20 of 200 grains float in 1.00 g/mL plain water, and 55 float when moved to 1.10 g/mL brine. What are the extra 35 floaters?'),
              [
                [q('Hạt lép rỗng ruột đã bị ngấm đầy nước lã nên lúc đầu chìm xuống đáy', 'Empty husks that soaked up plain water so they sank the first time'),
                  q('Hạt lép nhẹ hơn nước lã vốn đã nổi ngay ở lần đầu — còn loại hạt nào chìm ở 1,00 nhưng nổi ở 1,10?', 'Empty husks lighter than plain water already floated first—which grains sink at 1.00 yet float at 1.10?')],
                [q('Hạt lửng có khối lượng riêng nằm giữa 1,00 và 1,10 g/mL', 'Half-full grains whose density sits between 1.00 and 1.10 g/mL'),
                  q('Chìm ở 1,00 nhưng nổi ở 1,10 g/mL nghĩa là khối lượng riêng của 35 hạt đó nằm giữa hai mức này.', 'Sinking at 1.00 yet floating at 1.10 g/mL puts their density between those two values.'), true],
                [q('Hạt chắc có khối lượng riêng lớn hơn 1,10 g/mL bị nước đẩy lên mặt', 'Full grains denser than 1.10 g/mL pushed up to the surface'),
                  q('Vật có khối lượng riêng lớn hơn chất lỏng 1,10 g/mL thì sẽ chìm hay nổi?', 'Does an object denser than a 1.10 g/mL liquid sink or float?')],
                [q('Hạt lép mới bị vỏ trấu nứt ra khi chuyển từ xô nước lã sang xô muối', 'Empty husks whose shells cracked when moved into the brine bucket'),
                  q('Chuyển nhẹ hạt sang xô khác không làm 35 hạt chắc biến thành hạt lép được.', 'Moving seeds between buckets cannot turn 35 full grains into empty husks.')]
              ],
              q('20 hạt nổi trong nước lã có khối lượng riêng nhỏ hơn 1,00 g/mL. 35 hạt chìm ở 1,00 nhưng nổi ở 1,10 g/mL có khối lượng riêng nằm giữa hai mức đó — chính là nhóm hạt lửng.',
                'The first 20 floaters are less dense than 1.00 g/mL. The extra 35 sank at 1.00 yet floated at 1.10 g/mL, so their density lies between 1.00 and 1.10 g/mL—the half-full grains.'),
              { svg: figC1, alt: q('Xô nước lã 1,00 có 20 hạt nổi và xô nước muối 1,10 có 55 hạt nổi, hỏi 35 hạt thêm là gì.', 'Plain water 1.00 with 20 floaters and brine 1.10 with 55 floaters, asking what the extra 35 are.') })
          },
          {
            type: 'chain',
            title: q('Vì sao nước muối nặng hơn và mỗi nơi pha một mức?', 'Why is brine heavier and why do rates vary?'),
            items: [
              { svg: figBrine, alt: q('Xô nước lã xanh nhạt mũi tên sang xô nước muối xanh đậm có chấm trắng.', 'Light blue plain water bucket pointing to darker blue brine bucket with white salt dots.'),
                text: q('Muối tan làm xô nặng thêm nhiều mà nước chỉ dâng chút ít, nên mỗi lít nặng hơn.', 'Dissolved salt adds much mass with little volume rise, making each litre heavier.') },
              { svg: figBrine, alt: altBucket,
                text: q('**Nồng độ phần trăm** là số gam **chất tan** có trong 100 gam **dung dịch** gồm muối và **dung môi**.', '**Mass percent** is grams of **solute** in 100 grams of **solution** (salt plus **solvent**).') },
              { svg: figRealNum, alt: q('Số đo thật: ở Nhật lúa tẻ 1,13 g/mL, lúa nếp 1,08 g/mL; Đài Loan khoảng 25% hạt nhẹ hơn 1,13.', 'Measured: Japan uses 1.13 g/mL for regular rice, 1.08 for glutinous; Taiwan sees about 25% below 1.13.'),
                text: q('Ở Nhật, lúa tẻ lọc ở 1,13 g/mL, lúa nếp 1,08 g/mL; mỗi nơi chọn mức khác nhau.', 'In Japan, regular rice uses 1.13 g/mL and glutinous 1.08 g/mL; each region picks its own rate.') },
              { svg: figRealNum, alt: altBucket,
                text: q('Nghiên cứu ở Đài Loan ghi nhận khoảng 25% lúa giống nhẹ hơn mức 1,13 g/mL.', 'A study in Taiwan found about 25% of rice seed was lighter than 1.13 g/mL.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Hạt nào chìm trong nước lã cũng là hạt chắc? Không: nhiều hạt lửng vẫn nặng hơn nước lã nên chìm theo.', 'Is every grain that sinks in plain water full? No: many half-full grains are still denser than plain water.') },
          {
            type: 'check',
            question: mc('c8hl-c2', 'real-world',
              q('Giả sử ông muốn biết mớ hạt chìm có thật nảy mầm khá hơn mớ hạt nổi không. Cách kiểm nào chắc nhất?',
                'Suppose Grandpa wants to check whether sunk seeds truly sprout better than floated ones. Which test is best?'),
              [
                [q('Lấy 100 hạt mỗi mớ, rửa sạch, ủ cùng khay cùng ẩm rồi đếm hạt nảy mầm', 'Take 100 seeds from each, rinse clean, sprout on one damp tray, and count'),
                  q('Cùng số lượng, rửa sạch và ủ cùng điều kiện cho thấy trực tiếp tỉ lệ nảy mầm của hai mớ.', 'Equal counts rinsed and sprouted under matching conditions directly compare germination.'), true],
                [q('Cân 100 hạt ở mỗi mớ xem bên nào nặng hơn rồi kết luận ngay về sức nảy mầm', 'Weigh 100 seeds from each batch to see which is heavier and conclude at once'),
                  q('Cân nặng cho biết hạt nặng hơn, nhưng có đo trực tiếp số hạt thật sự nảy mầm không?', 'Weighing checks mass, yet does it directly measure how many seeds actually sprout?')],
                [q('Nhìn màu vỏ trấu của hai mớ xem bên nào vàng sáng hơn thì đoán nảy mầm tốt hơn', 'Compare husk colours of both batches and guess the brighter yellow sprouts better'),
                  q('Màu vỏ trấu bên ngoài có cho biết chắc chắn phôi hạt bên trong nảy mầm được không?', 'Can outer husk colour reliably tell whether the seeds inside will actually sprout?')],
                [q('Chỉ lấy 100 hạt ở mớ chìm đem rửa sạch, ủ ẩm rồi đếm số hạt nảy mầm', 'Rinse and sprout only 100 seeds from the sunk batch and count how many sprout'),
                  q('Chỉ ủ mỗi mớ hạt chìm thì lấy con số nào để so với mớ hạt nổi?', 'If you sprout only sunk seeds, what number can you compare against the floated batch?')]
              ],
              q('Muốn biết mớ chìm có nảy mầm khá hơn mớ nổi không, cần lấy cùng 100 hạt mỗi mớ, rửa sạch muối, ủ trong cùng khay cùng độ ẩm rồi đếm số hạt nảy mầm của cả hai bên.',
                'To compare sprouting fairly, take 100 seeds from each batch, rinse off salt, sprout both on the same damp tray, and count how many sprout in each.'),
              { svg: figC2, alt: q('Hai khung chứa mớ hạt chìm và mớ hạt nổi, hỏi thử nảy mầm cách nào chắc nhất.', 'Two boxes with sunk and floated seed batches, asking which sprouting test is best.') })
          },
          { type: 'callout', kind: 'warning', text: q('Lúa giống mua sẵn dễ tẩm thuốc, nhuộm màu: không bốc tay, không cho gà vịt ăn; người lớn lọc; không đổ nước muối ra cây, ruộng.', 'Store seed may carry pesticide dye: never handle bare-handed or feed poultry; adults sort; never pour brine on plants or fields.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: hạt lửng nhẹ, nước muối nặng, mỗi nơi một mức, nhớ rửa sạch muối.', 'Summary of four points: half-full grains are lighter, brine is denser, rates vary, rinse off salt.') },
        keyPoints: [
          { svg: figGrains, alt: q('Ba kiểu hạt lúa: hạt lép, hạt lửng và hạt chắc.', 'Three rice grain types: empty, half-full, and full.'),
            text: q('Hạt lửng còn khí bên trong nên nhẹ hơn hạt chắc.', 'Half-full grains hold air and weigh less than full ones.') },
          { svg: figBrine, alt: altBucket,
            text: q('Nước muối nặng hơn nước lã nên đẩy hạt lửng nổi lên.', 'Salty water is denser than plain water, floating half-full grains.') },
          { svg: figRealNum, alt: q('Số đo thật: Nhật dùng 1,13 và 1,08 g/mL; Đài Loan khoảng 25% hạt nhẹ hơn.', 'Measured: Japan uses 1.13 and 1.08 g/mL; Taiwan sees about 25% lighter grains.'),
            text: q('Mỗi giống và mỗi nơi chọn một mức nước muối riêng.', 'Different varieties and regions choose their own brine density.') },
          { svg: figSummary, alt: altBucket,
            text: q('Lọc xong đãi sạch muối; không đổ nước muối ra cây hay ruộng.', 'Rinse sorted seed clean; never pour leftover brine on plants or fields.') }
        ],
        links: [
          { lesson: 'c8-solutions', note: q('Nối Dung dịch: nồng độ phần trăm tính theo khối lượng cả dung dịch gồm muối và nước.', 'Links to Solutions: mass percent divides solute mass by the whole solution mass.') },
          { lesson: 'p8-density', note: q('Nối Khối lượng riêng: hạt nổi hay chìm tuỳ khối lượng riêng hạt so với chất lỏng.', 'Links to Density: floating or sinking depends on seed density versus liquid density.') }
        ]
      },

      practice: {
        questions: [
          mc('c8hl-p1', 'connect',
            q('Nối Dung dịch: giả sử xô nước muối để ngoài nắng gắt từ trưa tới chiều, nước cạn bớt, chưa có muối đọng lại, quả trứng lại nổi cao hơn hồi trưa. Vì sao?',
              'Link to Solutions: suppose a brine bucket sits in hot sun from noon to afternoon; water drops, no salt settles out, and the egg floats higher. Why?'),
            [
              [q('Nắng làm quả trứng nở to hơn nhiều lần nên nhẹ đi hẳn so với hồi trưa', 'Sunlight makes the egg swell much larger so it gets far lighter than at noon'),
                q('Vỏ trứng gà có nở to gấp nhiều lần dưới nắng hay mực nước trong xô vừa đổi?', 'Does an eggshell swell many times bigger in sun, or did the bucket’s water level change?')],
              [q('Nước cạn xuống làm đáy xô gần mặt nước hơn nên đẩy trứng cao lên thêm', 'Lower water brings the bucket floor closer to the surface and pushes the egg up'),
                q('Quả trứng đang nổi tự do không chạm đáy — lượng nước mất đi đã làm đổi gì của dung dịch?', 'The egg floats freely without touching bottom—what did losing water do to the solution?')],
              [q('Nước bay hơi còn muối giữ nguyên nên nồng độ tăng, mỗi lít nước nặng hơn', 'Water evaporated while salt stayed, raising concentration and density per litre'),
                q('Nước bay hơi còn muối ở lại làm nồng độ phần trăm và khối lượng riêng của dung dịch đều tăng.', 'Evaporating water leaves salt behind, raising both mass percent and density.'), true],
              [q('Muối trong xô tự sinh thêm dưới ánh nắng nên lượng chất tan tăng gấp đôi', 'Salt in the bucket multiplied under sunlight, doubling the amount of solute'),
                q('Ánh nắng có tự tạo ra thêm muối ăn trong xô không, hay chỉ làm nước bay hơi?', 'Can sunlight create extra salt out of nothing, or does it only evaporate water?')]
            ],
            q('Dưới nắng gắt, chỉ có nước bay hơi còn lượng muối giữ nguyên. Vì vậy nồng độ phần trăm tăng lên, mỗi lít nước muối nặng hơn nên đẩy quả trứng nổi cao hơn hồi trưa.',
              'Under hot sun, only water evaporates while salt stays behind. Both concentration and density rise, so the brine supports the egg higher than at noon.'),
            { svg: figP1, alt: q('Xô nước muối hồi trưa và buổi chiều cạn bớt nước, quả trứng nổi cao hơn, hỏi vì sao.', 'Brine bucket at noon and afternoon with lower water and higher egg, asking why.') }),
          mc('c8hl-p2', 'find-error',
            q('Bạn Phúc cân 150 g muối, đổ vào 1 kg nước, khuấy tan hết rồi nói: "150 trên 1 000, vậy là nước muối 15%." Bạn Phúc sai ở đâu?',
              'Phuc weighs 150 g of salt, dissolves it in 1 kg of water, and says: "150 over 1,000, so this is 15% brine." Where is Phuc wrong?'),
            [
              [q('Phúc quên đổi 1 kg nước thành 100 g trước khi lấy 150 chia cho khối lượng nước', 'Phuc forgot to turn 1 kg of water into 100 g before dividing 150 by water mass'),
                q('1 kg đúng bằng 1 000 g rồi — cái mẫu số trong công thức nồng độ phần trăm phải gồm những gì?', '1 kg is indeed 1,000 g—what must the bottom of the mass percent formula include?')],
              [q('150 g muối không bao giờ tan hết trong 1 kg nước ở nhiệt độ thường được', '150 g of salt can never dissolve in 1 kg of water at room temperature'),
                q('1 kg nước ở nhiệt độ phòng hoà tan được hơn 300 g muối ăn — Phúc sai ở phép chia nào?', '1 kg of room-temperature water dissolves over 300 g of salt—where is Phuc’s maths error?')],
              [q('Phúc phải lấy khối lượng nước chia cho khối lượng muối mới ra nồng độ phần trăm', 'Phuc should divide water mass by salt mass to find mass percent concentration'),
                q('Nồng độ phần trăm là phần gam chất tan trong 100 g dung dịch — chất tan nằm ở tử hay mẫu?', 'Mass percent is solute grams per 100 g solution—does solute go on top or bottom?')],
              [q('Phúc chia cho 1 000 g nước mà quên cộng thêm 150 g muối vào khối lượng dung dịch', 'Phuc divided by 1,000 g of water instead of adding 150 g salt for total solution mass'),
                q('Khối lượng cả dung dịch là 1 000 + 150 = 1 150 g, nên nồng độ thật chỉ khoảng 13%.', 'Total solution mass is 1,000 + 150 = 1,150 g, so the true mass percent is about 13%.'), true]
            ],
            q('Nồng độ phần trăm phải chia khối lượng muối cho khối lượng cả dung dịch (muối cộng nước): 150 ÷ (1 000 + 150) ≈ 13%, không phải 15%.',
              'Mass percent divides salt mass by the whole solution mass (salt plus water): 150 ÷ (1,000 + 150) ≈ 13%, not 15%.'),
            { svg: figP2, alt: q('Khung ghi 150 g muối cộng 1 kg nước, Phúc tính 150 chia 1 000 bằng 15%, hỏi sai ở đâu.', 'Box showing 150 g salt + 1 kg water and Phuc’s 150/1,000 = 15%, asking where Phuc is wrong.') }),
          mc('c8hl-p3', 'what-if',
            q('Giả sử nhà hết muối, dì pha nước đường tới khi đo đúng 1,10 g/mL như xô nước muối cũ. Thả cùng loại lúa vào thì số hạt nổi ra sao, vì sao?',
              'Suppose the house is out of salt, so Aunt makes sugar water measuring 1.10 g/mL like the old brine. Dropping the same rice in, how many grains float and why?'),
            [
              [q('Gần như nhau, vì hạt nổi hay chìm tuỳ khối lượng riêng dung dịch, không tuỳ chất tan', 'Almost the same, since floating depends on liquid density rather than which solute'),
                q('Cùng khối lượng riêng 1,10 g/mL thì lực đẩy của chất lỏng lên hạt lúa gần như nhau.', 'At the same 1.10 g/mL density, the liquid lifts the same grains regardless of solute.'), true],
              [q('Tất cả hạt đều chìm xuống đáy vì đường ngọt không có khả năng đẩy hạt lúa nổi lên', 'All grains sink to the bottom because sweet sugar cannot push rice grains upward'),
                q('Vật nổi hay chìm trong chất lỏng là do vị mặn ngọt hay do khối lượng riêng của chất lỏng?', 'Does floating depend on salty versus sweet taste, or on the liquid’s density?')],
              [q('Tất cả hạt đều nổi lên mặt vì nước đường dính hơn nên kéo luôn cả hạt chắc lên trên', 'All grains float on top because sticky sugar water pulls even full grains upward'),
                q('Hạt chắc có khối lượng riêng lớn hơn 1,10 g/mL thì thả vào chất lỏng 1,10 g/mL sẽ chìm hay nổi?', 'Will a full grain denser than 1.10 g/mL sink or float in a 1.10 g/mL liquid?')],
              [q('Chỉ có hạt lép nổi như nước lã vì đường tan không làm tăng khối lượng riêng của nước', 'Only empty husks float as in plain water because dissolved sugar does not raise density'),
                q('Đề đã cho biết nước đường đó đo được đúng 1,10 g/mL bằng xô nước muối cũ rồi.', 'The prompt states that the sugar water already measures 1.10 g/mL, matching the brine.')]
            ],
            q('Số hạt nổi sẽ gần như nhau. Việc hạt nổi hay chìm phụ thuộc vào khối lượng riêng của dung dịch so với hạt (đều 1,10 g/mL), không phụ thuộc chất tan là muối hay đường.',
              'Nearly the same number of grains float. Floating or sinking depends on the solution’s density relative to the seeds (both 1.10 g/mL), not on whether salt or sugar is dissolved.'),
            { svg: figP3, alt: q('Hai xô đều 1,10 g/mL: trái là nước muối, phải là nước đường, hỏi số hạt nổi ra sao.', 'Two buckets both at 1.10 g/mL: salt water left and sugar water right, asking how many grains float.') }),
          {
            id: 'c8hl-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử xô có 10 kg nước muối 15%. Lúa ướt đem theo 5 kg nước lã vào xô, không mất chút muối nào. Nồng độ mới là bao nhiêu phần trăm?',
              'Suppose a bucket holds 10 kg of 15% brine. Wet seed brings in 5 kg of plain water with no salt lost. What is the new mass percent?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 10 kg nước muối 15% cộng 5 kg nước lã từ lúa ướt, hỏi nồng độ mới.', 'Box showing 10 kg of 15% brine plus 5 kg plain water from wet seed, asking for new %.') },
            answer: 10, tolerance: 0, unit: q('%', '%'),
            commonErrors: [
              { value: 15, feedback: q('Lượng muối giữ nguyên nhưng khối lượng cả dung dịch đã tăng thêm 5 kg nước lã — nồng độ có giữ nguyên được không?', 'The salt mass stayed the same, yet total solution mass grew by 5 kg of water—can the % stay unchanged?') },
              { value: 30, feedback: q('Con lấy 1,5 kg muối chia cho 5 kg nước thêm vào rồi — mẫu số phải là khối lượng cả dung dịch sau khi thêm là mấy kg?', 'You divided 1.5 kg salt by only the 5 kg added water—what is the total solution mass now?') },
              { value: 7.5, feedback: q('Con chia đôi nồng độ, nhưng cả xô có nặng gấp đôi lúc đầu không? Trước là 10 kg, giờ là mấy kg?', 'You halved the percent, but did the bucket double in mass? It was 10 kg before; how many kg is it now?') }
            ],
            wrongFeedback: q('Con tính hai bước: trong 10 kg nước muối 15% có mấy kg muối, và sau khi thêm 5 kg nước thì cả xô nặng mấy kg?', 'Try two steps: how many kg of salt are in 10 kg of 15% brine, and what is the new total mass after adding 5 kg water?'),
            hint: q('Tìm khối lượng muối trước, rồi chia cho tổng khối lượng dung dịch mới và nhân 100 ra bao nhiêu?', 'Find the salt mass first, then divide by the new total solution mass and multiply by 100—what do you get?'),
            explain: q('Lượng muối ban đầu: 10 × 15% = 1,5 kg. Khối lượng dung dịch mới: 10 + 5 = 15 kg. Nồng độ mới: (1,5 ÷ 15) × 100% = 10%.',
              'Initial salt mass: 10 × 15% = 1.5 kg. New solution mass: 10 + 5 = 15 kg. New mass percent: (1.5 ÷ 15) × 100% = 10%.')
          },
          {
            id: 'c8hl-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng của một mẻ lọc lúa giống bằng nước muối.',
              'Put the 5 stages of sorting a batch of rice seed in salty water in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 joined by arrows for ordering five stages.') },
            items: [
              { text: q('Khuấy cho muối tan hết trong nước', 'Stir until all salt dissolves in water') },
              { text: q('Thả quả trứng gà để thử độ đậm', 'Drop in a fresh egg to check brine strength') },
              { text: q('Trút lúa vào xô rồi khuấy nhẹ tay', 'Pour in the rice seed and stir gently') },
              { text: q('Vớt bỏ lớp hạt nổi trên mặt nước', 'Skim off the layer of floating grains') },
              { text: q('Lấy hạt chìm đem rửa nước sạch nhiều lần', 'Take the sunk seeds and rinse repeatedly in clean water') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Với mỗi chặng, con hỏi: phải xong việc gì trước thì mới làm được việc này?', 'Not in order yet. For each stage, ask: what must be finished before this can be done?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Khuấy tan hết muối -> thả trứng thử độ đậm -> trút lúa khuấy nhẹ -> vớt bỏ hạt nổi -> rửa sạch hạt chìm bằng nước sạch nhiều lần.',
              'Dissolve salt -> test with egg -> pour seed and stir gently -> skim floaters -> rinse sunk seeds repeatedly in clean water.')
          },
          mc('c8hl-p6', 'real-world',
            q('Bảng bốn xô giả sử: mẻ này cần nước muối 1,08 tới 1,13 g/mL và ngâm 10 tới 15 phút. Chọn xô nào?',
              'Table of four supposed buckets: this batch needs 1.08 to 1.13 g/mL brine and 10 to 15 min soaking. Which bucket?'),
            [
              [q('Xô A, vì ngâm đúng 12 phút nằm gọn trong khoảng cho phép', 'Bucket A, because 12 min sits neatly inside the allowed time range'),
                q('Xô A có thời gian 12 phút đạt, nhưng 1,02 g/mL có nằm trong 1,08 tới 1,13 g/mL không?', 'Bucket A meets 12 min, yet is 1.02 g/mL within 1.08 to 1.13 g/mL?')],
              [q('Xô B, vì khối lượng riêng 1,10 g/mL nằm ngay giữa khoảng cần', 'Bucket B, because 1.10 g/mL sits right in the middle of the target range'),
                q('Xô B có độ đậm 1,10 g/mL đạt, nhưng ngâm tới 90 phút có nằm trong 10 tới 15 phút không?', 'Bucket B meets 1.10 g/mL, yet is 90 min within 10 to 15 min?')],
              [q('Xô C, vì đạt 1,11 g/mL và chỉ ngâm 12 phút', 'Bucket C, because 1.11 g/mL and 12 min both fit the rules'),
                q('Xô C đạt cả hai điều kiện: 1,11 g/mL (trong 1,08–1,13) và 12 phút (trong 10–15).', 'Bucket C meets both rules: 1.11 g/mL (in 1.08–1.13) and 12 min (in 10–15).'), true],
              [q('Xô D, vì 1,20 g/mL đậm hơn nên lọc kĩ hơn trong 40 phút', 'Bucket D, because 1.20 g/mL is stronger and sorts longer in 40 min'),
                q('So cả 1,20 g/mL lẫn 40 phút của xô D với hai điều kiện xem có đạt mức nào không?', 'Check both 1.20 g/mL and 40 min against the limits—does Bucket D pass either?')]
            ],
            q('Chỉ xô C đạt cả hai điều kiện: 1,11 g/mL (trong 1,08–1,13) và 12 phút (trong 10–15). Xô A quá nhạt (1,02), xô B ngâm quá lâu (90 phút), xô D vượt cả hai.',
              'Only Bucket C meets both limits: 1.11 g/mL (in 1.08–1.13) and 12 min (in 10–15). Bucket A is too weak (1.02), B soaks too long (90 min), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn xô giả sử: A 1,02 12; B 1,10 90; C 1,11 12; D 1,20 40.', 'Table of four supposed buckets: A 1.02 12; B 1.10 90; C 1.11 12; D 1.20 40.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử khi pha và lọc lúa giống: hai xô cùng muối nhưng trứng khác nhau, thử tác hại của ngâm lâu và lời em nhỏ đòi đổ hết hũ muối.',
          'Three supposed seed-sorting cases: two buckets with equal salt acting differently, testing long soaking times, and a sibling wanting to dump the whole salt jar.'
        ),
        questions: [
          mc('c8hl-a1', 'real-world',
            q('Giả sử hai xô cùng cho 8 lít nước và 1,2 kg muối hột; trứng nổi ở xô trái, cũng trứng đó chìm ở xô phải, dưới đáy xô phải còn lớp trắng lạo xạo. Nghi gì, kiểm sao?',
              'Suppose two buckets both get 8 L water and 1.2 kg coarse salt; one egg floats left, sinks right where gritty white grains sit at the bottom. Suspect and test?'),
            [
              [q('Nghi xô phải có lớp nhựa dày hơn; đổi sang quả trứng khác to hơn thả thử', 'Suspect the right bucket has thicker plastic; drop in a bigger egg to test'),
                q('Đáy xô phải đang có lớp hạt trắng lạo xạo — lớp trắng đó là chất gì chưa tan hết?', 'A gritty white layer sits at the bottom of the right bucket—what has not dissolved yet?')],
              [q('Nghi muối chưa tan hết nên nước còn nhạt; khuấy sạch đáy rồi thả lại chính trứng đó', 'Suspect salt has not dissolved so brine is weak; stir until clear and retest the same egg'),
                q('Muối nằm dưới đáy chưa tan vào nước thì dung dịch vẫn nhạt; khuấy tan hết rồi thả lại chính quả trứng đó sẽ kiểm chứng ngay.', 'Undissolved salt leaves the brine weak; stirring until clear and retesting the same egg checks this directly.'), true],
              [q('Nghi 8 lít nước ở xô phải lạnh hơn một chút; đổ thêm 1 kg muối nữa vào ngay lập tức', 'Suspect the 8 L right water is slightly cooler; pour in 1 kg extra salt right away'),
                q('Đổ thêm muối ngay khi lớp muối cũ còn nằm dưới đáy có trả lời được vì sao trứng chìm lúc đầu không?', 'Adding more salt before dissolving what is already on the bottom will not test why the egg sank first.')],
              [q('Nghi quả trứng vừa bị nứt vỏ khi di chuyển; bỏ xô phải đi pha lại từ đầu bằng nước sôi', 'Suspect the egg cracked during moving; dump the right bucket and restart with boiling water'),
                q('Trứng có dấu hiệu nứt vỏ không, hay dấu hiệu rõ nhất chính là lớp muối lạo xạo dưới đáy xô phải?', 'Is there any crack, or is the clearest clue the gritty salt sitting at the bottom of the right bucket?')]
            ],
            q('Lớp trắng lạo xạo dưới đáy xô phải cho thấy muối hột chưa tan hết nên dung dịch còn nhạt. Kiểm bằng cách khuấy tới khi đáy sạch hết hạt muối rồi thả lại chính quả trứng đó.',
              'The gritty white layer at the bottom shows coarse salt has not finished dissolving, leaving the brine weak. Stir until the bottom is clear, then drop in the exact same egg to check.'),
            { svg: figA1, alt: q('Hai xô: trái trứng nổi, phải trứng chìm và đáy có lớp trắng lạo xạo, hỏi nghi gì kiểm sao.', 'Two buckets: egg floats left, sinks right with gritty white bottom layer, asking what to suspect and test.') }),
          mc('c8hl-a2', 'real-world',
            q('Giả sử nhóm con muốn biết để lúa trong nước muối lâu có làm hạt khó nảy mầm không. Làm sao cho công bằng?',
              'Suppose your group wants to test whether long soaking in brine hurts sprouting. How do you make a fair test?'),
            [
              [q('Lấy ba bao lúa khác giống, ngâm cùng 15 phút trong ba xô khác nhau rồi đếm nảy mầm', 'Take three different rice varieties, soak all for 15 min in three buckets, and count sprouting'),
                q('Muốn thử ảnh hưởng của thời gian ngâm thì yếu tố nào phải thay đổi và yếu tố nào phải giữ giống nhau?', 'To test soaking time, which variable should change and which must stay identical?')],
              [q('Lấy 100 hạt chắc ngâm 10 phút, 100 hạt lửng ngâm 60 phút, rồi so số hạt nảy mầm', 'Soak 100 full seeds for 10 min and 100 half-full seeds for 60 min, then compare sprouting'),
                q('Nếu đổi cả loại hạt lẫn thời gian ngâm thì sao biết kết quả khác là do hạt hay do thời gian?', 'Changing both seed quality and soak time makes it impossible to tell which one caused the difference.')],
              [q('Ngâm một mẻ 60 phút không rửa muối, mẻ 10 phút thì rửa kĩ nước sạch rồi đem ủ đếm', 'Leave the 60 min batch unrinsed while rinsing the 10 min batch thoroughly before sprouting'),
                q('Một mẻ rửa muối, một mẻ để nguyên muối thì có còn là so công bằng riêng thời gian ngâm không?', 'Rinsing one batch and not the other breaks the fair comparison of soaking time alone.')],
              [q('Cùng mớ hạt chìm, cùng xô, chỉ đổi 10, 30, 60 phút; rửa, ủ như nhau, mỗi mức 100 hạt', 'Same sunk batch and brine, varying only 10, 30, 60 min; rinse and sprout 100 seeds each alike'),
                q('Giữ giống mọi thứ, chỉ đổi thời gian 10, 30, 60 phút và đếm trên cùng 100 hạt mỗi mức mới công bằng.', 'Holding everything else equal while changing only 10, 30, and 60 min across 100 seeds each is fair.'), true]
            ],
            q('Để thử công bằng, dùng cùng mớ hạt chìm và cùng xô nước muối, chỉ đổi thời gian ngâm (10, 30, 60 phút), rửa sạch và ủ ẩm giống hệt nhau, mỗi mức 100 hạt rồi đếm hạt nảy mầm.',
              'For a fair test, use the same sunk seeds and brine, changing only soaking times (10, 30, 60 min), then rinse and sprout 100 seeds per group under identical conditions.'),
            { svg: figA2, alt: q('Ba xô nước muối ghi 10 phút, 30 phút và 60 phút, hỏi thử sao cho công bằng.', 'Three brine buckets labelled 10 min, 30 min, and 60 min, asking how to test fairly.') }),
          {
            id: 'c8hl-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Đổ hết hũ muối vô luôn đi, càng mặn lọc càng kĩ!" Con trả lời em thế nào?',
              'A younger sibling says: "Dump the whole salt jar in—the saltier it is, the better it sorts!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ đòi đổ hết hũ muối, hỏi con trả lời sao.', 'Neutral frame quoting a sibling wanting to dump the whole salt jar, asking how you reply.') },
            points: [
              q('Nước muối đậm quá thì cả hạt chắc cũng nổi lên, bị vớt bỏ oan.', 'Too-dense brine floats even full seeds, throwing good seed away.'),
              q('Tốn muối vô ích và sau đó phải tốn rất nhiều nước sạch để rửa.', 'Wastes salt and takes far more clean water to rinse afterwards.'),
              q('Nên thêm muối từ từ, khuấy tan rồi thả trứng gà thử cho vừa mức.', 'Add salt gradually, dissolve it, and test with an egg to hit the right strength.')
            ],
            model: q(
              'Đừng đổ hết hũ muối em ơi! Nước muối đậm quá thì hạt chắc ruột đầy cũng nổi lên theo, vớt bỏ hết giống tốt rất uổng. Chưa kể còn tốn muối và tốn nước rửa lại nữa. Mình chỉ thêm muối từ từ, khuấy tan rồi thả quả trứng thử cho vừa độ thôi.',
              'Don’t dump the whole jar! If the brine is too dense, even heavy full seeds float up and get thrown away by mistake. It also wastes salt and takes extra clean water to rinse. Let’s add salt gradually, dissolve it, and test with an egg until it is just right.'
            ),
            explain: q('Câu trả lời tốt giải thích được: pha quá đậm làm hạt chắc cũng nổi bị bỏ oan, tốn muối và tốn công rửa; cần thêm muối từ từ và thử bằng quả trứng.',
              'A strong reply explains that overly dense brine floats good full seeds by mistake, wastes salt and rinsing water, and that salt should be added gradually and checked with an egg.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: cùng người lớn lấy 50 hạt đậu xanh (loại để nấu ăn), thả vào li nước lã, đếm hạt nổi; vớt ra, thả vào li nước đã khuấy tan 3 muỗng canh muối, đếm lại; làm 2 lần; viết 2 câu nói số hạt nổi đổi ra sao và vì sao; mớ đậu đã ngâm muối thì không đem gieo.',
          'At-home task: with an adult, drop 50 cooking mung beans into plain water and count floaters; remove them, drop them into water with 3 tbsp dissolved salt, and recount; do this 2 times; write 2 sentences on how floaters changed and why; do not plant the salted beans.'
        )
      },

      review: {
        cards: [
          { id: 'c8hl-r1', front: q('Hạt lép, hạt lửng và hạt chắc khác nhau ra sao?', 'How do empty, half-full, and full rice grains differ?'),
            back: q('Hạt lép chỉ có vỏ trấu; hạt lửng có ruột nhưng còn khoảng trống khí nên nhẹ hơn; hạt chắc ruột đầy hẳn.', 'Empty grains hold only husk; half-full grains hold air so they are lighter; full grains are packed solid.') },
          { id: 'c8hl-r2', front: q('Vì sao hoà tan muối lại làm nước muối nặng hơn nước lã?', 'Why does dissolving salt make brine heavier than plain water?'),
            back: q('Muối tan làm khối lượng xô tăng thêm nhiều nhưng thể tích nước chỉ tăng chút ít, nên khối lượng riêng tăng.', 'Dissolved salt adds much mass with little volume rise, increasing density per litre.') },
          { id: 'c8hl-r3', front: q('Nồng độ phần trăm của dung dịch nước muối được tính thế nào?', 'How is the mass percent of a brine solution calculated?'),
            back: q('Lấy khối lượng muối tan chia cho khối lượng cả dung dịch (gồm muối cộng nước), rồi nhân 100%.', 'Divide dissolved salt mass by total solution mass (salt plus water), then multiply by 100%.') },
          { id: 'c8hl-r4', front: q('Số đo thật ở Nhật và Đài Loan cho thấy điều gì về lọc lúa giống?', 'What do real measurements from Japan and Taiwan show about brine sorting?'),
            back: q('Nhật dùng 1,13 g/mL cho lúa tẻ, 1,08 g/mL cho lúa nếp; Đài Loan ghi nhận khoảng 25% hạt nhẹ hơn 1,13 g/mL.', 'Japan uses 1.13 g/mL for regular rice and 1.08 for glutinous; Taiwan found about 25% of seed below 1.13 g/mL.') },
          { id: 'c8hl-r5', front: q('Cần giữ lưu ý an toàn nào khi lọc lúa giống bằng nước muối?', 'What safety rules apply when sorting rice seed in salty water?'),
            back: q('Lúa giống mua sẵn dễ tẩm thuốc nên không bốc tay, không cho gà vịt ăn; người lớn lọc; không đổ nước muối ra cây hay ruộng.', 'Store seed may carry pesticides so never handle bare-handed or feed poultry; adults sort; never pour brine on plants or fields.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
