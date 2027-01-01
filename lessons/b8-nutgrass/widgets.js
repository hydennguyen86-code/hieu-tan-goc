/* Widget for b8-nutgrass: (1) whether a supposed sample plot (20 nutgrass plants, slightly dry
 * soil, half-day sun) makes fewer new tubers, about the same, or more new tubers after one change:
 * repainting the fence post, covering with thick straw mulch, planting broad-canopy beans to shade
 * most sun, removing a shade tarp for full-day sun, watering evenly to keep soil moist, swapping
 * the bed nameplate; (2) identifying the ecological relationship between two organisms (competition,
 * one eating the other, or both benefiting): nutgrass and corn sharing scarce minerals, butterfly
 * sipping nectar and pollinating, root-nodule bacteria in bean roots, buffalo grazing grass,
 * caterpillar eating cabbage leaf, two overcrowded vegetable rows shading each other.
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|km|câu|cây|củ|chậu|ngày|tuần|tháng|năm|phút|bầu|ô|lá|gốc)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|km|cases?|plants?|tubers?|pots?|days?|weeks?|months?|years?|minutes?|balls?|squares?|leaves?|bases?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', SOIL = '#d6b38c', SOIL_DARK = '#92400e', SOIL_WET = '#a67c52',
    NUT_DARK = '#166534', NUT_LEAF = '#15803d',
    TUBER = '#6b3410', TUBER_LINE = '#451a03', RHIZ = '#c2410c',
    CORN = '#65a30d', CORN_LIGHT = '#84cc16',
    STRAW = '#eab308', STRAW_DARK = '#a16207',
    SUN = '#facc15', SUN_RAY = '#f59e0b',
    BLUE = '#0284c7', WATER = '#38bdf8', RED = '#dc2626', GREEN = '#16a34a', AMBER = '#d97706';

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

  /** Soil strip with surface line */
  function soilStrip(x, y, w, h, wet) {
    return rect(x, y, w, h, wet ? SOIL_WET : SOIL, null, 0, 4) +
      path('M' + r1(x) + ',' + r1(y) + ' H' + r1(x + w), SOIL_DARK, 2);
  }

  /** Dark-green narrow pointed nutgrass tuft at ground (gx, gy), optional underground tuber */
  function nutgrassPlant(gx, gy, s, opts) {
    var k = s || 1, o = opts || {}, out = '';
    if (!o.noTop) {
      out += path(
        'M' + r1(gx) + ',' + r1(gy) + ' Q' + r1(gx - 12 * k) + ',' + r1(gy - 18 * k) + ' ' + r1(gx - 18 * k) + ',' + r1(gy - 28 * k) +
        ' M' + r1(gx) + ',' + r1(gy) + ' Q' + r1(gx - 5 * k) + ',' + r1(gy - 24 * k) + ' ' + r1(gx - 6 * k) + ',' + r1(gy - 38 * k) +
        ' M' + r1(gx) + ',' + r1(gy) + ' Q' + r1(gx + 4 * k) + ',' + r1(gy - 24 * k) + ' ' + r1(gx + 7 * k) + ',' + r1(gy - 36 * k) +
        ' M' + r1(gx) + ',' + r1(gy) + ' Q' + r1(gx + 12 * k) + ',' + r1(gy - 16 * k) + ' ' + r1(gx + 18 * k) + ',' + r1(gy - 25 * k),
        NUT_DARK, r1(2.8 * k), ' stroke-linecap="round"'
      );
      if (o.sprout) {
        out = path(
          'M' + r1(gx) + ',' + r1(gy) + ' Q' + r1(gx - 5 * k) + ',' + r1(gy - 10 * k) + ' ' + r1(gx - 7 * k) + ',' + r1(gy - 16 * k) +
          ' M' + r1(gx) + ',' + r1(gy) + ' Q' + r1(gx + 5 * k) + ',' + r1(gy - 10 * k) + ' ' + r1(gx + 7 * k) + ',' + r1(gy - 15 * k),
          NUT_LEAF, r1(2.4 * k), ' stroke-linecap="round"'
        );
      }
    }
    if (o.tuber !== false) {
      var ty = gy + (o.depth || 20) * k;
      out += path('M' + r1(gx) + ',' + r1(gy) + ' V' + r1(ty - 4 * k), RHIZ, r1(1.9 * k));
      out += tuberOval(gx, ty, k);
    }
    return out;
  }

  /** Underground dark-brown nutgrass tuber with fine roots */
  function tuberOval(cx, cy, s) {
    var k = s || 1;
    return oval(cx, cy, 7.5 * k, 5.2 * k, TUBER, TUBER_LINE, 10) +
      path('M' + r1(cx - 3 * k) + ',' + r1(cy + 4.5 * k) + ' L' + r1(cx - 5 * k) + ',' + r1(cy + 10 * k) +
        ' M' + r1(cx + 2 * k) + ',' + r1(cy + 4.8 * k) + ' L' + r1(cx + 4 * k) + ',' + r1(cy + 10 * k),
        SOIL_DARK, r1(1.1 * k), ' stroke-linecap="round"');
  }

  /** Thin orange-brown underground rhizome chain connecting tubers */
  function rhizomeLink(x1, y1, x2, y2, s) {
    var k = s || 1, mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + 5 * k;
    return path('M' + r1(x1) + ',' + r1(y1) + ' Q' + r1(mx) + ',' + r1(my) + ' ' + r1(x2) + ',' + r1(y2),
      RHIZ, r1(2.1 * k), ' stroke-linecap="round"');
  }

  /** Tall light-green corn stalk at ground (gx, gy) */
  function cornPlant(gx, gy, s, withRoots) {
    var k = s || 1;
    var out = path('M' + r1(gx) + ',' + r1(gy) + ' V' + r1(gy - 56 * k), CORN, r1(4.2 * k), ' stroke-linecap="round"') +
      path('M' + r1(gx) + ',' + r1(gy - 16 * k) + ' Q' + r1(gx - 18 * k) + ',' + r1(gy - 22 * k) + ' ' + r1(gx - 24 * k) + ',' + r1(gy - 12 * k) +
        ' M' + r1(gx) + ',' + r1(gy - 28 * k) + ' Q' + r1(gx + 18 * k) + ',' + r1(gy - 34 * k) + ' ' + r1(gx + 25 * k) + ',' + r1(gy - 24 * k) +
        ' M' + r1(gx) + ',' + r1(gy - 40 * k) + ' Q' + r1(gx - 16 * k) + ',' + r1(gy - 48 * k) + ' ' + r1(gx - 22 * k) + ',' + r1(gy - 39 * k) +
        ' M' + r1(gx) + ',' + r1(gy - 46 * k) + ' Q' + r1(gx + 14 * k) + ',' + r1(gy - 54 * k) + ' ' + r1(gx + 20 * k) + ',' + r1(gy - 44 * k),
        CORN_LIGHT, r1(3.2 * k), ' stroke-linecap="round"') +
      oval(gx + 5 * k, gy - 26 * k, 3.6 * k, 7.5 * k, SUN, CORN, 16);
    if (withRoots) {
      out += path('M' + r1(gx) + ',' + r1(gy) + ' L' + r1(gx - 14 * k) + ',' + r1(gy + 22 * k) +
        ' M' + r1(gx) + ',' + r1(gy) + ' L' + r1(gx) + ',' + r1(gy + 26 * k) +
        ' M' + r1(gx) + ',' + r1(gy) + ' L' + r1(gx + 14 * k) + ',' + r1(gy + 22 * k),
        '#713f12', r1(1.8 * k), ' stroke-linecap="round"');
    }
    return out;
  }

  /** Broad-canopy bean / cover crop shading ground */
  function beanCanopy(gx, gy, s) {
    var k = s || 1;
    return path('M' + r1(gx) + ',' + r1(gy) + ' V' + r1(gy - 26 * k), '#15803d', r1(3.2 * k), ' stroke-linecap="round"') +
      oval(gx - 14 * k, gy - 26 * k, 14 * k, 8 * k, '#22c55e', LINE, -12) +
      oval(gx + 14 * k, gy - 26 * k, 14 * k, 8 * k, '#22c55e', LINE, 12) +
      oval(gx, gy - 32 * k, 15 * k, 9 * k, '#4ade80', LINE);
  }

  /** Straw mulch layer (short yellow dashes) on ground */
  function strawMulch(x, y, w, h) {
    var out = rect(x, y, w, h, '#fef08a', STRAW_DARK, 1.4, 3);
    for (var px = x + 6; px < x + w - 8; px += 14) {
      out += path('M' + r1(px) + ',' + r1(y + h * 0.35) + ' L' + r1(px + 9) + ',' + r1(y + h * 0.35), STRAW_DARK, 1.6, ' stroke-linecap="round"') +
        path('M' + r1(px + 3) + ',' + r1(y + h * 0.72) + ' L' + r1(px + 11) + ',' + r1(y + h * 0.72), STRAW, 1.8, ' stroke-linecap="round"');
    }
    return out;
  }

  /** Sun circle with rays */
  function sunIcon(cx, cy, r) {
    var out = dot(cx, cy, r, SUN, SUN_RAY);
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      out += path('M' + r1(cx + Math.cos(a) * (r + 3)) + ',' + r1(cy + Math.sin(a) * (r + 3)) +
        ' L' + r1(cx + Math.cos(a) * (r + 8)) + ',' + r1(cy + Math.sin(a) * (r + 8)), SUN_RAY, 2, ' stroke-linecap="round"');
    }
    return out;
  }

  function waterDrop(cx, cy, s) {
    var k = s || 1;
    return '<path d="M' + r1(cx) + ',' + r1(cy - 8 * k) +
      ' Q' + r1(cx + 7 * k) + ',' + r1(cy + 2 * k) + ' ' + r1(cx) + ',' + r1(cy + 7 * k) +
      ' Q' + r1(cx - 7 * k) + ',' + r1(cy + 2 * k) + ' ' + r1(cx) + ',' + r1(cy - 8 * k) +
      ' Z" fill="' + WATER + '" stroke="' + BLUE + '" stroke-width="1.2"/>';
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: More or fewer new tubers next month? Answers: [1, 0, 0, 2, 2, 1] ---------- */
  var TUBER_OPTS = [
    q('Ít củ mới hơn', 'Fewer new tubers'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều củ mới hơn', 'More new tubers')
  ];
  function tCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'tuber', kind: kind, tag: tag, keys: [0, 1, 2], opts: TUBER_OPTS, answer: answer, ask: ask, why: why };
  }
  var TUBER_CASES = [
    tCase('g1', 'paintPost', q('sơn lại cọc rào', 'repaint fence post'), 1,
      q('Giả sử luống mẫu có 20 cây cỏ cú, đất hơi khô, nắng nửa ngày. Nếu chỉ sơn lại cọc hàng rào bên cạnh thì tháng sau củ mới ra sao?',
        'Suppose the sample bed has 20 nutgrass plants, slightly dry soil, and half-day sun. If you only repaint the fence post beside it, how do new tubers change next month?'),
      q('Màu sơn cọc rào không đổi ánh sáng, nước hay muối khoáng của cỏ cú, nên số củ mới gần như vẫn thế.',
        'Paint on a fence post changes neither light, water nor minerals for nutgrass, so new tubers stay about the same.')),
    tCase('g2', 'strawCover', q('phủ lớp rơm dày', 'thick straw mulch'), 0,
      q('Giả sử vẫn luống mẫu 20 cây cỏ cú ấy, người lớn phủ kín mặt đất một lớp rơm thật dày. Tháng sau củ mới ra sao?',
        'Suppose on that same 20-plant sample bed, an adult covers the soil with a thick layer of straw. How do new tubers change next month?'),
      q('Lớp rơm dày che mất ánh sáng khiến lá quang hợp kém và tạo ít chất dự trữ hơn, nên ít củ mới hơn.',
        'Thick straw blocks light so leaves photosynthesise less and store less food, giving fewer new tubers.')),
    tCase('g3', 'beanShade', q('trồng đậu tán rộng', 'broad-canopy beans'), 0,
      q('Giả sử vẫn luống mẫu 20 cây cỏ cú ấy, người lớn trồng thêm hàng đậu tán rộng che gần hết nắng. Tháng sau củ mới ra sao?',
        'Suppose on that same 20-plant bed, an adult grows broad-canopy beans that shade most of the sun. How do new tubers change next month?'),
      q('Tán đậu rộng che bớt nắng làm cỏ cú thiếu ánh sáng để quang hợp nuôi thân ngầm, nên ít củ mới hơn.',
        'Broad bean leaves shade out sunlight so nutgrass makes less food for its rhizomes, giving fewer new tubers.')),
    tCase('g4', 'removeTarp', q('gỡ bạt, nắng cả ngày', 'remove tarp, full sun'), 2,
      q('Giả sử vẫn luống mẫu 20 cây cỏ cú ấy, người lớn gỡ bỏ tấm bạt che khiến luống nhận nắng cả ngày. Tháng sau củ mới ra sao?',
        'Suppose on that same 20-plant bed, an adult removes the shade tarp so the bed gets full-day sun. How do new tubers change next month?'),
      q('Có thêm nhiều ánh sáng giúp lá cỏ cú quang hợp mạnh và dồn chất dự trữ xuống thân ngầm, nên nhiều củ mới hơn.',
        'More sunlight lets nutgrass photosynthesise faster and send more stored food to rhizomes, making more new tubers.')),
    tCase('g5', 'waterMoist', q('tưới đều giữ đất ẩm', 'water evenly, moist soil'), 2,
      q('Giả sử vẫn luống mẫu 20 cây cỏ cú đất hơi khô ấy, người lớn tưới nước đều mỗi ngày giữ đất ẩm. Tháng sau củ mới ra sao?',
        'Suppose on that same slightly dry 20-plant bed, an adult waters evenly each day to keep soil moist. How do new tubers change next month?'),
      q('Đủ nước giúp rễ hút thêm muối khoáng và lá quang hợp tốt hơn, tạo thêm chất dự trữ nên nhiều củ mới hơn.',
        'Steady water helps roots take up minerals and leaves photosynthesise well, storing more food for more new tubers.')),
    tCase('g6', 'swapSign', q('đổi bảng tên luống', 'swap bed nameplate'), 1,
      q('Giả sử vẫn luống mẫu 20 cây cỏ cú ấy, người ta chỉ thay tấm bảng tên gắn ở đầu luống. Tháng sau củ mới ra sao?',
        'Suppose on that same 20-plant bed, someone only swaps the small nameplate at the end of the bed. How do new tubers change next month?'),
      q('Đổi bảng tên không đổi nhân tố vô sinh hay hữu sinh nào quanh bụi cỏ, nên số củ mới gần như vẫn thế.',
        'Swapping a nameplate alters no abiotic or biotic factor around the weeds, so new tubers stay about the same.'))
  ];

  /* ---------- Game 2: What are the two sides doing? Answers: [0, 2, 2, 1, 1, 0] ---------- */
  var REL_OPTS = [
    q('A: Cạnh tranh', 'A: Competition'),
    q('B: Bên này ăn bên kia', 'B: One eats the other'),
    q('C: Cả hai cùng lợi', 'C: Both benefit')
  ];
  function rCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'rel', kind: kind, tag: tag, keys: [0, 1, 2], opts: REL_OPTS, answer: answer, ask: ask, why: why };
  }
  var REL_CASES = [
    rCase('r1', 'nutCorn', q('cỏ cú và cây bắp', 'nutgrass and corn'), 0,
      q('Cỏ cú mọc dày quanh gốc cây bắp trên mảnh đất ít muối khoáng, cả hai cùng hút chung nguồn nước và muối khoáng. Hai bên đang làm gì nhau?',
        'Nutgrass crowds around corn in mineral-poor soil, both drawing from the same water and minerals. What are they doing?'),
      q('Cỏ cú và cây bắp cùng giành nguồn nước, muối khoáng có hạn nên đây là quan hệ cạnh tranh (Ý A).',
        'Nutgrass and corn vie for the same scarce water and minerals, which is competition (Choice A).')),
    rCase('r2', 'beeFlower', q('bướm và hoa cải', 'butterfly and flower'), 2,
      q('Bướm hút mật ngọt từ hoa cải, đồng thời mang hạt phấn dính trên thân giúp hoa thụ phấn. Hai bên đang làm gì nhau?',
        'A butterfly sips sweet nectar from a mustard flower while carrying pollen that helps the flower pollinate. What are they doing?'),
      q('Bướm có thức ăn còn hoa được thụ phấn để kết hạt, nên cả hai cùng có lợi (Ý C).',
        'The butterfly gets food and the flower gets pollinated to set seed, so both benefit (Choice C).')),
    rCase('r3', 'beanNodule', q('vi khuẩn nốt sần và đậu', 'nodule bacteria and bean'), 2,
      q('Vi khuẩn sống trong nốt sần rễ cây đậu nhận chất hữu cơ từ cây, đổi lại cung cấp nguồn đạm cho cây đậu. Hai bên đang làm gì nhau?',
        'Bacteria inside bean root nodules receive organic food from the plant and supply nitrogen in return. What are they doing?'),
      q('Cây đậu nuôi vi khuẩn, còn vi khuẩn giúp cây có thêm chất đạm nên cả hai cùng lợi (Ý C).',
        'The bean feeds the bacteria while the bacteria supply nitrogen, so both benefit (Choice C).')),
    rCase('r4', 'buffaloGrass', q('trâu ăn cỏ ngoài đồng', 'buffalo grazing grass'), 1,
      q('Con trâu gặm những bụi cỏ tươi ngoài đồng để lấy thức ăn nuôi cơ thể. Hai bên đang làm gì nhau?',
        'A buffalo grazes fresh grass tufts in a pasture for food. What are the two sides doing?'),
      q('Trâu dùng cỏ làm thức ăn nên đây là quan hệ bên này ăn bên kia (Ý B).',
        'The buffalo feeds on the grass, so this is one side eating the other (Choice B).')),
    rCase('r5', 'wormCabbage', q('sâu ăn lá cải', 'caterpillar on cabbage'), 1,
      q('Con sâu xanh cắn ăn những lá cải non trên luống rau để lớn lên. Hai bên đang làm gì nhau?',
        'A green caterpillar chews young cabbage leaves on a garden bed to grow. What are the two sides doing?'),
      q('Sâu ăn trực tiếp lá cây cải nên đây là quan hệ bên này ăn bên kia (Ý B).',
        'The caterpillar directly eats the cabbage leaf, so one eats the other (Choice B).')),
    rCase('r6', 'denseVeg', q('hai hàng rau trồng quá dày', 'two overcrowded veg rows'), 0,
      q('Hai hàng rau trồng quá sát nhau khiến lá đan kín, che mất ánh nắng và giành nhau nước tưới. Hai bên đang làm gì nhau?',
        'Two vegetable rows planted too close crowd together, shading each other and drawing the same water. What are they doing?'),
      q('Các cây rau cùng giành ánh sáng và nước tưới trong chỗ hẹp nên chúng đang cạnh tranh nhau (Ý A).',
        'The crowded plants vie for the same light and water in tight space, which is competition (Choice A).'))
  ];

  var GAMES = [
    {
      id: 'tuber', task: 'b8tb-t1',
      name: q('Tháng sau thêm nhiều củ hay ít?', 'More or fewer new tubers?'),
      rule: q('Mỗi câu giả sử đổi một chi tiết từ luống mẫu (20 cây cỏ cú, đất hơi khô, nắng nửa ngày). Con đoán số củ mới tháng sau đổi ra sao.',
        'Each case changes one detail on a supposed sample bed (20 nutgrass plants, slightly dry soil, half-day sun). Guess how new tubers change next month.'),
      cases: TUBER_CASES
    },
    {
      id: 'rel', task: 'b8tb-t2',
      name: q('Hai bên đang làm gì nhau?', 'What are the two sides doing?'),
      rule: q('Đọc tình huống giữa hai sinh vật trong vườn hay ngoài đồng rồi chọn A, B hoặc C cho đúng quan hệ.',
        'Read each situation between two organisms in a garden or field, then pick A, B or C for their relationship.'),
      cases: REL_CASES
    }
  ];

  var NEED = 4;

  function drawTuberEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the change, NEVER the outcome */
    var wet = kind === 'waterMoist';
    var s = rect(18, 18, 164, 144, SKY, LINE, 2, 10) +
      soilStrip(20, 108, 160, 52, wet);
    s += nutgrassPlant(64, 108, 0.8, { depth: 22 }) +
      nutgrassPlant(112, 108, 0.8, { depth: 24 }) +
      rhizomeLink(64, 126, 112, 127, 0.8);
    if (kind === 'paintPost') {
      s += rect(144, 62, 14, 48, '#38bdf8', LINE, 1.6, 2) +
        rect(158, 72, 12, 10, '#f59e0b', LINE, 1.2, 2);
    } else if (kind === 'strawCover') {
      s += strawMulch(24, 96, 152, 14);
    } else if (kind === 'beanShade') {
      s += beanCanopy(68, 108, 1.1) + beanCanopy(118, 108, 1.1);
    } else if (kind === 'removeTarp') {
      s += sunIcon(148, 46, 14) +
        path('M28,36 L76,46', SLATE, 3, ' stroke-dasharray="5 3"') +
        KL.svg.arrow(56, 42, 34, 26, BLUE, 3);
    } else if (kind === 'waterMoist') {
      s += waterDrop(54, 48, 1) + waterDrop(92, 42, 1) + waterDrop(132, 48, 1) +
        waterDrop(74, 66, 0.85) + waterDrop(114, 66, 0.85);
    } else if (kind === 'swapSign') {
      s += path('M152,108 V84', SOIL_DARK, 3) +
        rect(134, 68, 36, 18, '#fef3c7', LINE, 1.5, 3) +
        path('M140,77 H164', SLATE, 2.2);
    }
    return s;
  }

  function drawTuberResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var bg = ans === 0 ? '#f0fdf4' : ans === 2 ? '#fef2f2' : '#ffffff';
    var bd = ans === 0 ? GREEN : ans === 2 ? RED : LINE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      soilStrip(226, 98, 154, 62, false);
    if (ans === 0) {
      s += nutgrassPlant(278, 98, 0.72, { sprout: true, depth: 22 }) +
        KL.svg.arrow(346, 54, 346, 102, GREEN, 4.5) +
        checkMark(346, 134);
    } else if (ans === 1) {
      s += nutgrassPlant(266, 98, 0.75, { depth: 22 }) +
        nutgrassPlant(304, 98, 0.75, { depth: 24 }) +
        rhizomeLink(266, 115, 304, 116, 0.75) +
        path('M334,74 H366 M334,88 H366', BLUE, 4.2, ' stroke-linecap="round"');
    } else {
      s += nutgrassPlant(250, 98, 0.72, { depth: 20 }) +
        nutgrassPlant(282, 98, 0.75, { depth: 26 }) +
        nutgrassPlant(314, 98, 0.72, { depth: 20 }) +
        rhizomeLink(250, 113, 282, 118, 0.75) +
        rhizomeLink(282, 118, 314, 113, 0.75) +
        tuberOval(266, 138, 0.75) + tuberOval(300, 138, 0.75) +
        rhizomeLink(282, 118, 266, 138, 0.7) + rhizomeLink(282, 118, 300, 138, 0.7) +
        KL.svg.arrow(352, 102, 352, 54, RED, 4.5);
    }
    return s + '</g>';
  }

  function drawRelScene(kind) {
    /* Left panel x=18..182, y=18..162 */
    var s = rect(18, 18, 164, 144, SKY, LINE, 2, 10) +
      soilStrip(20, 112, 160, 48, false);
    if (kind === 'nutCorn') {
      s += cornPlant(112, 112, 1.15, true) +
        nutgrassPlant(64, 112, 0.85, { depth: 22 }) +
        nutgrassPlant(146, 112, 0.8, { depth: 22 });
    } else if (kind === 'beeFlower') {
      s += path('M94,112 V72', GREEN, 3) +
        dot(94, 62, 10, SUN, AMBER) + dot(84, 56, 7, '#fef08a', AMBER) + dot(104, 56, 7, '#fef08a', AMBER) +
        dot(86, 70, 7, '#fef08a', AMBER) + dot(102, 70, 7, '#fef08a', AMBER) + dot(94, 62, 5, AMBER) +
        oval(126, 52, 10, 6, '#f97316', LINE, -20) + oval(134, 60, 9, 5, '#fb923c', LINE, 15) +
        path('M118,56 L136,56', INK, 3, ' stroke-linecap="round"');
    } else if (kind === 'beanNodule') {
      s += beanCanopy(100, 112, 1.1) +
        path('M100,112 L80,144 M100,112 V148 M100,112 L120,144', '#713f12', 2.2) +
        dot(86, 134, 4.5, '#f59e0b', SOIL_DARK) + dot(100, 132, 4.5, '#f59e0b', SOIL_DARK) +
        dot(114, 136, 4.5, '#f59e0b', SOIL_DARK);
    } else if (kind === 'buffaloGrass') {
      s += oval(112, 86, 26, 15, '#475569', INK) +
        dot(80, 92, 10, '#475569', INK) +
        path('M74,84 Q66,74 76,72 M84,84 Q90,74 82,72', '#cbd5e1', 2.6, ' stroke-linecap="round"') +
        path('M96,98 V112 M106,98 V112 M122,98 V112 M132,98 V112', '#334155', 3.5) +
        nutgrassPlant(56, 112, 0.72, { tuber: false });
    } else if (kind === 'wormCabbage') {
      s += oval(100, 96, 28, 18, '#86efac', GREEN) +
        oval(100, 96, 18, 12, '#bbf7d0', GREEN) +
        dot(88, 86, 5, '#65a30d', LINE) + dot(96, 84, 5, '#65a30d', LINE) +
        dot(104, 86, 5, '#65a30d', LINE) + dot(112, 88, 4.5, '#84cc16', LINE);
    } else if (kind === 'denseVeg') {
      [48, 72, 96, 120, 144].forEach(function (x) {
        s += beanCanopy(x, 112, 0.82);
      });
    }
    return s;
  }

  function drawRelResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var s = '<g class="found">' + rect(224, 18, 158, 144, '#f8fafc', LINE, 2, 10);
    var labels = [
      { code: 'A', vi: 'Cạnh tranh', en: 'Compete', col: AMBER },
      { code: 'B', vi: 'Ăn bên kia', en: 'One eats', col: RED },
      { code: 'C', vi: 'Cùng lợi', en: 'Both gain', col: GREEN }
    ];
    var it = labels[ans];
    s += rect(238, 34, 130, 56, '#ffffff', it.col, 3, 10) +
      KL.svg.t(303, 70, it.code, it.code, { size: 32, weight: 800, fill: it.col }) +
      KL.svg.t(303, 124, it.vi, it.en, { size: 22, weight: 700, fill: INK });
    return s + '</g>';
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'tuber') {
      s += drawTuberEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, BLUE, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawTuberResult(c.answer);
      }
      s += KL.svg.t(200, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
      return s;
    }
    s += drawRelScene(c.kind) + KL.svg.arrow(188, 90, 218, 90, BLUE, 5);
    if (!done) {
      s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
    } else {
      s += drawRelResult(c.answer);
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
    KL.ui.addStyle('b8-nutgrass-w', '.b8tb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8tb .wk-seg{flex-wrap:wrap}.b8tb .wk-seg button{min-height:46px;min-width:48px}.b8tb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8tb'), redraw = [];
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
    marks: marks, TUBER_CASES: TUBER_CASES, REL_CASES: REL_CASES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, poly: poly,
      soilStrip: soilStrip, nutgrassPlant: nutgrassPlant, tuberOval: tuberOval,
      rhizomeLink: rhizomeLink, cornPlant: cornPlant, beanCanopy: beanCanopy,
      strawMulch: strawMulch, sunIcon: sunIcon, waterDrop: waterDrop,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-nutgrass/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
