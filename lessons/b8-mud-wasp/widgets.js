/* Widget for b8-mud-wasp: (1) whether more, the same, or fewer young mud daubers emerge after
 * one change from a supposed sample nest (six sealed, dry mud cells, each with enough spiders
 * and one egg): rain dissolving two sealed cells, mother building two more full cells, plenty
 * of spiders letting mother finish nine cells, people taking a photo from afar, another mother
 * building a nest across the yard, green cuckoo wasps sneaking into three open cells;
 * (2) reading six real-world clues around mud dauber nests (wet dark mud rim on an open cell,
 * round hole with mud crumbs pushed out, mud dauber sipping nectar at a flower, small round mud
 * pot with flared neck holding green caterpillars, mud dauber rolling a mud ball by a puddle,
 * one cell with many small spiders beside one with fewer large spiders).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|mm|m|km|phút|câu|ngăn|tổ|con|trứng|ngày|chuyến|nhện)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|mm|m|km|min|minutes?|cases?|cells?|nests?|wasps?|eggs?|days?|trips?|spiders?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', WATER = '#bae6fd', SURF = '#0284c7', BLUE = '#1d4ed8',
    GREEN = '#15803d', LEAF = '#22c55e', LIME = '#84cc16',
    WALL = '#e2e8f0', WALL_DARK = '#cbd5e1',
    MUD = '#a89078', MUD_DARK = '#6b5344', MUD_WET = '#5c4033',
    RED = '#dc2626', AMBER = '#d97706', YELLOW = '#facc15', TEAL = '#0d9488';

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
  function oval(cx, cy, rx, ry, fill, stroke, deg) {
    var tr = deg ? ' transform="rotate(' + r1(deg) + ' ' + r1(cx) + ' ' + r1(cy) + ')"' : '';
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) +
      '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + tr + '/>';
  }
  function poly(pts, fill, stroke, sw) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.3) + '" stroke-linejoin="round"' : '') + '/>';
  }

  /** Mud dauber wasp: slim black body, thread-like thin waist connecting thorax to rounded abdomen,
   *  two pairs of translucent wings, six long legs. opts: { flip, green, mudBall, spider } */
  function mudWasp(cx, cy, s, opts) {
    var k = s || 1, o = opts || {}, dir = o.flip ? -1 : 1;
    var body = o.green ? '#0d9488' : '#1e293b';
    var accent = o.green ? '#2dd4bf' : '#eab308';
    var out = '';
    /* Two pairs of translucent wings */
    out += oval(cx - dir * 3 * k, cy - 11 * k, 13 * k, 4.2 * k, '#e0f2fe', '#64748b', -18 * dir);
    out += oval(cx - dir * 8 * k, cy - 8 * k, 10 * k, 3.2 * k, '#f1f5f9', '#94a3b8', -8 * dir);
    /* Six long legs */
    out += path(
      'M' + r1(cx + dir * 4 * k) + ',' + r1(cy + 2 * k) + ' L' + r1(cx + dir * 8 * k) + ',' + r1(cy + 12 * k) + ' L' + r1(cx + dir * 13 * k) + ',' + r1(cy + 15 * k) +
      ' M' + r1(cx + dir * 1 * k) + ',' + r1(cy + 3 * k) + ' L' + r1(cx + dir * 2 * k) + ',' + r1(cy + 14 * k) + ' L' + r1(cx + dir * 6 * k) + ',' + r1(cy + 17 * k) +
      ' M' + r1(cx - dir * 2 * k) + ',' + r1(cy + 3 * k) + ' L' + r1(cx - dir * 8 * k) + ',' + r1(cy + 15 * k) + ' L' + r1(cx - dir * 15 * k) + ',' + r1(cy + 19 * k),
      body, r1(1.4 * k), ' stroke-linecap="round" stroke-linejoin="round"'
    );
    /* Rounded abdomen */
    out += oval(cx - dir * 19 * k, cy + 2 * k, 8 * k, 5.2 * k, body, LINE, 8 * dir);
    if (!o.green) {
      out += path('M' + r1(cx - dir * 17 * k) + ',' + r1(cy - 2 * k) + ' V' + r1(cy + 6 * k), accent, r1(1.6 * k));
    }
    /* Thread-like thin waist (petiole) */
    out += path('M' + r1(cx - dir * 12 * k) + ',' + r1(cy + 1 * k) + ' L' + r1(cx - dir * 3 * k) + ',' + r1(cy),
      o.green ? body : accent, r1(1.6 * k), ' stroke-linecap="round"');
    /* Thorax */
    out += oval(cx + dir * 2 * k, cy - 1 * k, 6.2 * k, 4.4 * k, body, LINE);
    /* Head + antennae */
    var hx = cx + dir * 10 * k, hy = cy - 2 * k;
    out += dot(hx, hy, 3.8 * k, body, LINE) +
      dot(hx + dir * 1.4 * k, hy - 0.8 * k, 1.1 * k, '#ffffff') +
      path('M' + r1(hx + dir * 3 * k) + ',' + r1(hy - 2 * k) + ' Q' + r1(hx + dir * 8 * k) + ',' + r1(hy - 8 * k) + ' ' + r1(hx + dir * 12 * k) + ',' + r1(hy - 5 * k),
        body, r1(1.1 * k), ' stroke-linecap="round"');
    if (o.mudBall) {
      out += dot(hx + dir * 4 * k, hy + 4.5 * k, 3.6 * k, MUD_WET, MUD_DARK);
    }
    if (o.spider) {
      out += spiderIcon(cx + dir * 5 * k, cy + 14 * k, 0.52 * k, {});
    }
    return out;
  }

  /** Spider icon with 8 legs. opts: { egg, dry, large } */
  function spiderIcon(cx, cy, s, opts) {
    var o = opts || {}, k = (s || 1) * (o.large ? 1.35 : 1);
    var col = o.dry ? '#a8a29e' : '#78350f';
    var out = '';
    /* 4 pairs of legs */
    [-1, 1].forEach(function (side) {
      [-6, -2, 2, 6].forEach(function (dy, idx) {
        var reach = (idx === 1 || idx === 2 ? 12 : 10) * k;
        out += path('M' + r1(cx) + ',' + r1(cy + dy * 0.4 * k) +
          ' Q' + r1(cx + side * reach * 0.6) + ',' + r1(cy + dy * 1.3 * k - 3 * k) +
          ' ' + r1(cx + side * reach) + ',' + r1(cy + dy * 1.6 * k + 2 * k),
          col, r1(1.2 * k), ' stroke-linecap="round"');
      });
    });
    out += oval(cx, cy - 4 * k, 3.6 * k, 3.2 * k, col, LINE) +
      oval(cx, cy + 3.2 * k, 5.2 * k, 6 * k, o.dry ? '#d6d3d1' : '#92400e', LINE);
    if (o.egg) {
      out += oval(cx + 1.5 * k, cy + 3.5 * k, 2.2 * k, 4 * k, '#ffffff', BLUE, -15);
    }
    return out;
  }

  /** Mud nest made of parallel tubular mud cells stuck to a wall.
   *  opts: { cells, holes, smallHoles, wetOpen, rainDamaged } */
  function mudNest(cx, cy, s, opts) {
    var k = s || 1, o = opts || {}, n = o.cells || 6;
    var cw = 13 * k, ch = 46 * k, totalW = n * cw;
    var x0 = cx - totalW / 2, y0 = cy - ch / 2, out = '';
    /* Outer mud plaster backing */
    out += rect(x0 - 4 * k, y0 - 4 * k, totalW + 8 * k, ch + 8 * k, MUD, MUD_DARK, r1(1.6 * k), r1(8 * k));
    for (var i = 0; i < n; i++) {
      var x = x0 + i * cw;
      var damaged = o.rainDamaged && i < o.rainDamaged;
      var fill = damaged ? '#cbd5e1' : '#bfa58a';
      out += rect(x + 1 * k, y0 + 2 * k, cw - 2 * k, ch - 4 * k, fill, MUD_DARK, r1(1.2 * k), r1(4 * k));
      /* Mud ring ridges */
      if (!damaged) {
        out += path('M' + r1(x + 2 * k) + ',' + r1(y0 + ch * 0.34) + ' H' + r1(x + cw - 2 * k) +
          ' M' + r1(x + 2 * k) + ',' + r1(y0 + ch * 0.66) + ' H' + r1(x + cw - 2 * k), MUD_DARK, r1(0.9 * k));
      } else {
        out += path('M' + r1(x + 2 * k) + ',' + r1(y0 + 8 * k) + ' L' + r1(x + cw - 2 * k) + ',' + r1(y0 + ch - 8 * k), RED, r1(1.6 * k));
      }
      /* Holes or open wet rim */
      if (o.holes && i < o.holes) {
        out += dot(x + cw / 2, y0 + ch * 0.5, 4.2 * k, INK);
      } else if (o.smallHoles && i < o.smallHoles) {
        out += dot(x + cw / 2, y0 + ch * 0.5, 2.2 * k, TEAL);
      } else if (o.wetOpen && i === n - 1) {
        out += rect(x + 1 * k, y0 + 2 * k, cw - 2 * k, 12 * k, MUD_WET, INK, r1(1.2 * k), r1(3 * k)) +
          oval(x + cw / 2, y0 + 6 * k, 3.6 * k, 2.2 * k, INK);
      }
    }
    return out;
  }

  function larvaIcon(cx, cy, s) {
    var k = s || 1;
    return oval(cx, cy, 10 * k, 5.5 * k, '#fef9c3', AMBER, -10) +
      path('M' + r1(cx - 4 * k) + ',' + r1(cy - 4 * k) + ' V' + r1(cy + 4 * k) +
        ' M' + r1(cx) + ',' + r1(cy - 5 * k) + ' V' + r1(cy + 5 * k) +
        ' M' + r1(cx + 4 * k) + ',' + r1(cy - 4 * k) + ' V' + r1(cy + 4 * k), AMBER, r1(1.1 * k));
  }

  function cocoonIcon(cx, cy, s, open) {
    var k = s || 1;
    var out = oval(cx, cy, 7 * k, 13 * k, '#d97706', '#78350f');
    if (open) out += oval(cx, cy - 11 * k, 5 * k, 3 * k, INK);
    return out;
  }

  function flowerIcon(cx, cy, s) {
    var k = s || 1, out = '';
    [0, 60, 120, 180, 240, 300].forEach(function (deg) {
      var a = deg * Math.PI / 180;
      out += dot(cx + Math.cos(a) * 9 * k, cy + Math.sin(a) * 9 * k, 5.5 * k, '#f472b6', '#be185d');
    });
    return out + dot(cx, cy, 5 * k, YELLOW, AMBER);
  }

  function potterNest(cx, cy, s) {
    var k = s || 1;
    return dot(cx, cy + 4 * k, 12 * k, MUD, MUD_DARK) +
      rect(cx - 5 * k, cy - 13 * k, 10 * k, 7 * k, MUD, MUD_DARK, r1(1.3 * k), r1(2 * k)) +
      oval(cx, cy - 13 * k, 7 * k, 2.5 * k, MUD_DARK, LINE);
  }

  function caterpillarIcon(cx, cy, s) {
    var k = s || 1, out = '';
    [-9, -3, 3, 9].forEach(function (dx) {
      out += dot(cx + dx * k, cy, 4.2 * k, LIME, GREEN);
    });
    return out + dot(cx + 11 * k, cy - 1 * k, 1.1 * k, INK);
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: More or fewer young wasps emerging? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var EMERGE_OPTS = [
    q('Nhiều hơn', 'More'),
    q('Vẫn thế', 'The same'),
    q('Ít hơn', 'Fewer')
  ];
  function mCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'emerge', kind: kind, tag: tag, keys: [0, 1, 2], opts: EMERGE_OPTS, answer: answer, ask: ask, why: why };
  }
  var EMERGE_CASES = [
    mCase('m1', 'rainMelt', q('mưa tạt rã hai ngăn', 'rain melts two cells'), 2,
      q('Giả sử tổ mẫu có sáu ngăn đều đủ nhện, một trứng, bịt kín và khô ráo. Mưa tạt làm rã hai ngăn còn bịt kín thì số tò vò con bay ra sẽ thế nào?',
        'Suppose the sample nest has six sealed, dry cells, each with enough spiders and one egg. If rain dissolves two sealed cells, how many young wasps emerge?'),
      q('Hai ngăn bị mưa làm rã nên mất trứng hoặc con non bên trong, số tò vò con bay ra ít hơn.',
        'Rain destroys two cells and their young inside, so fewer young wasps emerge.')),
    mCase('m2', 'addTwo', q('mẹ đắp thêm hai ngăn', 'mother adds two cells'), 0,
      q('Giả sử tổ mẫu có sáu ngăn đều đủ nhện, một trứng, bịt kín và khô ráo. Tò vò mẹ đắp thêm hai ngăn nữa cũng đủ nhện và trứng thì số con bay ra thế nào?',
        'Suppose the sample nest has six sealed, dry cells with spiders and an egg each. If the mother adds two more full cells, how many young wasps emerge?'),
      q('Có thêm hai ngăn đủ nhện và trứng nên số tò vò con bay ra nhiều hơn.',
        'Two extra full cells mean more young mud daubers can grow and emerge.')),
    mCase('m3', 'nineCells', q('vườn nhiều nhện: chín ngăn', 'many spiders: nine cells'), 0,
      q('Giả sử quanh nhà có nhiều nhện nên thay vì sáu ngăn như tổ mẫu, mẹ đắp xong tới chín ngăn đủ nhện, trứng và bịt kín. Số con bay ra thế nào?',
        'Suppose the yard has plenty of spiders, so instead of six cells the mother finishes nine full sealed cells. How many young wasps emerge?'),
      q('Chín ngăn đủ thức ăn và trứng cho ra nhiều tò vò con hơn hẳn tổ sáu ngăn.',
        'Nine full cells produce more young wasps than the six-cell sample nest.')),
    mCase('m4', 'takePhoto', q('đứng xa chụp ảnh tổ', 'photo from afar'), 1,
      q('Giả sử tổ mẫu có sáu ngăn đều đủ nhện, một trứng, bịt kín và khô ráo. Người trong nhà đứng xa chụp ảnh tổ rồi đi vào thì số con bay ra thế nào?',
        'Suppose the sample nest has six sealed, dry full cells. Someone stands far back to take a photo and walks away. How many young wasps emerge?'),
      q('Đứng xa chụp ảnh không chạm vào tổ hay làm hỏng ngăn nào, nên số con bay ra vẫn thế.',
        'Taking a photo from afar does not disturb or harm any cell, so the count stays the same.')),
    mCase('m5', 'otherWall', q('tổ khác ở tường bên kia', 'another nest across yard'), 1,
      q('Giả sử tổ mẫu vẫn nguyên sáu ngăn kín trên tường hiên, nay có thêm tổ của một con tò vò khác ở bức tường bên kia sân. Chỉ tính tổ mẫu, số con bay ra thế nào?',
        'Suppose the sample nest keeps its six sealed cells on the porch wall, and another wasp builds a nest across the yard. Counting only the sample nest, how many emerge?'),
      q('Mỗi tò vò mẹ sống riêng; tổ của con khác ở tường bên kia không đổi số trứng trong tổ mẫu nên vẫn thế.',
        'Each mother nests alone; another nest across the yard does not change the sample nest, so it stays the same.')),
    mCase('m6', 'cuckooIn', q('ong xanh lẻn vào ba ngăn', 'cuckoo wasp in three cells'), 2,
      q('Giả sử tổ mẫu có sáu ngăn như trước, nhưng ong nhỏ xanh ánh kim lẻn vào đẻ trứng ở ba ngăn lúc chưa bịt. Số tò vò con bay ra thế nào?',
        'Suppose the sample nest has six cells, yet a shiny green wasp sneaks in to lay eggs in three open cells. How many young mud daubers emerge?'),
      q('Con của ong ăn nhờ ăn mất phần của tò vò con ở ba ngăn đó, nên số tò vò con bay ra ít hơn.',
        'The intruder’s young consume the food in those three cells, so fewer young mud daubers emerge.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['stillBuild', q('mẹ đang làm dở', 'still building')],
      ['allLeft', q('con đã bay hết', 'all have left')],
      ['rainSoak', q('mưa vừa dội ướt', 'soaked by rain')]
    ], 0,
      q('Một ngăn tổ đất còn hở miệng, mép bùn quanh miệng còn ướt và sẫm màu hơn phần thân. Dấu này nói gì?',
        'One mud cell is still open, with a wet, darker mud rim around its mouth. What does this clue say?'),
      q('Mép bùn còn ướt sẫm màu chứng tỏ tò vò mẹ vừa đắp thêm bùn và vẫn đang làm dở ngăn này (Ý A).',
        'A wet dark rim shows the mother just added fresh mud and is still building this cell (Choice A).')),
    cCase('u2', [
      ['birdPeck', q('chim mổ tìm mồi', 'bird pecked in')],
      ['motherIn', q('mẹ vừa chui vào', 'mother went in')],
      ['waspOut', q('con gặm lối ra', 'young chewed out')]
    ], 2,
      q('Trên nút bùn của một ngăn đã kín nay có lỗ tròn gọn, vụn đất nhỏ bị đẩy ra phía ngoài. Dấu này nói gì?',
        'A sealed mud plug now has a neat round hole with tiny mud crumbs pushed outward. What does this clue say?'),
      q('Vụn đất đẩy ra ngoài cho thấy con có cánh bên trong đã tự gặm nút bùn chui ra ngoài (Ý C).',
        'Mud crumbs pushed outward show the winged young inside chewed through the plug to leave (Choice C).')),
    cCase('u3', [
      ['moreBetter', q('càng nhiều càng đủ', 'more is always better')],
      ['forgotRest', q('mẹ quên săn tiếp', 'mother forgot rest')],
      ['sizeCounts', q('đủ lượng thức ăn', 'food mass counts')]
    ], 2,
      q('Một ngăn có nhiều nhện nhỏ, ngăn bên cạnh ít nhện hơn nhưng con nào cũng to. Dấu này nói gì?',
        'One cell holds many small spiders, while the next cell holds fewer spiders that are all large. What does this clue say?'),
      q('Nhện càng to thì mỗi ngăn càng ít con; quan trọng là đủ lượng thức ăn chứ không phải cố đếm đúng số con (Ý C).',
        'Larger spiders mean fewer per cell; enough food mass matters, not a fixed headcount (Choice C).')),
    cCase('u4', [
      ['eatPetal', q('đang ăn cánh hoa', 'eating petals')],
      ['sipNectar', q('uống mật hoa', 'sipping nectar')],
      ['huntFlower', q('tìm nhện trong hoa', 'hunting spiders')]
    ], 1,
      q('Một con tò vò trưởng thành đậu yên trên bông hoa ngoài vườn, thò miệng vào giữa nhị hoa. Dấu này nói gì?',
        'An adult mud dauber perches on a garden flower and dips its mouth into the centre. What does this clue say?'),
      q('Tò vò trưởng thành uống mật hoa để lấy năng lượng; nhện chỉ là thức ăn mẹ trữ cho con non (Ý B).',
        'Adult mud daubers drink flower nectar; spiders are stored only for the larvae (Choice B).')),
    cCase('u5', [
      ['wrongPrey', q('bắt nhầm sâu', 'caught wrong prey')],
      ['otherKind', q('loài tò vò khác', 'another wasp kind')],
      ['oldReused', q('nhện hoá thành sâu', 'spider turned worm')]
    ], 1,
      q('Trên cành cây có hũ đất tròn nhỏ có cổ loe, bên trong chất nhiều con sâu xanh nhỏ. Dấu này nói gì?',
        'On a twig sits a small round mud pot with a flared neck packed with small green caterpillars. What does this clue say?'),
      q('Có nhiều loài tò vò khác nhau; loài đắp hũ tròn có cổ loe thường trữ sâu chứ không trữ nhện (Ý B).',
        'There are many wasp species; the kind that makes flared mud pots stores caterpillars, not spiders (Choice B).')),
    cCase('u6', [
      ['getMud', q('lấy bùn xây tổ', 'gathering mud')],
      ['findWorm', q('bắt giun dưới nước', 'catching worms')],
      ['bathCool', q('tắm cho mát cánh', 'bathing wings')]
    ], 0,
      q('Cạnh vũng nước ruộng ẩm, một con tò vò đậu xuống đất nhão rồi vê một viên bùn nhỏ kẹp trước miệng. Dấu này nói gì?',
        'Beside a damp field puddle, a mud dauber lands on soft soil and rolls a small mud ball in its mouth. What does this clue say?'),
      q('Tò vò mẹ đang lấy bùn ướt mang về đắp từng vòng làm ngăn tổ trên tường (Ý A).',
        'The mother is gathering wet mud to carry back and build her tubular mud cells (Choice A).'))
  ];

  var GAMES = [
    {
      id: 'emerge', task: 'b8mw-t1',
      name: q('Tò vò con bay ra nhiều hơn hay ít hơn?', 'More or fewer young wasps emerging?'),
      rule: q('Mỗi câu giả sử đổi đúng một thứ so với tổ mẫu sáu ngăn đủ nhện, một trứng, bịt kín và khô ráo. Con đoán số tò vò con bay ra đổi ra sao.',
        'Each case changes one thing from a supposed six-cell nest (full of spiders, one egg each, sealed and dry). Guess how the number of emerging young wasps changes.'),
      cases: EMERGE_CASES
    },
    {
      id: 'clue', task: 'b8mw-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thực tế quanh tò vò và tổ đất rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each real-world clue around mud daubers and mud nests, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawEmergeEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the event, NEVER the outcome */
    var s = rect(18, 18, 164, 144, WALL, LINE, 2, 10);
    if (kind === 'rainMelt') {
      s += mudNest(100, 106, 0.92, { cells: 6, rainDamaged: 2 }) +
        path('M44,32 L36,56 M70,30 L62,54 M96,32 L88,56 M124,30 L116,54', SURF, 2.4, ' stroke-linecap="round"');
    } else if (kind === 'addTwo') {
      s += mudNest(92, 98, 0.85, { cells: 8, wetOpen: true }) +
        mudWasp(150, 52, 0.72, { flip: true, mudBall: true });
    } else if (kind === 'nineCells') {
      s += mudNest(100, 96, 0.76, { cells: 9 }) +
        spiderIcon(46, 46, 0.7, {}) + spiderIcon(154, 46, 0.7, {});
    } else if (kind === 'takePhoto') {
      s += mudNest(74, 86, 0.82, { cells: 6 }) +
        rect(128, 104, 38, 26, '#334155', INK, 1.6, 5) +
        dot(147, 117, 7, SKY, '#ffffff') +
        rect(138, 98, 14, 6, '#334155', INK, 1.2, 2);
    } else if (kind === 'otherWall') {
      s += mudNest(60, 88, 0.68, { cells: 6 }) +
        path('M102,24 V156', SLATE, 2, ' stroke-dasharray="5 4"') +
        mudNest(144, 88, 0.56, { cells: 4 }) +
        mudWasp(144, 46, 0.6, { flip: true });
    } else if (kind === 'cuckooIn') {
      s += mudNest(100, 108, 0.88, { cells: 6, wetOpen: true }) +
        mudWasp(76, 52, 0.78, { green: true }) +
        mudWasp(128, 52, 0.72, { green: true, flip: true });
    }
    return s;
  }

  function drawEmergeResult(ans) {
    /* Right panel x=224..382, y=18..162: shows emerging young wasps count visually */
    var bg = ans === 0 ? '#f0fdf4' : ans === 2 ? '#fef2f2' : '#ffffff';
    var bd = ans === 0 ? GREEN : ans === 2 ? RED : LINE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10);
    if (ans === 0) {
      s += mudWasp(262, 54, 0.62, {}) + mudWasp(318, 52, 0.62, { flip: true }) +
        mudWasp(262, 92, 0.62, {}) + mudWasp(318, 90, 0.62, { flip: true }) +
        mudWasp(262, 130, 0.62, {}) + mudWasp(318, 128, 0.62, { flip: true }) +
        KL.svg.arrow(360, 130, 360, 56, GREEN, 4.6);
    } else if (ans === 1) {
      s += mudWasp(268, 62, 0.66, {}) + mudWasp(324, 62, 0.66, { flip: true }) +
        mudWasp(268, 114, 0.66, {}) + mudWasp(324, 114, 0.66, { flip: true }) +
        path('M348,82 H372 M348,96 H372', BLUE, 4.2, ' stroke-linecap="round"');
    } else {
      s += mudWasp(276, 86, 0.68, {}) + mudWasp(322, 120, 0.68, { flip: true }) +
        KL.svg.arrow(360, 56, 360, 130, RED, 4.6);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'stillBuild') {
      s += mudNest(cx, cy + 2, 0.45, { cells: 3, wetOpen: true });
    } else if (kind === 'allLeft') {
      s += mudNest(cx, cy + 2, 0.45, { cells: 3, holes: 3 });
    } else if (kind === 'rainSoak') {
      s += path('M' + (cx - 10) + ',' + (cy - 14) + ' L' + (cx - 14) + ',' + (cy - 2) +
        ' M' + cx + ',' + (cy - 14) + ' L' + (cx - 4) + ',' + (cy - 2) +
        ' M' + (cx + 10) + ',' + (cy - 14) + ' L' + (cx + 6) + ',' + (cy - 2), SURF, 2) +
        mudNest(cx, cy + 9, 0.34, { cells: 3, rainDamaged: 2 });
    } else if (kind === 'birdPeck') {
      s += poly((cx - 14) + ',' + (cy - 8) + ' ' + (cx + 4) + ',' + cy + ' ' + (cx - 14) + ',' + (cy + 6), AMBER, LINE, 1.2) +
        mudNest(cx + 10, cy + 2, 0.34, { cells: 2 });
    } else if (kind === 'motherIn') {
      s += mudWasp(cx - 6, cy, 0.44, {}) + KL.svg.arrow(cx + 8, cy, cx + 18, cy, SLATE, 2.4);
    } else if (kind === 'waspOut') {
      s += mudNest(cx - 8, cy + 2, 0.4, { cells: 2, holes: 2 }) + mudWasp(cx + 10, cy - 4, 0.42, {});
    } else if (kind === 'moreBetter') {
      s += spiderIcon(cx - 10, cy, 0.46, {}) + spiderIcon(cx, cy, 0.46, {}) + spiderIcon(cx + 10, cy, 0.46, {});
    } else if (kind === 'forgotRest') {
      s += rect(cx - 14, cy - 12, 28, 24, '#e2e8f0', MUD_DARK, 1.4, 4) + spiderIcon(cx, cy + 4, 0.5, {});
    } else if (kind === 'sizeCounts') {
      s += spiderIcon(cx - 11, cy - 6, 0.4, {}) + spiderIcon(cx - 11, cy + 8, 0.4, {}) +
        spiderIcon(cx + 9, cy + 1, 0.72, { large: true });
    } else if (kind === 'eatPetal') {
      s += flowerIcon(cx, cy + 2, 0.85) + crossMark(cx + 10, cy - 8, 4.5);
    } else if (kind === 'sipNectar') {
      s += flowerIcon(cx + 6, cy + 4, 0.8) + mudWasp(cx - 8, cy - 6, 0.46, {});
    } else if (kind === 'huntFlower') {
      s += flowerIcon(cx - 8, cy + 4, 0.7) + spiderIcon(cx + 9, cy, 0.5, {});
    } else if (kind === 'wrongPrey') {
      s += caterpillarIcon(cx, cy, 0.72) + crossMark(cx + 11, cy - 10, 4.5);
    } else if (kind === 'otherKind') {
      s += potterNest(cx - 8, cy + 2, 0.8) + caterpillarIcon(cx + 10, cy + 6, 0.56);
    } else if (kind === 'oldReused') {
      s += spiderIcon(cx - 11, cy, 0.46, {}) + KL.svg.arrow(cx - 2, cy, cx + 6, cy, SLATE, 2.2) + caterpillarIcon(cx + 12, cy, 0.42);
    } else if (kind === 'getMud') {
      s += oval(cx, cy + 12, 16, 4.5, WATER, SURF) + mudWasp(cx, cy - 3, 0.52, { mudBall: true });
    } else if (kind === 'findWorm') {
      s += oval(cx, cy + 10, 16, 5, WATER, SURF) + path('M' + (cx - 8) + ',' + (cy - 4) + ' Q' + cx + ',' + (cy - 12) + ' ' + (cx + 8) + ',' + (cy - 4), '#f43f5e', 3, ' stroke-linecap="round"');
    } else if (kind === 'bathCool') {
      s += oval(cx, cy + 8, 16, 6, WATER, SURF) + dot(cx - 6, cy - 8, 3, SURF) + dot(cx + 6, cy - 6, 3, SURF);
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
    if (c.game === 'emerge') {
      s += drawEmergeEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawEmergeResult(c.answer);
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
    KL.ui.addStyle('b8-mud-wasp-w', '.b8mw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8mw .wk-seg{flex-wrap:wrap}.b8mw .wk-seg button{min-height:46px;min-width:48px}.b8mw .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8mw'), redraw = [];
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
    marks: marks, EMERGE_CASES: EMERGE_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, poly: poly,
      mudWasp: mudWasp, spiderIcon: spiderIcon, mudNest: mudNest,
      larvaIcon: larvaIcon, cocoonIcon: cocoonIcon, flowerIcon: flowerIcon,
      potterNest: potterNest, caterpillarIcon: caterpillarIcon,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-mud-wasp/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
