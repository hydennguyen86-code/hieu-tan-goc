/* Widget for c8-salt-field: (1) what is happening in a solar salt pond at a given °Be reading
 * (evaporation only / gypsum settling / table salt crystallising / bittern too strong),
 * (2) what a salt maker should do in each field situation (transfer ponds, store before rain,
 * skim after rain, drain bittern, spread water thin).
 * Every guess comes before its result; only the first guess of each case counts. All readings and
 * field situations are made up (giả sử); thresholds follow solar-pond salt making (about 3–14 °Be
 * evaporation, 14–25 °Be gypsum, 25–30 °Be table salt, above 30 °Be drain bittern).
 * Pure SVG helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (độ Bé|°Bé|%|kg|g|L|m|cm|ngày|giờ)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°Be|Be|%|kg|g|L|m|cm|days?|hours?)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', EARTH = '#b45309',
    FLOOR = '#92400e', WATER = '#bae6fd', BRINE = '#7dd3fc', STRONG = '#38bdf8',
    BITTERN = '#fde68a', SURF = '#0284c7', BLUE = '#1d4ed8', GREEN = '#15803d',
    RED = '#dc2626', AMBER = '#d97706';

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
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '') + '/>';
  }
  function sunIcon(cx, cy, r) {
    var rad = r || 12, out = rad + 6, d = Math.round(out * 0.72), s = dot(cx, cy, rad, '#fbbf24', AMBER);
    var rays = [
      [0, -rad - 2, 0, -out], [0, rad + 2, 0, out], [-rad - 2, 0, -out, 0], [rad + 2, 0, out, 0],
      [-d + 3, -d + 3, -d, -d], [d - 3, -d + 3, d, -d], [-d + 3, d - 3, -d, d], [d - 3, d - 3, d, d]
    ];
    rays.forEach(function (v) {
      s += path('M' + (cx + v[0]) + ',' + (cy + v[1]) + ' L' + (cx + v[2]) + ',' + (cy + v[3]), AMBER, 2.2, ' stroke-linecap="round"');
    });
    return s;
  }
  function cloudRain(cx, cy, drops) {
    var s = dot(cx - 13, cy, 10, '#94a3b8') + dot(cx, cy - 4, 13, '#94a3b8') + dot(cx + 13, cy, 10, '#94a3b8') +
      rect(cx - 13, cy, 26, 10, '#94a3b8');
    for (var i = 0; i < (drops || 3); i++) {
      var dx = cx - 10 + i * 10;
      s += path('M' + dx + ',' + (cy + 13) + ' L' + (dx - 2) + ',' + (cy + 21), SURF, 2.2, ' stroke-linecap="round"');
    }
    return s;
  }
  /** Cross-section of a shallow salt pond with earthen walls and liquid fill. */
  function pond(x, y, w, h, waterFill, waterLevel) {
    var bank = 12, fh = 10, lvl = waterLevel != null ? waterLevel : 0.65;
    var innerH = h - fh, wy = y + Math.round(innerH * (1 - lvl)), wh = y + innerH - wy;
    return rect(x + bank, wy, w - 2 * bank, wh, waterFill || WATER) +
      path('M' + r1(x + bank) + ',' + r1(wy) + ' H' + r1(x + w - bank), SURF, 2.5) +
      rect(x, y, bank, h, EARTH, LINE, 1.8, 2) +
      rect(x + w - bank, y, bank, h, EARTH, LINE, 1.8, 2) +
      rect(x, y + innerH, w, fh, FLOOR, LINE, 1.8, 2);
  }
  /** Wavy evaporation lines rising upward from (x, y). */
  function vapour(x, y, count, gap) {
    var s = '', n = count || 3, g = gap || 26, x0 = x - (n - 1) * g / 2;
    for (var i = 0; i < n; i++) {
      var xi = r1(x0 + i * g);
      s += path('M' + xi + ',' + r1(y) + ' Q' + r1(xi - 5) + ',' + r1(y - 8) + ' ' + xi + ',' + r1(y - 16) +
        ' Q' + r1(xi + 5) + ',' + r1(y - 24) + ' ' + xi + ',' + r1(y - 30), SURF, 2.4, ' stroke-linecap="round"');
    }
    return s;
  }
  /** White salt crystals (squares) or tan gypsum flakes along y from x0 across w. */
  function crystals(x0, y, w, kind) {
    var s = '', step = kind === 'salt' ? 18 : 22, count = Math.floor(w / step);
    for (var i = 0; i < count; i++) {
      var cx = x0 + 8 + i * step;
      if (kind === 'salt') {
        s += rect(cx, y - 9, 10, 10, '#ffffff', LINE, 1.5, 1);
      } else if (kind === 'gyp') {
        s += '<polygon points="' + cx + ',' + (y - 6) + ' ' + (cx + 7) + ',' + (y - 10) + ' ' +
          (cx + 14) + ',' + (y - 6) + ' ' + (cx + 7) + ',' + (y - 1) + '" fill="#fed7aa" stroke="#9a3412" stroke-width="1.3"/>';
      } else {
        s += dot(cx + 5, y - 5, 4.2, '#b45309', '#78350f');
      }
    }
    return s;
  }
  function saltHeap(cx, y, w, h, fill) {
    return '<polygon points="' + r1(cx - w / 2) + ',' + r1(y) + ' ' + r1(cx) + ',' + r1(y - h) +
      ' ' + r1(cx + w / 2) + ',' + r1(y) + '" fill="' + (fill || '#ffffff') + '" stroke="' + LINE + '" stroke-width="2" stroke-linejoin="round"/>';
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }
  function miniIcon(cx, cy, kind) {
    if (kind === 'move') {
      return rect(cx - 20, cy - 8, 16, 16, BRINE, LINE, 1.6, 2) +
        rect(cx + 4, cy - 8, 16, 16, WATER, LINE, 1.6, 2) +
        path('M' + (cx - 4) + ',' + cy + ' H' + (cx + 4) + ' M' + (cx + 1) + ',' + (cy - 4) + ' L' + (cx + 5) + ',' + cy + ' L' + (cx + 1) + ',' + (cy + 4), BLUE, 2.4, ' stroke-linecap="round"');
    }
    if (kind === 'pit') {
      return '<polygon points="' + (cx - 20) + ',' + (cy - 4) + ' ' + cx + ',' + (cy - 16) + ' ' + (cx + 20) + ',' + (cy - 4) + '" fill="#94a3b8" stroke="' + LINE + '" stroke-width="1.6" stroke-linejoin="round"/>' +
        rect(cx - 14, cy - 4, 28, 20, STRONG, LINE, 1.6, 2);
    }
    if (kind === 'skim') {
      return rect(cx - 16, cy - 4, 32, 18, STRONG, LINE, 1.6, 2) +
        rect(cx - 16, cy - 11, 32, 7, '#e0f2fe', LINE, 1.4, 1) +
        path('M' + (cx - 12) + ',' + (cy - 15) + ' H' + (cx + 16) + ' M' + (cx + 11) + ',' + (cy - 19) + ' L' + (cx + 17) + ',' + (cy - 15) + ' L' + (cx + 11) + ',' + (cy - 11), BLUE, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'drain') {
      return rect(cx - 18, cy - 12, 22, 18, BITTERN, LINE, 1.6, 2) +
        path('M' + (cx + 4) + ',' + (cy - 2) + ' H' + (cx + 18) + ' L' + (cx + 18) + ',' + (cy + 14), AMBER, 3.2, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    if (kind === 'wide') {
      return rect(cx - 20, cy + 2, 40, 10, WATER, LINE, 1.6, 2) +
        path('M' + (cx - 10) + ',' + (cy - 3) + ' V' + (cy - 13) + ' M' + cx + ',' + (cy - 3) + ' V' + (cy - 15) + ' M' + (cx + 10) + ',' + (cy - 3) + ' V' + (cy - 13), SURF, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'deep') {
      return rect(cx - 10, cy - 14, 20, 28, STRONG, LINE, 1.6, 2) +
        path('M' + (cx - 10) + ',' + (cy - 6) + ' H' + (cx + 10), SURF, 2);
    }
    if (kind === 'stir') {
      return rect(cx - 16, cy - 10, 32, 24, BRINE, LINE, 1.6, 2) +
        path('M' + (cx - 8) + ',' + (cy - 4) + ' Q' + cx + ',' + (cy + 10) + ' ' + (cx + 8) + ',' + (cy - 4), LINE, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'dry') {
      return rect(cx - 18, cy + 4, 36, 10, '#fef3c7', LINE, 1.6, 2) +
        dot(cx - 6, cy + 2, 3, '#b45309') + dot(cx + 6, cy + 2, 3, '#b45309') + sunIcon(cx, cy - 11, 5);
    }
    if (kind === 'rake') {
      return saltHeap(cx, cy + 12, 30, 18, '#ffffff') +
        path('M' + (cx - 16) + ',' + (cy + 12) + ' H' + (cx + 16), LINE, 2);
    }
    if (kind === 'cover') {
      return rect(cx - 18, cy - 8, 36, 8, '#64748b', LINE, 1.6, 2) +
        rect(cx - 16, cy, 32, 14, WATER, LINE, 1.6, 2);
    }
    return rect(cx - 16, cy - 10, 32, 22, WATER, LINE, 1.6, 2);
  }

  /* ---------- Game 1: What forms first? Answer places: [0, 2, 2, 1, 1, 0] (rhythm-proof for NEED = 4) ---------- */
  var STAGE_OPT = {
    evap: q('Chưa có gì đáng kể', 'Nothing much yet'),
    gyp: q('Thạch cao lắng đáy', 'Gypsum settles'),
    salt: q('Muối ăn kết tinh', 'Table salt forms'),
    bittern: q('Nước ót quá đậm', 'Bittern too strong')
  };
  var STAGE_PIC = {
    evap: q('Nước bay hơi dần', 'Water evaporates'),
    gyp: q('Thạch cao lắng đáy', 'Gypsum settles'),
    salt: q('Muối ăn kết tinh', 'Table salt forms'),
    bittern: q('Nước ót quá đậm', 'Bittern too strong')
  };
  function sCase(id, be, stage, keys, answer, why) {
    return {
      id: id, game: 'stage', be: be, stage: stage, keys: keys,
      opts: keys.map(function (k) { return STAGE_OPT[k]; }), answer: answer, why: why,
      ask: q('Giả sử máy đo nước mặn trong ô báo ' + be + ' độ Bé. Ở ô này đang thấy gì?',
        'Suppose the brine meter in this pond reads ' + be + ' °Be. What is happening here?')
    };
  }
  var STAGES = [
    sCase('s1', 7, 'evap', ['evap', 'gyp', 'salt'], 0,
      q('7 độ Bé nằm trong khoảng 3–14 độ Bé: nước mới bay hơi dần, chưa có lớp rắn đáng kể.',
        '7 °Be sits in 3–14 °Be: water is just evaporating, with no noticeable solid layer yet.')),
    sCase('s2', 27, 'salt', ['evap', 'gyp', 'salt'], 2,
      q('27 độ Bé nằm trong khoảng 25–30 độ Bé: muối ăn đang kết tinh thành hạt trắng ở đáy ô.',
        '27 °Be sits in 25–30 °Be: table salt is crystallising into white grains on the pond floor.')),
    sCase('s3', 19, 'gyp', ['evap', 'salt', 'gyp'], 2,
      q('19 độ Bé nằm trong khoảng 14–25 độ Bé: thạch cao đã tới mức bão hoà và đang lắng xuống đáy.',
        '19 °Be sits in 14–25 °Be: gypsum has reached saturation and is settling on the floor.')),
    sCase('s4', 32, 'bittern', ['salt', 'bittern', 'gyp'], 1,
      q('32 độ Bé đã vượt 30 độ Bé: đây là nước ót quá đậm, dễ làm muối đắng bám vào muối ăn.',
        '32 °Be is past 30 °Be: the bittern is too strong and risks mixing bitter salts into table salt.')),
    sCase('s5', 11, 'evap', ['gyp', 'evap', 'salt'], 1,
      q('11 độ Bé vẫn dưới mốc khoảng 14 độ Bé nên nước đang bay hơi, thạch cao chưa lắng đáng kể.',
        '11 °Be is still below about 14 °Be, so water evaporates with little gypsum settling yet.')),
    sCase('s6', 28, 'salt', ['salt', 'bittern', 'gyp'], 0,
      q('28 độ Bé nằm trong khoảng 25–30 độ Bé, đúng vùng muối ăn kết tinh trên ô thu muối.',
        '28 °Be lies inside 25–30 °Be, the range where table salt crystallises on the harvest pond.'))
  ];

  /* ---------- Game 2: What should you do now? Answer places: [2, 1, 1, 0, 0, 2] ---------- */
  var PLAN_ABC = [q('Việc A', 'Plan A'), q('Việc B', 'Plan B'), q('Việc C', 'Plan C')];
  function aCase(id, rows, answer, ask, why) {
    return { id: id, game: 'action', rows: rows, keys: [0, 1, 2], opts: PLAN_ABC, answer: answer, ask: ask, why: why };
  }
  /* Each row: [iconKey, viLabel (<=16 chars), enLabel (<=17 chars)] */
  var ACTIONS = [
    aCase('a1', [
      ['dry', 'Phơi thêm ô cũ', 'Keep drying here'],
      ['drain', 'Tháo bỏ hết nước', 'Drain it all out'],
      ['move', 'Dẫn sang ô muối', 'Move to salt pond']
    ], 2,
      q('Ô thạch cao vừa lên tới 25 độ Bé (giả sử), trời đang nắng ráo. Người làm muối nên làm gì bây giờ?',
        'The gypsum pond just hit 25 °Be (suppose) under clear sun. What should the salt maker do now?'),
      q('25 độ Bé là lúc phần lớn thạch cao đã lắng. Cần dẫn nước sang ô kết tinh để thu muối ăn sạch hơn.',
        'At 25 °Be most gypsum has settled. Move the brine to the crystallising pond for cleaner table salt.')),
    aCase('a2', [
      ['wait', 'Cứ để nguyên ô', 'Leave it in pond'],
      ['pit', 'Rút xuống hố che', 'Store & cover'],
      ['deep', 'Bơm thêm nước', 'Pump more water']
    ], 1,
      q('Mây đen kéo tới, trời sắp mưa to, trên ô kết tinh đang có nước mặn 27 độ Bé (giả sử). Làm gì bây giờ?',
        'Dark rain clouds are coming while the crystallising pond holds 27 °Be brine (suppose). What now?'),
      q('Phải rút nước đậm xuống hố chứa sâu và che lại để mưa không pha loãng công phơi nhiều ngày.',
        'Move the strong brine into a deep covered pit so rain does not dilute days of drying.')),
    aCase('a3', [
      ['stir', 'Khuấy đều lên', 'Stir both layers'],
      ['skim', 'Gạn lớp nước mặt', 'Skim top layer'],
      ['drain', 'Tháo bỏ cả ô', 'Dump whole pond']
    ], 1,
      q('Cơn mưa rào vừa tạnh, trên mặt ô nước đậm có lớp nước mưa nhạt mỏng (giả sử). Làm gì bây giờ?',
        'A shower just stopped, leaving a thin freshwater layer atop strong brine (suppose). What now?'),
      q('Nước mưa nhẹ hơn nên tạm nổi trên mặt. Gạn sớm lớp mặt giúp giữ lại phần nước đậm bên dưới.',
        'Lighter rainwater sits on top briefly. Skimming it early saves the strong brine underneath.')),
    aCase('a4', [
      ['drain', 'Tháo bỏ nước ót', 'Drain the bittern'],
      ['dry', 'Phơi tới khô cạn', 'Dry completely'],
      ['move', 'Đổ lại ô đầu', 'Send to pond 1']
    ], 0,
      q('Ô kết tinh vừa cào gần hết muối ăn, phần nước còn lại đã lên 31 độ Bé (giả sử). Làm gì bây giờ?',
        'Most table salt has been raked up and leftover brine reached 31 °Be (suppose). What now?'),
      q('Nước đã vượt 30 độ Bé là nước ót giàu muối đắng, cần tháo bỏ, không phơi cạn hay trộn lại.',
        'Past 30 °Be the brine is bitter-salt bittern; drain it instead of drying out or mixing back.')),
    aCase('a5', [
      ['wide', 'Chia nông, rộng', 'Spread thin'],
      ['deep', 'Đổ thêm cho sâu', 'Make it deeper'],
      ['cover', 'Che bạt kín nắng', 'Cover from sun']
    ], 0,
      q('Một ô bốc hơi đang chứa nước biển quá sâu (giả sử), phơi mấy ngày độ đậm tăng rất chậm. Làm gì bây giờ?',
        'An evaporation pond holds seawater too deep (suppose) and concentrates very slowly. What now?'),
      q('Chia nước ra ô rộng và nông làm tăng mặt thoáng, giúp nước bay hơi nhanh hơn nhiều.',
        'Spreading water thin across wide shallow ponds enlarges the surface and speeds up evaporation.')),
    aCase('a6', [
      ['rake', 'Cào lấy muối ăn', 'Rake table salt'],
      ['drain', 'Tháo bỏ nước này', 'Drain it away'],
      ['move', 'Sang ô thạch cao', 'Move to middle']
    ], 2,
      q('Ô bốc hơi đầu tiên vừa đạt 14 độ Bé (giả sử), chuẩn bị tới lúc thạch cao lắng. Làm gì bây giờ?',
        'The first evaporation pond just reached 14 °Be (suppose), where gypsum starts settling. What now?'),
      q('Tới khoảng 14 độ Bé thì dẫn nước sang ô giữa (14–25 độ Bé) để thạch cao lắng lại ở đó.',
        'Around 14 °Be, move the brine to middle ponds (14–25 °Be) so gypsum settles out there.'))
  ];

  var GAMES = [
    {
      id: 'stage', task: 'c8sf-t1',
      name: q('Chất nào ra trước?', 'What forms first?'),
      rule: q('Độ Bé đo độ đậm nước mặn: 3–14 bay hơi, 14–25 thạch cao lắng, 25–30 muối ăn kết tinh, trên 30 là nước ót quá đậm.',
        'Baume degree (°Be) measures brine strength: 3–14 evaporation, 14–25 gypsum, 25–30 table salt, above 30 bitter bittern.'),
      cases: STAGES
    },
    {
      id: 'action', task: 'c8sf-t2',
      name: q('Làm gì bây giờ?', 'What should you do now?'),
      rule: q('Đọc tình huống giả sử trên đồng muối rồi chọn một trong ba việc A, B, C hợp lí nhất.',
        'Read the made-up salt-field situation and pick the best action among A, B, or C.'),
      cases: ACTIONS
    }
  ];

  var NEED = 4;

  function drawStage(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    s += sunIcon(60, 42, 12);
    s += rect(126, 14, 148, 54, '#ffffff', BLUE, 2, 10);
    s += KL.svg.t(200, 36, nbVi(c.be + ' độ Bé'), nbEn(c.be + ' °Be'), { size: 22, weight: 800, fill: BLUE });
    var waterCol = !done ? BRINE : c.stage === 'bittern' ? BITTERN : c.stage === 'salt' ? STRONG : c.stage === 'gyp' ? BRINE : WATER;
    s += pond(24, 96, 352, 78, waterCol, done && c.stage === 'bittern' ? 0.35 : 0.65);
    if (!done) {
      s += rect(306, 16, 66, 52, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"');
      s += KL.svg.t(339, 53, '?', '?', { size: 32, weight: 800, fill: RED });
      s += KL.svg.t(200, 212, 'Ô phơi nước mặn', 'Solar brine pond', { size: 22, weight: 700, fill: INK });
    } else {
      s += '<g class="found">';
      if (c.stage === 'evap') s += vapour(200, 106, 4, 62);
      else if (c.stage === 'gyp') s += crystals(44, 162, 312, 'gyp');
      else if (c.stage === 'salt') s += crystals(44, 162, 312, 'salt');
      else s += crystals(44, 162, 312, 'bittern');
      s += c.stage === 'bittern' ? crossMark(339, 42, 10) : checkMark(339, 42);
      s += '</g>';
      var lbl = STAGE_PIC[c.stage];
      var col = c.stage === 'bittern' ? RED : c.stage === 'salt' ? GREEN : BLUE;
      s += KL.svg.t(200, 212, lbl.vi, lbl.en, { size: 22, weight: 700, fill: col });
    }
    return s;
  }

  function drawAction(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (5 + 82 * c.answer) + '" width="388" height="82" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 46 + 82 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += KL.svg.t(24, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        miniIcon(64, yc, row[0]) +
        KL.svg.t(224, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 46 + 82 * i;
        return i === c.answer ? checkMark(370, yc) : crossMark(370, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'stage' ? drawStage(c, done) : drawAction(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-salt-field-w', '.c8sf .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8sf .wk-seg{flex-wrap:wrap}.c8sf .wk-seg button{min-height:46px;min-width:48px}.c8sf .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8sf'), redraw = [];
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
    marks: marks, STAGES: STAGES, ACTIONS: ACTIONS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, sunIcon: sunIcon, cloudRain: cloudRain,
      pond: pond, vapour: vapour, crystals: crystals, saltHeap: saltHeap,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-salt-field/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
