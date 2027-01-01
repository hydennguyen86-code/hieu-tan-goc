/* Lesson p8-chicken-drinker — Bình nước gà úp ngược: sao không tràn? (Grade 8 Physics extension)
 *
 * Verified sources (read 2026-12-31):
 * - Millersville University, https://www.millersville.edu/mathphysics/experiment-of-the-month/083/ [trích]:
 *   when water level in the dish drops, air bubbles enter the jug and water flows out; flow stops when the hole is covered and pressure on both sides of the hole balances.
 * - AkoVet, https://akovet.org/for-animal-owners/backyard-poultry-home/poultry-preventive-care/poultry-nutrition-home/poultry-nutrition-water/ [trích]:
 *   a laying hen drinks about 0.5 L of water per day, and more than 1 L in hot weather.
 * - Duy Huynh, https://www.youtube.com/watch?v=9y0BDFgO-18 [đọc lời thoại, tiếng Việt]:
 *   building a self-filling chicken drinker from a 5 L bottle and an old pan; the hole sits below the pan rim (made by an adult).
 * - George Mehler, https://www.youtube.com/watch?v=SvnuqkUj1Lo [đọc lời thoại, tiếng Anh]:
 *   a capped bottle with a pinhole does not leak until the cap is opened (placed at the end of the lesson).
 *
 * Note: All yard scenarios, flock sizes, jug tables, and daily figures are explicitly marked as supposed ("giả sử"), except the cited real numbers.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|lít|con|cm|m|phút|ngày|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|L|hens?|cm|m|min|days?|sentences?|times?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', DARK_PAN = '#475569',
    WATER = '#93c5fd', WATER_STROKE = '#2563eb', AMBER = '#d97706', WARM_BG = '#fff7ed',
    CHICK = '#c27803', CHICK_DARK = '#92400e', GREEN = '#15803d', SOFT_BG = '#f8fafc', WHITE = '#ffffff';

  var D = {
    rect: function (x, y, w, h, fill, stroke, sw, r) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
        (r ? ' rx="' + r + '"' : '') + ' fill="' + fill + '"' +
        (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
    },
    dot: function (cx, cy, r, fill, stroke, sw) {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
        (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + '/>';
    },
    path: function (d, stroke, sw, extra) {
      return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
    },
    drinker: function (cx, panY, opts) {
      opts = opts || {};
      var jugW = opts.jugW || 56, jugH = opts.jugH || 78;
      var fillFrac = opts.fillFrac != null ? opts.fillFrac : 0.72;
      var panW = opts.panW || 110, panH = 20;
      var waterPanH = opts.panEmpty ? 0 : (opts.panHigh ? 17 : 12);
      var jugFill = opts.jugFill || WHITE, jugStroke = opts.jugStroke || SLATE;
      var x0 = cx - jugW / 2, yTop = panY - jugH + 8;
      var waterH = Math.round((jugH - 12) * fillFrac), waterY = panY + 4 - waterH;
      var s = '';
      if (opts.tilt) s += '<g transform="rotate(' + opts.tilt + ' ' + cx + ' ' + panY + ')">';
      s += D.rect(x0, yTop, jugW, jugH - 10, jugFill, jugStroke, 2, 8);
      if (waterH > 2) s += D.rect(x0 + 2, waterY, jugW - 4, waterH - 2, WATER, 'none', 0, 3);
      s += D.rect(cx - 12, panY - 6, 24, 16, waterH > 2 ? WATER : jugFill, jugStroke, 1.8, 3);
      var holeY = opts.holeY != null ? opts.holeY : (panY + 4);
      s += D.dot(cx + 12, holeY, 3.5, INK, WHITE, 1);
      if (opts.bubbles) {
        s += D.dot(cx + 4, panY - 16, 4.5, WHITE, SLATE, 1.4) +
          D.dot(cx - 3, panY - 32, 5.5, WHITE, SLATE, 1.4) +
          D.dot(cx + 2, panY - 50, 4, WHITE, SLATE, 1.4);
      }
      s += D.rect(cx - panW / 2, panY, panW, panH, DARK_PAN, INK, 1.6, 5);
      if (waterPanH > 0) s += D.rect(cx - panW / 2 + 4, panY + panH - waterPanH - 2, panW - 8, waterPanH, WATER, WATER_STROKE, 1.2, 3);
      if (opts.algae) s += D.rect(cx - panW / 2 + 4, panY + 3, panW - 8, 5, '#4ade80', GREEN, 1, 2);
      if (opts.airArrows) {
        s += KL.svg.arrow(cx - panW / 2 + 16, panY - 26, cx - panW / 2 + 16, panY - 2, AMBER, 2.8) +
          KL.svg.arrow(cx + panW / 2 - 16, panY - 26, cx + panW / 2 - 16, panY - 2, AMBER, 2.8);
      }
      if (opts.tilt) s += '</g>';
      return s;
    },
    hen: function (cx, cy, scale, tiltHead) {
      var sc = scale || 1;
      return '<g transform="translate(' + cx + ',' + cy + ') scale(' + sc + ')">' +
        '<ellipse cx="0" cy="0" rx="14" ry="10" fill="' + CHICK + '" stroke="' + CHICK_DARK + '" stroke-width="1.4"/>' +
        '<circle cx="12" cy="' + (tiltHead ? '-12' : '-7') + '" r="6" fill="' + CHICK + '" stroke="' + CHICK_DARK + '" stroke-width="1.4"/>' +
        '<polygon points="' + (tiltHead ? '17,-15 23,-17 17,-11' : '17,-8 23,-6 17,-4') + '" fill="#f59e0b" stroke="' + CHICK_DARK + '" stroke-width="1"/>' +
        '<path d="M-4,10 L-6,17 M4,10 L6,17" stroke="' + CHICK_DARK + '" stroke-width="1.6"/>' +
        '</g>';
    }
  };

  function wrapSvg(w, h, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" class="kl-svg">' + body + '</svg>';
  }

  /* ---------- Figures (Rule 91: size >= 22, margin >= 6, clean geometry) ---------- */
  function figHook() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.drinker(162, 130, { fillFrac: 0.78 }) +
      D.hen(264, 130, 1.15) + D.hen(324, 132, 1.05) +
      KL.svg.t(200, 188, 'Sao nước không tràn ra máng?', 'Why does water not overflow?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figChain1() {
    var b = D.rect(0, 0, 240, 144, SOFT_BG, '#cbd5e1', 1.4, 12) +
      D.drinker(120, 108, { fillFrac: 0.72, airArrows: true });
    return wrapSvg(240, 144, b);
  }

  function figChain2() {
    var b = D.rect(0, 0, 240, 144, SOFT_BG, '#cbd5e1', 1.4, 12) +
      D.drinker(120, 118, { jugH: 56, fillFrac: 0.68, airArrows: true }) +
      KL.svg.t(120, 24, 'Khí ép yếu', 'Weaker air', { size: 22, weight: 700, fill: WATER_STROKE });
    return wrapSvg(240, 144, b);
  }

  function figChain3() {
    var b = D.rect(0, 0, 240, 144, SOFT_BG, '#cbd5e1', 1.4, 12) +
      D.drinker(120, 108, { fillFrac: 0.6, bubbles: true });
    return wrapSvg(240, 144, b);
  }

  function figRealNum() {
    var b = D.rect(0, 0, 400, 208, SOFT_BG, '#cbd5e1', 1.5, 14) +
      KL.svg.t(200, 30, 'Hai thông tin thật', 'Two real facts', { size: 22, weight: 800, fill: INK }) +
      D.rect(10, 62, 380, 58, WARM_BG, AMBER, 2, 10) +
      KL.svg.t(200, 86, '1 gà mái: ~0,5 lít/ngày', '1 hen: ~0.5 L/day', { size: 22, weight: 700, fill: AMBER }) +
      D.rect(10, 132, 380, 58, '#eff6ff', WATER_STROKE, 2, 10) +
      KL.svg.t(200, 154, 'Nóng: có thể > 1 lít/ngày', 'Hot day: > 1 L/day', { size: 22, weight: 700, fill: WATER_STROKE });
    return wrapSvg(400, 208, b);
  }

  function figC1() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.drinker(200, 132, { fillFrac: 0.68, panHigh: true }) +
      /* Pinhole at the top (upturned bottom) */
      D.dot(200, 62, 5, '#dc2626', WHITE, 1.5) +
      KL.svg.t(316, 70, 'Lỗ kim', 'Pinhole', { size: 22, weight: 700, fill: '#dc2626' }) +
      KL.svg.t(200, 188, 'Thủng trên đáy, sao tràn?', 'Top pinhole: why overflow?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figC2() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.drinker(84, 132, { jugW: 44, jugH: 70, panW: 86, fillFrac: 0.72, holeY: 138 }) +
      D.drinker(200, 132, { jugW: 44, jugH: 70, panW: 86, fillFrac: 0.72, holeY: 134 }) +
      D.drinker(316, 132, { jugW: 44, jugH: 70, panW: 86, fillFrac: 0.72, holeY: 130 }) +
      KL.svg.t(84, 46, '2 cm', '2 cm', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(200, 46, '3 cm', '3 cm', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(316, 46, '4 cm', '4 cm', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(200, 188, 'Thử độ cao lỗ cách nào?', 'How to test hole height?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP1() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      /* Cup of water on left */
      D.rect(68, 84, 86, 66, WHITE, SLATE, 2, 6) +
      D.rect(72, 108, 78, 38, WATER, WATER_STROKE, 1.2, 3) +
      /* Straw lifted with finger capping top */
      D.rect(246, 52, 18, 92, WHITE, SLATE, 2, 3) +
      D.rect(248, 88, 14, 54, WATER, 'none', 0, 2) +
      D.dot(255, 48, 10, '#fed7aa', '#9a3412', 1.6) +
      KL.svg.t(200, 188, 'Sao giống bình nước gà?', 'Why like the chicken jug?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP2() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.drinker(114, 136, { jugW: 44, jugH: 58, panW: 96, fillFrac: 0.78 }) +
      D.drinker(280, 136, { jugW: 68, jugH: 72, panW: 112, fillFrac: 0.78 }) +
      KL.svg.t(114, 28, '18 lít', '18 L', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(280, 28, '40 lít', '40 L', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(200, 188, 'Bình lớn làm tràn máng?', 'Bigger jug overflows pan?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP3() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.drinker(168, 132, { fillFrac: 0.5 }) +
      D.dot(304, 72, 26, '#fde68a', AMBER, 2) +
      KL.svg.t(304, 128, 'Nắng gắt', 'Hot sun', { size: 22, weight: 700, fill: AMBER }) +
      KL.svg.t(200, 188, 'Phơi nắng, máng đổi sao?', 'In hot sun: pan level?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP4() {
    var b = D.rect(0, 0, 400, 228, SOFT_BG, '#cbd5e1', 1.5, 14) +
      '<g class="p4-tile">' + D.rect(10, 16, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(102, 46, '12 con gà', '12 hens', { size: 22, weight: 700, fill: INK }) + '</g>' +
      '<g class="p4-tile">' + D.rect(206, 16, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(298, 46, '0,5 lít/ngày', '0.5 L/day', { size: 22, weight: 700, fill: INK }) + '</g>' +
      '<g class="p4-tile">' + D.rect(10, 98, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(102, 128, 'Bình 18 lít', '18 L jug', { size: 22, weight: 700, fill: INK }) + '</g>' +
      '<g class="p4-tile">' + D.rect(206, 98, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(298, 128, 'Không rớt', 'No spills', { size: 22, weight: 700, fill: INK }) + '</g>' +
      KL.svg.t(200, 198, 'Bình dùng được mấy ngày?', 'How many days will it last?', { size: 22, weight: 700, fill: WATER_STROKE });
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
      ['A', 20, 12],
      ['B', 4, 2],
      ['C', 18, 4],
      ['D', 6, 10]
    ];
    var b = D.rect(0, 0, 400, 304, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.rect(14, 10, 372, 62, '#e2e8f0', SLATE, 1.4, 8) +
      KL.svg.t(58, 34, 'Kiểu', 'Type', { size: 22, weight: 800, fill: INK }) +
      KL.svg.t(178, 34, 'Lít', 'Liters', { size: 22, weight: 800, fill: INK }) +
      KL.svg.t(318, 34, 'Phút rửa', 'Scrub min', { size: 22, weight: 800, fill: INK });
    rows.forEach(function (r, i) {
      var y = 78 + i * 44;
      b += '<rect class="trow" data-jug="' + r[0] + '" data-vol="' + r[1] + '" data-min="' + r[2] +
        '" x="14" y="' + y + '" width="372" height="38" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>' +
        KL.svg.t(58, y + 26, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
        KL.svg.t(178, y + 26, String(r[1]), String(r[1]), { size: 22, weight: 700, fill: INK }) +
        KL.svg.t(318, y + 26, String(r[2]), String(r[2]), { size: 22, weight: 700, fill: INK });
    });
    b += KL.svg.t(200, 274, 'Chọn kiểu bình nào?', 'Which jug fits best?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 304, b);
  }

  function figA1() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.drinker(114, 136, { jugH: 64, fillFrac: 0.9, panEmpty: true }) +
      D.drinker(286, 136, { jugH: 64, fillFrac: 0.62, panEmpty: false }) +
      KL.svg.t(114, 28, 'Máng cạn', 'Dry pan', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(286, 28, 'Còn nước', 'Has water', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(200, 188, 'Bình trái đầy, sao cạn?', 'Left jug full: why dry?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figA2() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.drinker(114, 136, { jugH: 64, fillFrac: 0.72 }) +
      D.dot(126, 140, 5.5, INK, WHITE, 1) +
      D.drinker(286, 136, { jugH: 64, fillFrac: 0.72 }) +
      D.dot(298, 140, 2.5, INK, WHITE, 1) +
      KL.svg.t(114, 28, 'Lỗ to', 'Wide hole', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(286, 28, 'Lỗ nhỏ', 'Tiny hole', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(200, 188, 'So tốc độ châm ra sao?', 'How to compare refill rate?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figA3() {
    /* Strictly neutral colors (no green, blue, purple, orange, brown answer cues) */
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.rect(170, 56, 60, 74, WHITE, SLATE, 2, 8) +
      D.rect(188, 124, 24, 14, '#e2e8f0', SLATE, 1.6, 3) +
      D.rect(144, 132, 112, 20, DARK_PAN, INK, 1.6, 5) +
      D.rect(150, 138, 100, 10, '#cbd5e1', SLATE, 1.2, 2) +
      KL.svg.t(200, 188, 'Uống nước máng gà được?', 'Drink from the hen pan?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figSummary() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.drinker(200, 130, { fillFrac: 0.72, airArrows: true }) +
      KL.svg.t(200, 188, 'Áp suất khí đỡ cột nước', 'Air pressure holds water', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figKey(kind) {
    var b = D.rect(0, 0, 96, 72, SOFT_BG, '#cbd5e1', 1.4, 10);
    if (kind === 1) {
      b += D.rect(34, 14, 28, 34, WHITE, SLATE, 1.6, 4) +
        D.rect(36, 26, 24, 20, WATER, 'none', 0, 2) +
        D.rect(20, 46, 56, 12, DARK_PAN, INK, 1.4, 3) +
        KL.svg.arrow(26, 24, 26, 42, AMBER, 2.2) +
        KL.svg.arrow(70, 24, 70, 42, AMBER, 2.2);
    } else if (kind === 2) {
      b += D.rect(34, 14, 28, 34, WHITE, SLATE, 1.6, 4) +
        D.rect(36, 26, 24, 20, WATER, 'none', 0, 2) +
        D.dot(48, 32, 3.5, WHITE, SLATE, 1.2) +
        D.dot(45, 22, 3, WHITE, SLATE, 1.2) +
        D.rect(20, 46, 56, 12, DARK_PAN, INK, 1.4, 3);
    } else {
      b += D.hen(48, 38, 1.15);
    }
    return wrapSvg(96, 72, b);
  }

  var lesson = {
    id: 'p8-chicken-drinker',
    version: 1,
    subject: 'physics',
    grade: 8,
    minutes: 30,
    title: q('Bình nước gà úp ngược: sao không tràn?', 'Upturned chicken drinker: why no overflow?'),
    summary: q('Bài mở rộng vật lí lớp 8 khám phá vì sao bình nước gà úp ngược tự châm mà không tràn.',
      'Grade 8 physics extension exploring why an upturned chicken drinker refills itself without overflowing.'),
    terms: [
      q('áp suất', 'pressure'),
      q('áp suất khí quyển', 'atmospheric pressure'),
      q('áp suất chất lỏng', 'fluid pressure'),
      q('cột nước', 'water column')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Duy Huynh', verified: '2026-12-31',
        title: q('Làm bình nước tự châm cho gà', 'Making a self-filling chicken drinker (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=9y0BDFgO-18'
      },
      {
        kind: 'video', lang: 'en', source: 'George Mehler', verified: '2026-12-31',
        title: q('Chai thủng lỗ mà nước không chảy (tiếng Anh)', 'Air pressure and a bottle with a hole'),
        url: 'https://www.youtube.com/watch?v=SvnuqkUj1Lo'
      }
    ],
    steps: {
      hook: {
        title: q('Cả bình nước nằm trên cao mà không tràn', 'A full jug overhead that will not overflow'),
        scenario: q('Chú Tư khoét một lỗ nhỏ gần miệng cái bình nhựa 18 lít, đổ đầy nước, đậy nắp rồi úp ngược lên cái máng nông. Nước chảy ra ục ục, dâng lên ngập lỗ thì đứng lại. Gà xúm vô uống, máng vơi xuống, bình lại ục một cái rồi châm thêm. Cả bình nước nằm trên cao, sao nó không đổ ào xuống hết?',
          'Uncle Tu cuts a small hole near the mouth of an 18 L plastic jug, fills it, caps it, and turns it upside down into a shallow pan. Water glugs out until it covers the hole, then stops. When hens drink, it glugs once and refills. Why does all that water not flood out?'),
        figure: {
          svg: figHook(),
          alt: q('Bình nước trong suốt úp ngược trên máng xám nông có hai con gà đứng uống nước bên cạnh.',
            'An upturned clear water jug sitting in a shallow gray pan with two hens drinking beside it.')
        },
        prompt: q('Theo con, điều gì đang đỡ cột nước trong bình để nó không chảy ào ra khỏi máng?',
          'What do you think holds up the water column inside the jug so it does not overflow?'),
        options: [
          { text: q('Thành bình nhựa có lực dính kéo giữ toàn bộ lượng nước lại ở trên cao', 'The plastic walls stick to the water and glue the whole load up high') },
          { text: q('Áp suất không khí bên ngoài ép xuống mặt nước trong máng, đỡ cột nước', 'Outside air pressure presses down on the pan water, holding the column up') },
          { text: q('Nước trong máng tạo ra một nắp nhựa mềm tự bịt chặt lỗ ở miệng bình', 'Water in the pan turns into a soft plug that seals the mouth hole shut') }
        ],
        answer: 1,
        reveal: q('Không khí quanh ta có áp suất, luôn ép lên mặt nước trong máng. Khi lỗ ngập dưới nước, không khí không chui vô bình được nên phần chênh áp suất ấy đủ đỡ cột nước. Cùng vào phòng thử kiểm tra nhé.',
          'Surrounding air presses down on the pan water. Once the hole is submerged, outside air cannot get in, and the pressure difference supports the water column. Let us test this in the lab.')
      },
      explore: {
        title: q('Phòng thử: bình nước gà trong sân', 'Lab: the chicken drinker in the yard'),
        intro: q('Trò đầu dùng sân mẫu giả sử (10 con gà, trời 28 °C, bình 18 lít kín, một ngày vơi 5 lít); con đoán mỗi thay đổi làm bình vơi nhiều hay ít hơn. Trò sau đọc sáu dấu hiệu quanh bình nước.',
          'The first game uses a supposed yard (10 hens, 28 °C, sealed 18 L jug, 5 L/day drop); predict how each change affects daily drop. The second reads six clues around the drinker.'),
        widget: 'p8-chicken-drinker/lab',
        tasks: [
          {
            id: 'p8mg-t1', auto: true,
            text: q('Trò "Một ngày bình vơi nhiều hơn hay ít hơn?": đoán đúng ngay lần đầu ở 4 câu.',
              'Game "Does the jug drop more or less in a day?": get 4 cases right on the first try.')
          },
          {
            id: 'p8mg-t2', auto: true,
            text: q('Trò "Dấu này nói gì?": đoán đúng ngay lần đầu ở 4 câu.',
              'Game "What does this clue say?": get 4 cases right on the first try.')
          }
        ]
      },
      why: {
        title: q('Vì sao bình tự châm mà không tràn?', 'Why does the jug refill without overflowing?'),
        blocks: [
          {
            type: 'chain',
            items: [
              {
                svg: figChain1(),
                alt: q('Hai mũi tên cam chỉ áp suất không khí bên ngoài ép xuống mặt nước trong máng.',
                  'Two orange arrows showing outside air pressure pressing down on the pan water.'),
                text: q('Không khí quanh ta có áp suất khí quyển, luôn ép xuống mặt nước trong máng nông.',
                  'Surrounding air exerts atmospheric pressure, pressing down on the water in the shallow pan.')
              },
              {
                svg: figChain2(),
                alt: q('Bình úp kín ngập lỗ với khoảng khí ép yếu hơn nằm ở phần trên trong bình.',
                  'An upturned jug with its hole submerged and weaker air trapped at the top inside.'),
                text: q('Khi lỗ ngập nước, khí kẹt trên bình loãng hơn, ép yếu hơn không khí bên ngoài.',
                  'Once the hole is submerged, trapped air inside is thinner and pushes more weakly than outside air.')
              },
              {
                svg: figChain3(),
                alt: q('Bọt khí trắng nổi lên trong bình khi mực nước trong máng vừa hạ xuống hở lỗ.',
                  'White air bubbles rising inside the jug as the pan water drops below the hole.'),
                text: q('Máng vơi hở lỗ thì bọt khí chui vô, nước chảy ra tới khi hai phía cân bằng.',
                  'When drinking uncovers the hole, an air bubble slips in and water flows until pressures balance.')
              }
            ]
          },
          {
            type: 'figure',
            svg: figRealNum(),
            alt: q('Hai thông tin thật: một gà mái đẻ uống khoảng 0,5 lít mỗi ngày, trời nóng có thể hơn 1 lít.',
              'Two real facts: a laying hen drinks about 0.5 L per day, and over 1 L in hot weather.')
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 1: Nước dính vô thành bình nên không rớt', 'Myth 1: Water sticks to the jug walls'),
            text: q('Nước nặng không tự dính vô nhựa; chính áp suất không khí ngoài ép lên mặt nước trong máng đang đỡ cột nước.',
              'Heavy water does not glue itself to plastic; outside air pressure on the pan water holds up the column.')
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 2: Trong bình có cái van tự đóng mở', 'Myth 2: There is a hidden valve inside'),
            text: q('Bình hoàn toàn không có van hay lò xo nào; chỉ có một lỗ nhỏ và mực nước trong máng chặn không khí.',
              'There is no valve or spring inside; only one small hole and the pan water blocking outside air.')
          },
          {
            type: 'callout',
            kind: 'warning',
            title: q('An toàn quanh chuồng gà', 'Coop safety'),
            text: q('Khoét lỗ bằng dao hay mũi khoan là việc của người lớn; bình đầy rất nặng, đừng tự nhấc; nhớ rửa tay sau khi đụng chuồng gà.',
              'Cutting holes with knives or drills is for adults; full jugs are heavy so do not lift alone; wash hands after touching the coop.')
          },
          {
            type: 'check',
            question: {
              id: 'p8mg-c1',
              skill: 'p8-mg-why',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Giả sử chú Tư lỡ làm thủng thêm một lỗ kim ở phần đáy bình đang nằm trên cao; nước chảy ra hoài, tràn khỏi máng. Vì sao?',
                'Suppose Uncle Tu accidentally pokes a pinhole in the upturned bottom on top; water keeps flowing and overflows the pan. Why?'),
              figure: {
                svg: figC1(),
                alt: q('Bình nước úp ngược có chấm đỏ lỗ kim ở phần đáy nằm trên cao, nước dâng sát mép máng.',
                  'An upturned water jug with a red pinhole at the top bottom surface and water rising to the pan rim.')
              },
              options: [
                {
                  text: q('Vì lỗ kim ở trên cao làm nước trong bình nặng gấp đôi lúc trước nên máng không chịu nổi', 'Because the pinhole on top doubles the weight of the water inside so the pan cannot hold it'),
                  feedback: q('Lỗ kim có thêm giọt nước nào vô bình không? Vậy trọng lượng nước có đổi không?', 'Does a pinhole add any water to the jug? So does the weight of the water change?')
                },
                {
                  text: q('Vì không khí ngoài vô được phía trên nên áp suất hai nơi bằng nhau, không còn gì đỡ cột nước', 'Outside air enters the top so pressure balances on both ends and nothing holds the column'),
                  correct: true,
                  feedback: q('Khi không khí thông cả trên lẫn dưới, áp suất khí quyển không còn tạo chênh lệch để đỡ cột nước nữa.', 'With air entering the top, atmospheric pressure balances on both ends and no longer supports the column.')
                },
                {
                  text: q('Vì lỗ kim trên đáy hút nước từ không khí ngoài vào trong bình làm lượng nước tăng thêm mãi', 'Because the top pinhole pulls water out of the outside air into the jug so the water volume keeps growing'),
                  feedback: q('Không khí có biến thành nước được không? Vậy nước tràn ra vốn nằm ở đâu?', 'Can air turn into water? So where was the spilled water to begin with?')
                },
                {
                  text: q('Vì nhựa quanh lỗ kim bị rách nên áp suất chất lỏng ở lỗ dưới miệng bình tăng lên gấp mười lần', 'Because torn plastic near the pinhole multiplies the fluid pressure at the lower hole ten times'),
                  feedback: q('Áp suất chất lỏng phụ thuộc vết rách hay độ sâu? Điều gì mới đổi ở phần trên bình?', 'Does liquid pressure depend on a tear or on depth? What has really changed at the top of the jug?')
                }
              ],
              explain: q('Khi đáy bình trên cao bị thủng lỗ kim, không khí bên ngoài chui thẳng vào phần trên bình. Áp suất không khí ở hai phía bằng nhau nên trọng lượng cột nước kéo nước chảy liên tục ra tràn máng.',
                'A pinhole at the top lets outside air into the space above the water. Air pressure equalizes at both ends, so the water’s weight drives it straight out until the pan overflows.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'p8mg-c2',
            skill: 'p8-mg-act',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử nhóm con muốn biết mực nước đứng trong máng có phải do độ cao của lỗ quyết định không. Cách thử nào chắc nhất?',
              'Suppose your group wants to test whether hole height sets the resting water level in the pan. Which test is most reliable?'),
            figure: {
              svg: figC2(),
              alt: q('Ba bình nước giống nhau đặt trên ba máng giống nhau với độ cao lỗ khác nhau: 2 cm, 3 cm và 4 cm.',
                'Three identical jugs in identical pans with hole heights set at 2 cm, 3 cm and 4 cm.')
            },
            options: [
              {
                text: q('Ba bình giống nhau, cùng máng, cùng nước, lỗ cao 2 cm, 3 cm, 4 cm, chờ đứng nước rồi đo mực máng, làm lại 3 lần', 'Three identical jugs, same pans and water, holes at 2 cm, 3 cm, 4 cm, measure resting pan level and repeat 3 times'),
                correct: true,
                feedback: q('Chỉ thay đổi độ cao lỗ, giữ giống bình, máng, lượng nước và lặp lại 3 lần cho kết quả đáng tin cậy.', 'Varying only hole height while keeping jug, pan and water identical and repeating 3 times makes a fair test.')
              },
              {
                text: q('Dùng một bình có lỗ cao 3 cm, đổ đầy nước úp lên máng rồi chờ thấy nước đứng yên ở một mực là đủ kết luận ngay', 'Use one jug with a 3 cm hole, flip it into a pan, and conclude as soon as the water settles at one level'),
                feedback: q('Chỉ thử một độ cao 3 cm thì làm sao biết đổi độ cao lỗ sang mức khác có làm mực nước thay đổi theo không?', 'Testing only one 3 cm height cannot show whether changing hole height changes the water level.')
              },
              {
                text: q('Làm bình lỗ cao 4 cm dùng chung với máng rộng, còn bình lỗ thấp 2 cm dùng với máng hẹp hơn rồi so sánh mực nước', 'Pair the 4 cm high-hole jug with a wide pan and the 2 cm low-hole jug with a narrow pan, then compare levels'),
                feedback: q('Hai bình khác nhau mấy thứ? Nếu mực nước khác nhau thì do thứ nào?', 'How many things differ between the two jugs? If the levels differ, which thing caused it?')
              },
              {
                text: q('Ra tiệm bán đồ chăn nuôi hỏi người bán bình xem người ta thường khoét lỗ cách miệng bình mấy xăng-ti-mét', 'Visit a farm supply shop and ask the seller how many centimeters above the mouth holes are usually drilled'),
                feedback: q('Lời người bán có cho con số đo nào về mực nước trong máng không?', 'Does the seller give you any measured water level from a pan?')
              }
            ],
            explain: q('Để kiểm tra vai trò của độ cao lỗ, phải giữ giống kiểu bình, cỡ máng và lượng nước, chỉ đổi độ cao lỗ (2 cm, 3 cm, 4 cm), chờ nước đứng yên rồi đo mực và lặp lại 3 lần.',
              'To test hole height fairly, keep jug, pan and water identical, vary only hole height (2 cm, 3 cm, 4 cm), measure resting water levels, and repeat 3 times.')
            }
          }
        ]
      },
      practice: {
        title: q('Luyện tập với bình nước sân gà', 'Practice with the yard drinker'),
        questions: [
          {
            id: 'p8mg-p1',
            skill: 'p8-mg-why',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Giả sử con nhúng ống hút vô li nước, lấy ngón tay bịt đầu trên rồi nhấc lên, nước vẫn nằm trong ống. Vì sao giống bình nước gà?',
              'Suppose you dip a straw into a cup, cap the top with your finger and lift it out, and water stays inside. Why is this like the chicken drinker?'),
            figure: {
              svg: figP1(),
              alt: q('Li nước bên trái và ống hút bên phải được ngón tay bịt kín đầu trên, bên trong giữ nguyên cột nước.',
                'A cup of water on the left and a lifted straw capped by a finger on the right holding a water column.')
            },
            options: [
              {
                text: q('Vì ngón tay tạo ra lực hút nam châm kéo cột nước dính chặt lên phần đầu trên của ống hút', 'Because your finger creates a magnetic pull that holds the water column up at the top of the straw'),
                feedback: q('Nam châm có hút được nước hay ngón tay không? Ngón tay đang làm việc gì ở đầu ống?', 'Can a magnet pull water or a finger? What job is your finger doing at the end of the straw?')
              },
              {
                text: q('Vì ống hút bằng nhựa trơn giống bình nước gà nên nước bám chặt vô thành nhựa không rơi xuống', 'Because both the straw and chicken jug are smooth plastic so water sticks to plastic walls without falling'),
                feedback: q('Nếu con nhấc ngón tay khỏi đầu trên ống hút thì nước có còn dính vô thành nhựa nữa không?', 'If you lift your finger off the top of the straw, does water still stick to the plastic?')
              },
              {
                text: q('Vì không khí không vô được đầu trên; không khí ngoài ép từ dưới lên đỡ cột nước trong ống', 'Air cannot enter the top, so outside air pushes upward from below to hold the water'),
                correct: true,
                feedback: q('Cả hai đều kín ở trên để không khí ngoài tạo chênh áp suất từ phía dưới đỡ lấy cột nước.', 'Both stay sealed at the top so outside atmospheric pressure supports the water column from below.')
              },
              {
                text: q('Vì khi nhấc ống hút ra khỏi li thì trọng lượng cột nước bên trong giảm về gần bằng không', 'Because lifting the straw out of the cup reduces the weight of the water column inside to nearly zero'),
                feedback: q('Nhấc ống lên thì lượng nước bên trong có mất đi không? Vậy trọng lượng ra sao?', 'When you lift the straw, does any water inside vanish? So what about its weight?')
              }
            ],
            explain: q('Ngón tay bịt kín đầu trên ống hút cũng giống phần đáy bình kín: không khí không vào được phía trên. Áp suất khí quyển ép từ dưới miệng ống đủ đỡ cột nước không rơi xuống.',
              'Capping the straw acts like the sealed jug top: outside air cannot enter above. Atmospheric pressure pushing upward at the open bottom supports the water column.')
          },
          {
            id: 'p8mg-p2',
            skill: 'p8-mg-why',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Giả sử bạn Lâm nói: "Đổi bình 18 lít thành bình 40 lít thì nước nặng hơn, máng sẽ đầy tràn." Nhận xét nào đúng?',
              'Suppose Lam says: "Switching from an 18 L jug to a 40 L jug makes water heavier, so the pan will overflow." Which reply is right?'),
            figure: {
              svg: figP2(),
              alt: q('Bình 18 lít nhỏ bên trái và bình 40 lít lớn hơn bên phải, cả hai đều úp ngược trên máng nông.',
                'A smaller 18 L jug on the left and a larger 40 L jug on the right, both upturned in shallow pans.')
            },
            options: [
              {
                text: q('Bạn Lâm đúng, vì bình 40 lít có trọng lượng nước lớn hơn gấp đôi nên đẩy nước tràn khỏi mép máng', 'Lam is right, because the 40 L jug holds over twice the water weight and pushes water over the pan rim'),
                feedback: q('Bình to hơn thì cái lỗ và mặt nước máng có đổi chỗ không?', 'With a bigger jug, do the hole and the pan water change places?')
              },
              {
                text: q('Bạn Lâm đúng một nửa, vì bình 40 lít chỉ tràn ra ngoài vào lúc trời mát còn buổi trưa thì tự ngừng', 'Lam is half right, because the 40 L jug only overflows in cool weather and stops on its own at noon'),
                feedback: q('Con nhớ lại xem: chuyện gì ở miệng lỗ làm nước ngừng chảy? Trời mát có đổi chuyện đó không?', 'Think back: what happens at the hole when the flow stops? Does cool weather change that?')
              },
              {
                text: q('Bạn Lâm sai, vì bình 40 lít chứa nhiều nước hơn nên mực nước trong máng sẽ tụt thấp hơn bình 18 lít', 'Lam is wrong, because the 40 L jug holds more water so the pan level will actually drop lower than the 18 L jug'),
                feedback: q('Hai bình có lỗ cao bằng nhau; vậy nước dừng ở đâu trong mỗi máng?', 'Both jugs have holes at the same height; so where does the water stop in each pan?')
              },
              {
                text: q('Bạn Lâm sai: hễ lỗ còn ngập và bình kín thì nước vẫn đứng ở mực cũ; bình lớn chỉ dùng được lâu hơn', 'Lam is wrong: while the hole is submerged and the jug is sealed, water stops at the same level and just lasts longer'),
                correct: true,
                feedback: q('Áp suất khí quyển dễ dàng đỡ cột nước bình 40 lít; mực nước dừng ở lỗ còn bình to chỉ trữ được nhiều ngày hơn.', 'Air pressure easily holds a 40 L jug; water still stops at the hole and the bigger jug simply lasts longer.')
              }
            ],
            explain: q('Miễn bình kín ở trên và lỗ nằm cùng độ cao, nước dâng ngập lỗ là ngừng chảy vì áp suất hai phía cân bằng. Bình 40 lít không làm tràn máng mà chỉ trữ nước cho đàn gà dùng lâu hơn.',
              'As long as the jug is sealed on top and the hole is at the same height, outflow stops once the hole is submerged. A 40 L jug simply lasts longer without overflowing.')
          },
          {
            id: 'p8mg-p3',
            skill: 'p8-mg-why',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Giả sử bình còn nửa nước nửa không khí, đứng ngoài nắng gắt cả trưa. Mực nước trong máng dễ đổi ra sao dù gà không uống, vì sao?',
              'Suppose a half-full jug stands in strong midday sun. How is the pan water level likely to change even if no hens drink, and why?'),
            figure: {
              svg: figP3(),
              alt: q('Bình nước gà chỉ còn một nửa nước, nửa trên là không khí, đặt dưới mặt trời nắng gắt.',
                'A half-full chicken drinker with air in the upper half sitting under a bright hot sun.')
            },
            options: [
              {
                text: q('Mực nước trong máng tụt xuống nhanh, vì không khí bên trong bình gặp nắng gắt co lại kéo nước lên', 'The pan water drops quickly, because air inside the jug shrinks in hot sun and pulls water upward'),
                feedback: q('Chất khí khi bị đốt nóng ngoài trời nắng sẽ nở ra hay co lại?', 'When air gets heated by the hot sun, does it expand or shrink?')
              },
              {
                text: q('Mực nước trong máng dâng lên, vì không khí kẹt trong bình nóng lên, nở ra và đẩy bớt nước xuống', 'The pan water rises, because air trapped inside the jug heats up, expands and pushes some water down'),
                correct: true,
                feedback: q('Khí nóng nở ra làm tăng áp suất phần trên trong bình, đẩy thêm nước qua lỗ làm mực máng dâng lên.', 'Warmed air expands and raises inside pressure, pushing extra water out so the pan level rises.')
              },
              {
                text: q('Mực nước trong máng hoàn toàn không đổi, vì nhiệt độ ngoài nắng chỉ tác động tới nhựa chứ không tới khí', 'The pan water stays completely unchanged, because sunlight only warms the plastic wall and never warms air inside'),
                feedback: q('Thành bình nóng lên truyền nhiệt cho khoảng không khí kẹt ngay bên trong; không khí nóng lên thì sao?', 'A heated jug warms the trapped air inside it; what happens to trapped air when it warms?')
              },
              {
                text: q('Toàn bộ nước trong bình tràn sạch trong một phút, vì nắng làm nước mất hết áp suất chất lỏng', 'All water in the jug floods out in one minute, because sunlight wipes out all fluid pressure inside'),
                feedback: q('Nắng có làm nước hết nặng không? Thứ gì trong bình đổi nhiều nhất khi nóng lên?', 'Does sunshine make water weightless? What inside the jug changes most when it warms?')
              }
            ],
            explain: q('Khi bình phơi nắng gắt, khoảng không khí kẹt ở nửa trên bình nóng lên và nở ra. Áp suất khí trong bình tăng lên nên đẩy bớt nước chảy xuống, khiến mực nước trong máng dâng lên.',
              'In strong sunlight, trapped air in the upper half of the jug warms and expands. Its pressure rises and pushes some water down through the hole, raising the pan level.')
          },
          {
            id: 'p8mg-p4',
            skill: 'p8-mg-act',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Giả sử đàn gà có 12 con, mỗi con uống 0,5 lít mỗi ngày; bình đầy có 18 lít, không đổ rớt. Bình dùng được mấy ngày?',
              'Suppose a flock has 12 hens, each drinking 0.5 L per day, and a full 18 L jug has no spills. How many days will the jug last?'),
            figure: {
              svg: figP4(),
              alt: q('Bốn thẻ dữ kiện: 12 con gà, 0,5 lít mỗi ngày, bình 18 lít, không đổ rớt.',
                'Four data tiles: 12 hens, 0.5 L per day, 18 L jug, no spills.')
            },
            unit: q('ngày', 'days'),
            answer: 3,
            tolerance: 0,
            commonErrors: [
              {
                value: 36,
                feedback: q('Số này là số ngày cho một con gà. Sân nhà này có mấy con?', 'That is the number of days for one hen. How many hens are in this yard?')
              },
              {
                value: 1.5,
                feedback: q('Con đã dùng số con gà rồi. Còn số liệu nào trong đề chưa dùng tới?', 'You used the number of hens. Which number in the question is still unused?')
              },
              {
                value: 6,
                feedback: q('Số này là lít hay là ngày? Con cần thêm bước nào nữa?', 'Is that number in liters or in days? What step is still missing?')
              }
            ],
            hint: q('Mỗi ngày cả đàn uống hết bao nhiêu lít? Trong bình có mấy phần như vậy?', 'How many liters does the whole flock drink each day? How many such portions are in the jug?'),
            wrongFeedback: q('Chưa khớp. Con thử hỏi: một ngày cả đàn cần bao nhiêu, rồi bình đủ cho mấy lần như vậy?', 'Not yet. Ask: how much does the flock need in one day, and how many times can the jug give that?'),
            explain: q('Mỗi ngày đàn gà uống 12 × 0,5 = 6 lít nước. Bình đầy 18 lít dùng được 18 : 6 = 3 ngày.',
              'Each day the flock drinks 12 × 0.5 = 6 L of water. A full 18 L jug lasts 18 / 6 = 3 days.')
          },
          {
            id: 'p8mg-p5',
            skill: 'p8-mg-act',
            type: 'order',
            kind: 'explain',
            prompt: q('Sắp năm chặng của một lần bình tự châm nước theo đúng thứ tự từ lúc gà uống tới khi nước ngừng chảy.',
              'Put these five stages of one automatic refill in order from a hen drinking to the water stopping.'),
            figure: {
              svg: figP5(),
              alt: q('Năm ô số trống từ 1 tới 5 nối bằng mũi tên để học sinh tự xếp thứ tự.',
                'Five empty numbered boxes from 1 to 5 linked by arrows for ordering.')
            },
            items: [
              { text: q('Gà uống nước làm mực nước trong máng hạ xuống', 'Hens drink and the water level in the pan drops') },
              { text: q('Miệng lỗ gần cổ bình hở ra khỏi mặt nước máng', 'The small hole near the mouth uncovers above pan water') },
              { text: q('Một bọt không khí bên ngoài chui qua lỗ vô bình', 'An outside air bubble slips through the hole into the jug') },
              { text: q('Nước từ trong bình chảy thêm xuống cái máng nông', 'Water flows down from the jug into the shallow pan') },
              { text: q('Mực nước máng dâng ngập lỗ và dòng chảy ngừng lại', 'Pan water rises to cover the hole and outflow stops') }
            ],
            hint: q('Con thử đi theo từng chuyện: chuyện này xảy ra xong thì chuyện nào mới xảy ra được?', 'Follow the events one by one: once this has happened, what can happen next?'),
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q('Gà uống làm nước máng hạ xuống, miệng lỗ hở ra khỏi mặt nước. Một bọt khí chui vô bình nên nước chảy thêm xuống máng, tới khi ngập kín lỗ thì dòng chảy ngừng lại.',
              'Drinking lowers the pan water and uncovers the hole. An air bubble enters the jug, letting water flow down until it covers the hole and stops.')
          },
          {
            id: 'p8mg-p6',
            skill: 'p8-mg-act',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử bảng có bốn kiểu bình: chứa 4 tới 20 lít, cọ rửa 2 tới 12 phút. Sân nhà chú Tư cần ít nhất 15 lít và cọ rửa không quá 5 phút. Chọn kiểu nào?',
              'Suppose the table lists four jug types: 4 to 20 L volume and 2 to 12 min scrub time. Uncle Tu needs at least 15 L and at most 5 min to scrub. Which type fits?'),
            figure: {
              svg: figP6(),
              alt: q('Bảng bốn kiểu bình A, B, C, D với hai cột Sức chứa (lít) và Cọ rửa (phút).',
                'Table of four jug types A, B, C and D with Volume (L) and Scrub time (min) columns.')
            },
            options: [
              {
                text: q('Kiểu A, vì chứa được 20 lít là nhiều nước nhất trong cả bốn kiểu bình', 'Type A, because 20 L is the largest water capacity among all four jug types'),
                feedback: q('Kiểu A cọ mất mấy phút? Chú Tư chịu được tối đa mấy phút?', 'How many minutes does type A take to scrub? What is the most Uncle Tu allows?')
              },
              {
                text: q('Kiểu B, vì cọ rửa chỉ mất 2 phút là nhanh gọn nhất trong bảng số liệu', 'Type B, because 2 min is the quickest scrubbing time in the entire table'),
                feedback: q('Kiểu B chứa mấy lít? Có tới mức ít nhất chưa?', 'How many liters does type B hold? Does it reach the minimum?')
              },
              {
                text: q('Kiểu C, vì chứa 18 lít đạt ít nhất 15 lít và cọ rửa 4 phút không quá 5 phút', 'Type C, because 18 L is at least 15 L and 4 min is at most 5 min to scrub'),
                correct: true,
                feedback: q('Kiểu C thoả đồng thời cả hai yêu cầu: từ 15 lít trở lên và cọ rửa tối đa 5 phút.', 'Type C satisfies both limits at once: at least 15 L and no more than 5 min.')
              },
              {
                text: q('Kiểu D, vì sức chứa 6 lít và thời gian cọ rửa 10 phút đều ở mức vừa phải', 'Type D, because 6 L capacity and 10 min scrub time are both moderate'),
                feedback: q('Con so từng số của kiểu D với hai yêu cầu: số nào đạt?', 'Compare each number of type D with the two needs: which one passes?')
              }
            ],
            explain: q('Chỉ kiểu A (20 lít) và kiểu C (18 lít) chứa được ít nhất 15 lít, nhưng kiểu A tốn tới 12 phút cọ rửa. Vậy chỉ kiểu C (18 lít, 4 phút) hợp với sân nhà chú Tư.',
              'Only Type A (20 L) and Type C (18 L) reach at least 15 L, and Type A takes 12 min to scrub. Only Type C (18 L, 4 min) fits Uncle Tu’s yard.')
          }
        ]
      },
      apply: {
        title: q('Áp dụng cho bình nước sân nhà', 'Apply it in the backyard'),
        intro: q('Ba tình huống giả sử dưới đây giúp con tìm lỗi bình bị tắc, so tốc độ châm nước công bằng và giữ vệ sinh quanh chuồng gà.',
          'These three supposed backyard cases ask you to troubleshoot a dry pan, compare refill speed fairly and keep good hygiene.'),
        questions: [
          {
            id: 'p8mg-a1',
            skill: 'p8-mg-why',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử hai bình giống nhau cùng đổ đầy hồi sáng: máng trái cạn khô dù bình còn gần đầy, máng phải vẫn có nước. Nghi gì và kiểm sao?',
              'Suppose two identical jugs were filled this morning: the left pan is dry though its jug is nearly full, while the right pan has water. What do you suspect, and how to check?'),
            figure: {
              svg: figA1(),
              alt: q('Hai bình nước gà cạnh nhau: bình trái gần đầy nhưng máng cạn khô, bình phải có nước trong máng.',
                'Two chicken drinkers side by side: left jug nearly full with a dry pan, right drinker with water in its pan.')
            },
            options: [
              {
                text: q('Nghi lỗ bên trái bị rơm hay đất bít lại; thông sạch lỗ, giữ nguyên mọi thứ khác, coi nước có ục ra đứng bằng máng phải không', 'Suspect straw or dirt clogged the left hole; clear the hole, keep all else the same, and check if water glugs out to match the right pan'),
                correct: true,
                feedback: q('Thông sạch lỗ rồi giữ nguyên các điều kiện khác kiểm chứng trực tiếp xem nghẹt lỗ có phải nguyên nhân không.', 'Clearing only the hole while keeping everything else unchanged directly tests whether a clog caused the dry pan.')
              },
              {
                text: q('Nghi nước trong bình trái nặng hơn bình phải; đổ bỏ hết nước bình trái rồi múc nước giếng khác đổ đầy lại từ đầu', 'Suspect the left jug’s water is heavier than the right’s; dump out all left water and refill from another well'),
                feedback: q('Hai bình cùng nước hồi sáng; thay nước mới thì nguyên nhân máng cạn có lộ ra không?', 'Both jugs got the same water this morning; would new water reveal why the pan is dry?')
              },
              {
                text: q('Nghi đàn gà uống sạch máng bên trái nhanh quá; chỉ cần đứng canh xem mấy con gà đi tới bên nào là kết luận được ngay', 'Suspect hens drank the left pan dry too fast; just watch which side hens walk toward to know the cause'),
                feedback: q('Gà uống nhanh thì bình phải vơi hay còn đầy? Trong đề, bình trái ra sao?', 'If hens drank fast, would the jug be low or still full? How is the left jug in the question?')
              },
              {
                text: q('Nghi áp suất khí quyển bên trái mạnh hơn bên phải; chỉ cần dời bình trái sang đặt cạnh bình phải mà không cần xem lỗ', 'Suspect air pressure is stronger on the left side; just move the left jug next to the right without checking its hole'),
                feedback: q('Hai bình cách nhau vài bước chân; áp suất khí quyển ở hai chỗ có khác nhau không?', 'The jugs stand a few steps apart; does air pressure differ between those two spots?')
              }
            ],
            explain: q('Bình còn gần đầy mà máng cạn khô gợi ý lỗ gần miệng bình đã bị rơm, cát hay cặn bít kín nên nước và bọt khí không qua được. Thông sạch lỗ và giữ nguyên mọi thứ khác sẽ kiểm chứng ngay.',
              'A nearly full jug over a dry pan points to straw or dirt clogging the hole so neither air nor water can pass. Clearing the hole while changing nothing else confirms it.')
          },
          {
            id: 'p8mg-a2',
            skill: 'p8-mg-act',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử nhóm con muốn biết lỗ to hay lỗ nhỏ thì máng cạn được châm đầy mau hơn. So sao cho công bằng nhất?',
              'Suppose your group wants to test whether a wider hole or a smaller hole refills a pan faster. Which test is fairest?'),
            figure: {
              svg: figA2(),
              alt: q('Hai bình nước gà giống hệt nhau, bình trái có lỗ đen to hơn và bình phải có lỗ đen nhỏ hơn.',
                'Two identical chicken drinkers, the left with a larger black hole and the right with a smaller black hole.')
            },
            options: [
              {
                text: q('Dùng bình lỗ to 18 lít đựng đầy nước còn bình lỗ nhỏ 4 lít đựng nửa nước rồi xem bình nào châm máng xong trước', 'Use a full 18 L wide-hole jug and a half-full 4 L small-hole jug and see which finishes refilling first'),
                feedback: q('Con đếm thử: hai bình khác nhau mấy thứ ngoài cỡ lỗ?', 'Count them: how many things differ besides the size of the hole?')
              },
              {
                text: q('Bấm giờ bình lỗ to lúc múc ra 1 ca nước đầy, còn bình lỗ nhỏ chỉ múc ra nửa ca nước rồi so hai thời gian đo được', 'Time the wide-hole jug after scooping out 1 full cup of water, and the small-hole jug after half a cup, then compare'),
                feedback: q('Hai máng vơi khác nhau thì so thời gian châm đầy có công bằng không?', 'If the pans lost different amounts, is comparing refill times fair?')
              },
              {
                text: q('Khoét lỗ to cao cách miệng 4 cm còn lỗ nhỏ sát miệng 2 cm rồi đổ đầy nước úp ngược cùng lúc để đếm tiếng ục', 'Cut the wide hole 4 cm up and the small hole 2 cm up, flip both full jugs together and count the glugs'),
                feedback: q('Ngoài cỡ lỗ, còn thứ gì ở hai cái lỗ cũng khác nhau?', 'Besides size, what else is different about the two holes?')
              },
              {
                text: q('Hai bình cùng cỡ, lỗ cùng độ cao, cùng nước, cùng máng, cùng múc đi một lượng nước như nhau, bấm giờ, làm 3 lần', 'Two equal jugs, same hole height, water and pan, scoop out the exact same volume, time refills and repeat 3 times'),
                correct: true,
                feedback: q('Giữ giống mọi yếu tố khác, chỉ đổi kích thước lỗ và lặp lại 3 lần giúp so sánh tốc độ châm công bằng.', 'Holding every other factor equal while varying only hole size and repeating 3 times gives a fair timing test.')
              }
            ],
            explain: q('Để so công bằng lỗ to và lỗ nhỏ, cần hai bình cùng cỡ, lỗ cùng độ cao, cùng lượng nước và cùng kiểu máng, múc đi cùng một lượng nước rồi bấm giờ châm đầy và lặp lại 3 lần.',
              'For a fair comparison, match jug size, hole height, water amount and pan, scoop out the same volume each time, time the refill and repeat 3 times.')
          },
          {
            id: 'p8mg-a3',
            skill: 'p8-mg-act',
            type: 'open',
            kind: 'explain',
            prompt: q('Em nhỏ khát nước, nói: "Nước trong bình gà trong veo, em vốc uống đỡ nghen!" Con sẽ trả lời em thế nào?',
              'Your younger sibling is thirsty and says: "Water in the chicken pan looks crystal clear, let me scoop a sip!" What would you say?'),
            figure: {
              svg: figA3(),
              alt: q('Hình vẽ đơn giản bình nước gà và cái máng hỏi có nên uống nước trong máng gà không.',
                'Simple neutral drawing of a chicken drinker and pan asking whether to drink from it.')
            },
            points: [
              q('Không uống: máng có phân, đất và gà đã thò mỏ vô, dễ đau bụng', 'Do not drink: pan holds droppings, dirt and beak germs'),
              q('Vào nhà uống nước đun sôi để nguội hoặc nước sạch', 'Go inside for boiled cooled water or clean drinking water'),
              q('Lỡ đụng vô máng gà thì rửa tay sạch bằng xà bông ngay', 'If you touched the pan, wash hands well with soap')
            ],
            model: q('Đừng uống em ơi, nhìn trong vậy thôi chứ máng gà dính đất, phân gà và gà đã thò mỏ vô, uống dễ bị đau bụng lắm. Vào nhà uống nước đun sôi để nguội nha; nếu em lỡ đụng tay vô máng rồi thì đi rửa tay bằng xà bông sạch luôn.',
              'Do not drink that! Even if it looks clear, the pan has dirt, droppings and germs from hens’ beaks that can make you sick. Come inside for clean boiled cooled water, and wash your hands with soap if you touched the pan.'),
            explain: q('Nước máng gà dù trông trong vẫn dễ nhiễm đất, phân và vi khuẩn từ mỏ gà. Cần vào nhà uống nước đun sôi để nguội và rửa tay bằng xà bông nếu đã chạm vào máng.',
              'Even clear-looking pan water can carry dirt, droppings and germs from beaks. Drink clean boiled cooled water indoors and wash hands with soap after touching the pan.')
          }
        ],
        mission: q('Thử ở nhà: đổ đầy một chai nhựa nhỏ, bịt miệng bằng ngón tay, úp ngược vô cái tô nông có sẵn 2 cm nước rồi mới buông tay, nhờ người lớn giữ chai cho thẳng; dùng muỗng múc bớt nước trong tô, coi khi nào chai ục một cái; đánh dấu mực nước đứng lại; viết 2 câu nối điều đó với bình nước gà của chú Tư.',
          'Home check: fill a small plastic bottle, cover its mouth with a finger, flip it into a shallow bowl holding 2 cm of water before letting go, with an adult holding it steady; spoon water out until the bottle glugs once; mark the resting level; write 2 sentences linking this to Uncle Tu’s chicken drinker.')
      },
      review: {
        title: q('Thẻ nhớ nhanh', 'Quick flashcards'),
        cards: [
          {
            id: 'p8mg-r1',
            front: q('Lực nào đỡ cột nước trong bình gà úp ngược để nước không tràn ra máng?', 'What holds up the water column in an upturned chicken drinker?'),
            back: q('Áp suất khí quyển bên ngoài ép xuống mặt nước trong máng, mạnh hơn khí loãng trong bình.', 'Outside atmospheric pressure pressing on the pan water, stronger than the thinner air inside.')
          },
          {
            id: 'p8mg-r2',
            front: q('Khi nào bình nước gà tự ục một cái và châm thêm nước xuống máng?', 'When does the chicken drinker glug and refill the pan?'),
            back: q('Khi gà uống làm mực nước máng tụt hở lỗ, cho một bọt không khí chui vô bình.', 'When hens drink until the pan level drops below the hole, letting an air bubble slip in.')
          },
          {
            id: 'p8mg-r3',
            front: q('Một con gà mái đẻ thường uống khoảng bao nhiêu nước mỗi ngày?', 'About how much water does a laying hen drink per day?'),
            back: q('Khoảng 0,5 lít mỗi ngày; trời nóng có thể uống hơn 1 lít mỗi ngày.', 'About 0.5 L per day; on hot days it can exceed 1 L per day.')
          },
          {
            id: 'p8mg-r4',
            front: q('Khi nào dòng nước chảy từ bình ra máng tự động ngừng lại?', 'When does water flowing from the jug into the pan stop?'),
            back: q('Khi mực nước dâng ngập lỗ và áp suất ở hai phía của lỗ bằng nhau.', 'When water covers the hole and pressure on both sides of the hole balances.')
          },
          {
            id: 'p8mg-r5',
            front: q('Trong bình nước gà có van hay lò xo nào giúp đóng mở nước không?', 'Is there a valve or spring inside the chicken drinker controlling the water?'),
            back: q('Không có van nào cả; chỉ có một lỗ nhỏ và mực nước trong máng chặn không khí.', 'No valve at all; only a small hole and the pan water blocking outside air.')
          }
        ]
      },
      summary: {
        title: q('Ghi nhớ gọn', 'Key takeaways'),
        figure: {
          svg: figSummary(),
          alt: q('Bình nước gà úp ngược có hai mũi tên cam chỉ áp suất không khí đỡ cột nước.',
            'An upturned chicken drinker with two orange arrows showing air pressure supporting the water column.')
        },
        keyPoints: [
          {
            svg: figKey(1),
            alt: q('Hai mũi tên cam chỉ áp suất không khí ép xuống mặt nước trong máng.', 'Two orange arrows showing air pressure pressing down on pan water.'),
            text: q('Áp suất khí quyển ép lên mặt nước máng giúp đỡ cột nước.', 'Atmospheric pressure on the pan water supports the water column.')
          },
          {
            svg: figKey(2),
            alt: q('Bọt khí trắng nổi lên trong bình khi lỗ hở ra khỏi mặt nước.', 'White air bubbles rising in the jug when the hole uncovers.'),
            text: q('Máng vơi hở lỗ thì bọt khí vô, nước chảy tới khi ngập lỗ.', 'Uncovering the hole lets air in until water seals it again.')
          },
          {
            svg: figKey(3),
            alt: q('Con gà mái màu vàng nâu đứng uống nước sạch.', 'A golden-brown hen drinking clean water.'),
            text: q('Gà mái uống khoảng 0,5 lít mỗi ngày; nóng có thể hơn 1 lít.', 'A hen drinks about 0.5 L daily, or over 1 L when hot.')
          }
        ],
        links: [
          {
            lesson: 'p8-fluid-pressure',
            note: q('Ôn lại áp suất chất lỏng phụ thuộc vào độ sâu cột nước.', 'Review how fluid pressure depends on water depth.')
          },
          {
            lesson: 'p8-pressure',
            note: q('Ôn lại khái niệm áp suất và lực ép trên diện tích mặt bị ép.', 'Review pressure and force per unit area.')
          }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
