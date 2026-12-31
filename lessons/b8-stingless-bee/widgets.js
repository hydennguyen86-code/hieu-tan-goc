/* Widget for b8-stingless-bee: (1) whether ants find it harder, about the same, or easier to enter
 * a supposed sample stingless bee hive (narrow entrance tube, wet resin around the rim, a few
 * guards) after one change: a wide crack at the box bottom, fresh resin added around the rim,
 * bees narrowing the rim to one-bee width, painting a flower on the lid, changing the owner name
 * board, dust covering the sticky resin; (2) reading six real-world clues around stingless bee
 * hives (two bees wrestling and tumbling from the rim, pale yellow pollen lumps on hind legs,
 * dead ants stuck on the rim, thin night seal across the tube at dawn, melon patch near hives
 * setting more even fruit, honey pots emptying during prolonged rain).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|g|m|km|phút|giờ|tháng|lần|câu|con|hũ|thùng|đàn|bước|bông|cây|lớp|que|tỉnh|chuyến)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mg|g|m|km|min|mins|hours?|months?|times?|cases?|bees?|pots?|hives?|colonies|steps?|flowers?|trees?|layers?|sticks?|provinces?|trips?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', SURF = '#0284c7', BLUE = '#1d4ed8',
    GREEN = '#15803d', LEAF = '#22c55e',
    WOOD = '#d6a56e', WOOD_DARK = '#78350f', TUBE = '#92400e',
    RESIN = '#f59e0b', RESIN_HI = '#fde68a', POT = '#a16207', POT_DARK = '#713f12',
    HONEY = '#eab308', POLLEN = '#fef08a',
    RED = '#dc2626', AMBER = '#d97706', ANT = '#b91c1c', DUST = '#a8a29e';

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

  /** Tiny black stingless bee (about 1/3 honeybee size). opts: { flip, resin, pollen } */
  function stinglessBee(cx, cy, s, opts) {
    var k = s || 1, o = opts || {}, dir = o.flip ? -1 : 1;
    var out = '';
    /* Translucent wings */
    out += oval(cx - dir * 1 * k, cy - 5.5 * k, 6.2 * k, 2.8 * k, '#e2e8f0', SLATE, -18 * dir);
    out += oval(cx - dir * 3.5 * k, cy - 4 * k, 4.8 * k, 2.2 * k, '#f8fafc', SLATE, -32 * dir);
    /* Black abdomen, thorax, head */
    out += oval(cx - dir * 5.2 * k, cy + 1 * k, 5.2 * k, 3.8 * k, '#1e293b', INK);
    out += dot(cx + dir * 1.2 * k, cy, 3.4 * k, '#0f172a', INK);
    out += dot(cx + dir * 5.8 * k, cy - 0.5 * k, 2.6 * k, '#0f172a', INK);
    /* Antenna */
    out += path('M' + r1(cx + dir * 7.8 * k) + ',' + r1(cy - 1.5 * k) + ' Q' + r1(cx + dir * 10.5 * k) + ',' + r1(cy - 4.5 * k) + ' ' + r1(cx + dir * 11.5 * k) + ',' + r1(cy - 3.2 * k), INK, r1(1.1 * k));
    /* Hind leg cargo: orange resin lump or pale yellow pollen lump */
    if (o.resin) {
      out += dot(cx - dir * 2.5 * k, cy + 4.8 * k, 3 * k, RESIN, WOOD_DARK);
    } else if (o.pollen) {
      out += dot(cx - dir * 2.5 * k, cy + 4.8 * k, 3 * k, POLLEN, AMBER);
    }
    return out;
  }

  /** Larger striped honeybee for size comparison (~3x stingless bee). */
  function honeyBee(cx, cy, s, flip) {
    var k = s || 1, dir = flip ? -1 : 1;
    var out = oval(cx - dir * 2 * k, cy - 11 * k, 12 * k, 5.2 * k, '#e2e8f0', SLATE, -16 * dir);
    out += oval(cx - dir * 9 * k, cy + 1 * k, 12 * k, 7.5 * k, HONEY, INK);
    out += path('M' + r1(cx - dir * 13 * k) + ',' + r1(cy - 5 * k) + ' V' + r1(cy + 7 * k) +
      ' M' + r1(cx - dir * 7 * k) + ',' + r1(cy - 6 * k) + ' V' + r1(cy + 8 * k), INK, r1(3 * k));
    out += dot(cx + dir * 4 * k, cy, 6.2 * k, '#92400e', INK);
    out += dot(cx + dir * 12 * k, cy - 1 * k, 4.6 * k, INK, INK);
    /* Stinger at tail */
    out += path('M' + r1(cx - dir * 21 * k) + ',' + r1(cy + 1 * k) + ' L' + r1(cx - dir * 26 * k) + ',' + r1(cy + 2 * k), RED, r1(2 * k));
    return out;
  }

  /** Small ant silhouette. */
  function antIcon(cx, cy, s, flip) {
    var k = s || 1, dir = flip ? -1 : 1;
    var out = oval(cx - dir * 5.2 * k, cy + 0.6 * k, 3.6 * k, 2.5 * k, ANT, INK) +
      dot(cx, cy, 2.2 * k, ANT, INK) +
      dot(cx + dir * 4.2 * k, cy - 0.5 * k, 2.3 * k, ANT, INK) +
      path('M' + r1(cx - 2 * k) + ',' + r1(cy + 2 * k) + ' L' + r1(cx - 4 * k) + ',' + r1(cy + 5.5 * k) +
        ' M' + r1(cx) + ',' + r1(cy + 2 * k) + ' L' + r1(cx) + ',' + r1(cy + 5.8 * k) +
        ' M' + r1(cx + 2 * k) + ',' + r1(cy + 2 * k) + ' L' + r1(cx + 4 * k) + ',' + r1(cy + 5.5 * k), INK, r1(1 * k));
    return out;
  }

  /** Wooden stingless bee box with protruding brown entrance tube on the right.
   *  opts: { resin, dust, narrow, crack, sealed, flowerLid, nameBoard, guards } */
  function hiveBox(x, y, w, h, opts) {
    var o = opts || {}, out = '';
    out += rect(x, y, w, h, WOOD, WOOD_DARK, 2, 4);
    /* Lid overhang */
    out += rect(x - 4, y - 7, w + 8, 9, '#b47b44', WOOD_DARK, 1.8, 3);
    /* Protruding entrance tube on right side */
    var ty = y + h * 0.44, tw = 24, th = o.narrow ? 9 : 14;
    out += rect(x + w - 2, ty - th / 2, tw, th, TUBE, WOOD_DARK, 1.6, 3);
    /* Slightly flared dark mouth */
    out += oval(x + w + tw - 2, ty, 3.6, th * 0.52, INK, WOOD_DARK);
    if (o.resin) {
      out += dot(x + w + tw - 4, ty - th * 0.55, 3.5, RESIN, WOOD_DARK) +
        dot(x + w + tw - 1, ty + th * 0.55, 3.5, RESIN, WOOD_DARK) +
        dot(x + w + tw - 9, ty - th * 0.45, 2.8, RESIN_HI, AMBER);
    }
    if (o.dust) {
      out += rect(x + w + tw - 10, ty - th * 0.72, 13, th * 1.44, DUST, SLATE, 1.2, 4);
      out += oval(x + w + tw - 2, ty, 3.4, th * 0.46, INK);
    }
    if (o.sealed) {
      out += oval(x + w + tw - 2, ty, 3.8, th * 0.54, '#d97706', WOOD_DARK);
    }
    if (o.crack) {
      out += poly(
        r1(x + w * 0.35) + ',' + r1(y + h) + ' ' +
        r1(x + w * 0.46) + ',' + r1(y + h - 18) + ' ' +
        r1(x + w * 0.58) + ',' + r1(y + h),
        INK, WOOD_DARK, 1.2
      );
    }
    if (o.flowerLid) {
      var fx = x + w * 0.5, fy = y - 16;
      out += dot(fx - 5, fy, 4, '#f472b6') + dot(fx + 5, fy, 4, '#f472b6') +
        dot(fx, fy - 5, 4, '#f472b6') + dot(fx, fy + 5, 4, '#f472b6') + dot(fx, fy, 3.2, HONEY);
    }
    if (o.nameBoard) {
      out += rect(x + 10, y + 10, w - 20, 18, '#fef3c7', LINE, 1.4, 3) +
        path('M' + r1(x + 16) + ',' + r1(y + 19) + ' H' + r1(x + w - 16), SLATE, 2.2);
    }
    if (o.guards) {
      out += stinglessBee(x + w + tw + 9, ty - 7, 0.55, {}) +
        stinglessBee(x + w + tw + 9, ty + 8, 0.55, {});
    }
    return out;
  }

  /** Cluster of round brown honey/pollen pots (NOT hexagonal comb). opts: { low } */
  function honeyPots(cx, cy, s, opts) {
    var k = s || 1, o = opts || {}, out = '';
    var pts = [[-16, -8], [0, -10], [16, -6], [-10, 8], [8, 9], [22, 8]];
    pts.forEach(function (p, i) {
      var fill = o.low && i % 2 ? '#e2e8f0' : (i < 3 ? POT : AMBER);
      out += oval(cx + p[0] * k, cy + p[1] * k, 8.5 * k, 10 * k, fill, POT_DARK);
      out += oval(cx + p[0] * k, cy + (p[1] - 4) * k, 4.5 * k, 2.5 * k, o.low && i % 2 ? '#cbd5e1' : HONEY);
    });
    return out;
  }

  function flowerIcon(cx, cy, s) {
    var k = s || 1;
    return dot(cx - 6 * k, cy, 5.2 * k, '#fb7185', RED) +
      dot(cx + 6 * k, cy, 5.2 * k, '#fb7185', RED) +
      dot(cx, cy - 6 * k, 5.2 * k, '#fb7185', RED) +
      dot(cx, cy + 6 * k, 5.2 * k, '#fb7185', RED) +
      dot(cx, cy, 4 * k, HONEY, AMBER);
  }

  function treeTrunkResin(x, y, h) {
    return rect(x, y, 28, h, WOOD_DARK, INK, 1.6, 4) +
      path('M' + (x + 22) + ',' + (y + h * 0.35) + ' L' + (x + 28) + ',' + (y + h * 0.5), '#fef3c7', 3) +
      oval(x + 30, y + h * 0.48, 5, 7, RESIN, WOOD_DARK);
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Easier or harder for ants? Sequence: [2, 0, 0, 1, 1, 2] ---------- */
  var ANT_OPTS = [
    q('Khó vào hơn', 'Harder to enter'),
    q('Gần như vẫn thế', 'About the same'),
    q('Dễ vào hơn', 'Easier to enter')
  ];
  function aCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'ants', kind: kind, tag: tag, keys: [0, 1, 2], opts: ANT_OPTS, answer: answer, ask: ask, why: why };
  }
  var ANT_CASES = [
    aCase('g1', 'crackBottom', q('nứt khe ở đáy', 'crack at bottom'), 2,
      q('Giả sử tổ mẫu chỉ có một ống cửa hẹp phủ nhựa ướt và vài lính gác. Nay đáy thùng nứt một khe rộng. Kiến vào tổ ra sao?',
        'Suppose the sample hive has one narrow resin-coated tube and guards. Now a wide crack opens at the bottom. How do ants fare?'),
      q('Khe rộng ở đáy tạo lối đi vòng không có nhựa và lính gác nên kiến dễ vào hơn.',
        'A wide bottom crack lets ants slip past the sticky tube and guards, so it is easier to enter.')),
    aCase('g2', 'freshResin', q('thêm nhựa tươi', 'fresh resin rim'), 0,
      q('Giả sử tổ mẫu có ống cửa hẹp và lính gác. Ong thợ chở thêm nhựa tươi về chấm dày quanh miệng ống. Kiến vào tổ ra sao?',
        'Suppose the sample hive has a narrow tube and guards. Workers bring fresh resin and dot it around the tube rim. How do ants fare?'),
      q('Thêm lớp nhựa tươi dính hơn và đậm mùi hơn làm kiến thường phải né, khó vào hơn.',
        'Extra fresh sticky resin adds stickiness and scent that ants usually avoid, making entry harder.')),
    aCase('g3', 'narrowTube', q('thu nhỏ miệng ống', 'narrower rim'), 0,
      q('Giả sử tổ mẫu có nhựa ướt và lính gác. Đàn ong đắp cho miệng ống thu nhỏ lại vừa đúng một con chui. Kiến vào tổ ra sao?',
        'Suppose the sample hive has wet resin and guards. The colony narrows the tube rim so only one bee fits at a time. How do ants fare?'),
      q('Cửa hẹp hơn giúp vài lính gác dễ bịt kín lối và kiểm soát kẻ lạ nên kiến khó vào hơn.',
        'A tighter rim lets just a few guards block and inspect every visitor, making entry harder.')),
    aCase('g4', 'paintFlower', q('vẽ hoa trên nắp', 'flower on lid'), 1,
      q('Giả sử tổ mẫu có ống cửa hẹp, nhựa ướt và lính gác. Người nuôi sơn thêm hình bông hoa lên nắp thùng gỗ. Kiến vào tổ ra sao?',
        'Suppose the sample hive has a narrow sticky tube and guards. The keeper paints a flower picture on the wooden lid. How do ants fare?'),
      q('Hình bông hoa trên nắp không đổi miệng ống, nhựa dính hay lính gác, nên kiến vào gần như vẫn thế.',
        'A painted flower on the lid changes neither rim, resin nor guards, so entry stays about the same.')),
    aCase('g5', 'nameBoard', q('đổi bảng tên chủ', 'new name sign'), 1,
      q('Giả sử tổ mẫu có ống cửa hẹp, nhựa ướt và lính gác. Người ta đổi tên chủ nhà trên bảng nhỏ treo mặt thùng. Kiến vào tổ ra sao?',
        'Suppose the sample hive has a narrow sticky tube and guards. Someone changes the owner name on a small sign on the box. How do ants fare?'),
      q('Bảng tên chủ không dính chân kiến cũng không tạo thêm kẽ hở, nên kiến vào gần như vẫn thế.',
        'A name sign neither traps ants nor opens a gap, so ant entry stays about the same.')),
    aCase('g6', 'dustCover', q('bụi phủ lớp nhựa', 'dust on resin'), 2,
      q('Giả sử tổ mẫu có ống cửa hẹp, nhựa ướt và lính gác. Bụi đất phủ kín lớp nhựa quanh miệng ống nên hết dính. Kiến vào tổ ra sao?',
        'Suppose the sample hive has a narrow sticky tube and guards. Dust coats the resin around the rim so it stops sticking. How do ants fare?'),
      q('Khi lớp nhựa bị bụi phủ hết dính, kiến bò qua miệng ống mà không bị kẹt chân nên dễ vào hơn.',
        'Once dust kills the stickiness, ants walk over the rim without getting stuck, so entry is easier.'))
  ];

  /* ---------- Game 2: What does this clue say? Sequence: [1, 2, 2, 0, 0, 1] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['playBee', q('đùa nhau ngoài cửa', 'playing outside')],
      ['guardFight', q('chặn ong đàn khác', 'block intruder')],
      ['windDrop', q('gió làm rơi xuống', 'blown by wind')]
    ], 1,
      q('Hai con ong dú ôm chặt lấy nhau rồi cùng rơi khỏi miệng ống cửa xuống đất. Dấu này nói gì?',
        'Two stingless bees grapple tightly and tumble together off the entrance tube. What does this clue say?'),
      q('Lính gác ngửi mùi nhận ra ong lạ từ đàn khác định vào trộm mật nên lao ra ôm ghì ngăn lại (Ý B).',
        'A guard smells an intruder from another colony trying to rob honey and grapples it away (Choice B).')),
    cCase('u2', [
      ['eatResin', q('ăn nhựa cây no', 'ate tree resin')],
      ['mudStick', q('dính bùn dưới đất', 'mud from ground')],
      ['pollenLegs', q('vừa ghé hoa về', 'back from flowers')]
    ], 2,
      q('Một con ong thợ bay về tổ, hai chân sau mang hai cục phấn vàng nhạt và thân lấm bụi vàng. Dấu này nói gì?',
        'A worker flies home with pale yellow lumps on both hind legs and yellow dust on its body. What does this clue say?'),
      q('Ong vừa ghé hoa gom phấn về làm thức ăn cho đàn, tiện thể mang phấn dính trên thân qua hoa khác (Ý C).',
        'The bee just visited flowers to pack pollen as food, dusting its body to pollinate other blooms (Choice C).')),
    cCase('u3', [
      ['beeBite', q('ong tha xác ra', 'bees piled ants')],
      ['antSleep', q('kiến nghỉ ở cửa', 'ants resting')],
      ['stuckAnt', q('nhựa giữ chân kiến', 'resin trapped ants')]
    ], 2,
      q('Nhìn sát mép ống cửa thấy vài xác kiến nhỏ nằm dính chặt ngay trên lớp nhựa nâu vàng. Dấu này nói gì?',
        'Up close on the tube rim, a few tiny dead ants sit stuck fast on the brown-yellow resin. What does this clue say?'),
      q('Lớp nhựa ướt quanh miệng ống dính chặt chân những con kiến cố bò qua để bảo vệ kho mật (Ý C).',
        'Wet resin around the tube rim glues down ants that try to crawl in, guarding the honey store (Choice C).')),
    cCase('u4', [
      ['nightSeal', q('đêm qua đóng cửa', 'sealed overnight')],
      ['hiveEmpty', q('đàn bỏ tổ đi rồi', 'colony left hive')],
      ['spiderWeb', q('nhện giăng tơ kín', 'spider spun web')]
    ], 0,
      q('Sáng sớm tinh mơ, miệng ống cửa còn một lớp màng keo mỏng bịt kín, mặt trời lên ong mới cắn mở. Dấu này nói gì?',
        'At dawn a thin resin screen still seals the tube mouth until bees open it after sunrise. What does this clue say?'),
      q('Nhiều đàn ong dú dùng màng keo mỏng bịt cửa tổ vào ban đêm để ngăn kiến và kẻ lạ lẻn vào (Ý A).',
        'Many stingless bee colonies seal the entrance with a thin resin screen at night against ants and raiders (Choice A).')),
    cCase('u5', [
      ['melonFruit', q('ong mang phấn tới', 'bees pollinated')],
      ['hiveShade', q('thùng che nắng tốt', 'box shaded vines')],
      ['waxFert', q('sáp rơi bón cây', 'wax fed plants')]
    ], 0,
      q('Vườn dưa đặt gần thùng ong dú có nhiều hoa đậu quả đều hơn hẳn vườn dưa ở xa. Dấu này nói gì?',
        'A melon patch near stingless bee hives sets fuller, more even fruit than a distant patch. What does this clue say?'),
      q('Ong dú bay gần nên ghé hoa vườn sát bên rất nhiều, giúp thụ phấn khiến cây đậu quả đều hơn (Ý A).',
        'Because stingless bees forage close to home, they visit nearby blooms often and boost pollination (Choice A).')),
    cCase('u6', [
      ['potMelt', q('hũ mật bị tan chảy', 'pots melted away')],
      ['rainyPots', q('ăn kho dự trữ', 'ate honey stores')],
      ['antWash', q('nước mưa rửa mật', 'rain washed honey')]
    ], 1,
      q('Sau đợt mưa dầm kéo dài ít nắng ít hoa, mở nắp thùng thấy số hũ mật đầy bên trong vơi dần. Dấu này nói gì?',
        'After prolonged heavy rain with few blooms, the full honey pots inside the hive gradually empty. What does this clue say?'),
      q('Trời mưa ít hoa khiến ong khó đi kiếm ăn nên cả đàn dùng dần kho mật dự trữ trong các hũ (Ý B).',
        'When rain keeps bees from foraging, the colony feeds on its stored honey pots (Choice B).'))
  ];

  var GAMES = [
    {
      id: 'ants', task: 'b8dg-t1',
      name: q('Kiến vào tổ dễ hơn hay khó hơn?', 'Easier or harder for ants?'),
      rule: q('Mỗi câu giả sử đổi một chi tiết so với tổ mẫu (ống cửa hẹp, có nhựa ướt, vài lính gác). Con đoán kiến vào tổ ra sao.',
        'Each case changes one feature from a supposed sample hive (narrow tube, wet resin, guards). Guess how ants fare.'),
      cases: ANT_CASES
    },
    {
      id: 'clue', task: 'b8dg-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thực tế quanh tổ ong dú rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each real-world clue around stingless bee hives, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawAntEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the change, NEVER the outcome */
    var s = rect(18, 18, 164, 144, SKY, LINE, 2, 10) +
      rect(20, 134, 160, 26, '#dcfce7', null, 0, 6);
    if (kind === 'crackBottom') {
      s += hiveBox(42, 54, 82, 76, { resin: true, crack: true, guards: true });
    } else if (kind === 'freshResin') {
      s += hiveBox(42, 54, 82, 76, { resin: true, guards: true }) +
        stinglessBee(156, 48, 0.72, { flip: true, resin: true }) +
        dot(148, 86, 4.5, RESIN, WOOD_DARK) + dot(146, 98, 4.5, RESIN, WOOD_DARK);
    } else if (kind === 'narrowTube') {
      s += hiveBox(42, 54, 82, 76, { resin: true, narrow: true, guards: true });
    } else if (kind === 'paintFlower') {
      s += hiveBox(42, 62, 82, 68, { resin: true, flowerLid: true, guards: true });
    } else if (kind === 'nameBoard') {
      s += hiveBox(42, 54, 82, 76, { resin: true, nameBoard: true, guards: true });
    } else if (kind === 'dustCover') {
      s += hiveBox(42, 54, 82, 76, { dust: true, guards: true });
    }
    return s;
  }

  function drawAntResult(ans) {
    /* Right panel x=224..382, y=18..162: draws ant path after guess */
    var bg = ans === 0 ? '#f0fdf4' : ans === 2 ? '#fef2f2' : '#ffffff';
    var bd = ans === 0 ? GREEN : ans === 2 ? RED : LINE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      hiveBox(236, 56, 62, 66, { resin: ans !== 2, narrow: ans === 0, crack: ans === 2 });
    if (ans === 0) {
      /* Ant turns back from sticky narrow rim */
      s += antIcon(342, 92, 0.95, true) +
        path('M352,114 Q332,114 332,102 Q332,90 356,74', GREEN, 2.6, ' stroke-dasharray="4 3"') +
        checkMark(358, 46);
    } else if (ans === 1) {
      /* Same balance */
      s += antIcon(344, 104, 0.9, true) +
        path('M334,54 H368 M334,68 H368', BLUE, 4.5, ' stroke-linecap="round"');
    } else {
      /* Ants march right into hive */
      s += antIcon(344, 106, 0.92, true) + antIcon(320, 126, 0.85, true) +
        KL.svg.arrow(356, 134, 280, 134, RED, 3.6) +
        crossMark(358, 46, 8);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'playBee') {
      s += stinglessBee(cx - 8, cy - 4, 0.55) + stinglessBee(cx + 8, cy + 6, 0.55, { flip: true });
    } else if (kind === 'guardFight') {
      s += stinglessBee(cx - 5, cy, 0.58) + stinglessBee(cx + 5, cy + 2, 0.58, { flip: true }) +
        KL.svg.arrow(cx, cy + 9, cx, cy + 19, RED, 2.4);
    } else if (kind === 'windDrop') {
      s += path('M' + (cx - 16) + ',' + (cy - 6) + ' H' + (cx + 12) + ' M' + (cx - 12) + ',' + (cy + 4) + ' H' + (cx + 16), SURF, 2.2);
    } else if (kind === 'eatResin') {
      s += dot(cx - 6, cy + 2, 6, RESIN, WOOD_DARK) + stinglessBee(cx + 8, cy + 2, 0.55, { flip: true });
    } else if (kind === 'mudStick') {
      s += rect(cx - 18, cy + 6, 36, 10, '#78716c', null, 0, 2) + stinglessBee(cx, cy - 4, 0.55);
    } else if (kind === 'pollenLegs') {
      s += flowerIcon(cx - 10, cy + 6, 0.65) + stinglessBee(cx + 8, cy - 4, 0.62, { flip: true, pollen: true });
    } else if (kind === 'beeBite') {
      s += stinglessBee(cx - 6, cy - 4, 0.55) + antIcon(cx + 8, cy + 8, 0.6, true);
    } else if (kind === 'antSleep') {
      s += antIcon(cx, cy + 4, 0.72, false) + dot(cx + 10, cy - 8, 4, '#94a3b8');
    } else if (kind === 'stuckAnt') {
      s += oval(cx, cy + 2, 13, 8, RESIN, WOOD_DARK) + antIcon(cx, cy + 2, 0.68, false);
    } else if (kind === 'nightSeal') {
      s += rect(cx - 16, cy - 10, 22, 20, TUBE, WOOD_DARK, 1.4, 3) +
        oval(cx + 6, cy, 4, 9, AMBER, WOOD_DARK) + dot(cx + 15, cy - 11, 4, HONEY);
    } else if (kind === 'hiveEmpty') {
      s += rect(cx - 14, cy - 10, 28, 20, WOOD, WOOD_DARK, 1.4, 3) + crossMark(cx, cy, 5);
    } else if (kind === 'spiderWeb') {
      s += path('M' + (cx - 14) + ',' + (cy - 14) + ' L' + (cx + 14) + ',' + (cy + 14) + ' M' + (cx + 14) + ',' + (cy - 14) + ' L' + (cx - 14) + ',' + (cy + 14), SLATE, 1.6);
    } else if (kind === 'melonFruit') {
      s += dot(cx - 6, cy + 6, 7.5, LEAF, GREEN) + dot(cx + 8, cy + 8, 6.5, LEAF, GREEN) +
        stinglessBee(cx + 4, cy - 10, 0.52, { flip: true, pollen: true });
    } else if (kind === 'hiveShade') {
      s += rect(cx - 14, cy - 10, 28, 18, WOOD, WOOD_DARK, 1.4, 2) + rect(cx - 14, cy + 8, 28, 6, SLATE);
    } else if (kind === 'waxFert') {
      s += dot(cx - 6, cy - 6, 3.5, RESIN) + dot(cx + 4, cy, 3.5, RESIN) + rect(cx - 16, cy + 8, 32, 8, WOOD_DARK);
    } else if (kind === 'potMelt') {
      s += oval(cx, cy + 8, 14, 5, HONEY, AMBER) + dot(cx, cy - 4, 4, HONEY);
    } else if (kind === 'rainyPots') {
      s += path('M' + (cx - 12) + ',' + (cy - 16) + ' L' + (cx - 15) + ',' + (cy - 8) + ' M' + (cx + 8) + ',' + (cy - 16) + ' L' + (cx + 5) + ',' + (cy - 8), SURF, 1.8) +
        honeyPots(cx - 2, cy + 6, 0.55, { low: true });
    } else if (kind === 'antWash') {
      s += path('M' + (cx - 16) + ',' + (cy + 8) + ' Q' + cx + ',' + (cy + 2) + ' ' + (cx + 16) + ',' + (cy + 8), SURF, 3);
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
    if (c.game === 'ants') {
      s += drawAntEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawAntResult(c.answer);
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
    KL.ui.addStyle('b8-stingless-bee-w', '.b8dg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8dg .wk-seg{flex-wrap:wrap}.b8dg .wk-seg button{min-height:46px;min-width:48px}.b8dg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8dg'), redraw = [];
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
    marks: marks, ANT_CASES: ANT_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, poly: poly,
      stinglessBee: stinglessBee, honeyBee: honeyBee, antIcon: antIcon,
      hiveBox: hiveBox, honeyPots: honeyPots, flowerIcon: flowerIcon,
      treeTrunkResin: treeTrunkResin, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-stingless-bee/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
