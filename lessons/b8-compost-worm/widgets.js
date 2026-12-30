/* Widget for b8-compost-worm: (1) whether compost worms clear scraps slower, at the same rate, or faster than a
 * baseline bin (dark, gently damp, airy, 26 °C, medium-chopped vegetable peels) when one condition changes in a
 * supposed model; (2) reading observations of a compost worm bin (crumbly dark castings, dry dust with curled worms,
 * worms diving under when lid opens, thick scrap layer warming the bin wall, ants marching to sweet rice in a dry bin,
 * greener potted greens with worm castings). Every guess comes before its result; only the first guess of each case
 * counts. Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|g|kg|ml|L|cm|mm|m|con|ngày|hôm|thùng|hộp|túi|lọ|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|g|kg|ml|L|cm|mm|m|worms?|days?|bins?|boxes?|bags?|jars?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SOIL = '#78350f', SOIL_DARK = '#451a03', SOIL_DRY = '#d6d3d1',
    BIN_BG = '#334155', BIN_LIGHT = '#cbd5e1',
    WORM = '#b91c1c', WORM_BAND = '#fca5a5',
    WATER = '#38bdf8', SURF = '#0284c7',
    BLUE = '#1d4ed8', GREEN = '#15803d', LEAF = '#22c55e',
    RED = '#dc2626', AMBER = '#d97706', ORANGE = '#ea580c',
    YELLOW = '#facc15', TEAL = '#0d9488', PURPLE = '#7c3aed',
    HOT_SKY = '#fef3c7', SHADE_BG = '#e2e8f0';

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

  /** Blue water droplet with tip at (cx, topY), scale s. */
  function waterDrop(cx, topY, s) {
    var k = s || 1;
    return '<path d="M' + r1(cx) + ',' + r1(topY) +
      ' Q' + r1(cx + 6 * k) + ',' + r1(topY + 8 * k) + ' ' + r1(cx) + ',' + r1(topY + 13 * k) +
      ' Q' + r1(cx - 6 * k) + ',' + r1(topY + 8 * k) + ' ' + r1(cx) + ',' + r1(topY) + ' Z"' +
      ' fill="' + WATER + '" stroke="' + SURF + '" stroke-width="' + r1(1.3 * k) + '"/>';
  }

  /** Daytime sun with 8 rays at (cx, cy), radius r. */
  function sunIcon(cx, cy, r) {
    var rad = r || 10, d = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      d += ' M' + r1(cx + (rad + 3) * Math.cos(a)) + ',' + r1(cy + (rad + 3) * Math.sin(a)) +
        ' L' + r1(cx + (rad + 7) * Math.cos(a)) + ',' + r1(cy + (rad + 7) * Math.sin(a));
    }
    return dot(cx, cy, rad, '#fde047', AMBER) + path(d, AMBER, 2, ' stroke-linecap="round"');
  }

  /** Thermometer at (cx, topY), total height h, fill level 0..1. */
  function thermometer(cx, topY, h, level, fill, cls) {
    var barH = h - 14, fillH = Math.max(4, Math.round(barH * level));
    var extra = cls ? ' class="' + cls + '" data-level="' + r1(level) + '"' : '';
    return rect(cx - 4, topY, 8, barH, '#ffffff', LINE, 1.5, 4, extra) +
      rect(cx - 2.5, topY + barH - fillH, 5, fillH + 4, fill || RED, null, 0, 2) +
      dot(cx, topY + barH + 5, 7, fill || RED, LINE);
  }

  /** Reddish-brown compost worm centred at (cx, cy), scale s. opts: { flip, curled } */
  function worm(cx, cy, s, opts) {
    var k = s || 1, o = opts || {}, dir = o.flip ? -1 : 1;
    if (o.curled) {
      return '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(7.5 * k) +
        '" fill="none" stroke="' + WORM + '" stroke-width="' + r1(3.8 * k) + '"/>' +
        dot(cx + 5 * k, cy - 4 * k, 2.2 * k, WORM_BAND);
    }
    var d = 'M' + r1(cx - 14 * dir * k) + ',' + r1(cy + 2 * k) +
      ' Q' + r1(cx - 7 * dir * k) + ',' + r1(cy - 6 * k) + ' ' + r1(cx) + ',' + r1(cy) +
      ' Q' + r1(cx + 7 * dir * k) + ',' + r1(cy + 6 * k) + ' ' + r1(cx + 14 * dir * k) + ',' + r1(cy - 1 * k);
    return path(d, WORM, r1(4.4 * k), ' stroke-linecap="round"') +
      dot(cx + 4 * dir * k, cy + 1.5 * k, 2.3 * k, WORM_BAND);
  }

  /** Compost worm bin at (x, y) with width w, height h.
   *  opts: { lidOpen, lidColor, binColor, soilFrac, soilColor, waterFrac, vents, darkInside, cls, waterCls } */
  function wormBin(x, y, w, h, opts) {
    var o = opts || {};
    var lidH = 10, bodyY = y + lidH, bodyH = h - lidH;
    var soilFrac = o.soilFrac != null ? o.soilFrac : 0.62;
    var waterFrac = o.waterFrac || 0;
    var soilH = Math.round(bodyH * soilFrac);
    var waterH = Math.round(bodyH * waterFrac);
    var fill = o.darkInside ? '#1e293b' : (o.binColor || '#e2e8f0');
    var cls = o.cls ? ' class="' + o.cls + '"' : '';
    var out = rect(x, bodyY, w, bodyH, fill, LINE, 2.2, 6, cls);
    if (soilH > 0) {
      out += rect(x + 2, bodyY + bodyH - soilH, w - 4, soilH - 2, o.soilColor || SOIL, null, 0, 4);
    }
    if (waterH > 0) {
      var wExtra = o.waterCls ? ' class="' + o.waterCls + '" data-h="' + waterH + '"' : '';
      out += rect(x + 2, bodyY + bodyH - waterH, w - 4, waterH - 2, WATER, SURF, 1.5, 4, wExtra);
    }
    /* Vent holes along upper side of bin */
    if (o.vents !== false) {
      out += dot(x + w * 0.25, bodyY + 10, 2.5, '#ffffff', LINE) +
        dot(x + w * 0.5, bodyY + 10, 2.5, '#ffffff', LINE) +
        dot(x + w * 0.75, bodyY + 10, 2.5, '#ffffff', LINE);
    }
    /* Lid */
    if (o.lidOpen) {
      out += '<polygon points="' + r1(x - 4) + ',' + r1(bodyY) + ' ' + r1(x + w * 0.72) + ',' + r1(y - 12) +
        ' ' + r1(x + w * 0.78) + ',' + r1(y - 5) + ' ' + r1(x + 2) + ',' + r1(bodyY + 4) +
        '" fill="' + (o.lidColor || BIN_BG) + '" stroke="' + LINE + '" stroke-width="1.8"/>';
    } else {
      out += rect(x - 4, y, w + 8, lidH, o.lidColor || BIN_BG, LINE, 2, 4);
    }
    return out;
  }

  /** Vegetable peels or whole carrot at (cx, cy). opts: { fine, soft, wholeCarrot, cls } */
  function peelScrap(cx, cy, s, opts) {
    var k = s || 1, o = opts || {};
    if (o.wholeCarrot) {
      var wCls = o.cls ? ' class="' + o.cls + '" data-size="36"' : '';
      return '<polygon points="' + r1(cx - 18 * k) + ',' + r1(cy - 6 * k) + ' ' + r1(cx + 18 * k) + ',' + r1(cy) +
        ' ' + r1(cx - 18 * k) + ',' + r1(cy + 6 * k) + '" fill="' + ORANGE + '" stroke="' + LINE + '" stroke-width="1.6"' + wCls + '/>' +
        path('M' + r1(cx - 18 * k) + ',' + r1(cy) + ' L' + r1(cx - 26 * k) + ',' + r1(cy - 7 * k) +
          ' M' + r1(cx - 18 * k) + ',' + r1(cy) + ' L' + r1(cx - 26 * k) + ',' + r1(cy + 6 * k),
          GREEN, r1(2.2 * k), ' stroke-linecap="round"');
    }
    var gCol = o.soft ? '#65a30d' : LEAF;
    var yCol = o.soft ? '#a16207' : YELLOW;
    if (o.fine) {
      var fCls = o.cls ? ' class="' + o.cls + '" data-size="6"' : '';
      return rect(cx - 12 * k, cy - 4 * k, 6 * k, 4 * k, gCol, LINE, 1, 1, fCls) +
        rect(cx - 2 * k, cy - 5 * k, 6 * k, 4 * k, yCol, LINE, 1, 1) +
        rect(cx + 7 * k, cy - 3 * k, 6 * k, 4 * k, gCol, LINE, 1, 1) +
        rect(cx - 7 * k, cy + 3 * k, 6 * k, 4 * k, yCol, LINE, 1, 1) +
        rect(cx + 3 * k, cy + 3 * k, 6 * k, 4 * k, gCol, LINE, 1, 1);
    }
    var mCls = o.cls ? ' class="' + o.cls + '" data-size="14"' : '';
    return rect(cx - 14 * k, cy - 5 * k, 14 * k, 6 * k, gCol, LINE, 1.3, 2, mCls) +
      rect(cx + 2 * k, cy - 3 * k, 13 * k, 6 * k, yCol, LINE, 1.3, 2) +
      rect(cx - 6 * k, cy + 4 * k, 14 * k, 5 * k, gCol, LINE, 1.3, 2);
  }

  /** Cluster of tiny bacteria dots and fungal hyphae/cap centred at (cx, cy). */
  function microbeCluster(cx, cy, s) {
    var k = s || 1;
    return dot(cx - 9 * k, cy - 5 * k, 3.2 * k, TEAL, LINE) +
      dot(cx - 2 * k, cy + 6 * k, 3 * k, TEAL, LINE) +
      dot(cx + 8 * k, cy + 4 * k, 2.8 * k, PURPLE, LINE) +
      path('M' + r1(cx + 3 * k) + ',' + r1(cy - 1 * k) + ' V' + r1(cy - 8 * k), LINE, r1(1.8 * k)) +
      '<path d="M' + r1(cx - 3 * k) + ',' + r1(cy - 7 * k) + ' Q' + r1(cx + 3 * k) + ',' + r1(cy - 15 * k) +
      ' ' + r1(cx + 9 * k) + ',' + r1(cy - 7 * k) + ' Z" fill="' + PURPLE + '" stroke="' + LINE + '" stroke-width="1.2"/>';
  }

  /** Green plant sprout in pot, base of pot at (cx, baseY). opts: { tall } */
  function sprout(cx, baseY, s, opts) {
    var k = s || 1, tall = opts && opts.tall;
    var stemH = (tall ? 30 : 18) * k;
    var potH = 16 * k, potY = baseY - potH;
    var out = '<polygon points="' + r1(cx - 12 * k) + ',' + r1(potY) + ' ' + r1(cx + 12 * k) + ',' + r1(potY) +
      ' ' + r1(cx + 9 * k) + ',' + r1(baseY) + ' ' + r1(cx - 9 * k) + ',' + r1(baseY) +
      '" fill="#c2410c" stroke="' + LINE + '" stroke-width="1.5"/>' +
      path('M' + r1(cx) + ',' + r1(potY) + ' V' + r1(potY - stemH), GREEN, r1(2.6 * k), ' stroke-linecap="round"') +
      '<ellipse cx="' + r1(cx - 8 * k) + '" cy="' + r1(potY - stemH + 4 * k) + '" rx="' + r1((tall ? 9 : 6) * k) + '" ry="' + r1((tall ? 5 : 3.5) * k) +
      '" fill="' + LEAF + '" stroke="' + GREEN + '" stroke-width="1.3"/>' +
      '<ellipse cx="' + r1(cx + 8 * k) + '" cy="' + r1(potY - stemH + 2 * k) + '" rx="' + r1((tall ? 9 : 6) * k) + '" ry="' + r1((tall ? 5 : 3.5) * k) +
      '" fill="' + LEAF + '" stroke="' + GREEN + '" stroke-width="1.3"/>';
    if (tall) {
      out += '<ellipse cx="' + r1(cx) + '" cy="' + r1(potY - stemH - 4 * k) + '" rx="' + r1(6 * k) + '" ry="' + r1(7 * k) +
        '" fill="' + LEAF + '" stroke="' + GREEN + '" stroke-width="1.3"/>';
    }
    return out;
  }

  /** Small 3-segment ant centred at (cx, cy). */
  function antIcon(cx, cy, s) {
    var k = s || 1;
    return dot(cx - 6 * k, cy, 3.2 * k, INK) + dot(cx, cy, 2.5 * k, INK) + dot(cx + 5.5 * k, cy - 0.5 * k, 2.8 * k, INK) +
      path('M' + r1(cx - 2 * k) + ',' + r1(cy - 2 * k) + ' L' + r1(cx - 5 * k) + ',' + r1(cy - 6 * k) +
        ' M' + r1(cx + 1 * k) + ',' + r1(cy - 2 * k) + ' L' + r1(cx + 3 * k) + ',' + r1(cy - 6 * k) +
        ' M' + r1(cx - 2 * k) + ',' + r1(cy + 2 * k) + ' L' + r1(cx - 5 * k) + ',' + r1(cy + 6 * k) +
        ' M' + r1(cx + 1 * k) + ',' + r1(cy + 2 * k) + ' L' + r1(cx + 3 * k) + ',' + r1(cy + 6 * k),
        INK, r1(1.2 * k));
  }

  /** Wavy smell or heat lines rising from (x, y). */
  function stinkLines(x, y, color) {
    var c = color || AMBER;
    return path('M' + r1(x - 10) + ',' + r1(y) + ' Q' + r1(x - 14) + ',' + r1(y - 8) + ' ' + r1(x - 10) + ',' + r1(y - 16) +
      ' M' + r1(x) + ',' + r1(y + 2) + ' Q' + r1(x - 4) + ',' + r1(y - 6) + ' ' + r1(x) + ',' + r1(y - 14) +
      ' M' + r1(x + 10) + ',' + r1(y) + ' Q' + r1(x + 6) + ',' + r1(y - 8) + ' ' + r1(x + 10) + ',' + r1(y - 16),
      c, 2.2, ' stroke-linecap="round"');
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Do worms clear scraps faster or slower? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var SPEED_OPTS = [q('Chậm hơn', 'Slower'), q('Vẫn thế', 'Stays the same'), q('Nhanh hơn', 'Faster')];
  function sCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'speed', kind: kind, tag: tag, keys: [0, 1, 2], opts: SPEED_OPTS, answer: answer, ask: ask, why: why };
  }
  var SPEED = [
    sCase('s1', 'dryBin', q('quên tưới, thùng khô', 'no water, bone dry'), 0,
      q('Mô hình giả sử giống thùng chuẩn, chỉ quên tưới nhiều ngày nên lớp đất và rác trong thùng khô cong. Trùn ăn rác đổi ra sao?',
        'A supposed bin matches the baseline except nobody waters it for days so bedding dries out. How does scrap clearing change?'),
      q('Đất khô cong làm lớp da trùn mất độ ẩm cần thiết, trùn yếu và thu mình lại nên ăn rác chậm hơn.',
        'Bone-dry bedding takes away the skin moisture worms need, so they curl up and clear scraps slower.')),
    sCase('s2', 'fineCut', q('cắt vỏ rau nhỏ hơn hẳn', 'chop peels much finer'), 2,
      q('Mô hình giả sử giống thùng chuẩn, chỉ cắt nhỏ lượng vỏ rau củ thành mảnh vụn hơn hẳn rồi mới rải vào thùng. Trùn ăn rác đổi ra sao?',
        'A supposed bin matches the baseline except the same vegetable peels are chopped much finer before going in. How does scrap clearing change?'),
      q('Vỏ rau thái nhỏ có nhiều mặt tiếp xúc hơn, mềm nhanh hơn trong thùng nên lượng rác giảm nhanh hơn.',
        'Finer vegetable bits have more exposed surface and soften sooner, so scraps disappear faster.')),
    sCase('s3', 'moreWorms', q('thêm nhóm trùn khoẻ', 'add healthy worms'), 2,
      q('Mô hình giả sử giống thùng chuẩn, chỉ thả thêm một nhóm trùn quế khoẻ mạnh trong khi thùng vẫn còn rộng rãi. Trùn ăn rác đổi ra sao?',
        'A supposed bin matches the baseline except another batch of healthy compost worms joins while room stays ample. How does scrap clearing change?'),
      q('Thùng vẫn đủ rộng và thoáng nên có thêm trùn khoẻ cùng làm việc sẽ giúp lượng rác giảm nhanh hơn.',
        'With plenty of room and air, extra healthy worms working together clear scraps faster.')),
    sCase('s4', 'bluePaint', q('sơn thùng màu xanh', 'paint bin blue'), 1,
      q('Mô hình giả sử giống thùng chuẩn, chỉ sơn vỏ ngoài thùng sang màu xanh lam, bên trong vẫn tối và vẫn đặt ở chỗ râm. Trùn ăn rác đổi ra sao?',
        'A supposed bin matches the baseline except the outside is painted blue while staying dark inside and shaded. How does scrap clearing change?'),
      q('Thùng vẫn tối bên trong và vẫn đặt chỗ râm mát, nên màu sơn bên ngoài không làm đổi tốc độ ăn rác.',
        'The inside stays dark and shaded, so changing outside paint colour leaves the feeding rate unchanged.')),
    sCase('s5', 'newLabel', q('đổi nhãn dán ngoài thùng', 'swap outside label'), 1,
      q('Mô hình giả sử giống thùng chuẩn, chỉ thay tờ nhãn ghi tên dán bên ngoài vỏ thùng sang mẫu mới. Trùn ăn rác đổi ra sao?',
        'A supposed bin matches the baseline except the name sticker on the outside of the bin is replaced. How does scrap clearing change?'),
      q('Đổi tờ nhãn dán ngoài vỏ thùng không đổi độ ẩm, nhiệt độ hay thức ăn bên trong nên tốc độ vẫn thế.',
        'Swapping an outside sticker alters neither moisture, warmth, nor food inside, so speed stays the same.')),
    sCase('s6', 'halfFlood', q('nước ngập nửa thùng', 'water half-fills bin'), 0,
      q('Mô hình giả sử giống thùng chuẩn, chỉ bị đổ nước ngập quá nửa thùng mà không có lối thoát. Trùn ăn rác đổi ra sao?',
        'A supposed bin matches the baseline except water floods half the bin with no drainage. How does scrap clearing change?'),
      q('Nước đọng nhiều làm lớp rác ướt sũng và bí bách, trùn yếu đi và rời khỏi phần ướt nên xử lí chậm hơn.',
        'Standing water makes bedding soggy and stuffy, weakening worms and pushing them out, so processing slows.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['badSoil', q('đất đã bị hỏng', 'soil went bad')],
      ['rawPeel', q('rác chưa kịp mục', 'scraps unrotted')],
      ['castings', q('trùn ăn rác tốt', 'worms eat well')]
    ], 2,
      q('Trong thùng xuất hiện nhiều viên phân nhỏ, tơi và sẫm màu trên mặt lớp ủ. Dấu này nói gì?',
        'Many tiny, crumbly, dark castings appear across the top of the bedding. What does this clue show?'),
      q('Nhiều viên phân nhỏ, tơi và sẫm màu cho thấy trùn đang ăn rác tốt và tạo phân đều (Ý C).',
        'Lots of tiny crumbly dark castings show worms are feeding well and making compost steadily (Choice C).')),
    cCase('u2', [
      ['tooDry', q('thùng quá khô', 'bin is too dry')],
      ['sleep', q('trùn ngủ đông', 'worms hibernate')],
      ['fineDamp', q('ẩm vừa đủ tốt', 'moisture is fine')]
    ], 0,
      q('Bóp một nắm trong thùng thấy bụi khô tơi, còn trùn cuộn tròn nằm im dưới đáy. Dấu này nói gì?',
        'Squeezing a handful raises dry dust, and worms lie curled in balls at the bottom. What does this clue show?'),
      q('Bụi khô và trùn cuộn tròn là dấu hiệu thùng đang quá khô, cần phun ẩm nhẹ lại (Ý A).',
        'Dry dust and curled worms warn that the bin is too dry and needs gentle misting (Choice A).')),
    cCase('u3', [
      ['hideLight', q('trùn tránh sáng', 'worms avoid light')],
      ['seekWater', q('trùn đi tìm nước', 'worms seek water')],
      ['fearAir', q('trùn sợ gió mát', 'worms fear breeze')]
    ], 0,
      q('Vừa nhấc nắp thùng ra chỗ sáng, những con trùn ở lớp mặt lập tức chui sâu xuống dưới. Dấu này nói gì?',
        'As soon as the lid lifts in bright light, surface worms dive straight down into bedding. What does this clue show?'),
      q('Trùn quế sợ ánh sáng nên hễ mở nắp gặp sáng là chúng vội chui ngay xuống chỗ tối (Ý A).',
        'Compost worms avoid light, so lifting the lid sends them diving quickly back into the dark (Choice A).')),
    cCase('u4', [
      ['wormHeat', q('trùn tự toả nhiệt', 'worms make heat')],
      ['ferment', q('rác dày lên men', 'thick pile heats')],
      ['lateSun', q('nắng chiều chiếu', 'late sun warms it')]
    ], 1,
      q('Rác tươi mới đổ dày một lớp lớn; sờ bên ngoài thành thùng thấy ấm nóng lên rõ. Dấu này nói gì?',
        'A thick fresh layer of scraps was just dumped in, and the bin wall feels noticeably warm. What does this clue show?'),
      q('Bỏ rác tươi quá dày khiến trùn ăn không kịp, đống rác lên men và toả nhiệt làm nóng thùng (Ý B).',
        'Dumping too many fresh scraps lets them ferment and release heat before worms can clear them (Choice B).')),
    cCase('u5', [
      ['antHunt', q('kiến tới ăn trùn', 'ants hunt worms')],
      ['sweetAnt', q('đồ ngọt gọi kiến', 'sweet lures ants')],
      ['antHelp', q('kiến giúp ủ phân', 'ants make compost')]
    ], 1,
      q('Kiến kéo thành hàng dài bò quanh một thùng khá khô có lẫn cơm ngọt trên mặt. Dấu này nói gì?',
        'Ants march in a long line around a rather dry bin with sweet rice left on top. What does this clue show?'),
      q('Thức ăn ngọt để lộ trong thùng khô đã gọi đàn kiến tới kiếm ăn (Ý B).',
        'Exposed sweet food in a dry bin attracts ants to march in looking for a meal (Choice B).')),
    cCase('u6', [
      ['noSun', q('phân thay nắng', 'replaces sunlight')],
      ['wormPot', q('trùn bò sang chậu', 'worms moved to pot')],
      ['addMin', q('thêm chất khoáng', 'adds soil minerals')]
    ], 2,
      q('Hai chậu rau giống nhau, chậu có trộn thêm phân trùn mọc xanh tốt hơn chậu không bón. Dấu này nói gì?',
        'Between two matching pots of greens, the one mixed with worm castings grows greener than the unfertilised one. What does this clue show?'),
      q('Phân trùn cung cấp thêm chất khoáng cho đất nên chậu rau có bón mọc xanh tốt hơn (Ý C).',
        'Worm castings add extra mineral nutrients to soil, helping the fertilised greens grow greener (Choice C).'))
  ];

  var GAMES = [
    {
      id: 'speed', task: 'b8tq-t1',
      name: q('Trùn ăn rác nhanh hơn hay chậm hơn?', 'Do worms clear scraps faster or slower?'),
      rule: q('So với thùng chuẩn (tối, ẩm vừa, thoáng, 26 °C, vỏ rau cắt vừa), mỗi câu giả sử đổi đúng một thứ. Con đoán trùn ăn rác chậm hơn, vẫn thế hay nhanh hơn.',
        'Compared with a baseline bin (dark, damp, airy, 26 °C, medium-chopped peels), each supposed case changes one thing. Guess slower, same, or faster.'),
      cases: SPEED
    },
    {
      id: 'clue', task: 'b8tq-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu quan sát ở thùng trùn quế rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each observation of a compost worm bin, then pick Choice A, B, or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawSpeedChange(kind) {
    /* Left panel x=18..182, y=18..162 */
    var s = '';
    if (kind === 'dryBin') {
      s += rect(18, 18, 164, 144, '#f8fafc', LINE, 2, 10) +
        wormBin(44, 52, 92, 94, { soilFrac: 0.56, soilColor: SOIL_DRY }) +
        worm(76, 128, 0.72, { curled: true }) + worm(104, 128, 0.72, { curled: true }) +
        waterDrop(156, 56, 1.0) + crossMark(156, 62, 8);
    } else if (kind === 'fineCut') {
      s += rect(18, 18, 164, 144, '#f0fdf4', LINE, 2, 10) +
        wormBin(46, 56, 108, 90, { lidOpen: true, soilFrac: 0.55 }) +
        peelScrap(98, 92, 1.0, { fine: true }) +
        worm(78, 124, 0.85) + worm(122, 126, 0.85, { flip: true });
    } else if (kind === 'moreWorms') {
      s += rect(18, 18, 164, 144, '#f0fdf4', LINE, 2, 10) +
        wormBin(42, 54, 116, 92, { soilFrac: 0.6 }) +
        worm(68, 108, 0.75) + worm(102, 106, 0.75, { flip: true }) + worm(134, 110, 0.75) +
        worm(80, 128, 0.75, { flip: true }) + worm(120, 130, 0.75);
    } else if (kind === 'bluePaint') {
      s += rect(18, 18, 164, 144, SHADE_BG, LINE, 2, 10) +
        wormBin(52, 52, 96, 94, { binColor: '#3b82f6', lidColor: '#1d4ed8', soilFrac: 0.58 }) +
        worm(84, 122, 0.8) + worm(118, 124, 0.8, { flip: true });
    } else if (kind === 'newLabel') {
      s += rect(18, 18, 164, 144, SHADE_BG, LINE, 2, 10) +
        wormBin(44, 52, 112, 94, { soilFrac: 0.58 }) +
        rect(74, 88, 52, 30, '#fef08a', LINE, 1.6, 4) +
        path('M82,99 H118 M82,109 H110', BLUE, 2.2, ' stroke-linecap="round"');
    } else if (kind === 'halfFlood') {
      s += rect(18, 18, 164, 144, '#e0f2fe', LINE, 2, 10) +
        wormBin(46, 52, 108, 94, { soilFrac: 0.58, waterFrac: 0.52 }) +
        worm(72, 82, 0.75) + worm(126, 82, 0.75, { flip: true });
    }
    return s;
  }

  function drawSpeedResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var s = '<g class="found">' + rect(224, 18, 158, 144, '#ffffff', LINE, 2, 10);
    if (ans === 0) {
      /* Slower: short red bar + red down arrow */
      s += rect(256, 106, 36, 36, '#fecaca', RED, 2, 6, ' class="res-bar" data-val="0"') +
        KL.svg.arrow(334, 50, 334, 128, RED, 5);
    } else if (ans === 1) {
      /* Same: medium amber bar + blue equals sign */
      s += rect(256, 76, 36, 66, '#fde68a', AMBER, 2, 6, ' class="res-bar" data-val="1"') +
        path('M320,84 H348 M320,98 H348', BLUE, 4.2, ' stroke-linecap="round"');
    } else {
      /* Faster: tall green bar + green up arrow */
      s += rect(256, 44, 36, 98, '#bbf7d0', GREEN, 2, 6, ' class="res-bar" data-val="2"') +
        KL.svg.arrow(334, 128, 334, 50, GREEN, 5);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'badSoil') {
      s += rect(cx - 16, cy - 4, 32, 18, SOIL_DRY, LINE, 1.2, 3) + crossMark(cx + 8, cy - 10, 5);
    } else if (kind === 'rawPeel') {
      s += peelScrap(cx, cy + 2, 0.8);
    } else if (kind === 'castings') {
      s += dot(cx - 8, cy + 6, 4.5, SOIL_DARK) + dot(cx, cy + 2, 5, SOIL_DARK) + dot(cx + 9, cy + 6, 4.5, SOIL_DARK) +
        dot(cx - 4, cy - 5, 4, SOIL) + dot(cx + 5, cy - 4, 4, SOIL);
    } else if (kind === 'tooDry') {
      s += worm(cx - 5, cy + 6, 0.62, { curled: true }) + dot(cx + 10, cy - 4, 2, SOIL_DRY, LINE) +
        dot(cx + 14, cy + 4, 2, SOIL_DRY, LINE) + crossMark(cx + 10, cy - 12, 4.5);
    } else if (kind === 'sleep') {
      s += worm(cx - 4, cy + 6, 0.62, { curled: true }) +
        path('M' + (cx + 6) + ',' + (cy - 12) + ' H' + (cx + 14) + ' L' + (cx + 6) + ',' + (cy - 4) + ' H' + (cx + 14), SLATE, 1.7);
    } else if (kind === 'fineDamp') {
      s += waterDrop(cx - 8, cy - 8, 0.8) + checkMark(cx + 9, cy + 4);
    } else if (kind === 'hideLight') {
      s += sunIcon(cx - 10, cy - 9, 4.5) + worm(cx + 2, cy + 10, 0.65) +
        path('M' + (cx + 12) + ',' + (cy - 12) + ' V' + (cy + 3) +
          ' M' + (cx + 8) + ',' + (cy - 1) + ' L' + (cx + 12) + ',' + (cy + 4) + ' L' + (cx + 16) + ',' + (cy - 1),
          BLUE, 2, ' stroke-linecap="round" stroke-linejoin="round"');
    } else if (kind === 'seekWater') {
      s += waterDrop(cx + 10, cy - 6, 0.85) + worm(cx - 6, cy + 6, 0.65);
    } else if (kind === 'fearAir') {
      s += path('M' + (cx - 16) + ',' + (cy - 6) + ' Q' + (cx - 8) + ',' + (cy - 10) + ' ' + cx + ',' + (cy - 6) +
        ' M' + (cx - 16) + ',' + (cy + 2) + ' Q' + (cx - 8) + ',' + (cy - 2) + ' ' + cx + ',' + (cy + 2), SURF, 1.8) +
        worm(cx + 8, cy + 8, 0.55);
    } else if (kind === 'wormHeat') {
      s += worm(cx - 2, cy + 6, 0.72) + stinkLines(cx, cy - 2, RED);
    } else if (kind === 'ferment') {
      s += peelScrap(cx - 4, cy + 7, 0.68, { soft: true }) + thermometer(cx + 13, cy - 16, 30, 0.85, RED);
    } else if (kind === 'lateSun') {
      s += sunIcon(cx, cy - 6, 6) + rect(cx - 14, cy + 8, 28, 8, SOIL, LINE, 1.2, 2);
    } else if (kind === 'antHunt') {
      s += antIcon(cx - 8, cy - 4, 0.75) + worm(cx + 6, cy + 8, 0.58);
    } else if (kind === 'sweetAnt') {
      s += dot(cx - 10, cy + 6, 5, '#fef08a', AMBER) + antIcon(cx + 6, cy + 2, 0.75) + antIcon(cx + 10, cy - 9, 0.65);
    } else if (kind === 'antHelp') {
      s += antIcon(cx - 6, cy + 4, 0.75) + peelScrap(cx + 9, cy - 4, 0.55, { fine: true });
    } else if (kind === 'noSun') {
      s += sunIcon(cx - 8, cy - 6, 5) + crossMark(cx + 10, cy + 6, 5);
    } else if (kind === 'wormPot') {
      s += sprout(cx - 6, cy + 16, 0.58) + worm(cx + 10, cy + 10, 0.5);
    } else if (kind === 'addMin') {
      s += sprout(cx, cy + 16, 0.66, { tall: true }) + dot(cx - 14, cy + 10, 2.5, TEAL) + dot(cx + 14, cy + 10, 2.5, PURPLE);
    }
    return s;
  }

  function clueRow(yc, row, name, isAns, done) {
    return KL.svg.t(24, yc + 8, name, name, { size: 22, weight: 800, fill: INK }) +
      clueIcon(row[0], 72, yc) +
      KL.svg.t(230, yc - 5, row[1].vi, row[1].en, { size: 22, weight: 700, fill: done && isAns ? GREEN : INK });
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'speed') {
      s += drawSpeedChange(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawSpeedResult(c.answer);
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
    KL.ui.addStyle('b8-compost-worm-w', '.b8tq .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8tq .wk-seg{flex-wrap:wrap}.b8tq .wk-seg button{min-height:46px;min-width:48px}.b8tq .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8tq'), redraw = [];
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
    marks: marks, SPEED: SPEED, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, waterDrop: waterDrop, sunIcon: sunIcon,
      thermometer: thermometer, worm: worm, wormBin: wormBin, peelScrap: peelScrap,
      microbeCluster: microbeCluster, sprout: sprout, antIcon: antIcon,
      stinkLines: stinkLines, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-compost-worm/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
