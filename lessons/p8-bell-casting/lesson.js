/* Lesson: p8-bell-casting — Đúc chuông đồng: sao chuông ra lò nhỏ hơn cái khuôn? /
 * Casting a bell: why does it come out smaller than its mould?
 * Bài mở rộng phần Sự nở vì nhiệt (KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-dc-why: p8dc-c1 p8dc-p1 p8dc-p2 p8dc-p3 p8dc-a1
 * - p8-dc-act: p8dc-c2 p8dc-p4 p8dc-p5 p8dc-p6 p8dc-a2 p8dc-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - National Bell Festival, https://www.bells.org/blog/how-long-does-it-take-bronze-bell-cool [trích]:
 *   đồng rót nóng tới 2 150 độ F (gần 1 180 độ C); chuông nhỏ để nguội ít nhất một ngày, chuông lớn một tới hai tuần; nguội quá nhanh dễ nứt.
 * - Central Council of Church Bell Ringers, https://history.cccbr.org.uk/pdf/Chapter_2_Bells_&_Bell_Founding.pdf [trích]:
 *   khoảng 80% đồng, 20% thiếc; nóng chừng 1 100 độ C; khuôn hai phần, chôn trong hố cho nguội đều; khuôn ẩm làm chuông rỗ.
 * - NPTEL, https://archive.nptel.ac.in/content/storage2/courses/107103012/module2/lec1.pdf [trích]:
 *   độ co khi đúc khuôn cát: đồng thanh 1,0–1,6%, có loại 2,1%; mẫu phải làm lớn hơn để bù.
 * - HTV Nhịp Sống Đương Đại, https://www.youtube.com/watch?v=2hQKRq0MYtI [xem]:
 *   nghề đúc chuông ở Long Điền hơn 200 năm; làm mẫu, làm khuôn, nấu và rót đồng, gõ thử tiếng.
 * - Taylors Bell Foundry, https://www.youtube.com/watch?v=4Ci0rlMhknI [xem]:
 *   khuôn hai phần, sấy khô, nấu đồng, rót, nguội rồi dỡ khuôn, mài và chỉnh tiếng.
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', CORE = '#d6b48a', COPE = '#7c4a2d', MOLTEN = '#f97316', BRONZE = '#b45309',
    GOLD = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|%|độ|ngày|tuần|kg|giờ|câu)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|%|°C|days?|weeks?|kg|hours?|sentences?)(?![a-z²])/g, '$1\u00a0$2');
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
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.2) + '"' : '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  function mouldSection(cx, cy, opts) {
    opts = opts || {};
    var metal = opts.molten ? MOLTEN : GOLD;
    var s = rect(cx - 68, cy - 34, 136, 88, COPE, LINE, 1.8, 6);
    if (opts.gap) {
      /* Cavity slightly wider than cooled bell */
      s += path(
        'M' + (cx - 48) + ',' + (cy + 48) +
        ' Q' + (cx - 38) + ',' + (cy + 10) + ' ' + (cx - 26) + ',' + (cy - 18) +
        ' Q' + cx + ',' + (cy - 30) + ' ' + (cx + 26) + ',' + (cy - 18) +
        ' Q' + (cx + 38) + ',' + (cy + 10) + ' ' + (cx + 48) + ',' + (cy + 48) + ' Z',
        LINE, 1.4, '#f8fafc'
      );
    }
    var w1 = opts.gap ? 42 : 46, w2 = opts.gap ? 22 : 26;
    s += path(
      'M' + (cx - w1) + ',' + (cy + 48) +
      ' Q' + (cx - w2 - 10) + ',' + (cy + 12) + ' ' + (cx - w2) + ',' + (cy - 16) +
      ' Q' + cx + ',' + (cy - 26) + ' ' + (cx + w2) + ',' + (cy - 16) +
      ' Q' + (cx + w2 + 10) + ',' + (cy + 12) + ' ' + (cx + w1) + ',' + (cy + 48) + ' Z',
      LINE, 1.6, metal
    );
    s += path(
      'M' + (cx - 32) + ',' + (cy + 48) +
      ' Q' + (cx - 24) + ',' + (cy + 14) + ' ' + (cx - 16) + ',' + (cy - 6) +
      ' Q' + cx + ',' + (cy - 16) + ' ' + (cx + 16) + ',' + (cy - 6) +
      ' Q' + (cx + 24) + ',' + (cy + 14) + ' ' + (cx + 32) + ',' + (cy + 48) + ' Z',
      LINE, 1.4, opts.ironCore ? '#94a3b8' : CORE
    );
    s += rect(cx - 7, cy - 46, 14, 20, metal, LINE, 1.4);
    if (opts.arrows) {
      s += go(cx - 64, cy + 16, cx - 44, cy + 16, BLUE, 2.8) +
        go(cx + 64, cy + 16, cx + 44, cy + 16, BLUE, 2.8);
    }
    return s;
  }

  function bellShape(cx, cy, scale, porous) {
    var k = scale || 1;
    var dx1 = Math.round(42 * k), dx2 = Math.round(22 * k), dy1 = Math.round(40 * k), dy2 = Math.round(24 * k);
    var s = path(
      'M' + (cx - dx1) + ',' + (cy + dy1) +
      ' Q' + (cx - dx2 - 8) + ',' + (cy + 6) + ' ' + (cx - dx2) + ',' + (cy - dy2) +
      ' Q' + cx + ',' + (cy - dy2 - 14) + ' ' + (cx + dx2) + ',' + (cy - dy2) +
      ' Q' + (cx + dx2 + 8) + ',' + (cy + 6) + ' ' + (cx + dx1) + ',' + (cy + dy1) + ' Z',
      LINE, 1.8, GOLD
    ) + path('M' + (cx - 9) + ',' + (cy - dy2 - 8) + ' Q' + cx + ',' + (cy - dy2 - 20) + ' ' + (cx + 9) + ',' + (cy - dy2 - 8), BRONZE, 3);
    if (porous) {
      s += dot(cx - 12, cy + 8, 2.4, '#451a03') + dot(cx + 10, cy + 16, 2.4, '#451a03') +
        dot(cx, cy - 2, 2.4, '#451a03') + dot(cx - 6, cy + 24, 2.4, '#451a03') + dot(cx + 16, cy + 28, 2.4, '#451a03');
    }
    return s;
  }

  function particleBox(cx, cy, spread, col) {
    var s = rect(cx - 62, cy - 38, 124, 76, '#f8fafc', LINE, 1.8, 8);
    var step = spread ? 28 : 18;
    for (var ix = -1; ix <= 1; ix++) {
      for (var iy = -1; iy <= 1; iy++) {
        s += dot(cx + ix * step, cy + iy * step * 0.85, 6, col, LINE, 1);
      }
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    mouldSection(100, 84, { molten: true }) +
    mouldSection(300, 84, { molten: false, gap: true }) +
    lab(100, 168, 'lúc rót: đầy', 'poured: full', BRONZE, 22) +
    lab(300, 168, 'lúc nguội: hở', 'cooled: gap', BRONZE, 22) +
    same(200, 218, '?', RED, 26),
    240
  );

  var figMould = card(
    mouldSection(200, 82, { molten: true }) +
    lab(200, 168, 'lõi trong, vỏ ngoài', 'core and outer cope', COPE, 22),
    210
  );

  var figParticles = card(
    particleBox(104, 80, true, MOLTEN) +
    go(172, 80, 228, 80, BLUE, 3) +
    particleBox(296, 80, false, GOLD) +
    lab(104, 152, 'nóng: xa', 'hot: wide', BRONZE, 22) +
    lab(296, 152, 'nguội: gần', 'cool: close', BRONZE, 22),
    194
  );

  var figPit = card(
    rect(60, 44, 280, 94, '#e7d5bc', LINE, 1.6, 8) +
    mouldSection(200, 84, { molten: false, arrows: true }) +
    lab(200, 168, 'hố đất giữ nhiệt, nguội dần', 'earth pit cools slowly', COPE, 22),
    210
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo thật nghề đúc chuông', 'Real bell-casting figures', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', MOLTEN, 1.8, 10) +
    lab(200, 86, 'Đồng rót: ~1 100 độ C', 'Pouring bronze: ~1 100 °C', BRONZE, 22) +
    rect(10, 132, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 154, 'Đồng thanh co: 1,0–1,6%', 'Bronze shrinks: 1.0–1.6%', BLUE, 22),
    208
  );

  var figSummary = card(
    mouldSection(200, 74, { molten: false, gap: true, arrows: true }) +
    path('M200,140 V244', '#cbd5e1', 2) +
    lab(100, 168, 'đồng thanh', 'bronze', BRONZE, 22) +
    lab(300, 168, 'hạt lại gần', 'closer atoms', BLUE, 22) +
    lab(100, 220, 'co 1,0–1,6%', '1.0–1.6% less', RED, 22) +
    lab(300, 220, 'hố nguội dần', 'slow pit cool', COPE, 22),
    260
  );

  var figC1 = card(
    bellShape(104, 104, 0.5, false) +
    bellShape(290, 82, 1, false) +
    lab(104, 168, 'khuôn 200 mm', '200 mm mould', INK, 22) +
    lab(290, 168, 'khuôn 2 000 mm', '2 000 mm mould', INK, 22) +
    lab(200, 228, 'khe nào rộng hơn?', 'which gap is wider?', RED, 22),
    266
  );

  var figC2 = card(
    rect(70, 44, 260, 88, '#e7d5bc', LINE, 1.6, 8) +
    mouldSection(200, 80, { molten: true }) +
    lab(200, 168, 'rót chuông lớn, hối gấp', 'big bell poured, rushed', INK, 22) +
    lab(200, 228, 'thợ nên làm gì?', 'what should founders do?', RED, 22),
    266
  );

  var figP1 = card(
    mouldSection(200, 80, { molten: false, ironCore: true }) +
    lab(200, 168, 'lõi sắt đặc quá cứng', 'solid rigid iron core', SLATE, 22) +
    lab(200, 228, 'khi nguội dễ xảy ra gì?', 'what happens on cool?', RED, 22),
    266
  );

  var figP2 = card(
    rect(12, 18, 376, 134, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Nguội xong chuông nhỏ lại,', 'Bell shrinks when cool,', INK, 22) +
    lab(200, 108, 'chắc nó cũng nhẹ đi?', 'so it must weigh less?', INK, 22) +
    lab(200, 190, 'Thịnh nhầm ở đâu?', 'Where is Thinh wrong?', RED, 22),
    232
  );

  var figP3 = card(
    mouldSection(100, 82, { molten: true }) +
    mouldSection(300, 82, { molten: true }) +
    lab(100, 168, 'đồng thanh', 'bronze', BRONZE, 22) +
    lab(300, 168, 'hợp kim co ×2', '2× shrink alloy', BLUE, 22) +
    lab(200, 228, 'cùng khuôn: vật đúc ra sao?', 'same mould: how does it look?', RED, 22),
    266
  );

  var figP4 = card(
    rect(10, 18, 380, 134, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 56, 'khuôn 800 mm · co 1,5%', 'mould 800 mm · 1.5% shrink', BLUE, 22) +
    lab(200, 108, 'mài mỗi bên đi 2 mm', 'grind 2 mm off each side', BRONZE, 22) +
    lab(200, 192, 'miệng chuông rộng mấy mm?', 'final mouth width in mm?', RED, 22),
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
      ['A', '1', '9'],
      ['B', '14', '0'],
      ['C', '6', '1'],
      ['D', '9', '4']
    ];
    var s = lab(56, 28, 'Cách', 'Plan', SLATE, 22) +
      lab(178, 28, 'Ngày chờ', 'Wait days', SLATE, 22) +
      lab(318, 28, 'Bị nứt', 'Cracked', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 62;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-way="' + r[0] + '" data-days="' + r[1] + '" data-crack="' + r[2] + '"') +
        same(56, y0 + 36, r[0], INK, 22) +
        same(178, y0 + 36, r[1], INK, 22) +
        same(318, y0 + 36, r[2], INK, 22);
    });
    return card(s + lab(200, 326, '≤ 7 ngày và ≤ 2 nứt: ?', '≤ 7 days & ≤ 2 cracked: ?', RED, 22), 366);
  })();

  var figA1 = card(
    bellShape(100, 82, 0.9, true) +
    bellShape(300, 82, 0.9, false) +
    lab(100, 164, 'sấy ngắn (rỗ)', 'less dry (pores)', RED, 22) +
    lab(300, 164, 'sấy kĩ (mịn)', 'more dry (fine)', GREEN, 22) +
    lab(200, 224, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    262
  );

  var figA2 = card(
    rect(24, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(220, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(52, 68, 100, 20, GOLD, LINE, 1.4, 3) +
    rect(248, 68, 100, 20, GOLD, LINE, 1.4, 3) +
    lab(102, 162, 'mẻ thanh A', 'bar set A', INK, 22) +
    lab(298, 162, 'mẻ thanh B', 'bar set B', INK, 22) +
    lab(200, 220, 'thử công bằng sao?', 'fair test how?', RED, 22),
    260
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Đúc xong phải đập khuôn,', 'Breaking the mould after,', INK, 22) +
    lab(200, 106, 'sao không dùng lại luôn?', 'why not reuse that clay?', INK, 22) +
    lab(200, 188, 'Con giải thích sao?', 'How do you explain?', '#334155', 22),
    226
  );

  var altMould = q('Mặt cắt ngang khuôn đúc chuông trong hố đất gồm lõi đất màu nâu nhạt ở trong, vỏ khuôn nâu đậm ở ngoài và khe đồng lỏng ở giữa.', 'Cross-section of a bell mould showing light-brown inner core, dark-brown outer cope, and molten bronze cavity between them.');
  var altParticles = q('Hai khung hạt kim loại: bên trái nóng các hạt ở xa nhau, mũi tên sang bên phải nguội các hạt xích lại gần nhau hơn.', 'Two particle boxes: left hot particles spaced farther apart, arrow to right cool particles packed closer together.');
  var altPit = q('Khuôn đúc chuông đặt trong hố đất giữ nhiệt với hai mũi tên nhỏ chỉ chiều co vào hai bên.', 'Bell mould set inside an earth pit holding heat, with two small inward arrows showing contraction.');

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
    id: 'p8-bell-casting',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng sự nở vì nhiệt: lúc rót đồng tràn kín khuôn, sao dỡ đất ra chuông lại nhỏ hơn khuôn?',
      'Extension on thermal expansion: molten bronze fills the mould, so why does the cooled bell come out smaller?'
    ),
    terms: [
      q('nở vì nhiệt', 'thermal expansion'),
      q('co lại', 'contraction'),
      q('nhiệt độ', 'temperature'),
      q('nóng chảy', 'melting'),
      q('đông đặc', 'solidification'),
      q('thể tích', 'volume'),
      q('khối lượng', 'mass'),
      q('khối lượng riêng', 'density')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'HTV Nhịp Sống Đương Đại', verified: '2026-12-31', title: q('Nghề đúc chuông đồng ở Long Điền', 'The bell-casting craft in Long Dien (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=2hQKRq0MYtI' },
      { kind: 'video', lang: 'en', source: 'Taylors Bell Foundry', verified: '2026-12-31', title: q('Một quả chuông ra đời thế nào? (tiếng Anh)', 'How to make a bell'), url: 'https://www.youtube.com/watch?v=4Ci0rlMhknI' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Ở xưởng đúc chuông Long Điền, Bà Rịa, thợ dỡ lớp đất thì quả chuông vàng nâu hiện ra. Con để ý giữa chuông và vỏ khuôn có khe hẹp chạy quanh, dù lúc rót đồng đầy tràn.',
          'At a bell foundry in Long Dien, Ba Ria, workers break away the clay to reveal a bronze bell. A narrow gap runs between bell and outer mould, even though molten metal filled it completely.'
        ),
        prompt: q(
          'Vì sao lúc rót đồng đầy kín mà khi nguội lại hở ra một khe quanh chuông?',
          'Why was the mould completely full at pouring yet shows a narrow gap once cool?'
        ),
        figure: {
          svg: figHook,
          alt: q('Trái: khuôn lúc rót đầy đồng lỏng cam; phải: lúc nguội có khe hẹp quanh quả chuông vàng nâu, kèm dấu hỏi.', 'Left: mould full of orange molten bronze; right: cooled bronze bell with thin gap inside mould, plus question mark.')
        },
        options: [
          { text: q('Một phần đồng lỏng bốc hơi bay hết qua miệng khuôn khi nguội dần', 'Part of the molten bronze evaporated through the top gate as it cooled') },
          { text: q('Khối đồng nguội nên co lại, chiếm thể tích nhỏ hơn', 'The bronze cooled and shrank, taking less volume than when hot') },
          { text: q('Lớp đất vỏ khuôn bên ngoài tự phồng rộng ra vì ngấm hơi nóng đồng', 'The outer clay shell puffed wider from absorbing heat from the bronze') }
        ],
        answer: 1,
        reveal: q(
          'Đồng thanh rót ở hơn nghìn độ nên đang nở rộng; khi nguội dần, các hạt kim loại xích lại gần nhau hơn làm quả chuông co nhỏ lại đôi chút so với lòng khuôn.',
          'Bronze is poured above a thousand degrees while expanded; as it cools, metal particles move closer together so the finished bell shrinks slightly inside its mould.'
        )
      },

      explore: {
        intro: q(
          'Chuông mẫu giả sử: lòng khuôn 500 mm, đồng thanh co 1,5%, không mài; các ca trò 1 đều là giả sử. Đoán trước rồi xem kết quả.',
          'Supposed baseline bell: 500 mm mould, 1.5% bronze shrinkage, unground; game 1 cases are supposed. Guess first, then see.'
        ),
        widget: 'p8-bell-casting/lab',
        tasks: [
          { id: 'p8dc-t1', auto: true, text: q('Mở Chuông ra lớn hơn hay nhỏ hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the bell come out larger or smaller? Get 4 cases right on the first guess.') },
          { id: 'p8dc-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8dc-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao đổi củi sang than (cùng nhiệt độ rót) không đổi cỡ chuông, còn đổi tỉ lệ co lại đổi?', 'Answer for yourself, then tick: why does switching wood to coal at the same pour temperature keep size unchanged while alloy shrinkage changes it?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bên trong khuôn đúc chuông có gì diễn ra?', 'What happens inside a bell mould?'),
            items: [
              { svg: figMould, alt: altMould,
                text: q('Khuôn gồm lõi đất ở trong và vỏ đất ở ngoài; khe ở giữa mang đúng dáng quả chuông.', 'The mould has an inner clay core and outer cope; the gap between them shapes the bell.') },
              { svg: figMould, alt: altMould,
                text: q('Đồng thanh (đồng pha thiếc) được nấu **nóng chảy** rồi rót đầy khe; lỗ trên cho khí thoát ra.', 'Bronze (copper alloyed with tin) is **melted** and poured full; top vents let trapped air escape.') },
              { svg: figParticles, alt: altParticles,
                text: q('Các hạt kim loại nóng dao động mạnh và xa nhau; khi **nhiệt độ** giảm, chúng ở gần nhau hơn.', 'Hot metal particles vibrate widely apart; as **temperature** drops, they pack closer together.') },
              { svg: figPit, alt: altPit,
                text: q('Hố đất quanh khuôn giữ nhiệt để đồng **đông đặc** và nguội dần trong nhiều ngày.', 'The earth pit holds heat so the metal **solidifies** and cools gradually over days.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Kim loại cứng như đồng, sắt thì nóng lạnh gì cũng giữ nguyên cỡ? Không: cả đường ray cũng dài ra, ngắn lại theo nhiệt độ.', 'Do hard metals like bronze or steel keep their size at any temperature? No: even rails grow and shrink with it.') },
          {
            type: 'check',
            question: mc('p8dc-c1', 'explain',
              q('Giả sử thợ đúc hai chuông cùng kiểu, cùng đồng, cùng độ nóng: lòng khuôn trái rộng 200 mm, khuôn phải 2 000 mm. Nguội hẳn rồi, khe quanh chuông nào rộng hơn?', 'Suppose two bells share one shape, metal and pouring heat: the left mould is 200 mm wide, the right 2 000 mm. Once cold, which bell has the wider gap?'),
              [
                [q('Hai khe rộng bằng nhau, vì cùng một loại đồng thì co cùng số milimét', 'Both gaps are equal, because the same bronze shrinks by the same millimetres'),
                  q('Đồng thanh co khoảng 1,0–1,6% bề rộng. Con thử tính 1% của 200 mm và 1% của 2 000 mm xem?', 'Bronze shrinks about 1.0–1.6% of its width. What is 1% of 200 mm, and 1% of 2 000 mm?')],
                [q('Khe quanh chuông lớn, vì co cùng tỉ lệ mà nó rộng gấp mười lần', 'The big bell, because it shrinks by the same share but is ten times wider'),
                  q('Cùng một tỉ lệ co, vật càng rộng thì số milimét co vào càng nhiều.', 'With the same share of shrinkage, a wider object loses more millimetres.'), true],
                [q('Khe quanh chuông nhỏ, vì chuông nhỏ nguội nhanh nên co lại mạnh hơn', 'The small bell, because it cools quickly and so shrinks harder'),
                  q('Nguội nhanh hay chậm thì cuối cùng hai chuông có xuống cùng một nhiệt độ không?', 'Fast or slow, do both bells end up at the same temperature?')],
                [q('Khe quanh chuông nhỏ, vì chuông lớn nặng nên ép sát vào vỏ khuôn', 'The small bell, because the heavy big bell presses against its mould'),
                  q('Chuông nặng thì đè xuống đáy. Việc ấy có làm bề ngang của nó rộng ra không?', 'A heavy bell presses on its base. Does that make it any wider?')]
              ],
              q('Hai chuông co cùng một tỉ lệ. Giả sử co 1,5%: chuông nhỏ hẹp đi 3 mm, chuông lớn hẹp đi 30 mm, nên khe quanh chuông lớn rộng hơn.', 'Both bells shrink by the same share. At 1.5% the small one narrows by 3 mm and the big one by 30 mm, so the big bell has the wider gap.'),
              { svg: figC1, alt: q('Hai quả chuông cùng kiểu, một nhỏ một lớn, khuôn rộng 200 mm và 2 000 mm, hỏi khe quanh chuông nào rộng hơn.', 'Two bells of one shape, small and large, moulds 200 mm and 2 000 mm wide, asking which gap is wider.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật ở xưởng đúc', 'Real foundry numbers'),
            items: [
              { svg: figRealNum, alt: q('Hai khung số đo thật: đồng rót khoảng 1 100 độ C; đồng thanh thường co 1,0 đến 1,6 phần trăm khi nguội.', 'Two real-data boxes: pouring bronze ~1 100 °C; bronze typically shrinks 1.0 to 1.6 percent on cooling.'),
                text: q('Đồng rót nóng khoảng 1 100 độ C; đồng thanh thường ngắn đi 1,0–1,6% khi nguội.', 'Bronze is poured around 1 100 °C; cast bronze typically shortens by 1.0–1.6% on cooling.') },
              { svg: figPit, alt: altPit,
                text: q('Chuông nhỏ dỡ sau một ngày, chuông lớn chờ một đến hai tuần; nước đông lại nở là trường hợp riêng.', 'Small bells cool a day, large ones one to two weeks; water expanding when freezing is a rare exception.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nước đá nở ra khi đông nên chất nào đông cũng nở? Không: nước là trường hợp riêng, phần lớn kim loại co khi nguội.', 'Ice expands on freezing so everything does? No: water is an exception; most metals contract on cooling.') },
          {
            type: 'check',
            question: mc('p8dc-c2', 'real-world',
              q('Giả sử xưởng vừa rót xong một quả chuông lớn, khách hối giao thật sớm. Thợ nên chọn việc nào?',
                'Suppose founders just poured a large bell and the client urges early delivery. What should they do?'),
              [
                [q('Cứ giữ khuôn vùi trong hố đất để chuông nguội từ từ cho đủ số ngày', 'Keep the mould buried in earth so the bell cools slowly for full days'),
                  q('Giữ trong hố giúp các phần dày mỏng của chuông nguội đều, tránh nứt hỏng quả chuông.', 'Leaving it buried lets thick and thin sections cool evenly, preventing cracks.'), true],
                [q('Dỡ hết lớp vỏ đất ra ngay khi mặt ngoài quả chuông vừa hết màu đỏ rực', 'Strip off all outer clay the moment the bell surface stops glowing red'),
                  q('Mặt ngoài tiếp xúc gió lạnh nhanh hơn hẳn phần ruột dày bên trong — điều đó gây rủi ro gì?', 'Outer bronze cools much faster than the thick interior — what damage does that risk?')],
                [q('Dội thẳng nhiều xô nước lạnh lên vỏ khuôn cho quả chuông mau nguội hẳn', 'Pour buckets of cold water straight onto the hot mould to cool it fast'),
                  q('Nước lạnh làm hạ nhiệt đột ngột, dễ nứt chuông và có thể gây hơi nóng bắn rất nguy hiểm.', 'Cold water causes thermal shock cracks and dangerous bursts of scalding steam.')],
                [q('Đào mở hẳn một bên khuôn cho gió lùa vào làm mát trước một nửa quả chuông', 'Dig open one side of the mould so wind cools half the bell first'),
                  q('Một bên nguội co nhanh trong khi bên kia còn nóng giãn — hai nửa kéo lệch nhau thì sao?', 'One side shrinks fast while the other stays hot and expanded — what happens between them?')]
              ],
              q('Chuông lớn cần được vùi yên trong hố đất để nguội từ từ và đồng đều đủ ngày. Làm nguội gấp hay lệch một bên khiến các vùng co không đều, rất dễ làm nứt hỏng quả chuông.',
                'A large bell must stay buried in the earth pit to cool slowly and evenly for full days. Rushing or uneven cooling makes sections contract unevenly and crack the casting.'),
              { svg: figC2, alt: q('Quả chuông lớn vừa rót trong hố đất, hỏi thợ nên làm gì khi khách hối giao sớm.', 'Freshly poured large bell in earth pit, asking what founders should do when rushed.') })
          },
          { type: 'callout', kind: 'warning', text: q('Đồng nóng chảy gây bỏng rất nặng, gặp nước sẽ bắn tung; trẻ chỉ xem từ xa sau vạch xưởng, không tự nấu kim loại hay nến ở nhà.', 'Molten bronze causes severe burns and splashes violently on water; kids must watch from behind foundry lines and never melt metal or wax at home.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: đồng pha thiếc, hạt lại gần, co 1,0–1,6%, hố nguội dần.', 'Summary of four points: bronze alloy, closer atoms, 1.0–1.6% less, slow pit cool.') },
        keyPoints: [
          { svg: figMould, alt: altMould, text: q('Đồng lỏng lấp đầy khe giữa lõi và vỏ khuôn đất.', 'Molten bronze fills the gap between clay core and cope.') },
          { svg: figParticles, alt: altParticles, text: q('Khi nguội, hạt kim loại xích gần nhau nên đồng co lại.', 'On cooling, metal particles move closer so bronze shrinks.') },
          { svg: figRealNum, alt: q('Đồng rót khoảng 1 100 độ C, đồng thanh co 1,0–1,6%.', 'Bronze pours near 1 100 °C and shrinks 1.0–1.6%.'), text: q('Đồng thanh thường ngắn đi 1,0–1,6% so với lòng khuôn.', 'Cast bronze typically shortens 1.0–1.6% compared with its mould.') },
          { svg: figPit, alt: altPit, text: q('Chôn khuôn trong hố giúp chuông lớn nguội chậm, tránh nứt.', 'Burying the mould lets big bells cool slowly without cracking.') }
        ],
        links: [
          { lesson: 'p8-thermal-expansion', note: q('Nối Sự nở vì nhiệt: kim loại nở khi nóng và co lại khi nguội.', 'Links to Thermal expansion: metals expand when heated and shrink when cooled.') },
          { lesson: 'p8-density', note: q('Nối Khối lượng riêng: khối lượng giữ nguyên mà thể tích giảm thì khối lượng riêng tăng.', 'Links to Density: unchanged mass in smaller volume raises density.') }
        ]
      },

      practice: {
        questions: [
          mc('p8dc-p1', 'connect',
            q('Nối Sự nở vì nhiệt: thợ đắp lõi chuông bằng đất trộn trấu cho dễ vỡ, không dùng lõi sắt đặc. Nếu lõi quá cứng thì khi nguội chuyện gì dễ xảy ra, vì sao?',
              'Link to Thermal expansion: founders make the core from crumbly clay-and-husk rather than solid iron. If the core is too rigid, what easily happens during cooling and why?'),
            [
              [q('Quả chuông nở ra, tách khỏi lõi nên khe giữa chuông và lõi cứ rộng dần thêm', 'The bell expands away from the core, so the gap between bell and core keeps widening'),
                q('Khi nguội dần đi, đồng thanh đang nở rộng thêm ra hay đang co nhỏ vào trong?', 'As bronze cools down, is it expanding outward or shrinking inward?')],
              [q('Lõi sắt lấy hết nhiệt của đồng nên mặt trong quả chuông không kịp đông cứng lại', 'The iron core takes all the heat, so the inside of the bell has no time to set hard'),
                q('Chỗ nào mất nhiệt nhanh hơn thì đông lại trước hay đông lại sau?', 'Does the part that loses heat faster set first or last?')],
              [q('Quả chuông co vào siết chặt lấy lõi không lún được nên thành chuông rất dễ nứt', 'The shrinking bell grips the unyielding core tightly so the bell wall easily cracks'),
                q('Khi chuông co nhỏ vào trong mà lõi quá cứng không nhường chỗ, thành chuông bị kéo căng và dễ nứt.', 'As the bell shrinks inward against an unyielding core, its wall is pulled tight and cracks easily.'), true],
              [q('Lõi sắt cũng co lại đúng bằng đồng nên chuông với lõi vẫn vừa khít, chẳng sao cả', 'The iron core shrinks exactly as much as the bronze, so they still fit and nothing happens'),
                q('Đồng vừa đông từ hơn nghìn độ, lõi thì nguội hơn nhiều. Hai thứ có co đúng bằng nhau không?', 'The bronze has just set from over a thousand degrees; the core is far cooler. Would they shrink equally?')]
            ],
            q('Khi nguội, quả chuông co nhỏ vào phía trong. Lõi đất trộn trấu dễ vỡ nên nhường chỗ được; nếu dùng lõi quá cứng không lún, chuông co vào siết lấy lõi làm thành chuông rất dễ nứt.',
              'As the bell cools, it shrinks inward. A crumbly clay-husk core gives way; an unyielding rigid core resists that contraction so the bell squeezes around it and cracks easily.'),
            { svg: figP1, alt: q('Khuôn chuông có lõi sắt đặc màu xám và mũi tên chỉ chiều chuông co vào, hỏi chuyện gì dễ xảy ra khi nguội.', 'Bell mould with grey rigid iron core and inward arrows, asking what easily happens when cooling.') }),
          mc('p8dc-p2', 'find-error',
            q('Bạn Thịnh thấy quả chuông nguội xong nhỏ hơn lòng khuôn liền nói: "Chuông nhỏ lại thì chắc nó cũng nhẹ đi". Thịnh nhầm ở đâu?',
              'Seeing the cooled bell come out smaller than its mould, Thinh says: "If the bell got smaller, it must also be lighter." Where is Thinh wrong?'),
            [
              [q('Chuông nhẹ đi thật, nhưng chỉ nhẹ đúng bằng phần hơi nóng đã bay ra khỏi đồng', 'It does get lighter, but only by the weight of the heat that left the bronze'),
                q('Nhiệt truyền đi là năng lượng. Nó có mang theo hạt đồng nào không?', 'The heat that leaves is energy. Does it carry any bronze particles away?')],
              [q('Chuông phải nặng thêm, vì các hạt ép sát vào nhau thì nặng hơn lúc ở xa nhau', 'It must get heavier, since particles packed close weigh more than when far apart'),
                q('Các hạt xích lại gần nhau thì số hạt có tăng lên không?', 'When particles move closer, does the number of particles go up?')],
              [q('Chuông có nhẹ đi, chỉ vì nhẹ quá ít nên cân ở xưởng không đo ra được mà thôi', 'It does get lighter, just by so little that the foundry scale cannot show it'),
                q('Muốn nhẹ đi dù chỉ một chút thì quả chuông phải mất cái gì?', 'To get even slightly lighter, what would the bell have to lose?')],
              [q('Chỉ thể tích giảm do các hạt xích gần nhau; lượng đồng và khối lượng không đổi', 'Only volume drops as particles pack closer; bronze mass stays unchanged'),
                q('Số hạt đồng không mất đi nên khối lượng giữ nguyên; thể tích giảm chỉ làm khối lượng riêng tăng.', 'No bronze particles disappear so mass stays unchanged; smaller volume simply raises density.'), true]
            ],
            q('Thịnh nhầm giữa kích thước và khối lượng: khi nguội chỉ thể tích quả chuông giảm đi do các hạt ở gần nhau hơn, còn lượng đồng không mất nên khối lượng vẫn giữ nguyên (khối lượng riêng tăng).',
              'Thinh confuses size with mass: cooling shrinks volume as particles pack closer, yet no bronze leaves so mass stays unchanged (density increases).'),
            { svg: figP2, alt: q('Khung ghi lời bạn Thịnh nói chuông nguội nhỏ lại thì chắc cũng nhẹ đi, hỏi Thịnh nhầm ở đâu.', 'Frame quoting Thinh claiming a smaller cooled bell must weigh less, asking where Thinh is wrong.') }),
          mc('p8dc-p3', 'what-if',
            q('Giả sử vẫn dùng đúng cái khuôn ấy nhưng thợ rót một hợp kim co gấp đôi đồng thanh. Vật đúc nguội hẳn sẽ thế nào so với quả chuông đồng?',
              'Suppose founders pour an alloy that shrinks twice as much as bronze into the exact same mould. How does the cooled casting compare with the bronze bell?'),
            [
              [q('Vật đúc lớn hơn quả chuông đồng và ép sát không còn khe hở với vỏ khuôn', 'The casting comes out larger than the bronze bell with zero gap against the cope'),
                q('Hợp kim co gấp đôi thì kích thước cuối cùng lớn hơn hay nhỏ hơn quả chuông đồng?', 'If an alloy shrinks twice as much, is the final size larger or smaller?')],
              [q('Vật đúc nhỏ hơn quả chuông đồng và khe hở giữa nó với vỏ khuôn rộng hơn', 'The casting turns out smaller than the bronze bell with a wider mould gap'),
                q('Co gấp đôi làm kích thước giảm mạnh hơn nên vật đúc nhỏ hơn và tách xa vỏ khuôn hơn.', 'Twice the contraction shrinks the casting more, making it smaller with a wider gap.'), true],
              [q('Vật đúc có đúng bằng kích thước quả chuông đồng vì khuôn quyết định hết mọi cỡ', 'The casting matches the bronze bell exactly because the mould fixes every final size'),
                q('Khuôn chỉ giữ kích thước lúc đồng còn lỏng — khi nguội mức co khác nhau có làm cỡ cuối khác không?', 'The mould sets the liquid size — does different contraction change the cooled size?')],
              [q('Vật đúc nhỏ hơn nhưng khe hở vẫn như cũ, vì vỏ khuôn đất cũng co theo nó', 'It is smaller but the gap stays the same, because the clay mould shrinks along with it'),
                q('Vỏ khuôn là đất đã sấy khô. Nó có thu vào nhiều như kim loại đang nguội không?', 'The mould is dried clay. Would it draw in as much as cooling metal does?')]
            ],
            q('Cùng một lòng khuôn nhưng hợp kim co gấp đôi đồng thanh sẽ giảm kích thước nhiều hơn khi nguội, nên vật đúc ra nhỏ hơn quả chuông đồng và để lại khe hở rộng hơn với vỏ khuôn.',
              'From the same mould, an alloy with double the shrinkage contracts more during cooling, producing a smaller casting with a wider gap inside the outer mould.'),
            { svg: figP3, alt: q('Hai cái khuôn giống hệt nhau: trái rót đồng thanh, phải rót hợp kim co gấp đôi, hỏi vật đúc nguội ra sao.', 'Two identical moulds: bronze poured on the left, an alloy that shrinks twice as much on the right; how does the casting turn out?') }),
          {
            id: 'p8dc-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử lòng khuôn rộng 800 mm; chuông co 1,5% khi nguội; sau đó thợ mài mỗi bên đi 2 mm. Miệng chuông rộng bao nhiêu mm?',
              'Suppose the mould cavity is 800 mm wide; the bell shrinks 1.5% on cooling; then founders grind 2 mm off each side. What is the final mouth width in mm?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi lòng khuôn 800 mm, co 1,5 phần trăm, mài mỗi bên đi 2 mm, hỏi miệng chuông rộng bao nhiêu mm.', 'Box showing 800 mm mould, 1.5 percent shrink, 2 mm ground off each side, asking final width in mm.') },
            answer: 784, tolerance: 0, unit: q('mm', 'mm'),
            commonErrors: [
              { value: 788, feedback: q('Đó mới là bề rộng ngay sau khi nguội; con đã trừ phần thợ mài mỗi bên đi 2 mm chưa?', 'That is the width right after cooling; have you subtracted the 2 mm ground off each side?') },
              { value: 786, feedback: q('Con mới trừ phần mài của một bên thôi; miệng chuông có hai bên đối diện nên phải trừ mấy lần 2 mm?', 'You only subtracted grinding from one side; how many sides does the bell mouth have?') },
              { value: 796, feedback: q('Con chỉ trừ phần mài mà quên tính độ co 1,5% của 800 mm khi chuông nguội rồi nhé?', 'You only subtracted grinding and forgot the 1.5% cooling shrinkage of 800 mm?') }
            ],
            wrongFeedback: q('Kiểm lại từng bước: phần co 1,5% của 800 mm -> bề rộng sau khi nguội -> trừ phần mài cả hai bên nhé?', 'Recheck step by step: 1.5% shrinkage of 800 mm -> cooled width -> subtract grinding on both sides?'),
            hint: q('Tính 800 · 1,5% ra số mm co vào, trừ khỏi 800 mm rồi trừ tiếp 2 · 2 mm mài hai bên nhé?', 'Find 800 · 1.5% for mm shrunk, subtract from 800 mm, then subtract 2 · 2 mm for both sides?'),
            explain: q('Phần co khi nguội là 800 · 1,5% = 12 mm, còn 800 − 12 = 788 mm. Mài mỗi bên 2 mm tức bớt 2 · 2 = 4 mm. Miệng chuông rộng 788 − 4 = 784 mm.',
              'Cooling shrinkage is 800 · 1.5% = 12 mm, leaving 800 − 12 = 788 mm. Grinding 2 mm off each side removes 2 · 2 = 4 mm. Final width: 788 − 4 = 784 mm.')
          },
          {
            id: 'p8dc-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng làm ra một quả chuông đồng tại xưởng đúc.',
              'Put the 5 stages of casting a bronze bell at the foundry in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Đắp khuôn đất rồi sấy thật khô', 'Shape the clay mould and dry it thoroughly') },
              { text: q('Nấu đồng thanh tới khi chảy lỏng', 'Melt the bronze alloy until fully liquid') },
              { text: q('Rót đồng lỏng đầy khe khuôn', 'Pour molten bronze to fill the mould cavity') },
              { text: q('Đồng đông lại và nguội dần trong hố', 'Bronze solidifies and cools slowly in the pit') },
              { text: q('Dỡ khuôn, mài nhẵn và gõ thử tiếng', 'Break the mould, polish, and test the tone') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xong rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must be finished before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: thiếu việc này thì việc kia có làm được không?', 'Take the cards in pairs and ask: could this step be done if that one had not happened?'),
            explain: q('Đắp khuôn rồi sấy khô; nấu đồng chảy lỏng; rót đầy khe khuôn; chờ đồng đông và nguội dần trong hố; sau cùng dỡ khuôn, mài và gõ thử tiếng.',
              'Shape and dry the mould; melt the bronze; pour to fill the cavity; let it solidify and cool in the pit; finally break the mould, polish, and test the sound.')
          },
          mc('p8dc-p6', 'real-world',
            q('Bảng bốn cách để nguội giả sử (mỗi cách thử 20 chuông nhỏ): xưởng cần chờ không quá 7 ngày và không quá 2 chuông bị nứt. Chọn cách nào?',
              'Table of four supposed cooling plans (20 small bells each): the foundry needs at most 7 wait days and at most 2 cracked bells. Which plan fits?'),
            [
              [q('Cách A, vì chỉ chờ 1 ngày là giao hàng nhanh nhất trong cả bốn cách', 'Plan A, waiting just 1 day, the fastest turnaround shown'),
                q('Cách A chờ 1 ngày nhanh thật, nhưng tới 9 chuông bị nứt có đạt mức không quá 2 chuông không?', 'Plan A waits only 1 day, yet do 9 cracked bells meet the at-most-2 limit?')],
              [q('Cách B, vì có 0 chuông bị nứt, an toàn nhất trong cả bốn cách', 'Plan B, with 0 cracked bells, the safest count shown'),
                q('Cách B không nứt quả nào thật, nhưng chờ tới 14 ngày có đạt mức không quá 7 ngày không?', 'Plan B has 0 cracks, yet do 14 wait days stay at or under 7 days?')],
              [q('Cách C, với 6 ngày chờ và 1 chuông bị nứt, đạt cả hai điều kiện', 'Plan C, with 6 wait days and 1 cracked bell, meeting both limits'),
                q('Cách C đạt đồng thời hai mốc: 6 ngày chờ (≤ 7) và chỉ 1 chuông nứt (≤ 2).', 'Plan C meets both targets: 6 wait days (≤ 7) and 1 cracked bell (≤ 2).'), true],
              [q('Cách D, với 9 ngày chờ và 4 chuông bị nứt nằm ở khoảng giữa bảng', 'Plan D, with 9 wait days and 4 cracked bells in the middle'),
                q('So 9 ngày với mốc không quá 7 và 4 chuông nứt với mốc không quá 2 xem cách D có đạt không?', 'Compare 9 days against 7 and 4 cracks against 2 — does Plan D pass either limit?')]
            ],
            q('Chỉ cách C đạt cả hai điều kiện: chờ 6 ngày (≤ 7) và 1 chuông nứt (≤ 2). A nứt quá nhiều (9), B chờ quá lâu (14 ngày), D trượt cả hai.',
              'Only Plan C passes both limits: 6 wait days (≤ 7) and 1 cracked bell (≤ 2). A cracks too many (9), B waits too long (14 days), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn cách để nguội giả sử: A 1 ngày và 9 nứt; B 14 và 0; C 6 và 1; D 9 và 4.', 'Table of four supposed cooling plans: A 1 day and 9 cracked; B 14 and 0; C 6 and 1; D 9 and 4.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về chuông bị rỗ, phép thử tỉ lệ thiếc và câu hỏi của em nhỏ.',
          'Three supposed cases on porous castings, a fair tin-ratio test, and a sibling’s question.'
        ),
        questions: [
          mc('p8dc-a1', 'real-world',
            q('Giả sử hai quả chuông cùng mẫu rót cùng nồi đồng: chuông trái đầy lỗ rỗ li ti, chuông phải đặc mịn; khuôn trái sấy một buổi, khuôn phải sấy ba ngày. Nghi gì và kiểm sao?',
              'Suppose two matching bells poured from one furnace differ: left is full of tiny pores, right is smooth; left mould dried half a day, right three days. Suspect and test?'),
            [
              [q('Nghi khuôn còn ẩm sinh hơi nước chui vào đồng; cân khuôn tới khi không nhẹ thêm, đúc hai thanh thử khô và ẩm rồi cưa so', 'Suspect damp mould made steam; weigh mould until dry, cast dry and damp test bars, then saw open'),
                q('Cân khuôn tới khi hết giảm khối lượng và đúc hai thanh thử khô với sấy ngắn rồi cưa ra so giúp kiểm trực tiếp.', 'Weighing the mould until dry and casting dry versus short-dried bars to saw open tests moisture directly.'), true],
              [q('Nghi nồi đồng có lẫn xỉ bẩn; vớt sạch xỉ trong nồi rồi rót lại vào khuôn trái xem chuông còn rỗ không', 'Suspect dirt in the melt; skim the pot clean, then pour the left mould again and see if pores return'),
                q('Hai chuông rót từ cùng một nồi. Vậy nồi đồng có phải chỗ khác nhau giữa chúng không?', 'Both bells came from one pot. So is the pot what differs between them?')],
              [q('Nghi chuông trái nguội chậm quá; lần sau dỡ khuôn trái sớm hơn một ngày rồi xem chuông có còn rỗ không', 'Suspect the left bell cooled too slowly; open that mould a day earlier next time and look for pores'),
                q('Đề cho biết hai khuôn khác nhau ở điều gì? Điều ấy có trước hay sau lúc rót đồng?', 'What difference between the moulds does the question state? Was it there before or after pouring?')],
              [q('Nghi khuôn trái đắp dày hơn nên giữ nóng lâu; đo bề dày hai vỏ khuôn rồi kết luận ngay', 'Suspect the left mould was thicker and held heat; measure both mould walls and conclude at once'),
                q('Đo xong thì biết dày hay mỏng. Nhưng như vậy đã thấy nó gây ra lỗ rỗ chưa?', 'Measuring shows thick or thin. But does it show that thickness causes the pores?')]
            ],
            q('Khuôn sấy ngắn còn hơi ẩm; gặp đồng nóng hơn nghìn độ, hơi nước bốc mạnh chui vào đồng tạo lỗ rỗ. Thợ cân khuôn khi sấy tới khi không nhẹ thêm rồi đúc hai thanh thử khô và sấy ngắn, cưa ra so.',
              'Short-dried clay holds moisture that flashes into steam inside molten bronze, leaving pores. Founders weigh the mould until mass stops dropping, then cast and saw open dry versus short-dried test bars.'),
            { svg: figA1, alt: q('Hai quả chuông cùng nồi đồng: trái sấy 1 buổi đầy lỗ rỗ, phải sấy 3 ngày đặc mịn, hỏi nghi gì và kiểm sao.', 'Two bells from one batch: left half-day dried with pores, right 3-day dried smooth, asking what to suspect and test.') }),
          mc('p8dc-a2', 'real-world',
            q('Giả sử thợ muốn biết pha nhiều hay ít thiếc thì độ co của đồng khác nhau ra sao. Bày phép thử thế nào cho công bằng?',
              'Suppose founders want to test how varying the tin percentage changes bronze shrinkage. How should they design a fair test?'),
            [
              [q('Đúc thanh ngắn cho mẻ ít thiếc, thanh dài gấp đôi cho mẻ nhiều thiếc rồi nhúng nước một mẻ cho nhanh', 'Cast short bars for low tin and double-length bars for high tin, quenching only one set in water'),
                q('Đổi cả chiều dài khuôn lẫn cách làm nguội thì không thể tách riêng ảnh hưởng của tỉ lệ thiếc.', 'Changing mould length and cooling together hides how much the tin ratio changed shrinkage.')],
              [q('Chỉ đúc đúng một thanh cho mỗi tỉ lệ thiếc rồi nhìn bằng mắt thường xem thanh nào ngắn hơn', 'Cast just one bar per tin ratio and judge by eye which bar looks slightly shorter'),
                q('Độ co chỉ cỡ 1–2% nên mắt thường khó đo chính xác, và một thanh dễ bị sai số ngẫu nhiên.', 'Shrinkage is only ~1–2% so eyeballing fails, and a single bar is prone to random error.')],
              [q('Rót mẻ ít thiếc ở nhiệt độ thấp và mẻ nhiều thiếc ở nhiệt độ cao hơn nhiều cho dễ chảy', 'Pour the low-tin mix cool and the high-tin mix much hotter so it flows easily'),
                q('Đổi cả nhiệt độ rót làm độ co thay đổi theo nhiệt độ, không còn phép thử công bằng cho tỉ lệ thiếc.', 'Changing pouring temperature alters contraction on its own, spoiling a fair test of tin ratio.')],
              [q('Khuôn thanh thẳng bằng nhau, cùng nhiệt độ rót và cách nguội; chỉ đổi phần thiếc; đo nhiều thanh khi nguội', 'Equal straight-bar moulds, same pour heat and cooling; vary only tin; measure many cooled bars'),
                q('Giữ cố định khuôn, nhiệt độ rót và cách nguội, chỉ đổi tỉ lệ thiếc với nhiều thanh mỗi mức là phép thử công bằng.', 'Holding moulds, pour heat and cooling equal while varying only tin ratio across multiple bars is fair.'), true]
            ],
            q('Phép thử công bằng dùng các khuôn thanh thẳng dài bằng nhau, cùng nhiệt độ rót và cùng cách để nguội; chỉ đổi tỉ lệ thiếc; mỗi mức đúc nhiều thanh rồi đo chiều dài khi nguội hẳn.',
              'A fair test uses equal straight-bar moulds, identical pouring temperature and cooling, varies only tin share across multiple bars per level, and measures cooled length.'),
            { svg: figA2, alt: q('Hai khung trung tính mẻ thanh A và mẻ thanh B, hỏi cách thử công bằng ảnh hưởng tỉ lệ thiếc tới độ co.', 'Two neutral frames bar set A and bar set B, asking how to fairly test tin ratio effect on shrinkage.') }),
          {
            id: 'p8dc-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ thấy thợ đập vỡ lớp khuôn đất sau khi đúc liền hỏi: "Đúc xong phải đập khuôn, phí quá, sao không dùng lại cái khuôn đất ấy?". Con giải thích thế nào?',
              'Seeing workers break the clay mould after casting, a younger sibling asks: "Breaking the mould seems wasteful—why not reuse that clay mould?" How do you explain?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi câu hỏi sao không dùng lại khuôn đất sau khi đúc chuông, hỏi con giải thích sao.', 'Neutral frame quoting why not reuse the clay mould after casting, asking how you explain.') },
            points: [
              q('Khuôn đất nứt rạn sau nhiệt cao và phần lõi nằm gọn mắc bên trong lòng chuông.', 'High heat cracks the clay and the inner core sits trapped inside the bell.'),
              q('Vỏ ngoài còn ôm lấy quai và hoa văn nổi nên phải dỡ vỡ mới lấy chuông ra được.', 'The outer cope wraps handles and relief so it must break to free the bell.'),
              q('Mỗi khuôn chỉ đúc một quả chuông, nhưng đất vỡ có thể nghiền làm mẻ khuôn khác.', 'Each mould casts one bell, though crushed clay can help build later moulds.')
            ],
            model: q(
              'Khuôn đất chịu sức nóng hơn nghìn độ đã nứt rạn, lại thêm phần lõi nằm kín bên trong và vỏ ngoài ôm lấy quai cùng hoa văn nổi nên phải dỡ vỡ mới lấy được quả chuông lành lặn. Tuy mỗi khuôn chỉ đúc một quả, thợ vẫn tận dụng đất vỡ nghiền lại cho mẻ khuôn sau.',
              'Heat above a thousand degrees cracks the clay, while the core sits trapped inside and the outer cope wraps the handles and relief—so breaking it frees the bell intact. Each mould casts one bell, though crushed clay can still be reused in later moulds.'
            ),
            explain: q('Câu trả lời cần nêu rõ lõi bị kẹt bên trong, vỏ ngoài ôm hoa văn nổi và đất đã rạn vì nhiệt cao nên không tháo nguyên vẹn để dùng lại, nhưng đất vỡ vẫn tận dụng được.',
              'A clear reply notes the trapped inner core, outer relief wrap, and heat cracks prevent intact reuse, while crushed clay can still be recycled.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: thổi một quả bóng bay nhỏ, đo vòng quanh bằng sợi chỉ, cất ngăn mát tủ lạnh một giờ rồi lấy ra đo lại ngay; vẽ hai vòng tròn so sánh, viết 2 câu nói các hạt bên trong đổi thế nào.',
          'At-home task: blow up a small balloon, measure around it with a thread, chill it in the fridge for one hour then measure again right away; sketch two circles to compare and write 2 sentences on how the particles inside changed.'
        )
      },

      review: {
        cards: [
          { id: 'p8dc-r1', front: q('Vì sao quả chuông đồng nguội hẳn lại nhỏ hơn lòng khuôn dù lúc rót đồng đầy kín?', 'Why is a cooled bronze bell smaller than its mould even when poured full?'),
            back: q('Đồng thanh rót ở hơn nghìn độ đang nở rộng; khi nguội, các hạt kim loại dao động yếu hơn và ở gần nhau hơn nên quả chuông co lại.', 'Bronze pours hot and expanded; as it cools, metal particles vibrate less and pack closer so the bell contracts.') },
          { id: 'p8dc-r2', front: q('Chuông nguội nhỏ lại hơn khuôn thì khối lượng và khối lượng riêng đổi thế nào?', 'When the cooled bell shrinks smaller than its mould, how do its mass and density change?'),
            back: q('Lượng đồng không mất nên khối lượng giữ nguyên; thể tích giảm xuống làm khối lượng riêng của khối đồng tăng lên.', 'No bronze is lost so mass stays unchanged; smaller volume makes the bronze’s density increase.') },
          { id: 'p8dc-r3', front: q('Vì sao thợ đúc phải vùi khuôn chuông lớn trong hố đất và chờ nhiều ngày mới dỡ?', 'Why must founders keep a large bell mould buried in an earth pit for many days?'),
            back: q('Hố đất giữ nhiệt giúp chuông nguội chậm và đều; dỡ sớm hay dội nước lạnh làm các vùng co lệch nhau, rất dễ nứt chuông.', 'Earth holds heat so the bell cools slowly and evenly; rushing or quenching causes uneven shrinkage and cracks.') },
          { id: 'p8dc-r4', front: q('Vì sao lõi khuôn chuông làm bằng đất trộn trấu dễ vỡ thay vì lõi sắt đặc?', 'Why is the bell’s inner core made of crumbly clay and husk instead of solid iron?'),
            back: q('Khi nguội, chuông co nhỏ vào phía trong; lõi đất trấu lún vỡ nhường chỗ được, còn lõi cứng làm chuông siết vào và dễ nứt.', 'As the bell shrinks inward, a crumbly core yields, whereas a rigid core makes the bell squeeze tight and crack.') },
          { id: 'p8dc-r5', front: q('Cần giữ quy tắc an toàn nào khi tham quan xưởng đúc chuông đồng?', 'What safety rules matter when visiting a bronze bell foundry?'),
            back: q('Đồng nóng chảy gây bỏng rất nặng, gặp nước sẽ bắn tung; trẻ chỉ xem từ xa sau vạch xưởng, không tự nấu kim loại hay nến ở nhà.', 'Molten bronze causes severe burns and splashes violently on water; kids must stay behind foundry lines and never melt metal or wax at home.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
