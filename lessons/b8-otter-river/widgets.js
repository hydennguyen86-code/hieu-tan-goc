/* Widget for b8-otter-river: (1) whether wild otters visit a supposed city-river stretch less,
 * about the same, or more after one change from a sample stretch (fairly clean water, moderate
 * fish, thick grassy bank, visited now and then): renaming a bridge, factory dumping dirty water,
 * fine nets clearing most fish, fish doubling, digging a creek to a fish-rich lagoon, repainting
 * a road rail; (2) sorting six river actions into A = helps fish food, B = helps resting spot,
 * C = adds danger: filtered drain water, lost torn net in river, fast night cars by the bank,
 * keeping thick bank grass uncut, fencing a small quiet sandbar, banning fishing in spawning season.
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|km|kg|câu|đàn|con|ngày|tháng|năm|lượt|giờ|phút|buổi|mức|ao|hộp|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|km|kg|cases?|families|otters?|days?|months?|years?|cars?|hours?|minutes?|sessions?|levels?|ponds?|boxes?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', WATER = '#bae6fd', SURF = '#0284c7', BLUE = '#1d4ed8',
    FISH_COL = '#1e3a8a', GREEN = '#15803d', LEAF = '#22c55e',
    BROWN = '#92400e', OTTER_DARK = '#78350f', CREAM = '#fef3c7',
    BANK = '#b08968', DIRTY = '#9ca3af', DIRTY_DARK = '#78716c',
    CITY = '#cbd5e1', CITY_DARK = '#64748b', RED = '#dc2626', ORANGE = '#ea580c', SAND = '#fde68a';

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

  /** Side-view otter: streamlined brown body, cream throat/belly, 4 short legs, thick tapering tail, small round ear, whiskers. */
  function otter(cx, cy, s, opts) {
    var k = s || 1, o = opts || {}, dir = o.flip ? -1 : 1;
    var out = '';
    /* Thick tapering tail */
    out += poly(
      r1(cx - dir * 13 * k) + ',' + r1(cy - 1 * k) + ' ' +
      r1(cx - dir * 32 * k) + ',' + r1(cy + 4 * k) + ' ' +
      r1(cx - dir * 13 * k) + ',' + r1(cy + 6 * k),
      OTTER_DARK, LINE, r1(1.2 * k)
    );
    /* Four short legs */
    [-9, -4, 5, 10].forEach(function (lx) {
      out += rect(cx + dir * lx * k - 2.2 * k, cy + 4 * k, 4.4 * k, 8 * k, OTTER_DARK, LINE, r1(1 * k), r1(2 * k));
    });
    /* Long streamlined brown body */
    out += oval(cx, cy, 17 * k, 7.2 * k, BROWN, LINE);
    /* Cream belly and throat */
    out += oval(cx + dir * 2 * k, cy + 3.2 * k, 12 * k, 3.4 * k, CREAM);
    /* Head */
    var hx = cx + dir * 17.5 * k, hy = cy - 4 * k;
    out += oval(hx, hy, 7.2 * k, 5.6 * k, BROWN, LINE);
    /* Cream throat patch */
    out += oval(hx + dir * 1.5 * k, hy + 2.8 * k, 4.8 * k, 2.4 * k, CREAM);
    /* Small round ear */
    out += dot(hx - dir * 3 * k, hy - 4.8 * k, 2.2 * k, OTTER_DARK, LINE);
    /* Eye and nose */
    out += dot(hx + dir * 2.4 * k, hy - 1.2 * k, 1.3 * k, INK);
    out += dot(hx + dir * 6.5 * k, hy + 0.2 * k, 1.5 * k, INK);
    /* Whiskers */
    out += path(
      'M' + r1(hx + dir * 5.5 * k) + ',' + r1(hy + 1 * k) + ' L' + r1(hx + dir * 11 * k) + ',' + r1(hy + 0.2 * k) +
      ' M' + r1(hx + dir * 5.5 * k) + ',' + r1(hy + 2.2 * k) + ' L' + r1(hx + dir * 11 * k) + ',' + r1(hy + 3.2 * k),
      LINE, r1(1 * k), ' stroke-linecap="round"'
    );
    return out;
  }

  /** Diamond-shaped dark-blue fish with tail. */
  function fish(cx, cy, s, flip) {
    var k = s || 1, dir = flip ? -1 : 1;
    return poly(
      r1(cx + dir * 10 * k) + ',' + r1(cy) + ' ' +
      r1(cx) + ',' + r1(cy - 5 * k) + ' ' +
      r1(cx - dir * 9 * k) + ',' + r1(cy) + ' ' +
      r1(cx) + ',' + r1(cy + 5 * k),
      FISH_COL, LINE, r1(1 * k)
    ) + poly(
      r1(cx - dir * 8.5 * k) + ',' + r1(cy) + ' ' +
      r1(cx - dir * 15 * k) + ',' + r1(cy - 4.5 * k) + ' ' +
      r1(cx - dir * 15 * k) + ',' + r1(cy + 4.5 * k),
      BLUE, LINE, r1(1 * k)
    ) + dot(cx + dir * 4.5 * k, cy - 1 * k, 1.2 * k, '#ffffff');
  }

  /** Green aquatic weed sprigs. */
  function weed(x, baseY, h) {
    var k = h || 24;
    return path(
      'M' + r1(x) + ',' + r1(baseY) + ' Q' + r1(x - 5) + ',' + r1(baseY - k * 0.5) + ' ' + r1(x - 2) + ',' + r1(baseY - k) +
      ' M' + r1(x) + ',' + r1(baseY) + ' Q' + r1(x + 6) + ',' + r1(baseY - k * 0.45) + ' ' + r1(x + 4) + ',' + r1(baseY - k * 0.85),
      GREEN, 2.2, ' stroke-linecap="round"'
    );
  }

  /** Distant grey city high-rise blocks. */
  function citySkyline(x, y, w, h) {
    var out = '', cols = [0.55, 0.9, 0.65, 1.0, 0.72, 0.5], bw = w / cols.length;
    cols.forEach(function (f, i) {
      var bh = h * f;
      out += rect(x + i * bw + 1, y + h - bh, bw - 3, bh, CITY, CITY_DARK, 1.2, 2);
    });
    return out;
  }

  /** Gently sloping brown bank with green grass tufts. */
  function grassBank(x, y, w, h) {
    var out = poly(
      r1(x) + ',' + r1(y + h) + ' ' +
      r1(x) + ',' + r1(y + h * 0.25) + ' ' +
      r1(x + w * 0.55) + ',' + r1(y + h * 0.25) + ' ' +
      r1(x + w) + ',' + r1(y + h),
      BANK, OTTER_DARK, 1.4
    );
    var n = Math.max(3, Math.floor(w / 18));
    for (var i = 0; i < n; i++) {
      var gx = x + 8 + i * (w * 0.55) / n, gy = y + h * 0.25;
      out += path(
        'M' + r1(gx) + ',' + r1(gy) + ' L' + r1(gx - 3) + ',' + r1(gy - 10) +
        ' M' + r1(gx) + ',' + r1(gy) + ' L' + r1(gx + 1) + ',' + r1(gy - 12) +
        ' M' + r1(gx) + ',' + r1(gy) + ' L' + r1(gx + 4) + ',' + r1(gy - 9),
        GREEN, 2, ' stroke-linecap="round"'
      );
    }
    return out;
  }

  /** River strip (clean light blue or dirty grey-brown). */
  function riverStrip(x, y, w, h, dirty) {
    var fill = dirty ? DIRTY : WATER, wave = dirty ? DIRTY_DARK : SURF;
    return rect(x, y, w, h, fill, null, 0, 4) +
      path('M' + r1(x) + ',' + r1(y) + ' H' + r1(x + w), wave, 2.2) +
      path('M' + r1(x + 12) + ',' + r1(y + h * 0.48) + ' Q' + r1(x + w * 0.35) + ',' + r1(y + h * 0.36) + ' ' + r1(x + w * 0.65) + ',' + r1(y + h * 0.48),
        wave, 1.6, ' stroke-linecap="round"');
  }

  function shrimpIcon(cx, cy, s) {
    var k = s || 1;
    return path('M' + r1(cx - 7 * k) + ',' + r1(cy + 3 * k) + ' Q' + r1(cx) + ',' + r1(cy - 6 * k) + ' ' + r1(cx + 7 * k) + ',' + r1(cy + 1 * k),
      ORANGE, r1(3.2 * k), ' stroke-linecap="round"') +
      dot(cx + 6 * k, cy, 1.2 * k, INK);
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Do otters visit less or more? Answers: [1, 0, 0, 2, 2, 1] ---------- */
  var VISIT_OPTS = [
    q('Ít hơn', 'Less often'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn', 'More often')
  ];
  function vCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'visit', kind: kind, tag: tag, keys: [0, 1, 2], opts: VISIT_OPTS, answer: answer, ask: ask, why: why };
  }
  var VISIT_CASES = [
    vCase('v1', 'bridgeName', q('đổi tên cây cầu', 'rename the bridge'), 1,
      q('Giả sử khúc sông mẫu nước khá sạch, cá vừa phải, cỏ ven bờ rậm. Người ta đặt tên mới cho cây cầu bắc ngang sông. Rái cá ghé ra sao?',
        'Suppose the sample stretch has fairly clean water, moderate fish, and thick grass. People give the bridge a new name. How often do otters visit?'),
      q('Tên cây cầu không đổi lượng cá hay lối bơi, nên rái cá ghé gần như vẫn thế.',
        'Renaming a bridge changes neither fish nor swimming routes, so visits stay about the same.')),
    vCase('v2', 'factoryWaste', q('xưởng xả nước bẩn', 'factory dumps waste'), 0,
      q('Giả sử một xưởng ven sông xả nước bẩn làm nước đục và thiếu oxygen, cá giảm hẳn. Rái cá ghé khúc sông này ra sao?',
        'Suppose a riverside factory dumps dirty water, cutting oxygen and fish sharply. How often do otters visit this stretch?'),
      q('Nước bẩn làm ít cá ăn, nên rái cá ít ghé khúc sông này hơn.',
        'Dirty water leaves far less fish to eat, so otters visit less often.')),
    vCase('v3', 'fineNet', q('vét gần hết cá', 'fine nets clear fish'), 0,
      q('Giả sử người ta quăng lưới mắt nhỏ vét gần hết cá ở khúc sông này, nước và bờ cỏ vẫn như cũ. Rái cá ghé ra sao?',
        'Suppose people cast fine-mesh nets and clear most fish here, while water and grass stay unchanged. How often do otters visit?'),
      q('Gần như hết cá để ăn nên đàn rái cá phải đi chỗ khác, ghé đây ít hơn.',
        'With almost no fish left to eat, otters move elsewhere and visit less often.')),
    vCase('v4', 'doubleFish', q('cá đông gấp đôi', 'fish numbers double'), 2,
      q('Giả sử nước sông giữ sạch đều, cá ở khúc này sinh sôi đông gấp đôi trước kia. Rái cá ghé khúc sông này ra sao?',
        'Suppose the water stays clean and fish in this stretch double in number. How often do otters visit?'),
      q('Có nhiều cá để ăn hơn nên đàn rái cá ghé khúc sông này nhiều hơn.',
        'With twice as much fish to eat, otters visit this stretch more often.')),
    vCase('v5', 'newCreek', q('nối lạch qua đầm cá', 'creek to fish lagoon'), 2,
      q('Giả sử người ta đào thêm con lạch nối khúc sông này thông sang một cái đầm có rất nhiều cá. Rái cá ghé ra sao?',
        'Suppose workers dig a creek linking this stretch to a lagoon full of fish. How often do otters visit?'),
      q('Có thêm lối bơi thông sang nguồn cá dồi dào nên rái cá ghé nhiều hơn.',
        'A new swim route to rich fish stocks brings otters to visit more often.')),
    vCase('v6', 'paintRail', q('sơn lan can đường', 'repaint road rail'), 1,
      q('Giả sử thợ sơn lại màu lan can trên con đường cách bờ cỏ một khoảng, nước và cá không đổi. Rái cá ghé ra sao?',
        'Suppose workers repaint a road railing set back from the grass bank, with water and fish unchanged. How often do otters visit?'),
      q('Màu sơn lan can không đổi lượng cá hay lối đi, nên rái cá ghé gần như vẫn thế.',
        'Rail paint changes neither fish nor access, so visits stay about the same.'))
  ];

  /* ---------- Game 2: Helps or harms otters? Answers: [0, 2, 2, 1, 1, 0] ---------- */
  var HELP_OPTS = [
    q('A: giúp có cá ăn', 'A: helps fish food'),
    q('B: giúp có chỗ nghỉ', 'B: helps resting spot'),
    q('C: làm nguy hiểm thêm', 'C: adds danger')
  ];
  var HELP_ROWS = [
    q('cá ăn', 'fish food'),
    q('chỗ nghỉ', 'rest spot'),
    q('nguy hiểm', 'danger')
  ];
  function hCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'help', kind: kind, tag: tag, keys: [0, 1, 2], opts: HELP_OPTS, answer: answer, ask: ask, why: why };
  }
  var HELP_CASES = [
    hCase('h1', 'filterDrain', q('lọc nước cống', 'filtered drain'), 0,
      q('Nước cống được lọc sạch rồi mới cho ra sông, giúp cá sống lại đông hơn. Việc này thuộc nhóm nào?',
        'Drain water is filtered clean before entering the river, helping fish return. Which group fits?'),
      q('Nước sạch giúp rong và cá hồi phục, tạo thêm nguồn cá ăn cho rái cá (Ý A).',
        'Clean water helps algae and fish recover, giving otters more fish to eat (Choice A).')),
    hCase('h2', 'tornNet', q('lưới rách dưới sông', 'lost net in river'), 2,
      q('Một tấm lưới đánh cá rách bị bỏ quên trôi lơ lửng dưới lòng sông. Việc này thuộc nhóm nào?',
        'A torn fishing net is left floating underwater in the river. Which group fits?'),
      q('Rái cá thở bằng phổi; nếu vướng vào lưới rách dưới nước nó có thể không trồi lên thở được (Ý C).',
        'Otters breathe air with lungs; getting tangled in a lost net underwater is dangerous (Choice C).')),
    hCase('h3', 'fastCars', q('xe nhanh sát bờ', 'fast cars by bank'), 2,
      q('Xe chạy phóng nhanh ban đêm trên con đường nằm sát bờ sông nơi rái cá hay băng qua. Việc này thuộc nhóm nào?',
        'Cars speed at night along a road right beside the bank where otters cross. Which group fits?'),
      q('Xe chạy nhanh sát bờ dễ cán trúng rái cá khi đàn băng qua đường (Ý C).',
        'Fast cars near the bank can hit otters when a family crosses the road (Choice C).')),
    hCase('h4', 'thickGrass', q('giữ đám cỏ rậm', 'keep thick grass'), 1,
      q('Thành phố chừa lại một đám cỏ rậm không cắt sát ven sông. Việc này thuộc nhóm nào?',
        'The city leaves a patch of thick uncut grass along the river edge. Which group fits?'),
      q('Đám cỏ rậm ven sông che chắn cho đàn rái cá leo lên nghỉ và lăn khô lông (Ý B).',
        'Thick bank grass shelters otters when they climb out to rest and dry their fur (Choice B).')),
    hCase('h5', 'quietSandbar', q('rào cồn cát nhỏ', 'fence sandbar'), 1,
      q('Người ta rào một cồn cát nhỏ giữa sông để vắng người qua lại quấy rầy. Việc này thuộc nhóm nào?',
        'Managers fence off a small river sandbar so people do not disturb it. Which group fits?'),
      q('Cồn cát yên tĩnh ít người giúp đàn rái cá có chỗ nghỉ an toàn (Ý B).',
        'A quiet sandbar free of crowds gives otters a safe place to rest (Choice B).')),
    hCase('h6', 'spawnBan', q('cấm bắt mùa cá đẻ', 'spawning fish ban'), 0,
      q('Chính quyền cấm đánh bắt cá trong mùa cá đẻ trứng trên khúc sông này. Việc này thuộc nhóm nào?',
        'Authorities ban fishing during the spawning season on this river stretch. Which group fits?'),
      q('Ngừng đánh bắt lúc cá đẻ giúp đàn cá sinh sôi mạnh, rái cá có đủ cá ăn (Ý A).',
        'Pausing fishing while fish spawn keeps fish numbers strong for otters to eat (Choice A).'))
  ];

  var GAMES = [
    {
      id: 'visit', task: 'b8ke-t1',
      name: q('Rái cá ghé khúc sông này ít hơn hay nhiều hơn?', 'Do otters visit this stretch less or more?'),
      rule: q('Mỗi câu giả sử đổi đúng một thứ ở khúc sông mẫu (nước khá sạch, cá vừa phải, cỏ ven bờ rậm). Con đoán rái cá ghé ít hơn, vẫn thế hay nhiều hơn.',
        'Each case changes one thing on a supposed sample stretch (fairly clean water, moderate fish, thick grass). Guess if otters visit less, about the same, or more.'),
      cases: VISIT_CASES
    },
    {
      id: 'help', task: 'b8ke-t2',
      name: q('Việc này giúp hay hại rái cá?', 'Does this help or harm otters?'),
      rule: q('Xem từng việc xảy ra quanh con sông rồi chọn nhóm đúng: A giúp có cá ăn, B giúp có chỗ nghỉ, hay C làm nguy hiểm thêm.',
        'Look at each riverside event and pick: A helps fish food, B helps a resting spot, or C adds danger.'),
      cases: HELP_CASES
    }
  ];

  var NEED = 4;

  function drawVisitEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the change, never the result */
    var s = rect(18, 18, 164, 144, SKY, LINE, 2, 10);
    if (kind === 'factoryWaste') {
      s += riverStrip(20, 104, 160, 56, true) +
        rect(26, 48, 44, 46, CITY_DARK, LINE, 1.5, 3) +
        rect(34, 30, 10, 20, SLATE, LINE, 1.2) +
        path('M70,84 H102 V106', DIRTY_DARK, 7, ' stroke-linecap="round"') +
        dot(106, 114, 5, DIRTY_DARK) + dot(118, 120, 4, DIRTY_DARK);
    } else if (kind === 'bridgeName') {
      s += riverStrip(20, 110, 160, 50, false) +
        path('M24,96 Q100,66 176,96', SLATE, 6, ' stroke-linecap="round"') +
        rect(68, 34, 64, 24, '#fef3c7', LINE, 1.6, 4) +
        path('M78,46 H122', BLUE, 2.6);
    } else if (kind === 'fineNet') {
      s += riverStrip(20, 96, 160, 64, false) +
        path('M52,58 Q100,136 148,58', LINE, 2.4) +
        path('M66,76 H134 M76,94 H124 M86,112 H114 M80,68 V116 M100,68 V122 M120,68 V116', SLATE, 1.3) +
        fish(92, 92, 0.55) + fish(108, 102, 0.55, true);
    } else if (kind === 'doubleFish') {
      s += riverStrip(20, 92, 160, 68, false) +
        grassBank(20, 62, 68, 34) +
        weed(42, 156, 22) + weed(146, 156, 22) +
        fish(62, 114, 0.72) + fish(104, 122, 0.72) + fish(142, 112, 0.72, true) +
        fish(84, 142, 0.68) + fish(128, 144, 0.68, true);
    } else if (kind === 'newCreek') {
      s += rect(20, 74, 160, 86, '#dcfce7', null, 0, 6) +
        rect(22, 124, 156, 30, WATER, SURF, 1.6, 4) +
        oval(134, 88, 36, 20, WATER, SURF) +
        path('M82,126 Q98,104 114,96', WATER, 12, ' stroke-linecap="round"') +
        path('M82,126 Q98,104 114,96', SURF, 1.8, ' stroke-dasharray="4 3"') +
        fish(126, 86, 0.58) + fish(144, 92, 0.58, true);
    } else if (kind === 'paintRail') {
      s += riverStrip(20, 122, 160, 38, false) +
        grassBank(20, 84, 120, 40) +
        path('M30,76 H166 M44,76 V92 M84,76 V92 M124,76 V92 M156,76 V92', ORANGE, 3.2) +
        rect(134, 42, 18, 18, '#38bdf8', LINE, 1.4, 3);
    }
    return s;
  }

  function drawVisitResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var bg = ans === 2 ? '#f0fdf4' : ans === 0 ? '#fef2f2' : '#ffffff';
    var bd = ans === 2 ? GREEN : ans === 0 ? RED : LINE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      '<g class="badge" data-ans="' + ans + '">' +
      riverStrip(228, 114, 150, 44, ans === 0);
    if (ans === 2) {
      s += otter(274, 86, 0.85) + otter(328, 92, 0.72, { flip: true }) +
        fish(264, 134, 0.65) + fish(306, 138, 0.65) + fish(344, 132, 0.65, true) +
        KL.svg.arrow(356, 72, 356, 30, GREEN, 4.5);
    } else if (ans === 1) {
      s += otter(286, 92, 0.85) + fish(280, 136, 0.65) +
        path('M336,56 H368 M336,70 H368', BLUE, 4.2, ' stroke-linecap="round"');
    } else {
      s += otter(276, 92, 0.78, { flip: true }) +
        KL.svg.arrow(356, 30, 356, 72, RED, 4.5) +
        crossMark(356, 94, 7);
    }
    return s + '</g></g>';
  }

  function drawHelpEvent(kind) {
    /* Left panel x=16..184, y=18..166 */
    var s = rect(16, 18, 168, 148, SKY, LINE, 2, 10);
    if (kind === 'filterDrain') {
      s += riverStrip(18, 112, 164, 52, false) +
        rect(28, 56, 48, 36, '#f8fafc', SURF, 2, 6) +
        path('M38,68 H66 M38,78 H66', SURF, 2) +
        path('M76,74 H104 V112', SURF, 5, ' stroke-linecap="round"') +
        fish(72, 138, 0.72) + fish(126, 140, 0.72, true);
    } else if (kind === 'tornNet') {
      s += riverStrip(18, 72, 164, 92, false) +
        path('M48,92 L152,102 L140,148 L58,142 Z', LINE, 2) +
        path('M72,94 L68,142 M100,97 L98,145 M128,100 L122,146 M52,118 L146,124', SLATE, 1.4);
    } else if (kind === 'fastCars') {
      s += rect(18, 20, 164, 78, '#1e293b', null, 0, 6) +
        rect(18, 96, 164, 28, '#64748b', LINE, 1.4) +
        riverStrip(18, 126, 164, 38, false) +
        rect(62, 82, 54, 20, RED, LINE, 1.6, 5) +
        dot(74, 104, 5, INK) + dot(104, 104, 5, INK) +
        path('M120,88 L158,82 M120,94 L158,98', '#fde047', 2.4, ' stroke-linecap="round"');
    } else if (kind === 'thickGrass') {
      s += riverStrip(18, 118, 164, 46, false) +
        grassBank(18, 70, 140, 52) +
        path('M46,82 L40,56 M54,82 L56,52 M66,82 L72,56 M82,82 L78,54 M92,82 L98,56', LEAF, 3, ' stroke-linecap="round"');
    } else if (kind === 'quietSandbar') {
      s += riverStrip(18, 86, 164, 78, false) +
        oval(100, 124, 56, 20, SAND, BANK) +
        path('M62,118 V98 M86,114 V94 M114,114 V94 M138,118 V98 M58,104 H142', OTTER_DARK, 2.4);
    } else if (kind === 'spawnBan') {
      s += riverStrip(18, 94, 164, 70, false) +
        fish(72, 124, 0.78) + fish(126, 134, 0.72, true) +
        dot(96, 142, 2.4, '#fef08a') + dot(102, 145, 2.4, '#fef08a') + dot(92, 148, 2.4, '#fef08a') +
        dot(146, 52, 18, '#ffffff', RED) + path('M134,40 L158,64', RED, 3.2);
    }
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'visit') {
      s += drawVisitEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawVisitResult(c.answer);
      }
      s += KL.svg.t(200, 206, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
      return s;
    }
    /* Game 2: left event scene + right 3 category rows A / B / C (no rect or path near text) */
    s += drawHelpEvent(c.kind);
    HELP_ROWS.forEach(function (label, i) {
      var y = 18 + i * 52, isAns = i === c.answer, p = 'ABC'[i] + ': ';
      var txt = KL.svg.t(276, y + 30, p + label.vi, p + label.en, { size: 22, weight: 700, fill: done && isAns ? GREEN : INK });
      s += done && isAns ? '<g class="best">' + txt + '</g>' : txt;
    });
    if (done) {
      s += '<g class="found">' + HELP_ROWS.map(function (_, i) {
        var yc = 40 + i * 52;
        return i === c.answer ? checkMark(378, yc) : crossMark(378, yc, 6);
      }).join('') + '</g>';
    }
    s += KL.svg.t(200, 210, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-otter-river-w', '.b8ke .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8ke .wk-seg{flex-wrap:wrap}.b8ke .wk-seg button{min-height:46px;min-width:48px}.b8ke .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8ke'), redraw = [];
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
    marks: marks, VISIT_CASES: VISIT_CASES, HELP_CASES: HELP_CASES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, poly: poly,
      otter: otter, fish: fish, weed: weed, citySkyline: citySkyline,
      grassBank: grassBank, riverStrip: riverStrip, shrimpIcon: shrimpIcon,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-otter-river/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
