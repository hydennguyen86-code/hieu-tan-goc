/* Widget for c8-banana-blossom: (1) whether a freshly cut apple slice (supposed sample, bare on
 * a plate at 25 °C) browns faster, about the same, or slower after one change: brushing lemon
 * water on the cut face, mashing the cut face with a spoon, mincing into tiny bits, switching
 * from a white ceramic plate to a blue one, sticking a name slip under the plate, chilling the
 * plate in the fridge;
 * (2) reading six real-world clues about enzymatic browning (peeled potato staying white under
 * water then darkening when lifted, scraping a thin brown surface off an apple to find pale flesh
 * underneath, a lemon-juice streak staying pale where it touched, two apple cultivars browning at
 * different speeds, an orange slice barely browning, a lemon-brushed slice darkening after half a
 * day).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|g|phút|giờ|ngày|câu|lát|cách|ngăn)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|g|min|minutes?|hours?|days?|cases?|slices?|ways?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706', YELLOW = '#fde047',
    LEMON = '#facc15', LEMON_RING = '#ca8a04',
    FLESH = '#fef9c3', FLESH_LIGHT = '#fefce8',
    BROWN_LIGHT = '#d97706', BROWN = '#92400e', BROWN_DARK = '#451a03',
    BLOSSOM = '#881337', BLOSSOM_LIGHT = '#be123c',
    ORANGE = '#fb923c', ORANGE_SKIN = '#ea580c';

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

  /** Pointed purple-red banana blossom bud */
  function blossomBud(cx, cy, s) {
    var k = s || 1;
    var d1 = 'M' + r1(cx) + ',' + r1(cy - 34 * k) +
      ' Q' + r1(cx + 22 * k) + ',' + r1(cy - 6 * k) + ' ' + r1(cx + 15 * k) + ',' + r1(cy + 24 * k) +
      ' Q' + r1(cx) + ',' + r1(cy + 34 * k) + ' ' + r1(cx - 15 * k) + ',' + r1(cy + 24 * k) +
      ' Q' + r1(cx - 22 * k) + ',' + r1(cy - 6 * k) + ' ' + r1(cx) + ',' + r1(cy - 34 * k) + ' Z';
    var d2 = 'M' + r1(cx) + ',' + r1(cy - 28 * k) +
      ' Q' + r1(cx + 11 * k) + ',' + r1(cy - 2 * k) + ' ' + r1(cx + 7 * k) + ',' + r1(cy + 26 * k);
    var d3 = 'M' + r1(cx) + ',' + r1(cy - 28 * k) +
      ' Q' + r1(cx - 11 * k) + ',' + r1(cy - 2 * k) + ' ' + r1(cx - 7 * k) + ',' + r1(cy + 26 * k);
    return '<path d="' + d1 + '" fill="' + BLOSSOM + '" stroke="' + LINE + '" stroke-width="' + r1(1.5 * k) + '"/>' +
      path(d2, BLOSSOM_LIGHT, r1(1.6 * k)) + path(d3, BLOSSOM_LIGHT, r1(1.6 * k)) +
      rect(cx - 4 * k, cy + 26 * k, 8 * k, 9 * k, '#4d7c0f', LINE, r1(1.1 * k), r1(2 * k));
  }

  /** Curved thin banana blossom shreds (pale or dark) */
  function blossomShreds(cx, cy, s, dark) {
    var k = s || 1, col = dark ? BROWN_DARK : '#f5f0d6', rim = dark ? '#1c1917' : '#a16207';
    var out = '';
    [[-16, -8, -14], [-4, -14, 10], [10, -6, 20], [-12, 6, 8], [4, 8, -12], [14, 4, 24]].forEach(function (a) {
      var x = cx + a[0] * k, y = cy + a[1] * k;
      out += '<path d="M' + r1(x - 10 * k) + ',' + r1(y + 4 * k) + ' Q' + r1(x) + ',' + r1(y - 8 * k) + ' ' + r1(x + 11 * k) + ',' + r1(y + 2 * k) +
        '" fill="none" stroke="' + rim + '" stroke-width="' + r1(3.6 * k) + '" stroke-linecap="round"/>' +
        '<path d="M' + r1(x - 10 * k) + ',' + r1(y + 4 * k) + ' Q' + r1(x) + ',' + r1(y - 8 * k) + ' ' + r1(x + 11 * k) + ',' + r1(y + 2 * k) +
        '" fill="none" stroke="' + col + '" stroke-width="' + r1(2 * k) + '" stroke-linecap="round"/>';
    });
    return out;
  }

  /** Half-moon apple slice. brown: 0 (pale), 1 (light brown), 2 (dark brown). opts: { streak, bruised, minced } */
  function appleSlice(cx, cy, s, brown, opts) {
    var k = s || 1, o = opts || {};
    var fill = brown === 2 ? BROWN : brown === 1 ? '#d4a373' : FLESH;
    if (o.minced) {
      var out = '';
      [[-18, -6], [-6, -12], [8, -8], [18, -2], [-14, 8], [-2, 6], [10, 10], [-20, 2], [2, -2]].forEach(function (p, i) {
        out += rect(cx + p[0] * k - 4 * k, cy + p[1] * k - 3 * k, 8 * k, 6 * k, fill, i % 3 === 0 ? RED : LINE, r1(1.1 * k), r1(2 * k));
      });
      return out;
    }
    var r = 26 * k;
    var dSkin = 'M' + r1(cx - r) + ',' + r1(cy) + ' A' + r1(r) + ',' + r1(r) + ' 0 0,0 ' + r1(cx + r) + ',' + r1(cy) + ' Z';
    var rIn = 22.5 * k;
    var dFlesh = 'M' + r1(cx - rIn) + ',' + r1(cy) + ' A' + r1(rIn) + ',' + r1(rIn) + ' 0 0,0 ' + r1(cx + rIn) + ',' + r1(cy) + ' Z';
    var res = '<path d="' + dSkin + '" fill="' + RED + '" stroke="' + LINE + '" stroke-width="' + r1(1.5 * k) + '"/>' +
      '<path d="' + dFlesh + '" fill="' + fill + '" stroke="' + LINE + '" stroke-width="' + r1(1.1 * k) + '"/>' +
      dot(cx - 4 * k, cy + 7 * k, 2 * k, BROWN_DARK) + dot(cx + 4 * k, cy + 7 * k, 2 * k, BROWN_DARK);
    if (o.bruised) {
      res += oval(cx, cy + 12 * k, 13 * k, 6 * k, BROWN_LIGHT, BROWN, -8) +
        path('M' + r1(cx - 10 * k) + ',' + r1(cy + 10 * k) + ' L' + r1(cx + 10 * k) + ',' + r1(cy + 14 * k) +
          ' M' + r1(cx - 8 * k) + ',' + r1(cy + 15 * k) + ' L' + r1(cx + 8 * k) + ',' + r1(cy + 9 * k), BROWN_DARK, r1(1.2 * k));
    }
    if (o.streak) {
      res += path('M' + r1(cx - 6 * k) + ',' + r1(cy + 2 * k) + ' Q' + r1(cx - 2 * k) + ',' + r1(cy + 12 * k) + ' ' + r1(cx + 3 * k) + ',' + r1(cy + 20 * k),
        FLESH_LIGHT, r1(6 * k), ' stroke-linecap="round"');
    }
    return res;
  }

  /** Lemon slice icon */
  function lemonSlice(cx, cy, s) {
    var k = s || 1, r = 13 * k;
    var out = dot(cx, cy, r, LEMON, LEMON_RING) + dot(cx, cy, r * 0.82, '#fef08a', LEMON_RING);
    [0, 60, 120].forEach(function (deg) {
      var a = deg * Math.PI / 180;
      out += path('M' + r1(cx - Math.cos(a) * r * 0.78) + ',' + r1(cy - Math.sin(a) * r * 0.78) +
        ' L' + r1(cx + Math.cos(a) * r * 0.78) + ',' + r1(cy + Math.sin(a) * r * 0.78), LEMON_RING, r1(1 * k));
    });
    return out + dot(cx, cy, 2 * k, '#ffffff');
  }

  /** Water basin with optional floating lemon slices and shreds */
  function waterBasin(cx, cy, s, opts) {
    var k = s || 1, o = opts || {};
    var w = 68 * k, h = 28 * k;
    var out = '<path d="M' + r1(cx - w / 2) + ',' + r1(cy - h / 2) +
      ' L' + r1(cx - w * 0.38) + ',' + r1(cy + h / 2) +
      ' H' + r1(cx + w * 0.38) + ' L' + r1(cx + w / 2) + ',' + r1(cy - h / 2) + ' Z" fill="#cbd5e1" stroke="' + LINE + '" stroke-width="' + r1(1.6 * k) + '"/>' +
      oval(cx, cy - h / 2, w / 2, 7.5 * k, o.lemon ? '#fef9c3' : WATER, SURF);
    if (o.shreds) out += blossomShreds(cx, cy - h / 2, 0.58 * k, !!o.dark);
    if (o.lemon) out += lemonSlice(cx - 16 * k, cy - h / 2, 0.52 * k) + lemonSlice(cx + 17 * k, cy - h / 2 + 1 * k, 0.48 * k);
    return out;
  }

  /** Brick-like plant cell diagram: intact (phenol & enzyme in 2 separate compartments) or torn (mixed + O2) */
  function cellBox(x, y, w, h, torn) {
    var out = rect(x, y, w, h, torn ? '#fef3c7' : '#f8fafc', LINE, 1.8, 5);
    if (!torn) {
      /* Inner dividing wall */
      out += path('M' + r1(x + w / 2) + ',' + r1(y + 3) + ' V' + r1(y + h - 3), SLATE, 1.6, ' stroke-dasharray="4 3"');
      /* Left: phenol dots (purple) */
      out += dot(x + w * 0.22, y + h * 0.36, 3.2, '#7c3aed') + dot(x + w * 0.32, y + h * 0.68, 3.2, '#7c3aed');
      /* Right: enzyme dots (teal) */
      out += dot(x + w * 0.7, y + h * 0.34, 3.4, '#0d9488') + dot(x + w * 0.78, y + h * 0.66, 3.4, '#0d9488');
    } else {
      /* Torn top opening */
      out += path('M' + r1(x + w * 0.2) + ',' + r1(y) + ' L' + r1(x + w * 0.35) + ',' + r1(y + 6) +
        ' L' + r1(x + w * 0.52) + ',' + r1(y - 2) + ' L' + r1(x + w * 0.7) + ',' + r1(y + 6) + ' L' + r1(x + w * 0.82) + ',' + r1(y),
        RED, 2);
      /* Mixed dots + oxygen dots coming in */
      out += dot(x + w * 0.28, y + h * 0.58, 3.2, '#7c3aed') + dot(x + w * 0.48, y + h * 0.42, 3.4, '#0d9488') +
        dot(x + w * 0.64, y + h * 0.66, 3.2, '#7c3aed') + dot(x + w * 0.76, y + h * 0.44, 3.4, '#0d9488') +
        dot(x + w * 0.42, y + h * 0.22, 2.8, SURF) + dot(x + w * 0.62, y + h * 0.2, 2.8, SURF);
    }
    return out;
  }

  function plate(cx, cy, rx, ry, col) {
    return oval(cx, cy, rx, ry, col || '#ffffff', LINE) + oval(cx, cy, rx * 0.74, ry * 0.68, col || '#f8fafc', '#cbd5e1');
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Faster or slower browning? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var SPEED_OPTS = [
    q('Nhanh hơn', 'Faster'),
    q('Gần như không đổi', 'About the same'),
    q('Chậm hơn', 'Slower')
  ];
  function sCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'speed', kind: kind, tag: tag, keys: [0, 1, 2], opts: SPEED_OPTS, answer: answer, ask: ask, why: why };
  }
  var SPEED_CASES = [
    sCase('s1', 'brushLemon', q('quét nước chanh', 'brush lemon water'), 2,
      q('Giả sử lát táo mẫu vừa cắt để trần trên đĩa ở 25 °C. Nay quét một lớp nước chanh lên mặt cắt rồi để y chỗ cũ, lát táo thâm nhanh hơn hay chậm hơn?',
        'Suppose a freshly cut apple slice sits bare on a plate at 25 °C. If you brush lemon water onto the cut face and leave it there, does it brown faster or slower?'),
      q('Nước chanh chua làm enzyme hoạt động kém hẳn và vitamin C kéo chậm bước tạo màu, nên lát táo thâm chậm hơn.',
        'Sour lemon water weakens the enzyme and vitamin C slows colour formation, so the slice browns slower.')),
    sCase('s2', 'mashCut', q('dầm dập mặt cắt', 'mash cut face'), 0,
      q('Giả sử lát táo mẫu vừa cắt để trần trên đĩa ở 25 °C. Nay dùng thìa dầm dập mặt lát táo, lát táo thâm nhanh hơn hay chậm hơn?',
        'Suppose the freshly cut apple slice sits bare on a plate at 25 °C. If you mash its cut face with a spoon, does it brown faster or slower?'),
      q('Dầm dập làm rách thêm rất nhiều tế bào, phenol và enzyme lẫn ra nhiều hơn gặp oxygen nên thâm nhanh hơn.',
        'Mashing ruptures many more cells so more phenol and enzyme mix with oxygen, making it brown faster.')),
    sCase('s3', 'minceBits', q('băm thành vụn nhỏ', 'mince into bits'), 0,
      q('Giả sử lát táo mẫu vừa cắt để trần trên đĩa ở 25 °C. Nay băm lát táo thành nhiều vụn nhỏ trải trên đĩa, cả đĩa táo thâm nhanh hơn hay chậm hơn?',
        'Suppose the freshly cut apple slice sits bare on a plate at 25 °C. If you mince it into tiny bits spread on the plate, does the plate brown faster or slower?'),
      q('Băm nhỏ làm tăng mạnh diện tích tiếp xúc với không khí và số tế bào rách, nên cả đĩa thâm nhanh hơn.',
        'Mincing greatly increases air contact area and ruptured cells, so the bits brown faster.')),
    sCase('s4', 'bluePlate', q('đổi sang đĩa xanh', 'switch to blue plate'), 1,
      q('Giả sử lát táo mẫu vừa cắt để trần trên đĩa sứ trắng ở 25 °C. Nay đổi sang đĩa sứ xanh giống hệt cỡ ở cùng chỗ, lát táo thâm nhanh hơn hay chậm hơn?',
        'Suppose the freshly cut apple slice sits bare on a white ceramic plate at 25 °C. If you switch to a matching blue ceramic plate in the same spot, how does browning change?'),
      q('Màu cái đĩa không đổi nhiệt độ, độ chua hay lượng oxygen gặp mặt cắt, nên tốc độ thâm gần như không đổi.',
        'Plate colour changes neither temperature, acidity nor oxygen at the cut, so browning stays about the same.')),
    sCase('s5', 'nameSlip', q('dán giấy dưới đĩa', 'slip under plate'), 1,
      q('Giả sử lát táo mẫu vừa cắt để trần trên đĩa ở 25 °C. Nay dán thêm mẩu giấy ghi tên dưới đáy đĩa rồi để nguyên, lát táo thâm nhanh hơn hay chậm hơn?',
        'Suppose the freshly cut apple slice sits bare on a plate at 25 °C. If you stick a small name slip under the plate, how does browning change?'),
      q('Mẩu giấy dưới đáy đĩa không chạm vào lát táo hay đổi điều kiện phản ứng, nên tốc độ thâm gần như không đổi.',
        'A paper slip under the plate does not touch the slice or alter reaction conditions, so browning stays about the same.')),
    sCase('s6', 'inFridge', q('cất ngăn mát tủ lạnh', 'chill in fridge'), 2,
      q('Giả sử lát táo mẫu vừa cắt để trần trên đĩa ở 25 °C. Nay cất đĩa vào ngăn mát tủ lạnh, lát táo thâm nhanh hơn hay chậm hơn?',
        'Suppose the freshly cut apple slice sits bare on a plate at 25 °C. If you put the plate in the fridge, does the slice brown faster or slower?'),
      q('Nhiệt độ thấp trong ngăn mát làm enzyme và phản ứng chậm hẳn lại, nên lát táo thâm chậm hơn.',
        'Cold fridge air slows the enzyme and the reaction, so the slice browns slower.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['waterBlock', q('nước cản khí', 'water blocks air')],
      ['waterKill', q('nước diệt enzyme', 'water kills enzyme')],
      ['potatoDry', q('khoai mất nước', 'potato dried out')]
    ], 0,
      q('Khoai tây gọt vỏ ngâm ngập nước lã thì trắng, nhưng vớt ra để trên đĩa một lúc lại sẫm màu. Dấu này nói gì?',
        'Peeled potato stays pale under plain water, yet darkens soon after being lifted onto a plate. What does this clue say?'),
      q('Nước lã chỉ ngăn bớt oxygen tới mặt cắt; vớt ra gặp lại không khí nên khoai thâm tiếp (Ý A).',
        'Plain water only limits oxygen; lifting it back into air lets browning continue (Choice A).')),
    cCase('u2', [
      ['knifeDirty', q('dao làm bẩn ruột', 'dirty knife inside')],
      ['rottenCore', q('hỏng từ giữa quả', 'rotten from core')],
      ['airSurface', q('xảy ra ở mặt cắt', 'at air surface')]
    ], 2,
      q('Gạt bỏ lớp nâu mỏng trên mặt lát táo, phần ruột ngay bên dưới vẫn còn trắng ngà. Dấu này nói gì?',
        'Scraping a thin brown layer off an apple slice reveals pale flesh right underneath. What does this clue say?'),
      q('Phản ứng cần oxygen nên xảy ra ngay tại bề mặt rách tiếp xúc không khí, còn sâu bên dưới ít gặp khí hơn (Ý C).',
        'Browning needs oxygen, so it happens at the air-facing cut while deeper flesh stays pale (Choice C).')),
    cCase('u3', [
      ['lemonPaint', q('chanh phủ sơn', 'lemon coats paint')],
      ['airOnly', q('do gió thổi qua', 'caused by breeze')],
      ['acidSpot', q('acid chậm tại chỗ', 'acid acts on spot')]
    ], 2,
      q('Một giọt nước chanh chảy lem thành vệt trên lát táo: đúng vệt chanh ấy còn trắng, hai bên vệt đã nâu. Dấu này nói gì?',
        'A drop of lemon juice streaks across an apple slice: the streak stays pale while both sides turn brown. What does this clue say?'),
      q('Chỗ nào tiếp xúc trực tiếp với acid của chanh thì enzyme yếu đi tại chỗ đó nên chậm nâu (Ý C).',
        'Wherever lemon acid directly touches the cut, the enzyme weakens right on that spot (Choice C).')),
    cCase('u4', [
      ['plateDiff', q('khác màu cái đĩa', 'different plates')],
      ['cultivarDiff', q('lượng chất khác', 'different levels')],
      ['noOxygen', q('một đĩa hết khí', 'one lacked air')]
    ], 1,
      q('Cắt hai giống táo khác nhau cùng lúc, đặt cạnh nhau trên cùng một đĩa, một bên ngả nâu sớm hơn hẳn. Dấu này nói gì?',
        'Two different apple cultivars are cut together on the same plate, yet one browns much sooner. What does this clue say?'),
      q('Mỗi giống táo có lượng phenol và enzyme khác nhau nên tốc độ thâm nhanh chậm khác nhau (Ý B).',
        'Different apple cultivars hold different amounts of phenol and enzyme, so they brown at different speeds (Choice B).')),
    cCase('u5', [
      ['noCell', q('cam không tế bào', 'no cells inside')],
      ['richAcid', q('sẵn nhiều acid', 'rich in acid')],
      ['thickSkin', q('vỏ cam rất dày', 'thick orange peel')]
    ], 1,
      q('Đặt lát cam cạnh lát táo vừa cắt trong cùng thời gian, lát cam gần như không ngả nâu. Dấu này nói gì?',
        'Placed beside a cut apple for the same time, an orange slice barely turns brown. What does this clue say?'),
      q('Trong múi cam vốn đã có sẵn nhiều acid và vitamin C nên phản ứng hoá nâu khó xảy ra (Ý B).',
        'Orange flesh naturally holds plenty of acid and vitamin C, so browning barely occurs (Choice B).')),
    cCase('u6', [
      ['vitCUsed', q('vitamin C hết dần', 'vitamin C used up')],
      ['lemonSpoil', q('chanh hoá nâu', 'lemon turns brown')],
      ['plateWarm', q('đĩa tự nóng lên', 'plate heats up')]
    ], 0,
      q('Lát táo đã quét nước chanh giữ trắng lúc đầu, nhưng để tới nửa ngày sau vẫn ngả nâu dần. Dấu này nói gì?',
        'A lemon-brushed apple slice stays pale at first, yet still turns brown after half a day. What does this clue say?'),
      q('Vitamin C bị dùng hết dần và nước chanh chỉ làm chậm chứ không chặn hẳn phản ứng mãi mãi (Ý A).',
        'Vitamin C gets used up over time; lemon water only slows browning rather than stopping it forever (Choice A).'))
  ];

  var GAMES = [
    {
      id: 'speed', task: 'c8bb-t1',
      name: q('Thâm nhanh hơn hay chậm hơn?', 'Faster or slower browning?'),
      rule: q('Mỗi ca đổi đúng một thứ so với lát táo mẫu giả sử (vừa cắt, để trần trên đĩa ở 25 °C). Con đoán lát táo thâm nhanh hơn, chậm hơn hay gần như không đổi.',
        'Each case changes one thing from a supposed sample apple slice (freshly cut, bare on a plate at 25 °C). Guess whether it browns faster, slower or about the same.'),
      cases: SPEED_CASES
    },
    {
      id: 'clue', task: 'c8bb-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ từng dấu hiệu thực tế khi cắt rau quả rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each real-world browning clue carefully, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawSpeedEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the action, NEVER the browning result */
    var s = rect(18, 18, 164, 144, '#ffffff', LINE, 2, 10);
    if (kind === 'brushLemon') {
      s += plate(100, 118, 56, 18, '#f8fafc') + appleSlice(100, 98, 1.05, 0) +
        lemonSlice(62, 54, 0.9) +
        path('M82,58 Q100,66 100,82', LEMON_RING, 2.4, ' stroke-dasharray="4 3"') +
        dot(96, 84, 3, LEMON) + dot(106, 88, 3, LEMON);
    } else if (kind === 'mashCut') {
      s += plate(100, 120, 56, 18, '#f8fafc') + appleSlice(100, 100, 1.05, 0) +
        /* Spoon pressing down */
        oval(100, 74, 16, 8, '#cbd5e1', LINE, -10) +
        path('M114,72 L156,44', '#64748b', 5, ' stroke-linecap="round"') +
        KL.svg.arrow(100, 44, 100, 64, RED, 3.2);
    } else if (kind === 'minceBits') {
      s += plate(100, 114, 58, 22, '#f8fafc') + appleSlice(100, 106, 1.15, 0, { minced: true }) +
        /* Knife blade above */
        poly('68,48 134,42 134,58 76,58', '#e2e8f0', LINE, 1.6) +
        rect(134, 42, 26, 12, '#78350f', LINE, 1.4, 3);
    } else if (kind === 'bluePlate') {
      s += plate(100, 114, 58, 20, '#93c5fd') + appleSlice(100, 94, 1.05, 0);
    } else if (kind === 'nameSlip') {
      s += plate(100, 106, 56, 18, '#f8fafc') + appleSlice(100, 86, 1.0, 0) +
        rect(70, 126, 60, 22, '#fef08a', AMBER, 1.6, 4) +
        path('M80,137 H120', LINE, 2);
    } else if (kind === 'inFridge') {
      s += rect(42, 30, 116, 118, SKY, SURF, 2, 8) +
        path('M42,88 H158', SURF, 1.8) +
        plate(100, 124, 42, 12, '#ffffff') + appleSlice(100, 108, 0.85, 0) +
        /* Snowflake icon */
        path('M100,46 V72 M87,59 H113 M91,50 L109,68 M109,50 L91,68', BLUE, 2.2, ' stroke-linecap="round"');
    }
    return s;
  }

  function drawSpeedResult(ans, kind) {
    /* Right panel x=224..382, y=18..162: shows browning colour after the same time */
    var bg = ans === 2 ? '#f0fdf4' : ans === 0 ? '#fef2f2' : '#ffffff';
    var bd = ans === 2 ? GREEN : ans === 0 ? RED : LINE;
    var brown = ans === 0 ? 2 : ans === 1 ? 1 : 0;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      plate(303, 116, 54, 18, kind === 'bluePlate' ? '#93c5fd' : '#f8fafc') +
      appleSlice(303, 96, 1.05, brown, { minced: kind === 'minceBits' });
    if (ans === 0) {
      s += KL.svg.arrow(358, 130, 358, 56, RED, 4.4);
    } else if (ans === 1) {
      s += path('M346,84 H370 M346,98 H370', BLUE, 4, ' stroke-linecap="round"');
    } else {
      s += KL.svg.arrow(358, 56, 358, 130, GREEN, 4.4);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'waterBlock') {
      s += waterBasin(cx, cy + 5, 0.52, {}) + dot(cx - 8, cy - 11, 2.5, SURF) + dot(cx + 8, cy - 12, 2.5, SURF);
    } else if (kind === 'waterKill') {
      s += waterBasin(cx, cy + 6, 0.48, {}) + crossMark(cx, cy - 8, 5);
    } else if (kind === 'potatoDry') {
      s += oval(cx, cy + 2, 14, 9, '#d6d3d1', LINE) + path('M' + (cx - 6) + ',' + (cy - 10) + ' Q' + cx + ',' + (cy - 16) + ' ' + (cx + 6) + ',' + (cy - 10), SLATE, 1.6);
    } else if (kind === 'knifeDirty') {
      s += poly((cx - 14) + ',' + (cy - 4) + ' ' + (cx + 12) + ',' + (cy - 8) + ' ' + (cx + 12) + ',' + (cy + 4) + ' ' + (cx - 10) + ',' + (cy + 4), '#94a3b8', LINE, 1.3) +
        dot(cx - 2, cy - 1, 3, BROWN_DARK);
    } else if (kind === 'rottenCore') {
      s += dot(cx, cy, 13, RED, LINE) + dot(cx, cy, 8, FLESH) + dot(cx, cy, 4, BROWN_DARK);
    } else if (kind === 'airSurface') {
      s += rect(cx - 15, cy - 2, 30, 14, FLESH, LINE, 1.3, 3) +
        rect(cx - 15, cy - 6, 30, 5, BROWN, LINE, 1.1, 2) +
        dot(cx - 6, cy - 13, 2.5, SURF) + dot(cx + 6, cy - 13, 2.5, SURF);
    } else if (kind === 'lemonPaint') {
      s += rect(cx - 14, cy + 2, 28, 10, FLESH, LINE, 1.2, 2) + rect(cx - 14, cy - 5, 28, 7, LEMON, LEMON_RING, 1.2, 2);
    } else if (kind === 'airOnly') {
      s += path('M' + (cx - 14) + ',' + (cy - 5) + ' Q' + cx + ',' + (cy - 12) + ' ' + (cx + 14) + ',' + (cy - 5) +
        ' M' + (cx - 12) + ',' + (cy + 5) + ' Q' + cx + ',' + (cy - 2) + ' ' + (cx + 12) + ',' + (cy + 5), SURF, 2.2);
    } else if (kind === 'acidSpot') {
      s += appleSlice(cx, cy - 4, 0.62, 2, { streak: true });
    } else if (kind === 'plateDiff') {
      s += plate(cx - 8, cy + 4, 11, 5, '#ffffff') + plate(cx + 8, cy + 4, 11, 5, '#93c5fd');
    } else if (kind === 'cultivarDiff') {
      s += appleSlice(cx - 10, cy - 2, 0.42, 0) + appleSlice(cx + 10, cy - 2, 0.42, 2);
    } else if (kind === 'noOxygen') {
      s += dot(cx, cy, 10, SKY, SURF) + crossMark(cx, cy, 6);
    } else if (kind === 'noCell') {
      s += rect(cx - 12, cy - 10, 24, 20, '#ffffff', SLATE, 1.3, 3, ' stroke-dasharray="3 2"');
    } else if (kind === 'richAcid') {
      s += dot(cx, cy, 13, ORANGE_SKIN, LINE) + dot(cx, cy, 10.5, ORANGE) +
        path('M' + (cx - 9) + ',' + cy + ' H' + (cx + 9) + ' M' + cx + ',' + (cy - 9) + ' V' + (cy + 9), '#ffedd5', 1.4);
    } else if (kind === 'thickSkin') {
      s += dot(cx, cy, 13, ORANGE_SKIN, LINE) + dot(cx, cy, 6.5, '#ffedd5');
    } else if (kind === 'vitCUsed') {
      s += rect(cx - 14, cy - 8, 28, 16, '#ffffff', LINE, 1.4, 3) +
        rect(cx - 12, cy - 6, 7, 12, LEMON, null, 0, 2) +
        KL.svg.arrow(cx + 10, cy, cx - 2, cy, RED, 2.4);
    } else if (kind === 'lemonSpoil') {
      s += lemonSlice(cx, cy, 0.85) + dot(cx + 5, cy + 4, 4, BROWN);
    } else if (kind === 'plateWarm') {
      s += plate(cx, cy + 8, 14, 5, '#ffffff') +
        path('M' + (cx - 6) + ',' + (cy - 10) + ' Q' + (cx - 9) + ',' + (cy - 4) + ' ' + (cx - 6) + ',' + (cy + 1) +
          ' M' + (cx + 6) + ',' + (cy - 10) + ' Q' + (cx + 3) + ',' + (cy - 4) + ' ' + (cx + 6) + ',' + (cy + 1), RED, 1.8);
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
    if (c.game === 'speed') {
      s += drawSpeedEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawSpeedResult(c.answer, c.kind);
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
    KL.ui.addStyle('c8-banana-blossom-w', '.c8bb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8bb .wk-seg{flex-wrap:wrap}.c8bb .wk-seg button{min-height:46px;min-width:48px}.c8bb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8bb'), redraw = [];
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
    marks: marks, SPEED_CASES: SPEED_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, poly: poly,
      blossomBud: blossomBud, blossomShreds: blossomShreds, appleSlice: appleSlice,
      lemonSlice: lemonSlice, waterBasin: waterBasin, cellBox: cellBox, plate: plate,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-banana-blossom/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
