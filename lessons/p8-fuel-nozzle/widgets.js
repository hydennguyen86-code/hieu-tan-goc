/* Widget for p8-fuel-nozzle:
 * (1) change one thing on an assumed 60 s fuel fill and predict whether the nozzle stops
 *     earlier, in almost the same time, or later;
 * (2) read a fuel-nozzle clue and pick A, B or C.
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [2, 0, 0, 1, 1, 2]. Game 2 answer sequence: [1, 2, 2, 0, 0, 1]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|mL|L|lít|giây|phút|gallon|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mm|cm|mL|L|s|min|gallons|sentences|times)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- pure SVG string drawing helpers ---------- */
  var INK = '#0f172a', LINE = '#334155', GREY = '#64748b', SILVER = '#cbd5e1',
    HANDLE = '#1e3a8a', HANDLE_ALT = '#1e293b', LEVER = '#94a3b8',
    FUEL = '#fde68a', FUEL_EDGE = '#d97706',
    AIR = '#38bdf8', AIR_DARK = '#0284c7',
    MEMB = '#ea580c', LATCH = '#dc2626',
    GREEN = '#15803d', BLUE = '#1d4ed8', RED = '#dc2626';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function shape(d, fill, stroke, w, more) {
    return '<path d="' + d + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '"' : '') + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, extra) {
    var sw = extra && extra.indexOf('stroke-width=') >= 0 ? '' : ' stroke-width="1.6"';
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '"' + sw : '') + (extra || '') + '/>';
  }
  function zigzag(x1, y1, x2, y2, coils, amp, stroke) {
    var dx = (x2 - x1) / (coils * 2), dy = (y2 - y1) / (coils * 2);
    var len = Math.hypot(x2 - x1, y2 - y1) || 1;
    var nx = -(y2 - y1) / len * amp, ny = (x2 - x1) / len * amp;
    var d = 'M' + r1(x1) + ',' + r1(y1);
    for (var i = 1; i < coils * 2; i++) {
      var side = i % 2 ? 1 : -1;
      d += ' L' + r1(x1 + dx * i + nx * side) + ',' + r1(y1 + dy * i + ny * side);
    }
    d += ' L' + r1(x2) + ',' + r1(y2);
    return path(d, stroke || LINE, 2, ' stroke-linejoin="round"');
  }

  /** Rounded fuel tank at (x, y) size (w x h) with fuel level frac (0..1). */
  function tank(x, y, w, h, frac, opts) {
    opts = opts || {};
    var f = Math.max(0, Math.min(1, frac));
    var fh = h * f;
    var fill = opts.water ? '#bae6fd' : FUEL;
    var edge = opts.water ? AIR_DARK : FUEL_EDGE;
    var s = '<g class="tank" data-level="' + Math.round(f * 100) + '">';
    s += rect(x, y, w, h, '#ffffff', GREY, 2.2, 8);
    if (fh > 2) {
      s += rect(x + 2, y + h - fh, w - 4, fh - 2, fill, null, 0, 5);
      s += path('M' + r1(x + 2) + ',' + r1(y + h - fh) + ' H' + r1(x + w - 2), edge, 2);
    }
    if (opts.markFrac != null) {
      var my = y + h * (1 - opts.markFrac);
      s += path('M' + r1(x - 4) + ',' + r1(my) + ' H' + r1(x + w + 4), RED, 1.8, ' stroke-dasharray="4 3"');
    }
    s += '</g>';
    return s;
  }

  /** Fuel nozzle with dark blue handle, grey lever, curved silver spout, and black sensing hole.
   *  Anchor (x, y) is top-left of handle body; spout extends right and curves down. */
  function nozzle(x, y, opts) {
    opts = opts || {};
    var col = opts.handleCol || HANDLE;
    var sc = opts.scale || 1;
    var flow = opts.flow || 0; /* 0 = off, 1 = slow, 2 = medium, 3 = fast */
    var s = '<g class="nozzle" transform="translate(' + r1(x) + ',' + r1(y) + ') scale(' + sc + ')">';
    /* Handle grip and body */
    s += rect(0, 6, 48, 22, col, INK, 2, 6);
    s += rect(4, 24, 14, 28, col, INK, 2, 4);
    /* Grey trigger lever */
    var levY = opts.released ? 42 : 34;
    s += path('M18,' + levY + ' L40,' + (levY - 4) + ' L42,28', LEVER, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
    /* Curved silver spout */
    s += shape('M48,11 L78,11 Q92,11 96,24 L106,56 L94,60 L85,29 Q83,22 76,22 L48,22 Z',
      SILVER, GREY, 2);
    /* Small black sensing hole near spout tip */
    s += dot(96, 51, 3.2, opts.clogged ? '#92400e' : INK, '#ffffff', ' stroke-width="1" class="hole"');
    /* Fuel stream if flowing */
    if (flow > 0) {
      var sw = flow === 1 ? 3 : flow === 3 ? 8.5 : 5.5;
      var fCol = opts.water ? AIR_DARK : FUEL_EDGE;
      s += path('M100,58 L104,88', fCol, sw, ' stroke-linecap="round" class="stream" data-flow="' + flow + '"');
    }
    /* Air arrow entering sensing hole */
    if (opts.airIn) {
      s += KL.svg.arrow(82, 58, 92, 53, AIR, 3);
    }
    /* Click burst near handle */
    if (opts.clicked) {
      s += path('M24,2 L20,-6 M32,2 L34,-6 M40,4 L46,-2', RED, 2.2, ' stroke-linecap="round"');
    }
    s += '</g>';
    return s;
  }

  /* ---------- Game 1: Stops earlier or later? Answer sequence: [2, 0, 0, 1, 1, 2] ---------- */
  var CHANGE_OPTS = [
    q('Ngắn hơn 60 giây', 'Shorter than 60 s'),
    q('Gần như vẫn thế', 'Almost the same'),
    q('Lâu hơn 60 giây', 'Longer than 60 s')
  ];
  var CHANGE_RES = [
    q('ngắn hơn 60 giây', 'shorter than 60 s'),
    q('gần như vẫn thế', 'almost the same'),
    q('lâu hơn 60 giây', 'longer than 60 s')
  ];
  var CHANGE = [
    {
      id: 's1', game: 'change', kind: 'emptierTank', answer: 2, opts: CHANGE_OPTS,
      tag: q('bình cạn hơn mẫu', 'tank starts emptier'),
      ask: q('Giả sử lần bơm mẫu từ lúc bóp cần tới tiếng tạch mất 60 giây. Lần này bình lúc đầu cạn xăng hơn mẫu, mọi thứ khác y nguyên. Thời gian tới lúc ngắt sẽ thế nào?',
        'Assume a reference fill takes 60 s from squeeze to click. This time the tank starts emptier while everything else stays the same. How does the time to shut-off change?'),
      why: q('Bình cạn hơn nên cần bơm thêm nhiều xăng hơn mới dâng tới lỗ nhỏ, mất lâu hơn 60 giây.',
        'An emptier tank needs more fuel before the level reaches the small hole, taking longer than 60 s.')
    },
    {
      id: 's2', game: 'change', kind: 'fullerTank', answer: 0, opts: CHANGE_OPTS,
      tag: q('bình đầy hơn mẫu', 'tank starts fuller'),
      ask: q('So với lần bơm mẫu giả sử 60 giây, lần này bình lúc đầu còn nhiều xăng hơn mẫu, vòi và tốc độ chảy y nguyên. Thời gian tới lúc ngắt sẽ thế nào?',
        'Compared with the assumed 60 s fill, this tank starts with more fuel inside while the nozzle and flow stay the same. How does the shut-off time change?'),
      why: q('Xăng trong bình đã ở gần đầu vòi hơn nên mau che lỗ nhỏ hơn, ngắn hơn 60 giây.',
        'Fuel already sits closer to the spout tip, so it covers the small hole sooner, in less than 60 s.')
    },
    {
      id: 's3', game: 'change', kind: 'fasterFlow', answer: 0, opts: CHANGE_OPTS,
      tag: q('vòi chảy nhanh hơn', 'nozzle pours faster'),
      ask: q('So với lần bơm mẫu giả sử 60 giây, người lớn dùng một vòi chảy nhanh hơn cho cùng lượng xăng thiếu trong bình. Thời gian tới lúc ngắt sẽ thế nào?',
        'Compared with the assumed 60 s fill, an adult uses a faster-flowing nozzle for the same missing volume. How does the time to shut-off change?'),
      why: q('Xăng chảy nhanh hơn thì mực xăng dâng tới đầu vòi sớm hơn, mất ngắn hơn 60 giây.',
        'Faster flow raises the fuel level to the spout tip sooner, taking less than 60 s.')
    },
    {
      id: 's4', game: 'change', kind: 'blackCover', answer: 1, opts: CHANGE_OPTS,
      tag: q('đổi vỏ tay cầm đen', 'black handle cover'),
      ask: q('So với lần bơm mẫu giả sử 60 giây, người ta chỉ đổi lớp vỏ bọc ngoài tay cầm từ xanh qua đen, mọi thứ bên trong giữ nguyên. Thời gian tới lúc ngắt sẽ thế nào?',
        'Compared with the assumed 60 s fill, only the outer handle cover is swapped from blue to black while everything inside stays the same. How does the time change?'),
      why: q('Màu vỏ tay cầm không đổi tốc độ chảy hay vị trí lỗ nhỏ, nên thời gian vẫn gần 60 giây.',
        'Handle cover colour changes neither flow speed nor hole position, so the time stays near 60 s.')
    },
    {
      id: 's5', game: 'change', kind: 'pumpSticker', answer: 1, opts: CHANGE_OPTS,
      tag: q('đổi tờ dán trụ bơm', 'swap pump sticker'),
      ask: q('So với lần bơm mẫu giả sử 60 giây, trạm chỉ thay tờ dán chữ hướng dẫn bên ngoài trụ bơm, không đổi vòi hay bình. Thời gian tới lúc ngắt sẽ thế nào?',
        'Compared with the assumed 60 s fill, the station only replaces the outside instruction sticker on the pump, leaving nozzle and tank unchanged. How does the time change?'),
      why: q('Tờ dán bên ngoài trụ bơm không tác động gì tới dòng xăng hay vòi, nên vẫn gần 60 giây.',
        'An outside sticker on the pump has no effect on the fuel flow or nozzle, so it stays near 60 s.')
    },
    {
      id: 's6', game: 'change', kind: 'slowerFlow', answer: 2, opts: CHANGE_OPTS,
      tag: q('vòi chảy chậm hơn', 'nozzle pours slower'),
      ask: q('So với lần bơm mẫu giả sử 60 giây, vòi lần này chảy chậm hơn cho cùng lượng xăng còn thiếu trong bình. Thời gian tới lúc ngắt sẽ thế nào?',
        'Compared with the assumed 60 s fill, this nozzle pours more slowly for the same missing amount of fuel. How does the time to shut-off change?'),
      why: q('Xăng chảy chậm hơn thì mực xăng dâng chậm hơn, nên lâu hơn 60 giây mới chạm lỗ nhỏ.',
        'Slower flow raises the fuel level more slowly, so it takes longer than 60 s to reach the hole.')
    }
  ];

  /* ---------- Game 2: What does this clue tell? Answer sequence: [1, 2, 2, 0, 0, 1] ---------- */
  var CLUE = [
    {
      id: 'd1', game: 'clue', kind: 'smallHole', answer: 1,
      tag: q('lỗ nhỏ gần đầu vòi', 'small hole near tip'),
      resTag: q('B. đường cho khí vô', 'B. path for air in'),
      ask: q('Nhìn gần đầu ống kim loại của vòi bơm xăng thấy một lỗ tròn nhỏ nối với ống mảnh chạy ngược lên tay cầm. Dấu này nói gì?',
        'Near the metal spout tip sits a tiny round hole linked to a thin tube running back to the handle. What does this clue tell?'),
      opts: [
        q('A. Lỗ dùng để phun thêm một tia xăng phụ cho bình mau đầy hơn', 'A. It sprays an extra jet of fuel to fill the tank faster'),
        q('B. Lỗ là đường cho không khí bên ngoài đi vô khi xăng đang chảy', 'B. It is the path for outside air to enter while fuel flows'),
        q('C. Lỗ giữ một bóng đèn nhỏ chiếu sáng vào bên trong bình xăng', 'C. It holds a small light bulb shining down inside the tank')
      ],
      why: q('Lỗ nhỏ dẫn không khí từ ngoài vô ống mảnh lên tay cầm để giữ áp suất trong khoang ổn định.',
        'The small hole lets outside air travel up the thin tube to keep chamber pressure steady.')
    },
    {
      id: 'd2', game: 'clue', kind: 'thinMembrane', answer: 2,
      tag: q('màng mỏng mềm trong vòi', 'thin soft membrane'),
      resTag: q('C. lệch khi chênh áp', 'C. bends on pressure drop'),
      ask: q('Bên trong khoang kín ở tay cầm có một tấm màng mỏng và mềm ngăn cách với không khí bên ngoài. Dấu này nói gì?',
        'Inside a closed chamber in the handle sits a thin, flexible membrane facing outside air on its other side. What does this clue tell?'),
      opts: [
        q('A. Màng lọc bớt cặn bẩn lớn trước khi xăng chảy xuống ống vòi', 'A. The membrane filters out dirt before fuel goes down the spout'),
        q('B. Màng rung lên tạo tiếng nhạc báo cho người bơm biết bình sắp đầy', 'B. The membrane vibrates to play a chime before the tank fills'),
        q('C. Màng lệch đi khi áp suất hai bên khác nhau để kéo chốt nhả van', 'C. The membrane bends when pressures differ, pulling the latch')
      ],
      why: q('Khi áp suất trong khoang giảm thấp hơn bên ngoài, không khí đẩy màng mỏng lệch đi và kéo chốt.',
        'When chamber pressure drops below outside air pressure, air pushes the soft membrane aside to pull the latch.')
    },
    {
      id: 'd3', game: 'clue', kind: 'clickSound', answer: 2,
      tag: q('tiếng tạch ở tay cầm', 'click in the handle'),
      resTag: q('C. chốt nhả, van đóng', 'C. latch trips, valve shuts'),
      ask: q('Lúc bình gần đầy, từ bên trong tay cầm phát ra một tiếng "tạch" gọn rồi dòng xăng ngưng ngay. Dấu này nói gì?',
        'When the tank nears full, a crisp click sounds inside the handle and the fuel stops at once. What does this clue tell?'),
      opts: [
        q('A. Miệng bình xăng vừa đập mạnh vào ống kim loại của vòi bơm', 'A. The tank rim just banged against the metal spout'),
        q('B. Công tắc điện trong tay cầm vừa bật loa phát tiếng báo hiệu', 'B. An electric switch in the handle just played a beep'),
        q('C. Chốt giữ cần vừa nhả ra và lò xo đẩy van đóng kín dòng xăng', 'C. The holding latch just released and the spring shut the valve')
      ],
      why: q('Tiếng tạch là lúc chốt nhả ra cho lò xo đẩy van đóng lại, cắt dòng xăng ngay lập tức.',
        'The click is the latch releasing so the spring snaps the valve shut and cuts off the fuel.')
    },
    {
      id: 'd4', game: 'clue', kind: 'mechanicalParts', answer: 0,
      tag: q('vòi rời không dây điện', 'no wires in the nozzle'),
      resTag: q('A. tự ngắt bằng cơ học', 'A. purely mechanical shut-off'),
      ask: q('Khi cúp điện máy bơm ở trụ ngưng, nhưng tháo riêng cái vòi ra vẫn chỉ thấy ống mảnh, màng, chốt và lò xo, không có pin hay dây điện. Dấu này nói gì?',
        'A power cut stops the station pump, yet the detached nozzle contains only a thin tube, membrane, latch and spring—no battery or wires. What does this clue tell?'),
      opts: [
        q('A. Bộ phận tự ngắt trong vòi chạy hoàn toàn bằng áp suất và cơ học', 'A. The nozzle shut-off works purely by pressure and mechanics'),
        q('B. Vòi dùng sóng không dây từ trụ bơm để đo độ nặng của bình xăng', 'B. The nozzle uses wireless waves from the pump to weigh the tank'),
        q('C. Vòi tích điện sẵn trong vỏ nhựa xanh nên không cần nối dây điện', 'C. The blue plastic cover stores electric charge without any wires')
      ],
      why: q('Không có điện hay pin trong vòi; mọi bước tự ngắt đều chạy nhờ chênh lệch áp suất và lò xo.',
        'There is no battery or wiring inside; every shut-off step runs on pressure differences and a spring.')
    },
    {
      id: 'd5', game: 'clue', kind: 'springClose', answer: 0,
      tag: q('lò xo đẩy van về đóng', 'spring pushes valve shut'),
      resTag: q('A. buông ra là xăng ngưng', 'A. release and fuel stops'),
      ask: q('Bên trong vòi luôn có một lò xo ép van về phía đóng kín, chỉ mở khi cần bóp được giữ. Dấu này nói gì?',
        'Inside the nozzle, a spring always pushes the valve toward closed; it opens only while the lever is held. What does this clue tell?'),
      opts: [
        q('A. Hễ chốt nhả hoặc tay buông cần là van đóng ngay, xăng ngưng chảy', 'A. Once the latch trips or hand lets go, the valve shuts at once'),
        q('B. Lò xo giúp đẩy xăng chảy mạnh hơn xuống bình khi bình sắp đầy', 'B. The spring pushes fuel harder into the tank near the top'),
        q('C. Lò xo giữ cho vòi luôn mở ngay cả khi không ai chạm vào tay cầm', 'C. The spring holds the valve open even when nobody touches it')
      ],
      why: q('Lò xo luôn chực đẩy van đóng lại nên khi chốt nhả hay buông tay, dòng xăng lập tức bị chặn.',
        'Because the spring always pushes the valve shut, releasing the lever or latch stops the flow right away.')
    },
    {
      id: 'd6', game: 'clue', kind: 'twoTanks', answer: 1,
      tag: q('xe lớn nhỏ đều tự ngắt', 'big and small tanks stop'),
      resTag: q('B. canh mực ở đầu vòi', 'B. senses level at spout'),
      ask: q('Cùng một cái vòi bơm xăng đó, bơm cho xe nhỏ bình ít lít hay xe lớn bình nhiều lít, hễ gần đầy là vòi đều tự ngắt. Dấu này nói gì?',
        'The very same fuel nozzle stops near full on both a small car tank and a large van tank. What does this clue tell?'),
      opts: [
        q('A. Cái vòi tự nhận diện biển số xe rồi tra dung tích bình xăng', 'A. The nozzle reads the number plate to look up tank size'),
        q('B. Vòi canh mực xăng dâng tới lỗ nhỏ ở đầu vòi chứ không đếm số lít', 'B. It responds when fuel reaches the spout hole, not by counting litres'),
        q('C. Mọi chiếc xe chạy trên đường đều được làm bình chứa cùng số lít', 'C. Every vehicle on the road is built with the same tank volume')
      ],
      why: q('Bình lớn hay nhỏ, vòi chỉ ngắt đúng lúc mực xăng dâng lên che lỗ nhỏ gần đầu ống vòi.',
        'Big tank or small, the nozzle shuts off as soon as rising fuel covers the small hole near the tip.')
    }
  ];

  var GAMES = [
    {
      id: 'change', task: 'p8vx-t1',
      name: q('Ngắt trễ hơn hay sớm hơn?', 'Stops earlier or later?'),
      rule: q('Mỗi ca đổi đúng một thứ so với lần bơm mẫu giả sử mất 60 giây tới tiếng tạch. Con đoán thời gian ngắt sẽ thế nào.',
        'Each case changes one thing from an assumed 60 s reference fill to the click. Predict how the shut-off time changes.'),
      cases: CHANGE
    },
    {
      id: 'clue', task: 'p8vx-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Quan sát chi tiết trên cái vòi bơm xăng rồi chọn ý A, B hay C đúng nhất.',
        'Look at the clue on the fuel nozzle and pick the best option A, B or C.'),
      cases: CLUE
    }
  ];

  var NEED = 4;

  function changeBadge(ans) {
    var col = ans === 0 ? GREEN : ans === 1 ? BLUE : RED;
    var bg = ans === 0 ? '#dcfce7' : ans === 1 ? '#dbeafe' : '#fee2e2';
    var s = rect(326, 84, 60, 58, bg, col, 2.5, 10, ' class="badge" data-ans="' + ans + '"');
    if (ans === 0) s += KL.svg.arrow(356, 130, 356, 96, GREEN, 4.5);
    else if (ans === 1) s += path('M341,108 H371 M341,118 H371', BLUE, 4, ' stroke-linecap="round"');
    else s += KL.svg.arrow(356, 96, 356, 130, RED, 4.5);
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'change') {
      /* Left: reference fill (50% full, medium flow) */
      s += tank(44, 122, 84, 66, 0.45);
      s += nozzle(18, 56, { scale: 0.78, flow: 2, clicked: done });
      s += KL.svg.arrow(140, 120, 168, 120, LINE, 3.4);

      /* Right: modified case */
      if (c.kind === 'emptierTank') {
        s += tank(202, 122, 84, 66, 0.14);
        s += nozzle(176, 56, { scale: 0.78, flow: 2, clicked: done });
      } else if (c.kind === 'fullerTank') {
        s += tank(202, 122, 84, 66, 0.76);
        s += nozzle(176, 56, { scale: 0.78, flow: 2, clicked: done });
      } else if (c.kind === 'fasterFlow') {
        s += tank(202, 122, 84, 66, 0.45);
        s += nozzle(176, 56, { scale: 0.78, flow: 3, clicked: done });
      } else if (c.kind === 'blackCover') {
        s += tank(202, 122, 84, 66, 0.45);
        s += nozzle(176, 56, { scale: 0.78, flow: 2, handleCol: HANDLE_ALT, clicked: done });
      } else if (c.kind === 'pumpSticker') {
        s += tank(202, 122, 84, 66, 0.45);
        s += nozzle(176, 56, { scale: 0.78, flow: 2, clicked: done });
        s += rect(292, 68, 22, 34, '#fef08a', '#ca8a04', 1.8, 3);
        s += path('M296,78 H310 M296,86 H308 M296,94 H310', '#854d0e', 1.8);
      } else {
        /* slowerFlow */
        s += tank(202, 122, 84, 66, 0.45);
        s += nozzle(176, 56, { scale: 0.78, flow: 1, clicked: done });
      }

      if (!done) {
        s += KL.svg.t(356, 122, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 218, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        var resCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
        s += '<g class="found" data-ans="' + c.answer + '">' + changeBadge(c.answer) + '</g>';
        s += KL.svg.t(200, 218, CHANGE_RES[c.answer].vi, CHANGE_RES[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: clue */
    if (c.kind === 'smallHole') {
      s += nozzle(82, 62, { scale: 1.18, flow: 2, airIn: done });
      s += dot(195, 122, 14, 'none', RED, ' stroke-width="2" stroke-dasharray="4 3"');
    } else if (c.kind === 'thinMembrane') {
      s += rect(92, 66, 132, 92, '#ffffff', HANDLE, 2.6, 12);
      s += rect(108, 82, 100, 32, '#e0f2fe', AIR_DARK, 1.8, 6);
      var mPath = done ? 'M108,114 Q158,98 208,114' : 'M108,114 Q158,114 208,114';
      s += path(mPath, MEMB, 3.8, ' stroke-linecap="round"');
      if (done) s += KL.svg.arrow(158, 146, 158, 118, AIR, 3.4);
    } else if (c.kind === 'clickSound') {
      s += nozzle(82, 68, { scale: 1.12, flow: 0, released: true, clicked: true });
      if (done) {
        s += rect(138, 82, 12, 24, LATCH, INK, 1.6, 2);
      }
    } else if (c.kind === 'mechanicalParts') {
      s += nozzle(84, 68, { scale: 1.1, flow: 0 });
      s += rect(120, 148, 86, 28, '#e2e8f0', GREY, 1.8, 6);
      s += zigzag(134, 162, 174, 162, 4, 6, LINE);
      s += rect(182, 154, 12, 16, LATCH, INK, 1.5, 2);
    } else if (c.kind === 'springClose') {
      s += rect(92, 72, 140, 82, '#ffffff', HANDLE, 2.4, 10);
      s += zigzag(106, 113, 154, 113, 5, 9, LINE);
      s += rect(154, 93, 18, 40, LATCH, INK, 2, 4);
      s += path('M190,82 V144', GREY, 4, ' stroke-linecap="round"');
      if (done) s += KL.svg.arrow(130, 140, 168, 140, RED, 3.2);
    } else {
      /* twoTanks: small tank + large tank, both near full */
      s += tank(46, 126, 62, 54, 0.82);
      s += nozzle(24, 64, { scale: 0.68, flow: 0, clicked: done });
      s += tank(164, 98, 102, 82, 0.86);
      s += nozzle(146, 46, { scale: 0.72, flow: 0, clicked: done });
    }

    if (!done) {
      s += KL.svg.t(351, 122, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 218, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(316, 80, 70, 66, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(351, 122, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
        '</g>';
      s += KL.svg.t(200, 218, c.resTag.vi, c.resTag.en, { size: 22, weight: 800, fill: GREEN });
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-fuel-nozzle-w', '.p8vx .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8vx .wk-seg{flex-wrap:wrap}.p8vx .wk-seg button{min-height:46px;min-width:48px}.p8vx .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8vx'), redraw = [];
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
      alt: q('Hình vòi bơm xăng giả sử hoặc chi tiết cấu tạo cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Assumed fuel nozzle or detail picture for the chosen case. The result shows only after the guess.')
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
    marks: marks, CHANGE: CHANGE, CLUE: CLUE, GAMES: GAMES, NEED: NEED,
    draw: { r1: r1, path: path, shape: shape, rect: rect, dot: dot, zigzag: zigzag, tank: tank, nozzle: nozzle }
  };
  KL.registerWidget('p8-fuel-nozzle/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
