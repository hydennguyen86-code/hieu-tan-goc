/* Widget for p8-oar: (1) change one thing on a steadily rowed assumed sampan and predict whether it goes
 * faster, stays about the same, or goes slower, (2) read a real rowing clue and pick A, B or C.
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [0, 2, 2, 1, 1, 0]. Game 2 answer sequence: [2, 0, 0, 1, 1, 2]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|km|nhịp|phút|giây|N·m|N|kg|khách)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|km|strokes|stroke|min|s|N·m|N|kg|passengers)(?![a-z])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', STEEL = '#64748b', WOOD = '#b45309',
    WOOD_L = '#f59e0b', HULL = '#fde68a', HULL_S = '#92400e', WATER = '#e0f2fe',
    WATER_D = '#38bdf8', SURF = '#0284c7', BLUE = '#1d4ed8', RED = '#dc2626',
    GREEN = '#15803d', ORANGE = '#ea580c', TEAL = '#0d9488', SOFT = '#f1f5f9',
    BANK = '#d6d3d1', SACK = '#d97706';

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
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '"' + sw : '') + (extra || '') + '/>';
  }
  function waterBg(x, y, w, h) {
    var s = rect(x, y, w, h, WATER, null, 0, 8);
    var wy1 = r1(y + h * 0.25), wy2 = r1(y + h * 0.78);
    s += path('M' + r1(x + w - 76) + ',' + wy1 + ' Q' + r1(x + w - 62) + ',' + r1(wy1 - 4) + ' ' + r1(x + w - 48) + ',' + wy1 +
      ' Q' + r1(x + w - 34) + ',' + r1(wy1 + 4) + ' ' + r1(x + w - 20) + ',' + wy1, WATER_D, 2, ' stroke-linecap="round"');
    s += path('M' + r1(x + w - 64) + ',' + wy2 + ' Q' + r1(x + w - 50) + ',' + r1(wy2 - 4) + ' ' + r1(x + w - 36) + ',' + wy2 +
      ' Q' + r1(x + w - 22) + ',' + r1(wy2 + 4) + ' ' + r1(x + w - 8) + ',' + wy2, WATER_D, 2, ' stroke-linecap="round"');
    return s;
  }

  /** Top-down three-plank sampan centred at (cx, cy), pointed bow at top, stern at bottom. */
  function sampanHull(cx, cy, w, h, opts) {
    opts = opts || {};
    var topY = cy - h / 2, botY = cy + h / 2, hw = w / 2;
    var fill = opts.neutral ? SOFT : HULL;
    var stroke = opts.neutral ? STEEL : HULL_S;
    var d = 'M' + r1(cx) + ',' + r1(topY) +
      ' Q' + r1(cx + hw) + ',' + r1(topY + h * 0.24) + ' ' + r1(cx + hw) + ',' + r1(cy) +
      ' Q' + r1(cx + hw) + ',' + r1(botY - h * 0.16) + ' ' + r1(cx + hw * 0.62) + ',' + r1(botY) +
      ' L' + r1(cx - hw * 0.62) + ',' + r1(botY) +
      ' Q' + r1(cx - hw) + ',' + r1(botY - h * 0.16) + ' ' + r1(cx - hw) + ',' + r1(cy) +
      ' Q' + r1(cx - hw) + ',' + r1(topY + h * 0.24) + ' ' + r1(cx) + ',' + r1(topY) + ' Z';
    var s = '<path d="' + d + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.4" stroke-linejoin="round" class="sampan-hull"/>';
    /* Inner plank lines and cross thwarts */
    var thwCol = opts.neutral ? '#94a3b8' : '#b45309';
    s += path('M' + r1(cx - hw * 0.78) + ',' + r1(cy - h * 0.18) + ' H' + r1(cx + hw * 0.78), thwCol, 2.2);
    s += path('M' + r1(cx - hw * 0.78) + ',' + r1(cy + h * 0.22) + ' H' + r1(cx + hw * 0.78), thwCol, 2.2);
    if (opts.sacks) {
      s += rect(cx - 12, cy - h * 0.14, 11, 14, SACK, HULL_S, 1.4, 3);
      s += rect(cx + 1, cy - h * 0.14, 11, 14, SACK, HULL_S, 1.4, 3);
      s += rect(cx - 6, cy + h * 0.04, 12, 13, SACK, HULL_S, 1.4, 3);
    }
    return s;
  }

  /** Horizontal oar pivoted at (pivX, pivY): inner handle extends left by inLen, outer blade extends right by outLen.
   *  opts: { pivX, pivY, inLen, outLen, blade: 'wide'|'edge'|'broken'|'lifted', loop: 'tight'|'loose',
   *          angle, color, neutral, hidePost } */
  function oarUnit(opts) {
    opts = opts || {};
    var px = opts.pivX != null ? opts.pivX : 112;
    var py = opts.pivY != null ? opts.pivY : 118;
    var inL = opts.inLen != null ? opts.inLen : 44;
    var outL = opts.outLen != null ? opts.outLen : 132;
    var blade = opts.blade || 'wide';
    var loop = opts.loop || 'tight';
    var ang = opts.angle || 0;
    var shaftCol = opts.neutral ? STEEL : (opts.color || WOOD);
    var bladeFill = opts.neutral ? '#e2e8f0' : (opts.color || WOOD_L);
    var slipX = loop === 'loose' ? 14 : 0;
    var slipY = loop === 'loose' ? 12 : 0;
    var gOpen = '<g class="oar-unit" data-inlen="' + inL + '" data-outlen="' + outL + '" data-blade="' + blade + '" data-loop="' + loop + '">';
    var s = gOpen;
    var tf = ang ? ' transform="rotate(' + ang + ' ' + r1(px) + ' ' + r1(py) + ')"' : '';
    s += '<g' + tf + '>';
    var hx = px - inL + slipX, by = py + slipY;
    var shaftEnd = blade === 'broken' ? px + outL - 22 + slipX : px + outL - 24 + slipX;
    /* Wooden shaft */
    s += path('M' + r1(hx) + ',' + r1(by) + ' H' + r1(shaftEnd), shaftCol, 5.5, ' stroke-linecap="round"');
    /* Hand grip end cap */
    s += dot(hx, by, 4.5, opts.neutral ? '#94a3b8' : INK);
    /* Blade shape */
    if (blade === 'wide') {
      s += rect(px + outL - 26 + slipX, by - 11, 52, 22, bladeFill, shaftCol, 2, 7, ' class="oar-blade"');
    } else if (blade === 'edge') {
      s += rect(px + outL - 26 + slipX, by - 3, 52, 6, bladeFill, shaftCol, 1.8, 3, ' class="oar-blade"');
    } else if (blade === 'lifted') {
      s += rect(px + outL - 26 + slipX, by - 10, 52, 20, '#ffffff', shaftCol, 2, 7, ' stroke-dasharray="4 3" class="oar-blade"');
    } else if (blade === 'broken') {
      var bx = px + outL - 22 + slipX;
      s += path('M' + r1(bx) + ',' + r1(by - 4) + ' L' + r1(bx + 5) + ',' + r1(by) + ' L' + r1(bx) + ',' + r1(by + 4), RED, 2.4);
    }
    s += '</g>';

    /* Oar post & figure-8 oar loop */
    if (!opts.hidePost) {
      s += dot(px, py, 6.5, opts.neutral ? '#cbd5e1' : '#78350f', INK);
      if (loop === 'tight') {
        /* Figure-8 loop hugging post and shaft */
        s += '<circle cx="' + r1(px - 3) + '" cy="' + r1(py) + '" r="4.5" fill="none" stroke="' + (opts.neutral ? LINE : ORANGE) + '" stroke-width="2.4"/>';
        s += '<circle cx="' + r1(px + 4) + '" cy="' + r1(py) + '" r="4.5" fill="none" stroke="' + (opts.neutral ? LINE : ORANGE) + '" stroke-width="2.4"/>';
      } else {
        /* Loose slipped loop */
        s += '<circle cx="' + r1(px + 9) + '" cy="' + r1(py + 9) + '" r="5" fill="none" stroke="' + RED + '" stroke-width="2.4" stroke-dasharray="3 2"/>';
      }
    }
    s += '</g>';
    return s;
  }

  /** Complete top-down sampan + oar scene for widgets and lesson figures. */
  function boatScene(opts) {
    opts = opts || {};
    var x0 = opts.x0 != null ? opts.x0 : 14;
    var y0 = opts.y0 != null ? opts.y0 : 20;
    var w = opts.w != null ? opts.w : 292;
    var h = opts.h != null ? opts.h : 172;
    var cx = opts.cx != null ? opts.cx : 86;
    var cy = opts.cy != null ? opts.cy : 114;
    var hullW = opts.hullW != null ? opts.hullW : 52;
    var hullH = opts.hullH != null ? opts.hullH : 118;
    var pivX = cx + hullW / 2;
    var pivY = opts.pivY != null ? opts.pivY : cy + 4;
    var inL = opts.inLen != null ? opts.inLen : 44;
    var outL = opts.outLen != null ? opts.outLen : 132;
    var s = waterBg(x0, y0, w, h);

    if (opts.unload) {
      /* Bank on left with rice sacks moved ashore */
      s += rect(x0, y0, 34, h, BANK, '#a8a29e', 1.8, 6);
      s += rect(x0 + 8, y0 + 28, 18, 14, SACK, HULL_S, 1.5, 3);
      s += rect(x0 + 8, y0 + 48, 18, 14, SACK, HULL_S, 1.5, 3);
      s += rect(x0 + 8, y0 + 68, 18, 14, SACK, HULL_S, 1.5, 3);
      s += KL.svg.arrow(cx - 10, cy - 30, x0 + 36, cy - 30, ORANGE, 3.6);
    }

    s += sampanHull(cx, cy, hullW, hullH, { sacks: opts.sacks, neutral: opts.neutral });

    /* Optional conical hat swap icon */
    if (opts.hat) {
      var hx = cx, hy = cy - 18;
      var hFill = opts.hat === 'new' ? '#fef08a' : '#fed7aa';
      s += poly(r1(hx) + ',' + r1(hy - 14) + ' ' + r1(hx - 15) + ',' + r1(hy + 6) + ' ' + r1(hx + 15) + ',' + r1(hy + 6), hFill, HULL_S, 2);
    }

    s += oarUnit({
      pivX: pivX, pivY: pivY, inLen: inL, outLen: outL,
      blade: opts.blade || 'wide', loop: opts.loop || 'tight',
      angle: opts.angle || 0, color: opts.color, neutral: opts.neutral
    });

    /* Wear mark on post */
    if (opts.wear) {
      s += '<circle cx="' + r1(pivX) + '" cy="' + r1(pivY) + '" r="11" fill="none" stroke="' + RED + '" stroke-width="2.6" stroke-dasharray="4 3"/>';
    }

    /* Swirl behind blade toward stern */
    if (opts.swirl) {
      var sx = pivX + outL, sy = pivY + 34;
      s += path('M' + r1(sx - 10) + ',' + r1(sy) + ' A10,10 0 1 1 ' + r1(sx + 10) + ',' + r1(sy) + ' A6,6 0 1 1 ' + r1(sx - 2) + ',' + r1(sy), SURF, 2.6, ' stroke-linecap="round"');
      s += KL.svg.arrow(sx, pivY + 14, sx, pivY + 50, BLUE, 3.6);
    }

    /* Motion / force arrows */
    if (opts.handArrow === 'up') {
      s += KL.svg.arrow(pivX - inL, pivY + 6, pivX - inL, pivY - 26, ORANGE, 4);
    } else if (opts.handArrow === 'down') {
      s += KL.svg.arrow(pivX - inL, pivY - 6, pivX - inL, pivY + 26, ORANGE, 4);
    } else if (opts.handArrow === 'fast') {
      s += KL.svg.arrow(pivX - inL - 7, pivY + 16, pivX - inL - 7, pivY - 18, ORANGE, 3.4);
      s += KL.svg.arrow(pivX - inL + 7, pivY - 18, pivX - inL + 7, pivY + 16, ORANGE, 3.4);
    }
    if (opts.bladeArrow === 'down') {
      s += KL.svg.arrow(pivX + outL, pivY + 14, pivX + outL, pivY + 52, BLUE, 4);
    } else if (opts.bladeArrow === 'up') {
      s += KL.svg.arrow(pivX + outL, pivY + 46, pivX + outL, pivY + 14, GREEN, 4);
    }
    if (opts.waterArrow === 'up') {
      s += KL.svg.arrow(pivX + outL, pivY - 14, pivX + outL, pivY - 48, GREEN, 4);
    }
    if (opts.dragArrow === 'down') {
      s += KL.svg.arrow(cx, cy - hullH / 2 - 4, cx, cy - hullH / 2 + 24, RED, 4);
    }
    if (opts.boatSpeed === 2) {
      s += KL.svg.arrow(cx, cy - hullH / 2 + 2, cx, y0 + 6, GREEN, 5);
      s += path('M' + r1(cx - 12) + ',' + r1(cy + hullH / 2 + 6) + ' L' + r1(cx - 22) + ',' + r1(y0 + h - 6) +
        ' M' + r1(cx + 12) + ',' + r1(cy + hullH / 2 + 6) + ' L' + r1(cx + 22) + ',' + r1(y0 + h - 6), SURF, 2.8, ' stroke-linecap="round"');
    } else if (opts.boatSpeed === 1) {
      s += KL.svg.arrow(cx, cy - hullH / 2 + 4, cx, y0 + 18, BLUE, 4.2);
    } else if (opts.boatSpeed === -1) {
      s += KL.svg.arrow(cx, cy - hullH / 2 + 4, cx, y0 + 28, RED, 3.6);
    }
    return s;
  }

  /* ---------- Game 1: What happens to the sampan? Answer sequence: [0, 2, 2, 1, 1, 0] ---------- */
  var FLOW_OPTS = [
    q('Xuồng đi nhanh hơn', 'The sampan goes faster'),
    q('Gần như không đổi', 'Almost unchanged'),
    q('Xuồng đi chậm hơn', 'The sampan goes slower')
  ];
  var FLOW = [
    {
      id: 'f1', game: 'flow', kind: 'faster', answer: 0, opts: FLOW_OPTS,
      tag: q('chèo nhiều nhịp hơn', 'more strokes per min'),
      ask: q('Chiếc xuồng giả sử đang được chèo đi đều trên rạch lặng. Người chèo quạt nhiều nhịp hơn mỗi phút, mỗi nhịp vẫn đẩy mạnh như cũ. Xuồng chạy thế nào?',
        'An assumed sampan is rowed steadily on a calm canal. The rower takes more strokes per minute, pushing just as hard each stroke. How does the sampan move?'),
      why: q('Mỗi nhịp vẫn đẩy xuồng mạnh như cũ, mà số nhịp mỗi phút tăng lên nên xuồng đi nhanh hơn.',
        'Each stroke pushes just as hard, and doing more strokes per minute moves the sampan faster.')
    },
    {
      id: 'f2', game: 'flow', kind: 'edgeStroke', answer: 2, opts: FLOW_OPTS,
      tag: q('cạnh mỏng cắt nước', 'thin edge cuts water'),
      ask: q('Ngay trong lúc quạt chèo về phía đuôi, người chèo xoay lưỡi để cạnh mỏng cắt qua nước thay vì dùng mặt rộng. Xuồng chạy thế nào?',
        'Right during the power stroke toward the stern, the rower turns the blade edge-on instead of using its flat face. How does the sampan move?'),
      why: q('Cạnh mỏng gặp ít cản của nước nên lưỡi trượt qua nước, đẩy được ít nước về sau làm xuồng đi chậm hơn.',
        'The thin edge meets little drag and slips through water, pushing less water back so the sampan slows down.')
    },
    {
      id: 'f3', game: 'flow', kind: 'loopOff', answer: 2, opts: FLOW_OPTS,
      tag: q('quai tuột khỏi cột', 'loop slips off post'),
      ask: q('Đang chèo đều thì quai chèo tuột ra, cây chèo trượt khỏi cột chèo và không còn điểm tựa chắc chắn. Xuồng chạy thế nào?',
        'While rowing steadily, the oar loop slips off and the oar slides off the post, losing its firm fulcrum. How does the sampan move?'),
      why: q('Mất điểm tựa chắc ở cột chèo, lực tay không quay gọn quanh cột để đẩy nước mạnh nữa nên xuồng đi chậm hơn.',
        'Without a firm fulcrum at the post, the hand push cannot pivot cleanly to drive water back, so the sampan slows.')
    },
    {
      id: 'f4', game: 'flow', kind: 'paint', answer: 1, opts: FLOW_OPTS,
      tag: q('sơn chèo màu khác', 'repaint oar shaft'),
      ask: q('Người lớn sơn lại cây chèo sang màu xanh ngọc, giữ nguyên hình dáng, bề mặt và kích cỡ như cũ. Khi chèo như trước, xuồng chạy thế nào?',
        'An adult repaints the oar teal while keeping its shape, surface and size unchanged. Rowing the same way, how does the sampan move?'),
      why: q('Màu sơn không đổi hai cánh tay đòn hay diện tích mặt lưỡi gặp nước nên tốc độ xuồng gần như không đổi.',
        'Paint colour does not change the lever arms or blade area meeting water, so the sampan’s speed stays almost unchanged.')
    },
    {
      id: 'f5', game: 'flow', kind: 'hat', answer: 1, opts: FLOW_OPTS,
      tag: q('đổi chiếc nón lá', 'swap conical hat'),
      ask: q('Trời nắng nên người chèo đổi sang đội chiếc nón lá khác cùng cỡ, cách đẩy chèo vẫn y như trước. Xuồng chạy thế nào?',
        'In the sun, the rower swaps to another conical hat of the same size while rowing the exact same way. How does the sampan move?'),
      why: q('Chiếc nón lá không đổi lực đẩy tay, vị trí quai hay bản lưỡi chèo nên tốc độ xuồng gần như không đổi.',
        'Changing hats does not alter hand push, loop position or blade face, so the sampan’s speed stays almost unchanged.')
    },
    {
      id: 'f6', game: 'flow', kind: 'unload', answer: 0, opts: FLOW_OPTS,
      tag: q('dỡ bớt bao lúa', 'unload rice sacks'),
      ask: q('Người nhà đưa bớt mấy bao lúa nặng lên bờ để xuồng nổi cao hơn, rồi tiếp tục chèo mạnh và đều như cũ. Xuồng chạy thế nào?',
        'The family unloads several heavy rice sacks onto the bank so the sampan rides higher, then rows just as hard as before. How does the sampan move?'),
      why: q('Xuồng nhẹ và nổi cao hơn nên phần thân ngập nước nhỏ lại, nước cản thân xuồng ít hơn giúp xuồng đi nhanh hơn.',
        'A lighter, higher-riding sampan sits less deep in water, so water resists the hull less and the sampan goes faster.')
    }
  ];

  /* ---------- Game 2: What does this clue tell? Answer sequence: [2, 0, 0, 1, 1, 2] ---------- */
  var CLUE = [
    {
      id: 'd1', game: 'clue', kind: 'swirl', answer: 2,
      tag: q('xoáy nước về đuôi', 'swirl trails aft'),
      resTag: q('C. đẩy nước về sau', 'C. pushes water back'),
      ask: q('Nhìn xuống mặt nước bên mạn xuồng: sau mỗi nhịp quạt chèo đều có xoáy nước nhỏ chạy về phía đuôi xuồng. Dấu này nói gì?',
        'Looking beside the sampan: after every stroke, a small swirl of water moves toward the stern. What does this clue tell?'),
      opts: [
        q('A. Nước rạch tự xoáy ngược do mũi xuồng kéo theo sau', 'A. Canal water swirls on its own behind the moving bow'),
        q('B. Chiếc xuồng đang trôi lùi nên đẩy nước dồn về mũi', 'B. The sampan is drifting backward and shoving water ahead'),
        q('C. Lưỡi chèo vừa đẩy khối nước trôi về phía đuôi xuồng', 'C. The oar blade just pushed water backward toward the stern')
      ],
      why: q('Lưỡi chèo quạt đẩy nước về phía sau nên để lại xoáy nước trôi về đuôi, còn nước đẩy ngược giúp xuồng tiến.',
        'Sweeping water back leaves a sternward swirl, while water pushes back on the blade to move the sampan ahead.')
    },
    {
      id: 'd2', game: 'clue', kind: 'wear', answer: 0,
      tag: q('cột mòn đúng chỗ quai', 'post worn at loop'),
      resTag: q('A. điểm tựa chịu lực', 'A. fulcrum bears load'),
      ask: q('Quan sát cột chèo gỗ của một chiếc xuồng lâu năm thấy chỗ buộc quai bị mòn vẹt rõ rệt. Dấu này nói gì?',
        'Inspecting an old sampan’s wooden post, you see a deep worn groove right where the oar loop sits. What does this clue tell?'),
      opts: [
        q('A. Chỗ quai là điểm tựa nên chịu lực tì mạnh qua mỗi nhịp', 'A. The loop spot is the fulcrum bearing force every stroke'),
        q('B. Nước rạch tạt lên đúng chỗ ấy làm gỗ tự mục dần', 'B. Canal splashes hit that spot and rot the wood away'),
        q('C. Người chèo luôn tì cả hai bàn tay thẳng lên cột gỗ', 'C. The rower presses both hands directly against the post')
      ],
      why: q('Quai chèo ở cột là điểm tựa cho cây chèo xoay quanh, nên chỗ ấy chịu lực ép qua lại liên tục sau mỗi nhịp.',
        'The oar loop on the post is the fulcrum the oar pivots on, so it takes repeated force on every stroke.')
    },
    {
      id: 'd3', game: 'clue', kind: 'longSweep', answer: 0,
      tag: q('tay ngắn, lưỡi đi xa', 'short push, wide sweep'),
      resTag: q('A. đoạn ngoài dài hơn', 'A. longer outer arm'),
      ask: q('Xem cô lái chèo xuồng thấy tay chỉ đẩy đi một gang mà lưỡi chèo ngoài nước lại quạt được cả sải dài. Dấu này nói gì?',
        'Watching the boatwoman row, her hands move only a hand-span while the blade sweeps a huge arc in water. What does this clue tell?'),
      opts: [
        q('A. Phần chèo từ quai ra lưỡi dài hơn hẳn phần từ quai tới tay', 'A. The arm from loop to blade is much longer than loop to hand'),
        q('B. Thân gỗ dẻo nên tự kéo dài thêm lúc chạm mặt nước', 'B. The flexible wooden shaft stretches whenever it hits water'),
        q('C. Cây chèo trượt tự do qua cột mà không xoay quanh quai', 'C. The oar slides freely past the post without pivoting at all')
      ],
      why: q('Đoạn ngoài dài hơn hẳn đoạn trong, nên khi xoay quanh quai, đầu ngoài luôn đi quãng dài hơn đầu trong.',
        'Because the outer arm is much longer than the inner arm, turning about the loop sends the blade much farther.')
    },
    {
      id: 'd4', game: 'clue', kind: 'rattle', answer: 1,
      tag: q('quai kêu, chèo trượt', 'loop rattles, slips'),
      resTag: q('B. điểm tựa bị lỏng', 'B. loose fulcrum'),
      ask: q('Mỗi lần đẩy tay thấy quai chèo kêu lạch cạch và cây chèo trượt lên xuống dọc theo cột chèo. Dấu này nói gì?',
        'On every push the oar loop rattles and the shaft slides up and down along the post. What does this clue tell?'),
      opts: [
        q('A. Mặt nước có nhiều bọt khí dội lên làm thân chèo rung', 'A. Bubbles in the water bang upward and shake the wooden shaft'),
        q('B. Quai chèo đã bị lỏng nên điểm tựa không giữ chắc chèo', 'B. The oar loop has come loose so the fulcrum fails to hold'),
        q('C. Bản lưỡi quá rộng làm cột chèo gỗ tự xoay tròn tại chỗ', 'C. A wide blade makes the wooden post spin round in place')
      ],
      why: q('Quai lỏng khiến điểm tựa bị xê dịch liên tục, lực tay mất ổn định; vì thế người chèo luôn coi quai chắc là quan trọng nhất.',
        'A loose loop lets the fulcrum shift, wasting the hand push; that is why rowers insist on a firm oar loop.')
    },
    {
      id: 'd5', game: 'clue', kind: 'coast', answer: 1,
      tag: q('ngừng chèo, chậm dần', 'coasts, slows down'),
      resTag: q('B. nước cản xuồng', 'B. water resists boat'),
      ask: q('Người chèo nhấc hẳn mái chèo lên nghỉ tay, chiếc xuồng vẫn trôi thêm một đoạn rồi chậm dần lại. Dấu này nói gì?',
        'The rower lifts the oars out to rest; the sampan glides on a short way and then gradually slows down. What does this clue tell?'),
      opts: [
        q('A. Cột chèo gỗ nặng ở giữa xuồng kéo chiếc xuồng đứng lại', 'A. The heavy wooden post in the middle pulls the sampan still'),
        q('B. Lực cản của nước lên thân xuồng làm xuồng giảm tốc dần', 'B. Water resistance against the hull gradually slows the sampan'),
        q('C. Chiếc xuồng bỗng nặng thêm ngay khi nhấc chèo khỏi nước', 'C. The sampan suddenly gets heavier once the oars leave water')
      ],
      why: q('Khi không còn lực đẩy từ mái chèo, lực cản của nước ngược chiều chuyển động làm chiếc xuồng chậm dần.',
        'With no push from the oars, water resistance opposing the motion gradually slows the sampan down.')
    },
    {
      id: 'd6', game: 'clue', kind: 'feather', answer: 2,
      tag: q('đưa về, xoay nghiêng', 'tilts blade on return'),
      resTag: q('C. giảm cản của nước', 'C. cuts water drag'),
      ask: q('Sau khi quạt hết tầm, lúc đưa chèo trở về phía mũi xuồng, người chèo xoay cổ tay cho lưỡi nằm nghiêng. Dấu này nói gì?',
        'After finishing a stroke, as the oar moves back toward the bow, the rower twists the wrist to tilt the blade flat. What does this clue tell?'),
      opts: [
        q('A. Xoay lưỡi nghiêng để múc thêm nước vẩy lên mạn xuồng', 'A. Tilting the blade scoops extra water onto the sampan side'),
        q('B. Xoay lưỡi nghiêng giúp đoạn trong tự dài ra gấp đôi', 'B. Tilting the blade makes the inner lever arm twice as long'),
        q('C. Xoay cạnh mỏng lướt nhẹ để nước ít cản lúc đưa chèo về', 'C. Presenting the thin edge cuts drag while returning the oar')
      ],
      why: q('Khi đưa chèo về trước, xoay lưỡi nằm nghiêng giúp lưỡi cắt qua nước nhẹ nhàng, tránh bị cản mạnh.',
        'Turning the blade edge-on during the return lets it slice smoothly with very little resistance.')
    }
  ];

  var GAMES = [
    {
      id: 'flow', task: 'p8mc-t1',
      name: q('Chèo thế này thì sao?', 'What happens to the sampan?'),
      rule: q('Mỗi ca nêu một thay đổi trên chiếc xuồng giả sử đang chèo đều trên rạch lặng. Con đoán xuồng đi nhanh hơn, gần như không đổi hay chậm hơn.',
        'Each case changes one thing on a steadily rowed assumed sampan on a calm canal. Guess if it goes faster, stays about the same, or slows down.'),
      cases: FLOW
    },
    {
      id: 'clue', task: 'p8mc-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Đọc dấu hiệu khi chèo xuồng giả sử rồi chọn ý A, B hay C đúng nhất.',
        'Read the rowing clue on the assumed sampan and choose the best option A, B or C.'),
      cases: CLUE
    }
  ];

  var NEED = 4;

  function flowBadge(ans) {
    var col = ans === 0 ? GREEN : ans === 1 ? BLUE : RED;
    var bg = ans === 0 ? '#dcfce7' : ans === 1 ? '#dbeafe' : '#fee2e2';
    var s = rect(330, 78, 56, 56, bg, col, 2.5, 10, ' class="badge" data-ans="' + ans + '"');
    if (ans === 0) s += KL.svg.arrow(358, 122, 358, 90, GREEN, 4.5);
    else if (ans === 1) s += path('M344,101 H372 M344,111 H372', BLUE, 4, ' stroke-linecap="round"');
    else s += KL.svg.arrow(358, 90, 358, 122, RED, 4.5);
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'flow') {
      if (c.kind === 'faster') {
        s += boatScene({ handArrow: 'fast', bladeArrow: done ? 'down' : null, boatSpeed: done ? 2 : 0 });
      } else if (c.kind === 'edgeStroke') {
        s += boatScene({ blade: 'edge', handArrow: 'up', boatSpeed: done ? -1 : 0 });
      } else if (c.kind === 'loopOff') {
        s += boatScene({ loop: 'loose', handArrow: 'up', boatSpeed: done ? -1 : 0 });
      } else if (c.kind === 'paint') {
        s += boatScene({ color: TEAL, handArrow: done ? 'up' : null, boatSpeed: done ? 1 : 0 });
      } else if (c.kind === 'hat') {
        s += boatScene({ hat: 'new', handArrow: done ? 'up' : null, boatSpeed: done ? 1 : 0 });
      } else {
        s += boatScene({ unload: true, sacks: 0, cx: 102, inLen: 36, outLen: 124, handArrow: done ? 'up' : null, boatSpeed: done ? 2 : 0 });
      }

      if (!done) {
        s += KL.svg.t(356, 118, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 218, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        var resCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
        s += '<g class="found" data-ans="' + c.answer + '">' + flowBadge(c.answer) + '</g>';
        s += KL.svg.t(200, 218, FLOW_OPTS[c.answer].vi, FLOW_OPTS[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: clue */
    if (c.kind === 'swirl') {
      s += boatScene({ swirl: true, angle: 12 });
    } else if (c.kind === 'wear') {
      s += boatScene({ wear: true });
    } else if (c.kind === 'longSweep') {
      s += boatScene({ angle: 14, inLen: 40, outLen: 136 });
      /* Arcs showing short hand path vs long blade path */
      s += path('M72,96 A40,40 0 0 0 72,138', ORANGE, 3.2, ' stroke-linecap="round"');
      s += path('M244,68 A136,136 0 0 1 244,174', BLUE, 3.6, ' stroke-linecap="round"');
    } else if (c.kind === 'rattle') {
      s += boatScene({ loop: 'loose', wear: true });
    } else if (c.kind === 'coast') {
      s += boatScene({ blade: 'lifted', dragArrow: 'down', boatSpeed: -1 });
    } else {
      s += boatScene({ blade: 'edge', handArrow: 'down', angle: -12 });
    }

    if (!done) {
      s += KL.svg.t(350, 118, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 218, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(314, 76, 72, 66, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(350, 118, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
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
    KL.ui.addStyle('p8-oar-w', '.p8mc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8mc .wk-seg{flex-wrap:wrap}.p8mc .wk-seg button{min-height:46px;min-width:48px}.p8mc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8mc'), redraw = [];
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
      alt: q('Hình mô hình xuồng và mái chèo cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Sampan and oar picture for the chosen case. The result shows only after the guess.')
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
    marks: marks, FLOW: FLOW, CLUE: CLUE, GAMES: GAMES, NEED: NEED,
    draw: {
      r1: r1, path: path, rect: rect, poly: poly, dot: dot,
      waterBg: waterBg, sampanHull: sampanHull, oarUnit: oarUnit, boatScene: boatScene
    }
  };
  KL.registerWidget('p8-oar/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
