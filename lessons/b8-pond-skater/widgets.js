/* Widget for b8-pond-skater (v1):
 * (1) "Ao này nhiều hay ít gọng vó?" — 6 assumed cases changing one factor from a reference pond with 20 pond skaters
 *     (answer places: [0, 2, 2, 1, 1, 0]).
 * (2) "Dấu này nói gì?" — 6 real-world observational clues on water dimples, dry lifted feet, short front legs,
 *     six legs, middle-leg rowing, and empty fly shell (answer places: [1, 2, 2, 0, 0, 1]).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (con|chân|cm|mm|ngày|tuần|giọt|lá|câu|%)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (skaters?|legs?|cm|mm|days?|weeks?|drops?|leaves?|cases?|%)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', WATER = '#bae6fd', SURF = '#0284c7', BLUE = '#1d4ed8',
    BODY = '#5c4033', BODY_DARK = '#3b261d',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#b45309';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) +
      '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function circle(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(r) + '" fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + '/>';
  }

  function pondWater(y, h, dimples, x0, w0) {
    var topY = y || 138, bandH = h || 118, lx = x0 || 0, lw = w0 || 400;
    var s = rect(lx, topY, lw, bandH, WATER, null, 0, 0);
    if (dimples && dimples.length) {
      var d = 'M' + r1(lx) + ',' + r1(topY);
      dimples.forEach(function (dx) {
        d += ' L' + r1(dx - 11) + ',' + r1(topY) + ' Q' + r1(dx) + ',' + r1(topY + 8) + ' ' + r1(dx + 11) + ',' + r1(topY);
      });
      d += ' L' + r1(lx + lw) + ',' + r1(topY);
      s += path(d, SURF, 2.8);
    } else {
      s += path('M' + r1(lx) + ',' + r1(topY) + ' Q' + r1(lx + lw * 0.25) + ',' + r1(topY - 3) + ' ' +
        r1(lx + lw * 0.5) + ',' + r1(topY) + ' Q' + r1(lx + lw * 0.75) + ',' + r1(topY + 3) + ' ' + r1(lx + lw) + ',' + r1(topY), SURF, 2.8);
    }
    return s;
  }

  /* Slim dark-brown body ABOVE water, 2 short front legs, 4 long thin spreading legs */
  function pondSkater(cx, y, opts) {
    var o = opts || {}, sc = o.scale || 1;
    var col = o.pale ? '#64748b' : BODY;
    var dark = o.pale ? '#334155' : BODY_DARK;
    var g = '<g transform="translate(' + r1(cx) + ',' + r1(y) + ') scale(' + sc + ')">';
    g += path('M14,-16 L24,-10 L28,-2', dark, 2.2);
    g += path('M12,-14 L20,-6 L22,2', dark, 2.2);
    g += path('M4,-14 L20,-22 L48,12', dark, 2);
    g += path('M-2,-14 L-18,-22 L-46,12', dark, 2);
    g += path('M-10,-13 L-28,-16 L-56,12', dark, 2);
    g += path('M-8,-15 L14,-18 L38,12', dark, 2);
    g += '<ellipse cx="0" cy="-15" rx="22" ry="4.8" fill="' + col + '" stroke="' + dark + '" stroke-width="1.4"/>';
    g += circle(22, -16, 4.2, dark, null, 0);
    g += path('M25,-18 L33,-24', dark, 1.5);
    g += path('M25,-15 L34,-17', dark, 1.5);
    g += '</g>';
    return g;
  }

  function fly(cx, cy, sc) {
    var s = sc || 1;
    var g = '<g transform="translate(' + r1(cx) + ',' + r1(cy) + ') scale(' + s + ')">';
    g += '<ellipse cx="-3" cy="-5" rx="7" ry="3.2" transform="rotate(-24 -3 -5)" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>';
    g += '<ellipse cx="3" cy="-5" rx="7" ry="3.2" transform="rotate(24 3 -5)" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>';
    g += '<ellipse cx="0" cy="0" rx="6" ry="3.5" fill="#475569" stroke="#1e293b" stroke-width="1.2"/>';
    g += '</g>';
    return g;
  }

  function fish(cx, cy, sc) {
    var s = sc || 1;
    var g = '<g transform="translate(' + r1(cx) + ',' + r1(cy) + ') scale(' + s + ')">';
    g += '<ellipse cx="0" cy="0" rx="18" ry="8" fill="#fb923c" stroke="#c2410c" stroke-width="1.5"/>';
    g += path('M-16,0 L-27,-8 L-27,8 Z', '#c2410c', 1.4, '#fdba74');
    g += circle(10, -2, 2, '#0f172a', null, 0);
    g += '</g>';
    return g;
  }

  function duckweed(cx, cy, r) {
    return circle(cx, cy, r || 9, '#4ade80', '#15803d', 1.4);
  }

  function legHairs(cx, cy, sc) {
    var k = sc || 1;
    var g = '<g transform="translate(' + r1(cx) + ',' + r1(cy) + ') scale(' + k + ')">';
    g += rect(-76, -12, 152, 24, BODY, BODY_DARK, 1.8, 10);
    for (var x = -64; x <= 64; x += 16) {
      g += path('M' + x + ',-12 L' + (x - 4) + ',-28', BODY_DARK, 2);
      g += path('M' + x + ',12 L' + (x + 4) + ',28', BODY_DARK, 2);
      g += circle(x + 6, -20, 3.2, '#ffffff', '#94a3b8', 1);
      g += circle(x - 6, 20, 3.2, '#ffffff', '#94a3b8', 1);
    }
    g += '</g>';
    return g;
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2);
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8);
  }

  /* ---------- Game 1: Ao này nhiều hay ít gọng vó? [0, 2, 2, 1, 1, 0] ---------- */
  var POND_OPTS = [
    q('Ít hơn 20 con', 'Fewer than 20'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn 20 con', 'More than 20')
  ];
  function pCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'pond', kind: kind, tag: tag, keys: [0, 1, 2], opts: POND_OPTS, answer: answer, ask: ask, why: why };
  }
  var POND_CASES = [
    pCase('g1', 'moreFish', q('thêm nhiều cá đớp mặt nước', 'more surface-feeding fish'), 0,
      q('Giả sử ao mẫu có 20 con gọng vó. Ao mới thả thêm nhiều cá hay đớp côn trùng trên mặt nước. Số gọng vó dễ ra sao?',
        'Assume the sample pond has 20 pond skaters. Many surface-feeding fish are added. How will skater numbers shift?'),
      q('Giả sử còn khoảng 10 con: thêm nhiều cá săn mồi trên mặt nước thì nhiều gọng vó bị ăn hơn.',
        'Assumed about 10 left: adding surface-feeding fish means more pond skaters get eaten.')),
    pCase('g2', 'moreFlies', q('nhiều ruồi muỗi rớt xuống ao', 'more small flies on pond'), 2,
      q('Giả sử ao mẫu có 20 con gọng vó. Mùa này nhiều ruồi muỗi nhỏ rớt xuống mặt ao hơn mọi khi. Số gọng vó dễ ra sao?',
        'Assume the sample pond has 20 pond skaters. Many more small flies fall onto the pond than usual. How will numbers shift?'),
      q('Giả sử tăng lên khoảng 32 con: nhiều ruồi muỗi nhỏ làm nguồn mồi trên mặt ao dồi dào hơn.',
        'Assumed up to about 32: more small flies give pond skaters a richer food supply.')),
    pCase('g3', 'moveFish', q('chuyển đàn cá ăn gọng vó đi', 'predator fish moved away'), 2,
      q('Giả sử ao mẫu có 20 con gọng vó. Đàn cá hay ăn gọng vó được chuyển qua ao khác. Số gọng vó dễ ra sao?',
        'Assume the sample pond has 20 pond skaters. Fish that eat pond skaters are moved to another pond. How will numbers shift?'),
      q('Giả sử tăng lên khoảng 30 con: bớt kẻ săn mồi thì nhiều gọng vó sống sót hơn.',
        'Assumed up to about 30: removing predator fish lets more pond skaters survive.')),
    pCase('g4', 'paintSign', q('sơn lại bảng tên xa bờ', 'repainted far pond sign'), 1,
      q('Giả sử ao mẫu có 20 con gọng vó. Người ta chỉ sơn lại cái bảng tên ao xa bờ, không rơi gì xuống nước. Số gọng vó dễ ra sao?',
        'Assume the sample pond has 20 pond skaters. Someone only repaints a pond sign away from the bank. How will numbers shift?'),
      q('Giả sử vẫn quanh 20 con: sơn bảng tên xa bờ không đổi thức ăn, mặt nước hay kẻ săn mồi.',
        'Assumed still near 20: repainting a sign changes neither food, water nor predators.')),
    pCase('g5', 'newBook', q('người đếm đổi sổ ghi mới', 'observer uses new notebook'), 1,
      q('Giả sử ao mẫu có 20 con gọng vó. Hôm sau người đếm đổi sang cuốn sổ ghi mới, ao không đổi gì. Số gọng vó dễ ra sao?',
        'Assume the sample pond has 20 pond skaters. Next day the counter switches to a new notebook. How will numbers shift?'),
      q('Giả sử vẫn quanh 20 con: đổi cuốn sổ ghi chép không tác động gì tới ao và đàn gọng vó.',
        'Assumed still near 20: switching notebooks affects only the observer, not the pond.')),
    pCase('g6', 'drought', q('ao cạn còn một vũng nhỏ', 'drought shrinks pond'), 0,
      q('Giả sử ao mẫu có 20 con gọng vó. Trời hạn làm ao cạn chỉ còn một vũng nước nhỏ. Số gọng vó dễ ra sao?',
        'Assume the sample pond has 20 pond skaters. A drought shrinks the pond to one tiny puddle. How will numbers shift?'),
      q('Giả sử còn khoảng 6 con: ao cạn làm mất phần lớn mặt nước sống và chỗ kiếm mồi.',
        'Assumed about 6 left: drying removes most of the surface where pond skaters live and hunt.'))
  ];

  /* ---------- Game 2: Dấu này nói gì? [1, 2, 2, 0, 0, 1] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['rootBed', q('bám rễ đáy ao', 'rooted to bed')],
      ['surfaceHold', q('mặt nước đỡ', 'surface holds')],
      ['bubblesUp', q('bọt đẩy từ đáy', 'bottom bubbles')]
    ], 1,
      q('Dưới mỗi đầu chân gọng vó, mặt nước lõm xuống mà không thủng. Dấu này nói gì?',
        'Under each foot tip of a pond skater, the water dips without breaking. What does this clue say?'),
      q('Mặt nước hơi căng đang đỡ cân nặng rất nhẹ của con gọng vó nên chỉ lõm nhẹ (Ý B).',
        'The stretched water surface supports the light pond skater, dipping gently without breaking (Choice B).')),
    cCase('u2', [
      ['hotLeg', q('chân tự làm khô', 'hot leg dries')],
      ['noTouch', q('chưa chạm nước', 'never touches')],
      ['dryHairs', q('lông giữ khô', 'hairs keep dry')]
    ], 2,
      q('Con gọng vó nhấc chân lên khỏi mặt ao mà chân vẫn khô ráo. Dấu này nói gì?',
        'A pond skater lifts a leg off the pond and the foot stays dry. What does this clue say?'),
      q('Hàng ngàn sợi lông nhỏ có sáp giữ không khí nên nước không thấm ướt chân (Ý C).',
        'Tiny waxy leg hairs trap air so water cannot soak into the leg (Choice C).')),
    cCase('u3', [
      ['brokenLeg', q('chân bị gãy', 'snapped leg')],
      ['digMud', q('đào hang bùn', 'digs in mud')],
      ['holdPrey', q('ôm giữ con mồi', 'holds its prey')]
    ], 2,
      q('Hai chân trước của con gọng vó ngắn hơn hẳn bốn chân sau dài ngoằng. Dấu này nói gì?',
        'The pond skater’s two front legs are much shorter than its four long rear legs. What does this clue say?'),
      q('Hai chân trước ngắn gọn giúp nó ôm và giữ chặt con mồi nhỏ trên mặt nước (Ý C).',
        'The two short front legs grab and hold small prey on the surface (Choice C).')),
    cCase('u4', [
      ['isInsect', q('là côn trùng', 'is an insect')],
      ['babySpider', q('nhện thiếu chân', 'young spider')],
      ['tinyShrimp', q('loài tôm mặt ao', 'surface shrimp')]
    ], 0,
      q('Đếm kĩ một con gọng vó trưởng thành thấy nó có đúng sáu chân. Dấu này nói gì?',
        'Counting carefully on an adult pond skater shows exactly six legs. What does this clue say?'),
      q('Có 6 chân nên gọng vó là côn trùng, không phải loài nhện vốn có 8 chân (Ý A).',
        'Having 6 legs makes it an insect, not a spider which has 8 legs (Choice A).')),
    cCase('u5', [
      ['rowMiddle', q('chèo chân giữa', 'rows middle')],
      ['flyAir', q('vẫy gió bay lên', 'flaps to fly')],
      ['hiddenFlow', q('nước ngầm đẩy', 'pushed by flow')]
    ], 0,
      q('Cặp chân giữa của gọng vó đạp ra phía sau rồi thân nó vọt tới trước. Dấu này nói gì?',
        'Its middle pair of legs strokes backward and its body shoots forward. What does this clue say?'),
      q('Nó dùng cặp chân giữa đạp vào mặt nước để chèo và lướt đi tới trước (Ý A).',
        'It pushes backward with its middle legs like oars to glide forward (Choice A).')),
    cCase('u6', [
      ['shedSkin', q('vỏ lột gọng vó', 'skater molt')],
      ['justAte', q('nó vừa ăn xong', 'just ate meal')],
      ['flyDived', q('ruồi lặn xuống', 'fly dived down')]
    ], 1,
      q('Bên cạnh con gọng vó có một cái vỏ ruồi khô rỗng trôi trên mặt nước. Dấu này nói gì?',
        'Beside the pond skater floats an empty dry fly shell on the water. What does this clue say?'),
      q('Gọng vó vừa hút xong phần lỏng trong con ruồi và bỏ lại cái vỏ khô rỗng (Ý B).',
        'The pond skater just finished feeding on the fly and left its dry shell behind (Choice B).'))
  ];

  var GAMES = [
    {
      id: 'pond', task: 'b8gv-t1',
      name: q('Ao này nhiều hay ít gọng vó?', 'More or fewer pond skaters?'),
      rule: q('Mỗi câu giả sử đổi một chi tiết so với ao mẫu có 20 con gọng vó. Con đoán số gọng vó đổi ra sao.',
        'Each case changes one feature from an assumed pond with 20 pond skaters. Predict how skater numbers shift.'),
      cases: POND_CASES
    },
    {
      id: 'clue', task: 'b8gv-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu quan sát được ở con gọng vó rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each observation of a pond skater, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawPondEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the event, NEVER the outcome */
    var s = rect(18, 18, 164, 144, SKY, LINE, 2, 10);
    if (kind === 'drought') {
      s += rect(20, 96, 160, 64, '#d6c3a5', null, 0, 4);
      s += '<ellipse cx="100" cy="128" rx="34" ry="12" fill="' + WATER + '" stroke="' + SURF + '" stroke-width="2"/>';
      s += pondSkater(100, 120, { scale: 0.48 });
      s += circle(152, 46, 14, '#fde047', '#ca8a04', 1.8);
    } else {
      s += pondWater(96, 64, null, 20, 160);
      s += pondSkater(96, 86, { scale: 0.62 });
      if (kind === 'moreFish') {
        s += fish(62, 126, 0.7) + fish(128, 134, 0.72) + fish(104, 114, 0.6);
      } else if (kind === 'moreFlies') {
        s += fly(46, 74, 0.8) + fly(68, 86, 0.75) + fly(144, 72, 0.8) + fly(154, 88, 0.75);
      } else if (kind === 'moveFish') {
        s += fish(64, 130, 0.68) + KL.svg.arrow(92, 130, 164, 130, BLUE, 3);
      } else if (kind === 'paintSign') {
        s += rect(132, 34, 38, 24, '#fef08a', '#a16207', 1.6, 4) + path('M151,58 V96', '#78350f', 3);
      } else if (kind === 'newBook') {
        s += rect(136, 34, 32, 42, '#ffffff', BLUE, 1.8, 4) + path('M142,46 H162 M142,56 H162', SLATE, 1.6);
      }
    }
    return s;
  }

  function drawPondResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var bg = ans === 2 ? '#f0fdf4' : ans === 0 ? '#fef2f2' : '#ffffff';
    var bd = ans === 2 ? GREEN : ans === 0 ? RED : LINE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10);
    s += pondWater(104, 56, null, 226, 154);
    if (ans === 2) {
      s += pondSkater(264, 94, { scale: 0.45 }) + pondSkater(316, 94, { scale: 0.45 });
      s += KL.svg.arrow(356, 86, 356, 34, GREEN, 4.5);
    } else if (ans === 1) {
      s += pondSkater(290, 94, { scale: 0.55 });
      s += path('M338,52 H368 M338,66 H368', BLUE, 4);
    } else {
      s += pondSkater(282, 96, { scale: 0.48 });
      s += KL.svg.arrow(356, 34, 356, 86, RED, 4.5);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'rootBed') {
      s += path('M' + (cx - 14) + ',' + (cy - 10) + ' V' + (cy + 14) + ' M' + (cx + 14) + ',' + (cy - 10) + ' V' + (cy + 14), BODY_DARK, 2);
      s += path('M' + (cx - 18) + ',' + (cy + 14) + ' H' + (cx + 18), '#78350f', 3);
    } else if (kind === 'surfaceHold') {
      s += path('M' + (cx - 20) + ',' + (cy + 6) + ' Q' + cx + ',' + (cy + 14) + ' ' + (cx + 20) + ',' + (cy + 6), SURF, 2.4);
      s += pondSkater(cx, cy + 1, { scale: 0.3 });
    } else if (kind === 'bubblesUp') {
      s += circle(cx - 6, cy + 8, 4, WATER, SURF, 1.2) + circle(cx + 6, cy + 2, 5, WATER, SURF, 1.2) + circle(cx, cy - 8, 3.5, WATER, SURF, 1.2);
    } else if (kind === 'hotLeg') {
      s += path('M' + (cx - 12) + ',' + (cy + 8) + ' L' + (cx + 12) + ',' + (cy + 8), RED, 3.2);
      s += path('M' + (cx - 6) + ',' + cy + ' Q' + (cx - 10) + ',' + (cy - 8) + ' ' + (cx - 6) + ',' + (cy - 14), AMBER, 1.8);
      s += path('M' + (cx + 6) + ',' + cy + ' Q' + (cx + 2) + ',' + (cy - 8) + ' ' + (cx + 6) + ',' + (cy - 14), AMBER, 1.8);
    } else if (kind === 'noTouch') {
      s += pondSkater(cx, cy - 6, { scale: 0.28 }) + path('M' + (cx - 18) + ',' + (cy + 12) + ' H' + (cx + 18), SURF, 2.2);
    } else if (kind === 'dryHairs') {
      s += legHairs(cx, cy, 0.25);
    } else if (kind === 'brokenLeg') {
      s += path('M' + (cx - 14) + ',' + cy + ' L' + (cx - 2) + ',' + cy + ' M' + (cx + 4) + ',' + (cy + 4) + ' L' + (cx + 14) + ',' + (cy + 10), BODY_DARK, 2.4);
      s += crossMark(cx + 2, cy - 8, 4.5);
    } else if (kind === 'digMud') {
      s += rect(cx - 18, cy + 2, 36, 14, '#a16207', null, 0, 2) + KL.svg.arrow(cx, cy - 12, cx, cy + 8, BODY_DARK, 2.4);
    } else if (kind === 'holdPrey') {
      s += pondSkater(cx - 4, cy + 4, { scale: 0.26 }) + fly(cx + 10, cy + 2, 0.65);
    } else if (kind === 'isInsect') {
      s += pondSkater(cx, cy + 4, { scale: 0.3 });
    } else if (kind === 'babySpider') {
      s += circle(cx, cy + 2, 6, BODY_DARK, null, 0) + path('M' + (cx - 14) + ',' + (cy - 4) + ' L' + (cx + 14) + ',' + (cy + 8) + ' M' + (cx - 14) + ',' + (cy + 8) + ' L' + (cx + 14) + ',' + (cy - 4), BODY_DARK, 1.5);
    } else if (kind === 'tinyShrimp') {
      s += path('M' + (cx - 12) + ',' + (cy + 6) + ' Q' + cx + ',' + (cy - 12) + ' ' + (cx + 14) + ',' + (cy + 4), '#fb923c', 4.5);
    } else if (kind === 'rowMiddle') {
      s += pondSkater(cx - 4, cy + 6, { scale: 0.26 }) + KL.svg.arrow(cx + 4, cy - 10, cx + 18, cy - 10, BLUE, 2.2);
    } else if (kind === 'flyAir') {
      s += pondSkater(cx, cy + 6, { scale: 0.26 }) + KL.svg.arrow(cx, cy - 2, cx, cy - 16, SURF, 2.2);
    } else if (kind === 'hiddenFlow') {
      s += KL.svg.arrow(cx - 16, cy + 8, cx + 16, cy + 8, SURF, 2.4) + KL.svg.arrow(cx - 16, cy - 4, cx + 16, cy - 4, SURF, 2.4);
    } else if (kind === 'shedSkin') {
      s += pondSkater(cx, cy + 4, { scale: 0.28, pale: true });
    } else if (kind === 'justAte') {
      s += fly(cx + 8, cy + 4, 0.75) + checkMark(cx - 10, cy + 2);
    } else if (kind === 'flyDived') {
      s += fly(cx, cy - 6, 0.7) + KL.svg.arrow(cx, cy + 2, cx, cy + 16, SURF, 2.2);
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
    if (c.game === 'pond') {
      s += drawPondEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawPondResult(c.answer);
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
    KL.ui.addStyle('b8-pond-skater-w', '.b8gv .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8gv .wk-seg{flex-wrap:wrap}.b8gv .wk-seg button{min-height:46px;min-width:48px}.b8gv .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8gv'), redraw = [];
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
    marks: marks, POND_CASES: POND_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, circle: circle,
      pondWater: pondWater, pondSkater: pondSkater, fly: fly,
      fish: fish, duckweed: duckweed, legHairs: legHairs,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-pond-skater/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
