/* Widget for b8-hermit-crab:
 * (1) Empty shell: claimed fast or slow? (6 assumed cases from a 30-min baseline on a 40-crab beach,
 *     answers: [1, 2, 2, 0, 0, 1]).
 * (2) What does this clue tell? (6 real-world hermit crab clues, answers: [0, 1, 1, 2, 2, 0]).
 * Every guess comes before its result; only the first guess of each case counts (NEED = 4).
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|g|phút|giờ|câu|vỏ|con|hộp|món|tháng|năm|ngày)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mm|cm|m|g|min|minutes?|hours?|cases?|shells?|crabs?|boxes?|objects?|months?|years?|days?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SAND = '#fef3c7', SAND_LIGHT = '#fef9c3', SAND_STROKE = '#d97706',
    SEA = '#bae6fd', SURF = '#0284c7', BLUE = '#1d4ed8',
    CRAB = '#f97316', CRAB_BIG = '#ea580c', CRAB_STROKE = '#9a3412',
    SHELL = '#d6b48c', SHELL_STROKE = '#855832',
    EMPTY_FILL = '#ffffff', EMPTY_STROKE = '#475569',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706';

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
      '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + tr + '/>';
  }
  function poly(pts, fill, stroke, sw) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.3) + '" stroke-linejoin="round"' : '') + '/>';
  }

  /** Spiral snail shell: light brown when occupied, white with dark-grey outline when empty. */
  function shellSpiral(cx, cy, r, opts) {
    var o = opts || {};
    var fill = o.fill || (o.empty ? EMPTY_FILL : SHELL);
    var stroke = o.stroke || (o.empty ? EMPTY_STROKE : SHELL_STROKE);
    var s = oval(cx, cy, r, r * 0.78, fill, stroke);
    s += path('M' + r1(cx - r * 0.56) + ',' + r1(cy) + ' Q' + r1(cx) + ',' + r1(cy - r * 0.62) + ' ' + r1(cx + r * 0.56) + ',' + r1(cy), stroke, r1(Math.max(1.2, r * 0.1)));
    s += path('M' + r1(cx - r * 0.24) + ',' + r1(cy + r * 0.14) + ' Q' + r1(cx + r * 0.18) + ',' + r1(cy - r * 0.3) + ' ' + r1(cx + r * 0.48) + ',' + r1(cy - r * 0.04), stroke, r1(Math.max(1, r * 0.08)));
    if (o.hole) s += dot(cx - r * 0.1, cy + r * 0.05, Math.max(3, r * 0.24), '#334155');
    if (o.crack) s += path('M' + r1(cx - r * 0.25) + ',' + r1(cy - r * 0.35) + ' L' + r1(cx + r * 0.05) + ',' + r1(cy) + ' L' + r1(cx - r * 0.12) + ',' + r1(cy + r * 0.38), '#334155', 1.8);
    return s;
  }

  /** Orange hermit crab inside a light-brown spiral shell, with 2 claws (one noticeably bigger). */
  function hermitCrab(cx, cy, s, opts) {
    var k = s || 1, o = opts || {}, dir = o.flip ? -1 : 1;
    var out = shellSpiral(cx + dir * 7 * k, cy, 13 * k, { empty: false, crack: o.crack });
    /* Legs */
    out += path(
      'M' + r1(cx - dir * 4 * k) + ',' + r1(cy + 5 * k) + ' L' + r1(cx - dir * 10 * k) + ',' + r1(cy + 12 * k) +
      ' M' + r1(cx - dir * 1 * k) + ',' + r1(cy + 6 * k) + ' L' + r1(cx - dir * 5 * k) + ',' + r1(cy + 13 * k),
      CRAB_STROKE, r1(1.6 * k), ' stroke-linecap="round"'
    );
    /* Head */
    out += dot(cx - dir * 6 * k, cy + 2 * k, 5.2 * k, CRAB, CRAB_STROKE);
    /* Bigger claw (upper) + smaller claw (lower) */
    out += oval(cx - dir * 14 * k, cy - 2.5 * k, 6.2 * k, 4 * k, CRAB_BIG, CRAB_STROKE, -12 * dir);
    out += oval(cx - dir * 13 * k, cy + 6 * k, 3.6 * k, 2.3 * k, CRAB, CRAB_STROKE, 12 * dir);
    /* Eye stalks */
    out += dot(cx - dir * 8 * k, cy - 3.5 * k, 1.3 * k, INK);
    return out;
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Empty shell claimed fast or slow? Answers: [1, 2, 2, 0, 0, 1] ---------- */
  var SPEED_OPTS = [
    q('Mau hơn 30 phút', 'Faster than 30 min'),
    q('Gần như vẫn thế', 'About the same'),
    q('Lâu hơn 30 phút', 'Slower than 30 min')
  ];
  function g1Case(id, kind, tag, answer, mins, ask, why) {
    return { id: id, game: 'speed', kind: kind, tag: tag, opts: SPEED_OPTS, answer: answer, mins: mins, ask: ask, why: why };
  }
  var SPEED_CASES = [
    g1Case('s1', 'timer', q('đổi người bấm giờ', 'different timer'), 1, 30,
      q('Giả sử mốc là 1 vỏ lành cỡ vừa ở bãi 40 con thì sau 30 phút có chủ. Nếu chỉ đổi người cầm đồng hồ bấm giờ, vỏ có chủ mau hơn, gần như vẫn thế hay lâu hơn?',
        'Suppose a medium intact shell on a 40-crab beach is claimed in 30 min. If only the person timing changes, is it claimed faster, about the same, or slower?'),
      q('Giả sử vẫn khoảng 30 phút: đổi người bấm giờ không đổi số con hay lối đi trên bãi.',
        'Assumed about 30 min: changing who holds the stopwatch does not change crab numbers or paths.')),
    g1Case('s2', 'few', q('bãi chỉ có 5 con', 'only 5 crabs'), 2, 75,
      q('Giả sử mốc là 40 con mất 30 phút. Nếu bãi này thưa, chỉ có 5 con ốc mượn hồn thì vỏ trống có chủ mau hơn, gần như vẫn thế hay lâu hơn?',
        'Suppose the 40-crab baseline takes 30 min. If this sparse beach has only 5 hermit crabs, is the shell claimed faster, about the same, or slower?'),
      q('Giả sử khoảng 75 phút: bãi thưa nên lâu mới có con bò ngang gặp vỏ trống.',
        'Assumed about 75 min: with so few crabs, it takes much longer for one to encounter the shell.')),
    g1Case('s3', 'far', q('đặt xa lối hay đi', 'far from the trail'), 2, 65,
      q('Giả sử mốc là 40 con mất 30 phút. Nếu đặt vỏ trống tít trên bờ cát khô, xa chỗ chúng hay đi thì vỏ có chủ mau hơn, gần như vẫn thế hay lâu hơn?',
        'Suppose the baseline takes 30 min. If the empty shell is placed high on dry sand far from where they walk, is it claimed faster, about the same, or slower?'),
      q('Giả sử khoảng 65 phút: vỏ nằm xa lối đi nên ít con tình cờ bò tới.',
        'Assumed about 65 min: placed far from their trail, fewer crabs run into it.')),
    g1Case('s4', 'many', q('bãi đông 120 con', 'crowded: 120 crabs'), 0, 11,
      q('Giả sử mốc là 40 con mất 30 phút. Nếu bãi này đông tới 120 con ốc mượn hồn thì vỏ trống có chủ mau hơn, gần như vẫn thế hay lâu hơn?',
        'Suppose the 40-crab baseline takes 30 min. If this beach is crowded with 120 hermit crabs, is the shell claimed faster, about the same, or slower?'),
      q('Giả sử khoảng 11 phút: bãi đông nên rất mau có con bò qua gặp vỏ trống.',
        'Assumed about 11 min: on a crowded beach, a crab finds the shell much sooner.')),
    g1Case('s5', 'path', q('đặt ngay lối hay đi', 'right on the trail'), 0, 15,
      q('Giả sử mốc là 40 con mất 30 phút. Nếu đặt vỏ trống ngay lối chúng hay bò qua kiếm ăn thì vỏ có chủ mau hơn, gần như vẫn thế hay lâu hơn?',
        'Suppose the baseline takes 30 min. If the empty shell is placed right on their foraging trail, is it claimed faster, about the same, or slower?'),
      q('Giả sử khoảng 15 phút: nằm ngay lối đi nên con vật dễ đụng vỏ sớm.',
        'Assumed about 15 min: sitting right on their trail leads to an early find.')),
    g1Case('s6', 'flag', q('cắm cờ nhỏ ở xa', 'small flag far off'), 1, 30,
      q('Giả sử mốc là 40 con mất 30 phút. Nếu cắm thêm một lá cờ nhỏ cách vỏ vài mét làm dấu thì vỏ có chủ mau hơn, gần như vẫn thế hay lâu hơn?',
        'Suppose the baseline takes 30 min. If a small marker flag is planted a few meters away, is the shell claimed faster, about the same, or slower?'),
      q('Giả sử vẫn khoảng 30 phút: lá cờ nhỏ ở xa không đổi mật độ hay lối đi của đàn.',
        'Assumed about 30 min: a small distant marker flag does not change crab density or paths.'))
  ];

  /* ---------- Game 2: What does this clue tell? Answers: [0, 1, 1, 2, 2, 0] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function g2Case(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, answer: answer, ask: ask, why: why };
  }
  var CLUE_CASES = [
    g2Case('u1', [
      ['clawDoor', q('che kín miệng vỏ', 'seals shell mouth')],
      ['digHole', q('đào hang dưới cát', 'digs sand burrow')],
      ['swimTop', q('quạt nước để bơi', 'paddles to swim')]
    ], 0,
      q('Nhìn một con ốc mượn hồn thấy một càng to hơn hẳn càng kia. Càng to dùng để làm gì?',
        'A hermit crab has one claw much larger than the other. What is the big claw used for?'),
      q('Càng to đóng vai trò như cánh cửa, che kín miệng vỏ khi con vật rụt thân vào trong (Ý A).',
        'The oversized claw works like a door, sealing the shell opening when the crab tucks inside (Choice A).')),
    g2Case('u2', [
      ['wavePull', q('sóng vừa rút xa', 'wave pulled back')],
      ['dragShell', q('vừa bò vừa kéo vỏ', 'drags shell along')],
      ['birdLand', q('chim vừa đậu ăn', 'bird landed here')]
    ], 1,
      q('Trên bãi cát có vệt kéo dài ở giữa và chấm nhỏ hai bên. Dấu này cho thấy điều gì?',
        'On the sand is a long center drag mark with tiny dots on both sides. What does this clue tell?'),
      q('Chấm nhỏ hai bên là dấu chân bò, còn vệt kéo ở giữa là đáy vỏ ốc trượt trên cát (Ý B).',
        'The side dots are walking legs and the center groove is the shell dragging over sand (Choice B).')),
    g2Case('u3', [
      ['cleanAlgae', q('nhặt rong mắc vỏ', 'picks off algae')],
      ['checkSize', q('coi thử cỡ vỏ', 'checks shell size')],
      ['breakRim', q('đập rộng miệng vỏ', 'breaks rim wider')]
    ], 1,
      q('Một con ốc mượn hồn thò càng xoay quanh miệng vỏ trống. Nó đang làm gì?',
        'A hermit crab reaches its claws around the opening of an empty shell. What is it doing?'),
      q('Trước khi đổi nhà, nó dùng càng đo miệng và lòng vỏ để coi cỡ có vừa thân không (Ý B).',
        'Before moving in, it uses its claws to measure the opening and interior for fit (Choice B).')),
    g2Case('u4', [
      ['windSand', q('cát thổi làm mòn', 'wind sand wore it')],
      ['snailOwn', q('ốc đầu tiên mài', 'first snail wore')],
      ['manyCrabs', q('nhiều đời ở qua', 'used by many')]
    ], 2,
      q('Bẻ đôi một vỏ ốc cũ trên bãi thấy lòng trong rất nhẵn và rộng. Vì sao lòng vỏ nhẵn như vậy?',
        'An old shell split open has a very smooth, widened interior. Why is the inside so smooth?'),
      q('Vỏ ốc tốt truyền qua nhiều đời ốc mượn hồn nên thân chúng cọ làm lòng vỏ nhẵn và rộng dần (Ý C).',
        'Good shells pass through many generations of hermit crabs, wearing the inside smooth and roomy (Choice C).')),
    g2Case('u5', [
      ['swimFast', q('bơi nhanh ra khơi', 'swims out fast')],
      ['standTree', q('đứng trên cành', 'stands on twigs')],
      ['fitSpiral', q('hợp lòng vỏ xoắn', 'fits spiral shell')]
    ], 2,
      q('Quan sát thân ốc mượn hồn thấy phần bụng mềm xoắn về một bên. Hình dáng này hợp với điều gì?',
        'A hermit crab has a soft abdomen curled to one side. What does this shape fit?'),
      q('Bụng mềm cong xoắn giúp nó ôm vừa và bám chắc vào trụ xoắn bên trong vỏ ốc (Ý C).',
        'The curled soft abdomen hooks snugly around the spiral column inside a snail shell (Choice C).')),
    g2Case('u6', [
      ['tuckHide', q('rụt vô thấy động', 'hid from movement')],
      ['noCrabIn', q('vỏ không có chủ', 'shell has no crab')],
      ['growNew', q('đang đúc vỏ mới', 'growing new shell')]
    ], 0,
      q('Thấy một vỏ ốc đứng im trên cát, càng lớn che kín miệng vỏ. Chuyện gì đang xảy ra?',
        'A shell sits still on the sand with a large claw sealing its entrance. What is happening?'),
      q('Khi thấy động hay bóng người lại gần, nó rụt ngay vào trong và lấy càng che kín miệng vỏ (Ý A).',
        'When it senses movement nearby, the crab retreats inside and blocks the opening with its big claw (Choice A).'))
  ];

  var GAMES = [
    {
      id: 'speed', task: 'b8sn-t1',
      name: q('Vỏ trống mau có chủ hay lâu có chủ?', 'Empty shell: claimed fast or slow?'),
      rule: q('Mốc giả sử: 1 vỏ lành cỡ vừa, bãi 40 con thì sau 30 phút có chủ. Đoán thời gian có chủ khi đổi một chi tiết.',
        'Assumed baseline: 1 medium intact shell on a 40-crab beach is claimed in 30 min. Predict what happens after one change.'),
      cases: SPEED_CASES
    },
    {
      id: 'clue', task: 'b8sn-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Đọc kĩ dấu vết hoặc đặc điểm cơ thể ốc mượn hồn rồi chọn ý A, B hoặc C đúng nhất.',
        'Read each hermit crab clue carefully, then pick Choice A, B, or C.'),
      cases: CLUE_CASES
    }
  ];

  var NEED = 4;

  function drawSpeedEvent(kind) {
    /* Left panel x=18..182, y=18..162 */
    var s = rect(18, 18, 164, 114, SAND, SAND_STROKE, 1.8, 10) +
      rect(18, 132, 164, 30, SEA, SURF, 1.5, 8) +
      rect(24, 84, 152, 34, '#fde68a', SAND_STROKE, 1.2, 6, ' stroke-dasharray="4 3"');
    var pts = [[54, 100], [148, 100]];
    if (kind === 'few') pts = [[50, 100]];
    else if (kind === 'many') pts = [[46, 95], [76, 106], [130, 95], [156, 106]];
    pts.forEach(function (p) { s += hermitCrab(p[0], p[1], 0.56); });

    var sx = 102, sy = kind === 'far' ? 46 : 100;
    s += shellSpiral(sx, sy, 12, { empty: true });

    if (kind === 'timer') {
      s += dot(50, 44, 12, '#ffffff', EMPTY_STROKE) + path('M50,44 V36 M50,44 H57', INK, 1.8);
    } else if (kind === 'flag') {
      s += path('M148,30 V62', EMPTY_STROKE, 2) + poly('148,30 168,36 148,42', SURF, SURF, 1);
    }
    return s;
  }

  function drawSpeedResult(c) {
    var bg = c.answer === 0 ? '#f0fdf4' : c.answer === 2 ? '#fef2f2' : '#ffffff';
    var bd = c.answer === 0 ? GREEN : c.answer === 2 ? RED : LINE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      shellSpiral(303, 66, 20, { empty: false }) +
      KL.svg.t(303, 128, '~' + c.mins + ' phút', '~' + c.mins + ' min', { size: 22, weight: 800, fill: bd });
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    var s = rect(cx - 24, cy - 22, 48, 44, SAND_LIGHT, LINE, 1.5, 6);
    if (kind === 'clawDoor' || kind === 'tuckHide') {
      s += shellSpiral(cx + 6, cy, 13, { empty: false }) + oval(cx - 8, cy, 6, 9, CRAB_BIG, CRAB_STROKE);
    } else if (kind === 'digHole') {
      s += path('M' + (cx - 16) + ',' + (cy + 8) + ' Q' + cx + ',' + (cy - 10) + ' ' + (cx + 16) + ',' + (cy + 8), AMBER, 3);
    } else if (kind === 'swimTop' || kind === 'swimFast' || kind === 'wavePull') {
      s += rect(cx - 20, cy + 2, 40, 16, SEA, SURF, 1, 3) + path('M' + (cx - 16) + ',' + (cy + 2) + ' Q' + cx + ',' + (cy - 6) + ' ' + (cx + 16) + ',' + (cy + 2), SURF, 2);
    } else if (kind === 'dragShell') {
      s += path('M' + (cx - 16) + ',' + cy + ' H' + (cx + 16), AMBER, 5, ' stroke-linecap="round"') +
        dot(cx - 10, cy - 10, 2, CRAB_STROKE) + dot(cx + 2, cy - 10, 2, CRAB_STROKE) +
        dot(cx - 10, cy + 10, 2, CRAB_STROKE) + dot(cx + 2, cy + 10, 2, CRAB_STROKE);
    } else if (kind === 'birdLand') {
      s += path('M' + (cx - 12) + ',' + (cy - 4) + ' Q' + cx + ',' + (cy - 14) + ' ' + (cx + 12) + ',' + (cy - 4), SLATE, 2.4);
    } else if (kind === 'cleanAlgae') {
      s += path('M' + (cx - 8) + ',' + (cy + 12) + ' Q' + cx + ',' + cy + ' ' + (cx + 8) + ',' + (cy - 12), GREEN, 3);
    } else if (kind === 'checkSize') {
      s += shellSpiral(cx + 8, cy, 11, { empty: true }) + oval(cx - 9, cy - 3, 6, 4, CRAB_BIG, CRAB_STROKE);
    } else if (kind === 'breakRim') {
      s += shellSpiral(cx, cy, 12, { empty: true, crack: true });
    } else if (kind === 'windSand') {
      s += path('M' + (cx - 16) + ',' + (cy - 4) + ' H' + (cx + 14) + ' M' + (cx - 12) + ',' + (cy + 6) + ' H' + (cx + 16), AMBER, 2.2);
    } else if (kind === 'snailOwn') {
      s += shellSpiral(cx, cy, 12, { empty: false });
    } else if (kind === 'manyCrabs') {
      s += hermitCrab(cx - 4, cy - 6, 0.45) + hermitCrab(cx + 4, cy + 8, 0.45);
    } else if (kind === 'standTree') {
      s += path('M' + cx + ',' + (cy + 14) + ' V' + (cy - 8), '#78350f', 3) + dot(cx, cy - 10, 7, GREEN);
    } else if (kind === 'fitSpiral') {
      s += path('M' + (cx - 10) + ',' + (cy - 4) + ' C' + (cx + 10) + ',' + (cy - 8) + ' ' + (cx + 14) + ',' + (cy + 12) + ' ' + (cx - 2) + ',' + (cy + 10), CRAB, 5, ' stroke-linecap="round"');
    } else if (kind === 'noCrabIn') {
      s += shellSpiral(cx, cy, 13, { empty: true });
    } else if (kind === 'growNew') {
      s += shellSpiral(cx - 8, cy + 4, 8, { empty: false }) + shellSpiral(cx + 8, cy - 2, 11, { empty: false });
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
        s += drawSpeedResult(c);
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
    KL.ui.addStyle('b8-hermit-crab-w', '.b8sn .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8sn .wk-seg{flex-wrap:wrap}.b8sn .wk-seg button{min-height:46px;min-width:48px}.b8sn .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8sn'), redraw = [];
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
    marks: marks, SPEED_CASES: SPEED_CASES, CLUE_CASES: CLUE_CASES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, poly: poly,
      shellSpiral: shellSpiral, hermitCrab: hermitCrab,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-hermit-crab/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
