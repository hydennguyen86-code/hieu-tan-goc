/* Widget for p8-water-pestle: (1) faster, same or slower pounding when one factor changes,
 * (2) what a clue on the water pestle shows (A, B or C).
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [0, 2, 2, 1, 1, 0]. Game 2 answer sequence: [2, 0, 0, 1, 1, 2]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (N·m|m³|m²|cm|m|kg\/s|kg|N|L|giây|nhịp|phút)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (N·m|m³|m²|cm|m|kg\/s|kg|N|L|s|beats|min)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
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
    WOOD = '#b45309', WOOD_LIGHT = '#fde68a', WOOD_DARK = '#78350f',
    RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#ea580c',
    GRASS = '#86efac', STONE = '#94a3b8', GRAIN = '#fef3c7';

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
  function checkMark(x, y) {
    return path('M' + r1(x - 10) + ',' + r1(y) + ' L' + r1(x - 2) + ',' + r1(y + 9) + ' L' + r1(x + 12) + ',' + r1(y - 9),
      GREEN, 5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y) {
    return path('M' + r1(x - 9) + ',' + r1(y - 9) + ' L' + r1(x + 9) + ',' + r1(y + 9) +
      ' M' + r1(x + 9) + ',' + r1(y - 9) + ' L' + r1(x - 9) + ',' + r1(y + 9),
      RED, 5, ' stroke-linecap="round"');
  }

  /** Ground, stream outflow and wooden mortar base. */
  function base(x, y, w, h, splitX) {
    var sx = splitX || (x + w * 0.62);
    return rect(x, y, sx - x, h, '#e2e8f0', LINE, 2, 4) +
      rect(sx, y + 6, x + w - sx, h - 6, WATER, null, 0, 4) +
      path('M' + r1(sx) + ',' + r1(y + 6) + ' H' + r1(x + w), SURF, 3);
  }

  /** Wooden rice mortar centred at mx, sitting on groundY. */
  function mortar(mx, groundY, w, h) {
    w = w || 48; h = h || 34;
    var y0 = groundY - h;
    return poly(
      r1(mx - w / 2) + ',' + r1(y0) + ' ' + r1(mx + w / 2) + ',' + r1(y0) + ' ' +
      r1(mx + w * 0.38) + ',' + r1(groundY) + ' ' + r1(mx - w * 0.38) + ',' + r1(groundY),
      WOOD_DARK, INK, 2
    ) + poly(
      r1(mx - w * 0.36) + ',' + r1(y0 + 3) + ' ' + r1(mx + w * 0.36) + ',' + r1(y0 + 3) + ' ' +
      r1(mx + w * 0.28) + ',' + r1(y0 + h * 0.55) + ' ' + r1(mx - w * 0.28) + ',' + r1(y0 + h * 0.55),
      GRAIN, null, 0
    );
  }

  /** Slanted bamboo water chute from (x1,y1) to (x2,y2) + falling water stream of thickness flow (0..3). */
  function chute(x1, y1, x2, y2, flow, dropY) {
    var s = path('M' + r1(x1) + ',' + r1(y1) + ' L' + r1(x2) + ',' + r1(y2), '#15803d', 8, ' stroke-linecap="round"') +
      path('M' + r1(x1) + ',' + r1(y1) + ' L' + r1(x2) + ',' + r1(y2), '#86efac', 3, ' stroke-linecap="round"');
    if (flow > 0) {
      var dy = dropY || (y2 + 46);
      var sw = flow === 1 ? 3 : flow === 2 ? 6 : 11;
      s += path('M' + r1(x2 - 2) + ',' + r1(y2 + 2) + ' Q' + r1(x2 - 8) + ',' + r1((y2 + dy) / 2) + ' ' + r1(x2 - 10) + ',' + r1(dy),
        SURF, sw, ' stroke-linecap="round"');
      if (flow >= 3) {
        s += path('M' + r1(x2 - 6) + ',' + r1(y2 + 4) + ' Q' + r1(x2 - 14) + ',' + r1((y2 + dy) / 2) + ' ' + r1(x2 - 18) + ',' + r1(dy),
          '#38bdf8', 5, ' stroke-linecap="round"');
      }
    }
    return s;
  }

  /** Complete water-pestle beam on a forked support post around pivot (px, py).
   *  deg < 0: pestle down in mortar, scoop tilted up. deg > 0: pestle lifted high, scoop tipped down. */
  function pestle(px, py, opts) {
    opts = opts || {};
    var deg = opts.deg != null ? opts.deg : -12;
    var leftLen = opts.leftLen || 96;
    var rightLen = opts.rightLen || 104;
    var groundY = opts.groundY || 184;
    var mortarX = opts.mortarX != null ? opts.mortarX : (px - leftLen + 6);
    var beamCol = opts.beamCol || WOOD;
    var pestleW = opts.pestleW || 14;
    var pestleH = opts.pestleH || 34;
    var waterFill = opts.waterFill != null ? opts.waterFill : 0;
    var spilling = !!opts.spilling;
    var leaking = !!opts.leaking;
    var scoopX = px + rightLen - 46;
    var scoopW = 50;
    var s = '';

    if (opts.withBase !== false) {
      s += base(opts.baseX || 12, groundY - 22, opts.baseW || 376, 28, opts.splitX || (px + 46));
    }
    if (opts.withMortar !== false) {
      s += mortar(mortarX, groundY, opts.mortarW || 46, opts.mortarH || 32);
    }
    if (opts.roof) {
      s += path('M' + r1(px - leftLen - 22) + ',54 L' + r1(px) + ',28 L' + r1(px + rightLen + 18) + ',54', '#92400e', 5, ' stroke-linecap="round" stroke-linejoin="round"') +
        path('M' + r1(px - leftLen - 16) + ',54 V' + r1(groundY - 22), '#92400e', 3);
    }

    /* Forked support post under pivot */
    s += path('M' + r1(px - 16) + ',' + r1(groundY) + ' L' + r1(px) + ',' + r1(py + 4) +
      ' L' + r1(px + 16) + ',' + r1(groundY), WOOD_DARK, 5, ' stroke-linecap="round" stroke-linejoin="round"');

    /* Rotating beam + pestle head + hollow bevelled scoop */
    s += '<g class="beam" data-deg="' + deg + '" transform="rotate(' + deg + ' ' + r1(px) + ' ' + r1(py) + ')">';
    /* Main wooden beam */
    s += rect(px - leftLen, py - 6, leftLen + rightLen - 44, 12, beamCol, INK, 2, 4);
    /* Pestle head at left end */
    s += rect(px - leftLen + 2, py + 4, pestleW, pestleH, WOOD_DARK, INK, 2, 5, ' class="pestle-head" data-w="' + pestleW + '"');
    /* Hollow scoop at right end with bevelled outer lip like a boat bow */
    s += poly(
      r1(scoopX) + ',' + r1(py - 8) + ' ' +
      r1(scoopX + scoopW + 8) + ',' + r1(py - 8) + ' ' +
      r1(scoopX + scoopW - 4) + ',' + r1(py + 12) + ' ' +
      r1(scoopX) + ',' + r1(py + 12),
      beamCol, INK, 2
    );
    /* Inner cavity of scoop */
    s += poly(
      r1(scoopX + 5) + ',' + r1(py - 6) + ' ' +
      r1(scoopX + scoopW + 1) + ',' + r1(py - 6) + ' ' +
      r1(scoopX + scoopW - 7) + ',' + r1(py + 7) + ' ' +
      r1(scoopX + 5) + ',' + r1(py + 7),
      WOOD_LIGHT, null, 0
    );
    if (waterFill > 0) {
      var wh = Math.max(3, Math.min(12, Math.round(12 * waterFill)));
      var wy = py + 7 - wh;
      s += poly(
        r1(scoopX + 6) + ',' + r1(wy) + ' ' +
        r1(scoopX + scoopW - 2) + ',' + r1(wy) + ' ' +
        r1(scoopX + scoopW - 7) + ',' + r1(py + 7) + ' ' +
        r1(scoopX + 6) + ',' + r1(py + 7),
        SURF, null, 0, ' class="scoop-water"'
      );
    }
    if (leaking) {
      s += dot(scoopX + 20, py + 12, 3, RED);
    }
    s += '</g>';

    /* Axle pin */
    s += dot(px, py, 6, '#e2e8f0', INK, ' class="axle"');

    /* Spilling stream or leak drops in world coordinates */
    var rad = deg * Math.PI / 180;
    if (spilling) {
      var tx = px + (rightLen + 4) * Math.cos(rad);
      var ty = py + (rightLen + 4) * Math.sin(rad);
      s += path('M' + r1(tx) + ',' + r1(ty) + ' Q' + r1(tx + 12) + ',' + r1(ty + 10) + ' ' + r1(tx + 14) + ',' + r1(groundY - 12),
        SURF, 6, ' stroke-linecap="round"') +
        dot(tx + 10, groundY - 14, 3, SURF);
    }
    if (leaking) {
      var lx = px + (rightLen - 26) * Math.cos(rad) - 12 * Math.sin(rad);
      var ly = py + (rightLen - 26) * Math.sin(rad) + 12 * Math.cos(rad);
      s += dot(lx, ly + 10, 3, SURF) + dot(lx + 2, ly + 22, 3, SURF) + dot(lx - 1, ly + 34, 2.5, SURF);
    }
    return s;
  }

  /* ---------- Game 1: Faster, same or slower pounding? Answer sequence: [0, 2, 2, 1, 1, 0] ---------- */
  var RATE_OPTS = [
    q('Nhanh hơn', 'Faster'),
    q('Vẫn thế', 'Stays the same'),
    q('Chậm hơn', 'Slower')
  ];
  var RATE = [
    {
      id: 'r1', game: 'rate', kind: 'light', answer: 0, opts: RATE_OPTS,
      tag: q('đầu chày nhẹ hơn chút', 'slightly lighter pestle'),
      ask: q('So với cối chuẩn, người thợ thay đầu chày nhẹ hơn một chút, dòng nước vừa phải vẫn giữ nguyên.',
        'Compared with the standard pestle, the head is slightly lighter while the moderate stream stays the same.'),
      why: q('Chày nhẹ hơn nên máng chỉ cần ít nước hơn để nhấc đòn lên. Máng chóng đủ nước nên số nhịp mỗi phút tăng.',
        'A lighter pestle needs less water in the scoop to lift it. Filling takes less time, so beats per minute rise.')
    },
    {
      id: 'r2', game: 'rate', kind: 'leak', answer: 2, opts: RATE_OPTS,
      tag: q('đáy máng rò lỗ nhỏ', 'small leak in scoop'),
      ask: q('Đáy máng hứng nước bị nứt một lỗ nhỏ làm nước rò bớt ra ngoài trong lúc đang hứng nước vào.',
        'A small crack in the scoop bottom lets water leak out while the stream is filling it.'),
      why: q('Nước vào bị rò bớt nên máng lâu đầy tới mức nhấc chày, làm số nhịp mỗi phút chậm hơn.',
        'Leaking water makes the scoop take longer to reach the lift level, so pounding becomes slower.')
    },
    {
      id: 'r3', game: 'rate', kind: 'half', answer: 2, opts: RATE_OPTS,
      tag: q('nước vào yếu còn nửa', 'water flow cut in half'),
      ask: q('Dòng nước dẫn vào máng yếu đi chỉ còn một nửa so với cối chuẩn, các bộ phận khác giữ nguyên.',
        'Water flow into the scoop drops to half the standard rate while every part stays unchanged.'),
      why: q('Mỗi giây có ít nước chảy vào hơn nên máng mất nhiều thời gian hơn mới đầy, cối giã chậm hơn.',
        'Less water enters each second, so the scoop takes longer to fill and the pestle pounds slower.')
    },
    {
      id: 'r4', game: 'rate', kind: 'paint', answer: 1, opts: RATE_OPTS,
      tag: q('sơn thân đòn màu khác', 'repainted wooden beam'),
      ask: q('Người nhà sơn lại thân đòn gỗ sang màu xanh bằng lớp sơn rất mỏng, không làm đổi khối lượng đòn.',
        'The family brushes a very thin green coat of paint onto the wooden beam without changing its mass.'),
      why: q('Màu sơn không làm đổi lực hai bên hay tốc độ nước vào nên số nhịp giã mỗi phút vẫn thế.',
        'Paint changes neither the forces nor the inflow rate, so the pounding rate stays the same.')
    },
    {
      id: 'r5', game: 'rate', kind: 'roof', answer: 1, opts: RATE_OPTS,
      tag: q('lợp mái lều trên cối', 'shed roof built above'),
      ask: q('Bà con dựng thêm mái lều che mưa nắng bên trên cối nước, tách rời hẳn, không chạm đòn hay dòng nước.',
        'Builders add a small shed roof above the pestle, completely separate from the beam and the stream.'),
      why: q('Mái lều không đụng vào đòn và không đổi dòng nước nên chu kì giã không đổi, số nhịp vẫn thế.',
        'The separate roof touches neither beam nor water, so the cycle is unchanged and the rate stays the same.')
    },
    {
      id: 'r6', game: 'rate', kind: 'far', answer: 0, opts: RATE_OPTS,
      tag: q('dời máng xa trục hơn', 'scoop farther from axle'),
      ask: q('Người thợ đặt đầu máng nhích ra xa trục hơn một chút, giữ nguyên đầu chày và dòng nước vào.',
        'The builder places the scoop slightly farther from the axle while keeping the pestle and stream flow unchanged.'),
      why: q('Đầu máng vươn xa trục hơn giúp ít nước hơn đã bật nổi đòn lên, máng chóng đủ nước nên giã nhanh hơn.',
        'A scoop placed farther out needs less water to tip the beam, so it fills sooner and pounds faster.')
    }
  ];

  /* ---------- Game 2: What does this clue tell? Answer sequence: [2, 0, 0, 1, 1, 2] ---------- */
  var CLUE = [
    {
      id: 'c1', game: 'clue', kind: 'spill', answer: 2,
      tag: q('máng chúc, nước đổ ra', 'scoop tips, water spills'),
      resTag: q('C. chày sắp giáng xuống', 'C. pestle about to drop'),
      ask: q('Nhìn hình lúc đầu chày đang ở trên cao, máng chúc xuống và nước tràn hết ra ngoài. Ngay sau lúc này chuyện gì xảy ra?',
        'In this frame the pestle is high up, the scoop dips down and water pours out. What happens right after this moment?'),
      opts: [
        q('A. Chày còn tiếp tục nâng cao thêm nữa vì máng đã hạ thấp', 'A. The pestle climbs higher because the scoop dipped low'),
        q('B. Đòn gỗ đứng yên ở tư thế nghiêng cho tới hết đêm', 'B. The beam stays frozen at this angle all night'),
        q('C. Đầu máng nhẹ đi nên đòn bật về, chày giáng xuống cối', 'C. The lighter scoop swings back and the pestle strikes')
      ],
      why: q('Khi nước đổ ra ngoài, đầu máng nhẹ hẳn nên phía chày kéo đòn quay ngược lại để giáng xuống cối.',
        'Once water spills out, the scoop gets much lighter and the pestle side pulls the beam back to strike.')
    },
    {
      id: 'c2', game: 'clue', kind: 'rising', answer: 0,
      tag: q('máng hạ, chày vừa nhấc', 'scoop dips, pestle lifts'),
      resTag: q('A. moment máng lớn hơn', 'A. scoop moment is larger'),
      ask: q('Mũi tên xanh cho thấy đầu máng đang hạ xuống còn đầu chày vừa nhấc khỏi cối. So sánh moment lực hai bên trục lúc này?',
        'The blue arrows show the scoop dipping down as the pestle lifts off the mortar. How do the two moments compare right now?'),
      opts: [
        q('A. Moment phía máng nước lớn hơn moment phía đầu chày', 'A. The scoop side’s moment is larger than the pestle’s'),
        q('B. Moment phía đầu chày lớn hơn moment phía máng nước', 'B. The pestle side’s moment is larger than the scoop’s'),
        q('C. Moment của cả hai bên đều đang bằng đúng số không', 'C. Both sides have moments equal to zero right now')
      ],
      why: q('Đòn nghiêng hạ xuống phía nào thì phía đó đang có moment làm quay lớn hơn phía còn lại.',
        'Whichever side tilts downward has the larger turning moment around the axle than the other side.')
    },
    {
      id: 'c3', game: 'clue', kind: 'bevel', answer: 0,
      tag: q('miệng máng vát nghiêng', 'bevelled scoop rim'),
      resTag: q('A. nước thoát ra nhanh', 'A. water pours out fast'),
      ask: q('Người thợ đẽo mặt ngoài đầu máng vát nghiêng như mũi thuyền thay vì thành thẳng đứng. Thiết kế này nhằm mục đích gì?',
        'Builders bevel the scoop’s outer rim like a boat bow instead of cutting it straight up. Why shape it that way?'),
      opts: [
        q('A. Khi máng nghiêng, nước đổ thoát ra ngoài nhanh và gọn', 'A. When tipped, water slides out quickly and cleanly'),
        q('B. Máng chứa được lượng nước nhiều gấp đôi máng thành đứng', 'B. It holds twice as much water as a straight-walled scoop'),
        q('C. Gỗ bớt thấm nước nên đầu máng giữ nguyên màu sáng hơn', 'C. The wood stays drier so the scoop keeps a lighter colour')
      ],
      why: q('Miệng máng vát nghiêng giúp nước trượt thoát nhanh mỗi khi máng chúc xuống để đòn bật về đều nhịp.',
        'A bevelled outer lip lets water pour out quickly when tipped so the beam swings back steadily.')
    },
    {
      id: 'c4', game: 'clue', kind: 'mount', answer: 1,
      tag: q('trục gác trên cọc chắc', 'axle on sturdy posts'),
      resTag: q('B. điểm tựa vững chắc', 'B. sturdy fixed pivot'),
      ask: q('Hai cọc đỡ trục của cối nước luôn được đóng sâu xuống bờ đất chắc và giữ trục nằm yên. Vì sao phải làm chắc như vậy?',
        'The two posts holding the axle are driven deep into firm ground to keep the axle steady. Why must they be so sturdy?'),
      opts: [
        q('A. Để tăng thêm cánh tay đòn cho cả hai đầu thân gỗ', 'A. To lengthen the lever arm of both ends at once'),
        q('B. Để tạo điểm tựa vững chắc cho thân gỗ nặng quay đều', 'B. To give the heavy wooden beam a firm pivot to rock on'),
        q('C. Để nâng hẳn chiếc cối gạo lên ngang tầm đầu máng', 'C. To lift the rice mortar up level with the scoop')
      ],
      why: q('Thân gỗ dài vài mét nhấp nhô suốt đêm dồn lực rất lớn xuống gối đỡ, nên trục phải gác thật vững.',
        'A beam metres long rocking all night pushes hard on its mounts, so the pivot posts must stay solid.')
    },
    {
      id: 'c5', game: 'clue', kind: 'energy', answer: 1,
      tag: q('nước đổ từ trên cao', 'water falls from above'),
      resTag: q('B. năng lượng từ nước', 'B. energy from water'),
      ask: q('Máng dẫn nước luôn đặt dốc từ khúc suối cao hơn chảy xuống đầu máng cối ở thấp hơn. Điều này cho biết gì?',
        'The feeder chute always slopes down from a higher part of the stream to the lower scoop. What does this show?'),
      opts: [
        q('A. Thân gỗ tự tích sẵn sức bật để chạy không cần dòng chảy', 'A. The wooden beam stores its own power without any flow'),
        q('B. Dòng nước chảy từ cao xuống cấp năng lượng cho cối chạy', 'B. Water flowing downhill supplies energy to run the pestle'),
        q('C. Đặt dốc chỉ để gạn cát sỏi, không liên quan đến sức giã', 'C. The slope only strains sand and has no role in pounding')
      ],
      why: q('Dòng nước chảy từ chỗ cao xuống chỗ thấp truyền năng lượng làm nghiêng đòn và nâng đầu chày lên.',
        'Water flowing from higher to lower ground transfers energy to tip the beam and lift the pestle.')
    },
    {
      id: 'c6', game: 'clue', kind: 'rest', answer: 2,
      tag: q('máng rỗng, chày nằm thấp', 'empty scoop, pestle down'),
      resTag: q('C. phía chày moment lớn', 'C. pestle moment larger'),
      ask: q('Lúc đầu máng đang rỗng, đầu chày nằm gọn trong cối còn đầu máng chổng lên cao. Vì sao tư thế nghỉ lại như vậy?',
        'While the scoop is empty, the pestle rests inside the mortar and the scoop points up. Why does it rest this way?'),
      opts: [
        q('A. Đầu máng khoét rỗng nên không chịu tác dụng trọng lực', 'A. A hollowed scoop feels no pull of gravity at all'),
        q('B. Trục gỗ bị kẹt cứng nên đầu máng không bao giờ hạ xuống', 'B. The wooden axle is jammed so the scoop cannot dip'),
        q('C. Khi máng rỗng, moment phía chày lớn hơn phía đầu máng', 'C. With an empty scoop, the pestle side’s moment is larger')
      ],
      why: q('Chưa có nước thì phía gắn chày tạo moment lớn hơn phía máng rỗng nên kéo chày nằm xuống trong cối.',
        'Without water, the pestle side has a larger moment than the empty scoop and holds the pestle down.')
    }
  ];

  var GAMES = [
    {
      id: 'rate', task: 'p8wp-t1',
      name: q('Cối giã nhanh hay chậm?', 'Faster or slower pounding?'),
      rule: q('Một cối chuẩn chạy tốt với dòng nước vừa phải, chày vẫn xuống tới cối. Mỗi tình huống giả sử đổi đúng một thứ. Con đoán số nhịp mỗi phút nhanh hơn, vẫn thế hay chậm hơn.',
        'A standard pestle runs well in moderate flow and still strikes the mortar. Each made-up case changes one thing. Guess if beats per minute are faster, the same or slower.'),
      cases: RATE
    },
    {
      id: 'clue', task: 'p8wp-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Quan sát dấu hiệu trên hình cối nước, con chọn ý A, B hay C đúng nhất.',
        'Look at the clue on the water-pestle picture and pick the best answer A, B or C.'),
      cases: CLUE
    }
  ];

  var NEED = 4;

  function rateBar(ans) {
    var col = ans === 0 ? GREEN : ans === 1 ? BLUE : RED;
    var h = ans === 0 ? 84 : ans === 1 ? 52 : 22;
    var y = 136 - h;
    return rect(336, 42, 34, 96, '#ffffff', '#64748b', 2, 6) +
      rect(340, y, 26, h, col, null, 0, 4, ' class="ratebar" data-h="' + h + '"');
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'rate') {
      var pOpts = { deg: -10, leftLen: 92, rightLen: 96, groundY: 184, waterFill: 0.45, splitX: 222 };
      var flow = 2;
      if (c.kind === 'light') pOpts.pestleW = 9;
      if (c.kind === 'leak') pOpts.leaking = true;
      if (c.kind === 'half') flow = 1;
      if (c.kind === 'paint') pOpts.beamCol = '#15803d';
      if (c.kind === 'roof') pOpts.roof = true;
      if (c.kind === 'far') pOpts.rightLen = 114;
      var chuteX = c.kind === 'far' ? 304 : 286;
      s += chute(chuteX + 26, 46, chuteX, 60, flow, 102);
      s += pestle(174, 126, pOpts);
      if (!done) {
        s += KL.svg.t(356, 102, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 220, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        s += '<g class="found" data-ans="' + c.answer + '">' + rateBar(c.answer) + '</g>';
        var resCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
        s += KL.svg.t(200, 220, RATE_OPTS[c.answer].vi, RATE_OPTS[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: clue */
    if (c.kind === 'spill') {
      s += chute(304, 46, 272, 62, 1, 140);
      s += pestle(164, 124, { deg: 18, leftLen: 88, rightLen: 96, groundY: 184, waterFill: 0.35, spilling: true, splitX: 210 });
    } else if (c.kind === 'rising') {
      s += chute(304, 46, 272, 62, 2, 114);
      s += pestle(164, 124, { deg: 6, leftLen: 88, rightLen: 96, groundY: 184, waterFill: 0.9, splitX: 210 });
      s += KL.svg.arrow(56, 122, 56, 76, BLUE, 5) + KL.svg.arrow(266, 94, 266, 138, BLUE, 5);
    } else if (c.kind === 'bevel') {
      /* Close-up of bevelled scoop lip */
      s += rect(34, 96, 100, 28, WOOD, INK, 2, 4);
      s += poly('126,90 256,90 222,138 126,138', WOOD, INK, 2);
      s += poly('136,94 240,94 214,126 136,126', WOOD_LIGHT, null, 0);
      s += poly('138,108 228,108 214,126 138,126', SURF, null, 0);
      s += path('M258,90 L224,138', RED, 5, ' stroke-linecap="round"');
      s += KL.svg.arrow(266, 128, 246, 114, RED, 4);
    } else if (c.kind === 'mount') {
      s += pestle(164, 122, { deg: -8, leftLen: 86, rightLen: 94, groundY: 184, waterFill: 0.3, splitX: 210 });
      s += '<circle cx="164" cy="146" r="34" fill="none" stroke="' + RED + '" stroke-width="3" stroke-dasharray="5 4"/>';
    } else if (c.kind === 'energy') {
      s += poly('228,74 304,74 304,184 206,184', '#d6d3d1', LINE, 2);
      s += chute(300, 44, 252, 68, 2, 106);
      s += pestle(148, 126, { deg: -10, leftLen: 82, rightLen: 88, groundY: 184, waterFill: 0.6, splitX: 196 });
      s += KL.svg.arrow(278, 34, 246, 50, BLUE, 4);
    } else {
      s += chute(304, 46, 272, 62, 1, 96);
      s += pestle(164, 124, { deg: -14, leftLen: 88, rightLen: 96, groundY: 184, waterFill: 0, splitX: 210 });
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
    KL.ui.addStyle('p8-water-pestle-w', '.p8wp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8wp .wk-seg{flex-wrap:wrap}.p8wp .wk-seg button{min-height:46px;min-width:48px}.p8wp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8wp'), redraw = [];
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
      alt: q('Hình cối giã gạo nước cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Picture of the water pestle for the chosen case. The result shows only after the guess.')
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
    marks: marks, RATE: RATE, CLUE: CLUE, GAMES: GAMES, NEED: NEED,
    draw: {
      r1: r1, path: path, rect: rect, poly: poly, dot: dot,
      base: base, mortar: mortar, chute: chute, pestle: pestle,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('p8-water-pestle/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
