/* Widgets for b8-paddy-crab — Cua đồng mẹ: hai trò đoán trước kết quả */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', GREEN = '#15803d', BLUE = '#1d4ed8', RED = '#dc2626',
    AMBER = '#f59e0b', GOLD = '#facc15', SLATE = '#64748b',
    SKY = '#e0f2fe', LINE = '#334155', BROWN = '#78350f', MUD = '#92400e',
    ORANGE = '#f97316', BANK = '#b45309', GRASS = '#22c55e';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|g|ngày|con|câu|lần|tuần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|g|days?|crabs?|cases?|times?|weeks?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function bi(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK });
  }
  function r1(n) { return Math.round(n * 10) / 10; }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + '/>';
  }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }

  /* Paddy crab top view: wider dark-brown rounded-square shell, 2 unequal claws, 8 legs, 2 eye stalks */
  function crab(cx, cy, sc) {
    var s = sc || 1, out = '';
    [-1, 1].forEach(function (side) {
      [-10, -3, 4, 11].forEach(function (dy, idx) {
        var x1 = cx + side * 14 * s, y1 = cy + dy * s;
        var x2 = cx + side * (25 + (idx === 1 || idx === 2 ? 3 : 0)) * s, y2 = cy + (dy + 3) * s;
        var x3 = cx + side * (30 + (idx === 1 ? 2 : 0)) * s, y3 = cy + (dy + 10) * s;
        out += path('M' + r1(x1) + ',' + r1(y1) + ' L' + r1(x2) + ',' + r1(y2) + ' L' + r1(x3) + ',' + r1(y3), BROWN, 2.2 * s);
      });
    });
    /* Unequal claws: left slightly larger */
    out += path('M' + r1(cx - 12 * s) + ',' + r1(cy - 12 * s) + ' Q' + r1(cx - 24 * s) + ',' + r1(cy - 24 * s) + ' ' + r1(cx - 14 * s) + ',' + r1(cy - 28 * s), BROWN, 4.2 * s);
    out += path('M' + r1(cx + 12 * s) + ',' + r1(cy - 12 * s) + ' Q' + r1(cx + 21 * s) + ',' + r1(cy - 22 * s) + ' ' + r1(cx + 13 * s) + ',' + r1(cy - 25 * s), BROWN, 3.2 * s);
    /* Shell */
    out += rect(cx - 16 * s, cy - 13 * s, 32 * s, 24 * s, MUD, BROWN, 2 * s, 8 * s);
    /* Eye stalks */
    out += path('M' + r1(cx - 6 * s) + ',' + r1(cy - 13 * s) + ' L' + r1(cx - 7 * s) + ',' + r1(cy - 18 * s), BROWN, 1.8 * s);
    out += path('M' + r1(cx + 6 * s) + ',' + r1(cy - 13 * s) + ' L' + r1(cx + 7 * s) + ',' + r1(cy - 18 * s), BROWN, 1.8 * s);
    out += dot(cx - 7 * s, cy - 19 * s, 2.1 * s, INK) + dot(cx + 7 * s, cy - 19 * s, 2.1 * s, INK);
    return out;
  }

  /* Female underside with wide semicircular apron */
  function apron(cx, cy, kind) {
    var out = rect(cx - 46, cy - 34, 92, 68, '#d6b28c', BROWN, 2.2, 22);
    out += '<path d="M' + r1(cx - 34) + ',' + r1(cy + 26) + ' A34,34 0 0,1 ' + r1(cx + 34) + ',' + r1(cy + 26) + ' Z" fill="#b08968" stroke="' + BROWN + '" stroke-width="2"/>';
    if (kind === 'eggs' || kind === 'eyes') {
      [[-14, 6], [-4, 4], [6, 5], [14, 8], [-10, 14], [0, 13], [10, 15], [-4, 20], [5, 20]].forEach(function (p) {
        out += dot(cx + p[0], cy + p[1], 4.6, ORANGE, '#c2410c');
        if (kind === 'eyes') {
          out += dot(cx + p[0] - 1.5, cy + p[1] - 0.5, 1.1, INK) + dot(cx + p[0] + 1.5, cy + p[1] - 0.5, 1.1, INK);
        }
      });
    } else if (kind === 'young') {
      [[-12, 10], [2, 8], [13, 13], [-6, 19], [7, 20]].forEach(function (p) {
        out += crab(cx + p[0], cy + p[1], 0.24);
      });
    }
    return out;
  }

  function paddyScene(opts) {
    var o = opts || {};
    var out = rect(14, 16, 372, 148, SKY, SLATE, 2, 10) +
      rect(14, 102, 372, 62, '#bae6fd', null, 0) +
      rect(14, 128, 372, 36, '#a16207', null, 0);
    /* Earthen bank on left */
    out += '<path d="M14,128 L14,76 L116,76 L138,128 Z" fill="' + BANK + '" stroke="' + BROWN + '" stroke-width="2"/>';
    if (o.extraBank) {
      out += '<path d="M264,128 L286,76 L386,76 L386,128 Z" fill="' + BANK + '" stroke="' + BROWN + '" stroke-width="2"/>';
      out += dot(322, 102, 8, '#451a03', BROWN);
    }
    if (!o.sealedBurrow) {
      out += dot(64, 102, 8, '#451a03', BROWN);
    } else {
      out += rect(46, 92, 36, 20, '#9ca3af', LINE, 1.8, 4);
    }
    if (o.posts) {
      out += rect(34, 42, 10, 36, RED, INK, 1.4, 2) + rect(84, 42, 10, 36, RED, INK, 1.4, 2);
    }
    if (o.release) {
      out += crab(210, 90, 0.72) + path('M210,56 L210,74', GREEN, 4);
      out += dot(204, 96, 3, ORANGE) + dot(212, 97, 3, ORANGE) + dot(218, 95, 3, ORANGE);
    }
    if (o.spray) {
      out += rect(170, 32, 60, 18, RED, INK, 1.5, 4);
      [182, 200, 218].forEach(function (x) {
        out += dot(x, 62, 3, RED) + dot(x - 6, 78, 3, RED) + dot(x + 6, 92, 3, RED);
      });
      out += crab(190, 122, 0.35) + crab(222, 124, 0.35);
    }
    if (o.basket) {
      out += rect(278, 52, 54, 46, BLUE, INK, 1.8, 8) + path('M288,52 Q305,34 322,52', INK, 2.2);
      out += crab(184, 118, 0.65);
    }
    if (!o.release && !o.spray && !o.basket) {
      out += crab(212, 116, 0.72);
    }
    return out;
  }

  function badge(vi, en, fill, bg) {
    return rect(12, 174, 376, 62, bg || '#f8fafc', fill || SLATE, 2, 10) + lab(200, 198, vi, en, fill || INK);
  }

  function drawG1(c, revealed) {
    var pic = paddyScene(c.scene);
    if (!revealed) {
      return card(pic + badge(c.pre.vi, c.pre.en, BLUE, '#eff6ff'), 248);
    }
    var col = c.answer === 0 ? GREEN : (c.answer === 2 ? RED : SLATE);
    var bg = c.answer === 0 ? '#f0fdf4' : (c.answer === 2 ? '#fef2f2' : '#f8fafc');
    var mark = '<g class="found">' +
      (c.answer === 0 ? crab(162, 116, 0.5) + crab(258, 116, 0.5) : '') +
      badge(c.post.vi, c.post.en, col, bg) + '</g>';
    return card(pic + mark, 248);
  }

  function drawG2(c, revealed) {
    var pic = rect(14, 16, 372, 148, '#f8fafc', SLATE, 2, 10);
    if (c.kind === 'apron') {
      pic += apron(200, 90, 'plain');
    } else if (c.kind === 'eyes') {
      pic += apron(200, 90, 'eyes');
    } else if (c.kind === 'burrow') {
      pic += rect(14, 16, 372, 148, '#fef3c7', SLATE, 2, 10) +
        rect(14, 62, 372, 102, BANK, BROWN, 1.8) +
        '<path d="M124,62 L188,136 L228,136 L160,62 Z" fill="#451a03"/>' +
        dot(198, 126, 4, '#38bdf8') + dot(214, 124, 4, '#38bdf8') + crab(204, 122, 0.48);
    } else if (c.kind === 'no-larva') {
      pic += rect(14, 16, 372, 148, SKY, SLATE, 2, 10) +
        dot(200, 88, 46, '#ffffff', BLUE) +
        dot(186, 82, 2.5, '#94a3b8') + dot(214, 96, 2.5, '#94a3b8') +
        path('M232,120 L264,148', LINE, 6);
    } else if (c.kind === 'egg-size') {
      pic += dot(126, 90, 26, ORANGE, '#c2410c') +
        dot(266, 90, 6, GOLD, AMBER) + dot(282, 82, 6, GOLD, AMBER) + dot(282, 98, 6, GOLD, AMBER) + dot(296, 90, 6, GOLD, AMBER);
    } else if (c.kind === 'young') {
      pic += apron(200, 90, 'young');
    }
    if (!revealed) {
      return card(pic + badge(c.pre.vi, c.pre.en, BLUE, '#eff6ff'), 248);
    }
    var mark = '<g class="found">' + badge(c.post.vi, c.post.en, GREEN, '#f0fdf4') + '</g>';
    return card(pic + mark, 248);
  }

  var G1_OPTS = [
    bi('Đông hơn', 'More crabs'),
    bi('Gần như vẫn thế', 'About the same'),
    bi('Thưa hơn', 'Fewer crabs')
  ];

  var GAMES = [
    {
      id: 'g1',
      task: 'b8me-t1',
      name: bi('Năm sau cua đông hơn hay thưa hơn?', 'Next year: more crabs or fewer?'),
      draw: drawG1,
      cases: [
        {
          id: 'g1-1', answer: 1, scene: { posts: true },
          ask: bi('Giả sử ở thửa mẫu, người ta chỉ sơn lại mấy cọc mốc đầu ruộng. Năm sau cua thế nào?', 'In the assumed field, only the corner marker posts are repainted. How many crabs next year?'),
          pre: bi('sơn lại cọc mốc', 'repaint posts'),
          post: bi('gần như vẫn thế', 'about the same'),
          why: bi('Sơn mấy cọc mốc đầu bờ không đổi số cua mẹ, hang trú hay lượng nước nên đàn cua gần như vẫn thế.', 'Repainting marker posts changes neither mothers, burrows nor water, so crab numbers stay about the same.'),
          opts: G1_OPTS
        },
        {
          id: 'g1-2', answer: 0, scene: { release: true },
          ask: bi('Giả sử ở thửa mẫu, bà con thả lại mọi con cái đang ôm trứng. Năm sau cua thế nào?', 'In the assumed field, people release every egg-carrying mother back. How many crabs next year?'),
          pre: bi('thả lại cua ôm trứng', 'release egg mothers'),
          post: bi('cua đông hơn', 'more crabs'),
          why: bi('Mỗi con cua cái ôm trứng giữ cả trăm con non; thả lại mẹ giúp thêm nhiều cua con rời yếm xuống ruộng.', 'Each egg-carrying female guards hundreds of young; releasing mothers adds many young crabs next season.'),
          opts: G1_OPTS
        },
        {
          id: 'g1-3', answer: 0, scene: { extraBank: true },
          ask: bi('Giả sử ở thửa mẫu, đắp thêm một đoạn bờ đất có chỗ đào hang. Năm sau cua thế nào?', 'In the assumed field, an extra earthen bank with burrow space is built. How many crabs next year?'),
          pre: bi('đắp thêm bờ đất', 'add earthen bank'),
          post: bi('cua đông hơn', 'more crabs'),
          why: bi('Thêm bờ đất giúp nhiều cua có hang ẩm trốn qua mùa khô, nên sang mùa mưa số cua sống sót nhiều hơn.', 'More earthen bank gives more crabs damp burrows to survive the dry season, raising next year’s count.'),
          opts: G1_OPTS
        },
        {
          id: 'g1-4', answer: 2, scene: { spray: true },
          ask: bi('Giả sử ở thửa mẫu, phun thuốc trừ sâu đúng tuần cua con vừa rời mẹ. Năm sau cua thế nào?', 'In the assumed field, pesticide is sprayed the exact week young leave mothers. How many crabs next year?'),
          pre: bi('phun thuốc lúc con nhỏ', 'spray young crabs'),
          post: bi('cua thưa hơn', 'fewer crabs'),
          why: bi('Cua con mới rời mẹ rất nhỏ và nhạy với thuốc; phun đúng lúc này làm nhiều cua non chết, năm sau thưa hẳn.', 'Newly independent young are tiny and sensitive to pesticide; spraying then kills many, leaving fewer next year.'),
          opts: G1_OPTS
        },
        {
          id: 'g1-5', answer: 2, scene: { sealedBurrow: true },
          ask: bi('Giả sử ở thửa mẫu, lấp kín mọi hang ven bờ trước mùa khô. Năm sau cua thế nào?', 'In the assumed field, every bank burrow is sealed before the dry season. How many crabs next year?'),
          pre: bi('lấp kín mọi hang', 'seal all burrows'),
          post: bi('cua thưa hơn', 'fewer crabs'),
          why: bi('Mùa khô không có hang ẩm để trốn, nhiều cua chết khô và cua từ nơi khác khó lan tới nên năm sau thưa hẳn.', 'Without damp dry-season burrows many crabs die, and few arrive from elsewhere, so crabs grow scarcer.'),
          opts: G1_OPTS
        },
        {
          id: 'g1-6', answer: 1, scene: { basket: true },
          ask: bi('Giả sử ở thửa mẫu, đổi giỏ đựng từ tre sang nhựa nhưng vẫn bắt bấy nhiêu con. Năm sau cua thế nào?', 'In the assumed field, catchers swap bamboo baskets for plastic ones but catch the same count. Next year?'),
          pre: bi('đổi giỏ, bắt như cũ', 'new basket, same catch'),
          post: bi('gần như vẫn thế', 'about the same'),
          why: bi('Số cua bị bắt ra khỏi ruộng không đổi thì chất liệu chiếc giỏ không làm thay đổi kích thước quần thể.', 'When the number of crabs removed stays unchanged, basket material does not alter population size.'),
          opts: G1_OPTS
        }
      ]
    },
    {
      id: 'g2',
      task: 'b8me-t2',
      name: bi('Dấu này nói gì?', 'What does this clue say?'),
      draw: drawG2,
      cases: [
        {
          id: 'g2-1', answer: 0, kind: 'apron',
          ask: bi('Lật một con cua đồng lên thấy tấm yếm to tròn phủ gần kín bụng. Dấu này nói gì?', 'Flipping a rice-field crab shows a wide round apron covering most of its belly. What does this tell you?'),
          pre: bi('yếm to tròn kín bụng', 'wide round apron'),
          post: bi('đây là cua cái', 'this is a female'),
          why: bi('Cua cái có yếm to tròn tạo khoang kín để giữ chùm trứng và ôm cua con dưới bụng.', 'Female crabs have a wide round apron forming a pocket to hold eggs and young.'),
          opts: [
            bi('Đây là cua cái có khoang giữ trứng', 'This is a female with an egg pocket'),
            bi('Đây là cua đực khoẻ nhất ruộng', 'This is the strongest male crab'),
            bi('Con cua này vừa ăn quá no', 'This crab has just eaten too much')
          ]
        },
        {
          id: 'g2-2', answer: 2, kind: 'eyes',
          ask: bi('Trên chùm trứng màu cam dưới yếm cua mẹ xuất hiện nhiều chấm đen li ti. Dấu này nói gì?', 'Tiny black dots appear on the orange egg cluster under a mother’s apron. What does this clue mean?'),
          pre: bi('trứng có chấm đen nhỏ', 'eggs show black dots'),
          post: bi('mắt con, sắp nở', 'eyes formed, hatching'),
          why: bi('Hai chấm đen trong mỗi trứng là mắt của cua con đã hình thành, báo hiệu lứa trứng sắp nở.', 'Those tiny black dots are the developing eyes of young crabs, showing the eggs will hatch soon.'),
          opts: [
            bi('Chùm trứng bị dính bùn khô ngoài bờ', 'The egg cluster is stained with dry mud'),
            bi('Trứng hỏng hoàn toàn không thể nở', 'All the eggs are spoiled and dead'),
            bi('Mắt cua con đã hiện, trứng sắp nở', 'Young crabs’ eyes formed; hatching soon')
          ]
        },
        {
          id: 'g2-3', answer: 2, kind: 'burrow',
          ask: bi('Giữa mùa khô mặt ruộng nứt nẻ, nhưng sâu trong hang ven bờ đất vẫn ẩm mát. Dấu này nói gì?', 'Mid-dry season the field surface cracks, yet deep inside a bank burrow the soil stays damp. What does this mean?'),
          pre: bi('hang bờ sâu còn ẩm', 'deep burrow stays damp'),
          post: bi('chỗ cua trốn khô', 'dry-season shelter'),
          why: bi('Hang sâu trong bờ đất giữ ẩm giúp cua đồng nằm chờ qua mùa khô cho tới khi có nước mưa trở lại.', 'Deep earthen burrows stay moist so crabs can shelter through the dry season until rains return.'),
          opts: [
            bi('Nước biển vừa thấm từ xa vào bờ', 'Seawater has seeped far inland'),
            bi('Cua đào hang để cất hạt lúa ăn dần', 'Crabs dug holes to store rice grains'),
            bi('Đó là chỗ cua nằm trốn qua mùa khô', 'That is where crabs shelter from drought')
          ]
        },
        {
          id: 'g2-4', answer: 1, kind: 'no-larva',
          ask: bi('Vớt nước ruộng soi kính không thấy ấu trùng cua trôi nổi dù ruộng rất nhiều cua đồng. Dấu này nói gì?', 'Scooping paddy water under a lens shows no drifting crab larvae even though crabs are plentiful. Why?'),
          pre: bi('nước ruộng không ấu trùng', 'no larvae in water'),
          post: bi('nở ra đã là cua', 'hatches as tiny crab'),
          why: bi('Cua đồng phát triển trọn trong trứng to, nở ra đã là cua tí hon bám dưới yếm mẹ chứ không trôi nổi.', 'Rice-field crabs develop inside large eggs and hatch as tiny crabs under the mother, never drifting as larvae.'),
          opts: [
            bi('Ấu trùng cua đồng chỉ bơi vào ban đêm', 'Rice-field crab larvae swim only at night'),
            bi('Con nở ra đã là cua, không qua lúc trôi', 'Young hatch as crabs, skipping drifting'),
            bi('Cua trong ruộng đều từ biển bò lên', 'All field crabs crawled up from the sea')
          ]
        },
        {
          id: 'g2-5', answer: 1, kind: 'egg-size',
          ask: bi('Đặt cạnh nhau thấy một trứng cua đồng to hơn hẳn một trứng cua biển. Dấu này nói gì?', 'Side by side, a rice-field crab egg is much larger than a sea-crab egg. What does that show?'),
          pre: bi('trứng cua đồng to hơn', 'field crab egg bigger'),
          post: bi('nhiều chất dự trữ hơn', 'more yolk per egg'),
          why: bi('Trứng to chứa nhiều chất dự trữ hơn để phôi phát triển trọn thành cua tí hon ngay bên trong vỏ trứng.', 'Larger eggs hold more food reserves so each embryo develops into a tiny crab right inside the shell.'),
          opts: [
            bi('Cua đồng lớn hơn cua biển rất nhiều', 'Rice-field crabs grow far larger than sea crabs'),
            bi('Mỗi trứng chứa nhiều chất dự trữ hơn', 'Each egg holds more stored nourishment'),
            bi('Cua đồng đẻ nhiều trứng hơn cua biển', 'Rice-field crabs lay more eggs than sea crabs')
          ]
        },
        {
          id: 'g2-6', answer: 0, kind: 'young',
          ask: bi('Cua đồng mẹ có yếm phồng lên, nhìn khe hở thấy nhiều chân nhỏ xíu cựa quậy. Dấu này nói gì?', 'A mother crab’s apron bulges and tiny legs wiggle through the gap. What does this clue say?'),
          pre: bi('chân nhỏ cựa dưới yếm', 'tiny legs under apron'),
          post: bi('đang mang cua con', 'carrying young crabs'),
          why: bi('Trứng đã nở thành các con cua tí hon, chúng ở lại dưới yếm mẹ thêm một thời gian trước khi xuống bùn.', 'The eggs have hatched into tiny crabs that stay under the mother’s apron before heading into the mud.'),
          opts: [
            bi('Cua mẹ đang mang lứa cua con dưới yếm', 'The mother is carrying hatched young'),
            bi('Cua mẹ đang kẹp giấu mồi ăn dần', 'The mother is hiding prey to eat later'),
            bi('Cua mẹ mọc thêm nhiều chân mới', 'The mother grew extra walking legs')
          ]
        }
      ]
    }
  ];

  var NEED = 4;

  function setBi(el, t) {
    while (el.firstChild) el.removeChild(el.firstChild);
    var v = document.createElement('span'); v.className = 'vi'; v.textContent = t.vi;
    var e = document.createElement('span'); e.className = 'en'; e.textContent = t.en;
    el.appendChild(v); el.appendChild(e);
  }

  function make(host, ctx) {
    var done = typeof ctx === 'function' ? ctx : (ctx && ctx.done);
    var gi = 0, ci = 0;
    var right = [{}, {}], locked = [{}, {}], finished = {};

    var rootEl = document.createElement('div');
    rootEl.className = 'crab-lab';

    var modeBar = document.createElement('div');
    modeBar.className = 'kl-btn-row';
    modeBar.setAttribute('data-role', 'mode');
    var modeBtns = GAMES.map(function (g, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'kl-btn';
      b.setAttribute('data-value', String(i));
      setBi(b, g.name);
      b.addEventListener('click', function () { gi = i; ci = 0; render(false); });
      modeBar.appendChild(b);
      return b;
    });

    var caseBar = document.createElement('div');
    caseBar.className = 'kl-btn-row';
    caseBar.setAttribute('data-role', 'case');
    var caseBtns = [0, 1, 2, 3, 4, 5].map(function (i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'kl-btn';
      b.setAttribute('data-value', String(i));
      setBi(b, bi('Ca ' + (i + 1), 'Case ' + (i + 1)));
      b.addEventListener('click', function () { ci = i; render(false); });
      caseBar.appendChild(b);
      return b;
    });

    var askEl = document.createElement('p');
    var picEl = document.createElement('div');
    picEl.setAttribute('data-role', 'picture');

    var pickBar = document.createElement('div');
    pickBar.className = 'kl-btn-row';
    pickBar.setAttribute('data-role', 'pick');
    var pickBtns = [0, 1, 2].map(function (i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'kl-btn';
      b.setAttribute('data-value', String(i));
      b.addEventListener('click', function () { handlePick(i); });
      pickBar.appendChild(b);
      return b;
    });

    var msgEl = document.createElement('p');
    msgEl.setAttribute('data-role', 'msg');

    rootEl.appendChild(modeBar);
    rootEl.appendChild(caseBar);
    rootEl.appendChild(askEl);
    rootEl.appendChild(picEl);
    rootEl.appendChild(pickBar);
    rootEl.appendChild(msgEl);
    host.appendChild(rootEl);

    function handlePick(choice) {
      var g = GAMES[gi], c = g.cases[ci], id = c.id;
      var R = right[gi], L = locked[gi];
      if (R[id] || L[id]) {
        setBi(msgEl, bi('Ca này đã hiện kết quả rồi. Con chọn ca khác nhé.', 'This case already showed its result. Pick another case.'));
        return;
      }
      var ok = choice === c.answer;
      var note = null;
      if (ok) {
        R[id] = true;
        var hadLock = Object.keys(L).length > 0;
        if (hadLock) {
          locked[gi] = {};
          note = bi('Ca từng đoán nhầm đã mở lại. ' + c.why.vi, 'Locked cases reopened. ' + c.why.en);
        }
        if (!finished[g.task] && Object.keys(R).length >= NEED) {
          finished[g.task] = true;
          if (typeof done === 'function') done(g.task);
        }
      } else {
        L[id] = true;
        var allDone = g.cases.every(function (x) { return R[x.id] || L[x.id]; });
        if (allDone && Object.keys(R).length < NEED) {
          locked[gi] = {};
          note = bi('Hết lượt, các ca nhầm đã mở lại, con bấm thử lại. ' + c.why.vi, 'All tried — locked cases reopened, try again. ' + c.why.en);
        }
      }
      render(true, note || c.why);
    }

    function render(showResult, customMsg) {
      var g = GAMES[gi], c = g.cases[ci], R = right[gi], L = locked[gi];
      modeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === gi ? 'true' : 'false'); });
      caseBtns.forEach(function (b, i) {
        var cid = g.cases[i].id;
        b.setAttribute('aria-pressed', i === ci ? 'true' : 'false');
        b.setAttribute('data-mark', R[cid] ? 'ok' : (L[cid] ? 'lock' : ''));
      });
      setBi(askEl, c.ask);
      pickBtns.forEach(function (b, i) { setBi(b, c.opts[i]); });
      var revealed = showResult || !!R[c.id] || !!L[c.id];
      picEl.innerHTML = g.draw(c, revealed);
      if (customMsg) {
        setBi(msgEl, customMsg);
      } else if (R[c.id] || L[c.id]) {
        setBi(msgEl, bi('Ca này đã hiện kết quả rồi. ' + c.why.vi, 'Result already shown. ' + c.why.en));
      } else {
        setBi(msgEl, bi('Chọn một phương án trước khi xem kết quả.', 'Pick one option before seeing the result.'));
      }
    }

    render(false);
    return { GAMES: GAMES, NEED: NEED };
  }

  make.model = { GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-paddy-crab/lab', make);
})(typeof window !== 'undefined' ? window : globalThis);
