/* Widget for b8-mudskipper: (1) how a supposed pair of mudskippers living well on a tidal mudflat fare
 * (easier to live, nearly unchanged, or harder to live) when one change happens, (2) reading six field signs
 * of mudskippers (rolling in a puddle to wet skin, puffed cheeks carrying air into burrow, twin pectoral-fin
 * prints on mud, mud pellets around burrow dug by mouth, bulging eyes above water watching around, bubbles
 * rising on a high-tide night as a Japanese father carries air out for eggs to hatch).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (%|ml|mL|ngụm|ngày|hang|khay|con|câu|lần|chuyến|m|cm)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (%|ml|mL|mouthfuls?|days?|burrows?|trays?|fish|cases?|trips?|sentences?|m|cm)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', WATER = '#bae6fd', SURF = '#0284c7', NIGHT = '#1e293b',
    MUD = '#a18072', MUD_DARK = '#785a46', MUD_DRY = '#d6c3b3', SAND = '#fde68a',
    FISH = '#6b7280', FISH_WET = '#475569', FISH_DRY = '#a8a29e', FIN = '#94a3b8',
    TRUNK = '#78350f', LEAF = '#22c55e', LEAF_DARK = '#15803d',
    CRAB = '#ea580c', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', YELLOW = '#facc15', AIR = '#f0f9ff', EGG = '#fbbf24';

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

  /** Mudskipper centred at (cx, cy), scale s. opts: { flip, wet, dry, puff, cls } */
  function mudskipper(cx, cy, s, opts) {
    var k = s || 1, o = opts || {}, dir = o.flip ? -1 : 1;
    var body = o.dry ? FISH_DRY : o.wet ? FISH_WET : FISH;
    var cls = o.cls ? ' class="' + o.cls + '"' : '';
    var tailPts = [
      r1(cx - 17 * dir * k) + ',' + r1(cy),
      r1(cx - 26 * dir * k) + ',' + r1(cy - 6.5 * k),
      r1(cx - 24 * dir * k) + ',' + r1(cy + 6.5 * k)
    ].join(' ');
    var dorsalPts = [
      r1(cx - 10 * dir * k) + ',' + r1(cy - 5 * k),
      r1(cx - 4 * dir * k) + ',' + r1(cy - 13 * k),
      r1(cx + 3 * dir * k) + ',' + r1(cy - 6 * k)
    ].join(' ');
    var finPts = [
      r1(cx + 6 * dir * k) + ',' + r1(cy + 3 * k),
      r1(cx + 12 * dir * k) + ',' + r1(cy + 12 * k),
      r1(cx + 2 * dir * k) + ',' + r1(cy + 12 * k)
    ].join(' ');
    var out = '<polygon points="' + tailPts + '" fill="' + FIN + '" stroke="' + LINE + '" stroke-width="' + r1(1.4 * k) + '"/>' +
      '<polygon points="' + dorsalPts + '" fill="' + FIN + '" stroke="' + LINE + '" stroke-width="' + r1(1.3 * k) + '"/>' +
      '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(18 * k) + '" ry="' + r1(7 * k) +
      '" fill="' + body + '" stroke="' + LINE + '" stroke-width="' + r1(1.5 * k) + '"' + cls + '/>' +
      '<polygon points="' + finPts + '" fill="' + FIN + '" stroke="' + LINE + '" stroke-width="' + r1(1.4 * k) + '"/>';
    /* Bulging eyes right on top of the head */
    out += dot(cx + 10 * dir * k, cy - 8.5 * k, 3.6 * k, '#ffffff', LINE) +
      dot(cx + 10.6 * dir * k, cy - 8.5 * k, 1.6 * k, INK) +
      dot(cx + 14.5 * dir * k, cy - 8 * k, 3.4 * k, '#ffffff', LINE) +
      dot(cx + 15.1 * dir * k, cy - 8 * k, 1.5 * k, INK);
    /* Gill line */
    out += path('M' + r1(cx + 5 * dir * k) + ',' + r1(cy - 3 * k) + ' Q' + r1(cx + 3 * dir * k) + ',' + r1(cy + 1 * k) + ' ' + r1(cx + 5 * dir * k) + ',' + r1(cy + 4.5 * k), LINE, r1(1.3 * k));
    if (o.puff) {
      out += '<ellipse cx="' + r1(cx + 13 * dir * k) + '" cy="' + r1(cy + 2 * k) + '" rx="' + r1(5.8 * k) + '" ry="' + r1(5 * k) +
        '" fill="' + AIR + '" stroke="' + SURF + '" stroke-width="' + r1(1.5 * k) + '"/>';
    }
    if (o.wet) {
      out += dot(cx - 5 * dir * k, cy - 2 * k, 1.8 * k, '#7dd3fc') +
        dot(cx + 1 * dir * k, cy - 1 * k, 1.8 * k, '#7dd3fc') +
        dot(cx - 9 * dir * k, cy + 1 * k, 1.6 * k, '#7dd3fc');
    }
    return out;
  }

  /** Mangrove tree with arched stilt roots, base at (cx, groundY), scale s. */
  function mangrove(cx, groundY, s) {
    var k = s || 1, trunkTop = groundY - 46 * k, canY = groundY - 62 * k;
    return path(
      'M' + r1(cx) + ',' + r1(groundY - 22 * k) + ' Q' + r1(cx - 18 * k) + ',' + r1(groundY - 14 * k) + ' ' + r1(cx - 22 * k) + ',' + r1(groundY) +
      ' M' + r1(cx) + ',' + r1(groundY - 22 * k) + ' Q' + r1(cx + 18 * k) + ',' + r1(groundY - 14 * k) + ' ' + r1(cx + 22 * k) + ',' + r1(groundY) +
      ' M' + r1(cx) + ',' + r1(groundY - 16 * k) + ' Q' + r1(cx - 9 * k) + ',' + r1(groundY - 8 * k) + ' ' + r1(cx - 10 * k) + ',' + r1(groundY) +
      ' M' + r1(cx) + ',' + r1(groundY - 16 * k) + ' Q' + r1(cx + 9 * k) + ',' + r1(groundY - 8 * k) + ' ' + r1(cx + 10 * k) + ',' + r1(groundY),
      TRUNK, r1(3 * k), ' stroke-linecap="round"'
    ) +
      rect(cx - 4 * k, trunkTop, 8 * k, 28 * k, TRUNK, LINE, 1.3, 2) +
      dot(cx - 14 * k, canY + 4 * k, 16 * k, '#4ade80', LEAF_DARK) +
      dot(cx + 14 * k, canY + 4 * k, 16 * k, '#4ade80', LEAF_DARK) +
      dot(cx, canY - 7 * k, 19 * k, LEAF, LEAF_DARK);
  }

  /** Small fiddler crab (còng) centred at (cx, cy), scale s. */
  function fiddlerCrab(cx, cy, s) {
    var k = s || 1;
    return path(
      'M' + r1(cx - 6 * k) + ',' + r1(cy) + ' L' + r1(cx - 11 * k) + ',' + r1(cy + 5 * k) +
      ' M' + r1(cx - 4 * k) + ',' + r1(cy + 2 * k) + ' L' + r1(cx - 8 * k) + ',' + r1(cy + 7 * k) +
      ' M' + r1(cx + 6 * k) + ',' + r1(cy) + ' L' + r1(cx + 11 * k) + ',' + r1(cy + 5 * k) +
      ' M' + r1(cx + 4 * k) + ',' + r1(cy + 2 * k) + ' L' + r1(cx + 8 * k) + ',' + r1(cy + 7 * k),
      LINE, r1(1.3 * k), ' stroke-linecap="round"'
    ) +
      '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(6.5 * k) + '" ry="' + r1(4.5 * k) +
      '" fill="' + CRAB + '" stroke="' + LINE + '" stroke-width="' + r1(1.3 * k) + '"/>' +
      '<ellipse cx="' + r1(cx + 8.5 * k) + '" cy="' + r1(cy - 3 * k) + '" rx="' + r1(4.8 * k) + '" ry="' + r1(3 * k) +
      '" fill="#fb923c" stroke="' + LINE + '" stroke-width="' + r1(1.2 * k) + '"/>' +
      dot(cx - 2.2 * k, cy - 5.5 * k, 1.4 * k, INK) + dot(cx + 2.2 * k, cy - 5.5 * k, 1.4 * k, INK);
  }

  /** Puddle on mudflat centred at (cx, cy). */
  function puddle(cx, cy, rx, ry) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) +
      '" fill="' + WATER + '" stroke="' + SURF + '" stroke-width="1.6"/>';
  }

  /** Burrow cross-section in mud: type 'dome' (side dome higher than connecting tunnel) or 'straight'. */
  function burrowDome(x0, mudY, w, h, opts) {
    var o = opts || {}, fillWater = o.flooded ? '#64748b' : '#cbd5e1';
    var s = rect(x0, mudY, w, h, MUD, MUD_DARK, 1.6, 4);
    var mx = x0 + w * 0.28, dx = x0 + w * 0.68, botY = mudY + h * 0.72, domeY = mudY + h * 0.44;
    /* Vertical shaft + lower connecting bend + higher dome */
    s += path(
      'M' + r1(mx) + ',' + r1(mudY) + ' L' + r1(mx) + ',' + r1(botY) +
      ' Q' + r1((mx + dx) / 2) + ',' + r1(botY + 10) + ' ' + r1(dx) + ',' + r1(domeY + 12),
      fillWater, 11, ' stroke-linecap="round"'
    );
    s += '<ellipse cx="' + r1(dx) + '" cy="' + r1(domeY) + '" rx="20" ry="15" fill="' +
      (o.air ? AIR : fillWater) + '" stroke="' + LINE + '" stroke-width="1.8"/>';
    if (o.eggs) {
      s += dot(dx - 7, domeY - 8, 2.2, EGG, AMBER) + dot(dx - 1, domeY - 10, 2.2, EGG, AMBER) +
        dot(dx + 5, domeY - 9, 2.2, EGG, AMBER) + dot(dx + 10, domeY - 6, 2.2, EGG, AMBER);
    }
    if (o.blocked) {
      s += '<polygon points="' + r1(mx - 14) + ',' + r1(mudY + 2) + ' ' + r1(mx) + ',' + r1(mudY - 12) + ' ' + r1(mx + 14) + ',' + r1(mudY + 2) +
        '" fill="#78716c" stroke="' + LINE + '" stroke-width="1.6"/>';
    }
    return s;
  }

  function burrowStraight(x0, mudY, w, h, opts) {
    var o = opts || {}, fillWater = o.flooded ? '#64748b' : '#cbd5e1';
    var mx = x0 + w * 0.5, botY = mudY + h * 0.78;
    return rect(x0, mudY, w, h, MUD, MUD_DARK, 1.6, 4) +
      path('M' + r1(mx) + ',' + r1(mudY) + ' V' + r1(botY), fillWater, 13, ' stroke-linecap="round"') +
      (o.bubbles ? dot(mx - 2, mudY - 10, 3.2, AIR, SURF) + dot(mx + 4, mudY - 22, 3.8, AIR, SURF) + dot(mx - 3, mudY - 34, 4, AIR, SURF) : '');
  }

  function boat(cx, cy, s, hullColor) {
    var k = s || 1;
    var pts = [
      r1(cx - 18 * k) + ',' + r1(cy),
      r1(cx + 18 * k) + ',' + r1(cy),
      r1(cx + 12 * k) + ',' + r1(cy + 8 * k),
      r1(cx - 12 * k) + ',' + r1(cy + 8 * k)
    ].join(' ');
    return '<polygon points="' + pts + '" fill="' + (hullColor || '#ef4444') + '" stroke="' + LINE + '" stroke-width="1.5"/>' +
      rect(cx - 6 * k, cy - 7 * k, 12 * k, 7 * k, '#ffffff', LINE, 1.3, 2);
  }

  function signPost(cx, groundY, s) {
    var k = s || 1;
    return rect(cx - 2.5 * k, groundY - 28 * k, 5 * k, 28 * k, TRUNK, LINE, 1.3, 1) +
      rect(cx - 18 * k, groundY - 48 * k, 36 * k, 22 * k, '#ffffff', LINE, 1.8, 4) +
      path('M' + r1(cx - 11 * k) + ',' + r1(groundY - 40 * k) + ' H' + r1(cx + 11 * k) +
        ' M' + r1(cx - 11 * k) + ',' + r1(groundY - 33 * k) + ' H' + r1(cx + 6 * k), SLATE, 2, ' stroke-linecap="round"');
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: How do the mudskippers fare? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var LIFE_OPTS = [
    q('Dễ sống hơn', 'Better off'),
    q('Gần như không đổi', 'About the same'),
    q('Khó sống hơn', 'Worse off')
  ];
  function lCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'life', kind: kind, tag: tag, keys: [0, 1, 2], opts: LIFE_OPTS, answer: answer, ask: ask, why: why };
  }
  var LIFE = [
    lCase('g1', 'mangrove', q('trồng rừng ngập mặn', 'replant mangroves'), 0,
      q('Giả sử một cặp cá thòi lòi sống ổn ở bãi bùn có triều lên xuống. Người ta trồng lại dải cây ngập mặn, bãi có thêm bóng râm và còng. Cá ra sao?',
        'Suppose a pair of mudskippers lives well on a tidal mudflat. People replant mangroves, adding shade and fiddler crabs. How do the fish fare?'),
      q('Rừng ngập mặn tạo bóng mát giữ bãi bùn đỡ nóng khô và đem lại thêm còng làm thức ăn, nên cá dễ sống hơn.',
        'Mangroves add cool shade that keeps mud moist and bring more fiddler crabs to eat, so living gets easier.')),
    lCase('g2', 'dike', q('đắp đê kín, bùn khô', 'sealed dike, dry mud'), 2,
      q('Giả sử một cặp cá thòi lòi sống ổn ở bãi bùn có triều lên xuống. Người ta đắp đê kín làm bãi bùn khô nứt hết. Cá ra sao?',
        'Suppose a pair of mudskippers lives well on a tidal mudflat. People build a closed dike so the mud dries and cracks. How do the fish fare?'),
      q('Bãi bùn mất nước triều, khô cứng nứt nẻ khiến cá không đào hang trú được và thiếu mặt bùn ẩm.',
        'Cut off from tides, cracked dry mud stops mudskippers from digging burrows or finding moist ground.')),
    lCase('g3', 'fill', q('lấp hết miệng hang', 'fill burrow mouths'), 2,
      q('Giả sử một cặp cá thòi lòi sống ổn ở bãi bùn có triều lên xuống. Người ta đổ đất đá lấp các miệng hang trên bãi. Cá ra sao?',
        'Suppose a pair of mudskippers lives well on a tidal mudflat. People dump soil and stones over the burrow entrances. How do the fish fare?'),
      q('Miệng hang bị đất đá lấp kín làm cá mất chỗ trú tránh nắng, tránh kẻ thù và khó nuôi trứng dưới hang.',
        'Soil and stones block burrow mouths, taking away shelter from heat and predators as well as nesting space.')),
    lCase('g4', 'boat', q('thuyền xa đổi màu', 'distant boat repainted'), 1,
      q('Giả sử một cặp cá thòi lòi sống ổn ở bãi bùn có triều lên xuống. Một chiếc thuyền sơn màu khác đậu ngoài xa mặt sông. Cá ra sao?',
        'Suppose a pair of mudskippers lives well on a tidal mudflat. A boat painted a different colour anchors far out on the river. How do the fish fare?'),
      q('Chiếc thuyền đậu ngoài xa sơn màu khác không làm đổi bãi bùn, nước triều hay nguồn mồi của cá.',
        'A distant boat in a different paint colour changes neither the mudflat, tides nor food for the fish.')),
    lCase('g5', 'sign', q('thay biển tên trên bờ', 'new sign on bank'), 1,
      q('Giả sử một cặp cá thòi lòi sống ổn ở bãi bùn có triều lên xuống. Trên bờ người ta thay tấm biển tên bãi mới. Cá ra sao?',
        'Suppose a pair of mudskippers lives well on a tidal mudflat. On the bank, people put up a new name sign for the flat. How do the fish fare?'),
      q('Thay tấm biển tên trên bờ không ảnh hưởng tới độ ẩm bãi bùn, hang trú hay thức ăn của đàn cá.',
        'Replacing a bank name sign leaves mudflat moisture, burrows and food completely unchanged.')),
    lCase('g6', 'puddles', q('thêm nhiều vũng nước', 'more small puddles'), 0,
      q('Giả sử một cặp cá thòi lòi sống ổn ở bãi bùn có triều lên xuống. Sau trận nắng dài, trên bãi có thêm nhiều vũng nước nhỏ. Cá ra sao?',
        'Suppose a pair of mudskippers lives well on a tidal mudflat. After a long hot spell, many small puddles appear on the flat. How do the fish fare?'),
      q('Nhiều vũng nước nhỏ sau đợt nắng giúp cá dễ hạ nhiệt, nhúng ướt thân và săn mồi nhỏ ngay trên bãi.',
        'Extra puddles after a hot spell let the fish cool off, wet their bodies easily and hunt nearby.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['scratch', q('gãi ngứa lưng', 'scratching its back')],
      ['nap', q('nằm ngủ trên bùn', 'napping on mud')],
      ['wet', q('ướt da để thở', 'wet skin to breathe')]
    ], 2,
      q('Một con cá thòi lòi đang phơi mình trên bãi bỗng lăn qua một vũng nước nhỏ. Dấu này nói gì?',
        'A mudskipper basking on the mud suddenly rolls through a small puddle. What does this clue say?'),
      q('Lăn qua vũng nước giúp da cá giữ lớp ẩm để tiếp tục trao đổi khí trên bãi bùn (Ý C).',
        'Rolling in a puddle keeps the fish’s skin wet so it can keep exchanging gases on mud (Choice C).')),
    cCase('u2', [
      ['airIn', q('đem khí vào hang', 'taking air inside')],
      ['chew', q('nhai mồi khô', 'chewing dry food')],
      ['blow', q('thổi vỡ vách hang', 'blowing mud walls')]
    ], 0,
      q('Cá phồng má trên mặt bùn, chui xuống hang, lát sau ngoi lên thì hai má đã xẹp. Dấu này nói gì?',
        'A mudskipper puffs its cheeks on the mud, dives into its burrow and comes back up with flat cheeks. What does this clue say?'),
      q('Cá đang ngậm từng ngụm không khí trên mặt bùn rồi mang xuống nhả vào trong hang (Ý A).',
        'The fish is gulping air on the mudflat and carrying it down into its burrow (Choice A).')),
    cCase('u3', [
      ['finMark', q('chống vây ngực', 'pectoral fin marks')],
      ['crabTrack', q('dấu chân cua bò', 'crab footprints')],
      ['waveMark', q('vệt sóng triều', 'tiny tide ripples')]
    ], 0,
      q('Trên mặt bùn mịn có hai vệt lõm đều đặn nằm hai bên một rãnh nhẹ kéo dài. Dấu này nói gì?',
        'Soft mud shows two tidy dented tracks on either side of a faint central groove. What does this clue say?'),
      q('Cá thòi lòi chống hai vây ngực to, khoẻ xuống bùn như đôi nạng nên để lại hai vệt lõm đều hai bên thân (Ý A).',
        'Strong pectoral fins prop on mud like crutches, leaving matching prints on both sides of the body groove (Choice A).')),
    cCase('u4', [
      ['antHill', q('tổ kiến ven bờ', 'bank ant mound')],
      ['mouthDig', q('đào bằng miệng', 'dug with its mouth')],
      ['windSand', q('cát do gió thổi', 'wind-blown sand')]
    ], 1,
      q('Quanh một miệng hang cá thòi lòi xếp thành vòng nhiều viên bùn tròn nhỏ. Dấu này nói gì?',
        'Around a mudskipper burrow opening lies a ring of neat little mud pellets. What does this clue say?'),
      q('Cá thòi lòi đào hang bằng miệng, ngoạm từng viên bùn mang lên đặt quanh miệng hang (Ý B).',
        'Mudskippers dig burrows with their mouths, carrying pellets up to pile around the entrance (Choice B).')),
    cCase('u5', [
      ['stuck', q('cá bị kẹt bùn', 'stuck in the mud')],
      ['topEyes', q('mắt lồi đỉnh đầu', 'eyes atop its head')],
      ['sleepTop', q('cá ngủ nổi mặt', 'napping afloat')]
    ], 1,
      q('Thân cá thòi lòi nằm ngập dưới nước mà hai mắt vẫn nhô hẳn trên mặt nước xoay nhìn. Dấu này nói gì?',
        'A mudskipper’s body stays underwater while its two eyes poke right above the surface looking around. What does this clue say?'),
      q('Mắt cá thòi lòi nằm lồi trên đỉnh đầu nên nó trông chừng xung quanh được dù thân còn ngập nước (Ý B).',
        'Its eyes bulge on top of its head so it can scan around while its body stays hidden underwater (Choice B).')),
    cCase('u6', [
      ['caveIn', q('hang sắp sập', 'burrow caving in')],
      ['digMore', q('đang đào sâu thêm', 'digging deeper')],
      ['airOut', q('đem khí ra ngoài', 'moving air out')]
    ], 2,
      q('Vào đêm triều lên ở loài tại Nhật Bản, bọt khí nổi liên tiếp từ miệng một hang đang có trứng. Dấu này nói gì?',
        'On a high-tide night in the Japanese species, bubbles rise one after another from an egg burrow. What does this clue say?'),
      q('Khi trứng đã sẵn sàng nở, cá bố ngậm khí trong buồng mang ra ngoài để nước dâng ngập trứng (Ý C).',
        'Once eggs are ready to hatch, the father carries air out so rising water floods the eggs (Choice C).'))
  ];

  var GAMES = [
    {
      id: 'life', task: 'b8td-t1',
      name: q('Làm thế thì cá ra sao?', 'How do the mudskippers fare?'),
      rule: q('Mỗi câu giả sử có một thay đổi ở bãi bùn đang có cặp cá thòi lòi sống ổn. Con đoán cá dễ sống hơn, gần như không đổi hay khó sống hơn.',
        'In each case, one change happens on a tidal mudflat where a supposed pair of mudskippers lives well. Guess how the fish fare.'),
      cases: LIFE
    },
    {
      id: 'clue', task: 'b8td-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu ngoài bãi bùn rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each mudflat sign carefully, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawLifeEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the change, never the outcome */
    var s = '';
    if (kind === 'mangrove') {
      s += rect(18, 18, 164, 144, SKY, LINE, 2, 10) +
        rect(20, 118, 160, 42, MUD, null, 0, 6) +
        mangrove(64, 134, 0.85) + mangrove(134, 134, 0.85) +
        fiddlerCrab(100, 144, 0.9);
    } else if (kind === 'dike') {
      s += rect(18, 18, 164, 144, '#fefce8', LINE, 2, 10) +
        rect(20, 110, 160, 50, MUD_DRY, null, 0, 6) +
        rect(24, 62, 26, 74, '#94a3b8', LINE, 2, 3) +
        path('M68,124 L86,144 L76,154 M112,120 L128,138 L148,132 M138,144 L154,156', MUD_DARK, 2, ' stroke-linecap="round"');
    } else if (kind === 'fill') {
      s += rect(18, 18, 164, 144, SKY, LINE, 2, 10) +
        rect(20, 108, 160, 52, MUD, null, 0, 6) +
        '<polygon points="48,112 78,86 108,112" fill="#78716c" stroke="' + LINE + '" stroke-width="1.8"/>' +
        '<polygon points="104,112 134,88 164,112" fill="#a8a29e" stroke="' + LINE + '" stroke-width="1.8"/>' +
        dot(78, 104, 5, '#57534e') + dot(134, 104, 5, '#57534e');
    } else if (kind === 'boat') {
      s += rect(18, 18, 164, 144, SKY, LINE, 2, 10) +
        rect(20, 84, 160, 34, WATER, null, 0, 0) +
        rect(20, 118, 160, 42, MUD, null, 0, 6) +
        boat(126, 86, 1.0, '#3b82f6') +
        mudskipper(68, 138, 0.85, { wet: true });
    } else if (kind === 'sign') {
      s += rect(18, 18, 164, 144, SKY, LINE, 2, 10) +
        rect(20, 116, 160, 44, MUD, null, 0, 6) +
        signPost(136, 120, 1.0) +
        mudskipper(68, 138, 0.85, { wet: true });
    } else if (kind === 'puddles') {
      s += rect(18, 18, 164, 144, '#fffbeb', LINE, 2, 10) +
        dot(150, 44, 12, YELLOW, AMBER) +
        rect(20, 106, 160, 54, MUD, null, 0, 6) +
        puddle(60, 128, 22, 9) + puddle(118, 142, 24, 9) + puddle(140, 120, 16, 7);
    }
    return s;
  }

  function drawLifeResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var s = '<g class="found">' + rect(224, 18, 158, 144, '#ffffff', LINE, 2, 10);
    if (ans === 0) {
      s += rect(226, 112, 154, 48, MUD, null, 0, 6) +
        puddle(288, 136, 26, 9) +
        mudskipper(268, 122, 0.82, { wet: true }) +
        mudskipper(316, 132, 0.78, { wet: true, flip: true }) +
        KL.svg.arrow(352, 104, 352, 36, GREEN, 5);
    } else if (ans === 1) {
      s += rect(226, 112, 154, 48, MUD, null, 0, 6) +
        mudskipper(276, 130, 0.86, { wet: true }) +
        path('M332,68 H366 M332,82 H366', BLUE, 4.5, ' stroke-linecap="round"');
    } else {
      s += rect(226, 112, 154, 48, MUD_DRY, null, 0, 6) +
        path('M244,128 L262,146 M292,126 L306,148', MUD_DARK, 2) +
        mudskipper(276, 126, 0.84, { dry: true }) +
        KL.svg.arrow(352, 38, 352, 106, RED, 5);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'scratch') {
      s += mudskipper(cx, cy + 5, 0.62) + path('M' + (cx - 6) + ',' + (cy - 12) + ' L' + (cx + 6) + ',' + (cy - 6), AMBER, 2);
    } else if (kind === 'nap') {
      s += mudskipper(cx - 2, cy + 6, 0.6) +
        path('M' + (cx + 6) + ',' + (cy - 13) + ' H' + (cx + 15) + ' L' + (cx + 6) + ',' + (cy - 5) + ' H' + (cx + 15), SLATE, 1.8);
    } else if (kind === 'wet') {
      s += puddle(cx, cy + 9, 16, 6) + mudskipper(cx, cy + 1, 0.66, { wet: true });
    } else if (kind === 'airIn') {
      s += mudskipper(cx - 2, cy - 4, 0.65, { puff: true }) + KL.svg.arrow(cx + 12, cy - 2, cx + 12, cy + 16, SURF, 2.5);
    } else if (kind === 'chew') {
      s += mudskipper(cx - 4, cy + 3, 0.6) + dot(cx + 13, cy + 3, 3.5, AMBER, LINE);
    } else if (kind === 'blow') {
      s += mudskipper(cx - 6, cy + 4, 0.56) + path('M' + (cx + 8) + ',' + (cy - 8) + ' L' + (cx + 16) + ',' + (cy + 10), RED, 2);
    } else if (kind === 'finMark') {
      s += rect(cx - 20, cy - 16, 40, 32, MUD_DRY, null, 0, 4) +
        path('M' + cx + ',' + (cy - 12) + ' V' + (cy + 12), MUD_DARK, 2) +
        dot(cx - 9, cy - 6, 2.5, MUD_DARK) + dot(cx + 9, cy - 6, 2.5, MUD_DARK) +
        dot(cx - 9, cy + 6, 2.5, MUD_DARK) + dot(cx + 9, cy + 6, 2.5, MUD_DARK);
    } else if (kind === 'crabTrack') {
      s += fiddlerCrab(cx, cy + 2, 0.85);
    } else if (kind === 'waveMark') {
      s += path('M' + (cx - 16) + ',' + (cy - 4) + ' Q' + (cx - 8) + ',' + (cy - 10) + ' ' + cx + ',' + (cy - 4) +
        ' Q' + (cx + 8) + ',' + (cy + 2) + ' ' + (cx + 16) + ',' + (cy - 4), SURF, 2.2) +
        path('M' + (cx - 16) + ',' + (cy + 8) + ' Q' + (cx - 8) + ',' + (cy + 2) + ' ' + cx + ',' + (cy + 8) +
        ' Q' + (cx + 8) + ',' + (cy + 14) + ' ' + (cx + 16) + ',' + (cy + 8), SURF, 2.2);
    } else if (kind === 'antHill') {
      s += '<polygon points="' + (cx - 16) + ',' + (cy + 14) + ' ' + cx + ',' + (cy - 8) + ' ' + (cx + 16) + ',' + (cy + 14) + '" fill="' + MUD_DRY + '" stroke="' + LINE + '" stroke-width="1.4"/>';
    } else if (kind === 'mouthDig') {
      s += dot(cx, cy + 6, 7, MUD_DARK, LINE) +
        dot(cx - 11, cy + 2, 3, MUD, LINE) + dot(cx + 11, cy + 2, 3, MUD, LINE) +
        dot(cx - 8, cy - 7, 3, MUD, LINE) + dot(cx + 8, cy - 7, 3, MUD, LINE);
    } else if (kind === 'windSand') {
      s += path('M' + (cx - 16) + ',' + (cy - 6) + ' H' + (cx + 12) + ' M' + (cx - 12) + ',' + (cy + 4) + ' H' + (cx + 16), SLATE, 2, ' stroke-linecap="round"') +
        dot(cx - 4, cy + 12, 2.2, AMBER) + dot(cx + 8, cy + 12, 2.2, AMBER);
    } else if (kind === 'stuck') {
      s += rect(cx - 20, cy + 2, 40, 16, MUD, null, 0, 3) + mudskipper(cx, cy + 2, 0.58) + crossMark(cx + 13, cy - 11, 4);
    } else if (kind === 'topEyes') {
      s += rect(cx - 20, cy, 40, 18, WATER, null, 0, 3) +
        path('M' + (cx - 20) + ',' + cy + ' H' + (cx + 20), SURF, 2) +
        dot(cx - 5, cy - 5, 4.2, '#ffffff', LINE) + dot(cx - 5, cy - 5, 1.8, INK) +
        dot(cx + 5, cy - 5, 4.2, '#ffffff', LINE) + dot(cx + 5, cy - 5, 1.8, INK);
    } else if (kind === 'sleepTop') {
      s += rect(cx - 20, cy + 4, 40, 14, WATER, null, 0, 3) +
        mudskipper(cx - 3, cy + 5, 0.55) +
        path('M' + (cx + 7) + ',' + (cy - 12) + ' H' + (cx + 15) + ' L' + (cx + 7) + ',' + (cy - 5) + ' H' + (cx + 15), BLUE, 1.6);
    } else if (kind === 'caveIn') {
      s += rect(cx - 20, cy - 2, 40, 20, MUD, null, 0, 3) +
        path('M' + (cx - 8) + ',' + (cy - 12) + ' L' + cx + ',' + (cy + 8) + ' L' + (cx + 8) + ',' + (cy - 12), RED, 2.2);
    } else if (kind === 'digMore') {
      s += rect(cx - 20, cy - 2, 40, 20, MUD, null, 0, 3) +
        KL.svg.arrow(cx, cy - 12, cx, cy + 12, AMBER, 2.8);
    } else if (kind === 'airOut') {
      s += rect(cx - 20, cy - 18, 40, 36, NIGHT, null, 0, 4) +
        rect(cx - 20, cy + 4, 40, 14, MUD_DARK, null, 0, 3) +
        dot(cx - 4, cy - 2, 3, AIR, SURF) + dot(cx + 3, cy - 10, 3.5, AIR, SURF) +
        dot(cx - 2, cy - 15, 2.5, AIR, SURF);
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
    if (c.game === 'life') {
      s += drawLifeEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawLifeResult(c.answer);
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
    KL.ui.addStyle('b8-mudskipper-w', '.b8td .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8td .wk-seg{flex-wrap:wrap}.b8td .wk-seg button{min-height:46px;min-width:48px}.b8td .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8td'), redraw = [];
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
    marks: marks, LIFE: LIFE, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, mudskipper: mudskipper, mangrove: mangrove,
      fiddlerCrab: fiddlerCrab, puddle: puddle, burrowDome: burrowDome,
      burrowStraight: burrowStraight, boat: boat, signPost: signPost,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-mudskipper/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
