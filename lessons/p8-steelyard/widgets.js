/* Widget for p8-steelyard: (1) where the sliding weight sits when level vs a standard balanced load,
 * (2) what a clue on the steelyard shows (A, B or C).
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [0, 2, 2, 1, 1, 0]. Game 2 answer sequence: [2, 0, 0, 1, 1, 2]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (N·m|cm|m|N|kg|lít)(?![a-zà-ỹ·])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (N·m|cm|m|N|kg|L)(?![a-z·])/g, '$1\u00a0$2');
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

  /* ---------- pure SVG string drawing helpers ---------- */
  var INK = '#0f172a', LINE = '#334155', WOOD = '#b45309', WOOD_LIGHT = '#d97706',
    METAL = '#475569', METAL_LIGHT = '#94a3b8', RED = '#dc2626', BLUE = '#1d4ed8',
    GREEN = '#15803d', ORANGE = '#ea580c', GREY = '#cbd5e1', SKIN = '#fdba74',
    SACK = '#d6b37a', SACK_DARK = '#92400e', BASKET = '#ca8a04', PINK = '#f9a8d4',
    BRANCH = '#78350f', LEAF = '#16a34a';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function poly(points, fill, stroke, sw, extra) {
    return '<polygon points="' + points + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '" stroke-linejoin="round"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, extra) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + (extra || '') + '/>';
  }

  /** Hanging sliding counterweight attached at beam point (cx, topY). */
  function weight(cx, topY, opts) {
    opts = opts || {};
    var rope = opts.rope != null ? opts.rope : 28;
    var sz = opts.size != null ? opts.size : 18;
    var fill = opts.fill || METAL;
    var wy = topY + rope;
    var topW = sz * 0.66, botW = sz, h = sz * 1.1;
    var pts = r1(cx - topW / 2) + ',' + r1(wy) + ' ' +
      r1(cx + topW / 2) + ',' + r1(wy) + ' ' +
      r1(cx + botW / 2) + ',' + r1(wy + h) + ' ' +
      r1(cx - botW / 2) + ',' + r1(wy + h);
    var s = path('M' + r1(cx) + ',' + r1(topY) + ' V' + r1(wy - 3), LINE, 2.2) +
      dot(cx, wy - 2, 3, '#f8fafc', INK) +
      poly(pts, fill, INK, 2, ' class="wt" data-x="' + r1(cx) + '" data-size="' + r1(sz) + '"');
    return s;
  }

  /** Hanging load (sack, potato basket, orange basket, or pig carrier) below hook tip (cx, topY). */
  function loadItem(cx, topY, opts) {
    opts = opts || {};
    var kind = opts.kind || 'sack';
    var w = opts.w || 34;
    var h = opts.h || 34;
    var rope = opts.rope != null ? opts.rope : 14;
    var by = topY + rope;
    var s = path('M' + r1(cx) + ',' + r1(topY) + ' L' + r1(cx - w * 0.34) + ',' + r1(by) +
      ' M' + r1(cx) + ',' + r1(topY) + ' L' + r1(cx + w * 0.34) + ',' + r1(by), LINE, 2);

    if (kind === 'basket') {
      var fill = opts.fill || BASKET;
      var itemCol = opts.itemCol || '#a16207';
      var pts = r1(cx - w / 2) + ',' + r1(by) + ' ' + r1(cx + w / 2) + ',' + r1(by) + ' ' +
        r1(cx + w * 0.38) + ',' + r1(by + h) + ' ' + r1(cx - w * 0.38) + ',' + r1(by + h);
      var count = opts.count != null ? opts.count : 3;
      if (count >= 1) s += dot(cx - w * 0.2, by - 2, 5.5, itemCol, SACK_DARK);
      if (count >= 2) s += dot(cx + w * 0.2, by - 2, 5.5, itemCol, SACK_DARK);
      if (count >= 3) s += dot(cx, by - 5, 5.5, itemCol, SACK_DARK);
      if (count >= 4) s += dot(cx - w * 0.14, by - 10, 5.5, itemCol, SACK_DARK) + dot(cx + w * 0.14, by - 10, 5.5, itemCol, SACK_DARK);
      s += poly(pts, fill, INK, 2, ' class="load" data-w="' + r1(w) + '"');
      s += path('M' + r1(cx - w * 0.44) + ',' + r1(by + h * 0.5) + ' H' + r1(cx + w * 0.44), SACK_DARK, 1.5);
      return s;
    }

    if (kind === 'pig') {
      /* Live pig carried in a woven bamboo basket (no slaughter depiction) */
      s += rect(cx - w / 2, by, w, h, '#fde68a', SACK_DARK, 2, 10, ' class="load" data-w="' + r1(w) + '"');
      s += '<ellipse cx="' + r1(cx) + '" cy="' + r1(by + h * 0.52) + '" rx="' + r1(w * 0.34) + '" ry="' + r1(h * 0.3) + '" fill="' + PINK + '" stroke="' + INK + '" stroke-width="1.6"/>';
      s += dot(cx - w * 0.28, by + h * 0.48, 4.5, '#f472b6', INK);
      s += path('M' + r1(cx - w * 0.38) + ',' + r1(by + 3) + ' V' + r1(by + h - 3) +
        ' M' + r1(cx - w * 0.12) + ',' + r1(by + 3) + ' V' + r1(by + h - 3) +
        ' M' + r1(cx + w * 0.14) + ',' + r1(by + 3) + ' V' + r1(by + h - 3) +
        ' M' + r1(cx + w * 0.36) + ',' + r1(by + 3) + ' V' + r1(by + h - 3), SACK_DARK, 1.4);
      return s;
    }

    if (kind === 'bottle') {
      var bw = 18, bh = 32;
      s += rect(cx - 4, by - 5, 8, 6, '#0284c7', INK, 1.6, 2) +
        rect(cx - bw / 2, by, bw, bh, '#bae6fd', BLUE, 2, 4, ' class="load" data-w="' + bw + '"') +
        rect(cx - bw / 2 + 2, by + 11, bw - 4, 10, '#ffffff', BLUE, 1.2, 2);
      return s;
    }

    /* Default: tied grain/produce sack */
    var sFill = opts.fill || SACK;
    s += rect(cx - w / 2, by, w, h, sFill, SACK_DARK, 2, 9, ' class="load" data-w="' + r1(w) + '"') +
      path('M' + r1(cx - w * 0.36) + ',' + r1(by + 6) + ' H' + r1(cx + w * 0.36), SACK_DARK, 2.2);
    return s;
  }

  /** Small standing person at (cx, footY). */
  function person(cx, footY, opts) {
    opts = opts || {};
    var shirt = opts.shirt || BLUE;
    var hipY = footY - 22, shY = footY - 40, headY = footY - 50;
    var s = path('M' + r1(cx - 4) + ',' + r1(hipY) + ' L' + r1(cx - 6) + ',' + r1(footY) +
      ' M' + r1(cx + 4) + ',' + r1(hipY) + ' L' + r1(cx + 6) + ',' + r1(footY), LINE, 3.8, ' stroke-linecap="round"') +
      rect(cx - 8, shY, 16, 20, shirt, INK, 1.8, 4) +
      dot(cx, headY, 7, SKIN, INK);
    if (opts.armTo) {
      s += path('M' + r1(cx + (opts.armTo[0] < cx ? -4 : 4)) + ',' + r1(shY + 6) + ' L' + r1(opts.armTo[0]) + ',' + r1(opts.armTo[1]),
        LINE, 3.2, ' stroke-linecap="round"');
    }
    return s;
  }

  /** Complete steelyard pivoting on lifting loop at (ox, oy).
   *  Hook is LEFT of ox (shortLen), marked beam extends RIGHT of ox (longLen).
   *  tiltDeg: 0 = level, > 0 = hook dips DOWN & tail tips UP, < 0 = hook tips UP & tail dips DOWN. */
  function steelyard(ox, oy, opts) {
    opts = opts || {};
    var shortLen = opts.shortLen != null ? opts.shortLen : 44;
    var longLen = opts.longLen != null ? opts.longLen : 178;
    var rad = (opts.tiltDeg || 0) * Math.PI / 180;
    var ca = Math.cos(rad), sa = Math.sin(rad);
    var hx = ox - shortLen * ca, hy = oy + shortLen * sa;
    var tx = ox + longLen * ca, ty = oy - longLen * sa;
    var s = '';

    /* Lifting loop (and optional branch or second loop) */
    var loopH = opts.loopH != null ? opts.loopH : 26;
    if (opts.branch) {
      s += path('M' + r1(ox - 54) + ',' + r1(oy - loopH - 8) + ' Q' + r1(ox) + ',' + r1(oy - loopH - 2) + ' ' + r1(ox + 58) + ',' + r1(oy - loopH - 12),
        BRANCH, 6, ' stroke-linecap="round"');
      s += dot(ox + 44, oy - loopH - 16, 6, LEAF, '#14532d') + dot(ox + 56, oy - loopH - 8, 5, LEAF, '#14532d');
    } else if (!opts.noTopRing) {
      s += dot(ox, oy - loopH, 7, '#f8fafc', INK);
    }
    s += path('M' + r1(ox) + ',' + r1(oy - loopH + 6) + ' V' + r1(oy), INK, 2.6, ' class="loop" data-x="' + r1(ox) + '"');

    /* Optional second lifting loop closer to hook */
    if (opts.secondLoop) {
      var sd = opts.secondLoop;
      var sx = ox - sd * ca, sy = oy + sd * sa;
      s += path('M' + r1(sx) + ',' + r1(sy) + ' V' + r1(sy - 18), ORANGE, 2.4) +
        dot(sx, sy - 22, 5, '#fef3c7', ORANGE);
    }

    /* Main graduated beam (slightly thicker at short end) */
    s += path('M' + r1(hx - 6 * ca) + ',' + r1(hy + 6 * sa) + ' L' + r1(tx) + ',' + r1(ty),
      '#78350f', 7.5, ' stroke-linecap="round" class="beam" data-tilt="' + r1(opts.tiltDeg || 0) + '"');
    s += path('M' + r1(hx - 6 * ca) + ',' + r1(hy + 6 * sa) + ' L' + r1(tx) + ',' + r1(ty),
      WOOD_LIGHT, 4, ' stroke-linecap="round"');

    /* Evenly spaced graduation ticks along the long arm */
    var nMarks = opts.nMarks != null ? opts.nMarks : 7;
    var markCol = opts.markColor || '#fef9c3';
    for (var i = 1; i <= nMarks; i++) {
      var d = (longLen - 10) * i / nMarks;
      var mx = ox + d * ca, my = oy - d * sa;
      var nx = -sa * 4.2, ny = -ca * 4.2;
      s += path('M' + r1(mx - nx) + ',' + r1(my - ny) + ' L' + r1(mx + nx) + ',' + r1(my + ny), markCol, 2);
      if (opts.twoRows) {
        var nx2 = -sa * 7.5, ny2 = -ca * 7.5;
        s += dot(mx + nx2, my + ny2, 1.8, RED, null);
      }
    }

    /* Hook at short end */
    s += path('M' + r1(hx) + ',' + r1(hy + 2) + ' V' + r1(hy + 12) +
      ' A5,5 0 1,1 ' + r1(hx - 5) + ',' + r1(hy + 17), INK, 2.4, ' stroke-linecap="round" class="hook" data-x="' + r1(hx) + '"');

    /* Hanging load on hook */
    if (!opts.empty) {
      s += loadItem(hx, hy + 16, opts.load || { kind: 'basket', w: 34, h: 28 });
    }

    /* Sliding weight on long arm */
    if (!opts.noWeight) {
      var wd = opts.wtDist != null ? opts.wtDist : longLen * 0.56;
      var wx = ox + wd * ca, wy = oy - wd * sa;
      s += weight(wx, wy, { rope: opts.wtRope != null ? opts.wtRope : 24, size: opts.wtSize || 16, fill: opts.wtFill });
    }

    /* Swing arrows for unsteady beam */
    if (opts.swing) {
      s += path('M' + r1(tx + 8) + ',' + r1(ty - 14) + ' Q' + r1(tx + 16) + ',' + r1(ty) + ' ' + r1(tx + 8) + ',' + r1(ty + 14), RED, 2.4) +
        path('M' + r1(tx + 4) + ',' + r1(ty - 10) + ' L' + r1(tx + 8) + ',' + r1(ty - 14) + ' L' + r1(tx + 13) + ',' + r1(ty - 9), RED, 2.2) +
        path('M' + r1(tx + 4) + ',' + r1(ty + 10) + ' L' + r1(tx + 8) + ',' + r1(ty + 14) + ' L' + r1(tx + 13) + ',' + r1(ty + 9), RED, 2.2);
    }

    /* Pivot ring dot */
    s += dot(ox, oy, 4, '#f8fafc', INK);
    return s;
  }

  /* ---------- Game 1: Farther out or closer in? Answer sequence: [0, 2, 2, 1, 1, 0] ---------- */
  var POS_OPTS = [
    q('Xa dây xách hơn', 'Farther from the loop'),
    q('Vẫn ở chỗ cũ', 'Same spot'),
    q('Gần dây xách hơn', 'Closer to the loop')
  ];
  var SHIFT = [
    {
      id: 's1', game: 'shift', kind: 'addPotato', answer: 0, opts: POS_OPTS,
      tag: q('bỏ thêm khoai vào rổ', 'more potatoes added'),
      ask: q('Giả sử bỏ thêm khoai vào rổ của lần cân chuẩn. Khi cán nằm ngang lại, vị trí quả cân đổi thế nào?',
        'Suppose you add more potatoes to the standard basket. When level again, how does the weight’s spot change?'),
      why: q('Rổ khoai nặng thêm nên moment phía móc tăng; chỗ cân bằng mới của quả cân dịch ra ngoài xa hơn.',
        'Extra potatoes raise the hook-side moment, so the weight’s new balance spot sits farther out.')
    },
    {
      id: 's2', game: 'shift', kind: 'lessPotato', answer: 2, opts: POS_OPTS,
      tag: q('lấy bớt khoai khỏi rổ', 'some potatoes removed'),
      ask: q('Giả sử lấy bớt một ít khoai ra khỏi rổ của lần cân chuẩn. Khi cán nằm ngang lại, vị trí quả cân đổi thế nào?',
        'Suppose you take some potatoes out of the standard basket. When level again, how does the weight’s spot change?'),
      why: q('Rổ khoai nhẹ đi nên moment phía móc giảm; quả cân cần cánh tay đòn ngắn hơn nên ở gần dây xách hơn.',
        'A lighter basket lowers the hook-side moment, so the weight needs a shorter arm closer to the loop.')
    },
    {
      id: 's3', game: 'shift', kind: 'heavierWeight', answer: 2, opts: POS_OPTS,
      tag: q('thay quả cân nặng hơn', 'heavier sliding weight'),
      ask: q('Giả sử rổ khoai giữ nguyên, chỉ thay quả cân trượt bằng quả nặng hơn. Khi cán nằm ngang, quả cân mới đứng ở đâu?',
        'Suppose the basket stays the same, and only the sliding weight is swapped for a heavier one. Where does it balance?'),
      why: q('Quả cân nặng hơn nên chỉ cần cánh tay đòn ngắn hơn đã tạo đủ moment bằng phía rổ khoai.',
        'A heavier weight needs a shorter lever arm to produce the same moment as the basket.')
    },
    {
      id: 's4', game: 'shift', kind: 'repaintMarks', answer: 1, opts: POS_OPTS,
      tag: q('tô lại vạch màu mới', 'marks painted new colour'),
      ask: q('Giả sử người ta tô lại các vạch trên cán bằng sơn màu khác, mọi thứ giữ nguyên. Vị trí quả cân khi ngang đổi thế nào?',
        'Suppose the beam marks are painted a fresh colour while everything else stays unchanged. How does the level spot change?'),
      why: q('Màu sơn trên vạch không đổi khối lượng hay cánh tay đòn, nên chỗ cân bằng của quả cân vẫn ở chỗ cũ.',
        'Paint colour changes neither mass nor lever arms, so the weight balances at the exact same spot.')
    },
    {
      id: 's5', game: 'shift', kind: 'hangBranch', answer: 1, opts: POS_OPTS,
      tag: q('treo dây xách lên cành', 'loop hung on a branch'),
      ask: q('Giả sử thay vì xách bằng tay, con móc đúng sợi dây xách đó lên một cành cây chắc. Vị trí quả cân khi ngang đổi thế nào?',
        'Suppose instead of holding by hand, you hang the very same lifting loop on a sturdy branch. How does the level spot change?'),
      why: q('Cành cây hay bàn tay đều giữ yên đúng điểm tựa ấy, nên hai moment hai bên và chỗ quả cân không đổi.',
        'A branch and a hand hold the very same pivot, so both moments and the weight’s balance spot stay unchanged.')
    },
    {
      id: 's6', game: 'shift', kind: 'hookFarther', answer: 0, opts: POS_OPTS,
      tag: q('dời móc ra xa dây xách', 'hook moved farther out'),
      ask: q('Giả sử rổ khoai và quả cân giữ nguyên, chỉ dời móc treo hàng ra xa dây xách hơn trước. Vị trí quả cân khi ngang đổi thế nào?',
        'Suppose basket and weight stay the same, and only the load hook is moved farther from the loop. How does the level spot change?'),
      why: q('Móc xa dây xách hơn làm cánh tay đòn phía hàng dài ra, moment phía hàng tăng nên quả cân phải ở xa hơn.',
        'Moving the hook farther lengthens the load’s arm and raises its moment, so the weight must sit farther out.')
    }
  ];

  /* ---------- Game 2: What does this clue tell? Answer sequence: [2, 0, 0, 1, 1, 2] ---------- */
  var CLUE = [
    {
      id: 'd1', game: 'clue', kind: 'tailDown', answer: 2,
      tag: q('cuối cán chúc xuống', 'beam tail dips down'),
      resTag: q('C. quả cân ở quá xa', 'C. weight too far out'),
      ask: q('Nhấc dây xách lên thấy phía móc ngỏng cao, còn cuối cán chúc hẳn xuống. Dấu này nói gì?',
        'When lifted by the loop, the hook tips up while the beam tail dips down. What does this tell?'),
      opts: [
        q('A. Hai bên dây xách đang có moment bằng nhau, đọc số được ngay', 'A. Both sides have equal moments, ready to read at once'),
        q('B. Bao hàng quá nặng nên đẩy hẳn phía móc hàng lên trên cao', 'B. The load is so heavy that it lifts the hook end upward'),
        q('C. Quả cân đang ở quá xa dây xách nên moment phía nó thắng thế', 'C. The weight sits too far from the loop so its moment wins')
      ],
      why: q('Cuối cán chúc xuống cho thấy moment phía quả cân đang lớn hơn moment phía hàng vì quả cân đứng quá xa.',
        'The dipping tail shows the weight’s moment beats the load’s because the weight sits too far out.')
    },
    {
      id: 'd2', game: 'clue', kind: 'twoRows', answer: 0,
      tag: q('cán có hai hàng vạch', 'two rows of marks'),
      resTag: q('A. mỗi dây một hàng', 'A. one row per loop'),
      ask: q('Quan sát dọc cán một cây cân đòn cũ thấy khắc hai hàng vạch khác nhau. Dấu này cho biết gì?',
        'Along an old steelyard beam you see two distinct rows of marks. What does this tell?'),
      opts: [
        q('A. Cây cân có hai dây xách, mỗi dây ứng với một hàng vạch riêng', 'A. The steelyard has two loops, each with its own row of marks'),
        q('B. Một hàng để đọc lúc trời nắng, hàng kia đọc lúc trời mưa', 'B. One row is for sunny weather and the other for rain'),
        q('C. Một hàng đo khối lượng hàng, hàng kia đo chiều dài bao hàng', 'C. One row measures mass and the other measures sack length')
      ],
      why: q('Nhiều cân đòn có hai dây xách cho hai tầm cân khác nhau, mỗi dây ứng với đúng một hàng vạch riêng.',
        'Many steelyards have two loops for two weighing ranges, each paired with its own row of marks.')
    },
    {
      id: 'd3', game: 'clue', kind: 'levelStill', answer: 0,
      tag: q('cán ngang và đứng yên', 'beam level and still'),
      resTag: q('A. hai moment bằng nhau', 'A. moments are equal'),
      ask: q('Cán cân nằm ngang hẳn và đứng yên quanh dây xách. Dấu hiệu này cho biết điều gì?',
        'The steelyard beam sits completely level and still on the loop. What does this show?'),
      opts: [
        q('A. Moment phía hàng và moment phía quả cân đang bằng nhau', 'A. The load’s moment and the weight’s moment are equal'),
        q('B. Khối lượng quả cân lúc này đúng bằng khối lượng bao hàng', 'B. The weight’s mass now equals the sack’s mass'),
        q('C. Dây xách không còn phải chịu sức nặng của bao hàng nữa', 'C. The loop no longer bears the sack’s downward pull')
      ],
      why: q('Khi cán nằm ngang và đứng yên, hai tác dụng làm quay ngược chiều quanh dây xách đã cân bằng nhau.',
        'When the beam rests level and still, the two opposite turning moments around the loop match.')
    },
    {
      id: 'd4', game: 'clue', kind: 'zeroTilt', answer: 1,
      tag: q('vạch 0 mà cán nghiêng', 'tilted at zero mark'),
      resTag: q('B. cân lệch, cần chỉnh', 'B. off balance, adjust'),
      ask: q('Chưa treo hàng vào móc, đặt quả cân ngay vạch 0 rồi nhấc dây xách mà cán vẫn nghiêng. Dấu này nói gì?',
        'With no load on the hook and the weight at 0, lifting the loop still leaves the beam tilted. What does this tell?'),
      opts: [
        q('A. Cân đòn nào cũng nghiêng khi không có hàng, cứ dùng bình thường', 'A. Every steelyard tilts when empty, so weigh as usual'),
        q('B. Cân đang lệch thăng bằng ban đầu, cần chỉnh lại trước khi dùng', 'B. The scale is off zero balance and needs adjusting before use'),
        q('C. Phải treo quả cân sang hẳn bên móc thì cán mới nằm ngang được', 'C. You must hang the weight on the hook side to level the beam')
      ],
      why: q('Khi chưa treo hàng và quả cân ở vạch 0, cân chuẩn phải nằm ngang; nếu nghiêng là cân bị lệch.',
        'With no load and the weight at 0, a true steelyard sits level; tilting means it is off balance.')
    },
    {
      id: 'd5', game: 'clue', kind: 'overload', answer: 1,
      tag: q('hết cán, móc vẫn chúc', 'at tip, hook dips'),
      resTag: q('B. hàng quá mức cân', 'B. load exceeds limit'),
      ask: q('Quả cân đã ra tận mút cuối cán mà phía móc treo hàng vẫn chúc hẳn xuống. Dấu này nói gì?',
        'The weight is already at the very tip of the beam, yet the hook end still dips down. What does this tell?'),
      opts: [
        q('A. Hàng nhẹ quá nên quả cân không kéo được phía móc đi lên', 'A. The load is too light for the weight to lift the hook'),
        q('B. Hàng nặng quá mức tối đa của cây cân, không cân nổi bằng cây này', 'B. The load exceeds this steelyard’s maximum range'),
        q('C. Phải đưa quả cân trượt ngược lại sát dây xách để kéo móc lên', 'C. Slide the weight right back beside the loop to lift the hook')
      ],
      why: q('Ở tận cuối cán là moment lớn nhất quả cân tạo được; phía móc vẫn thắng nghĩa là hàng quá sức cân.',
        'At the tip the weight makes its maximum moment; if the hook still wins, the load exceeds the limit.')
    },
    {
      id: 'd6', game: 'clue', kind: 'swinging', answer: 2,
      tag: q('cán còn đang đung đưa', 'beam still swinging'),
      resTag: q('C. đợi cán yên rồi đọc', 'C. wait until still'),
      ask: q('Cán cân còn đang đung đưa lên xuống mà hai người vội nhìn vạch nên đọc hai số khác nhau. Dấu này nhắc gì?',
        'While the beam is still swinging up and down, two people read two different numbers. What does this remind us?'),
      opts: [
        q('A. Hàng vạch bị sai nên mỗi người nhìn một góc ra một số khác', 'A. The marks are faulty so each viewing angle gives a new number'),
        q('B. Lấy trung bình hai số đang đung đưa luôn chuẩn hơn đứng đợi', 'B. Averaging two swinging readings is always better than waiting'),
        q('C. Phải đợi cán nằm ngang hẳn và đứng yên rồi mới đọc vạch', 'C. Wait until the beam sits level and stops swinging to read')
      ],
      why: q('Lúc cán còn đung đưa, vị trí quả cân chưa thật sự cân bằng; phải đợi cán ngang và đứng yên mới đọc.',
        'While swinging, the beam has not settled in balance; wait until it is level and still before reading.')
    }
  ];

  var GAMES = [
    {
      id: 'shift', task: 'p8st-t1',
      name: q('Quả cân phải ra xa hơn hay lại gần?', 'Weight farther out or closer in?'),
      rule: q('So với lần cân chuẩn (một rổ khoai đang nằm ngang). Mỗi ca giả sử đổi đúng một thứ. Con đoán chỗ quả cân khi cán ngang ở xa dây xách hơn, vẫn ở chỗ cũ hay gần hơn.',
        'Compare with a standard balanced basket of potatoes. Each made-up case changes one thing. Guess if the level weight spot moves farther out, stays the same, or moves closer in.'),
      cases: SHIFT
    },
    {
      id: 'clue', task: 'p8st-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Nhìn dấu hiệu trên hình cây cân đòn, con chọn ý A, B hay C đúng nhất.',
        'Look at the clue on the steelyard picture and pick the best choice A, B or C.'),
      cases: CLUE
    }
  ];

  var NEED = 4;

  function posIndicator(ans) {
    /* Reference tick in the middle (x = 346).
     * 0 (farther) -> right (370, RED), 1 (same) -> middle (346, BLUE), 2 (closer) -> left (322, GREEN). */
    var col = ans === 0 ? RED : ans === 1 ? BLUE : GREEN;
    var px = ans === 0 ? 370 : ans === 1 ? 346 : 322;
    var s = rect(308, 66, 76, 54, '#ffffff', '#64748b', 2, 10) +
      path('M318,93 H374', GREY, 4, ' stroke-linecap="round"') +
      path('M346,79 V107', '#94a3b8', 2.2, ' stroke-dasharray="3 3"');
    if (ans === 0) s += KL.svg.arrow(348, 93, 366, 93, RED, 3.5);
    if (ans === 2) s += KL.svg.arrow(344, 93, 326, 93, GREEN, 3.5);
    s += dot(px, 93, 7, col, INK, ' class="posdot" data-x="' + px + '"');
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'shift') {
      var opts = {
        shortLen: 44, longLen: 174, tiltDeg: 0, loopH: 24,
        wtDist: 98, wtSize: 16, wtRope: 24,
        load: { kind: 'basket', w: 34, h: 26, count: 3 }
      };
      if (c.kind === 'addPotato') opts.load = { kind: 'basket', w: 40, h: 30, count: 5 };
      if (c.kind === 'lessPotato') opts.load = { kind: 'basket', w: 28, h: 22, count: 1 };
      if (c.kind === 'heavierWeight') opts.wtSize = 24;
      if (c.kind === 'repaintMarks') opts.markColor = '#38bdf8';
      if (c.kind === 'hangBranch') opts.branch = true;
      if (c.kind === 'hookFarther') opts.shortLen = 68;

      if (done) {
        opts.wtDist = c.answer === 0 ? 148 : c.answer === 1 ? 98 : 54;
      }

      /* Reference mark on beam showing standard balance spot (d = 98 from ox = 104 -> x = 202) */
      var ox = 104, oy = 96;
      s += path('M202,68 V84', '#94a3b8', 2, ' stroke-dasharray="3 3"');
      s += steelyard(ox, oy, opts);
      if (c.kind === 'hookFarther') {
        s += KL.svg.arrow(64, 72, 36, 72, RED, 4);
      }

      if (!done) {
        s += KL.svg.t(348, 106, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 220, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        s += '<g class="found" data-ans="' + c.answer + '">' + posIndicator(c.answer) + '</g>';
        var resCol = c.answer === 0 ? RED : c.answer === 1 ? BLUE : GREEN;
        s += KL.svg.t(200, 220, POS_OPTS[c.answer].vi, POS_OPTS[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: clue (all drawings stay inside x = 16..294, y = 40..192) */
    var gx = 96, gy = 98;
    if (c.kind === 'tailDown') {
      s += steelyard(gx, gy, {
        shortLen: 42, longLen: 168, tiltDeg: -14, wtDist: 148, wtSize: 16, wtRope: 20,
        load: { kind: 'sack', w: 30, h: 30 }
      });
      s += KL.svg.arrow(266, 98, 266, 134, RED, 4);
    } else if (c.kind === 'twoRows') {
      s += steelyard(gx, gy, {
        shortLen: 46, longLen: 168, tiltDeg: 0, wtDist: 96, wtSize: 16,
        secondLoop: 22, twoRows: true,
        load: { kind: 'sack', w: 32, h: 30 }
      });
    } else if (c.kind === 'levelStill') {
      s += path('M24,98 H282', GREY, 1.8, ' stroke-dasharray="5 5"');
      s += steelyard(gx, gy, {
        shortLen: 44, longLen: 168, tiltDeg: 0, wtDist: 108, wtSize: 16,
        load: { kind: 'sack', w: 32, h: 32 }
      });
    } else if (c.kind === 'zeroTilt') {
      s += steelyard(gx, gy, {
        shortLen: 44, longLen: 168, tiltDeg: 14, wtDist: 18, wtSize: 15, wtRope: 22, empty: true
      });
      s += KL.svg.arrow(52, 82, 52, 114, ORANGE, 4);
    } else if (c.kind === 'overload') {
      s += steelyard(gx, gy, {
        shortLen: 44, longLen: 166, tiltDeg: 14, wtDist: 158, wtSize: 16, wtRope: 22,
        load: { kind: 'sack', w: 46, h: 42 }
      });
      s += KL.svg.arrow(48, 66, 48, 96, RED, 4);
    } else {
      s += steelyard(gx, gy, {
        shortLen: 42, longLen: 160, tiltDeg: 8, wtDist: 104, wtSize: 16, swing: true,
        load: { kind: 'sack', w: 32, h: 30 }
      });
    }

    if (!done) {
      s += KL.svg.t(346, 104, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 220, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(308, 58, 74, 66, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(345, 100, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
        '</g>';
      s += KL.svg.t(200, 220, c.resTag.vi, c.resTag.en, { size: 22, weight: 800, fill: GREEN });
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-steelyard-w', '.p8st .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8st .wk-seg{flex-wrap:wrap}.p8st .wk-seg button{min-height:46px;min-width:48px}.p8st .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8st'), redraw = [];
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
      alt: q('Hình cây cân đòn cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Steelyard picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
      var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: now().opts[i] };
    }, function (i) {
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
      if (s.old) return book[g].ok[s.id]
        ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why)
        : join(c.why, AGAIN);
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
    marks: marks, SHIFT: SHIFT, CLUE: CLUE, GAMES: GAMES, NEED: NEED,
    draw: {
      r1: r1, path: path, rect: rect, poly: poly, dot: dot,
      weight: weight, loadItem: loadItem, person: person, steelyard: steelyard
    }
  };
  KL.registerWidget('p8-steelyard/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
