/* Lesson p8-touch-screen — Đeo găng len: sao bấm điện thoại không ăn? (Grade 8 Physics extension)
 *
 * Verified sources (read 2026-12-31):
 * - Institute of Physics (IOP), https://www.iop.org/explore-physics/physics-around-you/technology-our-lives/touchscreen [trích]:
 *   transparent conducting layer holds a tiny electric charge; bare finger draws a bit of charge away;
 *   woolly gloves are insulators so the phone ignores them; charge is far too tiny to shock you.
 * - Gary Barrett (2010), http://large.stanford.edu/courses/2012/ph250/lee2/docs/art6.pdf [trích]:
 *   2010-era phone touchscreens typically had 9 columns and 16 rows (144 crossings) scanned about 20–200 times per second.
 * - USC Viterbi Illumin, https://illumin.usc.edu/touch-screens-how-our-devices-moved-beyond-buttons/ [trích]:
 *   water drops can trick touchscreens; gloves with conducting fingertips can operate them.
 * - Hiểu Trong 3D, https://www.youtube.com/watch?v=MX62rxIfszc [đọc lời thoại, tiếng Việt]:
 *   transparent grid, crossing-by-crossing sensing, why wool gloves fail (lesson avoids off-grade capacitance term).
 * - TED-Ed, https://www.youtube.com/watch?v=IdWXT391FJE [đọc lời thoại, tiếng Anh]:
 *   winter 2010 in Korea people tapped phones with sausages; why sausages work while wool gloves do not.
 *
 * Note: 9×16 grid refers to 2010-era phones; all scenario numbers, glove tables and counts are explicitly marked as supposed ("giả sử").
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (giây|lượt|lần|đồng|điểm|lớp|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (s|scans?|taps?|times?|VND|spots?|layers?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var INK = '#0f172a', SLATE = '#64748b', PHONE = '#334155', GLASS = '#dbeafe',
    GRID = '#2563eb', SKIN = '#fed7aa', SKIN_STROKE = '#c2410c', GLOVE = '#ef4444',
    GLOVE_DARK = '#b91c1c', CHARGE = '#fde047', AMBER = '#d97706', FOIL = '#cbd5e1',
    WOOD = '#b45309', SOFT_BG = '#f8fafc', WHITE = '#ffffff';

  var D = {
    rect: function (x, y, w, h, fill, stroke, sw, r) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
        (r ? ' rx="' + r + '"' : '') + ' fill="' + fill + '"' +
        (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
    },
    dot: function (cx, cy, r, fill, stroke, sw) {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
        (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
    },
    path: function (d, stroke, sw, extra) {
      return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
    },
    phone: function (x, y, w, h, opts) {
      opts = opts || {};
      var s = D.rect(x, y, w, h, PHONE, INK, 1.8, 10) +
        D.rect(x + 6, y + 8, w - 12, h - 16, opts.screen || GLASS, GRID, 1.2, 4);
      if (opts.grid) {
        var gx1 = x + 6, gx2 = x + w - 6, gy1 = y + 8, gy2 = y + h - 8;
        for (var i = 1; i <= 3; i++) {
          var gx = gx1 + Math.round(((gx2 - gx1) * i) / 4);
          s += D.path('M' + gx + ',' + gy1 + ' V' + gy2, GRID, 0.9, ' opacity="0.6"');
        }
        for (var j = 1; j <= 3; j++) {
          var gy = gy1 + Math.round(((gy2 - gy1) * j) / 4);
          s += D.path('M' + gx1 + ',' + gy + ' H' + gx2, GRID, 0.9, ' opacity="0.6"');
        }
      }
      return s;
    },
    finger: function (cx, yBottom, gloved) {
      if (gloved) {
        return '<rect x="' + (cx - 14) + '" y="' + (yBottom - 44) + '" width="28" height="44" rx="14" fill="' + GLOVE + '" stroke="' + GLOVE_DARK + '" stroke-width="2"/>';
      }
      return '<rect x="' + (cx - 11) + '" y="' + (yBottom - 42) + '" width="22" height="42" rx="11" fill="' + SKIN + '" stroke="' + SKIN_STROKE + '" stroke-width="1.8"/>';
    }
  };

  function wrapSvg(w, h, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" class="kl-svg">' + body + '</svg>';
  }

  /* ---------- Figures (Rule 91 compliant) ---------- */
  function figHook() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.phone(58, 118, 116, 30, { grid: true }) +
      D.finger(116, 120, true) +
      D.phone(226, 118, 116, 30, { grid: true }) +
      D.finger(284, 120, false) +
      KL.svg.t(116, 28, 'Đeo găng', 'Gloved', { size: 22, weight: 700, fill: GLOVE_DARK }) +
      KL.svg.t(284, 28, 'Ngón trần', 'Bare finger', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(200, 188, 'Sao găng len máy làm lơ?', 'Why ignore woolly gloves?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figChain1() {
    var b = D.rect(0, 0, 240, 144, SOFT_BG, '#cbd5e1', 1.4, 12) +
      D.phone(58, 22, 124, 100, { grid: true }) +
      D.dot(90, 52, 5, CHARGE, AMBER, 1.4) +
      D.dot(120, 72, 5, CHARGE, AMBER, 1.4) +
      D.dot(150, 92, 5, CHARGE, AMBER, 1.4);
    return wrapSvg(240, 144, b);
  }

  function figChain2() {
    var b = D.rect(0, 0, 240, 144, SOFT_BG, '#cbd5e1', 1.4, 12) +
      D.phone(48, 92, 144, 30, { grid: true }) +
      D.finger(120, 94, false) +
      D.dot(120, 98, 5, CHARGE, AMBER, 1.4) +
      KL.svg.arrow(120, 90, 120, 62, AMBER, 2.8);
    return wrapSvg(240, 144, b);
  }

  function figChain3() {
    var b = D.rect(0, 0, 240, 144, SOFT_BG, '#cbd5e1', 1.4, 12) +
      D.phone(48, 94, 144, 30, { grid: true }) +
      D.finger(120, 92, true) +
      D.dot(120, 106, 5, CHARGE, AMBER, 1.4);
    return wrapSvg(240, 144, b);
  }

  function figRealNum() {
    var b = D.rect(0, 0, 400, 208, SOFT_BG, '#cbd5e1', 1.5, 14) +
      KL.svg.t(200, 30, 'Hai con số thật (2010)', 'Two real numbers (2010)', { size: 22, weight: 800, fill: INK }) +
      D.rect(10, 62, 380, 58, '#fff7ed', AMBER, 2, 10) +
      KL.svg.t(200, 86, '9 × 16 = 144 chỗ giao', '9 × 16 = 144 crossings', { size: 22, weight: 700, fill: AMBER }) +
      D.rect(10, 132, 380, 58, '#eff6ff', GRID, 2, 10) +
      KL.svg.t(200, 154, 'Đo 20–200 lượt mỗi giây', 'Scans 20–200 times / s', { size: 22, weight: 700, fill: GRID });
    return wrapSvg(400, 208, b);
  }

  function figC1() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.phone(58, 120, 110, 26, {}) +
      D.rect(108, 72, 10, 42, '#475569', INK, 1.2, 3) +
      D.dot(113, 118, 7, '#1e293b', INK, 1.4) +
      D.phone(232, 120, 110, 26, {}) +
      D.rect(282, 72, 10, 42, '#94a3b8', SLATE, 1.2, 3) +
      D.dot(287, 118, 7, '#e2e8f0', SLATE, 1.4) +
      KL.svg.t(113, 28, 'Bút trái', 'Left pen', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(287, 28, 'Bút phải', 'Right pen', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(200, 188, 'Sao bút trái bấm lại ăn?', 'Why does the left pen work?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figC2() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.rect(118, 124, 164, 24, '#e2e8f0', SLATE, 1.6, 6) +
      D.phone(134, 102, 132, 22, {}) +
      D.finger(200, 104, true) +
      KL.svg.t(200, 28, 'Ấn 3 mức lực', '3 press levels', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(200, 188, 'Kiểm đoán bằng cách nào?', 'How to test this guess?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP1() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.phone(58, 120, 110, 26, {}) +
      D.rect(108, 66, 10, 52, WOOD, INK, 1.2, 3) +
      D.rect(106, 94, 14, 26, FOIL, SLATE, 1.4, 3) +
      D.dot(94, 104, 7, SKIN, SKIN_STROKE, 1.4) +
      D.phone(232, 120, 110, 26, {}) +
      D.rect(282, 66, 10, 52, WOOD, INK, 1.2, 3) +
      D.rect(280, 106, 14, 14, FOIL, SLATE, 1.4, 3) +
      D.dot(268, 78, 7, SKIN, SKIN_STROKE, 1.4) +
      KL.svg.t(113, 28, 'Cầm giấy bạc', 'Hold foil', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(287, 28, 'Cầm gỗ trần', 'Hold wood', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(200, 188, 'Sao cách cầm đổi kết quả?', 'Why does grip change it?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP2() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.phone(134, 118, 132, 28, { grid: true }) +
      '<ellipse cx="200" cy="110" rx="18" ry="10" fill="#cbd5e1" stroke="' + SLATE + '" stroke-width="1.8"/>' +
      D.path('M218,108 L266,76', SLATE, 4.5, ' stroke-linecap="round"') +
      KL.svg.t(200, 28, 'Muỗng inox lạnh', 'Cold steel spoon', { size: 22, weight: 700, fill: GRID }) +
      KL.svg.t(200, 188, 'Máy có dò hơi ấm không?', 'Does it sense warmth?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP3() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.phone(142, 62, 116, 86, { grid: true }) +
      D.dot(176, 94, 7, '#60a5fa', GRID, 1.4) +
      D.dot(212, 112, 8, '#60a5fa', GRID, 1.4) +
      D.dot(194, 128, 6, '#60a5fa', GRID, 1.4) +
      KL.svg.t(200, 28, 'Giọt nước mưa', 'Raindrops', { size: 22, weight: 700, fill: GRID }) +
      KL.svg.t(200, 188, 'Mưa rơi lên kính sẽ ra sao?', 'What do raindrops cause?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP4() {
    var b = D.rect(0, 0, 400, 228, SOFT_BG, '#cbd5e1', 1.5, 14) +
      '<g class="p4-tile">' + D.rect(10, 16, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(102, 46, '9 dây dọc', '9 columns', { size: 22, weight: 700, fill: INK }) + '</g>' +
      '<g class="p4-tile">' + D.rect(206, 16, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(298, 46, '16 dây ngang', '16 rows', { size: 22, weight: 700, fill: INK }) + '</g>' +
      '<g class="p4-tile">' + D.rect(10, 98, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(102, 128, '60 lượt/giây', '60 scans/s', { size: 22, weight: 700, fill: INK }) + '</g>' +
      '<g class="p4-tile">' + D.rect(206, 98, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(298, 128, 'Trong 2 giây', 'In 2 s', { size: 22, weight: 700, fill: INK }) + '</g>' +
      KL.svg.t(200, 198, 'Tổng cộng mấy lần đo?', 'How many total scans?', { size: 22, weight: 700, fill: GRID });
    return wrapSvg(400, 228, b);
  }

  function figP5() {
    var b = D.rect(0, 0, 400, 108, SOFT_BG, '#cbd5e1', 1.5, 14);
    for (var i = 0; i < 5; i++) {
      var x = 16 + i * 76;
      b += D.rect(x, 22, 60, 64, WHITE, SLATE, 2, 10) +
        KL.svg.t(x + 30, 62, String(i + 1), String(i + 1), { size: 24, weight: 800, fill: INK });
      if (i < 4) b += KL.svg.arrow(x + 62, 54, x + 74, 54, SLATE, 2.6);
    }
    return wrapSvg(400, 108, b);
  }

  function figP6() {
    var rows = [
      ['A', 20, '150 000'],
      ['B', 3, '20 000'],
      ['C', 19, '45 000'],
      ['D', 8, '90 000']
    ];
    var b = D.rect(0, 0, 400, 304, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.rect(14, 10, 372, 62, '#e2e8f0', SLATE, 1.4, 8) +
      KL.svg.t(58, 34, 'Đôi', 'Pair', { size: 22, weight: 800, fill: INK }) +
      KL.svg.t(172, 34, 'Ăn / 20', 'Taps / 20', { size: 22, weight: 800, fill: INK }) +
      KL.svg.t(308, 34, 'Giá (đ)', 'Price', { size: 22, weight: 800, fill: INK });
    rows.forEach(function (r, i) {
      var y = 78 + i * 44;
      b += '<rect class="trow" data-glove="' + r[0] + '" data-hits="' + r[1] + '" data-price="' + r[2].replace(' ', '') +
        '" x="14" y="' + y + '" width="372" height="38" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>' +
        KL.svg.t(58, y + 26, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
        KL.svg.t(172, y + 26, String(r[1]), String(r[1]), { size: 22, weight: 700, fill: INK }) +
        KL.svg.t(308, y + 26, r[2], r[2], { size: 22, weight: 700, fill: INK });
    });
    b += KL.svg.t(200, 274, 'Chọn đôi găng nào hợp?', 'Which glove pair fits?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 304, b);
  }

  function figA1() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.phone(58, 122, 110, 24, {}) +
      D.rect(62, 108, 102, 12, '#e2e8f0', SLATE, 1.8, 3) +
      D.finger(113, 108, false) +
      D.phone(232, 122, 110, 24, {}) +
      D.finger(287, 122, false) +
      KL.svg.t(113, 28, 'Dán dày', 'Thick glass', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(287, 28, 'Không dán', 'No extra', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(200, 188, 'Nghi gì và kiểm sao?', 'Suspect what, test how?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figA2() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.rect(48, 108, 76, 12, GLOVE, GLOVE_DARK, 1.5, 4) +
      D.rect(162, 98, 76, 22, GLOVE, GLOVE_DARK, 1.5, 4) +
      D.rect(276, 88, 76, 32, GLOVE, GLOVE_DARK, 1.5, 4) +
      KL.svg.t(86, 30, '1 lớp', '1 layer', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(200, 30, '2 lớp', '2 layers', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(314, 30, '3 lớp', '3 layers', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(200, 188, 'So độ dày găng sao chắc?', 'How compare thickness?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figA3() {
    /* Strictly neutral frame, no crossing out */
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.phone(124, 72, 104, 74, { grid: true }) +
      D.path('M228,110 H282', SLATE, 3) +
      D.rect(282, 96, 34, 28, '#e2e8f0', SLATE, 1.8, 5) +
      D.dot(94, 96, 5, '#60a5fa', GRID, 1.2) +
      D.dot(88, 114, 6, '#60a5fa', GRID, 1.2) +
      KL.svg.t(200, 28, 'Tay ướt + đang sạc', 'Wet hand + charger', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(200, 188, 'Có nên cầm máy lúc này?', 'Should they hold it now?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figSummary() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.phone(128, 118, 144, 30, { grid: true }) +
      D.finger(200, 120, false) +
      D.dot(200, 124, 5, CHARGE, AMBER, 1.4) +
      KL.svg.arrow(200, 114, 200, 82, AMBER, 2.8) +
      KL.svg.t(200, 188, 'Điện tích sang ngón trần', 'Charge shifts to bare finger', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figKey(kind) {
    var b = D.rect(0, 0, 96, 72, SOFT_BG, '#cbd5e1', 1.4, 10);
    if (kind === 1) {
      b += D.phone(22, 12, 52, 48, { grid: true });
    } else if (kind === 2) {
      b += D.phone(16, 44, 64, 18, { grid: true }) +
        '<rect x="42" y="14" width="12" height="28" rx="6" fill="' + SKIN + '" stroke="' + SKIN_STROKE + '" stroke-width="1.4"/>';
    } else {
      b += D.phone(16, 44, 64, 18, {}) +
        '<rect x="40" y="12" width="16" height="30" rx="8" fill="' + GLOVE + '" stroke="' + GLOVE_DARK + '" stroke-width="1.5"/>';
    }
    return wrapSvg(96, 72, b);
  }

  var lesson = {
    id: 'p8-touch-screen',
    version: 1,
    subject: 'physics',
    grade: 8,
    minutes: 30,
    title: q('Đeo găng len: sao bấm điện thoại không ăn?', 'Woolly gloves: why does the phone ignore you?'),
    summary: q('Bài mở rộng vật lí lớp 8 khám phá vì sao điện thoại nhận ngón trần mà bỏ qua găng len.',
      'Grade 8 physics extension exploring why touchscreens sense bare fingers yet ignore woolly gloves.'),
    terms: [
      q('điện tích', 'electric charge'),
      q('vật dẫn điện', 'conductor'),
      q('vật cách điện', 'insulator'),
      q('mạch điện', 'electric circuit')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Hiểu Trong 3D', verified: '2027-01-01',
        title: q('Vì sao đeo găng không bấm được điện thoại?', 'Why gloves block a touchscreen (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=MX62rxIfszc'
      },
      {
        kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2027-01-01',
        title: q('Xúc xích bấm được, găng thì không (tiếng Anh)', 'Why a sausage can do what your gloves cannot'),
        url: 'https://www.youtube.com/watch?v=IdWXT391FJE'
      }
    ],
    steps: {
      hook: {
        title: q('Cùng ngón tay đó, sao đeo găng là máy làm lơ?', 'Same finger, same spot—why does the glove stop it?'),
        scenario: q('Tết lên Đà Lạt chơi, sáng lạnh, cả nhà đeo găng len. Mẹ gọi tới, con bấm nghe hoài không ăn. Con rút tay ra khỏi găng, chạm nhẹ một cái là máy nhận liền. Con hỏi: cũng ngón tay đó, cũng chỗ đó, sao có cái găng là máy làm lơ?',
          'On a chilly Da Lat morning, everyone wears woolly gloves. Mom calls, you tap again and again, and nothing happens. You pull off the glove, tap lightly once, and it answers immediately. Same finger, same spot—why did the glove make the phone ignore you?'),
        figure: {
          svg: figHook(),
          alt: q('Bên trái ngón tay đeo găng len đỏ chạm mặt kính điện thoại không nhận, bên phải ngón tay trần chạm vào.',
            'Left red-gloved finger touching phone glass ignored beside a right bare finger touching the screen.')
        },
        prompt: q('Theo con, vì sao ngón tay trần chạm nhẹ là điện thoại nhận ngay, còn đeo găng len thì không?',
          'Why does a light tap with a bare finger work right away while a woolly glove does not?'),
        options: [
          { text: q('Màn hình có các nút siêu nhỏ nên sợi len mềm không đủ cứng để bấm lún xuống', 'Tiny hidden buttons sit under the glass so soft wool cannot push them down') },
          { text: q('Cơ thể người có dẫn điện nên điện tích trên lưới chuyển sang ngón trần; len cách điện cản lại', 'Human skin conducts so tiny screen charge shifts to a bare finger, while wool insulates') },
          { text: q('Găng len che mất ánh sáng đèn màn hình nên cảm biến không nhìn thấy đầu ngón tay', 'Wool blocks the screen’s backlight so a camera under the glass cannot see your fingertip') }
        ],
        answer: 1,
        reveal: q('Dưới mặt kính có lưới dây trong suốt luôn giữ một chút điện tích rất nhỏ. Ngón tay trần nhận bớt điện tích giúp máy biết chỗ chạm; len cách điện chặn đường chuyển đó. Vào phòng thử xem nhé.',
          'Under the glass sits a clear wire grid holding a tiny charge. A bare finger draws a bit of charge so the phone knows where you touched, while insulating wool blocks it. Let us test this in the lab.')
      },
      explore: {
        title: q('Phòng thử: lưới dây dưới mặt kính', 'Lab: the wire grid under the glass'),
        intro: q('Trò đầu dùng que mẫu giả sử (que gỗ quấn giấy bạc, tay cầm giấy bạc, đầu 8 mm, bấm 20 lần ăn 14 lần); con đoán mỗi thay đổi làm số lần ăn nhiều hay ít hơn. Trò sau đọc sáu dấu hiệu màn hình.',
          'Game 1 uses a supposed foil-wrapped stick (8 mm tip, 14/20 taps); predict more or fewer taps. Game 2 reads six touchscreen clues.'),
        widget: 'p8-touch-screen/lab',
        tasks: [
          {
            id: 'p8mh-t1', auto: true,
            text: q('Trò "Bấm ăn nhiều hơn hay ít hơn?": đoán đúng ngay lần đầu ở 4 câu.',
              'Game "Does it register more or fewer taps?": get 4 cases right on the first try.')
          },
          {
            id: 'p8mh-t2', auto: true,
            text: q('Trò "Dấu này nói gì?": đoán đúng ngay lần đầu ở 4 câu.',
              'Game "What does this clue say?": get 4 cases right on the first try.')
          }
        ]
      },
      why: {
        title: q('Vì sao găng len chặn cú chạm?', 'Why do woolly gloves block a tap?'),
        blocks: [
          {
            type: 'chain',
            items: [
              {
                svg: figChain1(),
                alt: q('Điện thoại với tấm lưới dây xanh dương mảnh dưới kính mang các chấm điện tích vàng.',
                  'Phone showing a fine blue wire grid under the glass holding tiny yellow electric charges.'),
                text: q('Dưới mặt kính có lưới dây mảnh trong suốt luôn giữ một chút điện tích rất nhỏ.',
                  'Under the glass sits a clear wire grid holding a tiny electric charge.')
              },
              {
                svg: figChain2(),
                alt: q('Ngón tay trần chạm mặt kính kèm mũi tên cam chỉ điện tích chuyển sang ngón tay.',
                  'Bare finger touching glass with an orange arrow showing tiny charge shifting to the finger.'),
                text: q('Cơ thể người có dẫn điện nên ngón trần chạm vô làm một phần điện tích chuyển sang, máy thấy chỗ hụt.',
                  'Because our body conducts electricity, a bare finger draws a little charge so the phone spots the drop.')
              },
              {
                svg: figChain3(),
                alt: q('Ngón tay bọc găng len đỏ đặt lên kính, chấm điện tích vàng vẫn nằm nguyên dưới lưới.',
                  'Red-gloved finger on glass with the yellow charge still sitting unchanged on the grid.'),
                text: q('Len là vật cách điện và giữ ngón tay cách kính một đoạn nên chỗ đó gần như không hụt.',
                  'Wool is an insulator that keeps your finger away from the glass, so the grid barely changes.')
              }
            ]
          },
          {
            type: 'figure',
            svg: figRealNum(),
            alt: q('Hai con số thật của điện thoại thời 2010: lưới 9 dây dọc nhân 16 dây ngang bằng 144 chỗ giao; đo 20 tới 200 lượt mỗi giây.',
              'Two real numbers for 2010-era phones: 9 by 16 grid equals 144 crossings; scans 20 to 200 times per second.')
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 1: Dưới kính có các nút nhỏ giấu kín', 'Myth 1: Tiny hidden buttons sit under the glass'),
            text: q('Không có nút cơ nào đâu; dưới mặt kính chỉ có tấm lưới dây rất mảnh vừa dẫn điện vừa trong suốt.',
              'There are no mechanical buttons—only a paper-thin grid of wires that are both conducting and clear.')
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 2: Điện của màn hình có thể giật tay', 'Myth 2: Screen charge can shock your finger'),
            text: q('Lượng điện tích trên lưới nhỏ xíu, nhẹ hơn cả tia tĩnh điện áo len nên không thể giật tay.',
              'The charge on the grid is far too tiny to feel—even weaker than a sweater spark—so it cannot shock you.')
          },
          {
            type: 'callout',
            kind: 'warning',
            title: q('An toàn với điện thoại', 'Phone electrical safety'),
            text: q('Không cầm điện thoại đang sạc khi tay ướt; không tự tháo máy hay cạy màn hình nứt; màn hình nứt thì đưa người lớn.',
              'Never hold a charging phone with wet hands; never pry open a device or cracked screen—give cracked glass to adults.')
          },
          {
            type: 'check',
            question: {
              id: 'p8mh-c1',
              skill: 'p8-mh-why',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Giả sử có hai cây bút đầu tròn cùng cỡ bằng cao su mềm, cầm trần tay: bút trái bấm luôn ăn, bút phải không ăn; bút trái có trộn bột than. Vì sao?',
                'Suppose two identical soft rubber pens are held bare-handed: the left always works and has carbon powder mixed in, while the right never works. Why?'),
              figure: {
                svg: figC1(),
                alt: q('Hai cây bút cao su cùng cỡ chạm hai điện thoại: bút trái đầu tối màu có trộn bột than, bút phải đầu sáng.',
                  'Two rubber-tipped pens on phones: dark carbon-mixed left tip versus plain light right tip.')
              },
              options: [
                {
                  text: q('Vì bột than làm đầu bút nặng hơn nên ấn xuống mặt kính mạnh hơn bút bên phải', 'Because carbon powder makes the left tip heavier so it presses the glass harder than the right'),
                  feedback: q('Lúc chạm ngón trần, con có phải ấn mạnh không? Vậy nặng nhẹ có quyết định không?', 'Do you press hard with a bare finger? So does weight decide it?')
                },
                {
                  text: q('Vì bột than có màu đen sẫm giúp camera dưới màn hình dễ nhận ra đầu bút hơn', 'Because dark black carbon makes the tip easier for an under-screen camera to see'),
                  feedback: q('Màn hình cảm ứng đâu dùng camera chụp đầu ngón tay; dưới lớp kính có lưới gì?', 'Touchscreens do not photograph your tip; what kind of grid sits under the glass?')
                },
                {
                  text: q('Vì bột than làm đầu bút dẫn điện nên điện tích đi qua được sang tay người cầm', 'Because carbon makes the tip conduct, so charge can pass through it to your hand'),
                  correct: true,
                  feedback: q('Cao su thường cách điện, còn thêm bột than tạo đường dẫn điện nối lưới màn hình sang tay người cầm.', 'Plain rubber insulates, while carbon powder creates a conducting path from the screen grid to your hand.')
                },
                {
                  text: q('Vì bột than cọ vào mặt kính sinh ra nhiệt làm ấm chỗ chạm cho máy nhận diện', 'Because carbon rubs the glass to create warmth that the screen detects right away'),
                  feedback: q('Chạm nhẹ một cái đâu có chà xát tạo nhiệt; cơ chế màn hình nhận cú chạm dựa vào điều gì?', 'A light tap produces no friction heat; what actually shifts when a conductor touches the glass?')
                }
              ],
              explain: q('Cao su thông thường là vật cách điện nên bút phải không ăn. Bột than dẫn điện giúp đầu bút trái dẫn điện tích từ lưới màn hình chuyển qua thân bút sang tay người cầm.',
                'Plain rubber insulates so the right pen fails. Mixing in conducting carbon powder lets charge flow from the screen grid through the left pen to your hand.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'p8mh-c2',
              skill: 'p8-mh-act',
              type: 'mcq',
              kind: 'real-world',
              prompt: q('Giả sử một bạn đoán "đeo găng mà không ăn là tại ấn nhẹ quá". Cách kiểm nào chắc nhất?',
                'Suppose a friend guesses "gloves fail only because you press too lightly." Which test is most reliable?'),
              figure: {
                svg: figC2(),
                alt: q('Điện thoại đặt trên chiếc cân, ngón tay đeo găng đỏ ấn ở ba mức lực khác nhau.',
                  'A phone resting on a scale while a red-gloved finger taps at three measured press levels.')
              },
              options: [
                {
                  text: q('Đặt máy lên cân, cùng găng, ngón, điểm, ấn 3 mức lực, mỗi mức 20 lần, so với ngón trần ấn nhẹ', 'Put phone on scale, 3 force levels, 20 taps each, compare light bare taps'),
                  correct: true,
                  feedback: q('Đo lực bằng cân, giữ mọi yếu tố khác y hệt, lặp 20 lần mỗi mức và đối chứng ngón trần ấn nhẹ là chuẩn xác.', 'Measuring force on a scale across 20 taps per level and comparing light bare taps tests the guess cleanly.')
                },
                {
                  text: q('Giữ nguyên đôi găng len rồi ấn thật mạnh một lần duy nhất xuống giữa màn hình coi máy có nhận không', 'Keep the woolly glove on and press super hard just once in the center to see if it works'),
                  feedback: q('Một lần ấn có đủ để tin không? Con lấy gì để so với lần đó?', 'Is one press enough to trust? What would you compare it with?')
                },
                {
                  text: q('Đeo găng len dày ấn nhẹ 10 lần rồi đổi sang găng vải mỏng ấn thật mạnh 10 lần để so sánh kết quả', 'Wear a thick wool glove pressing lightly 10 times versus a thin cloth glove pressing hard 10 times'),
                  feedback: q('Đổi cùng lúc cả loại găng lẫn lực ấn thì sao biết kết quả khác do găng hay do lực?', 'Changing both the glove and the pressing force at once makes it impossible to tell which mattered.')
                },
                {
                  text: q('Chạy ra tiệm hỏi bác thợ sửa điện thoại xem đeo găng len ấn mạnh hơn có bấm ăn không rồi ghi lại', 'Walk to a repair shop and ask a technician whether pressing harder in wool gloves works'),
                  feedback: q('Lời bác thợ có cho con số lần ăn ở từng mức lực không?', 'Does the repairer give you the number of taps that worked at each press level?')
                }
              ],
              explain: q('Đặt điện thoại lên cân để kiểm soát ba mức lực ấn, giữ nguyên găng, ngón tay và điểm chạm, mỗi mức bấm 20 lần đếm số lần ăn, rồi làm y vậy với ngón trần ấn nhẹ để đối chứng.',
                'Placing the phone on a scale measures three press levels with the same glove, finger and spot across 20 taps each, then compares them against light bare-finger taps.')
            }
          }
        ]
      },
      practice: {
        title: q('Luyện tập về điện tích và màn hình', 'Practice with charges and touchscreens'),
        questions: [
          {
            id: 'p8mh-p1',
            skill: 'p8-mh-why',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Giả sử con quấn giấy bạc quanh đầu một que gỗ; tay cầm vô giấy bạc thì bấm ăn, cầm vô đoạn gỗ trần thì hầu như không ăn. Vì sao?',
              'Suppose you wrap foil around one end of a wood stick; holding the foil works, while holding bare wood barely works. Why?'),
            figure: {
              svg: figP1(),
              alt: q('Bên trái tay chạm đoạn giấy bạc trên que gỗ, bên phải tay cầm đoạn gỗ trần xa giấy bạc.',
                'Left hand touching the foil wrap on a wood stick beside a right hand holding only bare wood.')
            },
            options: [
              {
                text: q('Vì cầm vô giấy bạc gần đầu que hơn nên tạo lực ấn xuống màn hình mạnh hơn cầm ở đoạn gỗ', 'Because holding the foil closer to the tip pushes down on the screen much harder than holding wood'),
                feedback: q('Cả hai cách cầm có ấn khác nhau không? Tay con đang chạm vào vật gì ở mỗi cách?', 'Does the press differ between the two grips? What is your hand touching in each one?')
              },
              {
                text: q('Vì cần đường dẫn liền từ mặt kính qua giấy bạc tới người, còn gỗ khô cách điện ngắt đường đó', 'Because a continuous conducting path from glass through foil to your body is needed, and dry wood insulates'),
                correct: true,
                feedback: q('Giống mạch điện kín, điện tích cần đường dẫn liên tục từ kính qua giấy bạc sang cơ thể; gỗ khô chắn mất.', 'Just like a closed circuit, charge needs an unbroken conducting path through foil to your body; dry wood blocks it.')
              },
              {
                text: q('Vì giấy bạc chỉ phản chiếu ánh sáng đèn màn hình khi có ngón tay người chạm trực tiếp lên nó', 'Because aluminum foil reflects screen light only when a human finger touches the foil directly'),
                feedback: q('Đổi chỗ cầm thì giấy bạc có sáng hơn hay tối đi không? Thứ gì mới đổi?', 'Does the foil get brighter or darker when you move your grip? What really changed?')
              },
              {
                text: q('Vì đoạn gỗ khô tự hút hết điện tích của màn hình làm phần giấy bạc không còn điện tích nữa', 'Because dry wood absorbs all electric charge from the screen leaving none for the foil tip'),
                feedback: q('Gỗ khô cho điện tích đi qua hay cản lại? Vậy nó có hút hết được không?', 'Does dry wood let charge through or block it? So could it soak it all up?')
              }
            ],
            explain: q('Để điện tích chuyển được từ lưới màn hình sang cơ thể người, phải có đường dẫn điện liên tục từ mặt kính qua giấy bạc tới tay. Cầm vào gỗ khô cách điện làm đứt đường dẫn đó.',
              'Charge needs an unbroken conducting path from the screen grid through the foil to your body. Holding bare dry wood breaks that path because dry wood is an insulator.')
          },
          {
            id: 'p8mh-p2',
            skill: 'p8-mh-why',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Giả sử cầm muỗng inox vừa lấy trong tủ lạnh ra, chạm lưng muỗng lên màn hình thì máy vẫn nhận. Bạn Minh nói: "Máy dò hơi ấm ngón tay, găng che hơi ấm nên không ăn." Ai đúng?',
              'Suppose a cold steel spoon straight from the fridge still triggers the screen. Minh says: "The phone senses finger warmth, and gloves block warmth." Who is right?'),
            figure: {
              svg: figP2(),
              alt: q('Chiếc muỗng inox lạnh chạm lưng xuống mặt kính điện thoại hỏi máy có dò hơi ấm không.',
                'A cold stainless steel spoon touching a phone screen asking whether the screen senses warmth.')
            },
            options: [
              {
                text: q('Bạn Minh đúng, vì chiếc muỗng inox lấy trong tủ lạnh vẫn ấm hơn mặt kính', 'Minh is right, because a fridge steel spoon is still warmer than glass'),
                feedback: q('Muỗng vừa lấy trong tủ lạnh thì ấm hay lạnh hơn mặt kính để ngoài phòng?', 'Is a spoon fresh from the fridge warmer or colder than glass left in the room?')
              },
              {
                text: q('Bạn Minh đúng một nửa, vì máy dò hơi ấm với ngón tay nhưng đổi sang dò độ nặng với muỗng inox', 'Minh is half right, because the phone senses warmth for fingers yet switches to weight for spoons'),
                feedback: q('Máy có biết trước con sắp dùng tay hay dùng muỗng không? Hai vật ấy giống nhau ở điểm nào?', 'Can the phone know in advance whether you use a finger or a spoon? How are the two alike?')
              },
              {
                text: q('Bạn Minh sai, vì chiếc muỗng inox làm mặt kính lạnh co lại khiến các nút nhỏ bên dưới tự bấm', 'Minh is wrong, because the cold steel spoon shrinks the glass so tiny hidden buttons click themselves'),
                feedback: q('Con nhớ lại: dưới mặt kính có nút nào để tự bấm không?', 'Think back: is there any button under the glass that could press itself?')
              },
              {
                text: q('Bạn Minh sai: muỗng lạnh vẫn ăn chứng tỏ máy không dò hơi ấm mà dò điện tích qua vật dẫn', 'Minh is wrong: a cold spoon still works, showing the screen senses charge, not warmth'),
                correct: true,
                feedback: q('Muỗng inox lạnh hơn mặt kính mà vẫn bấm ăn ngay, bác bỏ hẳn ý nghĩ màn hình nhận diện bằng hơi ấm.', 'A cold steel spoon working right away disproves the warmth idea and confirms conducting charge transfer.')
              }
            ],
            explain: q('Chiếc muỗng inox vừa lấy trong tủ lạnh rất lạnh mà chạm vào máy vẫn nhận. Điều đó chứng tỏ màn hình không dò hơi ấm mà dựa vào việc vật dẫn điện (inox và tay cầm) nhận bớt điện tích của lưới.',
              'The cold steel spoon triggers the screen despite having no warmth, proving the phone does not sense heat—it senses charge shifting through a conductor.')
          },
          {
            id: 'p8mh-p3',
            skill: 'p8-mh-why',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Giả sử đang coi bản đồ ngoài trời thì mưa rớt vài giọt lên màn hình điện thoại. Chuyện gì dễ xảy ra, vì sao?',
              'Suppose you check a map outdoors and several raindrops land on the phone screen. What is likely to happen and why?'),
            figure: {
              svg: figP3(),
              alt: q('Màn hình điện thoại có lưới dây xanh dương và ba giọt nước mưa đọng trên mặt kính.',
                'Phone screen with blue wire grid and three raindrops sitting on the glass.')
            },
            options: [
              {
                text: q('Màn hình nhảy lung tung vì nước mưa có chất tan dẫn điện, nối nhiều chỗ giao', 'Screen jumps wildly because rainwater has dissolved matter conducting across crossings'),
                correct: true,
                feedback: q('Giọt nước mưa dẫn điện làm sai lệch điện tích ở nhiều chỗ giao cùng lúc nên máy nhận nhầm thành cú chạm.', 'Conducting raindrops disturb charge at several crossings at once, fooling the phone into registering phantom taps.')
              },
              {
                text: q('Màn hình đứng yên, vì nước mưa giống găng len là vật cách điện', 'Screen stays still, because rainwater insulates just like woolly gloves'),
                feedback: q('Nước mưa có tinh khiết không? Con nhớ lại nước có lẫn chất tan thì ra sao với dòng điện?', 'Is rainwater pure? Remember how water with dissolved stuff behaves with electricity?')
              },
              {
                text: q('Màn hình phóng to bản đồ lên gấp đôi, vì giọt nước mưa hoạt động như kính lúp làm lưới dây to ra', 'The map zooms to double size, because raindrops act like magnifying lenses that physically enlarge the wires'),
                feedback: q('Nhìn qua giọt nước thấy chữ to ra; vậy tấm bản đồ trong máy có đổi cỡ thật không?', 'Letters look bigger through a drop; but does the map inside the phone really change size?')
              },
              {
                text: q('Màn hình tự tắt nguồn ngay lập tức, vì nước mưa rút hết toàn bộ điện trong viên pin ra ngoài không khí', 'The phone shuts off instantly, because raindrops pull all energy out of the battery into the air'),
                feedback: q('Vài giọt nước nằm trên mặt kính có tới được viên pin bên trong không?', 'Can a few drops lying on the glass reach the battery inside?')
              }
            ],
            explain: q('Nước mưa rơi qua không khí và mặt kính có lẫn chất tan nên dẫn điện. Các giọt nước nối nhiều chỗ giao trên lưới lại với nhau khiến máy tưởng có ngón tay chạm và nhảy lung tung.',
              'Rainwater carries dissolved impurities and conducts electricity, bridging several grid crossings so the phone mistakes drops for fingers and jumps around.')
          },
          {
            id: 'p8mh-p4',
            skill: 'p8-mh-act',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Giả sử một màn hình có 9 dây dọc, 16 dây ngang; mỗi chỗ giao là một chỗ đo; máy đo hết lưới 60 lượt mỗi giây. Trong 2 giây máy đo tất cả mấy lần?',
              'Suppose a screen has 9 columns and 16 rows, with each crossing as one scan point, and scans the whole grid 60 times per second. How many total scans in 2 s?'),
            figure: {
              svg: figP4(),
              alt: q('Bốn thẻ dữ kiện: 9 dây dọc, 16 dây ngang, 60 lượt mỗi giây, trong 2 giây.',
                'Four data tiles: 9 columns, 16 rows, 60 scans per second, in 2 seconds.')
            },
            unit: q('lần đo', 'scans'),
            answer: 17280,
            tolerance: 0,
            commonErrors: [
              {
                value: 8640,
                feedback: q('Số này là của mấy giây? Đề hỏi mấy giây?', 'How many seconds is that number for? How many seconds are asked for?')
              },
              {
                value: 3000,
                feedback: q('Mỗi dây dọc cắt mấy dây ngang? Vậy số chỗ giao tìm bằng phép tính nào?', 'How many rows does each column cross? So which operation gives the crossings?')
              },
              {
                value: 288,
                feedback: q('Mỗi giây máy đo hết lưới mấy lượt? Con đã dùng số đó chưa?', 'How many times per second does the phone scan the grid? Have you used that number?')
              }
            ],
            hint: q('Mỗi lượt máy đo bao nhiêu chỗ? Trong thời gian đề hỏi có bao nhiêu lượt?', 'How many spots are measured in one scan? How many scans fit in the time asked for?'),
            wrongFeedback: q('Chưa khớp. Con thử hỏi: một lượt đo bao nhiêu chỗ, và đã tính đủ số lượt chưa?', 'Not yet. Ask: how many spots in one scan, and have you counted all the scans?'),
            explain: q('Số chỗ giao trên lưới là 9 × 16 = 144. Trong 1 giây máy đo 144 × 60 = 8 640 lần. Trong 2 giây máy đo tất cả 8 640 × 2 = 17 280 lần đo.',
              'The grid has 9 × 16 = 144 crossings. In 1 s it runs 144 × 60 = 8,640 scans, so in 2 s it runs 8,640 × 2 = 17,280 scans.')
          },
          {
            id: 'p8mh-p5',
            skill: 'p8-mh-act',
            type: 'order',
            kind: 'explain',
            prompt: q('Sắp năm chặng của một cú chạm màn hình điện thoại theo đúng thứ tự từ lúc ngón tay đặt xuống tới khi máy mở hình.',
              'Put these five stages of a touchscreen tap in order from finger landing to opening the icon.'),
            figure: {
              svg: figP5(),
              alt: q('Năm ô số trống từ 1 tới 5 nối bằng mũi tên để học sinh tự xếp thứ tự.',
                'Five empty numbered boxes from 1 to 5 linked by arrows for ordering.')
            },
            items: [
              { text: q('Ngón tay trần đặt lên mặt kính điện thoại', 'Your bare finger lands on the phone glass') },
              { text: q('Một chút điện tích trên lưới chuyển sang ngón tay', 'A tiny bit of grid charge shifts to your finger') },
              { text: q('Mạch đo phát hiện một chỗ giao bị hụt điện tích', 'The sensing circuit detects a charge drop at one crossing') },
              { text: q('Con chip tính ra đúng vị trí ngón tay đang chạm', 'The chip calculates the exact spot your finger touched') },
              { text: q('Máy mở đúng biểu tượng vừa chạm trên màn hình', 'The phone opens the exact icon you tapped') }
            ],
            hint: q('Con thử đi theo cú chạm: chuyện này xảy ra rồi thì chuyện nào mới xảy ra được?', 'Follow the tap along: once this has happened, what can happen next?'),
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q('Ngón tay trần đặt lên kính, một chút điện tích chuyển sang ngón tay, mạch đo phát hiện chỗ giao bị hụt, con chip tính ra vị trí chạm rồi máy mở đúng biểu tượng.',
              'Your bare finger lands on the glass, tiny charge shifts to it, the circuit spots the drop at a crossing, the chip finds the position, and the phone opens the icon.')
          },
          {
            id: 'p8mh-p6',
            skill: 'p8-mh-act',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử bảng bốn đôi găng: bấm ăn 3 tới 20 lần trong 20 lần, giá 20 000 tới 150 000 đồng. Cần ăn ít nhất 18 lần và giá không quá 60 000 đồng. Chọn đôi nào?',
              'Suppose the table lists four gloves: 3 to 20 hits of 20 taps, price 20,000 to 150,000 VND. Need at least 18 hits and at most 60,000 VND. Which pair fits?'),
            figure: {
              svg: figP6(),
              alt: q('Bảng bốn đôi găng A, B, C, D với hai cột số lần bấm ăn trên 20 và giá tiền.',
                'Table of four glove pairs A, B, C and D with taps out of 20 and price.')
            },
            options: [
              {
                text: q('Đôi A, vì bấm ăn đủ 20 trên 20 lần là nhạy nhất trong bảng', 'Pair A, because 20 out of 20 taps is the highest accuracy in the table'),
                feedback: q('Đôi A giá bao nhiêu? Có nằm trong số tiền cho phép không?', 'What does pair A cost? Is that within the budget?')
              },
              {
                text: q('Đôi B, vì giá chỉ 20 000 đồng là tiết kiệm nhất cả bốn đôi', 'Pair B, because 20,000 VND is the cheapest option of all four pairs'),
                feedback: q('Đôi B ăn mấy lần trong 20 lần? Tới mức ít nhất chưa?', 'How many of 20 taps work with pair B? Does it reach the minimum?')
              },
              {
                text: q('Đôi C, vì ăn 19 lần (từ 18) và giá 45 000 đồng (dưới 60 000 đ)', 'Pair C, because 19 hits meets 18 and 45,000 VND is under 60,000 VND'),
                correct: true,
                feedback: q('Đôi C đạt đồng thời cả hai yêu cầu: bấm ăn ít nhất 18 trên 20 lần và giá trong mức 60 000 đồng.', 'Pair C meets both requirements at once: at least 18 of 20 taps and at most 60,000 VND.')
              },
              {
                text: q('Đôi D, vì bấm ăn 8 lần và giá 90 000 đồng nằm ở khoảng giữa bảng', 'Pair D, because 8 hits and 90,000 VND sit near the middle of the table'),
                feedback: q('Con so từng số của đôi D với hai yêu cầu: số nào đạt?', 'Compare each number of pair D with the two needs: which one passes?')
              }
            ],
            explain: q('Chỉ đôi A (20 lần) và C (19 lần) đạt mức ăn ít nhất 18 trên 20 lần, nhưng đôi A giá 150 000 đồng. Vậy chỉ đôi C (19 lần, 45 000 đồng) đạt cả hai yêu cầu.',
              'Only Pair A (20) and Pair C (19) reach at least 18 of 20 taps, and Pair A costs 150,000 VND. Only Pair C (19, 45,000 VND) meets both limits.')
          }
        ]
      },
      apply: {
        title: q('Áp dụng ngoài đời và an toàn điện', 'Apply it in daily life and safety'),
        intro: q('Ba tình huống giả sử dưới đây giúp con kiểm tra miếng dán kính dày, so độ dày găng công bằng và giữ an toàn khi sạc điện thoại.',
          'These three supposed cases ask you to test thick glass protectors, compare glove layers fairly and stay safe around chargers.'),
        questions: [
          {
            id: 'p8mh-a1',
            skill: 'p8-mh-why',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử hai điện thoại cùng loại, cùng bấm ngón trần khô: máy trái vừa dán kính rất dày hay bị lơ, máy phải nhận tốt. Nghi gì, kiểm sao?',
              'Suppose two identical phones are tapped with a dry bare finger: the left just got a very thick glass protector and misses taps, while the right works well. What to suspect and check?'),
            figure: {
              svg: figA1(),
              alt: q('Máy trái có thêm lớp kính dán dày dưới ngón tay trần, máy phải không có lớp dán dày.',
                'Left phone with an extra thick glass protector under a bare finger beside a right phone without one.')
            },
            options: [
              {
                text: q('Nghi máy trái hết pin nhanh hơn; chỉ cần cắm sạc đầy pin máy trái rồi không cần đụng tới miếng dán kính', 'Suspect the left phone has low battery; just charge it fully without ever checking the thick glass protector'),
                feedback: q('Đề có nói pin hai máy khác nhau không? Máy trái vừa có thêm thứ gì?', 'Does the question say the batteries differ? What was just added to the left phone?')
              },
              {
                text: q('Nghi miếng dán dày giữ ngón xa lưới; nhờ người lớn gỡ ra, cùng ngón, 9 điểm mỗi điểm 20 lần, so trước và sau', 'Suspect thick glass distances finger from grid; have an adult remove it, tap 9 spots 20 times each, compare before/after'),
                correct: true,
                feedback: q('Gỡ miếng dán dày rồi đo lại trên chính 9 điểm đó với cùng ngón tay giúp kiểm chứng trực tiếp nguyên nhân.', 'Removing the thick glass and retesting the same 9 spots with the same finger isolates the cause directly.')
              },
              {
                text: q('Nghi ngón tay bấm máy trái bị khô quá; nhúng tay thật ướt rồi bấm mạnh liên tục lên miếng dán kính dày', 'Suspect the finger is too dry; soak your hand in water and press hard repeatedly on the thick protector'),
                feedback: q('Đề nói ngón tay hai bên ra sao? Thêm nước vô thì có thêm chuyện gì rối không?', 'What does the question say about the finger on both phones? Would water add a new problem?')
              },
              {
                text: q('Nghi máy trái bị dính màu nền tối quá; đổi hình nền sang màu trắng sáng rồi kết luận miếng dán không sao', 'Suspect a dark wallpaper is to blame; switch to a bright white wallpaper and conclude the glass is fine'),
                feedback: q('Đổi màu hình nền thì có thứ gì giữa ngón tay và lưới dây thay đổi không?', 'If the wallpaper changes, does anything between the finger and the grid change?')
              }
            ],
            explain: q('Miếng kính dán quá dày là lớp cách điện giữ ngón tay cách xa lưới dây hơn nên điện tích khó chuyển. Nhờ người lớn gỡ miếng dán, dùng cùng ngón tay bấm 9 điểm (mỗi điểm 20 lần) để so số lần ăn trước và sau.',
              'An overly thick glass protector adds insulating distance between finger and grid. Have an adult remove it, then compare 20 taps at each of 9 spots before and after.')
          },
          {
            id: 'p8mh-a2',
            skill: 'p8-mh-act',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử nhóm con muốn biết găng dày hay găng mỏng bấm ăn nhiều hơn. Cách so nào công bằng nhất?',
              'Suppose your group wants to compare whether thick or thin gloves register more taps. Which test is fairest?'),
            figure: {
              svg: figA2(),
              alt: q('Ba miếng vải găng đỏ cùng loại xếp theo độ dày tăng dần: 1 lớp, 2 lớp và 3 lớp.',
                'Three red glove fabric stacks of increasing thickness: 1 layer, 2 layers and 3 layers.')
            },
            options: [
              {
                text: q('Dùng găng dày máy cũ và găng mỏng máy mới, mỗi bên 10 lần', 'Use a thick glove on an old phone and thin one on a new phone, 10 taps each'),
                feedback: q('Hai bên khác nhau mấy thứ? Nếu kết quả khác thì do găng hay do máy?', 'How many things differ between the two sides? Is it the glove or the phone?')
              },
              {
                text: q('Mỗi bạn trong nhóm đeo một đôi găng khác chất liệu rồi tự bấm 5 lần xem ai mở được nhiều ứng dụng', 'Have each classmate wear a different fabric glove and tap 5 times to see who opens more apps'),
                feedback: q('Mỗi bạn một đôi, một chất vải; vậy con đang so độ dày hay so thứ khác?', 'Each friend has a different pair and cloth; are you comparing thickness or something else?')
              },
              {
                text: q('Lấy găng dày bấm nhẹ 20 lần ở góc màn hình, còn găng mỏng bấm mạnh 20 lần ở chính giữa màn hình', 'Tap lightly 20 times at the corner with a thick glove versus pressing hard 20 times at the center with a thin one'),
                feedback: q('Lực bấm và chỗ bấm có giống nhau không? Vậy độ dày có được so riêng không?', 'Are the press and the spot the same? So is thickness being tested alone?')
              },
              {
                text: q('Cùng loại vải xếp 1, 2, 3 lớp; cùng ngón, điểm và máy; mỗi loại 20 lần, làm 3 lượt', 'Same cloth in 1, 2 and 3 layers; same finger, spot and phone; 20 taps each, 3 rounds'),
                correct: true,
                feedback: q('Chỉ thay đổi số lớp vải (1, 2, 3 lớp) và giữ nguyên mọi yếu tố khác qua 3 lượt mới công bằng.', 'Varying only the layer count (1, 2, 3) while keeping fabric, finger, spot and phone constant across 3 rounds is fair.')
              }
            ],
            explain: q('Để so công bằng độ dày, dùng cùng một loại vải xếp 1 lớp, 2 lớp, 3 lớp; giữ nguyên ngón tay, điểm chạm và chiếc điện thoại; bấm mỗi loại 20 lần và lặp lại 3 lượt.',
              'To compare thickness fairly, use the same fabric stacked 1, 2 and 3 layers with the same finger, spot and phone, running 20 taps each across 3 rounds.')
          },
          {
            id: 'p8mh-a3',
            skill: 'p8-mh-act',
            type: 'open',
            kind: 'explain',
            prompt: q('Em nhỏ vừa rửa chén xong, tay còn nhỏ nước, định cầm chiếc điện thoại đang cắm sạc để bấm. Con sẽ nói gì với em?',
              'Your younger sibling just finished washing dishes with dripping wet hands and reaches for a charging phone. What would you say?'),
            figure: {
              svg: figA3(),
              alt: q('Hình vẽ trung tính điện thoại đang nối dây sạc cạnh vài giọt nước hỏi có nên cầm máy lúc tay ướt không.',
                'Neutral drawing of a charging phone beside water drops asking whether to hold it with wet hands.')
            },
            points: [
              q('Dừng lại ngay, lau hai tay thật khô đã, không cầm máy đang sạc khi tay ướt', 'Stop right away, dry your hands completely; never touch a charging phone wet'),
              q('Nước làm tay dẫn điện tốt hơn mà củ sạc đang nối với nguồn điện lưới trong nhà', 'Water makes hands conduct better while the charger connects to household mains'),
              q('Nhờ người lớn rút sạc ra rồi lau khô tay xong mới dùng điện thoại', 'Ask an adult to unplug the charger and dry your hands before using it')
            ],
            model: q('Khoan cầm em ơi, lau hai tay thật khô đã! Nước làm tay dẫn điện tốt hơn nhiều, mà củ sạc lại đang cắm vô ổ điện trong nhà nên rất nguy hiểm nếu rò điện. Nhờ người lớn rút sạc ra rồi lau tay khô hẳn mới dùng điện thoại nhé.',
              'Wait—do not touch it yet, dry your hands completely! Water makes your skin conduct electricity much better, and the charger is plugged into the wall outlet, which is dangerous if anything leaks. Ask an adult to unplug it and dry your hands first.'),
            explain: q('Tay ướt làm cơ thể dẫn điện tốt hơn trong khi điện thoại đang nối qua củ sạc tới ổ điện lưới. Cần ngăn em nhỏ, lau tay thật khô và nhờ người lớn rút sạc trước khi dùng.',
              'Wet hands conduct electricity much more readily while the charger connects to household power. Stop them, dry hands thoroughly and have an adult unplug the phone before use.')
          }
        ],
        mission: q('Thử ở nhà (xin phép người lớn, máy KHÔNG cắm sạc): chạm màn hình bằng lưng muỗng inox, cục tẩy, trái chuối, cây viết nhựa, mỗi thứ 5 lần; ghi bảng thứ nào máy nhận; lau khô màn hình; viết 2 câu nối kết quả với cái găng len.',
          'Home check (ask an adult first, phone UNPLUGGED): tap the screen 5 times each with a steel spoon back, an eraser, a banana and a plastic pen; log which ones register; wipe the screen clean; write 2 sentences linking your table to woolly gloves.')
      },
      review: {
        title: q('Thẻ nhớ nhanh', 'Quick flashcards'),
        cards: [
          {
            id: 'p8mh-r1',
            front: q('Dưới mặt kính điện thoại cảm ứng có cấu tạo gì để biết ngón tay đang chạm đâu?', 'What sits under a phone touchscreen’s glass to detect where your finger touches?'),
            back: q('Có tấm lưới dây mảnh vừa dẫn điện vừa trong suốt luôn giữ một chút điện tích rất nhỏ.', 'A fine grid of wires that are both conducting and clear, holding a tiny electric charge.')
          },
          {
            id: 'p8mh-r2',
            front: q('Vì sao ngón tay trần bấm ăn còn đeo găng len thì máy làm lơ?', 'Why does a bare finger work while a woolly glove is ignored?'),
            back: q('Cơ thể người có dẫn điện nên điện tích chuyển sang ngón trần; len cách điện cản lại.', 'Our body conducts so charge shifts to a bare finger, while insulating wool blocks it.')
          },
          {
            id: 'p8mh-r3',
            front: q('Lưới màn hình điện thoại thời 2010 thường có mấy chỗ giao và đo bao nhiêu lượt mỗi giây?', 'How many grid crossings and scans per second did 2010-era phone screens typically have?'),
            back: q('Thường có 9 dây dọc × 16 dây ngang = 144 chỗ giao và đo khoảng 20–200 lượt mỗi giây.', 'Typically 9 columns × 16 rows = 144 crossings, scanning about 20–200 times per second.')
          },
          {
            id: 'p8mh-r4',
            front: q('Điện tích trên lưới màn hình có đủ mạnh để giật tay người dùng không?', 'Is the electric charge on the touchscreen grid strong enough to shock your finger?'),
            back: q('Không: lượng điện tích quá nhỏ, không thể gây giật tay khi chạm bình thường.', 'No: the charge is far too tiny to shock you during normal tapping.')
          },
          {
            id: 'p8mh-r5',
            front: q('Cần nhớ quy tắc an toàn nào khi dùng điện thoại có dây sạc hoặc màn hình nứt?', 'What safety rule applies to charging phones or cracked touchscreens?'),
            back: q('Không cầm máy đang sạc khi tay ướt; không tự tháo máy hay cạy màn hình nứt.', 'Never hold a charging phone with wet hands; never open devices or pry cracked screens.')
          }
        ]
      },
      summary: {
        title: q('Ghi nhớ gọn', 'Key takeaways'),
        figure: {
          svg: figSummary(),
          alt: q('Ngón tay trần chạm lưới dây dưới mặt kính làm điện tích vàng chuyển lên ngón tay.',
            'Bare finger touching the grid under glass as yellow charge shifts onto the finger.')
        },
        keyPoints: [
          {
            svg: figKey(1),
            alt: q('Điện thoại hiện tấm lưới dây mảnh trong suốt dưới kính.', 'Phone showing the clear wire grid under its glass.'),
            text: q('Dưới mặt kính là lưới dây trong suốt giữ một chút điện tích.', 'A clear wire grid under the glass holds a tiny electric charge.')
          },
          {
            svg: figKey(2),
            alt: q('Ngón tay trần đặt lên mặt kính điện thoại.', 'Bare finger landing on the phone screen.'),
            text: q('Ngón tay trần dẫn điện nên làm hụt điện tích chỗ chạm.', 'A conducting bare finger causes a small charge drop where it touches.')
          },
          {
            svg: figKey(3),
            alt: q('Ngón tay bọc găng len đỏ đặt lên mặt kính.', 'Red-gloved finger on the phone glass.'),
            text: q('Găng len cách điện chặn đường chuyển nên điện thoại không nhận.', 'Insulating wool blocks that charge shift, so the phone ignores it.')
          }
        ],
        links: [
          {
            lesson: 'p8-charges',
            note: q('Ôn lại điện tích, vật dẫn điện và vật cách điện ở lớp 8.', 'Review electric charges, conductors and insulators in Grade 8.')
          },
          {
            lesson: 'p8-circuits',
            note: q('Ôn lại mạch điện và đường dẫn kín của dòng điện.', 'Review electric circuits and closed conducting paths.')
          }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
