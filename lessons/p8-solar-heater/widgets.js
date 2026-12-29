/* Widget for p8-solar-heater: (1) change one thing on an assumed pumpless rooftop solar water heater
 * (tank right above slanted tubes, moderate sun) and predict whether tank water gets hotter, stays about
 * the same, or gets less hot, (2) read a clue from a solar water heater or tube experiment and pick A, B or C.
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [0, 2, 2, 1, 1, 0]. Game 2 answer sequence: [2, 0, 0, 1, 1, 2]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|kg\/m³|kg|kJ|m³|cm|m|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|kg\/m³|kg|kJ|m³|cm|m|sentences|times)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', STEEL = '#64748b', GREY = '#cbd5e1', SOFT = '#f1f5f9',
    BLUE = '#1d4ed8', COOL = '#60a5fa', WATER_LIGHT = '#dbeafe', SKY = '#e0f2fe',
    ORANGE = '#ea580c', HOT = '#fb923c', WARM = '#fdba74', RED = '#dc2626',
    GREEN = '#15803d', SUN = '#f59e0b', SUN_SOFT = '#fef08a', FOAM = '#fde68a',
    TUBE_DARK = '#1e293b', DUST = '#92704a', ROOF = '#b45309', CLOUD = '#94a3b8';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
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

  /** Sun with rays or cloud or crescent moon. mode: 'strong'|'weak'|'moon'|'neutral' */
  function skyIcon(cx, cy, mode) {
    var s = '';
    if (mode === 'moon') {
      s += '<g class="sky-moon">';
      s += dot(cx, cy, 13, '#fef08a', '#ca8a04', ' stroke-width="1.6"');
      s += dot(cx + 6, cy - 3, 11, '#0f172a', null);
      s += dot(cx + 24, cy - 6, 2.2, '#fef08a', null);
      s += dot(cx + 34, cy + 5, 1.8, '#fef08a', null);
      s += '</g>';
      return s;
    }
    var fill = mode === 'neutral' ? '#e2e8f0' : SUN;
    var stroke = mode === 'neutral' ? STEEL : '#d97706';
    s += '<g class="sky-sun">';
    s += dot(cx, cy, 12, fill, stroke, ' stroke-width="1.8"');
    if (mode === 'strong' || mode === 'neutral') {
      for (var i = 0; i < 8; i++) {
        var a = (i * Math.PI) / 4;
        var x1 = cx + 16 * Math.cos(a), y1 = cy + 16 * Math.sin(a);
        var x2 = cx + 21 * Math.cos(a), y2 = cy + 21 * Math.sin(a);
        s += path('M' + r1(x1) + ',' + r1(y1) + ' L' + r1(x2) + ',' + r1(y2), stroke, 2.2, ' stroke-linecap="round"');
      }
    }
    if (mode === 'weak') {
      s += ell(cx + 12, cy + 6, 17, 10, CLOUD, STEEL, 1.6);
      s += ell(cx + 2, cy + 8, 12, 8, CLOUD, null, 0);
      s += ell(cx + 22, cy + 9, 11, 7, CLOUD, null, 0);
    }
    s += '</g>';
    return s;
  }

  /** Horizontal cylindrical tank at (tx, ty, tw, th).
   *  hotState: 'hot'|'warm'|'cool'|'neutral'; opts: { foam, layers, ports } */
  function tank(tx, ty, tw, th, hotState, opts) {
    opts = opts || {};
    var rx = Math.round(th / 2);
    var s = '<g class="solar-tank" data-y="' + r1(ty) + '" data-state="' + (hotState || 'cool') + '">';
    if (opts.foam) {
      s += rect(tx - 6, ty - 6, tw + 12, th + 12, FOAM, '#b45309', 2, rx + 5, ' class="foam-layer"');
    }
    var fill = hotState === 'hot' ? HOT
      : hotState === 'warm' ? WARM
      : hotState === 'neutral' ? '#e2e8f0'
      : '#93c5fd';
    var stroke = hotState === 'neutral' ? STEEL : LINE;
    s += rect(tx, ty, tw, th, fill, stroke, 2.4, rx);
    if (opts.layers && hotState !== 'neutral') {
      var mid = ty + th / 2;
      s += rect(tx + 3, ty + 3, tw - 6, th / 2 - 3, hotState === 'warm' ? WARM : HOT, null, 0, Math.max(4, rx - 3));
      s += rect(tx + 3, mid, tw - 6, th / 2 - 3, COOL, null, 0, Math.max(4, rx - 3));
      s += rect(tx, ty, tw, th, 'none', stroke, 2.4, rx);
    }
    if (opts.ports) {
      s += path('M' + r1(tx + tw) + ',' + r1(ty + th * 0.28) + ' H' + r1(tx + tw + 16), ORANGE, 3.6, ' stroke-linecap="round"');
      s += path('M' + r1(tx + tw) + ',' + r1(ty + th * 0.74) + ' H' + r1(tx + tw + 16), BLUE, 3.6, ' stroke-linecap="round"');
    }
    s += '</g>';
    return s;
  }

  /** Complete rooftop solar water heater schematic inside box [x, y, w, h].
   *  Supports tankPos: 'top'|'low'|'level'; tubeStyle: 'dark'|'white'|'dust'|'neutral';
   *  hotState: 'hot'|'warm'|'cool'|'neutral'; loop: 'strong'|'weak'|'none';
   *  sun: 'strong'|'weak'|'moon'|'neutral'|'none'; foam, shade, wipe, building, tapCol, ladder, layers. */
  function heaterScene(opts) {
    opts = opts || {};
    var x = opts.x != null ? opts.x : 32;
    var y = opts.y != null ? opts.y : 68;
    var w = opts.w != null ? opts.w : 244;
    var h = opts.h != null ? opts.h : 118;
    var pos = opts.tankPos || 'top';
    var tStyle = opts.tubeStyle || (opts.hotState === 'neutral' ? 'neutral' : 'dark');
    var hState = opts.hotState || 'warm';
    var loop = opts.loop || 'none';
    var stroke = hState === 'neutral' ? STEEL : LINE;

    var s = '<g class="heater-scene" data-tank="' + pos + '" data-loop="' + loop + '">';

    /* Night sky backdrop when moon is shown */
    if (opts.sun === 'moon') {
      s += rect(x - 6, y - 6, w + 12, h + 12, '#0f172a', '#1e293b', 2, 12);
    }

    /* Sun / cloud / moon */
    if (opts.sun && opts.sun !== 'none') {
      s += skyIcon(x + 24, y + 18, opts.sun);
    }

    /* Roof / ground line */
    var baseY = y + h - 4;
    var roofCol = opts.sun === 'moon' || hState === 'neutral' ? STEEL : ROOF;
    s += path('M' + r1(x) + ',' + r1(baseY) + ' H' + r1(x + w), roofCol, 3.5, ' stroke-linecap="round"');

    var tubeFill = tStyle === 'white' ? '#f8fafc'
      : tStyle === 'dust' ? DUST
      : tStyle === 'neutral' ? '#94a3b8'
      : TUBE_DARK;
    var tubeEdge = tStyle === 'neutral' ? STEEL : LINE;

    if (pos === 'top') {
      /* Standard rooftop thermosiphon: slanted tubes below, horizontal tank right above upper ends */
      var tx = x + w * 0.56, ty = y + 16, tw = w * 0.36, th = 34;
      /* Support stand */
      s += path('M' + r1(tx + tw * 0.72) + ',' + r1(ty + th) + ' V' + r1(baseY), stroke, 2.8);
      s += path('M' + r1(x + w * 0.16) + ',' + r1(baseY - 12) + ' L' + r1(tx + tw * 0.72) + ',' + r1(baseY - 12), stroke, 2);

      /* Connecting riser & downcomer pipes (with optional foam) */
      var pipeCol = opts.foam ? FOAM : stroke;
      var pipeW = opts.foam ? 7 : 3.2;
      s += path('M' + r1(tx + 8) + ',' + r1(ty + th - 6) + ' L' + r1(x + w * 0.16) + ',' + r1(baseY - 14), pipeCol, pipeW, ' stroke-linecap="round"');

      /* 4 slanted glass tubes */
      for (var i = 0; i < 4; i++) {
        var dx = i * 11, dy = i * 4;
        var x1 = x + w * 0.14 + dx, y1 = baseY - 16 + dy * 0.4;
        var x2 = tx + 6 + dx * 0.9, y2 = ty + th - 4 + dy * 0.3;
        s += path('M' + r1(x1) + ',' + r1(y1) + ' L' + r1(x2) + ',' + r1(y2), tubeFill, 7.5, ' stroke-linecap="round" class="solar-tube" data-slope="slanted"');
        if (tStyle === 'white') {
          s += path('M' + r1(x1) + ',' + r1(y1) + ' L' + r1(x2) + ',' + r1(y2), tubeEdge, 1.4, ' stroke-dasharray="2 0"');
        }
      }
      /* Bottom manifold bar */
      s += path('M' + r1(x + w * 0.11) + ',' + r1(baseY - 17) + ' L' + r1(x + w * 0.14 + 36) + ',' + r1(baseY - 9), stroke, 4, ' stroke-linecap="round"');

      /* Tank right above tube tops */
      s += tank(tx, ty, tw, th, hState, { foam: opts.foam, layers: opts.layers !== false });

      /* Dust spots if dusty */
      if (tStyle === 'dust') {
        for (var k = 0; k < 5; k++) {
          s += dot(x + w * 0.25 + k * 14, baseY - 26 - k * 8, 2.5, '#78350f', null);
        }
      }

      /* Closed convection loop arrows: orange UP along tubes into upper tank, blue DOWN below into tubes */
      if (loop === 'strong' || loop === 'weak') {
        var aw = loop === 'strong' ? 4.2 : 2.6;
        s += KL.svg.arrow(x + w * 0.22, baseY - 34, tx - 6, ty + 14, ORANGE, aw);
        s += KL.svg.arrow(tx + 12, ty + th + 16, x + w * 0.32, baseY - 6, BLUE, aw);
        if (loop === 'strong') {
          s += path('M' + r1(tx + 12) + ',' + r1(ty + 10) + ' Q' + r1(tx + tw * 0.5) + ',' + r1(ty + 4) + ' ' + r1(tx + tw - 12) + ',' + r1(ty + 10), ORANGE, 2.4);
          s += path('M' + r1(tx + tw - 14) + ',' + r1(ty + th - 9) + ' Q' + r1(tx + tw * 0.5) + ',' + r1(ty + th - 3) + ' ' + r1(tx + 14) + ',' + r1(ty + th - 9), BLUE, 2.4);
        }
      }
    } else if (pos === 'low') {
      /* Tank placed DOWN below the slanted tubes (e.g. in the yard) */
      var ltx = x + w * 0.58, lty = baseY - 36, ltw = w * 0.36, lth = 30;
      /* Elevated roof rack on left holding slanted tubes higher than tank */
      s += path('M' + r1(x + 12) + ',' + r1(y + 62) + ' H' + r1(x + w * 0.52), ROOF, 3);
      for (var j = 0; j < 3; j++) {
        var jx = j * 10;
        s += path('M' + r1(x + 18 + jx) + ',' + r1(y + 58) + ' L' + r1(x + 68 + jx) + ',' + r1(y + 22), tubeFill, 7, ' stroke-linecap="round" class="solar-tube" data-slope="slanted"');
      }
      /* Long pipe running down to yard tank */
      s += path('M' + r1(x + 88) + ',' + r1(y + 24) + ' H' + r1(ltx + 18) + ' V' + r1(lty), stroke, 2.8);
      s += path('M' + r1(x + 38) + ',' + r1(y + 58) + ' V' + r1(lty + 18) + ' H' + r1(ltx), stroke, 2.8);
      /* Hot spot stuck at tube tops */
      if (hState !== 'neutral') {
        s += dot(x + 82, y + 22, 7, ORANGE, RED, ' stroke-width="1.6"');
      }
      s += tank(ltx, lty, ltw, lth, 'cool', { layers: false });
    } else {
      /* Tank level with horizontal tubes */
      var ftx = x + w * 0.58, fty = baseY - 46, ftw = w * 0.36, fth = 32;
      for (var m = 0; m < 3; m++) {
        var my = fty + 6 + m * 10;
        s += path('M' + r1(x + 16) + ',' + r1(my) + ' H' + r1(ftx + 2), tubeFill, 6.5, ' stroke-linecap="round" class="solar-tube" data-slope="flat"');
      }
      s += path('M' + r1(x + 22) + ',' + r1(fty + 32) + ' V' + r1(baseY) + ' M' + r1(ftx + ftw - 14) + ',' + r1(fty + fth) + ' V' + r1(baseY), stroke, 2.6);
      s += tank(ftx, fty, ftw, fth, hState, { layers: opts.layers !== false });
    }

    /* Optional extras for Game 1 cases */
    if (opts.wipe) {
      s += rect(x + 56, y + 28, 28, 16, '#fef08a', '#ca8a04', 1.8, 5);
      s += KL.svg.arrow(x + 48, y + 54, x + 94, y + 26, GREEN, 3.6);
    }
    if (opts.building) {
      s += rect(x + 2, y + 8, 46, h - 12, '#64748b', INK, 2, 4);
      s += rect(x + 12, y + 20, 10, 12, '#e2e8f0', null, 0, 2);
      s += rect(x + 28, y + 20, 10, 12, '#e2e8f0', null, 0, 2);
      s += rect(x + 12, y + 42, 10, 12, '#e2e8f0', null, 0, 2);
      s += rect(x + 28, y + 42, 10, 12, '#e2e8f0', null, 0, 2);
      if (opts.shade) {
        s += poly(r1(x + 48) + ',' + r1(y + 12) + ' ' + r1(x + w * 0.68) + ',' + r1(baseY) + ' ' + r1(x + 48) + ',' + r1(baseY), '#94a3b8', null, 0, ' fill-opacity="0.45"');
      }
    }
    if (opts.tapCol) {
      var px = x + w - 28, py = baseY - 24;
      s += path('M' + r1(px) + ',' + r1(py + 12) + ' V' + r1(py) + ' H' + r1(px + 18) + ' V' + r1(py + 7), opts.tapCol, 5, ' stroke-linecap="round"');
      s += dot(px, py - 4, 4.5, opts.tapCol, LINE);
    }
    if (opts.ladder) {
      var lx = x + 12;
      s += path('M' + r1(lx) + ',' + r1(baseY) + ' L' + r1(lx + 14) + ',' + r1(y + 42) +
        ' M' + r1(lx + 16) + ',' + r1(baseY) + ' L' + r1(lx + 30) + ',' + r1(y + 42), '#0d9488', 3, ' stroke-linecap="round"');
      for (var r = 0; r < 4; r++) {
        var ry = baseY - 12 - r * 14, rx0 = lx + r * 3;
        s += path('M' + r1(rx0 + 2) + ',' + r1(ry) + ' H' + r1(rx0 + 18), '#0d9488', 2.4);
      }
    }

    s += '</g>';
    return s;
  }

  /* ---------- Game 1: What if we change this? Answer sequence: [0, 2, 2, 1, 1, 0] ---------- */
  var CHANGE_OPTS = [
    q('Nước trong bình nóng nhiều hơn', 'Tank water gets hotter'),
    q('Gần như không đổi', 'Almost unchanged'),
    q('Nước trong bình nóng ít hơn', 'Tank water gets less hot')
  ];
  var CHANGE_RES = [
    q('bình nóng nhiều hơn', 'tank gets hotter'),
    q('gần như không đổi', 'almost unchanged'),
    q('bình nóng ít hơn', 'tank gets less hot')
  ];
  var CHANGE = [
    {
      id: 's1', game: 'change', kind: 'cleanDust', answer: 0, opts: CHANGE_OPTS,
      tag: q('lau sạch lớp bụi dày', 'wipe thick dust off'),
      ask: q('Một máy nước nóng mặt trời không bơm giả sử đang chạy dưới nắng vừa, bình ở ngay trên dàn ống. Thợ lau sạch lớp bụi dày bám trên mặt ống. Nước trong bình sẽ thế nào?',
        'An assumed pumpless solar heater runs in moderate sun with its tank right above the tubes. A worker wipes thick dust off the tubes. What happens to the tank water?'),
      why: q('Hết lớp bụi che, mặt ống sẫm màu hấp thụ nhiều bức xạ nhiệt hơn nên nước trong bình nóng nhiều hơn.',
        'With dust gone, the dark tubes absorb more thermal radiation, so the tank water gets hotter.')
    },
    {
      id: 's2', game: 'change', kind: 'newBuilding', answer: 2, opts: CHANGE_OPTS,
      tag: q('nhà mới che kín nắng', 'new building blocks sun'),
      ask: q('Cạnh nhà có một toà nhà mới xây cao vọt lên, che khuất ánh nắng chiếu vào dàn ống gần cả ngày. Nước trong bình sẽ thế nào?',
        'A new tall building goes up next door and blocks sunlight from the tubes almost all day. What happens to the tank water?'),
      why: q('Bị che nắng, dàn ống nhận ít bức xạ nhiệt hơn hẳn nên nước trong bình nóng ít hơn nhiều.',
        'Shaded from the Sun, the tubes receive far less thermal radiation, so the tank water gets much less hot.')
    },
    {
      id: 's3', game: 'change', kind: 'tankYard', answer: 2, opts: CHANGE_OPTS,
      tag: q('đem bình xuống sân', 'move tank to the yard'),
      ask: q('Người ta gỡ bình chứa trên mái đem đặt xuống sân, thấp hơn dàn ống, và vẫn không lắp thêm máy bơm. Nước trong bình sẽ thế nào?',
        'The tank is taken off the roof and set down in the yard, below the tubes, still with no pump. What happens to the tank water?'),
      why: q('Đặt bình dưới thấp khiến nước nóng không tự xuống bình được, nên nước trong bình nóng ít hơn hẳn.',
        'Putting the tank low stops hot water from flowing down into it, so the tank water gets far less hot.')
    },
    {
      id: 's4', game: 'change', kind: 'tapColor', answer: 1, opts: CHANGE_OPTS,
      tag: q('đổi màu vòi nhà tắm', 'change bathroom tap colour'),
      ask: q('Gia đình thay chiếc vòi nước trong nhà tắm bằng vòi cùng cỡ nhưng sơn màu khác, còn máy trên mái giữ nguyên. Nước trong bình sẽ thế nào?',
        'The family swaps the bathroom tap for a same-size tap of a different colour while the roof heater stays the same. What happens to the tank water?'),
      why: q('Màu chiếc vòi trong nhà tắm không làm đổi lượng nắng hay vòng nước trên mái nên độ nóng của bình gần như không đổi.',
        'Tap colour indoors changes neither sunlight nor the roof water loop, so tank temperature stays almost unchanged.')
    },
    {
      id: 's5', game: 'change', kind: 'swapLadder', answer: 1, opts: CHANGE_OPTS,
      tag: q('thay thang cạnh nhà', 'swap ladder beside house'),
      ask: q('Người lớn thay chiếc thang dựng bên hông tường bằng chiếc thang khác thấp hơn mái, không che nắng dàn ống. Nước trong bình sẽ thế nào?',
        'An adult swaps a ladder leaning on the side wall for another ladder below the roof, casting no shade on the tubes. What happens to the tank water?'),
      why: q('Chiếc thang dựng dưới tường không chạm vào máy và không che nắng nên nước trong bình gần như không đổi.',
        'A ladder below the roof neither touches the heater nor shades the tubes, so tank water stays almost unchanged.')
    },
    {
      id: 's6', game: 'change', kind: 'addFoam', answer: 0, opts: CHANGE_OPTS,
      tag: q('bọc thêm xốp cách nhiệt', 'add foam insulation'),
      ask: q('Từ một máy giả sử có bình và đoạn ống nối đang để trần, thợ bọc thêm lớp xốp cách nhiệt dày quanh bình và ống. Nước trong bình sẽ thế nào?',
        'Starting from an assumed heater with a bare tank and pipe, a worker wraps thick insulating foam around both. What happens to the tank water?'),
      why: q('Lớp xốp giảm mất nhiệt ra không khí xung quanh nên bình giữ nhiệt tốt hơn và nước nóng nhiều hơn.',
        'Foam insulation cuts heat loss to the outside air, so the tank holds heat better and gets hotter.')
    }
  ];

  /* ---------- Game 2: What does this clue tell? Answer sequence: [2, 0, 0, 1, 1, 2] ---------- */
  var CLUE = [
    {
      id: 'd1', game: 'clue', kind: 'topHotter', answer: 2,
      tag: q('đầu trên ống nóng hơn', 'tube top hotter than base'),
      resTag: q('C. nước nóng đi lên', 'C. hot water rises'),
      ask: q('Giữa trưa nắng, nhiệt kế gắn ở đầu trên của ống nghiêng chỉ cao hơn hẳn nhiệt kế ở đầu dưới. Dấu này nói gì?',
        'At sunny midday, a thermometer at the top end of a slanted tube reads much higher than one at the bottom end. What does this clue tell?'),
      opts: [
        q('A. Nước trong ống đứng yên hoàn toàn, chỉ riêng đầu trên nhận nắng', 'A. Water stays completely still while only the top gets sun'),
        q('B. Đầu trên ống giấu sẵn thanh điện đang âm thầm đun thêm nước', 'B. A hidden electric heater at the top end is warming water'),
        q('C. Nước nóng nhẹ hơn đang di chuyển dần lên phía đầu trên ống', 'C. Lighter hot water is rising toward the upper end of the tube')
      ],
      why: q('Nước được đun nóng nở ra và nhẹ hơn nên nổi dần lên đầu trên của ống nghiêng, làm đầu trên nóng hơn đầu dưới.',
        'Heated water expands and gets lighter, rising toward the upper end of the slanted tube so the top reads hotter.')
    },
    {
      id: 'd2', game: 'clue', kind: 'dyeRise', answer: 0,
      tag: q('vệt màu trôi dần lên', 'dye trail drifts upward'),
      resTag: q('A. có dòng đối lưu', 'A. convection current'),
      ask: q('Thả chút phẩm màu ở đáy một ống kính thí nghiệm chứa nước đang đặt nghiêng ngoài nắng thì thấy vệt màu trôi dần lên trên. Dấu này nói gì?',
        'A drop of dye placed at the bottom of a slanted water-filled glass tube in sunlight drifts slowly upward. What does this clue tell?'),
      opts: [
        q('A. Trong ống đang có dòng đối lưu đưa nước ấm di chuyển lên trên', 'A. A convection current in the tube carries warm water upward'),
        q('B. Phẩm màu tự có lực đẩy riêng nên trôi lên dù nước đứng yên', 'B. The dye pushes itself upward even though water stands still'),
        q('C. Dưới đáy ống thí nghiệm có một bơm nhỏ đẩy vệt màu chạy lên', 'C. A hidden mini pump at the bottom pushes the dye trail up')
      ],
      why: q('Vệt phẩm màu bị nước ấm đang nổi lên cuốn theo, cho thấy dòng đối lưu đang chạy rõ rệt trong ống.',
        'Rising warm water carries the dye along, showing a clear convection current moving up the tube.')
    },
    {
      id: 'd3', game: 'clue', kind: 'dyeStill', answer: 0,
      tag: q('sáng sớm, vệt đứng yên', 'dawn, dye stays still'),
      resTag: q('A. chưa chênh nhiệt độ', 'A. no heat gap yet'),
      ask: q('Lúc sáng sớm chưa có nắng, cũng trong ống thí nghiệm ấy, vệt phẩm màu ở đáy ống gần như đứng yên. Dấu này nói gì?',
        'At early dawn before sunshine arrives, the dye drop at the bottom of that same tube stays nearly still. What does this clue tell?'),
      opts: [
        q('A. Chưa có nắng làm nóng nên chưa chênh nhiệt độ để tạo vòng nước', 'A. No sun yet means no temperature gap to drive a water loop'),
        q('B. Nước buổi sáng đặc cứng lại nên phẩm màu không thể trôi lên', 'B. Morning water turns thick and solid so the dye cannot move'),
        q('C. Phẩm màu lúc sáng nặng gấp đôi buổi trưa nên bám chặt đáy ống', 'C. Dye weighs twice as much at dawn and sticks to the bottom')
      ],
      why: q('Không có nắng làm nóng nước trong ống thì không có chênh lệch nhiệt độ và khối lượng riêng nên chưa có vòng đối lưu.',
        'With no sunlight heating the tube water, there is no temperature or density gap, so no convection loop forms.')
    },
    {
      id: 'd4', game: 'clue', kind: 'tankLayers', answer: 1,
      tag: q('đáy bình nguội hơn trên', 'tank bottom cooler'),
      resTag: q('B. nước tự xếp lớp', 'B. water forms layers'),
      ask: q('Mở thử mẫu nước ở phần thấp của bình chứa thấy nguội hơn hẳn nước lấy ở phần cao của bình. Dấu này nói gì?',
        'A water sample taken from the lower part of the tank feels noticeably cooler than one from the upper part. What does this clue tell?'),
      opts: [
        q('A. Giữa bình có vách ngăn kín tách riêng hai khoang không thông nhau', 'A. A sealed wall splits the tank into two separate chambers'),
        q('B. Nước trong bình tự xếp lớp: phần nguội nặng hơn nằm ở bên dưới', 'B. Water layers itself in the tank: denser cool water sits below'),
        q('C. Nước nguội nhẹ hơn nước nóng nên đáng lẽ phải nổi lên trên đỉnh', 'C. Cool water is lighter than hot water and should sit on top')
      ],
      why: q('Nước nóng nhẹ hơn nổi lên trên, nước nguội nặng hơn lắng xuống dưới, nên nước trong bình xếp thành từng lớp.',
        'Lighter hot water stays on top while denser cool water settles below, so water forms layers inside the tank.')
    },
    {
      id: 'd5', game: 'clue', kind: 'warmShell', answer: 1,
      tag: q('vỏ bình chỉ âm ấm', 'outer shell barely warm'),
      resTag: q('B. lớp xốp cách nhiệt', 'B. foam insulation'),
      ask: q('Người lớn chạm nhẹ vỏ ngoài của bình chứa thấy chỉ âm ấm, dù nhiệt kế bên trong báo nước đang rất nóng. Dấu này nói gì?',
        'An adult touches the tank’s outer shell and feels only mild warmth, even though water inside is very hot. What does this clue tell?'),
      opts: [
        q('A. Nhiệt kế bị hỏng vì nước trong bình thật ra đã nguội hẳn rồi', 'A. The thermometer is broken and the water inside is cold'),
        q('B. Lớp xốp cách nhiệt quanh bình ngăn nhiệt thoát mạnh ra vỏ ngoài', 'B. Insulating foam around the tank blocks strong heat loss out'),
        q('C. Vỏ bình kim loại tự làm mát không khí nên ngoài vỏ luôn mát', 'C. The metal outer shell actively cools air so it stays mild')
      ],
      why: q('Giữa ruột bình và vỏ ngoài có lớp xốp cách nhiệt dày, dẫn nhiệt kém nên rất ít nhiệt truyền ra tới vỏ ngoài.',
        'Thick foam insulation between the inner tank and outer shell conducts poorly, so very little heat reaches the outside.')
    },
    {
      id: 'd6', game: 'clue', kind: 'cloudySlow', answer: 2,
      tag: q('mây dày, vòng chậm hẳn', 'thick clouds, slow loop'),
      resTag: q('C. nắng yếu, ít nóng', 'C. weak sun, less heat'),
      ask: q('Buổi chiều mây kéo dày nhiều giờ liền, vòng nước đi lên bình chậm hẳn lại so với buổi trưa nắng gắt. Dấu này nói gì?',
        'In the afternoon thick clouds linger for hours, and the loop climbing into the tank slows way down compared with bright noon. What does this clue tell?'),
      opts: [
        q('A. Mây dày làm áp suất khí đè tắc ống khiến nước ngừng hẳn', 'A. Thick clouds crush air pressure and block the tubes shut'),
        q('B. Máy tự ngắt nguồn điện mỗi khi bầu trời có nhiều mây che', 'B. The heater switches its power off whenever clouds appear'),
        q('C. Nắng yếu đi nên nước trong ống ít nóng hơn, lực đẩy yếu bớt', 'C. Weaker sunlight warms tube water less, weakening the push')
      ],
      why: q('Trời nhiều mây làm bức xạ nhiệt tới ống giảm; nước trong ống ít nóng hơn nên chênh khối lượng riêng nhỏ lại và vòng chạy chậm hơn.',
        'Clouds cut thermal radiation reaching the tubes; cooler tube water shrinks the density gap and slows the loop.')
    }
  ];

  var GAMES = [
    {
      id: 'change', task: 'p8nn-t1',
      name: q('Đổi thế này thì sao?', 'What if we change this?'),
      rule: q('Mỗi ca đổi một điều so với máy không bơm giả sử đang chạy, bình ngay trên dàn ống, nắng vừa. Đoán nước trong bình nóng nhiều hơn, gần như không đổi hay nóng ít hơn.',
        'Each case changes one thing from an assumed pumpless heater running in moderate sun with its tank above the tubes. Guess if tank water gets hotter, stays about the same, or gets less hot.'),
      cases: CHANGE
    },
    {
      id: 'clue', task: 'p8nn-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Đọc dấu hiệu ở máy nước nóng mặt trời hoặc ống thí nghiệm giả sử rồi chọn ý A, B hay C đúng nhất.',
        'Read the clue from an assumed solar heater or test tube and choose the best option A, B or C.'),
      cases: CLUE
    }
  ];

  var NEED = 4;

  function changeBadge(ans) {
    var col = ans === 0 ? GREEN : ans === 1 ? BLUE : RED;
    var bg = ans === 0 ? '#dcfce7' : ans === 1 ? '#dbeafe' : '#fee2e2';
    var s = rect(328, 84, 58, 58, bg, col, 2.5, 10, ' class="badge" data-ans="' + ans + '"');
    if (ans === 0) s += KL.svg.arrow(357, 130, 357, 96, GREEN, 4.5);
    else if (ans === 1) s += path('M342,108 H372 M342,118 H372', BLUE, 4, ' stroke-linecap="round"');
    else s += KL.svg.arrow(357, 96, 357, 130, RED, 4.5);
    return s;
  }

  /** Slanted clear glass test tube for Game 2 clues d1, d2, d3. */
  function testTube(mode) {
    var s = '<g class="test-tube" data-mode="' + mode + '">';
    if (mode !== 'still') s += skyIcon(56, 46, 'strong');
    else s += skyIcon(56, 46, 'weak');
    /* Slanted glass tube outline (x 74..240, y 164..64) */
    s += poly('72,150 226,56 244,82 90,176', WATER_LIGHT, LINE, 2.5);
    if (mode === 'thermo') {
      /* Top hotter bulb (red/orange) vs bottom cooler bulb (blue) */
      s += dot(222, 74, 9, ORANGE, RED, ' stroke-width="1.8"');
      s += rect(230, 44, 10, 34, '#ffffff', LINE, 1.8, 4);
      s += rect(233, 49, 4, 25, RED, null, 0, 2);
      s += dot(96, 154, 9, COOL, BLUE, ' stroke-width="1.8"');
      s += rect(62, 136, 10, 34, '#ffffff', LINE, 1.8, 4);
      s += rect(65, 156, 4, 12, BLUE, null, 0, 2);
    } else if (mode === 'rise') {
      /* Dye trail rising up along slanted tube */
      s += dot(96, 158, 7, '#7c3aed', '#4c1d95', ' stroke-width="1.6"');
      s += path('M102,154 Q142,126 176,108 Q200,94 220,76', '#7c3aed', 5, ' stroke-linecap="round" stroke-dasharray="10 6"');
      s += KL.svg.arrow(152, 122, 206, 88, '#7c3aed', 3.6);
    } else {
      /* Dawn: dye sits still at bottom */
      s += dot(96, 158, 9, '#7c3aed', '#4c1d95', ' stroke-width="1.6"');
      s += dot(108, 152, 5, '#a78bfa', null);
    }
    s += '</g>';
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'change') {
      if (c.kind === 'cleanDust') {
        s += heaterScene({
          x: 26, y: 58, w: 262, h: 128, tankPos: 'top',
          tubeStyle: done ? 'dark' : 'dust',
          hotState: done ? 'hot' : 'warm',
          loop: done ? 'strong' : 'none',
          sun: 'strong', wipe: !done
        });
      } else if (c.kind === 'newBuilding') {
        s += heaterScene({
          x: 26, y: 58, w: 262, h: 128, tankPos: 'top',
          tubeStyle: 'dark',
          hotState: done ? 'cool' : 'warm',
          loop: done ? 'weak' : 'none',
          sun: done ? 'none' : 'strong', building: true, shade: done
        });
      } else if (c.kind === 'tankYard') {
        s += heaterScene({
          x: 26, y: 58, w: 262, h: 128, tankPos: 'low',
          tubeStyle: 'dark',
          hotState: done ? 'cool' : 'neutral',
          loop: 'none', sun: 'strong'
        });
      } else if (c.kind === 'tapColor') {
        s += heaterScene({
          x: 26, y: 58, w: 262, h: 128, tankPos: 'top',
          tubeStyle: 'dark', hotState: 'warm',
          loop: done ? 'weak' : 'none',
          sun: 'strong', tapCol: '#0d9488'
        });
      } else if (c.kind === 'swapLadder') {
        s += heaterScene({
          x: 26, y: 58, w: 262, h: 128, tankPos: 'top',
          tubeStyle: 'dark', hotState: 'warm',
          loop: done ? 'weak' : 'none',
          sun: 'strong', ladder: true
        });
      } else {
        s += heaterScene({
          x: 26, y: 58, w: 262, h: 128, tankPos: 'top',
          tubeStyle: 'dark',
          hotState: done ? 'hot' : 'warm',
          loop: done ? 'strong' : 'none',
          sun: 'strong', foam: true
        });
      }

      if (!done) {
        s += KL.svg.t(356, 122, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 218, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        var resCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
        s += '<g class="found" data-ans="' + c.answer + '">' + changeBadge(c.answer) + '</g>';
        s += KL.svg.t(200, 218, CHANGE_RES[c.answer].vi, CHANGE_RES[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: clue */
    if (c.kind === 'topHotter') {
      s += testTube('thermo');
    } else if (c.kind === 'dyeRise') {
      s += testTube('rise');
    } else if (c.kind === 'dyeStill') {
      s += testTube('still');
    } else if (c.kind === 'tankLayers') {
      /* Tank cutaway showing upper hot tap vs lower cool tap */
      s += tank(46, 62, 176, 94, 'hot', { foam: true, layers: true, ports: true });
      s += dot(252, 88, 12, HOT, ORANGE, ' stroke-width="2"');
      s += dot(252, 132, 12, COOL, BLUE, ' stroke-width="2"');
    } else if (c.kind === 'warmShell') {
      /* Insulated tank with adult hand touching mild outer shell while inner water is hot */
      s += tank(48, 66, 172, 88, 'hot', { foam: true, layers: false });
      s += rect(238, 92, 34, 24, '#fed7aa', '#9a3412', 2, 8);
      s += path('M228,104 H238', '#9a3412', 4, ' stroke-linecap="round"');
    } else {
      s += heaterScene({
        x: 26, y: 58, w: 262, h: 128, tankPos: 'top',
        tubeStyle: 'dark', hotState: 'warm',
        loop: 'weak', sun: 'weak'
      });
    }

    if (!done) {
      s += KL.svg.t(348, 122, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 218, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(312, 80, 72, 66, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(348, 122, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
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
    KL.ui.addStyle('p8-solar-heater-w', '.p8nn .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8nn .wk-seg{flex-wrap:wrap}.p8nn .wk-seg button{min-height:46px;min-width:48px}.p8nn .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8nn'), redraw = [];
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
      alt: q('Hình máy nước nóng mặt trời hoặc ống thí nghiệm giả sử cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Assumed solar water heater or test tube picture for the chosen case. The result shows only after the guess.')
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
      r1: r1, path: path, rect: rect, poly: poly, dot: dot, ell: ell,
      skyIcon: skyIcon, tank: tank, heaterScene: heaterScene, testTube: testTube
    }
  };
  KL.registerWidget('p8-solar-heater/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
