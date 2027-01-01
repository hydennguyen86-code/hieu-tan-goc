/* Widget for b8-fighting-fish: (1) change one thing from an assumed rice-paddy patch
 * (8 bubble nests) and predict fewer, about the same, or more nests;
 * (2) classify a paddy-field scene as A (intraspecific competition), B (predator-prey),
 * or C (abiotic factor).
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [1, 0, 0, 2, 2, 1]. Game 2 answer sequence: [0, 2, 2, 1, 1, 0]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|m²|°C|%|ổ|con|hồ|bể|ngày|tuần|lần|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|m²|°C|%|nests?|fish|tanks?|days?|weeks?|times?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', BLUE = '#2563eb', FISH_M = '#1d4ed8', FISH_R = '#b45309',
    WATER = '#dbeafe', WATER_LINE = '#38bdf8', GRASS = '#16a34a', GREEN = '#15803d',
    RED = '#dc2626', AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155';

  function path(d, stroke, w, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) +
      '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function circle(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }
  function ell(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }

  /* Vẽ cá lia thia (dir = 1 hướng phải, -1 hướng trái; col = xanh đậm cho chủ ổ, nâu đỏ cho cá lạ; flare = phùng mang xoè vây) */
  function fish(cx, cy, dir, col, flare, scale) {
    var k = scale || 1, d = dir >= 0 ? 1 : -1;
    var rx = Math.round(16 * k), ry = Math.round(7 * k);
    var tailX = cx - d * (rx + Math.round(7 * k));
    var eyeX = cx + d * Math.round(9 * k);
    var s = ell(tailX, cy, Math.round(8 * k), Math.round((flare ? 9 : 6) * k), col, INK, 1.2) +
      ell(cx, cy, rx, ry, col, INK, 1.4) +
      circle(eyeX, cy - Math.round(2 * k), Math.max(1.5, 2 * k), '#ffffff', INK, 0.8);
    if (flare) {
      s += path('M' + (cx - d * Math.round(6 * k)) + ',' + (cy - ry) + ' Q' + cx + ',' + (cy - ry - Math.round(9 * k)) + ' ' + (cx + d * Math.round(5 * k)) + ',' + (cy - ry), col, 2.2, col) +
        path('M' + (cx + d * Math.round(3 * k)) + ',' + (cy - Math.round(5 * k)) + ' L' + (cx + d * Math.round(10 * k)) + ',' + (cy + Math.round(8 * k)), '#0f172a', 2.4);
    }
    return s;
  }

  /* Vẽ chùm ổ bọt trắng viền xanh nhạt trên mặt nước */
  function bubbles(cx, y) {
    return circle(cx - 10, y, 4, '#ffffff', WATER_LINE, 1.4) +
      circle(cx - 3, y - 3, 4.5, '#ffffff', WATER_LINE, 1.4) +
      circle(cx + 5, y - 2, 4, '#ffffff', WATER_LINE, 1.4) +
      circle(cx + 12, y, 3.5, '#ffffff', WATER_LINE, 1.4) +
      circle(cx + 1, y + 2, 4, '#ffffff', WATER_LINE, 1.4);
  }

  /* Vẽ dải nước xanh nhạt và sọc cỏ xanh lá đứng */
  function paddy(x, y, w, h, waterY, grassCount) {
    var s = rect(x, waterY, w, y + h - waterY, WATER, WATER_LINE, 1.6, 4);
    var n = grassCount || 4;
    for (var i = 0; i < n; i++) {
      var gx = x + Math.round(((i + 0.6) / n) * w);
      s += path('M' + gx + ',' + (y + h - 4) + ' L' + (gx - 3) + ',' + (waterY - 14) +
        ' M' + (gx + 5) + ',' + (y + h - 4) + ' L' + (gx + 8) + ',' + (waterY - 10), GRASS, 2.2);
    }
    return s;
  }

  /* ---------- Game 1: Ổ bọt nhiều hay ít? [1, 0, 0, 2, 2, 1] ---------- */
  var NEST_OPTS = [
    q('Ít hơn 8 ổ', 'Fewer than 8 nests'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn 8 ổ', 'More than 8 nests')
  ];
  var NEST_RES = [
    q('ít hơn 8 ổ', 'fewer than 8 nests'),
    q('gần như vẫn thế', 'about the same'),
    q('nhiều hơn 8 ổ', 'more than 8 nests')
  ];
  var NEST = [
    {
      id: 's1', game: 'nest', kind: 'stake', answer: 1, opts: NEST_OPTS,
      tag: q('sơn lại cọc mốc bờ', 'repaint bank marker'),
      ask: q('So với khoảnh ruộng mẫu giả sử có 8 ổ bọt, người ta chỉ sơn lại cọc mốc trên bờ. Số ổ bọt sẽ thế nào?',
        'Compared with the assumed paddy patch holding 8 bubble nests, someone only repaints the bank marker. How does the nest count change?'),
      why: q('Giả sử vẫn ~8 ổ: sơn cọc trên bờ không đổi mặt nước hay chỗ làm ổ.',
        'Supposed ~8 nests: painting a marker on the bank does not change the water.')
    },
    {
      id: 's2', game: 'nest', kind: 'deep', answer: 0, opts: NEST_OPTS,
      tag: q('nước dâng sâu 40 cm', 'water rises to 40 cm'),
      ask: q('So với khoảnh ruộng mẫu giả sử có 8 ổ bọt, mưa lớn làm nước dâng sâu tới 40 cm. Số ổ bọt sẽ thế nào?',
        'Compared with the assumed 8-nest patch, heavy rain raises the water depth to 40 cm. How does the nest count change?'),
      why: q('Giả sử còn ~3 ổ: cá lia thia thích nước cạn lặng, nước sâu quá khó giữ ổ.',
        'Supposed ~3 nests: fighting fish favour calm shallow water, so deep water cuts nests.')
    },
    {
      id: 's3', game: 'nest', kind: 'predator', answer: 0, opts: NEST_OPTS,
      tag: q('cá lóc kéo vô đông', 'many snakeheads arrive'),
      ask: q('So với khoảnh ruộng mẫu giả sử có 8 ổ bọt, nhiều con cá lóc lớn kéo vô khoảnh ruộng đó. Số ổ bọt sẽ thế nào?',
        'Compared with the assumed 8-nest patch, many large predatory snakeheads move in. How does the nest count change?'),
      why: q('Giả sử còn ~4 ổ: thêm vật ăn thịt làm nhiều con cá đực bị bắt hoặc bỏ đi.',
        'Supposed ~4 nests: more predators eat or drive away nesting males.')
    },
    {
      id: 's4', game: 'nest', kind: 'wide', answer: 2, opts: NEST_OPTS,
      tag: q('khoảnh ruộng gấp đôi', 'patch twice as wide'),
      ask: q('So với khoảnh ruộng mẫu giả sử có 8 ổ bọt, khoảnh ruộng nước cạn có cỏ rộng gấp đôi. Số ổ bọt sẽ thế nào?',
        'Compared with the assumed 8-nest patch, the shallow grassy patch is twice as wide. How does the nest count change?'),
      why: q('Giả sử lên ~16 ổ: diện tích phù hợp rộng hơn nên đủ chỗ cho nhiều con đực giữ ổ.',
        'Supposed ~16 nests: double the suitable shallow area fits more separated male nests.')
    },
    {
      id: 's5', game: 'nest', kind: 'food', answer: 2, opts: NEST_OPTS,
      tag: q('nhiều lăng quăng hơn', 'more mosquito larvae'),
      ask: q('So với khoảnh ruộng mẫu giả sử có 8 ổ bọt, khoảnh ruộng có thêm nhiều lăng quăng làm đồ ăn. Số ổ bọt sẽ thế nào?',
        'Compared with the assumed 8-nest patch, the water gains plenty of mosquito larvae for food. How does the nest count change?'),
      why: q('Giả sử lên ~11 ổ: thêm thức ăn giúp nhiều cá đực khoẻ mạnh và làm ổ hơn.',
        'Supposed ~11 nests: richer food supports more healthy males building nests.')
    },
    {
      id: 's6', game: 'nest', kind: 'sign', answer: 1, opts: NEST_OPTS,
      tag: q('đổi bảng tên ruộng', 'swap field nameplate'),
      ask: q('So với khoảnh ruộng mẫu giả sử có 8 ổ bọt, chủ ruộng chỉ đổi tấm bảng tên cắm trên bờ. Số ổ bọt sẽ thế nào?',
        'Compared with the assumed 8-nest patch, the farmer only swaps the field sign on the bank. How does the nest count change?'),
      why: q('Giả sử vẫn ~8 ổ: tấm bảng tên trên bờ không làm đổi điều kiện sống dưới nước.',
        'Supposed ~8 nests: changing a sign on the bank does not alter underwater conditions.')
    }
  ];

  /* ---------- Game 2: Chuyện này thuộc kiểu nào? [0, 2, 2, 1, 1, 0] ---------- */
  var TYPE_OPTS = [
    q('A. Giành nhau cùng loài', 'A. Intraspecific competition'),
    q('B. Ăn thịt và con mồi', 'B. Predator and prey'),
    q('C. Nhân tố vô sinh', 'C. Abiotic factor')
  ];
  var TYPE = [
    {
      id: 'd1', game: 'type', kind: 'compete', answer: 0, opts: TYPE_OPTS,
      tag: q('hai con đực giành góc nước', 'two males compete for spot'),
      resTag: q('A. giành nhau cùng loài', 'A. same-species competition'),
      ask: q('Hai con cá lia thia đực giành nhau một góc nước cạn có cỏ để làm ổ. Chuyện này thuộc kiểu nào?',
        'Two male fighting fish compete for one shallow grassy corner to build a nest. Which type is this?'),
      why: q('Hai cá thể cùng loài tranh giành chỗ làm ổ là cạnh tranh cùng loài.',
        'Two individuals of the same species competing for nesting space is intraspecific competition.')
    },
    {
      id: 'd2', game: 'type', kind: 'depth', answer: 2, opts: TYPE_OPTS,
      tag: q('nước chỉ sâu chừng 5 cm', 'water about 5 cm deep'),
      resTag: q('C. nhân tố vô sinh', 'C. abiotic factor'),
      ask: q('Chỗ nước ruộng cá chọn làm ổ chỉ sâu chừng 5 cm. Độ sâu của nước thuộc kiểu nào?',
        'The paddy water where fish nest is only about 5 cm deep. Which type of factor is water depth?'),
      why: q('Độ sâu mặt nước là yếu tố không sống của môi trường, thuộc nhân tố vô sinh.',
        'Water depth is a non-living environmental condition, so it is an abiotic factor.')
    },
    {
      id: 'd3', game: 'type', kind: 'temp', answer: 2, opts: TYPE_OPTS,
      tag: q('nước ấm chừng 30 °C', 'water warm around 30 °C'),
      resTag: q('C. nhân tố vô sinh', 'C. abiotic factor'),
      ask: q('Nước ở khoảnh ruộng cá làm ổ ấm chừng 30 °C. Nhiệt độ nước thuộc kiểu nào?',
        'Water in the nesting patch is warm at around 30 °C. Which type of factor is water temperature?'),
      why: q('Nhiệt độ nước là yếu tố vật lí không sống, thuộc nhân tố vô sinh.',
        'Water temperature is a non-living physical condition, making it an abiotic factor.')
    },
    {
      id: 'd4', game: 'type', kind: 'snakehead', answer: 1, opts: TYPE_OPTS,
      tag: q('cá lóc rình bắt lia thia', 'snakehead hunts fighting fish'),
      resTag: q('B. ăn thịt và con mồi', 'B. predator and prey'),
      ask: q('Con cá lóc lớn nấp dưới cỏ rình bắt con cá lia thia nhỏ. Chuyện này thuộc kiểu nào?',
        'A large snakehead hides in the weeds stalking a small fighting fish. Which type is this?'),
      why: q('Cá lóc là vật ăn thịt còn cá lia thia là con mồi: quan hệ ăn thịt và con mồi.',
        'The snakehead is the predator and the fighting fish is the prey.')
    },
    {
      id: 'd5', game: 'type', kind: 'larvae', answer: 1, opts: TYPE_OPTS,
      tag: q('lia thia đớp lăng quăng', 'fighting fish eats larvae'),
      resTag: q('B. ăn thịt và con mồi', 'B. predator and prey'),
      ask: q('Con cá lia thia ngoi lên sát mặt nước đớp mấy con lăng quăng. Chuyện này thuộc kiểu nào?',
        'A fighting fish rises to the surface and snaps up mosquito larvae. Which type is this?'),
      why: q('Cá lia thia săn bắt và ăn lăng quăng: đây là quan hệ ăn thịt và con mồi.',
        'The fighting fish hunts and eats mosquito larvae: predator and prey.')
    },
    {
      id: 'd6', game: 'type', kind: 'scare', answer: 0, opts: TYPE_OPTS,
      tag: q('chủ ổ doạ con đực lạ', 'owner scares rival male'),
      resTag: q('A. giành nhau cùng loài', 'A. same-species competition'),
      ask: q('Con cá đực chủ ổ phùng mang xoè vây doạ con cá đực lạ bơi đi. Chuyện này thuộc kiểu nào?',
        'A nest-owning male flares its gills to chase a rival male away. Which type is this?'),
      why: q('Hai con đực cùng loài giữ chỗ làm ổ là cạnh tranh cùng loài.',
        'Two males of the same species contesting a nesting spot is intraspecific competition.')
    }
  ];

  var GAMES = [
    {
      id: 'nest', task: 'b8lt-t1',
      name: q('Ổ bọt nhiều hay ít?', 'More or fewer bubble nests?'),
      rule: q('Mỗi ca đổi đúng một thứ so với khoảnh ruộng mẫu giả sử có 8 ổ bọt. Đoán trước rồi mới xem kết quả.',
        'Each case changes one thing from an assumed paddy patch with 8 nests. Guess first, then see the result.'),
      cases: NEST
    },
    {
      id: 'type', task: 'b8lt-t2',
      name: q('Chuyện này thuộc kiểu nào?', 'Which interaction is this?'),
      rule: q('Đọc từng cảnh ngoài ruộng lúa rồi chọn kiểu A, B hay C đúng nhất.',
        'Read each rice-paddy scene and pick the best category A, B, or C.'),
      cases: TYPE
    }
  ];

  var NEED = 4;

  function nestBadge(ans) {
    var col = ans === 0 ? RED : ans === 1 ? BLUE : GREEN;
    var bg = ans === 0 ? '#fee2e2' : ans === 1 ? '#dbeafe' : '#dcfce7';
    var s = rect(322, 82, 62, 60, bg, col, 2.5, 10, ' class="badge" data-ans="' + ans + '"');
    if (ans === 0) s += KL.svg.arrow(353, 94, 353, 130, RED, 4.5);
    else if (ans === 1) s += path('M338,107 H368 M338,117 H368', BLUE, 4);
    else s += KL.svg.arrow(353, 130, 353, 94, GREEN, 4.5);
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'nest') {
      if (c.kind === 'stake') {
        s += paddy(36, 40, 240, 140, 114, 4) + bubbles(110, 112) + fish(110, 134, 1, FISH_M, false) +
          rect(252, 62, 12, 52, AMBER, '#92400e', 1.6, 2);
      } else if (c.kind === 'deep') {
        s += paddy(36, 40, 240, 140, 68, 3) + fish(140, 126, 1, FISH_M, false);
      } else if (c.kind === 'predator') {
        s += paddy(36, 40, 240, 140, 106, 4) + fish(104, 138, 1, '#475569', false, 1.5) +
          fish(214, 132, -1, FISH_M, false, 0.9);
      } else if (c.kind === 'wide') {
        s += paddy(24, 40, 272, 140, 114, 6) + bubbles(86, 112) + bubbles(218, 112) +
          fish(86, 136, 1, FISH_M, false) + fish(218, 136, -1, FISH_M, false);
      } else if (c.kind === 'food') {
        s += paddy(36, 40, 240, 140, 110, 4) + bubbles(104, 108) + fish(104, 134, 1, FISH_M, false) +
          circle(176, 120, 3, INK) + circle(192, 128, 3, INK) + circle(208, 118, 3, INK) + circle(220, 132, 3, INK);
      } else {
        s += paddy(36, 40, 240, 140, 114, 4) + bubbles(112, 112) + fish(112, 134, 1, FISH_M, false) +
          rect(226, 56, 42, 24, '#fef08a', AMBER, 1.6, 4) + path('M247,80 V112', SLATE, 2.5);
      }

      if (!done) {
        s += KL.svg.t(353, 122, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 224, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        var resCol = c.answer === 0 ? RED : c.answer === 1 ? BLUE : GREEN;
        s += '<g class="found" data-ans="' + c.answer + '">' + nestBadge(c.answer) + '</g>';
        s += KL.svg.t(200, 224, NEST_RES[c.answer].vi, NEST_RES[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: type */
    if (c.kind === 'compete') {
      s += paddy(36, 40, 240, 140, 108, 4) + bubbles(120, 106) +
        fish(114, 134, 1, FISH_M, true) + fish(198, 134, -1, FISH_R, false);
    } else if (c.kind === 'depth') {
      s += paddy(36, 40, 240, 140, 134, 4) + bubbles(148, 132) +
        path('M248,134 V178 M243,140 L248,134 L253,140 M243,172 L248,178 L253,172', BLUE, 2.2);
    } else if (c.kind === 'temp') {
      s += paddy(36, 40, 240, 140, 112, 4) +
        circle(156, 62, 13, '#facc15', AMBER, 2) +
        rect(226, 70, 12, 62, '#ffffff', RED, 1.8, 6) +
        circle(232, 130, 8, RED, RED, 1.2);
    } else if (c.kind === 'snakehead') {
      s += paddy(36, 40, 240, 140, 104, 4) +
        fish(106, 138, 1, '#475569', false, 1.5) + fish(214, 134, 1, FISH_M, false, 0.9);
    } else if (c.kind === 'larvae') {
      s += paddy(36, 40, 240, 140, 106, 4) +
        fish(118, 130, 1, FISH_M, false) +
        circle(176, 118, 3, INK) + circle(190, 124, 3, INK) + circle(202, 116, 3, INK);
    } else {
      s += paddy(36, 40, 240, 140, 108, 4) + bubbles(110, 106) +
        fish(112, 134, 1, FISH_M, true, 1.1) + fish(212, 134, 1, FISH_R, false, 0.95);
    }

    if (!done) {
      s += KL.svg.t(351, 122, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 224, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(316, 80, 70, 66, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(351, 122, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
        '</g>';
      s += KL.svg.t(200, 224, c.resTag.vi, c.resTag.en, { size: 22, weight: 800, fill: GREEN });
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-fighting-fish-w', '.b8lt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8lt .wk-seg{flex-wrap:wrap}.b8lt .wk-seg button{min-height:46px;min-width:48px}.b8lt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8lt'), redraw = [];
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
      var btnsEl = btns.map(function (b) { return b.el; });
      var segEl = role === 'mode'
        ? h('div.wk-seg', { role: 'group', 'data-role': 'mode' }, btnsEl)
        : role === 'case'
          ? h('div.wk-seg', { role: 'group', 'data-role': 'case' }, btnsEl)
          : h('div.wk-seg', { role: 'group', 'data-role': 'pick' }, btnsEl);
      return h('div.wk-group', null, [
        h('span.wk-label', null, [bi(label)]),
        segEl
      ]);
    }

    var pic = KL.svg.create(400, 256, {
      alt: q('Hình góc ruộng lúa và cá lia thia cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Rice-paddy and fighting-fish picture for the chosen case. The result shows only after the guess.')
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
      if (book[g].count() >= NEED) {
        if (ctx && ctx.done) ctx.done(GAMES[g].task);
        else if (ctx && ctx.completeTask) ctx.completeTask(GAMES[g].task);
      }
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
    marks: marks, NEST: NEST, TYPE: TYPE, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, circle: circle, ell: ell, fish: fish, bubbles: bubbles, paddy: paddy
    }
  };
  KL.registerWidget('b8-fighting-fish/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
