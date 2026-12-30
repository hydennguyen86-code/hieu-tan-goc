/* Widget for p8-suction-hook: (1) whether pulling a suction hook straight off the surface is easier,
 * the same or harder than a standard run, (2) what a clue around a suction hook shows (A, B or C).
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [0, 2, 2, 1, 1, 0]. Game 2 answer sequence: [2, 0, 0, 1, 1, 2]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kPa|Pa|m²|cm²|cm|m|N|giờ|phút|ngày|tuần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (kPa|Pa|m²|cm²|cm|m|N|min|h)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', TILE = '#e0f2fe', TILE_LINE = '#94a3b8',
    GLASS = '#cffafe', GLASS_EDGE = '#0284c7', ROUGH = '#e7e5e4', ROUGH_EDGE = '#78716c',
    CUP_RED = '#dc2626', CUP_BLUE = '#2563eb', CUP_DARK = '#991b1b', CUP_BLUE_DARK = '#1e40af',
    BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#ea580c', RED = '#dc2626',
    GREY = '#cbd5e1', SAND = '#b45309', SOAP = '#bae6fd', TOWEL = '#f59e0b';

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
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.8"' : '') + (extra || '') + '/>';
  }

  /** Vertical wall section on the left: tile, rough, glass, grooved, or soap.
   *  The active contact face lies at x = x0 + w. */
  function wall(x0, y0, w, h, kind) {
    var wx = x0 + w;
    var s = '';
    if (kind === 'rough') {
      s += rect(x0, y0, w - 4, h, ROUGH, ROUGH_EDGE, 2, 2);
      var d = 'M' + r1(wx - 4) + ',' + r1(y0);
      var steps = Math.max(8, Math.floor(h / 10));
      var dy = h / steps;
      for (var i = 0; i < steps; i++) {
        var ym = y0 + (i + 0.5) * dy, ye = y0 + (i + 1) * dy;
        d += ' L' + r1(wx + 2) + ',' + r1(ym) + ' L' + r1(wx - 4) + ',' + r1(ye);
      }
      s += path(d, ROUGH_EDGE, 2.4, ' stroke-linejoin="round" class="wall-rough"');
      return s;
    }
    if (kind === 'glass') {
      s += rect(x0, y0, w, h, GLASS, GLASS_EDGE, 2.2, 2, ' class="wall-glass" data-w="' + r1(w) + '"');
      s += path('M' + r1(x0 + 6) + ',' + r1(y0 + 18) + ' L' + r1(wx - 4) + ',' + r1(y0 + 6), '#ffffff', 2.4);
      s += path('M' + r1(x0 + 6) + ',' + r1(y0 + h - 18) + ' L' + r1(wx - 4) + ',' + r1(y0 + h - 30), '#ffffff', 2.4);
      return s;
    }
    /* Glazed tile (or grooved / soapy tile) */
    s += rect(x0, y0, w, h, TILE, LINE, 2, 2, ' class="wall-tile"');
    for (var ty = y0 + 28; ty < y0 + h - 8; ty += 28) {
      s += path('M' + r1(x0) + ',' + r1(ty) + ' H' + r1(wx), TILE_LINE, 1.4);
    }
    s += path('M' + r1(wx) + ',' + r1(y0) + ' V' + r1(y0 + h), GLASS_EDGE, 2.6);
    if (kind === 'grooved') {
      var gy = y0 + h * 0.5;
      s += rect(wx - 6, gy - 5, 7, 10, '#f8fafc', LINE, 1.6, 0);
    }
    if (kind === 'soap') {
      s += rect(wx - 1, y0 + 12, 5, h - 24, SOAP, '#38bdf8', 1.2, 2, ' fill-opacity="0.75"');
      s += dot(wx + 5, y0 + 22, 3.2, '#ffffff', '#38bdf8');
      s += dot(wx + 7, y0 + h - 24, 3.6, '#ffffff', '#38bdf8');
      s += dot(wx + 4, y0 + h * 0.5 + 24, 2.6, '#ffffff', '#38bdf8');
    }
    return s;
  }

  /** Side cross-section of a suction hook facing LEFT against vertical wall at `wallX`. */
  function cupSide(wallX, cy, opts) {
    opts = opts || {};
    var r = opts.r != null ? opts.r : 34;
    var depth = opts.depth != null ? opts.depth : 24;
    var gap = opts.gap != null ? opts.gap : 0;
    var xBase = wallX + gap;
    var color = opts.color || CUP_RED;
    var dark = color === CUP_BLUE ? CUP_BLUE_DARK : CUP_DARK;
    var liftTop = opts.liftTop ? 10 : 0;
    var s = '';

    /* Optional sand grain wedged under lower rim */
    if (opts.sand) {
      s += dot(wallX + 2.5, cy + r - 3, 4.2, SAND, INK, ' class="sand"');
    }

    /* Cavity background (shows air pocket inside the cup) */
    var topX = xBase + liftTop;
    var botX = xBase + (opts.sand ? 5 : 0);
    var domeX = xBase + depth;
    var cavD = 'M' + r1(topX) + ',' + r1(cy - r) +
      ' Q' + r1(domeX + 6) + ',' + r1(cy - r * 0.45) + ' ' + r1(domeX) + ',' + r1(cy) +
      ' Q' + r1(domeX + 6) + ',' + r1(cy + r * 0.45) + ' ' + r1(botX) + ',' + r1(cy + r) +
      ' L' + r1(xBase) + ',' + r1(cy + r) + ' L' + r1(xBase) + ',' + r1(cy - r) + ' Z';
    s += '<path d="' + cavD + '" fill="' + (opts.cavFill || '#e2e8f0') + '" fill-opacity="0.7" stroke="none"/>';

    /* Optional air particles inside the cavity */
    var nDots = opts.insideDots || 0;
    for (var i = 0; i < nDots; i++) {
      var frac = nDots === 1 ? 0.5 : (i + 0.5) / nDots;
      var dy = cy - r * 0.58 + frac * r * 1.16;
      var dx = xBase + 7 + (i % 2) * Math.max(4, depth * 0.28);
      s += dot(dx, dy, 2.5, BLUE);
    }

    /* Rubber cup dome shell (thick curved stroke) */
    var shellD = 'M' + r1(topX) + ',' + r1(cy - r) +
      ' Q' + r1(domeX + 8) + ',' + r1(cy - r * 0.5) + ' ' + r1(domeX) + ',' + r1(cy) +
      ' Q' + r1(domeX + 8) + ',' + r1(cy + r * 0.5) + ' ' + r1(botX) + ',' + r1(cy + r);
    s += '<path d="' + shellD + '" fill="none" stroke="' + color + '" stroke-width="7.5" stroke-linecap="round" class="cup" data-r="' + r1(r) + '" data-color="' + color + '"/>';
    s += '<path d="' + shellD + '" fill="none" stroke="' + dark + '" stroke-width="2" stroke-linecap="round"/>';

    /* Rim lip flanges */
    s += path('M' + r1(topX) + ',' + r1(cy - r - 4) + ' V' + r1(cy - r + 4), dark, 3.2, ' stroke-linecap="round"');
    s += path('M' + r1(botX) + ',' + r1(cy + r - 4) + ' V' + r1(cy + r + 4), dark, 3.2, ' stroke-linecap="round"');

    /* Center knob and hook */
    if (opts.hook !== false) {
      s += rect(domeX - 2, cy - 8, 12, 16, dark, INK, 1.6, 3);
      var hx = domeX + 10;
      s += path('M' + r1(hx) + ',' + r1(cy) + ' H' + r1(hx + 16) +
        ' A8,8 0 0 1 ' + r1(hx + 24) + ',' + r1(cy + 8) +
        ' V' + r1(cy + 18) +
        ' A8,8 0 0 1 ' + r1(hx + 8) + ',' + r1(cy + 18), LINE, 4, ' stroke-linecap="round"');
      if (opts.towel) {
        var tx = hx + 16, ty = cy + 24;
        s += rect(tx - 12, ty, 24, 34, TOWEL, '#b45309', 1.8, 4);
        s += path('M' + r1(tx - 10) + ',' + r1(ty + 26) + ' H' + r1(tx + 10), '#fef3c7', 2.4);
      }
    }

    /* Optional outside air push arrows (pointing left onto cup) */
    if (opts.pushArrows) {
      var len = opts.pushLen || 28;
      var ax1 = domeX + 22 + len, ax2 = domeX + 18;
      s += KL.svg.arrow(ax1, cy - r * 0.62, ax2, cy - r * 0.62, BLUE, 4);
      s += KL.svg.arrow(ax1, cy + r * 0.62, ax2, cy + r * 0.62, BLUE, 4);
    }

    /* Optional pull-off arrow pointing right */
    if (opts.pullArrow) {
      s += KL.svg.arrow(domeX + 38, cy, domeX + 72, cy, ORANGE, 4.5);
    }
    return s;
  }

  /** Front circular view of a suction cup rim seen through glass. */
  function cupFront(cx, cy, r, opts) {
    opts = opts || {};
    var s = rect(cx - r - 24, cy - r - 14, (r + 24) * 2, (r + 14) * 2, GLASS, GLASS_EDGE, 2, 8);
    s += dot(cx, cy, r, '#fee2e2', CUP_RED, ' stroke-width="5"');
    if (opts.wetRing) {
      s += '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(r + 4) + '" fill="none" stroke="' + GLASS_EDGE + '" stroke-width="3.5" class="ring"/>';
    }
    s += dot(cx, cy, r * 0.28, CUP_DARK, INK);
    return s;
  }

  /* ---------- Game 1: Harder or easier to pull off? Answer sequence: [0, 2, 2, 1, 1, 0] ---------- */
  var PULL_OPTS = [
    q('Dễ hơn', 'Easier'),
    q('Vẫn thế', 'The same'),
    q('Khó hơn', 'Harder')
  ];
  var PULL = [
    {
      id: 'f1', game: 'pull', kind: 'sandRim', answer: 0, opts: PULL_OPTS,
      tag: q('hạt cát kẹt dưới vành', 'sand under the rim'),
      ask: q('Giả sử có một hạt cát nhỏ kẹt ngay dưới vành cao su, mọi thứ khác như lần chuẩn. Kéo thẳng móc ra đổi thế nào?',
        'Suppose a tiny grain of sand gets trapped under the rubber rim while everything else matches the standard run. How does pulling it straight off change?'),
      why: q('Hạt cát kênh vành tạo khe hở nhỏ cho không khí rò vào, độ chênh áp suất giảm nên kéo rời dễ hơn.',
        'Sand lifts the rim and lets outside air leak in, lowering the pressure difference so pulling off gets easier.')
    },
    {
      id: 'f2', game: 'pull', kind: 'doubleArea', answer: 2, opts: PULL_OPTS,
      tag: q('vành rộng gấp đôi', 'double rim area'),
      ask: q('Giả sử đổi sang móc có diện tích vành rộng gấp đôi, độ chênh áp suất vẫn như lần chuẩn. Kéo thẳng móc ra đổi thế nào?',
        'Suppose you switch to a hook with twice the rim area at the same pressure difference as the standard run. How does pulling it off change?'),
      why: q('Cùng độ chênh áp suất nhưng diện tích rộng gấp đôi nên lực không khí ép vào tăng gấp đôi, kéo rời khó hơn.',
        'At the same pressure difference, double the area doubles the pressing force of outside air, making it harder to pull off.')
    },
    {
      id: 'f3', game: 'pull', kind: 'pressHarder', answer: 2, opts: PULL_OPTS,
      tag: q('ấn đuổi nhiều khí hơn', 'push more air out'),
      ask: q('Giả sử ấn tay mạnh hơn lần chuẩn nên đuổi được nhiều không khí dưới móc ra hơn. Kéo thẳng móc ra đổi thế nào?',
        'Suppose you press harder than the standard run so more air escapes from under the cup. How does pulling it off change?'),
      why: q('Đuổi thêm không khí làm áp suất bên trong nhỏ hơn nữa, độ chênh tăng nên lực ép lớn và kéo rời khó hơn.',
        'Pushing more air out drops inside pressure further, increasing the pressure difference and making it harder to pull off.')
    },
    {
      id: 'f4', game: 'pull', kind: 'swapColor', answer: 1, opts: PULL_OPTS,
      tag: q('đổi móc đỏ sang xanh', 'red to blue hook'),
      ask: q('Giả sử đổi móc màu đỏ sang móc màu xanh cùng cỡ, cùng loại cao su và cách ấn như lần chuẩn. Kéo thẳng móc ra đổi thế nào?',
        'Suppose you swap a red hook for a blue one of the same size and rubber, pressed the same way. How does pulling it off change?'),
      why: q('Màu cao su không đổi diện tích hay độ chênh áp suất, nên lực ép vào gạch và độ khó kéo rời vẫn thế.',
        'Rubber colour changes neither area nor pressure difference, so pressing force and pull-off effort stay the same.')
    },
    {
      id: 'f5', game: 'pull', kind: 'thickGlass', answer: 1, opts: PULL_OPTS,
      tag: q('kính sạch dày gấp đôi', 'clean glass, 2× thick'),
      ask: q('Giả sử dán cùng chiếc móc ấy lên tấm kính phẳng sạch dày gấp đôi, cách ấn như lần chuẩn. Kéo thẳng móc ra đổi thế nào?',
        'Suppose you press the same hook onto a clean flat glass pane twice as thick, the same way. How does pulling it off change?'),
      why: q('Cả hai mặt đều phẳng kín và độ chênh áp suất như cũ; kính dày hơn không đổi lực ép nên kéo rời vẫn thế.',
        'Both surfaces seal tightly with the same pressure difference; thicker glass changes no air force, so pulling stays the same.')
    },
    {
      id: 'f6', game: 'pull', kind: 'highMountain', answer: 0, opts: PULL_OPTS,
      tag: q('đem lên đỉnh núi cao', 'up on a high peak'),
      ask: q('Giả sử đem cả móc và gạch lên núi cao nơi áp suất khí quyển nhỏ hơn, cách ấn như lần chuẩn. Kéo thẳng móc ra đổi thế nào?',
        'Suppose you carry hook and tile up a high mountain where atmospheric pressure is lower, pressing the same way. How does pulling it off change?'),
      why: q('Lên núi cao áp suất khí quyển bên ngoài nhỏ đi, độ chênh giảm theo nên lực ép yếu hơn và kéo rời dễ hơn.',
        'High up, outside atmospheric pressure is smaller, so the pressure difference drops and pulling off becomes easier.')
    }
  ];

  /* ---------- Game 2: What does this clue tell? Answer sequence: [2, 0, 0, 1, 1, 2] ---------- */
  var CLUE = [
    {
      id: 'd1', game: 'clue', kind: 'hissEdge', answer: 2,
      tag: q('ấn móc nghe tiếng xì', 'hiss at rim on press'),
      resTag: q('C. khí bị đẩy ra ngoài', 'C. air pushed out'),
      ask: q('Khi ấn mạnh móc hút lên mặt gạch men, con nghe tiếng “xì” nhỏ ở mép vành. Dấu này nói gì?',
        'When pressing a suction hook firmly onto glazed tile, you hear a soft hiss at the rim edge. What does this tell?'),
      opts: [
        q('A. Vành cao su đang bị rách thủng một lỗ lớn ở chính giữa móc', 'A. A big hole is tearing open right in the middle of the rubber cup'),
        q('B. Lớp keo ngầm bên trong vành cao su đang chảy ra để dán gạch', 'B. Hidden glue inside the rubber rim is flowing out onto the tile'),
        q('C. Phần lớn không khí bên dưới chén cao su đang bị đẩy ra ngoài', 'C. Most of the air trapped under the rubber cup is being pushed out')
      ],
      why: q('Ấn chén cao su xẹp xuống sẽ đẩy không khí bên dưới thoát qua mép vành ra ngoài nên nghe tiếng xì nhỏ.',
        'Flattening the rubber cup pushes air underneath out past the rim edge, producing that soft hiss.')
    },
    {
      id: 'd2', game: 'clue', kind: 'popRelease', answer: 0,
      tag: q('lật mép nghe tiếng bật', 'pop when lifting rim'),
      resTag: q('A. khí tràn vào trong', 'A. air rushes inside'),
      ask: q('Lật nhẹ mép vành móc hút đang dính kính, nghe tiếng “bật” nhỏ rồi móc rời ra ngay. Dấu này nói gì?',
        'Lifting the rim edge of a stuck suction hook makes a small pop and it releases at once. What does this tell?'),
      opts: [
        q('A. Không khí bên ngoài vừa tràn qua khe hở vào khoảng trống bên trong', 'A. Outside air just rushed through the gap into the space underneath'),
        q('B. Tấm kính vừa đẩy mạnh một lực từ tính làm chiếc móc văng bật ra', 'B. The glass pane just gave a magnetic push that popped the hook off'),
        q('C. Không khí còn sót dưới móc vừa phun ngược ra ngoài làm bật vành', 'C. Leftover air under the cup just burst outward and popped the rim')
      ],
      why: q('Mép vành vừa nhấc lên thì không khí bên ngoài áp suất lớn hơn lập tức tràn vào khoảng trống, gây tiếng bật nhỏ.',
        'Once the rim lifts, higher-pressure outside air rushes straight into the low-pressure space with a small pop.')
    },
    {
      id: 'd3', game: 'clue', kind: 'slowSlide', answer: 0,
      tag: q('móc sát gạch mà thấp dần', 'flat on tile, sits lower'),
      resTag: q('A. ma sát không đủ giữ', 'A. friction too weak'),
      ask: q('Chiếc móc treo túi đồ vẫn áp sát gạch, không bung ra, nhưng mỗi ngày lại thấy vị trí thấp dần. Dấu này nói gì?',
        'A hook holding a bag stays flat against the tile without popping off, yet sits lower each day. What does this tell?'),
      opts: [
        q('A. Ma sát giữa vành và gạch chưa đủ lớn nên túi đồ kéo móc tuột xuống', 'A. Friction between rim and tile is too weak so the bag drags it down'),
        q('B. Bức tường gạch men đang giãn dài lên phía trên sau nhiều ngày ẩm', 'B. The glazed tile wall is stretching upward after several damp days'),
        q('C. Chiếc móc bị hút quá mạnh nên tự dịch chuyển dần xuống gần mặt sàn', 'C. The hook is sucked so strongly that it creeps down toward the floor')
      ],
      why: q('Vành vẫn sát gạch nhưng lực ma sát không đủ cân bằng sức nặng túi đồ nên móc tuột chậm dọc theo tường.',
        'The rim stays pressed to tile, yet friction cannot match the bag’s pull, so the hook slowly slides downward.')
    },
    {
      id: 'd4', game: 'clue', kind: 'springBack', answer: 1,
      tag: q('buông tay, móc hơi phồng', 'release: cup bulges back'),
      resTag: q('B. khí trong loãng đi', 'B. inside air thins'),
      ask: q('Ấn móc sát gạch rồi buông tay, thấy giữa chén cao su hơi phồng lại trong khi vành vẫn kín sát. Dấu này nói gì?',
        'After pressing onto tile and letting go, the middle of the cup bulges back slightly while the rim stays sealed. What does this tell?'),
      opts: [
        q('A. Không khí ngoài đã lọt hết vào đẩy phồng mặt chén cao su lên', 'A. Outside air already leaked fully inside and puffed the cup out'),
        q('B. Cao su đàn hồi mở rộng khoang chút ít, khí còn lại loãng và yếu đi', 'B. Elastic rubber widens the pocket slightly, thinning the trapped air'),
        q('C. Vành cao su bị chảy mềm ra nên không giữ nổi dáng phẳng vừa ấn', 'C. The rubber rim softened and could not keep its pressed flat shape')
      ],
      why: q('Cao su đàn hồi phồng nhẹ trong khi vành vẫn kín làm khoang rộng hơn chút ít, nên áp suất bên trong nhỏ đi.',
        'Elastic rubber springs back with the rim sealed, slightly widening the pocket so inside air pressure drops.')
    },
    {
      id: 'd5', game: 'clue', kind: 'wipeGlass', answer: 1,
      tag: q('chùi kính trước khi hít', 'wipe glass before lifting'),
      resTag: q('B. bụi làm hở vành', 'B. dust lifts the rim'),
      ask: q('Trước khi áp tay hít lớn để khiêng tấm kính nặng, người thợ luôn chùi kĩ chỗ đặt tay hít. Dấu này nói gì?',
        'Before placing heavy suction lifters on a big glass pane, glaziers always wipe the glass spot thoroughly. What does this tell?'),
      opts: [
        q('A. Chùi kính để làm mặt kính ấm lên giúp cao su dính như có keo', 'A. Wiping warms the glass so the rubber turns sticky like wet glue'),
        q('B. Hạt bụi nhỏ trên kính có thể làm kênh vành, khiến không khí rò vào', 'B. Tiny dust specks on glass can lift the rim and let outside air leak in'),
        q('C. Chùi sạch để giảm ma sát khiến tay hít trượt nhẹ trên tấm kính hơn', 'C. Wiping cuts friction so the lifter slides smoothly across the glass')
      ],
      why: q('Chỉ một hạt bụi kẹt ở mép cũng làm hở vành cao su, khiến không khí lọt vào làm tay hít mất lực ép an toàn.',
        'Even tiny dust trapped under the edge lifts the seal and lets air leak in, endangering the grip on heavy glass.')
    },
    {
      id: 'd6', game: 'clue', kind: 'wetRing', answer: 2,
      tag: q('vòng tiếp xúc khép kín', 'unbroken contact ring'),
      resTag: q('C. vành áp sát, không hở', 'C. rim sealed all around'),
      ask: q('Nhìn xuyên từ mặt sau tấm kính trong, thấy vành móc hút để lại một vòng tiếp xúc ướt khép kín. Dấu này nói gì?',
        'Looking from behind clear glass, you see the hook’s rim forms a continuous unbroken contact ring. What does this tell?'),
      opts: [
        q('A. Nước từ trong tấm kính đã thấm ngược ra quanh mép móc hút', 'A. Water from inside the glass pane seeped out around the hook rim'),
        q('B. Lớp không khí bên trong đang nén chặt gấp đôi áp suất bên ngoài', 'B. Air inside the cup is squeezed to double the outside air pressure'),
        q('C. Vành cao su đang áp sát kính khắp cả vòng tròn, không hở chỗ nào', 'C. The rubber rim presses tight all around the circle with no open gap')
      ],
      why: q('Vòng tiếp xúc khép kín liền mạch chứng tỏ vành cao su áp sát kính khắp chu vi, không để khe hở cho khí vào.',
        'An unbroken ring shows the rubber rim contacts the glass all the way around, leaving no gap for air to enter.')
    }
  ];

  var GAMES = [
    {
      id: 'pull', task: 'p8sk-t1',
      name: q('Kéo rời khó hơn hay dễ hơn?', 'Harder or easier to pull off?'),
      rule: q('So với lần chuẩn (gạch men sạch, ấn vừa tay, gần mặt biển). Mỗi ca giả sử đổi đúng một thứ. Con đoán kéo thẳng móc ra dễ hơn, vẫn thế hay khó hơn.',
        'Compare with a standard run (clean tile, medium press, near sea level). Each made-up case changes one thing. Guess if pulling straight off is easier, the same or harder.'),
      cases: PULL
    },
    {
      id: 'clue', task: 'p8sk-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Nhìn dấu hiệu trên hình móc hút, con chọn ý A, B hay C đúng nhất.',
        'Look at the clue in the suction-hook picture and pick the best choice A, B or C.'),
      cases: CLUE
    }
  ];

  var NEED = 4;

  function pullIndicator(ans) {
    /* Reference tick in the middle (x = 346).
     * 0 (easier) -> left (322, GREEN), 1 (same) -> middle (346, BLUE), 2 (harder) -> right (370, RED). */
    var col = ans === 0 ? GREEN : ans === 1 ? BLUE : RED;
    var px = ans === 0 ? 322 : ans === 1 ? 346 : 370;
    var s = rect(308, 66, 76, 54, '#ffffff', '#64748b', 2, 10) +
      path('M318,93 H374', GREY, 4, ' stroke-linecap="round"') +
      path('M346,79 V107', '#94a3b8', 2.2, ' stroke-dasharray="3 3"');
    if (ans === 0) s += KL.svg.arrow(344, 93, 326, 93, GREEN, 3.5);
    if (ans === 2) s += KL.svg.arrow(348, 93, 366, 93, RED, 3.5);
    s += dot(px, 93, 7, col, INK, ' class="pulldot" data-x="' + px + '"');
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'pull') {
      var wKind = 'tile', wW = 46, cOpts = {
        r: 34, depth: 24, color: CUP_RED, insideDots: 3,
        pushArrows: done, pushLen: 26, pullArrow: true
      };
      if (c.kind === 'sandRim') {
        cOpts.sand = true;
        cOpts.insideDots = done ? 6 : 3;
        cOpts.pushLen = 14;
      } else if (c.kind === 'doubleArea') {
        cOpts.r = 48;
        cOpts.depth = 30;
        cOpts.pushLen = 36;
      } else if (c.kind === 'pressHarder') {
        cOpts.depth = 18;
        cOpts.insideDots = 1;
        cOpts.pushLen = 38;
      } else if (c.kind === 'swapColor') {
        cOpts.color = CUP_BLUE;
      } else if (c.kind === 'thickGlass') {
        wKind = 'glass';
        wW = 84;
      } else if (c.kind === 'highMountain') {
        /* Mountain peak silhouette in upper-right of drawing area (x=196..292, y=64..102) */
        s += poly('210,96 244,64 278,96', '#cbd5e1', '#64748b', 2);
        s += poly('234,74 244,64 254,74 248,78 244,74 240,78', '#ffffff', null, 0);
        cOpts.pushLen = 16;
      }
      var x0 = 24;
      s += wall(x0, 56, wW, 132, wKind);
      s += cupSide(x0 + wW, 122, cOpts);
      if (!done) {
        s += KL.svg.t(346, 114, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 220, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        s += '<g class="found" data-ans="' + c.answer + '">' + pullIndicator(c.answer) + '</g>';
        var resCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
        s += KL.svg.t(200, 220, PULL_OPTS[c.answer].vi, PULL_OPTS[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: clue (drawings stay cleanly inside x = 18..292, y = 52..188) */
    if (c.kind === 'hissEdge') {
      s += wall(28, 56, 46, 130, 'tile');
      s += cupSide(74, 122, { r: 34, depth: 18, color: CUP_RED, insideDots: 2 });
      /* Hand push arrow + air hiss puffs out of top and bottom edges */
      s += KL.svg.arrow(176, 122, 146, 122, ORANGE, 5);
      s += KL.svg.arrow(78, 84, 108, 66, BLUE, 3.5);
      s += KL.svg.arrow(78, 160, 108, 178, BLUE, 3.5);
    } else if (c.kind === 'popRelease') {
      s += wall(28, 56, 46, 130, 'glass');
      s += cupSide(74, 122, { r: 34, depth: 24, color: CUP_RED, liftTop: true, insideDots: done ? 6 : 2 });
      s += KL.svg.arrow(112, 74, 82, 86, BLUE, 4);
    } else if (c.kind === 'slowSlide') {
      s += wall(28, 54, 46, 134, 'tile');
      /* Faint dashed outline showing earlier higher position */
      s += path('M74,64 Q102,76 96,94 Q102,112 74,124', '#94a3b8', 2.4, ' stroke-dasharray="4 3"');
      s += cupSide(74, 132, { r: 28, depth: 22, color: CUP_RED, towel: false, insideDots: 2 });
      /* Small bag hanging on hook + downward slide arrow */
      s += rect(122, 148, 22, 24, TOWEL, '#b45309', 1.8, 4);
      s += KL.svg.arrow(170, 92, 170, 152, RED, 4.5);
    } else if (c.kind === 'springBack') {
      s += wall(28, 56, 46, 130, 'tile');
      /* Dashed flattened contour + sprung-back dome */
      s += path('M74,88 Q94,104 90,122 Q94,140 74,156', '#94a3b8', 2.2, ' stroke-dasharray="4 3"');
      s += cupSide(74, 122, { r: 34, depth: 30, color: CUP_RED, insideDots: 2 });
      s += KL.svg.arrow(146, 122, 174, 122, GREEN, 4);
    } else if (c.kind === 'wipeGlass') {
      s += wall(28, 56, 46, 130, 'glass');
      /* Cloth wiping tiny dust specks off glass before glass lifter */
      s += rect(82, 92, 34, 48, '#fde68a', '#b45309', 2, 8);
      s += KL.svg.arrow(100, 84, 100, 62, GREEN, 3.5);
      s += KL.svg.arrow(100, 148, 100, 172, GREEN, 3.5);
      s += dot(77, 74, 2.5, SAND) + dot(77, 166, 2.5, SAND);
      /* Glass lifter waiting on the right */
      s += cupSide(168, 122, { r: 30, depth: 22, color: CUP_BLUE, hook: false });
      s += rect(190, 114, 34, 16, '#475569', INK, 1.8, 4);
    } else {
      s += cupFront(156, 120, 44, { wetRing: true });
    }

    if (!done) {
      s += KL.svg.t(346, 114, '?', '?', { size: 36, weight: 800, fill: RED });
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
    KL.ui.addStyle('p8-suction-hook-w', '.p8sk .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8sk .wk-seg{flex-wrap:wrap}.p8sk .wk-seg button{min-height:46px;min-width:48px}.p8sk .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8sk'), redraw = [];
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
      alt: q('Hình móc hút cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Suction-hook picture for the chosen case. The result shows only after the guess.')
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
      wall: wall, cupSide: cupSide, cupFront: cupFront
    }
  };
  KL.registerWidget('p8-suction-hook/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
