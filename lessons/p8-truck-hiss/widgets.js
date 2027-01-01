/* Widget for p8-truck-hiss:
 * (1) change one thing on an assumed 10 000 N brake chamber push and predict whether
 *     the push becomes weaker, stays almost the same, or becomes stronger;
 * (2) read an air-brake clue on a truck or bus and pick A, B or C.
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [0, 2, 2, 1, 1, 0]. Game 2 answer sequence: [1, 2, 2, 0, 0, 1]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (N|Pa|kPa|m²|m|s|giây|phút|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (N|Pa|kPa|m²|m|s|min|sentences|times)(?![a-z²³])/g, '$1\u00a0$2');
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
    TRUCK = '#1d4ed8', TRUCK_LIGHT = '#dbeafe',
    TANK = '#94a3b8', AIR_COMP = '#f97316', AIR_OUT = '#38bdf8',
    MEMB = '#dc2626', SHOE = '#92400e',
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

  /** Dense orange dots for compressed air or sparse light-blue dots for outside air. */
  function airDots(x, y, w, h, dense, compressed) {
    var col = compressed ? AIR_COMP : AIR_OUT;
    var cols = dense === 3 ? 5 : dense === 2 ? 4 : 3;
    var rows = dense === 3 ? 4 : dense === 2 ? 3 : 2;
    var s = '<g class="air-dots" data-dense="' + dense + '">';
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var cx = x + (c + 0.5) * (w / cols);
        var cy = y + (r + 0.5) * (h / rows);
        s += dot(cx, cy, compressed ? 2.8 : 2.3, col, null);
      }
    }
    s += '</g>';
    return s;
  }

  /** Side-view blue truck with black wheels and optional under-chassis grey air tank and hiss puffs. */
  function truck(x, y, opts) {
    opts = opts || {};
    var sc = opts.scale || 1;
    var bodyCol = opts.bodyCol || TRUCK;
    var s = '<g class="truck" transform="translate(' + r1(x) + ',' + r1(y) + ') scale(' + sc + ')">';
    /* Cargo box */
    s += rect(0, 8, 108, 52, bodyCol, INK, 2, 6);
    /* Cab */
    s += shape('M112,20 H144 L156,36 V60 H112 Z', bodyCol, INK, 2);
    /* Windshield */
    s += shape('M120,24 H140 L149,36 H120 Z', TRUCK_LIGHT, INK, 1.5);
    /* Chassis rail */
    s += rect(4, 60, 148, 8, LINE, INK, 1.5, 2);
    /* Grey cylindrical air tank under chassis */
    if (opts.tank !== false) {
      s += rect(52, 65, 42, 13, TANK, INK, 1.8, 6);
      if (opts.tankDots) s += airDots(56, 67, 34, 9, 2, true);
    }
    /* Horn on cab roof */
    if (opts.horn) {
      s += path('M124,18 L136,12 L136,20 Z', '#f59e0b', 2, ' fill="#fde68a"');
    }
    /* Black wheels */
    s += dot(28, 72, 15, INK, '#475569', ' stroke-width="2"');
    s += dot(28, 72, 6, SILVER, null);
    s += dot(126, 72, 15, INK, '#475569', ' stroke-width="2"');
    s += dot(126, 72, 6, SILVER, null);
    /* Hiss puff behind tank / wheel */
    if (opts.hiss) {
      s += path('M46,72 Q38,84 26,88 M44,68 Q34,76 22,78 M48,76 Q42,90 32,94', AIR_OUT, 2.4, ' stroke-linecap="round"');
    }
    s += '</g>';
    return s;
  }

  /** Round brake chamber with red curved membrane, grey pushrod, and compressed-air dots. */
  function chamber(cx, cy, r, opts) {
    opts = opts || {};
    var shell = opts.shell || '#ffffff';
    var dense = opts.dense != null ? opts.dense : 2;
    var curve = opts.pushed ? 10 : 3;
    var s = '<g class="chamber" data-r="' + r + '" data-dense="' + dense + '">';
    /* Left air inlet pipe */
    s += rect(cx - r - 18, cy - 6, 20, 12, SILVER, INK, 1.8, 2);
    /* Round chamber housing */
    s += dot(cx, cy, r, shell, INK, ' stroke-width="2.4"');
    /* Compressed air dots on left side */
    if (dense > 0) {
      s += airDots(cx - r + 5, cy - r * 0.55, r * 0.72, r * 1.1, dense, true);
    }
    /* Red curved membrane */
    var my1 = cy - r * 0.88, my2 = cy + r * 0.88;
    s += path('M' + r1(cx - 2) + ',' + r1(my1) + ' Q' + r1(cx + curve) + ',' + r1(cy) + ' ' + r1(cx - 2) + ',' + r1(my2),
      MEMB, 4, ' stroke-linecap="round"');
    /* Optional return spring on right side */
    if (opts.spring) {
      s += zigzag(cx + 6, cy - 10, cx + r - 4, cy - 10, 4, 4, LINE);
      s += zigzag(cx + 6, cy + 10, cx + r - 4, cy + 10, 4, 4, LINE);
    }
    /* Grey pushrod extending right */
    var rodX = cx + curve * 0.6;
    s += rect(rodX, cy - 4, r + 26, 8, GREY, INK, 1.6, 2);
    /* Push force arrow */
    if (opts.forceArrow) {
      s += KL.svg.arrow(rodX + r + 10, cy - 16, rodX + r + 32, cy - 16, RED, 3);
    }
    s += '</g>';
    return s;
  }

  /** Wheel drum with two brown brake shoes inside. */
  function brakeDrum(cx, cy, r, clamped) {
    var gap = clamped ? 4 : 10;
    var rIn = r - gap;
    var s = '<g class="drum" data-clamped="' + (clamped ? '1' : '0') + '">';
    s += dot(cx, cy, r, '#e2e8f0', INK, ' stroke-width="4"');
    /* Left brown shoe arc */
    s += path('M' + r1(cx - rIn * 0.55) + ',' + r1(cy - rIn * 0.72) +
      ' A' + r1(rIn) + ',' + r1(rIn) + ' 0 0 0 ' + r1(cx - rIn * 0.55) + ',' + r1(cy + rIn * 0.72),
      SHOE, 6, ' stroke-linecap="round"');
    /* Right brown shoe arc */
    s += path('M' + r1(cx + rIn * 0.55) + ',' + r1(cy - rIn * 0.72) +
      ' A' + r1(rIn) + ',' + r1(rIn) + ' 0 0 1 ' + r1(cx + rIn * 0.55) + ',' + r1(cy + rIn * 0.72),
      SHOE, 6, ' stroke-linecap="round"');
    s += dot(cx, cy, 6, LINE, null);
    s += '</g>';
    return s;
  }

  /* ---------- Game 1: Stronger or weaker push? Answer sequence: [0, 2, 2, 1, 1, 0] ---------- */
  var CHANGE_OPTS = [
    q('Yếu hơn 10 000 N', 'Weaker than 10 000 N'),
    q('Gần như vẫn thế', 'Almost the same'),
    q('Mạnh hơn 10 000 N', 'Stronger than 10 000 N')
  ];
  var CHANGE_RES = [
    q('yếu hơn 10 000 N', 'weaker than 10 000 N'),
    q('gần như vẫn thế', 'almost the same'),
    q('mạnh hơn 10 000 N', 'stronger than 10 000 N')
  ];
  var CHANGE = [
    {
      id: 's1', game: 'change', kind: 'lightPedal', answer: 0, opts: CHANGE_OPTS,
      tag: q('đạp nhẹ hơn mẫu', 'lighter pedal press'),
      ask: q('Giả sử ở lần đạp mẫu, khí nén đẩy cần bầu phanh với lực 10 000 N. Lần này tài xế đạp nhẹ hơn nên áp suất khí vào bầu thấp hơn, mọi thứ khác y nguyên. Lực đẩy lên cần sẽ thế nào?',
        'Assume a reference press gives a 10 000 N push on the brake rod. This time the driver presses more lightly so chamber pressure is lower while everything else stays the same. How does the push change?'),
      why: q('Áp suất khí vào bầu phanh thấp hơn trên cùng tấm màng nên lực đẩy lên cần yếu hơn 10 000 N.',
        'Lower air pressure acting on the same membrane gives a push weaker than 10 000 N.')
    },
    {
      id: 's2', game: 'change', kind: 'deepPedal', answer: 2, opts: CHANGE_OPTS,
      tag: q('đạp sâu hơn mẫu', 'deeper pedal press'),
      ask: q('So với lần đạp mẫu giả sử lực đẩy 10 000 N, lần này tài xế đạp sâu hơn nên áp suất khí vào bầu cao hơn, mọi thứ khác y nguyên. Lực đẩy lên cần sẽ thế nào?',
        'Compared with the assumed 10 000 N reference press, the driver presses deeper so chamber pressure is higher while everything else stays the same. How does the push change?'),
      why: q('Áp suất khí vào bầu cao hơn trên cùng tấm màng nên lực đẩy lên cần mạnh hơn 10 000 N.',
        'Higher air pressure on the same membrane produces a push stronger than 10 000 N.')
    },
    {
      id: 's3', game: 'change', kind: 'widerMembrane', answer: 2, opts: CHANGE_OPTS,
      tag: q('màng rộng hơn chút', 'slightly wider membrane'),
      ask: q('So với lần mẫu giả sử 10 000 N, bầu phanh lần này có tấm màng rộng hơn chút trong khi áp suất khí giữ y nguyên. Lực đẩy lên cần sẽ thế nào?',
        'Compared with the assumed 10 000 N reference, this chamber has a slightly wider membrane at the same air pressure. How does the push change?'),
      why: q('Cùng áp suất nhưng khí nén ép lên diện tích màng lớn hơn nên lực đẩy lên cần mạnh hơn 10 000 N.',
        'At the same pressure, compressed air presses over a larger membrane area, making the push stronger than 10 000 N.')
    },
    {
      id: 's4', game: 'change', kind: 'paintShell', answer: 1, opts: CHANGE_OPTS,
      tag: q('sơn lại vỏ bầu phanh', 'repainted chamber shell'),
      ask: q('So với lần mẫu giả sử 10 000 N, thợ chỉ sơn lại lớp sơn bên ngoài vỏ bầu phanh, giữ nguyên áp suất khí và kích cỡ màng. Lực đẩy lên cần sẽ thế nào?',
        'Compared with the assumed 10 000 N reference, a mechanic only repaints the outer chamber shell while pressure and membrane size stay unchanged. How does the push change?'),
      why: q('Lớp sơn bên ngoài không đổi áp suất khí hay diện tích màng, nên lực đẩy vẫn gần 10 000 N.',
        'Outside paint changes neither air pressure nor membrane area, so the push stays near 10 000 N.')
    },
    {
      id: 's5', game: 'change', kind: 'swapHorn', answer: 1, opts: CHANGE_OPTS,
      tag: q('thay còi trên nóc xe', 'swapped roof horn'),
      ask: q('So với lần mẫu giả sử 10 000 N, chủ xe chỉ thay cái còi mới trên nóc ca-bin, không đổi áp suất khí vào bầu phanh hay tấm màng. Lực đẩy lên cần sẽ thế nào?',
        'Compared with the assumed 10 000 N reference, the owner only swaps the roof horn while chamber pressure and membrane stay unchanged. How does the push change?'),
      why: q('Còi trên nóc không đổi áp suất trong bầu phanh hay diện tích màng, nên lực đẩy vẫn gần 10 000 N.',
        'A roof horn changes neither chamber pressure nor membrane area, so the push stays near 10 000 N.')
    },
    {
      id: 's6', game: 'change', kind: 'smallerMembrane', answer: 0, opts: CHANGE_OPTS,
      tag: q('màng nhỏ hơn chút', 'slightly smaller membrane'),
      ask: q('So với lần mẫu giả sử 10 000 N, bầu phanh lần này dùng tấm màng nhỏ hơn chút trong khi áp suất khí giữ y nguyên. Lực đẩy lên cần sẽ thế nào?',
        'Compared with the assumed 10 000 N reference, this chamber uses a slightly smaller membrane at the same air pressure. How does the push change?'),
      why: q('Cùng áp suất nhưng khí nén ép lên diện tích màng nhỏ hơn nên lực đẩy lên cần yếu hơn 10 000 N.',
        'At the same pressure, compressed air acts on a smaller membrane area, giving a push weaker than 10 000 N.')
    }
  ];

  /* ---------- Game 2: What does this clue tell? Answer sequence: [1, 2, 2, 0, 0, 1] ---------- */
  var CLUE = [
    {
      id: 'd1', game: 'clue', kind: 'underTanks', answer: 1,
      tag: q('mấy bình trụ dưới gầm', 'cylinders under chassis'),
      resTag: q('B. chứa khí nén dùng dần', 'B. store compressed air'),
      ask: q('Dưới gầm xe tải có gắn mấy bình kim loại hình trụ nằm ngang nối ống về phía máy nén và các bánh xe. Dấu này nói gì?',
        'Several horizontal metal cylinders sit under a truck chassis with pipes running to the compressor and wheels. What does this clue tell?'),
      opts: [
        q('A. Các bình dùng để chứa thêm nước mát tưới lên bánh xe lúc chạy', 'A. They store extra cooling water to spray onto the tyres'),
        q('B. Các bình chứa sẵn khí nén để có đủ hơi dùng cho nhiều lần thắng', 'B. They store compressed air ready for repeated braking'),
        q('C. Các bình chỉ là ống sắt rỗng gắn thêm cho gầm xe trông gọn hơn', 'C. They are empty metal tubes added just to tidy the frame')
      ],
      why: q('Máy nén ép không khí vô bình chứa dưới gầm để xe luôn có sẵn khí nén áp suất cao khi cần thắng.',
        'The compressor fills those under-chassis tanks so high-pressure air is ready whenever the driver brakes.')
    },
    {
      id: 'd2', game: 'clue', kind: 'hissOnRelease', answer: 2,
      tag: q('xì đúng lúc nhả chân', 'hiss on pedal release'),
      resTag: q('C. xả phần khí vừa dùng', 'C. vents the used air'),
      ask: q('Xe buýt vừa dừng ở trạm, đúng lúc tài xế nhả chân khỏi bàn đạp thắng thì gầm xe phát ra tiếng xì ngắn. Dấu này nói gì?',
        'Right as a stopped bus driver lifts their foot off the brake pedal, a short hiss sounds under the bus. What does this clue tell?'),
      opts: [
        q('A. Bàn đạp vừa mở van bơm thêm hơi mới từ ngoài vô thẳng bánh xe', 'A. Lifting the pedal pumps fresh air straight into the tyres'),
        q('B. Không khí ngoài vừa bị hút ngược vào trong gầm xe để làm nguội', 'B. Outside air is being sucked under the bus for cooling'),
        q('C. Phần khí nén vừa đẩy bầu phanh được xả ra ngoài để má phanh nhả', 'C. Compressed air just used in the chamber vents out to release')
      ],
      why: q('Khi nhả bàn đạp, lượng khí nén vừa dùng ở bầu phanh thoát nhanh ra không khí thường, tạo tiếng xì.',
        'When the pedal lifts, the compressed air used in the brake chamber escapes rapidly to outside air, making a hiss.')
    },
    {
      id: 'd3', game: 'clue', kind: 'tyresStillFull', answer: 2,
      tag: q('xì xong bánh vẫn căng', 'tyres stay firm after hiss'),
      resTag: q('C. không phải hơi bánh xe', 'C. not air from tyres'),
      ask: q('Nghe xe tải xì dài ở ngã tư mấy lần liên tiếp, nhưng nhìn kỹ cả bốn bánh xe vẫn tròn căng, không hề xẹp. Dấu này nói gì?',
        'A truck hisses several times at junctions, yet all four tyres remain firm and round with no sag. What does this clue tell?'),
      opts: [
        q('A. Bánh xe tải tự bơm đầy lại tức thì ngay sau mỗi lần bị xì hơi', 'A. Truck tyres instantly reinflate after every hiss'),
        q('B. Tiếng xì phát ra từ loa nhỏ gắn dưới gầm để báo người đi đường', 'B. A small speaker under the truck plays a hiss warning'),
        q('C. Luồng khí xả ra đến từ hệ thống thắng khí nén, không phải từ bánh xe', 'C. The escaping air comes from the air-brake system, not the tyres')
      ],
      why: q('Hệ thống thắng có bình chứa và đường xả riêng, tách biệt hẳn với hơi bơm bên trong bánh xe.',
        'The air-brake system has its own tanks and exhaust vents, completely separate from the air inside the tyres.')
    },
    {
      id: 'd4', game: 'clue', kind: 'dashGauge', answer: 0,
      tag: q('kim áp suất trên đồng hồ', 'air gauge on dashboard'),
      resTag: q('A. coi bình còn đủ khí', 'A. checks tank air level'),
      ask: q('Trên bảng đồng hồ trước mặt tài xế xe tải có riêng một mặt đồng hồ ghi kim đo áp suất khí nén. Dấu này nói gì?',
        'On the dashboard in front of a truck driver sits a dedicated gauge showing compressed-air pressure. What does this clue tell?'),
      opts: [
        q('A. Tài xế theo dõi áp suất trong bình chứa để chắc khí nén còn đủ thắng', 'A. The driver checks tank pressure to ensure enough air for braking'),
        q('B. Đồng hồ đo xem thùng hàng phía sau đang chở nặng bao nhiêu tấn', 'B. The gauge weighs how many tonnes of cargo sit in the back'),
        q('C. Đồng hồ chỉ cho biết gió ngoài trời đang thổi ngược chiều mạnh cỡ nào', 'C. The gauge only measures how hard the outside wind blows')
      ],
      why: q('Tài xế cần nhìn kim áp suất để biết bình chứa có đủ khí nén giữ an toàn khi vận hành không.',
        'The driver watches the pressure needle to make sure the air tanks hold enough pressure for safe braking.')
    },
    {
      id: 'd5', game: 'clue', kind: 'parkHiss', answer: 0,
      tag: q('đậu xe cũng nghe xì', 'hiss when parking'),
      resTag: q('A. xả khí để lò xo ghì', 'A. vents so springs hold'),
      ask: q('Xe tải tấp vô bãi dừng hẳn rồi tài xế kéo chốt thắng đậu xe, ngay lúc đó gầm xe lại xì một tiếng dài. Dấu này nói gì?',
        'A truck pulls into a yard, stops, and the driver pulls the parking knob; a long hiss sounds under the chassis. What does this clue tell?'),
      opts: [
        q('A. Khí nén giữ lò xo vừa xả ra để lò xo bung lên ép giữ bánh đứng yên', 'A. Air holding back the springs vents out so springs clamp the wheels'),
        q('B. Máy nén đang xả sạch toàn bộ không khí trong ca-bin trước khi khoá cửa', 'B. The compressor empties all cabin air before locking the doors'),
        q('C. Bình nhiên liệu vừa mở nắp tự động để xả bớt hơi nóng sau chuyến đi', 'C. The fuel tank opens automatically to vent heat after a trip')
      ],
      why: q('Khi đậu xe, xả phần khí nén giữ lò xo giúp lò xo bung ra ép chặt má phanh, giữ xe đứng yên.',
        'Parking vents the air holding back the strong springs so they push the brake shoes firmly against the wheels.')
    },
    {
      id: 'd6', game: 'clue', kind: 'lightFootHeavyTruck', answer: 1,
      tag: q('đạp nhẹ mà xe nặng dừng', 'light foot stops heavy truck'),
      resTag: q('B. khí nén đẩy phần nặng', 'B. compressed air does heavy push'),
      ask: q('Chiếc xe tải chở đầy hàng nặng hàng chục tấn, vậy mà tài xế chỉ đạp nhẹ chân bàn đạp là xe đã hãm chậm lại êm. Dấu này nói gì?',
        'A heavily loaded truck weighs tens of tonnes, yet a light press on the pedal slows it smoothly. What does this clue tell?'),
      opts: [
        q('A. Sức chân tài xế xe tải tự ép trực tiếp toàn bộ má phanh ở mọi bánh', 'A. The driver’s leg directly squeezes every brake shoe on all wheels'),
        q('B. Bàn đạp chỉ mở van, còn khí nén áp suất cao làm phần đẩy mạnh ở bầu phanh', 'B. The pedal opens a valve while high-pressure air does the heavy push'),
        q('C. Mặt đường nhựa tự hút bánh xe đứng lại hễ tài xế buông chân ga ra', 'C. The tarmac pulls the wheels to a halt as soon as the driver coasts')
      ],
      why: q('Chân tài xế chỉ điều khiển van mở nhiều hay ít; khí nén trong bình mới là lực chính đẩy màng bầu phanh.',
        'The driver’s foot only meters a valve; compressed air from the tanks supplies the strong push on the membrane.')
    }
  ];

  var GAMES = [
    {
      id: 'change', task: 'p8ph-t1',
      name: q('Lực đẩy mạnh hơn hay yếu hơn?', 'Stronger or weaker push?'),
      rule: q('Mỗi ca đổi đúng một thứ so với lần đạp mẫu giả sử lực đẩy là 10 000 N. Con đoán lực đẩy lên cần sẽ thế nào.',
        'Each case changes one thing from an assumed 10 000 N reference push. Predict how the push on the rod changes.'),
      cases: CHANGE
    },
    {
      id: 'clue', task: 'p8ph-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Quan sát dấu hiệu ở xe tải hay xe buýt rồi chọn ý A, B hay C đúng nhất.',
        'Look at the clue on the truck or bus and pick the best option A, B or C.'),
      cases: CLUE
    }
  ];

  var NEED = 4;

  function changeBadge(ans) {
    var col = ans === 0 ? RED : ans === 1 ? BLUE : GREEN;
    var bg = ans === 0 ? '#fee2e2' : ans === 1 ? '#dbeafe' : '#dcfce7';
    var s = rect(326, 84, 60, 58, bg, col, 2.5, 10, ' class="badge" data-ans="' + ans + '"');
    if (ans === 0) s += KL.svg.arrow(356, 96, 356, 130, RED, 4.5);
    else if (ans === 1) s += path('M341,108 H371 M341,118 H371', BLUE, 4, ' stroke-linecap="round"');
    else s += KL.svg.arrow(356, 130, 356, 96, GREEN, 4.5);
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'change') {
      /* Left: reference chamber (r = 30, dense = 2) */
      s += chamber(66, 114, 30, { dense: 2, pushed: done, forceArrow: done });
      s += KL.svg.arrow(140, 114, 168, 114, LINE, 3.4);

      /* Right: modified chamber */
      if (c.kind === 'lightPedal') {
        s += chamber(228, 114, 30, { dense: 1, pushed: done });
      } else if (c.kind === 'deepPedal') {
        s += chamber(228, 114, 30, { dense: 3, pushed: done, forceArrow: done });
      } else if (c.kind === 'widerMembrane') {
        s += chamber(228, 114, 38, { dense: 2, pushed: done, forceArrow: done });
      } else if (c.kind === 'paintShell') {
        s += chamber(228, 114, 30, { dense: 2, shell: '#fef08a', pushed: done, forceArrow: done });
      } else if (c.kind === 'swapHorn') {
        s += chamber(228, 114, 30, { dense: 2, pushed: done, forceArrow: done });
        s += path('M220,66 L242,56 L242,74 Z', '#d97706', 2, ' fill="#fde68a"');
      } else {
        /* smallerMembrane */
        s += chamber(228, 114, 22, { dense: 2, pushed: done });
      }

      if (!done) {
        s += KL.svg.t(356, 122, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 218, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        var resCol = c.answer === 0 ? RED : c.answer === 1 ? BLUE : GREEN;
        s += '<g class="found" data-ans="' + c.answer + '">' + changeBadge(c.answer) + '</g>';
        s += KL.svg.t(200, 218, CHANGE_RES[c.answer].vi, CHANGE_RES[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: clue */
    if (c.kind === 'underTanks') {
      s += truck(44, 68, { scale: 1.35, tank: true, tankDots: done });
      s += rect(108, 150, 70, 28, 'none', RED, 2.2, 8, ' stroke-dasharray="5 3"');
    } else if (c.kind === 'hissOnRelease') {
      s += truck(52, 66, { scale: 1.32, tank: true, hiss: true });
      if (done) s += airDots(64, 152, 42, 24, 1, false);
    } else if (c.kind === 'tyresStillFull') {
      s += truck(52, 66, { scale: 1.32, tank: true, hiss: true });
      s += dot(89, 161, 24, 'none', GREEN, ' stroke-width="2.2" stroke-dasharray="5 3"');
    } else if (c.kind === 'dashGauge') {
      s += dot(168, 114, 54, '#ffffff', INK, ' stroke-width="3"');
      s += path('M128,114 A40,40 0 0 1 208,114', '#e2e8f0', 8, ' stroke-linecap="round"');
      s += path('M176,76 A40,40 0 0 1 208,114', '#22c55e', 8, ' stroke-linecap="round"');
      s += path('M128,114 A40,40 0 0 1 144,82', RED, 8, ' stroke-linecap="round"');
      s += path('M168,114 L196,90', INK, 3.4, ' stroke-linecap="round"');
      s += dot(168, 114, 6, INK, null);
    } else if (c.kind === 'parkHiss') {
      s += chamber(102, 114, 34, { dense: done ? 0 : 2, spring: true });
      s += brakeDrum(236, 114, 42, done);
    } else {
      /* lightFootHeavyTruck */
      s += truck(44, 72, { scale: 1.15, tank: true, tankDots: true });
      s += KL.svg.arrow(238, 120, 272, 120, AIR_COMP, 3.6);
      s += brakeDrum(280, 120, 24, done);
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
    KL.ui.addStyle('p8-truck-hiss-w', '.p8ph .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8ph .wk-seg{flex-wrap:wrap}.p8ph .wk-seg button{min-height:46px;min-width:48px}.p8ph .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8ph'), redraw = [];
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
      alt: q('Hình bầu phanh khí nén hoặc chi tiết xe tải cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Brake chamber or truck clue picture for the chosen case. The result shows only after the guess.')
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
    draw: { r1: r1, path: path, shape: shape, rect: rect, dot: dot, zigzag: zigzag, airDots: airDots, truck: truck, chamber: chamber, brakeDrum: brakeDrum }
  };
  KL.registerWidget('p8-truck-hiss/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
