/* Widget for p8-clay-pot: (1) change one thing on an assumed thick covered clay pot of fish stew
 * just lifted off the stove onto a wooden board in a gentle fan breeze, and predict whether it stays
 * hot longer, stays almost unchanged, or cools faster; (2) read a clue from a clay pot or comparison
 * and pick A, B or C.
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [0, 2, 2, 1, 1, 0]. Game 2 answer sequence: [2, 0, 0, 1, 1, 2]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|kJ|kg|mm|g|câu|phút|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|kJ|kg|mm|g|minute|minutes|sentences|times)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', STEEL = '#64748b', GREY = '#cbd5e1',
    BLUE = '#1d4ed8', COOL = '#60a5fa', WATER = '#bae6fd',
    ORANGE = '#ea580c', HOT = '#fb923c', RED = '#dc2626', YELLOW = '#facc15',
    GREEN = '#15803d', CLAY = '#9a3412', CLAY_LIGHT = '#c2410c', CLAY_IN = '#fed7aa',
    STEW = '#d97706', STEW_COOL = '#94a3b8', ALU = '#cbd5e1', ALU_EDGE = '#475569',
    WOOD_BROWN = '#92400e', WOOD_GOLD = '#eab308', TOWEL = '#fef08a';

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

  /** Stove burner + flame tongues below (cx, baseY). */
  function flame(cx, baseY, scale) {
    var k = scale || 1;
    var s = '<g class="stove-flame">';
    s += rect(cx - 34 * k, baseY + 12 * k, 68 * k, 7 * k, LINE, INK, 1.5, 3);
    for (var i = -1; i <= 1; i++) {
      var fx = cx + i * 18 * k;
      s += poly(
        r1(fx - 7 * k) + ',' + r1(baseY + 12 * k) + ' ' +
        r1(fx) + ',' + r1(baseY - 4 * k) + ' ' +
        r1(fx + 7 * k) + ',' + r1(baseY + 12 * k),
        ORANGE, RED, 1.2
      );
      s += poly(
        r1(fx - 3.5 * k) + ',' + r1(baseY + 12 * k) + ' ' +
        r1(fx) + ',' + r1(baseY + 2 * k) + ' ' +
        r1(fx + 3.5 * k) + ',' + r1(baseY + 12 * k),
        YELLOW, null, 0
      );
    }
    s += '</g>';
    return s;
  }

  /** Wavy rising steam wisps above (cx, topY). */
  function steam(cx, topY, count, col) {
    var n = count || 3, c = col || '#94a3b8', s = '<g class="steam">';
    for (var i = 0; i < n; i++) {
      var x = cx + (i - (n - 1) / 2) * 16;
      s += path(
        'M' + r1(x) + ',' + r1(topY) +
        ' Q' + r1(x - 5) + ',' + r1(topY - 9) + ' ' + r1(x) + ',' + r1(topY - 17) +
        ' Q' + r1(x + 5) + ',' + r1(topY - 25) + ' ' + r1(x) + ',' + r1(topY - 32),
        c, 2.4, ' stroke-linecap="round"'
      );
    }
    s += '</g>';
    return s;
  }

  /** Small table fan blowing left-to-right at (x, cy). */
  function fanIcon(x, cy, blocked) {
    var s = '<g class="fan-icon">';
    s += dot(x, cy, 16, '#e2e8f0', LINE, ' stroke-width="2"');
    s += dot(x, cy, 4, STEEL, null);
    s += path('M' + r1(x) + ',' + r1(cy - 12) + ' V' + r1(cy + 12) + ' M' + r1(x - 12) + ',' + r1(cy) + ' H' + r1(x + 12), STEEL, 2.4, ' stroke-linecap="round"');
    s += path('M' + r1(x) + ',' + r1(cy + 16) + ' V' + r1(cy + 28) + ' M' + r1(x - 12) + ',' + r1(cy + 28) + ' H' + r1(x + 12), LINE, 3, ' stroke-linecap="round"');
    if (blocked) {
      s += rect(x + 26, cy - 26, 8, 56, '#94a3b8', LINE, 2, 2, ' class="wind-shield"');
      s += path('M' + r1(x + 18) + ',' + r1(cy - 6) + ' H' + r1(x + 24) + ' M' + r1(x + 18) + ',' + r1(cy + 6) + ' H' + r1(x + 24), COOL, 2.4, ' stroke-linecap="round"');
    } else {
      s += path('M' + r1(x + 20) + ',' + r1(cy - 10) + ' Q' + r1(x + 34) + ',' + r1(cy - 14) + ' ' + r1(x + 48) + ',' + r1(cy - 10), COOL, 2.6, ' stroke-linecap="round"');
      s += path('M' + r1(x + 20) + ',' + r1(cy) + ' Q' + r1(x + 34) + ',' + r1(cy - 4) + ' ' + r1(x + 52) + ',' + r1(cy), COOL, 2.6, ' stroke-linecap="round"');
      s += path('M' + r1(x + 20) + ',' + r1(cy + 10) + ' Q' + r1(x + 34) + ',' + r1(cy + 6) + ' ' + r1(x + 48) + ',' + r1(cy + 10), COOL, 2.6, ' stroke-linecap="round"');
    }
    s += '</g>';
    return s;
  }

  /** Thick round-bellied terracotta clay pot (cutaway showing thick wall) centred horizontally on cx, resting at baseY.
   *  opts: { w, h, wall, lid: 'on'|'off'|'none', bubbles, steam, flame, pad: 'wood'|'gold'|'wet'|'none',
   *          towel, crack, handleSide: 'both'|'right', neutral, outerHot, stewCol } */
  function clayPot(cx, baseY, opts) {
    opts = opts || {};
    var w = opts.w || 110;
    var h = opts.h || 62;
    var wall = opts.wall != null ? opts.wall : 11;
    var neutral = !!opts.neutral;
    var bodyFill = neutral ? '#94a3b8' : (opts.outerHot ? '#dc2626' : CLAY);
    var bodyEdge = neutral ? STEEL : '#7c2d12';
    var innerFill = neutral ? '#f1f5f9' : '#fff7ed';
    var stewFill = neutral ? '#cbd5e1' : (opts.stewCol || STEW);
    var topY = baseY - h;
    var halfW = w / 2;
    var rxOut = halfW, ryOut = h * 0.56;
    var cyBody = baseY - ryOut + 3;
    var s = '<g class="clay-pot" data-wall="' + wall + '">';

    /* Optional trivet/pad or stove flame underneath */
    if (opts.pad === 'wood' || opts.pad === 'gold') {
      var pCol = opts.pad === 'gold' ? WOOD_GOLD : WOOD_BROWN;
      s += rect(cx - halfW - 6, baseY + 1, w + 12, 10, pCol, LINE, 1.8, 4, ' class="pot-pad"');
    } else if (opts.pad === 'wet') {
      s += rect(cx - halfW - 12, baseY + 1, w + 24, 10, WATER, BLUE, 1.8, 4, ' class="pot-pad"');
    }
    if (opts.flame) {
      s += flame(cx, baseY + 2, w / 110);
    }

    /* Optional side handles (ear lugs) */
    if (opts.handleSide === 'right') {
      s += path('M' + r1(cx + halfW - 6) + ',' + r1(topY + 14) + ' Q' + r1(cx + halfW + 14) + ',' + r1(topY + 20) + ' ' + r1(cx + halfW - 4) + ',' + r1(topY + 30), bodyEdge, 4.5, ' stroke-linecap="round"');
    } else if (opts.handleSide !== 'none') {
      s += path('M' + r1(cx - halfW + 6) + ',' + r1(topY + 14) + ' Q' + r1(cx - halfW - 10) + ',' + r1(topY + 20) + ' ' + r1(cx - halfW + 4) + ',' + r1(topY + 28), bodyEdge, 4, ' stroke-linecap="round"');
      s += path('M' + r1(cx + halfW - 6) + ',' + r1(topY + 14) + ' Q' + r1(cx + halfW + 10) + ',' + r1(topY + 20) + ' ' + r1(cx + halfW - 4) + ',' + r1(topY + 28), bodyEdge, 4, ' stroke-linecap="round"');
    }

    /* Outer rounded terracotta belly (clipped flat at mouth topY and gently flattened bottom) */
    s += ell(cx, cyBody, rxOut, ryOut, bodyFill, bodyEdge, 2.2);
    /* Rim collar */
    s += rect(cx - halfW * 0.86, topY - 4, w * 0.86, 10, neutral ? '#94a3b8' : CLAY_LIGHT, bodyEdge, 2, 4);

    /* Cutaway inner cavity showing thick clay wall clearly */
    var inRx = Math.max(12, rxOut - wall);
    var inRy = Math.max(10, ryOut - wall * 0.9);
    s += ell(cx, cyBody - 1, inRx, inRy, innerFill, bodyEdge, 1.4);
    /* Flat mouth opening so stew sits cleanly inside */
    s += rect(cx - inRx + 2, topY + 2, (inRx - 2) * 2, h * 0.25, innerFill, null, 0);

    /* Stew liquid filling lower 65% of cavity */
    var stewTop = cyBody - inRy * 0.15;
    s += rect(cx - inRx + 2, stewTop, (inRx - 2) * 2, inRy * 0.9, stewFill, null, 0, 8);
    s += ell(cx, cyBody + inRy * 0.32, inRx - 2, inRy * 0.62, stewFill, null, 0);

    /* Boiling bubbles */
    if (opts.bubbles) {
      var nb = opts.bubbles === 'strong' ? 5 : 3;
      for (var b = 0; b < nb; b++) {
        var bx = cx + (b - (nb - 1) / 2) * (inRx * 0.38);
        var by = stewTop + 6 + (b % 2) * 7;
        s += dot(bx, by, 3.6, '#fef3c7', neutral ? STEEL : '#b45309', ' stroke-width="1.2"');
      }
    }

    /* Optional thick towel wrapped around pot */
    if (opts.towel) {
      s += rect(cx - halfW - 5, topY + 12, w + 10, h - 18, TOWEL, '#ca8a04', 2.2, 10, ' class="towel-wrap"');
      s += path('M' + r1(cx - halfW - 3) + ',' + r1(topY + 26) + ' H' + r1(cx + halfW + 3) +
        ' M' + r1(cx - halfW - 3) + ',' + r1(topY + 38) + ' H' + r1(cx + halfW + 3), '#eab308', 1.8);
    }

    /* Optional jagged crack on clay wall */
    if (opts.crack) {
      s += path('M' + r1(cx + halfW * 0.32) + ',' + r1(topY + 6) +
        ' L' + r1(cx + halfW * 0.18) + ',' + r1(topY + 22) +
        ' L' + r1(cx + halfW * 0.36) + ',' + r1(topY + 36) +
        ' L' + r1(cx + halfW * 0.22) + ',' + r1(baseY - 6),
        INK, 3, ' class="pot-crack" stroke-linecap="round" stroke-linejoin="round"');
    }

    /* Domed clay lid with knob */
    if (opts.lid === 'on') {
      s += shape('M' + r1(cx - halfW * 0.84) + ',' + r1(topY - 2) +
        ' Q' + r1(cx) + ',' + r1(topY - 24) + ' ' + r1(cx + halfW * 0.84) + ',' + r1(topY - 2) + ' Z',
        neutral ? '#cbd5e1' : CLAY_LIGHT, bodyEdge, 2);
      s += dot(cx, topY - 16, 6, neutral ? '#94a3b8' : CLAY, bodyEdge, ' stroke-width="1.8"');
    } else if (opts.lid === 'off') {
      /* Lid lifted/tilted aside to the right */
      s += '<g transform="translate(' + r1(halfW + 18) + ' -8) rotate(22 ' + r1(cx) + ' ' + r1(topY) + ')">';
      s += shape('M' + r1(cx - halfW * 0.56) + ',' + r1(topY + 8) +
        ' Q' + r1(cx) + ',' + r1(topY - 12) + ' ' + r1(cx + halfW * 0.56) + ',' + r1(topY + 8) + ' Z',
        neutral ? '#cbd5e1' : CLAY_LIGHT, bodyEdge, 2);
      s += dot(cx, topY - 4, 4.5, neutral ? '#94a3b8' : CLAY, bodyEdge, ' stroke-width="1.6"');
      s += '</g>';
    }

    /* Steam wisps */
    if (opts.steam) {
      var sy = opts.lid === 'on' ? topY - 24 : topY - 6;
      s += steam(cx, sy, opts.steam === 'strong' ? 4 : 2, neutral ? STEEL : '#94a3b8');
    }

    s += '</g>';
    return s;
  }

  /** Thin-walled aluminium pot of the SAME outer size (w, h) for fair comparison. */
  function aluPot(cx, baseY, opts) {
    opts = opts || {};
    var w = opts.w || 110;
    var h = opts.h || 62;
    var wall = 3;
    var neutral = !!opts.neutral;
    var topY = baseY - h;
    var halfW = w / 2;
    var s = '<g class="alu-pot" data-wall="' + wall + '">';

    if (opts.pad === 'wood') {
      s += rect(cx - halfW - 6, baseY + 1, w + 12, 10, WOOD_BROWN, LINE, 1.8, 4);
    }
    if (opts.flame) {
      s += flame(cx, baseY + 2, w / 110);
    }

    /* Side metal handles */
    s += path('M' + r1(cx - halfW) + ',' + r1(topY + 14) + ' H' + r1(cx - halfW - 9) + ' V' + r1(topY + 24) + ' H' + r1(cx - halfW), ALU_EDGE, 2.8);
    s += path('M' + r1(cx + halfW) + ',' + r1(topY + 14) + ' H' + r1(cx + halfW + 9) + ' V' + r1(topY + 24) + ' H' + r1(cx + halfW), ALU_EDGE, 2.8);

    /* Thin straight-sided metal body */
    s += rect(cx - halfW, topY, w, h, ALU, ALU_EDGE, 2.4, 6);
    /* Cutaway inner cavity showing thin 3px wall */
    s += rect(cx - halfW + wall, topY + 3, w - wall * 2, h - wall - 3, '#f8fafc', null, 0, 3);
    /* Stew inside */
    var stewTop = topY + h * 0.36;
    s += rect(cx - halfW + wall, stewTop, w - wall * 2, h * 0.64 - wall, neutral ? '#cbd5e1' : (opts.stewCol || STEW), null, 0, 3);

    if (opts.bubbles) {
      var nb = opts.bubbles === 'strong' ? 5 : 3;
      for (var b = 0; b < nb; b++) {
        var bx = cx + (b - (nb - 1) / 2) * (halfW * 0.36);
        var by = stewTop + 6 + (b % 2) * 7;
        s += dot(bx, by, 3.6, '#fef3c7', '#b45309', ' stroke-width="1.2"');
      }
    }

    if (opts.lid === 'on') {
      s += rect(cx - halfW - 2, topY - 6, w + 4, 6, ALU, ALU_EDGE, 2, 3);
      s += rect(cx - 8, topY - 13, 16, 7, ALU_EDGE, LINE, 1.5, 3);
    }
    if (opts.steam) {
      s += steam(cx, opts.lid === 'on' ? topY - 16 : topY - 4, opts.steam === 'strong' ? 4 : 2, '#94a3b8');
    }
    s += '</g>';
    return s;
  }

  /* ---------- Game 1: Stays hot longer or cools faster? Answer sequence: [0, 2, 2, 1, 1, 0] ---------- */
  var CHANGE_OPTS = [
    q('Nóng lâu hơn', 'Stays hot longer'),
    q('Gần như không đổi', 'Almost unchanged'),
    q('Mau nguội hơn', 'Cools faster')
  ];
  var CHANGE_RES = [
    q('nóng lâu hơn', 'stays hot longer'),
    q('gần như không đổi', 'almost unchanged'),
    q('mau nguội hơn', 'cools faster')
  ];
  var CHANGE = [
    {
      id: 's1', game: 'change', kind: 'wrapTowel', answer: 0, opts: CHANGE_OPTS,
      tag: q('quấn khăn khô dày', 'wrap thick dry towel'),
      ask: q('Một niêu đất dày giả sử đang đậy nắp, vừa nhấc xuống đế gỗ trong làn gió quạt nhẹ. Người lớn quấn thêm khăn khô dày quanh thân niêu. Món kho sẽ thế nào?',
        'An assumed thick covered clay pot sits on a wooden board in a gentle fan breeze just off the stove. An adult wraps a thick dry towel around it. What happens?'),
      why: q('Khăn khô dày giữ nhiều không khí dẫn nhiệt kém nên cản nhiệt thoát ra ngoài, giúp niêu nóng lâu hơn.',
        'A thick dry towel traps air and conducts heat poorly, slowing heat loss so the pot stays hot longer.')
    },
    {
      id: 's2', game: 'change', kind: 'openLid', answer: 2, opts: CHANGE_OPTS,
      tag: q('mở hẳn nắp niêu', 'take the lid off'),
      ask: q('Với chiếc niêu đất giả sử ấy, người lớn mở hẳn nắp để hở miệng niêu ra ngoài không khí. Món kho sẽ thế nào?',
        'On that same assumed clay pot, an adult takes the lid completely off, leaving the stew open to the air. What happens?'),
      why: q('Mở nắp khiến hơi nước bốc lên mạnh mang theo nhiều năng lượng nhiệt, lại thêm gió quạt thổi qua nên niêu mau nguội hơn.',
        'Removing the lid lets steam carry away plenty of thermal energy in the breeze, so the pot cools faster.')
    },
    {
      id: 's3', game: 'change', kind: 'swapAlu', answer: 2, opts: CHANGE_OPTS,
      tag: q('đổi sang nồi nhôm mỏng', 'switch to thin aluminium'),
      ask: q('Thay chiếc niêu đất dày bằng nồi nhôm mỏng cùng cỡ, cũng đậy nắp và đặt trên đế gỗ trong gió quạt nhẹ. Món kho sẽ thế nào?',
        'Swap the thick clay pot for a thin aluminium pot of the same size, also covered on a wooden board in the breeze. What happens?'),
      why: q('Nồi nhôm mỏng nhẹ chứa rất ít nhiệt và dẫn nhiệt ra ngoài nhanh hơn nhiều nên món kho mau nguội hơn.',
        'Thin light aluminium stores little heat and conducts heat outward much faster, so the stew cools faster.')
    },
    {
      id: 's4', game: 'change', kind: 'boardColor', answer: 1, opts: CHANGE_OPTS,
      tag: q('đổi màu chiếc đế gỗ', 'change wooden board colour'),
      ask: q('Thay chiếc đế gỗ khô màu nâu bằng chiếc đế gỗ khô màu vàng cùng loại gỗ, cùng độ dày và kích cỡ. Món kho sẽ thế nào?',
        'Swap the dry brown wooden board for a dry yellow wooden board of the same wood, thickness, and size. What happens?'),
      why: q('Cả hai đều là cùng loại gỗ khô cùng độ dày dưới đáy niêu nên mức dẫn nhiệt không đổi, độ nóng gần như giữ nguyên.',
        'Both are the same dry wood of equal thickness under the pot, so conduction stays the same and cooling is almost unchanged.')
    },
    {
      id: 's5', game: 'change', kind: 'turnHandle', answer: 1, opts: CHANGE_OPTS,
      tag: q('xoay quai niêu hướng khác', 'turn the pot handle'),
      ask: q('Người lớn xoay nhẹ chiếc niêu tại chỗ cho quai niêu quay sang hướng khác, nắp vẫn đậy và quạt vẫn thổi như cũ. Món kho sẽ thế nào?',
        'An adult turns the pot in place so its handle faces another way, keeping lid and fan the same. What happens?'),
      why: q('Niêu đất tròn đều, nắp vẫn kín và điều kiện gió không đổi nên xoay quai không làm đổi tốc độ nguội.',
        'The round pot, closed lid, and breeze stay the same, so turning the handle leaves cooling almost unchanged.')
    },
    {
      id: 's6', game: 'change', kind: 'blockWind', answer: 0, opts: CHANGE_OPTS,
      tag: q('chuyển vào chỗ khuất gió', 'move out of fan breeze'),
      ask: q('Người lớn bưng chiếc niêu đặt sang góc bàn khuất hẳn gió quạt, vẫn trên đế gỗ và đậy nắp kín. Món kho sẽ thế nào?',
        'An adult moves the covered clay pot on its wooden board out of the fan breeze into still air. What happens?'),
      why: q('Không có gió quạt thổi thay lớp không khí ấm quanh vỏ niêu nên nhiệt thoát ra chậm hơn và món kho nóng lâu hơn.',
        'Without a fan sweeping warm air away from the pot, heat escapes more slowly and the stew stays hot longer.')
    }
  ];

  /* ---------- Game 2: What does this clue tell? Answer sequence: [2, 0, 0, 1, 1, 2] ---------- */
  var CLUE = [
    {
      id: 'd1', game: 'clue', kind: 'stillBubbles', answer: 2,
      tag: q('rời bếp mà nước còn sủi', 'still bubbling off stove'),
      resTag: q('C. thành niêu còn nóng hơn', 'C. wall still hotter'),
      ask: q('Niêu đất đã nhấc hẳn khỏi bếp đặt lên bàn mà mặt nước kho vẫn sủi tăm thêm một lúc. Dấu này nói gì?',
        'A clay pot has already left the stove for the table, yet the stew surface keeps simmering for a while. What does this clue tell?'),
      opts: [
        q('A. Không khí trong phòng nóng hơn nước sôi nên truyền nhiệt vào niêu', 'A. Room air is hotter than boiling stew and heats the pot'),
        q('B. Chiếc đế gỗ bên dưới đang tự phát ra lửa làm nóng đáy niêu', 'B. The wooden board underneath generates fire under the pot'),
        q('C. Thành niêu lúc này vẫn nóng hơn nước kho nên truyền tiếp nhiệt vào', 'C. The clay wall is still hotter than the stew and keeps heating it')
      ],
      why: q('Nhiệt luôn đi từ chỗ nóng hơn sang chỗ ít nóng hơn: nước còn sủi cho thấy thành niêu vẫn đang nóng hơn nước kho.',
        'Heat flows from hotter to cooler: ongoing bubbling shows the clay wall is still hotter than the stew inside.')
    },
    {
      id: 'd2', game: 'clue', kind: 'slowWarm', answer: 0,
      tag: q('niêu đất lâu ấm hơn', 'clay pot warms slower'),
      resTag: q('A. nhiệt qua đất chậm', 'A. heat crosses clay slowly'),
      ask: q('Cùng đặt lên hai bếp lửa đều nhau từ lúc nguội, nước trong niêu đất ấm lên chậm hơn hẳn nước trong nồi nhôm. Dấu này nói gì?',
        'Set on two equal flames from cold, water in a clay pot warms much more slowly than in an aluminium pot. What does this clue tell?'),
      opts: [
        q('A. Nhiệt đi qua lớp đất nung dày chậm hơn nhiều so với vỏ nhôm mỏng', 'A. Heat crosses thick fired clay much slower than thin aluminium'),
        q('B. Lửa dưới niêu đất bị đất nung hút mất nên ngọn lửa nhỏ hẳn đi', 'B. Clay absorbs the flame itself so the fire shrinks away'),
        q('C. Nước đổ vào niêu đất luôn tự trở nên lạnh hơn nước trong nồi nhôm', 'C. Water poured into clay automatically turns colder than in metal')
      ],
      why: q('Đất nung dẫn nhiệt kém và thành lại dày nên nhiệt từ lửa truyền vào nước chậm hơn nhiều so với nồi nhôm mỏng.',
        'Fired clay conducts heat poorly through thick walls, so flame heat reaches the water far more slowly than through thin aluminium.')
    },
    {
      id: 'd3', game: 'clue', kind: 'mildKnob', answer: 0,
      tag: q('đo núm nắp đất', 'checking the clay knob'),
      resTag: q('A. đất dẫn nhiệt kém', 'A. clay conducts poorly'),
      ask: q('Nước trong niêu sôi, hơi nóng phả vào mặt dưới nắp. Người lớn đo bằng nhiệt kế: núm nắp đất vẫn mát hơn mặt dưới nắp nhiều. Dấu này nói gì?',
        'The pot is boiling and hot steam hits the underside of the lid. An adult measures with a thermometer: the clay knob is still much cooler than the underside. What does this clue tell?'),
      opts: [
        q('A. Đất nung dẫn nhiệt kém nên nhiệt đi lên tới núm nắp rất chậm', 'A. Fired clay conducts poorly, so heat climbs to the knob very slowly'),
        q('B. Đáy niêu đất thật ra chưa nóng lên chút nào dù lửa cháy đã lâu', 'B. The pot bottom has not warmed at all despite the long flame'),
        q('C. Núm nắp đất tự tạo ra luồng khí lạnh để làm mát mặt trên nắp', 'C. The clay knob makes its own cool breeze over the lid')
      ],
      why: q('Vì đất nung dẫn nhiệt kém, nhiệt đi từ mặt dưới nắp lên núm rất chậm nên núm mát hơn. Con vẫn đừng chạm thử, vì hơi nóng có thể làm bỏng.',
        'Because fired clay conducts poorly, heat moves very slowly from the underside up to the knob, so the knob is cooler. Still, never touch it to test: the steam can burn you.')
    },
    {
      id: 'd4', game: 'clue', kind: 'crackSound', answer: 1,
      tag: q('gặp nước lạnh, kêu tách', 'cold splash, sharp crack'),
      resTag: q('B. co lệch nên kéo nứt', 'B. uneven shrinking cracks'),
      ask: q('Niêu đất đang rất nóng bất ngờ dính nước lạnh, nghe tiếng “tách” rồi hiện ngay đường nứt trên thành. Dấu này nói gì?',
        'A very hot clay pot gets splashed with cold water, gives a sharp “crack”, and splits along its wall. What does this clue tell?'),
      opts: [
        q('A. Nước lạnh nặng hơn nước nóng nên đè gãy thành niêu đất', 'A. Cold water weighs much more and crushes the clay wall'),
        q('B. Chỗ dính lạnh co ngay, chỗ nóng vẫn nở nên kéo nhau làm nứt', 'B. The chilled spot shrinks while hot clay stays expanded, pulling it apart'),
        q('C. Hơi nước nóng bên trong nổ tung đẩy vỡ thành niêu ra ngoài', 'C. Steam inside explodes outward and blows the pot wall open')
      ],
      why: q('Đất dẫn nhiệt kém nên hai chỗ nóng và lạnh chênh nhau lâu, chỗ co chỗ nở kéo nhau làm đất nung giòn bị nứt.',
        'Poor conduction keeps hot and cold spots mismatched; shrinking next to expanded clay pulls the brittle wall apart.')
    },
    {
      id: 'd5', game: 'clue', kind: 'openSteam', answer: 1,
      tag: q('mở nắp, hơi bốc mạnh', 'lid off, heavy steam'),
      resTag: q('B. hơi mang nhiệt đi', 'B. steam carries heat away'),
      ask: q('Mở nắp chiếc niêu nóng trên mâm thấy làn hơi trắng bốc mạnh lên cao và món kho nguội nhanh hơn hẳn lúc đậy nắp. Dấu này nói gì?',
        'Lifting the lid of a hot pot on the table sends up thick steam and makes the stew cool much faster than when covered. What does this clue tell?'),
      opts: [
        q('A. Chiếc nắp đậy tự sinh nhiệt để hâm nóng liên tục cho món cá kho', 'A. The lid creates its own heat to keep warming the stew'),
        q('B. Nước bay hơi mang theo nhiều năng lượng nhiệt thoát ra không khí', 'B. Evaporating water carries lots of thermal energy out into the air'),
        q('C. Mở nắp làm thành niêu đất bỗng mỏng đi nên không còn giữ nóng', 'C. Opening the lid makes the clay wall thinner so it loses heat')
      ],
      why: q('Mỗi phần nước bay hơi đều lấy đi năng lượng nhiệt từ món kho; đậy nắp giúp hạn chế bay hơi và giữ nóng lâu hơn.',
        'Evaporating water draws thermal energy from the stew; keeping the lid on slows evaporation and preserves heat.')
    },
    {
      id: 'd6', game: 'clue', kind: 'heavyClay', answer: 2,
      tag: q('niêu nặng gấp mấy lần', 'clay pot much heavier'),
      resTag: q('C. nặng hơn, nhiều nhiệt', 'C. heavier, more heat'),
      ask: q('Đặt niêu đất trống và nồi nhôm trống cùng cỡ lên hai đĩa cân thấy niêu đất nặng gấp mấy lần nồi nhôm. Dấu này nói gì?',
      'On a balance scale, an empty clay pot weighs several times more than a same-size empty aluminium pot. What does this clue tell?'),
      opts: [
        q('A. Mỗi kilôgam đất nung chứa nhiệt nhiều gấp chục lần mỗi kilôgam nhôm', 'A. Each kilogram of clay holds ten times the heat of aluminium'),
        q('B. Niêu càng nặng thì đặt lên bếp lửa nước bên trong càng mau sôi', 'B. The heavier the pot, the faster water inside boils on the stove'),
        q('C. Thành niêu có khối lượng đất lớn hơn nhiều nên chứa được nhiều nhiệt hơn', 'C. The clay wall has far more mass, so it can store much more heat')
      ],
      why: q('Mỗi kilôgam đất và nhôm chứa nhiệt xấp xỉ nhau, nhưng niêu đất có khối lượng lớn hơn nhiều nên tích trữ được nhiều nhiệt hơn.',
        'Each kilogram of clay and aluminium stores roughly equal heat, so the clay pot holds far more heat simply because it has more mass.')
    }
  ];

  var GAMES = [
    {
      id: 'change', task: 'p8np-t1',
      name: q('Nóng lâu hơn hay mau nguội hơn?', 'Stays hot longer or cools faster?'),
      rule: q('Mỗi ca đổi một điều so với niêu cá kho giả sử: niêu đất dày, đậy nắp, vừa rời bếp, trên đế gỗ, có quạt thổi nhẹ. Đoán món kho nóng lâu hơn, gần như không đổi hay mau nguội hơn.',
        'Each case changes one thing from an assumed pot: thick covered clay pot just off the stove, on wood, in a gentle fan breeze. Guess if it stays hot longer, almost unchanged, or cools faster.'),
      cases: CHANGE
    },
    {
      id: 'clue', task: 'p8np-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Đọc dấu hiệu ở niêu đất hoặc phép so sánh giả sử rồi chọn ý A, B hay C đúng nhất.',
        'Read the clue from an assumed clay pot or comparison and pick the best option A, B or C.'),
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

  /** Simple two-pan balance scale showing heavy clay pot down left, light alu pot up right. */
  function scaleScene() {
    var s = '<g class="scale-scene">';
    /* Base & pillar */
    s += poly('132,184 184,184 164,162 152,162', STEEL, LINE, 2);
    s += path('M158,162 V78', LINE, 4, ' stroke-linecap="round"');
    /* Tilted beam above both pots: left heavy (lower), right light (higher) */
    s += path('M72,106 L244,78', INK, 4.5, ' stroke-linecap="round"');
    s += dot(158, 92, 5, RED, INK, ' stroke-width="1.5"');
    /* Left pan with thick clay pot (lower) */
    s += path('M75,106 V166 M46,166 H104', LINE, 2.8, ' stroke-linecap="round"');
    s += clayPot(75, 164, { w: 52, h: 28, wall: 7, lid: 'on', handleSide: 'none' });
    /* Right pan with thin alu pot (higher) */
    s += path('M241,78 V138 M212,138 H270', LINE, 2.8, ' stroke-linecap="round"');
    s += aluPot(241, 136, { w: 52, h: 28, lid: 'on' });
    s += '</g>';
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'change') {
      var stewCol = done ? (c.answer === 0 ? ORANGE : c.answer === 2 ? STEW_COOL : STEW) : STEW;
      if (c.kind === 'wrapTowel') {
        s += fanIcon(52, 134, false);
        s += clayPot(204, 168, { w: 112, h: 64, wall: 11, lid: 'on', pad: 'wood', towel: true, bubbles: done ? 'strong' : false, stewCol: stewCol });
      } else if (c.kind === 'openLid') {
        s += fanIcon(52, 134, false);
        s += clayPot(192, 168, { w: 112, h: 64, wall: 11, lid: 'off', pad: 'wood', steam: done ? 'strong' : false, stewCol: stewCol });
      } else if (c.kind === 'swapAlu') {
        s += fanIcon(52, 134, false);
        s += aluPot(204, 168, { w: 112, h: 64, lid: 'on', pad: 'wood', steam: done ? 'light' : false, stewCol: stewCol });
      } else if (c.kind === 'boardColor') {
        s += fanIcon(52, 134, false);
        s += clayPot(204, 168, { w: 112, h: 64, wall: 11, lid: 'on', pad: 'gold', stewCol: stewCol });
      } else if (c.kind === 'turnHandle') {
        s += fanIcon(52, 134, false);
        s += clayPot(204, 168, { w: 112, h: 64, wall: 11, lid: 'on', pad: 'wood', handleSide: 'right', stewCol: stewCol });
        s += path('M174,84 Q204,68 234,84', BLUE, 3, ' stroke-linecap="round" stroke-dasharray="5 4"');
      } else {
        s += fanIcon(52, 134, true);
        s += clayPot(204, 168, { w: 112, h: 64, wall: 11, lid: 'on', pad: 'wood', bubbles: done ? 'strong' : false, stewCol: stewCol });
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
    if (c.kind === 'stillBubbles') {
      s += clayPot(162, 166, { w: 124, h: 68, wall: 12, lid: 'none', pad: 'wood', bubbles: 'strong', steam: 'light', outerHot: true });
    } else if (c.kind === 'slowWarm') {
      s += clayPot(92, 152, { w: 86, h: 52, wall: 9, lid: 'none', flame: true, bubbles: false, stewCol: COOL });
      s += aluPot(226, 152, { w: 86, h: 52, lid: 'none', flame: true, bubbles: 'strong', steam: 'light', stewCol: ORANGE });
    } else if (c.kind === 'mildKnob') {
      s += clayPot(154, 158, { w: 114, h: 62, wall: 11, lid: 'on', flame: true, outerHot: true });
      /* Thermometer probe reading the clay lid knob */
      s += rect(186, 58, 62, 16, '#ffffff', '#475569', 2, 8) + rect(190, 63, 22, 6, RED, RED, 0, 3);
      s += path('M164,72 L186,66', '#475569', 4, ' stroke-linecap="round"');
    } else if (c.kind === 'crackSound') {
      s += clayPot(162, 168, { w: 120, h: 68, wall: 12, lid: 'none', pad: 'wood', outerHot: true, crack: true });
      /* Cold water splash droplets hitting right wall */
      s += dot(222, 92, 5, COOL, BLUE, ' stroke-width="1.5"');
      s += dot(234, 108, 6, WATER, BLUE, ' stroke-width="1.5"');
      s += dot(212, 82, 4.5, WATER, BLUE, ' stroke-width="1.5"');
    } else if (c.kind === 'openSteam') {
      s += clayPot(150, 168, { w: 116, h: 64, wall: 11, lid: 'off', pad: 'wood', steam: 'strong', bubbles: 'light' });
    } else {
      s += scaleScene();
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
    KL.ui.addStyle('p8-clay-pot-w', '.p8np .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8np .wk-seg{flex-wrap:wrap}.p8np .wk-seg button{min-height:46px;min-width:48px}.p8np .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8np'), redraw = [];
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
      alt: q('Hình niêu đất hoặc phép so sánh giả sử cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Assumed clay pot or comparison picture for the chosen case. The result shows only after the guess.')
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
      flame: flame, steam: steam, fanIcon: fanIcon, clayPot: clayPot, aluPot: aluPot, scaleScene: scaleScene
    }
  };
  KL.registerWidget('p8-clay-pot/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
