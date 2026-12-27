/* Widget for b8-hermit-crab: (1) whether more, the same, or fewer hermit crabs have well-fitted shells when one
 * factor changes relative to a baseline sandy beach (supposed model), (2) reading biological and beach clues
 * (claws and jointed legs in a shell, crabs waiting around an empty shell, body unable to retract, crabs lined up
 * from largest to smallest, 714 crabs in natural shells in Costa Rica despite 66 man-made items, tiny tracks with
 * a dragged groove). Every guess comes before its result; only the first guess of a case counts. All trial beaches
 * marked "giả sử" are made up; biology follows Lewis & Rotjan 2009, Rotjan et al. 2010, Ball et al. 2025, Cotton
 * et al. 2025, VnExpress 2024, VietNamNet 2020 and Dan Viet 2022.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|km²|km|ha|tấn|kg|lít|L|m|cm|ngày|tuần|tháng|năm|giờ|phút|con|vỏ|trạm|món|ô)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|km²|km|ha|tonnes?|t|kg|litres?|L|m|cm|days?|weeks?|months?|years?|hours?|minutes?|crabs?|shells?|sites?|items?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', SEA = '#7dd3fc', SURF = '#0284c7',
    SAND = '#fef3c7', SAND2 = '#fde68a', DARKSAND = '#b45309',
    SHELL = '#d6b48a', SHELL2 = '#ead2b0', SHELL_LINE = '#78350f',
    CRAB = '#ea580c', CRAB2 = '#fb923c', SOFT = '#fed7aa',
    GREEN = '#15803d', BLUE = '#1d4ed8', RED = '#dc2626', AMBER = '#d97706', WOOD = '#92400e';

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
  /** Beach frame with sky, ocean strip and warm sand floor. */
  function beachBox(x, y, w, h, seaY, sandY, frameStroke) {
    var sy = seaY || (y + 34), by = sandY || (y + 62);
    return rect(x, y, w, h, SKY, frameStroke || LINE, 2, 10) +
      rect(x + 2, sy, w - 4, by - sy, SEA, null, 0, 0) +
      path('M' + (x + 2) + ',' + sy + ' H' + (x + w - 2), SURF, 2) +
      rect(x + 2, by, w - 4, y + h - by - 2, SAND, null, 0, 6) +
      path('M' + (x + 2) + ',' + by + ' H' + (x + w - 2), DARKSAND, 1.5);
  }
  /** Spiral snail shell centred on (x, y), scale s. opts: { fill, holed, broken, cls }. */
  function spiralShell(x, y, s, opts) {
    var k = s || 1, o = opts || {}, fl = o.fill || SHELL, fl2 = o.fill2 || SHELL2;
    var cls = o.cls ? ' class="' + o.cls + '" data-s="' + r1(k) + '"' : '';
    var out = '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(14 * k) + '" ry="' + r1(10 * k) +
      '" fill="' + fl + '" stroke="' + SHELL_LINE + '" stroke-width="' + r1(1.5 * k) + '"' + cls + '/>' +
      '<ellipse cx="' + r1(x - 6 * k) + '" cy="' + r1(y - 2 * k) + '" rx="' + r1(7.5 * k) + '" ry="' + r1(6 * k) +
      '" fill="' + fl2 + '" stroke="' + SHELL_LINE + '" stroke-width="' + r1(1.2 * k) + '"/>' +
      '<polygon points="' + r1(x - 10 * k) + ',' + r1(y - 7 * k) + ' ' + r1(x - 19 * k) + ',' + r1(y - 1 * k) + ' ' + r1(x - 11 * k) + ',' + r1(y + 5 * k) +
      '" fill="' + fl + '" stroke="' + SHELL_LINE + '" stroke-width="' + r1(1.3 * k) + '" stroke-linejoin="round"/>' +
      path('M' + r1(x + 2 * k) + ',' + r1(y - 8 * k) + ' Q' + r1(x - 2 * k) + ',' + r1(y) + ' ' + r1(x + 2 * k) + ',' + r1(y + 8 * k) +
        ' M' + r1(x - 5 * k) + ',' + r1(y - 6.5 * k) + ' Q' + r1(x - 8 * k) + ',' + r1(y) + ' ' + r1(x - 5 * k) + ',' + r1(y + 6 * k),
        SHELL_LINE, r1(1.2 * k));
    if (o.holed) {
      out += '<ellipse cx="' + r1(x + 2 * k) + '" cy="' + r1(y - 1 * k) + '" rx="' + r1(4.2 * k) + '" ry="' + r1(3.6 * k) +
        '" fill="#1e293b" stroke="' + RED + '" stroke-width="' + r1(1.4 * k) + '"/>';
    }
    if (o.broken) {
      out += path('M' + r1(x - 4 * k) + ',' + r1(y - 8 * k) + ' L' + r1(x + 1 * k) + ',' + r1(y - 1 * k) +
        ' L' + r1(x - 3 * k) + ',' + r1(y + 3 * k) + ' L' + r1(x + 4 * k) + ',' + r1(y + 9 * k),
        RED, r1(1.8 * k), ' stroke-linecap="round" stroke-linejoin="round"');
    }
    return out;
  }
  /** Hermit crab facing right at (x, y), scale s. opts: { tight, holed, shellFill, cls }. */
  function hermitCrab(x, y, s, opts) {
    var k = s || 1, o = opts || {};
    var sk = o.tight ? k * 0.72 : k;
    var sx = o.tight ? x - 6 * k : x - 2 * k;
    var out = spiralShell(sx, y - 2 * k, sk, { fill: o.shellFill, holed: o.holed, cls: o.cls });
    var bx = o.tight ? x + 8 * k : x + 10 * k;
    if (o.tight) {
      out += '<ellipse cx="' + r1(x + 4 * k) + '" cy="' + r1(y + 1 * k) + '" rx="' + r1(7 * k) + '" ry="' + r1(5 * k) +
        '" fill="' + SOFT + '" stroke="' + CRAB + '" stroke-width="' + r1(1.3 * k) + '"/>';
    }
    /* Front armoured head, claws, jointed legs and eyestalks */
    out += '<ellipse cx="' + r1(bx) + '" cy="' + r1(y + 2 * k) + '" rx="' + r1(6.5 * k) + '" ry="' + r1(5.2 * k) +
      '" fill="' + CRAB + '" stroke="' + LINE + '" stroke-width="' + r1(1.2 * k) + '"/>' +
      /* Claws */
      '<ellipse cx="' + r1(bx + 10 * k) + '" cy="' + r1(y + 2 * k) + '" rx="' + r1(5.2 * k) + '" ry="' + r1(3.6 * k) +
      '" fill="' + CRAB2 + '" stroke="' + LINE + '" stroke-width="' + r1(1.2 * k) + '"/>' +
      path('M' + r1(bx + 13 * k) + ',' + r1(y + 2 * k) + ' L' + r1(bx + 16 * k) + ',' + r1(y + 0.5 * k) +
        ' M' + r1(bx + 13 * k) + ',' + r1(y + 3 * k) + ' L' + r1(bx + 16 * k) + ',' + r1(y + 4.5 * k),
        LINE, r1(1.3 * k), ' stroke-linecap="round"') +
      /* Jointed legs */
      path('M' + r1(bx + 2 * k) + ',' + r1(y + 6 * k) + ' L' + r1(bx + 6 * k) + ',' + r1(y + 12 * k) + ' L' + r1(bx + 11 * k) + ',' + r1(y + 13 * k) +
        ' M' + r1(bx - 1 * k) + ',' + r1(y + 6 * k) + ' L' + r1(bx + 1 * k) + ',' + r1(y + 13 * k) + ' L' + r1(bx + 5 * k) + ',' + r1(y + 14 * k) +
        ' M' + r1(bx + 5 * k) + ',' + r1(y + 6 * k) + ' L' + r1(bx + 10 * k) + ',' + r1(y + 11 * k) + ' L' + r1(bx + 15 * k) + ',' + r1(y + 12 * k),
        CRAB, r1(2 * k), ' stroke-linecap="round" stroke-linejoin="round"') +
      /* Eye stalks */
      path('M' + r1(bx + 3 * k) + ',' + r1(y - 2 * k) + ' L' + r1(bx + 6 * k) + ',' + r1(y - 7 * k) +
        ' M' + r1(bx + 5 * k) + ',' + r1(y - 1 * k) + ' L' + r1(bx + 9 * k) + ',' + r1(y - 6 * k),
        CRAB, r1(1.3 * k)) +
      dot(bx + 6 * k, y - 7.5 * k, 1.5 * k, INK) + dot(bx + 9 * k, y - 6.5 * k, 1.5 * k, INK);
    return out;
  }
  /** Flat, open single clam valve at (x, y) scale s. */
  function clamValve(x, y, s) {
    var k = s || 1;
    return '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(11 * k) + '" ry="' + r1(5 * k) +
      '" fill="#e2e8f0" stroke="' + SLATE + '" stroke-width="' + r1(1.3 * k) + '"/>' +
      path('M' + r1(x - 7 * k) + ',' + r1(y) + ' Q' + r1(x) + ',' + r1(y + 3 * k) + ' ' + r1(x + 7 * k) + ',' + r1(y),
        SLATE, r1(1 * k));
  }
  /** Ridged plastic bottle cap at (x, y) scale s. */
  function plasticCap(x, y, s, color) {
    var k = s || 1, c = color || '#ef4444';
    return rect(x - 9 * k, y - 6 * k, 18 * k, 12 * k, c, LINE, r1(1.3 * k), 3) +
      path('M' + r1(x - 5 * k) + ',' + r1(y - 6 * k) + ' V' + r1(y + 6 * k) +
        ' M' + r1(x) + ',' + r1(y - 6 * k) + ' V' + r1(y + 6 * k) +
        ' M' + r1(x + 5 * k) + ',' + r1(y - 6 * k) + ' V' + r1(y + 6 * k),
        '#ffffff', r1(1.1 * k));
  }
  /** Ocean waves at (x, y) width w. */
  function waveLines(x, y, w) {
    var seg = r1(w / 4);
    return path('M' + x + ',' + y +
      ' Q' + r1(x + seg * 0.5) + ',' + (y - 6) + ' ' + r1(x + seg) + ',' + y +
      ' Q' + r1(x + seg * 1.5) + ',' + (y + 6) + ' ' + r1(x + seg * 2) + ',' + y +
      ' Q' + r1(x + seg * 2.5) + ',' + (y - 6) + ' ' + r1(x + seg * 3) + ',' + y +
      ' Q' + r1(x + seg * 3.5) + ',' + (y + 6) + ' ' + r1(x + w) + ',' + y,
      SURF, 2.8, ' stroke-linecap="round"');
  }
  /** Wooden beach signpost at (cx, baseY). */
  function signpost(cx, baseY) {
    return rect(cx - 2.5, baseY - 34, 5, 34, WOOD, LINE, 1.3, 1) +
      rect(cx - 18, baseY - 46, 36, 18, '#f8fafc', LINE, 1.5, 3) +
      path('M' + (cx - 11) + ',' + (baseY - 39) + ' H' + (cx + 11) +
        ' M' + (cx - 8) + ',' + (baseY - 34) + ' H' + (cx + 8), SLATE, 1.8, ' stroke-linecap="round"');
  }
  /** Tangled fishing net scrap centred on (cx, cy). */
  function netScrap(cx, cy) {
    return path('M' + (cx - 14) + ',' + (cy - 6) + ' L' + (cx + 12) + ',' + (cy + 8) +
      ' M' + (cx - 12) + ',' + (cy + 8) + ' L' + (cx + 14) + ',' + (cy - 6) +
      ' M' + (cx - 6) + ',' + (cy - 10) + ' L' + (cx + 4) + ',' + (cy + 10) +
      ' M' + (cx + 6) + ',' + (cy - 10) + ' L' + (cx - 4) + ',' + (cy + 10),
      '#0f766e', 1.8, ' stroke-linecap="round"');
  }
  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: More or fewer crabs in well-fitted shells? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var FIT_OPTS = [q('Nhiều hơn', 'More'), q('Vẫn thế', 'Stays the same'), q('Ít hơn', 'Fewer')];
  function bCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'beach', kind: kind, tag: tag, keys: [0, 1, 2], opts: FIT_OPTS, answer: answer, ask: ask, why: why };
  }
  var BEACH = [
    bCase('b1', 'add50', q('thả thêm 50 vỏ ốc nguyên', 'add 50 intact snail shells'), 0,
      q('Bãi thử (giả sử) giống bãi chuẩn nhưng thả thêm 50 vỏ ốc xoắn nguyên nhiều cỡ. Số con có vỏ vừa đổi thế nào?',
        'A test beach (suppose) matches the baseline except 50 intact spiral shells of varied sizes are added. How does the count in fitted shells change?'),
      q('Thêm nhiều vỏ ốc xoắn nguyên lành nhiều cỡ giúp thêm nhiều con đang chật tìm được nhà vừa thân hơn.',
        'Adding intact spiral shells of many sizes lets more cramped crabs move into better-fitting homes.')),
    bCase('b2', 'pick', q('khách nhặt gần hết vỏ rỗng', 'visitors take most shells'), 2,
      q('Bãi thử (giả sử) bị du khách nhặt mang về gần hết vỏ ốc rỗng trên cát, các điều khác giữ nguyên. Số con có vỏ vừa đổi thế nào?',
        'Visitors take home nearly all empty snail shells from a test beach (suppose), while all else stays equal. How does the count in fitted shells change?'),
      q('Vỏ ốc rỗng trên bãi giảm mạnh khiến những con lớn lên khó tìm được vỏ thay nên số con có vỏ vừa ít hơn.',
        'Far fewer empty shells remain on the beach, so growing crabs struggle to upgrade and fewer stay in fitted shells.')),
    bCase('b3', 'storm', q('bão nghiền vỡ nhiều vỏ rỗng', 'storm crushes many shells'), 2,
      q('Một cơn bão (giả sử) đánh sóng nghiền vỡ vụn nhiều vỏ ốc rỗng trên bãi thử. Số con có vỏ vừa đổi thế nào?',
        'A storm (suppose) pounds waves that crush many empty snail shells on the test beach. How does the count in fitted shells change?'),
      q('Vỏ bị nghiền vỡ không còn khoang kín bảo vệ bụng mềm nên bãi hụt nhà dùng được, số con có vỏ vừa ít hơn.',
        'Crushed shells lose their intact chamber for soft bellies, leaving fewer usable homes and fewer well-housed crabs.')),
    bCase('b4', 'clam', q('đổ thêm mảnh vỏ hến dẹt', 'add flat loose clam halves'), 1,
      q('Bãi thử (giả sử) được đổ thêm nhiều vỏ hến, mỗi mảnh đều dẹt và rời nhau, số vỏ ốc xoắn giữ nguyên. Số con có vỏ vừa đổi thế nào?',
        'Many flat, separate clam shell halves are poured onto the test beach (suppose), keeping spiral shells unchanged. How does the count in fitted shells change?'),
      q('Mảnh vỏ hến dẹt và rời nhau không có khoang xoắn kín để giấu bụng mềm nên ốc mượn hồn không dùng được; số con có vỏ vừa vẫn thế.',
        'Flat loose clam valves have no enclosed spiral chamber to shield a soft belly, so crabs cannot use them and the count stays the same.')),
    bCase('b5', 'sign', q('dựng thêm biển tên bãi', 'add a beach name sign'), 1,
      q('Ở lối vào bãi thử (giả sử), người ta dựng thêm tấm biển ghi tên bãi, không chạm tới cát hay vỏ ốc. Số con có vỏ vừa đổi thế nào?',
        'At the entrance to the test beach (suppose), a new beach name sign is put up without touching sand or shells. How does the count in fitted shells change?'),
      q('Dựng thêm biển tên ở lối vào không làm tăng hay giảm số vỏ ốc rỗng trên cát nên số con có vỏ vừa vẫn thế.',
        'Putting up a name sign at the entrance neither adds nor removes empty shells, so the count in fitted shells stays the same.')),
    bCase('b6', 'snails', q('nhiều ốc biển già để vỏ lại', 'old sea snails leave shells'), 0,
      q('Trên bãi thử (giả sử), nhiều con ốc biển già chết tự nhiên để lại thêm vỏ xoắn còn nguyên. Số con có vỏ vừa đổi thế nào?',
        'On the test beach (suppose), many old sea snails die naturally and leave intact spiral shells behind. How does the count in fitted shells change?'),
      q('Ốc biển chết tự nhiên cung cấp thêm vỏ xoắn rỗng còn nguyên, giúp thêm nhiều ốc mượn hồn tìm được vỏ vừa thân.',
        'Naturally dying sea snails supply fresh intact spiral shells, helping more hermit crabs find homes that fit.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('c1', [
      ['snclaw', q('ốc biển mọc càng', 'snail grew claws')],
      ['worm', q('sâu biển làm tổ', 'worm made a nest')],
      ['crust', q('giáp xác ở nhờ vỏ', 'crustacean inside')]
    ], 2,
      q('Quan sát một chiếc vỏ ốc đang bò trên cát, thấy thò ra hai càng và những chân có đốt. Dấu này nói gì?',
        'Watching a snail shell crawl on sand, you see two claws and jointed legs poke out. What does this clue show?'),
      q('Càng và chân có đốt là đặc điểm của giáp xác họ tôm cua đang ở nhờ trong vỏ ốc rỗng, không phải con ốc thật (Ý C).',
        'Claws and jointed legs belong to a crustacean related to crabs borrowing an empty snail shell, not a real snail (Choice C).')),
    cCase('c2', [
      ['wait', q('chờ thêm con tới', 'waiting for others')],
      ['nap', q('đang ngủ trưa', 'taking a nap')],
      ['eat', q('gặm cát quanh vỏ', 'eating wet sand')]
    ], 0,
      q('Trên bãi biển, nhiều con ốc mượn hồn đứng tụ quanh một chiếc vỏ trống suốt hàng giờ mà không bỏ đi. Dấu này nói gì?',
        'On a beach, several hermit crabs stand clustered around one empty shell for hours without leaving. What does this clue show?'),
      q('Chiếc vỏ trống còn quá rộng với con gặp đầu nên nó nán lại chờ thêm những con khác cùng tới gần vỏ đó (Ý A).',
        'The empty shell is too wide for the first crab, so it stays beside it waiting for more crabs to gather (Choice A).')),
    cCase('c3', [
      ['tight', q('vỏ đã quá chật', 'shell is too tight')],
      ['sun', q('đang phơi nắng ấm', 'sunbathing calmly')],
      ['grow', q('vỏ đang nở rộng', 'shell growing out')]
    ], 0,
      q('Một con ốc mượn hồn trên bãi thò cả nửa thân ra ngoài và không rút kín vào trong vỏ được nữa. Dấu này nói gì?',
        'A hermit crab on the beach has half its body sticking out and cannot pull all the way inside. What does this clue show?'),
      q('Thân con vật đã lớn hơn khoang vỏ đang mang nên chiếc vỏ trở nên quá chật, không che kín thân được nữa (Ý A).',
        'Its body has outgrown the shell chamber, so the shell is now too tight to cover it completely (Choice A).')),
    cCase('c4', [
      ['mom', q('mẹ dẫn đàn con', 'mother and young')],
      ['line', q('xếp hàng theo cỡ', 'lined up by size')],
      ['wind', q('chắn gió biển to', 'blocking sea wind')]
    ], 1,
      q('Con thấy một hàng ốc mượn hồn đứng nối đuôi nhau từ lớn tới nhỏ, con sau bám vỏ con trước gần một vỏ trống. Dấu này nói gì?',
        'You see a line of hermit crabs arranged from biggest to smallest, each holding the shell ahead near an empty shell. What does this show?'),
      q('Chúng đang xếp hàng theo cỡ thân gần chiếc vỏ trống để chuẩn bị đổi sang vỏ hợp cỡ hơn, không phải mẹ dẫn con (Ý B).',
        'They are lined up by body size near the empty shell to get ready to move into better-fitting shells, not mother and young (Choice B).')),
    cCase('c5', [
      ['tough', q('nhựa bền hơn vỏ', 'plastic lasts more')],
      ['nat', q('ưa vỏ tự nhiên', 'prefer real shells')],
      ['miss', q('không thấy nắp đó', 'missed those caps')]
    ], 1,
      q('Khảo sát một bãi biển ở Costa Rica thấy cả 714 con đều ở vỏ tự nhiên dù có 66 món nhân tạo, chủ yếu là nắp nhựa. Dấu này nói gì?',
        'A Costa Rica beach survey found all 714 crabs in natural shells despite 66 man-made items, mostly plastic caps. What does this show?'),
      q('Khi có lựa chọn, ốc mượn hồn ưu tiên chọn vỏ ốc tự nhiên chứ không chuộng nắp chai nhựa dù rác nhựa đầy bãi (Ý B).',
        'Given the choice, hermit crabs favour natural snail shells rather than plastic caps even when plastic litters the beach (Choice B).')),
    cCase('c6', [
      ['bird', q('chim biển đậu cát', 'seabird landed')],
      ['bare', q('cua không mang vỏ', 'bare crab walked')],
      ['drag', q('vỏ ốc bị kéo lê', 'shell dragged by')]
    ], 2,
      q('Trên cát ẩm còn in hai hàng chấm chân nhỏ li ti kèm một vệt rãnh kéo dài ở giữa. Dấu này nói gì?',
        'On damp sand you spot two neat rows of tiny footprints with a smooth dragged groove down the middle. What does this clue show?'),
      q('Các chân có đốt in hai hàng chấm nhỏ hai bên, còn chiếc vỏ ốc nặng trên lưng kéo lê tạo vệt rãnh dài ở giữa (Ý C).',
        'Jointed legs stamp two rows of tiny dots on each side while the heavy borrowed shell drags a long groove down the middle (Choice C).'))
  ];

  var GAMES = [
    {
      id: 'beach', task: 'b8hc-t1',
      name: q('Thêm hay bớt con có vỏ vừa?', 'More or fewer crabs in fitted shells?'),
      rule: q('Mỗi câu đổi đúng một thứ so với bãi chuẩn (giả sử). Con đoán số con có vỏ vừa sẽ nhiều hơn, vẫn thế hay ít hơn.',
        'Each case changes one thing from a baseline beach (suppose). Guess whether crabs in fitted shells become more, the same or fewer.'),
      cases: BEACH
    },
    {
      id: 'clue', task: 'b8hc-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu quan sát được rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each observation carefully, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawBeachChange(kind) {
    /* Left panel x=18..182, y=18..162 */
    var s = beachBox(18, 18, 164, 144, 52, 82);
    if (kind === 'add50') {
      s += spiralShell(54, 120, 0.95) + spiralShell(96, 114, 1.15) + spiralShell(142, 122, 0.8) +
        spiralShell(76, 144, 0.72) + spiralShell(124, 144, 0.9);
    } else if (kind === 'pick') {
      /* Bucket and hand taking shells off sand */
      s += rect(116, 98, 42, 40, '#f97316', LINE, 1.8, 5) +
        path('M116,102 Q137,84 158,102', LINE, 2) +
        spiralShell(136, 94, 0.75) +
        KL.svg.arrow(66, 134, 108, 108, RED, 3.8) +
        dot(56, 138, 2.5, DARKSAND) + dot(82, 144, 2.5, DARKSAND);
    } else if (kind === 'storm') {
      s += waveLines(28, 66, 144) + waveLines(28, 78, 144) +
        spiralShell(62, 126, 0.95, { broken: true }) +
        spiralShell(128, 128, 1.0, { broken: true });
    } else if (kind === 'clam') {
      s += clamValve(54, 114, 1.1) + clamValve(98, 124, 1.15) + clamValve(144, 116, 1.05) +
        clamValve(74, 146, 1.0) + clamValve(128, 146, 1.05);
    } else if (kind === 'sign') {
      s += signpost(142, 136) +
        hermitCrab(68, 132, 0.9) + spiralShell(102, 144, 0.75);
    } else if (kind === 'snails') {
      s += waveLines(28, 68, 144) +
        spiralShell(58, 118, 0.95) + spiralShell(104, 132, 1.1) + spiralShell(146, 118, 0.85);
    }
    return s;
  }

  function drawBeachResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var s = '<g class="found">' + beachBox(224, 18, 158, 144, 52, 82);
    if (ans === 0) {
      s += hermitCrab(266, 116, 0.9) + hermitCrab(334, 118, 0.95) + hermitCrab(300, 144, 0.8) +
        checkMark(246, 36);
    } else if (ans === 1) {
      s += hermitCrab(274, 126, 0.9) + hermitCrab(336, 126, 0.9, { tight: true }) +
        path('M238,32 H256 M238,40 H256', BLUE, 3.5, ' stroke-linecap="round"');
    } else {
      s += hermitCrab(274, 124, 0.95, { tight: true }) + hermitCrab(336, 128, 0.9, { tight: true }) +
        KL.svg.arrow(246, 24, 246, 50, RED, 4);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'snclaw') {
      s += spiralShell(cx - 5, cy - 2, 0.75) +
        '<ellipse cx="' + (cx + 10) + '" cy="' + (cy + 5) + '" rx="9" ry="4" fill="#fde68a" stroke="' + LINE + '" stroke-width="1.2"/>';
    } else if (kind === 'worm') {
      s += path('M' + (cx - 14) + ',' + (cy + 6) + ' Q' + (cx - 6) + ',' + (cy - 8) + ' ' + cx + ',' + (cy + 4) +
        ' Q' + (cx + 8) + ',' + (cy + 14) + ' ' + (cx + 15) + ',' + (cy - 4), '#db2777', 4, ' stroke-linecap="round"');
    } else if (kind === 'crust') {
      s += hermitCrab(cx - 2, cy + 2, 0.75);
    } else if (kind === 'wait') {
      s += spiralShell(cx + 8, cy - 4, 0.7) +
        hermitCrab(cx - 10, cy + 8, 0.55) + hermitCrab(cx - 10, cy - 8, 0.45);
    } else if (kind === 'nap') {
      s += spiralShell(cx - 4, cy + 5, 0.75) +
        path('M' + (cx + 6) + ',' + (cy - 12) + ' H' + (cx + 14) + ' L' + (cx + 6) + ',' + (cy - 4) + ' H' + (cx + 14),
          BLUE, 1.8, ' stroke-linecap="round" stroke-linejoin="round"');
    } else if (kind === 'eat') {
      s += dot(cx - 8, cy + 8, 2.5, DARKSAND) + dot(cx, cy + 10, 2.5, DARKSAND) + dot(cx + 9, cy + 8, 2.5, DARKSAND) +
        spiralShell(cx, cy - 5, 0.68);
    } else if (kind === 'tight') {
      s += hermitCrab(cx - 4, cy + 2, 0.78, { tight: true });
    } else if (kind === 'sun') {
      s += dot(cx + 10, cy - 10, 5.5, '#f59e0b', AMBER) + spiralShell(cx - 4, cy + 6, 0.7);
    } else if (kind === 'grow') {
      s += spiralShell(cx, cy + 2, 0.72) +
        KL.svg.arrow(cx - 20, cy + 2, cx - 12, cy + 2, SLATE, 2.4) +
        KL.svg.arrow(cx + 12, cy + 2, cx + 20, cy + 2, SLATE, 2.4);
    } else if (kind === 'mom') {
      s += hermitCrab(cx - 8, cy, 0.62) + dot(cx + 8, cy + 6, 3.5, CRAB2, LINE) + dot(cx + 15, cy + 8, 3, CRAB2, LINE);
    } else if (kind === 'line') {
      s += spiralShell(cx - 11, cy + 1, 0.65) + spiralShell(cx + 2, cy + 3, 0.5) + spiralShell(cx + 13, cy + 5, 0.38);
    } else if (kind === 'wind') {
      s += path('M' + (cx - 16) + ',' + (cy - 8) + ' H' + (cx + 12) +
        ' M' + (cx - 14) + ',' + cy + ' H' + (cx + 16) +
        ' M' + (cx - 16) + ',' + (cy + 8) + ' H' + (cx + 8), SURF, 2.2, ' stroke-linecap="round"');
    } else if (kind === 'tough') {
      s += plasticCap(cx, cy, 1.15, '#ef4444');
    } else if (kind === 'nat') {
      s += spiralShell(cx, cy + 2, 0.88);
    } else if (kind === 'miss') {
      s += plasticCap(cx - 8, cy + 4, 0.85, '#3b82f6') + crossMark(cx + 10, cy - 6, 6);
    } else if (kind === 'bird') {
      s += path('M' + (cx - 12) + ',' + (cy + 4) + ' L' + cx + ',' + (cy - 6) + ' L' + (cx + 12) + ',' + (cy + 4) +
        ' M' + cx + ',' + (cy - 6) + ' V' + (cy + 12), SLATE, 2.2, ' stroke-linecap="round" stroke-linejoin="round"');
    } else if (kind === 'bare') {
      s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="8" ry="5.5" fill="' + CRAB + '" stroke="' + LINE + '" stroke-width="1.2"/>' +
        path('M' + (cx - 7) + ',' + (cy - 3) + ' L' + (cx - 14) + ',' + (cy - 9) +
          ' M' + (cx + 7) + ',' + (cy - 3) + ' L' + (cx + 14) + ',' + (cy - 9) +
          ' M' + (cx - 8) + ',' + (cy + 3) + ' L' + (cx - 14) + ',' + (cy + 9) +
          ' M' + (cx + 8) + ',' + (cy + 3) + ' L' + (cx + 14) + ',' + (cy + 9), CRAB, 1.8, ' stroke-linecap="round"');
    } else if (kind === 'drag') {
      s += path('M' + (cx - 16) + ',' + cy + ' H' + (cx + 16), DARKSAND, 3.2, ' stroke-linecap="round"') +
        dot(cx - 12, cy - 8, 1.8, LINE) + dot(cx - 4, cy - 8, 1.8, LINE) + dot(cx + 4, cy - 8, 1.8, LINE) + dot(cx + 12, cy - 8, 1.8, LINE) +
        dot(cx - 12, cy + 8, 1.8, LINE) + dot(cx - 4, cy + 8, 1.8, LINE) + dot(cx + 4, cy + 8, 1.8, LINE) + dot(cx + 12, cy + 8, 1.8, LINE);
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
    if (c.game === 'beach') {
      s += drawBeachChange(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawBeachResult(c.answer);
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
    KL.ui.addStyle('b8-hermit-crab-w', '.b8hc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8hc .wk-seg{flex-wrap:wrap}.b8hc .wk-seg button{min-height:46px;min-width:48px}.b8hc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8hc'), redraw = [];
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
    marks: marks, BEACH: BEACH, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, beachBox: beachBox, spiralShell: spiralShell,
      hermitCrab: hermitCrab, clamValve: clamValve, plasticCap: plasticCap,
      waveLines: waveLines, signpost: signpost, netScrap: netScrap,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-hermit-crab/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
