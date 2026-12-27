/* Widget for b8-crab-molt: (1) whether a crab gains more, the same, or less size after a molt when one factor
 * changes relative to a baseline crab (full legs/claws, fair feed, standard brackish water — supposed model),
 * (2) reading biological and farm clues (intact empty shell with legs and eyestalks, wrinkled new carapace smoothing
 * out, one claw much smaller, clean new shell vs barnacle-covered old shell, stepwise width jump after weeks flat,
 * one crab per plastic box). Every guess comes before its result; only the first guess of a case counts. All trial
 * cases marked "giả sử" are made up; biology follows NOAA Fisheries, Van Engel, Maryland DNR, Rees 1963, Tran Ngoc
 * Hai (CTU), Aquaculture Vietnam 2024 and Dan Viet 2024.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|km²|km|ha|tấn|kg|g|lít|L|m|cm|ngày|tuần|tháng|năm|giờ|phút|con|vỏ|hộp|chân|càng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|km²|km|ha|tonnes?|t|kg|g|litres?|L|m|cm|days?|weeks?|months?|years?|hours?|minutes?|crabs?|shells?|boxes?|legs?|claws?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- pure SVG drawing helpers ---------- */
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b',
    WATER = '#e0f2fe', WATER2 = '#bae6fd', SURF = '#0284c7',
    SAND = '#fef3c7', MUD = '#d6b48a',
    HARD = '#b45309', HARD2 = '#d97706', SOFT = '#fdba74', SOFT_LINE = '#c2410c',
    EMPTY = '#e2e8f0', EMPTY_LINE = '#64748b',
    GREEN = '#15803d', BLUE = '#1d4ed8', RED = '#dc2626', AMBER = '#d97706';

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
  /** Water tank / farm box frame with surface line and sandy bottom. */
  function tankBox(x, y, w, h, opts) {
    var o = opts || {}, wy = o.waterY || (y + 28), by = o.bedY || (y + h - 22);
    var bg = o.sky || '#f8fafc', wFill = o.water || WATER, bed = o.bed || SAND;
    return rect(x, y, w, h, bg, o.stroke || LINE, 2, 10) +
      rect(x + 2, wy, w - 4, by - wy, wFill, null, 0, 0) +
      path('M' + r1(x + 2) + ',' + r1(wy) + ' H' + r1(x + w - 2), o.surf || SURF, 2) +
      rect(x + 2, by, w - 4, y + h - by - 2, bed, null, 0, 6) +
      path('M' + r1(x + 2) + ',' + r1(by) + ' H' + r1(x + w - 2), '#b45309', 1.4);
  }
  /** Top-down crab centred on (x, y) at scale s.
   *  opts: { soft, empty, crack, wrinkled, smallRightClaw, missingRightLegs, barnacles, cls }. */
  function crab(x, y, s, opts) {
    var k = s || 1, o = opts || {};
    var bodyFill = o.empty ? EMPTY : o.soft ? SOFT : HARD;
    var limbFill = o.empty ? EMPTY : o.soft ? '#fed7aa' : HARD2;
    var stroke = o.empty ? EMPTY_LINE : o.soft ? SOFT_LINE : LINE;
    var dash = o.empty ? ' stroke-dasharray="3 2"' : '';
    var cls = o.cls ? ' class="' + o.cls + '" data-s="' + r1(k) + '"' : '';
    var out = '';
    /* Walking legs: 3 on left, 3 on right (skip lower 2 on right if missingRightLegs) */
    var lLegY = [-4, 4, 11];
    lLegY.forEach(function (dy, idx) {
      var lx1 = x - 16 * k, ly1 = y + dy * k;
      var lx2 = x - (27 + idx * 1.5) * k, ly2 = y + (dy + (idx - 1) * 5) * k;
      var lx3 = x - (32 + idx) * k, ly3 = y + (dy + (idx - 1) * 8 + 4) * k;
      out += path('M' + r1(lx1) + ',' + r1(ly1) + ' L' + r1(lx2) + ',' + r1(ly2) + ' L' + r1(lx3) + ',' + r1(ly3),
        stroke, r1(2.2 * k), ' stroke-linecap="round" stroke-linejoin="round"' + dash);
    });
    lLegY.forEach(function (dy, idx) {
      if (o.missingRightLegs && idx >= 1) return;
      var rx1 = x + 16 * k, ry1 = y + dy * k;
      var rx2 = x + (27 + idx * 1.5) * k, ry2 = y + (dy + (idx - 1) * 5) * k;
      var rx3 = x + (32 + idx) * k, ry3 = y + (dy + (idx - 1) * 8 + 4) * k;
      out += path('M' + r1(rx1) + ',' + r1(ry1) + ' L' + r1(rx2) + ',' + r1(ry2) + ' L' + r1(rx3) + ',' + r1(ry3),
        stroke, r1(2.2 * k), ' stroke-linecap="round" stroke-linejoin="round"' + dash);
    });
    /* Left claw */
    out += path('M' + r1(x - 12 * k) + ',' + r1(y - 10 * k) + ' L' + r1(x - 21 * k) + ',' + r1(y - 18 * k),
      stroke, r1(2.6 * k), ' stroke-linecap="round"' + dash) +
      '<ellipse cx="' + r1(x - 22 * k) + '" cy="' + r1(y - 23 * k) + '" rx="' + r1(5.8 * k) + '" ry="' + r1(4.2 * k) +
      '" fill="' + limbFill + '" stroke="' + stroke + '" stroke-width="' + r1(1.5 * k) + '"' + dash + '/>';
    /* Right claw (smaller if smallRightClaw) */
    var rc = o.smallRightClaw ? 0.55 : 1;
    out += path('M' + r1(x + 12 * k) + ',' + r1(y - 10 * k) + ' L' + r1(x + (12 + 9 * rc) * k) + ',' + r1(y - (10 + 8 * rc) * k),
      stroke, r1(2.4 * k * (o.smallRightClaw ? 0.75 : 1)), ' stroke-linecap="round"' + dash) +
      '<ellipse cx="' + r1(x + (13 + 9 * rc) * k) + '" cy="' + r1(y - (14 + 9 * rc) * k) + '" rx="' + r1(5.8 * k * rc) + '" ry="' + r1(4.2 * k * rc) +
      '" fill="' + limbFill + '" stroke="' + stroke + '" stroke-width="' + r1(1.4 * k) + '"' + dash + '/>';
    /* Eyestalks */
    out += path('M' + r1(x - 6 * k) + ',' + r1(y - 13 * k) + ' L' + r1(x - 8 * k) + ',' + r1(y - 20 * k) +
      ' M' + r1(x + 6 * k) + ',' + r1(y - 13 * k) + ' L' + r1(x + 8 * k) + ',' + r1(y - 20 * k),
      stroke, r1(1.6 * k), dash) +
      dot(x - 8 * k, y - 20.5 * k, 2 * k, o.empty ? EMPTY : INK, o.empty ? EMPTY_LINE : null) +
      dot(x + 8 * k, y - 20.5 * k, 2 * k, o.empty ? EMPTY : INK, o.empty ? EMPTY_LINE : null);
    /* Carapace (hexagonal oval) */
    out += '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(19 * k) + '" ry="' + r1(14 * k) +
      '" fill="' + bodyFill + '" stroke="' + stroke + '" stroke-width="' + r1(2 * k) + '"' + dash + cls + '/>';
    /* Optional details: pre-molt crack seam, wrinkles, barnacles */
    if (o.crack) {
      out += path('M' + r1(x - 14 * k) + ',' + r1(y + 8 * k) + ' Q' + r1(x) + ',' + r1(y + 13 * k) + ' ' + r1(x + 14 * k) + ',' + r1(y + 8 * k),
        RED, r1(2.2 * k), ' stroke-dasharray="4 2" stroke-linecap="round"');
    }
    if (o.wrinkled) {
      out += path('M' + r1(x - 11 * k) + ',' + r1(y - 4 * k) + ' Q' + r1(x - 4 * k) + ',' + r1(y - 8 * k) + ' ' + r1(x + 2 * k) + ',' + r1(y - 3 * k) +
        ' M' + r1(x - 10 * k) + ',' + r1(y + 4 * k) + ' Q' + r1(x) + ',' + r1(y) + ' ' + r1(x + 10 * k) + ',' + r1(y + 5 * k),
        SOFT_LINE, r1(1.4 * k), ' stroke-linecap="round"');
    }
    if (o.barnacles) {
      out += dot(x - 7 * k, y - 3 * k, 3.2 * k, '#e2e8f0', LINE) +
        dot(x + 4 * k, y - 5 * k, 2.8 * k, '#cbd5e1', LINE) +
        dot(x + 7 * k, y + 4 * k, 3.4 * k, '#e2e8f0', LINE) +
        dot(x - 3 * k, y + 5 * k, 2.5 * k, '#cbd5e1', LINE);
    }
    return out;
  }
  /** Side-view aquarium shrimp centred on (x, y) at scale s. opts: { empty, soft }. */
  function shrimp(x, y, s, opts) {
    var k = s || 1, o = opts || {};
    var fill = o.empty ? EMPTY : o.soft ? '#fed7aa' : '#ef4444';
    var stroke = o.empty ? EMPTY_LINE : o.soft ? SOFT_LINE : '#991b1b';
    var dash = o.empty ? ' stroke-dasharray="3 2"' : '';
    return '<path d="M' + r1(x - 18 * k) + ',' + r1(y + 3 * k) +
      ' Q' + r1(x - 6 * k) + ',' + r1(y - 11 * k) + ' ' + r1(x + 14 * k) + ',' + r1(y - 2 * k) +
      ' Q' + r1(x + 4 * k) + ',' + r1(y + 6 * k) + ' ' + r1(x - 18 * k) + ',' + r1(y + 3 * k) + ' Z"' +
      ' fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + r1(1.6 * k) + '"' + dash + '/>' +
      /* Tail fan */
      '<polygon points="' + r1(x - 18 * k) + ',' + r1(y + 3 * k) + ' ' + r1(x - 25 * k) + ',' + r1(y - 2 * k) + ' ' + r1(x - 24 * k) + ',' + r1(y + 8 * k) +
      '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + r1(1.3 * k) + '"' + dash + '/>' +
      /* Antennae & tiny legs */
      path('M' + r1(x + 14 * k) + ',' + r1(y - 3 * k) + ' Q' + r1(x + 24 * k) + ',' + r1(y - 10 * k) + ' ' + r1(x + 28 * k) + ',' + r1(y - 6 * k) +
        ' M' + r1(x + 14 * k) + ',' + r1(y - 1 * k) + ' Q' + r1(x + 22 * k) + ',' + r1(y + 3 * k) + ' ' + r1(x + 26 * k) + ',' + r1(y + 6 * k) +
        ' M' + r1(x - 4 * k) + ',' + r1(y + 4 * k) + ' L' + r1(x - 2 * k) + ',' + r1(y + 11 * k) +
        ' M' + r1(x + 3 * k) + ',' + r1(y + 4 * k) + ' L' + r1(x + 5 * k) + ',' + r1(y + 11 * k) +
        ' M' + r1(x + 9 * k) + ',' + r1(y + 2 * k) + ' L' + r1(x + 11 * k) + ',' + r1(y + 9 * k),
        stroke, r1(1.4 * k), ' stroke-linecap="round"' + dash) +
      dot(x + 11 * k, y - 3 * k, 1.8 * k, o.empty ? EMPTY : INK, o.empty ? EMPTY_LINE : null);
  }
  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Does this molt add more or less size? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var GROW_OPTS = [q('Nhiều hơn', 'More'), q('Vẫn thế', 'Stays the same'), q('Ít hơn', 'Less')];
  function gCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'grow', kind: kind, tag: tag, keys: [0, 1, 2], opts: GROW_OPTS, answer: answer, ask: ask, why: why };
  }
  var GROW = [
    gCase('g1', 'wellfed', q('ăn đủ suốt nhiều tuần', 'well fed for weeks'), 0,
      q('Hộp thử (giả sử) giống cua chuẩn nhưng cua được ăn đủ hơn suốt nhiều tuần trước khi lột. Lần lột này nó to thêm thế nào?',
        'A test crab (suppose) matches the baseline except it gets fuller meals for weeks before molting. How much size does this molt add?'),
      q('Ăn đủ chất nhiều tuần giúp cua tích trữ nhiều năng lượng hơn nên sau lần lột nó to thêm nhiều hơn.',
        'Eating well for weeks builds up extra energy reserves, so the crab adds more size on this molt.')),
    gCase('g2', 'lost2', q('mất hai chân trước lột', 'lost two legs earlier'), 2,
      q('Hộp thử (giả sử) nuôi con cua bị mất hai chân trước khi lột, thức ăn và nước giữ nguyên. Lần lột này nó to thêm thế nào?',
        'A test crab (suppose) lost two legs before molting while feed and water stay normal. How much size does this molt add?'),
      q('Con cua phải chia bớt chất để mọc lại hai chân bị mất nên thân nó to thêm ít hơn cua đủ chân.',
        'The crab spends resources regrowing the two lost legs, so its body gains less size than a whole crab.')),
    gCase('g3', 'starved', q('ăn thiếu nhiều tuần', 'underfed for weeks'), 2,
      q('Hộp thử (giả sử) nuôi con cua ăn thiếu suốt nhiều tuần trước khi lột, các điều khác giữ nguyên. Lần lột này nó to thêm thế nào?',
        'A test crab (suppose) is underfed for weeks before molting while all else stays equal. How much size does this molt add?'),
      q('Thiếu thức ăn nhiều tuần khiến cua tích trữ kém, nên qua lần lột này nó to thêm ít hơn mức chuẩn.',
        'Weeks of scarce food leave poor reserves, so the crab gains less size than the baseline crab.')),
    gCase('g4', 'boxcolor', q('đổi hộp xanh sang trắng', 'blue box to white box'), 1,
      q('Hộp thử (giả sử) đổi từ hộp nhựa xanh sang hộp nhựa trắng cùng cỡ, thức ăn và nước giữ nguyên. Lần lột này nó to thêm thế nào?',
        'A test crab (suppose) is moved from a blue plastic box to a white box of the same size with equal food and water. How does its size gain change?'),
      q('Đổi màu hộp cùng cỡ không làm đổi dinh dưỡng hay nguồn nước của cua nên mức to thêm vẫn thế.',
        'Swapping box colour at the same size changes neither feed nor water, so the size gain stays the same.')),
    gCase('g5', 'tagnum', q('đổi số dán trên hộp', 'changed box number tag'), 1,
      q('Người nuôi (giả sử) đổi miếng số dán ngoài nắp hộp mà không chạm tới nước hay thức ăn. Lần lột này cua to thêm thế nào?',
        'The farmer (suppose) replaces the number sticker on the lid without touching water or feed. How does the crab’s size gain change?'),
      q('Số dán ngoài nắp chỉ để người nuôi ghi nhớ, không ảnh hưởng tới quá trình lột nên mức to thêm vẫn thế.',
        'The sticker outside only helps the farmer track boxes and does not affect molting, so the gain stays the same.')),
    gCase('g6', 'fresher', q('nước lợ nhạt hơn chút', 'slightly fresher water'), 0,
      q('Hộp thử (giả sử) có nước lợ nhạt hơn một chút, vẫn trong mức cua chịu được, nên nó hút nước nhiều hơn. Lần lột này nó to thêm thế nào?',
        'A test box (suppose) has slightly fresher brackish water within the crab’s safe range, so it draws in more water. How does its size gain change?'),
      q('Nước hơi nhạt hơn mức chuẩn làm lượng nước cua hút vào lúc lột tăng lên, nên thân nó to thêm nhiều hơn.',
        'Slightly fresher water increases water uptake during molting, so the crab expands more than the baseline.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('c1', [
      ['sick', q('cua bị bệnh chết', 'crab died sick')],
      ['snail', q('vỏ ốc trôi vào', 'snail shell drifted')],
      ['exuvia', q('vỏ cũ vừa lột', 'just-shed shell')]
    ], 2,
      q('Dưới đáy bể có một bộ vỏ rỗng còn nguyên đủ chân, càng và cuống mắt. Dấu này nói gì?',
        'On the tank bottom lies an empty shell with intact legs, claws and eyestalks. What does this clue show?'),
      q('Khi lột xác, cua rút cả chân, càng và cuống mắt ra ngoài nên để lại bộ vỏ rỗng nguyên hình (Ý C).',
        'During molting, a crab pulls legs, claws and eyestalks cleanly free, leaving an intact empty shell (Choice C).')),
    cCase('c2', [
      ['stretch', q('vỏ mới đang giãn', 'new shell stretching')],
      ['dry', q('mai bị khô teo', 'shell drying out')],
      ['swell', q('cua bị sưng bệnh', 'crab swollen sick')]
    ], 0,
      q('Mai mới của cua lúc mới lộ ra có nhiều nếp nhăn, rồi một lúc sau phẳng dần. Dấu này nói gì?',
        'A crab’s new carapace looks wrinkled at first, then flattens out smoothly a little later. What does this show?'),
      q('Lớp vỏ mới vốn xếp nhăn gọn dưới vỏ cũ; sau khi thoát ra, nó giãn phẳng để tạo cỡ lớn hơn (Ý A).',
        'The new shell starts folded tightly under the old one, then flattens out into a wider size after exit (Choice A).')),
    cCase('c3', [
      ['regrow', q('càng đang mọc lại', 'claw regrowing')],
      ['oneclaw', q('loài cua một càng', 'one-claw species')],
      ['bigclaw', q('càng kia bị sưng', 'other claw swollen')]
    ], 0,
      q('Một con cua có hai càng rõ ràng nhưng một cái nhỏ hơn hẳn cái bên kia. Dấu này nói gì?',
        'A crab has both claws present, yet one claw is clearly much smaller than the other. What does this show?'),
      q('Chân càng bị gãy có thể mọc lại qua vài lần lột, và ở lần mọc đầu chiếc càng mới thường nhỏ hơn (Ý A).',
        'A lost claw regrows over several molts, starting noticeably smaller on its first appearance (Choice A).')),
    cCase('c4', [
      ['swim', q('con hà tự bơi đi', 'barnacles swam off')],
      ['clean', q('lột bỏ vật bám', 'shed shell pests')],
      ['swap', q('đổi sang con khác', 'swapped to another')]
    ], 1,
      q('Bộ vỏ cũ bám đầy con hà nhỏ, còn lớp vỏ mới của con cua lại sạch trơn. Dấu này nói gì?',
        'The old shell is covered with barnacles, while the crab’s new shell is completely clean. What does this show?'),
      q('Cởi bỏ cả bộ vỏ cũ giúp cua trút sạch luôn những con hà từng bám chặt trên lớp vỏ trước (Ý B).',
        'Shedding the entire old shell lets the crab drop all the barnacles stuck to its previous surface (Choice B).')),
    cCase('c5', [
      ['ruler', q('thước đo bị lệch', 'ruler slipped off')],
      ['steps', q('lớn theo từng bậc', 'grows in steps')],
      ['stop', q('cua ngừng lớn hẳn', 'stopped growing')]
    ], 1,
      q('Đo bề ngang mai một con cua mỗi ngày thấy đứng yên nhiều tuần liền rồi bỗng tăng vọt. Dấu này nói gì?',
        'Daily measurements of a crab’s carapace width stay flat for weeks, then jump up suddenly. What does this show?'),
      q('Khi vỏ đã cứng thì cỡ ngoài đứng yên; cua chỉ to lên mỗi đợt lột nên lớn theo từng bậc (Ý B).',
        'Once hardened, outer width stays fixed and jumps only at molts, so crabs grow in steps (Choice B).')),
    cCase('c6', [
      ['small', q('hộp chỉ vừa một', 'box fits only one')],
      ['count', q('dễ đếm số cua', 'easier to count')],
      ['safe', q('tránh cua ăn nhau', 'stop cannibalism')]
    ], 2,
      q('Trong trại cua lột, người nuôi đặt mỗi hộp nhựa đúng một con cua riêng biệt. Dấu này nói gì?',
        'At a soft-shell crab farm, workers place exactly one crab in each separate plastic box. What does this show?'),
      q('Cua mới lột rất mềm và yếu, dễ bị chính cua khác tấn công ăn thịt nên phải tách riêng từng hộp (Ý C).',
        'Freshly molted crabs are soft and weak, easy prey for other crabs, so each needs its own box (Choice C).'))
  ];

  var GAMES = [
    {
      id: 'grow', task: 'b8cm-t1',
      name: q('Lần lột này to thêm nhiều hay ít?', 'Does this molt add more or less size?'),
      rule: q('Mỗi câu đổi đúng một thứ so với con cua chuẩn (đủ chân càng, ăn tạm đủ, mô hình giả sử). Con đoán lần lột này to thêm nhiều hơn, vẫn thế hay ít hơn.',
        'Each case changes one thing from a baseline crab (whole limbs, fair food, made-up model). Guess whether this molt adds more, the same or less size.'),
      cases: GROW
    },
    {
      id: 'clue', task: 'b8cm-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu quan sát được rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each observation carefully, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawGrowChange(kind) {
    /* Left panel x=18..182, y=18..162 */
    var s = '';
    if (kind === 'wellfed') {
      s += tankBox(18, 18, 164, 144) +
        crab(100, 108, 1.05) +
        dot(56, 148, 4.5, AMBER, LINE) + dot(72, 150, 4.5, AMBER, LINE) +
        dot(88, 148, 4.5, AMBER, LINE) + dot(112, 150, 4.5, AMBER, LINE) +
        dot(128, 148, 4.5, AMBER, LINE) + dot(144, 150, 4.5, AMBER, LINE);
    } else if (kind === 'lost2') {
      s += tankBox(18, 18, 164, 144) +
        crab(96, 108, 1.05, { missingRightLegs: true }) +
        crossMark(138, 122, 6);
    } else if (kind === 'starved') {
      s += tankBox(18, 18, 164, 144) +
        crab(100, 108, 1.05) +
        rect(72, 142, 56, 12, '#f8fafc', SLATE, 1.5, 4) +
        dot(100, 148, 2.5, AMBER);
    } else if (kind === 'boxcolor') {
      s += rect(18, 18, 164, 144, '#f8fafc', LINE, 2, 10) +
        rect(30, 56, 54, 72, '#93c5fd', BLUE, 2, 6) +
        KL.svg.arrow(88, 92, 112, 92, SURF, 4) +
        rect(116, 56, 54, 72, '#ffffff', SLATE, 2, 6) +
        crab(143, 98, 0.58);
    } else if (kind === 'tagnum') {
      s += tankBox(18, 18, 164, 144) +
        crab(100, 116, 0.95) +
        rect(34, 24, 34, 20, '#fef08a', LINE, 1.5, 3) +
        path('M42,34 H60', LINE, 2.2) +
        KL.svg.arrow(74, 34, 102, 34, SURF, 3.5) +
        rect(108, 24, 34, 20, '#fde68a', AMBER, 1.5, 3) +
        path('M116,31 H134 M116,38 H128', LINE, 2.2);
    } else if (kind === 'fresher') {
      s += tankBox(18, 18, 164, 144, { water: '#ecfeff', surf: '#06b6d4' }) +
        crab(100, 114, 1.0) +
        dot(66, 62, 4, '#38bdf8', SURF) + dot(100, 56, 4.5, '#38bdf8', SURF) + dot(134, 62, 4, '#38bdf8', SURF) +
        KL.svg.arrow(100, 66, 100, 86, SURF, 3.5);
    }
    return s;
  }

  function drawGrowResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var s = '<g class="found">' + tankBox(224, 18, 158, 144);
    /* Reference baseline circle dashed behind crab */
    s += '<ellipse cx="303" cy="112" rx="22" ry="16" fill="none" stroke="' + SLATE + '" stroke-width="1.8" stroke-dasharray="4 3"/>';
    if (ans === 0) {
      s += crab(303, 112, 1.32, { soft: true }) +
        KL.svg.arrow(246, 52, 246, 26, GREEN, 4.5);
    } else if (ans === 1) {
      s += crab(303, 112, 1.05, { soft: true }) +
        path('M236,34 H256 M236,44 H256', BLUE, 3.8, ' stroke-linecap="round"');
    } else {
      s += crab(303, 112, 0.82, { soft: true }) +
        KL.svg.arrow(246, 26, 246, 52, RED, 4.5);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'sick') {
      s += crab(cx, cy + 2, 0.48) + crossMark(cx + 12, cy - 10, 5);
    } else if (kind === 'snail') {
      s += '<ellipse cx="' + cx + '" cy="' + (cy + 2) + '" rx="11" ry="8" fill="#d6b48a" stroke="#78350f" stroke-width="1.5"/>' +
        '<ellipse cx="' + (cx - 4) + '" cy="' + cy + '" rx="5" ry="4" fill="#ead2b0" stroke="#78350f" stroke-width="1.2"/>';
    } else if (kind === 'exuvia') {
      s += crab(cx, cy + 4, 0.52, { empty: true });
    } else if (kind === 'stretch') {
      s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="9" ry="6.5" fill="' + SOFT + '" stroke="' + SOFT_LINE + '" stroke-width="1.4"/>' +
        path('M' + (cx - 11) + ',' + cy + ' H' + (cx - 19) + ' M' + (cx - 16) + ',' + (cy - 3) + ' L' + (cx - 19) + ',' + cy + ' L' + (cx - 16) + ',' + (cy + 3) +
          ' M' + (cx + 11) + ',' + cy + ' H' + (cx + 19) + ' M' + (cx + 16) + ',' + (cy - 3) + ' L' + (cx + 19) + ',' + cy + ' L' + (cx + 16) + ',' + (cy + 3),
          GREEN, 2, ' stroke-linecap="round" stroke-linejoin="round"');
    } else if (kind === 'dry') {
      s += '<ellipse cx="' + cx + '" cy="' + (cy + 4) + '" rx="9" ry="6" fill="#d6d3d1" stroke="' + LINE + '" stroke-width="1.3"/>' +
        dot(cx + 10, cy - 10, 4.5, '#f59e0b', AMBER);
    } else if (kind === 'swell') {
      s += '<ellipse cx="' + cx + '" cy="' + (cy + 2) + '" rx="12" ry="9" fill="#fca5a5" stroke="' + RED + '" stroke-width="1.5"/>' +
        dot(cx - 4, cy, 2, RED) + dot(cx + 4, cy + 3, 2, RED);
    } else if (kind === 'regrow') {
      s += crab(cx, cy + 4, 0.52, { smallRightClaw: true });
    } else if (kind === 'oneclaw') {
      s += '<ellipse cx="' + cx + '" cy="' + (cy + 4) + '" rx="10" ry="7" fill="' + HARD + '" stroke="' + LINE + '" stroke-width="1.4"/>' +
        '<ellipse cx="' + (cx - 12) + '" cy="' + (cy - 7) + '" rx="5" ry="3.5" fill="' + HARD2 + '" stroke="' + LINE + '" stroke-width="1.3"/>';
    } else if (kind === 'bigclaw') {
      s += '<ellipse cx="' + cx + '" cy="' + (cy + 4) + '" rx="9" ry="6" fill="' + HARD + '" stroke="' + LINE + '" stroke-width="1.4"/>' +
        '<ellipse cx="' + (cx - 10) + '" cy="' + (cy - 8) + '" rx="8" ry="5.5" fill="#fca5a5" stroke="' + RED + '" stroke-width="1.4"/>';
    } else if (kind === 'swim') {
      s += dot(cx - 8, cy, 3.5, '#cbd5e1', LINE) + KL.svg.arrow(cx - 2, cy, cx + 16, cy, SURF, 2.6);
    } else if (kind === 'clean') {
      s += '<ellipse cx="' + (cx - 9) + '" cy="' + cy + '" rx="8" ry="6" fill="' + EMPTY + '" stroke="' + EMPTY_LINE + '" stroke-width="1.3"/>' +
        dot(cx - 10, cy - 1, 2, '#64748b') + dot(cx - 6, cy + 2, 2, '#64748b') +
        '<ellipse cx="' + (cx + 10) + '" cy="' + cy + '" rx="9" ry="6.5" fill="' + SOFT + '" stroke="' + SOFT_LINE + '" stroke-width="1.4"/>';
    } else if (kind === 'swap') {
      s += '<ellipse cx="' + (cx - 9) + '" cy="' + (cy + 2) + '" rx="7" ry="5" fill="' + HARD + '" stroke="' + LINE + '" stroke-width="1.2"/>' +
        '<ellipse cx="' + (cx + 10) + '" cy="' + (cy + 2) + '" rx="7" ry="5" fill="' + BLUE + '" stroke="' + LINE + '" stroke-width="1.2"/>';
    } else if (kind === 'ruler') {
      s += rect(cx - 16, cy - 4, 32, 8, '#fde68a', LINE, 1.3, 2) +
        path('M' + (cx - 10) + ',' + (cy - 4) + ' V' + (cy + 1) + ' M' + cx + ',' + (cy - 4) + ' V' + (cy + 1) + ' M' + (cx + 10) + ',' + (cy - 4) + ' V' + (cy + 1), LINE, 1.2);
    } else if (kind === 'steps') {
      s += path('M' + (cx - 16) + ',' + (cy + 12) + ' H' + (cx - 4) + ' V' + cy + ' H' + (cx + 6) + ' V' + (cy - 10) + ' H' + (cx + 16), GREEN, 2.8, ' stroke-linecap="round" stroke-linejoin="round"');
    } else if (kind === 'stop') {
      s += path('M' + (cx - 16) + ',' + (cy + 4) + ' H' + (cx + 16), SLATE, 2.8, ' stroke-linecap="round"');
    } else if (kind === 'small') {
      s += rect(cx - 13, cy - 11, 26, 22, '#e0f2fe', LINE, 1.4, 3) +
        '<ellipse cx="' + cx + '" cy="' + cy + '" rx="8" ry="6" fill="' + HARD + '" stroke="' + LINE + '" stroke-width="1.2"/>';
    } else if (kind === 'count') {
      s += rect(cx - 17, cy - 10, 14, 20, '#e0f2fe', LINE, 1.3, 2) +
        rect(cx + 3, cy - 10, 14, 20, '#e0f2fe', LINE, 1.3, 2) +
        dot(cx - 10, cy, 3, BLUE) + dot(cx + 10, cy, 3, BLUE);
    } else if (kind === 'safe') {
      s += rect(cx - 18, cy - 12, 16, 24, '#e0f2fe', GREEN, 1.5, 3) +
        rect(cx + 2, cy - 12, 16, 24, '#e0f2fe', GREEN, 1.5, 3) +
        '<ellipse cx="' + (cx - 10) + '" cy="' + cy + '" rx="5" ry="4" fill="' + SOFT + '" stroke="' + SOFT_LINE + '" stroke-width="1.2"/>' +
        '<ellipse cx="' + (cx + 10) + '" cy="' + cy + '" rx="5" ry="4" fill="' + HARD + '" stroke="' + LINE + '" stroke-width="1.2"/>';
    }
    return s;
  }

  function clueRow(yc, row, name, isAns, done) {
    return KL.svg.t(24, yc + 8, name, name, { size: 22, weight: 800, fill: INK }) +
      clueIcon(row[0], 72, yc) +
      KL.svg.t(230, yc - 5, row[1].vi, row[1].en, { size: 22, weight: 700, fill: done && isAns ? GREEN : INK });
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'grow') {
      s += drawGrowChange(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawGrowResult(c.answer);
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
    KL.ui.addStyle('b8-crab-molt-w', '.b8cm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8cm .wk-seg{flex-wrap:wrap}.b8cm .wk-seg button{min-height:46px;min-width:48px}.b8cm .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8cm'), redraw = [];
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
    marks: marks, GROW: GROW, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, tankBox: tankBox, crab: crab,
      shrimp: shrimp, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-crab-molt/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
