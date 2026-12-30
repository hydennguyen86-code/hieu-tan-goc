/* Widget for p8-railway: (1) change one thing on an assumed railway track section
 * (sleepers 60 cm apart, clean stone 25 cm thick, medium train load) and predict whether
 * pressure on the soil beneath the sleepers becomes larger, almost unchanged, or smaller;
 * (2) read a real railway clue and pick A, B or C.
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [0, 2, 2, 1, 1, 0]. Game 2 answer sequence: [2, 0, 0, 1, 1, 2]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kPa|Pa|N\/cm²|N\/m²|cm²|m²|mm|cm|m|N|tấn|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (kPa|Pa|N\/cm²|N\/m²|cm²|m²|mm|cm|m|N|tonnes|sentences|times)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- pure SVG string drawing helpers ---------- */
  var INK = '#0f172a', LINE = '#334155', STEEL = '#475569', STEEL_LIGHT = '#94a3b8',
    GREY = '#cbd5e1', BLUE = '#1d4ed8', WATER = '#38bdf8', SKY = '#bae6fd',
    RED = '#dc2626', ORANGE = '#ea580c', GREEN = '#15803d',
    SOIL = '#a16207', SOIL_DARK = '#713f12', MUD = '#78716c',
    STONE = '#94a3b8', STONE_ALT = '#cbd5e1', STONE_EDGE = '#475569',
    SLEEPER = '#64748b', SLEEPER_PAINT = '#0d9488', WOOD = '#92400e',
    CAR = '#2563eb', CARGO = '#f59e0b';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function shape(d, fill, stroke, w, more) {
    return '<path d="' + d + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '"' : '') + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function poly(points, fill, stroke, sw, extra) {
    return '<polygon points="' + points + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '" stroke-linejoin="round"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, extra) {
    var sw = extra && extra.indexOf('stroke-width=') >= 0 ? '' : ' stroke-width="1.8"';
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '"' + sw : '') + (extra || '') + '/>';
  }
  function ell(cx, cy, rx, ry, fill, stroke, sw, extra) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '"' +
      ' fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }

  /** One angular crushed-stone piece centred at (cx, cy) with radius r. */
  function stonePiece(cx, cy, r, fill, stroke, seed) {
    var a0 = ((seed || 0) * 37) % 60;
    var pts = [];
    for (var i = 0; i < 5; i++) {
      var deg = a0 + i * 72 + ((i + (seed || 0)) % 2 ? 10 : -8);
      var rad = deg * Math.PI / 180;
      var rr = r * (i % 2 === 0 ? 1.05 : 0.82);
      pts.push(r1(cx + rr * Math.cos(rad)) + ',' + r1(cy + rr * Math.sin(rad)));
    }
    return poly(pts.join(' '), fill || STONE, stroke || STONE_EDGE, 1.3);
  }

  /** One smooth round river pebble centred at (cx, cy). */
  function pebble(cx, cy, rx, ry, fill, stroke) {
    return ell(cx, cy, rx, ry, fill || '#d6d3d1', stroke || '#57534e', 1.4);
  }

  /** End-on steel rail I-profile standing on baseY with height h. */
  function railProfile(cx, baseY, h, fill, stroke) {
    var k = (h || 20) / 20;
    var f = fill || STEEL, st = stroke || INK;
    var d = 'M' + r1(cx - 7 * k) + ',' + r1(baseY) +
      ' H' + r1(cx + 7 * k) +
      ' V' + r1(baseY - 3.5 * k) +
      ' L' + r1(cx + 2.5 * k) + ',' + r1(baseY - 5 * k) +
      ' V' + r1(baseY - 14 * k) +
      ' L' + r1(cx + 5 * k) + ',' + r1(baseY - 16 * k) +
      ' V' + r1(baseY - 20 * k) +
      ' H' + r1(cx - 5 * k) +
      ' V' + r1(baseY - 16 * k) +
      ' L' + r1(cx - 2.5 * k) + ',' + r1(baseY - 14 * k) +
      ' V' + r1(baseY - 5 * k) +
      ' L' + r1(cx - 7 * k) + ',' + r1(baseY - 3.5 * k) + ' Z';
    return shape(d, f, st, 1.4);
  }

  /** Fill a trapezoidal ballast area (top [cx-tw/2..cx+tw/2] at topY, bottom [cx-bw/2..cx+bw/2] at botY)
   *  with angular crushed stones (or pebbles if opts.pebbles). */
  function stoneBed(cx, topY, botY, topW, botW, opts) {
    opts = opts || {};
    var neutral = !!opts.neutral;
    var bg = opts.muddy ? '#a8a29e' : (neutral ? '#e2e8f0' : '#e2e8f0');
    var edge = neutral ? '#64748b' : STONE_EDGE;
    var s = '<g class="ballast-bed" data-h="' + Math.round(botY - topY) + '">';
    s += poly(
      r1(cx - topW / 2) + ',' + r1(topY) + ' ' +
      r1(cx + topW / 2) + ',' + r1(topY) + ' ' +
      r1(cx + botW / 2) + ',' + r1(botY) + ' ' +
      r1(cx - botW / 2) + ',' + r1(botY),
      bg, edge, 1.8
    );
    var rows = Math.max(2, Math.floor((botY - topY) / 11));
    var idx = 0;
    for (var row = 0; row < rows; row++) {
      var frac = (row + 0.5) / rows;
      var y = topY + frac * (botY - topY);
      var w = topW + (botW - topW) * frac - 14;
      var cols = Math.max(3, Math.floor(w / 14));
      for (var c = 0; c < cols; c++) {
        var x = cx - w / 2 + (c + 0.5) * (w / cols) + ((row % 2) ? 2 : -2);
        var col = neutral
          ? ((idx % 2) ? '#cbd5e1' : '#94a3b8')
          : (opts.muddy && (idx % 3 === 0) ? MUD : ((idx % 2) ? STONE : STONE_ALT));
        if (opts.pebbles) {
          s += pebble(x, y, 5.5, 4.2, col, edge);
        } else {
          s += stonePiece(x, y, 5.4, col, edge, idx);
        }
        idx++;
      }
    }
    s += '</g>';
    return s;
  }

  /** End-on cross-section of a railway track centred on cx with soil top at soilY.
   *  opts: { w, ballastH, sleeperW, sleeperH, railH, soilH, arrows, muddy, pebbles, concrete,
   *          noSleeper, noBallast, sag, neutral, wheel } */
  function trackCross(cx, soilY, opts) {
    opts = opts || {};
    var w = opts.w || 220;
    var soilH = opts.soilH || 24;
    var ballastH = opts.noBallast ? 0 : (opts.ballastH || 34);
    var sleeperW = opts.sleeperW || Math.round(w * 0.58);
    var sleeperH = opts.noSleeper ? 0 : (opts.sleeperH || 12);
    var railH = opts.railH || 18;
    var neutral = !!opts.neutral;
    var soilFill = neutral ? '#cbd5e1' : SOIL;
    var soilStroke = neutral ? '#64748b' : SOIL_DARK;
    var s = '<g class="track-cross">';

    /* Soil base */
    if (opts.sag) {
      s += shape(
        'M' + r1(cx - w / 2) + ',' + r1(soilY) +
        ' L' + r1(cx - 46) + ',' + r1(soilY) +
        ' Q' + r1(cx) + ',' + r1(soilY + 14) + ' ' + r1(cx + 46) + ',' + r1(soilY) +
        ' L' + r1(cx + w / 2) + ',' + r1(soilY) +
        ' V' + r1(soilY + soilH) + ' H' + r1(cx - w / 2) + ' Z',
        soilFill, soilStroke, 2
      );
    } else {
      s += rect(cx - w / 2, soilY, w, soilH, soilFill, soilStroke, 2, 4);
    }

    var sleeperBot = soilY - ballastH;
    /* Ballast or concrete slab */
    if (!opts.noBallast) {
      if (opts.concrete) {
        s += rect(cx - sleeperW / 2 - 14, sleeperBot, sleeperW + 28, ballastH,
          neutral ? '#94a3b8' : '#cbd5e1', neutral ? '#475569' : LINE, 2, 4, ' class="concrete-slab"');
      } else {
        s += stoneBed(cx, sleeperBot, soilY, sleeperW + 16, Math.min(w - 10, sleeperW + 16 + ballastH * 1.45),
          { muddy: opts.muddy, pebbles: opts.pebbles, neutral: neutral });
      }
    }

    /* Sleeper */
    var railBaseY = sleeperBot - sleeperH;
    if (!opts.noSleeper) {
      s += rect(cx - sleeperW / 2, railBaseY, sleeperW, sleeperH,
        neutral ? '#94a3b8' : (opts.sleeperCol || SLEEPER), neutral ? '#475569' : INK, 1.8, 2,
        ' class="sleeper" data-w="' + sleeperW + '"');
    }

    /* Two steel rails */
    var railDx = Math.round(sleeperW * 0.28);
    var railFill = neutral ? '#64748b' : STEEL;
    var railStroke = neutral ? '#334155' : INK;
    var ry = opts.sag && opts.noSleeper ? soilY + 8 : railBaseY;
    s += railProfile(cx - railDx, ry, railH, railFill, railStroke);
    s += railProfile(cx + railDx, ry, railH, railFill, railStroke);

    /* Optional spreading force arrows (fewer/thicker at top, more/smaller and wider down) */
    if (opts.arrows) {
      s += KL.svg.arrow(cx - railDx, ry - railH - 22, cx - railDx, ry - railH - 2, RED, 5);
      s += KL.svg.arrow(cx + railDx, ry - railH - 22, cx + railDx, ry - railH - 2, RED, 5);
      /* Middle layer arrows under sleeper */
      var my1 = sleeperBot + 4, my2 = soilY - 4;
      s += KL.svg.arrow(cx - railDx - 4, my1, cx - railDx - 22, my2, ORANGE, 3.2);
      s += KL.svg.arrow(cx - 10, my1, cx - 14, my2, ORANGE, 3.2);
      s += KL.svg.arrow(cx + 10, my1, cx + 14, my2, ORANGE, 3.2);
      s += KL.svg.arrow(cx + railDx + 4, my1, cx + railDx + 22, my2, ORANGE, 3.2);
      /* Bottom layer small wide arrows into soil */
      var by1 = soilY + 3, by2 = soilY + soilH - 3;
      [-74, -44, -15, 15, 44, 74].forEach(function (dx) {
        s += KL.svg.arrow(cx + dx, by1, cx + dx, by2, '#b45309', 2.4);
      });
    }

    s += '</g>';
    return s;
  }

  /** Side-view railway track segment from x0 with width w, soil top at soilY.
   *  opts: { ballastH, sleepers, sleeperW, sleeperCol, sag, wheel, heavyCargo, sign, muddy, tamping, arrows } */
  function trackSide(x0, w, soilY, opts) {
    opts = opts || {};
    var ballastH = opts.ballastH || 26;
    var sleepers = opts.sleepers || 6;
    var sleeperW = opts.sleeperW || 16;
    var sleeperH = 11;
    var soilH = 24;
    var cx = x0 + w / 2;
    var s = '<g class="track-side" data-sleepers="' + sleepers + '" data-ballast="' + ballastH + '" data-sw="' + sleeperW + '">';

    /* Soil base */
    if (opts.sag) {
      s += shape(
        'M' + r1(x0) + ',' + r1(soilY) +
        ' L' + r1(cx - 54) + ',' + r1(soilY) +
        ' Q' + r1(cx) + ',' + r1(soilY + 13) + ' ' + r1(cx + 54) + ',' + r1(soilY) +
        ' L' + r1(x0 + w) + ',' + r1(soilY) +
        ' V' + r1(soilY + soilH) + ' H' + r1(x0) + ' Z',
        SOIL, SOIL_DARK, 2
      );
    } else {
      s += rect(x0, soilY, w, soilH, SOIL, SOIL_DARK, 2, 4);
    }

    /* Ballast bed */
    var bedTop = soilY - ballastH;
    s += stoneBed(cx, bedTop, soilY, w - 8, w, { muddy: opts.muddy });

    /* Sleepers along the track */
    var gap = (w - 28) / Math.max(1, sleepers);
    var railTopY = bedTop - sleeperH;
    for (var i = 0; i < sleepers; i++) {
      var sx = x0 + 14 + (i + 0.5) * gap - sleeperW / 2;
      var dy = (opts.sag && Math.abs(sx + sleeperW / 2 - cx) < 42) ? 6 : 0;
      s += rect(sx, railTopY + dy, sleeperW, sleeperH, opts.sleeperCol || SLEEPER, INK, 1.6, 2, ' class="tie"');
    }

    /* Steel rail bar on top of sleepers */
    if (opts.sag) {
      s += shape(
        'M' + r1(x0 + 4) + ',' + r1(railTopY - 8) +
        ' Q' + r1(cx) + ',' + r1(railTopY + 1) + ' ' + r1(x0 + w - 4) + ',' + r1(railTopY - 8) +
        ' V' + r1(railTopY) +
        ' Q' + r1(cx) + ',' + r1(railTopY + 9) + ' ' + r1(x0 + 4) + ',' + r1(railTopY) + ' Z',
        STEEL, INK, 1.8
      );
    } else {
      s += rect(x0 + 4, railTopY - 8, w - 8, 8, STEEL, INK, 1.8, 2);
    }

    /* Optional mud splashes beside sleepers */
    if (opts.mudSplash) {
      s += dot(cx - 26, bedTop - 4, 6, MUD, SOIL_DARK, ' stroke-width="1.4"');
      s += dot(cx + 22, bedTop - 6, 7, MUD, SOIL_DARK, ' stroke-width="1.4"');
      s += dot(cx + 4, bedTop - 10, 5, MUD, SOIL_DARK, ' stroke-width="1.4"');
    }

    /* Optional train wheel + car body */
    if (opts.wheel) {
      var wr = 18;
      var wy = railTopY - 8 - wr + (opts.sag ? 5 : 0);
      var wx = opts.wheelX || cx;
      /* Car body */
      s += rect(wx - 46, wy - 36, 92, 26, CAR, INK, 2, 5);
      /* Extra heavy cargo crates on top */
      if (opts.heavyCargo) {
        s += rect(wx - 36, wy - 58, 32, 22, CARGO, INK, 1.8, 3, ' class="cargo"');
        s += rect(wx + 4, wy - 58, 32, 22, CARGO, INK, 1.8, 3, ' class="cargo"');
      }
      /* Wheel */
      s += dot(wx, wy, wr, '#64748b', INK, ' stroke-width="2.4"');
      s += dot(wx, wy, 7, '#cbd5e1', INK, ' stroke-width="1.6"');
    }

    /* Optional trackside station sign */
    if (opts.sign) {
      s += path('M' + r1(x0 + w - 26) + ',' + r1(bedTop) + ' V' + r1(bedTop - 52), LINE, 3.2);
      s += rect(x0 + w - 50, bedTop - 74, 48, 24, '#fef08a', LINE, 2, 4, ' class="station-sign"');
      s += path('M' + r1(x0 + w - 42) + ',' + r1(bedTop - 62) + ' H' + r1(x0 + w - 10), INK, 2.5);
    }

    /* Optional tamping tool prongs */
    if (opts.tamping) {
      s += rect(cx - 20, railTopY - 52, 40, 18, ORANGE, INK, 2, 4);
      s += path('M' + r1(cx - 12) + ',' + r1(railTopY - 34) + ' L' + r1(cx - 18) + ',' + r1(bedTop + 8) +
        ' M' + r1(cx + 12) + ',' + r1(railTopY - 34) + ' L' + r1(cx + 18) + ',' + r1(bedTop + 8), INK, 3.6, ' stroke-linecap="round"');
      s += KL.svg.arrow(cx - 28, bedTop + 14, cx - 10, bedTop + 8, BLUE, 3.5);
      s += KL.svg.arrow(cx + 28, bedTop + 14, cx + 10, bedTop + 8, BLUE, 3.5);
    }

    /* Result force arrows below soil line */
    if (opts.arrows === 'high') {
      s += KL.svg.arrow(cx - 22, soilY - 4, cx - 22, soilY + soilH - 2, RED, 5);
      s += KL.svg.arrow(cx + 22, soilY - 4, cx + 22, soilY + soilH - 2, RED, 5);
    } else if (opts.arrows === 'low') {
      [-64, -32, 0, 32, 64].forEach(function (dx) {
        s += KL.svg.arrow(cx + dx, soilY + 2, cx + dx, soilY + soilH - 4, GREEN, 2.6);
      });
    } else if (opts.arrows === 'same') {
      [-40, 0, 40].forEach(function (dx) {
        s += KL.svg.arrow(cx + dx, soilY + 1, cx + dx, soilY + soilH - 3, BLUE, 3.4);
      });
    }

    s += '</g>';
    return s;
  }

  /* ---------- Game 1: Soil pressure change? Answer sequence: [0, 2, 2, 1, 1, 0] ---------- */
  var CHANGE_OPTS = [
    q('Lớn hơn', 'Larger'),
    q('Gần như không đổi', 'Almost unchanged'),
    q('Nhỏ hơn', 'Smaller')
  ];
  var CHANGE_RES = [
    q('áp suất đất lớn hơn', 'soil pressure is larger'),
    q('gần như không đổi', 'almost unchanged'),
    q('áp suất đất nhỏ hơn', 'soil pressure is smaller')
  ];
  var CHANGE = [
    {
      id: 's1', game: 'change', kind: 'halfSleepers', answer: 0, opts: CHANGE_OPTS,
      tag: q('bớt một nửa tà vẹt', 'remove half the sleepers'),
      ask: q('Trên đoạn đường tàu giả sử (tà vẹt cách nhau 60 cm, đá sạch dày 25 cm, tàu chở vừa), người ta tháo bớt một nửa số tà vẹt. Áp suất lên nền đất dưới mỗi tà vẹt sẽ thế nào?',
        'On an assumed track (sleepers 60 cm apart, clean stone 25 cm thick, medium load), half the sleepers are removed. How does soil pressure under the sleepers change?'),
      why: q('Bớt một nửa tà vẹt làm cùng tải trọng tàu dồn lên ít chỗ đỡ hơn, diện tích bị ép giảm nên áp suất lên đất lớn hơn.',
        'Removing half the sleepers packs the same train load onto fewer supports, cutting the area pressed so soil pressure grows.')
    },
    {
      id: 's2', game: 'change', kind: 'thickBallast', answer: 2, opts: CHANGE_OPTS,
      tag: q('đổ lớp đá dày thêm', 'make stone layer thicker'),
      ask: q('Đổ lớp đá dăm sạch dày thêm so với mức 25 cm (phần đá thêm nhẹ hơn đoàn tàu rất nhiều). Áp suất lên nền đất dưới tà vẹt sẽ thế nào?',
        'Add more clean crushed stone to make the layer thicker than 25 cm (extra stone is far lighter than the train). How does soil pressure change?'),
      why: q('Lớp đá dày hơn giúp lực toả rộng ra diện tích đất lớn hơn, trong khi đá thêm rất nhẹ so với tàu, nên áp suất xuống đất nhỏ hơn.',
        'A thicker stone bed spreads force over a wider patch of soil while adding little weight compared with the train, so soil pressure drops.')
    },
    {
      id: 's3', game: 'change', kind: 'wideSleepers', answer: 2, opts: CHANGE_OPTS,
      tag: q('tà vẹt đáy rộng hơn', 'use wider-base sleepers'),
      ask: q('Thay các thanh tà vẹt cũ bằng loại tà vẹt có mặt đáy rộng hơn, khoảng cách và lớp đá giữ nguyên. Áp suất lên nền đất dưới tà vẹt sẽ thế nào?',
        'Replace the sleepers with wider-base sleepers while keeping spacing and stone depth the same. How does soil pressure change?'),
      why: q('Đáy tà vẹt rộng hơn truyền lực xuống vùng đá và đất rộng hơn, nên theo p = F/S áp suất lên đất nhỏ hơn.',
        'A wider sleeper base passes force across a larger patch of stone and soil, so by p = F/S soil pressure is smaller.')
    },
    {
      id: 's4', game: 'change', kind: 'paintSleepers', answer: 1, opts: CHANGE_OPTS,
      tag: q('sơn tà vẹt màu khác', 'repaint sleepers new colour'),
      ask: q('Thợ bảo dưỡng quét một lớp sơn màu khác lên mặt ngoài các thanh tà vẹt, không đổi kích cỡ hay lớp đá. Áp suất lên nền đất sẽ thế nào?',
        'Crews paint the outside of the sleepers a different colour without changing their size or the stone layer. How does soil pressure change?'),
      why: q('Lớp sơn mỏng đổi màu không thay đổi đáng kể lực ép hay diện tích bị ép, nên áp suất lên đất gần như không đổi.',
        'A thin coat of new paint barely changes the force or area pressed, so soil pressure stays almost unchanged.')
    },
    {
      id: 's5', game: 'change', kind: 'swapSign', answer: 1, opts: CHANGE_OPTS,
      tag: q('đổi biển tên ga bên lề', 'swap trackside station sign'),
      ask: q('Nhà ga thay tấm biển tên ga mới cắm bên lề đường, còn ray, tà vẹt, đá và đoàn tàu giữ nguyên. Áp suất lên nền đất dưới tà vẹt sẽ thế nào?',
        'The station swaps the name sign beside the track while rails, sleepers, stone, and train stay the same. How does soil pressure under the sleepers change?'),
      why: q('Biển tên ga đứng tách rời bên lề đường, không ảnh hưởng tới lực của tàu hay diện tích đỡ ray nên áp suất gần như không đổi.',
        'The trackside sign sits off the track and changes neither train force nor support area, so pressure under the sleepers is almost unchanged.')
    },
    {
      id: 's6', game: 'change', kind: 'heavyCargo', answer: 0, opts: CHANGE_OPTS,
      tag: q('chất thêm nhiều hàng', 'load much heavier cargo'),
      ask: q('Người ta chất thêm nhiều hàng hoá nặng lên các toa tàu chạy qua đoạn đường đó. Áp suất lên nền đất dưới tà vẹt sẽ thế nào?',
        'Workers load much more heavy cargo onto the train cars rolling over that same section. How does soil pressure under the sleepers change?'),
      why: q('Chất thêm hàng làm tăng áp lực F đè xuống ray, trong khi diện tích đỡ S giữ nguyên, nên áp suất lên nền đất lớn hơn.',
        'Extra cargo raises the pressing force F on the rails while the supporting area S stays the same, so soil pressure is larger.')
    }
  ];

  /* ---------- Game 2: What does this clue tell? Answer sequence: [2, 0, 0, 1, 1, 2] ---------- */
  var CLUE = [
    {
      id: 'd1', game: 'clue', kind: 'noPuddle', answer: 2,
      tag: q('mưa to không đọng vũng', 'heavy rain, no puddles'),
      resTag: q('C. nước thoát qua khe đá', 'C. rain drains through gaps'),
      ask: q('Cơn mưa rào lớn vừa tạnh mà trên mặt lớp đá đường tàu không thấy đọng vũng nước. Dấu này nói gì?',
        'A heavy rainstorm has just stopped, yet no puddles sit on top of the track’s stone bed. What does this clue tell?'),
      opts: [
        q('A. Viên đá dăm hút hết nước mưa vào ruột như miếng bọt biển', 'A. Crushed stones soak up all the rain inside like sponges'),
        q('B. Hai thanh ray thép che kín toàn bộ mặt đá không cho mưa rơi tới', 'B. The two steel rails cover all the stone so rain misses it'),
        q('C. Nước mưa chui xuống và thoát nhanh qua khe hở giữa các viên đá', 'C. Rainwater slips down and drains fast through gaps between stones')
      ],
      why: q('Các viên đá dăm sạch để lại nhiều khe hở thông nhau nên nước mưa chảy thoát nhanh, không đọng làm nhão nền đất.',
        'Clean crushed stones leave open gaps between pieces so rainwater drains quickly instead of soaking and softening the soil.')
    },
    {
      id: 'd2', game: 'clue', kind: 'steepPile', answer: 0,
      tag: q('đống đá dốc hơn đống sỏi', 'stone pile steeper than pebbles'),
      resTag: q('A. góc cạnh cài vào nhau', 'A. sharp edges lock tight'),
      ask: q('Đổ hai đống vật liệu cùng cỡ xuống sân: đống đá đập đứng dốc hẳn hơn đống sỏi sông tròn. Dấu này nói gì?',
        'Two heaps of equal-sized stones are poured out: crushed stone stands much steeper than round river pebbles. What does this clue tell?'),
      opts: [
        q('A. Các góc cạnh của đá đập cài vào nhau nên khó lăn trượt hơn sỏi tròn', 'A. Sharp edges of crushed stone interlock and resist rolling better'),
        q('B. Đá đập nhẹ hơn sỏi tròn nhiều nên tự xếp chồng thành chóp cao hơn', 'B. Crushed stone is much lighter so it stacks into a taller cone'),
        q('C. Đá đập có chất keo tự nhiên dính chặt các viên vào thành một khối', 'C. Crushed stone has natural glue bonding pieces into one block')
      ],
      why: q('Đá đập có nhiều góc cạnh sắc nên cài chặt vào nhau, khó trượt lăn như sỏi tròn; nhờ vậy nó giữ tà vẹt đứng yên.',
        'Angular faces of crushed stone interlock instead of rolling like smooth pebbles, which helps hold sleepers in place.')
    },
    {
      id: 'd3', game: 'clue', kind: 'mudPump', answer: 0,
      tag: q('tàu qua, bùn xám phụt lên', 'train passes, grey mud pumps'),
      resTag: q('A. bùn lấp khe, nước đọng', 'A. mud clogs gaps, traps water'),
      ask: q('Mỗi khi tàu chạy qua một đoạn đường cũ sau mưa, thấy bùn xám phụt lên quanh mép tà vẹt. Dấu này nói gì?',
        'Whenever a train crosses an old track section after rain, grey mud spurts up beside the sleepers. What does this clue tell?'),
      opts: [
        q('A. Khe đá đã bị bùn đất lấp làm đọng nước, nền đất mềm bị ép trồi lên', 'A. Mud clogged the stone gaps, trapped water, and soft soil pumps up'),
        q('B. Các viên đá cứng tự tan thành nước bùn chỉ sau vài chuyến tàu chạy', 'B. Hard stone pieces dissolve into liquid mud after a few trains'),
        q('C. Đầu máy tàu phun nước bùn từ gầm xuống để rửa sạch lớp đá dăm', 'C. The locomotive sprays mud underneath to wash the crushed stone')
      ],
      why: q('Khi bùn đất lấp kín khe đá, nước mưa không thoát được làm nền đất mềm nhão; tàu đè qua sẽ ép bùn trồi lên quanh tà vẹt.',
        'When mud clogs stone gaps, trapped rain softens the soil underneath, and passing trains squeeze that mud upward around sleepers.')
    },
    {
      id: 'd4', game: 'clue', kind: 'tampStone', answer: 1,
      tag: q('máy ấn đá dưới tà vẹt', 'tamping stone under sleeper'),
      resTag: q('B. lấp hổng, đỡ tà vẹt đều', 'B. fill voids, support evenly'),
      ask: q('Ở chỗ ray hơi võng, thợ đường sắt nâng ray lên rồi dùng máy ấn và rung đá chui vào dưới đáy tà vẹt. Dấu này nói gì?',
        'At a slight dip in the rail, crews lift the rail and use a machine to push and pack stone under the sleeper. What does this clue tell?'),
      opts: [
        q('A. Máy ép nung chảy đá rời thành một tấm bê tông cứng liền khối', 'A. The machine melts loose stones into one solid concrete slab'),
        q('B. Nhét và đầm thêm đá lấp chỗ hổng để tà vẹt được đỡ đều, ray phẳng lại', 'B. Packing extra stone fills voids so the sleeper is supported evenly'),
        q('C. Máy ấn mạnh để kéo thanh ray lún sâu thêm xuống lòng nền đất', 'C. The machine pushes hard to sink the steel rail deeper into soil')
      ],
      why: q('Việc chèn đá nhét thêm đá vào khoảng hổng dưới tà vẹt giúp đỡ đều lại thanh ray mà không phải đập cả đoạn đường.',
        'Tamping packs stone into gaps beneath the sleeper so the rail sits level and evenly supported without rebuilding the track.')
    },
    {
      id: 'd5', game: 'clue', kind: 'fewSleepers', answer: 1,
      tag: q('vài tà vẹt cùng lún nhẹ', 'several sleepers dip together'),
      resTag: q('B. ray cứng chia lực ra', 'B. stiff rail shares force'),
      ask: q('Quan sát chậm lúc một bánh tàu lăn ngang qua: không chỉ một thanh tà vẹt ngay dưới bánh mà vài tà vẹt kề bên cũng lún nhẹ cùng lúc. Dấu này nói gì?',
        'Watching closely as one wheel rolls past: not just the sleeper right under it, but several nearby sleepers dip slightly too. What does this clue tell?'),
      opts: [
        q('A. Mặt đất bên dưới kéo cả hàng tà vẹt tụt xuống trước khi bánh tới', 'A. The soil pulls whole rows of sleepers down before the wheel arrives'),
        q('B. Thanh ray thép cứng bắc ngang nên chia lực của một bánh sang vài tà vẹt', 'B. The stiff steel rail spans across and shares one wheel’s force'),
        q('C. Một bánh tàu rộng bằng cả khoảng cách của nhiều thanh tà vẹt cộng lại', 'C. One train wheel is as wide as several sleepers lined up together')
      ],
      why: q('Thanh ray cứng bắc liền qua nhiều tà vẹt nên khi một bánh đè xuống, vài tà vẹt lân cận cùng gánh bớt lực.',
        'Because the stiff rail bridges across multiple sleepers, several neighbouring sleepers share the load of a single wheel.')
    },
    {
      id: 'd6', game: 'clue', kind: 'shinyStrip', answer: 2,
      tag: q('dải hẹp sáng trên mặt ray', 'narrow shiny strip on rail'),
      resTag: q('C. vết bánh chạm rất hẹp', 'C. tiny wheel contact strip'),
      ask: q('Nhìn dọc đỉnh thanh ray ở tuyến tàu hay chạy, giữa mặt thép sẫm màu chỉ có một dải hẹp bóng sáng. Dấu này nói gì?',
        'Looking along the top of a busy rail, there is only one narrow bright shiny strip on the darker steel head. What does this clue tell?'),
      opts: [
        q('A. Thợ đường sắt chỉ đánh bóng đúng một vệt nhỏ cho tàu chạy thẳng', 'A. Crews polish just one thin line to guide the train straight'),
        q('B. Bánh tàu chạm rất nhẹ nên không để lại dấu lên phần mặt ray còn lại', 'B. Wheels touch so lightly that they barely press the rail top'),
        q('C. Chỗ bánh thép tiếp xúc với mặt ray rất nhỏ nên lực dồn vào dải hẹp đó', 'C. Wheel-to-rail contact is tiny, focusing force onto that narrow strip')
      ],
      why: q('Bánh thép tròn cứng chạm lên mặt ray thép cứng chỉ trên một vùng rất nhỏ, tạo thành dải bóng hẹp dọc đỉnh ray.',
        'A hard round steel wheel touches the steel rail over a tiny patch, polishing just a narrow bright strip along the rail top.')
    }
  ];

  var GAMES = [
    {
      id: 'change', task: 'p8tv-t1',
      name: q('Đất bị ép mạnh hơn hay nhẹ hơn?', 'Ground pressed harder or lighter?'),
      rule: q('Mỗi ca đổi một điều so với đoạn đường tàu giả sử: tà vẹt cách nhau 60 cm, lớp đá sạch dày 25 cm, tàu chở vừa. Đoán áp suất lên nền đất dưới tà vẹt lớn hơn, gần như không đổi hay nhỏ hơn.',
        'Each case changes one thing from an assumed track: sleepers 60 cm apart, clean stone 25 cm thick, medium load. Guess if soil pressure under sleepers is larger, almost unchanged, or smaller.'),
      cases: CHANGE
    },
    {
      id: 'clue', task: 'p8tv-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Đọc dấu hiệu trên đường tàu hoặc phép so sánh giả sử rồi chọn ý A, B hay C đúng nhất.',
        'Read the track clue or assumed comparison and pick the best option A, B or C.'),
      cases: CLUE
    }
  ];

  var NEED = 4;

  function changeBadge(ans) {
    var col = ans === 0 ? RED : ans === 1 ? BLUE : GREEN;
    var bg = ans === 0 ? '#fee2e2' : ans === 1 ? '#dbeafe' : '#dcfce7';
    var s = rect(326, 84, 60, 58, bg, col, 2.5, 10, ' class="badge" data-ans="' + ans + '"');
    if (ans === 0) s += KL.svg.arrow(356, 130, 356, 96, RED, 4.5);
    else if (ans === 1) s += path('M341,108 H371 M341,118 H371', BLUE, 4, ' stroke-linecap="round"');
    else s += KL.svg.arrow(356, 96, 356, 130, GREEN, 4.5);
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'change') {
      var arr = done ? (c.answer === 0 ? 'high' : c.answer === 2 ? 'low' : 'same') : null;
      var sag = done && c.answer === 0;
      if (c.kind === 'halfSleepers') {
        s += trackSide(18, 280, 166, { sleepers: 3, ballastH: 26, sleeperW: 16, wheel: true, sag: sag, arrows: arr });
      } else if (c.kind === 'thickBallast') {
        s += trackSide(18, 280, 168, { sleepers: 6, ballastH: 42, sleeperW: 16, wheel: true, arrows: arr });
      } else if (c.kind === 'wideSleepers') {
        s += trackSide(18, 280, 166, { sleepers: 6, ballastH: 26, sleeperW: 28, wheel: true, arrows: arr });
      } else if (c.kind === 'paintSleepers') {
        s += trackSide(18, 280, 166, { sleepers: 6, ballastH: 26, sleeperW: 16, sleeperCol: SLEEPER_PAINT, wheel: true, arrows: arr });
      } else if (c.kind === 'swapSign') {
        s += trackSide(18, 280, 166, { sleepers: 6, ballastH: 26, sleeperW: 16, wheel: true, wheelX: 120, sign: true, arrows: arr });
      } else {
        s += trackSide(18, 280, 166, { sleepers: 6, ballastH: 26, sleeperW: 16, wheel: true, heavyCargo: true, sag: sag, arrows: arr });
      }

      if (!done) {
        s += KL.svg.t(356, 122, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 218, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        var resCol = c.answer === 0 ? RED : c.answer === 1 ? BLUE : GREEN;
        s += '<g class="found" data-ans="' + c.answer + '">' + changeBadge(c.answer) + '</g>';
        s += KL.svg.t(200, 218, CHANGE_RES[c.answer].vi, CHANGE_RES[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: clue */
    if (c.kind === 'noPuddle') {
      /* Rain drops above clean track cross-section; water draining downward when done */
      s += trackCross(158, 164, { w: 230, ballastH: 38, sleeperW: 124, railH: 18 });
      [78, 118, 158, 198, 238].forEach(function (rx) {
        s += path('M' + rx + ',34 L' + (rx - 4) + ',52', WATER, 3, ' stroke-linecap="round"');
        s += path('M' + (rx + 12) + ',58 L' + (rx + 8) + ',76', WATER, 3, ' stroke-linecap="round"');
      });
      if (done) {
        s += KL.svg.arrow(102, 134, 88, 160, BLUE, 3.2);
        s += KL.svg.arrow(214, 134, 228, 160, BLUE, 3.2);
      }
    } else if (c.kind === 'steepPile') {
      /* Left: steep angular stone pile; right: flatter round pebble pile */
      s += rect(18, 174, 278, 14, SOIL, SOIL_DARK, 1.8, 4);
      s += poly('34,174 96,74 158,174', '#e2e8f0', STONE_EDGE, 2);
      [[96, 98], [80, 122], [112, 122], [66, 146], [96, 146], [126, 146], [56, 164], [84, 164], [110, 164], [136, 164]].forEach(function (p, i) {
        s += stonePiece(p[0], p[1], 7, (i % 2) ? STONE : STONE_ALT, STONE_EDGE, i);
      });
      s += poly('166,174 228,126 290,174', '#f5f5f4', '#57534e', 2);
      [[228, 142], [208, 154], [248, 154], [190, 165], [216, 165], [240, 165], [266, 165]].forEach(function (p) {
        s += pebble(p[0], p[1], 7, 5.2);
      });
    } else if (c.kind === 'mudPump') {
      s += trackSide(18, 280, 166, { sleepers: 5, ballastH: 28, sleeperW: 18, wheel: true, muddy: true, mudSplash: true, sag: true });
    } else if (c.kind === 'tampStone') {
      s += trackSide(18, 280, 166, { sleepers: 5, ballastH: 28, sleeperW: 18, sag: !done, tamping: true });
    } else if (c.kind === 'fewSleepers') {
      s += trackSide(18, 280, 166, { sleepers: 6, ballastH: 26, sleeperW: 16, wheel: true, sag: true });
      if (done) {
        [114, 158, 202].forEach(function (ax) {
          s += KL.svg.arrow(ax, 134, ax, 160, RED, 3.4);
        });
      }
    } else {
      /* Close-up top view of steel rail head with a narrow shiny bright strip */
      s += rect(34, 86, 248, 68, '#475569', INK, 2.4, 8);
      s += rect(34, 111, 248, 18, '#f8fafc', '#94a3b8', 1.4, 0, ' class="shiny-strip"');
      s += path('M50,120 H266', '#cbd5e1', 2, ' stroke-dasharray="10 8"');
    }

    if (!done) {
      s += KL.svg.t(351, 122, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 218, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(316, 80, 70, 66, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(351, 122, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
        '</g>';
      s += KL.svg.t(200, 218, c.resTag.vi, c.resTag.en, { size: 22, weight: 800, fill: GREEN });
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-railway-w', '.p8tv .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8tv .wk-seg{flex-wrap:wrap}.p8tv .wk-seg button{min-height:46px;min-width:48px}.p8tv .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8tv'), redraw = [];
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
      alt: q('Hình đoạn đường tàu hoặc dấu hiệu giả sử cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Assumed railway track or clue picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
      var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: now().opts[i] };
    }, function (i) {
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
      if (s.old) return book[g].ok[s.id]
        ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why)
        : join(c.why, AGAIN);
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
    marks: marks, CHANGE: CHANGE, CLUE: CLUE, GAMES: GAMES, NEED: NEED,
    draw: {
      r1: r1, path: path, shape: shape, rect: rect, poly: poly, dot: dot, ell: ell,
      stonePiece: stonePiece, pebble: pebble, railProfile: railProfile, stoneBed: stoneBed,
      trackCross: trackCross, trackSide: trackSide
    }
  };
  KL.registerWidget('p8-railway/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
