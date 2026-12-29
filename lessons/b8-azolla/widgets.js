/* Widget for b8-azolla: (1) how fast azolla spreads when one factor changes relative to a standard cool,
 * slightly low-phosphorus flooded paddy (faster, stays the same, or slower), (2) reading biological and
 * paddy clues (cyanobacteria inside leaf pockets, weed shading, low phosphorus reddening in cool water,
 * decomposers needing weeks in mud, fern with no flowers, lower layer rotting when overly thick).
 * Every guess comes before its result; only the first guess of a case counts. All trial paddies and
 * scenarios marked "giả sử" are made up; biology follows IRRI, FAO Soils Bulletin 41, Wagner 1997,
 * FAO Floating Aquatic Macrophytes, VNUA 2023, VAAS 2023 and SFRI 2025.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|km²|km|ha|tấn|kg|m|cm|ngày|tuần|tháng|năm|giờ|phút|ô|hạt)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|km²|km|ha|tonnes?|t|kg|m|cm|days?|weeks?|months?|years?|hours?|minutes?|boxes?|grains?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', WATER = '#bae6fd', SURF = '#0284c7',
    MUD = '#a67c52', DARKMUD = '#7c5332', DRY = '#e7d5b8',
    GREEN = '#15803d', LUSH = '#22c55e', CYAN = '#0d9488',
    BLUE = '#1d4ed8', RED = '#dc2626', AMBER = '#d97706',
    RUST = '#c2410c', GOLD = '#eab308', HEAD = '#78350f';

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
  /** Paddy cross-section box with sky, water (unless dry), and mud bottom. */
  function waterBox(x, y, w, h, waterY, mudY, dry) {
    var wy = waterY || (y + 52), my = mudY || (y + h - 34);
    var s = rect(x, y, w, h, SKY, LINE, 2, 10);
    if (!dry) {
      s += rect(x + 2, wy, w - 4, my - wy, WATER, null, 0, 2) +
        path('M' + (x + 2) + ',' + wy + ' H' + (x + w - 2), SURF, 2.2);
    }
    s += rect(x + 2, my, w - 4, y + h - my - 2, dry ? DRY : MUD, null, 0, 6) +
      path('M' + (x + 2) + ',' + my + ' H' + (x + w - 2), DARKMUD, 2);
    if (dry) {
      s += path('M' + r1(x + w * 0.25) + ',' + (my + 2) + ' L' + r1(x + w * 0.31) + ',' + (my + 16) +
        ' M' + r1(x + w * 0.55) + ',' + (my + 2) + ' L' + r1(x + w * 0.49) + ',' + (my + 18) +
        ' M' + r1(x + w * 0.78) + ',' + (my + 2) + ' L' + r1(x + w * 0.83) + ',' + (my + 15), HEAD, 1.8);
    }
    return s;
  }
  /** Floating azolla fern frond cluster centred on (x, y) with hanging underwater rootlets. */
  function azolla(x, y, s, red) {
    var k = s || 1, c1 = red ? RUST : GREEN, c2 = red ? '#ea580c' : LUSH;
    var roots = path('M' + r1(x - 5 * k) + ',' + r1(y + 2 * k) + ' Q' + r1(x - 7 * k) + ',' + r1(y + 10 * k) + ' ' + r1(x - 4 * k) + ',' + r1(y + 16 * k) +
      ' M' + r1(x) + ',' + r1(y + 2 * k) + ' V' + r1(y + 17 * k) +
      ' M' + r1(x + 5 * k) + ',' + r1(y + 2 * k) + ' Q' + r1(x + 7 * k) + ',' + r1(y + 10 * k) + ' ' + r1(x + 4 * k) + ',' + r1(y + 15 * k),
      HEAD, r1(1.3 * k), ' stroke-linecap="round"');
    var lobes =
      '<ellipse cx="' + r1(x - 8 * k) + '" cy="' + r1(y) + '" rx="' + r1(6 * k) + '" ry="' + r1(3.6 * k) + '" fill="' + c1 + '" stroke="' + LINE + '" stroke-width="1"/>' +
      '<ellipse cx="' + r1(x + 8 * k) + '" cy="' + r1(y) + '" rx="' + r1(6 * k) + '" ry="' + r1(3.6 * k) + '" fill="' + c1 + '" stroke="' + LINE + '" stroke-width="1"/>' +
      '<ellipse cx="' + r1(x - 3 * k) + '" cy="' + r1(y - 2.6 * k) + '" rx="' + r1(5.6 * k) + '" ry="' + r1(3.4 * k) + '" fill="' + c2 + '" stroke="' + LINE + '" stroke-width="1"/>' +
      '<ellipse cx="' + r1(x + 3.5 * k) + '" cy="' + r1(y - 2.4 * k) + '" rx="' + r1(5.2 * k) + '" ry="' + r1(3.2 * k) + '" fill="' + c2 + '" stroke="' + LINE + '" stroke-width="1"/>';
    return roots + lobes;
  }
  /** Small flat duckweed pads (bèo tấm) for comparison. */
  function duckweed(x, y, s, yellow) {
    var k = s || 1, c = yellow ? '#eab308' : '#84cc16';
    return path('M' + r1(x) + ',' + r1(y + 2 * k) + ' V' + r1(y + 11 * k), HEAD, r1(1.1 * k)) +
      '<ellipse cx="' + r1(x - 4 * k) + '" cy="' + r1(y) + '" rx="' + r1(4.2 * k) + '" ry="' + r1(2.2 * k) + '" fill="' + c + '" stroke="' + LINE + '" stroke-width="1"/>' +
      '<ellipse cx="' + r1(x + 4 * k) + '" cy="' + r1(y + 0.5 * k) + '" rx="' + r1(3.8 * k) + '" ry="' + r1(2 * k) + '" fill="' + c + '" stroke="' + LINE + '" stroke-width="1"/>';
  }
  /** Rice clump rooted at (x, baseY) rising height h, optionally yellowing from low nitrogen. */
  function ricePlant(x, baseY, h, yellow) {
    var c = yellow ? '#ca8a04' : GREEN, c2 = yellow ? '#eab308' : LUSH;
    return path('M' + x + ',' + baseY + ' L' + (x - 8) + ',' + (baseY + 12) +
      ' M' + x + ',' + baseY + ' V' + (baseY + 14) +
      ' M' + x + ',' + baseY + ' L' + (x + 8) + ',' + (baseY + 12), HEAD, 1.5, ' stroke-linecap="round"') +
      path('M' + (x - 2) + ',' + baseY + ' Q' + (x - 8) + ',' + r1(baseY - h * 0.6) + ' ' + (x - 16) + ',' + r1(baseY - h * 0.92) +
      ' M' + x + ',' + baseY + ' Q' + (x - 2) + ',' + r1(baseY - h * 0.55) + ' ' + (x + 2) + ',' + r1(baseY - h) +
      ' M' + (x + 2) + ',' + baseY + ' Q' + (x + 9) + ',' + r1(baseY - h * 0.6) + ' ' + (x + 17) + ',' + r1(baseY - h * 0.88),
      c, 2.8, ' stroke-linecap="round"') +
      path('M' + (x - 1) + ',' + r1(baseY - h * 0.2) + ' Q' + (x - 11) + ',' + r1(baseY - h * 0.52) + ' ' + (x - 19) + ',' + r1(baseY - h * 0.66) +
      ' M' + (x + 1) + ',' + r1(baseY - h * 0.2) + ' Q' + (x + 12) + ',' + r1(baseY - h * 0.52) + ' ' + (x + 19) + ',' + r1(baseY - h * 0.62),
      c2, 2.2, ' stroke-linecap="round"');
  }
  /** Chain of blue-green cyanobacteria beads (vi khuẩn lam). */
  function microbe(x, y, s) {
    var k = s || 1, pts = [[-9, 2], [-4.5, -2], [0, 1], [4.5, -2.5], [9, 1]];
    return pts.map(function (p) {
      return dot(x + p[0] * k, y + p[1] * k, r1(2.8 * k), CYAN, LINE);
    }).join('');
  }
  /** Sun icon with rays at (cx, cy). */
  function sun(cx, cy, r) {
    var rad = r || 8, s = dot(cx, cy, rad, '#f59e0b', AMBER);
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += path('M' + r1(cx + (rad + 3) * Math.cos(a)) + ',' + r1(cy + (rad + 3) * Math.sin(a)) +
        ' L' + r1(cx + (rad + 6.5) * Math.cos(a)) + ',' + r1(cy + (rad + 6.5) * Math.sin(a)), AMBER, 1.8, ' stroke-linecap="round"');
    }
    return s;
  }
  function dropIcon(x, y) {
    return '<path d="M' + x + ',' + (y - 7) + ' Q' + (x - 6) + ',' + (y + 2) + ' ' + x + ',' + (y + 7) +
      ' Q' + (x + 6) + ',' + (y + 2) + ' ' + x + ',' + (y - 7) + ' Z" fill="#38bdf8" stroke="' + BLUE + '" stroke-width="1.3"/>';
  }
  /** Small phosphorus pellet / fertiliser pouch icon (no text). */
  function bagP(x, y) {
    return '<path d="M' + (x - 9) + ',' + (y - 6) + ' L' + (x - 6) + ',' + (y - 12) + ' L' + (x + 6) + ',' + (y - 12) +
      ' L' + (x + 9) + ',' + (y - 6) + ' L' + (x + 11) + ',' + (y + 10) + ' L' + (x - 11) + ',' + (y + 10) +
      ' Z" fill="#fed7aa" stroke="' + AMBER + '" stroke-width="1.6" stroke-linejoin="round"/>' +
      dot(x - 3, y + 1, 2.2, AMBER) + dot(x + 3, y - 1, 2.2, AMBER) + dot(x, y + 5, 2.2, AMBER);
  }
  function weed(x, baseY, h) {
    return path('M' + x + ',' + baseY + ' L' + (x - 6) + ',' + (baseY - h * 0.65) +
      ' M' + x + ',' + baseY + ' V' + (baseY - h) +
      ' M' + x + ',' + baseY + ' L' + (x + 6) + ',' + (baseY - h * 0.7), '#65a30d', 2.2, ' stroke-linecap="round"');
  }
  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Does azolla spread faster or slower? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var SPREAD_OPTS = [q('Nhanh hơn', 'Faster'), q('Vẫn thế', 'Stays the same'), q('Chậm hơn', 'Slower')];
  function sCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'spread', kind: kind, tag: tag, keys: [0, 1, 2], opts: SPREAD_OPTS, answer: answer, ask: ask, why: why };
  }
  var SPREAD = [
    sCase('s1', 'phos', q('bón thêm chút lân', 'add a bit of phosphorus'), 0,
      q('Ruộng thử (giả sử) giống ruộng chuẩn (nước 20 °C, hơi nghèo lân, luôn có nước) nhưng được bón thêm chút phân lân. Bèo lan thế nào?',
        'A test paddy (suppose) matches the baseline (20 °C, slightly low phosphorus, flooded) except a bit of phosphorus is added. How does azolla spread?'),
      q('Bèo hoa dâu rất cần chất lân để lớn nhanh; ruộng chuẩn vốn hơi nghèo lân nên thêm chút lân giúp bèo lan nhanh hơn.',
        'Azolla strongly needs phosphorus to multiply; adding a bit to a slightly low-phosphorus paddy helps it spread faster.')),
    sCase('s2', 'hot', q('nước nóng tới 38 °C', 'water heats to 38 °C'), 2,
      q('Ruộng thử (giả sử) giữ nguyên mọi thứ như ruộng chuẩn, chỉ riêng nước nóng lên tới 38 °C trong đợt nắng gắt. Bèo lan thế nào?',
        'A test paddy (suppose) keeps everything like the baseline except water heats to 38 °C in harsh sun. How does azolla spread?'),
      q('Bèo hoa dâu thích nước mát khoảng 18–28 °C. Nước nóng tới 38 °C làm bèo chậm lớn hẳn hoặc tàn bớt.',
        'Azolla prefers cool water around 18–28 °C. Water at 38 °C slows its growth sharply or causes die-off.')),
    sCase('s3', 'dry', q('mặt ruộng cạn nứt', 'paddy dries and cracks'), 2,
      q('Ruộng thử (giả sử) bị tháo cạn nước tới mức mặt bùn nứt nẻ, các yếu tố khác giống ruộng chuẩn. Bèo lan thế nào?',
        'A test paddy (suppose) is drained until the mud cracks, with other conditions matching the baseline. How does azolla spread?'),
      q('Bèo hoa dâu sống nổi và luôn cần mặt nước đứng; ruộng cạn nứt khiến bèo héo và ngừng lan.',
        'Azolla floats and always needs standing water; drained, cracked mud makes it wilt and stop spreading.')),
    sCase('s4', 'stake', q('đổi màu cọc tre bờ', 'paint border stakes'), 1,
      q('Chủ ruộng (giả sử) đổi màu các cọc tre rào ngoài bờ từ nâu sang xanh, nước và phân trong ruộng giữ nguyên. Bèo lan thế nào?',
        'The farmer (suppose) repaints bamboo border stakes from brown to green while paddy water and nutrients stay unchanged. How does azolla spread?'),
      q('Đổi màu cọc tre ngoài bờ không làm thay đổi nhiệt độ nước, mực nước hay lượng lân nên tốc độ lan của bèo vẫn thế.',
        'Repainting border stakes changes neither water heat, depth nor phosphorus, so azolla spreads at the same rate.')),
    sCase('s5', 'sign', q('cắm thêm biển tên', 'add a field sign'), 1,
      q('Trên bờ ruộng thử (giả sử) cắm thêm tấm biển nhỏ ghi tên ruộng, không đụng tới nước hay phân. Bèo lan thế nào?',
        'A small name sign is placed on the test paddy bank (suppose) without touching water or nutrients. How does azolla spread?'),
      q('Tấm biển nhỏ trên bờ không đổi nhiệt độ, mực nước hay chất lân trong ruộng nên tốc độ lan của bèo vẫn thế.',
        'A small bank sign does not alter water heat, depth or phosphorus, so azolla spreads at the same rate.')),
    sCase('s6', 'warm', q('nước ấm lên 25 °C', 'water warms to 25 °C'), 0,
      q('Ruộng thử (giả sử) có nước ấm lên 25 °C thay vì 20 °C, vẫn đủ nước và giữ nguyên lượng lân như ruộng chuẩn. Bèo lan thế nào?',
        'A test paddy (suppose) has water at 25 °C instead of 20 °C, keeping water and phosphorus like the baseline. How does azolla spread?'),
      q('Quanh 25 °C là mức nhiệt độ hợp nhất cho bèo hoa dâu nên bèo sinh sôi nhanh hơn lúc nước 20 °C.',
        'Around 25 °C is azolla’s sweet spot, so it multiplies faster than in 20 °C water.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('c1', [
      ['moss', q('rêu bám ngoài lá', 'moss outside leaf')],
      ['mold', q('nấm ăn rỗng lá', 'fungus eats leaf')],
      ['cyano', q('vi khuẩn lam ở lá', 'leaf cyanobacteria')]
    ], 2,
      q('Soi lá bèo hoa dâu dưới kính hiển vi thấy các chuỗi hạt xanh lam nằm gọn trong hốc lá. Đó là gì?',
        'Under a microscope, chains of blue-green cells sit neatly inside azolla’s leaf pockets. What are they?'),
      q('Đó là vi khuẩn lam sống cộng sinh ngay trong hốc lá bèo (Ý C), không phải rêu bám bên ngoài hay nấm ăn hại lá.',
        'Those are symbiotic cyanobacteria living inside the leaf pockets (Choice C), not outside moss or leaf-eating fungus.')),
    cCase('c2', [
      ['shade', q('bèo che bớt nắng', 'mat blocks light')],
      ['poison', q('bèo tiết chất độc', 'azolla leaks poison')],
      ['tangle', q('rễ bèo cắt đứt cỏ', 'roots snap weeds')]
    ], 0,
      q('Trên ruộng thử (giả sử) có lớp bèo hoa dâu phủ kín mặt nước, cỏ dại mọc dưới đáy ruộng thưa hẳn đi. Vì sao?',
        'In a test paddy (suppose) with a full azolla mat, weeds growing at the bottom become far sparser. Why?'),
      q('Thảm bèo phủ kín cản bớt ánh sáng chiếu xuống đáy ruộng nên cỏ dại khó quang hợp để mọc lên (Ý A).',
        'A dense azolla mat blocks sunlight reaching the paddy floor, making it harder for weeds to sprout (Choice A).')),
    cCase('c3', [
      ['lowp', q('thiếu chất lân', 'low phosphorus')],
      ['noair', q('trời hết nitrogen', 'air lost nitrogen')],
      ['nowind', q('thiếu gió thổi', 'no strong wind')]
    ], 0,
      q('Ruộng thử (giả sử) nước vẫn đầy và trời mát 23 °C, nhưng bèo hoa dâu ngả đỏ và mọc chậm hẳn. Ruộng có thể đang thiếu gì?',
        'In a test paddy (suppose) with full water at a cool 23 °C, azolla turns red and slows down. What is likely missing?'),
      q('Khi nước đầy và trời mát mà bèo đỏ, chậm lớn, dấu hiệu hay gặp nhất là nước ruộng đang thiếu chất lân (Ý A).',
        'When cool, flooded azolla turns red and slows down, the usual cause is too little phosphorus in the water (Choice A).')),
    cCase('c4', [
      ['direct', q('lúa ăn bèo tươi', 'rice eats fresh mat')],
      ['decay', q('cần vài tuần mục', 'decay takes weeks')],
      ['drain', q('xác bèo hút đạm', 'rot drains nitrogen')]
    ], 1,
      q('Ở ruộng thử (giả sử), hai tuần sau khi xác bèo mục lẫn trong bùn thì lá lúa gần đó mới xanh lại. Dấu này nói lên điều gì?',
        'In a test paddy (suppose), two weeks after dead azolla decays in mud, nearby rice leaves turn green again. What does this show?'),
      q('Sinh vật phân giải cần khoảng vài tuần để làm xác bèo mục và nhả chất đạm tan ra bùn cho rễ lúa hút (Ý B).',
        'Decomposers need a few weeks to break down dead azolla and free dissolved nitrogen for rice roots (Choice B).')),
    cCase('c5', [
      ['night', q('hoa nở ban đêm', 'blooms at night')],
      ['fern', q('dương xỉ không hoa', 'a fern, no flowers')],
      ['bryo', q('rêu, chưa có rễ', 'moss, no true roots')]
    ], 1,
      q('Quan sát kĩ cây bèo hoa dâu suốt cả năm, người ta chỉ thấy lá nhỏ và rễ mảnh, không hề có bông hoa nào. Vì sao?',
        'Observing azolla all year round reveals tiny leaves and fine roots, yet never a single flower. Why?'),
      q('Dù tên có chữ “hoa”, bèo hoa dâu là một loài dương xỉ nổi trên nước nên có lá và rễ thật nhưng không có hoa (Ý B).',
        'Despite its Vietnamese name, azolla is a floating fern with true leaves and roots, so it never forms flowers (Choice B).')),
    cCase('c6', [
      ['toosun', q('bị thừa ánh nắng', 'too much sunlight')],
      ['eatroot', q('bèo trên ăn dưới', 'top eats bottom')],
      ['smother', q('bị che, úa thối', 'shaded, rots below')]
    ], 2,
      q('Trong ao thử (giả sử), thảm bèo mọc dày chồng nhiều lớp lên nhau, lớp bèo phía dưới dần úa nâu rồi thối. Vì sao?',
        'In a test pond (suppose), azolla piles into thick layers and the lower layer turns brown and rots. Why?'),
      q('Lớp bèo chồng dày phía trên che mất ánh sáng và làm chật chội khiến lớp bèo bên dưới yếu dần rồi thối chết (Ý C).',
        'The thick upper layers block light and crowd the bottom layer, causing it to weaken and rot (Choice C).'))
  ];

  var GAMES = [
    {
      id: 'spread', task: 'b8az-t1',
      name: q('Bèo lan nhanh hay chậm?', 'Faster or slower?'),
      rule: q('Mỗi câu đổi đúng một thứ so với ruộng chuẩn (nước 20 °C, hơi nghèo lân, đủ nước, giả sử). Con đoán bèo lan nhanh hơn, vẫn thế hay chậm hơn.',
        'Each case changes one thing from a baseline paddy (20 °C, low phosphorus, flooded, suppose). Guess faster, same or slower.'),
      cases: SPREAD
    },
    {
      id: 'clue', task: 'b8az-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu quan sát được rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each observation carefully, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawSpreadChange(kind) {
    /* Left panel x=18..182, y=18..162 */
    var dry = kind === 'dry';
    var s = waterBox(18, 18, 164, 144, 84, 128, dry);
    if (!dry) {
      s += azolla(66, 84, 0.9, false) + azolla(112, 84, 0.9, false);
    } else {
      s += azolla(92, 126, 0.8, true);
    }
    if (kind === 'phos') {
      s += bagP(142, 46) + KL.svg.arrow(134, 62, 114, 76, AMBER, 3.5);
    } else if (kind === 'hot') {
      s += sun(144, 42, 11) +
        path('M52,66 Q58,56 64,66 M78,66 Q84,56 90,66', RED, 2.4, ' stroke-linecap="round"');
    } else if (kind === 'dry') {
      s += sun(144, 40, 10) + crossMark(52, 48, 8);
    } else if (kind === 'stake') {
      s += rect(34, 44, 8, 40, '#16a34a', LINE, 1.4, 2) +
        rect(54, 44, 8, 40, '#16a34a', LINE, 1.4, 2) +
        rect(30, 56, 36, 6, '#22c55e', LINE, 1.2, 1);
    } else if (kind === 'sign') {
      s += path('M54,84 V44', HEAD, 3) +
        rect(32, 32, 46, 22, '#fef3c7', LINE, 1.5, 3) +
        path('M40,40 H70 M40,47 H64', LINE, 2, ' stroke-linecap="round"');
    } else if (kind === 'warm') {
      s += sun(144, 42, 8) +
        rect(38, 30, 10, 38, '#f8fafc', LINE, 1.5, 5) +
        rect(40, 44, 6, 22, '#f97316', null, 0, 2) +
        dot(43, 66, 6.5, '#f97316', LINE);
    }
    return s;
  }

  function drawSpreadResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var s = '<g class="found">' + waterBox(224, 18, 158, 144, 84, 128, false);
    if (ans === 0) {
      s += azolla(250, 84, 0.9, false) + azolla(284, 84, 0.9, false) +
        azolla(318, 84, 0.9, false) + azolla(352, 84, 0.9, false) +
        checkMark(246, 40);
    } else if (ans === 1) {
      s += azolla(278, 84, 0.9, false) + azolla(326, 84, 0.9, false) +
        path('M238,36 H256 M238,44 H256', BLUE, 3.5, ' stroke-linecap="round"');
    } else {
      s += azolla(303, 84, 0.72, true) +
        KL.svg.arrow(246, 28, 246, 54, RED, 4);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'moss') {
      s += '<ellipse cx="' + cx + '" cy="' + (cy + 4) + '" rx="14" ry="8" fill="' + LUSH + '" stroke="' + LINE + '" stroke-width="1.2"/>' +
        dot(cx - 8, cy - 5, 4, '#65a30d') + dot(cx, cy - 7, 4.5, '#65a30d') + dot(cx + 8, cy - 4, 4, '#65a30d');
    } else if (kind === 'mold') {
      s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="15" ry="10" fill="#d9f99d" stroke="' + LINE + '" stroke-width="1.2"/>' +
        dot(cx - 5, cy - 1, 3.5, '#f8fafc', LINE) + dot(cx + 5, cy + 2, 3, '#f8fafc', LINE);
    } else if (kind === 'cyano') {
      s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="18" ry="13" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="1.5"/>' +
        '<ellipse cx="' + cx + '" cy="' + cy + '" rx="12" ry="8" fill="#f0fdfa" stroke="' + CYAN + '" stroke-width="1.1"/>' +
        microbe(cx, cy, 0.85);
    } else if (kind === 'shade') {
      s += sun(cx, cy - 12, 4.5) +
        rect(cx - 18, cy - 1, 36, 7, GREEN, LINE, 1.1, 3) +
        rect(cx - 18, cy + 6, 36, 12, '#cbd5e1', null, 0, 2);
    } else if (kind === 'poison') {
      s += azolla(cx, cy - 6, 0.72, false) +
        dot(cx - 7, cy + 10, 3, RED) + dot(cx + 1, cy + 13, 3, RED) + dot(cx + 8, cy + 9, 3, RED);
    } else if (kind === 'tangle') {
      s += weed(cx, cy + 16, 20) +
        path('M' + (cx - 12) + ',' + (cy + 2) + ' Q' + cx + ',' + (cy - 4) + ' ' + (cx + 12) + ',' + (cy + 4) +
          ' M' + (cx - 10) + ',' + (cy + 10) + ' Q' + cx + ',' + (cy + 4) + ' ' + (cx + 10) + ',' + (cy + 12), HEAD, 2);
    } else if (kind === 'lowp') {
      s += bagP(cx - 5, cy + 2) + crossMark(cx + 12, cy - 8, 6);
    } else if (kind === 'noair') {
      s += path('M' + (cx - 14) + ',' + (cy - 4) + ' Q' + cx + ',' + (cy - 12) + ' ' + (cx + 14) + ',' + (cy - 4) +
        ' M' + (cx - 14) + ',' + (cy + 6) + ' Q' + cx + ',' + (cy - 2) + ' ' + (cx + 14) + ',' + (cy + 6), SLATE, 2.2) +
        crossMark(cx, cy, 8);
    } else if (kind === 'nowind') {
      s += path('M' + (cx - 15) + ',' + (cy - 5) + ' H' + (cx + 8) + ' Q' + (cx + 14) + ',' + (cy - 5) + ' ' + (cx + 14) + ',' + (cy - 10) +
        ' M' + (cx - 15) + ',' + (cy + 5) + ' H' + (cx + 12), SURF, 2.2, ' stroke-linecap="round"');
    } else if (kind === 'direct') {
      s += ricePlant(cx - 8, cy + 5, 18, false) + azolla(cx + 11, cy + 3, 0.55, false);
    } else if (kind === 'decay') {
      s += rect(cx - 20, cy + 4, 40, 14, MUD, null, 0, 3) +
        dot(cx - 10, cy + 10, 2.6, '#fde047') + dot(cx, cy + 12, 2.6, '#fde047') + dot(cx + 10, cy + 10, 2.6, '#fde047') +
        dot(cx, cy - 8, 9, '#f8fafc', BLUE) +
        path('M' + cx + ',' + (cy - 8) + ' V' + (cy - 14) + ' M' + cx + ',' + (cy - 8) + ' L' + (cx + 5) + ',' + (cy - 5), BLUE, 1.8, ' stroke-linecap="round"');
    } else if (kind === 'drain') {
      s += rect(cx - 20, cy + 4, 40, 14, MUD, null, 0, 3) +
        KL.svg.arrow(cx, cy + 10, cx, cy - 14, RED, 3.2);
    } else if (kind === 'night') {
      s += rect(cx - 22, cy - 20, 44, 40, '#1e293b', null, 0, 5) +
        dot(cx - 8, cy - 8, 5, '#fef08a') +
        dot(cx + 8, cy + 6, 4.5, '#f43f5e') + dot(cx + 8, cy + 6, 2, '#facc15');
    } else if (kind === 'fern') {
      s += azolla(cx, cy - 2, 1.15, false);
    } else if (kind === 'bryo') {
      s += rect(cx - 18, cy + 6, 36, 10, '#94a3b8', LINE, 1.2, 3) +
        dot(cx - 9, cy + 3, 5, '#65a30d') + dot(cx, cy + 1, 6, '#65a30d') + dot(cx + 9, cy + 3, 5, '#65a30d');
    } else if (kind === 'toosun') {
      s += sun(cx, cy - 7, 7) + azolla(cx, cy + 11, 0.72, false);
    } else if (kind === 'eatroot') {
      s += azolla(cx, cy - 8, 0.7, false) + azolla(cx, cy + 8, 0.7, true);
    } else if (kind === 'smother') {
      s += rect(cx - 18, cy - 11, 36, 8, GREEN, LINE, 1.2, 3) +
        rect(cx - 18, cy - 2, 36, 8, '#65a30d', LINE, 1.2, 3) +
        rect(cx - 18, cy + 7, 36, 8, '#78350f', LINE, 1.2, 3);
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
    if (c.game === 'spread') {
      s += drawSpreadChange(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawSpreadResult(c.answer);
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
    KL.ui.addStyle('b8-azolla-w', '.b8az .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8az .wk-seg{flex-wrap:wrap}.b8az .wk-seg button{min-height:46px;min-width:48px}.b8az .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8az'), redraw = [];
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
    marks: marks, SPREAD: SPREAD, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, waterBox: waterBox, azolla: azolla,
      duckweed: duckweed, ricePlant: ricePlant, microbe: microbe, sun: sun,
      dropIcon: dropIcon, bagP: bagP, weed: weed, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-azolla/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
