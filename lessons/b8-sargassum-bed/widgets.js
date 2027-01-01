/* Widget for b8-sargassum-bed: (1) whether a made-up change to a baseline seaweed bed
 * (100 m², 80 young fish) leaves fewer, about the same, or more young fish;
 * (2) sorting what affects the seaweed bed into A. Other organisms, B. Abiotic factor, or C. Humans.
 * Every guess comes before its result; only the first guess of each case counts. Pure SVG
 * drawing helpers are exported on mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m²|m|cm|%|con|tuần|tháng|lần|giây|s|câu|khung|khúc|bụi|hạt|sợi)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m²|m|cm|%|fish|weeks?|months?|times?|sec|seconds?|s|cases?|frames?|clumps?|beans?|strips?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    NAVY = '#1e3a8a', SURF = '#0284c7', WATER = '#e0f2fe', WATER_MID = '#bae6fd',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#ca8a04', GOLD = '#a16207',
    LEAF = '#eab308', ORANGE = '#f97316', BOAT = '#92400e', ROCK = '#94a3b8',
    ROCK_DARK = '#64748b', SAND = '#fde68a';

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
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + '/>';
  }
  function poly(pts, fill, stroke, sw, extra) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '" stroke-linejoin="round"' : '') +
      (extra || '') + '/>';
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8),
      GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) +
      ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /** Rounded grey rocks along the seafloor. */
  function rocks(x, y, w, count) {
    var n = count || 3, s = '', step = w / n;
    for (var i = 0; i < n; i++) {
      var rx = x + step * i + 2;
      var rw = step - 4;
      s += '<rect x="' + r1(rx) + '" y="' + r1(y) + '" width="' + r1(rw) + '" height="16" rx="8" fill="' + ROCK + '" stroke="' + ROCK_DARK + '" stroke-width="1.6"/>';
    }
    return s;
  }

  /** One strand of brown seaweed (rong mơ) rising from (x, yBase) with height h. */
  function frond(x, yBase, h, opts) {
    opts = opts || {};
    var yTop = yBase - h;
    var s = path('M' + r1(x) + ',' + r1(yBase) + ' Q' + r1(x - 6) + ',' + r1(yBase - h * 0.45) + ' ' + r1(x + 2) + ',' + r1(yTop), GOLD, 2.8, ' stroke-linecap="round"');
    var leaves = opts.leaves || 4;
    for (var i = 1; i <= leaves; i++) {
      var frac = i / (leaves + 0.6);
      var lx = x + (i % 2 ? 5 : -6);
      var ly = yBase - h * frac;
      s += '<ellipse cx="' + r1(lx) + '" cy="' + r1(ly) + '" rx="5.5" ry="2.6" fill="' + AMBER + '" stroke="' + GOLD + '" stroke-width="1"/>';
      if (opts.beads && i % 2 === 1) {
        s += dot(x + (i % 2 ? -5 : 6), ly - 4, 2.6, LEAF, GOLD);
      }
    }
    return s;
  }

  /** Seaweed bed patch on rocks inside light-blue water. */
  function bed(x, y, w, h, count, opts) {
    var s = rect(x, y, w, h, WATER, SURF, 1.8, 10);
    s += rocks(x + 6, y + h - 18, w - 12, Math.max(2, Math.round(w / 36)));
    var n = count || 4;
    var pad = 16;
    var span = Math.max(10, w - pad * 2);
    for (var i = 0; i < n; i++) {
      var fx = x + pad + (n === 1 ? span / 2 : (span * i) / (n - 1));
      var fh = (opts && opts.tall ? 0.72 : 0.6) * h - (i % 2 ? 8 : 0);
      s += frond(fx, y + h - 16, Math.max(26, fh), opts);
    }
    return s;
  }

  /** Tiny orange young fish facing right (dir=1) or left (dir=-1). */
  function smallFish(cx, cy, dir) {
    var d = dir || 1;
    var tail = r1(cx - d * 6) + ',' + r1(cy) + ' ' + r1(cx - d * 11) + ',' + r1(cy - 3.5) + ' ' + r1(cx - d * 11) + ',' + r1(cy + 3.5);
    return poly(tail, '#ea580c', null, 0) +
      '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="6.5" ry="3.5" fill="' + ORANGE + '" stroke="#9a3412" stroke-width="1"/>' +
      dot(cx + d * 3, cy - 0.8, 1, INK);
  }

  /** Large dark-blue predator fish facing right (dir=1) or left (dir=-1). */
  function bigFish(cx, cy, dir) {
    var d = dir || 1;
    var tail = r1(cx - d * 18) + ',' + r1(cy) + ' ' + r1(cx - d * 29) + ',' + r1(cy - 10) + ' ' + r1(cx - d * 29) + ',' + r1(cy + 10);
    return poly(tail, NAVY, null, 0) +
      '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="20" ry="10" fill="' + BLUE + '" stroke="' + NAVY + '" stroke-width="1.6"/>' +
      dot(cx + d * 10, cy - 2.5, 2.2, '#ffffff') + dot(cx + d * 10.6, cy - 2.5, 1.1, INK);
  }

  /** Brown trapezoid boat on the water surface. */
  function boat(cx, y, w) {
    var hw = (w || 58) / 2;
    var pts = r1(cx - hw) + ',' + r1(y) + ' ' + r1(cx + hw) + ',' + r1(y) + ' ' +
      r1(cx + hw * 0.72) + ',' + r1(y + 18) + ' ' + r1(cx - hw * 0.72) + ',' + r1(y + 18);
    return poly(pts, BOAT, '#451a03', 1.8);
  }

  /** Left-side action picture for Game 1 (before guess only). */
  function fishCasePic(kind) {
    if (kind === 'buoy') {
      return bed(16, 46, 168, 114, 4) +
        dot(100, 34, 12, '#ef4444', '#991b1b') +
        path('M100,46 V78', SLATE, 2, ' stroke-dasharray="4 3"');
    }
    if (kind === 'storm') {
      return rect(16, 36, 168, 124, WATER, SURF, 1.8, 10) +
        rocks(22, 142, 156, 4) +
        frond(46, 144, 68) + frond(78, 144, 62) +
        path('M106,66 Q132,52 158,66 M112,84 Q138,70 166,84', BLUE, 3, ' stroke-linecap="round"');
    }
    if (kind === 'grouper') {
      return bed(16, 36, 168, 124, 4) +
        bigFish(72, 62, 1) + bigFish(134, 82, -1);
    }
    if (kind === 'grow2x') {
      return bed(16, 36, 168, 124, 7, { tall: true });
    }
    if (kind === 'hatch') {
      return bed(16, 36, 168, 124, 4) +
        dot(66, 86, 4, '#fef08a', AMBER) + dot(76, 92, 4, '#fef08a', AMBER) +
        dot(84, 84, 4, '#fef08a', AMBER) + dot(118, 96, 4, '#fef08a', AMBER) +
        dot(128, 90, 4, '#fef08a', AMBER);
    }
    /* sign */
    return bed(16, 56, 168, 104, 4) +
      rect(64, 16, 72, 28, '#fef3c7', BOAT, 2, 5) +
      path('M100,44 V56', BOAT, 3.5);
  }

  /* ---------- Game 1: More or fewer young fish? Answer places: [1, 0, 0, 2, 2, 1] ---------- */
  var FISH_OPTS = [
    q('Ít hơn bãi mẫu', 'Fewer than model'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn bãi mẫu', 'More than model')
  ];
  var FISH_SHORT = [
    q('Ít hơn', 'Fewer'),
    q('Vẫn thế', 'Same'),
    q('Nhiều hơn', 'More')
  ];
  function fCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'fish', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: FISH_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var FISH_CASES = [
    fCase('f1', 'buoy', 'Đổi phao', 'Swap buoy', 1,
      q('Giả sử người ta sơn lại cái phao đánh dấu nổi trên mặt nước từ trắng sang đỏ. Số cá con trong thảm rong mẫu sẽ thế nào?',
        'Suppose people repaint the floating marker buoy on the surface from white to red. How will young fish numbers in the model bed change?'),
      q('Đổi màu phao nổi trên mặt nước không làm mất chỗ núp hay thêm vật ăn thịt dưới đáy, nên cá con gần như vẫn thế.',
        'Repainting a surface buoy neither removes shelter nor adds predators below, so young fish numbers stay about the same.')),
    fCase('f2', 'storm', 'Bão mất nửa', 'Storm: half', 0,
      q('Giả sử một cơn bão lớn đánh dạt mất một nửa thảm rong mơ mẫu. Số cá con ở bãi này sẽ thế nào?',
        'Suppose a big storm tears away half of the model seaweed bed. How will young fish numbers at this site change?'),
      q('Thảm rong mất một nửa nên cá con còn ít chỗ núp hơn trước, số cá con ở lại sẽ ít hơn.',
        'Losing half the bed leaves far less shelter for young fish, so fewer young fish stay there.')),
    fCase('f3', 'grouper', 'Cá mú tới', 'Big groupers', 0,
      q('Giả sử nhiều con cá mú lớn bất ngờ kéo tới săn mồi quanh thảm rong mẫu. Số cá con trong thảm rong sẽ thế nào?',
        'Suppose many large groupers arrive to hunt around the model seaweed bed. How will young fish numbers change?'),
      q('Thêm nhiều vật ăn thịt kéo tới săn mồi làm nhiều cá con bị ăn hơn, nên số cá con sẽ ít hơn.',
        'More predators hunting around the bed eat more young fish, so fewer young fish remain.')),
    fCase('f4', 'grow2x', 'Rong gấp đôi', 'Bed doubles', 2,
      q('Giả sử mùa thuận lợi làm thảm rong mơ mẫu mọc dày và lan rộng gấp đôi. Số cá con ở đây sẽ thế nào?',
        'Suppose a good season lets the model seaweed bed grow thick and double in area. How will young fish numbers change?'),
      q('Thảm rong rộng gấp đôi tạo thêm nhiều chỗ núp và thêm thức ăn nhỏ trên lá, nên cá con nhiều hơn.',
        'A bed twice as large provides more shelter and more tiny prey on the fronds, so more young fish gather.')),
    fCase('f5', 'hatch', 'Trứng cá nở', 'Eggs hatch', 2,
      q('Giả sử đúng đợt hàng loạt trứng cá đẻ trong thảm rong mẫu đồng loạt nở. Số cá con trong thảm sẽ thế nào?',
        'Suppose batches of fish eggs laid inside the model seaweed bed hatch together. How will young fish numbers change?'),
      q('Đúng mùa trứng nở, thêm rất nhiều cá con mới ra đời và núp ngay trong đám rong, nên số cá con nhiều hơn.',
        'When eggs hatch, many newly hatched young fish immediately shelter among the fronds, so numbers rise.')),
    fCase('f6', 'sign', 'Sơn bảng bờ', 'Paint sign', 1,
      q('Giả sử xã sơn mới lại tấm bảng gỗ ghi tên bãi biển dựng trên bờ cát. Số cá con trong thảm rong mẫu sẽ thế nào?',
        'Suppose the village repaints the wooden beach name sign standing on the dry sand. How will young fish numbers change?'),
      q('Sơn lại tấm bảng trên bờ không đổi chỗ núp hay vật ăn thịt dưới thảm rong, nên số cá con gần như vẫn thế.',
        'Repainting a sign on shore changes neither shelter nor predators in the bed, so young fish numbers stay about the same.'))
  ];

  /* ---------- Game 2: What affects the seaweed? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var FAC_OPTS = [
    q('A. Sinh vật khác', 'A. Other organisms'),
    q('B. Nhân tố vô sinh', 'B. Abiotic factor'),
    q('C. Con người', 'C. Humans')
  ];
  var FAC_ROWS = [
    ['A', 'Sinh vật khác', 'Other organisms'],
    ['B', 'Nhân tố vô sinh', 'Abiotic factor'],
    ['C', 'Con người', 'Humans']
  ];
  function qCase(id, badgeVi, badgeEn, answer, ask, why) {
    return {
      id: id, game: 'factor', badge: q(badgeVi, badgeEn),
      keys: [0, 1, 2], opts: FAC_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var FAC_CASES = [
    qCase('q1', 'ốc, nhum gặm lá rong', 'snails & urchins graze', 0,
      q('Ốc biển và nhum biển gặm lá rong mơ thuộc nhóm tác động nào?',
        'Sea snails and sea urchins grazing on seaweed fronds belong to which group?'),
      q('Ốc và nhum là các loài động vật sống trong bãi rong, nên thuộc nhóm sinh vật khác.',
        'Snails and urchins are living animals in the bed, so they belong to other organisms.')),
    qCase('q2', 'neo ghe kéo bật gốc', 'boat anchor rips base', 2,
      q('Neo của chiếc ghe đánh cá kéo lê làm bật gốc rong thuộc nhóm tác động nào?',
        'A fishing boat anchor dragging and tearing up seaweed bases belongs to which group?'),
      q('Thả và kéo neo ghe là hoạt động của con người tác động trực tiếp lên bãi rong.',
        'Dropping and dragging a boat anchor is a human action acting directly on the bed.')),
    qCase('q3', 'đổ đất đá lấp bãi', 'dumping soil & rock', 2,
      q('Việc đổ đất đá lấn biển làm lấp mất bãi rong thuộc nhóm tác động nào?',
        'Dumping soil and rocks that bury the seaweed bed belongs to which group?'),
      q('Đổ đất đá lấp bãi rong là hoạt động xây dựng của con người làm mất sinh cảnh.',
        'Dumping soil and rocks onto the bed is a human activity that destroys the habitat.')),
    qCase('q4', 'nắng chiếu nước nông', 'sunlight in shallows', 1,
      q('Ánh nắng chiếu xuống vùng nước nông cho rong quang hợp thuộc nhóm tác động nào?',
        'Sunlight shining through shallow water for seaweed belongs to which group?'),
      q('Ánh nắng không phải là sinh vật sống nên thuộc nhóm nhân tố vô sinh.',
        'Sunlight is a non-living condition, so it is an abiotic factor.')),
    qCase('q5', 'sóng lớn đánh bãi đá', 'big waves hit rocks', 1,
      q('Sóng biển lớn đánh mạnh vô bãi đá có rong bám thuộc nhóm tác động nào?',
        'Strong ocean waves crashing onto the rocky bed belong to which group?'),
      q('Sóng biển là chuyển động của nước không sống nên thuộc nhóm nhân tố vô sinh.',
        'Ocean waves are non-living water movement, so they are an abiotic factor.')),
    qCase('q6', 'rong khác giành chỗ', 'other algae compete', 0,
      q('Một loại rong khác mọc chen lấn giành chỗ bám trên đá thuộc nhóm tác động nào?',
        'Another kind of seaweed growing in to compete for rock space belongs to which group?'),
      q('Loại rong mọc chen là sinh vật sống khác loài trong bãi đá, nên thuộc nhóm sinh vật khác.',
        'Competing seaweed is another living organism on the rocks, so it belongs to other organisms.'))
  ];

  var GAMES = [
    {
      id: 'fish', task: 'b8ck-t1',
      name: q('Cá con nhiều hay ít?', 'More or fewer young fish?'),
      rule: q('Thảm rong mẫu giả sử rộng 100 m², có 80 con cá con. Mỗi ca đổi một thứ; con đoán cá con nhiều hay ít hơn.',
        'Made-up model bed: 100 m² with 80 young fish. Each case changes one thing; predict more or fewer young fish.'),
      cases: FISH_CASES
    },
    {
      id: 'factor', task: 'b8ck-t2',
      name: q('Cái gì tác động lên rong?', 'What affects the seaweed?'),
      rule: q('Đọc từng tác động lên bãi rong mơ rồi chọn: A. Sinh vật khác, B. Nhân tố vô sinh, hay C. Con người.',
        'Read each effect on the seaweed bed and choose: A. Other organisms, B. Abiotic factor, or C. Humans.'),
      cases: FAC_CASES
    }
  ];

  var NEED = 4;

  function drawFish(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += fishCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'fewer' : c.answer === 1 ? 'same' : 'more';
      var count = c.answer === 0 ? 2 : c.answer === 1 ? 5 : 9;
      var barW = c.answer === 0 ? 36 : c.answer === 1 ? 86 : 138;
      var barCol = c.answer === 0 ? RED : c.answer === 1 ? SLATE : GREEN;
      var pts = [[242, 46], [282, 58], [326, 48], [356, 68], [262, 86], [306, 88], [348, 96], [244, 104], [288, 106]];
      s += '<g class="found" data-state="' + st + '">';
      s += rect(222, 24, 156, 92, WATER, SURF, 1.6, 8);
      for (var i = 0; i < count; i++) {
        s += smallFish(pts[i][0], pts[i][1], i % 2 ? -1 : 1);
      }
      s += rect(226, 126, 148, 26, '#ffffff', SLATE, 2, 6) +
        rect(226, 126, barW, 26, barCol, null, 0, 6, ' class="fish-bar"');
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Nhiều hay ít?', 'More or fewer?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = FISH_SHORT[c.answer];
      var rCol = c.answer === 0 ? RED : c.answer === 1 ? BLUE : GREEN;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawFactor(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    s += rect(14, 8, 372, 56, '#ffffff', SURF, 2.2, 10) +
      KL.svg.t(200, 32, c.badge.vi, c.badge.en, { size: 22, weight: 800, fill: BLUE });
    if (done) {
      s += '<rect class="best" x="12" y="' + (74 + 66 * c.answer) + '" width="376" height="60" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    FAC_ROWS.forEach(function (row, i) {
      var yc = 104 + 66 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += rect(22, yc - 20, 40, 40, WATER, SLATE, 1.8, 8) +
        KL.svg.t(42, yc + 8, row[0], row[0], { size: 22, weight: 800, fill: INK }) +
        KL.svg.t(208, yc - 4, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + FAC_ROWS.map(function (_, i) {
        var yc = 104 + 66 * i;
        return i === c.answer ? checkMark(364, yc) : crossMark(364, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'fish' ? drawFish(c, done) : drawFactor(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-sargassum-bed-w', '.b8ck .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8ck .wk-seg{flex-wrap:wrap}.b8ck .wk-seg button{min-height:46px;min-width:48px}.b8ck .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8ck'), redraw = [];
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

    var pic = KL.svg.create(400, 280, {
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
      var c = now();
      pic.setAttribute('viewBox', c.game === 'fish' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, FISH_CASES: FISH_CASES, FAC_CASES: FAC_CASES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, poly: poly,
      rocks: rocks, frond: frond, bed: bed, smallFish: smallFish, bigFish: bigFish, boat: boat,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-sargassum-bed/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
