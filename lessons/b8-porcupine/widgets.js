/* Widget for b8-porcupine: (1) whether camera traps record fewer than 10, about the same,
 * or more than 10 porcupine sightings per month after one change from a supposed sample forest
 * (10 sightings per month): changing notebook cover colour, filling in all rock dens, loose dogs
 * roaming the forest every night, adding more fruit-dropping trees, adding more rock crevices
 * for shelter, repainting the forest gate sign; (2) reading six real-world clues about porcupines
 * (black-and-white banded quills visible at night, parallel incisor gnaw marks on tree bark,
 * photos taken only after dark, fresh soil pushed out before a burrow, gnawed bone inside a den,
 * quills stuck in a leopard's snout).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|km|g|lần|đêm|tháng|máy|câu|con|cây|giây|lượt|phút|giờ)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|km|g|times?|nights?|months?|cams?|cameras?|cases?|porcupines?|trees?|seconds?|rounds?|minutes?|hours?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    NIGHT = '#1e293b', SKY = '#e0f2fe', MOON = '#fef08a',
    GROUND = '#d6b38c', GROUND_DARK = '#78350f', BARK = '#78350f', DEN = '#451a03',
    GREEN = '#15803d', CANOPY = '#166534', LEAF = '#22c55e',
    BODY = '#3b2f2f', LEO = '#f59e0b', SPOT = '#78350f',
    RED = '#dc2626', BLUE = '#1d4ed8', SURF = '#0284c7', AMBER = '#d97706';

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

  /** Porcupine: round dark-brown body, short head, 4 short legs, long black-and-white banded quills
   *  ALWAYS attached to the rear half of its back, short tail. Never flying quills!
   *  opts: { flip, raised, rattle } */
  function porcupine(cx, cy, s, opts) {
    var k = s || 1, o = opts || {}, dir = o.flip ? -1 : 1;
    var out = '';
    /* Quills on the rear half of back (attached to body) */
    var angles = o.raised ? [-155, -135, -118, -100, -82, -65] : [-168, -156, -144, -132, -120];
    angles.forEach(function (deg, idx) {
      var rad = deg * Math.PI / 180;
      var bx = cx - dir * (2 + idx * 2.2) * k;
      var by = cy - 4 * k;
      var len = (o.raised ? 24 : 20) * k;
      var ex = bx + dir * Math.cos(rad) * len;
      var ey = by + Math.sin(rad) * len;
      var mx = bx + dir * Math.cos(rad) * (len * 0.55);
      var my = by + Math.sin(rad) * (len * 0.55);
      out += path('M' + r1(bx) + ',' + r1(by) + ' L' + r1(ex) + ',' + r1(ey), '#1e293b', r1(2.8 * k), ' stroke-linecap="round"') +
        path('M' + r1(mx) + ',' + r1(my) + ' L' + r1(ex) + ',' + r1(ey), '#ffffff', r1(1.8 * k), ' stroke-linecap="round"') +
        path('M' + r1(bx + dir * Math.cos(rad) * (len * 0.82)) + ',' + r1(by + Math.sin(rad) * (len * 0.82)) + ' L' + r1(ex) + ',' + r1(ey), '#0f172a', r1(1.8 * k), ' stroke-linecap="round"');
    });
    /* Short tail with rattle lines if raised/rattle */
    out += path('M' + r1(cx - dir * 13 * k) + ',' + r1(cy + 3 * k) + ' L' + r1(cx - dir * 20 * k) + ',' + r1(cy + 1 * k), '#1e293b', r1(3 * k), ' stroke-linecap="round"');
    if (o.rattle) {
      out += path(
        'M' + r1(cx - dir * 24 * k) + ',' + r1(cy - 4 * k) + ' Q' + r1(cx - dir * 27 * k) + ',' + r1(cy + 1 * k) + ' ' + r1(cx - dir * 24 * k) + ',' + r1(cy + 6 * k) +
        ' M' + r1(cx - dir * 28 * k) + ',' + r1(cy - 6 * k) + ' Q' + r1(cx - dir * 32 * k) + ',' + r1(cy + 1 * k) + ' ' + r1(cx - dir * 28 * k) + ',' + r1(cy + 8 * k),
        AMBER, r1(1.8 * k), ' stroke-linecap="round"'
      );
    }
    /* Four short legs */
    [-9, -3, 4, 10].forEach(function (lx) {
      out += rect(cx + dir * lx * k - 2 * k, cy + 7 * k, 4 * k, 7 * k, '#292524', INK, r1(0.9 * k), r1(1.5 * k));
    });
    /* Round dark-brown body */
    out += oval(cx, cy, 15 * k, 10.5 * k, BODY, INK);
    /* Short head & ear & eye */
    var hx = cx + dir * 14 * k, hy = cy + 1 * k;
    out += oval(hx, hy, 7.5 * k, 5.8 * k, BODY, INK) +
      dot(hx - dir * 2 * k, hy - 5 * k, 2.2 * k, '#57534e', INK) +
      dot(hx + dir * 2.4 * k, hy - 1.2 * k, 1.3 * k, '#ffffff') +
      dot(hx + dir * 7 * k, hy + 0.5 * k, 1.5 * k, INK);
    return out;
  }

  /** Leopard: four-legged yellow animal with dark brown spots. opts: { flip, quillsOnNose } */
  function leopard(cx, cy, s, opts) {
    var k = s || 1, o = opts || {}, dir = o.flip ? -1 : 1;
    var out = '';
    /* Tail */
    out += path('M' + r1(cx - dir * 16 * k) + ',' + r1(cy - 2 * k) + ' Q' + r1(cx - dir * 26 * k) + ',' + r1(cy - 10 * k) + ' ' + r1(cx - dir * 24 * k) + ',' + r1(cy + 2 * k), LEO, r1(3.4 * k), ' stroke-linecap="round"');
    /* Four legs */
    [-12, -6, 6, 12].forEach(function (lx) {
      out += rect(cx + dir * lx * k - 2.2 * k, cy + 6 * k, 4.4 * k, 12 * k, LEO, SPOT, r1(1 * k), r1(1.8 * k));
    });
    /* Body + spots */
    out += oval(cx, cy, 18 * k, 9 * k, LEO, SPOT);
    [[-8, -2], [-2, 2], [4, -3], [9, 2], [-4, -4]].forEach(function (p) {
      out += dot(cx + dir * p[0] * k, cy + p[1] * k, 2 * k, SPOT);
    });
    /* Head */
    var hx = cx + dir * 18 * k, hy = cy - 4 * k;
    out += dot(hx - dir * 3 * k, hy - 6 * k, 2.5 * k, LEO, SPOT) +
      oval(hx, hy, 7.5 * k, 6.2 * k, LEO, SPOT) +
      dot(hx + dir * 2.5 * k, hy - 1.5 * k, 1.3 * k, INK) +
      dot(hx + dir * 6.5 * k, hy + 1 * k, 1.6 * k, SPOT);
    if (o.quillsOnNose) {
      /* Short quills stuck on snout (no blood) */
      out += path('M' + r1(hx + dir * 6 * k) + ',' + r1(hy + 1 * k) + ' L' + r1(hx + dir * 14 * k) + ',' + r1(hy - 2 * k) +
        ' M' + r1(hx + dir * 6 * k) + ',' + r1(hy + 2 * k) + ' L' + r1(hx + dir * 14 * k) + ',' + r1(hy + 4 * k),
        '#ffffff', r1(2 * k), ' stroke-linecap="round"') +
        path('M' + r1(hx + dir * 10 * k) + ',' + r1(hy - 0.5 * k) + ' L' + r1(hx + dir * 14 * k) + ',' + r1(hy - 2 * k) +
        ' M' + r1(hx + dir * 10 * k) + ',' + r1(hy + 3 * k) + ' L' + r1(hx + dir * 14 * k) + ',' + r1(hy + 4 * k),
        '#0f172a', r1(2 * k), ' stroke-linecap="round"');
    }
    return out;
  }

  /** Camera trap: green box strapped to a tree trunk */
  function cameraTrap(tx, ty, s, faceRight) {
    var k = s || 1, dir = faceRight === false ? -1 : 1;
    var bx = dir > 0 ? tx + 4 * k : tx - 22 * k;
    return rect(tx - 6 * k, ty - 28 * k, 12 * k, 64 * k, BARK, INK, r1(1.3 * k), r1(2 * k)) +
      rect(tx - 7 * k, ty - 6 * k, 14 * k, 4 * k, '#334155', null, 0, 1) +
      rect(bx, ty - 12 * k, 18 * k, 24 * k, GREEN, INK, r1(1.4 * k), r1(3 * k)) +
      dot(bx + (dir > 0 ? 13 : 5) * k, ty - 2 * k, 4 * k, '#0f172a', '#94a3b8') +
      dot(bx + (dir > 0 ? 13 : 5) * k, ty - 2 * k, 1.5 * k, '#38bdf8');
  }

  /** Den: dark brown hollow under tree roots */
  function forestDen(cx, cy, s) {
    var k = s || 1;
    return rect(cx - 10 * k, cy - 38 * k, 20 * k, 32 * k, BARK, INK, r1(1.4 * k), r1(3 * k)) +
      dot(cx - 14 * k, cy - 42 * k, 14 * k, CANOPY, INK) +
      dot(cx + 14 * k, cy - 42 * k, 14 * k, CANOPY, INK) +
      dot(cx, cy - 52 * k, 16 * k, GREEN, INK) +
      '<path d="M' + r1(cx - 20 * k) + ',' + r1(cy + 8 * k) + ' Q' + r1(cx) + ',' + r1(cy - 18 * k) + ' ' + r1(cx + 20 * k) + ',' + r1(cy + 8 * k) + ' Z" fill="' + DEN + '" stroke="' + INK + '" stroke-width="' + r1(1.5 * k) + '"/>';
  }

  function moonIcon(cx, cy, r) {
    return dot(cx, cy, r || 11, MOON, '#eab308');
  }

  function dogIcon(cx, cy, s, flip) {
    var k = s || 1, dir = flip ? -1 : 1;
    return rect(cx - dir * 10 * k - 2 * k, cy + 4 * k, 3.6 * k, 9 * k, '#92400e', INK, 1, 1) +
      rect(cx + dir * 6 * k - 2 * k, cy + 4 * k, 3.6 * k, 9 * k, '#92400e', INK, 1, 1) +
      oval(cx, cy, 13 * k, 7 * k, '#b45309', INK) +
      oval(cx + dir * 13 * k, cy - 4 * k, 6 * k, 5 * k, '#b45309', INK) +
      dot(cx + dir * 15 * k, cy - 5 * k, 1.2 * k, INK);
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: More or fewer porcupine sightings? Answer places: [1, 0, 0, 2, 2, 1] ---------- */
  var CAM_OPTS = [
    q('Ít hơn 10 lần', 'Fewer than 10'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn 10 lần', 'More than 10')
  ];
  function sCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'sight', kind: kind, tag: tag, keys: [0, 1, 2], opts: CAM_OPTS, answer: answer, ask: ask, why: why };
  }
  var SIGHT_CASES = [
    sCase('s1', 'notebook', q('đổi màu sổ ghi', 'new notebook colour'), 1,
      q('Giả sử khu rừng mẫu có máy chụp ảnh tự động ghi được nhím 10 lần mỗi tháng. Nếu người ghi chép đổi màu bìa cuốn sổ ghi thì số lần ghi được ra sao?',
        'Suppose camera traps in a sample forest record porcupines 10 times a month. If the recorder changes notebook cover colour, how does the count change?'),
      q('Vẫn khoảng 10 lần (giả sử): màu bìa cuốn sổ không làm đổi môi trường sống của nhím.',
        'Still about 10 times (supposed): notebook colour does not change porcupine habitat.')),
    sCase('s2', 'fillDens', q('lấp hết hốc trú', 'all dens filled in'), 0,
      q('Giả sử khu rừng mẫu ghi được nhím 10 lần mỗi tháng. Nếu các hang và hốc đá nơi nhím trú ban ngày bị lấp hết thì số lần ghi được ra sao?',
        'Suppose the sample forest records porcupines 10 times a month. If all daytime dens and rock crevices are filled in, how does the count change?'),
      q('Còn ít hơn 10 lần (giả sử): mất nơi trú ban ngày khiến nhím bỏ đi nơi khác.',
        'Fewer than 10 times (supposed): losing daytime shelter drives porcupines away.')),
    sCase('s3', 'looseDogs', q('chó thả rông đêm', 'loose dogs at night'), 0,
      q('Giả sử khu rừng mẫu ghi được nhím 10 lần mỗi tháng. Nếu chó thả rông chạy khắp khu rừng mỗi đêm thì số lần ghi được nhím ra sao?',
        'Suppose the sample forest records porcupines 10 times a month. If loose dogs roam the forest every night, how does the count change?'),
      q('Còn ít hơn 10 lần (giả sử): bị quấy phá mỗi đêm khiến nhím tránh xa khu vực đó.',
        'Fewer than 10 times (supposed): nightly disturbance pushes porcupines out of the area.')),
    sCase('s4', 'moreFruit', q('thêm cây quả rụng', 'more fruit trees'), 2,
      q('Giả sử khu rừng mẫu ghi được nhím 10 lần mỗi tháng. Nếu khu rừng có thêm nhiều cây cho quả rụng và rễ củ thì số lần ghi được ra sao?',
        'Suppose the sample forest records porcupines 10 times a month. If more trees drop fruit and roots grow nearby, how does the count change?'),
      q('Tăng lên hơn 10 lần (giả sử): thêm thức ăn kéo nhiều nhím tới kiếm ăn hơn.',
        'More than 10 times (supposed): extra food draws more porcupines to forage.')),
    sCase('s5', 'moreRocks', q('thêm hốc đá trú', 'more rock crevices'), 2,
      q('Giả sử khu rừng mẫu ghi được nhím 10 lần mỗi tháng. Nếu khu rừng có thêm nhiều hốc đá kín đáo để trú ban ngày thì số lần ghi được ra sao?',
        'Suppose the sample forest records porcupines 10 times a month. If more sheltered rock crevices are available for daytime rest, how does the count change?'),
      q('Tăng lên hơn 10 lần (giả sử): thêm nơi trú an toàn giúp giữ được nhiều nhím hơn.',
        'More than 10 times (supposed): extra safe shelter supports more porcupines.')),
    sCase('s6', 'gateSign', q('sơn bảng cổng rừng', 'repaint gate sign'), 1,
      q('Giả sử khu rừng mẫu ghi được nhím 10 lần mỗi tháng. Nếu người ta chỉ sơn lại tấm bảng tên ở cổng rừng thì số lần ghi được ra sao?',
        'Suppose the sample forest records porcupines 10 times a month. If staff only repaint the name sign at the forest gate, how does the count change?'),
      q('Vẫn khoảng 10 lần (giả sử): sơn lại bảng ở cổng không đổi thức ăn hay chỗ trú của nhím.',
        'Still about 10 times (supposed): repainting the gate sign changes neither food nor shelter.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [0, 1, 1, 2, 2, 0] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['warnBand', q('báo kẻ thù tránh', 'warns predators')],
      ['hideLeaf', q('lẫn vô lá xanh', 'blends with leaves')],
      ['keepWarm', q('giữ ấm trời lạnh', 'keeps body warm')]
    ], 0,
      q('Gai nhím có khoang trắng đen rất dễ thấy trong đêm tối. Dấu này nói lên điều gì?',
        'Porcupine quills have black-and-white bands that stand out in the dark. What does this clue say?'),
      q('Khoang trắng đen nổi bật trong đêm giúp báo trước cho kẻ thù biết mà tránh (Ý A).',
        'Bold black-and-white bands stand out at night to warn predators to stay back (Choice A).')),
    cCase('u2', [
      ['clawMark', q('vết móng vuốt cào', 'claw scratch marks')],
      ['rodentBark', q('thú bộ gặm nhấm', 'a rodent gnawed it')],
      ['windCrack', q('gió làm nứt vỏ', 'wind split bark')]
    ], 1,
      q('Trên vỏ cây gần gốc có nhiều vết hai răng cửa gặm song song đều nhau. Dấu này nói lên điều gì?',
        'Tree bark near the base shows neat parallel marks from two front incisors. What does this clue say?'),
      q('Vết hai răng cửa gặm song song trên vỏ cây cho thấy đó là thú thuộc bộ gặm nhấm (Ý B).',
        'Parallel incisor marks on bark show the animal belongs to the rodent order (Choice B).')),
    cCase('u3', [
      ['sleepNight', q('ngủ say ban đêm', 'sleeps all night')],
      ['nightFeed', q('kiếm ăn ban đêm', 'forages at night')],
      ['brokenDay', q('máy chỉ chạy đêm', 'cam runs at night')]
    ], 1,
      q('Xem lại thẻ nhớ máy chụp chạy cả ngày lẫn đêm, thấy ảnh nhím toàn chụp sau khi trời tối. Dấu này nói gì?',
        'Checking a day-and-night camera card, every porcupine photo was taken after dark. What does this clue say?'),
      q('Nhím ngủ trong hang ban ngày và chỉ ra ngoài kiếm ăn vào ban đêm (Ý B).',
        'Porcupines rest in dens by day and come out to forage at night (Choice B).')),
    cCase('u4', [
      ['rainWash', q('mưa cuốn đất tới', 'rain washed soil')],
      ['treeGrow', q('rễ cây đẩy đất', 'roots pushed soil')],
      ['digBurrow', q('nhím vừa đào hang', 'porcupine dug den')]
    ], 2,
      q('Dưới gốc cây trong rừng có một ụ đất mới đùn ra ngay trước cửa một cái hốc tối. Dấu này nói gì?',
        'Under tree roots in the forest, fresh loose soil is piled right outside a dark hollow. What does this clue say?'),
      q('Đất mới đùn ra trước cửa hốc là dấu hiệu nhím đã đào hang làm chỗ trú (Ý C).',
        'Freshly pushed soil outside a hollow shows a porcupine dug a den for shelter (Choice C).')),
    cCase('u5', [
      ['ateMeat', q('nhím săn thú ăn', 'hunts for meat')],
      ['playBone', q('nhím tha đồ chơi', 'kept as a toy')],
      ['gnawMineral', q('gặm lấy khoáng', 'gnaws for minerals')]
    ], 2,
      q('Trong cửa hang nhím có một khúc xương cũ chi chít vết răng gặm nhẵn. Dấu này nói lên điều gì?',
        'Inside a porcupine den lies an old bone covered in smooth gnaw marks. What does this clue say?'),
      q('Nhím ăn thực vật nhưng thỉnh thoảng gặm xương cũ để lấy thêm chất khoáng (Ý C).',
        'Porcupines eat plants yet sometimes gnaw old bones to get extra minerals (Choice C).')),
    cCase('u6', [
      ['touchedIt', q('đã chạm vô nhím', 'touched porcupine')],
      ['shotFar', q('bị bắn từ rất xa', 'shot from far away')],
      ['ateQuill', q('nhặt gai rụng ăn', 'ate fallen quills')]
    ], 0,
      q('Người ta chụp được cảnh trên mõm một con báo còn dính mấy cái gai khoang trắng đen. Dấu này nói gì?',
        'A photo shows a leopard with several black-and-white quills stuck in its snout. What does this clue say?'),
      q('Gai không phóng đi xa được; gai dính trên mõm cho thấy con báo đã chạm trực tiếp vô con nhím (Ý A).',
        'Quills cannot be shot from afar; quills in its snout show the leopard made direct contact (Choice A).'))
  ];

  var GAMES = [
    {
      id: 'sight', task: 'b8ca-t1',
      name: q('Gặp nhím nhiều hơn hay ít hơn?', 'More or fewer sightings?'),
      rule: q('Mỗi câu giả sử đổi đúng một thứ so với khu rừng mẫu (máy ghi được nhím 10 lần mỗi tháng). Con đoán số lần ghi được đổi ra sao.',
        'Each case changes one thing from a supposed sample forest (10 porcupine sightings per month). Guess how the sighting count changes.'),
      cases: SIGHT_CASES
    },
    {
      id: 'clue', task: 'b8ca-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc từng dấu vết thật ngoài rừng liên quan tới loài nhím rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each real forest clue about porcupines, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawSightEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the change, NEVER the outcome */
    var bg = (kind === 'looseDogs') ? NIGHT : SKY;
    var s = rect(18, 18, 164, 144, bg, LINE, 2, 10) +
      rect(20, 126, 160, 34, GROUND, null, 0, 6);
    if (kind === 'notebook') {
      s += rect(52, 46, 38, 52, '#3b82f6', INK, 1.8, 4) +
        KL.svg.arrow(94, 72, 114, 72, SURF, 3.6) +
        rect(118, 46, 38, 52, '#ef4444', INK, 1.8, 4);
    } else if (kind === 'fillDens') {
      s += forestDen(96, 120, 0.95) +
        oval(96, 122, 18, 10, '#94a3b8', INK) +
        dot(86, 120, 6, '#cbd5e1', INK) + dot(104, 120, 6, '#cbd5e1', INK);
    } else if (kind === 'looseDogs') {
      s += moonIcon(154, 42, 10) +
        dogIcon(66, 116, 0.9, false) +
        dogIcon(132, 118, 0.85, true);
    } else if (kind === 'moreFruit') {
      s += rect(74, 78, 14, 50, BARK, INK, 1.4, 2) +
        dot(81, 64, 24, GREEN, INK) +
        dot(72, 60, 4, '#ef4444') + dot(90, 66, 4, '#ef4444') +
        dot(62, 128, 4.5, '#ef4444', INK) + dot(106, 130, 4.5, '#ef4444', INK) + dot(134, 128, 4.5, '#f59e0b', INK);
    } else if (kind === 'moreRocks') {
      s += oval(64, 112, 28, 22, '#94a3b8', INK) +
        oval(64, 122, 12, 10, DEN, INK) +
        oval(130, 112, 28, 22, '#94a3b8', INK) +
        oval(130, 122, 12, 10, DEN, INK);
    } else if (kind === 'gateSign') {
      s += path('M68,128 V70 M132,128 V70', BARK, 4) +
        rect(60, 52, 80, 26, '#fef08a', INK, 1.8, 4) +
        path('M74,65 H126', GREEN, 3);
    }
    return s;
  }

  function drawSightResult(ans) {
    var bg = ans === 2 ? '#f0fdf4' : ans === 0 ? '#fef2f2' : '#ffffff';
    var bd = ans === 2 ? GREEN : ans === 0 ? RED : LINE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      cameraTrap(248, 96, 0.9, true);
    if (ans === 2) {
      s += porcupine(306, 122, 0.72, { flip: false }) +
        KL.svg.arrow(352, 116, 352, 56, GREEN, 5) +
        checkMark(352, 142);
    } else if (ans === 1) {
      s += porcupine(300, 122, 0.68, { flip: false }) +
        path('M334,78 H368 M334,94 H368', BLUE, 4.5, ' stroke-linecap="round"');
    } else {
      s += KL.svg.arrow(336, 56, 336, 116, RED, 5) +
        crossMark(336, 142, 8);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'warnBand') {
      s += rect(cx - 20, cy - 18, 40, 36, NIGHT, null, 0, 4) +
        path('M' + (cx - 12) + ',' + (cy + 8) + ' L' + (cx + 12) + ',' + (cy - 10), '#ffffff', 3.5) +
        path('M' + (cx - 4) + ',' + (cy + 2) + ' L' + (cx + 4) + ',' + (cy - 4), '#0f172a', 3.5);
    } else if (kind === 'hideLeaf') {
      s += dot(cx - 6, cy, 10, GREEN, INK) + dot(cx + 8, cy - 2, 10, LEAF, INK);
    } else if (kind === 'keepWarm') {
      s += dot(cx, cy, 12, '#fde68a', AMBER) + path('M' + (cx - 6) + ',' + cy + ' H' + (cx + 6), RED, 2.6);
    } else if (kind === 'clawMark') {
      s += path('M' + (cx - 10) + ',' + (cy - 10) + ' L' + (cx + 6) + ',' + (cy + 10) + ' M' + (cx - 2) + ',' + (cy - 10) + ' L' + (cx + 12) + ',' + (cy + 10), RED, 2.4);
    } else if (kind === 'rodentBark') {
      s += rect(cx - 14, cy - 14, 28, 28, BARK, INK, 1.2, 3) +
        rect(cx - 6, cy - 6, 4, 12, '#fef3c7', INK, 1) + rect(cx + 2, cy - 6, 4, 12, '#fef3c7', INK, 1);
    } else if (kind === 'windCrack') {
      s += path('M' + (cx - 16) + ',' + (cy - 4) + ' H' + (cx + 10) + ' M' + (cx - 12) + ',' + (cy + 6) + ' H' + (cx + 14), SURF, 2.4);
    } else if (kind === 'sleepNight') {
      s += rect(cx - 20, cy - 18, 40, 36, NIGHT, null, 0, 4) + moonIcon(cx + 10, cy - 8, 5) +
        oval(cx - 4, cy + 6, 10, 6, BODY, '#ffffff');
    } else if (kind === 'nightFeed') {
      s += rect(cx - 20, cy - 18, 40, 36, NIGHT, null, 0, 4) + moonIcon(cx + 10, cy - 8, 5) +
        porcupine(cx - 4, cy + 6, 0.45, {});
    } else if (kind === 'brokenDay') {
      s += cameraTrap(cx - 8, cy + 2, 0.52, true) + crossMark(cx + 12, cy - 8, 4.5);
    } else if (kind === 'rainWash') {
      s += path('M' + (cx - 10) + ',' + (cy - 12) + ' L' + (cx - 14) + ',' + (cy + 2) + ' M' + cx + ',' + (cy - 12) + ' L' + (cx - 4) + ',' + (cy + 2) + ' M' + (cx + 10) + ',' + (cy - 12) + ' L' + (cx + 6) + ',' + (cy + 2), SURF, 2.2);
    } else if (kind === 'treeGrow') {
      s += rect(cx - 5, cy - 14, 10, 20, BARK, INK, 1, 2) + path('M' + cx + ',' + (cy + 6) + ' L' + (cx - 12) + ',' + (cy + 14) + ' M' + cx + ',' + (cy + 6) + ' L' + (cx + 12) + ',' + (cy + 14), BARK, 2.4);
    } else if (kind === 'digBurrow') {
      s += '<path d="M' + (cx - 14) + ',' + (cy + 10) + ' Q' + cx + ',' + (cy - 12) + ' ' + (cx + 14) + ',' + (cy + 10) + ' Z" fill="' + DEN + '" stroke="' + INK + '" stroke-width="1.4"/>' +
        oval(cx + 8, cy + 12, 10, 5, GROUND, BARK);
    } else if (kind === 'ateMeat') {
      s += oval(cx, cy, 12, 7, '#fca5a5', RED);
    } else if (kind === 'playBone') {
      s += path('M' + (cx - 10) + ',' + cy + ' H' + (cx + 10), '#e2e8f0', 5) + dot(cx - 11, cy, 3.5, '#e2e8f0', SLATE) + dot(cx + 11, cy, 3.5, '#e2e8f0', SLATE);
    } else if (kind === 'gnawMineral') {
      s += rect(cx - 12, cy - 4, 24, 8, '#f8fafc', SLATE, 1.4, 3) +
        path('M' + (cx - 4) + ',' + (cy - 4) + ' V' + (cy + 4) + ' M' + (cx + 4) + ',' + (cy - 4) + ' V' + (cy + 4), AMBER, 2);
    } else if (kind === 'touchedIt') {
      s += leopard(cx - 4, cy + 4, 0.45, { quillsOnNose: true });
    } else if (kind === 'shotFar') {
      s += KL.svg.arrow(cx - 16, cy, cx + 14, cy, RED, 3) + crossMark(cx, cy - 10, 4.5);
    } else if (kind === 'ateQuill') {
      s += path('M' + (cx - 12) + ',' + (cy + 6) + ' L' + (cx + 12) + ',' + (cy + 6), '#1e293b', 3);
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
    if (c.game === 'sight') {
      s += drawSightEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawSightResult(c.answer);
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
    KL.ui.addStyle('b8-porcupine-w', '.b8ca .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8ca .wk-seg{flex-wrap:wrap}.b8ca .wk-seg button{min-height:46px;min-width:48px}.b8ca .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8ca'), redraw = [];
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
    marks: marks, SIGHT_CASES: SIGHT_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, poly: poly,
      porcupine: porcupine, leopard: leopard, cameraTrap: cameraTrap,
      forestDen: forestDen, moonIcon: moonIcon, dogIcon: dogIcon,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-porcupine/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
