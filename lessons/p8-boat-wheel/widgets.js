/* Interactive lab widget for p8-boat-wheel:
 * Two prediction games (6 cases x 3 choices, need 4 first-try hits each):
 *  - Game 0: Bồn trái nhẹ hơn hay nặng hơn bồn phải? [1, 0, 0, 2, 2, 1]
 *  - Game 1: Nó đẩy chỗ bao nhiêu nước? [0, 2, 2, 1, 1, 0] */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function q(vi, en) { return { vi: vi, en: en }; }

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

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155', SURF = '#0284c7',
    WATER = '#bae6fd', SKY = '#e0f2fe', WOOD = '#92400e', WOOD_IN = '#b45309',
    STONE = '#64748b', GOLD = '#ca8a04';

  function path(d, stroke, w, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, hh, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || INK) + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '') + '/>';
  }
  function oval(cx, cy, rx, ry, fill, stroke) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.8"' : '') + '/>';
  }
  function txt(x, y, vi, en, fill, size, anchor) {
    return KL.svg.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function arrow(x1, y1, x2, y2, col, w) {
    return KL.svg.arrow(x1, y1, x2, y2, col || SURF, w || 4);
  }

  /* Brown boat with bow pointing right */
  function boat(cx, wy, len, depth) {
    len = len || 46; depth = depth || 12;
    var x1 = Math.round(cx - len / 2), x2 = Math.round(cx + len / 2);
    return path('M' + x1 + ',' + (wy - 6) + ' H' + (x2 - 8) + ' L' + (x2 + 4) + ',' + (wy - 6) +
      ' L' + (x2 - 4) + ',' + (wy + depth) + ' H' + (x1 + 5) + ' Z', WOOD, 2, WOOD_IN) +
      rect(x1 + 8, wy - 14, Math.max(10, Math.round(len * 0.34)), 8, '#f8fafc', WOOD, 1.5, 2);
  }

  /* Horizontal U-shaped tank with water, dashed orange level line, optional boats */
  function basin(x, y, w, hh, opts) {
    opts = opts || {};
    var markY = y + Math.round(hh * 0.36);
    var delta = opts.delta || 0; /* positive = higher water, negative = lower */
    var wy = markY - delta;
    var s = '';
    if (wy < y + hh - 4) {
      s += rect(x + 3, wy, w - 6, y + hh - wy - 3, WATER, null, 0, 0);
      s += path('M' + (x + 3) + ',' + wy + ' H' + (x + w - 3), SURF, 2.2);
    }
    s += path('M' + (x + 4) + ',' + markY + ' H' + (x + w - 4), AMBER, 2, 'none', ' stroke-dasharray="5 4"');
    if (opts.boats === 1) {
      s += boat(x + Math.round(w / 2), wy, Math.round(w * 0.54), opts.depth || 11);
    } else if (opts.boats === 2) {
      s += boat(x + Math.round(w * 0.31), wy, Math.round(w * 0.32), 8) +
        boat(x + Math.round(w * 0.7), wy, Math.round(w * 0.32), 8);
    }
    if (opts.outFlow) {
      s += arrow(x - 2, wy + 8, x - 24, wy + 8, SURF, 3.5);
    }
    if (opts.inFlow) {
      s += arrow(x + Math.round(w / 2), y - 24, x + Math.round(w / 2), y - 2, SURF, 3.5);
    }
    if (opts.stuck) {
      s += path('M' + (x - 4) + ',' + (y + 8) + ' V' + (y + hh - 6), RED, 4);
    }
    s += path('M' + x + ',' + y + ' V' + (y + hh) + ' H' + (x + w) + ' V' + y, LINE, 3.8);
    return s;
  }

  /* Wheel / seesaw arm with two horizontal basins */
  function wheelPair(tilt, leftOpts, rightOpts) {
    /* tilt: 0 = level, -1 = left lighter (up), +1 = left heavier (down) */
    var dy = tilt * 14;
    var lx = 40, rx = 266, bw = 94, bh = 54;
    var ly = 80 + dy, ry = 80 - dy;
    var s = rect(194, 108, 12, 62, '#cbd5e1', LINE, 1.8, 3) +
      path('M88,' + (ly + 26) + ' L312,' + (ry + 26), LINE, 7) +
      dot(200, 106, 11, '#94a3b8', LINE) +
      dot(200, 106, 4, LINE) +
      basin(lx, ly, bw, bh, leftOpts) +
      basin(rx, ry, bw, bh, rightOpts);
    return s;
  }

  var DRAW = {
    path: path, rect: rect, dot: dot, oval: oval, arrow: arrow,
    boat: boat, basin: basin, wheelPair: wheelPair
  };

  /* ---------- Game 0: Bồn trái nhẹ hơn hay nặng hơn bồn phải? [1, 0, 0, 2, 2, 1] ---------- */
  var G0_CASES = [
    {
      id: 'boat-level', answer: 1,
      ask: q('Một chiếc tàu chạy vô bồn trái và nổi, nước chảy ra tới khi mặt nước về đúng vạch cam. Bồn trái thế nào so với bồn phải?',
        'A boat enters the left tank and floats; water flows out until the level returns to the orange mark. How does the left tank compare?'),
      why: q('Nặng bằng nhau: phần nước chảy ra nặng đúng bằng chiếc tàu nên cả bồn giữ nguyên trọng lượng.',
        'Same weight: the water that flowed out weighs as much as the boat, keeping the tank weight unchanged.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          wheelPair(0, { boats: 1, outFlow: true }, {});
        s += show
          ? '<g class="found">' + txt(200, 222, 'nặng bằng nhau', 'same weight', BLUE) + '</g>'
          : txt(200, 222, 'tàu vô, nước về vạch', 'boat in, level back', SLATE);
        return s;
      }
    },
    {
      id: 'drain-water', answer: 0,
      ask: q('Bồn trái không có tàu, người ta tháo bớt nước nên mặt nước tụt dưới vạch cam. Bồn trái thế nào so với bồn phải?',
        'With no boat in the left tank, water is drained so the surface drops below the orange mark. How does the left tank compare?'),
      why: q('Nhẹ hơn: bồn trái mất bớt nước mà không có tàu thay vào nên nhẹ hơn bồn phải.',
        'Lighter: the left tank lost water with no boat replacing it, so it weighs less than the right tank.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          wheelPair(show ? -1 : 0, { delta: -12, outFlow: true }, {});
        s += show
          ? '<g class="found">' + txt(200, 222, 'bồn trái nhẹ hơn', 'left tank lighter', GREEN) + '</g>'
          : txt(200, 222, 'tháo bớt nước', 'water drained out', SLATE);
        return s;
      }
    },
    {
      id: 'boat-leaves', answer: 0,
      ask: q('Chiếc tàu vừa rời khỏi bồn trái mà nước kênh chưa kịp chảy vô bù, mặt nước tụt dưới vạch. Bồn trái thế nào?',
        'A boat just left the left tank before canal water flowed back in, so the surface is below the mark. How does it compare?'),
      why: q('Nhẹ hơn: tàu đã ra khỏi bồn mà nước chưa vô bù nên thiếu đúng trọng lượng chiếc tàu.',
        'Lighter: the boat left and no water flowed in to replace it, leaving the tank lighter.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          wheelPair(show ? -1 : 0, { delta: -12 }, {}) +
          arrow(110, 62, 152, 62, WOOD, 3.5);
        s += show
          ? '<g class="found">' + txt(200, 222, 'bồn trái nhẹ hơn', 'left tank lighter', GREEN) + '</g>'
          : txt(200, 222, 'tàu ra, nước chưa bù', 'boat out, no refill', SLATE);
        return s;
      }
    },
    {
      id: 'stuck-gate', answer: 2,
      ask: q('Tàu chạy vô bồn trái nhưng cửa xả kẹt kín, nước không thoát ra được nên dâng cao hơn vạch. Bồn trái thế nào?',
        'A boat enters the left tank while the drain stays stuck shut, so water rises above the mark. How does the left tank compare?'),
      why: q('Nặng hơn: nước cũ còn nguyên mà lại thêm chiếc tàu nên bồn trái nặng hơn bồn phải.',
        'Heavier: all the original water stayed inside plus the boat, making the left tank heavier.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          wheelPair(show ? 1 : 0, { boats: 1, delta: 10, stuck: true }, {});
        s += show
          ? '<g class="found">' + txt(200, 222, 'bồn trái nặng hơn', 'left tank heavier', RED) + '</g>'
          : txt(200, 222, 'cửa kẹt, nước dâng', 'gate stuck, high water', SLATE);
        return s;
      }
    },
    {
      id: 'add-water', answer: 2,
      ask: q('Không có tàu, người ta bơm thêm nước vô bồn trái làm mặt nước dâng cao hơn vạch cam. Bồn trái thế nào?',
        'With no boat, extra water is pumped into the left tank above the orange mark. How does the left tank compare?'),
      why: q('Nặng hơn: bồn trái có thêm lượng nước vượt trên vạch nên nặng hơn bồn phải.',
        'Heavier: the left tank holds extra water above the mark, so it weighs more than the right.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          wheelPair(show ? 1 : 0, { delta: 10, inFlow: true }, {});
        s += show
          ? '<g class="found">' + txt(200, 222, 'bồn trái nặng hơn', 'left tank heavier', RED) + '</g>'
          : txt(200, 222, 'bơm thêm nước vô', 'extra water pumped in', SLATE);
        return s;
      }
    },
    {
      id: 'two-skiffs', answer: 1,
      ask: q('Hai chiếc xuồng nhỏ chạy vô bồn trái và nổi, nước chảy bớt ra tới khi mặt nước về đúng vạch. Bồn trái thế nào?',
        'Two small skiffs enter the left tank and float; water flows out until the level returns to the mark. How does it compare?'),
      why: q('Nặng bằng nhau: tổng nước chảy ra nặng đúng bằng cả hai chiếc xuồng nên hai bồn thăng bằng.',
        'Same weight: the water pushed out weighs as much as both skiffs together, keeping both tanks equal.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          wheelPair(0, { boats: 2, outFlow: true }, {});
        s += show
          ? '<g class="found">' + txt(200, 222, 'nặng bằng nhau', 'same weight', BLUE) + '</g>'
          : txt(200, 222, 'hai xuồng, về vạch', 'two skiffs, at mark', SLATE);
        return s;
      }
    }
  ];

  /* ---------- Game 1: Nó đẩy chỗ bao nhiêu nước? [0, 2, 2, 1, 1, 0] ---------- */
  function waterBox(x, y, w, hh) {
    return rect(x, y, w, hh, WATER, null, 0, 6) +
      path('M' + x + ',' + y + ' H' + (x + w), SURF, 2.5);
  }

  var G1_CASES = [
    {
      id: 'coconut', answer: 0,
      ask: q('Một trái dừa khô nổi yên trên mặt kênh. Phần nước nó chiếm chỗ nặng thế nào so với trái dừa?',
        'A dry coconut floats at rest on the canal. How heavy is the water it displaces compared with the coconut?'),
      why: q('Nước nặng bằng nó: vật đang nổi yên nên lực đẩy Archimedes bằng đúng trọng lượng trái dừa.',
        'Equal weight: a floating coconut has buoyant force equal to its own weight.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          waterBox(28, 98, 344, 78) +
          oval(200, 96, 26, 22, WOOD_IN, WOOD) +
          dot(192, 92, 2.2, '#451a03') + dot(202, 89, 2.2, '#451a03');
        s += show
          ? '<g class="found">' + txt(200, 222, 'nước nặng bằng nó', 'equal water weight', BLUE) + '</g>'
          : txt(200, 222, 'trái dừa nổi trên kênh', 'floating coconut', INK);
        return s;
      }
    },
    {
      id: 'bird', answer: 2,
      ask: q('Một con chim đậu yên trên thanh lan can khô ở bến tàu. Nó đẩy chỗ bao nhiêu nước?',
        'A bird perches on a dry railing at the dock. How much water does it displace?'),
      why: q('Không đẩy chỗ nước nào: con chim ở trên không khí, không chạm vào nước.',
        'No water displaced: the bird sits up in the air and never touches the water.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          waterBox(28, 134, 344, 42) +
          path('M56,92 H344 M96,92 V134 M304,92 V134', LINE, 4) +
          oval(200, 74, 22, 13, '#475569', LINE) +
          dot(222, 66, 9, '#475569', LINE) +
          path('M230,66 L242,69 L230,72 Z', AMBER, 1.5, AMBER);
        s += show
          ? '<g class="found">' + txt(200, 222, 'không đẩy nước nào', 'no water displaced', SLATE) + '</g>'
          : txt(200, 222, 'chim đậu trên lan can', 'bird on railing', INK);
        return s;
      }
    },
    {
      id: 'bell', answer: 2,
      ask: q('Cái chuông đồng treo cao trên cột ở bến tàu. Nó đẩy chỗ bao nhiêu nước?',
        'A brass bell hangs high on a post at the dock. How much water does it displace?'),
      why: q('Không đẩy chỗ nước nào: cái chuông treo hẳn trên bờ, không chìm chút nào trong nước.',
        'No water displaced: the bell hangs above the dock and is not in the water.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          waterBox(28, 136, 344, 40) +
          path('M132,136 V44 H228', LINE, 5) +
          path('M200,44 V60', LINE, 2.5) +
          path('M178,96 Q182,60 200,60 Q218,60 222,96 Z', GOLD, 2, '#facc15') +
          dot(200, 100, 5, GOLD);
        s += show
          ? '<g class="found">' + txt(200, 222, 'không đẩy nước nào', 'no water displaced', SLATE) + '</g>'
          : txt(200, 222, 'chuông treo trên cột', 'bell on dock post', INK);
        return s;
      }
    },
    {
      id: 'pebble', answer: 1,
      ask: q('Một viên sỏi chìm hẳn nằm yên dưới đáy hồ. Phần nước nó chiếm chỗ nặng thế nào so với viên sỏi?',
        'A pebble sinks to the bottom of a pond. How heavy is the water it displaces compared with the pebble?'),
      why: q('Nước nhẹ hơn nó: viên sỏi chìm vì trọng lượng của nó lớn hơn lực đẩy Archimedes.',
        'Lighter water: the pebble sank because its weight is larger than the buoyant force.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          waterBox(28, 60, 344, 116) +
          rect(28, 160, 344, 16, '#d6d3d1', null, 0, 0) +
          oval(200, 152, 24, 14, STONE, LINE);
        s += show
          ? '<g class="found">' + txt(200, 222, 'nước nhẹ hơn nó', 'lighter water', AMBER) + '</g>'
          : txt(200, 222, 'viên sỏi dưới đáy hồ', 'pebble on pond bed', INK);
        return s;
      }
    },
    {
      id: 'keys', answer: 1,
      ask: q('Chùm chìa khoá kim loại rớt xuống nằm dưới đáy hồ. Phần nước nó chiếm chỗ nặng thế nào so với chùm chìa khoá?',
        'A metal bunch of keys drops to the bottom of a pond. How heavy is the water it displaces compared with the keys?'),
      why: q('Nước nhẹ hơn nó: chìa khoá chìm xuống đáy vì trọng lượng phần nước bị chiếm chỗ nhỏ hơn trọng lượng chìa khoá.',
        'Lighter water: the keys sink because the displaced water weighs less than the keys.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          waterBox(28, 60, 344, 116) +
          rect(28, 160, 344, 16, '#d6d3d1', null, 0, 0) +
          dot(182, 150, 9, 'none', LINE) +
          path('M191,150 H226 M214,150 V158 M222,150 V158', LINE, 3);
        s += show
          ? '<g class="found">' + txt(200, 222, 'nước nhẹ hơn nó', 'lighter water', AMBER) + '</g>'
          : txt(200, 222, 'chìa khoá ở đáy hồ', 'keys on pond bed', INK);
        return s;
      }
    },
    {
      id: 'log', answer: 0,
      ask: q('Một khúc gỗ trôi nổi trên mặt kênh. Phần nước nó chiếm chỗ nặng thế nào so với khúc gỗ?',
        'A wooden log floats along the canal surface. How heavy is the water it displaces compared with the log?'),
      why: q('Nước nặng bằng nó: khúc gỗ đang nổi nên trọng lượng phần nước bị chiếm chỗ bằng trọng lượng khúc gỗ.',
        'Equal weight: a floating log displaces water weighing the same as the log.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          waterBox(28, 98, 344, 78) +
          rect(136, 86, 128, 26, WOOD_IN, WOOD, 2, 10) +
          oval(260, 99, 6, 12, '#fde68a', WOOD);
        s += show
          ? '<g class="found">' + txt(200, 222, 'nước nặng bằng nó', 'equal water weight', BLUE) + '</g>'
          : txt(200, 222, 'khúc gỗ nổi trên kênh', 'floating log', INK);
        return s;
      }
    }
  ];

  var GAMES = [
    {
      id: 'balance',
      task: 'p8vb-t1',
      name: q('Bồn trái nhẹ hơn hay nặng hơn bồn phải?', 'Left tank lighter or heavier than right?'),
      rule: q('Ca mẫu giả sử: hai bồn giống hệt nhau, mặt nước ở đúng vạch cam. Chỉ đổi bồn trái, bồn phải giữ yên. Con đoán bồn trái nhẹ hơn, nặng bằng hay nặng hơn.',
        'Supposed model: both tanks match with water at the orange mark. Only the left tank changes; the right stays still. Predict lighter, same weight, or heavier.'),
      picks: [q('Nhẹ hơn', 'Lighter'), q('Nặng bằng nhau', 'Same weight'), q('Nặng hơn', 'Heavier')],
      cases: G0_CASES
    },
    {
      id: 'displace',
      task: 'p8vb-t2',
      name: q('Nó đẩy chỗ bao nhiêu nước?', 'How much water does it displace?'),
      rule: q('Xem từng vật nổi, chìm hay ở trên bờ, rồi chọn phần nước nó chiếm chỗ nặng bằng nó, nhẹ hơn nó hay không đẩy chỗ nước nào.',
        'Check whether each object floats, sinks, or stays out of water, then pick equal weight, lighter water, or no water displaced.'),
      picks: [q('Nước nặng bằng nó', 'Water of equal weight'), q('Nước nhẹ hơn nó', 'Lighter water'), q('Không đẩy chỗ nước nào', 'No water displaced')],
      cases: G1_CASES
    }
  ];
  var NEED = 4;

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-boat-wheel-w', '.p8vb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8vb .wk-seg{flex-wrap:wrap}.p8vb .wk-seg button{min-height:46px;min-width:48px}.p8vb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8vb'), redraw = [];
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
        return { pressed: !!s && s.pick === i, label: GAMES[st.game].picks[i] };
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
      var c = now();
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = c.scene(!!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks,
    GAMES: GAMES,
    NEED: NEED,
    draw: DRAW
  };

  KL.registerWidget('p8-boat-wheel/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
