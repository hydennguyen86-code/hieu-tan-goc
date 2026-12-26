/* Widget for p8-water-wheel: (1) how does the wheel spin when one factor changes, (2) which fix solves a water-wheel problem.
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [0, 2, 2, 1, 1, 0]. Game 2 answer sequence: [2, 0, 0, 1, 1, 2]. NEED = 4.
 * Pure SVG string drawing functions are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (N·m|m³|m²|cm|m|kg|N|L|ha|giây|ống)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (N·m|m³|m²|cm|m|kg|N|L|ha|s|tubes)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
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
    BAMBOO = '#b45309', BAMBOO_LIGHT = '#fde68a', BAMBOO_DARK = '#78350f',
    RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#ea580c',
    GRASS = '#86efac', STONE = '#94a3b8';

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
  function stream(x, y, w, h) {
    return rect(x, y, w, h, WATER, null, 0, 6) + path('M' + r1(x) + ',' + r1(y) + ' H' + r1(x + w), SURF, 3);
  }
  function trough(x, y, w, h) {
    return rect(x, y, w, h, '#e2e8f0', LINE, 2, 3) +
      rect(x + 2, y + 2, w - 4, Math.max(3, h - 5), '#38bdf8', null, 0, 1);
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
  /** Counter-clockwise bamboo water wheel (stream flows left -> right at bottom, rising side is right). */
  function wheel(cx, cy, R, opts) {
    opts = opts || {};
    var spokes = opts.spokes || 8;
    var paddleCount = opts.paddleCount != null ? opts.paddleCount : spokes;
    var paddleIn = opts.paddleIn != null ? opts.paddleIn : R - 6;
    var paddleOut = opts.paddleOut != null ? opts.paddleOut : R + 9;
    var paddleW = opts.paddleW || 5;
    var spokeCol = opts.spokeCol || BAMBOO;
    var rimCol = opts.rimCol || BAMBOO_DARK;
    var tubes = opts.tubes != null ? opts.tubes : 6;
    var bunched = !!opts.bunched;
    var leaking = !!opts.leaking;
    var allEmpty = !!opts.allEmpty;
    var noPosts = !!opts.noPosts;
    var s = '';

    if (!noPosts) {
      var footY = opts.footY || (cy + R + 34);
      s += path('M' + r1(cx - 24) + ',' + r1(footY) + ' L' + r1(cx) + ',' + r1(cy) +
        ' L' + r1(cx + 24) + ',' + r1(footY), '#92400e', 4, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    for (var i = 0; i < spokes; i++) {
      var a = (i * 2 * Math.PI) / spokes;
      s += path('M' + r1(cx) + ',' + r1(cy) + ' L' + r1(cx + R * Math.cos(a)) + ',' + r1(cy + R * Math.sin(a)), spokeCol, 2.5);
    }
    s += '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(R) + '" fill="none" stroke="' + rimCol + '" stroke-width="5"/>';
    s += '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(R - 8) + '" fill="none" stroke="' + spokeCol + '" stroke-width="2"/>';

    for (var j = 0; j < paddleCount; j++) {
      var pa = (j * 2 * Math.PI) / paddleCount + Math.PI / 8;
      var x1 = cx + paddleIn * Math.cos(pa), y1 = cy + paddleIn * Math.sin(pa);
      var x2 = cx + paddleOut * Math.cos(pa), y2 = cy + paddleOut * Math.sin(pa);
      s += path('M' + r1(x1) + ',' + r1(y1) + ' L' + r1(x2) + ',' + r1(y2), BAMBOO_DARK, paddleW,
        ' class="paddle" stroke-linecap="round"');
    }

    for (var k = 0; k < tubes; k++) {
      var ta = bunched ? (-0.55 + k * 0.24) : ((k * 2 * Math.PI) / tubes + 0.22);
      var tx = cx + (R - 2) * Math.cos(ta), ty = cy + (R - 2) * Math.sin(ta);
      var rising = !allEmpty && Math.cos(ta) > -0.05 && Math.sin(ta) < 0.88;
      var col = (rising && !leaking) ? SURF : BAMBOO_LIGHT;
      var ang = ta - Math.PI / 2 - 0.45;
      var dx = 6 * Math.cos(ang), dy = 6 * Math.sin(ang);
      s += path('M' + r1(tx - dx) + ',' + r1(ty - dy) + ' L' + r1(tx + dx) + ',' + r1(ty + dy), col, 7,
        ' class="tube" data-full="' + (rising && !leaking ? '1' : '0') + '" stroke-linecap="round"');
      s += path('M' + r1(tx - dx) + ',' + r1(ty - dy) + ' L' + r1(tx + dx) + ',' + r1(ty + dy), LINE, 1.2,
        ' stroke-linecap="round"');
      if (leaking && rising) {
        s += dot(tx, ty + 11, 2.5, SURF) + dot(tx + 3, ty + 18, 2, SURF);
      }
    }
    s += dot(cx, cy, 7, BAMBOO_DARK, INK, ' class="axle"');
    return s;
  }

  /* ---------- Game 1: How does the wheel spin? Answer sequence: [0, 2, 2, 1, 1, 0] ---------- */
  var SPIN_OPTS = [
    q('Quay nhanh hơn', 'Spins faster'),
    q('Vẫn như cũ', 'Stays the same'),
    q('Chậm lại', 'Slows down')
  ];
  var SPIN = [
    {
      id: 'w1', game: 'spin', kind: 'strong', answer: 0, opts: SPIN_OPTS,
      tag: q('nước đẩy phên mạnh hơn', 'stronger stream push'),
      ask: q('Bánh đang quay đều. Người ta xếp đá thu hẹp khe chảy để nước đập mạnh hơn vào phên đáy.',
        'The wheel turns steadily. Stones narrow the channel so water pushes harder on the bottom paddles.'),
      why: q('Lực nước đẩy ở đáy mạnh hơn làm moment đẩy tăng, nên bánh quay nhanh hơn.',
        'A stronger push at the bottom raises the driving moment, so the wheel spins faster.')
    },
    {
      id: 'w2', game: 'spin', kind: 'tubes', answer: 2, opts: SPIN_OPTS,
      tag: q('buộc thêm nhiều ống', 'more bamboo tubes'),
      ask: q('Bánh đang quay đều. Người ta buộc thêm nhiều ống múc nước quanh vành bánh.',
        'The wheel turns steadily. Many extra water tubes are tied around the rim.'),
      why: q('Nhiều ống đựng nước hơn ở bên đi lên kéo ghì mạnh hơn, nên bánh chậm lại.',
        'More water-filled tubes on the rising side pull back harder, so the wheel slows down.')
    },
    {
      id: 'w3', game: 'spin', kind: 'near', answer: 2, opts: SPIN_OPTS,
      tag: q('lực đẩy gần trục hơn', 'push closer to axle'),
      ask: q('Bánh đang quay đều. Thay vì đập sát vành ngoài, dòng nước giờ đập vào chỗ gần trục quay hơn.',
        'The wheel turns steadily. Instead of hitting the outer rim, water now hits closer to the axle.'),
      why: q('Cùng lực đẩy nhưng gần trục hơn thì tác dụng làm quay nhỏ lại, nên bánh chậm lại.',
        'The same push closer to the axle gives a smaller turning effect, so the wheel slows down.')
    },
    {
      id: 'w4', game: 'spin', kind: 'paint', answer: 1, opts: SPIN_OPTS,
      tag: q('đổi màu sơn nan tre', 'repainted bamboo spokes'),
      ask: q('Bánh đang quay đều. Người ta quét lớp màu trang trí nhẹ lên nan tre, giữ nguyên khối lượng bánh.',
        'The wheel turns steadily. Light paint is brushed onto the spokes without changing the wheel’s weight.'),
      why: q('Màu sơn không làm đổi lực nước đẩy hay sức nặng nước nâng nên tốc độ quay vẫn như cũ.',
        'Paint changes neither the stream’s push nor the lifted water weight, so the spin stays the same.')
    },
    {
      id: 'w5', game: 'spin', kind: 'trough', answer: 1, opts: SPIN_OPTS,
      tag: q('dịch máng hứng bên cạnh', 'shifted separate trough'),
      ask: q('Bánh đang quay đều. Người ta đặt máng hứng rộng thêm chút ở bên cạnh, không chạm vào bánh hay đổi ống.',
        'The wheel turns steadily. The catch trough beside the top is widened without touching the wheel or tubes.'),
      why: q('Máng đặt rời không cản bánh và không đổi tải nước nên bánh vẫn quay như cũ.',
        'A separate trough does not rub the wheel or alter the load, so the spin stays unchanged.')
    },
    {
      id: 'w6', game: 'spin', kind: 'leak', answer: 0, opts: SPIN_OPTS,
      tag: q('nhiều ống thủng đáy', 'many tubes leak'),
      ask: q('Bánh đang quay đều. Một nửa số ống bị thủng đáy làm nước chảy tuột ra ngay khi rời mặt suối.',
        'The wheel turns steadily. Half the tubes have holes in the bottom so water drains out right above the stream.'),
      why: q('Ống thủng không giữ nước nặng ở nửa đi lên, sức ghì ngược giảm nên bánh quay nhanh hơn.',
        'Leaking tubes carry no heavy water up the rising half, reducing drag so the wheel spins faster.')
    }
  ];

  /* ---------- Game 2: Which fix should you pick? Answer sequence: [2, 0, 0, 1, 1, 2] ---------- */
  var FIX = [
    {
      id: 'f1', game: 'fix', kind: 'arm', answer: 2,
      tag: q('phên gắn gần trục quá', 'paddles too near axle'),
      fixTag: q('dời phên ra sát vành', 'move paddles to rim'),
      ask: q('Bánh cọn mới lắp quay rất yếu vì người thợ gắn phên đẩy thụt sâu vào gần trục bánh.',
        'A newly built wheel barely turns because the paddles were fixed too close to the axle.'),
      opts: [
        q('A. Buộc thêm thật nhiều ống tre quanh vành', 'A. Tie many more tubes around the rim'),
        q('B. Cắt ngắn các nan tre phía ngoài vành', 'B. Cut the outer bamboo spokes shorter'),
        q('C. Dời phên đẩy ra sát mép vành xa trục', 'C. Move the paddles out to the outer rim')
      ],
      why: q('Dời phên ra sát vành làm tăng khoảng cách tới trục nên cùng lực nước đẩy mạnh hơn nhiều.',
        'Moving paddles to the rim lengthens the distance from the axle, giving a much stronger turn.')
    },
    {
      id: 'f2', game: 'fix', kind: 'weir', answer: 0,
      tag: q('suối rộng, nước chảy chậm', 'wide, sluggish stream'),
      fixTag: q('xếp đập thấp gom dòng', 'low weir funnels flow'),
      ask: q('Lòng suối rộng và nông khiến nước chảy lờ đờ, đẩy vào phên quá yếu không đủ nâng nước.',
        'The stream is wide and shallow, so water moves sluggishly and pushes the paddles too weakly.'),
      opts: [
        q('A. Xếp đá làm đập thấp thu hẹp dòng chảy vào phên', 'A. Build a low stone weir to funnel flow to paddles'),
        q('B. Làm phên đẩy nhỏ lại cho gọn nhẹ hơn', 'B. Make the paddles much smaller and lighter'),
        q('C. Treo thêm đá nặng lên các nan tre cho chắc', 'C. Hang heavy stones on the bamboo spokes')
      ],
      why: q('Đập thấp tạo chênh nước nhẹ và gom dòng chảy nhanh hơn vào phên để tăng lực đẩy.',
        'A low weir creates a small drop and narrows the stream so water hits the paddles faster.')
    },
    {
      id: 'f3', game: 'fix', kind: 'small', answer: 0,
      tag: q('phên quá nhỏ và thưa', 'paddles small and sparse'),
      fixTag: q('đan phên rộng, kín hơn', 'weave wider paddles'),
      ask: q('Phên đẩy làm quá nhỏ và thưa nên nước suối chảy lọt qua mà không đẩy nổi bánh xe.',
        'The paddles are too small and sparse, so stream water slips past without pushing the wheel.'),
      opts: [
        q('A. Đan phên rộng và kín hơn để đón dòng nước', 'A. Weave wider, tighter paddles to catch flow'),
        q('B. Buộc thêm nhiều ống nước nặng lên vành', 'B. Tie more heavy water tubes onto the rim'),
        q('C. Dựng máng hứng cao hơn hẳn đỉnh bánh', 'C. Raise the catch trough above the wheel top')
      ],
      why: q('Phên rộng và kín hơn hứng được nhiều lực đẩy của dòng nước hơn để quay bánh.',
        'Wider, tighter paddles catch more pushing force from the moving stream to turn the wheel.')
    },
    {
      id: 'f4', game: 'fix', kind: 'crack', answer: 1,
      tag: q('nhiều ống bị nứt đáy', 'cracked tube bottoms'),
      fixTag: q('thay ống bịt kín một đầu', 'use sealed-end tubes'),
      ask: q('Bánh quay đều nhưng nước vào máng chỉ nhỏ giọt vì nhiều ống tre đã bị nứt thủng đáy.',
        'The wheel turns well, yet only drops reach the trough because many tubes have cracked bottoms.'),
      opts: [
        q('A. Đóng thêm khung gỗ nặng vào trục giữa', 'A. Add heavy wooden beams onto the axle'),
        q('B. Thay bằng ống tre lành bịt kín một đầu', 'B. Replace with sound tubes sealed at one end'),
        q('C. Gỡ bỏ hết các phên đẩy ở dưới đáy bánh', 'C. Remove the bottom paddles from the wheel')
      ],
      why: q('Ống bịt kín một đầu mới giữ trọn nước suốt nửa vòng đi lên để đổ vào máng.',
        'Only tubes sealed at one end hold water all the way up the rising side into the trough.')
    },
    {
      id: 'f5', game: 'fix', kind: 'bunch', answer: 1,
      tag: q('ống buộc dồn một bên', 'tubes bunched on one side'),
      fixTag: q('chia đều ống quanh vành', 'space tubes evenly'),
      ask: q('Bánh quay giật cục, lúc vọt nhanh lúc khựng lại vì các ống tre bị buộc dồn cả vào một phía vành.',
        'The wheel lurches fast then stalls because all bamboo tubes were tied onto one side of the rim.'),
      opts: [
        q('A. Buộc thêm ống vào đúng phía đang nặng', 'A. Tie even more tubes onto the heavy side'),
        q('B. Chia đều các ống cách đều quanh cả vành', 'B. Space the tubes evenly all around the rim'),
        q('C. Hạ máng hứng xuống gần sát mặt nước', 'C. Lower the trough close to the stream surface')
      ],
      why: q('Chia đều ống quanh vành giúp bánh cân đối, tải kéo ngược ổn định nên bánh quay đều.',
        'Spacing tubes evenly balances the wheel and steadies the opposing load so it turns smoothly.')
    },
    {
      id: 'f6', game: 'fix', kind: 'high', answer: 2,
      tag: q('phên không chạm mặt nước', 'paddles do not touch water'),
      fixTag: q('hạ trục nhúng phên xuống', 'lower axle into stream'),
      ask: q('Cột đỡ đóng hơi cao nên các phên ở đáy bánh nằm trên mặt nước, không chạm nước suối đang chảy.',
        'The support posts were set too high so the bottom paddles hang above the surface without touching the flowing stream.'),
      opts: [
        q('A. Sơn lại vành tre cho bóng đẹp hơn', 'A. Repaint the bamboo rim so it looks smooth'),
        q('B. Tháo bớt một nửa số phên trên vành', 'B. Remove half of the paddles from the rim'),
        q('C. Hạ thấp gối đỡ trục để phên nhúng vào dòng chảy', 'C. Lower the axle mounts so paddles dip into flow')
      ],
      why: q('Phên đáy phải nhúng vào dòng nước đang chảy thì suối mới đẩy bánh quay được.',
        'The bottom paddles must dip into moving water before the stream can push the wheel around.')
    }
  ];

  var GAMES = [
    {
      id: 'spin', task: 'p8ww-t1',
      name: q('Bánh quay thế nào?', 'How does the wheel spin?'),
      rule: q('Bánh cọn đang quay đều. Mỗi câu đổi đúng một thứ. Con đoán bánh quay nhanh hơn, vẫn như cũ hay chậm lại.',
        'The water wheel turns steadily. Each case changes one thing. Guess if it spins faster, stays the same or slows down.'),
      cases: SPIN
    },
    {
      id: 'fix', task: 'p8ww-t2',
      name: q('Chọn cách sửa nào?', 'Which fix should you pick?'),
      rule: q('Mỗi câu có một sự cố trên chiếc cọn nước (tình huống giả sử). Con chọn việc A, B hay C để khắc phục.',
        'Each case shows one water-wheel problem (made-up scenarios). Pick action A, B or C to fix it.'),
      cases: FIX
    }
  ];

  var NEED = 4;

  function speedBar(ans) {
    var col = ans === 0 ? GREEN : ans === 1 ? BLUE : RED;
    var h = ans === 0 ? 84 : ans === 1 ? 52 : 22;
    var y = 136 - h;
    return rect(326, 42, 34, 96, '#ffffff', '#64748b', 2, 6) +
      rect(330, y, 26, h, col, null, 0, 4, ' class="speedbar" data-h="' + h + '"');
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'spin') {
      s += stream(12, 148, 376, 42);
      var wOpts = { tubes: 6, footY: 186 };
      if (c.kind === 'tubes') wOpts.tubes = 12;
      if (c.kind === 'paint') wOpts.spokeCol = '#16a34a';
      if (c.kind === 'leak') wOpts.leaking = true;
      s += wheel(196, 96, 58, wOpts);
      s += trough(c.kind === 'trough' ? 54 : 74, 46, 52, 14);
      if (c.kind === 'strong') {
        s += KL.svg.arrow(22, 162, 128, 162, RED, 6) + KL.svg.arrow(32, 178, 122, 178, RED, 5);
      } else if (c.kind === 'near') {
        s += KL.svg.arrow(34, 122, 164, 122, ORANGE, 5);
        s += path('M176,96 V122', RED, 2.5, ' stroke-dasharray="4 3"');
      } else {
        s += KL.svg.arrow(34, 168, 124, 168, BLUE, 5);
      }
      if (!done) {
        s += KL.svg.t(344, 102, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 220, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        s += '<g class="found" data-ans="' + c.answer + '">' + speedBar(c.answer) + '</g>';
        var resCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
        s += KL.svg.t(200, 220, SPIN_OPTS[c.answer].vi, SPIN_OPTS[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: fix */
    s += stream(12, 150, 376, 40);
    var cy = (c.kind === 'high' && !done) ? 72 : 98;
    var fOpts = { tubes: 6, footY: 186 };
    if (c.kind === 'arm' && !done) { fOpts.paddleIn = 18; fOpts.paddleOut = 32; }
    if (c.kind === 'small' && !done) { fOpts.paddleCount = 4; fOpts.paddleIn = 52; fOpts.paddleOut = 58; fOpts.paddleW = 3; }
    if (c.kind === 'crack' && !done) { fOpts.leaking = true; }
    if (c.kind === 'bunch' && !done) { fOpts.bunched = true; }
    s += wheel(166, cy, 56, fOpts);
    s += trough(48, cy - 48, 48, 14);
    if (c.kind === 'weir') {
      if (!done) {
        s += KL.svg.arrow(36, 170, 90, 170, '#64748b', 3);
      } else {
        s += poly('18,190 42,162 66,162 82,190', STONE, LINE, 2);
        s += KL.svg.arrow(34, 168, 114, 168, BLUE, 6);
      }
    } else if (c.kind === 'high' && !done) {
      s += KL.svg.arrow(34, 170, 114, 170, BLUE, 4);
      s += path('M166,136 V148', RED, 2.5, ' stroke-dasharray="3 3"');
    } else {
      s += KL.svg.arrow(34, 170, 108, 170, BLUE, 5);
    }

    if (!done) {
      s += KL.svg.t(330, 102, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 220, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: RED });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(284, 52, 92, 66, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(330, 94, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
        '</g>';
      s += KL.svg.t(200, 220, c.fixTag.vi, c.fixTag.en, { size: 22, weight: 800, fill: GREEN });
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-water-wheel-w', '.p8ww .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8ww .wk-seg{flex-wrap:wrap}.p8ww .wk-seg button{min-height:46px;min-width:48px}.p8ww .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8ww'), redraw = [];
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
      alt: q('Hình chiếc cọn nước cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Picture of the water wheel for the chosen case. The result shows only after the guess.')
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
    marks: marks, SPIN: SPIN, FIX: FIX, GAMES: GAMES, NEED: NEED,
    draw: {
      r1: r1, path: path, rect: rect, poly: poly, dot: dot,
      stream: stream, trough: trough, wheel: wheel, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('p8-water-wheel/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
