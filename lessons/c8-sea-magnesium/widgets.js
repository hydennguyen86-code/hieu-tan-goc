/* Interactive lab widget for c8-sea-magnesium:
 * Two prediction games (6 cases x 3 choices, need 4 first-try hits each):
 *  - Game 0: Chất rắn trắng ít hơn hay nhiều hơn? [1, 0, 0, 2, 2, 1]
 *  - Game 1: Nó thuộc nhóm nào? [0, 2, 2, 1, 1, 0] */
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
    WATER = '#bae6fd', SKY = '#e0f2fe', SILVER = '#cbd5e1', COPPER = '#c2410c',
    SHELL = '#a8a29e', SHELL_IN = '#d6d3d1', SHELL_ST = '#57534e';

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

  function tank(x, y, w, hh, opts) {
    opts = opts || {};
    var waterH = Math.round(hh * (opts.waterFrac || 0.72));
    var wy = y + hh - waterH;
    var solidH = opts.solidH || 0;
    var s = '';
    if (waterH > 0) {
      s += rect(x + 3, wy, w - 6, waterH - 3, opts.waterColor || WATER, null, 0, 0);
      s += path('M' + (x + 3) + ',' + wy + ' H' + (x + w - 3), SURF, 2);
    }
    if (opts.saltDots) {
      var cols = opts.saltCols || 4, rows = opts.saltRows || 2;
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          var dx = x + 16 + Math.round(((w - 32) / Math.max(1, cols - 1)) * c);
          var dy = wy + 14 + r * 18;
          if (dy < y + hh - solidH - 8) s += dot(dx, dy, 3.2, GREEN);
        }
      }
    }
    if (solidH > 0) {
      s += rect(x + 4, y + hh - solidH - 3, w - 8, solidH, '#ffffff', LINE, 2.2, 4, opts.solidClass ? ' class="' + opts.solidClass + '"' : '');
    }
    var wallCol = opts.wallColor || LINE;
    s += path('M' + x + ',' + y + ' V' + (y + hh) + ' H' + (x + w) + ' V' + y, wallCol, 4.5);
    return s;
  }

  function limeGrains(cx, cy, count) {
    var pts = [[-14, -4], [-4, -8], [6, -3], [15, -7], [-9, 4], [2, 6], [12, 5], [-1, -1]];
    var n = Math.min(count || 6, pts.length), s = '';
    for (var i = 0; i < n; i++) {
      s += dot(cx + pts[i][0], cy + pts[i][1], 4.2, '#ffffff', SLATE);
    }
    return s;
  }

  function oysterShell(cx, cy, sc) {
    sc = sc || 1;
    function px(dx) { return Math.round(cx + dx * sc); }
    function py(dy) { return Math.round(cy + dy * sc); }
    return path('M' + px(0) + ',' + py(18) + ' L' + px(-32) + ',' + py(-4) +
      ' Q' + px(-16) + ',' + py(-22) + ' ' + px(0) + ',' + py(-20) +
      ' Q' + px(16) + ',' + py(-22) + ' ' + px(32) + ',' + py(-4) + ' Z', SHELL_ST, 2, SHELL_IN) +
      path('M' + px(0) + ',' + py(16) + ' L' + px(-16) + ',' + py(-14), SHELL, 1.5) +
      path('M' + px(0) + ',' + py(16) + ' L' + px(0) + ',' + py(-18), SHELL, 1.5) +
      path('M' + px(0) + ',' + py(16) + ' L' + px(16) + ',' + py(-14), SHELL, 1.5);
  }

  function mgBar(cx, cy, w, hh) {
    w = w || 84; hh = hh || 36;
    var x = Math.round(cx - w / 2), y = Math.round(cy - hh / 2);
    return path('M' + (x + 10) + ',' + y + ' H' + (x + w - 10) + ' L' + (x + w) + ',' + (y + hh) + ' H' + x + ' Z', LINE, 2.2, SILVER) +
      path('M' + (x + 14) + ',' + (y + 8) + ' H' + (x + w - 14), '#f8fafc', 3);
  }

  function copperWire(cx, cy) {
    return path('M' + (cx - 56) + ',' + (cy + 10) + ' Q' + (cx - 28) + ',' + (cy - 22) + ' ' + cx + ',' + (cy + 4) +
      ' Q' + (cx + 28) + ',' + (cy + 28) + ' ' + (cx + 56) + ',' + (cy - 8), COPPER, 6.5) +
      path('M' + (cx - 56) + ',' + (cy + 10) + ' Q' + (cx - 28) + ',' + (cy - 22) + ' ' + cx + ',' + (cy + 4) +
      ' Q' + (cx + 28) + ',' + (cy + 28) + ' ' + (cx + 56) + ',' + (cy - 8), '#fb923c', 2);
  }

  function saltJar(cx, cy) {
    return rect(cx - 26, cy - 32, 52, 12, SLATE, LINE, 2, 3) +
      rect(cx - 32, cy - 20, 64, 58, '#f8fafc', LINE, 2, 8) +
      rect(cx - 28, cy + 6, 56, 28, '#ffffff', '#cbd5e1', 1.5, 4) +
      dot(cx - 12, cy + 16, 2.5, SLATE) + dot(cx + 4, cy + 22, 2.5, SLATE) + dot(cx + 14, cy + 14, 2.5, SLATE);
  }

  function paintBrush(x, y) {
    return rect(x, y, 22, 12, AMBER, LINE, 1.8, 2) +
      rect(x + 22, y + 3, 22, 6, '#94a3b8', LINE, 1.6, 2);
  }

  var DRAW = {
    path: path, rect: rect, dot: dot, oval: oval,
    tank: tank, limeGrains: limeGrains, oysterShell: oysterShell,
    mgBar: mgBar, copperWire: copperWire, saltJar: saltJar
  };

  /* ---------- Game 0: Chất rắn trắng ít hơn hay nhiều hơn? [1, 0, 0, 2, 2, 1] ---------- */
  var G0_CASES = [
    {
      id: 'paint', answer: 1,
      ask: q('Sơn lại mặt ngoài thành bể sang màu mới, nước biển và lượng vôi vẫn giữ y mẫu. Chất rắn trắng thu được thế nào?',
        'Repaint the outside of the tank wall while keeping the same seawater and lime. How much white solid forms?'),
      why: q('Gần như vẫn thế: lượng muối magnesium và lượng vôi gặp nhau trong bể không đổi.',
        'Almost the same: the amount of magnesium salt and lime meeting inside the tank did not change.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          tank(110, 46, 148, 116, { waterFrac: 0.72, saltDots: true, solidH: show ? 22 : 0, solidClass: show ? 'found' : '', wallColor: AMBER }) +
          limeGrains(184, 32, 6) +
          paintBrush(276, 96);
        s += show
          ? txt(200, 222, 'vẫn từng đó chất rắn', 'same white solid', BLUE)
          : txt(200, 222, 'đổi màu sơn ngoài bể', 'new paint outside', SLATE);
        return s;
      }
    },
    {
      id: 'half-lime', answer: 0,
      ask: q('Giữ nguyên một bể nước biển như mẫu, nhưng chỉ cho một nửa lượng vôi. Chất rắn trắng thu được thế nào?',
        'Keep one full tank of seawater like the model, but add only half the lime. How much white solid forms?'),
      why: q('Ít hơn: thiếu vôi nên nhiều muối magnesium vẫn nằm tan trong nước, chưa thành chất rắn.',
        'Less: with too little lime, much magnesium salt stays dissolved instead of turning into solid.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          tank(126, 50, 148, 112, { waterFrac: 0.72, saltDots: true, solidH: show ? 11 : 0, solidClass: show ? 'found' : '' }) +
          limeGrains(200, 32, 3);
        s += show
          ? txt(200, 222, 'thiếu vôi → ít hơn', 'less lime → less', RED)
          : txt(200, 222, 'bớt một nửa lượng vôi', 'only half the lime', SLATE);
        return s;
      }
    },
    {
      id: 'half-sea', answer: 0,
      ask: q('Chỉ bơm nửa bể nước biển, lượng vôi vẫn đủ cho cả bể mẫu. Chất rắn trắng thu được thế nào?',
        'Pump only half a tank of seawater while adding the full model lime. How much white solid forms?'),
      why: q('Ít hơn: nửa bể nước chỉ có nửa lượng muối magnesium để gặp vôi tạo chất rắn.',
        'Less: half a tank of seawater holds only half as much magnesium salt to react with lime.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          tank(126, 50, 148, 112, { waterFrac: 0.38, saltDots: true, saltRows: 1, solidH: show ? 11 : 0, solidClass: show ? 'found' : '' }) +
          limeGrains(200, 32, 6);
        s += show
          ? txt(200, 222, 'ít muối → ít hơn', 'less salt → less', RED)
          : txt(200, 222, 'chỉ bơm nửa bể nước', 'half tank seawater', SLATE);
        return s;
      }
    },
    {
      id: 'two-tanks', answer: 2,
      ask: q('Làm thêm một bể y hệt bể mẫu (đủ nước biển và vôi) rồi gộp chất rắn của hai bể lại. Lượng thu được thế nào?',
        'Run a second identical tank of seawater and lime, then combine both solids. How much white solid do you get?'),
      why: q('Nhiều hơn: có gấp đôi lượng muối magnesium gặp được vôi nên chất rắn gộp lại tăng gấp đôi.',
        'More: twice as much magnesium salt meets lime across two tanks, doubling the combined solid.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          tank(44, 52, 132, 108, { waterFrac: 0.72, saltDots: true, saltCols: 3, solidH: show ? 22 : 0, solidClass: show ? 'found' : '' }) +
          limeGrains(110, 34, 5) +
          tank(224, 52, 132, 108, { waterFrac: 0.72, saltDots: true, saltCols: 3, solidH: show ? 22 : 0 }) +
          limeGrains(290, 34, 5) +
          txt(200, 114, '+', '+', BLUE, 28);
        s += show
          ? txt(200, 222, 'gộp hai bể → nhiều hơn', 'two tanks → more', GREEN)
          : txt(200, 222, 'hai bể y hệt, gộp lại', 'two equal tanks', SLATE);
        return s;
      }
    },
    {
      id: 'double-both', answer: 2,
      ask: q('Bơm gấp đôi lượng nước biển vào bể lớn và cho gấp đôi lượng vôi so với bể mẫu. Chất rắn trắng thế nào?',
        'Pump twice the seawater into a large tank and add twice the lime. How much white solid forms?'),
      why: q('Nhiều hơn: cả muối magnesium lẫn vôi đều gấp đôi nên sinh ra lượng chất rắn nhiều hơn hẳn.',
        'More: both magnesium salt and lime are doubled, so far more white solid forms.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          tank(84, 50, 232, 112, { waterFrac: 0.76, saltDots: true, saltCols: 6, solidH: show ? 30 : 0, solidClass: show ? 'found' : '' }) +
          limeGrains(166, 32, 6) + limeGrains(234, 32, 6);
        s += show
          ? txt(200, 222, 'gấp đôi → nhiều hơn', 'doubled → more', GREEN)
          : txt(200, 222, 'gấp đôi nước và vôi', 'double water & lime', SLATE);
        return s;
      }
    },
    {
      id: 'rename', answer: 1,
      ask: q('Đổi biển tên gắn trên thành bể từ “Bể 1” sang “Bể A”, nước biển và vôi vẫn giữ nguyên. Chất rắn trắng thế nào?',
        'Swap the sign on the tank from “Tank 1” to “Tank A” while keeping seawater and lime unchanged. What happens?'),
      why: q('Gần như vẫn thế: đổi tên biển không làm đổi lượng muối magnesium hay lượng vôi trong bể.',
        'Almost the same: changing the sign does not change the magnesium salt or lime inside.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          tank(90, 48, 148, 114, { waterFrac: 0.72, saltDots: true, solidH: show ? 22 : 0, solidClass: show ? 'found' : '' }) +
          limeGrains(164, 32, 6) +
          rect(258, 74, 108, 48, '#ffffff', BLUE, 2, 6) +
          txt(312, 106, '1 → A', '1 → A', BLUE, 22);
        s += show
          ? txt(200, 222, 'vẫn từng đó chất rắn', 'same white solid', BLUE)
          : txt(200, 222, 'chỉ đổi biển tên bể', 'only changed sign', SLATE);
        return s;
      }
    }
  ];

  /* ---------- Game 1: Nó thuộc nhóm nào? [0, 2, 2, 1, 1, 0] ---------- */
  var G1_CASES = [
    {
      id: 'mgcl2', answer: 0,
      ask: q('Chất MgCl₂ tan đều trong nước biển thuộc nhóm chất nào?',
        'Which group does MgCl₂ dissolved in seawater belong to?'),
      why: q('Muối: MgCl₂ gồm kim loại magnesium đi với gốc acid chloride.',
        'Salt: MgCl₂ pairs the metal magnesium with the chloride acid radical.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          tank(122, 42, 156, 120, { waterFrac: 0.74, saltDots: true, saltCols: 4 });
        s += show
          ? '<g class="found">' + txt(200, 222, 'Muối', 'Salt', BLUE) + '</g>'
          : txt(200, 222, 'MgCl₂ trong nước', 'MgCl₂ in water', INK);
        return s;
      }
    },
    {
      id: 'mg-bar', answer: 2,
      ask: q('Thỏi magnesium sáng bạc, rất nhẹ dùng đúc khung máy chụp hình thuộc nhóm nào?',
        'Which group does a shiny silver magnesium bar used for camera frames belong to?'),
      why: q('Kim loại: đây là đơn chất magnesium sau khi tách khỏi muối.',
        'Metal: this is pure elemental magnesium after extraction from salt.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          mgBar(200, 102, 126, 48);
        s += show
          ? '<g class="found">' + txt(200, 222, 'Kim loại', 'Metal', LINE) + '</g>'
          : txt(200, 222, 'thỏi Mg sáng bạc', 'silver Mg bar', INK);
        return s;
      }
    },
    {
      id: 'copper', answer: 2,
      ask: q('Sợi dây đồng màu đỏ nâu dẫn điện trong lõi dây thuộc nhóm nào?',
        'Which group does a reddish-brown copper wire belong to?'),
      why: q('Kim loại: đồng (Cu) là đơn chất kim loại có ánh kim và dẫn điện.',
        'Metal: copper (Cu) is an elemental metal with lustre that conducts electricity.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          copperWire(200, 102);
        s += show
          ? '<g class="found">' + txt(200, 222, 'Kim loại', 'Metal', LINE) + '</g>'
          : txt(200, 222, 'sợi dây đồng (Cu)', 'copper wire (Cu)', INK);
        return s;
      }
    },
    {
      id: 'caoh2', answer: 1,
      ask: q('Chất Ca(OH)₂ tan trong nước vôi thuộc nhóm chất nào?',
        'Which group does Ca(OH)₂ dissolved in limewater belong to?'),
      why: q('Base: Ca(OH)₂ là calcium hydroxide, gồm kim loại Ca đi với nhóm OH.',
        'Base: Ca(OH)₂ is calcium hydroxide, with metal Ca joined to OH groups.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          tank(122, 42, 156, 120, { waterFrac: 0.72, waterColor: SKY }) +
          limeGrains(200, 112, 5);
        s += show
          ? '<g class="found">' + txt(200, 222, 'Nhóm base', 'Base', AMBER) + '</g>'
          : txt(200, 222, 'Ca(OH)₂ nước vôi', 'Ca(OH)₂ limewater', INK);
        return s;
      }
    },
    {
      id: 'mgoh2', answer: 1,
      ask: q('Lớp chất rắn trắng Mg(OH)₂ lắng dưới đáy bể thuộc nhóm chất nào?',
        'Which group does the white solid Mg(OH)₂ settling on the tank floor belong to?'),
      why: q('Base: Mg(OH)₂ là base không tan, gồm kim loại Mg đi với nhóm OH.',
        'Base: Mg(OH)₂ is an insoluble base with metal Mg joined to OH groups.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          tank(122, 42, 156, 120, { waterFrac: 0.72, solidH: 26 });
        s += show
          ? '<g class="found">' + txt(200, 222, 'Nhóm base', 'Base', AMBER) + '</g>'
          : txt(200, 222, 'chất rắn Mg(OH)₂', 'solid Mg(OH)₂', INK);
        return s;
      }
    },
    {
      id: 'nacl', answer: 0,
      ask: q('Hạt NaCl trắng trong hũ gia vị quen thuộc ở bếp thuộc nhóm chất nào?',
        'Which group do white NaCl grains in a kitchen jar belong to?'),
      why: q('Muối: NaCl gồm kim loại sodium đi với gốc acid chloride.',
        'Salt: NaCl pairs the metal sodium with the chloride acid radical.'),
      scene: function (show) {
        var s = rect(0, 0, 400, 256, '#f1f5f9', null, 0, 16) +
          rect(16, 16, 368, 170, '#ffffff', '#cbd5e1', 1.8, 12) +
          saltJar(200, 102);
        s += show
          ? '<g class="found">' + txt(200, 222, 'Muối', 'Salt', BLUE) + '</g>'
          : txt(200, 222, 'NaCl trong hũ bếp', 'NaCl in jar', INK);
        return s;
      }
    }
  ];

  var GAMES = [
    {
      id: 'amount',
      task: 'c8dv-t1',
      name: q('Chất rắn trắng ít hơn hay nhiều hơn?', 'Less or more white solid?'),
      rule: q('Mọi ca đều giả sử so với một bể nước biển có lượng vôi vừa đủ. Con đoán lượng chất rắn trắng ít hơn, gần như vẫn thế hay nhiều hơn.',
        'All cases are supposed models compared with one tank of seawater and enough lime. Predict less, almost the same, or more white solid.'),
      picks: [q('Ít hơn', 'Less'), q('Gần như vẫn thế', 'Almost the same'), q('Nhiều hơn', 'More')],
      cases: G0_CASES
    },
    {
      id: 'group',
      task: 'c8dv-t2',
      name: q('Nó thuộc nhóm nào?', 'Which group is it in?'),
      rule: q('Xem từng chất gặp trong bài và chọn đúng nhóm: Muối, Base hay Kim loại.',
        'Look at each substance and pick its group: Salt, Base, or Metal.'),
      picks: [q('Muối', 'Salt'), q('Base', 'Base'), q('Kim loại', 'Metal')],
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
    KL.ui.addStyle('c8-sea-magnesium-w', '.c8dv .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8dv .wk-seg{flex-wrap:wrap}.c8dv .wk-seg button{min-height:46px;min-width:48px}.c8dv .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8dv'), redraw = [];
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

  KL.registerWidget('c8-sea-magnesium/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
