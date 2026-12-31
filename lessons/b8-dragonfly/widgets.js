/* Widget for b8-dragonfly: (1) whether dragonflies become more, about the same, or fewer next
 * season after changing one feature of a supposed sample pond (water for 9 months, few stems
 * poking above water, a few fish, near rice fields): repainting the pond sign, adding hundreds
 * of predatory tilapia, field pesticide washing in, planting sedge clumps by the bank, netting
 * out some predatory fish before breeding, swapping a stone bench for a wooden one; (2) reading
 * six real-world clues about dragonfly life stages (empty split shell on a stem, underwater
 * larva with tiny wing pads, female dipping her abdomen onto water, larva jetting forward with
 * a water stream behind, newly emerged adult with pale soft wings sitting still, mosquito larvae
 * dwindling in a tub holding a dragonfly larva).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|m²|câu|con|tháng|ngày|tuần|năm|lần|ao|ô|chặng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|m²|cases?|larvae|fish|months?|days?|weeks?|years?|tries|ponds?|boxes?|stages?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', WATER = '#bae6fd', DEEP = '#7dd3fc', SURF = '#0284c7', BLUE = '#1d4ed8',
    GREEN = '#15803d', GRASS = '#22c55e', REED = '#166534',
    DIRT = '#d6b38c', BARK = '#78350f', MUD = '#92400e',
    BROWN = '#a16207', SHELL = '#b45309', NYMPH = '#78716c', NYMPH_DK = '#57534e',
    RED = '#dc2626', AMBER = '#d97706', TEAL = '#0d9488', WING = '#e0f2fe';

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

  /** Adult dragonfly (side view): BIG round eye on head, short thorax, LONG slim segmented abdomen,
   *  4 transparent horizontal wings with fine veins, 6 legs. No smiley face.
   *  opts: { flip, pale, dipTail, color } */
  function dragonfly(cx, cy, s, opts) {
    var k = s || 1, o = opts || {}, dir = o.flip ? -1 : 1;
    var body = o.pale ? '#cbd5e1' : (o.color || TEAL);
    var wingFill = o.pale ? '#f1f5f9' : WING;
    var out = '';
    /* Back pair of wings (horizontal, translucent with vein) */
    out += oval(cx - dir * 6 * k, cy - 12 * k, 18 * k, 3.6 * k, wingFill, SLATE, -12 * dir) +
      path('M' + r1(cx + dir * 2 * k) + ',' + r1(cy - 8 * k) + ' L' + r1(cx - dir * 20 * k) + ',' + r1(cy - 15 * k), SLATE, r1(0.8 * k));
    /* Front pair of wings */
    out += oval(cx - dir * 10 * k, cy - 7 * k, 19 * k, 3.8 * k, wingFill, LINE, -4 * dir) +
      path('M' + r1(cx + dir * 2 * k) + ',' + r1(cy - 6 * k) + ' L' + r1(cx - dir * 26 * k) + ',' + r1(cy - 8 * k), SLATE, r1(0.8 * k));
    /* Long slim segmented abdomen */
    var abPath = o.dipTail
      ? 'M' + r1(cx - dir * 4 * k) + ',' + r1(cy) + ' Q' + r1(cx - dir * 18 * k) + ',' + r1(cy + 4 * k) + ' ' + r1(cx - dir * 26 * k) + ',' + r1(cy + 16 * k)
      : 'M' + r1(cx - dir * 4 * k) + ',' + r1(cy) + ' L' + r1(cx - dir * 32 * k) + ',' + r1(cy + 1 * k);
    out += path(abPath, body, r1(4.2 * k), ' stroke-linecap="round"') +
      path(abPath, LINE, r1(1.1 * k), ' stroke-dasharray="' + r1(3.5 * k) + ' ' + r1(2.5 * k) + '"');
    /* Short thorax */
    out += oval(cx + dir * 3 * k, cy - 1 * k, 6.5 * k, 5 * k, body, LINE);
    /* Six thin legs under thorax */
    [-1, 2, 5].forEach(function (dx) {
      out += path('M' + r1(cx + dir * dx * k) + ',' + r1(cy + 3 * k) + ' L' + r1(cx + dir * (dx + 2) * k) + ',' + r1(cy + 10 * k), LINE, r1(1.1 * k));
    });
    /* Head with BIG round compound eye */
    out += dot(cx + dir * 11 * k, cy - 2 * k, 5.2 * k, '#0f766e', LINE) +
      dot(cx + dir * 12.2 * k, cy - 3 * k, 3.3 * k, o.pale ? '#94a3b8' : '#1e293b');
    return out;
  }

  /** Underwater dragonfly larva: SHORT stout greyish-brown body, 6 legs, tiny wing pads on back,
   *  NO wings, optional extending hinged lower lip (labium) with pincers, optional jet stream.
   *  opts: { flip, strike, jet, wingPads } */
  function larva(cx, cy, s, opts) {
    var k = s || 1, o = opts || {}, dir = o.flip ? -1 : 1;
    var out = '';
    /* Six legs */
    [-5, 0, 5].forEach(function (dx) {
      out += path('M' + r1(cx + dir * dx * k) + ',' + r1(cy + 5 * k) + ' L' + r1(cx + dir * (dx - 2) * k) + ',' + r1(cy + 12 * k) + ' L' + r1(cx + dir * (dx + 2) * k) + ',' + r1(cy + 15 * k),
        NYMPH_DK, r1(1.5 * k), ' stroke-linecap="round"');
    });
    /* Short stout segmented abdomen + thorax */
    out += oval(cx - dir * 6 * k, cy + 1 * k, 12 * k, 6.2 * k, NYMPH, LINE) +
      path('M' + r1(cx - dir * 12 * k) + ',' + r1(cy - 4 * k) + ' V' + r1(cy + 6 * k) +
        ' M' + r1(cx - dir * 7 * k) + ',' + r1(cy - 5 * k) + ' V' + r1(cy + 7 * k) +
        ' M' + r1(cx - dir * 2 * k) + ',' + r1(cy - 4 * k) + ' V' + r1(cy + 6 * k), NYMPH_DK, r1(1.1 * k));
    out += oval(cx + dir * 6 * k, cy, 5.5 * k, 5.2 * k, NYMPH, LINE);
    /* Tiny wing pads on back */
    if (o.wingPads !== false) {
      out += oval(cx + dir * 1 * k, cy - 5.5 * k, 4.5 * k, 2 * k, '#a8a29e', LINE, -15 * dir);
    }
    /* Head + round eyes (no smile) */
    out += dot(cx + dir * 12.5 * k, cy - 0.5 * k, 4.4 * k, NYMPH, LINE) +
      dot(cx + dir * 14 * k, cy - 2 * k, 1.8 * k, INK);
    /* Extendable hinged lower lip (labium) with pincers */
    if (o.strike) {
      out += path('M' + r1(cx + dir * 15 * k) + ',' + r1(cy + 2 * k) + ' L' + r1(cx + dir * 27 * k) + ',' + r1(cy + 1 * k),
        BROWN, r1(2.6 * k), ' stroke-linecap="round"') +
        path('M' + r1(cx + dir * 27 * k) + ',' + r1(cy + 1 * k) + ' L' + r1(cx + dir * 32 * k) + ',' + r1(cy - 3 * k) +
          ' M' + r1(cx + dir * 27 * k) + ',' + r1(cy + 1 * k) + ' L' + r1(cx + dir * 32 * k) + ',' + r1(cy + 4 * k),
          LINE, r1(1.8 * k), ' stroke-linecap="round"');
    }
    /* Water jet behind rectum */
    if (o.jet) {
      out += path('M' + r1(cx - dir * 19 * k) + ',' + r1(cy + 1 * k) + ' L' + r1(cx - dir * 33 * k) + ',' + r1(cy - 3 * k) +
        ' M' + r1(cx - dir * 19 * k) + ',' + r1(cy + 1 * k) + ' L' + r1(cx - dir * 35 * k) + ',' + r1(cy + 1 * k) +
        ' M' + r1(cx - dir * 19 * k) + ',' + r1(cy + 1 * k) + ' L' + r1(cx - dir * 33 * k) + ',' + r1(cy + 5 * k),
        BLUE, r1(2 * k), ' stroke-linecap="round"');
    }
    return out;
  }

  /** Tiny comma-shaped mosquito larva hanging just under water surface. */
  function wriggler(x, y, s) {
    var k = s || 1;
    return path('M' + r1(x) + ',' + r1(y) + ' Q' + r1(x + 4 * k) + ',' + r1(y + 5 * k) + ' ' + r1(x - 1 * k) + ',' + r1(y + 10 * k),
      INK, r1(2.2 * k), ' stroke-linecap="round"') +
      dot(x - 1 * k, y + 10.5 * k, 2 * k, INK);
  }

  /** Tiny flying mosquito. */
  function mosquito(x, y, s) {
    var k = s || 1;
    return oval(x, y, 4.5 * k, 1.8 * k, INK) +
      oval(x - 1 * k, y - 3.5 * k, 4.5 * k, 1.4 * k, '#f1f5f9', SLATE, -20) +
      path('M' + r1(x + 4 * k) + ',' + r1(y) + ' L' + r1(x + 8 * k) + ',' + r1(y + 1 * k) +
        ' M' + r1(x - 2 * k) + ',' + r1(y + 2 * k) + ' L' + r1(x - 4 * k) + ',' + r1(y + 6 * k) +
        ' M' + r1(x + 1 * k) + ',' + r1(y + 2 * k) + ' L' + r1(x + 2 * k) + ',' + r1(y + 6 * k), INK, r1(0.9 * k));
  }

  /** Empty brown shed skin (exuvia) clinging to a vertical stem with split down its back. */
  function exuvia(x, y, s) {
    var k = s || 1;
    return oval(x + 6 * k, y, 4.5 * k, 9 * k, '#d6b38c', SHELL) +
      path('M' + r1(x + 6 * k) + ',' + r1(y - 6 * k) + ' V' + r1(y + 3 * k), INK, r1(1.4 * k)) +
      path('M' + r1(x + 2 * k) + ',' + r1(y - 4 * k) + ' L' + r1(x - 1 * k) + ',' + r1(y - 2 * k) +
        ' M' + r1(x + 2 * k) + ',' + r1(y + 1 * k) + ' L' + r1(x - 1 * k) + ',' + r1(y + 3 * k), SHELL, r1(1.3 * k));
  }

  /** Emergent grass/sedge stems poking above water. */
  function reeds(x, waterY, count, h) {
    var n = count || 3, hh = h || 44, out = '';
    for (var i = 0; i < n; i++) {
      var sx = x + i * 9;
      out += path('M' + r1(sx) + ',' + r1(waterY + 26) + ' Q' + r1(sx + (i % 2 ? 3 : -3)) + ',' + r1(waterY - hh * 0.4) + ' ' + r1(sx + (i % 2 ? 6 : -4)) + ',' + r1(waterY - hh),
        REED, 2.8, ' stroke-linecap="round"');
    }
    return out;
  }

  /** Simple side-view predatory fish. */
  function fishIcon(cx, cy, s, flip) {
    var k = s || 1, dir = flip ? -1 : 1;
    return poly(r1(cx - dir * 10 * k) + ',' + r1(cy) + ' ' + r1(cx - dir * 18 * k) + ',' + r1(cy - 6 * k) + ' ' + r1(cx - dir * 18 * k) + ',' + r1(cy + 6 * k),
      AMBER, LINE, r1(1.2 * k)) +
      oval(cx, cy, 11 * k, 5.8 * k, '#f59e0b', LINE) +
      dot(cx + dir * 6 * k, cy - 1.5 * k, 1.4 * k, INK);
  }

  /** Simple bird icon (side view) for food web. */
  function birdIcon(cx, cy, s) {
    var k = s || 1;
    return oval(cx, cy, 10 * k, 6 * k, '#64748b', LINE, -10) +
      dot(cx + 8 * k, cy - 5 * k, 4.5 * k, '#475569', LINE) +
      poly(r1(cx + 12 * k) + ',' + r1(cy - 6 * k) + ' ' + r1(cx + 18 * k) + ',' + r1(cy - 4 * k) + ' ' + r1(cx + 12 * k) + ',' + r1(cy - 3 * k), AMBER, LINE, 1) +
      dot(cx + 9.5 * k, cy - 5.5 * k, 1.1 * k, '#ffffff');
  }

  function pondScene(x, y, w, h, waterY) {
    var wy = waterY || (y + Math.round(h * 0.52));
    return rect(x, y, w, h, SKY, LINE, 2, 10) +
      rect(x + 2, wy, w - 4, y + h - wy - 2, WATER, null, 0, 6) +
      path('M' + r1(x + 2) + ',' + r1(wy) + ' H' + r1(x + w - 2), SURF, 2.2) +
      rect(x + 2, wy - 6, 26, y + h - wy + 4, DIRT, null, 0, 4) +
      path('M' + r1(x + 2) + ',' + r1(wy - 6) + ' H' + r1(x + 28), GREEN, 3);
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Next season: more or fewer dragonflies? Answer places: [1, 2, 2, 0, 0, 1] ---------- */
  var POND_OPTS = [
    q('Đông hơn', 'More'),
    q('Gần như vẫn thế', 'About the same'),
    q('Thưa hơn', 'Fewer')
  ];
  function pCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'pond', kind: kind, tag: tag, keys: [0, 1, 2], opts: POND_OPTS, answer: answer, ask: ask, why: why };
  }
  var POND_CASES = [
    pCase('s1', 'paintSign', q('sơn lại biển tên ao', 'repaint pond sign'), 1,
      q('Giả sử ao mẫu có nước 9 tháng, ít cây nhô khỏi nước, vài con cá, gần ruộng. Người ta sơn lại tấm biển tên ao trên bờ. Mùa sau chuồn chuồn ra sao?',
        'Suppose the sample pond holds water 9 months, has few emergent stems, a few fish and sits near fields. Someone repaints the pond sign on the bank. Next season?'),
      q('Màu tấm biển trên bờ không làm đổi nước ao, cây ven bờ hay con mồi, nên chuồn chuồn gần như vẫn thế.',
        'Repainting a bank sign changes neither pond water, stems nor prey, so dragonfly numbers stay about the same.')),
    pCase('s2', 'addFish', q('thả thêm nhiều cá rô phi', 'add many tilapia'), 2,
      q('Giả sử ở ao mẫu ấy, người ta thả thêm mấy trăm con cá rô phi ăn mồi sống xuống ao. Mùa sau chuồn chuồn ra sao?',
        'Suppose someone releases hundreds of predatory tilapia into that same sample pond. How do dragonflies fare next season?'),
      q('Cá ăn mồi sống săn chính ấu trùng chuồn chuồn dưới ao, nên ít con lớn kịp lên bờ, chuồn chuồn thưa hơn.',
        'Predatory fish eat dragonfly larvae underwater, so fewer grow up to emerge, leaving fewer dragonflies.')),
    pCase('s3', 'pesticide', q('thuốc trừ sâu chảy vào ao', 'pesticide runs into pond'), 2,
      q('Giả sử ở ao mẫu ấy, nước mang thuốc trừ sâu từ ruộng bên cạnh chảy tràn xuống ao. Mùa sau chuồn chuồn ra sao?',
        'Suppose field water carrying pesticide washes straight into that sample pond. How do dragonflies fare next season?'),
      q('Thuốc trừ sâu làm chết ấu trùng và nguồn mồi nhỏ dưới nước, nên mùa sau chuồn chuồn thưa hơn hẳn.',
        'Pesticide kills underwater larvae and their small prey, so dragonflies become much fewer next season.')),
    pCase('s4', 'plantSedge', q('trồng thêm cỏ lác sát bờ', 'plant sedge by bank'), 0,
      q('Giả sử ở ao mẫu đang ít cây nhô khỏi nước, người ta trồng thêm vài khóm cỏ lác mọc sát bờ. Mùa sau chuồn chuồn ra sao?',
        'Suppose people plant several sedge clumps along the edge of that sample pond that had few emergent stems. Next season?'),
      q('Thêm cỏ lác cho ấu trùng chỗ bám và chỗ leo lên khỏi mặt nước để lột xác, nên mùa sau chuồn chuồn đông hơn.',
        'More sedge gives larvae shelter and stems to climb out and shed their skins, so dragonflies become more numerous.')),
    pCase('s5', 'lessFish', q('vớt bớt cá trước mùa đẻ', 'net out some fish'), 0,
      q('Giả sử trước mùa chuồn chuồn đẻ trứng, người ta vớt bớt phần lớn cá ăn mồi sống trong ao mẫu. Mùa sau chuồn chuồn ra sao?',
        'Suppose before breeding season, people net out most predatory fish from that sample pond. How do dragonflies fare next season?'),
      q('Ít cá ăn ấu trùng hơn nên nhiều ấu trùng sống sót tới lúc lên bờ lột xác, mùa sau chuồn chuồn đông hơn.',
        'Fewer fish eat the larvae, so more survive to climb out and emerge, bringing more dragonflies next season.')),
    pCase('s6', 'woodBench', q('đổi ghế đá sang ghế gỗ', 'swap bench to wood'), 1,
      q('Giả sử ở ao mẫu ấy, người ta thay chiếc ghế đá đặt trên bờ bằng một chiếc ghế gỗ mới. Mùa sau chuồn chuồn ra sao?',
        'Suppose people replace the stone bench on the bank of that sample pond with a new wooden bench. Next season?'),
      q('Đổi chất liệu ghế ngồi trên bờ không ảnh hưởng tới nước ao, cây bờ hay thức ăn, nên chuồn chuồn gần như vẫn thế.',
        'Swapping a bank bench from stone to wood affects neither pond water, stems nor food, so numbers stay about the same.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [0, 1, 1, 2, 2, 0] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['emerged', q('con lớn đã chui ra', 'adult climbed out')],
      ['driedBug', q('bị phơi nắng khô', 'dried by the sun')],
      ['eggCase', q('tổ trứng chưa nở', 'unhatched egg sac')]
    ], 0,
      q('Trên cọng cỏ nhô khỏi mặt ao có một vỏ rỗng màu nâu, dọc lưng có đường nứt mở to. Dấu này nói gì?',
        'On a grass stem poking out of a pond clings an empty brown shell split down its back. What does this clue say?'),
      q('Khi lột xác lần cuối, vỏ lưng nứt ra và con chuồn chuồn có cánh chui ra ngoài, bỏ lại lớp vỏ rỗng (Ý A).',
        'During its final moult, the back splits open and the winged adult climbs out, leaving the empty shell (Choice A).')),
    cCase('u2', [
      ['sickBug', q('bị nấm bám lưng', 'fungus on its back')],
      ['nearMoult', q('sắp tới lúc lên bờ', 'soon to climb out')],
      ['brokenWing', q('cánh bị cá cắn cụt', 'wings bitten short')]
    ], 1,
      q('Nhìn qua thành bể kính thấy một ấu trùng chuồn chuồn dưới nước có mầm cánh nhỏ lộ rõ trên lưng. Dấu này nói gì?',
        'Through glass you spot an underwater dragonfly larva with small wing pads showing on its back. What does this clue say?'),
      q('Qua nhiều lần lột xác, mầm cánh lộ dần trên lưng báo hiệu ấu trùng đã lớn, sắp tới lúc leo lên khỏi nước (Ý B).',
        'After several moults, visible wing pads show the larva is nearly grown and will soon climb out of water (Choice B).')),
    cCase('u3', [
      ['washTail', q('rửa sạch đuôi bẩn', 'washing its tail')],
      ['layEggs', q('đang thả trứng', 'dropping eggs')],
      ['drinkTail', q('uống bằng đuôi', 'tail drinking')]
    ], 1,
      q('Buổi trưa ven ao, một con chuồn chuồn bay là là rồi chạm đầu bụng xuống mặt nước nhiều lần. Dấu này nói gì?',
        'At noon by a pond, a dragonfly skims low and taps the tip of its abdomen onto the water repeatedly. What does this clue say?'),
      q('Chuồn chuồn cái chạm bụng xuống nước để thả trứng xuống ao, bắt đầu chặng sống dưới nước của thế hệ mới (Ý B).',
        'A female dragonfly dips her abdomen onto the water to release eggs, starting the underwater stage (Choice B).')),
    cCase('u4', [
      ['tailFin', q('quẫy vây đuôi', 'tail fin swim')],
      ['windPush', q('gió mặt ao đẩy', 'pond wind push')],
      ['waterJet', q('đẩy nước ruột sau', 'rear water jet')]
    ], 2,
      q('Đang đứng yên dưới nước, ấu trùng chuồn chuồn bỗng vọt nhanh tới trước, phía sau có luồng nước đẩy ra. Dấu này nói gì?',
        'Resting underwater, a dragonfly larva suddenly shoots forward with a jet of water streaming behind it. What does this clue say?'),
      q('Ấu trùng thở bằng mang trong ruột sau; khi đẩy mạnh nước ra sau, nó tạo lực đẩy vọt tới trước (Ý C).',
        'The larva breathes with gills inside its rear gut; forcing water out behind propels it forward (Choice C).')),
    cCase('u5', [
      ['sleeping', q('ngủ quên nắng', 'asleep in sun')],
      ['oldBug', q('già hết bay nổi', 'too old to fly')],
      ['softWing', q('cánh chưa cứng', 'wings still soft')]
    ], 2,
      q('Sáng sớm trên cọng lác có con chuồn chuồn vừa chui khỏi vỏ, cánh đục, mềm và đậu yên một chỗ. Dấu này nói gì?',
        'Early morning on a sedge stem sits a newly emerged dragonfly with pale, soft wings staying still. What does this clue say?'),
      q('Chuồn chuồn mới lột phải chờ cánh bơm căng, khô và cứng lại rồi mới bay đi săn mồi được (Ý C).',
        'A newly emerged dragonfly must wait for its wings to expand, dry and harden before it can fly (Choice C).')),
    cCase('u6', [
      ['hunted', q('bị săn làm mồi', 'hunted as prey')],
      ['evaporate', q('bốc hơi mất', 'evaporated away')],
      ['turnAlgae', q('thành rong rêu', 'turned to algae')]
    ], 0,
      q('Trong chậu nước có vài ấu trùng chuồn chuồn, số lăng quăng cứ ít dần mỗi ngày dù không ai vớt. Dấu này nói gì?',
        'In a tub holding several dragonfly larvae, mosquito larvae grow fewer each day even though nobody scoops them. What does this clue say?'),
      q('Ấu trùng chuồn chuồn là vật ăn thịt dưới nước, chuyên rình và bắt lăng quăng bằng môi dưới vươn nhanh (Ý A).',
        'Dragonfly larvae are underwater predators that ambush mosquito larvae with a fast-shooting lower lip (Choice A).'))
  ];

  var GAMES = [
    {
      id: 'pond', task: 'b8vn-t1',
      name: q('Mùa sau chuồn chuồn đông hơn hay thưa hơn?', 'Next season: more or fewer dragonflies?'),
      rule: q('Mỗi câu giả sử đổi đúng một thứ ở ao mẫu (nước đủ 9 tháng, ít cây nhô khỏi nước, vài con cá, gần ruộng). Con đoán mùa sau ra sao.',
        'Each case changes one thing in a supposed sample pond (9 months of water, few stems, a few fish, near fields). Guess next season.'),
      cases: POND_CASES
    },
    {
      id: 'clue', task: 'b8vn-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ từng dấu hiệu ngoài ao rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each pondside clue carefully, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawPondEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the change, NEVER the outcome */
    var s = pondScene(18, 18, 164, 144, 96);
    if (kind === 'paintSign') {
      s += reeds(56, 96, 2, 34) +
        path('M32,92 V64', BARK, 3) +
        rect(22, 46, 30, 20, '#38bdf8', LINE, 1.6, 3) +
        path('M27,56 H47', '#ffffff', 2.2);
    } else if (kind === 'addFish') {
      s += reeds(54, 96, 2, 32) +
        fishIcon(84, 122, 0.72, false) + fishIcon(122, 114, 0.72, true) +
        fishIcon(150, 134, 0.72, true) + fishIcon(96, 144, 0.72, false);
    } else if (kind === 'pesticide') {
      s += reeds(56, 96, 2, 32) +
        rect(22, 56, 22, 24, '#fca5a5', RED, 1.6, 3) +
        KL.svg.arrow(46, 74, 82, 108, RED, 3.6) +
        dot(96, 116, 4, '#ef4444') + dot(112, 126, 4, '#ef4444') + dot(128, 118, 4, '#ef4444');
    } else if (kind === 'plantSedge') {
      s += reeds(52, 96, 4, 48) + reeds(96, 96, 4, 46) + reeds(138, 96, 3, 44);
    } else if (kind === 'lessFish') {
      s += reeds(56, 96, 2, 32) +
        path('M118,46 L146,108', BARK, 3, ' stroke-linecap="round"') +
        oval(146, 118, 18, 11, '#f8fafc', LINE) +
        fishIcon(146, 118, 0.6, true) +
        KL.svg.arrow(108, 118, 108, 72, BLUE, 3.5);
    } else if (kind === 'woodBench') {
      s += reeds(64, 96, 2, 32) +
        rect(22, 74, 34, 7, BARK, LINE, 1.4, 2) +
        path('M26,81 V90 M52,81 V90', BARK, 3);
    }
    return s;
  }

  function drawPondResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var bg = ans === 0 ? '#f0fdf4' : ans === 2 ? '#fef2f2' : '#ffffff';
    var bd = ans === 0 ? GREEN : ans === 2 ? RED : LINE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10);
    if (ans === 0) {
      s += dragonfly(272, 54, 0.72) + dragonfly(316, 86, 0.72, { flip: true }) + dragonfly(276, 124, 0.72) +
        KL.svg.arrow(356, 122, 356, 56, GREEN, 5) + checkMark(356, 144);
    } else if (ans === 1) {
      s += dragonfly(286, 74, 0.8) + dragonfly(288, 118, 0.8, { flip: true }) +
        path('M336,84 H370 M336,100 H370', BLUE, 4.5, ' stroke-linecap="round"');
    } else {
      s += dragonfly(284, 92, 0.72, { pale: true }) +
        KL.svg.arrow(356, 56, 356, 122, RED, 5) + crossMark(356, 144, 8);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'emerged') {
      s += path('M' + (cx - 8) + ',' + (cy + 18) + ' V' + (cy - 16), REED, 2.5) +
        exuvia(cx - 8, cy + 4, 0.7) + dragonfly(cx + 8, cy - 10, 0.42);
    } else if (kind === 'driedBug') {
      s += dot(cx - 10, cy - 10, 6, '#facc15', AMBER) + exuvia(cx + 2, cy + 4, 0.72);
    } else if (kind === 'eggCase') {
      s += oval(cx, cy, 11, 8, '#fde68a', AMBER) + dot(cx - 4, cy, 2, AMBER) + dot(cx + 3, cy + 1, 2, AMBER);
    } else if (kind === 'sickBug') {
      s += larva(cx, cy + 2, 0.65, { wingPads: false }) + dot(cx, cy - 6, 3.5, '#fca5a5', RED);
    } else if (kind === 'nearMoult') {
      s += larva(cx - 2, cy + 4, 0.68, { wingPads: true }) + KL.svg.arrow(cx + 14, cy + 12, cx + 14, cy - 12, GREEN, 2.4);
    } else if (kind === 'brokenWing') {
      s += dragonfly(cx, cy, 0.48, { pale: true }) + crossMark(cx - 8, cy - 8, 4.5);
    } else if (kind === 'washTail') {
      s += rect(cx - 20, cy + 6, 40, 12, WATER, null, 0, 2) + dot(cx - 6, cy + 10, 2.5, SURF) + dot(cx + 6, cy + 12, 2.5, SURF);
    } else if (kind === 'layEggs') {
      s += rect(cx - 20, cy + 8, 40, 10, WATER, null, 0, 2) + dragonfly(cx + 4, cy - 6, 0.46, { dipTail: true }) +
        dot(cx - 8, cy + 12, 2, AMBER) + dot(cx - 3, cy + 14, 2, AMBER);
    } else if (kind === 'drinkTail') {
      s += rect(cx - 20, cy + 8, 40, 10, WATER, null, 0, 2) + KL.svg.arrow(cx, cy + 12, cx, cy - 10, BLUE, 2.4);
    } else if (kind === 'tailFin') {
      s += fishIcon(cx + 2, cy, 0.72, false);
    } else if (kind === 'windPush') {
      s += path('M' + (cx - 16) + ',' + (cy - 4) + ' H' + (cx + 12) + ' M' + (cx - 16) + ',' + (cy + 5) + ' H' + (cx + 14), SURF, 2.2, ' stroke-linecap="round"');
    } else if (kind === 'waterJet') {
      s += larva(cx + 4, cy, 0.62, { jet: true });
    } else if (kind === 'sleeping') {
      s += dot(cx - 10, cy - 8, 6, '#facc15', AMBER) + dragonfly(cx + 4, cy + 6, 0.44);
    } else if (kind === 'oldBug') {
      s += dragonfly(cx + 2, cy, 0.46, { pale: true }) + KL.svg.arrow(cx - 14, cy - 8, cx - 14, cy + 12, SLATE, 2.4);
    } else if (kind === 'softWing') {
      s += path('M' + (cx - 12) + ',' + (cy + 18) + ' V' + (cy - 14), REED, 2.4) + dragonfly(cx + 4, cy, 0.48, { pale: true });
    } else if (kind === 'hunted') {
      s += larva(cx - 6, cy + 2, 0.56, { strike: true }) + wriggler(cx + 14, cy - 4, 0.85);
    } else if (kind === 'evaporate') {
      s += rect(cx - 18, cy + 6, 36, 12, WATER, null, 0, 2) +
        path('M' + (cx - 6) + ',' + (cy + 2) + ' Q' + (cx - 9) + ',' + (cy - 5) + ' ' + (cx - 6) + ',' + (cy - 12) +
          ' M' + (cx + 6) + ',' + (cy + 2) + ' Q' + (cx + 3) + ',' + (cy - 5) + ' ' + (cx + 6) + ',' + (cy - 12), SLATE, 1.8);
    } else if (kind === 'turnAlgae') {
      s += oval(cx, cy + 4, 14, 7, '#86efac', GREEN);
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
    if (c.game === 'pond') {
      s += drawPondEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawPondResult(c.answer);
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
    KL.ui.addStyle('b8-dragonfly-w', '.b8vn .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8vn .wk-seg{flex-wrap:wrap}.b8vn .wk-seg button{min-height:46px;min-width:48px}.b8vn .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8vn'), redraw = [];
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
    marks: marks, POND_CASES: POND_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, poly: poly,
      dragonfly: dragonfly, larva: larva, wriggler: wriggler, mosquito: mosquito,
      exuvia: exuvia, reeds: reeds, fishIcon: fishIcon, birdIcon: birdIcon,
      pondScene: pondScene, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-dragonfly/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
