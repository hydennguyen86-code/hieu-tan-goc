/* Widget for b8-pearl-oyster: (1) whether pearl oysters clear an algae-rich seawater tank faster, at the same
 * rate, or slower when one factor changes relative to a baseline tank (10 healthy oysters, 20 °C, normal salinity),
 * (2) reading biological and farm clues (open shell with water flow, waste under cages, deeper seagrass after water
 * clears, concentric nacre layers in a cut pearl, algae inside oyster stomach, fatter oysters on the flow-facing
 * raft edge). Every guess comes before its result; only the first guess of a case counts. All trial tanks and farm
 * situations marked "giả sử" are made up; biology follows The Nature Conservancy, Pouvreau et al. 2000, Gifford et
 * al. 2004, NOAA, FAO, Bao Nhan Dan 2015 and Bao Quang Ninh 2026.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|‰|km²|km|ha|tấn|kg|lít|L|m|cm|ngày|tuần|tháng|năm|giờ|phút|con|ô)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|‰|km²|km|ha|tonnes?|t|kg|litres?|L|m|cm|days?|weeks?|months?|years?|hours?|minutes?|oysters?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', SEA = '#bae6fd', MURKY = '#bbf7d0', MUDDY = '#d6c3a5',
    SURF = '#0284c7', SAND = '#d6c7a9', DARKSAND = '#78716c',
    SHELL = '#94a3b8', SHELL2 = '#cbd5e1', SHELL_IN = '#fef3c7',
    GREEN = '#15803d', ALGA = '#22c55e', CYAN = '#0d9488',
    BLUE = '#1d4ed8', RED = '#dc2626', AMBER = '#d97706', WOOD = '#92400e';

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
  /** Cross-section sea/tank box with sky, water (clear/green/muddy), and seabed. */
  function seaBox(x, y, w, h, waterY, bedY, mode, frameStroke) {
    var wy = waterY || (y + 42), by = bedY || (y + h - 22);
    var wFill = mode === 'green' ? MURKY : mode === 'mud' ? MUDDY : mode === 'dark' ? '#cbd5e1' : SEA;
    var bFill = mode === 'dark' ? '#475569' : SAND;
    return rect(x, y, w, h, SKY, frameStroke || LINE, 2, 10) +
      rect(x + 2, wy, w - 4, by - wy, wFill, null, 0, 2) +
      path('M' + (x + 2) + ',' + wy + ' H' + (x + w - 2), SURF, 2.2) +
      rect(x + 2, by, w - 4, y + h - by - 2, bFill, null, 0, 6) +
      path('M' + (x + 2) + ',' + by + ' H' + (x + w - 2), DARKSAND, 1.8);
  }
  /** Pearl oyster shell centred on (x, y), scale s; open shows slight gape with inner lip. */
  function oyster(x, y, s, open) {
    var k = s || 1;
    var out = '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(13 * k) + '" ry="' + r1(9 * k) +
      '" fill="' + SHELL + '" stroke="' + LINE + '" stroke-width="' + r1(1.4 * k) + '"/>' +
      '<ellipse cx="' + r1(x - 1 * k) + '" cy="' + r1(y - 1.5 * k) + '" rx="' + r1(10 * k) + '" ry="' + r1(6 * k) +
      '" fill="' + SHELL2 + '" stroke="' + LINE + '" stroke-width="' + r1(1 * k) + '"/>';
    if (open) {
      out += '<ellipse cx="' + r1(x + 3 * k) + '" cy="' + r1(y + 1 * k) + '" rx="' + r1(8 * k) + '" ry="' + r1(3.2 * k) +
        '" fill="' + SHELL_IN + '" stroke="' + AMBER + '" stroke-width="' + r1(1 * k) + '"/>';
    } else {
      out += path('M' + r1(x - 9 * k) + ',' + r1(y) + ' Q' + r1(x) + ',' + r1(y + 3 * k) + ' ' + r1(x + 9 * k) + ',' + r1(y),
        LINE, r1(1.2 * k));
    }
    return out;
  }
  /** Hanging wire cage holding oysters at (cx, topY) width w height h. */
  function cage(cx, topY, w, h, fouled) {
    var x0 = cx - w / 2, s = rect(x0, topY, w, h, '#e2e8f0', LINE, 1.6, 4, ' fill-opacity="0.6"');
    s += path('M' + r1(x0 + w / 3) + ',' + topY + ' V' + (topY + h) +
      ' M' + r1(x0 + 2 * w / 3) + ',' + topY + ' V' + (topY + h) +
      ' M' + x0 + ',' + r1(topY + h / 2) + ' H' + (x0 + w), SLATE, 1.1);
    s += oyster(cx, topY + h * 0.28, Math.min(w / 32, 0.8), false) +
      oyster(cx, topY + h * 0.74, Math.min(w / 32, 0.8), false);
    if (fouled) {
      s += '<polygon points="' + r1(x0 - 4) + ',' + r1(topY + 10) + ' ' + r1(x0 + 3) + ',' + r1(topY + 4) + ' ' + r1(x0 + 5) + ',' + r1(topY + 14) + '" fill="#64748b" stroke="' + LINE + '" stroke-width="1"/>' +
        '<polygon points="' + r1(x0 + w + 4) + ',' + r1(topY + 26) + ' ' + r1(x0 + w - 4) + ',' + r1(topY + 20) + ' ' + r1(x0 + w - 3) + ',' + r1(topY + 32) + '" fill="#64748b" stroke="' + LINE + '" stroke-width="1"/>' +
        path('M' + r1(x0 - 5) + ',' + r1(topY + 22) + ' Q' + r1(x0 - 9) + ',' + r1(topY + 32) + ' ' + r1(x0 - 3) + ',' + r1(topY + 42) +
          ' M' + r1(x0 + w + 5) + ',' + r1(topY + 6) + ' Q' + r1(x0 + w + 10) + ',' + r1(topY + 18) + ' ' + r1(x0 + w + 4) + ',' + r1(topY + 28),
          GREEN, 3, ' stroke-linecap="round"');
    }
    return s;
  }
  /** Floating wooden raft beam at waterY with floats underneath. */
  function raftBeam(x, waterY, w) {
    return rect(x, waterY - 7, w, 7, WOOD, LINE, 1.5, 2) +
      rect(x + 8, waterY, 16, 8, '#38bdf8', LINE, 1.2, 3) +
      rect(x + w - 24, waterY, 16, 8, '#38bdf8', LINE, 1.2, 3);
  }
  /** Cluster of tiny algae specks inside a water region. */
  function algaeDots(x0, y0, cols, rows, dx, dy) {
    var s = '';
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var ox = (r % 2) * (dx * 0.45);
        s += dot(x0 + c * dx + ox, y0 + r * dy, 2.5, ALGA, GREEN);
      }
    }
    return s;
  }
  /** Seagrass clump rooted at (x, baseY) rising height h. */
  function seagrass(x, baseY, h, pale) {
    var c = pale ? '#a3a375' : GREEN, c2 = pale ? '#cbd5e1' : ALGA;
    return path('M' + (x - 2) + ',' + baseY + ' Q' + (x - 8) + ',' + r1(baseY - h * 0.6) + ' ' + (x - 11) + ',' + r1(baseY - h * 0.9) +
      ' M' + x + ',' + baseY + ' Q' + (x + 2) + ',' + r1(baseY - h * 0.55) + ' ' + (x - 1) + ',' + r1(baseY - h) +
      ' M' + (x + 2) + ',' + baseY + ' Q' + (x + 9) + ',' + r1(baseY - h * 0.6) + ' ' + (x + 12) + ',' + r1(baseY - h * 0.85),
      c, 2.4, ' stroke-linecap="round"') +
      path('M' + x + ',' + baseY + ' Q' + (x + 5) + ',' + r1(baseY - h * 0.45) + ' ' + (x + 7) + ',' + r1(baseY - h * 0.72),
        c2, 2, ' stroke-linecap="round"');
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
  /** Rain cloud icon at (cx, cy). */
  function rainCloud(cx, cy) {
    return dot(cx - 10, cy, 9, '#94a3b8') + dot(cx, cy - 4, 11, '#94a3b8') + dot(cx + 11, cy, 9, '#94a3b8') +
      rect(cx - 12, cy - 2, 24, 10, '#94a3b8', null, 0, 4) +
      path('M' + (cx - 10) + ',' + (cy + 12) + ' L' + (cx - 13) + ',' + (cy + 22) +
        ' M' + cx + ',' + (cy + 12) + ' L' + (cx - 3) + ',' + (cy + 22) +
        ' M' + (cx + 10) + ',' + (cy + 12) + ' L' + (cx + 7) + ',' + (cy + 22), BLUE, 2.2, ' stroke-linecap="round"');
  }
  /** Thermometer icon at (x, topY) with mercury height frac (0..1) and colour. */
  function thermo(x, topY, frac, color) {
    var h = 34, fillH = Math.max(6, Math.round(h * frac));
    return rect(x - 4, topY, 8, h, '#f8fafc', LINE, 1.4, 4) +
      rect(x - 2, topY + h - fillH, 4, fillH, color, null, 0, 2) +
      dot(x, topY + h + 2, 6, color, LINE);
  }
  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Faster or slower clearing? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var CLEAR_OPTS = [q('Nhanh hơn', 'Faster'), q('Vẫn thế', 'Stays the same'), q('Chậm hơn', 'Slower')];
  function fCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'clear', kind: kind, tag: tag, keys: [0, 1, 2], opts: CLEAR_OPTS, answer: answer, ask: ask, why: why };
  }
  var CLEAR = [
    fCase('f1', 'bigger', q('10 con trai lớn hơn', '10 larger oysters'), 0,
      q('Bể thử (giả sử) giống bể chuẩn (10 con trai nhỏ khoẻ, nước 20 °C, mặn vừa) nhưng thay bằng 10 con trai lớn hơn. Nước trong thế nào?',
        'A test tank (suppose) matches the baseline (10 small healthy oysters, 20 °C, normal salinity) except 10 larger oysters replace them. How does it clear?'),
      q('Trai trưởng thành có bộ mang rộng hơn nên lọc được nhiều lít nước mỗi giờ hơn trai nhỏ, giúp nước trong nhanh hơn.',
        'Larger oysters have bigger gills and filter more litres per hour than small ones, clearing the tank faster.')),
    fCase('f2', 'cold', q('nước lạnh xuống 12 °C', 'water chilled to 12 °C'), 2,
      q('Bể thử (giả sử) giữ nguyên đàn trai và độ mặn như bể chuẩn, chỉ làm lạnh nước xuống 12 °C. Nước trong thế nào?',
        'A test tank (suppose) keeps the same oysters and salinity as the baseline, but chills water to 12 °C. How does it clear?'),
      q('Dưới khoảng 13 °C, trai Mã Thị gần như ngừng hoạt động nên tốc độ lọc giảm mạnh, nước trong chậm hơn hẳn.',
        'Below about 13 °C, Akoya oysters nearly stop activity, cutting filtration sharply so the water clears much slower.')),
    fCase('f3', 'fresh', q('pha nước mưa nhạt hẳn', 'rainwater dilutes tank'), 2,
      q('Bể thử (giả sử) bị pha thêm nhiều nước mưa làm nước nhạt hẳn, còn nhiệt độ và số trai giống bể chuẩn. Nước trong thế nào?',
        'A test tank (suppose) is diluted heavily with rainwater so salinity drops far below normal, while heat and oyster count stay the same. How does it clear?'),
      q('Trai ngọc là động vật biển cần độ mặn thích hợp; khi nước bị pha nhạt hẳn, trai bị sốc và giảm mạnh tốc độ lọc.',
        'Pearl oysters are marine animals needing steady salinity; heavy freshwater dilution stresses them and slows filtration sharply.')),
    fCase('f4', 'color', q('đổi bể màu khác cùng cỡ', 'same size, new colour'), 1,
      q('Bể thử (giả sử) đổi sang chiếc bể cùng cỡ có viền ngoài màu cam thay vì màu xám, nước và trai giữ nguyên. Nước trong thế nào?',
        'A test tank (suppose) swaps to an equal-sized tank with an orange rim instead of grey, keeping water and oysters unchanged. How does it clear?'),
      q('Đổi màu viền ngoài bể không làm thay đổi cỡ trai, nhiệt độ hay độ mặn của nước nên nước trong với tốc độ vẫn thế.',
        'Changing the outer tank colour alters neither oyster size, temperature nor salinity, so clearing speed stays the same.')),
    fCase('f5', 'plant', q('đặt chậu cây cạnh bể', 'potted plant beside it'), 1,
      q('Bên ngoài bể thử (giả sử) đặt thêm một chậu cây nhỏ trên bàn, không đụng tới nước hay trai trong bể. Nước trong thế nào?',
        'A small potted plant is placed on the table outside the test tank (suppose) without touching water or oysters. How does it clear?'),
      q('Chậu cây đặt ngoài bể không ảnh hưởng tới nước biển hay bộ mang của trai nên tốc độ làm trong nước vẫn thế.',
        'A potted plant outside the tank does not change the seawater or oyster gills, so clearing speed stays the same.')),
    fCase('f6', 'warm', q('nước ấm lên 25 °C', 'water warms to 25 °C'), 0,
      q('Bể thử (giả sử) có nước ấm lên 25 °C thay vì 20 °C, giữ nguyên số trai và độ mặn như bể chuẩn. Nước trong thế nào?',
        'A test tank (suppose) warms from 20 °C to 25 °C while oyster count and salinity stay like the baseline. How does it clear?'),
      q('Khoảng 20–25 °C hợp cho trai Mã Thị; ấm lên 25 °C giúp trai hoạt động mạnh và lọc nước nhanh hơn lúc 20 °C.',
        '20–25 °C suits Akoya oysters well; warming to 25 °C boosts activity so they filter faster than at 20 °C.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('c1', [
      ['weak', q('trai sắp yếu chết', 'oyster is dying')],
      ['spit', q('đang nhả ngọc ra', 'pushing a pearl')],
      ['pump', q('đang hút lọc nước', 'drawing water in')]
    ], 2,
      q('Đặt một con trai ngọc khoẻ trong bể nước biển êm, thấy hai mảnh vỏ hơi hé mở và có dòng nước nhỏ chạy qua khe vỏ. Dấu này nói gì?',
        'In a calm seawater tank, a healthy pearl oyster slightly opens its shell with a gentle water stream passing the gap. What does this show?'),
      q('Trai đang hé vỏ để hút nước qua bộ mang lọc lấy thức ăn và đẩy nước đã lọc ra ngoài (Ý C).',
        'The oyster opens slightly to draw seawater over its gills for food and push filtered water out (Choice C).')),
    cCase('c2', [
      ['waste', q('phần không tiêu', 'undigested waste')],
      ['crumb', q('vỏ trai vỡ vụn', 'shells crumbling')],
      ['feed', q('cám rơi thừa', 'leftover feed')]
    ], 0,
      q('Ngay bên dưới một lồng trai ngọc (giả sử), thấy các hạt phân tối màu rơi thành vệt trên đáy cát. Thứ đó là gì?',
        'Right beneath a pearl oyster cage (suppose), dark pellets collect in a streak on the sandy floor. What are they?'),
      q('Trai lọc giữ tảo và vụn hữu cơ từ dòng nước; phần không tiêu hoá hết tạo thành phân rơi xuống đáy (Ý A).',
        'Oysters trap algae and organic specks from water; what is not digested sinks to the seabed as waste (Choice A).')),
    cCase('c3', [
      ['light', q('nước trong, sáng', 'clearer, lit floor')],
      ['seed', q('trai nhả hạt cỏ', 'oysters drop seeds')],
      ['heat', q('đáy biển ấm hơn', 'warmer seabed')]
    ], 0,
      q('Ở một vụng biển nông (giả sử), sau thời gian nước bớt tảo đục, cỏ biển mọc lan xuống được vùng đáy sâu hơn trước. Vì sao?',
        'In a shallow cove (suppose), after algae cloudiness eases, seagrass begins growing along deeper seabed than before. Why?'),
      q('Nước bớt tảo và hạt lơ lửng trở nên trong hơn, giúp ánh nắng chiếu xuống tới đáy sâu cho cỏ biển quang hợp (Ý A).',
        'Less algae and fewer particles make water clearer, letting sunlight reach deeper so seagrass can photosynthesise (Choice A).')),
    cCase('c4', [
      ['sand', q('hạt cát tròn sẵn', 'round sand grain')],
      ['nacre', q('mô áo bọc xà cừ', 'mantle adds nacre')],
      ['press', q('vỏ trai ép tròn', 'shell pressed it')]
    ], 1,
      q('Cắt đôi một viên ngọc trai, mặt cắt hiện ra hàng loạt vòng lớp rất mỏng xếp chồng quanh nhân giữa. Dấu này nói lên điều gì?',
        'Cutting a pearl in half reveals many razor-thin concentric rings wrapped around a central core. What does this show?'),
      q('Mô áo của trai tiết xà cừ bọc thành từng lớp mỏng chồng lên nhau quanh vật lạ hay nhân cấy qua nhiều năm (Ý B).',
        'The oyster’s mantle secretes thin layers of nacre around a foreign bit or seeded nucleus over several years (Choice B).')),
    cCase('c5', [
      ['drink', q('chỉ uống nước', 'drinks water only')],
      ['algae', q('trai ăn tảo nhỏ', 'eats tiny algae')],
      ['grow', q('tảo tự mọc trong', 'algae grew inside')]
    ], 1,
      q('Soi chất trong dạ dày trai ngọc dưới kính hiển vi thấy rất nhiều tế bào tảo đơn bào cực nhỏ. Điều này chứng tỏ gì?',
        'Viewing oyster stomach contents under a microscope reveals many tiny single-celled algae. What does this prove?'),
      q('Trai ngọc không chỉ uống nước mà thật sự lọc giữ và ăn các tế bào tảo đơn bào trôi nổi trong nước biển (Ý B).',
        'Pearl oysters do not just drink water; they actively filter and eat single-celled algae drifting in seawater (Choice B).')),
    cCase('c6', [
      ['moresun', q('rìa bè nhiều nắng', 'edge gets more sun')],
      ['saltier', q('giữa bè mặn hơn', 'centre is saltier')],
      ['flowin', q('rìa đón nhiều tảo', 'more algae at edge')]
    ], 2,
      q('Trên một bè nuôi rộng (giả sử), trai ở lồng rìa ngoài đón dòng nước lớn nhanh và béo hơn trai ở giữa bè. Vì sao?',
        'On a wide farm raft (suppose), oysters in outer cages facing the current grow plumper than oysters in the middle. Why?'),
      q('Dòng nước mang tảo tươi đi qua lồng rìa trước; vào giữa bè nước đã bị lọc bớt nên trai nhận ít thức ăn hơn (Ý C).',
        'Current-borne algae reach outer cages first; water reaching the centre is already filtered, leaving less food (Choice C).'))
  ];

  var GAMES = [
    {
      id: 'clear', task: 'b8po-t1',
      name: q('Nước trong nhanh hay chậm?', 'Faster or slower clearing?'),
      rule: q('Mỗi câu đổi đúng một thứ so với bể chuẩn (10 con trai khoẻ, nước 20 °C, mặn vừa, giả sử). Con đoán nước trong nhanh hơn, vẫn thế hay chậm hơn.',
        'Each case changes one thing from a baseline tank (10 healthy oysters, 20 °C, normal salinity, suppose). Guess faster, same or slower.'),
      cases: CLEAR
    },
    {
      id: 'clue', task: 'b8po-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu quan sát được rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each observation carefully, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawClearChange(kind) {
    /* Left panel x=18..182, y=18..162 */
    var frame = kind === 'color' ? '#ea580c' : LINE;
    var tankW = kind === 'plant' ? 128 : 164;
    var s = seaBox(18, 18, tankW, 144, 66, 134, 'green', frame);
    s += algaeDots(32, 80, kind === 'plant' ? 4 : 5, 2, 25, 18);
    if (kind === 'bigger') {
      s += oyster(66, 126, 1.35, true) + oyster(132, 126, 1.35, true);
    } else if (kind === 'plant') {
      s += oyster(58, 128, 0.85, true) + oyster(106, 128, 0.85, true);
    } else {
      s += oyster(68, 128, 0.85, kind !== 'cold' && kind !== 'fresh') +
        oyster(128, 128, 0.85, kind !== 'cold' && kind !== 'fresh');
    }
    if (kind === 'cold') {
      s += thermo(158, 28, 0.25, BLUE);
    } else if (kind === 'warm') {
      s += thermo(158, 28, 0.78, '#ea580c') + sun(48, 38, 8);
    } else if (kind === 'fresh') {
      s += rainCloud(100, 32);
    } else if (kind === 'color') {
      s += rect(22, 22, 156, 136, 'none', '#ea580c', 3.5, 8);
    } else if (kind === 'plant') {
      s += rect(154, 134, 24, 24, '#b45309', LINE, 1.5, 3) +
        path('M166,134 V108 M166,124 L156,112 M166,120 L176,109', GREEN, 2.8, ' stroke-linecap="round"');
    }
    return s;
  }

  function drawClearResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var mode = ans === 0 ? 'clear' : ans === 1 ? 'clear' : 'green';
    var s = '<g class="found">' + seaBox(224, 18, 158, 144, 66, 134, mode);
    if (ans === 0) {
      s += oyster(276, 126, 1.0, true) + oyster(332, 126, 1.0, true) +
        checkMark(246, 40);
    } else if (ans === 1) {
      s += algaeDots(246, 86, 3, 1, 36, 14) +
        oyster(276, 128, 0.85, true) + oyster(332, 128, 0.85, true) +
        path('M238,36 H256 M238,44 H256', BLUE, 3.5, ' stroke-linecap="round"');
    } else {
      s += algaeDots(240, 78, 5, 2, 26, 18) +
        oyster(276, 128, 0.85, false) + oyster(332, 128, 0.85, false) +
        KL.svg.arrow(246, 26, 246, 54, RED, 4);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'weak') {
      s += oyster(cx, cy + 4, 0.9, false) + crossMark(cx + 12, cy - 10, 6);
    } else if (kind === 'spit') {
      s += oyster(cx - 6, cy + 4, 0.85, true) + dot(cx + 13, cy - 6, 5, '#fef9c3', AMBER);
    } else if (kind === 'pump') {
      s += oyster(cx, cy + 2, 0.95, true) +
        path('M' + (cx - 20) + ',' + (cy - 6) + ' Q' + (cx - 10) + ',' + (cy - 10) + ' ' + (cx - 4) + ',' + (cy - 2) +
          ' M' + (cx + 8) + ',' + (cy - 2) + ' Q' + (cx + 14) + ',' + (cy - 10) + ' ' + (cx + 20) + ',' + (cy - 6),
          SURF, 2.2, ' stroke-linecap="round"');
    } else if (kind === 'waste') {
      s += oyster(cx, cy - 6, 0.8, true) +
        dot(cx - 7, cy + 12, 3, DARKSAND) + dot(cx + 1, cy + 14, 3, DARKSAND) + dot(cx + 8, cy + 12, 3, DARKSAND);
    } else if (kind === 'crumb') {
      s += '<polygon points="' + (cx - 12) + ',' + (cy + 8) + ' ' + (cx - 4) + ',' + (cy - 6) + ' ' + (cx + 2) + ',' + (cy + 6) + '" fill="' + SHELL + '" stroke="' + LINE + '" stroke-width="1.2"/>' +
        '<polygon points="' + (cx + 4) + ',' + (cy + 10) + ' ' + (cx + 12) + ',' + (cy - 2) + ' ' + (cx + 16) + ',' + (cy + 10) + '" fill="' + SHELL2 + '" stroke="' + LINE + '" stroke-width="1.2"/>';
    } else if (kind === 'feed') {
      s += dot(cx - 8, cy - 8, 2.6, AMBER) + dot(cx + 2, cy - 4, 2.6, AMBER) +
        dot(cx - 3, cy + 4, 2.6, AMBER) + dot(cx + 9, cy + 6, 2.6, AMBER) + dot(cx - 9, cy + 10, 2.6, AMBER);
    } else if (kind === 'light') {
      s += sun(cx - 8, cy - 11, 5) +
        path('M' + (cx - 4) + ',' + (cy - 4) + ' L' + (cx + 6) + ',' + (cy + 6), AMBER, 2) +
        seagrass(cx + 6, cy + 18, 16, false);
    } else if (kind === 'seed') {
      s += oyster(cx - 6, cy - 5, 0.8, true) +
        dot(cx + 9, cy + 4, 2.5, GREEN) + dot(cx + 12, cy + 12, 2.5, GREEN);
    } else if (kind === 'heat') {
      s += rect(cx - 3.5, cy - 17, 7, 24, '#f8fafc', LINE, 1.3, 3.5) +
        rect(cx - 2, cy - 11, 4, 18, RED, null, 0, 2) +
        dot(cx, cy + 10, 5.5, RED, LINE);
    } else if (kind === 'sand') {
      s += dot(cx, cy, 8, '#d6c7a9', WOOD) + dot(cx - 3, cy - 2, 1.5, WOOD) + dot(cx + 3, cy + 2, 1.5, WOOD);
    } else if (kind === 'nacre') {
      s += dot(cx, cy, 14, '#fef9c3', AMBER) + dot(cx, cy, 9.5, '#ffffff', AMBER) +
        dot(cx, cy, 5, '#fef3c7', AMBER) + dot(cx, cy, 2, AMBER);
    } else if (kind === 'press') {
      s += KL.svg.arrow(cx, cy - 18, cx, cy - 5, SLATE, 3) +
        dot(cx, cy, 5, SHELL2, LINE) +
        KL.svg.arrow(cx, cy + 18, cx, cy + 5, SLATE, 3);
    } else if (kind === 'drink') {
      s += dot(cx, cy, 12, SEA, SURF) + dot(cx - 4, cy - 4, 3, '#ffffff');
    } else if (kind === 'algae') {
      s += dot(cx, cy, 14, '#dcfce7', GREEN) +
        dot(cx - 5, cy - 3, 2.8, ALGA, GREEN) + dot(cx + 4, cy - 4, 2.8, ALGA, GREEN) +
        dot(cx - 2, cy + 5, 2.8, ALGA, GREEN) + dot(cx + 6, cy + 4, 2.8, ALGA, GREEN);
    } else if (kind === 'grow') {
      s += seagrass(cx, cy + 14, 22, false);
    } else if (kind === 'moresun') {
      s += sun(cx, cy - 6, 7) + rect(cx - 16, cy + 8, 32, 6, WOOD, LINE, 1.2, 2);
    } else if (kind === 'saltier') {
      s += rect(cx - 12, cy - 10, 8, 8, '#ffffff', BLUE, 1.4, 1) +
        rect(cx + 2, cy - 4, 8, 8, '#ffffff', BLUE, 1.4, 1) +
        rect(cx - 6, cy + 4, 8, 8, '#ffffff', BLUE, 1.4, 1);
    } else if (kind === 'flowin') {
      s += KL.svg.arrow(cx - 18, cy, cx + 2, cy, SURF, 3.5) +
        dot(cx - 10, cy - 9, 2.4, ALGA, GREEN) + dot(cx - 2, cy + 10, 2.4, ALGA, GREEN) +
        oyster(cx + 12, cy, 0.65, true);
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
    if (c.game === 'clear') {
      s += drawClearChange(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawClearResult(c.answer);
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
    KL.ui.addStyle('b8-pearl-oyster-w', '.b8po .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8po .wk-seg{flex-wrap:wrap}.b8po .wk-seg button{min-height:46px;min-width:48px}.b8po .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8po'), redraw = [];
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
    marks: marks, CLEAR: CLEAR, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, seaBox: seaBox, oyster: oyster,
      cage: cage, raftBeam: raftBeam, algaeDots: algaeDots, seagrass: seagrass,
      sun: sun, rainCloud: rainCloud, thermo: thermo, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-pearl-oyster/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
