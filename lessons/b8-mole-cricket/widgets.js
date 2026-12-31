/* Widget for b8-mole-cricket: (1) whether a supposed tunnel dug in one night by one mole cricket
 * in moist sandy soil on a warm 27 °C night (6 m) becomes longer, about the same, or shorter after
 * one change: cold 13 °C night, adding a second mole cricket, measuring after two nights, changing
 * who holds the tape with the same method, sticking a name sign at the bed end, measuring only up
 * to midnight; (2) reading six real-world mole cricket clues (flat toothed forelegs, short hind
 * legs, rounded hard pronotum shield, short antennae, wingless nymph, evening buzzing from soil).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|cm|m|đêm|con|cây|lần|câu|ngày|tuần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|cm|m|nights?|crickets?|seedlings?|times?|sentences?|days?|weeks?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SOIL = '#c89f72', SOIL_DARK = '#8c6239', TUNNEL = '#f3e5d0',
    BUG = '#b8742a', BUG_DARK = '#7c4712',
    LEAF = '#16a34a', LEAF_DARK = '#166534', ROOT = '#fefce8',
    SKY = '#f8fafc', NIGHT = '#e2e8f0',
    BLUE = '#2563eb', WATER = '#bfdbfe',
    RED = '#dc2626', GREEN = '#15803d', AMBER = '#d97706', WHITE = '#ffffff';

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

  /** Cross-section of a garden bed: brown soil with optional ridge & tunnel */
  function soilBed(x, y, w, h, opts) {
    var o = opts || {};
    var out = rect(x, y, w, h, SOIL, SOIL_DARK, 1.8, 6);
    if (o.ridge) {
      out += path('M' + r1(x + 12) + ',' + r1(y) + ' Q' + r1(x + w / 2) + ',' + r1(y - 12) + ' ' + r1(x + w - 12) + ',' + r1(y), SOIL_DARK, 2, ' fill="' + SOIL + '"');
    }
    if (o.tunnel) {
      var tw = o.tunnelW || (w - 28);
      out += rect(x + 14, y + 10, tw, 16, TUNNEL, SOIL_DARK, 1.4, 8);
    }
    return out;
  }

  /** Mole cricket icon: golden-brown oval body + two flat spade forelegs */
  function moleCricket(cx, cy, scale) {
    var k = scale || 1;
    var rx = 14 * k, ry = 7 * k;
    /* Body + pronotum shield + two flat toothed forelegs pointing right */
    return oval(cx - 3 * k, cy, rx, ry, BUG, BUG_DARK) +
      oval(cx + 8 * k, cy, 6 * k, 5.5 * k, '#a16207', BUG_DARK) +
      /* Flat spade forelegs */
      rect(cx + 12 * k, cy - 8 * k, 7 * k, 5 * k, BUG, BUG_DARK, 1.2, 2) +
      rect(cx + 12 * k, cy + 3 * k, 7 * k, 5 * k, BUG, BUG_DARK, 1.2, 2) +
      /* Short hind leg */
      path('M' + r1(cx - 10 * k) + ',' + r1(cy + 5 * k) + ' L' + r1(cx - 15 * k) + ',' + r1(cy + 10 * k), BUG_DARK, 1.8 * k);
  }

  /** Green cabbage seedling with ivory roots */
  function seedling(x, y, tilt, cutRoot) {
    var tr = tilt ? ' transform="rotate(' + tilt + ' ' + r1(x) + ' ' + r1(y) + ')"' : '';
    var roots = cutRoot
      ? path('M' + r1(x) + ',' + r1(y) + ' L' + r1(x - 3) + ',' + r1(y + 6), ROOT, 1.8)
      : path('M' + r1(x) + ',' + r1(y) + ' L' + r1(x - 5) + ',' + r1(y + 14) + ' M' + r1(x) + ',' + r1(y) + ' L' + r1(x + 5) + ',' + r1(y + 14), ROOT, 1.8);
    return '<g' + tr + '>' +
      path('M' + r1(x) + ',' + r1(y) + ' V' + r1(y - 14), LEAF_DARK, 2.2) +
      oval(x - 6, y - 16, 6, 4, LEAF, LEAF_DARK, -25) +
      oval(x + 6, y - 16, 6, 4, LEAF, LEAF_DARK, 25) +
      '</g>' + roots;
  }

  function moonIcon(cx, cy, r) {
    return dot(cx, cy, r, '#fef08a', AMBER) + dot(cx + r * 0.35, cy - r * 0.15, r * 0.8, NIGHT, null);
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Longer or shorter tunnel? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var LEN_OPTS = [
    q('Dài hơn', 'Longer'),
    q('Gần như vẫn thế', 'About the same'),
    q('Ngắn hơn', 'Shorter')
  ];
  function tCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'len', kind: kind, tag: tag, keys: [0, 1, 2], opts: LEN_OPTS, answer: answer, ask: ask, why: why };
  }
  var LEN_CASES = [
    tCase('t1', 'coldNight', q('đêm lạnh chỉ 13 °C', 'cold 13 °C night'), 2,
      q('Giả sử một con dế trũi trong luống đất cát ẩm, đêm ấm 27 °C đào được 6 m. Nếu gặp đêm lạnh chỉ 13 °C thì tổng đường hầm ra sao?',
        'Suppose one mole cricket in moist sandy soil digs 6 m on a warm 27 °C night. On a cold 13 °C night, how does the tunnel length change?'),
      q('Côn trùng hoạt động chậm hơn nhiều khi trời lạnh 13 °C, nên tổng đường hầm ngắn hơn 6 m.',
        'Insects move much more slowly at a cold 13 °C, so the tunnel is shorter than 6 m.')),
    tCase('t2', 'twoCrickets', q('thả thêm một con nữa', 'add a second cricket'), 0,
      q('Giả sử một con dế trũi trong luống đất cát ẩm, đêm ấm 27 °C đào được 6 m. Nếu thả thêm một con nữa vào luống thì tổng đường hầm ra sao?',
        'Suppose one mole cricket in moist sandy soil digs 6 m on a warm 27 °C night. If a second mole cricket is added, how does total tunnel length change?'),
      q('Hai con cùng đào trong một đêm tạo tổng chiều dài đường hầm lớn hơn mức 6 m của một con.',
        'Two mole crickets digging through the night make a longer total tunnel than one cricket’s 6 m.')),
    tCase('t3', 'twoNights', q('để qua hai đêm mới đo', 'measure after two nights'), 0,
      q('Giả sử một con dế trũi trong luống đất cát ẩm, đêm ấm 27 °C đào 6 m mỗi đêm. Nếu để qua hai đêm rồi mới đo thì đường hầm ra sao?',
        'Suppose one mole cricket in moist sandy soil digs 6 m per warm 27 °C night. If measured after two nights, how does the tunnel length change?'),
      q('Có thêm một đêm nữa để đào nên tổng đường hầm sau hai đêm dài hơn hẳn mức 6 m.',
        'Having a second night to dig makes the total tunnel much longer than 6 m.')),
    tCase('t4', 'otherMeasurer', q('đổi người cầm thước', 'another person measures'), 1,
      q('Giả sử một con dế trũi trong luống đất cát ẩm, đêm ấm 27 °C đào được 6 m. Nếu đổi người khác cầm thước cùng cách đo thì kết quả ra sao?',
        'Suppose one mole cricket in moist sandy soil digs 6 m on a warm 27 °C night. If another person measures with the same tape and method, what happens?'),
      q('Đổi người cầm thước nhưng luống đất và cách đo giữ nguyên thì chiều dài đo được gần như vẫn thế.',
        'Changing who holds the tape while keeping the bed and method unchanged gives about the same length.')),
    tCase('t5', 'nameSign', q('cắm bảng tên đầu luống', 'stick sign at bed end'), 1,
      q('Giả sử một con dế trũi trong luống đất cát ẩm, đêm ấm 27 °C đào được 6 m. Nếu cắm thêm tấm bảng tên ở đầu luống thì đường hầm ra sao?',
        'Suppose one mole cricket in moist sandy soil digs 6 m on a warm 27 °C night. If a small name sign is stuck at the bed end, how does the tunnel change?'),
      q('Tấm bảng tên nhỏ cắm ở đầu luống không làm đổi nhiệt độ hay sức đào của dế, nên đường hầm gần như vẫn thế.',
        'A small name sign at the end does not change temperature or digging, so the tunnel stays about the same.')),
    tCase('t6', 'halfNight', q('chỉ đo tới nửa đêm', 'measure up to midnight'), 2,
      q('Giả sử một con dế trũi trong luống đất cát ẩm, đêm ấm 27 °C đào được 6 m suốt đêm. Nếu chỉ đo phần đào tới nửa đêm thì đường hầm ra sao?',
        'Suppose one mole cricket in moist sandy soil digs 6 m over a full warm 27 °C night. If measured only up to midnight, how does the tunnel length change?'),
      q('Thời gian đào mới được nửa đêm nên đoạn đường hầm đào được ngắn hơn mức 6 m cả đêm.',
        'With only half the night to dig, the tunnel made so far is shorter than the full-night 6 m.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [1, 0, 0, 2, 2, 1] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['holdLeaf', q('kẹp lá trên cây', 'grip high leaves')],
      ['spadeDig', q('xúc và gạt đất', 'scoop push soil')],
      ['swimFar', q('bơi xa dưới ao', 'swim far in pond')]
    ], 1,
      q('Quan sát thấy hai chân trước dế trũi to, dẹt và có răng cứng. Dấu này nói gì?',
        'A mole cricket’s two forelegs are broad, flat and toothed. What does this clue say?'),
      q('Đôi chân trước hình xẻng hợp với đời sống đào đất, dùng để xúc và gạt đất sang hai bên (Ý B).',
        'Shovel-like forelegs fit a burrowing life, used to scoop and push soil aside (Choice B).')),
    cCase('u2', [
      ['lessJump', q('ở hầm ít nhảy', 'tunnels, jumps less')],
      ['lostLeg', q('bị gãy bớt chân', 'lost part of leg')],
      ['babyBug', q('chưa lớn hết cỡ', 'not fully grown')]
    ], 0,
      q('Chân sau của dế trũi ngắn hơn hẳn chân sau của dế mèn sống trên mặt đất. Dấu này nói gì?',
        'A mole cricket’s hind legs are much shorter than those of a surface field cricket. What does this clue say?'),
      q('Sống phần lớn thời gian trong hầm hẹp nên dế trũi ít nhảy xa, hợp với chân sau gọn ngắn (Ý A).',
        'Spending most of its life in narrow tunnels means it rarely leaps far, fitting shorter hind legs (Choice A).')),
    cCase('u3', [
      ['headShield', q('che đầu khi ủi', 'shields head digging')],
      ['storeSeed', q('chứa hạt cải', 'stores seeds')],
      ['catchSun', q('hứng nắng trưa', 'catches noon sun')]
    ], 0,
      q('Phần ngực trước của dế trũi là một tấm vỏ cứng hình tròn vồng lên. Dấu này nói gì?',
        'A mole cricket’s front thorax forms a rounded, hard shell. What does this clue say?'),
      q('Tấm ngực cứng tròn che chắn cho đầu và giúp thân ủi trơn qua đất như mũi xe ủi (Ý A).',
        'The hard rounded shield protects the head and pushes smoothly through soil like a bulldozer (Choice A).')),
    cCase('u4', [
      ['cantSmell', q('không đánh hơi', 'cannot smell')],
      ['eatRoot', q('râu bị rễ cắt', 'roots cut them')],
      ['noTangle', q('đỡ vướng hầm hẹp', 'fits narrow tunnel')]
    ], 2,
      q('Râu trên đầu dế trũi ngắn hơn chiều dài thân, khác hẳn bộ râu dài của dế thường. Dấu này nói gì?',
        'A mole cricket’s antennae are shorter than its body, unlike a surface cricket’s long ones. What does this clue say?'),
      q('Râu ngắn giúp dế trũi di chuyển và quay đầu trong hầm đất hẹp mà đỡ bị vướng (Ý C).',
        'Shorter antennae help it move and turn inside tight soil tunnels without snagging (Choice C).')),
    cCase('u5', [
      ['diffSpec', q('là loài sâu khác', 'different worm')],
      ['lostWing', q('cánh bị gió rụng', 'wind tore wings')],
      ['moltGrow', q('lớn qua lột xác', 'grows by molting')]
    ], 2,
      q('Con dế trũi non có hình dáng giống con lớn nhưng chưa có cánh. Dấu này nói gì?',
        'A young mole cricket looks like the adult but has no wings yet. What does this clue say?'),
      q('Dế trũi non lớn lên dần qua nhiều lần lột xác trước khi có đủ cánh như con trưởng thành (Ý C).',
        'The young nymph grows through several molts before developing full wings as an adult (Choice C).')),
    cCase('u6', [
      ['digNoise', q('tiếng chân gạt', 'legs scraping')],
      ['maleCall', q('dế đực gọi cái', 'male calls mate')],
      ['waterRun', q('nước chảy ngầm', 'water running')]
    ], 1,
      q('Chập tối, từ trong hang đất vang lên tiếng ré dài và đều. Dấu này nói gì?',
        'At dusk, a long steady buzzing call rises from a soil burrow. What does this clue say?'),
      q('Đó là tiếng dế trũi đực cọ cánh trong hang để gọi dế cái tới giao phối (Ý B).',
        'That is the male mole cricket rubbing its wings in its burrow to call a mate (Choice B).'))
  ];

  var GAMES = [
    {
      id: 'len', task: 'b8dt-t1',
      name: q('Đường hầm dài hơn hay ngắn hơn?', 'Is the tunnel longer or shorter?'),
      rule: q('Mỗi câu giả sử đổi một chi tiết ở luống mẫu (1 con dế, đất cát ẩm, đêm 27 °C đào 6 m). Con đoán tổng đường hầm đổi ra sao.',
        'Each case changes one detail of a supposed bed (1 cricket, moist sand, 27 °C night, 6 m). Guess how total tunnel length changes.'),
      cases: LEN_CASES
    },
    {
      id: 'clue', task: 'b8dt-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ đặc điểm thật của dế trũi rồi chọn ý A, B hoặc C đúng nhất.',
        'Read each real mole cricket clue carefully, then pick Choice A, B or C.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawLenEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the change, NEVER the outcome */
    var s = rect(18, 18, 164, 144, NIGHT, LINE, 2, 10) +
      soilBed(28, 98, 144, 54, { ridge: false, tunnel: false });
    if (kind === 'coldNight') {
      s += moleCricket(94, 126, 1) +
        dot(140, 56, 30, WATER, BLUE) +
        KL.svg.t(140, 63, '13°', '13°', { size: 22, weight: 800, fill: BLUE });
    } else if (kind === 'twoCrickets') {
      s += moleCricket(68, 126, 0.9) + moleCricket(128, 126, 0.9) + moonIcon(148, 46, 14);
    } else if (kind === 'twoNights') {
      s += moleCricket(94, 126, 1) + moonIcon(74, 48, 14) + moonIcon(124, 48, 14);
    } else if (kind === 'otherMeasurer') {
      s += moleCricket(94, 126, 1) +
        dot(66, 52, 12, '#fde68a', LINE) + dot(134, 52, 12, '#fed7aa', LINE) +
        KL.svg.arrow(82, 52, 118, 52, SLATE, 2.6);
    } else if (kind === 'nameSign') {
      s += moleCricket(94, 126, 1) +
        path('M48,98 V62', SOIL_DARK, 3) + rect(32, 42, 34, 22, WHITE, LINE, 1.6, 3);
    } else if (kind === 'halfNight') {
      s += moleCricket(94, 126, 1) +
        dot(100, 52, 20, WHITE, LINE) +
        path('M100,52 V38 M100,52 H112', RED, 2.4);
    }
    return s;
  }

  function drawLenResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var bg = ans === 0 ? '#fef3c7' : ans === 2 ? '#eff6ff' : WHITE;
    var bd = ans === 0 ? AMBER : ans === 2 ? BLUE : LINE;
    var tw = ans === 0 ? 116 : ans === 1 ? 76 : 38;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      soilBed(234, 96, 138, 54, { ridge: true, tunnel: true, tunnelW: tw });
    if (ans === 0) {
      s += KL.svg.arrow(252, 56, 354, 56, AMBER, 4.4);
    } else if (ans === 1) {
      s += path('M286,52 H320 M286,64 H320', SLATE, 3.8, ' stroke-linecap="round"');
    } else {
      s += KL.svg.arrow(342, 56, 264, 56, BLUE, 4.4);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, SKY, LINE, 1.5, 6);
    if (kind === 'holdLeaf') {
      s += oval(cx, cy, 12, 7, LEAF, LEAF_DARK, -20);
    } else if (kind === 'spadeDig') {
      s += rect(cx - 14, cy - 8, 16, 16, BUG, BUG_DARK, 1.4, 3) +
        KL.svg.arrow(cx + 4, cy, cx + 18, cy, SOIL_DARK, 2.6);
    } else if (kind === 'swimFar') {
      s += rect(cx - 16, cy - 4, 32, 14, WATER, BLUE, 1.2, 3);
    } else if (kind === 'lessJump') {
      s += rect(cx - 18, cy - 6, 36, 12, TUNNEL, SOIL_DARK, 1.3, 4) +
        oval(cx, cy, 9, 4, BUG, BUG_DARK);
    } else if (kind === 'lostLeg') {
      s += oval(cx, cy, 10, 5, BUG, BUG_DARK) + crossMark(cx + 10, cy + 8, 5);
    } else if (kind === 'babyBug') {
      s += oval(cx, cy, 7, 4, BUG, BUG_DARK);
    } else if (kind === 'headShield') {
      s += oval(cx, cy, 13, 10, '#a16207', BUG_DARK) + path('M' + (cx + 10) + ',' + (cy - 6) + ' L' + (cx + 18) + ',' + cy + ' L' + (cx + 10) + ',' + (cy + 6), SOIL_DARK, 2);
    } else if (kind === 'storeSeed') {
      s += dot(cx - 6, cy + 2, 4, '#fde68a', AMBER) + dot(cx + 5, cy - 2, 4, '#fde68a', AMBER);
    } else if (kind === 'catchSun') {
      s += dot(cx, cy, 9, '#fef08a', AMBER);
    } else if (kind === 'cantSmell') {
      s += dot(cx, cy, 8, '#e2e8f0', LINE) + crossMark(cx, cy, 5);
    } else if (kind === 'eatRoot') {
      s += path('M' + (cx - 10) + ',' + (cy - 10) + ' L' + (cx + 10) + ',' + (cy + 10), SOIL_DARK, 2.2);
    } else if (kind === 'noTangle') {
      s += rect(cx - 18, cy - 8, 36, 16, TUNNEL, SOIL_DARK, 1.3, 4) +
        oval(cx - 2, cy, 9, 4, BUG, BUG_DARK) +
        path('M' + (cx + 7) + ',' + (cy - 2) + ' L' + (cx + 13) + ',' + (cy - 5), BUG_DARK, 1.6);
    } else if (kind === 'diffSpec') {
      s += path('M' + (cx - 12) + ',' + cy + ' Q' + cx + ',' + (cy - 8) + ' ' + (cx + 12) + ',' + cy, '#db2777', 3.4);
    } else if (kind === 'lostWing') {
      s += oval(cx, cy - 4, 11, 5, '#e2e8f0', SLATE) + crossMark(cx, cy + 8, 5);
    } else if (kind === 'moltGrow') {
      s += oval(cx - 9, cy + 2, 6, 4, '#e2e8f0', SLATE) + oval(cx + 7, cy - 1, 10, 6, BUG, BUG_DARK);
    } else if (kind === 'digNoise') {
      s += rect(cx - 12, cy - 6, 24, 12, SOIL, SOIL_DARK, 1.2, 3);
    } else if (kind === 'maleCall') {
      s += oval(cx - 8, cy + 4, 8, 5, BUG, BUG_DARK) +
        path('M' + (cx + 3) + ',' + (cy - 2) + ' Q' + (cx + 8) + ',' + (cy - 8) + ' ' + (cx + 13) + ',' + (cy - 2), BLUE, 2) +
        path('M' + (cx + 6) + ',' + (cy - 8) + ' Q' + (cx + 12) + ',' + (cy - 14) + ' ' + (cx + 17) + ',' + (cy - 8), BLUE, 2);
    } else if (kind === 'waterRun') {
      s += path('M' + (cx - 14) + ',' + cy + ' Q' + cx + ',' + (cy - 6) + ' ' + (cx + 14) + ',' + cy, BLUE, 3);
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
    if (c.game === 'len') {
      s += drawLenEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, BLUE, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, SKY, SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawLenResult(c.answer);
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
    KL.ui.addStyle('b8-mole-cricket-w', '.b8dt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8dt .wk-seg{flex-wrap:wrap}.b8dt .wk-seg button{min-height:46px;min-width:48px}.b8dt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8dt'), redraw = [];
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
    marks: marks, LEN_CASES: LEN_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, soilBed: soilBed,
      moleCricket: moleCricket, seedling: seedling, moonIcon: moonIcon,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-mole-cricket/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
