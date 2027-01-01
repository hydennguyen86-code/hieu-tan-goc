/* Lesson b8-jumping-spider — Nhện nhảy: không giăng lưới, bắt ruồi cách nào? (Grade 8 Biology extension)
 *
 * Verified sources (read 2026-12-31):
 * - Ohio State University Extension, https://ohioline.osu.edu/factsheet/ent-74 [trích]:
 *   more than 5,000 jumping spider species; hunt without webs; spot prey up to 12 inches (~30 cm);
 *   daytime hunters; eat leafhoppers, moths and other spiders; attach a silk dragline before jumping.
 * - Australian Museum, https://australian.museum/learn/animals/spiders/jumping-spiders/ [trích]:
 *   adult body length typically 3–12 mm; large front eyes stalk and judge distance before leaping.
 * - University of Kentucky Entomology, https://www.uky.edu/Ag/CritterFiles/casefile/spiders/jumping/jumping.htm [trích]:
 *   always anchor a silk safety line before jumping and climb back up if they miss; 8 legs, no antennae.
 * - TOP WHY ?, https://www.youtube.com/watch?v=764YrjkqRFE [đọc lời thoại, tiếng Việt]:
 *   eight eyes, stalking and leaping, safety dragline; not significantly dangerous to people.
 * - Deep Look (KQED, PBS), https://www.youtube.com/watch?v=soBeDiifEAY [đọc lời thoại, tiếng Anh]:
 *   young spiderlings practice hunting; three pairs of small eyes detect motion, main front pair focuses and judges distance.
 *
 * Note: Jump-length multiples vary by species across sources, so all jump multiples, counts and tables in questions
 * are explicitly marked as supposed ("giả sử"), except the cited real numbers (~30 cm sight, 3–12 mm body).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|cm|mm|giờ|con|tuần|lần|cú nhảy|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|cm|mm|h|flies|weeks?|times?|jumps?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var INK = '#0f172a', SLATE = '#64748b', WALL = '#fefce8', SPIDER = '#78716c',
    SPIDER_DARK = '#57534e', FLY = '#334155', AMBER = '#d97706', BLUE = '#2563eb',
    SUN = '#fde047', SUN_STROKE = '#ca8a04', SOFT_BG = '#f8fafc', WHITE = '#ffffff';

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
    spider: function (cx, cy, opts) {
      opts = opts || {};
      var sc = opts.scale || 1;
      var front = !!opts.front;
      var s = '';
      if (front) {
        var ly = [-12, -4, 4, 12];
        for (var i = 0; i < 4; i++) {
          var y1 = cy + ly[i] * sc;
          s += D.path('M' + (cx - 12 * sc) + ',' + y1 + ' L' + (cx - 28 * sc) + ',' + (y1 - 3 * sc) + ' L' + (cx - 33 * sc) + ',' + (y1 + 7 * sc), SPIDER_DARK, 2 * sc) +
            D.path('M' + (cx + 12 * sc) + ',' + y1 + ' L' + (cx + 28 * sc) + ',' + (y1 - 3 * sc) + ' L' + (cx + 33 * sc) + ',' + (y1 + 7 * sc), SPIDER_DARK, 2 * sc);
        }
        s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (16 * sc) + '" ry="' + (13 * sc) + '" fill="' + SPIDER + '" stroke="' + SPIDER_DARK + '" stroke-width="1.6"/>' +
          D.dot(cx - 5.5 * sc, cy - 2 * sc, 4.6 * sc, INK, WHITE, 0.7) +
          D.dot(cx + 5.5 * sc, cy - 2 * sc, 4.6 * sc, INK, WHITE, 0.7) +
          D.dot(cx - 6.8 * sc, cy - 3.2 * sc, 1.3 * sc, WHITE, 'none', 0) +
          D.dot(cx + 4.2 * sc, cy - 3.2 * sc, 1.3 * sc, WHITE, 'none', 0) +
          D.dot(cx - 11.5 * sc, cy - 3.5 * sc, 2.2 * sc, INK, 'none', 0) +
          D.dot(cx + 11.5 * sc, cy - 3.5 * sc, 2.2 * sc, INK, 'none', 0);
      } else {
        var lx = [-12, -5, 2, 9];
        for (var j = 0; j < 4; j++) {
          var x1 = cx + lx[j] * sc;
          s += D.path('M' + x1 + ',' + (cy - 5 * sc) + ' L' + (x1 + 2 * sc) + ',' + (cy - 17 * sc) + ' L' + (x1 + 7 * sc) + ',' + (cy - 21 * sc), SPIDER_DARK, 1.8 * sc) +
            D.path('M' + x1 + ',' + (cy + 5 * sc) + ' L' + (x1 + 2 * sc) + ',' + (cy + 17 * sc) + ' L' + (x1 + 7 * sc) + ',' + (cy + 21 * sc), SPIDER_DARK, 1.8 * sc);
        }
        s += '<ellipse cx="' + (cx - 10 * sc) + '" cy="' + cy + '" rx="' + (10 * sc) + '" ry="' + (8.5 * sc) + '" fill="' + SPIDER + '" stroke="' + SPIDER_DARK + '" stroke-width="1.5"/>' +
          '<ellipse cx="' + (cx + 7 * sc) + '" cy="' + cy + '" rx="' + (9.5 * sc) + '" ry="' + (8 * sc) + '" fill="' + SPIDER + '" stroke="' + SPIDER_DARK + '" stroke-width="1.5"/>' +
          D.dot(cx + 14 * sc, cy - 3.5 * sc, 3.4 * sc, INK, WHITE, 0.6) +
          D.dot(cx + 14 * sc, cy + 3.5 * sc, 3.4 * sc, INK, WHITE, 0.6);
      }
      return s;
    },
    fly: function (cx, cy, sc) {
      sc = sc || 1;
      return '<ellipse cx="' + (cx - 3 * sc) + '" cy="' + (cy - 7 * sc) + '" rx="' + (6 * sc) + '" ry="' + (3.2 * sc) + '" fill="#e2e8f0" stroke="' + SLATE + '" stroke-width="1"/>' +
        '<ellipse cx="' + (cx + 3 * sc) + '" cy="' + (cy - 7 * sc) + '" rx="' + (6 * sc) + '" ry="' + (3.2 * sc) + '" fill="#e2e8f0" stroke="' + SLATE + '" stroke-width="1"/>' +
        '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (7.5 * sc) + '" ry="' + (4.5 * sc) + '" fill="' + FLY + '" stroke="' + INK + '" stroke-width="1.2"/>';
    }
  };

  function wrapSvg(w, h, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" class="kl-svg">' + body + '</svg>';
  }

  /* ---------- Figures (Rule 91 compliant) ---------- */
  function figHook() {
    var b = D.rect(0, 0, 400, 224, WALL, '#cbd5e1', 1.5, 14) +
      D.spider(104, 118, { scale: 1.05 }) +
      D.path('M128,104 Q208,42 292,102', AMBER, 2.8, ' stroke-dasharray="6 5"') +
      D.fly(306, 112, 1.15) +
      KL.svg.t(200, 186, 'Không lưới, bắt ruồi sao?', 'No web: how catch a fly?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figChain1() {
    var b = D.rect(0, 0, 240, 144, WALL, '#cbd5e1', 1.4, 12) +
      D.spider(120, 76, { front: true, scale: 1.45 });
    return wrapSvg(240, 144, b);
  }

  function figChain2() {
    var b = D.rect(0, 0, 240, 144, WALL, '#cbd5e1', 1.4, 12) +
      D.spider(80, 78, { scale: 0.9 }) +
      D.path('M102,78 L166,78', BLUE, 2, ' stroke-dasharray="4 4"') +
      D.fly(184, 78, 1);
    return wrapSvg(240, 144, b);
  }

  function figChain3() {
    var b = D.rect(0, 0, 240, 144, WALL, '#cbd5e1', 1.4, 12) +
      D.spider(68, 92, { scale: 0.85 }) +
      D.path('M88,82 Q132,32 174,80', AMBER, 2.8, ' stroke-dasharray="5 4"') +
      D.fly(186, 88, 1);
    return wrapSvg(240, 144, b);
  }

  function figRealNum() {
    var b = D.rect(0, 0, 400, 208, SOFT_BG, '#cbd5e1', 1.5, 14) +
      KL.svg.t(200, 30, 'Hai con số thật', 'Two real numbers', { size: 22, weight: 800, fill: INK }) +
      D.rect(10, 62, 380, 58, '#fff7ed', AMBER, 2, 10) +
      KL.svg.t(200, 86, 'Nhìn mồi xa tới ~30 cm', 'Spots prey up to ~30 cm', { size: 22, weight: 700, fill: AMBER }) +
      D.rect(10, 132, 380, 58, '#eff6ff', BLUE, 2, 10) +
      KL.svg.t(200, 154, 'Thân lớn dài 3–12 mm', 'Adult body: 3–12 mm', { size: 22, weight: 700, fill: BLUE });
    return wrapSvg(400, 208, b);
  }

  function figC1() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.rect(16, 60, 174, 96, WALL, '#cbd5e1', 1.6, 8) +
      D.dot(52, 84, 14, SUN, SUN_STROKE, 1.8) +
      D.spider(124, 114, { scale: 0.85 }) +
      D.rect(210, 60, 174, 96, '#334155', INK, 1.6, 8) +
      D.fly(296, 112, 1) +
      KL.svg.t(103, 28, 'Vách sáng', 'Lit wall', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(297, 28, 'Sau tủ tối', 'Dark corner', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(200, 188, 'Sao chỉ săn bên cửa sổ?', 'Why only by the window?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figC2() {
    var b = D.rect(0, 0, 400, 224, WALL, '#cbd5e1', 1.5, 14) +
      D.spider(200, 132, { front: true, scale: 0.9 }) +
      D.dot(114, 92, 9, INK, 'none', 0) +
      D.path('M96,92 L84,92 M132,92 L144,92', AMBER, 2.2) +
      D.dot(286, 92, 9, INK, 'none', 0) +
      KL.svg.t(114, 28, 'Chấm lay', 'Moving dot', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(286, 28, 'Chấm yên', 'Still dot', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(200, 188, 'Thử cách nào chắc nhất?', 'Which test is most reliable?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP1() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.rect(16, 62, 168, 92, '#f0fdf4', '#86efac', 1.6, 8) +
      D.spider(76, 112, { scale: 0.85 }) +
      D.fly(140, 108, 0.95) +
      KL.svg.arrow(190, 108, 212, 108, SLATE, 2.6) +
      D.rect(218, 62, 166, 92, '#f0fdf4', '#86efac', 1.6, 8) +
      D.fly(254, 94, 0.9) + D.fly(302, 88, 0.9) + D.fly(346, 100, 0.9) +
      D.fly(276, 128, 0.9) + D.fly(328, 130, 0.9) +
      KL.svg.t(100, 28, 'Có nhện', 'With spiders', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(300, 28, 'Dọn sạch nhện', 'No spiders', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(200, 188, 'Sao ruồi rầy nhiều hẳn?', 'Why did pests surge?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP2() {
    /* First figure allowed to draw silk dragline: thin white line with gray border */
    var b = D.rect(0, 0, 400, 224, WALL, '#cbd5e1', 1.5, 14) +
      D.rect(14, 58, 196, 18, '#cbd5e1', SLATE, 1.6, 4) +
      D.path('M210,68 L210,132', SLATE, 3.6) +
      D.path('M210,68 L210,132', WHITE, 1.6) +
      D.spider(210, 136, { front: true, scale: 0.9 }) +
      KL.svg.t(200, 188, 'Treo lơ lửng nhờ gì?', 'What keeps it hanging?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP3() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.rect(16, 62, 168, 92, '#e0f2fe', BLUE, 1.6, 8) +
      D.spider(100, 112, { front: true, scale: 0.85 }) +
      KL.svg.arrow(190, 108, 212, 108, SLATE, 2.6) +
      D.rect(218, 62, 166, 92, WALL, AMBER, 1.6, 8) +
      D.dot(252, 86, 14, SUN, SUN_STROKE, 1.8) +
      D.spider(316, 114, { scale: 0.85 }) +
      KL.svg.t(100, 28, 'Sáng 16 °C', '16 °C dawn', { size: 22, weight: 700, fill: BLUE }) +
      KL.svg.t(300, 28, 'Trưa nắng', 'Warm noon', { size: 22, weight: 700, fill: AMBER }) +
      KL.svg.t(200, 188, 'Trưa ấm lên sẽ ra sao?', 'What happens when warm?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP4() {
    var b = D.rect(0, 0, 400, 228, SOFT_BG, '#cbd5e1', 1.5, 14) +
      '<g class="p4-tile">' + D.rect(10, 16, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(102, 46, 'Thân: 8 mm', 'Body: 8 mm', { size: 22, weight: 700, fill: INK }) + '</g>' +
      '<g class="p4-tile">' + D.rect(206, 16, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(298, 46, 'Nhảy ×10', 'Jump ×10', { size: 22, weight: 700, fill: INK }) + '</g>' +
      '<g class="p4-tile">' + D.rect(10, 98, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(102, 128, 'Bàn: 40 cm', 'Desk: 40 cm', { size: 22, weight: 700, fill: INK }) + '</g>' +
      '<g class="p4-tile">' + D.rect(206, 98, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(298, 128, 'Nối tiếp', 'End to end', { size: 22, weight: 700, fill: INK }) + '</g>' +
      KL.svg.t(200, 198, 'Cần mấy cú nhảy?', 'How many jumps needed?', { size: 22, weight: 700, fill: BLUE });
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
      ['A', 9, 2],
      ['B', 1, 15],
      ['C', 7, 10],
      ['D', 2, 3]
    ];
    var b = D.rect(0, 0, 400, 304, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.rect(14, 10, 372, 62, '#e2e8f0', SLATE, 1.4, 8) +
      KL.svg.t(58, 34, 'Góc', 'Spot', { size: 22, weight: 800, fill: INK }) +
      KL.svg.t(172, 34, 'Sáng (giờ)', 'Light (h)', { size: 22, weight: 800, fill: INK }) +
      KL.svg.t(304, 34, 'Ruồi/giờ', 'Flies/h', { size: 22, weight: 800, fill: INK });
    rows.forEach(function (r, i) {
      var y = 78 + i * 44;
      b += '<rect class="trow" data-spot="' + r[0] + '" data-light="' + r[1] + '" data-flies="' + r[2] +
        '" x="14" y="' + y + '" width="372" height="38" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>' +
        KL.svg.t(58, y + 26, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
        KL.svg.t(172, y + 26, String(r[1]), String(r[1]), { size: 22, weight: 700, fill: INK }) +
        KL.svg.t(312, y + 26, String(r[2]), String(r[2]), { size: 22, weight: 700, fill: INK });
    });
    b += KL.svg.t(200, 274, 'Góc nào dễ gặp nhện?', 'Which spot fits best?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 304, b);
  }

  function figA1() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      /* Left chili plant with many tiny aphids */
      D.rect(16, 62, 174, 92, '#f8fafc', SLATE, 1.4, 8) +
      D.path('M103,146 L103,86 M103,116 L76,98 M103,110 L130,94', '#15803d', 3) +
      D.dot(82, 98, 3, AMBER, INK, 0.8) + D.dot(94, 92, 3, AMBER, INK, 0.8) +
      D.dot(114, 96, 3, AMBER, INK, 0.8) + D.dot(126, 94, 3, AMBER, INK, 0.8) +
      D.dot(96, 114, 3, AMBER, INK, 0.8) + D.dot(112, 118, 3, AMBER, INK, 0.8) +
      /* Right chili plant with 5 tiny spiders and few aphids */
      D.rect(210, 62, 174, 92, '#f8fafc', SLATE, 1.4, 8) +
      D.path('M297,146 L297,86 M297,116 L270,98 M297,110 L324,94', '#15803d', 3) +
      D.dot(264, 92, 4.5, SPIDER, SPIDER_DARK, 1) + D.dot(284, 84, 4.5, SPIDER, SPIDER_DARK, 1) +
      D.dot(312, 86, 4.5, SPIDER, SPIDER_DARK, 1) + D.dot(332, 96, 4.5, SPIDER, SPIDER_DARK, 1) +
      D.dot(304, 116, 4.5, SPIDER, SPIDER_DARK, 1) +
      KL.svg.t(103, 28, 'Đầy rầy', 'Many pests', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(297, 28, 'Có 5 nhện', '5 spiders', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(200, 188, 'Nghi gì và kiểm sao?', 'Suspect what, test how?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figA2() {
    var b = D.rect(0, 0, 400, 224, WALL, '#cbd5e1', 1.5, 14) +
      D.spider(70, 114, { scale: 0.85 }) +
      D.path('M112,134 L364,134', SLATE, 2.2) +
      D.path('M154,126 L154,142 M224,126 L224,142 M294,126 L294,142 M364,126 L364,142', SLATE, 2) +
      D.dot(224, 102, 7, INK, 'none', 0) +
      KL.svg.t(200, 30, '10 · 20 · 30 · 40 cm', '10 · 20 · 30 · 40 cm', { size: 22, weight: 700, fill: BLUE }) +
      KL.svg.t(200, 188, 'Đo tầm nhìn sao cho chắc?', 'How measure sight reliably?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figA3() {
    /* Strictly neutral frame, no slipper or crossing out */
    var b = D.rect(0, 0, 400, 224, WALL, '#cbd5e1', 1.5, 14) +
      D.spider(160, 112, { front: true, scale: 1.1 }) +
      D.fly(266, 106, 1.05) +
      KL.svg.t(200, 188, 'Có nên đập hết nhện?', 'Should we swat all spiders?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figSummary() {
    var b = D.rect(0, 0, 400, 224, WALL, '#cbd5e1', 1.5, 14) +
      D.spider(116, 116, { scale: 1 }) +
      D.path('M140,104 Q212,48 286,104', AMBER, 2.8, ' stroke-dasharray="6 5"') +
      D.fly(300, 114, 1.1) +
      KL.svg.t(200, 188, 'Săn bằng mắt, rình rồi nhảy', 'Hunt by sight, stalk, leap', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figKey(kind) {
    var b = D.rect(0, 0, 96, 72, WALL, '#cbd5e1', 1.4, 10);
    if (kind === 1) {
      b += D.spider(48, 36, { front: true, scale: 0.72 });
    } else if (kind === 2) {
      b += D.spider(28, 42, { scale: 0.5 }) +
        D.path('M42,36 Q58,14 72,36', AMBER, 2.2, ' stroke-dasharray="4 3"') +
        D.fly(78, 42, 0.7);
    } else {
      b += D.spider(34, 38, { scale: 0.55 }) + D.fly(72, 34, 0.75);
    }
    return wrapSvg(96, 72, b);
  }

  var lesson = {
    id: 'b8-jumping-spider',
    version: 1,
    subject: 'biology',
    grade: 8,
    minutes: 30,
    title: q('Nhện nhảy: không giăng lưới, bắt ruồi cách nào?', 'Jumping spider: how does it hunt without a web?'),
    summary: q('Bài mở rộng sinh học lớp 8 khám phá cách nhện nhảy dùng tám mắt săn ruồi không cần lưới.',
      'Grade 8 biology extension exploring how eight-eyed jumping spiders hunt flies without webs.'),
    terms: [
      q('vật ăn thịt', 'predator'),
      q('con mồi', 'prey'),
      q('nhân tố sinh thái', 'ecological factor'),
      q('thích nghi', 'adaptation')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'TOP WHY ?', verified: '2027-01-01',
        title: q('Nhện nhảy săn mồi ra sao?', 'How jumping spiders hunt (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=764YrjkqRFE'
      },
      {
        kind: 'video', lang: 'en', source: 'Deep Look', verified: '2027-01-01',
        title: q('Nhện nhảy con tập săn mồi (tiếng Anh)', 'This jumping spider trains itself to hunt'),
        url: 'https://www.youtube.com/watch?v=soBeDiifEAY'
      }
    ],
    steps: {
      hook: {
        title: q('Không giăng lưới, bắt ruồi cách nào?', 'No web at all: how does it catch a fly?'),
        scenario: q('Con ngồi học bên cửa sổ. Trên vách có con nhện nhỏ xíu, mập, lông xám. Con nhúc nhích, nó xoay cả người lại nhìn con bằng hai con mắt tròn to. Một con ruồi nhỏ đậu gần đó. Con nhện rón rén từng chút, đứng khựng, rồi phóng cái vèo, chụp trúng. Nó đâu có giăng lưới, sao bắt hay vậy?',
          'Studying by the window, you spot a tiny plump gray spider on the wall. You shift and it turns its whole body to stare at you with two big round eyes. A small fly lands nearby. The spider creeps closer, pauses, then leaps and grabs it. With no web, how did it catch the fly?'),
        figure: {
          svg: figHook(),
          alt: q('Con nhện nhảy nâu xám trên vách kem với nét cong đứt cam phóng tới con ruồi xám đậm.',
            'A small gray-brown jumping spider on a cream wall with an orange dashed arc toward a dark fly.')
        },
        prompt: q('Theo con, đặc điểm nào giúp nhện nhảy bắt trúng ruồi dù không hề giăng lưới?',
          'Which feature helps a jumping spider catch a fly accurately without spinning a web?'),
        options: [
          { text: q('Nó rình bằng đôi mắt trước rất tinh, canh đúng khoảng cách rồi bật nhảy chụp mồi', 'It stalks with sharp front eyes, judges the exact distance and leaps straight onto prey') },
          { text: q('Nó phun sương dính vô hình ra khắp mặt vách khiến ruồi đậu xuống là mắc kẹt', 'It sprays invisible sticky mist across the wall so any fly landing gets trapped') },
          { text: q('Nó phát ra tiếng kêu nhỏ dụ con ruồi tự bay thẳng lại gần miệng nó', 'It makes a tiny sound that lures the fly straight toward its mouth') }
        ],
        answer: 0,
        reveal: q('Nhện nhảy có tới tám mắt: sáu mắt nhỏ canh chuyển động xung quanh, hai mắt trước to nhìn rõ và canh khoảng cách rồi bật nhảy. Vào phòng thử xem đôi mắt đó lợi hại cỡ nào nhé.',
          'Jumping spiders have eight eyes: six smaller eyes spot motion around them while two huge front eyes focus and judge distance before leaping. Let us test them in the lab.')
      },
      explore: {
        title: q('Phòng thử: đôi mắt của nhện nhảy', 'Lab: the jumping spider’s eyes'),
        intro: q('Trò đầu dùng mẫu giả sử: ban ngày, chấm đen 4 mm lay nhẹ, nhện quay lại nhìn ở 20 cm; con đoán mỗi thay đổi làm khoảng cách xa hay gần hơn. Trò sau đọc sáu dấu hiệu trên thân nhện.',
          'Game 1 uses a supposed baseline: a 4 mm black dot swaying at 20 cm; predict farther or closer. Game 2 reads six clues on the spider’s body.'),
        widget: 'b8-jumping-spider/lab',
        tasks: [
          {
            id: 'b8js-t1', auto: true,
            text: q('Trò "Nó thấy chấm từ xa hơn hay gần hơn?": đoán đúng ngay lần đầu ở 4 câu.',
              'Game "Does it spot the dot farther or closer?": get 4 cases right on the first try.')
          },
          {
            id: 'b8js-t2', auto: true,
            text: q('Trò "Dấu này nói gì?": đoán đúng ngay lần đầu ở 4 câu.',
              'Game "What does this clue say?": get 4 cases right on the first try.')
          }
        ]
      },
      why: {
        title: q('Vì sao nó săn mồi được mà không cần lưới?', 'Why can it hunt without a web?'),
        blocks: [
          {
            type: 'chain',
            items: [
              {
                svg: figChain1(),
                alt: q('Mặt trước con nhện nhảy với hai mắt trước tròn đen to và các mắt nhỏ hai bên.',
                  'Front face of a jumping spider showing two big black front eyes and smaller side eyes.'),
                text: q('Nhện nhảy có tám mắt: hai mắt trước to nhìn rõ, sáu mắt nhỏ thấy vật nhúc nhích quanh mình.',
                  'Jumping spiders have eight eyes: two big front eyes see sharply while six smaller eyes spot motion.')
              },
              {
                svg: figChain2(),
                alt: q('Con nhện xoay người hướng hai mắt trước về phía con ruồi và đo khoảng cách bằng nét đứt xanh.',
                  'Spider facing a fly with a dashed blue line showing it judging the exact distance.'),
                text: q('Nó không chờ mồi sa lưới mà chủ động đi tìm, rình và canh chuẩn khoảng cách tới con mồi.',
                  'Instead of waiting in a web, it actively searches, stalks and measures distance to prey.')
              },
              {
                svg: figChain3(),
                alt: q('Con nhện nhảy bật theo nét cong đứt cam chụp trúng con ruồi trên vách.',
                  'Jumping spider leaping along an orange dashed arc to grab the fly on the wall.'),
                text: q('Đôi mắt tinh và cú bật nhảy là đặc điểm thích nghi hợp với lối săn mồi bằng mắt.',
                  'Sharp eyes and quick leaps are adaptations suited to hunting prey by sight.')
              }
            ]
          },
          {
            type: 'figure',
            svg: figRealNum(),
            alt: q('Hai con số thật: nhện nhảy nhìn ra con mồi từ xa tới khoảng 30 cm; con lớn thường chỉ dài 3–12 mm.',
              'Two real numbers: jumping spiders spot prey up to ~30 cm away; adults measure only 3–12 mm long.')
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 1: Nhện là côn trùng', 'Myth 1: Spiders are insects'),
            text: q('Không phải đâu: côn trùng có sáu chân và một đôi râu, còn nhện có tám chân và không có râu.',
              'Not true: insects have six legs and antennae, whereas spiders have eight legs and no antennae.')
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 2: Nó quay lại nhìn là sắp cắn người', 'Myth 2: Turning to look means it will bite'),
            text: q('Nó chỉ xoay người để hai mắt trước nhìn rõ con là ai thôi, chứ người quá lớn so với nó.',
              'It simply turns its big front eyes to see who you are; people are far too huge to be prey.')
          },
          {
            type: 'callout',
            kind: 'warning',
            title: q('An toàn khi gặp nhện', 'Safety around spiders'),
            text: q('Không bắt nhện bằng tay trần, không thò tay vô kẹt tối hay đống củi; bị con gì cắn thì báo người lớn ngay.',
              'Never grab spiders bare-handed or reach into dark crevices or woodpiles; tell an adult right away if bitten.')
          },
          {
            type: 'check',
            question: {
              id: 'b8js-c1',
              skill: 'b8-js-why',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Giả sử vách cửa sổ và sau tủ tối đều có ruồi nhỏ, ấm như nhau; ban ngày thấy 6 nhện nhảy săn ở cửa sổ, sau tủ không con nào. Vì sao?',
                'Suppose a window wall and dark corner behind a cabinet have equal flies and warmth; by day 6 jumping spiders hunt by the window and none in the dark corner. Why?'),
              figure: {
                svg: figC1(),
                alt: q('Vách sáng bên cửa sổ có mặt trời và nhện nhảy, đối diện góc sau tủ tối đen chỉ có ruồi.',
                  'Lit window wall with sun and jumping spider beside a dark cabinet corner with only a fly.')
              },
              options: [
                {
                  text: q('Vì gió lùa từ cửa sổ đẩy tất cả nhện nhảy ra vách sáng, chúng không bò được vô sau tủ', 'Because window breezes push all jumping spiders onto the lit wall so they cannot walk behind cabinets'),
                  feedback: q('Nhện nhảy bám mặt kính đứng còn được thì gió nhẹ có thổi trôi nó ra khỏi góc tủ không?', 'If jumping spiders grip vertical glass easily, would a gentle breeze push them out of a corner?')
                },
                {
                  text: q('Vì nhện nhảy tìm và canh khoảng cách tới mồi bằng mắt nên cần chỗ có ánh sáng để săn', 'Because jumping spiders find and judge prey distance by sight, so they need light to hunt'),
                  correct: true,
                  feedback: q('Ánh sáng là nhân tố sinh thái quan trọng giúp đôi mắt của nhện nhảy nhận ra và canh đúng con mồi.', 'Light is an ecological factor that lets the jumping spider’s eyes spot and measure prey.')
                },
                {
                  text: q('Vì ruồi nhỏ ở góc sau tủ có lớp vỏ cứng hơn nên nhện nhảy không thể chụp trúng được', 'Because small flies in dark corners grow harder shells that jumping spiders cannot grip'),
                  feedback: q('Cùng là ruồi nhỏ trong nhà thì vỏ có khác nhau không; hai chỗ chỉ khác nhau nhân tố sinh thái nào?', 'Do the same house flies grow harder shells behind a cabinet, or do the two spots differ in one ecological factor?')
                },
                {
                  text: q('Vì mùi gỗ của tủ xua đuổi mọi loài nhện khiến không con nhện nào dám sống trong nhà', 'Because cabinet wood smells repel every spider species so none can live anywhere indoors'),
                  feedback: q('Nhiều loài nhện giăng lưới vẫn sống sau tủ tối; lối săn của nhện nhảy khác chúng ở điểm nào?', 'Web-spinning spiders live behind dark cabinets all the time; how does a jumping spider’s hunting style differ?')
                }
              ],
              explain: q('Nhện nhảy săn mồi bằng mắt, cần nhìn rõ hình dạng và canh khoảng cách tới con ruồi. Góc sau tủ tối om không đủ ánh sáng nên chúng tập trung đi săn ở vách sáng bên cửa sổ.',
                'Jumping spiders hunt by sight and need light to spot and judge distance to prey, so they hunt on the lit window wall rather than in the dark corner.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'b8js-c2',
              skill: 'b8-js-act',
              type: 'mcq',
              kind: 'real-world',
              prompt: q('Giả sử nhóm con muốn biết nhện nhảy chú ý vật nhúc nhích hơn hay vật đứng yên hơn. Cách thử nào chắc nhất?',
                'Suppose your group wants to test whether jumping spiders notice moving objects more than still ones. Which test is most reliable?'),
              figure: {
                svg: figC2(),
                alt: q('Con nhện nhảy đứng giữa hai chấm giấy đen bằng nhau: bên trái lay nhẹ, bên phải đứng yên.',
                  'A jumping spider between two equal black paper dots: one swaying on the left and one still on the right.')
              },
              options: [
                {
                  text: q('Thả một con ruồi sống vô hộp, thấy con nhện nhảy vồ ngay là đủ kết luận nó thích vật nhúc nhích', 'Drop one live fly into a box; seeing the spider leap on it proves it prefers moving objects'),
                  feedback: q('Trong hộp có vật đứng yên nào để so không? Thiếu nó thì kết luận được gì?', 'Is there any still object in the box to compare with? Without one, what can you conclude?')
                },
                {
                  text: q('Đặt một chấm giấy đen to lay nhẹ bên trái và một chấm nhỏ xíu đứng yên bên phải rồi quan sát', 'Put a large swaying black dot on the left and a tiny still dot on the right, then watch'),
                  feedback: q('Hai chấm khác cả kích cỡ lẫn chuyển động thì làm sao biết nhện quay lại vì to hơn hay vì lay?', 'Changing both size and motion at once makes it impossible to tell which cue attracted the spider.')
                },
                {
                  text: q('Hai chấm đen cùng cỡ, cùng khoảng cách, một lay nhẹ, một đứng yên, thử nhiều con và đổi bên', 'Two equal black dots at equal distance, one swaying and one still, test many spiders and swap sides'),
                  correct: true,
                  feedback: q('Giữ cùng cỡ chấm và khoảng cách, chỉ đổi trạng thái lay/yên, thử nhiều con và đổi bên mới thật công bằng.', 'Matching dot size and distance while swapping sides across several spiders isolates motion fairly.')
                },
                {
                  text: q('Hỏi nhanh mấy bạn trong lớp xem ai từng thấy nhện nhảy vồ ruồi bay rồi ghi lại câu trả lời', 'Ask a few classmates who has seen a jumping spider catch a flying fly and record their answers'),
                  feedback: q('Các bạn nhớ lại có đo được cỡ vật và khoảng cách không?', 'Do classmates remembering things measure the size of the object or the distance?')
                }
              ],
              explain: q('Để so sánh công bằng, phải dùng hai chấm giấy đen cùng cỡ, cùng khoảng cách, chỉ một chấm lay nhẹ và một chấm đứng yên, ghi xem nhện quay về bên nào, lặp lại trên nhiều con và đổi trái phải.',
                'A fair test uses two equal black paper dots at equal distance—one swaying, one still—recording which way several spiders turn while swapping left and right sides.')
            }
          }
        ]
      },
      practice: {
        title: q('Luyện tập về nhện nhảy và hệ sinh thái', 'Practice with jumping spiders and ecosystems'),
        questions: [
          {
            id: 'b8js-p1',
            skill: 'b8-js-why',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Giả sử vườn rau bị dọn sạch hết nhện các loại; 2 tuần sau ruồi nhỏ và rầy nhiều hẳn lên dù thời tiết vẫn vậy. Vì sao?',
              'Suppose all spiders are cleared from a vegetable garden; 2 weeks later small flies and leafhoppers surge despite unchanged weather. Why?'),
            figure: {
              svg: figP1(),
              alt: q('Ô bên trái có nhện và ít ruồi, mũi tên sang ô bên phải không còn nhện thì ruồi rầy đông hẳn lên.',
                'Left box with spider and one fly, arrow to right box with no spiders and five flies.')
            },
            options: [
              {
                text: q('Mất vật ăn thịt là nhện nên các con mồi như ruồi nhỏ và rầy sống sót và sinh sản nhiều hơn', 'Losing spiders as predators lets prey like small flies and leafhoppers survive and multiply more'),
                correct: true,
                feedback: q('Trong chuỗi thức ăn của quần xã vườn rau, nhện là vật ăn thịt giúp giữ số lượng con mồi ổn định.', 'In the garden food chain, spiders are predators that help keep prey populations in check.')
              },
              {
                text: q('Không còn nhện nên lá rau mọc chậm hẳn lại, khiến ruồi và rầy phải tụ lại đông hơn', 'Without spiders the vegetable leaves grow much slower, forcing flies and leafhoppers to crowd together'),
                feedback: q('Lá rau có mọc nhờ nhện không? Con nghĩ coi hằng ngày nhện ăn gì?', 'Do leaves grow because of spiders? What does a spider eat every day?')
              },
              {
                text: q('Dọn hết nhện làm đất vườn ấm lên đột ngột nên trứng ruồi và rầy nở nhanh gấp đôi', 'Removing spiders suddenly heats up the garden soil so fly and leafhopper eggs hatch twice as fast'),
                feedback: q('Đề nói thời tiết ra sao? Vậy đất có tự ấm lên được không?', 'What does the question say about the weather? So could the soil warm up by itself?')
              },
              {
                text: q('Ruồi nhỏ và rầy sợ tiếng bước chân của nhện nên trước đó chỉ trốn dưới đất không bay lên', 'Small flies and leafhoppers feared spider footsteps and hid underground before spiders were removed'),
                feedback: q('Nhện đi có nghe tiếng bước chân không? Nó làm gì khi gặp ruồi?', 'Can you hear a spider walk? What does it do when it meets a fly?')
              }
            ],
            explain: q('Nhện là vật ăn thịt trong chuỗi thức ăn vườn rau. Khi mất vật ăn thịt, con mồi là ruồi nhỏ và rầy ít bị ăn bớt nên còn sống nhiều hơn và tăng mạnh, làm lệch cân bằng tự nhiên.',
              'Spiders act as predators in the garden food chain. Removing them reduces predation on small flies and leafhoppers, so more prey survive and multiply.')
          },
          {
            id: 'b8js-p2',
            skill: 'b8-js-why',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Giả sử con thấy nhện nhảy hụt, rớt khỏi mép bàn mà treo lơ lửng rồi leo ngược lên. Bạn Khoa nói: "Nhện nhảy không giăng lưới, vậy nó không có tơ." Nhận xét nào đúng?',
              'Suppose a jumping spider misses a leap off a table edge, hangs midair and climbs back up. Khoa says: "No web means it has no silk." Which reply is right?'),
            figure: {
              svg: figP2(),
              alt: q('Con nhện nhảy treo lơ lửng bên dưới mép bàn nhờ một sợi tơ mảnh trắng viền xám.',
                'A jumping spider hanging below a table edge on a thin white-and-gray silk line.')
            },
            options: [
              {
                text: q('Bạn Khoa đúng, vì con nhện chỉ bám vô sợi tóc rơi sẵn ở mép bàn chứ tự nó không nhả tơ', 'Khoa is right, because the spider grabbed a stray hair on the desk edge rather than making silk'),
                feedback: q('Mép bàn nào cũng có sẵn sợi tóc cho nó bám sao? Con coi lại nó treo bằng gì?', 'Is there always a hair ready at every table edge? Look again: what is it hanging from?')
              },
              {
                text: q('Bạn Khoa đúng một nửa, vì nhện nhảy chỉ có tơ khi còn nhỏ còn lớn lên sẽ mất hết tơ', 'Khoa is half right, because jumping spiders only produce silk when young and lose it as adults'),
                feedback: q('Con nhện trong đề còn nhỏ hay đã lớn, và nó đang treo bằng gì?', 'Is the spider in the question young or grown, and what is it hanging from?')
              },
              {
                text: q('Bạn Khoa sai, vì nhện nhảy tự tạo gió bằng tám chân để bay lơ lửng rồi đáp lại lên bàn', 'Khoa is wrong, because jumping spiders flap their eight legs to hover midair and land back on the table'),
                feedback: q('Nhện có cánh không? Con coi hình: thứ gì nối nó với mép bàn?', 'Does a spider have wings? Look at the picture: what joins it to the table edge?')
              },
              {
                text: q('Bạn Khoa sai: nó có tơ, dán một sợi làm dây an toàn khi nhảy và dệt chỗ trú', 'Khoa is wrong: it makes silk, anchoring a safety line before leaping and weaving a silk shelter'),
                correct: true,
                feedback: q('Không giăng lưới bắt mồi không có nghĩa là không có tơ; sợi tơ giúp nhện leo lên lại nếu nhảy hụt.', 'Hunting without a web does not mean lacking silk; the dragline lets it climb back after a missed jump.')
              }
            ],
            explain: q('Nhện nhảy không giăng lưới để bẫy mồi, nhưng vẫn có tơ. Trước mỗi cú nhảy nó dán một sợi tơ xuống chỗ đứng như dây an toàn để hụt thì leo ngược lên, và còn dệt tơ làm chỗ trú.',
              'Though it hunts without a web, a jumping spider still makes silk: it anchors a safety dragline before leaping so it can climb back up, and weaves silk shelters.')
          },
          {
            id: 'b8js-p3',
            skill: 'b8-js-why',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Giả sử sáng sớm trời lạnh 16 °C, con nhện nhảy nằm yên trên vách; tới trưa nắng ấm rọi vô vách. Chuyện gì dễ xảy ra, vì sao?',
              'Suppose at cool 16 °C dawn a jumping spider sits still on the wall, then warm noon sunlight hits the wall. What is likely next and why?'),
            figure: {
              svg: figP3(),
              alt: q('Bên trái sáng sớm 16 °C nhện nằm yên, mũi tên sang bên phải trưa nắng vàng có nhện bắt đầu di chuyển.',
                'Left 16 °C dawn panel with still spider, arrow to right sunny noon panel with active spider.')
            },
            options: [
              {
                text: q('Con nhện càng nằm bất động hơn, vì ánh nắng trưa làm lớp lông xám của nó bị cứng đơ lại', 'The spider becomes even more motionless, because noon sunlight stiffens its gray body hairs'),
                feedback: q('Phơi nắng thì lông của con vật cứng lại hay ấm lên? Rồi chân nó cử động ra sao?', 'Does sunshine stiffen an animal or warm it? Then how do its legs move?')
              },
              {
                text: q('Nhện cử động nhanh hơn và đi săn, vì nhiệt độ cơ thể nó tăng theo trời ấm', 'The spider moves faster and starts hunting, because its body temperature rises with warmer air'),
                correct: true,
                feedback: q('Nhiệt độ cơ thể nhện thay đổi theo môi trường nên khi vách ấm lên, nó linh hoạt hơn và đi săn mồi.', 'A spider’s body temperature follows its surroundings, so warming up makes it nimble enough to hunt.')
              },
              {
                text: q('Con nhện vẫn giữ tốc độ y hệt lúc sáng 16 °C, vì nó tự giữ thân nhiệt ổn định như thú và chim', 'The spider keeps the exact same speed as at 16 °C, because it keeps constant body heat like birds'),
                feedback: q('Nhện có giữ thân nhiệt đều như chim, thú không? Con nhớ thằn lằn buổi sáng lạnh ra sao?', 'Does a spider keep a steady body heat like birds do? Think of a lizard on a cold morning?')
              },
              {
                text: q('Con nhện sẽ lập tức giăng một tấm lưới tròn thật rộng để đón nắng ấm buổi trưa trên vách', 'The spider immediately spins a wide round web across the wall to catch the warm noon sun'),
                feedback: q('Tên bài nói gì về chuyện giăng lưới của con nhện này?', 'What does the title of this lesson say about this spider and webs?')
              }
            ],
            explain: q('Nhiệt độ là nhân tố sinh thái ảnh hưởng mạnh tới hoạt động của nhện. Vì nhiệt độ cơ thể nhện thay đổi theo môi trường, sáng 16 °C nó chậm chạp nằm yên, tới trưa nắng ấm lên thì cử động nhanh và đi săn.',
              'Temperature is a key ecological factor for spiders. Since its body temperature tracks the environment, it stays still at 16 °C and becomes active to hunt once warmed by noon sun.')
          },
          {
            id: 'b8js-p4',
            skill: 'b8-js-act',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Giả sử một con nhện nhảy dài 8 mm, mỗi cú nhảy xa gấp 10 lần thân nó. Để đi qua mặt bàn rộng 40 cm bằng các cú nhảy nối liền nhau, cần mấy cú nhảy?',
              'Suppose a jumping spider is 8 mm long and each jump covers 10 times its body length. To cross a 40 cm wide desk in consecutive jumps, how many jumps does it need?'),
            figure: {
              svg: figP4(),
              alt: q('Bốn thẻ dữ kiện: thân 8 mm, nhảy gấp 10 lần thân, mặt bàn rộng 40 cm, nhảy nối liền nhau.',
                'Four data tiles: body 8 mm, jump 10 times body, desk 40 cm, end to end.')
            },
            unit: q('cú nhảy', 'jumps'),
            answer: 5,
            tolerance: 0,
            commonErrors: [
              {
                value: 50,
                feedback: q('Con đang coi mỗi cú nhảy dài bằng thân. Đề nói mỗi cú xa gấp mấy lần thân?', 'You treated each jump as one body length. How many body lengths does the question give?')
              },
              {
                value: 80,
                feedback: q('Số này là mi-li-mét hay là số cú nhảy? Còn bước nào nữa?', 'Is that number in millimeters or in jumps? What step is still missing?')
              },
              {
                value: 0.5,
                feedback: q('Bàn đo bằng đơn vị nào, thân nhện đo bằng đơn vị nào? Hai số đã cùng đơn vị chưa?', 'What unit is the desk in, and what unit is the spider in? Do they match yet?')
              }
            ],
            hint: q('Một cú nhảy dài bao nhiêu? Mặt bàn chứa được mấy cú như vậy khi đo cùng đơn vị?', 'How long is one jump? How many of those fit across the desk in the same unit?'),
            wrongFeedback: q('Chưa khớp. Con thử hỏi: hai độ dài đã cùng đơn vị chưa, và một cú nhảy dài bao nhiêu?', 'Not yet. Ask: are both lengths in the same unit, and how long is one jump?'),
            explain: q('Mỗi cú nhảy dài 8 × 10 = 80 mm. Đổi mặt bàn 40 cm = 400 mm. Số cú nhảy cần thiết là 400 : 80 = 5 cú nhảy.',
              'Each jump covers 8 × 10 = 80 mm. Converting 40 cm = 400 mm, the spider needs 400 / 80 = 5 jumps.')
          },
          {
            id: 'b8js-p5',
            skill: 'b8-js-act',
            type: 'order',
            kind: 'explain',
            prompt: q('Sắp năm chặng của một lần nhện nhảy săn ruồi theo đúng thứ tự từ lúc phát hiện mồi tới khi bắt được.',
              'Put these five stages of a jumping spider catching a fly in order from spotting prey to grabbing it.'),
            figure: {
              svg: figP5(),
              alt: q('Năm ô số trống từ 1 tới 5 nối bằng mũi tên để học sinh tự xếp thứ tự.',
                'Five empty numbered boxes from 1 to 5 linked by arrows for ordering.')
            },
            items: [
              { text: q('Xoay người cho hai mắt trước hướng thẳng về con ruồi', 'Turn its body so the two big front eyes face the fly') },
              { text: q('Rón rén bò lại gần con ruồi đang đậu', 'Creep slowly closer to the resting fly') },
              { text: q('Dán đầu sợi tơ xuống chỗ đang đứng', 'Anchor the tip of a silk line to its perch') },
              { text: q('Duỗi chân bật nhảy phóng về phía mồi', 'Extend its legs and leap toward the prey') },
              { text: q('Hai chân trước chụp lấy con ruồi', 'Grab the fly with its two front legs') }
            ],
            hint: q('Con thử đóng vai con nhện: làm xong việc này thì việc nào mới làm được?', 'Pretend you are the spider: once this is done, what can you do next?'),
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q('Nhện xoay người hướng hai mắt trước về con ruồi, rón rén bò lại gần, dán đầu sợi tơ xuống chỗ đứng, duỗi chân bật nhảy rồi dùng hai chân trước chụp lấy con ruồi.',
              'It faces the fly with its front eyes, creeps closer, anchors its silk line, leaps forward, and grabs the fly with its front legs.')
          },
          {
            id: 'b8js-p6',
            skill: 'b8-js-act',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử bảng bốn góc nhà: sáng 1 tới 9 giờ, ruồi 2 tới 15 con mỗi giờ. Góc dễ gặp nhện cần sáng ít nhất 5 giờ và từ 8 con ruồi mỗi giờ. Chọn góc nào?',
              'Suppose the table lists four spots: 1 to 9 h light/day and 2 to 15 flies/h. A good hunting spot needs at least 5 h light and at least 8 flies/h. Which spot fits?'),
            figure: {
              svg: figP6(),
              alt: q('Bảng bốn góc nhà A, B, C, D với hai cột Sáng (giờ) và Ruồi mỗi giờ.',
                'Table of four house spots A, B, C and D with light hours and flies per hour.')
            },
            options: [
              {
                text: q('Góc A, vì có 9 giờ sáng mỗi ngày là nhiều ánh sáng nhất cả bốn góc', 'Spot A, because 9 h of light per day is the brightest of all four spots'),
                feedback: q('Góc A có mấy con ruồi mỗi giờ? Đủ mức cần chưa?', 'How many flies per hour does spot A have? Is that enough?')
              },
              {
                text: q('Góc B, vì có 15 con ruồi mỗi giờ là đông mồi nhất trong bảng', 'Spot B, because 15 flies/h gives the most prey in the whole table'),
                feedback: q('Góc B sáng mấy giờ? Tới mức ít nhất chưa?', 'How many hours of light does spot B have? Does it reach the minimum?')
              },
              {
                text: q('Góc C, vì có 7 giờ sáng (từ 5 giờ) và 10 con ruồi/giờ (từ 8 con)', 'Spot C, because 7 h of light meets 5 h and 10 flies/h meets 8 flies/h'),
                correct: true,
                feedback: q('Góc C đạt đồng thời cả hai điều kiện: đủ ánh sáng để nhìn mồi và đủ nhiều ruồi qua lại.', 'Spot C meets both conditions at once: enough light to hunt and enough flies passing by.')
              },
              {
                text: q('Góc D, vì 2 giờ sáng và 3 con ruồi mỗi giờ đều ở mức vừa phải', 'Spot D, because 2 h of light and 3 flies/h are both moderate numbers'),
                feedback: q('Con so từng số của góc D với hai điều kiện: số nào đạt?', 'Compare each number of spot D with the two needs: which one passes?')
              }
            ],
            explain: q('Chỉ góc A (9 giờ) và C (7 giờ) có ít nhất 5 giờ sáng, nhưng góc A chỉ có 2 con ruồi mỗi giờ. Vậy chỉ góc C (7 giờ sáng, 10 con ruồi mỗi giờ) đạt cả hai điều kiện.',
              'Only Spot A (9 h) and Spot C (7 h) have at least 5 h of light, and Spot A has only 2 flies/h. Only Spot C (7 h, 10 flies/h) meets both criteria.')
          }
        ]
      },
      apply: {
        title: q('Áp dụng ở vườn nhà và quan sát', 'Apply it in the garden and field'),
        intro: q('Ba tình huống giả sử dưới đây giúp con kiểm chứng vai trò của nhện nhảy trên cây, đo tầm nhìn đáng tin và ứng xử hợp lí trong nhà.',
          'These three supposed cases ask you to test spiders on garden plants, measure sight range fairly and respond sensibly at home.'),
        questions: [
          {
            id: 'b8js-a1',
            skill: 'b8-js-why',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử hai cây ớt cùng tuổi, nắng, nước: cây trái đầy rầy, cây phải ít rầy và có 5 con nhện nhảy. Con nghi điều gì và kiểm thế nào?',
              'Suppose two equal chili plants get the same sun and water: the left has many leafhoppers, the right has few plus 5 jumping spiders. What to suspect and test?'),
            figure: {
              svg: figA1(),
              alt: q('Cây ớt trái có nhiều chấm cam rầy, cây ớt phải ít rầy và có 5 con nhện nhảy.',
                'Left chili plant covered in orange pests beside right plant with 5 jumping spiders and few pests.')
            },
            options: [
              {
                text: q('Nghi nhện ăn rầy; trùm lưới hai cây ớt cùng rầy, chỉ một cây có nhện, 1 tuần sau đếm lại, nhiều cặp', 'Suspect spiders eat pests; net two equal plants with pests, add spiders to one, recount in 1 week'),
                correct: true,
                feedback: q('Trùm lưới giữ kín côn trùng, ghép cặp cây giống nhau cùng số rầy và chỉ thêm nhện một bên giúp kiểm chứng rõ ràng.', 'Netting matched plants with equal starting pests and adding spiders to only one side across pairs tests this cleanly.')
              },
              {
                text: q('Nghi cây phải có lá đắng hơn; chỉ cần ngắt lá cây phải đặt cạnh cây trái là rầy tự bỏ đi hết', 'Suspect the right plant has bitter leaves; just lay leaves from the right plant beside the left to drive pests off'),
                feedback: q('Hai cây khác nhau ở thứ gì con thấy tận mắt? Cách này có thử tới thứ đó không?', 'What difference between the plants can you see? Does this plan test that difference?')
              },
              {
                text: q('Nghi nước tưới cây trái bị bẩn; đổi sang tưới gấp đôi nước cho cây trái rồi xem rầy có hết không', 'Suspect the left plant’s water is dirty; double the water on the left plant and see if pests vanish'),
                feedback: q('Đề nói hai cây được tưới ra sao? Vậy nước có gây ra khác nhau không?', 'How does the question say both plants were watered? So could water cause the difference?')
              },
              {
                text: q('Nghi nhện nhảy đẻ ra rầy; bắt sạch 5 con nhện ở cây phải đem thả ra đường rồi không cần đếm lại rầy', 'Suspect jumping spiders hatch leafhoppers; remove all 5 spiders from the right plant without recounting pests'),
                feedback: q('Cây có nhện nhiều rầy hay ít rầy? Không đếm lại thì biết gì?', 'Does the plant with spiders have more pests or fewer? What do you learn without counting again?')
              }
            ],
            explain: q('Cây có 5 con nhện nhảy ít rầy hơn gợi ý nhện ăn bớt rầy. Để kiểm chứng, trùm lưới mịn hai cây ớt giống nhau có cùng số rầy, chỉ thả nhện vào một cây, 1 tuần sau đếm lại rầy và lặp trên nhiều cặp cây.',
              'Fewer leafhoppers alongside 5 spiders suggests predation. Test by netting matched plants with equal pests, adding spiders to one side, recounting after 1 week, and repeating across pairs.')
          },
          {
            id: 'b8js-a2',
            skill: 'b8-js-act',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử nhóm con muốn biết nhện nhảy thấy chấm đen từ xa bao nhiêu. Cách đo nào đáng tin nhất?',
              'Suppose your group wants to find how far away a jumping spider spots a black dot. Which measurement plan is most reliable?'),
            figure: {
              svg: figA2(),
              alt: q('Thước chia mốc 10, 20, 30, 40 cm đặt trước con nhện nhảy với chấm đen trên que.',
                'Ruler marked at 10, 20, 30 and 40 cm in front of a jumping spider with a black dot.')
            },
            options: [
              {
                text: q('Đặt chấm đen ở 40 cm rồi vừa tiến nhanh vừa lắc mạnh tay dần vào sát mặt nhện một lần duy nhất', 'Start at 40 cm and rush the dot quickly toward the spider while shaking hard once'),
                feedback: q('Nếu nhện giật mình vì tay con thì số đo nói lên điều gì? Một lần đã đủ chưa?', 'If your hand startles the spider, what does the number tell you? Is one try enough?')
              },
              {
                text: q('Đổi chấm to ở 40 cm, chấm vừa ở 20 cm và chấm nhỏ xíu ở 10 cm để dễ nhìn thấy chấm ở xa', 'Use a huge dot at 40 cm, medium at 20 cm and tiny at 10 cm so the far dot is easier to see'),
                feedback: q('Khoảng cách đổi, cỡ chấm cũng đổi; vậy nhện quay lại là do thứ nào?', 'Distance changes and dot size changes too; so which one made the spider turn?')
              },
              {
                text: q('Thử cùng một chấm đen ở 10 cm, rồi 20 cm trên đúng một con nhện duy nhất cho nhanh gọn', 'Test one black dot at 10 cm and 20 cm on a single spider just once to finish quickly'),
                feedback: q('Lỡ nhện thấy được xa hơn 20 cm thì sao biết? Một con có nói thay cho cả loài không?', 'What if it can see beyond 20 cm? Can one spider speak for the whole kind?')
              },
              {
                text: q('Cùng một chấm lay ở 10, 20, 30, 40 cm theo thứ tự bốc thăm, ghi nhện quay, thử nhiều con', 'Same swaying dot at 10, 20, 30, 40 cm in random order, log turns across several spiders'),
                correct: true,
                feedback: q('Giữ cùng chấm và cách lay, đổi thứ tự khoảng cách ngẫu nhiên và lặp trên nhiều con giúp kết quả khách quan.', 'Keeping the dot and sway identical, randomizing distances and repeating across spiders makes the test reliable.')
              }
            ],
            explain: q('Để đo đáng tin, phải dùng cùng một chấm đen lay như nhau, đặt lần lượt ở 10, 20, 30, 40 cm theo thứ tự bốc thăm để tránh nhện quen nếp, ghi lại nó có quay mặt không, thử nhiều con và mỗi mốc nhiều lần.',
              'Use the exact same swaying dot at 10, 20, 30 and 40 cm in randomized order so the spider does not get used to a pattern, log turns, and repeat across several spiders.')
          },
          {
            id: 'b8js-a3',
            skill: 'b8-js-act',
            type: 'open',
            kind: 'explain',
            prompt: q('Em nhỏ nhìn thấy nhện nhảy trên vách rồi nói: "Nhện nào cũng độc, lấy dép đập hết cho rồi!" Con sẽ trả lời em thế nào?',
              'Your younger sibling spots a jumping spider on the wall and says: "All spiders are venomous, smash them all with a slipper!" What would you say?'),
            figure: {
              svg: figA3(),
              alt: q('Hình vẽ trung tính con nhện nhảy trên vách cạnh một con ruồi nhỏ hỏi có nên đập hết nhện không.',
                'Neutral drawing of a jumping spider on a wall beside a small fly asking whether to swat all spiders.')
            },
            points: [
              q('Không cần đập: nhện nhảy bé xíu, ăn ruồi muỗi trong nhà và rất ít khi cắn người', 'No need to swat: jumping spiders are tiny, eat house flies and rarely bite'),
              q('Cứ để nó yên, hoặc nhờ người lớn úp li, luồn giấy đem ra ngoài sân', 'Leave it alone, or ask an adult to cup it with paper and release it outside'),
              q('Gặp con nhện lạ thì đừng đụng tay trần, gọi người lớn xử lí', 'Never touch unfamiliar spiders bare-handed; call an adult')
            ],
            model: q('Đừng đập em ơi, nhện nhảy bé xíu, giúp ăn bớt ruồi muỗi trong nhà và rất ít khi cắn người. Mình cứ để nó yên, hoặc nhờ người lớn úp li rồi luồn tờ giấy đem nó ra ngoài sân. Còn gặp con nhện lạ thì tuyệt không đụng tay trần mà gọi người lớn nhé.',
              'Do not swat it! Jumping spiders are tiny, eat flies and mosquitoes indoors, and rarely bite people. Leave it alone or ask an adult to trap it under a cup with paper and take it outside. If you see an unfamiliar spider, never touch it—call an adult.'),
            explain: q('Nhện nhảy có ích vì ăn ruồi muỗi và rất ít khi cắn người. Nên để yên hoặc nhờ người lớn úp li, luồn giấy thả ra ngoài; với nhện lạ thì không đụng tay mà gọi người lớn.',
              'Jumping spiders help by eating flies and mosquitoes and rarely bite. Leave them alone or ask an adult to cup-and-release them outside; never touch unfamiliar spiders.')
          }
        ],
        mission: q('Thử ở nhà: đứng cách một con nhện nhảy trên vách chừng một gang tay, chầm chậm đưa đầu cây bút chì qua trái rồi qua phải, không chạm nó; coi nó xoay mặt mấy lần trong 5 lần đưa; không có nhện thì coi video; viết 2 câu nối điều đó với hai con mắt trước.',
          'Home check: stand about one handspan from a jumping spider on a wall, slowly move a pencil tip left then right without touching it; count how many times it turns its face in 5 tries; if none is around, watch the video; write 2 sentences linking this to its two front eyes.')
      },
      review: {
        title: q('Thẻ nhớ nhanh', 'Quick flashcards'),
        cards: [
          {
            id: 'b8js-r1',
            front: q('Nhện nhảy có mấy mắt và hai mắt trước to dùng làm gì?', 'How many eyes does a jumping spider have, and what do the two big front eyes do?'),
            back: q('Nó có tám mắt; hai mắt trước to nhìn rõ chi tiết và canh chuẩn khoảng cách tới con mồi.', 'It has eight eyes; the two big front eyes see fine detail and judge distance to prey.')
          },
          {
            id: 'b8js-r2',
            front: q('Nhện nhảy lớn thường dài bao nhiêu và thấy con mồi từ xa tới khoảng nào?', 'How long is an adult jumping spider, and how far can it spot prey?'),
            back: q('Con lớn thường chỉ dài 3–12 mm nhưng nhìn ra con mồi từ xa tới khoảng 30 cm.', 'Adults are only 3–12 mm long yet can spot prey up to about 30 cm away.')
          },
          {
            id: 'b8js-r3',
            front: q('Nhện có phải là côn trùng không? Dựa vào dấu hiệu nào?', 'Is a spider an insect? What feature tells them apart?'),
            back: q('Không: nhện có tám chân và không có râu, còn côn trùng có sáu chân và một đôi râu.', 'No: spiders have eight legs and no antennae, while insects have six legs and antennae.')
          },
          {
            id: 'b8js-r4',
            front: q('Nhện nhảy không giăng lưới, vậy nó có dùng tơ không?', 'Jumping spiders do not spin webs—do they still use silk?'),
            back: q('Có: nó dán một sợi tơ xuống chỗ đứng trước khi nhảy như dây an toàn và dệt tơ làm chỗ trú.', 'Yes: they anchor a silk safety dragline before leaping and weave silk shelters.')
          },
          {
            id: 'b8js-r5',
            front: q('Cần nhớ quy tắc an toàn nào khi gặp nhện quanh nhà?', 'What safety rule applies when spotting spiders around the house?'),
            back: q('Không bắt bằng tay trần, không thò tay vô kẹt tối hay đống củi; bị cắn thì báo người lớn ngay.', 'Never grab bare-handed or reach into dark crevices or woodpiles; tell an adult immediately if bitten.')
          }
        ]
      },
      summary: {
        title: q('Ghi nhớ gọn', 'Key takeaways'),
        figure: {
          svg: figSummary(),
          alt: q('Con nhện nhảy phóng theo nét cong đứt cam về phía con ruồi nhỏ trên vách.',
            'A jumping spider leaping along an orange dashed arc toward a small fly on the wall.')
        },
        keyPoints: [
          {
            svg: figKey(1),
            alt: q('Mặt trước con nhện nhảy với hai mắt trước tròn đen to.', 'Front view of a jumping spider with two big black front eyes.'),
            text: q('Có tám mắt; hai mắt trước to nhìn rõ và canh khoảng cách.', 'Eight eyes, with two large front eyes for sharp sight and distance.')
          },
          {
            svg: figKey(2),
            alt: q('Con nhện phóng theo nét cong đứt cam tới con ruồi.', 'Spider leaping along an orange dashed arc toward a fly.'),
            text: q('Nó đi tìm, rình rồi bật nhảy vồ mồi mà không cần giăng lưới.', 'It actively searches, stalks and leaps on prey without spinning a web.')
          },
          {
            svg: figKey(3),
            alt: q('Nhện nhảy bên cạnh con ruồi nhỏ trong nhà.', 'A jumping spider next to a small house fly.'),
            text: q('Nhện nhảy ăn ruồi muỗi, có ích trong nhà; không bắt tay trần.', 'Jumping spiders eat pests indoors; never grab spiders bare-handed.')
          }
        ],
        links: [
          {
            lesson: 'b8-ecological-factors',
            note: q('Ôn lại môi trường sống và các nhân tố sinh thái ở lớp 8.', 'Review habitats and ecological factors in Grade 8.')
          },
          {
            lesson: 'b8-ecosystem',
            note: q('Ôn lại chuỗi thức ăn và cân bằng tự nhiên trong hệ sinh thái.', 'Review food chains and natural balance in ecosystems.')
          }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
