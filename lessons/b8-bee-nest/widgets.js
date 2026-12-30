/* Widget for b8-bee-nest: (1) whether the brood nest gets hotter, stays the same or gets cooler than a baseline hive
 * (sunny noon, large colony, water nearby, open entrance) when one condition changes in a supposed model, (2) reading
 * observations of a honeybee nest (row of bees fanning at entrance, thermal camera showing glowing thoraxes near pupae,
 * tiny water drops on comb at noon, tiny colony with swinging brood temperature, newly hatched bees with wrinkled wings,
 * fewer fanners as afternoon cools). Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|ml|lít|L|cm|mm|m|con|chuyến|lần|đàn|ngày|phút|giờ|cốc)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|ml|litres?|L|cm|mm|m|bees?|trips?|times?|colonies?|days?|minutes?|hours?|cups?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', HOT_SKY = '#fef3c7', NIGHT_SKY = '#1e293b',
    WOOD = '#b45309', WOOD_LIGHT = '#fde68a', WAX = '#f59e0b', WAX_FILL = '#fef08a',
    HONEY = '#d97706', BROOD = '#fed7aa', WATER = '#38bdf8', SURF = '#0284c7',
    BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706',
    ORANGE = '#ea580c', YELLOW = '#facc15', LEAF = '#16a34a';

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

  /** Single hexagonal wax cell centred at (cx, cy), radius r. */
  function hexCell(cx, cy, r, fill, stroke) {
    var pts = [];
    for (var i = 0; i < 6; i++) {
      var a = (i * 60 - 30) * Math.PI / 180;
      pts.push(r1(cx + r * Math.cos(a)) + ',' + r1(cy + r * Math.sin(a)));
    }
    return '<polygon points="' + pts.join(' ') + '" fill="' + (fill || WAX_FILL) +
      '" stroke="' + (stroke || WAX) + '" stroke-width="1.4"/>';
  }

  /** Small blue water droplet with tip at (cx, topY), scale s. */
  function waterDrop(cx, topY, s) {
    var k = s || 1;
    return '<path d="M' + r1(cx) + ',' + r1(topY) +
      ' Q' + r1(cx + 6 * k) + ',' + r1(topY + 8 * k) + ' ' + r1(cx) + ',' + r1(topY + 13 * k) +
      ' Q' + r1(cx - 6 * k) + ',' + r1(topY + 8 * k) + ' ' + r1(cx) + ',' + r1(topY) + ' Z"' +
      ' fill="' + WATER + '" stroke="' + SURF + '" stroke-width="' + r1(1.3 * k) + '"/>';
  }

  /** Patch of hexagonal brood cells centred around (cx, cy).
   *  opts: { brood, drops, honeyTop } */
  function combPatch(cx, cy, cols, rows, r, opts) {
    var o = opts || {}, s = '';
    var dx = r * Math.sqrt(3), dy = r * 1.5;
    var x0 = cx - ((cols - 1) * dx) / 2, y0 = cy - ((rows - 1) * dy) / 2;
    for (var row = 0; row < rows; row++) {
      for (var col = 0; col < cols; col++) {
        var x = x0 + col * dx + (row % 2 ? dx * 0.5 : 0);
        var y = y0 + row * dy;
        var fill = o.honeyTop && row === 0 ? '#fbbf24' : o.brood ? BROOD : WAX_FILL;
        s += hexCell(x, y, r, fill, WAX);
        if (o.brood && !(o.honeyTop && row === 0)) {
          s += dot(x, y, r * 0.42, '#fff7ed', '#c2410c');
        }
        if (o.drops && (row + col) % 2 === 0) {
          s += waterDrop(x, y - r * 0.45, 0.55);
        }
      }
    }
    return s;
  }

  /** Small honeybee centred at (cx, cy), scale s.
   *  opts: { fan, glow, wrinkle, flip } */
  function bee(cx, cy, s, opts) {
    var k = s || 1, o = opts || {}, dir = o.flip ? -1 : 1;
    var out = '';
    /* Wings */
    if (o.wrinkle) {
      out += path('M' + r1(cx - 2 * k) + ',' + r1(cy - 4 * k) + ' L' + r1(cx - 8 * k) + ',' + r1(cy - 11 * k) +
        ' L' + r1(cx - 3 * k) + ',' + r1(cy - 14 * k) + ' L' + r1(cx + 2 * k) + ',' + r1(cy - 10 * k),
        SLATE, r1(1.8 * k), ' stroke-linecap="round"');
    } else {
      out += '<ellipse cx="' + r1(cx - 3 * dir * k) + '" cy="' + r1(cy - 7 * k) + '" rx="' + r1(6 * k) + '" ry="' + r1(3.4 * k) +
        '" fill="#e0f2fe" stroke="' + LINE + '" stroke-width="' + r1(1.1 * k) + '"/>' +
        '<ellipse cx="' + r1(cx + 2 * dir * k) + '" cy="' + r1(cy - 6.5 * k) + '" rx="' + r1(5.2 * k) + '" ry="' + r1(3 * k) +
        '" fill="#f0f9ff" stroke="' + LINE + '" stroke-width="' + r1(1.1 * k) + '"/>';
    }
    /* Body oval */
    out += '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(9.5 * k) + '" ry="' + r1(5.2 * k) +
      '" fill="' + YELLOW + '" stroke="' + LINE + '" stroke-width="' + r1(1.3 * k) + '"/>';
    /* Stripes */
    out += path('M' + r1(cx - 3 * k) + ',' + r1(cy - 4.5 * k) + ' V' + r1(cy + 4.5 * k) +
      ' M' + r1(cx + 2 * k) + ',' + r1(cy - 4.8 * k) + ' V' + r1(cy + 4.8 * k),
      INK, r1(2 * k));
    /* Head */
    out += dot(cx + 9 * dir * k, cy - 0.5 * k, 3.6 * k, INK);
    /* Thermal thorax glow */
    if (o.glow) {
      out += dot(cx + 3 * dir * k, cy, 4.4 * k, '#ef4444', '#fef08a') +
        dot(cx + 3 * dir * k, cy, 2.2 * k, '#fef08a');
    }
    /* Fanning motion arcs */
    if (o.fan) {
      out += path('M' + r1(cx - 12 * dir * k) + ',' + r1(cy - 11 * k) + ' Q' + r1(cx - 15 * dir * k) + ',' + r1(cy - 6 * k) + ' ' + r1(cx - 12 * dir * k) + ',' + r1(cy - 1 * k) +
        ' M' + r1(cx - 16 * dir * k) + ',' + r1(cy - 9 * k) + ' Q' + r1(cx - 19 * dir * k) + ',' + r1(cy - 5 * k) + ' ' + r1(cx - 16 * dir * k) + ',' + r1(cy - 1 * k),
        SURF, r1(1.6 * k), ' stroke-linecap="round"');
    }
    return out;
  }

  /** Wooden bee hive box centred at (cx, bottomY), width w, height h.
   *  opts: { fill, doorW, openInside, comb, brood, drops, cls } */
  function hiveBox(x, y, w, h, opts) {
    var o = opts || {};
    var dw = o.doorW != null ? o.doorW : Math.round(w * 0.24);
    var cls = o.cls ? ' class="' + o.cls + '" data-dw="' + r1(dw) + '"' : '';
    var out = rect(x - 6, y, w + 12, 10, WOOD, LINE, 1.8, 4) +
      rect(x, y + 10, w, h - 10, o.openInside ? '#fffbeb' : (o.fill || WOOD_LIGHT), WOOD, 2.2, 6, cls);
    if (o.openInside) {
      out += combPatch(x + w * 0.5, y + 10 + (h - 10) * 0.44, 4, 3, Math.min(w, h) * 0.1,
        { brood: o.brood !== false, drops: !!o.drops });
    } else {
      out += path('M' + r1(x + 4) + ',' + r1(y + h * 0.46) + ' H' + r1(x + w - 4) +
        ' M' + r1(x + 4) + ',' + r1(y + h * 0.72) + ' H' + r1(x + w - 4), WOOD, 1.4);
    }
    /* Entrance slit at bottom centre */
    out += rect(x + (w - dw) / 2, y + h - 9, dw, 9, '#1e293b', null, 0, 2);
    return out;
  }

  /** Daytime sun with rays at (cx, cy), radius r. */
  function sunIcon(cx, cy, r) {
    var rad = r || 10, d = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      d += ' M' + r1(cx + (rad + 3) * Math.cos(a)) + ',' + r1(cy + (rad + 3) * Math.sin(a)) +
        ' L' + r1(cx + (rad + 7) * Math.cos(a)) + ',' + r1(cy + (rad + 7) * Math.sin(a));
    }
    return dot(cx, cy, rad, '#fde047', AMBER) + path(d, AMBER, 2, ' stroke-linecap="round"');
  }

  /** Thick shade cloud centred at (cx, cy), scale s. */
  function cloudIcon(cx, cy, s) {
    var k = s || 1;
    return dot(cx - 11 * k, cy + 2 * k, 8 * k, '#94a3b8') + dot(cx, cy - 4 * k, 11 * k, '#cbd5e1') +
      dot(cx + 12 * k, cy + 2 * k, 8.5 * k, '#94a3b8') +
      rect(cx - 13 * k, cy, 26 * k, 10 * k, '#94a3b8', null, 0, 4);
  }

  /** Crescent moon for night scenes (no sun at night!). */
  function moonIcon(cx, cy, r) {
    var rad = r || 10;
    return dot(cx, cy, rad, '#fef08a', AMBER) + dot(cx + rad * 0.45, cy - rad * 0.2, rad * 0.82, NIGHT_SKY);
  }

  /** Thermometer at (cx, topY), total height h, fill level 0..1. */
  function thermometer(cx, topY, h, level, fill, cls) {
    var barH = h - 14, fillH = Math.max(4, Math.round(barH * level));
    var extra = cls ? ' class="' + cls + '" data-level="' + r1(level) + '"' : '';
    return rect(cx - 4, topY, 8, barH, '#ffffff', LINE, 1.5, 4, extra) +
      rect(cx - 2.5, topY + barH - fillH, 5, fillH + 4, fill || RED, null, 0, 2) +
      dot(cx, topY + barH + 5, 7, fill || RED, LINE);
  }

  /** Airflow wavy lines starting at (x, y), pointing right (dir=1) or left (dir=-1). */
  function windLines(x, y, dir, color) {
    var d = dir || 1, c = color || SURF;
    return path('M' + r1(x) + ',' + r1(y - 6) + ' Q' + r1(x + 8 * d) + ',' + r1(y - 10) + ' ' + r1(x + 18 * d) + ',' + r1(y - 6) +
      ' M' + r1(x) + ',' + r1(y + 4) + ' Q' + r1(x + 8 * d) + ',' + r1(y) + ' ' + r1(x + 18 * d) + ',' + r1(y + 4),
      c, 2.2, ' stroke-linecap="round"');
  }

  /** U Minh slanted rafter (`kèo ong`) with hanging wild bee comb (upper honey, lower brood). */
  function rafterComb(x, y, s) {
    var k = s || 1;
    var out = path('M' + r1(x - 42 * k) + ',' + r1(y + 26 * k) + ' L' + r1(x + 48 * k) + ',' + r1(y - 18 * k),
      WOOD, r1(6 * k), ' stroke-linecap="round"');
    /* Hanging comb: golden honey band on top, warm brood below */
    out += '<polygon points="' + r1(x - 24 * k) + ',' + r1(y + 18 * k) + ' ' + r1(x + 30 * k) + ',' + r1(y - 8 * k) +
      ' ' + r1(x + 26 * k) + ',' + r1(y + 12 * k) + ' ' + r1(x - 18 * k) + ',' + r1(y + 30 * k) + '" fill="' + HONEY + '" stroke="' + LINE + '" stroke-width="1.4"/>';
    out += '<polygon points="' + r1(x - 18 * k) + ',' + r1(y + 30 * k) + ' ' + r1(x + 26 * k) + ',' + r1(y + 12 * k) +
      ' ' + r1(x + 18 * k) + ',' + r1(y + 44 * k) + ' ' + r1(x - 10 * k) + ',' + r1(y + 52 * k) + '" fill="' + BROOD + '" stroke="' + WAX + '" stroke-width="1.5"/>';
    return out;
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Does the brood get hotter or cooler? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var HEAT_OPTS = [q('Nóng hơn', 'Hotter'), q('Vẫn thế', 'Stays the same'), q('Mát hơn', 'Cooler')];
  function hCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'heat', kind: kind, tag: tag, keys: [0, 1, 2], opts: HEAT_OPTS, answer: answer, ask: ask, why: why };
  }
  var HEAT = [
    hCase('h1', 'dryPool', q('vũng nước cạn khô', 'nearby pool dries'), 0,
      q('Mô hình giả sử giống tổ chuẩn, chỉ có vũng nước gần tổ cạn khô nên ong không lấy được nước về tổ. Ổ con non đổi ra sao?',
        'A supposed setup matches the baseline except the nearby pool dries up so bees cannot fetch water. How does the brood nest change?'),
      q('Thiếu nước mang về rải lên bánh tổ để bay hơi, đàn ong mất cách hạ nhiệt quan trọng nên ổ dễ nóng hơn.',
        'Without water to spread on the comb for evaporation, the colony loses a key cooling method, so the brood gets hotter.')),
    hCase('h2', 'clouds', q('mây dày, nắng dịu', 'thick clouds shade'), 2,
      q('Mô hình giả sử giống tổ chuẩn, chỉ có trời kéo mây dày che bớt nên nắng chiếu vào tổ dịu hẳn. Ổ con non đổi ra sao?',
        'A supposed setup matches the baseline except thick clouds move in and soften the sun. How does the brood nest change?'),
      q('Ít ánh nắng gắt chiếu vào vỏ tổ hơn giúp giảm lượng nhiệt từ bên ngoài truyền vào nên ổ dễ mát hơn.',
        'Less harsh sunlight hits the nest walls, cutting heat entering from outside, so the brood becomes cooler.')),
    hCase('h3', 'wideDoor', q('cửa tổ mở rộng', 'wider nest door'), 2,
      q('Mô hình giả sử giống tổ chuẩn, chỉ mở rộng cửa tổ thêm một chút nên gió ong quạt đi qua thông hơn. Ổ con non đổi ra sao?',
        'A supposed setup matches the baseline except the entrance opens a bit wider so fanned air flows better. How does the brood nest change?'),
      q('Cửa tổ thoáng hơn giúp luồng không khí nóng bị ong đẩy ra ngoài nhanh hơn nên ổ con non dễ mát hơn.',
        'A more open entrance lets bees push warm air out faster, so the brood nest cools down more easily.')),
    hCase('h4', 'flower', q('vẽ hoa lên vỏ thùng', 'paint a box flower'), 1,
      q('Mô hình giả sử giống tổ chuẩn, chỉ vẽ thêm một bông hoa nhỏ lên vỏ thùng và màu vỏ gần như không đổi. Ổ con non đổi ra sao?',
        'A supposed setup matches the baseline except a small flower is painted on the hive box without changing its overall colour. How does the brood nest change?'),
      q('Hình bông hoa nhỏ không đổi lượng nắng hấp thụ hay cách ong làm việc nên nhiệt độ ổ con non vẫn thế.',
        'A small painted flower changes neither absorbed sunlight nor bee activity, so brood warmth stays the same.')),
    hCase('h5', 'rename', q('đổi tên đàn trong sổ', 'rename in notebook'), 1,
      q('Mô hình giả sử giống tổ chuẩn, chỉ đổi tên gọi của đàn ong ghi trong cuốn sổ theo dõi. Ổ con non đổi ra sao?',
        'A supposed setup matches the baseline except the colony name written in a notebook is changed. How does the brood nest change?'),
      q('Tên ghi trong cuốn sổ không tác động tới thời tiết hay đàn ong nên nhiệt độ ổ con non vẫn thế.',
        'Changing a name in a notebook alters neither the weather nor the bees, so brood warmth stays the same.')),
    hCase('h6', 'hotTin', q('đặt sát tấm tôn nóng', 'next to hot metal'), 0,
      q('Mô hình giả sử giống tổ chuẩn, chỉ đặt tổ sát một tấm tôn đang phơi nắng và hắt hơi nóng mạnh. Ổ con non đổi ra sao?',
        'A supposed setup matches the baseline except the nest sits right beside a sun-baked metal sheet radiating heat. How does the brood nest change?'),
      q('Tấm tôn phơi nắng hắt thêm nhiều nhiệt vào tổ khiến đàn ong vất vả hơn và ổ con non dễ nóng hơn.',
        'The hot metal sheet radiates extra heat into the nest, making it harder to cool so the brood gets hotter.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['sleep', q('đang ngủ trưa', 'napping at noon')],
      ['takeoff', q('sắp bay kiếm mật', 'about to fly out')],
      ['fan', q('quạt gió qua tổ', 'fanning air out')]
    ], 2,
      q('Một hàng ong thợ đứng yên ngay cửa tổ, cánh rung liên tục không bay đi. Dấu này nói gì?',
        'A row of worker bees stands still at the nest door with wings vibrating nonstop. What does this clue show?'),
      q('Chúng đứng bám cửa và vỗ cánh liên tục để đẩy không khí lưu thông qua tổ (Ý C).',
        'They grip the entrance and beat their wings steadily to push air through the nest (Choice C).')),
    cCase('u2', [
      ['warm', q('ngực đang toả ấm', 'thorax makes heat')],
      ['sun', q('vừa phơi nắng về', 'just sat in sun')],
      ['scared', q('bị giật mình run', 'shaking in fear')]
    ], 0,
      q('Nhìn qua máy ảnh nhiệt, phần ngực một số con ong quanh ổ nhộng sáng rực hơn hẳn xung quanh. Dấu này nói gì?',
        'A thermal camera shows the thoraxes of several bees around the pupae glowing much brighter than nearby air. What does this clue show?'),
      q('Ong thợ đang co cơ bay trong ngực để toả hơi ấm sang cho các ô nhộng lân cận (Ý A).',
        'Worker bees are working their flight muscles to release warmth to nearby pupae (Choice A).')),
    cCase('u3', [
      ['evap', q('rải nước bay hơi', 'water evaporates')],
      ['rain', q('mưa dột vào tổ', 'rain leaked in')],
      ['drink', q('cất nước để uống', 'stored to drink')]
    ], 0,
      q('Giữa trưa nắng gắt, trên mặt các ô bánh tổ có nhiều giọt nước nhỏ do ong mang về. Dấu này nói gì?',
        'At scorching noon, many tiny water droplets brought by bees sit across the comb surface. What does this clue show?'),
      q('Ong thợ rải giọt nước mỏng lên bánh tổ; nước bốc hơi sẽ lấy bớt nhiệt khỏi tổ (Ý A).',
        'Workers spread thin water drops across the comb so evaporation draws heat away (Choice A).')),
    cCase('u4', [
      ['broken', q('vỏ sáp bị hỏng', 'wax comb broke')],
      ['few', q('thiếu ong chăm ổ', 'too few workers')],
      ['lazy', q('ong lười làm việc', 'bees got lazy')]
    ], 1,
      q('Một đàn chỉ còn rất ít ong, ổ con non lúc trưa thì quá nóng còn lúc đêm lại nguội sâu. Dấu này nói gì?',
        'A colony has very few bees left, and its brood nest swings too hot at noon and too cold at night. What does this clue show?'),
      q('Số cá thể quá ít nên đàn không đủ con để vừa phủ ấm ổ vừa quạt gió và lấy nước (Ý B).',
        'With too few individuals, the colony lacks bees to cover the brood, fan air and fetch water (Choice B).')),
    cCase('u5', [
      ['food', q('thiếu mật hoa', 'lacked nectar')],
      ['coldPupa', q('nhộng bị lạnh lâu', 'pupae chilled long')],
      ['tight', q('ô tổ chật hẹp quá', 'cells too narrow')]
    ], 1,
      q('Nhiều con ong mới nở ra từ bánh tổ có đôi cánh nhăn nheo và chân yếu. Dấu này nói gì?',
        'Many newly hatched bees emerging from the comb have wrinkled wings and weak legs. What does this clue show?'),
      q('Nhộng bị lạnh kéo dài dưới mức hợp khiến ong khi nở dễ bị tật cánh nhăn và chân yếu (Ý B).',
        'Pupae chilled below the safe range for long often hatch with wrinkled wings and weak legs (Choice B).')),
    cCase('u6', [
      ['tired', q('ong mệt nên nghỉ', 'bees grew tired')],
      ['order', q('ong chúa bảo dừng', 'queen said stop')],
      ['coolDown', q('tổ dịu, bớt quạt', 'nest cooled down')]
    ], 2,
      q('Về chiều trời mát dần, số ong thợ đứng quạt cánh ở cửa tổ giảm dần từng chút một. Dấu này nói gì?',
        'As the afternoon cools, fewer and fewer worker bees stand fanning at the nest door. What does this clue show?'),
      q('Trong tổ đã dịu bớt nên từng con ong lần lượt ngừng quạt khi không còn thấy nóng (Ý C).',
        'The nest has cooled down, so individual bees stop fanning one by one as heat drops (Choice C).'))
  ];

  var GAMES = [
    {
      id: 'heat', task: 'b8ob-t1',
      name: q('Ổ con non nóng hơn hay mát hơn?', 'Does the brood get hotter or cooler?'),
      rule: q('So với tổ chuẩn (trưa nắng, đàn đông, có nước gần, cửa tổ thoáng), mỗi câu giả sử đổi đúng một thứ. Con đoán ổ con non nóng hơn, vẫn thế hay mát hơn.',
        'Compared with a baseline nest (sunny noon, large colony, water nearby, open door), each supposed case changes one thing. Guess hotter, same or cooler.'),
      cases: HEAT
    },
    {
      id: 'clue', task: 'b8ob-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu quan sát ở tổ ong mật rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each observation of a honeybee nest, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawHeatChange(kind) {
    /* Left panel x=18..182, y=18..162 */
    var s = '';
    if (kind === 'dryPool') {
      s += rect(18, 18, 164, 144, HOT_SKY, LINE, 2, 10) +
        sunIcon(44, 42, 9) +
        hiveBox(36, 72, 68, 74, { openInside: true }) +
        '<ellipse cx="144" cy="136" rx="28" ry="12" fill="#d6d3d1" stroke="' + LINE + '" stroke-width="1.6"/>' +
        path('M130,134 L144,140 L158,132', SLATE, 1.5) +
        crossMark(144, 108, 7);
    } else if (kind === 'clouds') {
      s += rect(18, 18, 164, 144, SKY, LINE, 2, 10) +
        cloudIcon(66, 44, 1.1) + cloudIcon(124, 48, 1.05) +
        hiveBox(64, 76, 72, 74, { openInside: true });
    } else if (kind === 'wideDoor') {
      s += rect(18, 18, 164, 144, HOT_SKY, LINE, 2, 10) +
        sunIcon(44, 42, 9) +
        hiveBox(44, 66, 84, 82, { openInside: true, doorW: 48 }) +
        windLines(134, 136, 1, SURF) +
        bee(148, 114, 0.85, { fan: true });
    } else if (kind === 'flower') {
      s += rect(18, 18, 164, 144, HOT_SKY, LINE, 2, 10) +
        sunIcon(44, 42, 9) +
        hiveBox(56, 66, 88, 82, { openInside: false }) +
        dot(100, 106, 5, '#fb7185') + dot(93, 102, 4, '#fda4af') + dot(107, 102, 4, '#fda4af') +
        dot(95, 112, 4, '#fda4af') + dot(105, 112, 4, '#fda4af') + dot(100, 106, 3, YELLOW);
    } else if (kind === 'rename') {
      s += rect(18, 18, 164, 144, HOT_SKY, LINE, 2, 10) +
        sunIcon(44, 42, 9) +
        hiveBox(32, 74, 68, 72, { openInside: true }) +
        rect(114, 72, 54, 68, '#ffffff', LINE, 1.8, 4) +
        path('M124,90 H158 M124,104 H154 M124,118 H148', BLUE, 2.2, ' stroke-linecap="round"');
    } else if (kind === 'hotTin') {
      s += rect(18, 18, 164, 144, HOT_SKY, LINE, 2, 10) +
        sunIcon(142, 40, 9) +
        hiveBox(30, 72, 72, 76, { openInside: true }) +
        rect(116, 64, 14, 86, '#94a3b8', LINE, 1.8, 2) +
        path('M138,82 Q146,90 138,98 M148,86 Q156,94 148,102 M138,112 Q146,120 138,128', RED, 2.4, ' stroke-linecap="round"');
    }
    return s;
  }

  function drawHeatResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var s = '<g class="found">' + rect(224, 18, 158, 144, '#ffffff', LINE, 2, 10);
    if (ans === 0) {
      /* Hotter: high red thermometer + red up arrow */
      s += thermometer(286, 40, 102, 0.88, RED, 'res-therm') +
        KL.svg.arrow(342, 128, 342, 50, RED, 5);
    } else if (ans === 1) {
      /* Stays the same: medium amber thermometer + blue equals sign */
      s += thermometer(286, 40, 102, 0.52, AMBER, 'res-therm') +
        path('M328,84 H356 M328,98 H356', BLUE, 4.2, ' stroke-linecap="round"');
    } else {
      /* Cooler: lower blue thermometer + blue down arrow */
      s += thermometer(286, 40, 102, 0.34, SURF, 'res-therm') +
        KL.svg.arrow(342, 50, 342, 128, SURF, 5);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'sleep') {
      s += bee(cx - 2, cy + 4, 0.72) +
        path('M' + (cx + 8) + ',' + (cy - 12) + ' H' + (cx + 16) + ' L' + (cx + 8) + ',' + (cy - 4) + ' H' + (cx + 16), SLATE, 1.8);
    } else if (kind === 'takeoff') {
      s += bee(cx - 4, cy + 4, 0.72) + KL.svg.arrow(cx + 6, cy + 6, cx + 16, cy - 12, AMBER, 2.5);
    } else if (kind === 'fan') {
      s += bee(cx + 4, cy + 4, 0.8, { fan: true });
    } else if (kind === 'warm') {
      s += rect(cx - 20, cy - 18, 40, 36, '#1e293b', null, 0, 4) + bee(cx, cy + 2, 0.85, { glow: true });
    } else if (kind === 'sun') {
      s += sunIcon(cx + 8, cy - 9, 5) + bee(cx - 6, cy + 8, 0.72);
    } else if (kind === 'scared') {
      s += bee(cx, cy + 2, 0.75) +
        path('M' + (cx - 17) + ',' + (cy - 8) + ' L' + (cx - 14) + ',' + (cy - 2) + ' L' + (cx - 17) + ',' + (cy + 4), RED, 1.8);
    } else if (kind === 'evap') {
      s += hexCell(cx, cy + 4, 11, BROOD, WAX) + waterDrop(cx, cy - 1, 0.65) +
        path('M' + (cx - 6) + ',' + (cy - 6) + ' Q' + (cx - 9) + ',' + (cy - 12) + ' ' + (cx - 5) + ',' + (cy - 16) +
          ' M' + (cx + 6) + ',' + (cy - 6) + ' Q' + (cx + 9) + ',' + (cy - 12) + ' ' + (cx + 5) + ',' + (cy - 16), SURF, 1.6);
    } else if (kind === 'rain') {
      s += cloudIcon(cx, cy - 8, 0.52) +
        path('M' + (cx - 8) + ',' + (cy + 2) + ' L' + (cx - 10) + ',' + (cy + 14) +
          ' M' + cx + ',' + (cy + 2) + ' L' + (cx - 2) + ',' + (cy + 14) +
          ' M' + (cx + 8) + ',' + (cy + 2) + ' L' + (cx + 6) + ',' + (cy + 14), SURF, 1.8);
    } else if (kind === 'drink') {
      s += rect(cx - 10, cy - 6, 20, 20, '#e0f2fe', SURF, 1.6, 3) +
        rect(cx - 8, cy + 2, 16, 10, WATER, null, 0, 2);
    } else if (kind === 'broken') {
      s += hexCell(cx - 6, cy + 2, 9, WAX_FILL, WAX) +
        path('M' + (cx + 2) + ',' + (cy - 10) + ' L' + (cx + 10) + ',' + (cy + 2) + ' L' + (cx + 4) + ',' + (cy + 12), RED, 2);
    } else if (kind === 'few') {
      s += combPatch(cx - 4, cy + 2, 2, 2, 6, { brood: true }) + bee(cx + 11, cy + 6, 0.58);
    } else if (kind === 'lazy') {
      s += bee(cx - 6, cy + 8, 0.65) + bee(cx + 10, cy + 8, 0.65, { flip: true });
    } else if (kind === 'food') {
      s += dot(cx, cy, 8, '#f472b6', LINE) + dot(cx, cy, 3.5, YELLOW) + crossMark(cx + 12, cy - 10, 5);
    } else if (kind === 'coldPupa') {
      s += thermometer(cx - 10, cy - 16, 32, 0.18, BLUE) + bee(cx + 8, cy + 4, 0.68, { wrinkle: true });
    } else if (kind === 'tight') {
      s += rect(cx - 8, cy - 12, 16, 24, WAX_FILL, WAX, 1.6, 2) +
        KL.svg.arrow(cx - 20, cy, cx - 10, cy, LINE, 2) + KL.svg.arrow(cx + 20, cy, cx + 10, cy, LINE, 2);
    } else if (kind === 'tired') {
      s += bee(cx, cy + 6, 0.72) + path('M' + (cx - 12) + ',' + (cy - 8) + ' H' + (cx + 12), SLATE, 2);
    } else if (kind === 'order') {
      s += bee(cx, cy + 4, 0.85) +
        '<polygon points="' + (cx - 5) + ',' + (cy - 10) + ' ' + (cx - 2) + ',' + (cy - 16) + ' ' + cx + ',' + (cy - 12) +
        ' ' + (cx + 2) + ',' + (cy - 16) + ' ' + (cx + 5) + ',' + (cy - 10) + '" fill="' + AMBER + '" stroke="' + LINE + '" stroke-width="1"/>';
    } else if (kind === 'coolDown') {
      s += thermometer(cx - 10, cy - 16, 32, 0.48, SURF) + bee(cx + 9, cy + 4, 0.68);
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
    if (c.game === 'heat') {
      s += drawHeatChange(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawHeatResult(c.answer);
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
    KL.ui.addStyle('b8-bee-nest-w', '.b8ob .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8ob .wk-seg{flex-wrap:wrap}.b8ob .wk-seg button{min-height:46px;min-width:48px}.b8ob .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8ob'), redraw = [];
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
    marks: marks, HEAT: HEAT, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, hexCell: hexCell, waterDrop: waterDrop,
      combPatch: combPatch, bee: bee, hiveBox: hiveBox, sunIcon: sunIcon,
      cloudIcon: cloudIcon, moonIcon: moonIcon, thermometer: thermometer,
      windLines: windLines, rafterComb: rafterComb, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-bee-nest/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
