/* Widget for b8-land-snail: (1) predicting whether a made-up change to a baseline garden corner
 * (mildly damp night, 20 snails out) brings fewer, about the same, or more snails tonight;
 * (2) sorting what acts on snails into A. Other living thing, B. Abiotic factor, or C. Human action.
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|giờ|ngày|tuần|tháng|con|câu|ô|lớp|hộp|ly|muỗng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|h|hours?|days?|weeks?|months?|snails?|cases?|plots?|layers?|boxes?|cups?|teaspoons?)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    SURF = '#0284c7', SKY = '#e0f2fe', GREEN = '#16a34a', RED = '#dc2626',
    YELLOW = '#facc15', AMBER = '#d97706',
    SHELL = '#92400e', SHELL_DARK = '#78350f', BODY = '#fef08a',
    SOIL = '#a16207', SOIL_LIGHT = '#d6b38c', LEAF = '#c2410c', LEAF_FILL = '#ea580c';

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
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '') + '/>';
  }
  function oval(cx, cy, rx, ry, fill, stroke, sw, extra) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function poly(pts, fill, stroke, sw, extra) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '" stroke-linejoin="round"' : '') +
      (extra || '') + '/>';
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8),
      '#15803d', 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) +
      ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /** Land snail: brown rounded conical spiral shell; pale yellow soft body with 2 eye stalks (active)
   * or retracted with opaque white seal line across the shell mouth (resting). */
  function snailIcon(cx, cy, sc, opts) {
    opts = opts || {};
    var k = sc || 1;
    var rest = !!opts.resting;
    var flip = opts.flip ? -1 : 1;
    var x = function (dx) { return r1(cx + dx * k * flip); };
    var y = function (dy) { return r1(cy + dy * k); };
    var s = '';
    if (!rest) {
      /* Pale yellow soft body */
      s += '<path d="M' + x(-22) + ',' + y(8) +
        ' Q' + x(-2) + ',' + y(2) + ' ' + x(18) + ',' + y(3) +
        ' Q' + x(24) + ',' + y(4) + ' ' + x(22) + ',' + y(10) +
        ' L' + x(-20) + ',' + y(10) + ' Z" fill="' + BODY + '" stroke="' + AMBER + '" stroke-width="' + r1(1.4 * k) + '"/>';
      /* Two eye stalks */
      s += path('M' + x(16) + ',' + y(4) + ' L' + x(22) + ',' + y(-6), AMBER, r1(1.6 * k), ' stroke-linecap="round"');
      s += path('M' + x(19) + ',' + y(5) + ' L' + x(27) + ',' + y(-3), AMBER, r1(1.6 * k), ' stroke-linecap="round"');
      s += dot(cx + 22 * k * flip, cy - 6 * k, 1.8 * k, INK);
      s += dot(cx + 27 * k * flip, cy - 3 * k, 1.8 * k, INK);
    }
    /* Rounded conical brown shell */
    s += '<path d="M' + x(-24) + ',' + y(-10) +
      ' Q' + x(-8) + ',' + y(-16) + ' ' + x(6) + ',' + y(-8) +
      ' Q' + x(13) + ',' + y(0) + ' ' + x(6) + ',' + y(8) +
      ' Q' + x(-6) + ',' + y(10) + ' ' + x(-20) + ',' + y(2) +
      ' Q' + x(-28) + ',' + y(-4) + ' ' + x(-24) + ',' + y(-10) + ' Z" fill="' + SHELL + '" stroke="' + SHELL_DARK + '" stroke-width="' + r1(1.7 * k) + '"/>';
    /* Spiral stripes on shell */
    s += path('M' + x(-15) + ',' + y(-9) + ' Q' + x(-12) + ',' + y(-2) + ' ' + x(-14) + ',' + y(3), '#fde68a', r1(1.3 * k));
    s += path('M' + x(-6) + ',' + y(-10) + ' Q' + x(-2) + ',' + y(-1) + ' ' + x(-4) + ',' + y(7), '#fde68a', r1(1.3 * k));
    if (rest) {
      /* Opaque white seal line across shell mouth */
      s += path('M' + x(6) + ',' + y(-6) + ' L' + x(7) + ',' + y(7), '#ffffff', r1(3.6 * k), ' stroke-linecap="round"');
      s += path('M' + x(6) + ',' + y(-6) + ' L' + x(7) + ',' + y(7), '#cbd5e1', r1(1.1 * k), ' stroke-linecap="round"');
    }
    return s;
  }

  /** Brown soil strip with optional dry cracks. */
  function soilStrip(x, y, w, h, cracked) {
    var s = rect(x, y, w, h, SOIL_LIGHT, SOIL, 1.8, 4);
    if (cracked) {
      s += path('M' + r1(x + w * 0.25) + ',' + r1(y + 2) + ' L' + r1(x + w * 0.28) + ',' + r1(y + h * 0.55) +
        ' L' + r1(x + w * 0.22) + ',' + r1(y + h * 0.85), SHELL_DARK, 1.8);
      s += path('M' + r1(x + w * 0.62) + ',' + r1(y + 2) + ' L' + r1(x + w * 0.58) + ',' + r1(y + h * 0.5) +
        ' L' + r1(x + w * 0.66) + ',' + r1(y + h * 0.85), SHELL_DARK, 1.8);
    }
    return s;
  }

  /** Orange-brown dry leaves scattered around (cx, cy). */
  function dryLeaf(cx, cy, sc) {
    var k = sc || 1;
    return oval(cx, cy, 11 * k, 5 * k, LEAF_FILL, LEAF, 1.2) +
      path('M' + r1(cx - 8 * k) + ',' + r1(cy) + ' H' + r1(cx + 8 * k), '#fed7aa', 1.1);
  }

  /** Yellow sun circle with short rays. */
  function sunIcon(cx, cy, r) {
    var s = dot(cx, cy, r, YELLOW, AMBER);
    [0, 45, 90, 135, 180, 225, 270, 315].forEach(function (deg) {
      var rad = (deg * Math.PI) / 180;
      s += path('M' + r1(cx + Math.cos(rad) * (r + 3)) + ',' + r1(cy + Math.sin(rad) * (r + 3)) +
        ' L' + r1(cx + Math.cos(rad) * (r + 8)) + ',' + r1(cy + Math.sin(rad) * (r + 8)), AMBER, 2, ' stroke-linecap="round"');
    });
    return s;
  }

  /** Short blue rain streaks inside a box. */
  function rainDrops(x, y, w, h, cols) {
    var s = '', n = cols || 5;
    for (var i = 0; i < n; i++) {
      var rx = x + (w / (n + 1)) * (i + 1);
      s += path('M' + r1(rx) + ',' + r1(y) + ' L' + r1(rx - 5) + ',' + r1(y + 14), BLUE, 2.2, ' stroke-linecap="round"');
      s += path('M' + r1(rx - 4) + ',' + r1(y + h * 0.52) + ' L' + r1(rx - 9) + ',' + r1(y + h * 0.52 + 14), BLUE, 2.2, ' stroke-linecap="round"');
    }
    return s;
  }

  /** Wind gusts for dry wind. */
  function windLines(x, y, w) {
    return path('M' + r1(x) + ',' + r1(y) + ' H' + r1(x + w) + ' Q' + r1(x + w + 8) + ',' + r1(y) + ' ' + r1(x + w + 8) + ',' + r1(y - 7), SLATE, 2.6, ' stroke-linecap="round"') +
      path('M' + r1(x + 12) + ',' + r1(y + 18) + ' H' + r1(x + w + 16) + ' Q' + r1(x + w + 24) + ',' + r1(y + 18) + ' ' + r1(x + w + 24) + ',' + r1(y + 25), SLATE, 2.6, ' stroke-linecap="round"') +
      path('M' + r1(x - 4) + ',' + r1(y + 36) + ' H' + r1(x + w - 4), SLATE, 2.4, ' stroke-linecap="round"');
  }

  /** Left-side picture for Game 1 (before guess only — shows event, NOT snail count result). */
  function gardenCasePic(kind) {
    var s = rect(16, 20, 168, 144, SKY, LINE, 2, 10);
    if (kind === 'paintGate') {
      s += soilStrip(18, 130, 164, 32, false);
      s += rect(46, 52, 92, 80, '#fde68a', SHELL_DARK, 2, 4);
      s += path('M68,52 V132 M92,52 V132 M116,52 V132', SHELL_DARK, 1.8);
      /* Small paint brush on gate */
      s += rect(126, 74, 24, 14, BLUE, LINE, 1.4, 3) + rect(148, 78, 18, 6, AMBER, LINE, 1.2, 2);
    } else if (kind === 'dryWind') {
      s += soilStrip(18, 130, 164, 32, true);
      s += windLines(36, 58, 92);
      s += dryLeaf(62, 124, 0.9) + dryLeaf(132, 122, 0.85);
    } else if (kind === 'hotSun') {
      s += rect(18, 22, 164, 110, '#fef9c3', null, 0, 6);
      s += soilStrip(18, 126, 164, 36, true);
      s += sunIcon(100, 64, 18);
    } else if (kind === 'twoRains') {
      s += rect(18, 22, 164, 110, '#cbd5e1', null, 0, 6);
      s += soilStrip(18, 130, 164, 32, false);
      s += rainDrops(26, 36, 148, 86, 5);
    } else if (kind === 'thickFog') {
      s += rect(18, 22, 164, 110, '#e2e8f0', null, 0, 6);
      s += soilStrip(18, 130, 164, 32, false);
      s += oval(72, 68, 42, 14, '#ffffff', '#cbd5e1', 1.4) +
        oval(124, 82, 44, 14, '#ffffff', '#cbd5e1', 1.4) +
        oval(88, 102, 48, 13, '#ffffff', '#cbd5e1', 1.4);
    } else {
      /* streetSign */
      s += soilStrip(18, 130, 164, 32, false);
      s += rect(96, 66, 8, 66, SLATE, LINE, 1.4, 2);
      s += rect(52, 44, 96, 30, BLUE, LINE, 1.8, 5);
      s += path('M68,59 H132', '#ffffff', 3, ' stroke-linecap="round"');
    }
    return s;
  }

  /* ---------- Game 1: More or fewer snails tonight? Answer places: [1, 0, 0, 2, 2, 1] ---------- */
  var SNAIL_OPTS = [
    q('Ít hơn', 'Fewer'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn', 'More')
  ];
  var SNAIL_SHORT = [
    q('Ít hơn', 'Fewer'),
    q('Gần như cũ', 'About same'),
    q('Nhiều hơn', 'More')
  ];
  function sCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'night', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: SNAIL_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var NIGHT_CASES = [
    sCase('s1', 'paintGate', 'Sơn cổng', 'Paint gate', 1,
      q('Giả sử nhà sơn lại cánh cổng vườn bằng màu khác, còn đất và không khí vẫn ẩm như cũ. Tối nay ốc ra sao?',
        'Suppose the garden gate is painted a new color while soil and air stay just as damp. How many snails come out tonight?'),
      q('Màu cánh cổng không đổi độ ẩm trong vườn, nên số ốc ra gần như vẫn thế.',
        'Gate color does not change garden humidity, so snail numbers stay about the same.')),
    sCase('s2', 'dryWind', 'Gió khô', 'Dry wind', 0,
      q('Giả sử gió khô thổi qua góc vườn mẫu suốt cả tuần. Tối nay số ốc bò ra ra sao?',
        'Suppose dry wind blows across the model garden corner all week. How many snails come out tonight?'),
      q('Gió khô làm không khí và đất mất ẩm nhanh, nên ốc rút vô vỏ và bò ra ít hơn.',
        'Dry wind strips moisture from air and soil, so snails pull into their shells and fewer come out.')),
    sCase('s3', 'hotSun', 'Nắng nứt đất', 'Dry soil', 0,
      q('Giả sử nắng gắt kéo dài làm mặt đất góc vườn mẫu khô nứt. Tối nay số ốc bò ra ra sao?',
        'Suppose harsh sun dries and cracks the soil in the model garden corner. How many snails come out tonight?'),
      q('Đất và không khí quá khô khiến ốc dễ mất nước, nên nhiều con nằm yên trong vỏ và bò ra ít hơn.',
        'Very dry soil and air cause fast water loss, so more snails rest inside their shells and fewer come out.')),
    sCase('s4', 'twoRains', 'Mưa hai đêm', 'Two rains', 2,
      q('Giả sử góc vườn mẫu có mưa thêm hai đêm liền. Tối nay số ốc bò ra ra sao?',
        'Suppose rain falls on the model garden corner for two more nights in a row. How many snails come out tonight?'),
      q('Mưa làm độ ẩm không khí và mặt đất tăng cao, hợp với thân mềm của ốc nên ốc bò ra nhiều hơn.',
        'Rain raises air and soil humidity, suiting soft snail bodies, so more snails come out.')),
    sCase('s5', 'thickFog', 'Sương mù ẩm', 'Damp fog', 2,
      q('Giả sử sương mù dày và ẩm phủ khắp góc vườn mẫu suốt đêm. Tối nay số ốc bò ra ra sao?',
        'Suppose thick damp fog covers the model garden corner all night. How many snails come out tonight?'),
      q('Sương mù giữ độ ẩm không khí cao suốt đêm nên ốc đỡ mất nước và bò ra nhiều hơn.',
        'Thick fog keeps air humidity high all night, lowering water loss so more snails come out.')),
    sCase('s6', 'streetSign', 'Đổi bảng tên', 'New sign', 1,
      q('Giả sử trước nhà đổi bảng tên đường mới, còn độ ẩm trong góc vườn vẫn như cũ. Tối nay ốc ra sao?',
        'Suppose the street sign outside is replaced while humidity in the garden stays the same. How many snails come out tonight?'),
      q('Bảng tên đường không đổi độ ẩm trong vườn, nên số ốc bò ra gần như vẫn thế.',
        'A street sign does not change garden humidity, so snail numbers stay about the same.'))
  ];

  /* ---------- Game 2: What acts on the snails? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var FACTOR_OPTS = [
    q('A. Sinh vật khác', 'A. Other living thing'),
    q('B. Nhân tố vô sinh', 'B. Abiotic factor'),
    q('C. Con người', 'C. Human action')
  ];
  var FACTOR_ROWS = [
    ['A', 'Sinh vật khác', 'Other living thing'],
    ['B', 'Nhân tố vô sinh', 'Abiotic factor'],
    ['C', 'Con người', 'Human action']
  ];
  function fCase(id, badgeVi, badgeEn, answer, ask, why) {
    return {
      id: id, game: 'factor', badge: q(badgeVi, badgeEn),
      keys: [0, 1, 2], opts: FACTOR_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var FACTOR_CASES = [
    fCase('f1', 'bìm bịp mổ ăn ốc', 'coucal eats snails', 0,
      q('Chim bìm bịp mổ ăn ốc sên trong vườn thuộc nhóm tác động nào?',
        'A coucal bird pecking and eating garden snails belongs to which group?'),
      q('Bìm bịp là vật ăn thịt, thuộc nhóm sinh vật khác tác động lên ốc.',
        'A coucal is a predator, an other living thing acting on snails.')),
    fCase('f2', 'chặt cây làm sân', 'clear shade trees', 2,
      q('Chặt hết cây che bóng trong vườn để làm sân thuộc nhóm tác động nào?',
        'Cutting down shade trees to make a yard belongs to which group?'),
      q('Chặt cây che bóng là hoạt động của con người làm mất chỗ trú râm ẩm của ốc.',
        'Clearing shade trees is a human action that removes cool damp shelter for snails.')),
    fCase('f3', 'đổ xi măng kẽ đất', 'cement soil cracks', 2,
      q('Đổ xi măng lấp hết các kẽ đất ven tường thuộc nhóm tác động nào?',
        'Pouring cement to seal soil cracks by the wall belongs to which group?'),
      q('Đổ xi măng lấp kẽ đất là hoạt động của con người làm mất nơi ẩn nấp mùa khô.',
        'Sealing soil cracks with cement is a human action that removes dry-season shelters.')),
    fCase('f4', 'không khí khô hanh', 'dry air', 1,
      q('Không khí khô hanh vào mùa nắng thuộc nhóm tác động nào?',
        'Dry air during the dry season belongs to which group?'),
      q('Độ ẩm không khí là yếu tố không sống, thuộc nhân tố vô sinh.',
        'Air humidity is a non-living condition, an abiotic factor.')),
    fCase('f5', 'nắng rọi chân tường', 'sun hits wall base', 1,
      q('Ánh nắng rọi thẳng vô chân tường suốt trưa thuộc nhóm tác động nào?',
        'Direct sunlight hitting the base of a wall at noon belongs to which group?'),
      q('Ánh nắng và nhiệt độ là yếu tố không sống, thuộc nhân tố vô sinh.',
        'Sunlight and heat are non-living conditions, abiotic factors.')),
    fCase('f6', 'kiến cắn ốc non', 'ants bite young snails', 0,
      q('Đàn kiến kéo tới cắn ốc sên non trong vườn thuộc nhóm tác động nào?',
        'Ants swarming to bite young garden snails belong to which group?'),
      q('Kiến là sinh vật sống ăn thịt ốc non, thuộc nhóm sinh vật khác.',
        'Ants are living organisms preying on young snails, an other living thing.'))
  ];

  var GAMES = [
    {
      id: 'night', task: 'b8eb-t1',
      name: q('Tối nay ốc ra nhiều hay ít?', 'More or fewer snails tonight?'),
      rule: q('Góc vườn mẫu giả sử vào một tối hơi ẩm, có 20 con ốc bò ra. Mỗi ca đổi đúng một thứ; đoán tối nay ốc ra nhiều hay ít.',
        'Supposed model garden corner on a mildly damp night with 20 snails out. Each case changes one thing; predict snail numbers.'),
      cases: NIGHT_CASES
    },
    {
      id: 'factor', task: 'b8eb-t2',
      name: q('Cái gì tác động lên ốc?', 'What acts on the snails?'),
      rule: q('Đọc từng việc xảy ra quanh ốc sên rồi xếp nhóm: A. Sinh vật khác, B. Nhân tố vô sinh, hay C. Con người.',
        'Read each event around land snails and sort it: A. Other living thing, B. Abiotic factor, or C. Human action.'),
      cases: FACTOR_CASES
    }
  ];

  var NEED = 4;

  function drawNight(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += gardenCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'fewer' : c.answer === 1 ? 'same' : 'more';
      s += '<g class="found" data-state="' + st + '">';
      s += soilStrip(220, 126, 160, 32, c.answer === 0);
      if (c.answer === 0) {
        s += snailIcon(276, 112, 0.9, { resting: true }) + snailIcon(330, 114, 0.85, { resting: true });
      } else if (c.answer === 1) {
        s += snailIcon(262, 112, 0.85) + snailIcon(332, 112, 0.85, { flip: true });
      } else {
        s += snailIcon(246, 112, 0.78) + snailIcon(298, 112, 0.78) + snailIcon(350, 112, 0.78, { flip: true }) +
          snailIcon(274, 80, 0.72) + snailIcon(328, 80, 0.72, { flip: true });
      }
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Ốc ra sao?', 'Snails out?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = SNAIL_SHORT[c.answer];
      var rCol = c.answer === 0 ? RED : c.answer === 1 ? SLATE : '#15803d';
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawFactor(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    s += rect(14, 8, 372, 56, '#ffffff', SURF, 2.2, 10) +
      KL.svg.t(200, 32, c.badge.vi, c.badge.en, { size: 22, weight: 800, fill: BLUE });
    if (done) {
      s += '<rect class="best" x="12" y="' + (74 + 66 * c.answer) + '" width="376" height="60" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    FACTOR_ROWS.forEach(function (row, i) {
      var yc = 104 + 66 * i;
      var col = done && i === c.answer ? '#15803d' : INK;
      s += rect(22, yc - 20, 40, 40, SKY, SLATE, 1.8, 8) +
        KL.svg.t(42, yc + 8, row[0], row[0], { size: 22, weight: 800, fill: INK }) +
        KL.svg.t(208, yc - 4, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + FACTOR_ROWS.map(function (_, i) {
        var yc = 104 + 66 * i;
        return i === c.answer ? checkMark(364, yc) : crossMark(364, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'night' ? drawNight(c, done) : drawFactor(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-land-snail-w', '.b8eb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8eb .wk-seg{flex-wrap:wrap}.b8eb .wk-seg button{min-height:46px;min-width:48px}.b8eb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8eb'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'night' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, NIGHT_CASES: NIGHT_CASES, FACTOR_CASES: FACTOR_CASES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, poly: poly,
      snailIcon: snailIcon, soilStrip: soilStrip, dryLeaf: dryLeaf,
      sunIcon: sunIcon, rainDrops: rainDrops, windLines: windLines,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-land-snail/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
