/* Widget for p8-ship-lock: (1) whether filling the lock chamber takes longer, the same or less time
 * vs a standard run, (2) what a clue around the ship lock shows (A, B or C).
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [0, 2, 2, 1, 1, 0]. Game 2 answer sequence: [2, 0, 0, 1, 1, 2]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m³|m²|cm|m|tấn|phút|giờ|giây)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m³|m²|cm|m|min|s)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', WALL = '#64748b', WALL_FILL = '#94a3b8',
    WATER = '#bae6fd', WATER_DEEP = '#7dd3fc', SURF = '#0284c7',
    GATE = '#475569', GATE_DARK = '#1e293b', SHIP = '#dc2626', SHIP_BLUE = '#2563eb',
    SHIP_GREEN = '#16a34a', CABIN = '#f8fafc', CARGO = '#d97706', CARGO_ALT = '#eab308',
    BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#ea580c', RED = '#dc2626', GREY = '#cbd5e1';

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
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + (extra || '') + '/>';
  }

  /** Cargo ship floating at water surface `waterY`, centred on `cx`. */
  function ship(cx, waterY, opts) {
    opts = opts || {};
    var w = opts.w != null ? opts.w : 76;
    var h = opts.h != null ? opts.h : 20;
    var sub = opts.sub != null ? opts.sub : 9;
    var hull = opts.hull || SHIP;
    var deckY = waterY - (h - sub);
    var botY = waterY + sub;
    var pts = r1(cx - w / 2) + ',' + r1(deckY) + ' ' +
      r1(cx + w / 2) + ',' + r1(deckY) + ' ' +
      r1(cx + w * 0.4) + ',' + r1(botY) + ' ' +
      r1(cx - w * 0.4) + ',' + r1(botY);
    var s = '';
    /* Stern cabin + funnel */
    var cabW = Math.max(12, w * 0.22), cabH = Math.max(10, h * 0.56);
    var cabX = cx - w * 0.4;
    s += rect(cabX, deckY - cabH, cabW, cabH, CABIN, INK, 1.8, 2);
    s += rect(cabX + 3, deckY - cabH + 3, Math.max(4, cabW - 6), 4, '#38bdf8', null, 0, 1);
    /* Cargo crates on deck */
    if (opts.cargo !== false) {
      var cw = Math.max(10, w * 0.22), ch = Math.max(7, h * 0.36);
      var cCol = opts.cargoColor || CARGO;
      s += rect(cx - w * 0.08, deckY - ch, cw, ch, cCol, INK, 1.5, 2);
      s += rect(cx + w * 0.16, deckY - ch, cw, ch, cCol, INK, 1.5, 2);
    }
    /* Hull */
    s += poly(pts, hull, INK, 2, ' class="ship" data-y="' + r1(waterY) + '" data-w="' + r1(w) + '"');
    /* Waterline stripe */
    s += path('M' + r1(cx - w * 0.45) + ',' + r1(waterY) + ' H' + r1(cx + w * 0.45), '#f8fafc', 1.8);
    return s;
  }

  /** Cross-section of a ship lock (side view): left river, lock chamber, right river, gates, culvert valve.
   *  Keeps all artwork cleanly inside [x0..x1] x [topY-24 .. floorY+14]. */
  function lockView(opts) {
    opts = opts || {};
    var x0 = opts.x0 != null ? opts.x0 : 14;
    var x1 = opts.x1 != null ? opts.x1 : 386;
    var topY = opts.topY != null ? opts.topY : 86;
    var floorY = opts.floorY != null ? opts.floorY : 174;
    var gxL = opts.leftGateX != null ? opts.leftGateX : Math.round(x0 + (x1 - x0) * 0.25);
    var gxR = opts.rightGateX != null ? opts.rightGateX : Math.round(x0 + (x1 - x0) * 0.75);
    var leftY = opts.leftY != null ? opts.leftY : 148;
    var midY = opts.midY != null ? opts.midY : 148;
    var rightY = opts.rightY != null ? opts.rightY : 106;
    var gw = 8;
    var s = '';

    /* Chamber background wall */
    s += rect(gxL, topY, gxR - gxL, floorY - topY, '#e2e8f0', null, 0, 0);

    /* Optional dark wet band above chamber water */
    if (opts.wetBand != null && opts.wetBand < midY) {
      s += rect(gxL + gw / 2, opts.wetBand, gxR - gxL - gw, midY - opts.wetBand, '#94a3b8', null, 0, 0, ' fill-opacity="0.55" class="wetband"');
      s += path('M' + r1(gxL + gw / 2) + ',' + r1(opts.wetBand) + ' H' + r1(gxR - gw / 2), '#475569', 1.8, ' stroke-dasharray="4 3"');
    }

    /* Water bodies */
    s += rect(x0, leftY, gxL - x0, floorY - leftY, WATER, null, 0, 0, ' class="wl-left" data-y="' + r1(leftY) + '"');
    s += rect(gxL, midY, gxR - gxL, floorY - midY, WATER_DEEP, null, 0, 0, ' class="wl-mid" data-y="' + r1(midY) + '"');
    s += rect(gxR, rightY, x1 - gxR, floorY - rightY, WATER, null, 0, 0, ' class="wl-right" data-y="' + r1(rightY) + '"');

    /* Optional ship inside chamber */
    if (opts.ship !== false) {
      var sh = Object.assign({ w: Math.min(82, (gxR - gxL) * 0.56), h: 20, sub: 9 }, opts.ship || {});
      var sx = sh.x != null ? sh.x : (gxL + gxR) / 2;
      s += ship(sx, midY, sh);
    }

    /* Water surface lines */
    s += path('M' + r1(x0) + ',' + r1(leftY) + ' H' + r1(gxL), SURF, 2.8);
    s += path('M' + r1(gxL) + ',' + r1(midY) + ' H' + r1(gxR), SURF, 3);
    s += path('M' + r1(gxR) + ',' + r1(rightY) + ' H' + r1(x1), SURF, 2.8);

    /* Concrete sill and floor */
    var baseH = opts.valves === 2 ? 20 : 14;
    s += rect(x0, floorY, x1 - x0, baseH, WALL_FILL, LINE, 2, 2);
    /* Top bank curbs on left and right of chamber */
    s += rect(gxL - 6, topY - 4, 12, 6, WALL_FILL, LINE, 1.5, 1);
    s += rect(gxR - 6, topY - 4, 12, 6, WALL_FILL, LINE, 1.5, 1);

    /* Left steel gate */
    if (opts.leftGateOpen) {
      s += rect(gxL - gw / 2, topY, gw, 16, GATE, GATE_DARK, 1.6, 1, ' class="gate-l" data-open="1"');
    } else {
      s += rect(gxL - gw / 2, topY, gw, floorY - topY, GATE, GATE_DARK, 1.8, 1, ' class="gate-l" data-open="0"');
    }

    /* Right steel gate */
    if (opts.rightGateOpen) {
      s += rect(gxR - gw / 2, topY, gw, 16, GATE, GATE_DARK, 1.6, 1, ' class="gate-r" data-open="1"');
    } else {
      s += rect(gxR - gw / 2, topY, gw, floorY - topY, GATE, GATE_DARK, 1.8, 1, ' class="gate-r" data-open="0"');
    }

    /* Right culvert pipe (under right gate into chamber floor) */
    if (opts.showValve !== false) {
      var vCount = opts.valves === 2 ? 2 : 1;
      var vOpen = !!opts.valveOpen;
      var pFill = vOpen ? '#38bdf8' : '#e2e8f0';
      for (var vi = 0; vi < vCount; vi++) {
        var py = floorY + (vCount === 2 ? (vi === 0 ? 3 : 11) : 4);
        var ph = 6;
        s += rect(gxR - 22, py, 44, ph, pFill, GATE_DARK, 1.4, 2, ' class="valve" data-open="' + (vOpen ? '1' : '0') + '"');
        if (!vOpen) {
          s += path('M' + r1(gxR) + ',' + r1(py - 2) + ' V' + r1(py + ph + 2), RED, 3);
        } else if (opts.clogged) {
          s += dot(gxR + 16, py + 3, 3.2, '#78350f', INK) + dot(gxR + 11, py + 2, 2.5, '#92400e', INK);
        }
      }
      if (vOpen && opts.flowArrows) {
        s += KL.svg.arrow(gxR + 28, floorY - 14, gxR + 10, floorY - 4, BLUE, 3.2);
        s += KL.svg.arrow(gxR - 12, floorY - 4, gxR - 30, floorY - 18, BLUE, 3.2);
      }
    }

    /* Optional left drain culvert */
    if (opts.valveLeftOpen) {
      s += rect(gxL - 22, floorY + 4, 44, 6, '#38bdf8', GATE_DARK, 1.4, 2);
      s += KL.svg.arrow(gxL + 10, floorY - 14, gxL - 14, floorY - 6, BLUE, 3.2);
    }

    /* Optional floor holes bubbling up (for Panama / floor-culvert clue) */
    if (opts.floorHoles) {
      var step = (gxR - gxL - 36) / 3;
      for (var hi = 0; hi < 4; hi++) {
        var hx = gxL + 18 + hi * step;
        s += rect(hx - 5, floorY - 2, 10, 5, '#38bdf8', GATE_DARK, 1.2, 1);
        s += path('M' + r1(hx) + ',' + r1(floorY - 6) + ' V' + r1(floorY - 20), BLUE, 2.4);
        s += path('M' + r1(hx - 4) + ',' + r1(floorY - 15) + ' L' + r1(hx) + ',' + r1(floorY - 21) + ' L' + r1(hx + 4) + ',' + r1(floorY - 15), BLUE, 2.2);
      }
    }

    /* Optional swirls near right valve */
    if (opts.swirls) {
      s += path('M' + r1(gxR - 34) + ',' + r1(midY + 12) + ' Q' + r1(gxR - 22) + ',' + r1(midY + 4) + ' ' + r1(gxR - 14) + ',' + r1(midY + 14), BLUE, 2.4);
      s += path('M' + r1(gxR - 30) + ',' + r1(midY + 24) + ' Q' + r1(gxR - 20) + ',' + r1(midY + 16) + ' ' + r1(gxR - 12) + ',' + r1(midY + 26), BLUE, 2.2);
    }

    return s;
  }

  /** Top-down view of a V-shaped miter gate pointing toward the higher water on the right. */
  function miterTop(x0, y0, w, h, opts) {
    opts = opts || {};
    var gx = x0 + w * 0.44;
    var tipX = gx + (opts.tip || 28);
    var midY = y0 + h / 2;
    var wallH = 12;
    var s = '';
    /* Water: left = low, right = high */
    s += rect(x0, y0 + wallH, gx - x0 + 28, h - 2 * wallH, WATER, null, 0, 0);
    s += poly(r1(gx) + ',' + r1(y0 + wallH) + ' ' + r1(x0 + w) + ',' + r1(y0 + wallH) + ' ' +
      r1(x0 + w) + ',' + r1(y0 + h - wallH) + ' ' + r1(gx) + ',' + r1(y0 + h - wallH) + ' ' +
      r1(tipX) + ',' + r1(midY), WATER_DEEP, null, 0);
    /* Top and bottom concrete walls */
    s += rect(x0, y0, w, wallH, WALL_FILL, LINE, 2, 2);
    s += rect(x0, y0 + h - wallH, w, wallH, WALL_FILL, LINE, 2, 2);
    /* Two V-shaped steel gate leaves pointing right into high water */
    s += path('M' + r1(gx) + ',' + r1(y0 + wallH) + ' L' + r1(tipX) + ',' + r1(midY) + ' L' + r1(gx) + ',' + r1(y0 + h - wallH),
      GATE_DARK, 7, ' stroke-linecap="round" stroke-linejoin="round" class="miter"');
    s += path('M' + r1(gx) + ',' + r1(y0 + wallH) + ' L' + r1(tipX) + ',' + r1(midY) + ' L' + r1(gx) + ',' + r1(y0 + h - wallH),
      '#64748b', 3.5, ' stroke-linecap="round" stroke-linejoin="round"');
    /* Pressure arrows from high water pressing leaves together */
    if (opts.arrows) {
      s += KL.svg.arrow(x0 + w - 18, y0 + wallH + 18, tipX + 6, y0 + wallH + 26, BLUE, 4);
      s += KL.svg.arrow(x0 + w - 18, y0 + h - wallH - 18, tipX + 6, y0 + h - wallH - 26, BLUE, 4);
    }
    return s;
  }

  /* ---------- Game 1: Does the lock fill slower or faster? Answer sequence: [0, 2, 2, 1, 1, 0] ---------- */
  var PACE_OPTS = [
    q('Lâu hơn', 'Slower'),
    q('Vẫn thế', 'The same'),
    q('Mau hơn', 'Faster')
  ];
  var FILL = [
    {
      id: 'f1', game: 'fill', kind: 'doubleRise', answer: 0, opts: PACE_OPTS,
      tag: q('dâng cao gấp đôi', 'twice the rise'),
      ask: q('Giả sử hôm nay sông cao thêm nên mực nước buồng phải dâng cao gấp đôi lần chuẩn. Thời gian đầy buồng đổi thế nào?',
        'Suppose today the river is higher so the lock must rise twice as high as the standard run. How does the filling time change?'),
      why: q('Phải dâng cao gấp đôi nên cần thêm nhiều nước hơn vào buồng, thời gian đầy lâu hơn.',
        'Rising twice as high requires much more water in the chamber, so filling takes longer.')
    },
    {
      id: 'f2', game: 'fill', kind: 'twoValves', answer: 2, opts: PACE_OPTS,
      tag: q('mở hai van cùng lúc', 'open two valves'),
      ask: q('Giả sử buồng và độ dâng như lần chuẩn, nhưng mở liền hai van giống nhau thay vì một. Thời gian đầy buồng đổi thế nào?',
        'Suppose chamber and rise match the standard run, but two identical valves open instead of one. How does filling time change?'),
      why: q('Mở hai van giúp mỗi phút có nhiều nước chảy vào buồng hơn, nên buồng đầy mau hơn.',
        'Two open valves let more water enter each minute, so the chamber fills faster.')
    },
    {
      id: 'f3', game: 'fill', kind: 'shortChamber', answer: 2, opts: PACE_OPTS,
      tag: q('dùng buồng ngắn hơn', 'shorter chamber'),
      ask: q('Giả sử dùng một buồng âu ngắn hơn, bề rộng, độ dâng và van như lần chuẩn. Thời gian đầy buồng đổi thế nào?',
        'Suppose a shorter chamber is used with the same width, rise and valve as the standard run. How does filling time change?'),
      why: q('Buồng ngắn hơn có diện tích mặt nước nhỏ hơn, cần ít nước hơn để lên cùng độ cao nên đầy mau hơn.',
        'A shorter chamber has less water area and needs less water for the same rise, so it fills faster.')
    },
    {
      id: 'f4', game: 'fill', kind: 'paintShip', answer: 1, opts: PACE_OPTS,
      tag: q('đổi màu sơn tàu', 'repainted ship'),
      ask: q('Giả sử thay tàu sơn xanh bằng tàu sơn đỏ cùng cỡ, cùng khối lượng; buồng, van và độ dâng như cũ. Thời gian đầy đổi thế nào?',
        'Suppose a green ship is swapped for a red ship of the same size and mass; chamber, valve and rise stay equal. How does time change?'),
      why: q('Màu sơn vỏ tàu không làm đổi thể tích buồng hay dòng qua van, nên thời gian đầy vẫn thế.',
        'Hull paint colour changes neither chamber volume nor valve flow, so filling time stays the same.')
    },
    {
      id: 'f5', game: 'fill', kind: 'riceCorn', answer: 1, opts: PACE_OPTS,
      tag: q('chở gạo, nặng bằng nhau', 'rice, same weight'),
      ask: q('Giả sử cùng con tàu đó hôm nay chở gạo thay cho ngô, nặng bằng nhau; buồng, van và độ dâng như cũ. Thời gian đầy đổi thế nào?',
        'Suppose the same ship carries rice instead of corn with the exact same weight; chamber, valve and rise match. How does time change?'),
      why: q('Chở gạo hay ngô cùng khối lượng trên cùng con tàu không đổi lượng nước cần thêm, nên thời gian đầy vẫn thế.',
        'Carrying equal weights of rice or corn on the same ship needs the same water, so filling time stays the same.')
    },
    {
      id: 'f6', game: 'fill', kind: 'clogValve', answer: 0, opts: PACE_OPTS,
      tag: q('rác che bớt miệng van', 'debris at valve'),
      ask: q('Giả sử miệng van bị rác che bớt một phần, mọi thứ khác như lần chuẩn. Thời gian đầy buồng đổi thế nào?',
        'Suppose debris partly blocks the valve opening while everything else matches the standard run. How does filling time change?'),
      why: q('Rác che bớt làm lối nước qua van hẹp lại, mỗi phút nước vào ít hơn nên buồng đầy lâu hơn.',
        'Debris narrows the valve opening, cutting the flow each minute, so the chamber takes longer to fill.')
    }
  ];

  /* ---------- Game 2: What does this clue tell? Answer sequence: [2, 0, 0, 1, 1, 2] ---------- */
  var CLUE = [
    {
      id: 'd1', game: 'clue', kind: 'deckRise', answer: 2,
      tag: q('boong tàu nhô cao dần', 'deck rising steadily'),
      resTag: q('C. nước đang vào buồng', 'C. water fills the lock'),
      ask: q('Đứng trên bờ nhìn xuống buồng âu, thấy boong tàu cứ nhô cao dần so với tường bê tông. Dấu này nói gì?',
        'From the bank, you see the ship’s deck climbing higher past the concrete wall. What does this tell?'),
      opts: [
        q('A. Con tàu đang xả bớt hàng hoá xuống nước nên nhẹ hẳn đi', 'A. The ship is dumping cargo overboard so it gets much lighter'),
        q('B. Sàn bê tông dưới đáy buồng đang đẩy nâng cả con tàu lên', 'B. The concrete floor under the chamber is pushing the ship up'),
        q('C. Nước đang chảy vào buồng làm mặt nước dâng và tàu nổi theo', 'C. Water is entering the lock so the surface and ship rise together')
      ],
      why: q('Tàu nổi trên mặt nước; khi nước chảy vào buồng, mặt nước dâng lên kéo boong tàu nhô cao dần theo.',
        'The ship floats on the water; as water fills the lock, the rising surface carries the deck upward.')
    },
    {
      id: 'd2', game: 'clue', kind: 'calmValve', answer: 0,
      tag: q('miệng van hết cuộn nước', 'swirling water stops'),
      resTag: q('A. hai mực gần bằng nhau', 'A. levels nearly match'),
      ask: q('Chỗ miệng van trong buồng vừa hết cuộn bọt, mặt nước phẳng lặng hẳn lại. Dấu này nói gì?',
        'Swirling over the chamber valve stops and the water turns glassy calm. What does this tell?'),
      opts: [
        q('A. Mặt nước trong buồng đã gần ngang bằng mực sông bên ngoài', 'A. Chamber water is now nearly level with the river outside'),
        q('B. Nước sông bên ngoài đã cạn kiệt không còn chảy vào được', 'B. The outside river has run dry and can send no more water'),
        q('C. Con tàu đã chạm sàn bê tông nên nước hết bị khuấy động', 'C. The ship has grounded on the floor so stirring stopped')
      ],
      why: q('Dòng chảy qua van êm hẳn lại khi mặt nước trong buồng đã lên gần ngang mực sông bên ngoài.',
        'Flow through the valve dies down once the chamber surface is nearly level with the outside river.')
    },
    {
      id: 'd3', game: 'clue', kind: 'miterTight', answer: 0,
      tag: q('cửa chữ V khép rất khít', 'V-gates pressed tight'),
      resTag: q('A. nước cao ép cửa khít', 'A. high water seals gates'),
      ask: q('Nhìn từ trên xuống, cửa thép hai cánh gập chữ V hướng phía sông cao đang khép khít, không rỉ nước. Dấu này nói gì?',
        'From above, the two V-shaped steel gate leaves pointing toward the higher river press tightly shut with no leak. What does this tell?'),
      opts: [
        q('A. Nước phía cao đang ép hai cánh cửa chữ V áp chặt vào nhau', 'A. Higher water pushes the two V-shaped gate leaves tight together'),
        q('B. Cửa hai cánh đã bị rỉ sét kẹt cứng nên không tách ra nữa', 'B. Both gate leaves have rusted stuck and can no longer part'),
        q('C. Nước phía thấp đang hút hai cánh cửa dính sát thành một khối', 'C. Lower water sucks both gate leaves into one solid block')
      ],
      why: q('Cửa chữ V hướng mũi nhọn về phía nước cao để chính nước phía cao ép hai cánh càng thêm khít.',
        'V-shaped gates point into the higher water so water pressure pushes the two leaves tighter together.')
    },
    {
      id: 'd4', game: 'clue', kind: 'wetWall', answer: 1,
      tag: q('dải tường ướt trên nước', 'wet wall band above'),
      resTag: q('B. nước vừa xả hạ xuống', 'B. water just drained'),
      ask: q('Trên hai bên tường buồng có một dải tường ướt sẫm nằm cao hẳn phía trên mặt nước. Dấu này nói gì?',
        'Along both chamber walls sits a tall dark wet band well above the water surface. What does this tell?'),
      opts: [
        q('A. Nước mưa chỉ tạt vào giữa tường mà không làm ướt đỉnh tường', 'A. Rain splashed only the middle wall while leaving the top dry'),
        q('B. Nước trong buồng vừa mới được xả hạ xuống thấp hơn trước', 'B. Water in the chamber was just drained down to a lower level'),
        q('C. Nước sắp tự dâng ngược lên tới đúng mép trên của dải ướt', 'C. Water is about to rise by itself up to the top of the wet strip')
      ],
      why: q('Khi buồng vừa xả nước ra phía sông thấp, dải tường mới ngập nước vẫn còn ướt sẫm phía trên mặt nước.',
        'Right after draining toward the lower river, the freshly submerged wall strip stays dark and wet above water.')
    },
    {
      id: 'd5', game: 'clue', kind: 'fastTide', answer: 1,
      tag: q('van chỉ mở một lát thôi', 'valve open only briefly'),
      resTag: q('B. hai sông gần ngang', 'B. rivers nearly level'),
      ask: q('Hôm nay tàu qua âu nhanh hẳn, van chỉ mở một lát là hai bên đã ngang mực. Dấu này cho thấy gì?',
        'Today ships pass the lock unusually fast and the valve stays open only briefly. What does this show?'),
      opts: [
        q('A. Con tàu hôm nay rỗng hàng nên hút nước vào buồng nhanh hơn hẳn', 'A. Today’s empty ship draws water into the lock far faster'),
        q('B. Thuỷ triều hôm nay làm mực nước hai sông gần ngang nhau sẵn rồi', 'B. Today’s tide left the two rivers nearly at the same level already'),
        q('C. Cửa âu mở sẵn hai đầu cho tàu chạy thẳng không cần đóng lại', 'C. Both lock gates stayed open so the ship sailed straight through')
      ],
      why: q('Thuỷ triều làm mực nước hai sông đổi theo giờ; khi hai sông gần ngang nhau, buồng chỉ cần thêm bớt rất ít nước.',
        'Tides shift river levels through the day; when both rivers are nearly level, very little water must move.')
    },
    {
      id: 'd6', game: 'clue', kind: 'floorPorts', answer: 2,
      tag: q('nước cuộn từ dưới sàn', 'water wells from floor'),
      resTag: q('C. ống van đặt sát đáy', 'C. culvert at lock floor'),
      ask: q('Mở van cấp nước, thấy nước cuộn lên đều từ dưới sàn buồng chứ không đổ từ trên mép tường xuống. Dấu này nói gì?',
        'When the filling valve opens, water wells up from under the chamber floor instead of pouring over the wall. What does this tell?'),
      opts: [
        q('A. Mạch nước ngầm dưới đất đang tự phun xuyên qua nền bê tông', 'A. Underground spring water is bursting up through the concrete floor'),
        q('B. Con tàu mở van xả nước từ hầm hàng ra để tự nâng mình lên', 'B. The ship is dumping water from its hold to raise itself upward'),
        q('C. Đường ống van dẫn nước vào qua các lỗ đặt sát đáy sàn buồng', 'C. The valve culverts feed water in through openings near the floor')
      ],
      why: q('Nhiều âu lớn như ở kênh đào Panama dẫn nước qua ống ngầm và các lỗ dưới sàn buồng để mặt nước dâng êm.',
        'Large locks like Panama’s feed water through culverts and floor openings so the surface rises smoothly.')
    }
  ];

  var GAMES = [
    {
      id: 'fill', task: 'p8al-t1',
      name: q('Nước vào buồng lâu hơn hay mau hơn?', 'Does the lock fill slower or faster?'),
      rule: q('So với lần chuẩn (một van mở hết, cùng buồng, cùng độ chênh). Mỗi ca giả sử đổi đúng một thứ. Con đoán buồng đầy nước lâu hơn, vẫn thế hay mau hơn.',
        'Compare with a standard run (one valve fully open, same lock, same rise). Each made-up case changes one thing. Guess if filling is slower, the same or faster.'),
      cases: FILL
    },
    {
      id: 'clue', task: 'p8al-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Nhìn dấu hiệu trên hình âu tàu, con chọn ý A, B hay C đúng nhất.',
        'Look at the clue in the ship-lock picture and pick the best choice A, B or C.'),
      cases: CLUE
    }
  ];

  var NEED = 4;

  function paceIndicator(ans) {
    /* Reference tick in the middle (x = 346).
     * 0 (slower / longer time) -> right (370, RED), 1 (same) -> middle (346, BLUE), 2 (faster / less time) -> left (322, GREEN). */
    var col = ans === 0 ? RED : ans === 1 ? BLUE : GREEN;
    var px = ans === 0 ? 370 : ans === 1 ? 346 : 322;
    var s = rect(308, 66, 76, 54, '#ffffff', '#64748b', 2, 10) +
      path('M318,93 H374', GREY, 4, ' stroke-linecap="round"') +
      path('M346,79 V107', '#94a3b8', 2.2, ' stroke-dasharray="3 3"');
    if (ans === 0) s += KL.svg.arrow(348, 93, 366, 93, RED, 3.5);
    if (ans === 2) s += KL.svg.arrow(344, 93, 326, 93, GREEN, 3.5);
    s += dot(px, 93, 7, col, INK, ' class="pacedot" data-x="' + px + '"');
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'fill') {
      var opts = {
        x0: 14, x1: 294, topY: 74, floorY: 168,
        leftGateX: 74, rightGateX: 234,
        leftY: 144, midY: 144, rightY: 114,
        valveOpen: true, flowArrows: done,
        ship: { w: 72, h: 18, sub: 8, hull: SHIP_BLUE, cargoColor: CARGO }
      };
      if (c.kind === 'doubleRise') {
        opts.rightY = 84;
      } else if (c.kind === 'twoValves') {
        opts.valves = 2;
      } else if (c.kind === 'shortChamber') {
        opts.leftGateX = 104;
        opts.rightGateX = 204;
        opts.ship = { w: 54, h: 18, sub: 8, hull: SHIP_BLUE, cargoColor: CARGO };
      } else if (c.kind === 'paintShip') {
        opts.ship.hull = SHIP;
      } else if (c.kind === 'riceCorn') {
        opts.ship.cargoColor = CARGO_ALT;
      } else if (c.kind === 'clogValve') {
        opts.clogged = true;
      }
      if (done) {
        opts.midY = opts.rightY;
      }
      s += lockView(opts);
      if (!done) {
        s += KL.svg.t(346, 114, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 220, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        s += '<g class="found" data-ans="' + c.answer + '">' + paceIndicator(c.answer) + '</g>';
        var resCol = c.answer === 0 ? RED : c.answer === 1 ? BLUE : GREEN;
        s += KL.svg.t(200, 220, PACE_OPTS[c.answer].vi, PACE_OPTS[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: clue (all drawings stay inside x = 14..294, y = 54..186) */
    if (c.kind === 'deckRise') {
      s += lockView({
        x0: 14, x1: 294, topY: 74, floorY: 168, leftGateX: 74, rightGateX: 234,
        leftY: 148, midY: 118, rightY: 96, valveOpen: true, swirls: true,
        ship: { w: 74, h: 18, sub: 8, hull: SHIP }
      });
      s += KL.svg.arrow(154, 96, 154, 62, GREEN, 4.5);
    } else if (c.kind === 'calmValve') {
      s += lockView({
        x0: 14, x1: 294, topY: 74, floorY: 168, leftGateX: 74, rightGateX: 234,
        leftY: 148, midY: 100, rightY: 98, valveOpen: true,
        ship: { w: 74, h: 18, sub: 8, hull: SHIP_BLUE }
      });
    } else if (c.kind === 'miterTight') {
      s += miterTop(22, 64, 266, 114, { tip: 30, arrows: done });
    } else if (c.kind === 'wetWall') {
      s += lockView({
        x0: 14, x1: 294, topY: 74, floorY: 168, leftGateX: 74, rightGateX: 234,
        leftY: 148, midY: 148, rightY: 96, wetBand: 98, showValve: true, valveOpen: false,
        ship: { w: 72, h: 18, sub: 8, hull: SHIP_GREEN }
      });
    } else if (c.kind === 'fastTide') {
      s += lockView({
        x0: 14, x1: 294, topY: 74, floorY: 168, leftGateX: 74, rightGateX: 234,
        leftY: 122, midY: 118, rightY: 114, valveOpen: true,
        ship: { w: 74, h: 18, sub: 8, hull: SHIP }
      });
    } else {
      s += lockView({
        x0: 14, x1: 294, topY: 74, floorY: 168, leftGateX: 74, rightGateX: 234,
        leftY: 148, midY: 124, rightY: 96, valveOpen: true, floorHoles: true,
        ship: { w: 72, h: 18, sub: 8, hull: SHIP_BLUE }
      });
    }

    if (!done) {
      s += KL.svg.t(346, 114, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 220, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(308, 58, 74, 66, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(345, 100, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
        '</g>';
      s += KL.svg.t(200, 220, c.resTag.vi, c.resTag.en, { size: 22, weight: 800, fill: GREEN });
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-ship-lock-w', '.p8al .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8al .wk-seg{flex-wrap:wrap}.p8al .wk-seg button{min-height:46px;min-width:48px}.p8al .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8al'), redraw = [];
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
      alt: q('Hình âu tàu cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Ship-lock picture for the chosen case. The result shows only after the guess.')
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
    marks: marks, FILL: FILL, CLUE: CLUE, GAMES: GAMES, NEED: NEED,
    draw: {
      r1: r1, path: path, rect: rect, poly: poly, dot: dot,
      ship: ship, lockView: lockView, miterTop: miterTop
    }
  };
  KL.registerWidget('p8-ship-lock/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
