/* Widget for p8-lift-net: (1) harder, same or easier pull vs a standard lift net,
 * (2) what a clue on the lift net shows (A, B or C).
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [0, 2, 2, 1, 1, 0]. Game 2 answer sequence: [2, 0, 0, 1, 1, 2]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (N·m|cm|m|N|kg|phút)(?![a-zà-ỹ·])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (N·m|cm|m|N|kg|min)(?![a-z·])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', WATER = '#bae6fd', SURF = '#0284c7',
    BANK = '#d6d3d1', DECK = '#b45309', BAMBOO = '#ca8a04', BAMBOO_DARK = '#854d0e',
    STONE = '#64748b', STONE_LIGHT = '#94a3b8', RED = '#dc2626', BLUE = '#1d4ed8',
    GREEN = '#15803d', ORANGE = '#ea580c', GREY = '#cbd5e1', SKIN = '#fdba74',
    WEED = '#16a34a', METAL = '#94a3b8', THATCH = '#d97706';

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

  /** River water band. */
  function water(x, y, w, h) {
    return rect(x, y, w, h, WATER, null, 0, 6) +
      path('M' + r1(x) + ',' + r1(y) + ' H' + r1(x + w), SURF, 3) +
      path('M' + r1(x + 18) + ',' + r1(y + 14) + ' Q' + r1(x + 32) + ',' + r1(y + 10) + ' ' + r1(x + 46) + ',' + r1(y + 14) +
        ' M' + r1(x + w - 58) + ',' + r1(y + 22) + ' Q' + r1(x + w - 42) + ',' + r1(y + 18) + ' ' + r1(x + w - 26) + ',' + r1(y + 22),
        SURF, 2, ' stroke-linecap="round"');
  }

  /** Riverbank + wooden jetty deck on the left. */
  function bank(x, y, w, h) {
    return rect(x, y, w, h, BANK, null, 0, 4) +
      rect(x, y - 5, w + 8, 7, DECK, LINE, 1.5, 2) +
      path('M' + r1(x + w) + ',' + r1(y + 2) + ' V' + r1(y + h), LINE, 2);
  }

  /** Two jetty posts + axle pivot at (ox, oy). */
  function posts(ox, oy, baseY, opts) {
    opts = opts || {};
    var col = opts.color || '#78350f';
    var pw = opts.thick ? 11 : 7;
    var gap = opts.thick ? 12 : 9;
    var s = rect(ox - gap, oy - 4, pw, baseY - oy + 4, col, INK, 1.8, 2) +
      rect(ox + gap - pw, oy - 4, pw, baseY - oy + 4, col, INK, 1.8, 2);
    if (opts.grease) {
      s += dot(ox, oy, 9, '#fef08a', ORANGE);
    }
    s += dot(ox, oy, 5, '#e2e8f0', INK, ' class="axle"');
    return s;
  }

  /** Hanging stone counterweight attached at (cx, topY). */
  function stone(cx, topY, ropeLen, size, opts) {
    opts = opts || {};
    var sz = size || 14;
    var sy = topY + (ropeLen || 24);
    var fill = opts.fill || STONE;
    var s = path('M' + r1(cx) + ',' + r1(topY) + ' V' + r1(sy), LINE, 2.2);
    s += rect(cx - sz / 2, sy, sz, sz * 0.85, fill, INK, 2, 4, ' class="stone" data-size="' + r1(sz) + '"');
    return s;
  }

  /** Small standing person on deck at (cx, footY). */
  function person(cx, footY, opts) {
    opts = opts || {};
    var shirt = opts.shirt || BLUE;
    var hipY = footY - 22, shY = footY - 42, headY = footY - 52;
    var s = path('M' + r1(cx - 4) + ',' + r1(hipY) + ' L' + r1(cx - 7) + ',' + r1(footY) +
      ' M' + r1(cx + 4) + ',' + r1(hipY) + ' L' + r1(cx + 7) + ',' + r1(footY), LINE, 4, ' stroke-linecap="round"') +
      rect(cx - 8, shY, 16, 22, shirt, INK, 1.8, 4) +
      dot(cx, headY, 7, SKIN, INK);
    if (opts.armTo) {
      s += path('M' + r1(cx + 4) + ',' + r1(shY + 6) + ' L' + r1(opts.armTo[0]) + ',' + r1(opts.armTo[1]),
        LINE, 3.2, ' stroke-linecap="round"');
    }
    return s;
  }

  /** Small shade hut on the bank (left of lift net). */
  function hut(cx, footY, metalRoof) {
    var col = metalRoof ? METAL : THATCH;
    return path('M' + r1(cx - 14) + ',' + r1(footY) + ' V' + r1(footY - 26) +
      ' M' + r1(cx + 14) + ',' + r1(footY) + ' V' + r1(footY - 26), '#78350f', 3) +
      poly(r1(cx - 22) + ',' + r1(footY - 24) + ' ' + r1(cx) + ',' + r1(footY - 40) + ' ' + r1(cx + 22) + ',' + r1(footY - 24),
        col, INK, 1.8);
  }

  /** Complete lift net pivoting on (ox, oy).
   *  Bank is LEFT of ox, river is RIGHT of ox.
   *  tiltDeg: 0 = level, negative = bank down / river UP, positive = bank up / river DOWN. */
  function liftNet(ox, oy, opts) {
    opts = opts || {};
    var bankLen = opts.bankLen || 84;
    var riverLen = opts.riverLen || 118;
    var rad = (opts.tiltDeg || 0) * Math.PI / 180;
    var ca = Math.cos(rad), sa = Math.sin(rad);
    var bx = ox - bankLen * ca, by = oy - bankLen * sa;
    var rx = ox + riverLen * ca, ry = oy + riverLen * sa;
    var s = '';

    /* Posts behind beam */
    s += posts(ox, oy, opts.baseY || 184, { color: opts.postColor, thick: opts.thickPosts, grease: opts.grease });

    /* Main lever beam */
    s += path('M' + r1(bx) + ',' + r1(by) + ' L' + r1(rx) + ',' + r1(ry), BAMBOO_DARK, 7, ' stroke-linecap="round" class="beam"');
    s += path('M' + r1(bx) + ',' + r1(by) + ' L' + r1(rx) + ',' + r1(ry), BAMBOO, 3.5, ' stroke-linecap="round"');

    /* River-side hanging frame + net pocket */
    var drop = opts.netDrop != null ? opts.netDrop : 22;
    var nx = rx, ny = ry + drop;
    var nw = opts.netW || 36;
    var nh = opts.netH || 24;
    s += path('M' + r1(rx) + ',' + r1(ry) + ' V' + r1(ny), LINE, 2.2);
    /* Four bamboo spreaders */
    s += path('M' + r1(nx) + ',' + r1(ny) + ' Q' + r1(nx - nw * 0.6) + ',' + r1(ny + 2) + ' ' + r1(nx - nw) + ',' + r1(ny + nh) +
      ' M' + r1(nx) + ',' + r1(ny) + ' Q' + r1(nx + nw * 0.6) + ',' + r1(ny + 2) + ' ' + r1(nx + nw) + ',' + r1(ny + nh),
      BAMBOO_DARK, 2.5, ' stroke-linecap="round"');
    /* Net mesh pocket */
    var netFill = opts.waterFill ? '#60a5fa' : '#e2e8f0';
    var netOp = opts.waterFill ? '0.85' : '0.65';
    s += '<path class="net" data-rx="' + r1(rx) + '" d="M' + r1(nx - nw) + ',' + r1(ny + nh) +
      ' Q' + r1(nx) + ',' + r1(ny + nh + 20) + ' ' + r1(nx + nw) + ',' + r1(ny + nh) +
      ' L' + r1(nx) + ',' + r1(ny + 8) + ' Z" fill="' + netFill + '" fill-opacity="' + netOp + '" stroke="' + LINE + '" stroke-width="1.8"/>';
    /* Cross-hatch mesh lines */
    s += path('M' + r1(nx - nw * 0.5) + ',' + r1(ny + nh + 4) + ' L' + r1(nx + nw * 0.5) + ',' + r1(ny + nh + 4), LINE, 1.2);
    if (opts.weeds) {
      s += dot(nx - 10, ny + nh + 6, 5, WEED, '#14532d') +
        dot(nx + 2, ny + nh + 9, 6, WEED, '#14532d') +
        dot(nx + 13, ny + nh + 5, 5, WEED, '#14532d');
    }
    if (opts.waterFill) {
      s += dot(nx - 6, ny + nh + 18, 3, SURF, null) +
        dot(nx + 4, ny + nh + 22, 3, SURF, null) +
        dot(nx + 10, ny + nh + 17, 2.5, SURF, null);
    }

    /* Bank-side counterweight stone(s) */
    if (opts.multiStones) {
      var dList = [bankLen * 0.52, bankLen * 0.72, bankLen * 0.9];
      var rList = [16, 24, 28];
      dList.forEach(function (dd, idx) {
        var sx = ox - dd * ca, sy = oy - dd * sa;
        s += stone(sx, sy, rList[idx], 12);
      });
    } else if (opts.stoneDist) {
      var sx = ox - opts.stoneDist * ca, sy = oy - opts.stoneDist * sa;
      s += stone(sx, sy, opts.stoneRope || 20, opts.stoneSize || 16);
    }

    /* Pull rope on bank side */
    if (!opts.noRope) {
      var rDist = opts.ropeDist != null ? opts.ropeDist : bankLen * 0.92;
      var px = ox - rDist * ca, py = oy - rDist * sa;
      var rEnd = opts.ropeEndY != null ? opts.ropeEndY : (opts.bankY || 148) - 8;
      s += path('M' + r1(px) + ',' + r1(py) + ' V' + r1(rEnd), RED, 2.5, ' class="rope" data-x="' + r1(px) + '"');
    }

    /* Axle cap on top */
    s += dot(ox, oy, 4.5, '#f8fafc', INK);
    return s;
  }

  /** Car-park barrier arm with iron counterweight on short left end (for a1). */
  function barrier(ox, oy, opts) {
    opts = opts || {};
    var shortL = opts.shortL || 44;
    var longL = opts.longL || 176;
    var rad = (opts.tiltDeg || -10) * Math.PI / 180;
    var ca = Math.cos(rad), sa = Math.sin(rad);
    var lx = ox - shortL * ca, ly = oy - shortL * sa;
    var rx = ox + longL * ca, ry = oy + longL * sa;
    var s = rect(ox - 12, oy, 24, 54, '#e2e8f0', INK, 2, 4);
    s += path('M' + r1(lx) + ',' + r1(ly) + ' L' + r1(rx) + ',' + r1(ry), RED, 8, ' stroke-linecap="round"');
    s += path('M' + r1(ox + 26 * ca) + ',' + r1(oy + 26 * sa) + ' L' + r1(ox + 58 * ca) + ',' + r1(oy + 58 * sa) +
      ' M' + r1(ox + 92 * ca) + ',' + r1(oy + 92 * sa) + ' L' + r1(ox + 124 * ca) + ',' + r1(oy + 124 * sa),
      '#ffffff', 5.5);
    /* Heavy iron block on short left end */
    s += rect(lx - 14, ly - 12, 26, 24, '#475569', INK, 2, 4);
    s += dot(ox, oy, 5, '#f8fafc', INK);
    return s;
  }

  /* ---------- Game 1: Harder or easier to pull? Answer sequence: [0, 2, 2, 1, 1, 0] ---------- */
  var PULL_OPTS = [
    q('Nặng hơn', 'Harder'),
    q('Vẫn thế', 'Stays the same'),
    q('Nhẹ hơn', 'Easier')
  ];
  var PULL = [
    {
      id: 'k1', game: 'pull', kind: 'weeds', answer: 0, opts: PULL_OPTS,
      tag: q('lưới bám đầy rong ướt', 'net full of wet weeds'),
      ask: q('Giả sử tấm lưới của vó chuẩn bị bám đầy rong ướt nên nặng thêm. Lực kéo cần đổi thế nào?',
        'Suppose the standard net is coated with wet river weeds and becomes heavier. How does the needed pull change?'),
      why: q('Rong ướt làm đầu lưới nặng thêm, moment phía sông lớn hơn nên người kéo phải kéo nặng tay hơn.',
        'Wet weeds make the net heavier, raising the river-side moment so pulling becomes harder.')
    },
    {
      id: 'k2', game: 'pull', kind: 'stoneFar', answer: 2, opts: PULL_OPTS,
      tag: q('dời đá ra xa trục hơn', 'stone moved farther'),
      ask: q('Giả sử vẫn khối đá ấy nhưng chủ vó dời nó ra xa trục quay hơn về phía bờ. Lực kéo cần đổi thế nào?',
        'Suppose the same counterweight stone is moved farther from the axle toward the bank end. How does the needed pull change?'),
      why: q('Khối đá ra xa trục làm cánh tay đòn tăng, moment đỡ giúp của đá lớn hơn nên kéo nhẹ tay hơn.',
        'Moving the stone farther from the axle lengthens its lever arm, raising its moment so pulling gets easier.')
    },
    {
      id: 'k3', game: 'pull', kind: 'ropeFar', answer: 2, opts: PULL_OPTS,
      tag: q('buộc dây xa trục hơn', 'rope tied farther'),
      ask: q('Giả sử khối đá và lưới giữ nguyên, chỉ buộc dây kéo ra chỗ xa trục quay hơn trên đầu bờ. Lực kéo cần đổi thế nào?',
        'Suppose the stone and net stay the same, and only the pull rope is tied farther from the axle on the bank end. How does the needed pull change?'),
      why: q('Cùng phần moment cần bù, buộc dây xa trục tăng cánh tay đòn của người kéo nên cần lực nhỏ hơn.',
        'For the same remaining moment, tying the rope farther from the axle lengthens the puller’s lever arm so less force is needed.')
    },
    {
      id: 'k4', game: 'pull', kind: 'paint', answer: 1, opts: PULL_OPTS,
      tag: q('sơn lại hai cọc cầu', 'repainted two posts'),
      ask: q('Giả sử chủ vó sơn lại hai cây cọc đỡ trục sang màu mới, mọi thứ trên đòn giữ nguyên. Lực kéo cần đổi thế nào?',
        'Suppose the owner repaints the two axle posts a fresh colour while everything on the beam stays the same. How does the needed pull change?'),
      why: q('Màu sơn trên hai cọc cố định không đổi lực hay khoảng cách tới trục nên lực kéo cần vẫn thế.',
        'Paint colour on the fixed posts changes neither forces nor lever arms, so the pull stays the same.')
    },
    {
      id: 'k5', game: 'pull', kind: 'hut', answer: 1, opts: PULL_OPTS,
      tag: q('đổi mái lều lá sang tôn', 'thatch roof to metal'),
      ask: q('Giả sử người ta lợp lại lều che nắng đứng riêng trên bờ từ mái lá sang mái tôn. Lực kéo cần đổi thế nào?',
        'Suppose the separate shade hut on the bank changes from a thatch roof to metal sheets. How does the needed pull change?'),
      why: q('Lều che nắng đứng trên bờ, không gắn lên cây đòn nên không đổi moment hai bên trục, lực kéo vẫn thế.',
        'The shade hut stands on the bank, not on the beam, so the moments stay unchanged and the pull stays the same.')
    },
    {
      id: 'k6', game: 'pull', kind: 'longPole', answer: 0, opts: PULL_OPTS,
      tag: q('gọng dài: lưới xa trục', 'longer poles: net far'),
      ask: q('Giả sử thay gọng bằng tre dài hơn khiến đầu treo lưới nằm xa trục quay hơn trước. Lực kéo cần đổi thế nào?',
        'Suppose longer bamboo poles place the hanging net farther from the axle than before. How does the needed pull change?'),
      why: q('Đầu lưới ở xa trục hơn làm cánh tay đòn phía sông dài ra, moment phía lưới tăng nên kéo nặng hơn.',
        'Putting the net farther from the axle lengthens the river-side lever arm, raising its moment so pulling gets harder.')
    }
  ];

  /* ---------- Game 2: What does this clue tell? Answer sequence: [2, 0, 0, 1, 1, 2] ---------- */
  var CLUE = [
    {
      id: 'm1', game: 'clue', kind: 'sinkOnRelease', answer: 2,
      tag: q('buông dây: vó tự hạ', 'release: net lowers'),
      resTag: q('C. phía sông thắng thế', 'C. river side wins'),
      ask: q('Khi người kéo buông lỏng dây, đầu lưới ngoài sông từ từ hạ xuống mặt nước. Dấu hiệu này nói gì?',
        'When the puller lets go of the rope, the river-side net lowers gently into the water. What does this tell?'),
      opts: [
        q('A. Hai đầu cây đòn đang có moment bằng nhau hoàn toàn quanh trục', 'A. Both ends of the beam have exactly equal moments around the axle'),
        q('B. Phía đầu bờ đang tạo moment lớn hơn nên đẩy đầu lưới đi xuống', 'B. The bank side has the larger moment and pushes the net downward'),
        q('C. Phía ngoài sông đang có tác dụng quay thắng thế nên đòn tự nghiêng xuống sông', 'C. The river side wins the turning contest so the beam tips riverward')
      ],
      why: q('Khi không còn tay giữ, phía sông thắng thế làm cây đòn tự quay xuống phía sông để hạ lưới.',
        'With no hand holding the rope, the river side wins and turns the beam riverward to lower the net.')
    },
    {
      id: 'm2', game: 'clue', kind: 'endRope', answer: 0,
      tag: q('nắm dây ở tận cuối đòn', 'rope at very beam end'),
      resTag: q('A. xa trục: nhẹ tay hơn', 'A. farther: less pull'),
      ask: q('Người cất vó luôn buộc và kéo sợi dây ở tận mút cuối cùng của đầu bờ. Dấu này cho thấy gì?',
        'The fisher always ties and pulls the rope at the very tip of the bank end. What does this show?'),
      opts: [
        q('A. Điểm kéo càng xa trục quay thì tay cần dùng lực nhỏ hơn để quay đòn', 'A. Pulling farther from the axle needs less hand force to turn the beam'),
        q('B. Cuối cây đòn làm sợi dây ngắn lại nên trọng lượng tấm lưới giảm đi', 'B. The beam tip shortens the rope so the net itself weighs less'),
        q('C. Kéo ở mút đòn giúp tấm lưới chỉ cần nâng lên một nửa quãng đường', 'C. Pulling at the tip lets the net rise only half the distance')
      ],
      why: q('Ở tận cuối đòn, cánh tay đòn của người kéo dài nhất nên lực tay cần thiết giảm xuống.',
        'At the very end of the beam, the puller’s lever arm is longest, reducing the hand force needed.')
    },
    {
      id: 'm3', game: 'clue', kind: 'grease', answer: 0,
      tag: q('bôi mỡ trục quay', 'greasing the axle'),
      resTag: q('A. giảm ma sát ở trục', 'A. less axle friction'),
      ask: q('Chủ vó thường xuyên tra dầu mỡ vào trục sắt gác trên hai cọc. Việc này nhằm mục đích gì?',
        'The owner regularly greases the iron axle resting on the two posts. What is this for?'),
      opts: [
        q('A. Giảm ma sát ở trục quay để cây đòn xoay êm và đỡ tốn thêm sức kéo', 'A. Cut friction at the axle so the beam pivots smoothly with less effort'),
        q('B. Tăng sức nặng cho trục sắt để tạo thêm đối trọng ở phía bờ sông', 'B. Add weight to the iron axle to act as extra counterweight'),
        q('C. Giúp đầu lưới ở ngoài sông chịu lực đẩy của nước mạnh hơn trước', 'C. Help the net out in the river get stronger upward water buoyancy')
      ],
      why: q('Trục khô rỉ tạo ma sát cản chuyển động quay; tra dầu mỡ giúp đòn quay trơn và đỡ hao sức.',
        'A dry rusty axle adds friction that opposes rotation; grease keeps the pivot smooth and saves effort.')
    },
    {
      id: 'm4', game: 'clue', kind: 'slowLift', answer: 1,
      tag: q('nhấc chậm sát mặt nước', 'slow lift at surface'),
      resTag: q('B. cho nước kịp thoát', 'B. let water drain'),
      ask: q('Khi lưới lên gần tới mặt nước, người cất vó kéo chậm tay lại một nhịp. Vì sao lại kéo như vậy?',
        'As the net nears the water surface, the fisher slows the pull for a beat. Why pull like that?'),
      opts: [
        q('A. Để làm mặt nước bên dưới trở nên đặc hơn và đỡ tấm lưới lâu hơn', 'A. To make the river water underneath thicker so it supports the net'),
        q('B. Để đỡ phải đẩy nhiều nước chạy theo và cho nước kịp thoát qua mắt lưới', 'B. To avoid pushing lots of water and let water escape through the mesh'),
        q('C. Để khối đá đối trọng ở đầu bờ có thời gian nặng thêm rồi mới kéo', 'C. To give the bank-side counterweight stones time to grow heavier')
      ],
      why: q('Kéo quá nhanh trong nước phải đẩy nhiều nước, còn nhấc chậm giúp nước kịp lọt ra qua mắt lưới.',
        'Pulling fast through water pushes lots of water, while lifting slowly lets water drain out through the mesh.')
    },
    {
      id: 'm5', game: 'clue', kind: 'wornFloor', answer: 1,
      tag: q('vết mòn dưới các cục đá', 'wear marks under stones'),
      resTag: q('B. đá chạm sàn từng cục', 'B. stones rest in turn'),
      ask: q('Dưới những cục đá treo dây dài ngắn khác nhau ở vó lớn Kochi, mặt sàn có nhiều vết mòn. Dấu này nói gì?',
        'Under the stones hung on ropes of different lengths on large Kochi lift nets, the deck shows wear marks. What does this tell?'),
      opts: [
        q('A. Người ta tháo rời các cục đá để chà xát làm nhẵn mặt sàn cầu gỗ', 'A. Workers detach the stones to scrub and smooth the wooden deck'),
        q('B. Khi vó lên dần, từng cục đá chạm sàn để sàn đỡ bớt và giữ thăng bằng', 'B. As the net rises, stones rest on the deck one by one to keep balance'),
        q('C. Các cục đá phải luôn đập thật mạnh vào sàn thì lưới mới rời mặt nước', 'C. The stones must slam hard against the floor to lift the net out')
      ],
      why: q('Từng cục đá hạ xuống chạm sàn theo độ cao của vó giúp sàn đỡ bớt lực, giữ cây đòn cân bằng êm.',
        'As each stone rests on the deck at its own height, the deck supports it and keeps the beam balanced.')
    },
    {
      id: 'm6', game: 'clue', kind: 'thickPosts', answer: 2,
      tag: q('hai cọc trục to và chắc', 'two thick axle posts'),
      resTag: q('C. gánh toàn bộ tải đòn', 'C. carry all beam loads'),
      ask: q('Trên cầu vó bè, hai cây cọc đỡ trục quay luôn được chọn to và cắm chắc hơn hẳn các cọc khác. Vì sao?',
        'On a lift-net jetty, the two posts holding the axle are much thicker and sturdier than all other posts. Why?'),
      opts: [
        q('A. Vì hai cọc đó chỉ phải đỡ một mình tấm lưới, còn đầu bờ không đè lên', 'A. Because they support only the net while the bank end presses elsewhere'),
        q('B. Vì hai cọc to sẽ tự kéo cây đòn quay nhanh hơn mà không cần dây', 'B. Because thick posts spin the lever beam faster without a pull rope'),
        q('C. Vì hai cọc đỡ trục gánh cả sức nặng cây đòn, lưới, đối trọng lẫn lực kéo', 'C. Because the axle posts bear the beam, net, counterweight and pull force')
      ],
      why: q('Tất cả lực kéo xuống ở hai phía cây đòn đều dồn lên trục quay đặt trên hai cây cọc này.',
        'Every downward force on both sides of the beam presses straight onto the axle atop these two posts.')
    }
  ];

  var GAMES = [
    {
      id: 'pull', task: 'p8lf-t1',
      name: q('Kéo nặng hơn hay nhẹ hơn?', 'Harder or easier to pull?'),
      rule: q('So với vó chuẩn (đòn nằm ngang, có khối đá vừa, lưới đã ráo nước). Mỗi ca giả sử đổi đúng một thứ. Con đoán lực kéo cần nặng hơn, vẫn thế hay nhẹ hơn.',
        'Compare with a standard lift net (level beam, medium stone, drained net). Each made-up case changes one thing. Guess harder, stays the same, or easier.'),
      cases: PULL
    },
    {
      id: 'clue', task: 'p8lf-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Nhìn dấu hiệu trên hình chiếc vó, con chọn ý A, B hay C đúng nhất.',
        'Look at the clue on the lift net and pick the best choice A, B or C.'),
      cases: CLUE
    }
  ];

  var NEED = 4;

  function pullBar(ans) {
    /* Harder (0) = red tall bar (84), Same (1) = blue medium (52), Easier (2) = green short (22) */
    var col = ans === 0 ? RED : ans === 1 ? BLUE : GREEN;
    var h = ans === 0 ? 84 : ans === 1 ? 52 : 22;
    return rect(334, 42, 34, 96, '#ffffff', '#64748b', 2, 6) +
      rect(338, 134 - h, 26, h, col, null, 0, 4, ' class="pullbar" data-h="' + h + '"');
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    var bankY = 150, waterY = 156;
    if (c.game === 'pull') {
      s += bank(12, bankY, 128, 40) + water(140, waterY, 174, 34);
      var opts = {
        bankLen: 76, riverLen: 108, baseY: 188, bankY: bankY,
        stoneDist: 38, stoneSize: 16, ropeDist: 56, netDrop: 18, netW: 28, netH: 18
      };
      if (c.kind === 'weeds') opts.weeds = true;
      if (c.kind === 'stoneFar') {
        opts.stoneDist = 68;
        opts.ropeDist = 42;
      }
      if (c.kind === 'ropeFar') {
        opts.stoneDist = 30;
        opts.ropeDist = 72;
      }
      if (c.kind === 'paint') opts.postColor = '#0284c7';
      if (c.kind === 'hut') {
        s += hut(42, bankY - 5, true);
      }
      if (c.kind === 'longPole') {
        opts.riverLen = 136;
      }
      s += liftNet(136, 100, opts);
      if (c.kind === 'stoneFar') {
        s += KL.svg.arrow(102, 72, 68, 72, GREEN, 4);
      }
      if (c.kind === 'ropeFar') {
        s += KL.svg.arrow(98, 72, 64, 72, GREEN, 4);
      }
      if (c.kind === 'longPole') {
        s += KL.svg.arrow(226, 72, 268, 72, RED, 4);
      }
      if (!done) {
        s += KL.svg.t(352, 102, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 220, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        s += '<g class="found" data-ans="' + c.answer + '">' + pullBar(c.answer) + '</g>';
        var resCol = c.answer === 0 ? RED : c.answer === 1 ? BLUE : GREEN;
        s += KL.svg.t(200, 220, PULL_OPTS[c.answer].vi, PULL_OPTS[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: clue (all drawings strictly inside x = 14..294, y = 40..190) */
    s += bank(14, bankY, 118, 40) + water(132, waterY, 162, 34);
    if (c.kind === 'sinkOnRelease') {
      s += liftNet(128, 102, {
        bankLen: 70, riverLen: 112, tiltDeg: 14, baseY: 188, bankY: bankY,
        stoneDist: 38, stoneSize: 14, noRope: true, netDrop: 12, netW: 28, netH: 18
      });
      s += KL.svg.arrow(256, 86, 256, 122, BLUE, 4);
    } else if (c.kind === 'endRope') {
      s += liftNet(132, 100, {
        bankLen: 78, riverLen: 108, tiltDeg: 0, baseY: 188, bankY: bankY,
        stoneDist: 32, stoneSize: 15, ropeDist: 76, ropeEndY: bankY - 12, netDrop: 18, netW: 26, netH: 18
      });
      s += person(40, bankY - 5, { armTo: [54, 122] });
      s += KL.svg.arrow(62, 114, 62, 142, RED, 4);
    } else if (c.kind === 'grease') {
      s += liftNet(130, 102, {
        bankLen: 72, riverLen: 108, tiltDeg: -6, baseY: 188, bankY: bankY,
        stoneDist: 38, stoneSize: 14, ropeDist: 64, grease: true, netDrop: 18, netW: 26, netH: 18
      });
      s += KL.svg.arrow(130, 62, 130, 86, ORANGE, 4);
    } else if (c.kind === 'slowLift') {
      s += liftNet(130, 102, {
        bankLen: 72, riverLen: 110, tiltDeg: -8, baseY: 188, bankY: bankY,
        stoneDist: 36, stoneSize: 14, ropeDist: 64, waterFill: true, netDrop: 24, netW: 28, netH: 18
      });
      s += KL.svg.arrow(272, 136, 272, 98, BLUE, 4);
    } else if (c.kind === 'wornFloor') {
      s += liftNet(138, 96, {
        bankLen: 84, riverLen: 102, tiltDeg: -10, baseY: 188, bankY: bankY,
        multiStones: true, noRope: true, netDrop: 18, netW: 26, netH: 18
      });
      /* Wear marks on wooden deck right under stones */
      s += path('M58,148 H74 M76,148 H92 M94,148 H108', RED, 3, ' stroke-linecap="round"');
    } else {
      s += liftNet(132, 100, {
        bankLen: 74, riverLen: 108, tiltDeg: 0, baseY: 188, bankY: bankY,
        stoneDist: 38, stoneSize: 15, ropeDist: 68, thickPosts: true, netDrop: 18, netW: 26, netH: 18
      });
      s += KL.svg.arrow(132, 60, 132, 86, RED, 4);
    }

    if (!done) {
      s += KL.svg.t(346, 102, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 220, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(306, 56, 76, 66, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(344, 98, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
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
    KL.ui.addStyle('p8-lift-net-w', '.p8lf .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8lf .wk-seg{flex-wrap:wrap}.p8lf .wk-seg button{min-height:46px;min-width:48px}.p8lf .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8lf'), redraw = [];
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
      alt: q('Hình chiếc vó bè cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Lift-net picture for the chosen case. The result shows only after the guess.')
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
    marks: marks, PULL: PULL, CLUE: CLUE, GAMES: GAMES, NEED: NEED,
    draw: {
      r1: r1, path: path, rect: rect, poly: poly, dot: dot,
      water: water, bank: bank, posts: posts, stone: stone,
      person: person, hut: hut, liftNet: liftNet, barrier: barrier
    }
  };
  KL.registerWidget('p8-lift-net/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
