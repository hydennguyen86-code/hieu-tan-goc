/* Lesson c8-urea-cold — Pha phân urea: sao xô nước lạnh ngắt? (Grade 8 Chemistry extension)
 *
 * Verified sources (read 2026-12-31):
 * - NSW Department of Primary Industries, https://www.dpi.nsw.gov.au/agriculture/water/irrigation/crops/fertigation [trích]:
 *   100 L of water at 20 °C dissolves at most 105 kg of urea; solubility is 84 g at 10 °C and 105 g at 20 °C per 100 g water;
 *   solution cools as urea dissolves so dissolving slows down.
 * - Incitec Pivot Fertilisers, https://www.incitecpivotfertilisers.com.au/wp-content/uploads/sites/3/2026/05/18347-agritopic-urea.pdf [trích]:
 *   dissolving urea is an endothermic process; practical stock-mix rate is 25–30 kg per 100 L of solution (not direct watering strength).
 * - Nhà vườn Tám 65, https://www.youtube.com/watch?v=PvqBv-RqcVQ [đọc lời thoại, tiếng Việt]:
 *   an adult dissolves urea in a bucket of water to water newly rooted plants; dissolves quickly with stirring.
 * - TED-Ed, https://www.youtube.com/watch?v=hVh-bpAv4_E [đọc lời thoại, tiếng Anh]:
 *   why dissolving certain solids cools water (lesson calls urea dissolving an endothermic process, not a chemical reaction).
 *
 * Note: All bucket scenarios, test tables, and temperatures are explicitly marked as supposed ("giả sử"), except the cited real numbers.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerLesson) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|kg|g|lít|giây|phút|lần|câu|đồng|muỗng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|kg|g|L|s|min|times?|sentences?|VND|spoons?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var INK = '#0f172a', SLATE = '#64748b', BUCKET = '#94a3b8', BUCKET_DARK = '#475569',
    WATER = '#93c5fd', WATER_STROKE = '#2563eb', RED = '#dc2626', AMBER = '#d97706',
    WARM_BG = '#fff7ed', SOFT_BG = '#f8fafc', WHITE = '#ffffff';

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
    poly: function (pts, fill, stroke, sw) {
      return '<polygon points="' + pts + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="' + (sw || 1.8) + '"/>';
    },
    path: function (d, stroke, sw, extra) {
      return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
    },
    bucket: function (cx, bottomY, opts) {
      opts = opts || {};
      var topW = opts.topW || 92, botW = opts.botW || 68, h = opts.h || 72;
      var yTop = bottomY - h;
      var fill = opts.fill || BUCKET, stroke = opts.stroke || BUCKET_DARK;
      var waterFrac = opts.waterFrac != null ? opts.waterFrac : 0.65;
      var waterH = Math.round((h - 10) * waterFrac);
      var wy = bottomY - 4 - waterH;
      var wTopW = botW + (topW - botW) * (waterH / h) - 8;
      var wBotW = botW - 8;
      var s = D.poly(
        (cx - topW / 2) + ',' + yTop + ' ' + (cx + topW / 2) + ',' + yTop + ' ' +
        (cx + botW / 2) + ',' + bottomY + ' ' + (cx - botW / 2) + ',' + bottomY,
        fill, stroke, 2
      );
      if (waterH > 4) {
        s += D.poly(
          (cx - wTopW / 2) + ',' + wy + ' ' + (cx + wTopW / 2) + ',' + wy + ' ' +
          (cx + wBotW / 2) + ',' + (bottomY - 4) + ' ' + (cx - wBotW / 2) + ',' + (bottomY - 4),
          opts.waterFill || WATER, opts.waterStroke || WATER_STROKE, 1.2
        );
      }
      if (opts.bottomGrains) {
        for (var i = 0; i < opts.bottomGrains; i++) {
          s += D.dot(cx - 20 + i * 8, bottomY - 9, 3.2, WHITE, SLATE, 1.1);
        }
      }
      if (opts.prills) {
        for (var j = 0; j < opts.prills; j++) {
          s += D.dot(cx - 14 + (j % 3) * 14, wy + 12 + Math.floor(j / 3) * 12, 3.2, WHITE, SLATE, 1.1);
        }
      }
      return s;
    },
    thermo: function (x, y, h, level) {
      var colH = Math.max(8, Math.round((h - 22) * (level != null ? level : 0.55)));
      return D.rect(x - 6, y, 12, h - 10, WHITE, SLATE, 1.6, 6) +
        D.dot(x, y + h - 8, 10, RED, SLATE, 1.6) +
        D.rect(x - 3, y + h - 14 - colH, 6, colH + 4, RED, 'none', 0, 2);
    },
    bag: function (cx, y, w, h) {
      return D.rect(cx - w / 2, y, w, h, WHITE, SLATE, 2, 8) +
        D.path('M' + (cx - w / 2 + 6) + ',' + (y + 10) + ' H' + (cx + w / 2 - 6), SLATE, 1.4);
    }
  };

  function wrapSvg(w, h, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" class="kl-svg">' + body + '</svg>';
  }

  /* ---------- Figures (Rule 91: size >= 22, margin >= 6, clean geometry) ---------- */
  function figHook() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.bag(94, 62, 86, 86) +
      KL.svg.t(94, 112, 'UREA', 'UREA', { size: 22, weight: 800, fill: INK }) +
      D.bucket(224, 148, { prills: 6 }) +
      D.thermo(318, 66, 82, 0.25) +
      KL.svg.t(200, 188, 'Không đá, sao xô lại lạnh?', 'No ice, why is it cold?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figChain1() {
    var b = D.rect(0, 0, 240, 144, SOFT_BG, '#cbd5e1', 1.4, 12);
    /* Tightly packed crystal grid of white urea circles */
    for (var r = 0; r < 3; r++) {
      for (var c = 0; c < 4; c++) {
        b += D.dot(78 + c * 28, 44 + r * 28, 10, WHITE, SLATE, 1.8);
      }
    }
    return wrapSvg(240, 144, b);
  }

  function figChain2() {
    var b = D.rect(0, 0, 240, 144, SOFT_BG, '#cbd5e1', 1.4, 12) +
      D.dot(94, 72, 11, WHITE, SLATE, 1.8) +
      D.dot(146, 72, 11, WHITE, SLATE, 1.8) +
      KL.svg.arrow(82, 72, 42, 72, AMBER, 3) +
      KL.svg.arrow(158, 72, 198, 72, AMBER, 3);
    return wrapSvg(240, 144, b);
  }

  function figChain3() {
    var b = D.rect(0, 0, 240, 144, SOFT_BG, '#cbd5e1', 1.4, 12) +
      D.bucket(96, 124, { h: 66, prills: 3 }) +
      KL.svg.arrow(152, 90, 118, 90, AMBER, 3) +
      D.thermo(184, 48, 76, 0.25);
    return wrapSvg(240, 144, b);
  }

  function figRealNum() {
    var b = D.rect(0, 0, 400, 208, SOFT_BG, '#cbd5e1', 1.5, 14) +
      KL.svg.t(200, 30, 'Hai con số thật', 'Two real numbers', { size: 22, weight: 800, fill: INK }) +
      D.rect(10, 62, 380, 58, WARM_BG, AMBER, 2, 10) +
      KL.svg.t(200, 86, '20 °C: tới 105 kg/100 L', '20 °C: max 105 kg/100 L', { size: 22, weight: 700, fill: AMBER }) +
      D.rect(10, 132, 380, 58, '#eff6ff', WATER_STROKE, 2, 10) +
      KL.svg.t(200, 154, 'Pha cốt: 25–30 kg/100 L', 'Stock mix: 25–30 kg/100 L', { size: 22, weight: 700, fill: WATER_STROKE });
    return wrapSvg(400, 208, b);
  }

  function figC1() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.bucket(106, 146, { h: 62, bottomGrains: 6 }) +
      KL.svg.arrow(168, 114, 214, 114, SLATE, 2.8) +
      D.bucket(282, 146, { h: 62, bottomGrains: 0 }) +
      D.dot(358, 96, 16, '#fde68a', AMBER, 2) +
      KL.svg.t(106, 30, 'Còn hạt', 'Grains left', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(282, 30, 'Tan hết', 'All clear', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(200, 188, 'Để nắng nửa giờ sao tan?', 'Half an hour on: why clear?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figC2() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.bucket(114, 146, { topW: 72, botW: 54, h: 60 }) +
      D.bucket(286, 146, { topW: 72, botW: 54, h: 60 }) +
      KL.svg.t(114, 30, 'Muối ăn', 'Table salt', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(286, 30, 'Phân urea', 'Urea', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(200, 188, 'So hai chất cách nào chắc?', 'How to compare both fairly?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP1() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.bucket(106, 146, { h: 60 }) +
      D.thermo(170, 74, 72, 0.85) +
      D.bucket(264, 146, { h: 60 }) +
      D.thermo(328, 74, 72, 0.22) +
      KL.svg.t(114, 30, 'Vôi sống', 'Quicklime', { size: 22, weight: 700, fill: RED }) +
      KL.svg.t(274, 30, 'Phân urea', 'Urea', { size: 22, weight: 700, fill: WATER_STROKE }) +
      KL.svg.t(200, 188, 'Hai thùng khác nhau ở đâu?', 'How do the two tubs differ?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP2() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.bucket(176, 148, { prills: 0 }) +
      D.thermo(268, 70, 78, 0.25) +
      KL.svg.t(200, 188, 'Nước lạnh là phân đã hư?', 'Cold water means bad urea?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP3() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      /* Foam box with lid on left */
      D.rect(58, 86, 108, 60, WHITE, SLATE, 2.5, 6) +
      D.rect(52, 74, 120, 14, '#e2e8f0', SLATE, 2, 4) +
      /* Thin open aluminum basin on right */
      D.poly('234,98 346,98 334,146 246,146', '#cbd5e1', '#475569', 1.6) +
      D.poly('242,114 338,114 330,142 250,142', WATER, WATER_STROKE, 1.2) +
      KL.svg.t(112, 26, 'Thùng xốp', 'Foam box', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(290, 26, 'Thau nhôm', 'Metal pan', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(200, 188, 'Nửa giờ sau, bên nào lạnh?', 'After 30 min, which is colder?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figP4() {
    var b = D.rect(0, 0, 400, 228, SOFT_BG, '#cbd5e1', 1.5, 14) +
      '<g class="p4-tile">' + D.rect(10, 16, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(102, 46, '20°C: 105kg', '105kg (20°C)', { size: 22, weight: 700, fill: INK }) + '</g>' +
      '<g class="p4-tile">' + D.rect(206, 16, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(298, 46, '10°C: 84kg', '84kg (10°C)', { size: 22, weight: 700, fill: INK }) + '</g>' +
      '<g class="p4-tile">' + D.rect(10, 98, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(102, 128, '100 kg nước', '100 kg water', { size: 22, weight: 700, fill: INK }) + '</g>' +
      '<g class="p4-tile">' + D.rect(206, 98, 184, 72, WHITE, SLATE, 1.8, 10) +
      KL.svg.t(298, 128, 'Thùng 20 kg', '20 kg tub', { size: 22, weight: 700, fill: INK }) + '</g>' +
      KL.svg.t(200, 198, 'Kết tinh bao nhiêu kg?', 'How many kg crystallize?', { size: 22, weight: 700, fill: WATER_STROKE });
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
      ['A', 12, '25 000'],
      ['B', 1, '3 000'],
      ['C', 10, '8 000'],
      ['D', 3, '15 000']
    ];
    var b = D.rect(0, 0, 400, 304, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.rect(14, 10, 372, 62, '#e2e8f0', SLATE, 1.4, 8) +
      KL.svg.t(58, 34, 'Chất', 'Item', { size: 22, weight: 800, fill: INK }) +
      KL.svg.t(172, 34, 'Giảm (°C)', 'Drop (°C)', { size: 22, weight: 800, fill: INK }) +
      KL.svg.t(312, 34, 'Giá (đ)', 'Price', { size: 22, weight: 800, fill: INK });
    rows.forEach(function (r, i) {
      var y = 78 + i * 44;
      b += '<rect class="trow" data-item="' + r[0] + '" data-drop="' + r[1] + '" data-price="' + r[2].replace(' ', '') +
        '" x="14" y="' + y + '" width="372" height="38" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>' +
        KL.svg.t(58, y + 26, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
        KL.svg.t(172, y + 26, String(r[1]), String(r[1]), { size: 22, weight: 700, fill: INK }) +
        KL.svg.t(312, y + 26, r[2], r[2], { size: 22, weight: 700, fill: INK });
    });
    b += KL.svg.t(200, 274, 'Chọn chất nào cho lớp?', 'Which item fits the class?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 304, b);
  }

  function figA1() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.bucket(106, 146, { h: 60, bottomGrains: 6 }) +
      D.thermo(168, 80, 66, 0.72) +
      D.bucket(266, 146, { h: 60, bottomGrains: 0 }) +
      D.thermo(328, 80, 66, 0.25) +
      KL.svg.t(114, 28, 'Xô trái', 'Left pail', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(274, 28, 'Xô phải', 'Right pail', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(200, 188, 'Xô trái không lạnh, sao?', 'Left not cold: check how?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figA2() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.dot(88, 114, 11, WHITE, SLATE, 1.8) + D.dot(124, 114, 11, WHITE, SLATE, 1.8) +
      D.dot(106, 134, 11, WHITE, SLATE, 1.8) +
      D.dot(268, 114, 4, WHITE, SLATE, 1.4) + D.dot(284, 114, 4, WHITE, SLATE, 1.4) +
      D.dot(300, 114, 4, WHITE, SLATE, 1.4) + D.dot(276, 130, 4, WHITE, SLATE, 1.4) +
      D.dot(292, 130, 4, WHITE, SLATE, 1.4) + D.dot(308, 130, 4, WHITE, SLATE, 1.4) +
      KL.svg.t(106, 30, 'Hạt to', 'Coarse', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(288, 30, 'Hạt nghiền', 'Crushed', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(200, 188, 'So tốc độ tan cách nào?', 'How to compare dissolve rate?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figA3() {
    /* Strictly neutral colors, NO child dipping hand in bucket */
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.bucket(156, 146, { h: 66, waterFill: '#e2e8f0', waterStroke: SLATE }) +
      D.bag(276, 78, 86, 68) +
      KL.svg.t(276, 120, 'UREA', 'UREA', { size: 22, weight: 800, fill: INK }) +
      KL.svg.t(200, 188, 'Rửa mặt bằng nước xô này?', 'Wash face with this bucket?', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figSummary() {
    var b = D.rect(0, 0, 400, 224, SOFT_BG, '#cbd5e1', 1.5, 14) +
      D.bucket(162, 146, { h: 68, prills: 4 }) +
      KL.svg.arrow(238, 112, 198, 112, AMBER, 3) +
      D.thermo(276, 72, 74, 0.25) +
      KL.svg.t(200, 188, 'Tan thu nhiệt nên nước lạnh', 'Dissolving absorbs heat', { size: 22, weight: 700, fill: INK });
    return wrapSvg(400, 224, b);
  }

  function figKey(kind) {
    var b = D.rect(0, 0, 96, 72, SOFT_BG, '#cbd5e1', 1.4, 10);
    if (kind === 1) {
      b += D.dot(36, 36, 8, WHITE, SLATE, 1.5) + D.dot(60, 36, 8, WHITE, SLATE, 1.5) +
        KL.svg.arrow(26, 36, 12, 36, AMBER, 2.2) + KL.svg.arrow(70, 36, 84, 36, AMBER, 2.2);
    } else if (kind === 2) {
      b += D.bucket(42, 60, { topW: 44, botW: 32, h: 36 }) + D.thermo(74, 16, 44, 0.25);
    } else {
      b += D.bag(48, 14, 48, 44);
    }
    return wrapSvg(96, 72, b);
  }

  var lesson = {
    id: 'c8-urea-cold',
    version: 1,
    subject: 'chemistry',
    grade: 8,
    minutes: 30,
    title: q('Pha phân urea: sao xô nước lạnh ngắt?', 'Mixing urea: why does the bucket go cold?'),
    summary: q('Bài mở rộng hoá học lớp 8 khám phá vì sao khuấy phân urea lại làm cả xô nước lạnh đi.',
      'Grade 8 chemistry extension exploring why stirring urea fertilizer makes a bucket of water go cold.'),
    terms: [
      q('dung dịch', 'solution'),
      q('chất tan', 'solute'),
      q('dung môi', 'solvent'),
      q('quá trình thu nhiệt', 'endothermic process')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Nhà vườn Tám 65', verified: '2026-12-31',
        title: q('Hoà phân urea tưới cây mới trồng', 'Dissolving urea to water young plants (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=PvqBv-RqcVQ'
      },
      {
        kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-31',
        title: q('Vì sao chất rắn tan làm nước lạnh? (tiếng Anh)', 'The chemistry of cold packs'),
        url: 'https://www.youtube.com/watch?v=hVh-bpAv4_E'
      }
    ],
    steps: {
      hook: {
        title: q('Không có cục đá nào, cái lạnh ở đâu ra?', 'No ice cubes anywhere, so where does the chill come from?'),
        scenario: q('Trưa nắng, bác Sáu xách xô nước ra gốc xoài, đổ vô mấy vốc phân urea trắng tròn rồi khuấy. Hạt phân tan mau. Bác chạm vô thành xô, giật mình: nước đang âm ấm mà giờ lạnh như vừa thả đá. Con đứng coi, hỏi: không có cục đá nào, cái lạnh ở đâu ra vậy bác?',
          'At sunny noon, Uncle Sau carries a bucket of water to the mango tree, pours in handfuls of white urea beads and stirs. They dissolve fast. Touching the bucket, he is surprised: warm water just turned ice-cold. With no ice at all, where did the cold come from?'),
        figure: {
          svg: figHook(),
          alt: q('Bao phân UREA cạnh xô nước xám có hạt trắng đang tan và nhiệt kế cột đỏ hạ thấp.',
            'A white UREA bag beside a gray bucket of water with dissolving beads and a low red thermometer.')
        },
        prompt: q('Theo con, vì sao xô nước lại trở nên lạnh ngắt ngay khi các hạt phân urea tan ra?',
          'Why do you think the bucket of water turns cold right as the urea grains dissolve?'),
        options: [
          { text: q('Hạt phân urea vốn được cất trong kho đông lạnh nên mang hơi lạnh truyền sang nước', 'Urea beads were stored in a freezer so they carry coldness straight into the water') },
          { text: q('Việc tách hạt phân để tan lấy bớt nhiệt của chính xô nước làm nước hạ nhiệt độ', 'Separating urea molecules to dissolve takes heat from the water so its temperature drops') },
          { text: q('Khi khuấy nhanh, chiếc que gỗ hút hết hơi ấm trong xô nước bay ra ngoài không khí', 'Fast stirring makes the wooden stick pull all warmth from the water into the air') }
        ],
        answer: 1,
        reveal: q('Cái lạnh không chui ra từ hạt phân đâu. Để các phân tử urea tách rời nhau rồi tan vào dung môi nước, quá trình này lấy bớt nhiệt của chính xô nước nên nước lạnh đi. Cùng vào phòng thử xem nhé.',
          'Coldness does not leak out of the beads. Separating urea molecules to dissolve takes heat from the water itself, making the bucket cool down. Let us explore this in the lab.')
      },
      explore: {
        title: q('Phòng thử: xô nước pha phân urea', 'Lab: mixing urea in the bucket'),
        intro: q('Trò đầu dùng xô mẫu giả sử (100 g urea hoà vô 1 lít nước 28 °C, hạ còn 22 °C); con đoán mỗi thay đổi làm nước ấm hay lạnh hơn. Trò sau đọc sáu dấu hiệu quanh bao và xô phân.',
          'The first game uses a supposed bucket (100 g urea in 1 L at 28 °C, dropping to 22 °C); predict warmer or colder. The second reads six clues around the urea bag and bucket.'),
        widget: 'c8-urea-cold/lab',
        tasks: [
          {
            id: 'c8ul-t1', auto: true,
            text: q('Trò "Nước lạnh hơn hay ấm hơn?": đoán đúng ngay lần đầu ở 4 câu.',
              'Game "Is the water colder or warmer?": get 4 cases right on the first try.')
          },
          {
            id: 'c8ul-t2', auto: true,
            text: q('Trò "Dấu này nói gì?": đoán đúng ngay lần đầu ở 4 câu.',
              'Game "What does this clue say?": get 4 cases right on the first try.')
          }
        ]
      },
      why: {
        title: q('Vì sao pha urea làm nước lạnh đi?', 'Why does dissolving urea cool water?'),
        blocks: [
          {
            type: 'chain',
            items: [
              {
                svg: figChain1(),
                alt: q('Các hạt tròn trắng xếp sát nhau thành khối tinh thể phân tử urea bám chặt.',
                  'White circles packed tightly in a crystal grid showing urea molecules holding together.'),
                text: q('Hạt urea là tinh thể có các phân tử bám vào nhau rất chặt.',
                  'Urea grains are crystals whose molecules cling tightly to one another.')
              },
              {
                svg: figChain2(),
                alt: q('Hai phân tử trắng tách xa nhau với hai mũi tên cam chỉ cần năng lượng để rời nhau.',
                  'Two white molecules pulling apart with orange arrows showing energy needed to separate.'),
                text: q('Muốn tan ra, chúng cần năng lượng để rời nhau; phần trả lại khi bám nước ít hơn.',
                  'To dissolve, molecules need energy to separate, returning less energy when joining water.')
              },
              {
                svg: figChain3(),
                alt: q('Mũi tên cam chỉ nhiệt đi từ xô nước vào quá trình tan khiến cột đỏ nhiệt kế hạ xuống.',
                  'An orange arrow showing heat leaving bucket water into dissolving while the thermometer drops.'),
                text: q('Phần thiếu lấy từ nhiệt xô nước nên nước lạnh đi; đó là quá trình thu nhiệt.',
                  'The missing energy comes from bucket water, cooling it in an endothermic process.')
              }
            ]
          },
          {
            type: 'figure',
            svg: figRealNum(),
            alt: q('Hai con số thật: 100 lít nước ở 20 °C hoà tan tới 105 kg urea; pha cốt thực tế chỉ 25–30 kg cho 100 lít dung dịch.',
              'Two real numbers: 100 L water at 20 °C dissolves up to 105 kg urea; practical stock mix is 25–30 kg per 100 L.')
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 1: Hạt phân vốn đã lạnh sẵn', 'Myth 1: The urea grains were already cold'),
            text: q('Nếu đo nhiệt độ hạt urea khô trong bao thì nó bằng đúng nhiệt độ không khí xung quanh, không hề lạnh sẵn.',
              'Dry urea grains inside the bag sit at the exact same temperature as the surrounding air.')
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 2: Cái lạnh từ hạt chui ra nước', 'Myth 2: Coldness leaked from grains into water'),
            text: q('Không có "chất lạnh" nào chui ra cả; chính nhiệt từ xô nước đi vào việc tách các phân tử hạt phân nên nước hạ nhiệt.',
              'No cold substance leaks out; heat flows from the water into separating the molecules, cooling the water.')
          },
          {
            type: 'callout',
            kind: 'warning',
            title: q('An toàn với phân bón', 'Fertilizer safety'),
            text: q('Pha phân là việc của người lớn, có găng tay; không nếm, không nhúng tay, không để gần mắt; cất phân xa đồ ăn.',
              'Mixing fertilizer is for adults wearing gloves; never taste, dip hands or bring near eyes; store away from food.')
          },
          {
            type: 'check',
            question: {
              id: 'c8ul-c1',
              skill: 'c8-ul-why',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Giả sử bác Sáu đổ rất nhiều urea một lượt; khuấy hoài đáy xô vẫn còn hạt; để xô ngoài nắng nửa giờ rồi khuấy lại thì tan hết. Vì sao?',
                'Suppose Uncle Sau pours lots of urea at once; stirring leaves grains at the bottom, yet after half an hour in the sun, stirring dissolves all. Why?'),
              figure: {
                svg: figC1(),
                alt: q('Xô bên trái còn hạt trắng dưới đáy, mũi tên sang xô bên phải phơi dưới nắng thì trong suốt hết hạt.',
                  'Left bucket with white grains on bottom, arrow to right bucket under the sun now completely clear.')
              },
              options: [
                {
                  text: q('Vì ánh nắng làm hạt urea đáy xô bốc hơi thành khí bay hết trong nửa giờ', 'Because sunlight turns the leftover bottom urea grains into gas in half an hour'),
                  feedback: q('Hạt nằm dưới đáy nước thì có bay lên trời được không? Con tìm thứ khác đã đổi trong xô?', 'Can grains lying under water fly off into the air? What else has changed in the bucket?')
                },
                {
                  text: q('Vì để yên nửa giờ làm lượng nước trong xô tự tăng gấp đôi nên đủ chỗ chứa thêm hạt phân', 'Because letting the bucket sit for half an hour doubles the water volume to fit extra grains'),
                  feedback: q('Để ngoài nắng thì nước nhiều lên hay vơi đi? Vậy lời này còn đứng được không?', 'Left in the sun, does water increase or shrink? So can this idea still stand?')
                },
                {
                  text: q('Vì nước lạnh đi nên urea tan ít hơn; phơi nắng ấm lên thì nước hoà tan thêm được', 'Cooling lowered solubility so less dissolved; warming in the sun let the rest dissolve'),
                  correct: true,
                  feedback: q('Nước lạnh có độ tan urea thấp hơn; khi phơi nắng nước ấm lại, độ tan tăng nên phần hạt còn lại tan hết.', 'Cold water holds less dissolved urea; warming in the sun raises solubility so the remaining grains dissolve.')
                },
                {
                  text: q('Vì ánh nắng biến các hạt urea không tan thành muối ăn nên chỉ cần khuấy nhẹ vài vòng là tan ngay', 'Because sunlight turns undissolved urea beads into table salt that vanishes with a light stir'),
                  feedback: q('Nắng có đổi được chất này thành chất khác trong xô không? Nắng làm đổi điều gì của nước?', 'Can sunshine turn this substance into another one? What does it change about the water?')
                }
              ],
              explain: q('Khi đổ nhiều urea cùng lúc, quá trình thu nhiệt làm nước lạnh hẳn đi nên độ tan giảm và hạt tan chậm. Để ngoài nắng nước ấm trở lại, độ tan urea tăng nên khuấy lại là tan hết.',
                'Pouring lots of urea chills the water sharply, lowering solubility. Warming in the sun raises water temperature and solubility so the leftover grains dissolve completely.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'c8ul-c2',
              skill: 'c8-ul-act',
              type: 'mcq',
              kind: 'real-world',
              prompt: q('Giả sử nhóm con muốn biết muối ăn có làm nước lạnh đi như urea không. Cách thử nào đáng tin nhất?',
                'Suppose your group wants to check whether table salt cools water like urea. Which test is most reliable?'),
              figure: {
                svg: figC2(),
                alt: q('Hai li nước giống nhau: bên trái ghi Muối ăn, bên phải ghi Urea để so sánh nhiệt độ.',
                  'Two identical cups of water labeled Table salt on the left and Urea on the right.')
              },
              options: [
                {
                  text: q('Hai li 200 g nước cùng nhiệt độ, 20 g muối và 20 g urea người lớn cân, khuấy đều, đo mỗi 10 giây, 3 lần', 'Two equal 200 g cups, 20 g salt vs 20 g adult-weighed urea, same stir, log every 10 s, 3 trials'),
                  correct: true,
                  feedback: q('Giữ giống lượng nước, khối lượng chất tan, nhiệt độ đầu, cách khuấy và đo bằng nhiệt kế 3 lần cho kết quả khách quan.', 'Matching water, solute mass, starting temperature and stirring while logging with a thermometer 3 times makes a fair test.')
                },
                {
                  text: q('Khuấy một ít muối ăn vào li nước rồi nhúng ngón tay vào thấy hơi mát là đủ kết luận muối giống urea', 'Stir some table salt into a cup of water and dip a finger in; feeling slightly cool proves salt matches urea'),
                  feedback: q('Cảm giác tay rất dễ sai và không hề đo song song với urea thì làm sao so sánh được?', 'Finger feel is unreliable and gives no side-by-side measurement against urea.')
                },
                {
                  text: q('Pha li muối ăn bằng nước ấm còn li phân urea pha bằng nước nguội rồi xem sau hai phút li nào lạnh hơn', 'Mix the salt cup with warm water and the urea cup with cool water, then check which feels colder after two minutes'),
                  feedback: q('Hai li khởi đầu có giống nhau không? Nếu cuối cùng lạnh khác nhau thì do đâu?', 'Did the two cups start the same? If they end up different, what caused it?')
                },
                {
                  text: q('Bỏ 5 g muối ăn vào li thứ nhất và 50 g phân urea vào li thứ hai rồi đo nhiệt độ sau khi khuấy đều', 'Put 5 g of table salt in the first cup and 50 g of urea in the second cup, then measure temperatures after stirring'),
                  feedback: q('Khối lượng hai chất chênh nhau tới mười lần thì làm sao so công bằng mức làm lạnh của từng chất?', 'Using ten times more urea than salt spoils the comparison of how strongly each cools water.')
                }
              ],
              explain: q('Muốn so công bằng, phải dùng hai li cùng 200 g nước cùng nhiệt độ đầu, cùng khối lượng 20 g muối ăn và 20 g urea (do người lớn cân), khuấy giống nhau, đo nhiệt kế mỗi 10 giây và lặp lại 3 lần.',
                'A fair test matches 200 g water, starting temperature, 20 g mass (adult-weighed urea) and stirring, logging temperatures every 10 s across 3 trials.')
            }
          }
        ]
      },
      practice: {
        title: q('Luyện tập về hoà tan và thu nhiệt', 'Practice with dissolving and heat'),
        questions: [
          {
            id: 'c8ul-p1',
            skill: 'c8-ul-why',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Giả sử thợ hồ thả vôi sống vô nước thì thùng nóng lên, còn bác Sáu thả urea vô nước thì xô lạnh đi. Hai việc khác nhau ở đâu?',
              'Suppose a builder adds quicklime to water and the tub heats up, while Uncle Sau adds urea and the bucket cools down. How do they differ?'),
            figure: {
              svg: figP1(),
              alt: q('Thùng vôi sống bên trái có nhiệt kế cột đỏ dâng cao, xô urea bên phải có nhiệt kế cột đỏ hạ thấp.',
                'Left quicklime tub with a high red thermometer column beside a right urea bucket with a low red column.')
            },
            options: [
              {
                text: q('Vôi sống tan làm giảm khối lượng nước còn phân urea tan làm tăng khối lượng nước trong xô', 'Quicklime reduces the water’s total mass while dissolving urea increases the total mass in the bucket'),
                feedback: q('Cho thêm chất vô thì cả thùng nặng lên hay nhẹ đi? Lời này có nói gì về nóng, lạnh không?', 'When something is added, does a tub get heavier or lighter? Does this idea explain hot and cold at all?')
              },
              {
                text: q('Vôi sống phản ứng với nước và toả nhiệt ra; còn urea tan thì thu nhiệt của nước', 'Quicklime reacts with water and releases heat, while dissolving urea absorbs heat from water'),
                correct: true,
                feedback: q('Một bên là phản ứng toả nhiệt làm nước nóng lên, bên kia là quá trình thu nhiệt lấy nhiệt của nước.', 'One releases heat into the water, while the other absorbs heat from the water.')
              },
              {
                text: q('Vôi sống luôn lấy nhiệt từ ánh nắng mặt trời, còn urea lấy cái lạnh từ bóng râm gốc xoài', 'Quicklime pulls heat from bright sunlight while urea absorbs coolness from the mango tree’s shade'),
                feedback: q('Nếu làm cả hai việc trong nhà mát thì kết quả có đổi không?', 'If both jobs were done indoors in the shade, would the results change?')
              },
              {
                text: q('Vôi sống là chất lỏng sẵn nên không cần tách hạt, còn urea là chất khí ép chặt thành viên', 'Quicklime is already a liquid needing no separation while urea is a compressed gas inside beads'),
                feedback: q('Con nhớ lại coi: vôi sống và urea lúc chưa bỏ vô nước là rắn, lỏng hay khí?', 'Think back: before going into water, are quicklime and urea solid, liquid or gas?')
              }
            ],
            explain: q('Thả vôi sống vào nước xảy ra phản ứng hoá học toả nhiệt nên thùng nóng lên. Ngược lại, hoà tan phân urea là quá trình thu nhiệt, lấy nhiệt của nước nên xô lạnh đi.',
              'Quicklime reacts with water and releases heat, warming the tub. Dissolving urea is an endothermic process that absorbs heat from the water, cooling the bucket.')
          },
          {
            id: 'c8ul-p2',
            skill: 'c8-ul-why',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Giả sử bạn Thư nói: "Nước pha urea lạnh ngắt là phân đã hư, đạm bay hết rồi, phải đổ bỏ." Nhận xét nào đúng?',
              'Suppose Thu says: "Cold urea water means the fertilizer spoiled and all nitrogen escaped, so dump it out." Which reply is right?'),
            figure: {
              svg: figP2(),
              alt: q('Xô dung dịch urea trong suốt cạnh nhiệt kế cột đỏ hạ thấp hỏi nước lạnh có phải phân đã hư không.',
                'A clear urea bucket next to a low red thermometer asking whether cold water means spoiled fertilizer.')
            },
            options: [
              {
                text: q('Bạn Thư đúng, vì nước lạnh chứng tỏ phần phân đạm đã biến mất khỏi xô', 'Thu is right, because cold water proves the nitrogen has vanished from the bucket'),
                feedback: q('Khi cân cả xô sau khi tan, khối lượng phân có mất đi gam nào không?', 'If you weigh the bucket after dissolving, did a single gram of fertilizer disappear?')
              },
              {
                text: q('Bạn Thư nói đúng một nửa, vì một nửa lượng phân đạm đã bay hơi ra ngoài gây ra cảm giác lạnh', 'Thu is half right, because half the nitrogen evaporated into the air and caused the sudden chill'),
                feedback: q('Nếu một nửa phân bay mất thì cân cả xô sẽ thấy gì?', 'If half the fertilizer flew away, what would the scale show for the whole bucket?')
              },
              {
                text: q('Bạn Thư nói sai, vì nước chỉ lạnh khi gặp trời mưa còn pha lúc trưa nắng thì nước phải nóng lên', 'Thu is wrong, because urea water only turns cold in rainy weather and heats up at sunny noon'),
                feedback: q('Bác Sáu pha lúc nào trong ngày, và xô nước ra sao? Có khớp với lời này không?', 'At what time of day did Uncle Sau mix it, and how did the bucket feel? Does that fit this idea?')
              },
              {
                text: q('Bạn Thư sai: nước lạnh do urea đang tan thu nhiệt, còn phân vẫn ở đủ trong dung dịch', 'Thu is wrong: cooling only shows urea is dissolving, while all urea stays in solution'),
                correct: true,
                feedback: q('Lạnh đi là dấu hiệu bình thường của quá trình thu nhiệt khi urea tan, chất tan vẫn còn nguyên trong dung dịch.', 'Cooling is the normal sign of urea dissolving endothermically while staying completely in solution.')
              }
            ],
            explain: q('Nước lạnh đi chỉ chứng tỏ các phân tử urea đang tách rời để hoà tan và lấy nhiệt của nước. Lượng phân đạm vẫn nằm đủ trong dung dịch, hoàn toàn không bị hư hay bay mất.',
              'Cooling simply shows urea is dissolving and drawing heat from the water. All the urea remains in the solution and is not spoiled.')
          },
          {
            id: 'c8ul-p3',
            skill: 'c8-ul-why',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Giả sử pha hai mẻ giống nhau: một mẻ đựng trong thùng xốp có nắp, một mẻ trong thau nhôm mỏng để hở. Nửa giờ sau bên nào lạnh hơn, vì sao?',
              'Suppose two identical mixes sit in a lidded foam box and an open thin aluminum basin. Half an hour later, which stays colder and why?'),
            figure: {
              svg: figP3(),
              alt: q('Thùng xốp trắng có nắp bên trái và thau nhôm mỏng để hở miệng bên phải.',
                'A lidded white foam box on the left and an open thin aluminum basin on the right.')
            },
            options: [
              {
                text: q('Thùng xốp lạnh hơn, vì xốp dẫn nhiệt kém và có nắp nên nhiệt bên ngoài truyền vào chậm hơn', 'The foam box stays colder, because foam conducts heat poorly and the lid slows outside heat entering'),
                correct: true,
                feedback: q('Xốp cách nhiệt tốt hơn nhôm mỏng và nắp đậy hạn chế không khí ấm tiếp xúc mặt nước.', 'Foam insulates far better than thin metal, and the lid limits warm air reaching the liquid.')
              },
              {
                text: q('Thau nhôm lạnh hơn, vì kim loại nhôm sờ tay thấy mát nên tự tạo thêm hơi lạnh cho nước phân', 'The aluminum basin stays colder, because metal feels cool to touch and creates extra chill inside'),
                feedback: q('Sờ thấy mát có phải là vật tự làm ra cái lạnh không? Nhôm cho nhiệt đi qua mau hay chậm?', 'Does feeling cool mean a thing makes cold? Does heat pass through aluminum fast or slowly?')
              },
              {
                text: q('Hai bên lạnh y hệt nhau, vì lượng urea và lượng nước pha ban đầu ở hai bên hoàn toàn bằng nhau', 'Both stay equally cold, because both started with the exact same amounts of urea and water'),
                feedback: q('Lúc đầu hai mẻ như nhau; nửa giờ sau, nhiệt ngoài trời đi vô hai bên có như nhau không?', 'They start the same; over half an hour, does outside heat enter both equally?')
              },
              {
                text: q('Thau nhôm lạnh hơn, vì để hở miệng giúp ánh nắng chiếu thẳng xuống giữ cho phân tan lạnh lâu hơn', 'The aluminum basin stays colder, because leaving it open lets sunlight shine in and keep it cold longer'),
                feedback: q('Nắng chiếu vô nước thì làm nước ấm lên hay lạnh đi?', 'When sunshine falls on water, does the water get warmer or colder?')
              }
            ],
            explain: q('Thùng xốp có nắp giữ lạnh lâu hơn nhiều so với thau nhôm mỏng để hở, vì xốp dẫn nhiệt kém và nắp chặn bớt không khí ấm nên nhiệt từ bên ngoài truyền vào dung dịch rất chậm.',
              'The lidded foam box stays colder because foam conducts heat poorly and the lid slows warm air from transferring outside heat into the chilled solution.')
          },
          {
            id: 'c8ul-p4',
            skill: 'c8-ul-act',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Giả sử 100 kg nước tan nhiều nhất 105 kg urea ở 20 °C và 84 kg ở 10 °C. Thùng có 20 kg nước bão hoà ở 20 °C, lạnh xuống 10 °C. Kết tinh mấy kg urea?',
              'Suppose 100 kg water dissolves at most 105 kg urea at 20 °C and 84 kg at 10 °C. A tub with 20 kg water is saturated at 20 °C, then cools to 10 °C. How many kg crystallize?'),
            figure: {
              svg: figP4(),
              alt: q('Bốn thẻ dữ kiện: 20 °C tan 105 kg, 10 °C tan 84 kg, trong 100 kg nước, thùng có 20 kg nước.',
                'Four data tiles: 20 °C 105 kg, 10 °C 84 kg, per 100 kg water, 20 kg tub.')
            },
            unit: q('kg', 'kg'),
            answer: 4.2,
            tolerance: 0,
            commonErrors: [
              {
                value: 21,
                feedback: q('Số này tính cho bao nhiêu kg nước? Trong thùng có bao nhiêu kg nước?', 'How many kg of water is that number for? How many kg of water are in the tub?')
              },
              {
                value: 16.8,
                feedback: q('Số này là phần còn tan hay phần tách ra? Đề hỏi phần nào?', 'Is that the part still dissolved or the part that came out? Which one is asked for?')
              },
              {
                value: 37.8,
                feedback: q('Lúc lạnh xuống, nước giữ thêm hay giữ bớt urea? Vậy hai số này nên cộng hay làm gì?', 'When it cools, does water hold more urea or less? So should these two numbers be added?')
              }
            ],
            hint: q('Với 100 kg nước, chỗ urea nào không còn chỗ tan nữa? Thùng này bằng mấy phần của 100 kg nước?', 'For 100 kg of water, how much urea no longer fits? What share of 100 kg is this tub?'),
            wrongFeedback: q('Chưa khớp. Con thử hỏi: đề cho số của 100 kg nước, còn thùng này có bao nhiêu nước?', 'Not yet. Ask: the data are for 100 kg of water, so how much water is in this tub?'),
            explain: q('Trong 100 kg nước, khi hạ từ 20 °C xuống 10 °C lượng urea kết tinh là 105 − 84 = 21 kg. Với 20 kg nước, lượng kết tinh là 21 × 20 : 100 = 4,2 kg.',
              'Per 100 kg water cooling from 20 °C to 10 °C, 105 − 84 = 21 kg crystallizes. For 20 kg water, 21 × 20 / 100 = 4.2 kg crystallizes.')
          },
          {
            id: 'c8ul-p5',
            skill: 'c8-ul-act',
            type: 'order',
            kind: 'explain',
            prompt: q('Sắp năm chặng của một lần pha phân urea đúng cách theo đúng thứ tự từ lúc chuẩn bị tới khi đem tưới.',
              'Put these five stages of mixing urea properly in order from preparation to watering.'),
            figure: {
              svg: figP5(),
              alt: q('Năm ô số trống từ 1 tới 5 nối bằng mũi tên để học sinh tự xếp thứ tự.',
                'Five empty numbered boxes from 1 to 5 linked by arrows for ordering.')
            },
            items: [
              { text: q('Đong đủ lượng nước sạch vào thùng pha', 'Measure the full amount of clean water into the tub') },
              { text: q('Rải hạt urea từ từ, vừa rải vừa khuấy đều', 'Sprinkle urea beads slowly while stirring steadily') },
              { text: q('Nhiệt kế trong thùng tụt xuống do quá trình thu nhiệt', 'The thermometer in the tub drops as dissolving cools it') },
              { text: q('Chờ dung dịch ấm dần trở lại gần như lúc đầu', 'Wait for the solution to warm back near starting temperature') },
              { text: q('Soi đáy thùng không còn hạt rồi mới đem tưới cây', 'Check that no grains remain on the bottom before watering') }
            ],
            hint: q('Con thử đi theo từng việc: việc này xong rồi thì việc nào mới làm được?', 'Follow the jobs one by one: once this is done, what can be done next?'),
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            explain: q('Đong đủ nước vào thùng trước, rồi rải urea từ từ và khuấy đều. Khi phân tan nhiệt kế tụt xuống; chờ dung dịch ấm gần như lúc đầu và soi đáy hết hạt rồi mới đem tưới.',
              'Measure water first, sprinkle urea while stirring, watch the thermometer drop, wait for it to warm back up, and check no grains remain before watering.')
          },
          {
            id: 'c8ul-p6',
            skill: 'c8-ul-act',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử bảng có bốn chất thí nghiệm ở lớp: nước lạnh đi 1 tới 12 °C, giá 3 000 tới 25 000 đồng. Cần lạnh đi ít nhất 8 °C và không quá 10 000 đồng. Chọn chất nào?',
              'Suppose the table lists four class test items: cooling 1 to 12 °C and price 3,000 to 25,000 VND. Need at least 8 °C cooling and at most 10,000 VND. Which item fits?'),
            figure: {
              svg: figP6(),
              alt: q('Bảng bốn chất A, B, C, D với hai cột Giảm (°C) và Giá (đồng).',
                'Table of four items A, B, C and D with temperature drop (°C) and price columns.')
            },
            options: [
              {
                text: q('Chất A, vì làm nước lạnh đi 12 °C là giảm nhiệt độ mạnh nhất trong bảng', 'Item A, because cooling by 12 °C is the strongest temperature drop in the table'),
                feedback: q('Chất A giá bao nhiêu? Có nằm trong số tiền cho phép không?', 'What does item A cost? Is that within the budget?')
              },
              {
                text: q('Chất B, vì giá chỉ 3 000 đồng là tiết kiệm nhất trong cả bốn chất', 'Item B, because 3,000 VND is the cheapest option among all four items'),
                feedback: q('Chất B làm nước lạnh đi mấy độ? Tới mức ít nhất chưa?', 'How many degrees does item B cool the water? Does it reach the minimum?')
              },
              {
                text: q('Chất C, vì giảm 10 °C (đạt từ 8 °C) và giá 8 000 đồng (không quá 10 000 đồng)', 'Item C, because a 10 °C drop meets 8 °C and 8,000 VND stays under 10,000 VND'),
                correct: true,
                feedback: q('Chất C thoả đồng thời cả hai yêu cầu: giảm ít nhất 8 °C và giá tối đa 10 000 đồng.', 'Item C meets both limits at once: at least 8 °C cooling and at most 10,000 VND.')
              },
              {
                text: q('Chất D, vì mức lạnh 3 °C và giá 15 000 đồng đều nằm ở khoảng giữa bảng', 'Item D, because 3 °C cooling and 15,000 VND price sit near the middle of the table'),
                feedback: q('Con so từng số của chất D với hai yêu cầu: số nào đạt?', 'Compare each number of item D with the two needs: which one passes?')
              }
            ],
            explain: q('Chỉ chất A (12 °C) và C (10 °C) đạt mức lạnh ít nhất 8 °C, nhưng chất A giá tới 25 000 đồng. Vậy chỉ chất C (10 °C, 8 000 đồng) đạt cả hai yêu cầu.',
              'Only Item A (12 °C) and Item C (10 °C) cool by at least 8 °C, and A costs 25,000 VND. Only Item C (10 °C, 8,000 VND) meets both limits.')
          }
        ]
      },
      apply: {
        title: q('Áp dụng ngoài vườn và ở lớp', 'Apply it in the garden and class'),
        intro: q('Ba tình huống giả sử dưới đây giúp con kiểm tra bao phân lạ, so tốc độ tan công bằng và giữ an toàn khi có xô phân bón.',
          'These three supposed cases ask you to check an unknown bag, compare dissolving speed fairly and stay safe around fertilizer.'),
        questions: [
          {
            id: 'c8ul-a1',
            skill: 'c8-ul-why',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử hai xô cùng lượng nước và cùng lượng hạt trắng từ hai bao: xô phải lạnh hẳn và trong suốt, xô trái không lạnh và còn nhiều hạt đáy. Nghi gì, kiểm sao?',
              'Suppose two buckets get equal water and white beads from two bags: the right turns cold and clear, while the left stays warm with bottom grains. What to suspect and check?'),
            figure: {
              svg: figA1(),
              alt: q('Xô trái có hạt đọng đáy và cột nhiệt kế cao, xô phải trong suốt và cột nhiệt kế hạ thấp.',
                'Left bucket with bottom grains and high thermometer beside right clear bucket with low thermometer.')
            },
            options: [
              {
                text: q('Nghi nước ở xô trái chưa đủ sạch; chỉ cần đổi sang nước giếng khác đổ vào xô trái mà không cần kiểm tra bao phân', 'Suspect the left bucket’s water is dirty; just swap in water from another well without testing either bag'),
                feedback: q('Hai xô lấy nước cùng một chỗ; vậy thứ gì ở hai xô mới khác nhau?', 'Both buckets got water from the same place; so what is different between them?')
              },
              {
                text: q('Nghi bao trái không phải urea hoặc bị trộn; nhờ người lớn cân đều hai mẫu, pha cùng nước, đo nhiệt và lọc cân cặn', 'Suspect the left bag is not pure urea; have an adult mix equal weighed samples, log temperature and weigh residue'),
                correct: true,
                feedback: q('Đo song song nhiệt độ và lọc cân phần cặn không tan trên hai mẫu cân đều giúp kiểm chứng rõ ràng và an toàn.', 'Weighing equal samples, logging temperature and filtering any insoluble residue tests both bags fairly and safely.')
              },
              {
                text: q('Nghi người khuấy xô trái khuấy ngược chiều kim đồng hồ nên hạt không chịu tan; chỉ cần khuấy xuôi chiều là hết hạt', 'Suspect the left bucket was stirred counterclockwise so grains refused to dissolve; simply stir clockwise instead'),
                feedback: q('Khuấy một li muối ngược chiều thì muối có tan không? Con thử nhớ lại lúc ở bếp?', 'If you stir salt water the other way round, does the salt still dissolve? Think of the kitchen?')
              },
              {
                text: q('Nghi bao phân bên trái được phơi ngoài trời nắng lâu hơn nên không thể làm lạnh nước; chỉ cần bỏ bao vào bóng râm một ngày', 'Suspect the left bag sat in the sun longer so it lost its cooling power; just keep the bag in shade for a day'),
                feedback: q('Cứ cho là bao trái bị nắng; chuyện đó có làm hạt nằm hoài dưới đáy không?', 'Suppose the left bag sat in the sun; would that keep the grains lying on the bottom?')
              }
            ],
            explain: q('Bao bên trái không làm lạnh nước và để lại nhiều hạt không tan gợi ý đó không phải urea hoặc bị trộn chất khác. Nhờ người lớn cân cùng khối lượng hai mẫu, pha cùng nước, đo nhiệt độ và lọc cân phần không tan để kiểm chứng.',
              'No cooling plus leftover bottom grains suggests the left bag is not urea or is mixed with something else. Have an adult weigh equal samples in equal water, measure temperature and filter-weigh any residue.')
          },
          {
            id: 'c8ul-a2',
            skill: 'c8-ul-act',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Giả sử nhóm con muốn biết hạt to hay hạt nghiền nhỏ tan mau hơn. Cách so nào công bằng nhất?',
              'Suppose your group wants to test whether coarse grains or crushed grains dissolve faster. Which test is fairest?'),
            figure: {
              svg: figA2(),
              alt: q('Bên trái là các hạt tròn to, bên phải là các hạt tròn nhỏ li ti để so tốc độ tan.',
                'Large white grains on the left compared with tiny crushed grains on the right.')
            },
            options: [
              {
                text: q('Bỏ hạt nghiền nhỏ vào li nước nóng 60 °C còn hạt to vào li nước lạnh 15 °C rồi xem li nào tan hết trước', 'Put crushed grains into hot 60 °C water and coarse grains into cold 15 °C water, then see which clears first'),
                feedback: q('Hai li khác nhau mấy thứ? Li tan trước là nhờ thứ nào?', 'How many things differ between the cups? Which one made a cup finish first?')
              },
              {
                text: q('Cho 30 g hạt to vào li nhỏ 100 g nước và 10 g hạt nghiền nhỏ vào li lớn 300 g nước rồi bấm giờ đo', 'Put 30 g coarse grains in 100 g water and 10 g crushed grains in 300 g water, then time both cups'),
                feedback: q('Hai li có cùng lượng hạt và cùng lượng nước không? Vậy so được gì?', 'Do both cups have the same grains and the same water? So what can be compared?')
              },
              {
                text: q('Khuấy thật mạnh li hạt nghiền nhỏ liên tục còn li hạt to để đứng yên hoàn toàn trên bàn xem bên nào nhanh hơn', 'Stir the crushed-grain cup nonstop while leaving the coarse-grain cup completely still on the table'),
                feedback: q('Một li được khuấy, một li không; con đang so cỡ hạt hay so chuyện khuấy?', 'One cup is stirred and one is not; are you comparing grain size or stirring?')
              },
              {
                text: q('Cùng khối lượng, cùng lượng nước, cùng nhiệt độ đầu, khuấy như nhau, bấm giờ tới lúc hết hạt, làm 3 lần', 'Same mass, same water amount and starting temperature, same stirring, time until clear, repeat 3 times'),
                correct: true,
                feedback: q('Chỉ thay đổi kích thước hạt, giữ giống mọi điều kiện khác và lặp lại 3 lần giúp so sánh công bằng.', 'Holding every other factor constant while varying only grain size across 3 trials gives a fair test.')
              }
            ],
            explain: q('Để so công bằng tốc độ tan của hạt to và hạt nghiền nhỏ, phải giữ giống khối lượng chất tan, lượng nước, nhiệt độ đầu và cách khuấy, bấm giờ tới lúc tan hết và lặp lại 3 lần.',
              'To compare coarse and crushed grains fairly, match solute mass, water amount, starting temperature and stirring, time until clear, and repeat 3 times.')
          },
          {
            id: 'c8ul-a3',
            skill: 'c8-ul-act',
            type: 'open',
            kind: 'explain',
            prompt: q('Em nhỏ chạy lại nói: "Xô nước mát lạnh kìa, cho em thò tay vô nghịch rồi rửa mặt luôn!" Con sẽ trả lời em thế nào?',
              'Your younger sibling runs over and says: "That bucket is ice-cold! Let me dip my hands and splash my face!" What would you say?'),
            figure: {
              svg: figA3(),
              alt: q('Hình vẽ trung tính xô nước pha phân cạnh bao UREA hỏi có nên rửa mặt bằng nước này không.',
                'Neutral drawing of a mixing bucket next to a UREA bag asking whether to wash with it.')
            },
            points: [
              q('Không được: đó là nước phân bón, dính mắt sẽ rát và không được nuốt', 'Do not touch: it is fertilizer water, stings eyes and must not be swallowed'),
              q('Muốn mát thì rửa mặt bằng nước máy sạch; lỡ dính thì xả nước sạch ngay', 'Wash your face with clean tap water; rinse right away if splashed'),
              q('Việc pha phân bón để người lớn làm, trẻ em đứng xa', 'Mixing fertilizer is for adults only; children stay back')
            ],
            model: q('Đừng đụng vô em ơi, đó là nước pha phân bón chứ không phải nước mát đâu; dính mắt rất rát, không được nuốt. Muốn mát thì vô nhà rửa mặt bằng nước máy sạch; lỡ dính mắt thì xả nước sạch 15 phút, báo người lớn liền. Việc pha phân để người lớn làm nhé.',
              'Stop, do not touch it! That is fertilizer water, not clean cool water; it stings eyes and must never be swallowed. Wash your face with clean tap water indoors, and if it gets in your eyes, rinse with clean water for 15 minutes and tell an adult. Leave mixing fertilizer to adults.'),
            explain: q('Nước pha phân bón có thể gây rát mắt, kích ứng da và không được nuốt. Cần ngăn em nhỏ, xả nước sạch ngay nếu lỡ dính, rửa mặt bằng nước máy sạch và để người lớn pha phân.',
              'Fertilizer water can irritate eyes and skin and must not be swallowed. Keep children away, rinse with clean water if splashed, use tap water to cool off, and leave mixing to adults.')
          }
        ],
        mission: q('Thử ở nhà (KHÔNG dùng phân bón): lấy hai li nước cùng nhiệt độ, một li để nguyên, một li khuấy 2 muỗng muối ăn; dùng nhiệt kế đo nước trước khi khuấy, sau 1 phút và sau 10 phút rồi ghi bảng; viết 2 câu so kết quả với xô nước của bác Sáu.',
          'Home check (NO fertilizer): take two cups of water at the same temperature, keep one plain and stir 2 spoons of table salt into the other; measure both with a thermometer before stirring, after 1 min and after 10 min; write 2 sentences comparing your table with Uncle Sau’s bucket.')
      },
      review: {
        title: q('Thẻ nhớ nhanh', 'Quick flashcards'),
        cards: [
          {
            id: 'c8ul-r1',
            front: q('Vì sao đổ phân urea vào xô nước rồi khuấy lại làm nước lạnh đi?', 'Why does stirring urea into a bucket of water make it turn cold?'),
            back: q('Các phân tử urea cần năng lượng để rời nhau khi tan, lấy bớt nhiệt của chính xô nước.', 'Urea molecules need energy to separate when dissolving, taking heat from the water itself.')
          },
          {
            id: 'c8ul-r2',
            front: q('Quá trình làm nước mất bớt nhiệt và hạ nhiệt độ gọi là gì?', 'What do we call a process that absorbs heat from water and lowers its temperature?'),
            back: q('Gọi là quá trình thu nhiệt.', 'It is called an endothermic process.')
          },
          {
            id: 'c8ul-r3',
            front: q('Ở 20 °C, 100 lít nước hoà tan được nhiều nhất khoảng bao nhiêu kg urea?', 'At 20 °C, about how many kg of urea can 100 L of water dissolve at most?'),
            back: q('Nhiều nhất khoảng 105 kg urea; nhưng pha nước cốt thực tế chỉ nên 25–30 kg cho 100 lít dung dịch.', 'At most about 105 kg urea; practical stock mixing uses only 25–30 kg per 100 L of solution.')
          },
          {
            id: 'c8ul-r4',
            front: q('Hạt urea khô nằm trong bao có lạnh hơn không khí xung quanh không?', 'Are dry urea beads inside the bag colder than the surrounding air?'),
            back: q('Không; hạt khô ở đúng nhiệt độ không khí, chỉ khi tan mới thu nhiệt của nước.', 'No; dry beads sit at air temperature and only absorb heat when dissolving.')
          },
          {
            id: 'c8ul-r5',
            front: q('Cần nhớ quy tắc an toàn nào khi nhà có pha phân bón?', 'What safety rule applies whenever fertilizer is mixed at home?'),
            back: q('Để người lớn mang găng pha; không nếm, không nhúng tay, tránh mắt và cất xa đồ ăn.', 'Let adults wearing gloves mix it; never taste, dip hands, get near eyes or store by food.')
          }
        ]
      },
      summary: {
        title: q('Ghi nhớ gọn', 'Key takeaways'),
        figure: {
          svg: figSummary(),
          alt: q('Xô nước pha urea với mũi tên cam chỉ nhiệt đi vào quá trình tan và cột nhiệt kế hạ thấp.',
            'A urea bucket with an orange heat arrow entering dissolving and a low thermometer column.')
        },
        keyPoints: [
          {
            svg: figKey(1),
            alt: q('Hai phân tử trắng tách rời nhau nhờ năng lượng.', 'Two white molecules separating using energy.'),
            text: q('Phân tử urea cần năng lượng để rời nhau khi hoà tan.', 'Urea molecules need energy to separate when dissolving.')
          },
          {
            svg: figKey(2),
            alt: q('Xô nước cạnh nhiệt kế cột đỏ hạ thấp.', 'A bucket of water next to a low red thermometer.'),
            text: q('Quá trình thu nhiệt lấy nhiệt của nước nên cả xô lạnh đi.', 'This endothermic process draws heat from water, cooling the bucket.')
          },
          {
            svg: figKey(3),
            alt: q('Bao phân trắng đặt gọn gàng xa thức ăn.', 'A white fertilizer bag stored safely away from food.'),
            text: q('Pha phân là việc người lớn; luôn tránh tay, mắt và đồ ăn.', 'Adults mix fertilizer; keep away from hands, eyes and food.')
          }
        ],
        links: [
          {
            lesson: 'c8-solutions',
            note: q('Ôn lại dung dịch, chất tan, dung môi và độ tan ở lớp 8.', 'Review solutions, solutes, solvents and solubility in Grade 8.')
          },
          {
            lesson: 'c8-fertilizers',
            note: q('Ôn lại các loại phân bón và hàm lượng dinh dưỡng ở lớp 8.', 'Review fertilizer types and nutrient percentages in Grade 8.')
          }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
