/* Widget for p8-water-clock: (1) faster, same or slower outflow right when the bottom hole opens,
 * (2) what a clue on a water clock or tap shows (A, B or C).
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [0, 2, 2, 1, 1, 0]. Game 2 answer sequence: [2, 0, 0, 1, 1, 2]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm³|cm²|cm|mm|ml|m|°C|giọt|phút|giờ|tháng|vạch|năm)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm³|cm²|cm|mm|ml|m|°C|drops|min|hr|hours|hour|months|marks)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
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
    POT = '#e2e8f0', BRONZE = '#d97706', BRONZE_LIGHT = '#fde68a',
    RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#ea580c',
    SAND = '#92400e', GREY = '#cbd5e1';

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

  /** Water pot (straight if topW === botW, flared if topW > botW) standing on baseY, height h.
   *  waterH is water depth above baseY in px. Draws body, water fill, rim, optional hole, stream,
   *  overflow spout, ticks, sand grain, grit layer or lid. */
  function pot(cx, baseY, topW, botW, h, waterH, opts) {
    opts = opts || {};
    var topY = baseY - h;
    var tl = cx - topW / 2, tr = cx + topW / 2, bl = cx - botW / 2, br = cx + botW / 2;
    var wallFill = opts.wallFill || '#ffffff';
    var wallStroke = opts.wallStroke || LINE;
    var s = '';

    /* Outer pot silhouette */
    s += poly(
      r1(tl) + ',' + r1(topY) + ' ' + r1(tr) + ',' + r1(topY) + ' ' +
      r1(br) + ',' + r1(baseY) + ' ' + r1(bl) + ',' + r1(baseY),
      wallFill, null, 0,
      ' class="pot-body" data-topw="' + topW + '" data-botw="' + botW + '" data-wh="' + r1(waterH) + '"'
    );

    /* Water fill interpolated to exact pot width at waterH */
    if (waterH > 0) {
      var wh = Math.min(waterH, h - 2);
      var frac = wh / h;
      var surfW = botW + (topW - botW) * frac;
      var surfY = baseY - wh;
      var sl = cx - surfW / 2, sr = cx + surfW / 2;
      s += poly(
        r1(sl + 1.5) + ',' + r1(surfY) + ' ' + r1(sr - 1.5) + ',' + r1(surfY) + ' ' +
        r1(br - 1.5) + ',' + r1(baseY - 1) + ' ' + r1(bl + 1.5) + ',' + r1(baseY - 1),
        opts.waterCol || WATER, null, 0, ' class="pot-water" data-h="' + r1(wh) + '"'
      );
      s += path('M' + r1(sl + 1) + ',' + r1(surfY) + ' H' + r1(sr - 1), SURF, 2.5);
    }

    /* Optional sediment / grit layer on bottom */
    if (opts.grit) {
      s += rect(bl + 2, baseY - 8, botW - 4, 7, SAND, null, 0, 2);
    }

    /* Open-top walls (left, bottom with optional gap for hole, right) */
    var holeW = opts.holeW || 0;
    if (holeW > 0) {
      s += path(
        'M' + r1(tl) + ',' + r1(topY) + ' L' + r1(bl) + ',' + r1(baseY) + ' H' + r1(cx - holeW / 2) +
        ' M' + r1(cx + holeW / 2) + ',' + r1(baseY) + ' H' + r1(br) + ' L' + r1(tr) + ',' + r1(topY),
        wallStroke, opts.sw || 3, ' stroke-linecap="round" stroke-linejoin="round"'
      );
    } else {
      s += path(
        'M' + r1(tl) + ',' + r1(topY) + ' L' + r1(bl) + ',' + r1(baseY) + ' H' + r1(br) + ' L' + r1(tr) + ',' + r1(topY),
        wallStroke, opts.sw || 3, ' stroke-linecap="round" stroke-linejoin="round"'
      );
    }

    /* Optional lid */
    if (opts.lid) {
      s += rect(tl - 4, topY - 7, topW + 8, 7, wallStroke, INK, 1.5, 2);
    }

    /* Optional hour tick marks along right inner wall (array of heights from baseY) */
    if (opts.ticks) {
      opts.ticks.forEach(function (th) {
        var f = th / h;
        var wx = cx + (botW + (topW - botW) * f) / 2;
        var ty = baseY - th;
        s += path('M' + r1(wx - 12) + ',' + r1(ty) + ' H' + r1(wx - 2), opts.tickCol || RED, 2.5,
          ' class="tick" data-y="' + r1(ty) + '" stroke-linecap="round"');
      });
    }

    /* Optional side overflow spout at height overflowH from baseY */
    if (opts.overflowH != null) {
      var ofF = opts.overflowH / h;
      var ox = cx + (botW + (topW - botW) * ofF) / 2;
      var oy = baseY - opts.overflowH;
      s += path('M' + r1(ox - 2) + ',' + r1(oy) + ' H' + r1(ox + 18) + ' L' + r1(ox + 24) + ',' + r1(oy + 8),
        wallStroke, 4, ' stroke-linecap="round" stroke-linejoin="round"');
      if (opts.overflowFlow) {
        s += path('M' + r1(ox + 16) + ',' + r1(oy + 1) + ' Q' + r1(ox + 26) + ',' + r1(oy + 10) + ' ' + r1(ox + 26) + ',' + r1(oy + 26),
          SURF, 3, ' stroke-linecap="round"') +
          dot(ox + 26, oy + 32, 2.5, SURF);
      }
    }

    /* Optional sand grain partly blocking bottom hole */
    if (opts.sand) {
      s += dot(cx - 2, baseY - 1, 4.5, SAND, INK);
    }

    /* Optional stream or drops leaving bottom hole */
    if (opts.streamLen > 0) {
      var sw = opts.streamW || 3;
      if (opts.drops) {
        s += dot(cx, baseY + 9, 3, SURF) + dot(cx, baseY + 20, 3, SURF);
        if (opts.streamLen > 24) s += dot(cx, baseY + 31, 3, SURF);
      } else {
        s += path('M' + r1(cx) + ',' + r1(baseY + 2) + ' V' + r1(baseY + opts.streamLen),
          SURF, sw, ' stroke-linecap="round"');
      }
    }
    return s;
  }

  /** Pierced bronze bowl floating or sunk inside a water basin.
   *  sinkFrac: 0.25 = floating high empty, 0.65 = heavy sitting low, 1.0 = full sunk on bottom. */
  function bowl(cx, basinY, basinW, basinH, sinkFrac, opts) {
    opts = opts || {};
    var waterTop = basinY - basinH + 14;
    var bl = cx - basinW / 2;
    var s = rect(bl, waterTop, basinW, basinY - waterTop, WATER, null, 0, 4) +
      path('M' + r1(bl) + ',' + r1(waterTop) + ' H' + r1(bl + basinW), SURF, 2.5) +
      path('M' + r1(bl) + ',' + r1(basinY - basinH) + ' V' + r1(basinY) + ' H' + r1(bl + basinW) + ' V' + r1(basinY - basinH),
        LINE, 3, ' stroke-linecap="round" stroke-linejoin="round"');

    var bw = 66, bh = 30;
    var topY = sinkFrac >= 0.95 ? (basinY - bh - 3) : r1(waterTop - bh * (1 - sinkFrac));
    var botY = topY + bh;
    var fillFrac = opts.fillFrac != null ? opts.fillFrac : Math.max(0, (sinkFrac - 0.2) / 0.75);
    /* Bowl outer shape */
    s += poly(
      r1(cx - bw / 2) + ',' + r1(topY) + ' ' + r1(cx + bw / 2) + ',' + r1(topY) + ' ' +
      r1(cx + bw * 0.34) + ',' + r1(botY) + ' ' + r1(cx - bw * 0.34) + ',' + r1(botY),
      BRONZE_LIGHT, BRONZE, 3
    );
    /* Water inside bowl */
    if (fillFrac > 0.05) {
      var f = Math.min(1, fillFrac);
      var ih = bh * f * 0.85;
      var iw = bw * (0.34 + 0.14 * f) * 2;
      var iy = botY - ih - 2;
      s += poly(
        r1(cx - iw / 2) + ',' + r1(iy) + ' ' + r1(cx + iw / 2) + ',' + r1(iy) + ' ' +
        r1(cx + bw * 0.31) + ',' + r1(botY - 2) + ' ' + r1(cx - bw * 0.31) + ',' + r1(botY - 2),
        SURF, null, 0
      );
    }
    /* Tiny bottom hole in bowl */
    var hr = opts.wideHole ? 5 : 2.5;
    s += dot(cx, botY, hr, opts.wideHole ? RED : INK);
    return s;
  }

  /* ---------- Game 1: Faster, same or slower outflow? Answer sequence: [0, 2, 2, 1, 1, 0] ---------- */
  var RATE_OPTS = [
    q('Nhanh hơn', 'Faster'),
    q('Vẫn thế', 'Stays the same'),
    q('Chậm hơn', 'Slower')
  ];
  var RATE = [
    {
      id: 'r1', game: 'rate', kind: 'high', answer: 0, opts: RATE_OPTS,
      tag: q('mực nước cao 30 cm', 'water 30 cm deep'),
      ask: q('Giả sử đổ nước cao 30 cm trên lỗ (so với bình chuẩn 20 cm), lỗ vẫn 1 mm và nước 25 °C. Lúc mới mở lỗ, nước ra thế nào?',
        'Suppose water sits 30 cm above the hole (versus 20 cm standard), with the same 1 mm hole at 25 °C. Right when opened, how fast does water leave?'),
      why: q('Mực nước 30 cm cao hơn mức chuẩn 20 cm nên cột nước ép mạnh hơn, tia nước ra nhanh hơn.',
        'Water 30 cm deep stands higher than 20 cm, pushing harder at the hole so outflow is faster.')
    },
    {
      id: 'r2', game: 'rate', kind: 'low', answer: 2, opts: RATE_OPTS,
      tag: q('mực nước còn 8 cm', 'water 8 cm deep'),
      ask: q('Giả sử mực nước chỉ còn 8 cm trên lỗ (so với 20 cm), cỡ lỗ và nhiệt độ nước giữ nguyên. Lúc mới mở lỗ, nước ra thế nào?',
        'Suppose water sits only 8 cm above the hole (versus 20 cm), with hole size and temperature unchanged. Right when opened, how fast does water leave?'),
      why: q('Mực nước 8 cm thấp hơn hẳn mức chuẩn 20 cm nên lực đẩy nước ở đáy yếu đi, tia ra chậm hơn.',
        'At 8 cm depth, the column is much shorter than 20 cm, pushing weaker so water leaves slower.')
    },
    {
      id: 'r3', game: 'rate', kind: 'sand', answer: 2, opts: RATE_OPTS,
      tag: q('hạt cát bít nửa lỗ', 'sand blocks half hole'),
      ask: q('Giả sử mực nước vẫn 20 cm và nhiệt độ vẫn 25 °C, nhưng một hạt cát nhỏ bít mất nửa lỗ 1 mm. Lúc mới mở lỗ, nước ra thế nào?',
        'Suppose water stays 20 cm deep at 25 °C, but a grain of sand blocks half the 1 mm hole. Right when opened, how fast does water leave?'),
      why: q('Hạt cát làm lối thoát thu hẹp còn một nửa nên mỗi giây ít nước qua được hơn, chảy chậm hơn.',
        'The sand grain narrows the opening in half, letting less water through each second so flow is slower.')
    },
    {
      id: 'r4', game: 'rate', kind: 'wide', answer: 1, opts: RATE_OPTS,
      tag: q('bình rộng gấp đôi, 20 cm', 'twice as wide, 20 cm'),
      ask: q('Giả sử thay bình thẳng rộng gấp đôi nhưng vẫn đổ nước cao đúng 20 cm, lỗ 1 mm, nước 25 °C. Lúc mới mở lỗ, nước ra thế nào?',
        'Suppose you use a pot twice as wide, still filled 20 cm deep, 1 mm hole, 25 °C. Right when opened, how fast does water leave?'),
      why: q('Độ sâu 20 cm và cỡ lỗ vẫn y như bình chuẩn nên tốc độ chảy lúc đầu không đổi, không tuỳ độ rộng.',
        'Both the 20 cm depth and hole size match the standard pot, so initial outflow stays the same regardless of width.')
    },
    {
      id: 'r5', game: 'rate', kind: 'paint', answer: 1, opts: RATE_OPTS,
      tag: q('sơn bình màu xanh', 'pot painted green'),
      ask: q('Giả sử giữ nguyên bình chuẩn 20 cm, lỗ 1 mm, nước 25 °C, chỉ sơn mặt ngoài bình sang màu xanh. Lúc mới mở lỗ, nước ra thế nào?',
        'Suppose you keep the standard 20 cm pot, 1 mm hole and 25 °C water, only painting the outside green. Right when opened, how fast does water leave?'),
      why: q('Màu sơn bên ngoài không đổi mực nước hay cỡ lỗ nên dòng nước chảy ra lúc đầu vẫn thế.',
        'Outside paint changes neither depth nor hole size, so the starting outflow stays the same.')
    },
    {
      id: 'r6', game: 'rate', kind: 'bigHole', answer: 0, opts: RATE_OPTS,
      tag: q('lỗ đáy rộng 2 mm', '2 mm bottom hole'),
      ask: q('Giả sử mực nước vẫn 20 cm và nước 25 °C, nhưng lỗ ở đáy rộng hơn tới 2 mm. Lúc mới mở lỗ, nước ra thế nào?',
        'Suppose water stays 20 cm deep at 25 °C, but the bottom hole is widened to 2 mm. Right when opened, how fast does water leave?'),
      why: q('Lỗ rộng 2 mm mở lối lớn hơn lỗ 1 mm nên lúc mới mở, lượng nước thoát ra mỗi giây nhanh hơn.',
        'A 2 mm hole gives a wider passage than 1 mm, so more water escapes each second at the start.')
    }
  ];

  /* ---------- Game 2: What does this clue tell? Answer sequence: [2, 0, 0, 1, 1, 2] ---------- */
  var CLUE = [
    {
      id: 'c1', game: 'clue', kind: 'ticks', answer: 2,
      tag: q('vạch giờ gần dần về đáy', 'marks closer near base'),
      resTag: q('C. mực nước tụt chậm dần', 'C. level drops slower'),
      ask: q('Một bình thẳng đứng cổ có các vạch giờ càng xuống gần đáy càng sít nhau. Dấu này nói gì về tốc độ hạ mực nước lúc gần cạn?',
        'An old straight-walled pot has hour marks spaced closer and closer near the bottom. What does this tell about how fast the level falls near empty?'),
      opts: [
        q('A. Mực nước tụt nhanh dần khi bình càng gần cạn', 'A. The water level falls faster as the pot nears empty'),
        q('B. Mực nước tụt đều nhau ở mọi giờ từ đầu tới cuối', 'B. The water level falls the same amount in every hour'),
        q('C. Mực nước tụt chậm dần khi bình càng gần cạn', 'C. The water level falls slower as the pot nears empty')
      ],
      why: q('Mỗi khoảng giữa hai vạch là một giờ. Khoảng vạch gần đáy ngắn hơn cho thấy mỗi giờ về sau, mực nước hạ ít hơn.',
        'Each gap between marks stands for one hour. Shorter gaps near the bottom show the level drops less each later hour.')
    },
    {
      id: 'c2', game: 'clue', kind: 'overflow', answer: 0,
      tag: q('ống tràn luôn rỉ nước', 'overflow tube trickles'),
      resTag: q('A. mực nước đứng yên', 'A. water level steady'),
      ask: q('Một bình trên có ống tràn bên thành luôn rỉ ra chút nước thừa. Dấu này cho biết điều gì về mực nước trong bình ấy?',
        'An upper pot has a side overflow tube with a steady trickle of excess water leaving. What does this show about its water level?'),
      opts: [
        q('A. Mực nước bên trong đứng yên ngang tầm lỗ xả bên thành', 'A. The water level inside stays fixed at the side spout'),
        q('B. Đáy bình bị nứt nên mực nước đang tụt dần tới cạn', 'B. The bottom cracked so the water is draining away'),
        q('C. Mực nước trong bình đang dâng cao mãi tới tràn miệng', 'C. The water level keeps rising right over the top rim')
      ],
      why: q('Nước vừa nhích quá tầm lỗ xả bên thành là phần dư thoát ra ngay, giữ mặt thoáng không dâng cao thêm.',
        'Any water above the side spout spills out at once, holding the water surface steady at that exact height.')
    },
    {
      id: 'c3', game: 'clue', kind: 'bowl', answer: 0,
      tag: q('chén chìm sớm hơn xưa', 'bowl sinks too early'),
      resTag: q('A. lỗ đáy bị rộng thêm', 'A. bottom hole widened'),
      ask: q('Chiếc chén đồng thủng đáy thả nổi vốn đúng một giờ mới chìm, nhưng nay bị khoét rộng lỗ nên chìm sớm hơn hẳn. Vì sao?',
        'A floating pierced bronze bowl normally sinks in one hour, yet after its hole is widened it sinks much sooner. Why?'),
      opts: [
        q('A. Lỗ đáy rộng hơn làm nước chui vào lòng chén nhanh hơn', 'A. The wider bottom hole lets water enter the bowl faster'),
        q('B. Khoét lỗ làm chén đồng tự nặng gấp đôi lúc ban đầu', 'B. Widening the hole makes the bronze bowl twice as heavy'),
        q('C. Chậu nước bên dưới yếu dần nên không đỡ nổi chén đồng', 'C. The basin water gets weaker and stops supporting the bowl')
      ],
      why: q('Lỗ đáy rộng hơn cho nhiều nước tràn vào lòng chén hơn mỗi giây nên chén mau đầy và chìm sớm.',
        'A wider hole lets more water seep into the bowl each second, so it fills and sinks sooner.')
    },
    {
      id: 'c4', game: 'clue', kind: 'taps', answer: 1,
      tag: q('tầng trệt mạnh hơn tầng 3', 'ground tap beats top'),
      resTag: q('B. bể cao hơn vòi nhiều', 'B. tank much higher'),
      ask: q('Cùng lấy nước từ một bể trên mái nhà ba tầng, vòi tầng trệt chảy mạnh hơn hẳn vòi tầng trên. Dấu này cho thấy điều gì?',
        'Fed by the same rooftop tank in a three-storey house, the ground-floor tap gushes stronger than the top-floor tap. Why?'),
      opts: [
        q('A. Nước đi xuống tầng trệt thì tự biến thành chất nặng hơn', 'A. Water turns into a heavier liquid on the ground floor'),
        q('B. Mặt nước bể cao hơn vòi tầng trệt nhiều hơn vòi tầng trên', 'B. The tank surface sits much higher above the ground tap'),
        q('C. Ống tầng trệt đặt gần đất nên đất hút nước ra mạnh hơn', 'C. Ground pipes sit near soil that pulls water out harder')
      ],
      why: q('Khoảng cách thẳng đứng từ mặt nước bể xuống vòi tầng trệt lớn hơn nhiều nên nước ở đó bị ép mạnh hơn.',
        'The vertical drop from the tank surface to the ground tap is much greater, giving higher water pressure there.')
    },
    {
      id: 'c5', game: 'clue', kind: 'flared', answer: 1,
      tag: q('bình loe, vạch gần đều', 'flared pot, near-even'),
      resTag: q('B. mực nước hạ đều hơn', 'B. steadier level drop'),
      ask: q('Nhìn một bình loe rộng miệng, thu hẹp về đáy có các vạch giờ gần như cách đều nhau. Dáng bình loe đã tạo ra điều gì?',
        'Look at a pot wide at the rim and narrow at the bottom whose hour marks look nearly even. What did the flared shape achieve?'),
      opts: [
        q('A. Làm nước ở lỗ đáy chảy ra nhanh dần về cuối buổi', 'A. Made water leave the bottom hole faster near the end'),
        q('B. Làm mực nước hạ đều hơn nhiều so với bình thành thẳng', 'B. Made the water level fall much more evenly than straight walls'),
        q('C. Giữ độ sâu nước không giảm dù nước vẫn chảy ra ngoài', 'C. Kept water depth constant even while water drains out')
      ],
      why: q('Phần trên rộng còn phần dưới thu nhỏ giúp khoảng cách giữa các vạch giờ đỡ chênh lệch hơn hẳn.',
        'A wide upper section and narrow base keep the spacing between hour marks much closer to even.')
    },
    {
      id: 'c6', game: 'clue', kind: 'origin', answer: 2,
      tag: q('tên gọi: “đồng hồ”', 'origin of "dong ho"'),
      resTag: q('C. bình đồng nhỏ giọt', 'C. dripping bronze pot'),
      ask: q('Ngày nay ta gọi vật xem giờ là “đồng hồ”. Trong lịch sử tiếng Việt, hai tiếng “đồng hồ” có nghĩa gốc là gì?',
        'Today we call any timepiece “dong ho” in Vietnamese. Historically, what did the two words “dong ho” originally mean?'),
      opts: [
        q('A. Quả chuông sắt treo trên chòi cao để đánh báo canh', 'A. An iron bell hung on a watchtower to ring the hours'),
        q('B. Cái hộp gỗ có bánh răng thép quay đều nhờ dây cót', 'B. A wooden box with steel gears driven by a coiled spring'),
        q('C. Chiếc bình bằng đồng đựng nước nhỏ giọt để đo thời gian', 'C. A bronze pot holding dripping water used to measure time')
      ],
      why: q('“Đồng” chỉ kim loại đồng, “hồ” là cái bình. Xưa đồng hồ nước (khắc lậu) làm bằng đồng đặt trong cung để đo giờ.',
        '“Dong” means bronze and “ho” means pot. Court water clocks were dripping bronze pots used to mark hours.')
    }
  ];

  var GAMES = [
    {
      id: 'rate', task: 'p8wc-t1',
      name: q('Nước ra nhanh hay chậm?', 'Faster or slower outflow?'),
      rule: q('So với bình chuẩn (mực nước 20 cm trên lỗ, lỗ 1 mm, nước 25 °C) lúc mới mở lỗ. Mỗi tình huống giả sử đổi đúng một thứ. Con đoán nước ra nhanh hơn, vẫn thế hay chậm hơn.',
        'Compare with a standard pot (20 cm water above a 1 mm hole, 25 °C) right when opened. Each made-up case changes one thing. Guess faster, stays the same or slower.'),
      cases: RATE
    },
    {
      id: 'clue', task: 'p8wc-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Nhìn dấu hiệu trên hình, con chọn ý A, B hay C đúng nhất.',
        'Look at the clue in the picture and pick the best choice A, B or C.'),
      cases: CLUE
    }
  ];

  var NEED = 4;

  function rateBar(ans) {
    var col = ans === 0 ? GREEN : ans === 1 ? BLUE : RED;
    var h = ans === 0 ? 84 : ans === 1 ? 52 : 22;
    var y = 136 - h;
    return rect(334, 42, 34, 96, '#ffffff', '#64748b', 2, 6) +
      rect(338, y, 26, h, col, null, 0, 4, ' class="ratebar" data-h="' + h + '"');
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'rate') {
      /* Left: standard pot (20 cm -> 68 px); Right: test pot */
      s += pot(86, 152, 64, 64, 110, 68, { holeW: 6, streamLen: 26, streamW: 3 });
      var tW = 64, tH = 110, wH = 68, opts = { holeW: 6, streamLen: done ? (c.answer === 0 ? 34 : c.answer === 1 ? 26 : 16) : 0, streamW: done ? (c.answer === 0 ? 5 : c.answer === 1 ? 3 : 2) : 0 };
      if (c.kind === 'high') wH = 98;
      if (c.kind === 'low') wH = 28;
      if (c.kind === 'sand') opts.sand = true;
      if (c.kind === 'wide') tW = 112;
      if (c.kind === 'paint') { opts.wallStroke = GREEN; opts.wallFill = '#dcfce7'; }
      if (c.kind === 'bigHole') opts.holeW = 14;
      s += pot(222, 152, tW, tW, tH, wH, opts);
      s += path('M144,32 V186', GREY, 2);
      if (!done) {
        s += KL.svg.t(350, 102, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 220, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        s += '<g class="found" data-ans="' + c.answer + '">' + rateBar(c.answer) + '</g>';
        var resCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
        s += KL.svg.t(200, 220, RATE_OPTS[c.answer].vi, RATE_OPTS[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: clue */
    if (c.kind === 'ticks') {
      s += pot(158, 162, 86, 86, 126, 98, { holeW: 6, streamLen: 20, drops: true, ticks: [14, 34, 62, 98] });
    } else if (c.kind === 'overflow') {
      s += path('M138,24 V52', SURF, 5, ' stroke-linecap="round"');
      s += pot(152, 160, 88, 88, 114, 82, { holeW: 6, streamLen: 22, drops: true, overflowH: 82, overflowFlow: true });
    } else if (c.kind === 'bowl') {
      s += bowl(156, 174, 156, 112, 0.78, { wideHole: true, fillFrac: 0.72 });
      s += KL.svg.arrow(156, 158, 156, 126, RED, 4);
    } else if (c.kind === 'taps') {
      /* 3-storey house with rooftop tank and top vs ground tap */
      s += rect(92, 66, 112, 118, '#ffffff', LINE, 2.5, 4);
      s += path('M92,106 H204 M92,146 H204', GREY, 2);
      s += pot(148, 66, 62, 62, 38, 28, { wallFill: '#e0f2fe' });
      s += path('M172,66 V164', SURF, 3.5);
      /* Top tap (weak) and ground tap (strong) */
      s += path('M172,88 H216', LINE, 4, ' stroke-linecap="round"') +
        path('M216,90 Q228,96 230,110', SURF, 3, ' stroke-linecap="round"');
      s += path('M172,164 H216', LINE, 4, ' stroke-linecap="round"') +
        path('M216,166 Q254,170 274,184', SURF, 7, ' stroke-linecap="round"');
    } else if (c.kind === 'flared') {
      s += pot(158, 162, 134, 64, 124, 96, { holeW: 6, streamLen: 20, drops: true, ticks: [24, 48, 72, 96] });
    } else {
      /* Bronze dripping pot for "dong ho" origin */
      s += pot(158, 156, 94, 72, 114, 76, { wallFill: BRONZE_LIGHT, wallStroke: BRONZE, holeW: 6, streamLen: 26, drops: true });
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
    KL.ui.addStyle('p8-water-clock-w', '.p8wc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8wc .wk-seg{flex-wrap:wrap}.p8wc .wk-seg button{min-height:46px;min-width:48px}.p8wc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8wc'), redraw = [];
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
      alt: q('Hình đồng hồ nước cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Water clock picture for the chosen case. The result shows only after the guess.')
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
      pot: pot, bowl: bowl, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('p8-water-clock/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
