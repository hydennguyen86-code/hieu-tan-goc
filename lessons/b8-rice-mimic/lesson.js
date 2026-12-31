/* Lesson: b8-rice-mimic — Cỏ lồng vực: vì sao cây cỏ này giống lúa tới mức nhổ nhầm? /
 * Barnyard grass: why does this weed look so much like rice?
 * Bài mở rộng phần Quần thể và Quần xã (KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-vc-why: b8vc-c1 b8vc-p1 b8vc-p2 b8vc-p3 b8vc-a1
 * - b8-vc-act: b8vc-c2 b8vc-p4 b8vc-p5 b8vc-p6 b8vc-a2 b8vc-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Dương Văn Chín 2001, Weed Biology and Management, https://doi.org/10.1046/j.1445-6664.2001.00009.x [trích]:
 *   25 cây cỏ lồng vực/m² có thể làm giảm khoảng 50% sản lượng lúa ở Việt Nam.
 * - FAO, https://www.fao.org/agriculture/crops/thematic-sitemap/theme/biodiversity/weeds/listweeds/ech-cru/en/ [trích]:
 *   một cây có thể tạo tới 40 000 hạt; lẫn trong thóc giống là đường lây chính; cổ lá không có màng trắng và tai lá;
 *   lớp nước 2–3 cm kìm được phần lớn hạt cỏ, nhưng một số dạng vẫn nảy mầm dưới nước.
 * - Barrett 1983, Economic Botany, https://link.springer.com/article/10.1007/BF02858881 [trích]:
 *   làm cỏ bằng tay nhiều đời ở châu Á khiến những cây cỏ giống lúa nhất hay sót lại và truyền sang thế hệ sau.
 * - Yamasue 2001, https://doi.org/10.1046/j.1445-6664.2001.00008.x [trích]:
 *   dạng giống lúa trổ bông gần lúc với lúa, vươn lá cao hơn tán lúa, rụng hạt trước khi gặt;
 *   khi thôi nhổ tay, các dạng khác dáng có thể mọc nhiều trở lại.
 * - SubinSin, https://www.youtube.com/watch?v=BU_TeFwR2lQ [xem]:
 *   ra ruộng phân biệt cây cỏ lồng vực và cây lúa qua gân giữa trắng và cổ lá.
 * - Why Not Tho, https://www.youtube.com/watch?v=onWJlbsoY1w [xem]:
 *   giải thích vì sao một thứ cỏ dần giống cây lúa qua nhiều mùa làm cỏ bằng tay.
 * - Kiến thức chung: hạt cỏ lẫn trong bao thóc giống mọc tập trung đúng hàng sạ, và máy xới giữa hàng không nhìn dáng cây.
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', SKY = '#e0f2fe', WATER = '#bae6fd', WATER_DK = '#38bdf8',
    MUD = '#92400e', RICE = '#22c55e', WEED = '#16a34a', AMBER = '#f59e0b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|mm|m²|m|ha|tuần|tháng|giây|lượt|câu|mẩu|cây|hạt)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|mm|m²|m|ha|weeks?|months?|seconds?|rounds?|sentences?|slips?|plants?|seeds?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SLATE, w || 4); }

  function riceClump(cx, by, h, yellow) {
    var col = yellow ? '#eab308' : RICE;
    return path('M' + cx + ',' + by + ' Q' + (cx - 8) + ',' + (by - h * 0.6) + ' ' + (cx - 12) + ',' + (by - h), col, 2.8) +
      path('M' + cx + ',' + by + ' L' + cx + ',' + (by - h - 4), col, 2.8) +
      path('M' + cx + ',' + by + ' Q' + (cx + 8) + ',' + (by - h * 0.6) + ' ' + (cx + 12) + ',' + (by - h), col, 2.8);
  }
  function weedClump(cx, by, h, panicle) {
    var s = path('M' + cx + ',' + by + ' Q' + (cx - 9) + ',' + (by - h * 0.6) + ' ' + (cx - 13) + ',' + (by - h), WEED, 3.8) +
      path('M' + cx + ',' + by + ' Q' + (cx - 9) + ',' + (by - h * 0.6) + ' ' + (cx - 13) + ',' + (by - h), '#ffffff', 1.2) +
      path('M' + cx + ',' + by + ' L' + cx + ',' + (by - h - 4), WEED, 3.8) +
      path('M' + cx + ',' + by + ' L' + cx + ',' + (by - h - 4), '#ffffff', 1.2) +
      path('M' + cx + ',' + by + ' Q' + (cx + 9) + ',' + (by - h * 0.6) + ' ' + (cx + 13) + ',' + (by - h), WEED, 3.8) +
      path('M' + cx + ',' + by + ' Q' + (cx + 9) + ',' + (by - h * 0.6) + ' ' + (cx + 13) + ',' + (by - h), '#ffffff', 1.2);
    if (panicle) {
      var ty = by - h - 16;
      s += path('M' + cx + ',' + (by - h - 2) + ' V' + ty, '#65a30d', 2.2) +
        dot(cx - 4, ty + 4, 2.4, '#84cc16', null) +
        dot(cx + 4, ty + 2, 2.4, '#84cc16', null) +
        dot(cx, ty - 2, 2.6, '#84cc16', null);
    }
    return s;
  }
  function fieldBox(x, y, w, h, opts) {
    opts = opts || {};
    var my = y + h - 22;
    var wy = my - 16;
    var s = rect(x, y, w, h, SKY, LINE, 1.6, 8);
    if (!opts.dry) {
      s += rect(x + 1, wy, w - 2, 16, WATER, null);
      s += path('M' + (x + 1) + ',' + wy + ' H' + (x + w - 1), WATER_DK, 1.8);
    }
    s += rect(x + 1, my, w - 2, 21, MUD, null);
    if (opts.mound) {
      s += '<path d="M' + (x + Math.round(w * 0.5)) + ',' + my + ' Q' + (x + Math.round(w * 0.74)) + ',' + (wy - 18) + ' ' + (x + w - 8) + ',' + my + ' Z" fill="' + MUD + '"/>';
    }
    if (opts.sunArrows) {
      s += go(x + 42, y + 12, x + 42, y + 40, AMBER, 3.2) +
        go(x + Math.round(w / 2), y + 12, x + Math.round(w / 2), y + 40, AMBER, 3.2) +
        go(x + w - 42, y + 12, x + w - 42, y + 40, AMBER, 3.2);
    }
    (opts.rice || []).forEach(function (r) {
      s += riceClump(x + Math.round(w * r[0]), r[3] ? y + r[3] : my, r[1], r[2]);
    });
    (opts.weeds || []).forEach(function (wd) {
      s += weedClump(x + Math.round(w * wd[0]), wd[3] ? y + wd[3] : my, wd[1], wd[2]);
    });
    if (opts.seeds) {
      for (var i = 0; i < opts.seeds; i++) {
        s += dot(x + 24 + i * Math.floor((w - 48) / Math.max(1, opts.seeds - 1)), my + 10 + (i % 2) * 4, 2.8, '#451a03', null);
      }
    }
    return s;
  }
  function collarCard(x, y, w, h, isRice) {
    var cx = x + Math.round(w / 2);
    var s = rect(x, y, w, h, '#ffffff', LINE, 1.8, 10);
    s += rect(cx - 12, y + Math.round(h * 0.54), 24, Math.round(h * 0.4), isRice ? RICE : WEED, LINE, 1.2, 2);
    s += path('M' + cx + ',' + (y + Math.round(h * 0.54)) + ' L' + (cx + 42) + ',' + (y + 22), isRice ? RICE : WEED, 8);
    if (!isRice) s += path('M' + cx + ',' + (y + Math.round(h * 0.54)) + ' L' + (cx + 42) + ',' + (y + 22), '#ffffff', 2.4);
    if (isRice) {
      var my = y + Math.round(h * 0.54);
      s += '<polygon points="' + (cx - 2) + ',' + my + ' ' + (cx + 2) + ',' + (my - 26) + ' ' + (cx + 10) + ',' + my + '" fill="#ffffff" stroke="' + INK + '" stroke-width="1.4"/>';
      s += path('M' + (cx - 12) + ',' + (my + 2) + ' Q' + (cx - 26) + ',' + (my - 8) + ' ' + (cx - 18) + ',' + (my - 14), '#65a30d', 2.4);
      s += path('M' + (cx + 12) + ',' + (my + 2) + ' Q' + (cx + 26) + ',' + (my - 8) + ' ' + (cx + 18) + ',' + (my - 14), '#65a30d', 2.4);
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    fieldBox(14, 16, 174, 144, {
      rice: [[0.24, 52, false], [0.5, 52, false], [0.76, 52, false]],
      weeds: [[0.37, 50, false], [0.63, 50, false]]
    }) +
    fieldBox(212, 16, 174, 144, {
      rice: [[0.24, 52, false], [0.5, 52, false], [0.76, 52, false]],
      weeds: [[0.37, 64, true], [0.63, 66, true]]
    }) +
    lab(101, 192, 'lúc non: lẫn', 'young: blends', GREEN, 22) +
    lab(299, 192, 'sau: trổ cao', 'later: taller', RED, 22) +
    same(200, 238, '?', RED, 26),
    252
  );

  var figCollar = card(
    collarCard(14, 16, 174, 140, true) +
    collarCard(212, 16, 174, 140, false) +
    lab(101, 192, 'lúa: màng', 'rice: ligule', GREEN, 22) +
    lab(299, 192, 'cỏ: trơn', 'weed: smooth', BLUE, 22),
    236
  );

  var figWeeding = card(
    fieldBox(14, 16, 174, 140, {
      rice: [[0.25, 52, false], [0.75, 52, false]],
      weeds: [[0.5, 52, false]]
    }) +
    path('M28,108 Q50,96 72,118', RED, 3.2) +
    go(190, 86, 210, 86, BLUE, 4) +
    fieldBox(212, 16, 174, 140, {
      rice: [[0.25, 52, false], [0.75, 52, false]],
      weeds: [[0.5, 54, false]],
      seeds: 5
    }) +
    lab(101, 192, 'khác: nhổ', 'odd: pulled', RED, 22) +
    lab(299, 192, 'giống: sót', 'mimic: stays', GREEN, 22),
    236
  );

  var figCompete = card(
    fieldBox(18, 16, 364, 144, {
      sunArrows: true,
      rice: [[0.2, 42, true], [0.36, 38, true], [0.78, 54, false]],
      weeds: [[0.52, 66, true], [0.62, 64, true]]
    }) +
    lab(200, 194, 'cỏ giành nắng, nước, chất', 'weed steals sun & food', RED, 22),
    236
  );

  var figSeeds = card(
    fieldBox(18, 16, 364, 144, {
      dry: true,
      rice: [[0.2, 48, false], [0.8, 48, false]],
      weeds: [[0.5, 62, true]],
      seeds: 10
    }) +
    lab(200, 194, 'rụng hạt trước khi gặt', 'drops seeds early', MUD, 22),
    236
  );

  var figControl = card(
    fieldBox(14, 16, 174, 140, {
      rice: [[0.28, 54, false], [0.72, 54, false]]
    }) +
    fieldBox(212, 16, 174, 140, {
      mound: true,
      rice: [[0.24, 54, false]],
      weeds: [[0.66, 42, false, 118], [0.8, 44, false, 118]]
    }) +
    lab(101, 192, 'có nước: ít', 'under water: few', BLUE, 22) +
    lab(299, 192, 'đất hở: dày', 'bare mud: thick', RED, 22),
    236
  );

  /* Exact prompt spec for figRealNum: box 1 y=62 text y=88; box 2 y=130 text y=156; height 206 */
  var figRealNum = card(
    lab(200, 32, 'Số đo thật về cỏ lồng vực', 'Real barnyard grass data', INK, 22) +
    rect(16, 62, 368, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, '25 cây/m² → mất ~50% lúa', '25 plants/m² → ~50% loss', BLUE, 22) +
    rect(16, 132, 368, 58, '#ffffff', AMBER, 1.8, 10) +
    lab(200, 156, '40 000 hạt · nước 2–3 cm', '40 000 seeds · 2–3 cm', MUD, 22),
    208
  );

  var figSummary = card(
    collarCard(14, 16, 174, 126, false) +
    fieldBox(212, 16, 174, 126, {
      sunArrows: true,
      rice: [[0.25, 42, true], [0.75, 42, true]],
      weeds: [[0.5, 58, true]],
      seeds: 6
    }) +
    path('M200,154 V246', '#cbd5e1', 2) +
    lab(101, 178, 'cổ lá trơn', 'smooth collar', BLUE, 22) +
    lab(299, 178, 'hay nhổ sót', 'often missed', GREEN, 22) +
    lab(101, 222, 'giành nắng', 'steals light', RED, 22) +
    lab(299, 222, 'nước: kìm', 'water: curbs', MUD, 22),
    260
  );

  var figC1 = card(
    lab(101, 28, 'ô A: nhổ sớm', 'plot A: early', INK, 22) +
    lab(299, 28, 'ô B: nhổ muộn', 'plot B: late', INK, 22) +
    fieldBox(14, 60, 174, 122, { rice: [[0.25, 54, false], [0.5, 54, false], [0.75, 54, false]] }) +
    fieldBox(212, 60, 174, 122, { rice: [[0.25, 38, true], [0.5, 38, true], [0.75, 38, true]], weeds: [[0.38, 60, true], [0.64, 60, true]] }) +
    lab(200, 212, 'đều nhổ 300 cây: sao?', 'both 300 pulled: why?', RED, 22),
    252
  );

  var figC2 = card(
    fieldBox(18, 16, 364, 146, {
      mound: true,
      rice: [[0.18, 52, false], [0.34, 52, false]],
      weeds: [[0.62, 46, false, 124], [0.74, 50, false, 120], [0.86, 46, false, 126]]
    }) +
    lab(200, 198, 'gò cao dày cỏ: làm gì?', 'high mound weedy: do?', RED, 22),
    240
  );

  var figP1 = card(
    rect(16, 10, 368, 58, '#ffffff', LINE, 1.6, 8) +
    lab(200, 35, '1. cỏ lồng vực — lúa', '1. weed — rice', INK, 22) +
    rect(16, 74, 368, 58, '#ffffff', LINE, 1.6, 8) +
    lab(200, 99, '2. sâu cuốn lá — lúa', '2. pest — rice', INK, 22) +
    rect(16, 138, 368, 58, '#ffffff', LINE, 1.6, 8) +
    lab(200, 163, '3. nhện — rầy nâu', '3. spider — hopper', INK, 22) +
    lab(200, 222, 'giống hai cây ngô sát?', 'like 2 close corn?', RED, 22),
    254
  );

  var figP2 = card(
    rect(20, 18, 360, 136, '#ffffff', LINE, 1.8, 12) +
    lab(200, 52, 'Vụ này nhổ sạch cỏ,', 'All weeds pulled,', INK, 22) +
    lab(200, 106, 'từ nay hết cỏ luôn!', 'no more weeds ever!', INK, 22) +
    lab(200, 192, 'Hậu nhầm ở đâu?', 'Where is Hau wrong?', RED, 22),
    236
  );

  var figP3 = card(
    fieldBox(18, 16, 364, 146, {
      rice: [[0.2, 52, false], [0.5, 52, false], [0.8, 52, false]],
      weeds: [[0.35, 36, false], [0.65, 36, false]]
    }) +
    rect(114, 114, 48, 22, '#cbd5e1', LINE, 1.6, 4) +
    rect(236, 114, 48, 22, '#cbd5e1', LINE, 1.6, 4) +
    lab(200, 198, 'xới máy nhiều vụ: sao?', 'tiller for years: then?', RED, 22),
    240
  );

  var figP4 = card(
    fieldBox(18, 16, 364, 142, {
      dry: true,
      weeds: [[0.5, 58, true]],
      seeds: 9
    }) +
    lab(200, 194, '20 000 hạt · 10% · 2% = ?', '20 000 · 10% · 2% = ?', RED, 22),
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
      ['A', '95%', '30'],
      ['B', '50%', '4'],
      ['C', '85%', '8'],
      ['D', '60%', '12']
    ];
    var s = lab(56, 28, 'Cách', 'Way', SLATE, 22) +
      lab(178, 28, 'Cỏ bớt', 'Less weed', SLATE, 22) +
      lab(318, 28, 'Công/ha', 'Days/ha', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 62;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-way="' + r[0] + '" data-pct="' + r[1] + '" data-days="' + r[2] + '"') +
        same(56, y0 + 36, r[0], INK, 22) +
        same(178, y0 + 36, r[1], INK, 22) +
        lab(318, y0 + 24, r[2] + ' công', r[2] + ' d', INK, 22);
    });
    return card(s + lab(200, 326, '≥ 80% & ≤ 10 công: ?', '≥ 80% & ≤ 10 d: ?', RED, 22), 366);
  })();

  var figA1 = card(
    lab(101, 28, 'trái: bao 1', 'left: bag 1', INK, 22) +
    lab(299, 28, 'phải: bao 2', 'right: bag 2', INK, 22) +
    fieldBox(14, 60, 174, 120, {
      rice: [[0.25, 50, false], [0.5, 50, false], [0.75, 50, false]],
      weeds: [[0.28, 48, false], [0.53, 48, false], [0.78, 48, false]]
    }) +
    fieldBox(212, 60, 174, 120, {
      rice: [[0.25, 50, false], [0.5, 50, false], [0.75, 50, false]]
    }) +
    lab(200, 212, 'cỏ đúng hàng: kiểm?', 'only in rows: check?', RED, 22),
    252
  );

  var figA2 = card(
    rect(34, 24, 130, 118, '#e0f2fe', LINE, 1.8, 8) +
    rect(35, 90, 128, 22, WATER, null) +
    rect(35, 112, 128, 29, MUD, null) +
    rect(236, 24, 130, 118, '#e0f2fe', LINE, 1.8, 8) +
    rect(237, 112, 128, 29, MUD, null) +
    lab(99, 54, 'có nước', 'water', BLUE, 22) +
    lab(301, 54, 'chỉ ẩm', 'damp', MUD, 22) +
    lab(200, 184, 'thử công bằng sao?', 'fair test how?', RED, 22),
    228
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Cỏ cũng xanh đẹp như lúa,', 'Weeds are green like rice,', INK, 22) +
    lab(200, 104, 'sao bà nhổ nó tội vậy?', 'why pull them out?', INK, 22) +
    lab(200, 186, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altCollar = q('Trái: cổ lá lúa có màng trắng nhỏ và tai lá có lông. Phải: cỏ lồng vực có gân giữa trắng rõ và cổ lá trơn.', 'Left: rice collar with white ligule and hairy auricles. Right: barnyard grass with white midrib and smooth collar.');
  var altWeeding = q('Trái: cây cỏ khác dáng dễ thấy bị nhổ trước. Phải: cây cỏ giống lúa sót lại và để hạt cho vụ sau.', 'Left: odd-looking weed is pulled first. Right: rice-like weed stays and drops seeds for next crop.');
  var altCompete = q('Mũi tên nắng vàng chiếu xuống ruộng; cỏ lồng vực mọc cao che lúa khiến khóm lúa bên cạnh thấp và vàng.', 'Yellow sunlight arrows above a paddy; tall barnyard grass crowds nearby rice so it turns short and yellow.');
  var altSeeds = q('Cây cỏ lồng vực trổ bông cao hơn lúa và rụng nhiều chấm hạt nâu nhỏ xuống lớp bùn ruộng.', 'Barnyard grass panicle rising above rice and dropping many small brown seeds onto the mud.');
  var altControl = q('Trái: ruộng có lớp nước mỏng đều nên ít cỏ. Phải: gò đất nhô lên khỏi nước mọc dày cỏ.', 'Left: evenly flooded plot has few weeds. Right: exposed mud mound above water is thick with weeds.');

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
    id: 'b8-rice-mimic',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng quần thể và quần xã: vì sao cỏ lồng vực giống lúa tới mức dễ nhổ nhầm?',
      'Extension on populations and communities: why does barnyard grass look so much like rice?'
    ),
    terms: [
      q('quần thể', 'population'),
      q('quần xã', 'community'),
      q('cạnh tranh', 'competition'),
      q('môi trường sống', 'habitat'),
      q('nhân tố sinh thái', 'ecological factor'),
      q('mật độ', 'density')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'SubinSin', verified: '2026-12-31', title: q('Ra ruộng phân biệt cây cỏ và cây lúa', 'Telling the weed from the rice plant in the field (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=BU_TeFwR2lQ' },
      { kind: 'video', lang: 'en', source: 'Why Not Tho', verified: '2026-12-31', title: q('Vì sao một thứ cỏ dần giống cây lúa? (tiếng Anh)', 'How a weed came to copy rice'), url: 'https://www.youtube.com/watch?v=onWJlbsoY1w' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Mới sạ mấy tuần, cả ruộng xanh rì một màu; em bé đứng trên bờ nhìn mãi vẫn thấy cây nào cũng thẳng đứng như lúa. Một tháng sau, nhiều bông cỏ lồng vực vươn vọt lên cao hơn ngọn lúa.',
          'A few weeks after sowing, the whole paddy looks one shade of upright green to a child on the bank. A month later, barnyard grass heads shoot above the rice tips.'
        ),
        prompt: q(
          'Vì sao ngày nay nhiều cây cỏ lồng vực lại trông rất giống cây lúa non?',
          'Why do so many barnyard grass plants today look so much like young rice?'
        ),
        figure: {
          svg: figHook,
          alt: q('Trái: ruộng lúc non cỏ lẫn vào lúa khó phân biệt. Phải: một tháng sau bông cỏ vươn cao hơn ngọn lúa, kèm dấu hỏi.', 'Left: young weeds blend into rice. Right: a month later weed panicles rise above rice, with a question mark.')
        },
        options: [
          { text: q('Cây cỏ nhìn cây lúa xung quanh rồi tự đổi hình dáng lá để giấu mình khỏi bị nhổ', 'The weed watches nearby rice and changes its leaf shape to hide from weeding') },
          { text: q('Qua nhiều vụ nhổ tay, cây khác lúa bị nhổ trước, cây giống lúa sót lại để hạt', 'Hand-weeding pulled odd weeds first, leaving rice-like ones to drop seeds') },
          { text: q('Hạt lúa gặp nước ruộng lâu ngày tự biến thành hạt cỏ lồng vực ở các vụ tiếp theo', 'Rice grains soaked in paddy water turn into barnyard grass seeds in later seasons') }
        ],
        answer: 1,
        reveal: q(
          'Cỏ không biết nghĩ hay tự đổi dáng. Nhưng qua hàng trăm vụ làm cỏ bằng tay, cây cỏ khác lúa dễ bị nhận ra và nhổ trước; cây tình cờ giống lúa hay bị bỏ sót, lớn lên và rụng hạt cho vụ sau.',
          'Weeds cannot think or choose their shape. Over countless seasons of hand-weeding, odd-looking weeds are spotted and pulled first; rice-like ones are missed and pass seeds to the next crop.'
        )
      },

      explore: {
        intro: q(
          'Ruộng mẫu giả sử có giống khá sạch, mặt ruộng bằng, lớp nước mỏng và vụ trước ít cỏ sót; các ca ở trò 1 đều là giả sử. Con đoán trước rồi mới xem kết quả.',
          'The supposed baseline plot has clean seed, a level bed, thin water and few weeds left last crop; game 1 cases are supposed. Guess first, then see the result.'
        ),
        widget: 'b8-rice-mimic/lab',
        tasks: [
          { id: 'b8vc-t1', auto: true, text: q('Mở Vụ này cỏ lồng vực mọc nhiều hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Will barnyard grass grow more or less this season? Get 4 cases right on the first guess.') },
          { id: 'b8vc-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8vc-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao đổi màu cờ hay sơn cán cào không đổi lượng cỏ, còn sàng thóc giống lại đổi?', 'Answer for yourself, then tick: why do flag or rake paint change nothing while winnowing seed does?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Phân biệt cỏ với lúa và vì sao cỏ giống lúa?', 'Telling weed from rice and why it looks like rice'),
            items: [
              { svg: figCollar, alt: altCollar,
                text: q('Cổ lá lúa có màng trắng, tai lá có lông; cỏ lồng vực cổ trơn, gân giữa trắng rõ.', 'Rice collars have a white ligule and hairy auricles; barnyard grass is smooth with a white midrib.') },
              { svg: figWeeding, alt: altWeeding,
                text: q('Trong **quần thể** cỏ, cây khác lúa bị nhổ trước; cây giống lúa hay sót và rụng hạt vụ sau.', 'In the weed **population**, odd plants are pulled first; rice-like ones stay and drop seeds.') },
              { svg: figCompete, alt: altCompete,
                text: q('Trong **quần xã** ruộng, cỏ và lúa **cạnh tranh** nắng, nước, chất khoáng; **mật độ** dày làm lúa yếu.', 'In the paddy **community**, weed and rice **compete** for light, water and minerals; high **density** weakens rice.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cỏ lồng vực là lúa bị bệnh? Không. Đó là một loài khác hẳn, chỉ là lúc non nhìn rất giống lúa.', 'Is barnyard grass sick rice? No. It is a different species that just looks very like rice when young.') },
          {
            type: 'check',
            question: mc('b8vc-c1', 'explain',
              q('Giả sử hai ô giống nhau đều nhổ 300 cây cỏ: ô A nhổ lúc lúa hai tuần, ô B đợi cỏ trổ bông mới nhổ. Ô B ít thóc hơn hẳn. Vì sao?',
                'Suppose two identical plots each have 300 weeds pulled: plot A at two weeks, plot B when weeds head. Plot B yields far less grain. Why?'),
              [
                [q('Nhổ cỏ khi đã lớn làm đất ruộng ô B trở nên quá xốp nên rễ lúa không bám được', 'Pulling larger weeds left plot B soil too loose for rice roots to anchor'),
                  q('Lúa giảm thóc do đất xốp sau khi nhổ hay do cỏ đã sống chung với lúa suốt mấy tuần?', 'Did rice lose grain from loose soil or from sharing the plot with weeds for weeks?')],
                [q('Cỏ ở ô B đã kịp hút hết toàn bộ lớp nước mặt khiến ruộng khô nứt từ đầu vụ', 'Weeds in plot B drank all the surface water and cracked the mud from the start'),
                  q('Cả hai ô cùng ruộng giống nhau; cỏ sống lâu bên cạnh lúa đã lấy đi những gì của lúa?', 'Both plots started alike; what did weeds take from rice over those extra weeks?')],
                [q('Cỏ ở ô B đã cạnh tranh ánh sáng, nước và dinh dưỡng với lúa suốt vụ trước khi nhổ', 'Weeds in plot B competed with rice for light, water and nutrients all season first'),
                  q('Đợi tới lúc trổ bông mới nhổ thì cỏ đã kịp giành phần lớn ánh sáng và dinh dưỡng của lúa.', 'Waiting until heading lets weeds steal light, water and nutrients throughout rice growth.'), true],
                [q('Cỏ già ở ô B bám rễ sâu nên lúc nhổ kéo theo mất một nửa số gốc lúa', 'Old weeds in plot B root deeply, so pulling them tore out half the rice too'),
                  q('Nhổ cỏ già có thể động vài gốc lúa. Nhưng mấy tuần trước đó, cỏ đã làm gì bên cạnh lúa?', 'Pulling old weeds may disturb a few plants. But what had they been doing beside the rice for weeks?')]
              ],
              q('Cỏ ở ô B đã sống chung và cạnh tranh ánh sáng, nước, chất dinh dưỡng với lúa suốt nhiều tuần trước khi bị nhổ, nên lúa còi cọc và cho ít thóc hơn hẳn ô A.',
                'Weeds in plot B competed with rice for sunlight, water and nutrients for weeks before removal, leaving rice stunted with far less grain than plot A.'),
              { svg: figC1, alt: q('Trái: ô A nhổ sớm lúa xanh khoẻ; phải: ô B đợi trổ bông mới nhổ lúa thấp vàng, kèm dấu hỏi.', 'Left: plot A weeded early with healthy rice; right: plot B weeded late with weak rice, with a question mark.') })
          },
          {
            type: 'chain',
            title: q('Đường lây hạt cỏ và cách giữ ruộng sạch', 'How weed seeds spread and keeping paddies clean'),
            items: [
              { svg: figSeeds, alt: altSeeds,
                text: q('Trước ngày gặt, một cây cỏ rụng hàng vạn hạt xuống bùn; mỗi hạt có thể mọc thành cây mới.', 'Before harvest one weed can shed tens of thousands of seeds into the mud; each may grow into a plant.') },
              { svg: figControl, alt: altControl,
                text: q('Nước là **nhân tố sinh thái** trong **môi trường sống** ruộng: lớp nước mỏng kìm phần lớn hạt cỏ.', 'Water is an **ecological factor** in the paddy **habitat**: a thin layer of water curbs most weed seeds.') },
              { svg: figRealNum, alt: q('Hai khung số đo thật: 25 cây cỏ mỗi mét vuông làm mất khoảng 50% lúa; một cây tới 40 000 hạt; lớp nước 2 đến 3 cm kìm phần lớn hạt.', 'Two real-data boxes: 25 weeds per m2 cut ~50% rice; up to 40 000 seeds per plant; 2 to 3 cm water suppresses most.'),
                text: q('Số thật: 25 cây/m² mất ~50% lúa; một cây tới 40 000 hạt; nước 2–3 cm kìm phần lớn.', 'Real data: 25 weeds/m² cuts ~50% rice; up to 40 000 seeds/plant; 2–3 cm water curbs most.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cứ ngập nước là sạch bóng cỏ? Không hẳn: nước 2–3 cm kìm phần lớn, nhưng một số dạng vẫn mọc được dưới nước.', 'Does flooding stop every weed? Not quite: 2–3 cm water stops most, yet some forms still sprout submerged.') },
          {
            type: 'check',
            question: mc('b8vc-c2', 'real-world',
              q('Giả sử ruộng có nhiều gò đất nhô cao lúc nào cũng dày cỏ, còn chỗ trũng ngập nước thì rất thưa. Trước vụ sau, việc nào nên làm nhất?',
                'Suppose a paddy has raised mounds always thick with weeds while flooded low spots stay sparse. Before next crop, what step helps most?'),
              [
                [q('San phẳng mặt ruộng để lớp nước mỏng phủ đều khắp mọi chỗ đất', 'Level the paddy bed so a thin water layer covers everywhere evenly'),
                  q('Mặt ruộng bằng phẳng giúp lớp nước 2–3 cm phủ kín cả chỗ cũ bị gò cao, kìm hạt cỏ mọc.', 'Levelling lets 2–3 cm of water cover former high mounds and hold back weed sprouting.'), true],
                [q('Rắc thêm thật nhiều phân bón lên các gò cao để lúa lớn át cỏ', 'Scatter extra fertiliser on the high mounds so rice outgrows weeds'),
                  q('Cỏ lồng vực trên gò khô gặp nhiều phân bón sẽ yếu đi hay càng mọc mạnh hơn?', 'Do weeds on dry mounds weaken with extra fertiliser or grow even faster?')],
                [q('Sạ lúa thật thưa trên các gò cao để dễ nhìn thấy từng cây cỏ', 'Sow rice very thinly on the mounds so each weed is easy to spot'),
                  q('Sạ thưa làm gò đất thêm trống nắng, tạo điều kiện cho cỏ mọc nhiều hay ít đi?', 'Thin rice leaves open sunlight on the mound — more weeds or fewer?')],
                [q('Đợi tới khi cỏ trên gò trổ bông cao hẳn rồi mới đi nhổ một lượt', 'Wait until mound weeds head tall before pulling them all at once'),
                  q('Đợi cỏ trổ bông mới nhổ thì lúa đã bị giành dinh dưỡng và cỏ sắp rụng hạt chưa?', 'By heading time, have weeds already stolen nutrients and started dropping seeds?')]
              ],
              q('San phẳng mặt ruộng trước vụ sau giúp lớp nước mỏng phủ đều khắp ruộng, không còn gò hở cho hạt cỏ nảy mầm dày đặc.',
                'Levelling the paddy before the next crop lets thin water cover the whole field evenly, leaving no exposed mounds for thick weed growth.'),
              { svg: figC2, alt: q('Ruộng có chỗ ngập nước thưa cỏ và gò đất nhô cao dày cỏ kèm dấu hỏi việc nên làm trước vụ sau.', 'Paddy with sparse flooded area and weedy raised mound, with a question mark on next season prep.') })
          },
          { type: 'callout', kind: 'warning', text: q('Ruộng vừa phun thuốc thì không lội xuống; lá lúa sắc, bùn có mảnh vỡ; xuống ruộng phải đi cùng người lớn và rửa tay chân sau đó.', 'Never wade into a freshly sprayed paddy; rice leaves cut and mud hides shards; go only with an adult and wash up after.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: cỏ gân trắng cổ lá trơn, hay sót khi nhổ tay, cạnh tranh nắng và chất, lớp nước kìm hạt cỏ.', 'Summary of four ideas: smooth collar and white midrib, often missed by hand, competes for light and food, water curbs seeds.') },
        keyPoints: [
          { svg: figCollar, alt: altCollar, text: q('Lúa có màng trắng, tai lá có lông; cỏ lồng vực cổ trơn.', 'Rice has a white ligule and hairy ears; barnyard grass is smooth.') },
          { svg: figWeeding, alt: altWeeding, text: q('Nhiều vụ nhổ tay khiến cây giống lúa hay sót và để hạt.', 'Hand-weeding leaves rice-like weeds behind to drop seeds.') },
          { svg: figCompete, alt: altCompete, text: q('Cỏ và lúa cạnh tranh nắng, nước, chất khoáng; cỏ dày hại lúa.', 'Weeds compete with rice for light, water and minerals, cutting yield.') },
          { svg: figControl, alt: altControl, text: q('Cỏ rụng rất nhiều hạt; lớp nước mỏng kìm phần lớn số hạt ấy.', 'Weeds drop many seeds; a thin layer of water curbs most of them.') }
        ],
        links: [
          { lesson: 'b8-populations-communities', note: q('Nối bài Quần thể và Quần xã: mật độ quần thể cỏ và quan hệ cạnh tranh với lúa trong quần xã ruộng.', 'Links to Populations and communities: weed population density and competition with rice in a paddy community.') },
          { lesson: 'b8-ecological-factors', note: q('Nối bài Nhân tố sinh thái: lớp nước và ánh sáng tác động trực tiếp tới sự nảy mầm của hạt cỏ.', 'Links to Ecological factors: water cover and sunlight directly affect weed seed sprouting.') }
        ]
      },

      practice: {
        questions: [
          mc('b8vc-p1', 'connect',
            q('Nối bài Quần thể và Quần xã: giữa ba cặp trong hình, cặp nào có cùng kiểu quan hệ với hai cây ngô trồng quá sát nhau?',
              'Link to Populations and communities: among the three paddy pairs shown, which shares the same relationship as two corn plants planted too close?'),
            [
              [q('Cặp thứ hai, vì sâu cuốn lá và cây lúa cùng tranh nhau một lớp đất trồng', 'The second pair, because leaf folders and rice both compete for soil'),
                q('Sâu cuốn lá ăn lá lúa hay cùng lúa giành ánh sáng và chất khoáng trong đất?', 'Does a leaf folder eat rice leaves or compete with rice for light and minerals?')],
              [q('Cặp thứ nhất, vì cỏ và lúa cùng cạnh tranh ánh sáng, nước và dinh dưỡng', 'The first pair, because weed and rice compete for light, water and nutrients'),
                q('Giống hai cây ngô trồng quá sát, cỏ lồng vực và lúa cùng dùng chung nguồn sống nên cạnh tranh nhau.', 'Like two crowded corn plants, barnyard grass and rice share and compete for the same resources.'), true],
              [q('Cặp thứ ba, vì nhện và rầy nâu cùng chia sẻ một khoảng không gian trên lá lúa', 'The third pair, because spiders and planthoppers share space on rice leaves'),
                q('Nhện bắt ăn rầy nâu là quan hệ ăn thịt – con mồi hay cạnh tranh cùng nguồn sống?', 'Is a spider eating planthoppers predator–prey or competition for the same resource?')],
              [q('Cả ba cặp đều giống nhau vì mọi loài trong cùng một ruộng đều luôn cạnh tranh', 'All three pairs match because every species in one paddy only competes'),
                q('Trong quần xã ruộng còn có quan hệ ăn thịt – con mồi, không phải cặp nào cũng cạnh tranh.', 'A paddy community includes feeding relationships too, not only competition.')]
            ],
            q('Hai cây ngô trồng quá sát cạnh tranh nhau ánh sáng, nước và chất khoáng. Trong ba cặp trên, chỉ cặp cỏ lồng vực – lúa là quan hệ cạnh tranh; hai cặp kia là ăn thực vật và ăn thịt – con mồi.',
              'Two crowded corn plants compete for light, water and minerals. Among the three pairs, only barnyard grass–rice is competition; the other two are herbivory and predation.'),
            { svg: figP1, alt: q('Ba cặp sinh vật trong ruộng xếp trung tính kèm dấu hỏi cặp nào cùng quan hệ với hai cây ngô trồng sát.', 'Three neutral paddy species pairs with a question mark on which matches two crowded corn plants.') }),
          mc('b8vc-p2', 'find-error',
            q('Bạn Hậu nói: "Vụ này nhà mình nhổ không sót cây cỏ nào, từ nay ruộng hết cỏ luôn." Hậu nhầm ở đâu?', 'Hau says: "We pulled every single weed this season, so the paddy is weed-free from now on." Where is Hau wrong?'),
            [
              [q('Cỏ nhổ lên rồi vẫn tự bám rễ lại, nên cây vừa nhổ là cây của vụ sau', 'Pulled weeds root themselves again, so the same plants return next season'),
                q('Cây đã nhổ mang lên bờ phơi khô thì khó sống lại. Còn thứ gì vẫn ở lại dưới ruộng?', 'Weeds pulled and dried on the bank rarely survive. What still remains down in the paddy?')],
              [q('Nhổ hết cỏ thì lúa yếu đi vì thiếu cây che gió, nên cỏ lại có chỗ mọc', 'Without weeds as a windbreak the rice weakens, so weeds find room again'),
                q('Bớt cỏ thì cây lúa được thêm hay mất bớt ánh sáng và chất khoáng?', 'With fewer weeds, does rice gain or lose light and minerals?')],
              [q('Hậu không nhầm, vì ruộng đã sạch cây cỏ thì sang vụ sau không còn gì để mọc lên', 'Hau is right: once the weeds are gone, nothing is left to grow next season'),
                q('Con nghĩ tới những vụ trước: cây cỏ để lại gì trong ruộng trước ngày gặt?', 'Think of earlier seasons: what did the weeds leave in the paddy before harvest?')],
              [q('Hạt của các vụ trước còn nằm trong bùn; nhổ sạch cây chưa phải là sạch hạt', 'Seeds from past seasons still lie in the mud; removing plants does not remove seeds'),
                q('Nhổ hết cây giúp bùn không nhận thêm hạt mới, nhưng số hạt cũ vẫn có thể nảy mầm vụ sau.', 'Pulling every plant stops new seeds arriving, but old seeds can still sprout next season.'), true]
            ],
            q('Nhổ sạch cây cỏ là việc tốt: bùn không nhận thêm hạt. Nhưng hạt của các vụ trước vẫn nằm trong bùn và có thể nảy mầm, nên vụ sau vẫn phải trông cỏ.', 'Pulling every weed is good work: the mud gets no new seeds. But seeds from past seasons still lie there and can sprout, so weeds must be watched next season too.'),
            { svg: figP2, alt: q('Khung ghi câu nói của bạn Hậu nhổ sạch cỏ rồi, từ nay hết cỏ luôn, kèm dấu hỏi Hậu nhầm ở đâu.', 'Frame quoting Hau that all weeds are pulled so there will be no more, with a question mark: where is Hau wrong?') }),
          mc('b8vc-p3', 'what-if',
            q('Giả sử một vùng ruộng thôi nhổ cỏ bằng tay trong nhiều năm, chuyển sang chạy máy xới sạch mọi cây mọc ngoài hàng lúa không kể hình dáng. Quần thể cỏ có thể đổi ra sao?',
              'Suppose a farming area stops hand-weeding for years and switches to a machine that tills every plant outside rice rows regardless of look. How might the weed population change?'),
            [
              [q('Dáng giống lúa không còn lợi thế sót lại; các dạng cỏ khác dáng có thể mọc nhiều lên', 'Looking like rice no longer helps weeds escape; other weed shapes may rise'),
                q('Máy xới không nhìn dáng cây nên lợi thế giấu mình trước mắt người giảm đi, dạng khác có thể tăng.', 'Machines ignore leaf shape, so mimicking rice helps less and non-mimic forms can increase.'), true],
              [q('Mọi cây cỏ lập tức biến mất sạch khỏi ruộng chỉ sau đúng một vụ chạy máy xới', 'Every weed vanishes from the paddy after a single season of machine tilling'),
                q('Hạt cỏ trong bùn và cỏ mọc ngay trong hàng lúa có biến mất hết chỉ sau một vụ không?', 'Do buried seeds and weeds inside the rice rows vanish in just one season?')],
              [q('Cây cỏ sẽ càng ngày càng giống lúa hơn nữa để máy xới nhận nhầm và bỏ qua', 'Weeds will look even more like rice so the tilling machine mistakes them for rice'),
                q('Máy xới chạy theo hàng hay nhìn hình dáng lá cây để tránh nhổ nhầm?', 'Does a between-row tiller steer by row position or by inspecting leaf shape?')],
              [q('Đám cỏ giữ nguyên dáng như cũ, vì cách làm cỏ không ảnh hưởng cây nào sót lại', 'The weeds keep the same look, because the weeding method does not affect which survive'),
                q('Ngày trước, nhổ bằng mắt có ảnh hưởng tới cây nào bị nhổ và cây nào sót không?', 'In the past, did weeding by eye affect which plants were pulled and which were missed?')]
            ],
            q('Khi thôi nhổ tay và dùng máy xới theo hàng, dáng giống lúa không còn giúp cỏ thoát khỏi mắt người. Qua nhiều năm, các dạng cỏ khác dáng có thể xuất hiện nhiều hơn.',
              'Without hand-weeding, looking like rice no longer hides weeds from human eyes. Over the years, non-mimic forms of the weed may become more common.'),
            { svg: figP3, alt: q('Ruộng lúa sạ hàng có hai máy xới chạy giữa các hàng kèm dấu hỏi quần thể cỏ đổi ra sao sau nhiều vụ.', 'Row-sown paddy with two tillers running between rows and a question mark on future weeds.') }),
          {
            id: 'b8vc-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử một cây cỏ lồng vực sót lại rụng 20 000 hạt; 10% sống sót tới vụ sau, và 2% số sống sót nảy mầm thành cây mới. Vụ sau mọc thêm bao nhiêu cây?',
              'Suppose one missed barnyard grass plant drops 20 000 seeds; 10% survive to next season, and 2% of those survivors sprout into new plants. How many new weeds grow?'
            ),
            figure: { svg: figP4, alt: q('Một cây cỏ rụng 20 000 hạt xuống bùn, 10% sống sót và 2% trong số đó nảy mầm, hỏi mọc thêm mấy cây.', 'One weed drops 20 000 seeds, 10% survive and 2% of those sprout, asking how many new plants.') },
            answer: 40, tolerance: 0, unit: q('cây', 'plants'),
            commonErrors: [
              { value: 2000, feedback: q('Con mới tính số hạt sống sót tới vụ sau, còn bước lấy phần nảy mầm thành cây đâu?', 'You found the surviving seeds; what step finds the fraction that sprout into plants?') },
              { value: 400, feedback: q('Con đã lấy 2% của toàn bộ số hạt rụng mà quên bước chỉ 10% sống sót qua mùa?', 'Did you take 2% of all dropped seeds and skip the 10% survival step?') },
              { value: 2400, feedback: q('Hai phần trăm đi nối tiếp nhau thì phải nhân từng bước chứ không cộng gộp, con tính lại nhé?', 'Two sequential percentages multiply step by step rather than adding together — try again?') }
            ],
            wrongFeedback: q('Con kiểm lại hai bước: trước hết tìm số hạt sống sót tới vụ sau, rồi tính phần trăm số hạt đó nảy mầm thành cây?', 'Recheck two steps: first find how many seeds survive, then take the sprouting percentage of those survivors?'),
            hint: q('Tính 10% của số hạt rụng trước, sau đó lấy 2% của kết quả vừa tìm được nhé?', 'Find 10% of the dropped seeds first, then take 2% of that result?'),
            explain: q('Số hạt sống sót là 20 000 × 10% = 2 000 hạt. Số cây cỏ mới mọc là 2 000 × 2% = 40 cây.',
              'Surviving seeds: 20 000 × 10% = 2 000 seeds. New weed plants: 2 000 × 2% = 40 plants.')
          },
          {
            id: 'b8vc-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng theo trình tự một mùa sống của cỏ lồng vực trong ruộng lúa.',
              'Put the 5 stages of one barnyard grass season in a rice paddy in the right order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Hạt cỏ vụ trước nằm im trong lớp bùn ruộng', 'Weed seeds from last crop lie dormant in the mud') },
              { text: q('Ruộng cạn nước, hạt nứt vỏ và nhú mầm non', 'The paddy drains and seeds crack open to sprout') },
              { text: q('Cây cỏ non đứng thẳng xanh lẫn giữa hàng lúa', 'Young weeds stand upright and green among rice rows') },
              { text: q('Bông cỏ vươn lên cao hơn hẳn ngọn cây lúa', 'Weed heads rise taller than the rice plant tips') },
              { text: q('Hạt cỏ mới rụng xuống bùn trước lúc gặt lúa', 'New weed seeds drop onto the mud before rice harvest') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xong thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must finish before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào cần có trước để việc kia xảy ra?', 'Take the cards in pairs and ask: which one must come first for the other to happen?'),
            explain: q('Hạt cũ nằm trong bùn; khi ruộng cạn nước hạt nứt vỏ nhú mầm; cây non đứng lẫn vào lúa; bông cỏ vươn cao hơn lúa; rồi hạt mới rụng xuống bùn trước khi gặt.',
              'Old seeds wait in mud; when water drains they sprout; young weeds blend into rice; panicles rise above rice; then new seeds drop onto the mud before harvest.')
          },
          mc('b8vc-p6', 'real-world',
            q('Bảng bốn cách diệt cỏ giả sử: cần bớt ít nhất 80% cỏ và tốn không quá 10 ngày công/ha. Nên chọn cách nào?',
              'Table of four supposed weeding methods: need at least 80% fewer weeds and at most 10 work-days/ha. Which fits?'),
            [
              [q('Cách A, vì bớt được tới 95% lượng cỏ, cao nhất trong cả bốn cách', 'Method A, cutting 95% of weeds, the highest of all four methods'),
                q('Cách A sạch cỏ nhất thật, nhưng tốn 30 ngày công/ha có vượt mốc 10 ngày công không?', 'Method A cuts the most weeds, yet does 30 work-days/ha exceed the 10-day limit?')],
              [q('Cách B, vì chỉ tốn 4 ngày công/ha nên nhẹ công làm nhất trong bảng', 'Method B, taking only 4 work-days/ha, the lightest workload in the table'),
                q('Cách B ít công thật, nhưng chỉ bớt 50% cỏ có đạt yêu cầu ít nhất 80% không?', 'Method B saves labour, yet does cutting 50% meet the 80% target?')],
              [q('Cách C, vì bớt 85% cỏ và chỉ tốn 8 ngày công/ha, đạt cả hai mốc', 'Method C, cutting 85% of weeds in 8 work-days/ha, meeting both limits'),
                q('Cách C thoả cả hai điều kiện: 85% (≥ 80%) và 8 ngày công/ha (≤ 10).', 'Method C passes both limits: 85% (≥ 80%) and 8 work-days/ha (≤ 10).'), true],
              [q('Cách D, vì bớt 60% cỏ và tốn 12 ngày công/ha nên ở mức trung bình', 'Method D, cutting 60% of weeds in 12 work-days/ha as a middle choice'),
                q('So 60% với mốc 80% và 12 ngày công với mốc 10 ngày công xem cách D có đạt không?', 'Compare 60% with 80% and 12 days with 10 days — does Method D pass either?')]
            ],
            q('Chỉ cách C đạt cả hai điều kiện: bớt 85% cỏ (≥ 80%) và tốn 8 ngày công/ha (≤ 10). A quá tốn công (30), B còn nhiều cỏ (50%), D trượt cả hai.',
              'Only Method C meets both limits: 85% fewer weeds (≥ 80%) and 8 work-days/ha (≤ 10). A takes too many days (30), B leaves too many weeds (50%), and D misses both.'),
            { svg: figP6, alt: q('Bảng bốn cách giả sử A, B, C, D: A 95% và 30 công; B 50% và 4 công; C 85% và 8 công; D 60% và 12 công.', 'Table of four supposed ways: A 95%, 30 d; B 50%, 4 d; C 85%, 8 d; D 60%, 12 d.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về bao thóc giống lẫn hạt cỏ, phép thử lớp nước và câu hỏi của em nhỏ.',
          'Three supposed cases about a contaminated seed bag, a water-layer fair test, and a younger sibling’s question.'
        ),
        questions: [
          mc('b8vc-a1', 'real-world',
            q('Giả sử hai thửa cạnh nhau, cùng nước, vụ trước sạch cỏ, sạ hàng từ hai bao giống khác nhau. Thửa trái dày cỏ chỉ trong hàng lúa. Nghi gì và kiểm sao?',
              'Suppose two neighbouring plots share water, were clean last crop, and were row-sown from two seed bags. The left plot has thick weeds only in rice rows. What to suspect and check?'),
            [
              [q('Nghi nước bên thửa trái sâu hơn; xả cạn toàn bộ nước thửa trái ngay lập tức', 'Suspect left plot water is deeper; drain all water from the left plot right away'),
                q('Nếu do nước thì cỏ mọc khắp ruộng hay chỉ mọc thẳng tắp ngay trong hàng lúa?', 'If water caused it, would weeds grow everywhere or strictly inside the sown rows?')],
              [q('Nghi gió thổi hạt cỏ vào; dựng hàng rào cao quanh bờ thửa trái cho vụ tới', 'Suspect wind blew seeds in; build a tall fence around the left plot for next crop'),
                q('Hạt cỏ theo gió bay tới có tự xếp thẳng hàng đúng chỗ rắc thóc giống được không?', 'Can wind-blown seeds line up strictly inside the sown rice rows?')],
              [q('Nghi bùn thửa trái nhiều phân hơn; ngừng bón phân hoàn toàn cho cả hai thửa', 'Suspect left mud has more fertiliser; stop fertilising both plots completely'),
                q('Hai thửa đều sạch cỏ vụ trước; thứ gì khác nhau và rơi đúng vào hàng lúa?', 'Both plots were clean last crop; what differed and landed strictly in the rice rows?')],
              [q('Nghi bao giống thửa trái lẫn hạt cỏ; rải một nắm hai bao ra mâm đếm hạt lạ', 'Suspect the left seed bag has weed seeds; spread both and count foreign ones'),
                q('Cỏ mọc đúng trong hàng lúa là dấu mạnh của thóc giống lẫn hạt cỏ; kiểm trực tiếp hai bao sẽ rõ ngay.', 'Weeds lining up inside sown rows point to contaminated seed; inspecting both bags verifies it.'), true]
            ],
            q('Cả hai thửa cùng mực nước và sạch cỏ vụ trước, nhưng cỏ ở thửa trái chỉ mọc dày ngay trong hàng lúa — dấu hiệu rõ của bao thóc giống lẫn hạt cỏ. Rải một nắm từ cả hai bao ra mâm sáng màu để đếm hạt lạ.',
              'Both plots shared water and were clean last crop, yet left-plot weeds grew only inside the rice rows — a clear sign of weed seeds in that bag. Spread a handful from each bag on a tray to count foreign seeds.'),
            { svg: figA1, alt: q('Trái: thửa dùng bao 1 cỏ mọc đúng trong hàng lúa; phải: thửa dùng bao 2 sạch cỏ, kèm dấu hỏi.', 'Left: plot using bag 1 with weeds strictly inside rice rows; right: plot using bag 2 clean, with a question mark.') }),
          mc('b8vc-a2', 'real-world',
            q('Giả sử muốn kiểm tra xem giữ lớp nước phủ mặt bùn có làm ít hạt cỏ nảy mầm hơn không. Bày phép thử thế nào cho công bằng?',
              'Suppose you want to test whether keeping water over the mud reduces weed sprouting. How should you set up a fair test?'),
            [
              [q('Dùng chậu to có nước đặt ngoài nắng và chậu nhỏ không nước để trong góc tối', 'Use a large watered pot in sunlight and a small dry pot in a dark corner'),
                q('Đổi cả cỡ chậu, ánh sáng lẫn nước thì sao biết ít mầm là do lớp nước?', 'If pot size, light and water all change, how do you know water caused the difference?')],
              [q('Giữ giống chậu, đất, số hạt, nắng; chỉ đổi có nước hay chỉ ẩm, nhiều chậu, đếm mầm', 'Keep pots, soil, seeds and light equal; vary only water vs damp, count sprouts'),
                q('Chỉ thay đổi lớp nước, giữ nguyên các nhân tố khác và lặp lại nhiều chậu giúp kết luận chắc chắn.', 'Changing only water cover while keeping other factors fixed across multiple pots makes it a fair test.'), true],
              [q('Gieo gấp đôi số hạt cỏ vào chậu có nước để dễ nhìn thấy mầm mọc dưới nước hơn', 'Sow twice as many weed seeds in the watered pot to spot sprouts more easily'),
                q('Gieo số hạt ban đầu khác nhau ở hai nhóm thì còn so sánh số mầm công bằng không?', 'With different starting seed counts, can you fairly compare sprout totals?')],
              [q('Chỉ làm đúng một chậu có nước rồi đếm mầm mà không cần chậu đối chứng chỉ ẩm', 'Prepare just one watered pot and count sprouts without any damp-only control pot'),
                q('Không có chậu đối chứng chỉ ẩm thì lấy gì so xem lớp nước có làm giảm mầm hay không?', 'Without a damp-only control pot, what can you compare against to see if water reduced sprouts?')]
            ],
            q('Phép thử công bằng cần giữ nguyên chậu, đất, số hạt cỏ và ánh sáng; chỉ đổi một yếu tố là có lớp nước phủ hay chỉ giữ ẩm, làm nhiều chậu mỗi nhóm rồi đếm số mầm mọc.',
              'A fair test keeps pots, soil, seed count and light identical; vary only water cover versus damp mud, repeat across several pots per group, and count sprouts.'),
            { svg: figA2, alt: q('Hai chậu đất giống nhau: trái có lớp nước phủ, phải chỉ giữ ẩm, kèm dấu hỏi cách thử công bằng.', 'Two identical soil pots: left with water cover, right damp only, with a question mark on fair testing.') }),
          {
            id: 'b8vc-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ hỏi con: "Cỏ cũng xanh, cũng đẹp như lúa, sao bà cứ phải nhổ nó đi tội vậy?" Con giải thích cho em thế nào?',
              'A younger child asks you: "The weed is just as green and pretty as rice, why does Grandma have to pull it out?" How do you explain?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi câu hỏi của em nhỏ Cỏ cũng xanh đẹp như lúa, sao bà nhổ nó tội vậy kèm dấu hỏi.', 'Neutral frame quoting the child Weeds are green like rice, why pull them out, with a question mark.') },
            points: [
              q('Cỏ trong ruộng giành nắng, nước và chất dinh dưỡng làm lúa ít hạt hẳn.', 'Weeds inside the paddy steal light, water and nutrients, cutting rice yield.'),
              q('Một cây cỏ sót lại rụng rất nhiều hạt, vụ sau mọc dày kín ruộng.', 'One missed weed drops thousands of seeds, crowding next season’s crop.'),
              q('Bà chỉ nhổ trong ruộng lúa; cỏ trên bờ vẫn giữ đất và cho bọ nhỏ ở.', 'Grandma weeds inside the crop; bank grass still holds soil and shelters insects.')
            ],
            model: q(
              'Cỏ ngoài bờ vẫn có ích vì giữ đất và là chỗ ở cho bọ nhỏ, nên bà không nhổ hết. Bà chỉ nhổ cỏ trong ruộng vì nó giành nắng, nước và chất dinh dưỡng làm lúa ít thóc; để sót một cây là vụ sau mọc dày.',
              'Grass on the bank still holds soil and shelters small creatures, so Grandma leaves it. She only pulls weeds inside the paddy because they steal light, water and nutrients from rice, and one missed plant seeds next crop.'
            ),
            explain: q('Câu trả lời nên dịu dàng, không ghét bỏ cỏ nói chung: phân biệt cỏ ngoài bờ vẫn có ích với cỏ trong ruộng đang cạnh tranh nguồn sống và rụng nhiều hạt làm giảm năng suất lúa.',
              'A warm answer avoids demonising weeds everywhere: bank grass still helps soil and small animals, while weeds inside the paddy compete with rice and shed vast seeds.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (không cần xuống ruộng): cắt 20 mẩu giấy — 10 mẩu xanh thẳng làm lúa, 5 mẩu đỏ cong và 5 mẩu xanh thẳng có vạch trắng làm cỏ. Nhờ một người nhìn 5 giây rồi nhặt ra 4 mẩu không phải lúa; mỗi mẩu cỏ còn sót thêm 1 mẩu giống nó. Làm 3 lượt, đếm hai loại cỏ sau mỗi lượt và viết 2 câu nhận xét.',
          'At-home task (no field visit): cut 20 paper slips — 10 plain green as rice, 5 curved red and 5 green with a white stripe as weeds. Ask someone to look for 5 seconds and pick out 4 non-rice slips; each leftover weed adds 1 matching slip. Run 3 rounds, count both weed types each round, and write 2 sentences.'
        )
      },

      review: {
        cards: [
          { id: 'b8vc-r1', front: q('Nhìn vào bộ phận nào để phân biệt cây lúa với cây cỏ lồng vực khi còn non?', 'Which plant parts tell young rice apart from barnyard grass?'),
            back: q('Cổ lá lúa có mảnh màng trắng dựng lên và hai tai lá có lông; cổ lá cỏ lồng vực trơn nhẵn, phiến lá có gân giữa trắng rõ.', 'Rice collars have an upright white membrane and two hairy auricles; barnyard grass collars are smooth with a clear white midrib.') },
          { id: 'b8vc-r2', front: q('Vì sao qua nhiều thế hệ, nhiều cây cỏ lồng vực lại trông rất giống cây lúa?', 'Why have many barnyard grass plants come to look so much like rice over generations?'),
            back: q('Cỏ không tự đổi dáng. Qua nhiều vụ nhổ cỏ tay, cây khác lúa dễ bị nhổ trước; cây tình cờ giống lúa sót lại và truyền hạt cho vụ sau.', 'Weeds do not choose their shape. Over hand-weeded seasons, odd plants are pulled first while rice-like ones stay and drop seeds.') },
          { id: 'b8vc-r3', front: q('Trong quần xã ruộng lúa, cỏ lồng vực và cây lúa có quan hệ gì và gây hậu quả ra sao?', 'What relationship do barnyard grass and rice share in a paddy community, and what is the effect?'),
            back: q('Chúng cạnh tranh ánh sáng, nước và chất khoáng. Mật độ cỏ cao làm lúa yếu và giảm năng suất mạnh (25 cây/m² có thể giảm ~50% lúa).', 'They compete for light, water and minerals. High weed density weakens rice and cuts yield sharply (25 plants/m² can cut ~50%).') },
          { id: 'b8vc-r4', front: q('Hạt cỏ lồng vực thường đi vào vụ sau theo hai con đường chính nào?', 'What are the two main ways barnyard grass seeds enter the next season?'),
            back: q('Hạt cỏ vụ trước kịp rụng xuống bùn trước khi gặt (tới 40 000 hạt/cây) và hạt cỏ lẫn trong bao thóc giống gieo xuống ruộng.', 'Seeds shed into mud before harvest (up to 40 000/plant) and weed seeds mixed inside rice seed bags.') },
          { id: 'b8vc-r5', front: q('Ba cách giúp giữ ruộng ít cỏ lồng vực mà không đợi tới khi cỏ trổ bông là gì?', 'What three steps help keep a paddy low in barnyard grass without waiting for heading?'),
            back: q('Sàng kĩ dùng thóc giống sạch, san phẳng ruộng giữ lớp nước mỏng 2–3 cm phủ đều, và nhổ sớm trước khi cỏ kịp rụng hạt.', 'Use clean winnowed seed, level the bed to keep 2–3 cm of even water, and weed early before seeds drop.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
