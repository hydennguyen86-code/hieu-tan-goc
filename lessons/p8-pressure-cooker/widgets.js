/* Widget for p8-pressure-cooker:
 * (1) Hotter or cooler water? (6 assumed cases vs 120 °C baseline; answers [0, 2, 2, 1, 1, 0])
 * (2) What is this part for? (6 pressure-cooker parts; answers [1, 2, 2, 0, 0, 1])
 * Every guess comes before its result; only the first guess of each case counts.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|mm|cm|m²|Pa|kPa|N|lít|phút|ngày|năm|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|mm|cm|m²|Pa|kPa|N|L|litres?|minutes?|min|days?|years?|cases?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#2563eb',
    WATER = '#60a5fa', STEAM = '#38bdf8', POT = '#475569', LID = '#334155',
    WT = '#cbd5e1', HEAT = '#f97316', GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + '/>';
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8),
      GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) +
      ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }
  function steamDot(x, y, r) { return dot(x, y, r || 4.5, STEAM); }
  function heatArrow(x, y1, y2) {
    return path('M' + x + ',' + y1 + ' V' + y2 + ' M' + (x - 5) + ',' + (y2 + 6) + ' L' + x + ',' + y2 + ' L' + (x + 5) + ',' + (y2 + 6),
      HEAT, 2.8, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  /* Pressure cooker silhouette: dark grey pot, thick lid, black gasket, light grey weight */
  function cooker(cx, baseY, w, h, opts) {
    var o = opts || {};
    var lx = cx - w / 2, ty = baseY - h;
    var s = rect(lx, ty + 14, w, h - 14, POT, INK, 1.8, 8);
    if (o.water !== false) {
      s += rect(lx + 6, ty + h * 0.56, w - 12, h * 0.38, WATER, 'none', 0, 4);
    }
    if (o.steam) {
      s += steamDot(cx - w * 0.22, ty + h * 0.36, 4) +
        steamDot(cx, ty + h * 0.32, 4) +
        steamDot(cx + w * 0.22, ty + h * 0.38, 4);
    }
    /* Gasket line (black) */
    if (!o.loose) {
      s += path('M' + (lx + 2) + ',' + (ty + 15) + ' H' + (lx + w - 2), INK, 4.5);
    }
    /* Thick lid */
    s += rect(lx - 4, o.loose ? ty - 2 : ty + 4, w + 8, 12, LID, INK, 1.6, 4);
    /* Side handles */
    var hCol = o.handleCol || '#1e293b';
    s += rect(lx - 14, ty + 20, 12, 10, hCol, INK, 1.2, 3) +
      rect(lx + w + 2, ty + 20, 12, 10, hCol, INK, 1.2, 3);
    /* Weight on vent */
    if (!o.noWeight) {
      var wy = o.lifted ? ty - 16 : ty - 10;
      s += rect(cx - 8, wy, 16, 14, WT, POT, 1.6, 3);
      if (o.lifted) {
        s += steamDot(cx - 12, ty - 22, 3.5) + steamDot(cx + 12, ty - 24, 3.5);
      }
    }
    if (o.heat) {
      s += heatArrow(cx - w * 0.22, baseY + 18, baseY + 4) +
        heatArrow(cx + w * 0.22, baseY + 18, baseY + 4);
    }
    return s;
  }
  function dial(cx, cy, r, vi, en, col) {
    return dot(cx, cy, r, '#ffffff', col || BLUE, 3) +
      KL.svg.t(cx, cy + 7, vi, en, { size: 22, weight: 800, fill: col || BLUE });
  }

  /* Left-side action scene for Game 1 (strictly inside x in [18..184], y in [18..164]) */
  function tempCasePic(kind) {
    if (kind === 'lowP') {
      return cooker(100, 134, 92, 76, { steam: true }) +
        path('M100,48 V32 M94,38 L100,32 L106,38', BLUE, 2.5, ' stroke-linecap="round"') +
        path('M158,64 V104 M152,98 L158,104 L164,98', BLUE, 3, ' stroke-linecap="round"');
    }
    if (kind === 'highP') {
      return cooker(100, 134, 92, 76, { steam: true }) +
        path('M158,104 V64 M152,70 L158,64 L164,70', RED, 3, ' stroke-linecap="round"');
    }
    if (kind === 'bigHighP') {
      return cooker(100, 136, 108, 86, { steam: true }) +
        path('M166,112 V60 M160,66 L166,60 L172,66', RED, 3.5, ' stroke-linecap="round"') +
        path('M176,112 V60 M170,66 L176,60 L182,66', RED, 3.5, ' stroke-linecap="round"');
    }
    if (kind === 'paint') {
      return cooker(100, 134, 92, 76, { handleCol: '#ef4444' }) +
        dot(44, 62, 7, '#ef4444', INK, 1.4) + dot(156, 62, 7, '#ef4444', INK, 1.4);
    }
    if (kind === 'clock') {
      return dot(100, 92, 40, '#ffffff', SLATE, 3) +
        path('M100,92 V64 M100,92 L120,98', INK, 3, ' stroke-linecap="round"');
    }
    /* looseLid */
    return cooker(100, 134, 92, 76, { loose: true, noWeight: true, steam: true }) +
      steamDot(66, 42, 4.5) + steamDot(100, 34, 4.5) + steamDot(134, 42, 4.5);
  }

  /* Mini icons for Game 2 (strictly inside x in [48..76], y in [cy-14..cy+14]) */
  function miniIcon(cx, cy, kind) {
    if (kind === 'decor') return dot(cx, cy, 10, '#fde68a', AMBER, 1.6) + dot(cx, cy, 4, '#ffffff');
    if (kind === 'seal') return rect(cx - 11, cy - 8, 22, 16, POT, INK, 1.2, 3) + path('M' + (cx - 11) + ',' + (cy - 3) + ' H' + (cx + 11), INK, 3.5);
    if (kind === 'cool') return dot(cx - 4, cy, 5, STEAM) + dot(cx + 5, cy - 4, 4, WATER);
    if (kind === 'heavy') return rect(cx - 9, cy - 8, 18, 16, POT, INK, 1.4, 2);
    if (kind === 'heat') return heatArrow(cx - 4, cy + 10, cy - 8) + heatArrow(cx + 5, cy + 10, cy - 8);
    if (kind === 'hold') return rect(cx - 11, cy - 7, 22, 7, LID, INK, 1.4, 2) + path('M' + (cx - 9) + ',' + cy + ' V' + (cy + 8) + ' H' + (cx - 4) + ' M' + (cx + 9) + ',' + cy + ' V' + (cy + 8) + ' H' + (cx + 4), INK, 2);
    if (kind === 'sound') return dot(cx, cy, 6, WT, POT, 1.4) + path('M' + (cx + 8) + ',' + (cy - 5) + ' Q' + (cx + 13) + ',' + cy + ' ' + (cx + 8) + ',' + (cy + 5), SLATE, 1.8);
    if (kind === 'spin') return dot(cx, cy, 9, 'none', SLATE, 1.8) + path('M' + (cx + 6) + ',' + (cy - 6) + ' L' + (cx + 10) + ',' + (cy - 2), SLATE, 1.8);
    if (kind === 'valve') return rect(cx - 6, cy - 4, 12, 10, WT, POT, 1.4, 2) + steamDot(cx - 6, cy - 10, 3) + steamDot(cx + 6, cy - 10, 3);
    if (kind === 'pin') return rect(cx - 10, cy + 2, 20, 6, LID, INK, 1.2, 2) + rect(cx - 3, cy - 10, 6, 12, RED, INK, 1.2, 2);
    if (kind === 'lift') return path('M' + cx + ',' + (cy + 8) + ' V' + (cy - 8) + ' M' + (cx - 5) + ',' + (cy - 3) + ' L' + cx + ',' + (cy - 8) + ' L' + (cx + 5) + ',' + (cy - 3), BLUE, 2.2);
    if (kind === 'bone') return rect(cx - 10, cy - 3, 20, 6, '#e2e8f0', SLATE, 1.2, 3);
    if (kind === 'mark') return rect(cx - 9, cy - 10, 18, 20, '#f8fafc', POT, 1.4, 2) + path('M' + (cx - 6) + ',' + (cy - 2) + ' H' + (cx + 6), RED, 2.2);
    if (kind === 'time') return dot(cx, cy, 9, '#ffffff', SLATE, 1.6) + path('M' + cx + ',' + cy + ' V' + (cy - 6) + ' M' + cx + ',' + cy + ' H' + (cx + 5), INK, 1.6);
    if (kind === 'salt') return dot(cx - 5, cy + 3, 3, '#cbd5e1', SLATE, 1) + dot(cx + 4, cy - 2, 3, '#cbd5e1', SLATE, 1);
    if (kind === 'vent') return rect(cx - 11, cy, 22, 6, LID, INK, 1.2, 2) + rect(cx - 2, cy - 2, 4, 10, '#ffffff') + steamDot(cx, cy - 9, 3.5);
    return rect(cx - 8, cy - 8, 16, 16, '#e2e8f0', SLATE, 1.2, 3);
  }

  /* ---------- Game 1: Hotter or cooler water? Answers: [0, 2, 2, 1, 1, 0] ---------- */
  var TEMP_OPTS = [
    q('Thấp hơn 120 °C', 'Lower than 120 °C'),
    q('Gần như vẫn thế', 'About the same'),
    q('Cao hơn 120 °C', 'Higher than 120 °C')
  ];
  var TEMP_SHORT = [
    q('Thấp hơn', 'Lower'),
    q('Vẫn thế', 'Same'),
    q('Cao hơn', 'Higher')
  ];
  function s1Case(id, kind, tagVi, tagEn, answer, resVi, resEn, ask, why) {
    return {
      id: id, game: 'temp', kind: kind, tag: q(tagVi, tagEn), res: q(resVi, resEn),
      keys: [0, 1, 2], opts: TEMP_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var TEMP_CASES = [
    s1Case('w1', 'lowP', 'Áp thấp hơn', 'Lower p', 0, '112 °C', '~112 °C',
      q('Giả sử nhà máy làm kiểu nồi giữ áp suất thấp hơn mức nồi mẫu 120 °C. Nước trong nồi nóng hơn hay nguội hơn 120 °C?',
        'Suppose a factory builds a cooker that holds lower pressure than the 120 °C model. Is the water hotter or cooler than 120 °C?'),
      q('Giả sử nước sôi ở 112 °C: áp suất trong nồi thấp hơn nên nước sôi ở nhiệt độ thấp hơn.',
        'Assumed 112 °C: lower pressure inside lets water boil at a lower temperature.')),
    s1Case('w2', 'highP', 'Áp cao hơn', 'Higher p', 2, '124 °C', '~124 °C',
      q('Giả sử nhà máy làm kiểu nồi giữ áp suất cao hơn một chút so với nồi mẫu 120 °C. Nước nóng hơn hay nguội hơn 120 °C?',
        'Suppose a factory builds a cooker that holds slightly higher pressure than the 120 °C model. Hotter or cooler than 120 °C?'),
      q('Giả sử nước sôi ở 124 °C: áp suất ép lên mặt nước mạnh hơn nên nước phải nóng hơn mới sôi.',
        'Assumed 124 °C: stronger pressure on the water means it must get hotter to boil.')),
    s1Case('w3', 'bigHighP', 'Áp rất cao', 'Highest p', 2, '128 °C', '~128 °C',
      q('Giả sử kiểu nồi của bếp lớn giữ áp suất cao hơn nữa so với nồi mẫu 120 °C. Nước nóng hơn hay nguội hơn 120 °C?',
        'Suppose a commercial cooker holds even higher pressure than the 120 °C model. Hotter or cooler than 120 °C?'),
      q('Giả sử nước sôi ở 128 °C: áp suất càng cao thì nhiệt độ sôi của nước càng cao.',
        'Assumed 128 °C: higher pressure raises the boiling temperature of water further.')),
    s1Case('w4', 'paint', 'Sơn quai', 'Red handle', 1, '120 °C', '~120 °C',
      q('Giả sử người ta sơn lại quai cầm bên ngoài nồi mẫu 120 °C sang màu đỏ. Nước trong nồi nóng ra sao?',
        'Suppose the outer handles of the 120 °C cooker are painted red. How hot is the water inside?'),
      q('Giả sử vẫn 120 °C: màu sơn quai nồi không làm đổi áp suất bên trong nồi.',
        'Assumed still 120 °C: handle paint colour does not change the pressure inside.')),
    s1Case('w5', 'clock', 'Đổi đồng hồ', 'New clock', 1, '120 °C', '~120 °C',
      q('Giả sử nhà đổi cái đồng hồ treo tường trong bếp khi đang hầm bằng nồi mẫu 120 °C. Nước trong nồi ra sao?',
        'Suppose the kitchen wall clock is replaced while using the 120 °C cooker. How hot is the water?'),
      q('Giả sử vẫn 120 °C: đồng hồ treo tường không ảnh hưởng gì tới áp suất trong nồi.',
        'Assumed still 120 °C: the wall clock has no effect on pressure inside the cooker.')),
    s1Case('w6', 'looseLid', 'Nồi nắp hở', 'Loose lid', 0, '100 °C', '~100 °C',
      q('Giả sử nấu bằng nồi thường đậy nắp hờ thay vì nồi áp suất mẫu 120 °C. Nước sôi nóng hơn hay nguội hơn 120 °C?',
        'Suppose you use an ordinary pot with a loose lid instead of the 120 °C cooker. Hotter or cooler than 120 °C?'),
      q('Giả sử nước sôi ở 100 °C: hơi thoát tự do nên chỉ có áp suất khí quyển ép lên mặt nước.',
        'Assumed 100 °C: steam escapes freely, leaving only atmospheric pressure on the water.'))
  ];

  /* ---------- Game 2: What is this part for? Answers: [1, 2, 2, 0, 0, 1] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function s2Case(id, rows, answer, ask, why) {
    return { id: id, game: 'part', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var PARTS = [
    s2Case('g1', [
      ['decor', 'Trang trí mép', 'Decorates rim'],
      ['seal', 'Bịt kín khe hở', 'Seals rim tight'],
      ['cool', 'Làm nguội nồi', 'Cools the pot']
    ], 1,
      q('Vòng cao su chạy quanh mép nắp nồi áp suất dùng để làm gì?',
        'What is the rubber ring around the pressure-cooker lid rim for?'),
      q('Vòng cao su bịt kín khe giữa nắp và thân nồi để hơi nước dồn lại bên trong.',
        'The rubber ring seals the gap between lid and pot so steam builds up inside.')),
    s2Case('g2', [
      ['heavy', 'Cho nồi nặng tay', 'Makes it heavy'],
      ['heat', 'Sinh thêm lửa', 'Makes extra fire'],
      ['hold', 'Chịu lực đẩy hơi', 'Holds steam push']
    ], 2,
      q('Nắp nồi áp suất rất dày và có ngàm móc chặt vô thân nồi để làm gì?',
        'Why is the pressure-cooker lid thick with locking lugs onto the pot?'),
      q('Nắp dày có ngàm móc để chịu lực đẩy lớn của hơi nước ép lên nắp khi nấu.',
        'The thick locking lid withstands the strong upward push of steam during cooking.')),
    s2Case('g3', [
      ['sound', 'Báo giờ ăn cơm', 'Dinner timer'],
      ['spin', 'Khuấy nước bên trong', 'Stirs the water'],
      ['valve', 'Xả bớt giữ mức', 'Vents to hold']
    ], 2,
      q('Cục nhỏ ngồi trên nắp cứ nhấc lên rồi ngồi xuống, kêu xì xì để làm gì?',
        'What does the small bobbing weight on the lid do when it lifts and settles?'),
      q('Quả tạ xả bớt hơi khi áp suất vừa cao quá mức, rồi ngồi lại để giữ áp suất ổn định.',
        'The weight vents extra steam above the set pressure, then settles to hold it steady.')),
    s2Case('g4', [
      ['pin', 'Báo áp suất cao', 'Shows high press.'],
      ['lift', 'Cầm nhấc nắp lên', 'Handle to lift'],
      ['bone', 'Đo xương mềm chưa', 'Checks soft bone']
    ], 0,
      q('Chốt nhỏ trên nắp nhô lên khi nồi đang nấu dùng để làm gì?',
        'What is the small pin that pops up on the lid during cooking for?'),
      q('Chốt nhô lên báo hiệu bên trong nồi đang có áp suất cao để người lớn biết.',
        'The raised pin signals that pressure inside the cooker is still high.')),
    s2Case('g5', [
      ['mark', 'Nhắc khỏi đổ đầy', 'Max fill limit'],
      ['time', 'Đo số phút hầm', 'Counts minutes'],
      ['salt', 'Đong lượng muối', 'Measures salt']
    ], 0,
      q('Vạch mức nước kẻ sẵn bên trong thành nồi áp suất dùng để làm gì?',
        'What is the fill-line mark inside the pressure-cooker wall for?'),
      q('Vạch mức nhắc người lớn không đổ nước và đồ ăn quá đầy, chừa chỗ cho hơi và lỗ xả.',
        'The mark reminds adults not to overfill, leaving space for steam and the vent.')),
    s2Case('g6', [
      ['heat', 'Cho lửa vô nồi', 'Lets flame in'],
      ['vent', 'Lối cho hơi ra', 'Path for steam'],
      ['salt', 'Rắc gia vị vô', 'Adds seasoning']
    ], 1,
      q('Cái lỗ nhỏ xuyên qua nắp ngay dưới quả tạ dùng để làm gì?',
        'What is the small hole through the lid right beneath the weight for?'),
      q('Đó là lối cho hơi nước thoát ra ngoài khi quả tạ nhấc lên để hạ bớt áp suất.',
        'It is the vent path letting steam escape when the weight lifts to release excess pressure.'))
  ];

  var GAMES = [
    {
      id: 'temp', task: 'p8km-t1',
      name: q('Nước nóng hơn hay nguội hơn?', 'Hotter or cooler water?'),
      rule: q('Cảnh mẫu giả sử: khi quả tạ lắc đều, nước trong nồi nóng 120 °C. Mỗi ca đổi đúng một thứ; con đoán thấp hơn, vẫn thế hay cao hơn.',
        'Assumed baseline: water is 120 °C when the weight rocks steadily. One thing changes per case; guess lower, same, or higher.'),
      cases: TEMP_CASES
    },
    {
      id: 'part', task: 'p8km-t2',
      name: q('Bộ phận này để làm gì?', 'What is this part for?'),
      rule: q('Đọc từng bộ phận trên nồi áp suất rồi chọn đúng công dụng: Ý A, B hoặc C.',
        'Read each part of the pressure cooker and pick its job: Option A, B, or C.'),
      cases: PARTS
    }
  ];

  var NEED = 4;

  function drawTemp(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += tempCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var dCol = c.answer === 2 ? RED : c.answer === 1 ? BLUE : GREEN;
      s += '<g class="found">' +
        dial(300, 92, 62, c.res.vi, c.res.en, dCol) +
        '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Nhiệt độ?', 'Temp?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = TEMP_SHORT[c.answer];
      var rCol = c.answer === 2 ? RED : c.answer === 1 ? BLUE : GREEN;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawPart(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (8 + 88 * c.answer) + '" width="388" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 52 + 88 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += KL.svg.t(22, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        miniIcon(62, yc, row[0]) +
        KL.svg.t(219, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(372, yc) : crossMark(372, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'temp' ? drawTemp(c, done) : drawPart(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-pressure-cooker-w', '.p8km .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8km .wk-seg{flex-wrap:wrap}.p8km .wk-seg button{min-height:46px;min-width:48px}.p8km .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8km'), redraw = [];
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

    var pic = KL.svg.create(400, 280, {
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
      var c = now();
      pic.setAttribute('viewBox', c.game === 'temp' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, TEMP_CASES: TEMP_CASES, PARTS: PARTS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, steamDot: steamDot,
      heatArrow: heatArrow, cooker: cooker, dial: dial,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('p8-pressure-cooker/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
