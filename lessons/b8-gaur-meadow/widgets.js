/* Widget for b8-gaur-meadow: (1) whether young grass on a supposed gaur meadow becomes less,
 * stays about the same, or becomes more after one change from a sample meadow (herd visits
 * 10 days, leaves 30 days, steady rain); (2) how six meadow organisms get their food (makes
 * own food, eats plants, eats other animals).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|km|ha|kg|ngày|tuần|tháng|năm|câu|con|ô|ly|gốc)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|km|ha|kg|days?|weeks?|months?|years?|cases?|plots?|glasses?|bases?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    GREEN = '#15803d', FOREST = '#166534', LEAF = '#22c55e', LIME = '#84cc16',
    BROWN = '#5c3a21', HUMP = '#432818', HORN = '#fef08a', SOCK = '#f8fafc',
    GROUND = '#d6b38c', ROOT = '#92400e',
    RED = '#dc2626', ORANGE = '#ea580c', AMBER = '#d97706', SUN = '#facc15';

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
  function oval(cx, cy, rx, ry, fill, stroke, deg) {
    var tr = deg ? ' transform="rotate(' + r1(deg) + ' ' + r1(cx) + ' ' + r1(cy) + ')"' : '';
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) +
      '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + tr + '/>';
  }
  function poly(pts, fill, stroke, sw) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.3) + '" stroke-linejoin="round"' : '') + '/>';
  }

  /** Gaur side view: dark brown body, high shoulder hump, pale yellow curved horns, 4 white lower legs. */
  function gaur(cx, cy, s, flip) {
    var k = s || 1, dir = flip ? -1 : 1;
    var out = '<g transform="translate(' + r1(cx) + ',' + r1(cy) + ') scale(' + r1(dir * k) + ',' + r1(k) + ')">';
    /* Tail */
    out += path('M-26,-2 Q-34,4 -32,14', BROWN, 2.5, ' stroke-linecap="round"');
    /* Back and front upper legs + white stockings */
    [-20, -10, 8, 18].forEach(function (lx) {
      out += rect(lx - 3, 10, 6, 11, BROWN, LINE, 1, 1);
      out += rect(lx - 3, 20, 6, 9, SOCK, LINE, 1, 1);
    });
    /* Body & high shoulder hump */
    out += oval(0, 0, 28, 15, BROWN, LINE);
    out += '<path d="M-6,-13 Q8,-26 20,-10 Z" fill="' + HUMP + '" stroke="' + LINE + '" stroke-width="1.2"/>';
    /* Head & curved pale yellow horns */
    out += oval(28, -5, 10, 8, BROWN, LINE, 12);
    out += path('M26,-11 Q30,-25 40,-18', HORN, 3.6, ' stroke-linecap="round"');
    out += path('M23,-11 Q19,-23 28,-20', HORN, 3, ' stroke-linecap="round"');
    out += dot(31, -7, 1.4, '#ffffff');
    out += '</g>';
    return out;
  }

  function grassTuft(x, y, h, col) {
    var c = col || GREEN;
    return path('M' + r1(x) + ',' + r1(y) + ' L' + r1(x - 4) + ',' + r1(y - h) +
      ' M' + r1(x) + ',' + r1(y) + ' L' + r1(x + 1) + ',' + r1(y - h - 3) +
      ' M' + r1(x) + ',' + r1(y) + ' L' + r1(x + 6) + ',' + r1(y - h + 2),
      c, 2.6, ' stroke-linecap="round"');
  }

  function grassBand(x1, x2, y, h, n, col) {
    var out = '', count = n || 5;
    for (var i = 0; i < count; i++) {
      var x = x1 + (count === 1 ? 0 : i * (x2 - x1) / (count - 1));
      out += grassTuft(x, y, h, col);
    }
    return out;
  }

  function rootsBand(x1, x2, y, n) {
    var out = '', count = n || 4;
    for (var i = 0; i < count; i++) {
      var x = x1 + (count === 1 ? 0 : i * (x2 - x1) / (count - 1));
      out += path('M' + r1(x) + ',' + r1(y) + ' L' + r1(x - 5) + ',' + r1(y + 12) +
        ' M' + r1(x) + ',' + r1(y) + ' L' + r1(x + 5) + ',' + r1(y + 13),
        ROOT, 1.8, ' stroke-linecap="round"');
    }
    return out;
  }

  function forestTree(cx, baseY, s) {
    var k = s || 1;
    return rect(cx - 4 * k, baseY - 22 * k, 8 * k, 22 * k, ROOT, LINE, 1.2, 1) +
      dot(cx - 10 * k, baseY - 28 * k, 13 * k, FOREST, LINE) +
      dot(cx + 10 * k, baseY - 28 * k, 13 * k, FOREST, LINE) +
      dot(cx, baseY - 38 * k, 15 * k, GREEN, LINE);
  }

  function sunDisk(cx, cy, r) {
    return dot(cx, cy, r || 12, SUN, AMBER);
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Less or more young grass? Answers: [1, 0, 0, 2, 2, 1] ---------- */
  var GRASS_OPTS = [
    q('Ít hơn', 'Less'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn', 'More')
  ];
  function gCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'grass', kind: kind, tag: tag, keys: [0, 1, 2], opts: GRASS_OPTS, answer: answer, ask: ask, why: why };
  }
  var MEADOW_CASES = [
    gCase('g1', 'sign', q('sơn lại bảng tên', 'repaint the sign'), 1,
      q('Giả sử trảng mẫu có đàn bò ghé 10 ngày rồi đi 30 ngày, mưa vừa đủ. Nếu kiểm lâm sơn lại tấm bảng tên trảng ở bìa rừng, sau vài tháng cỏ non ra sao?',
        'Suppose a sample meadow has gaur for 10 days, then 30 days away, with steady rain. If rangers repaint the meadow sign at the edge, how is young grass months later?'),
      q('Sơn lại tấm bảng ở bìa rừng không đụng tới lá cỏ, nước hay nắng, nên cỏ non gần như vẫn thế.',
        'Repainting an edge sign touches neither blades, water nor sunlight, so young grass stays about the same.')),
    gCase('g2', 'stay', q('đàn ở lì ăn suốt', 'herd stays non-stop'), 0,
      q('Giả sử mưa vẫn vừa đủ như trảng mẫu, nhưng đàn bò ở lì trên trảng, tháng nào cũng ăn suốt không rời đi. Sau vài tháng, cỏ non ra sao?',
        'Suppose rain stays steady, yet the herd stays on the meadow and grazes every day without leaving. Months later, how is young grass?'),
      q('Lá non vừa nhú đã bị gặm nên cỏ thiếu lá quang hợp, phần chất nuôi ở gốc cạn dần và cỏ non ít hơn hẳn.',
        'New shoots are eaten as soon as they sprout, leaving too little leaf for photosynthesis so young grass drops sharply.')),
    gCase('g3', 'drought', q('nắng hạn đất khô', 'long dry spell'), 0,
      q('Giả sử nhịp ghé của đàn bò vẫn như trảng mẫu, nhưng nắng hạn kéo dài nhiều tuần làm đất trảng khô cứng. Sau vài tháng, cỏ non ra sao?',
        'Suppose the herd keeps its usual visits, yet a long dry spell leaves the meadow soil hard and dry. Months later, how is young grass?'),
      q('Thiếu nước làm rễ không hút đủ ẩm cho quang hợp và đâm chồi mới, nên cỏ non trên trảng ít hơn.',
        'Without enough water, roots cannot fuel photosynthesis and new shoots, so young grass becomes less.')),
    gCase('g4', 'late', q('quay lại trễ 1 tuần', 'returns 1 week late'), 2,
      q('Giả sử mưa vẫn vừa đủ như trảng mẫu, nhưng đàn bò quay lại trảng trễ hơn một tuần so với mọi khi. Sau vài tháng, cỏ non ra sao?',
        'Suppose rain stays steady, yet the herd returns to the meadow one week later than usual. Months later, how is young grass?'),
      q('Thêm một tuần nghỉ giúp lá còn sót quang hợp lâu hơn và gốc đẩy ra thêm nhiều cỏ non hơn.',
        'An extra week of rest lets leftover blades photosynthesize longer, so roots push up more young grass.')),
    gCase('g5', 'rain', q('mưa đều không ngập', 'steady rain, drained'), 2,
      q('Giả sử nhịp ghé của đàn bò vẫn như trảng mẫu, nhưng mưa xuống đều hơn mà đất trảng không bị ngập úng. Sau vài tháng, cỏ non ra sao?',
        'Suppose the herd keeps its usual visits, while rain falls more evenly without waterlogging the soil. Months later, how is young grass?'),
      q('Đủ ẩm đều và đất thoáng giúp rễ hút nước tốt, cỏ quang hợp mạnh nên cỏ non mọc nhiều hơn.',
        'Even moisture in drained soil helps roots take up water and blades photosynthesize, giving more young grass.')),
    gCase('g6', 'camera', q('gắn máy ảnh thân cây', 'camera on tree trunk'), 1,
      q('Giả sử trảng mẫu có đàn bò ghé 10 ngày rồi đi 30 ngày, mưa vừa đủ. Nếu gắn thêm máy ảnh tự chụp nhỏ lên thân cây mé trảng, sau vài tháng cỏ non ra sao?',
        'Suppose the sample meadow keeps its usual herd visits and rain. If a small camera trap is strapped onto a tree trunk at the edge, how is young grass months later?'),
      q('Chiếc máy ảnh nhỏ gắn trên thân cây không ăn cỏ hay che nắng, nên cỏ non gần như vẫn thế.',
        'A small camera strapped to a trunk neither eats grass nor blocks sun, so young grass stays about the same.'))
  ];

  /* ---------- Game 2: How does it get food? Answers: [0, 2, 2, 1, 1, 0] ---------- */
  var FOOD_OPTS = [
    q('Tự quang hợp', 'Makes own food'),
    q('Ăn cây cỏ', 'Eats plants'),
    q('Ăn thịt con khác', 'Eats other animals')
  ];
  function fCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'food', kind: kind, tag: tag, keys: [0, 1, 2], opts: FOOD_OPTS, answer: answer, ask: ask, why: why };
  }
  var FOOD_CASES = [
    fCase('f1', 'bamboo', q('bụi tre non', 'young bamboo'), 0,
      q('Bụi tre non mọc thành hàng ở mé rừng sát trảng cỏ. Nó lấy thức ăn theo kiểu nào?',
        'A clump of young bamboo grows along the forest edge beside the meadow. How does it get food?'),
      q('Tre là thực vật xanh tự quang hợp nhờ ánh nắng và nước, nên là sinh vật sản xuất.',
        'Bamboo is a green plant that photosynthesizes using sunlight and water, making it a producer.')),
    fCase('f2', 'leopard', q('báo hoa mai', 'leopard'), 2,
      q('Báo hoa mai rình nai con ra bìa trảng lúc trời sáng sớm. Nó lấy thức ăn theo kiểu nào?',
        'A leopard stalks a young deer at the meadow edge at dawn. How does it get food?'),
      q('Báo hoa mai săn nai làm mồi, thuộc nhóm sinh vật tiêu thụ ăn thịt con khác.',
        'A leopard hunts deer for prey, so it is a consumer that eats other animals.')),
    fCase('f3', 'falcon', q('chim cắt bắt chuột', 'falcon & mouse'), 2,
      q('Chim cắt liệng trên cao rồi sà xuống bắt chuột đồng giữa trảng. Nó lấy thức ăn theo kiểu nào?',
        'A falcon circles above the meadow and dives to catch a field mouse. How does it get food?'),
      q('Chim cắt bắt chuột đồng làm mồi nên thuộc nhóm ăn thịt con khác.',
        'The falcon hunts field mice for food, so it eats other animals.')),
    fCase('f4', 'deer', q('nai gặm cỏ', 'grazing deer'), 1,
      q('Con nai bước ra trảng gặm cỏ non lúc trời sẩm tối. Nó lấy thức ăn theo kiểu nào?',
        'A deer steps onto the meadow to graze young grass at dusk. How does it get food?'),
      q('Nai gặm lá cỏ non để sống, là sinh vật tiêu thụ ăn cây cỏ.',
        'Deer feed on young grass blades, so they eat plants.')),
    fCase('f5', 'hopper', q('cào cào nhai lá', 'grasshopper'), 1,
      q('Con cào cào đậu trên ngọn cỏ xanh nhai từng miếng lá non. Nó lấy thức ăn theo kiểu nào?',
        'A grasshopper perches on a green blade chewing young leaves. How does it get food?'),
      q('Cào cào ăn lá cỏ trực tiếp nên thuộc nhóm sinh vật tiêu thụ ăn cây cỏ.',
        'Grasshoppers chew grass blades directly, so they eat plants.')),
    fCase('f6', 'lily', q('bông súng bàu nước', 'pond water lily'), 0,
      q('Bông súng có lá xanh tròn nổi trên mặt bàu nước cạnh trảng cỏ. Nó lấy thức ăn theo kiểu nào?',
        'A water lily spreads round green leaves across a pond beside the meadow. How does it get food?'),
      q('Bông súng là thực vật xanh hứng ánh nắng để tự quang hợp, là sinh vật sản xuất.',
        'Water lilies are green plants that use sunlight to make their own food by photosynthesis.'))
  ];

  var GAMES = [
    {
      id: 'grass', task: 'b8do-t1',
      name: q('Sau vài tháng, cỏ non ít hay nhiều?', 'Less or more young grass?'),
      rule: q('Mỗi câu giả sử đổi một chi tiết so với trảng mẫu (đàn bò ghé 10 ngày rồi đi 30 ngày, mưa vừa đủ). Con đoán cỏ non sau vài tháng đổi ra sao.',
        'Each case changes one thing from a supposed sample meadow (herd stays 10 days, leaves 30 days, steady rain). Guess how young grass changes months later.'),
      cases: MEADOW_CASES
    },
    {
      id: 'food', task: 'b8do-t2',
      name: q('Ở trảng cỏ, nó lấy thức ăn kiểu nào?', 'How does it get food?'),
      rule: q('Quan sát từng sinh vật quanh trảng cỏ rồi chọn đúng kiểu lấy thức ăn của nó.',
        'Look at each organism around the meadow and pick how it gets its food.'),
      cases: FOOD_CASES
    }
  ];

  var NEED = 4;

  function drawGrassEvent(kind) {
    var bg = kind === 'drought' ? '#fef3c7' : SKY;
    var s = rect(18, 18, 164, 144, bg, LINE, 2, 10) +
      rect(20, 126, 160, 34, GROUND, null, 0, 6);
    if (kind === 'sign') {
      s += grassBand(34, 118, 128, 16, 4, GREEN) +
        rect(134, 96, 6, 32, ROOT, LINE, 1) +
        rect(116, 70, 42, 26, '#38bdf8', LINE, 1.8, 4) +
        rect(154, 86, 14, 8, ORANGE, LINE, 1.2, 2);
    } else if (kind === 'stay') {
      s += grassBand(32, 164, 128, 8, 5, LIME) +
        gaur(76, 104, 0.72) + gaur(138, 106, 0.68, true) +
        dot(100, 44, 13, '#ffffff', RED) +
        path('M100,44 V35 M100,44 L107,48', RED, 2.2);
    } else if (kind === 'drought') {
      s += sunDisk(100, 48, 18) +
        grassBand(36, 162, 128, 9, 5, AMBER) +
        path('M48,140 L64,148 L56,156 M124,138 L142,147 L132,155', ROOT, 2);
    } else if (kind === 'late') {
      s += grassBand(32, 164, 128, 22, 6, GREEN) +
        gaur(66, 98, 0.68) +
        KL.svg.arrow(102, 86, 158, 86, ORANGE, 4.2);
    } else if (kind === 'rain') {
      s += oval(92, 42, 32, 13, '#cbd5e1', SLATE) + oval(118, 46, 24, 11, '#cbd5e1', SLATE) +
        path('M74,60 L68,78 M98,60 L92,78 M122,60 L116,78', SURF, 2.6, ' stroke-linecap="round"') +
        grassBand(32, 164, 128, 24, 6, GREEN);
    } else if (kind === 'camera') {
      s += grassBand(32, 116, 128, 16, 4, GREEN) +
        forestTree(150, 128, 1.15) +
        rect(126, 86, 20, 16, '#475569', LINE, 1.4, 3) +
        dot(133, 94, 4, '#cbd5e1', LINE);
    }
    return s;
  }

  function drawFoodEvent(kind) {
    var bg = kind === 'lily' ? '#e0f2fe' : SKY;
    var s = rect(18, 18, 164, 144, bg, LINE, 2, 10);
    if (kind === 'lily') {
      s += rect(20, 96, 160, 64, WATER, null, 0, 6) +
        sunDisk(46, 44, 12) +
        oval(86, 118, 30, 9, GREEN, LINE) + oval(134, 124, 24, 8, LEAF, LINE) +
        poly('96,112 104,90 112,112', '#f43f5e', LINE, 1.2) +
        poly('86,112 96,96 104,112', '#fda4af', LINE, 1.2) +
        poly('104,112 114,96 122,112', '#fda4af', LINE, 1.2);
      return s;
    }
    s += rect(20, 126, 160, 34, GROUND, null, 0, 6);
    if (kind === 'bamboo') {
      s += sunDisk(44, 42, 11) +
        rect(74, 52, 9, 76, LEAF, LINE, 1.2, 2) +
        rect(96, 44, 10, 84, GREEN, LINE, 1.2, 2) +
        rect(120, 58, 9, 70, LEAF, LINE, 1.2, 2) +
        oval(64, 72, 12, 4, FOREST) + oval(114, 62, 12, 4, FOREST) + oval(138, 78, 12, 4, FOREST);
    } else if (kind === 'leopard') {
      s += oval(78, 106, 22, 11, '#f59e0b', LINE) + dot(104, 100, 8, '#f59e0b', LINE) +
        dot(70, 104, 2, INK) + dot(80, 109, 2, INK) + dot(88, 102, 2, INK) +
        rect(64, 114, 5, 14, '#f59e0b', LINE, 1) + rect(88, 114, 5, 14, '#f59e0b', LINE, 1) +
        oval(146, 110, 13, 8, '#b45309', LINE) + dot(156, 100, 6, '#b45309', LINE);
    } else if (kind === 'falcon') {
      s += '<path d="M52,66 Q82,38 102,66 Q122,38 152,66 Q122,74 102,78 Q82,74 52,66 Z" fill="#475569" stroke="' + LINE + '" stroke-width="1.3"/>' +
        oval(102, 118, 11, 6, SLATE, LINE) +
        path('M102,84 V106', ORANGE, 2.8, ' stroke-dasharray="4 3"');
    } else if (kind === 'deer') {
      s += grassBand(34, 162, 128, 16, 4, GREEN) +
        oval(92, 98, 20, 11, '#b45309', LINE) +
        rect(78, 108, 5, 20, '#b45309', LINE, 1) + rect(102, 108, 5, 20, '#b45309', LINE, 1) +
        path('M108,94 L124,116', '#b45309', 7, ' stroke-linecap="round"') +
        dot(126, 118, 6.5, '#b45309', LINE);
    } else if (kind === 'hopper') {
      s += path('M44,128 Q92,72 156,92', GREEN, 10, ' stroke-linecap="round"') +
        oval(102, 82, 16, 7, LIME, LINE) + dot(120, 79, 5.5, LIME, LINE) +
        path('M96,86 L86,68 L80,88', FOREST, 2.2);
    }
    return s;
  }

  function drawResult(c) {
    var ans = c.answer;
    var bg = c.game === 'grass' ? (ans === 2 ? '#f0fdf4' : ans === 0 ? '#fef2f2' : '#ffffff')
      : (ans === 0 ? '#f0fdf4' : ans === 1 ? '#fefce8' : '#fef2f2');
    var bd = c.game === 'grass' ? (ans === 2 ? GREEN : ans === 0 ? RED : LINE)
      : (ans === 0 ? GREEN : ans === 1 ? AMBER : RED);
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10);
    if (c.game === 'grass') {
      s += rect(226, 126, 154, 34, GROUND, null, 0, 6);
      if (ans === 2) {
        s += grassBand(240, 336, 128, 34, 5, GREEN) +
          KL.svg.arrow(356, 114, 356, 54, GREEN, 5) + checkMark(356, 142);
      } else if (ans === 1) {
        s += grassBand(240, 326, 128, 18, 4, GREEN) +
          path('M338,76 H370 M338,92 H370', BLUE, 4.5, ' stroke-linecap="round"');
      } else {
        s += grassBand(240, 336, 128, 7, 5, AMBER) +
          KL.svg.arrow(356, 54, 356, 114, RED, 5) + crossMark(356, 142, 7);
      }
    } else {
      if (ans === 0) {
        s += sunDisk(264, 56, 16) + KL.svg.arrow(288, 66, 320, 88, AMBER, 4) +
          rect(226, 126, 154, 34, GROUND, null, 0, 6) +
          grassBand(294, 356, 128, 32, 3, GREEN);
      } else if (ans === 1) {
        s += rect(226, 126, 154, 34, GROUND, null, 0, 6) +
          grassBand(244, 286, 128, 24, 3, GREEN) +
          KL.svg.arrow(294, 100, 322, 100, GREEN, 4) +
          oval(348, 102, 18, 11, '#b45309', LINE) + dot(366, 94, 6, '#b45309', LINE);
      } else {
        s += oval(264, 106, 15, 9, SLATE, LINE) +
          KL.svg.arrow(286, 102, 316, 102, RED, 4) +
          oval(344, 100, 20, 11, '#f59e0b', LINE) + dot(364, 92, 7, '#f59e0b', LINE);
      }
    }
    return s + '</g>';
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    s += (c.game === 'grass' ? drawGrassEvent(c.kind) : drawFoodEvent(c.kind)) +
      KL.svg.arrow(188, 90, 218, 90, SURF, 5);
    if (!done) {
      s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
    } else {
      s += drawResult(c);
    }
    s += KL.svg.t(200, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-gaur-meadow-w', '.b8do .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8do .wk-seg{flex-wrap:wrap}.b8do .wk-seg button{min-height:46px;min-width:48px}.b8do .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8do'), redraw = [];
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
    marks: marks, MEADOW_CASES: MEADOW_CASES, FOOD_CASES: FOOD_CASES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, poly: poly,
      gaur: gaur, grassTuft: grassTuft, grassBand: grassBand, rootsBand: rootsBand,
      forestTree: forestTree, sunDisk: sunDisk, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-gaur-meadow/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
