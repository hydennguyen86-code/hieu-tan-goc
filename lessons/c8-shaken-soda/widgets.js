/* Widget for c8-shaken-soda: (1) whether foam height rises higher than 4 cm, stays about the same,
 * or stays lower than 4 cm after one change from a supposed sample pour (4 cm foam): much warmer
 * soda, much colder soda, bottle opened yesterday, changing the coaster, changing the outer paper
 * label, pouring hard from high up; (2) reading six real-world clues about fizzy drinks (hiss on
 * opening, clear unopened bottle with no bubbles, firm squeeze on unopened plastic bottle, bubbles
 * growing as they rise, yesterday's opened bottle almost flat, balloon swelling over a newly opened
 * bottle mouth).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|g|°C|lít|câu|lon|chai|li|giây|phút|giờ|lần|cái)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|g|°C|L|litres?|cases?|cans?|bottles?|cups?|seconds?|minutes?|hours?|times?|taps?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    CAN = '#ea580c', SODA = '#f3d9a4', GAS = '#2563eb', PRESS = '#991b1b',
    SKY = '#e0f2fe', GREEN = '#15803d', RED = '#dc2626', BLUE = '#1d4ed8',
    SURF = '#0284c7', AMBER = '#d97706', GLASS = '#f8fafc';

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
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + '/>';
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

  /** Soda can: orange-red cylinder with grey border, NO text, NO brand.
   *  opts: { open, foam, shake } */
  function sodaCan(cx, cy, s, opts) {
    var k = s || 1, o = opts || {};
    var w = 38 * k, h = 68 * k, x = cx - w / 2, y = cy - h / 2;
    var out = '';
    if (o.foam) {
      out += dot(cx - 10 * k, y - 8 * k, 8 * k, '#ffffff', GAS) +
        dot(cx + 8 * k, y - 11 * k, 9 * k, '#ffffff', GAS) +
        dot(cx, y - 18 * k, 10 * k, '#ffffff', GAS) +
        dot(cx - 16 * k, y - 2 * k, 5 * k, '#ffffff', GAS) +
        dot(cx + 16 * k, y - 3 * k, 5.5 * k, '#ffffff', GAS);
    }
    out += rect(x, y, w, h, CAN, SLATE, r1(2 * k), r1(6 * k)) +
      oval(cx, y + 3 * k, w / 2 - 1 * k, 4.5 * k, '#cbd5e1', SLATE) +
      oval(cx, y + h - 2 * k, w / 2 - 1 * k, 3.5 * k, '#c2410c', SLATE);
    if (o.open) {
      out += oval(cx + 4 * k, y + 3 * k, 6 * k, 2.2 * k, INK);
    }
    if (o.shake) {
      out += path('M' + r1(x - 8 * k) + ',' + r1(cy - 14 * k) + ' Q' + r1(x - 14 * k) + ',' + r1(cy) + ' ' + r1(x - 8 * k) + ',' + r1(cy + 14 * k) +
        ' M' + r1(x + w + 8 * k) + ',' + r1(cy - 14 * k) + ' Q' + r1(x + w + 14 * k) + ',' + r1(cy) + ' ' + r1(x + w + 8 * k) + ',' + r1(cy + 14 * k),
        AMBER, r1(2.2 * k), ' stroke-linecap="round"');
    }
    return out;
  }

  /** Clear glass cup with pale golden-brown soda, optional dissolved blue dots, bubbles, foam height */
  function sodaCup(cx, cy, s, opts) {
    var k = s || 1, o = opts || {};
    var w = 48 * k, h = 66 * k, x = cx - w / 2, y = cy - h / 2;
    var liqH = (o.liqH || 36) * k;
    var foamH = (o.foamH || 0) * k;
    var liqY = y + h - liqH - 2 * k;
    var out = rect(x, y, w, h, GLASS, LINE, r1(1.8 * k), r1(5 * k)) +
      rect(x + 2 * k, liqY, w - 4 * k, liqH, SODA, null, 0, r1(3 * k));
    if (o.dissolved) {
      [[-12, 10], [8, 12], [-4, 22], [14, 24], [-14, 28], [4, 30]].forEach(function (p) {
        out += dot(cx + p[0] * k, liqY + p[1] * k, 2.2 * k, GAS);
      });
    }
    if (o.bubbles) {
      [[-10, 26, 2.4], [6, 20, 3], [-2, 12, 3.6], [12, 10, 3.2], [-12, 8, 2.8]].forEach(function (b) {
        out += dot(cx + b[0] * k, liqY + b[1] * k, b[2] * k, '#ffffff', GAS);
      });
    }
    if (foamH > 0) {
      out += rect(x + 2 * k, liqY - foamH, w - 4 * k, foamH + 2 * k, '#ffffff', GAS, r1(1.4 * k), r1(4 * k));
    }
    if (o.pressArrows) {
      out += KL.svg.arrow(cx - 10 * k, y + 6 * k, cx - 10 * k, liqY - 4 * k, PRESS, r1(3 * k)) +
        KL.svg.arrow(cx + 10 * k, y + 6 * k, cx + 10 * k, liqY - 4 * k, PRESS, r1(3 * k));
    }
    return out;
  }

  function sodaBottle(cx, cy, s, opts) {
    var k = s || 1, o = opts || {};
    var out = rect(cx - 8 * k, cy - 34 * k, 16 * k, 14 * k, GLASS, LINE, r1(1.4 * k), r1(2 * k)) +
      rect(cx - 18 * k, cy - 20 * k, 36 * k, 52 * k, GLASS, LINE, r1(1.6 * k), r1(8 * k)) +
      rect(cx - 16 * k, cy - 4 * k, 32 * k, 34 * k, SODA, null, 0, r1(5 * k));
    if (!o.open) {
      out += rect(cx - 9 * k, cy - 38 * k, 18 * k, 6 * k, CAN, INK, r1(1.2 * k), r1(2 * k));
    }
    if (o.labelCol) {
      out += rect(cx - 16 * k, cy + 2 * k, 32 * k, 14 * k, o.labelCol, LINE, r1(1 * k), r1(2 * k));
    }
    if (o.dissolved) {
      [[-8, 6], [6, 10], [-4, 20], [8, 22]].forEach(function (p) {
        out += dot(cx + p[0] * k, cy + p[1] * k, 2 * k, GAS);
      });
    }
    return out;
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Higher or lower foam? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var FOAM_OPTS = [
    q('Thấp hơn 4 cm', 'Lower than 4 cm'),
    q('Gần như vẫn thế', 'About the same'),
    q('Cao hơn 4 cm', 'Higher than 4 cm')
  ];
  function fCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'foam', kind: kind, tag: tag, keys: [0, 1, 2], opts: FOAM_OPTS, answer: answer, ask: ask, why: why };
  }
  var FOAM_CASES = [
    fCase('f1', 'warmSoda', q('nước ngọt ấm hơn', 'much warmer soda'), 2,
      q('Giả sử rót nước ngọt mẫu vô li thì bọt dâng cao 4 cm. Nếu nước ngọt ấm hơn nhiều rồi mới rót thì bọt dâng ra sao?',
        'Suppose pouring the sample soda gives 4 cm of foam. If the soda is much warmer before pouring, how high does the foam rise?'),
      q('Cao hơn 4 cm (giả sử): nước ấm giữ được ít khí tan hơn nên khí thoát ra nhanh hơn.',
        'Higher than 4 cm (supposed): warm water holds less dissolved gas, so gas escapes faster.')),
    fCase('f2', 'coldSoda', q('nước ngọt lạnh hơn', 'much colder soda'), 0,
      q('Giả sử rót nước ngọt mẫu vô li thì bọt dâng cao 4 cm. Nếu nước ngọt lạnh hơn nhiều rồi mới rót thì bọt dâng ra sao?',
        'Suppose pouring the sample soda gives 4 cm of foam. If the soda is much colder before pouring, how high does the foam rise?'),
      q('Thấp hơn 4 cm (giả sử): nước lạnh giữ được nhiều khí CO₂ tan hơn nên ít bọt thoát ra.',
        'Lower than 4 cm (supposed): cold water holds more dissolved CO₂, so less gas escapes.')),
    fCase('f3', 'oldOpen', q('mở nắp từ hôm qua', 'opened yesterday'), 0,
      q('Giả sử rót nước ngọt mẫu vô li thì bọt dâng cao 4 cm. Nếu rót từ chai đã mở nắp từ hôm qua thì bọt dâng ra sao?',
        'Suppose pouring the sample soda gives 4 cm of foam. If poured from a bottle opened yesterday, how high does the foam rise?'),
      q('Thấp hơn 4 cm (giả sử): phần lớn khí CO₂ tan đã thoát ra ngoài từ hôm qua.',
        'Lower than 4 cm (supposed): most dissolved CO₂ already escaped since yesterday.')),
    fCase('f4', 'coaster', q('đổi miếng lót li', 'change the coaster'), 1,
      q('Giả sử rót nước ngọt mẫu vô li thì bọt dâng cao 4 cm. Nếu chỉ đổi miếng lót dưới đáy li sang màu khác thì bọt dâng ra sao?',
        'Suppose pouring the sample soda gives 4 cm of foam. If you only change the coaster under the cup, how high does the foam rise?'),
      q('Vẫn khoảng 4 cm (giả sử): miếng lót dưới đáy li không làm đổi độ tan hay lượng khí.',
        'Still about 4 cm (supposed): the coaster under the cup changes neither solubility nor gas.')),
    fCase('f5', 'label', q('đổi nhãn ngoài chai', 'change outer label'), 1,
      q('Giả sử rót nước ngọt mẫu vô li thì bọt dâng cao 4 cm. Nếu chỉ đổi tờ nhãn giấy dán bên ngoài chai thì bọt dâng ra sao?',
        'Suppose pouring the sample soda gives 4 cm of foam. If you only swap the paper label outside the bottle, how high does the foam rise?'),
      q('Vẫn khoảng 4 cm (giả sử): nhãn giấy bên ngoài không tác động tới khí bên trong chai.',
        'Still about 4 cm (supposed): an outer paper label does not affect the gas inside.')),
    fCase('f6', 'highPour', q('rót mạnh từ trên cao', 'pour hard from high'), 2,
      q('Giả sử rót nước ngọt mẫu vô li thì bọt dâng cao 4 cm. Nếu rót dòng nước thật mạnh từ trên cao xuống li thì bọt dâng ra sao?',
        'Suppose pouring the sample soda gives 4 cm of foam. If you pour hard from high above the cup, how high does the foam rise?'),
      q('Cao hơn 4 cm (giả sử): rót mạnh tạo nhiều bọt nhỏ làm khí tan thoát ra ào ạt.',
        'Higher than 4 cm (supposed): hard pouring stirs in tiny bubbles so dissolved gas escapes fast.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['hissOut', q('khí nén thoát ra', 'packed gas escapes')],
      ['airIn', q('không khí hút vô', 'air rushes inward')],
      ['canCrack', q('vỏ lon bị nứt ra', 'can metal cracked')]
    ], 0,
      q('Vừa bật nhẹ nắp lon nước ngọt thì nghe một tiếng “xì”. Dấu hiệu này nói lên điều gì?',
        'Right as a soda can opens, you hear a sharp “hiss”. What does this clue say?'),
      q('Khí bị nén ở khoảng trống phía trên thoát nhanh ra ngoài khi áp suất giảm (Ý A).',
        'Compressed gas in the headspace escapes quickly as pressure drops (Choice A).')),
    cCase('u2', [
      ['noGas', q('chai không có ga', 'no gas in bottle')],
      ['gasGone', q('khí thoát qua vỏ', 'gas leaked out')],
      ['gasDissolved', q('khí đang tan đều', 'gas is dissolved')]
    ], 2,
      q('Chai nước ngọt trong suốt chưa mở nắp, nhìn xuyên qua nước không thấy bọt khí nào. Dấu này nói gì?',
        'A clear unopened soda bottle shows no bubbles at all inside the liquid. What does this clue say?'),
      q('Dưới áp suất cao, khí CO₂ đang tan giữa các phân tử nước nên mắt không thấy bọt (Ý C).',
        'Under high pressure, CO₂ is dissolved among water molecules so no bubbles are seen (Choice C).')),
    cCase('u3', [
      ['thickWall', q('nhựa dày như gỗ', 'wood-thick plastic')],
      ['iceInside', q('nước đã đông đá', 'liquid froze solid')],
      ['innerPress', q('khí ép mạnh vỏ', 'gas pushes outward')]
    ], 2,
      q('Bóp nhẹ thân chai nhựa nước ngọt chưa mở nắp thấy căng và cứng ngắc. Dấu này nói gì?',
        'Squeezing an unopened plastic soda bottle feels tight and very firm. What does this clue say?'),
      q('Khí CO₂ bị nén dưới áp suất cao bên trong đang ép mạnh ra thành chai (Ý C).',
        'High-pressure compressed CO₂ inside pushes firmly against the bottle walls (Choice C).')),
    cCase('u4', [
      ['waterPush', q('nước ép bọt dẹp', 'water flattens it')],
      ['moreGasIn', q('khí tan chui thêm', 'more gas enters')],
      ['sunHeat', q('nắng làm bọt phình', 'sunlight heats it')]
    ], 1,
      q('Nhìn kĩ một li nước ngọt mới rót, thấy bọt khí càng nổi lên gần mặt thoáng càng to dần. Dấu này nói gì?',
        'Watching a fresh glass of soda, bubbles grow larger as they rise toward the surface. What does this clue say?'),
      q('Trên đường nổi lên, khí CO₂ đang tan xung quanh tiếp tục chui thêm vô bọt làm bọt to dần (Ý B).',
        'As bubbles rise, more dissolved CO₂ enters them so they grow larger (Choice B).')),
    cCase('u5', [
      ['gasFroze', q('khí chìm xuống đáy', 'gas sank to bottom')],
      ['mostLeft', q('phần lớn khí thoát', 'most gas escaped')],
      ['sugarAte', q('đường hút hết khí', 'sugar absorbed gas')]
    ], 1,
      q('Chai nước ngọt mở nắp từ hôm qua, hôm nay rót ra gần như không còn bọt nữa. Dấu này nói gì?',
        'A soda bottle left open since yesterday pours out almost completely flat today. What does this clue say?'),
      q('Để hở ở áp suất thường lâu thì phần lớn khí CO₂ tan đã thoát dần ra ngoài (Ý B).',
        'Left open at normal air pressure, most of the dissolved CO₂ has already escaped (Choice B).')),
    cCase('u6', [
      ['gasLeaves', q('khí tách khỏi nước', 'gas leaves liquid')],
      ['airHeat', q('nước nóng lên mạnh', 'liquid heated up')],
      ['balloonPull', q('bóng tự hút nước', 'balloon sucks soda')]
    ], 0,
      q('Người lớn chụp một quả bong bóng lên miệng chai nước ngọt vừa mở, thấy bong bóng phồng dần lên. Dấu này nói gì?',
        'An adult stretches a balloon over a newly opened soda bottle and it slowly inflates. What does this clue say?'),
      q('Khí CO₂ đang tiếp tục tách ra khỏi nước ngọt và bay lên làm phồng bong bóng (Ý A).',
        'CO₂ gas keeps separating from the soda and rising to inflate the balloon (Choice A).'))
  ];

  var GAMES = [
    {
      id: 'foam', task: 'c8pt-t1',
      name: q('Bọt dâng cao hay thấp?', 'Higher or lower foam?'),
      rule: q('Mỗi câu giả sử đổi đúng một thứ so với li mẫu (rót nước ngọt vô li, bọt dâng 4 cm). Con đoán cột bọt đổi ra sao.',
        'Each case changes one thing from a supposed sample pour (4 cm of foam). Guess how the foam height changes.'),
      cases: FOAM_CASES
    },
    {
      id: 'clue', task: 'c8pt-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc từng hiện tượng quen thuộc với lon, chai nước ngọt có ga rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each everyday clue about fizzy drinks, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawFoamEvent(kind) {
    var s = rect(18, 18, 164, 144, SKY, LINE, 2, 10);
    if (kind === 'warmSoda') {
      s += sodaCan(84, 98, 1.05, {}) +
        rect(134, 46, 12, 72, '#ffffff', LINE, 1.5, 6) +
        rect(136, 56, 8, 60, RED, null, 0, 4) +
        dot(140, 120, 9, RED, LINE);
    } else if (kind === 'coldSoda') {
      s += sodaCan(84, 98, 1.05, {}) +
        rect(134, 46, 12, 72, '#ffffff', LINE, 1.5, 6) +
        rect(136, 98, 8, 18, BLUE, null, 0, 4) +
        dot(140, 120, 9, BLUE, LINE);
    } else if (kind === 'oldOpen') {
      s += sodaBottle(100, 96, 1.15, { open: true }) +
        path('M92,42 Q100,32 108,42', SLATE, 2.2, ' stroke-dasharray="3 3"');
    } else if (kind === 'coaster') {
      s += sodaCup(100, 84, 1.05, { dissolved: true }) +
        rect(62, 120, 76, 10, '#22c55e', INK, 1.6, 3);
    } else if (kind === 'label') {
      s += sodaBottle(100, 96, 1.15, { labelCol: '#38bdf8' });
    } else if (kind === 'highPour') {
      s += sodaBottle(72, 54, 0.72, { open: true }) +
        path('M90,54 Q112,68 112,102', SODA, 5, ' stroke-linecap="round"') +
        sodaCup(112, 120, 0.9, { liqH: 26 });
    }
    return s;
  }

  function drawFoamResult(ans) {
    var bg = ans === 2 ? '#fef2f2' : ans === 0 ? '#f0fdf4' : '#ffffff';
    var bd = ans === 2 ? RED : ans === 0 ? GREEN : LINE;
    var fH = ans === 2 ? 28 : ans === 0 ? 6 : 16;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      sodaCup(282, 98, 1.15, { liqH: 30, foamH: fH, bubbles: ans !== 0 });
    if (ans === 2) {
      s += KL.svg.arrow(348, 122, 348, 56, RED, 5);
    } else if (ans === 0) {
      s += KL.svg.arrow(348, 56, 348, 122, GREEN, 5);
    } else {
      s += path('M332,82 H366 M332,98 H366', BLUE, 4.5, ' stroke-linecap="round"');
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'hissOut') {
      s += sodaCan(cx - 4, cy + 4, 0.42, { open: true }) + KL.svg.arrow(cx + 8, cy + 2, cx + 14, cy - 14, GAS, 2.4);
    } else if (kind === 'airIn') {
      s += sodaCan(cx - 4, cy + 4, 0.42, { open: true }) + KL.svg.arrow(cx + 14, cy - 14, cx + 6, cy + 2, SLATE, 2.4);
    } else if (kind === 'canCrack') {
      s += sodaCan(cx, cy + 2, 0.45, {}) + path('M' + (cx - 4) + ',' + (cy - 6) + ' L' + (cx + 4) + ',' + (cy + 6), INK, 2);
    } else if (kind === 'noGas') {
      s += sodaBottle(cx, cy + 2, 0.48, {}) + crossMark(cx + 12, cy - 10, 4.5);
    } else if (kind === 'gasGone') {
      s += sodaBottle(cx - 6, cy + 2, 0.45, {}) + KL.svg.arrow(cx + 6, cy, cx + 18, cy, SLATE, 2.2);
    } else if (kind === 'gasDissolved') {
      s += sodaBottle(cx, cy + 2, 0.48, { dissolved: true });
    } else if (kind === 'thickWall') {
      s += rect(cx - 14, cy - 12, 28, 24, '#cbd5e1', INK, 3, 3);
    } else if (kind === 'iceInside') {
      s += rect(cx - 10, cy - 10, 20, 20, '#bae6fd', BLUE, 1.6, 3);
    } else if (kind === 'innerPress') {
      s += sodaBottle(cx, cy + 2, 0.44, {}) +
        KL.svg.arrow(cx - 6, cy, cx - 18, cy, PRESS, 2) + KL.svg.arrow(cx + 6, cy, cx + 18, cy, PRESS, 2);
    } else if (kind === 'waterPush') {
      s += oval(cx, cy, 10, 4, '#ffffff', GAS);
    } else if (kind === 'moreGasIn') {
      s += dot(cx, cy + 12, 2.5, '#ffffff', GAS) + dot(cx, cy + 2, 4.5, '#ffffff', GAS) + dot(cx, cy - 10, 6.5, '#ffffff', GAS);
    } else if (kind === 'sunHeat') {
      s += dot(cx, cy, 9, '#facc15', AMBER);
    } else if (kind === 'gasFroze') {
      s += sodaCup(cx, cy + 2, 0.5, { liqH: 26 }) + dot(cx - 4, cy + 12, 2.2, GAS) + dot(cx + 4, cy + 12, 2.2, GAS);
    } else if (kind === 'mostLeft') {
      s += sodaCup(cx, cy + 4, 0.48, { liqH: 26 }) + KL.svg.arrow(cx, cy - 4, cx, cy - 18, SLATE, 2.2);
    } else if (kind === 'sugarAte') {
      s += rect(cx - 8, cy - 8, 16, 16, '#ffffff', SLATE, 1.5, 2);
    } else if (kind === 'gasLeaves') {
      s += sodaBottle(cx, cy + 8, 0.36, { open: true }) + dot(cx, cy - 11, 8, '#fca5a5', RED);
    } else if (kind === 'airHeat') {
      s += rect(cx - 4, cy - 12, 8, 22, '#ffffff', LINE, 1.2, 3) + dot(cx, cy + 10, 5, RED);
    } else if (kind === 'balloonPull') {
      s += dot(cx, cy - 8, 8, '#fca5a5', RED) + KL.svg.arrow(cx, cy + 14, cx, cy + 2, SODA, 2.4);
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
    if (c.game === 'foam') {
      s += drawFoamEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawFoamResult(c.answer);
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
    KL.ui.addStyle('c8-shaken-soda-w', '.c8pt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8pt .wk-seg{flex-wrap:wrap}.c8pt .wk-seg button{min-height:46px;min-width:48px}.c8pt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8pt'), redraw = [];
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
    marks: marks, FOAM_CASES: FOAM_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, poly: poly,
      sodaCan: sodaCan, sodaCup: sodaCup, sodaBottle: sodaBottle,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-shaken-soda/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
