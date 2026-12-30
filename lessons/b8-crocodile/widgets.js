/* Widget for b8-crocodile: (1) whether the real crocodile population in a supposed test wetland grows, stays the same
 * or shrinks after several years when one factor changes relative to a baseline lake, (2) reading real conservation
 * and biological clues (eye-shine in night torch counts, freshly built leaf mound with a guarding adult, many more
 * young than adults after reintroduction, nest core warmer than cool night air, hatchling calls inside the mound,
 * DNA test rejecting a farm hybrid). Every guess comes before its result; only the first guess of a case counts.
 * Test wetlands marked "giả sử" are made up; facts follow Chambert et al. 2019, Cat Tien National Park 2022,
 * Platt et al. 2011, Gonzalez et al. 2019, Lang & Andrews 1994 and Webb & Cooper-Preston 1989.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|km²|km|ha|tấn|kg|lít|L|m|cm|ngày|tuần|tháng|năm|giờ|phút|con|ổ|trứng|đêm|cốc)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|%|km²|km|ha|tonnes?|t|kg|litres?|L|m|cm|days?|weeks?|months?|years?|hours?|minutes?|crocodiles?|adults?|hatchlings?|nests?|eggs?|nights?|cups?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', NIGHT = '#1e293b', WATER = '#38bdf8', DEEP = '#0369a1',
    SURF = '#0284c7', BANK = '#d9f99d', BANK_DARK = '#65a30d', SOIL = '#a16207',
    MOUND = '#b45309', MOUND2 = '#d97706', CROC = '#15803d', CROC2 = '#4ade80',
    GREEN = '#15803d', BLUE = '#1d4ed8', RED = '#dc2626', AMBER = '#d97706',
    SUN = '#f59e0b', LEAF = '#16a34a', TRUNK = '#78350f';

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

  /** Wetland frame: sky (day or night), grassy bank and calm lake water. Never draws a sun when night=true. */
  function lakeBox(x, y, w, h, shoreY, waterY, opts) {
    var o = opts || {};
    var sy = shoreY || (y + 42), wy = waterY || (y + 84);
    var skyFill = o.night ? NIGHT : SKY;
    var bankFill = o.night ? '#365314' : BANK;
    var waterFill = o.night ? '#0c4a6e' : WATER;
    var out = rect(x, y, w, h, skyFill, o.stroke || LINE, 2, 10) +
      rect(x + 2, sy, w - 4, wy - sy, bankFill, null, 0, 0) +
      path('M' + (x + 2) + ',' + sy + ' H' + (x + w - 2), BANK_DARK, 1.5) +
      rect(x + 2, wy, w - 4, y + h - wy - 2, waterFill, null, 0, 6) +
      path('M' + (x + 2) + ',' + wy + ' H' + (x + w - 2), o.night ? '#38bdf8' : SURF, 2);
    if (o.night) {
      out += dot(x + w - 22, y + 18, 7, '#fef08a') +
        dot(x + w - 18, y + 16, 6, NIGHT) +
        dot(x + 24, y + 16, 1.5, '#fef9c3') + dot(x + 56, y + 24, 1.3, '#fef9c3');
    }
    return out;
  }

  /** Side-view crocodile facing right at (x, y), scale s. opts: { fill, cls }. */
  function croc(x, y, s, opts) {
    var k = s || 1, o = opts || {}, fl = o.fill || CROC;
    var cls = o.cls ? ' class="' + o.cls + '" data-s="' + r1(k) + '"' : '';
    return '<polygon points="' + r1(x - 28 * k) + ',' + r1(y + 1 * k) + ' ' + r1(x - 10 * k) + ',' + r1(y - 4.5 * k) + ' ' + r1(x - 10 * k) + ',' + r1(y + 4.5 * k) +
      '" fill="' + fl + '" stroke="' + LINE + '" stroke-width="' + r1(1.3 * k) + '" stroke-linejoin="round"/>' +
      '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(14 * k) + '" ry="' + r1(6 * k) +
      '" fill="' + fl + '" stroke="' + LINE + '" stroke-width="' + r1(1.4 * k) + '"' + cls + '/>' +
      '<ellipse cx="' + r1(x + 17 * k) + '" cy="' + r1(y - 0.5 * k) + '" rx="' + r1(9 * k) + '" ry="' + r1(4.2 * k) +
      '" fill="' + fl + '" stroke="' + LINE + '" stroke-width="' + r1(1.3 * k) + '"/>' +
      path('M' + r1(x - 8 * k) + ',' + r1(y - 5.5 * k) + ' L' + r1(x - 4 * k) + ',' + r1(y - 8 * k) +
        ' L' + r1(x) + ',' + r1(y - 5.5 * k) + ' L' + r1(x + 4 * k) + ',' + r1(y - 8 * k) +
        ' L' + r1(x + 8 * k) + ',' + r1(y - 5.5 * k), LINE, r1(1.2 * k), ' stroke-linejoin="round"') +
      path('M' + r1(x - 6 * k) + ',' + r1(y + 5 * k) + ' L' + r1(x - 8 * k) + ',' + r1(y + 10 * k) +
        ' M' + r1(x + 6 * k) + ',' + r1(y + 5 * k) + ' L' + r1(x + 8 * k) + ',' + r1(y + 10 * k),
        fl, r1(2.2 * k), ' stroke-linecap="round"') +
      path('M' + r1(x + 16 * k) + ',' + r1(y + 1.5 * k) + ' H' + r1(x + 25 * k), '#fef9c3', r1(1.1 * k)) +
      dot(x + 13 * k, y - 3.5 * k, 2.2 * k, '#fef08a', LINE) +
      dot(x + 13.5 * k, y - 3.5 * k, 1 * k, INK);
  }

  /** Oval egg centred at (x, y), scale s. */
  function egg(x, y, s) {
    var k = s || 1;
    return '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(4.2 * k) + '" ry="' + r1(6 * k) +
      '" fill="#ffffff" stroke="' + SLATE + '" stroke-width="' + r1(1.2 * k) + '"/>';
  }

  /** Leaf-and-soil nest mound resting on baseY centred at cx, scale s. opts: { eggs, flooded, cls }. */
  function mound(cx, baseY, s, opts) {
    var k = s || 1, o = opts || {};
    var w = 34 * k, h = 24 * k;
    var cls = o.cls ? ' class="' + o.cls + '"' : '';
    var out = '<path d="M' + r1(cx - w) + ',' + r1(baseY) +
      ' Q' + r1(cx - w * 0.6) + ',' + r1(baseY - h * 1.1) + ' ' + r1(cx) + ',' + r1(baseY - h) +
      ' Q' + r1(cx + w * 0.6) + ',' + r1(baseY - h * 1.1) + ' ' + r1(cx + w) + ',' + r1(baseY) +
      ' Z" fill="' + (o.flooded ? '#78716c' : MOUND) + '" stroke="' + LINE + '" stroke-width="' + r1(1.6 * k) + '"' + cls + '/>' +
      path('M' + r1(cx - w * 0.55) + ',' + r1(baseY - h * 0.35) + ' Q' + r1(cx - w * 0.25) + ',' + r1(baseY - h * 0.55) + ' ' + r1(cx - w * 0.1) + ',' + r1(baseY - h * 0.3) +
        ' M' + r1(cx + w * 0.15) + ',' + r1(baseY - h * 0.55) + ' Q' + r1(cx + w * 0.4) + ',' + r1(baseY - h * 0.7) + ' ' + r1(cx + w * 0.6) + ',' + r1(baseY - h * 0.4),
        '#65a30d', r1(1.8 * k), ' stroke-linecap="round"');
    if (o.eggs) {
      out += '<ellipse cx="' + r1(cx) + '" cy="' + r1(baseY - h * 0.38) + '" rx="' + r1(13 * k) + '" ry="' + r1(8 * k) +
        '" fill="#fef3c7" stroke="' + SOIL + '" stroke-width="' + r1(1.2 * k) + '"/>' +
        egg(cx - 5.5 * k, baseY - h * 0.38, 0.75 * k) +
        egg(cx, baseY - h * 0.42, 0.75 * k) +
        egg(cx + 5.5 * k, baseY - h * 0.38, 0.75 * k);
    }
    return out;
  }

  /** Leafy tree standing on baseY at cx, scale s. */
  function tree(cx, baseY, s) {
    var k = s || 1;
    return rect(cx - 3.5 * k, baseY - 24 * k, 7 * k, 24 * k, TRUNK, LINE, r1(1.2 * k), 1) +
      dot(cx, baseY - 32 * k, 13 * k, LEAF, LINE) +
      dot(cx - 9 * k, baseY - 26 * k, 9 * k, '#22c55e', LINE) +
      dot(cx + 9 * k, baseY - 26 * k, 9 * k, '#22c55e', LINE);
  }

  /** Daytime sun with short rays at (cx, cy), radius r. */
  function sunIcon(cx, cy, r) {
    var rad = r || 10, d = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      d += ' M' + r1(cx + (rad + 3) * Math.cos(a)) + ',' + r1(cy + (rad + 3) * Math.sin(a)) +
        ' L' + r1(cx + (rad + 7) * Math.cos(a)) + ',' + r1(cy + (rad + 7) * Math.sin(a));
    }
    return dot(cx, cy, rad, '#fde047', AMBER) + path(d, AMBER, 2, ' stroke-linecap="round"');
  }

  /** Rain cloud centred at (cx, cy), scale s. */
  function cloudRain(cx, cy, s) {
    var k = s || 1;
    return dot(cx - 10 * k, cy, 8 * k, '#94a3b8') + dot(cx, cy - 5 * k, 10 * k, '#cbd5e1') +
      dot(cx + 11 * k, cy, 8 * k, '#94a3b8') + rect(cx - 12 * k, cy - 2 * k, 24 * k, 10 * k, '#94a3b8', null, 0, 4) +
      path('M' + r1(cx - 8 * k) + ',' + r1(cy + 12 * k) + ' L' + r1(cx - 11 * k) + ',' + r1(cy + 20 * k) +
        ' M' + r1(cx) + ',' + r1(cy + 12 * k) + ' L' + r1(cx - 3 * k) + ',' + r1(cy + 20 * k) +
        ' M' + r1(cx + 8 * k) + ',' + r1(cy + 12 * k) + ' L' + r1(cx + 5 * k) + ',' + r1(cy + 20 * k),
        SURF, r1(2 * k), ' stroke-linecap="round"');
  }

  /** Small boat centred at (cx, cy), scale s. */
  function boat(cx, cy, s, hullFill) {
    var k = s || 1;
    return '<polygon points="' + r1(cx - 22 * k) + ',' + r1(cy) + ' ' + r1(cx + 22 * k) + ',' + r1(cy) +
      ' ' + r1(cx + 15 * k) + ',' + r1(cy + 10 * k) + ' ' + r1(cx - 15 * k) + ',' + r1(cy + 10 * k) +
      '" fill="' + (hullFill || '#f97316') + '" stroke="' + LINE + '" stroke-width="' + r1(1.5 * k) + '" stroke-linejoin="round"/>' +
      dot(cx - 5 * k, cy - 7 * k, 4 * k, '#fed7aa', LINE) +
      rect(cx - 9 * k, cy - 3 * k, 8 * k, 4 * k, BLUE, LINE, 1, 1);
  }

  /** Vertical thermometer at (cx, topY), total height h, fill level 0..1. */
  function thermometer(cx, topY, h, level, fill) {
    var barH = h - 14, fillH = Math.max(4, Math.round(barH * level));
    return rect(cx - 4, topY, 8, barH, '#ffffff', LINE, 1.5, 4) +
      rect(cx - 2.5, topY + barH - fillH, 5, fillH + 4, fill || RED, null, 0, 2) +
      dot(cx, topY + barH + 5, 7, fill || RED, LINE);
  }

  /** Fishing net / snare trap icon centred at (cx, cy), scale s. */
  function trapNet(cx, cy, s) {
    var k = s || 1;
    return path('M' + r1(cx - 15 * k) + ',' + r1(cy - 10 * k) + ' L' + r1(cx + 15 * k) + ',' + r1(cy + 10 * k) +
      ' M' + r1(cx - 15 * k) + ',' + r1(cy + 10 * k) + ' L' + r1(cx + 15 * k) + ',' + r1(cy - 10 * k) +
      ' M' + r1(cx - 7 * k) + ',' + r1(cy - 12 * k) + ' L' + r1(cx + 7 * k) + ',' + r1(cy + 12 * k) +
      ' M' + r1(cx + 7 * k) + ',' + r1(cy - 12 * k) + ' L' + r1(cx - 7 * k) + ',' + r1(cy + 12 * k),
      '#475569', r1(1.8 * k), ' stroke-linecap="round"');
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Does the population grow or shrink? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var POP_OPTS = [q('Nhiều hơn', 'More'), q('Vẫn thế', 'Stays the same'), q('Ít hơn', 'Fewer')];
  function pCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'pop', kind: kind, tag: tag, keys: [0, 1, 2], opts: POP_OPTS, answer: answer, ask: ask, why: why };
  }
  var POP = [
    pCase('p1', 'clearNet', q('gỡ hết lưới và bẫy', 'remove nets and traps'), 0,
      q('Bàu thử (giả sử) giống bàu chuẩn nhưng đội bảo vệ gỡ hết lưới và bẫy trong bàu. Sau vài năm, số cá sấu sống trong bàu đổi thế nào?',
        'A test wetland (suppose) matches the baseline except patrols remove all nets and traps. After a few years, how does the crocodile count change?'),
      q('Không còn lưới và bẫy, ít cá sấu bị bắt hay mắc nạn hơn nên đàn có cơ hội đông lên.',
        'With nets and traps gone, fewer crocodiles are caught or trapped, so the population can grow.')),
    pCase('p2', 'flood', q('mùa nào ổ cũng ngập', 'nests flood each year'), 2,
      q('Ở bàu thử (giả sử), mùa sinh sản nào nước cũng dâng ngập các ổ trứng ven bờ, các điều khác giữ nguyên. Sau vài năm, số cá sấu đổi thế nào?',
        'At a test wetland (suppose), water floods shore nests every breeding season while all else stays equal. After a few years, how does the count change?'),
      q('Ổ trứng bị nước ngập liên tiếp qua nhiều mùa khiến ít trứng nở thành con non nên đàn thưa đi.',
        'Nests flooded season after season produce far fewer hatchlings, so the population shrinks.')),
    pCase('p3', 'takeEggs', q('có người lấy ổ trứng', 'people take the eggs'), 2,
      q('Ở bàu thử (giả sử), mùa đẻ có người lén lấy nhiều ổ trứng mang về, các điều khác giữ nguyên. Sau vài năm, số cá sấu đổi thế nào?',
        'At a test wetland (suppose), people secretly take many nests of eggs each season with all else unchanged. After a few years, how does the count change?'),
      q('Mất nhiều ổ trứng đồng nghĩa ít con non ra đời để thay thế lớp cá sấu lớn, nên đàn thưa dần.',
        'Losing many nests means fewer young hatch to replace older crocodiles, so the population shrinks.')),
    pCase('p4', 'paintBoat', q('sơn lại thuyền tuần tra', 'repaint the patrol boat'), 1,
      q('Đội bảo vệ ở bàu thử (giả sử) chỉ sơn lại chiếc thuyền tuần tra sang màu khác, còn nơi ở và việc canh giữ vẫn y cũ. Sau vài năm, số cá sấu đổi thế nào?',
        'Patrols at a test wetland (suppose) only repaint their patrol boat a different colour, keeping habitat and patrols equal. After a few years, how does the count change?'),
      q('Màu sơn chiếc thuyền không đổi nơi làm tổ, thức ăn hay mức an toàn của đàn nên số cá sấu vẫn thế.',
        'Boat paint changes neither nesting banks, food nor safety, so the crocodile count stays the same.')),
    pCase('p5', 'twoNights', q('đếm đèn pin hai đêm', 'torch count two nights'), 1,
      q('Ở bàu thử (giả sử), nhóm khảo sát soi đèn pin đếm cá sấu hai đêm thay vì một đêm mà không đổi gì khác trong bàu. Số cá sấu thật sự sống trong bàu đổi thế nào?',
        'At a test wetland (suppose), surveyors count crocodiles by torchlight on two nights instead of one without changing the lake. How does the real crocodile count change?'),
      q('Đếm thêm đêm giúp người khảo sát ước lượng kĩ hơn chứ không làm tăng hay giảm số cá sấu thật sự sống trong bàu.',
        'Counting an extra night improves the survey record, yet neither adds nor removes real crocodiles in the lake.')),
    pCase('p6', 'quietBank', q('thêm chỗ kín làm tổ', 'more quiet nest spots'), 0,
      q('Ở bàu thử (giả sử), ven bờ được giữ yên tĩnh và có thêm nhiều chỗ kín nhiều cây cỏ để cá sấu mẹ đắp gò. Sau vài năm, số cá sấu đổi thế nào?',
        'At a test wetland (suppose), quiet banks gain more sheltered grassy spots for mothers to build mounds. After a few years, how does the count change?'),
      q('Có thêm nơi yên tĩnh, kín đáo và vật liệu đắp gò giúp nhiều con cái đẻ trứng thành công hơn nên đàn đông lên.',
        'More quiet, sheltered spots with nesting material help more females nest successfully, so the population grows.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('c1', [
      ['firefly', q('đom đóm đậu nước', 'fireflies on water')],
      ['fish', q('cá phát sáng đêm', 'glowing night fish')],
      ['eyes', q('ánh mắt cá sấu', 'crocodile eye-shine')]
    ], 2,
      q('Ban đêm soi đèn pin dọc mặt nước Bàu Sấu, đội khảo sát thấy nhiều đốm sáng nổi sát mặt nước. Dấu này nói gì?',
        'Shining a torch across Bau Sau at night, surveyors spot many glowing spots right at the water surface. What does this clue show?'),
      q('Mắt cá sấu phản chiếu ánh đèn pin vào ban đêm, nên đội bảo tồn thường đếm đàn vào buổi tối bằng cách này (Ý C).',
        'Crocodile eyes reflect torchlight at night, which is how conservation teams count them after dark (Choice C).')),
    cCase('c2', [
      ['nest', q('ổ trứng, mẹ canh', 'guarded egg nest')],
      ['trash', q('đống rác sóng dạt', 'wave-piled litter')],
      ['sleep', q('đống lá nằm nghỉ', 'leaf bed to nap')]
    ], 0,
      q('Trên bờ bàu có một gò lá mới đắp cạnh bờ và một con cá sấu lớn nằm yên ở gần đó. Dấu này nói gì?',
        'On the shore sits a freshly heaped leaf mound with a large crocodile lying quietly nearby. What does this clue show?'),
      q('Cá sấu cái gom lá, cỏ, đất đắp gò để đẻ trứng vào giữa rồi ở gần đó canh giữ ổ (Ý A).',
        'A female crocodile piles leaves, grass and soil for her eggs and stays nearby to guard the nest (Choice A).')),
    cCase('c3', [
      ['breed', q('đàn đang sinh sản', 'breeding in wild')],
      ['shrink', q('con lớn bỏ đi hết', 'adults all left')],
      ['farm', q('trại mới thả thêm', 'newly released')]
    ], 0,
      q('Sau nhiều năm thả lại cá sấu trưởng thành ở Bàu Sấu, đợt đếm đêm thấy số con non đông gấp mấy lần số con lớn. Dấu này nói gì?',
        'Years after adults were released at Bau Sau, a night count finds several times more young than adults. What does this clue show?'),
      q('Thả lại cá sấu lớn mà sau đó xuất hiện rất nhiều con non chứng tỏ đàn đã tự sinh sản ngoài tự nhiên (Ý A).',
        'Finding far more young than released adults shows the population is breeding in the wild (Choice A).')),
    cCase('c4', [
      ['ground', q('đất bốc nóng lên', 'hot ground below')],
      ['warm', q('lá mục, phôi ấm', 'decay and embryos')],
      ['sit', q('mẹ nằm đè lên ổ', 'mother sits on it')]
    ], 1,
      q('Ban đêm không khí dịu mát xuống, nhưng đo bên trong một gò lá trứng cá sấu vẫn thấy ấm hơn không khí ngoài trời. Dấu này nói gì?',
        'Night air cools down, yet the inside of a crocodile leaf mound stays warmer than the outside air. What does this clue show?'),
      q('Lá cỏ ẩm mục dần cùng với chính các phôi đang lớn toả nhiệt, giúp giữa gò giữ ấm cả ban đêm (Ý B).',
        'Rotting damp leaves and growing embryos release heat, keeping the inside of the mound warm through the night (Choice B).')),
    cCase('c5', [
      ['frog', q('ếch nhái làm tổ', 'frogs hiding there')],
      ['hatch', q('con non sắp nở ra', 'young about to hatch')],
      ['wind', q('gió luồn qua lá', 'wind in the leaves')]
    ], 1,
      q('Gần cuối kì ấp, người quan sát nghe thấy những tiếng kêu nhỏ phát ra từ bên trong gò trứng đang phủ kín lá đất. Dấu này nói gì?',
        'Near the end of incubation, observers hear soft calls coming from inside a covered nest mound. What does this clue show?'),
      q('Khi sắp nở, cá sấu con phát tiếng kêu ngay từ trong vỏ trứng để báo cho mẹ tới giúp chúng ra khỏi gò (Ý B).',
        'When ready to hatch, baby crocodiles call from inside their shells so the mother knows to open the mound (Choice B).')),
    cCase('c6', [
      ['sick', q('con đó đang bị ốm', 'it is unwell now')],
      ['young', q('con đó còn non', 'it is too young')],
      ['dna', q('giữ đúng loài gốc', 'keep pure species')]
    ], 2,
      q('Trước khi thả về Bàu Sấu, mẫu ADN của một con cá sấu từ trại nuôi cho thấy nó là con lai nên đội bảo tồn không thả. Dấu này nói gì?',
        'Before release at Bau Sau, DNA from a farmed crocodile shows it is a hybrid, so conservationists hold it back. What does this clue show?'),
      q('Thử ADN giúp chắc chắn chỉ thả cá sấu Xiêm thuần loài, không trộn con lai vào quần thể tự nhiên (Ý C).',
        'DNA checks ensure only pure Siamese crocodiles are released, avoiding mixing hybrids into the wild population (Choice C).'))
  ];

  var GAMES = [
    {
      id: 'pop', task: 'b8cq-t1',
      name: q('Đàn đông lên hay thưa đi?', 'Does the population grow or shrink?'),
      rule: q('Mỗi câu đổi đúng một thứ so với bàu chuẩn (giả sử). Con đoán số cá sấu thật sự sống trong bàu sau vài năm nhiều hơn, vẫn thế hay ít hơn.',
        'Each case changes one thing from a baseline lake (suppose). Guess whether real crocodiles living there after a few years become more, the same or fewer.'),
      cases: POP
    },
    {
      id: 'clue', task: 'b8cq-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu quan sát được rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each observation carefully, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawPopChange(kind) {
    /* Left panel x=18..182, y=18..162 */
    var isNight = kind === 'twoNights';
    var s = lakeBox(18, 18, 164, 144, 56, 98, { night: isNight });
    if (kind === 'clearNet') {
      s += trapNet(98, 128, 1.1) + crossMark(98, 128, 16) + croc(62, 80, 0.72);
    } else if (kind === 'flood') {
      s += cloudRain(100, 32, 0.85) + mound(98, 118, 0.95, { flooded: true }) +
        path('M24,108 H176 M24,126 H176', DEEP, 2.2, ' stroke-dasharray="6 4"');
    } else if (kind === 'takeEggs') {
      s += mound(66, 92, 0.9, { eggs: true }) +
        rect(122, 64, 40, 32, '#f97316', LINE, 1.6, 4) +
        egg(136, 78, 0.8) + egg(148, 78, 0.8) +
        KL.svg.arrow(94, 78, 118, 78, RED, 3.6);
    } else if (kind === 'paintBoat') {
      s += boat(64, 124, 0.85, '#f97316') + KL.svg.arrow(92, 126, 112, 126, SLATE, 3) +
        boat(144, 124, 0.85, '#3b82f6');
    } else if (kind === 'twoNights') {
      s += boat(66, 126, 0.85, '#eab308') +
        '<polygon points="84,122 152,102 152,142" fill="#fef08a" fill-opacity="0.35"/>' +
        dot(140, 120, 3, '#fde047') + dot(150, 120, 3, '#fde047');
    } else if (kind === 'quietBank') {
      s += tree(48, 92, 0.85) + tree(150, 92, 0.85) + mound(98, 92, 0.95);
    }
    return s;
  }

  function drawPopResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var s = '<g class="found">' + lakeBox(224, 18, 158, 144, 56, 98);
    if (ans === 0) {
      s += croc(266, 118, 0.72) + croc(330, 118, 0.72) + croc(298, 144, 0.62) +
        checkMark(246, 36);
    } else if (ans === 1) {
      s += croc(272, 126, 0.72) + croc(334, 126, 0.72) +
        path('M238,32 H256 M238,40 H256', BLUE, 3.5, ' stroke-linecap="round"');
    } else {
      s += croc(302, 130, 0.72) + KL.svg.arrow(246, 24, 246, 50, RED, 4);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var night = kind === 'firefly' || kind === 'fish' || kind === 'eyes';
    var s = rect(cx - 24, cy - 22, 48, 44, night ? NIGHT : '#f8fafc', LINE, 1.5, 6);
    if (kind === 'firefly') {
      s += dot(cx - 10, cy - 6, 3, '#fde047') + dot(cx + 8, cy - 10, 3, '#fde047') +
        dot(cx, cy + 4, 3, '#fde047') + path('M' + (cx - 18) + ',' + (cy + 12) + ' H' + (cx + 18), SURF, 2);
    } else if (kind === 'fish') {
      s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="10" ry="6" fill="#38bdf8" stroke="#fef08a" stroke-width="1.5"/>' +
        '<polygon points="' + (cx - 9) + ',' + cy + ' ' + (cx - 17) + ',' + (cy - 6) + ' ' + (cx - 17) + ',' + (cy + 6) + '" fill="#38bdf8"/>';
    } else if (kind === 'eyes') {
      s += path('M' + (cx - 18) + ',' + (cy + 8) + ' H' + (cx + 18), SURF, 2) +
        dot(cx - 7, cy + 1, 3.5, '#fde047') + dot(cx + 7, cy + 1, 3.5, '#fde047');
    } else if (kind === 'nest') {
      s += mound(cx - 4, cy + 14, 0.55) + croc(cx + 8, cy - 6, 0.45);
    } else if (kind === 'trash') {
      s += rect(cx - 12, cy - 4, 14, 10, '#cbd5e1', LINE, 1.2, 2) +
        dot(cx + 8, cy + 4, 5, '#ef4444', LINE) + path('M' + (cx - 18) + ',' + (cy + 14) + ' H' + (cx + 18), SURF, 2);
    } else if (kind === 'sleep') {
      s += mound(cx - 4, cy + 14, 0.5) +
        path('M' + (cx + 6) + ',' + (cy - 12) + ' H' + (cx + 14) + ' L' + (cx + 6) + ',' + (cy - 4) + ' H' + (cx + 14),
          BLUE, 1.8, ' stroke-linecap="round" stroke-linejoin="round"');
    } else if (kind === 'breed') {
      s += croc(cx - 6, cy - 8, 0.48) + croc(cx - 10, cy + 10, 0.28) + croc(cx + 6, cy + 10, 0.28);
    } else if (kind === 'shrink') {
      s += croc(cx - 6, cy, 0.48) + KL.svg.arrow(cx + 8, cy, cx + 19, cy, RED, 2.5);
    } else if (kind === 'farm') {
      s += rect(cx - 16, cy - 12, 32, 24, '#e2e8f0', LINE, 1.4, 3) +
        path('M' + (cx - 6) + ',' + (cy - 12) + ' V' + (cy + 12) + ' M' + (cx + 6) + ',' + (cy - 12) + ' V' + (cy + 12), SLATE, 1.4);
    } else if (kind === 'ground') {
      s += rect(cx - 18, cy + 4, 36, 12, '#d97706', LINE, 1.2, 2) +
        KL.svg.arrow(cx - 6, cy + 2, cx - 6, cy - 12, RED, 2.5) +
        KL.svg.arrow(cx + 6, cy + 2, cx + 6, cy - 12, RED, 2.5);
    } else if (kind === 'warm') {
      s += mound(cx - 4, cy + 14, 0.55, { eggs: true }) + thermometer(cx + 15, cy - 14, 24, 0.75, RED);
    } else if (kind === 'sit') {
      s += mound(cx, cy + 15, 0.52) + croc(cx, cy - 4, 0.52);
    } else if (kind === 'frog') {
      s += '<ellipse cx="' + cx + '" cy="' + (cy + 4) + '" rx="10" ry="7" fill="#22c55e" stroke="' + LINE + '" stroke-width="1.3"/>' +
        dot(cx - 5, cy - 4, 3.2, '#22c55e', LINE) + dot(cx + 5, cy - 4, 3.2, '#22c55e', LINE);
    } else if (kind === 'hatch') {
      s += egg(cx - 6, cy + 4, 1.3) +
        path('M' + (cx + 4) + ',' + (cy - 2) + ' Q' + (cx + 10) + ',' + (cy - 6) + ' ' + (cx + 12) + ',' + (cy + 2) +
          ' M' + (cx + 8) + ',' + (cy - 8) + ' Q' + (cx + 16) + ',' + (cy - 10) + ' ' + (cx + 18) + ',' + (cy + 4),
          BLUE, 2, ' stroke-linecap="round"');
    } else if (kind === 'wind') {
      s += path('M' + (cx - 16) + ',' + (cy - 8) + ' H' + (cx + 12) +
        ' M' + (cx - 14) + ',' + cy + ' H' + (cx + 16) +
        ' M' + (cx - 16) + ',' + (cy + 8) + ' H' + (cx + 8), SURF, 2.2, ' stroke-linecap="round"');
    } else if (kind === 'sick') {
      s += thermometer(cx, cy - 16, 30, 0.9, RED);
    } else if (kind === 'young') {
      s += croc(cx, cy + 4, 0.42);
    } else if (kind === 'dna') {
      s += path('M' + (cx - 12) + ',' + (cy - 12) + ' Q' + cx + ',' + (cy - 4) + ' ' + (cx + 12) + ',' + (cy - 12) +
        ' M' + (cx - 12) + ',' + (cy + 12) + ' Q' + cx + ',' + (cy + 4) + ' ' + (cx + 12) + ',' + (cy + 12),
        BLUE, 2.2, ' stroke-linecap="round"') +
        path('M' + (cx - 6) + ',' + (cy - 8) + ' V' + (cy + 8) + ' M' + (cx + 6) + ',' + (cy - 8) + ' V' + (cy + 8),
          GREEN, 2);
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
    if (c.game === 'pop') {
      s += drawPopChange(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawPopResult(c.answer);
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
    KL.ui.addStyle('b8-crocodile-w', '.b8cq .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8cq .wk-seg{flex-wrap:wrap}.b8cq .wk-seg button{min-height:46px;min-width:48px}.b8cq .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8cq'), redraw = [];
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
    marks: marks, POP: POP, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, lakeBox: lakeBox, croc: croc, egg: egg,
      mound: mound, tree: tree, sunIcon: sunIcon, cloudRain: cloudRain, boat: boat,
      thermometer: thermometer, trapNet: trapNet, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-crocodile/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
