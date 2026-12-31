/* Interactive lab for b8-linh-fish — Cá linh mùa nước nổi.
 * Two predict-first games (6 cases x 3 choices, 4 right on first guess to finish).
 * All drawings are self-authored SVG with neutral before-guess scenes and clear after-guess results. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var S = KL.svg, NEED = 4;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', SKY = '#e0f2fe', RIVER_LT = '#d97706', DEEP = '#78350f',
    FIELD_LT = '#bae6fd', BANK = '#a16207', DRY = '#d6b98c',
    GRASS = '#16a34a', SILVER = '#cbd5e1', FISH_TOP = '#475569', AMBER = '#f59e0b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (ngày|tháng|khe|km|con|lần|câu|phút|m)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (days?|months?|gaps?|km|fish|tries|cases?|minutes?|m)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function path(d, stroke, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
  }
  function poly(pts, fill, stroke, sw) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
  }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  /* Slender silvery linh fish: grey-blue back, silver belly, forked tail, single dorsal fin, NO barbels, NO smile */
  function linhFish(cx, cy, s, flip) {
    var k = s || 1, d = flip ? -1 : 1;
    var body = '<path d="M' + (cx + 18 * k * d) + ',' + cy +
      ' Q' + (cx + 6 * k * d) + ',' + (cy - 8 * k) + ' ' + (cx - 12 * k * d) + ',' + (cy - 3 * k) +
      ' L' + (cx - 16 * k * d) + ',' + cy +
      ' L' + (cx - 12 * k * d) + ',' + (cy + 3 * k) +
      ' Q' + (cx + 6 * k * d) + ',' + (cy + 8 * k) + ' ' + (cx + 18 * k * d) + ',' + cy + ' Z"' +
      ' fill="' + SILVER + '" stroke="' + LINE + '" stroke-width="' + (1.3 * k).toFixed(1) + '"/>';
    var back = '<path d="M' + (cx + 16 * k * d) + ',' + (cy - 1 * k) +
      ' Q' + (cx + 4 * k * d) + ',' + (cy - 7 * k) + ' ' + (cx - 12 * k * d) + ',' + (cy - 2.5 * k) +
      ' Q' + (cx + 2 * k * d) + ',' + (cy - 2 * k) + ' ' + (cx + 16 * k * d) + ',' + (cy - 1 * k) + ' Z"' +
      ' fill="' + FISH_TOP + '"/>';
    var tail = poly(
      (cx - 14 * k * d) + ',' + cy + ' ' +
      (cx - 24 * k * d) + ',' + (cy - 7 * k) + ' ' +
      (cx - 20 * k * d) + ',' + cy + ' ' +
      (cx - 24 * k * d) + ',' + (cy + 7 * k),
      SILVER, LINE, (1.1 * k).toFixed(1)
    );
    var fin = poly(
      (cx + 2 * k * d) + ',' + (cy - 6 * k) + ' ' +
      (cx - 5 * k * d) + ',' + (cy - 12 * k) + ' ' +
      (cx - 8 * k * d) + ',' + (cy - 4 * k),
      FISH_TOP, LINE, (1.0 * k).toFixed(1)
    );
    var eye = dot(cx + 11 * k * d, cy - 1.5 * k, 1.8 * k, INK);
    return tail + fin + body + back + eye;
  }

  /* Tiny translucent fish fry: small eye + thin tail */
  function fry(cx, cy, flip) {
    var d = flip ? -1 : 1;
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="4.5" ry="2.2" fill="#e2e8f0" stroke="' + SLATE + '" stroke-width="0.9"/>' +
      path('M' + (cx - 4.5 * d) + ',' + cy + ' L' + (cx - 10 * d) + ',' + (cy - 1.5) + ' M' + (cx - 4.5 * d) + ',' + cy + ' L' + (cx - 10 * d) + ',' + (cy + 1.5), SLATE, 1) +
      dot(cx + 2.2 * d, cy - 0.5, 1.1, INK);
  }

  function riverScene(x, y, w, h, hasHole) {
    var s = rect(x, y, w, h, SKY, LINE, 1.6, 8) +
      rect(x + 1, y + h * 0.45, w - 2, h * 0.54, RIVER_LT, null);
    if (hasHole) {
      s += poly(
        (x + 1) + ',' + (y + h * 0.72) + ' ' +
        (x + w * 0.34) + ',' + (y + h * 0.72) + ' ' +
        (x + w * 0.44) + ',' + (y + h - 2) + ' ' +
        (x + w * 0.66) + ',' + (y + h - 2) + ' ' +
        (x + w * 0.76) + ',' + (y + h * 0.72) + ' ' +
        (x + w - 1) + ',' + (y + h * 0.72) + ' ' +
        (x + w - 1) + ',' + (y + h - 1) + ' ' +
        (x + 1) + ',' + (y + h - 1),
        DEEP, LINE, 1.2
      );
    }
    s += S.arrow(x + 18, y + h * 0.62, x + w - 24, y + h * 0.62, '#fef3c7', 3);
    return s;
  }

  function fieldRiver(x, y, w, h, opts) {
    opts = opts || {};
    var rw = Math.round(w * 0.34), fx = x + rw + 12, fw = w - rw - 12;
    var s = rect(x, y, w, h, SKY, LINE, 1.6, 8) +
      rect(x + 1, y + 1, rw, h - 2, RIVER_LT, null) +
      S.arrow(x + 12, y + h * 0.5, x + rw - 10, y + h * 0.5, '#fef3c7', 2.8);
    s += rect(fx, y + 1, fw - 1, h - 2, opts.dry ? DRY : FIELD_LT, null);
    if (opts.dry) {
      s += path('M' + (fx + 18) + ',' + (y + 34) + ' L' + (fx + 38) + ',' + (y + 52) + ' L' + (fx + 26) + ',' + (y + 72), BANK, 1.5) +
        path('M' + (fx + 62) + ',' + (y + 42) + ' L' + (fx + 82) + ',' + (y + 60) + ' L' + (fx + 70) + ',' + (y + 84), BANK, 1.5);
    } else {
      for (var i = 0; i < 4; i++) {
        var gx = fx + 18 + i * Math.round((fw - 36) / 3);
        var gy = y + h - 26 - (i % 2) * 16;
        s += path('M' + gx + ',' + gy + ' L' + (gx - 5) + ',' + (gy - 16) + ' M' + gx + ',' + gy + ' L' + (gx + 5) + ',' + (gy - 18), GRASS, 2.2);
      }
    }
    var gaps = opts.gaps == null ? 1 : opts.gaps;
    var bx = x + rw;
    if (gaps === 0) {
      s += rect(bx, y + 1, 12, h - 2, BANK, LINE, 1.2);
    } else if (gaps === 1) {
      s += rect(bx, y + 1, 12, h * 0.34, BANK, LINE, 1.2) +
        rect(bx, y + h * 0.66, 12, h * 0.33, BANK, LINE, 1.2);
      if (opts.net) {
        s += rect(bx + 2, y + h * 0.35, 8, h * 0.30, '#e2e8f0', RED, 1.8) +
          path('M' + (bx + 2) + ',' + (y + h * 0.43) + ' H' + (bx + 10) +
            ' M' + (bx + 2) + ',' + (y + h * 0.50) + ' H' + (bx + 10) +
            ' M' + (bx + 2) + ',' + (y + h * 0.57) + ' H' + (bx + 10), RED, 1.2);
      }
    } else {
      s += rect(bx, y + 1, 12, h * 0.14, BANK, LINE, 1.2) +
        rect(bx, y + h * 0.32, 12, h * 0.12, BANK, LINE, 1.2) +
        rect(bx, y + h * 0.58, 12, h * 0.12, BANK, LINE, 1.2) +
        rect(bx, y + h * 0.84, 12, h * 0.15, BANK, LINE, 1.2);
    }
    return s;
  }

  function fishGroup(cx, cy, count) {
    var pts = [[-34, -22], [12, -26], [-12, 0], [32, -4], [-30, 24], [16, 22]];
    var s = '';
    for (var i = 0; i < Math.min(count, pts.length); i++) {
      s += linhFish(cx + pts[i][0], cy + pts[i][1], 0.68, i % 2 === 1);
    }
    return s;
  }

  function drawG1(c, done) {
    var s = '<rect width="400" height="236" rx="16" fill="#f1f5f9"/>';
    var left = fieldRiver(14, 16, 174, 146, c.scene);
    if (!done) {
      var extra = '';
      if (c.extra === 'float') {
        extra = dot(116, 60, 7, AMBER, LINE, 1.4) + dot(142, 60, 7, AMBER, LINE, 1.4);
      } else if (c.extra === 'pole') {
        extra = rect(148, 42, 10, 88, '#ffffff', BLUE, 2, 2) + path('M148,62 H158 M148,84 H158 M148,106 H158', RED, 2);
      } else if (c.extra === 'long') {
        extra = lab(134, 54, '+1 th', '+1 mo', BLUE, 22);
      } else if (c.extra === 'short') {
        extra = lab(134, 54, '15 d', '15 d', RED, 22);
      }
      return s + left + extra +
        S.arrow(194, 88, 220, 88, SLATE, 4) +
        rect(226, 16, 160, 146, '#f8fafc', SLATE, 1.8, 10, ' stroke-dasharray="6 5"') +
        same(306, 98, '?', RED, 40) +
        lab(101, 202, c.tag.vi, c.tag.en, INK, 22) +
        lab(306, 202, 'ra sao?', 'result?', SLATE, 22);
    }
    var cnt = c.answer === 0 ? 6 : (c.answer === 1 ? 3 : 1);
    var col = c.answer === 0 ? GREEN : (c.answer === 1 ? BLUE : RED);
    var rvi = c.answer === 0 ? 'nhiều hơn' : (c.answer === 1 ? 'vẫn thế' : 'ít hơn');
    var ren = c.answer === 0 ? 'more' : (c.answer === 1 ? 'same' : 'fewer');
    return s + left +
      S.arrow(194, 88, 220, 88, col, 4) +
      rect(226, 16, 160, 146, FIELD_LT, col, 2.2, 10, ' class="found"') +
      fishGroup(306, 88, cnt) +
      lab(101, 202, c.tag.vi, c.tag.en, INK, 22) +
      lab(306, 202, rvi, ren, col, 22);
  }

  function drawG2(c, done) {
    var s = '<rect width="400" height="236" rx="16" fill="#f1f5f9"/>';
    var body = '';
    if (c.kind === 'drift') {
      body = riverScene(22, 18, 356, 146, false) +
        rect(170, 84, 24, 62, '#e2e8f0', LINE, 1.6, 4) +
        fry(132, 100) + fry(146, 118) + fry(120, 130) + fry(156, 106) + fry(142, 136);
    } else if (c.kind === 'grow') {
      body = rect(22, 18, 164, 146, FIELD_LT, LINE, 1.6, 8) +
        linhFish(104, 112, 0.55, false) + lab(104, 54, 'tháng 7', 'July', SLATE, 22) +
        S.arrow(190, 92, 210, 92, SLATE, 4) +
        rect(214, 18, 164, 146, FIELD_LT, LINE, 1.6, 8) +
        linhFish(296, 112, 1.35, false) + lab(296, 54, 'tháng 10', 'Oct', BLUE, 22);
    } else if (c.kind === 'leave') {
      body = fieldRiver(22, 18, 356, 146, { gaps: 1 }) +
        S.arrow(212, 92, 128, 92, BLUE, 4) +
        linhFish(242, 82, 0.72, true) + linhFish(278, 100, 0.72, true) + linhFish(226, 114, 0.72, true);
    } else if (c.kind === 'hole') {
      body = riverScene(22, 18, 356, 146, true) +
        linhFish(204, 142, 0.85, false) + linhFish(224, 126, 0.8, true);
    } else if (c.kind === 'eggs') {
      body = riverScene(22, 18, 356, 146, false) +
        linhFish(196, 112, 1.45, false) +
        dot(192, 118, 2.5, AMBER) + dot(200, 119, 2.5, AMBER) + dot(185, 116, 2.5, AMBER);
    } else {
      body = rect(22, 18, 356, 146, FIELD_LT, LINE, 1.6, 8) +
        linhFish(156, 94, 1.3, false) +
        dot(248, 86, 10, GRASS) + dot(276, 104, 9, BANK) + dot(298, 82, 8, GRASS);
    }
    var mark = done ? rect(22, 18, 356, 146, 'none', GREEN, 2.8, 8, ' class="found"') : '';
    var capVi = done ? c.doneCap.vi : c.clueCap.vi;
    var capEn = done ? c.doneCap.en : c.clueCap.en;
    return s + body + mark + lab(200, 202, capVi, capEn, done ? GREEN : INK, 22);
  }

  var GAMES = [
    {
      id: 'count', task: 'b8ln-t1',
      name: q('Cuối mùa đồng nhiều cá linh hơn hay ít hơn?', 'More or fewer linh fish on the field at season’s end?'),
      rule: q('Mỗi câu giả sử đổi một chi tiết so với mùa lũ mẫu (ngập hai tháng, vài khe thông sông). Con đoán cuối mùa cá ra sao.',
        'Each case changes one thing from the supposed baseline flood (two months, several river gaps). Guess how fish numbers change.'),
      choices: [q('Nhiều hơn', 'More'), q('Gần như vẫn thế', 'About the same'), q('Ít hơn', 'Fewer')],
      cases: [
        {
          id: 'g1-1', answer: 2, scene: { gaps: 1, net: true }, tag: q('lưới dày', 'fine net'),
          ask: q('Giả sử khe nước vào đồng bị lưới mắt dày bịt kín suốt đầu mùa lũ.', 'Suppose a fine-mesh net blocks the field inlet all early flood.'),
          why: q('Cá bột và cá con bị chặn ở khe vào đồng nên cuối mùa đồng có ít cá linh hơn.', 'Fry and young fish are blocked at the inlet, leaving fewer linh fish at season’s end.')
        },
        {
          id: 'g1-2', answer: 0, scene: { gaps: 1 }, extra: 'long', tag: q('+1 tháng', '+1 month'),
          ask: q('Giả sử đồng ngập nước lâu thêm một tháng nữa so với mùa mẫu.', 'Suppose the field stays flooded one month longer than in the baseline season.'),
          why: q('Đồng ngập lâu hơn cho cá con thêm thời gian ăn rong mùn và lớn lên nên cuối mùa nhiều cá hơn.', 'Longer flooding gives young fish more time to feed and grow, leaving more fish.')
        },
        {
          id: 'g1-3', answer: 0, scene: { gaps: 3 }, tag: q('+3 khe', '+3 gaps'),
          ask: q('Giả sử mở thêm ba khe thông nước từ sông vào cánh đồng.', 'Suppose three extra water gaps are opened from the river into the field.'),
          why: q('Nhiều khe thông giúp thêm nhiều cá bột theo nước tràn vào đồng nên cuối mùa nhiều cá hơn.', 'More open gaps let more drifting fry enter with floodwater, leaving more fish.')
        },
        {
          id: 'g1-4', answer: 1, scene: { gaps: 1 }, extra: 'float', tag: q('đổi phao', 'floats'),
          ask: q('Giả sử người ta chỉ đổi màu phao nổi trên lưới bên bờ từ trắng sang cam.', 'Suppose people only change the colour of bank floats from white to orange.'),
          why: q('Màu phao không đổi dòng nước, đường vào đồng hay nguồn thức ăn nên số cá gần như vẫn thế.', 'Float colour does not change water flow, entry paths or food, so fish stay about the same.')
        },
        {
          id: 'g1-5', answer: 1, scene: { gaps: 1 }, extra: 'pole', tag: q('sơn cột', 'gauge'),
          ask: q('Giả sử cột thước đo mực nước bên bờ kênh được sơn lại cho rõ số.', 'Suppose the water-gauge pole on the canal bank is freshly repainted.'),
          why: q('Sơn lại thước đo không làm đổi mực nước hay khe thông nên lượng cá cuối mùa gần như vẫn thế.', 'Repainting a gauge pole changes neither water depth nor inlets, so fish stay about the same.')
        },
        {
          id: 'g1-6', answer: 2, scene: { gaps: 1 }, extra: 'short', tag: q('15 ngày', '15 days'),
          ask: q('Giả sử nước về trễ và rút sớm, cả mùa đồng chỉ ngập 15 ngày.', 'Suppose floods arrive late and drain early, flooding the field for only 15 days.'),
          why: q('Thời gian ngập quá ngắn nên ít cá con kịp vào đồng và lớn lên, cuối mùa ít cá hơn hẳn.', 'Such brief flooding leaves little time to enter and grow, so far fewer fish remain.')
        }
      ],
      draw: drawG1
    },
    {
      id: 'clue', task: 'b8ln-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc dấu hiệu thực tế về cá linh mùa nước nổi rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each real-world clue about flood-season linh fish, then pick Idea A, B or C that explains it best.'),
      choices: [q('Ý A', 'Idea A'), q('Ý B', 'Idea B'), q('Ý C', 'Idea C')],
      cases: [
        {
          id: 'g2-1', answer: 0, kind: 'drift',
          clueCap: q('lưới giữa dòng có cá bột', 'mid-river net catches fry'),
          doneCap: q('cá bột trôi về hạ lưu', 'fry drift downstream'),
          ask: q('Lưới mắt nhỏ đặt giữa dòng sông đầu mùa lũ dính hàng ngàn cá bột li ti.', 'A fine net set mid-river in early flood catches thousands of tiny fry.'),
          opts: [
            q('A: Cá bột đang trôi theo dòng nước chảy mạnh về hạ lưu.', 'A: Fry are drifting downstream with the strong current.'),
            q('B: Cá bột đang tự bơi ngược dòng lên phía thượng nguồn.', 'B: Fry are swimming upstream on their own.'),
            q('C: Cá bột vừa sinh ra từ lớp cát đáy giữa lòng sông.', 'C: Fry just appeared from sand on the riverbed.')
          ],
          why: q('Cá bột mới nở bơi rất yếu nên đầu mùa lũ chúng trôi theo dòng sông lớn về hạ lưu.', 'Newly hatched fry swim very weakly, so early flood currents carry them downstream.')
        },
        {
          id: 'g2-2', answer: 2, kind: 'grow',
          clueCap: q('tháng 10 dài hơn tháng 7', 'Oct longer than Jul'),
          doneCap: q('cá lớn nhanh trong đồng', 'fish grew on field'),
          ask: q('Cá linh bắt vào tháng 10 dài gấp mấy lần cá linh bắt hồi tháng 7.', 'Linh fish caught in October are several times longer than those caught in July.'),
          opts: [
            q('A: Cá tháng 10 là loài cá khác hẳn bơi từ ngoài biển vào.', 'A: October fish are a different species arriving from the sea.'),
            q('B: Cá tháng 7 bị nước lũ làm teo nhỏ lại khi mới nở.', 'B: July fish shrank in size because of floodwater.'),
            q('C: Cá con đã ăn và lớn nhanh trong đồng ngập suốt mùa lũ.', 'C: Young fish fed and grew fast on the flooded field.')
          ],
          why: q('Đồng ngập rộng, ấm và giàu thức ăn giúp cá linh non lớn nhanh từ tháng 7 tới tháng 10.', 'Warm, food-rich flooded fields let young linh fish grow quickly from July to October.')
        },
        {
          id: 'g2-3', answer: 2, kind: 'leave',
          clueCap: q('miệng kênh dày cá linh', 'canal mouth packed'),
          doneCap: q('cá rời đồng ra sông', 'fish leave for river'),
          ask: q('Nước trên đồng vừa bắt đầu rút, miệng kênh chảy ra sông dày đặc cá linh.', 'As field water begins to recede, canal mouths leading to the river pack with linh fish.'),
          opts: [
            q('A: Cá đang tìm chỗ nông cạn để nằm ngủ qua mùa khô.', 'A: Fish are seeking shallow mud to sleep through dry season.'),
            q('B: Cá bị cuốn ngược từ sông vào đồng khi nước đang rút.', 'B: Fish are pushed back into the field while water drains.'),
            q('C: Đàn cá đang theo dòng nước rút rời đồng ngập để ra sông.', 'C: Fish are following draining water out of the field to the river.')
          ],
          why: q('Khi nước rút cuối năm, cá linh rời đồng ngập theo các con kênh ra sông lớn.', 'When water recedes late in the year, linh fish leave fields via canals back to the river.')
        },
        {
          id: 'g2-4', answer: 1, kind: 'hole',
          clueCap: q('mùa khô chỉ ở hố sâu', 'dry season: deep holes'),
          doneCap: q('hố sâu giữ cá mùa khô', 'deep holes shelter fish'),
          ask: q('Giữa mùa khô, chỉ gặp cá linh ở các khúc sông có hố sâu dưới đáy.', 'In mid-dry season, linh fish are found only in river stretches with deep holes.'),
          opts: [
            q('A: Mùa khô cá linh không cần nước mà trú trên bờ cát.', 'A: In dry season linh fish need no water and rest on sand.'),
            q('B: Các hố sâu lòng sông là nơi cá trú ẩn qua mùa khô.', 'B: Deep riverbed holes shelter the fish through the dry season.'),
            q('C: Cá linh chỉ đẻ trứng vào đúng lúc nước sông cạn nhất.', 'C: Linh fish spawn only when the river is at its lowest.')
          ],
          why: q('Hố sâu dưới lòng sông còn nước mát và yên là nơi cá linh trú qua mùa khô chờ lũ sau.', 'Deep riverbed holes stay wet and calm, sheltering linh fish through the dry season.')
        },
        {
          id: 'g2-5', answer: 1, kind: 'eggs',
          clueCap: q('bụng cá mẹ đầy trứng', 'female full of eggs'),
          doneCap: q('sắp đẻ khi nước lên', 'ready to spawn in flood'),
          ask: q('Bụng nhiều con cá linh mẹ đầy trứng đúng lúc nước sông bắt đầu dâng lên.', 'Many adult female linh fish are full of eggs right as river levels begin to rise.'),
          opts: [
            q('A: Cá mẹ vừa ăn quá no rong tảo ở ngoài đồng khô.', 'A: Females just overate algae on the dry fields.'),
            q('B: Cá sắp tới lúc đẻ trứng để dòng nước đầu lũ mang đi.', 'B: Fish are ready to spawn so early flood currents carry eggs.'),
            q('C: Cá mẹ chuẩn bị rời sông ra biển sinh sống cả năm.', 'C: Females are about to leave the river for the sea.')
          ],
          why: q('Cá linh đẻ đúng đầu mùa lũ để dòng nước chảy mạnh cuốn trứng và cá bột về hạ lưu.', 'Linh fish spawn at flood onset so strong currents carry eggs and fry downstream.')
        },
        {
          id: 'g2-6', answer: 0, kind: 'diet',
          clueCap: q('bụng đầy rong và mùn', 'bellies full of algae'),
          doneCap: q('đồng ngập là nơi ăn', 'field is feeding ground'),
          ask: q('Kiểm tra cá linh con bắt trong đồng ngập thấy bụng đầy rong xanh và mùn nâu.', 'Young linh fish caught in flooded fields have bellies full of green algae and brown detritus.'),
          opts: [
            q('A: Đồng ngập là nơi cá con kiếm thức ăn để lớn nhanh.', 'A: Flooded fields serve as rich feeding grounds for young fish.'),
            q('B: Cá linh con chỉ săn các loài cá lớn hơn mình trong đồng.', 'B: Young linh fish only hunt larger fish on the field.'),
            q('C: Rong và mùn không phải thức ăn mà chỉ dính vào vảy cá.', 'C: Algae and detritus are not food and only stick to scales.')
          ],
          why: q('Trong đồng ngập, rong tảo, cỏ mục và mùn hữu cơ là nguồn thức ăn dồi dào nuôi cá linh con.', 'Algae, rotting plants and detritus in flooded fields provide rich food for growing fry.')
        }
      ],
      draw: drawG2
    }
  ];

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-linh-fish-w', '.b8ln .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8ln .wk-seg{flex-wrap:wrap}.b8ln .wk-seg button{min-height:46px;min-width:48px}.b8ln .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8ln'), redraw = [];
    container.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) {
        return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) };
      });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [
        h('span.wk-label', null, [bi(label)]),
        h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))
      ]);
    }

    var pic = KL.svg.create(400, 236, {
      alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5],
      function (i) {
        var b = book[st.game], id = GAMES[st.game].cases[i].id;
        var m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
        var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
        return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
      },
      function (i) {
        var g = st.game, id = GAMES[g].cases[i].id;
        st.at[g] = i;
        st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
      }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2],
      function (i) {
        var s = st.shown[st.game], c = now();
        var lbl = (c.opts && c.opts[i]) ? c.opts[i] : GAMES[st.game].choices[i];
        return { pressed: !!s && s.pick === i, label: lbl };
      },
      function (i) {
        var g = st.game, c = now();
        if (st.shown[g]) { st.shown[g].late = true; return; }
        var right = i === c.answer;
        st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
        if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
      }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = GAMES[st.game].draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, GAMES: GAMES, NEED: NEED,
    draw: { path: path, rect: rect, dot: dot, poly: poly, linhFish: linhFish, fry: fry, riverScene: riverScene, fieldRiver: fieldRiver }
  };
  KL.registerWidget('b8-linh-fish/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
