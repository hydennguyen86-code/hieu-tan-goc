/* Widget for b8-barnacle: (1) how a supposed pier-post patch near the upper edge of the barnacle
 * band with sparse barnacles fares (fare better, about the same, or fare worse) when one change
 * happens, (2) reading six real-world clues about acorn barnacles (shut top plates at low tide,
 * feathery fans moving underwater, white rings left on a post, young barnacles packed near adults,
 * higher barnacle band on the shaded side of a post, rough moored hull vs smooth scraped hull).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (giờ|phút|lượt|tấm|đôi|câu|lần|cọc|miếng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (hours?|h|min|minutes?|sweeps?|plates?|pairs?|cases?|times?|posts?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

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

  /* ---------- pure SVG drawing helpers ---------- */
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b',
    SKY = '#e0f2fe', WATER = '#bae6fd', SURF = '#0284c7',
    WOOD = '#92400e', WOOD_DARK = '#78350f', WOOD_LIGHT = '#b45309',
    SHELL = '#e2e8f0', SHELL_LIGHT = '#f8fafc', SHELL_DARK = '#94a3b8',
    MUSSEL = '#1e3a8a', SNAIL = '#b45309', STAR = '#f97316',
    WEED = '#15803d', PLANKTON = '#22c55e',
    BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', ORANGE = '#ea580c', YELLOW = '#fde047';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + '/>';
  }

  /** Tiny volcano-shaped acorn barnacle centred at (cx, baseY), scale s.
   *  opts: { open, fans, waterInside, ringOnly } */
  function barnacle(cx, baseY, s, opts) {
    var k = s || 1, o = opts || {};
    if (o.ringOnly) {
      return '<ellipse cx="' + r1(cx) + '" cy="' + r1(baseY) + '" rx="' + r1(9 * k) + '" ry="' + r1(5 * k) +
        '" fill="none" stroke="' + SHELL_LIGHT + '" stroke-width="' + r1(2.2 * k) + '"/>' +
        '<ellipse cx="' + r1(cx) + '" cy="' + r1(baseY) + '" rx="' + r1(9 * k) + '" ry="' + r1(5 * k) +
        '" fill="none" stroke="' + SHELL_DARK + '" stroke-width="' + r1(0.9 * k) + '"/>';
    }
    var out = '<polygon points="' +
      r1(cx - 12 * k) + ',' + r1(baseY) + ' ' +
      r1(cx - 6.5 * k) + ',' + r1(baseY - 12 * k) + ' ' +
      r1(cx + 6.5 * k) + ',' + r1(baseY - 12 * k) + ' ' +
      r1(cx + 12 * k) + ',' + r1(baseY) +
      '" fill="' + SHELL + '" stroke="' + LINE + '" stroke-width="' + r1(1.4 * k) + '"/>';
    /* Wall plate seams */
    out += path(
      'M' + r1(cx - 4 * k) + ',' + r1(baseY) + ' L' + r1(cx - 2.2 * k) + ',' + r1(baseY - 12 * k) +
      ' M' + r1(cx + 4 * k) + ',' + r1(baseY) + ' L' + r1(cx + 2.2 * k) + ',' + r1(baseY - 12 * k),
      SHELL_DARK, r1(1.2 * k)
    );
    if (o.waterInside) {
      out += '<ellipse cx="' + r1(cx) + '" cy="' + r1(baseY - 5 * k) + '" rx="' + r1(5.2 * k) + '" ry="' + r1(3.2 * k) +
        '" fill="' + SURF + '" opacity="0.6"/>';
    }
    if (o.open || o.fans) {
      /* Open top doors angled outward */
      out += path(
        'M' + r1(cx - 6 * k) + ',' + r1(baseY - 12 * k) + ' L' + r1(cx - 9 * k) + ',' + r1(baseY - 16 * k) +
        ' M' + r1(cx + 6 * k) + ',' + r1(baseY - 12 * k) + ' L' + r1(cx + 9 * k) + ',' + r1(baseY - 16 * k),
        LINE, r1(1.8 * k), ' stroke-linecap="round"'
      );
      if (o.fans) {
        /* Feathery legs fanning into water */
        out += path(
          'M' + r1(cx - 2 * k) + ',' + r1(baseY - 12 * k) + ' Q' + r1(cx - 9 * k) + ',' + r1(baseY - 22 * k) + ' ' + r1(cx - 12 * k) + ',' + r1(baseY - 28 * k) +
          ' M' + r1(cx) + ',' + r1(baseY - 12 * k) + ' Q' + r1(cx - 2 * k) + ',' + r1(baseY - 24 * k) + ' ' + r1(cx - 4 * k) + ',' + r1(baseY - 31 * k) +
          ' M' + r1(cx + 1 * k) + ',' + r1(baseY - 12 * k) + ' Q' + r1(cx + 6 * k) + ',' + r1(baseY - 23 * k) + ' ' + r1(cx + 9 * k) + ',' + r1(baseY - 29 * k) +
          ' M' + r1(cx + 3 * k) + ',' + r1(baseY - 12 * k) + ' Q' + r1(cx + 11 * k) + ',' + r1(baseY - 20 * k) + ' ' + r1(cx + 14 * k) + ',' + r1(baseY - 24 * k),
          AMBER, r1(1.5 * k), ' stroke-linecap="round"'
        );
      }
    } else {
      /* Four top plates shut tight */
      out += '<polygon points="' +
        r1(cx - 6.2 * k) + ',' + r1(baseY - 12 * k) + ' ' +
        r1(cx) + ',' + r1(baseY - 14.5 * k) + ' ' +
        r1(cx + 6.2 * k) + ',' + r1(baseY - 12 * k) +
        '" fill="' + SHELL_LIGHT + '" stroke="' + LINE + '" stroke-width="' + r1(1.3 * k) + '"/>';
    }
    return out;
  }

  /** Barnacle cluster stuck to a pier post (cx, y0..y1), half-width hw, count n. */
  function barnacleBand(cx, y0, y1, hw, rows, cols, s) {
    var out = '', k = s || 0.36;
    for (var r = 0; r < rows; r++) {
      var by = y0 + (rows === 1 ? (y1 - y0) / 2 : r * (y1 - y0) / (rows - 1));
      for (var c = 0; c < cols; c++) {
        var bx = cx - hw + (cols === 1 ? hw : c * (2 * hw) / (cols - 1));
        out += barnacle(bx, by, k);
      }
    }
    return out;
  }

  /** Wooden pier post from topY to botY centred at cx, width w. */
  function pierPost(cx, topY, botY, w) {
    var x0 = cx - w / 2;
    return rect(x0, topY, w, botY - topY, WOOD, WOOD_DARK, 1.8, 3) +
      path(
        'M' + r1(x0 + w * 0.28) + ',' + r1(topY + 6) + ' V' + r1(botY - 6) +
        ' M' + r1(x0 + w * 0.7) + ',' + r1(topY + 10) + ' V' + r1(botY - 8),
        WOOD_DARK, 1.1
      );
  }

  function mussel(cx, cy, s) {
    var k = s || 1;
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(10 * k) + '" ry="' + r1(5.2 * k) +
      '" fill="' + MUSSEL + '" stroke="' + INK + '" stroke-width="' + r1(1.3 * k) + '"/>' +
      path('M' + r1(cx - 5 * k) + ',' + r1(cy) + ' Q' + r1(cx) + ',' + r1(cy - 2.4 * k) + ' ' + r1(cx + 6 * k) + ',' + r1(cy), '#60a5fa', r1(1 * k));
  }

  function snail(cx, cy, s) {
    var k = s || 1;
    return '<polygon points="' +
      r1(cx - 9 * k) + ',' + r1(cy + 4 * k) + ' ' +
      r1(cx) + ',' + r1(cy - 10 * k) + ' ' +
      r1(cx + 10 * k) + ',' + r1(cy + 5 * k) +
      '" fill="' + SNAIL + '" stroke="' + INK + '" stroke-width="' + r1(1.3 * k) + '"/>' +
      path('M' + r1(cx - 5 * k) + ',' + r1(cy) + ' H' + r1(cx + 6 * k) +
        ' M' + r1(cx - 3 * k) + ',' + r1(cy - 4 * k) + ' H' + r1(cx + 4 * k), '#fde68a', r1(1.2 * k));
  }

  function seaStar(cx, cy, r) {
    var pts = [];
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5;
      var rad = i % 2 === 0 ? r : r * 0.44;
      pts.push(r1(cx + rad * Math.cos(a)) + ',' + r1(cy + rad * Math.sin(a)));
    }
    return '<polygon points="' + pts.join(' ') + '" fill="' + STAR + '" stroke="' + WOOD_DARK + '" stroke-width="1.3"/>';
  }

  function seaweed(cx, baseY, h) {
    return path(
      'M' + r1(cx) + ',' + r1(baseY) + ' Q' + r1(cx - 7) + ',' + r1(baseY - h * 0.45) + ' ' + r1(cx - 2) + ',' + r1(baseY - h) +
      ' M' + r1(cx) + ',' + r1(baseY) + ' Q' + r1(cx + 8) + ',' + r1(baseY - h * 0.5) + ' ' + r1(cx + 5) + ',' + r1(baseY - h * 0.85),
      WEED, 2.8, ' stroke-linecap="round"'
    );
  }

  function boatHull(cx, waterY, s, opts) {
    var k = s || 1, o = opts || {};
    var out = '<polygon points="' +
      r1(cx - 46 * k) + ',' + r1(waterY - 12 * k) + ' ' +
      r1(cx + 46 * k) + ',' + r1(waterY - 12 * k) + ' ' +
      r1(cx + 32 * k) + ',' + r1(waterY + 12 * k) + ' ' +
      r1(cx - 34 * k) + ',' + r1(waterY + 12 * k) +
      '" fill="' + WOOD_LIGHT + '" stroke="' + LINE + '" stroke-width="1.8"/>' +
      rect(cx - 18 * k, waterY - 26 * k, 32 * k, 14 * k, '#f8fafc', LINE, 1.5, 3);
    if (o.fouled) {
      for (var i = -2; i <= 2; i++) {
        out += dot(cx + i * 13 * k, waterY + 13 * k, 3.8 * k, SHELL, LINE);
      }
    }
    return out;
  }

  function sunDisc(cx, cy, r, opts) {
    var o = opts || {}, s = dot(cx, cy, r, YELLOW, AMBER);
    if (o.rays) {
      for (var i = 0; i < 8; i++) {
        var a = i * Math.PI / 4;
        s += path(
          'M' + r1(cx + (r + 3) * Math.cos(a)) + ',' + r1(cy + (r + 3) * Math.sin(a)) +
          ' L' + r1(cx + (r + 9) * Math.cos(a)) + ',' + r1(cy + (r + 9) * Math.sin(a)),
          AMBER, 2.2, ' stroke-linecap="round"'
        );
      }
    }
    return s;
  }

  function waveLine(x1, x2, y, color) {
    var mid = (x1 + x2) / 2, q1 = (x1 + mid) / 2, q2 = (mid + x2) / 2;
    return path(
      'M' + r1(x1) + ',' + r1(y) +
      ' Q' + r1(q1) + ',' + r1(y - 4) + ' ' + r1(mid) + ',' + r1(y) +
      ' Q' + r1(q2) + ',' + r1(y + 4) + ' ' + r1(x2) + ',' + r1(y),
      color || SURF, 2.6, ' stroke-linecap="round"'
    );
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: How do the barnacles fare? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var FARE_OPTS = [
    q('Hà sống tốt hơn', 'Barnacles fare better'),
    q('Gần như không đổi', 'About the same'),
    q('Hà sống kém hơn', 'Barnacles fare worse')
  ];
  function gCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'fare', kind: kind, tag: tag, keys: [0, 1, 2], opts: FARE_OPTS, answer: answer, ask: ask, why: why };
  }
  var FARE = [
    gCase('b1', 'shade', q('thêm bóng râm che nắng', 'shade blocks midday sun'), 0,
      q('Giả sử một khoảng cọc gần mép trên dải hà, hà đang bám thưa. Mái cầu tàu mới làm thêm bóng râm che nắng trưa lúc nước ròng. Hà ra sao?',
        'Suppose a post patch near the upper barnacle edge holds sparse barnacles. A new pier roof shades it from midday sun at low tide. How do the barnacles fare?'),
      q('Bóng râm che nắng trưa giúp khoảng cọc đỡ nóng và ít khô hơn lúc nước ròng nên hà sống tốt hơn.',
        'Midday shade keeps the patch cooler and less dry at low tide, so barnacles fare better.')),
    gCase('b2', 'shortWet', q('nước ngập ngắn một nửa', 'half as much wet time'), 2,
      q('Giả sử một khoảng cọc gần mép trên dải hà, hà đang bám thưa. Thời gian nước ngập mỗi ngày ở khoảng cọc đó giảm đi một nửa. Hà ra sao?',
        'Suppose a post patch near the upper barnacle edge holds sparse barnacles. Daily submerged time there is cut in half. How do the barnacles fare?'),
      q('Thời gian ngập giảm một nửa khiến hà phơi lâu hơn và ít có lúc mở quạt lọc thức ăn nên sống kém hơn.',
        'Half as much time underwater leaves longer exposure and less time to fan for food, so barnacles fare worse.')),
    gCase('b3', 'snails', q('ốc săn mồi kéo tới đông', 'many predatory snails'), 2,
      q('Giả sử một khoảng cọc gần mép trên dải hà, hà đang bám thưa. Một đàn ốc săn mồi kéo tới bám rất đông ngay trên khoảng cọc ấy. Hà ra sao?',
        'Suppose a post patch near the upper barnacle edge holds sparse barnacles. Many predatory snails gather right onto that patch. How do the barnacles fare?'),
      q('Ốc săn mồi kéo tới đông ăn thịt đàn hà làm số hà sống được trên khoảng cọc giảm mạnh.',
        'A crowd of predatory snails eats the barnacles, cutting how many survive on that patch.')),
    gCase('b4', 'rail', q('sơn lại lan can trên cầu', 'repaint upper bridge rail'), 1,
      q('Giả sử một khoảng cọc gần mép trên dải hà, hà đang bám thưa. Thợ sơn lại hàng lan can trên mặt cầu cao, không chạm hay nhỏ sơn xuống cọc. Hà ra sao?',
        'Suppose a post patch near the upper barnacle edge holds sparse barnacles. Workers repaint the high pier railing without touching or dripping on the post. How do the barnacles fare?'),
      q('Sơn lan can trên cao không chạm tới cọc nên nước ngập, nắng gió và sinh vật quanh đàn hà đều giữ nguyên.',
        'Repainting a high railing untouched by the post changes neither water, sun nor organisms around the barnacles.')),
    gCase('b5', 'farBoat', q('dời chiếc ghe ở bến khác', 'move boat at another dock'), 1,
      q('Giả sử một khoảng cọc gần mép trên dải hà, hà đang bám thưa. Người ta dời một chiếc ghe đang neo ở bến khác cách xa đó. Hà ra sao?',
        'Suppose a post patch near the upper barnacle edge holds sparse barnacles. Someone moves a boat moored at a distant dock far away. How do the barnacles fare?'),
      q('Chiếc ghe ở tận bến khác nên việc dời ghe không làm đổi nước, nắng hay kẻ thù quanh khoảng cọc này.',
        'Moving a boat at a distant dock leaves water, sunlight and predators around this post unchanged.')),
    gCase('b6', 'moreWet', q('ngập lâu thêm, vắng kẻ thù', 'longer tide, no predators'), 0,
      q('Giả sử một khoảng cọc gần mép trên dải hà, hà đang bám thưa. Mỗi ngày nước ngập lâu hơn một chút và chỗ đó vẫn vắng loài ăn hà. Hà ra sao?',
        'Suppose a post patch near the upper barnacle edge holds sparse barnacles. Water covers it a bit longer each day while predators stay absent. How do the barnacles fare?'),
      q('Ngập lâu hơn một chút mà vẫn vắng kẻ thù giúp hà bớt mất ẩm và có thêm lúc mở cửa quạt thức ăn.',
        'A bit more submerged time without predators cuts drying and gives barnacles extra time to fan for food.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['sleep', q('đang ngủ đông', 'hibernating')],
      ['stone', q('vỏ đã hoá đá', 'turned to stone')],
      ['holdWater', q('giữ nước đỡ khô', 'holding water in')]
    ], 2,
      q('Khi nước biển rút để cọc phơi ngoài nắng, bốn tấm cửa trên đỉnh mỗi con hà sun đều khép kín chặt. Dấu này nói gì?',
        'When the tide drops and leaves pier posts in the sun, the four top plates of each acorn barnacle shut tight. What does this clue say?'),
      q('Khép chặt bốn tấm cửa giúp con hà giữ nước bên trong cơ thể để khỏi bị khô lúc nước ròng (Ý C).',
        'Shutting the four top plates traps water inside the barnacle so it does not dry out at low tide (Choice C).')),
    cCase('u2', [
      ['catchFood', q('lọc bắt phù du', 'catching plankton')],
      ['swimAway', q('đẩy thân bơi đi', 'swimming away')],
      ['chewWood', q('cào ăn gỗ cọc', 'scraping wood')]
    ], 0,
      q('Lúc nước dâng ngập cọc, con thấy từ đỉnh mỗi con hà có chùm quạt lông tơ thò ra thụt vào liên tục trong nước. Dấu này nói gì?',
        'Once seawater covers the post, tiny feathery fans sweep in and out from the top of each barnacle. What does this clue say?'),
      q('Chùm quạt lông tơ là các đôi chân đang quạt nước lọc bắt sinh vật phù du đưa vào miệng (Ý A).',
        'Those feathery fans are jointed legs sweeping seawater to catch plankton for food (Choice A).')),
    cCase('u3', [
      ['glueRing', q('đế keo hà còn lại', 'leftover glue base')],
      ['fishEggs', q('dấu trứng cá đẻ', 'fish egg rings')],
      ['saltRing', q('vết muối kết tinh', 'dried salt rings')]
    ], 0,
      q('Trên một cây cọc cũ còn rất nhiều vòng tròn màu trắng bám chặt nhưng không thấy con hà nào bên trong. Dấu này nói gì?',
        'An old post carries many stuck white circular rings with no barnacles left inside them. What does this clue say?'),
      q('Con hà đã chết hoặc bị cạo đi, còn phần đế dán keo rất chắc của nó vẫn bám lại lâu dài trên cọc (Ý A).',
        'The barnacles died or were scraped off, leaving their strongly glued white bases behind on the post (Choice A).')),
    cCase('u4', [
      ['glueYoung', q('hà lớn đẻ sát bên', 'adults lay nearby')],
      ['seekAdults', q('ấu trùng tới gần', 'larvae seek adults')],
      ['wavePack', q('sóng dồn một góc', 'waves pack one spot')]
    ], 1,
      q('Quan sát tảng đá ven biển, thấy rất nhiều con hà nhỏ mới mọc bám dày đặc sát bên những con hà lớn. Dấu này nói gì?',
        'On a coastal rock, dozens of tiny young barnacles settle thickly right next to adult barnacles. What does this clue say?'),
      q('Ấu trùng bơi theo nước thường dò tìm và chọn bám sát chỗ đã có hà lớn sống được (Ý B).',
        'Swimming larvae often sense and settle right next to places where adult barnacles already live (Choice B).')),
    cCase('u5', [
      ['likeDark', q('hà ưa chỗ tối hẳn', 'prefers total dark')],
      ['shadeWet', q('bóng râm bớt khô', 'shade cuts drying')],
      ['thickWood', q('mặt khuất dày gỗ', 'more wood in shade')]
    ], 1,
      q('Trên cùng một cây cọc cầu tàu, mặt khuất bóng râm có dải hà bám lên cao hơn hẳn mặt phơi nắng suốt trưa. Dấu này nói gì?',
        'On the same pier post, the shaded face carries barnacles noticeably higher than the sun-baked face. What does this clue say?'),
      q('Mặt khuất bóng râm ít bị nắng làm khô nên hà chịu được thời gian phơi dài hơn và bám cao hơn (Ý B).',
        'Shade reduces drying from sun, letting barnacles endure longer exposure and settle higher (Choice B).')),
    cCase('u6', [
      ['fearEngine', q('hà sợ tiếng máy', 'fears boat engines')],
      ['paintWash', q('sơn rửa trôi hà', 'paint washes off')],
      ['needTime', q('cần lúc bám, lớn', 'needs time to grow')]
    ], 2,
      q('Chiếc ghe đậu yên lâu ngày có đáy xù xì đầy hà, còn chiếc ghe chạy hằng ngày và được cạo định kì thì đáy nhẵn hơn hẳn. Dấu này nói gì?',
        'A long-moored boat has a rough barnacle-coated hull, while a boat sailed daily and scraped regularly stays much smoother. What does this clue say?'),
      q('Ấu trùng hà cần mặt đậu yên và đủ thời gian để bám chắc rồi lớn dày lên đáy ghe (Ý C).',
        'Barnacle larvae need calm mooring and time to settle firmly and grow thick on a boat hull (Choice C).'))
  ];

  var GAMES = [
    {
      id: 'fare', task: 'b8bn-t1',
      name: q('Đổi thế này thì hà ra sao?', 'How do the barnacles fare?'),
      rule: q('Mỗi câu giả sử có một thay đổi ở khoảng cọc gần mép trên dải hà đang bám thưa. Con đoán hà sống tốt hơn, gần như không đổi hay kém hơn.',
        'In each case, one change happens to a supposed sparse patch near the upper barnacle edge. Guess if barnacles fare better, about the same, or worse.'),
      cases: FARE
    },
    {
      id: 'clue', task: 'b8bn-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thực tế trên cọc cầu tàu, đá hay đáy ghe rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each real-world clue from pier posts, rocks or boat hulls, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawFareEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the change, never the outcome */
    var s = rect(18, 18, 164, 144, SKY, LINE, 2, 10);
    if (kind === 'shade') {
      s += rect(20, 126, 160, 34, WATER, null, 0, 6) +
        waveLine(20, 180, 126) +
        pierPost(100, 34, 158, 32) +
        barnacleBand(100, 86, 114, 9, 2, 2, 0.34) +
        rect(40, 22, 112, 16, SLATE, LINE, 1.8, 3) +
        '<polygon points="48,38 144,38 134,124 58,124" fill="#64748b" opacity="0.24"/>';
    } else if (kind === 'shortWet') {
      s += rect(20, 134, 160, 26, WATER, null, 0, 6) +
        waveLine(20, 180, 134) +
        path('M24,104 H176', SURF, 2, ' stroke-dasharray="5 4"') +
        KL.svg.arrow(156, 106, 156, 132, RED, 4) +
        pierPost(92, 30, 158, 32) +
        barnacleBand(92, 86, 114, 9, 2, 2, 0.34) +
        sunDisc(44, 44, 10, { rays: true });
    } else if (kind === 'snails') {
      s += rect(20, 114, 160, 46, WATER, null, 0, 6) +
        waveLine(20, 180, 114) +
        pierPost(100, 30, 158, 34) +
        barnacleBand(100, 86, 112, 9, 2, 2, 0.34) +
        snail(74, 106, 0.95) + snail(126, 102, 0.95) + snail(100, 132, 0.95);
    } else if (kind === 'rail') {
      s += rect(20, 126, 160, 34, WATER, null, 0, 6) +
        waveLine(20, 180, 126) +
        pierPost(100, 56, 158, 30) +
        barnacleBand(100, 90, 114, 8, 2, 2, 0.32) +
        rect(24, 48, 152, 10, SLATE, LINE, 1.6, 2) +
        path('M36,28 H164 M56,28 V48 M100,28 V48 M144,28 V48', AMBER, 3.2, ' stroke-linecap="round"');
    } else if (kind === 'farBoat') {
      s += rect(20, 118, 160, 42, WATER, null, 0, 6) +
        waveLine(20, 180, 118) +
        pierPost(52, 34, 158, 26) +
        barnacleBand(52, 86, 110, 7, 2, 2, 0.3) +
        path('M86,26 V154', '#94a3b8', 1.8, ' stroke-dasharray="4 4"') +
        boatHull(136, 118, 0.56) +
        KL.svg.arrow(122, 82, 164, 82, BLUE, 4);
    } else if (kind === 'moreWet') {
      s += rect(20, 92, 160, 68, WATER, null, 0, 6) +
        waveLine(20, 180, 92) +
        path('M24,126 H176', SURF, 2, ' stroke-dasharray="5 4"') +
        KL.svg.arrow(156, 124, 156, 96, BLUE, 4) +
        pierPost(92, 30, 158, 32) +
        barnacleBand(92, 84, 112, 9, 2, 2, 0.34);
    }
    return s;
  }

  function drawFareResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var s = '<g class="found">' + rect(224, 18, 158, 144, '#ffffff', LINE, 2, 10) +
      rect(226, 126, 154, 34, WATER, null, 0, 6) +
      waveLine(226, 380, 126) +
      pierPost(286, 32, 158, 34);
    if (ans === 0) {
      s += barnacleBand(286, 76, 118, 11, 4, 3, 0.35) +
        KL.svg.arrow(356, 106, 356, 36, GREEN, 5);
    } else if (ans === 1) {
      s += barnacleBand(286, 86, 114, 9, 2, 2, 0.34) +
        path('M338,68 H368 M338,82 H368', BLUE, 4.5, ' stroke-linecap="round"');
    } else {
      s += barnacle(284, 104, 0.36, { ringOnly: true }) + barnacle(294, 114, 0.36, { ringOnly: true }) +
        KL.svg.arrow(356, 38, 356, 106, RED, 5);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'sleep') {
      s += dot(cx, cy, 11, '#cbd5e1', SLATE) +
        path('M' + (cx - 6) + ',' + (cy - 2) + ' H' + (cx + 6) + ' L' + (cx - 6) + ',' + (cy + 6) + ' H' + (cx + 6), BLUE, 2);
    } else if (kind === 'stone') {
      s += '<polygon points="' + (cx - 14) + ',' + (cy + 12) + ' ' + (cx - 8) + ',' + (cy - 10) + ' ' + (cx + 10) + ',' + (cy - 8) + ' ' + (cx + 15) + ',' + (cy + 12) + '" fill="' + SHELL_DARK + '" stroke="' + LINE + '" stroke-width="1.5"/>';
    } else if (kind === 'holdWater') {
      s += barnacle(cx, cy + 12, 1.15, { waterInside: true });
    } else if (kind === 'catchFood') {
      s += barnacle(cx, cy + 16, 0.85, { fans: true }) +
        dot(cx - 11, cy - 12, 2.4, PLANKTON) + dot(cx + 10, cy - 14, 2.4, PLANKTON);
    } else if (kind === 'swimAway') {
      s += barnacle(cx - 6, cy + 10, 0.8) + path('M' + (cx + 6) + ',' + cy + ' H' + (cx + 18) + ' M' + (cx + 13) + ',' + (cy - 4) + ' L' + (cx + 18) + ',' + cy + ' L' + (cx + 13) + ',' + (cy + 4), BLUE, 2);
    } else if (kind === 'chewWood') {
      s += rect(cx - 16, cy + 4, 32, 12, WOOD, WOOD_DARK, 1.4, 2) + barnacle(cx, cy + 4, 0.8);
    } else if (kind === 'glueRing') {
      s += rect(cx - 18, cy - 14, 36, 28, WOOD, WOOD_DARK, 1.2, 3) +
        barnacle(cx - 6, cy - 2, 0.72, { ringOnly: true }) + barnacle(cx + 7, cy + 6, 0.72, { ringOnly: true });
    } else if (kind === 'fishEggs') {
      s += dot(cx - 7, cy - 4, 4, YELLOW, AMBER) + dot(cx + 5, cy - 5, 4, YELLOW, AMBER) + dot(cx, cy + 5, 4, YELLOW, AMBER);
    } else if (kind === 'saltRing') {
      s += rect(cx - 10, cy - 10, 10, 10, '#ffffff', SLATE, 1.4, 1) + rect(cx, cy, 10, 10, '#ffffff', SLATE, 1.4, 1);
    } else if (kind === 'glueYoung') {
      s += barnacle(cx - 6, cy + 12, 1.0) + dot(cx + 10, cy + 8, 4, YELLOW, AMBER);
    } else if (kind === 'seekAdults') {
      s += barnacle(cx + 5, cy + 12, 1.0) + barnacle(cx - 11, cy + 12, 0.55) +
        path('M' + (cx - 14) + ',' + (cy - 10) + ' Q' + (cx - 6) + ',' + (cy - 12) + ' ' + (cx - 2) + ',' + (cy - 3), BLUE, 2, ' stroke-linecap="round"');
    } else if (kind === 'wavePack') {
      s += waveLine(cx - 18, cx + 18, cy - 4) + waveLine(cx - 18, cx + 18, cy + 8);
    } else if (kind === 'likeDark') {
      s += rect(cx - 18, cy - 14, 36, 28, '#1e293b', LINE, 1.2, 3) + barnacle(cx, cy + 10, 0.85);
    } else if (kind === 'shadeWet') {
      s += rect(cx - 18, cy - 14, 18, 28, '#cbd5e1', null, 0, 2) +
        rect(cx, cy - 14, 18, 28, '#fef3c7', null, 0, 2) +
        barnacle(cx - 9, cy + 6, 0.6) + sunDisc(cx + 9, cy - 6, 4.5);
    } else if (kind === 'thickWood') {
      s += rect(cx - 15, cy - 14, 18, 28, WOOD, WOOD_DARK, 1.3, 2) + rect(cx + 5, cy - 14, 10, 28, WOOD_LIGHT, WOOD_DARK, 1.3, 2);
    } else if (kind === 'fearEngine') {
      s += dot(cx - 4, cy, 8, SLATE, LINE) + path('M' + (cx + 8) + ',' + (cy - 8) + ' Q' + (cx + 14) + ',' + cy + ' ' + (cx + 8) + ',' + (cy + 8), RED, 2);
    } else if (kind === 'paintWash') {
      s += rect(cx - 14, cy - 4, 28, 12, '#38bdf8', BLUE, 1.4, 3) + dot(cx, cy - 12, 3, SURF);
    } else if (kind === 'needTime') {
      s += dot(cx, cy, 13, '#ffffff', BLUE) +
        path('M' + cx + ',' + cy + ' V' + (cy - 8) + ' M' + cx + ',' + cy + ' L' + (cx + 6) + ',' + (cy + 3), INK, 2, ' stroke-linecap="round"');
    }
    return s;
  }

  function clueRow(yc, row, name, isAns, done) {
    return KL.svg.t(24, yc + 8, name, name, { size: 22, weight: 800, fill: INK }) +
      clueIcon(row[0], 72, yc) +
      KL.svg.t(229, yc - 5, row[1].vi, row[1].en, { size: 22, weight: 700, fill: done && isAns ? GREEN : INK });
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'fare') {
      s += drawFareEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawFareResult(c.answer);
      }
      s += KL.svg.t(200, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
      return s;
    }
    if (done) {
      s += '<rect class="best" x="6" y="' + (5 + 82 * c.answer) + '" width="388" height="82" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      s += clueRow(46 + 82 * i, row, 'ABC'[i], i === c.answer, done);
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 46 + 82 * i;
        return i === c.answer ? checkMark(370, yc) : crossMark(370, yc, 7);
      }).join('') + '</g>';
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-barnacle-w', '.b8bn .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8bn .wk-seg{flex-wrap:wrap}.b8bn .wk-seg button{min-height:46px;min-width:48px}.b8bn .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8bn'), redraw = [];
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

    var pic = KL.svg.create(400, 256, {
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
        var s = st.shown[st.game];
        return { pressed: !!s && s.pick === i, label: now().opts[i] };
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
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, FARE: FARE, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, barnacle: barnacle, barnacleBand: barnacleBand,
      pierPost: pierPost, mussel: mussel, snail: snail, seaStar: seaStar, seaweed: seaweed,
      boatHull: boatHull, sunDisc: sunDisc, waveLine: waveLine, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-barnacle/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
