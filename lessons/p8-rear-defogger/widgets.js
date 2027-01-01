/* Widget for p8-rear-defogger:
 * (1) Change one thing on an assumed rear car window (12 heater lines, medium mist, full battery)
 * and predict whether the window clears slower, almost the same, or faster.
 * (2) Identify the main job of electric current in six everyday or workshop devices.
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [1, 0, 0, 2, 2, 1]. Game 2 answer sequence: [0, 2, 2, 1, 1, 0]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|A|phút|giây|sợi|lần|câu|tấm|kiểu|chiếc|mức|thùng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|A|minutes?|min|seconds?|s|lines?|times?|cases?|panes?|types?|cars?|levels?)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', GREY = '#cbd5e1',
    GLASS = '#e0f2fe', WIRE = '#92400e', BUS = '#78350f', MIST = '#94a3b8',
    BLUE = '#1d4ed8', ORANGE = '#ea580c', RED = '#dc2626', GREEN = '#15803d',
    AMBER = '#d97706', GOLD = '#f59e0b';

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
  function poly(points, fill, stroke, sw, extra) {
    return '<polygon points="' + points + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '" stroke-linejoin="round"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, extra) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.6"' : '') + (extra || '') + '/>';
  }

  /** Rear car window trapezoid: light blue glass, dark grey border, two dark brown side busbars,
   *  brown horizontal heater lines, optional mist dots, clear stripes, heat waves, current arrows, broken lines. */
  function rearWindow(x, y, w, h, opts) {
    opts = opts || {};
    var inset = opts.inset != null ? opts.inset : 12;
    var n = opts.lines != null ? opts.lines : 6;
    var mist = opts.mist || 'med'; /* 'none' | 'thin' | 'med' | 'thick' */
    var clear = opts.clear || 'none'; /* 'none' | 'stripes' | 'full' | 'topHalf' */
    var broken = opts.broken || [];
    var s = '<g class="rear-win" data-lines="' + n + '">';
    var pts = r1(x + inset) + ',' + r1(y) + ' ' +
      r1(x + w - inset) + ',' + r1(y) + ' ' +
      r1(x + w) + ',' + r1(y + h) + ' ' +
      r1(x) + ',' + r1(y + h);
    s += poly(pts, GLASS, LINE, 2.4);

    /* Mist dots across glass before clearing */
    if (mist !== 'none' && clear !== 'full') {
      var rows = mist === 'thin' ? 3 : 5;
      var cols = mist === 'thin' ? 5 : 8;
      var rDot = mist === 'thin' ? 1.5 : mist === 'thick' ? 2.8 : 2.1;
      for (var ri = 0; ri < rows; ri++) {
        var my = y + 10 + ri * ((h - 20) / Math.max(1, rows - 1));
        if (clear === 'topHalf' && my < y + h * 0.52) continue;
        for (var ci = 0; ci < cols; ci++) {
          var mx = x + inset + 8 + ci * ((w - 2 * inset - 16) / Math.max(1, cols - 1));
          s += dot(mx, my, rDot, MIST);
        }
      }
    }

    /* Side busbars */
    var bxL = x + inset + 4, bxR = x + w - inset - 4;
    s += path('M' + r1(bxL) + ',' + r1(y + 8) + ' L' + r1(x + 8) + ',' + r1(y + h - 8), BUS, 4.5, ' stroke-linecap="round"');
    s += path('M' + r1(bxR) + ',' + r1(y + 8) + ' L' + r1(x + w - 8) + ',' + r1(y + h - 8), BUS, 4.5, ' stroke-linecap="round"');

    /* Horizontal heater lines */
    for (var i = 0; i < n; i++) {
      var frac = (i + 1) / (n + 1);
      var ly = y + 8 + frac * (h - 16);
      var lx1 = bxL - frac * (inset - 4);
      var lx2 = bxR + frac * (inset - 4);
      var isBroken = broken.indexOf(i) >= 0;

      /* Clear stripe hugging each unbroken line */
      if ((clear === 'stripes' && !isBroken) || (clear === 'topHalf' && i < n / 2)) {
        s += rect(lx1 + 2, ly - 5, lx2 - lx1 - 4, 10, '#f0f9ff', null, 0, 3);
      }
      if (isBroken) {
        var mid = (lx1 + lx2) / 2;
        s += path('M' + r1(lx1) + ',' + r1(ly) + ' H' + r1(mid - 7), WIRE, 2.2);
        s += path('M' + r1(mid + 7) + ',' + r1(ly) + ' H' + r1(lx2), WIRE, 2.2);
      } else {
        s += path('M' + r1(lx1) + ',' + r1(ly) + ' H' + r1(lx2), WIRE, 2.2);
        if (opts.heat && i % 2 === 0) {
          var hx = (lx1 + lx2) / 2;
          s += path('M' + r1(hx - 14) + ',' + r1(ly - 4) + ' Q' + r1(hx - 10) + ',' + r1(ly - 9) + ' ' + r1(hx - 6) + ',' + r1(ly - 4) +
            ' M' + r1(hx + 6) + ',' + r1(ly - 4) + ' Q' + r1(hx + 10) + ',' + r1(ly - 9) + ' ' + r1(hx + 14) + ',' + r1(ly - 4), ORANGE, 1.8);
        }
        if (opts.current && (i === 0 || i === n - 1)) {
          s += KL.svg.arrow(lx1 + 14, ly, lx1 + 36, ly, BLUE, 2.4);
        }
      }
    }
    s += '</g>';
    return s;
  }

  /** Simple car battery rectangle with + and - posts. */
  function battery(x, y, w, h, opts) {
    opts = opts || {};
    var weak = !!opts.weak;
    var s = '<g class="battery">';
    s += rect(x + 8, y - 6, 10, 6, LINE, LINE, 1, 2);
    s += rect(x + w - 18, y - 6, 10, 6, LINE, LINE, 1, 2);
    s += rect(x, y, w, h, weak ? '#fef2f2' : GREY, weak ? RED : LINE, 2.2, 5);
    s += path('M' + r1(x + 10) + ',' + r1(y + h * 0.5) + ' H' + r1(x + 22) +
      ' M' + r1(x + 16) + ',' + r1(y + h * 0.5 - 6) + ' V' + r1(y + h * 0.5 + 6), RED, 2.4);
    s += path('M' + r1(x + w - 22) + ',' + r1(y + h * 0.5) + ' H' + r1(x + w - 10), BLUE, 2.4);
    s += '</g>';
    return s;
  }

  /* ---------- Game 1: Slower or faster? Answer sequence: [1, 0, 0, 2, 2, 1] ---------- */
  var SPEED_OPTS = [
    q('Chậm hơn', 'Slower'),
    q('Gần như vẫn thế', 'Almost the same'),
    q('Nhanh hơn', 'Faster')
  ];
  var SPEED_RES = [
    q('chậm hơn', 'slower'),
    q('gần như vẫn thế', 'almost the same'),
    q('nhanh hơn', 'faster')
  ];
  var SPEED = [
    {
      id: 's1', game: 'speed', kind: 'buttonColor', answer: 1, opts: SPEED_OPTS,
      tag: q('đổi màu cái nút bấm', 'change switch colour'),
      ask: q('So với ca mẫu giả sử (kính sau 12 sợi, mờ vừa phải, ắc quy đầy), chỉ đổi màu cái nút bấm trên bảng điều khiển. Kính trong lại nhanh hay chậm hơn?',
        'Compared with the assumed window (12 lines, medium mist, full battery), only the dashboard button colour changes. Does it clear faster or slower?'),
      why: q('Màu vỏ nút bấm không đổi lượng nhiệt kính nhận hay lượng nước bám, nên kính trong gần như vẫn thế.',
        'The button colour changes neither the heat received nor the mist on the glass, so clearing stays almost the same.')
    },
    {
      id: 's2', game: 'speed', kind: 'weakBattery', answer: 0, opts: SPEED_OPTS,
      tag: q('ắc quy yếu, dòng nhỏ', 'weak battery, low current'),
      ask: q('Ắc quy yếu nên dòng điện chạy qua các sợi nhỏ đi rõ rệt, các yếu tố khác giữ như cũ. Kính trong lại nhanh hay chậm hơn?',
        'The battery is weak so current through the lines drops noticeably, with everything else equal. Does it clear faster or slower?'),
      why: q('Dòng điện nhỏ hơn làm sợi toả ít nhiệt hơn, kính nhận ít nhiệt hơn nên nước bay hơi chậm hơn.',
        'Smaller current means the lines give off less heat, so the glass warms less and clears slower.')
    },
    {
      id: 's3', game: 'speed', kind: 'coldWeather', answer: 0, opts: SPEED_OPTS,
      tag: q('đậu ngoài trời lạnh hơn', 'parked in colder air'),
      ask: q('Xe đậu ngoài trời lạnh hơn nhiều so với ca mẫu, kính lạnh cóng hơn, số sợi và ắc quy như cũ. Kính trong lại nhanh hay chậm hơn?',
        'The car is parked in much colder air so the glass starts colder, with the same lines and battery. Does it clear faster or slower?'),
      why: q('Kính lạnh hơn và mất nhiệt ra không khí lạnh nhanh hơn, nên cần nhiều thời gian hơn để làm ấm và bay hơi nước.',
        'Colder glass loses heat faster to cold air, so it takes longer to warm up and evaporate the mist.')
    },
    {
      id: 's4', game: 'speed', kind: 'moreLines', answer: 2, opts: SPEED_OPTS,
      tag: q('in thêm 6 sợi vô giữa', 'print 6 more lines'),
      ask: q('Nhà máy in thêm 6 sợi giống hệt vô xen giữa 12 sợi cũ trên cùng tấm kính, ắc quy đầy và mờ như cũ. Kính trong lại nhanh hay chậm hơn?',
        'The factory prints 6 identical lines between the 12 old ones on the same glass, same mist and battery. Does it clear faster or slower?'),
      why: q('Nhiều sợi hơn và các sợi gần nhau hơn giúp kính nhận nhiều nhiệt hơn và lan đều hơn, nên trong lại nhanh hơn.',
        'More, closer lines deliver more heat across the glass more evenly, so the window clears faster.')
    },
    {
      id: 's5', game: 'speed', kind: 'thinMist', answer: 2, opts: SPEED_OPTS,
      tag: q('chỉ bám lớp nước mỏng', 'only a very thin mist'),
      ask: q('Kính sau chỉ bám một lớp nước thật mỏng so với ca mẫu, số sợi và ắc quy giữ nguyên. Kính trong lại nhanh hay chậm hơn?',
        'Only a very thin mist coats the rear glass compared with the model, with the same lines and battery. Does it clear faster or slower?'),
      why: q('Lượng nước bám ít hơn nhiều nên với cùng lượng nhiệt từ các sợi, nước bay hơi hết nhanh hơn.',
        'Much less water sits on the glass, so the same heat from the lines evaporates it faster.')
    },
    {
      id: 's6', game: 'speed', kind: 'wipePlate', answer: 1, opts: SPEED_OPTS,
      tag: q('lau bụi bảng số xe', 'wipe dust off plate'),
      ask: q('Trước khi bấm nút sấy kính, bác tài lấy khăn lau sạch bụi trên cái bảng số xe phía sau. Kính trong lại nhanh hay chậm hơn?',
        'Before pressing the defogger switch, the driver wipes dust off the rear number plate. Does the window clear faster or slower?'),
      why: q('Bảng số xe nằm tách biệt ngoài kính, lau bụi ở đó không đổi nhiệt trên kính hay lượng nước bám nên gần như vẫn thế.',
        'The number plate is separate from the glass, so wiping it changes neither glass heat nor mist.')
    }
  ];

  /* ---------- Game 2: Main job of current? Answer sequence: [0, 2, 2, 1, 1, 0] ---------- */
  var JOB_OPTS = [
    q('A. Làm nóng', 'A. Heating'),
    q('B. Phát sáng', 'B. Giving light'),
    q('C. Tác dụng hoá học', 'C. Chemical effect')
  ];
  var JOB_RES = [
    q('A. làm nóng', 'A. heating'),
    q('B. phát sáng', 'B. giving light'),
    q('C. tác dụng hoá học', 'C. chemical effect')
  ];
  var JOB = [
    {
      id: 'd1', game: 'job', kind: 'riceCooker', answer: 0, opts: JOB_OPTS,
      tag: q('nồi cơm điện', 'rice cooker'),
      ask: q('Khi cắm điện và bật nút nấu nồi cơm điện, dòng điện làm việc chính nào để nấu chín gạo?',
        'When a rice cooker is switched on to cook, what is the main job of the electric current?'),
      why: q('Nồi cơm điện dùng tác dụng nhiệt của dòng điện làm nóng mâm nhiệt để đun sôi nước và làm chín cơm.',
        'A rice cooker uses the thermal effect of current to heat the base plate and cook the rice.')
    },
    {
      id: 'd2', game: 'job', kind: 'silverBath', answer: 2, opts: JOB_OPTS,
      tag: q('bể mạ bạc kim hoàn', 'silver-plating bath'),
      ask: q('Ở tiệm kim hoàn, thợ nhúng chiếc nhẫn vô bể mạ bạc có dòng điện chạy qua để phủ lớp bạc mỏng. Dòng điện làm việc chính nào?',
        'At a jeweller’s, a ring sits in a silver-plating bath with electric current to gain a silver coat. What is the main job of the current?'),
      why: q('Dòng điện đi qua dung dịch muối bạc tách bạc bám lên chiếc nhẫn: đó là tác dụng hoá học.',
        'Current passing through the silver salt solution deposits silver onto the ring: the chemical effect.')
    },
    {
      id: 'd3', game: 'job', kind: 'zincBath', answer: 2, opts: JOB_OPTS,
      tag: q('bể mạ kẽm bù loong', 'zinc-plating bath'),
      ask: q('Trong xưởng cơ khí, thợ cho dòng điện qua bể mạ kẽm để phủ lớp kẽm chống gỉ cho mấy con bù loong. Dòng điện làm việc chính nào?',
        'In a workshop, current runs through a zinc-plating bath to coat bolts against rust. What is the main job of the current?'),
      why: q('Dòng điện tách kẽm từ dung dịch bám lên mặt bù loong là nhờ tác dụng hoá học của dòng điện.',
        'Separating zinc from the solution to coat the bolts relies on the chemical effect of current.')
    },
    {
      id: 'd4', game: 'job', kind: 'ledSign', answer: 1, opts: JOB_OPTS,
      tag: q('bảng chữ LED trước tiệm', 'LED shop sign'),
      ask: q('Buổi tối, bảng chữ LED trước cửa tiệm bật sáng rõ để người đi đường đọc tên tiệm. Dòng điện làm việc chính nào?',
        'At night, an LED shop sign lights up brightly so passers-by can read the name. What is the main job of the current?'),
      why: q('Các bóng LED dùng tác dụng phát sáng của dòng điện để tạo chữ sáng rõ mà toả ít nhiệt.',
        'LEDs use the light effect of electric current to shine brightly while giving off little heat.')
    },
    {
      id: 'd5', game: 'job', kind: 'tvLed', answer: 1, opts: JOB_OPTS,
      tag: q('đèn LED báo ti vi mở', 'TV power LED'),
      ask: q('Chấm đèn LED nhỏ ở góc dưới ti vi sáng lên để báo máy đang mở. Dòng điện qua chấm đèn đó làm việc chính nào?',
        'The tiny LED dot on the lower edge of a TV glows to show power is on. What is the main job of current in that LED?'),
      why: q('Đèn LED nhỏ chỉ dùng tác dụng phát sáng của dòng điện để làm tín hiệu báo trạng thái máy.',
        'The tiny indicator LED uses the light effect of current to signal that the TV is on.')
    },
    {
      id: 'd6', game: 'job', kind: 'rearLines', answer: 0, opts: JOB_OPTS,
      tag: q('sợi trên kính sau xe', 'rear car window lines'),
      ask: q('Mấy sợi mảnh in trên kính sau xe hơi khi bấm nút bật mạch. Dòng điện chạy qua các sợi đó làm việc chính nào?',
        'When the rear car window switch is pressed, what is the main job of current running through the thin brown lines?'),
      why: q('Dòng điện chạy qua các sợi in trên kính dùng tác dụng nhiệt để làm ấm kính cho hơi nước bay hơi.',
        'Current through the printed lines uses the thermal effect to warm the glass so mist evaporates.')
    }
  ];

  var GAMES = [
    {
      id: 'speed', task: 'p8jl-t1',
      name: q('Kính trong lại chậm hơn hay nhanh hơn?', 'Does the rear window clear slower or faster?'),
      rule: q('Ca mẫu giả sử: kính sau 12 sợi, mờ vừa phải, ắc quy đầy. Mỗi ca đổi một thứ, đoán kính trong lại chậm hơn, vẫn thế hay nhanh hơn.',
        'Assumed model: 12 lines, medium mist, full battery. Each case changes one thing; predict whether clearing is slower, the same, or faster.'),
      cases: SPEED
    },
    {
      id: 'job', task: 'p8jl-t2',
      name: q('Dòng điện làm việc chính gì?', 'What is the main job of the electric current?'),
      rule: q('Xem thiết bị trong hình rồi chọn tác dụng chính của dòng điện: A làm nóng, B phát sáng hay C tác dụng hoá học.',
        'Look at the device and pick the main job of electric current: A heating, B giving light, or C chemical effect.'),
      cases: JOB
    }
  ];

  var NEED = 4;

  function speedBadge(ans) {
    var col = ans === 2 ? GREEN : ans === 1 ? BLUE : RED;
    var bg = ans === 2 ? '#dcfce7' : ans === 1 ? '#dbeafe' : '#fee2e2';
    var s = rect(326, 80, 58, 56, bg, col, 2.5, 10, ' class="badge" data-ans="' + ans + '"');
    if (ans === 2) s += KL.svg.arrow(355, 124, 355, 92, GREEN, 4.5);
    else if (ans === 1) s += path('M340,104 H370 M340,114 H370', BLUE, 4, ' stroke-linecap="round"');
    else s += KL.svg.arrow(355, 92, 355, 124, RED, 4.5);
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'speed') {
      /* Left: reference window (6 drawn lines representing 12); right: modified setup */
      s += rearWindow(20, 62, 118, 90, { lines: 5, mist: 'med', clear: done ? 'stripes' : 'none', heat: done });
      s += KL.svg.arrow(144, 108, 170, 108, LINE, 3.4);

      if (c.kind === 'buttonColor') {
        s += rearWindow(178, 62, 118, 90, { lines: 5, mist: 'med', clear: done ? 'stripes' : 'none', heat: done });
        s += rect(218, 158, 38, 22, GOLD, AMBER, 2, 5);
        s += path('M228,174 Q231,168 228,162 M237,174 Q240,168 237,162 M246,174 Q249,168 246,162', INK, 1.8);
      } else if (c.kind === 'weakBattery') {
        s += rearWindow(178, 50, 118, 86, { lines: 5, mist: 'med', clear: 'none', heat: false });
        s += battery(208, 146, 58, 32, { weak: true });
      } else if (c.kind === 'coldWeather') {
        s += rearWindow(178, 62, 118, 90, { lines: 5, mist: 'thick', clear: 'none', heat: false });
        /* Cold snowflake crystal above glass */
        s += path('M237,24 V52 M223,38 H251 M227,28 L247,48 M247,28 L227,48', '#0284c7', 2.4, ' stroke-linecap="round"');
      } else if (c.kind === 'moreLines') {
        s += rearWindow(178, 62, 118, 90, { lines: 8, mist: 'med', clear: done ? 'full' : 'none', heat: done });
      } else if (c.kind === 'thinMist') {
        s += rearWindow(178, 62, 118, 90, { lines: 5, mist: 'thin', clear: done ? 'full' : 'none', heat: done });
      } else {
        /* wipePlate */
        s += rearWindow(178, 50, 118, 84, { lines: 5, mist: 'med', clear: done ? 'stripes' : 'none', heat: done });
        s += rect(204, 144, 66, 26, '#ffffff', LINE, 2, 4);
        s += path('M214,157 H260', SLATE, 3, ' stroke-linecap="round"');
      }

      if (!done) {
        s += KL.svg.t(355, 118, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 218, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        var col = c.answer === 2 ? GREEN : c.answer === 1 ? BLUE : RED;
        s += '<g class="found" data-ans="' + c.answer + '">' + speedBadge(c.answer) + '</g>';
        s += KL.svg.t(200, 218, SPEED_RES[c.answer].vi, SPEED_RES[c.answer].en, { size: 22, weight: 800, fill: col });
      }
      return s;
    }

    /* Game 2: job of electric current */
    s += rect(24, 34, 264, 144, '#ffffff', LINE, 2, 12);
    if (c.kind === 'riceCooker') {
      /* Pot body + lid + steam */
      s += rect(102, 86, 108, 72, '#e2e8f0', LINE, 2.2, 14);
      s += rect(108, 72, 96, 16, '#cbd5e1', LINE, 2, 8);
      s += rect(144, 64, 24, 8, SLATE, LINE, 1.8, 3);
      s += rect(144, 118, 24, 14, '#fef08a', AMBER, 1.6, 4);
      if (done) {
        s += path('M134,58 Q138,48 134,40 M156,58 Q160,48 156,40 M178,58 Q182,48 178,40', ORANGE, 2.6, ' stroke-linecap="round"');
      }
    } else if (c.kind === 'silverBath' || c.kind === 'zincBath') {
      var liq = c.kind === 'silverBath' ? '#e0f2fe' : '#dbeafe';
      s += rect(86, 78, 140, 82, liq, LINE, 2.2, 6);
      s += battery(128, 42, 56, 22);
      s += path('M128,53 H114 V96', RED, 2.2);
      s += path('M184,53 H198 V96', BLUE, 2.2);
      s += rect(106, 96, 16, 46, '#94a3b8', LINE, 1.8, 2);
      if (c.kind === 'silverBath') {
        s += dot(198, 120, 14, 'none', done ? '#64748b' : '#b45309', ' stroke-width="5"');
      } else {
        s += rect(188, 98, 20, 10, done ? '#94a3b8' : '#78350f', LINE, 1.6, 2);
        s += rect(193, 108, 10, 34, done ? '#cbd5e1' : '#92400e', LINE, 1.6, 2);
      }
    } else if (c.kind === 'ledSign') {
      s += rect(64, 62, 184, 84, '#0f172a', LINE, 2.4, 10);
      for (var lx = 86; lx <= 226; lx += 28) {
        s += dot(lx, 104, 8, done ? '#facc15' : '#fde68a', AMBER);
      }
      if (done) {
        s += path('M90,52 L84,42 M156,50 V38 M222,52 L228,42', GOLD, 2.6, ' stroke-linecap="round"');
      }
    } else if (c.kind === 'tvLed') {
      s += rect(74, 52, 164, 96, '#1e293b', LINE, 2.4, 8);
      s += rect(84, 62, 144, 70, '#334155', SLATE, 1.4, 4);
      s += rect(138, 148, 36, 12, SLATE, LINE, 1.6, 2);
      s += dot(222, 140, 5, done ? '#22c55e' : '#ef4444', '#ffffff');
      if (done) {
        s += path('M222,128 V120 M232,140 H240 M230,132 L236,126', '#22c55e', 2.2, ' stroke-linecap="round"');
      }
    } else {
      /* rearLines */
      s += rearWindow(78, 56, 156, 100, { lines: 5, mist: 'med', clear: done ? 'stripes' : 'none', heat: done });
    }

    if (!done) {
      s += KL.svg.t(348, 118, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 218, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(314, 76, 68, 64, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(348, 118, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
        '</g>';
      s += KL.svg.t(200, 218, JOB_RES[c.answer].vi, JOB_RES[c.answer].en, { size: 22, weight: 800, fill: GREEN });
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-rear-defogger-w', '.p8jl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8jl .wk-seg{flex-wrap:wrap}.p8jl .wk-seg button{min-height:46px;min-width:48px}.p8jl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8jl'), redraw = [];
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
      alt: q('Hình kính sau xe hơi giả sử hoặc thiết bị điện cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Assumed rear car window or electrical device picture for the chosen case. Result appears only after guessing.')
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
    marks: marks, SPEED: SPEED, JOB: JOB, GAMES: GAMES, NEED: NEED,
    draw: {
      r1: r1, path: path, shape: shape, rect: rect, poly: poly, dot: dot,
      rearWindow: rearWindow, battery: battery
    }
  };
  KL.registerWidget('p8-rear-defogger/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
