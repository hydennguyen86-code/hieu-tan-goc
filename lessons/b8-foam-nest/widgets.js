/* Widget for b8-foam-nest: (1) whether a supposed foam nest (baseline 4 days moist) stays
 * moist longer than 4 days, stays about the same, or dries faster than 4 days after one change:
 * light drizzle and humid air all week; dry wind blowing all day; harsh midday sun on the nest;
 * a different person counting days; taping a numbered paper on the trunk; deep shade from thick
 * leaves; (2) reading six real-world clues around treefrog foam nests: yellowed foam ball;
 * tiny tadpoles swimming right below; round toe pads on a treefrog; several males on one foam
 * ball; loud croaking after rain at night; every nest overhanging water.
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (ngày|giờ|tuần|trứng|con|ổ|câu|cây|m|cm|°C|muỗng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (days?|hours?|weeks?|eggs?|tadpoles?|nests?|cases?|trees?|m|cm|°C|spoons?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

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
    SKY = '#e0f2fe', WATER = '#7dd3fc', SURF = '#0284c7', BLUE = '#1d4ed8',
    GREEN = '#15803d', LEAF = '#22c55e', DARK_LEAF = '#166534',
    BARK = '#78350f', DIRT = '#d6b38c',
    FROG = '#ca8a04', FROG_DARK = '#854d0e', EGG = '#fef08a',
    FOAM = '#ffffff', FOAM_STROKE = '#94a3b8', FOAM_OLD = '#fef3c7',
    RED = '#dc2626', AMBER = '#d97706', SUN = '#facc15';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.3) + '"' : '') + '/>';
  }
  function oval(cx, cy, rx, ry, fill, stroke, deg) {
    var tr = deg ? ' transform="rotate(' + r1(deg) + ' ' + r1(cx) + ' ' + r1(cy) + ')"' : '';
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) +
      '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + tr + '/>';
  }

  /** Brown branch with green leaves. */
  function leafyBranch(x1, y1, x2, y2, w) {
    var out = path('M' + r1(x1) + ',' + r1(y1) + ' L' + r1(x2) + ',' + r1(y2), BARK, w || 4, ' stroke-linecap="round"');
    var mx = (x1 + x2) * 0.5, my = (y1 + y2) * 0.5;
    out += oval(x1 + (x2 - x1) * 0.25, y1 - 10, 12, 6, LEAF, DARK_LEAF, -20) +
      oval(mx, my - 11, 13, 6.5, GREEN, DARK_LEAF, 15) +
      oval(x2 - 6, y2 - 9, 11, 5.5, LEAF, DARK_LEAF, -25);
    return out;
  }

  /** White bubble cluster foam nest on a branch.
   *  opts: { yellow, eggs, melting, cutout } */
  function foamNest(cx, cy, s, opts) {
    var k = s || 1, o = opts || {};
    var fill = o.yellow ? FOAM_OLD : FOAM;
    var st = o.yellow ? AMBER : FOAM_STROKE;
    var bubbles = [
      [-12, -4, 11], [12, -4, 11], [-8, 10, 11], [8, 10, 11],
      [0, -12, 11], [0, 14, 10], [-14, 5, 9], [14, 5, 9], [0, 2, 14]
    ];
    var out = '';
    bubbles.forEach(function (b) {
      out += dot(cx + b[0] * k, cy + b[1] * k, b[2] * k, fill, st, r1(1.3 * k));
    });
    /* Inner light bubble highlights */
    out += dot(cx - 5 * k, cy - 5 * k, 4.2 * k, fill, '#cbd5e1', r1(0.9 * k)) +
      dot(cx + 6 * k, cy + 4 * k, 4.8 * k, fill, '#cbd5e1', r1(0.9 * k)) +
      dot(cx - 2 * k, cy + 8 * k, 3.6 * k, fill, '#cbd5e1', r1(0.9 * k));
    if (o.eggs) {
      [[-5, -2], [3, -4], [-1, 4], [6, 3], [-7, 5], [1, -7]].forEach(function (p) {
        out += dot(cx + p[0] * k, cy + p[1] * k, 2.3 * k, EGG, AMBER, r1(0.8 * k));
      });
    }
    if (o.melting) {
      out += path('M' + r1(cx - 5 * k) + ',' + r1(cy + 20 * k) + ' V' + r1(cy + 34 * k) +
        ' M' + r1(cx + 4 * k) + ',' + r1(cy + 22 * k) + ' V' + r1(cy + 38 * k),
        FOAM_STROKE, r1(2 * k), ' stroke-dasharray="3 3" stroke-linecap="round"');
    }
    return out;
  }

  /** Yellow-brown treefrog with long hind legs and round toe pads.
   *  opts: { flip, calling, kick } */
  function treeFrog(cx, cy, s, opts) {
    var k = s || 1, o = opts || {}, dir = o.flip ? -1 : 1;
    var out = '';
    /* Long folded hind leg with round toe pads */
    var lx = cx - dir * 8 * k, ly = cy + 6 * k;
    out += path(
      'M' + r1(cx - dir * 4 * k) + ',' + r1(cy + 2 * k) +
      ' L' + r1(lx - dir * 10 * k) + ',' + r1(ly - 2 * k) +
      ' L' + r1(lx - dir * (o.kick ? 18 : 2) * k) + ',' + r1(ly + (o.kick ? 8 : 7) * k),
      FROG_DARK, r1(3.2 * k), ' stroke-linecap="round" stroke-linejoin="round"'
    );
    var px = lx - dir * (o.kick ? 18 : 2) * k, py = ly + (o.kick ? 8 : 7) * k;
    out += dot(px, py, 2.3 * k, FROG, FROG_DARK, r1(0.9 * k)) +
      dot(px + dir * 3 * k, py + 1 * k, 2.1 * k, FROG, FROG_DARK, r1(0.9 * k));
    /* Front leg + round toe pad */
    out += path('M' + r1(cx + dir * 6 * k) + ',' + r1(cy + 3 * k) + ' L' + r1(cx + dir * 12 * k) + ',' + r1(cy + 11 * k),
      FROG_DARK, r1(2.4 * k), ' stroke-linecap="round"') +
      dot(cx + dir * 13 * k, cy + 12 * k, 2.3 * k, FROG, FROG_DARK, r1(0.9 * k));
    /* Body */
    out += oval(cx, cy, 11 * k, 7.2 * k, FROG, FROG_DARK, -12 * dir);
    /* Head & bulging eye */
    var hx = cx + dir * 9 * k, hy = cy - 4 * k;
    out += oval(hx, hy, 6.2 * k, 5 * k, FROG, FROG_DARK) +
      dot(hx + dir * 1.5 * k, hy - 3.2 * k, 2.4 * k, '#ffffff', INK, r1(0.9 * k)) +
      dot(hx + dir * 2.1 * k, hy - 3.2 * k, 1.1 * k, INK);
    if (o.calling) {
      out += dot(hx + dir * 3 * k, hy + 4 * k, 4.5 * k, '#fef08a', AMBER, r1(1.1 * k)) +
        path('M' + r1(hx + dir * 11 * k) + ',' + r1(hy - 4 * k) + ' Q' + r1(hx + dir * 15 * k) + ',' + r1(hy) + ' ' + r1(hx + dir * 11 * k) + ',' + r1(hy + 4 * k),
          SURF, r1(1.6 * k), ' stroke-linecap="round"');
    }
    return out;
  }

  /** Black dot with wiggly tail (tadpole). */
  function tadpole(cx, cy, s, flip) {
    var k = s || 1, dir = flip ? -1 : 1;
    return path('M' + r1(cx - dir * 3 * k) + ',' + r1(cy) +
      ' Q' + r1(cx - dir * 9 * k) + ',' + r1(cy - 3 * k) + ' ' + r1(cx - dir * 14 * k) + ',' + r1(cy + 1 * k),
      INK, r1(1.8 * k), ' stroke-linecap="round"') +
      oval(cx, cy, 3.8 * k, 2.8 * k, INK, null);
  }

  /** Blue pond strip at bottom of a scene. */
  function pondStrip(x, y, w, h) {
    return rect(x, y, w, h, WATER, null, 0, 4) +
      path('M' + r1(x) + ',' + r1(y) + ' H' + r1(x + w), SURF, 2.4) +
      path('M' + r1(x + 14) + ',' + r1(y + h * 0.5) + ' Q' + r1(x + w * 0.35) + ',' + r1(y + h * 0.36) + ' ' + r1(x + w * 0.65) + ',' + r1(y + h * 0.5),
        SURF, 1.6, ' stroke-linecap="round"');
  }

  function sunIcon(cx, cy, r) {
    var out = dot(cx, cy, r, SUN, AMBER, 1.4);
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      out += path('M' + r1(cx + Math.cos(a) * (r + 3)) + ',' + r1(cy + Math.sin(a) * (r + 3)) +
        ' L' + r1(cx + Math.cos(a) * (r + 7)) + ',' + r1(cy + Math.sin(a) * (r + 7)), AMBER, 1.8, ' stroke-linecap="round"');
    }
    return out;
  }

  function windLines(x, y, w, count) {
    var n = count || 2, out = '';
    for (var i = 0; i < n; i++) {
      var yy = y + i * 12;
      out += path('M' + r1(x) + ',' + r1(yy) + ' H' + r1(x + w - 6) +
        ' Q' + r1(x + w) + ',' + r1(yy) + ' ' + r1(x + w) + ',' + r1(yy - 5),
        SURF, 2.2, ' stroke-linecap="round"');
    }
    return out;
  }

  function fishIcon(cx, cy, s, flip) {
    var k = s || 1, dir = flip ? -1 : 1;
    return oval(cx, cy, 10 * k, 5.5 * k, '#f97316', LINE) +
      '<polygon points="' + r1(cx - dir * 9 * k) + ',' + r1(cy) + ' ' +
      r1(cx - dir * 16 * k) + ',' + r1(cy - 5 * k) + ' ' +
      r1(cx - dir * 16 * k) + ',' + r1(cy + 5 * k) + '" fill="#f97316" stroke="' + LINE + '" stroke-width="1.2"/>' +
      dot(cx + dir * 5 * k, cy - 1 * k, 1.3 * k, INK);
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Stays moist longer or dries faster? Answers: [0, 2, 2, 1, 1, 0] ---------- */
  var MOIST_OPTS = [
    q('Còn ẩm lâu hơn 4 ngày', 'Moist over 4 days'),
    q('Gần như vẫn thế', 'Stays about the same'),
    q('Khô mau hơn 4 ngày', 'Dries under 4 days')
  ];
  function mCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'moist', kind: kind, tag: tag, keys: [0, 1, 2], opts: MOIST_OPTS, answer: answer, ask: ask, why: why };
  }
  var MOIST_CASES = [
    mCase('m1', 'drizzle', q('mưa phùn, ẩm cả tuần', 'drizzle, humid week'), 0,
      q('Giả sử một ổ bọt mẫu treo dưới tán cây giữ ẩm được 4 ngày. Nếu cả tuần đó trời mưa phùn nhẹ và không khí rất ẩm thì ổ bọt ra sao?',
        'Suppose a sample foam nest under tree shade stays moist for 4 days. If light drizzle and very humid air last all week, how does the nest fare?'),
      q('Không khí ẩm làm nước trong bọt bay hơi chậm lại hẳn nên ổ còn ẩm lâu hơn 4 ngày.',
        'Very humid air slows water loss from the foam, so the nest stays moist longer than 4 days.')),
    mCase('m2', 'dryWind', q('gió khô thổi suốt ngày', 'dry wind all day'), 2,
      q('Giả sử ổ bọt mẫu giữ ẩm được 4 ngày. Nếu một đợt gió khô thổi liên tục suốt cả ngày qua cành cây có ổ thì ổ bọt ra sao?',
        'Suppose the sample foam nest stays moist for 4 days. If dry wind blows steadily all day across the nest branch, how does it fare?'),
      q('Gió khô cuốn hơi nước đi rất nhanh nên ổ bọt mất nước và khô mau hơn 4 ngày.',
        'Dry wind carries water vapour away rapidly, so the nest loses water and dries faster than 4 days.')),
    mCase('m3', 'harshSun', q('nắng gắt rọi thẳng ổ', 'harsh sun hits nest'), 2,
      q('Giả sử ổ bọt mẫu giữ ẩm được 4 ngày trong bóng râm. Nếu cành che bị gãy khiến nắng gắt buổi trưa rọi thẳng vào ổ thì ổ bọt ra sao?',
        'Suppose the sample nest stays moist for 4 days in shade. If the shading branch breaks and harsh midday sun hits the nest directly, how does it fare?'),
      q('Nắng gắt làm ổ nóng lên và bay hơi nhanh hơn nhiều nên ổ khô mau hơn 4 ngày.',
        'Harsh sun warms the nest and speeds up evaporation, so it dries faster than 4 days.')),
    mCase('m4', 'newCounter', q('đổi người đếm ngày', 'change day counter'), 1,
      q('Giả sử ổ bọt mẫu giữ ẩm được 4 ngày. Thay vì bạn Lan đứng từ xa ghi chép, nay anh Hùng đứng từ xa đếm ngày hộ. Ổ bọt ra sao?',
        'Suppose the sample nest stays moist for 4 days. Instead of Lan recording from afar, Hung counts the days from afar. How does the nest fare?'),
      q('Đổi người đứng xa quan sát không làm đổi nắng, gió hay độ ẩm quanh ổ, nên thời gian giữ ẩm gần như vẫn thế.',
        'Changing who watches from afar alters neither sun, wind nor humidity, so moisture time stays about the same.')),
    mCase('m5', 'paperTag', q('dán giấy số ở thân cây', 'tape number on trunk'), 1,
      q('Giả sử ổ bọt mẫu giữ ẩm được 4 ngày. Người lớn dán một mẩu giấy đánh số nhỏ ở gốc thân cây rồi đi xa. Ổ bọt ra sao?',
        'Suppose the sample nest stays moist for 4 days. An adult tapes a small numbered paper slip on the lower trunk and steps back. How does the nest fare?'),
      q('Mẩu giấy nhỏ ở gốc thân không tác động tới ánh nắng, gió hay độ ẩm quanh ổ, nên thời gian giữ ẩm gần như vẫn thế.',
        'A small paper slip on the trunk does not change sun, wind or humidity at the nest, so it stays about the same.')),
    mCase('m6', 'deepShade', q('tán lá rậm che kín', 'deep shade of leaves'), 0,
      q('Giả sử ổ bọt mẫu giữ ẩm được 4 ngày ở nơi nắng nhẹ. Nếu ổ nằm sâu dưới tán lá rậm rạp chắn nắng và gió thì ổ bọt ra sao?',
        'Suppose the sample nest stays moist for 4 days in light sun. If the nest sits under dense leaves blocking sun and wind, how does it fare?'),
      q('Tán lá rậm che bớt nắng và chắn gió làm nước bay hơi chậm hơn nên ổ còn ẩm lâu hơn 4 ngày.',
        'Dense shade blocks sunlight and wind, slowing evaporation so the nest stays moist longer than 4 days.'))
  ];

  /* ---------- Game 2: What does this clue say? Answers: [2, 0, 0, 1, 1, 2] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['freshBall', q('bọt vừa mới đẻ', 'just freshly laid')],
      ['soapFoam', q('bọt xà bông rửa', 'dish soap foam')],
      ['olderNest', q('ổ đẻ nhiều ngày', 'not freshly laid')]
    ], 2,
      q('Trên nhánh cây có cục bọt đã ngả màu vàng nâu nhạt, không còn trắng tinh như bông. Dấu này nói gì?',
        'A foam ball on a branch has turned pale yellow-brown instead of bright white. What does this clue say?'),
      q('Ổ bọt mới đánh còn trắng tinh; để qua nhiều ngày ngoài trời ổ ngả vàng dần, tức là không phải ổ vừa mới đẻ (Ý C).',
        'Freshly whipped foam is bright white; yellowing over days shows the nest was not freshly laid (Choice C).')),
    cCase('u2', [
      ['alreadyDrop', q('một số đã rớt', 'some fell down')],
      ['fishEggs', q('cá vừa đẻ trứng', 'fish laid eggs')],
      ['frogClimb', q('ếch lặn dưới đáy', 'frog dived down')]
    ], 0,
      q('Ngay bên dưới một cục bọt đang mềm rã có nhiều chấm đen có đuôi bơi lội trong vũng nước. Dấu này nói gì?',
        'Right beneath a softening foam ball, many tiny black tailed swimmers dart in the puddle. What does this clue say?'),
      q('Trứng trong bọt đã nở thành nòng nọc và một số con đã rớt xuống nước bơi đi (Ý A).',
        'Eggs inside have hatched into tadpoles and some have already dropped into the water below (Choice A).')),
    cCase('u3', [
      ['gripLeaf', q('bám lá, cành', 'grip leaves')],
      ['digSoil', q('đào hang đất', 'dig burrows')],
      ['swimFast', q('bơi ở biển', 'swim at sea')]
    ], 0,
      q('Nhìn gần bàn chân con ếch đậu trên bụi cây ven ao thấy đầu mỗi ngón đều phình tròn như miếng hút nhỏ. Dấu này nói gì?',
        'Each toe tip of a frog perched in pondside bushes ends in a small round pad. What does this clue say?'),
      q('Đầu ngón tròn giúp ếch cây bám chắc vào mặt lá trơn và cành nhỏ khi leo lên cao làm ổ (Ý A).',
        'Round toe pads help treefrogs grip smooth leaves and slender twigs when climbing up to nest (Choice A).')),
    cCase('u4', [
      ['eatEggs', q('tới ăn trứng', 'eat the eggs')],
      ['fertilize', q('cùng thụ tinh', 'fertilize eggs')],
      ['sleepRest', q('ngủ trên cây', 'nap in tree')]
    ], 1,
      q('Đêm mưa, quanh một cục bọt trắng trên cành có tới ba bốn con ếch đực bám sát cùng lúc. Dấu này nói gì?',
        'On a rainy night, three or four male frogs cling together around one white foam ball. What does this clue say?'),
      q('Nhiều con đực cùng bám vào một ổ để tranh nhau thụ tinh cho số trứng con cái đang đẻ (Ý B).',
        'Several males crowd onto one foam nest together, all trying to fertilize the eggs being laid (Choice B).')),
    cCase('u5', [
      ['rainStop', q('gọi tạnh mưa', 'call dry sky')],
      ['callMate', q('gọi ghép đôi', 'call females')],
      ['scareFish', q('dọa cá ao', 'scare fish')]
    ], 1,
      q('Sau cơn mưa rào buổi tối, quanh bờ ao vang lên tiếng ếch kêu râm ran suốt nhiều giờ. Dấu này nói gì?',
        'After an evening rain shower, loud frog croaking rings around the pond edge for hours. What does this clue say?'),
      q('Trời mưa ẩm thuận lợi cho việc đẻ trứng nên ếch đực kêu lớn để gọi ếch cái tới ghép đôi (Ý B).',
        'Humid rainy nights suit egg-laying, so males croak loudly to call females to mate (Choice B).')),
    cCase('u6', [
      ['avoidAnt', q('tránh kiến bò', 'hide from ants')],
      ['drinkWater', q('uống nước ao', 'drink pond')],
      ['dropWater', q('rớt xuống nước', 'drop to water')]
    ], 2,
      q('Đi quanh một ao nhỏ, thấy hầu hết các cục bọt trắng đều treo trên nhánh cây chìa ra mặt nước. Dấu này nói gì?',
        'Around a small pond, almost every white foam ball hangs on branches reaching out over water. What does this clue say?'),
      q('Treo ngay trên mặt nước giúp khi bọt rã ra, nòng nọc rớt thẳng xuống nước chứ không rơi lên bờ khô (Ý C).',
        'Hanging right over water lets tadpoles drop straight into the pond instead of onto dry land (Choice C).'))
  ];

  var GAMES = [
    {
      id: 'moist', task: 'b8he-t1',
      name: q('Ổ còn ẩm lâu hơn hay mau khô hơn?', 'Stays moist longer or dries faster?'),
      rule: q('Mỗi câu giả sử đổi một chi tiết so với ổ bọt mẫu (giữ ẩm được 4 ngày). Con đoán ổ còn ẩm lâu hơn, gần như vẫn thế hay khô mau hơn.',
        'Each case changes one condition from a supposed foam nest (moist for 4 days). Guess whether it stays moist longer, stays about the same, or dries faster.'),
      cases: MOIST_CASES
    },
    {
      id: 'clue', task: 'b8he-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thực tế quanh ổ bọt ếch cây rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each real-world clue around treefrog foam nests, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawMoistEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the condition, NEVER the outcome */
    var s = rect(18, 18, 164, 144, SKY, LINE, 2, 10) +
      pondStrip(20, 126, 160, 34) +
      leafyBranch(26, 76, 146, 78, 4.2) +
      foamNest(104, 86, 0.88, { eggs: true });
    if (kind === 'drizzle') {
      s += path('M44,30 L40,46 M74,28 L70,44 M104,30 L100,46 M134,28 L130,44 M160,32 L156,48', SURF, 2, ' stroke-linecap="round"');
    } else if (kind === 'dryWind') {
      s += windLines(26, 36, 56, 3);
    } else if (kind === 'harshSun') {
      s += sunIcon(154, 42, 11);
    } else if (kind === 'newCounter') {
      s += dot(46, 104, 6, '#fcd34d', LINE) + rect(38, 110, 16, 14, BLUE, LINE, 1.2, 3);
    } else if (kind === 'paperTag') {
      s += path('M32,126 V74', BARK, 6) + rect(25, 96, 14, 16, '#ffffff', LINE, 1.4, 2) + path('M28,104 H36', SLATE, 1.8);
    } else if (kind === 'deepShade') {
      s += oval(70, 42, 34, 16, DARK_LEAF, LINE) + oval(126, 40, 36, 17, GREEN, LINE) + oval(98, 34, 30, 14, LEAF, DARK_LEAF);
    }
    return s;
  }

  function drawMoistResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var bg = ans === 0 ? '#f0fdf4' : ans === 2 ? '#fef2f2' : '#ffffff';
    var bd = ans === 0 ? GREEN : ans === 2 ? RED : LINE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      leafyBranch(236, 62, 326, 62, 3.6);
    if (ans === 0) {
      s += foamNest(284, 78, 1.05, { eggs: true }) +
        KL.svg.arrow(352, 116, 352, 54, GREEN, 5) +
        checkMark(352, 140);
    } else if (ans === 1) {
      s += foamNest(284, 78, 1.05, { eggs: true }) +
        path('M334,82 H368 M334,98 H368', BLUE, 4.5, ' stroke-linecap="round"');
    } else {
      s += foamNest(284, 78, 0.85, { yellow: true }) +
        KL.svg.arrow(352, 54, 352, 116, RED, 5) +
        crossMark(352, 140, 8);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'freshBall') {
      s += foamNest(cx, cy, 0.56, {});
    } else if (kind === 'soapFoam') {
      s += dot(cx - 8, cy - 4, 7, '#e0f2fe', SURF) + dot(cx + 7, cy + 4, 8, '#e0f2fe', SURF) + dot(cx + 4, cy - 9, 5, '#e0f2fe', SURF);
    } else if (kind === 'olderNest') {
      s += foamNest(cx, cy, 0.56, { yellow: true });
    } else if (kind === 'alreadyDrop') {
      s += pondStrip(cx - 20, cy + 4, 40, 14) + tadpole(cx - 4, cy + 11, 0.7, false) + tadpole(cx + 10, cy + 12, 0.7, true) + foamNest(cx, cy - 10, 0.4, {});
    } else if (kind === 'fishEggs') {
      s += pondStrip(cx - 20, cy - 6, 40, 24) + fishIcon(cx + 2, cy + 6, 0.72, false);
    } else if (kind === 'frogClimb') {
      s += pondStrip(cx - 20, cy - 4, 40, 22) + treeFrog(cx, cy + 6, 0.52, {});
    } else if (kind === 'gripLeaf') {
      s += oval(cx, cy + 6, 16, 8, LEAF, DARK_LEAF, -15) + treeFrog(cx, cy - 2, 0.58, {});
    } else if (kind === 'digSoil') {
      s += rect(cx - 20, cy + 4, 40, 14, DIRT, null, 0, 2) + oval(cx, cy + 6, 10, 6, BARK, LINE);
    } else if (kind === 'swimFast') {
      s += pondStrip(cx - 20, cy - 8, 40, 26) + windLines(cx - 14, cy + 2, 26, 2);
    } else if (kind === 'eatEggs') {
      s += foamNest(cx, cy, 0.5, { eggs: true }) + crossMark(cx + 12, cy - 10, 5);
    } else if (kind === 'fertilize') {
      s += foamNest(cx, cy + 4, 0.46, { eggs: true }) + treeFrog(cx - 10, cy - 8, 0.42, {}) + treeFrog(cx + 10, cy - 8, 0.42, { flip: true });
    } else if (kind === 'sleepRest') {
      s += sunIcon(cx + 10, cy - 10, 5) + treeFrog(cx - 4, cy + 6, 0.48, {});
    } else if (kind === 'rainStop') {
      s += sunIcon(cx + 6, cy - 8, 6) + path('M' + (cx - 14) + ',' + (cy - 6) + ' L' + (cx - 16) + ',' + (cy + 8), SURF, 2);
    } else if (kind === 'callMate') {
      s += treeFrog(cx - 4, cy + 2, 0.62, { calling: true });
    } else if (kind === 'scareFish') {
      s += pondStrip(cx - 20, cy + 2, 40, 16) + fishIcon(cx + 4, cy + 10, 0.65, true);
    } else if (kind === 'avoidAnt') {
      s += dot(cx - 6, cy + 4, 3, INK) + dot(cx, cy + 4, 2.5, INK) + dot(cx + 6, cy + 4, 3.5, INK) + crossMark(cx, cy - 8, 4.5);
    } else if (kind === 'drinkWater') {
      s += pondStrip(cx - 20, cy + 6, 40, 12) + sunIcon(cx + 12, cy - 10, 5);
    } else if (kind === 'dropWater') {
      s += pondStrip(cx - 20, cy + 6, 40, 12) + foamNest(cx, cy - 10, 0.42, {}) + KL.svg.arrow(cx, cy - 2, cx, cy + 8, SURF, 2.6);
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
    if (c.game === 'moist') {
      s += drawMoistEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawMoistResult(c.answer);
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
    KL.ui.addStyle('b8-foam-nest-w', '.b8he .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8he .wk-seg{flex-wrap:wrap}.b8he .wk-seg button{min-height:46px;min-width:48px}.b8he .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8he'), redraw = [];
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
    marks: marks, MOIST_CASES: MOIST_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval,
      leafyBranch: leafyBranch, foamNest: foamNest, treeFrog: treeFrog,
      tadpole: tadpole, pondStrip: pondStrip, sunIcon: sunIcon,
      windLines: windLines, fishIcon: fishIcon,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-foam-nest/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
