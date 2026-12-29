/* Widget for b8-floating-rice: (1) how floating-rice top leaves fare when daily flood rise and stem growth speeds
 * are given (higher above water, same as before, or submerged), (2) reading biological and farming clues about
 * floating rice (post-flood posture, sowing time, ethylene cue, post-harvest stubble, gas diffusion, internode growth).
 * Every guess comes before its result; only the first guess of a case counts. All field cases and speed pairs are
 * made up (giả sử); biology follows Ashikari et al. 2025, Hattori et al. 2009, Fukao & Bailey-Serres 2008,
 * Báo An Giang 2024 and Thanh Niên 2015. Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (km²|km|ha|tấn\/ha|tấn|kg|m|cm\/ngày|cm|ngày|tuần|tháng|năm|lần|chậu|ruộng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (km²|km|ha|tonnes\/ha|t\/ha|kg|m|cm\/day|cm|days?|weeks?|months?|years?|times)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', WATER = '#bae6fd', DEEP = '#7dd3fc', SURF = '#0284c7',
    MUD = '#a67c52', DARKMUD = '#7c5332',
    STEM = '#16a34a', STEMLIGHT = '#86efac', LEAF = '#15803d', WILT = '#ca8a04',
    GRAIN = '#eab308', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', PURPLE = '#7c3aed';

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
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + '/>';
  }
  /** Flooded field cross-section box with sky, floodwater (from waterY to mudY), and mud bed below mudY. */
  function waterBox(x, y, w, h, waterY, mudY) {
    var wy = waterY || (y + 62), my = mudY || (y + h - 22);
    var wave = 'M' + r1(x + 2) + ',' + r1(wy);
    var segs = Math.max(2, Math.round((w - 4) / 36)), step = (w - 4) / segs;
    for (var i = 0; i < segs; i++) {
      var x1 = x + 2 + i * step + step * 0.5, x2 = x + 2 + (i + 1) * step;
      wave += ' Q' + r1(x1) + ',' + r1(wy + (i % 2 ? 3.5 : -3.5)) + ' ' + r1(x2) + ',' + r1(wy);
    }
    return rect(x, y, w, h, SKY, LINE, 2, 10) +
      rect(x + 2, wy, w - 4, my - wy, WATER, null, 0, 2) +
      rect(x + 2, my, w - 4, y + h - my - 2, MUD, null, 0, 6) +
      path('M' + r1(x + 2) + ',' + r1(my) + ' H' + r1(x + w - 2), DARKMUD, 2) +
      path(wave, SURF, 2.6, ' stroke-linecap="round"');
  }
  /** Rice clump anchored in mud at (cx, mudY), reaching topY.
   *  opts: { nodes, wilted, hollow, panicle, stems } */
  function ricePlant(cx, mudY, topY, opts) {
    opts = opts || {};
    var wilted = !!opts.wilted, col = wilted ? WILT : LEAF, sc = wilted ? '#eab308' : STEM;
    var h = Math.max(18, mudY - topY), nodes = opts.nodes || 3;
    var s = path('M' + r1(cx) + ',' + r1(mudY) + ' L' + r1(cx - 10) + ',' + r1(mudY + 11) +
      ' M' + r1(cx) + ',' + r1(mudY) + ' L' + r1(cx - 3) + ',' + r1(mudY + 13) +
      ' M' + r1(cx) + ',' + r1(mudY) + ' L' + r1(cx + 4) + ',' + r1(mudY + 13) +
      ' M' + r1(cx) + ',' + r1(mudY) + ' L' + r1(cx + 11) + ',' + r1(mudY + 11), DARKMUD, 1.8, ' stroke-linecap="round"');
    if (opts.hollow) {
      s += rect(cx - 4.5, topY + 6, 9, h - 6, STEMLIGHT, col, 1.6, 3) +
        path('M' + r1(cx) + ',' + r1(topY + 10) + ' V' + r1(mudY - 2), '#ffffff', 3, ' stroke-dasharray="4 3"');
    } else {
      s += path('M' + r1(cx) + ',' + r1(mudY) + ' V' + r1(topY + 6), sc, 4.2, ' stroke-linecap="round"');
      if (opts.stems !== 1) {
        s += path('M' + r1(cx - 2) + ',' + r1(mudY) + ' Q' + r1(cx - 7) + ',' + r1(mudY - h * 0.5) + ' ' + r1(cx - 5) + ',' + r1(topY + 10), sc, 2.8, ' stroke-linecap="round"') +
          path('M' + r1(cx + 2) + ',' + r1(mudY) + ' Q' + r1(cx + 7) + ',' + r1(mudY - h * 0.5) + ' ' + r1(cx + 5) + ',' + r1(topY + 10), sc, 2.8, ' stroke-linecap="round"');
      }
    }
    for (var i = 1; i <= nodes; i++) {
      var ny = mudY - h * (i / (nodes + 1));
      s += path('M' + r1(cx - 4) + ',' + r1(ny) + ' H' + r1(cx + 4), col, 2.2, ' stroke-linecap="round"');
    }
    var ly = topY + 8;
    s += path('M' + r1(cx) + ',' + r1(ly) + ' Q' + r1(cx - 14) + ',' + r1(ly - 10) + ' ' + r1(cx - 22) + ',' + r1(ly + (wilted ? 8 : -2)) +
      ' M' + r1(cx) + ',' + r1(ly) + ' Q' + r1(cx + 14) + ',' + r1(ly - 10) + ' ' + r1(cx + 22) + ',' + r1(ly + (wilted ? 8 : -2)) +
      ' M' + r1(cx) + ',' + r1(ly + 3) + ' Q' + r1(cx - 8) + ',' + r1(topY - 6) + ' ' + r1(cx - 12) + ',' + r1(topY + (wilted ? 6 : -4)) +
      ' M' + r1(cx) + ',' + r1(ly + 3) + ' Q' + r1(cx + 8) + ',' + r1(topY - 6) + ' ' + r1(cx + 12) + ',' + r1(topY + (wilted ? 6 : -4)),
      col, 2.8, ' stroke-linecap="round"');
    if (opts.panicle) {
      s += path('M' + r1(cx) + ',' + r1(ly) + ' Q' + r1(cx + 10) + ',' + r1(topY - 6) + ' ' + r1(cx + 18) + ',' + r1(topY + 4), GRAIN, 3.2, ' stroke-linecap="round"') +
        dot(cx + 12, topY - 1, 2.6, GRAIN) + dot(cx + 16, topY + 2, 2.6, GRAIN) + dot(cx + 19, topY + 6, 2.6, GRAIN);
    }
    return s;
  }
  /** Small wild fish icon centred at (x, y). */
  function fish(x, y, s, flip) {
    var k = s || 1, d = flip ? -1 : 1;
    return '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(9 * k) + '" ry="' + r1(4.8 * k) + '" fill="#fb923c" stroke="' + LINE + '" stroke-width="1.3"/>' +
      '<polygon points="' + r1(x - d * 8 * k) + ',' + r1(y) + ' ' + r1(x - d * 14 * k) + ',' + r1(y - 4.5 * k) + ' ' + r1(x - d * 14 * k) + ',' + r1(y + 4.5 * k) + '" fill="#f97316" stroke="' + LINE + '" stroke-width="1.2" stroke-linejoin="round"/>' +
      dot(x + d * 4.5 * k, y - 1 * k, r1(1.3 * k), INK);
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
  /** Rain cloud with falling drops centred at (cx, cy). */
  function rainCloud(cx, cy) {
    return dot(cx - 9, cy, 7.5, '#94a3b8') + dot(cx, cy - 4, 9.5, '#94a3b8') + dot(cx + 9, cy, 7.5, '#94a3b8') +
      rect(cx - 9, cy, 18, 7.5, '#94a3b8') +
      path('M' + (cx - 7) + ',' + (cy + 10) + ' L' + (cx - 9) + ',' + (cy + 16) +
        ' M' + cx + ',' + (cy + 10) + ' L' + (cx - 2) + ',' + (cy + 16) +
        ' M' + (cx + 7) + ',' + (cy + 10) + ' L' + (cx + 5) + ',' + (cy + 16), SURF, 2.2, ' stroke-linecap="round"');
  }
  function bubble(x, y, r) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r || 3.5) + '" fill="#ffffff" stroke="' + BLUE + '" stroke-width="1.3"/>';
  }
  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: How do the top leaves fare? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  /* Speed pairs [rise, grow] in cm/day are distinct from p4 (14, 8) and p6 (12, 15, 20, 22, 28). */
  var TIP_OPTS = [q('Cao hơn mặt nước', 'Higher above water'), q('Vẫn như cũ', 'Same as before'), q('Bị chìm xuống', 'Submerged below')];
  function tCase(id, rise, grow, answer, why) {
    return {
      id: id, game: 'tip', rise: rise, grow: grow, keys: [0, 1, 2], opts: TIP_OPTS, answer: answer, why: why,
      ask: q('Giả sử nước lũ dâng ' + rise + ' cm mỗi ngày, còn lúa nổi vươn ' + grow + ' cm mỗi ngày. Sau vài ngày, lá ngọn so với mặt nước ra sao?',
        'Suppose floodwater rises ' + rise + ' cm per day while floating rice grows ' + grow + ' cm per day. After a few days, where are the top leaves?')
    };
  }
  var TIPS = [
    tCase('t1', 7, 16, 0,
      q('Cây vươn 16 cm mỗi ngày, nhanh hơn nước dâng 7 cm mỗi ngày, nên lá ngọn nhô cao hơn mặt nước.',
        'The stem grows 16 cm per day, faster than the 7 cm daily flood rise, so the top leaves rise higher above water.')),
    tCase('t2', 26, 19, 2,
      q('Nước dâng 26 cm mỗi ngày, nhanh hơn mức cây vươn 19 cm mỗi ngày, nên nước đuổi kịp và nhấn chìm lá ngọn.',
        'Water rises 26 cm per day, faster than the 19 cm daily growth, so floodwater overtakes and submerges the tip.')),
    tCase('t3', 23, 11, 2,
      q('Nước dâng 23 cm mỗi ngày, hơn gấp đôi tốc độ cây vươn 11 cm mỗi ngày, nên lá ngọn sớm bị chìm xuống.',
        'Water rises 23 cm per day, over twice the 11 cm daily growth, so the top leaves soon go underwater.')),
    tCase('t4', 9, 9, 1,
      q('Nước dâng 9 cm và cây cũng vươn đúng 9 cm mỗi ngày, nên phần lá ngọn trên mặt nước giữ nguyên như cũ.',
        'Water rises 9 cm and the plant grows 9 cm each day, so the leaves keep the exact same height above water.')),
    tCase('t5', 18, 18, 1,
      q('Tốc độ nước dâng 18 cm mỗi ngày bằng đúng tốc độ cây vươn 18 cm mỗi ngày, nên mức lá ngọn vẫn như cũ.',
        'Flood rise (18 cm/day) equals stem growth (18 cm/day), so the top leaves stay at the same level above water.')),
    tCase('t6', 5, 13, 0,
      q('Cây vươn 13 cm mỗi ngày, nhanh hơn nước lên êm 5 cm mỗi ngày, nên lá ngọn càng vượt cao hơn mặt nước.',
        'Growth of 13 cm per day beats the gentle 5 cm daily rise, lifting the top leaves higher above water.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var VIEW_ABC = [q('Hình A', 'View A'), q('Hình B', 'View B'), q('Hình C', 'View C')];
  var PLAN_ABC = [q('Lịch A', 'Plan A'), q('Lịch B', 'Plan B'), q('Lịch C', 'Plan C')];
  var CUE_ABC = [q('Dấu A', 'Clue A'), q('Dấu B', 'Clue B'), q('Dấu C', 'Clue C')];
  var WAY_ABC = [q('Cách A', 'Way A'), q('Cách B', 'Way B'), q('Cách C', 'Way C')];
  var CARD_ABC = [q('Thẻ A', 'Card A'), q('Thẻ B', 'Card B'), q('Thẻ C', 'Card C')];
  var SIGN_ABC = [q('Mẫu A', 'Sign A'), q('Mẫu B', 'Sign B'), q('Mẫu C', 'Sign C')];
  function cCase(id, opts, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: opts, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('k1', VIEW_ABC, [
      ['upright', q('thân đứng thẳng', 'stands straight up')],
      ['wilt', q('héo rũ rồi chết', 'wilts and dies')],
      ['lodged', q('nằm rạp, ngọn lên', 'lies flat, tips up')]
    ], 2,
      q('Nước lũ vừa rút khỏi ruộng lúa mùa nổi (giả sử). Dáng cây lúa lúc chuẩn bị trổ bông giống hình nào?',
        'Floodwater has just drained from a floating-rice field (suppose). Which posture matches the plants before heading?'),
      q('Thân lúa mùa nổi dài nên khi hết nước đỡ, thân nằm rạp trên đất, còn ngọn cong ngóc lên trổ bông (Hình C).',
        'Long floating-rice stems lie flat once water drains, while the tips curve upward to bear grain (View C).')),
    cCase('k2', PLAN_ABC, [
      ['earlyrain', q('sạ sớm nhờ mưa', 'sown early in rain')],
      ['peakflood', q('gieo lúc đỉnh lũ', 'sown at peak flood')],
      ['afterflood', q('sạ sau khi lũ rút', 'sown after flood')]
    ], 0,
      q('Ba tờ lịch gieo sạ lúa mùa nổi (giả sử). Tờ lịch nào khớp với cách làm để cây đủ cứng trước khi lũ về?',
        'Three sowing plans for floating rice (suppose). Which lets plants grow sturdy before floodwater arrives?'),
      q('Bà con sạ sớm khoảng tháng 5 âm lịch nhờ nước mưa để cây cứng cáp trước khi nước nổi tràn về (Lịch A).',
        'Farmers sow early with rain around the fifth lunar month so plants grow strong before floods arrive (Plan A).')),
    cCase('k3', CUE_ABC, [
      ['ethylene', q('ethylene tích lại', 'ethylene builds up')],
      ['coldwater', q('nước bỗng lạnh đi', 'water turns cold')],
      ['windleaf', q('gió thổi mạnh hơn', 'wind blows harder')]
    ], 0,
      q('Khi nước dâng phủ thân lúa nổi (giả sử), dấu hiệu bên trong nào báo cho các đốt non kéo dài nhanh hơn?',
        'When floodwater covers a floating-rice stem (suppose), which internal cue signals young internodes to lengthen?'),
      q('Nước cản khí ethylene do cây tạo ra thoát ra ngoài nên khí này tích lại trong thân và kích thích đốt vươn (Dấu A).',
        'Water blocks plant-made ethylene from escaping, so it accumulates inside the stem and triggers elongation (Clue A).')),
    cCase('k4', WAY_ABC, [
      ['clearstraw', q('gom bỏ hết gốc rạ', 'clear all stubble')],
      ['mulchcrop', q('phủ đất trồng rẫy', 'mulch for dry crops')],
      ['reflood', q('cho ngập sâu lại', 're-flood deep')]
    ], 1,
      q('Gặt xong vụ lúa mùa nổi, mặt ruộng còn lớp gốc rạ dày (giả sử). Cách tận dụng nào hay được bà con chọn?',
        'After harvesting floating rice, thick stubble covers the ground (suppose). Which use do farmers often choose?'),
      q('Giữ lớp rạ dày phủ mặt đất giúp giữ ẩm và làm nền trồng khoai mì, kiệu sau lũ rất tốt (Cách B).',
        'Keeping thick stubble as soil mulch holds moisture and supports cassava or shallot crops after floods (Way B).')),
    cCase('k5', CARD_ABC, [
      ['fastwater', q('nhanh hơn ở nước', 'faster in water')],
      ['slowwater', q('ở nước rất chậm', 'far slower in water')],
      ['samespeed', q('hai nơi như nhau', 'same in air & water')]
    ], 1,
      q('So tốc độ khuếch tán của khí oxygen trong nước với trong không khí (giả sử). Thẻ nào đúng với tự nhiên?',
        'Compare how fast oxygen diffuses in water versus in air (suppose). Which card matches nature?'),
      q('Trong nước, oxygen và carbon dioxide khuếch tán chậm hơn trong không khí khoảng 10 000 lần (Thẻ B).',
        'In water, oxygen and carbon dioxide diffuse roughly 10,000 times slower than in air (Card B).')),
    cCase('k6', SIGN_ABC, [
      ['lotusleaf', q('lá xoè như lá sen', 'leaves like lotus')],
      ['undergrain', q('trổ hạt dưới nước', 'ripen underwater')],
      ['stretch', q('đốt thân dài ra', 'stem nodes stretch')]
    ], 2,
      q('Khi nước lũ dâng êm thêm nửa mét (giả sử), bộ phận nào của cây lúa mùa nổi thay đổi rõ nhất để theo kịp?',
        'When floodwater rises smoothly by half a metre (suppose), which plant part changes most to keep up?'),
      q('Các đốt thân non kéo dài ra nâng ngọn lúa theo mặt nước (Mẫu C); lá không biến thành lá sen và lúa không trổ hạt dưới nước.',
        'Young stem internodes lengthen to lift the tip with the water (Sign C); leaves do not turn into lotus pads and grain does not ripen underwater.'))
  ];

  var GAMES = [
    {
      id: 'tip', task: 'b8fr-t1',
      name: q('Lá ngọn ra sao?', 'How do the top leaves fare?'),
      rule: q('Mỗi câu cho hai tốc độ giả sử (cm mỗi ngày) của nước dâng và cây vươn. Con đoán lá ngọn sẽ cao hơn mặt nước, vẫn như cũ hay bị chìm.',
        'Each case gives two supposed speeds (cm per day) for flood rise and stem growth. Guess whether top leaves rise higher, stay the same, or sink.'),
      cases: TIPS
    },
    {
      id: 'clue', task: 'b8fr-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ từng dấu hiệu (giả sử) về cây lúa mùa nổi và môi trường ngập nước, rồi chọn A, B hoặc C đúng nhất.',
        'Read each clue (suppose) about floating rice and flooded fields, then pick A, B or C that fits best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawTipLeft(c) {
    /* Left panel x=18..182, y=18..162 */
    var rLen = Math.round(c.rise * 2.4), gLen = Math.round(c.grow * 2.4);
    return waterBox(18, 18, 164, 144, 96, 138) +
      ricePlant(100, 138, 66, { nodes: 2 }) +
      KL.svg.arrow(42, 128, 42, 128 - rLen, BLUE, 4.5) +
      KL.svg.arrow(158, 128, 158, 128 - gLen, GREEN, 4.5);
  }

  function drawTipResult(c) {
    /* Right panel x=224..382, y=18..162 */
    var s = '<g class="found" data-ans="' + c.answer + '">';
    if (c.answer === 0) {
      s += waterBox(224, 18, 158, 144, 86, 138) +
        ricePlant(303, 138, 36, { nodes: 4 }) +
        checkMark(246, 38);
    } else if (c.answer === 1) {
      s += waterBox(224, 18, 158, 144, 74, 138) +
        ricePlant(303, 138, 44, { nodes: 3 }) +
        path('M236,34 H254 M236,42 H254', BLUE, 3.5, ' stroke-linecap="round"');
    } else {
      s += waterBox(224, 18, 158, 144, 48, 138) +
        ricePlant(303, 138, 72, { nodes: 2, wilted: true }) +
        KL.svg.arrow(246, 26, 246, 52, RED, 4);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'upright') {
      s += rect(cx - 20, cy + 12, 40, 8, MUD, null, 0, 2) +
        path('M' + cx + ',' + (cy + 12) + ' V' + (cy - 14), STEM, 3.5, ' stroke-linecap="round"') +
        path('M' + cx + ',' + (cy - 6) + ' L' + (cx - 9) + ',' + (cy - 14) + ' M' + cx + ',' + (cy - 6) + ' L' + (cx + 9) + ',' + (cy - 14), LEAF, 2.2, ' stroke-linecap="round"');
    } else if (kind === 'wilt') {
      s += rect(cx - 20, cy + 12, 40, 8, MUD, null, 0, 2) +
        path('M' + (cx - 6) + ',' + (cy + 12) + ' Q' + cx + ',' + (cy - 8) + ' ' + (cx + 12) + ',' + (cy + 8), WILT, 3.2, ' stroke-linecap="round"') +
        crossMark(cx - 12, cy - 8, 5);
    } else if (kind === 'lodged') {
      s += rect(cx - 20, cy + 12, 40, 8, MUD, null, 0, 2) +
        path('M' + (cx - 16) + ',' + (cy + 11) + ' H' + (cx + 4) + ' Q' + (cx + 10) + ',' + (cy + 11) + ' ' + (cx + 12) + ',' + (cy - 10), STEM, 3.2, ' stroke-linecap="round"') +
        dot(cx + 12, cy - 12, 3, GRAIN);
    } else if (kind === 'earlyrain') {
      s += rainCloud(cx, cy - 9) + rect(cx - 20, cy + 12, 40, 8, MUD, null, 0, 2) +
        path('M' + (cx - 4) + ',' + (cy + 12) + ' V' + (cy + 4) + ' M' + (cx + 5) + ',' + (cy + 12) + ' V' + (cy + 5), LEAF, 2.4, ' stroke-linecap="round"');
    } else if (kind === 'peakflood') {
      s += rect(cx - 22, cy - 12, 44, 24, DEEP, null, 0, 3) + rect(cx - 22, cy + 12, 44, 8, MUD, null, 0, 2) +
        dot(cx - 4, cy + 7, 2.5, GRAIN, DARKMUD) + dot(cx + 5, cy + 8, 2.5, GRAIN, DARKMUD);
    } else if (kind === 'afterflood') {
      s += sun(cx + 10, cy - 10, 5) + rect(cx - 20, cy + 8, 40, 12, '#e7d5b8', null, 0, 2) +
        path('M' + (cx - 10) + ',' + (cy + 10) + ' L' + (cx - 4) + ',' + (cy + 18) + ' M' + (cx + 6) + ',' + (cy + 10) + ' L' + (cx + 12) + ',' + (cy + 18), DARKMUD, 1.4);
    } else if (kind === 'ethylene') {
      s += rect(cx - 22, cy - 8, 44, 28, WATER, null, 0, 3) +
        rect(cx - 6, cy - 14, 12, 30, STEMLIGHT, LEAF, 1.4, 3) +
        dot(cx, cy - 2, 2.6, PURPLE) + dot(cx - 2, cy + 5, 2.6, PURPLE) + dot(cx + 2, cy + 9, 2.6, PURPLE);
    } else if (kind === 'coldwater') {
      s += rect(cx - 22, cy - 4, 44, 24, DEEP, null, 0, 3) +
        path('M' + cx + ',' + (cy - 14) + ' V' + (cy + 8) + ' M' + (cx - 9) + ',' + (cy - 3) + ' H' + (cx + 9), BLUE, 2.4, ' stroke-linecap="round"');
    } else if (kind === 'windleaf') {
      s += path('M' + (cx - 16) + ',' + (cy - 8) + ' H' + (cx + 10) + ' M' + (cx - 12) + ',' + cy + ' H' + (cx + 16) +
        ' M' + (cx - 16) + ',' + (cy + 8) + ' H' + (cx + 8), SLATE, 2.4, ' stroke-linecap="round"');
    } else if (kind === 'clearstraw') {
      s += rect(cx - 20, cy + 8, 40, 12, '#d6b894', null, 0, 2) + crossMark(cx, cy - 6, 7);
    } else if (kind === 'mulchcrop') {
      s += rect(cx - 20, cy + 10, 40, 10, MUD, null, 0, 2) +
        rect(cx - 20, cy + 4, 40, 6, '#eab308', AMBER, 1, 2) +
        path('M' + (cx - 6) + ',' + (cy + 4) + ' V' + (cy - 8) + ' M' + (cx - 6) + ',' + (cy - 4) + ' L' + (cx - 13) + ',' + (cy - 10) +
          ' M' + (cx + 8) + ',' + (cy + 4) + ' V' + (cy - 10) + ' M' + (cx + 8) + ',' + (cy - 5) + ' L' + (cx + 15) + ',' + (cy - 11), LEAF, 2.4, ' stroke-linecap="round"');
    } else if (kind === 'reflood') {
      s += rect(cx - 22, cy - 10, 44, 30, DEEP, null, 0, 4) +
        path('M' + (cx - 16) + ',' + (cy - 4) + ' Q' + (cx - 8) + ',' + (cy - 9) + ' ' + cx + ',' + (cy - 4) +
          ' Q' + (cx + 8) + ',' + (cy + 1) + ' ' + (cx + 16) + ',' + (cy - 4), SURF, 2.2, ' stroke-linecap="round"');
    } else if (kind === 'fastwater') {
      s += rect(cx - 22, cy, 44, 20, WATER, null, 0, 3) +
        KL.svg.arrow(cx - 16, cy + 10, cx + 16, cy + 10, BLUE, 3.2) +
        KL.svg.arrow(cx - 14, cy - 10, cx - 2, cy - 10, SLATE, 2.4);
    } else if (kind === 'slowwater') {
      s += rect(cx - 22, cy, 44, 20, WATER, null, 0, 3) +
        KL.svg.arrow(cx - 16, cy - 10, cx + 16, cy - 10, GREEN, 3.2) +
        KL.svg.arrow(cx - 14, cy + 10, cx - 4, cy + 10, RED, 2.4);
    } else if (kind === 'samespeed') {
      s += rect(cx - 22, cy, 44, 20, WATER, null, 0, 3) +
        KL.svg.arrow(cx - 14, cy - 10, cx + 10, cy - 10, SLATE, 2.6) +
        KL.svg.arrow(cx - 14, cy + 10, cx + 10, cy + 10, BLUE, 2.6);
    } else if (kind === 'lotusleaf') {
      s += rect(cx - 22, cy + 2, 44, 18, WATER, null, 0, 3) +
        '<ellipse cx="' + cx + '" cy="' + (cy + 2) + '" rx="17" ry="6" fill="#22c55e" stroke="' + LEAF + '" stroke-width="1.4"/>';
    } else if (kind === 'undergrain') {
      s += rect(cx - 22, cy - 12, 44, 32, DEEP, null, 0, 3) +
        dot(cx - 5, cy + 2, 3.5, GRAIN, DARKMUD) + dot(cx + 2, cy + 6, 3.5, GRAIN, DARKMUD) + dot(cx + 7, cy, 3.5, GRAIN, DARKMUD);
    } else if (kind === 'stretch') {
      s += rect(cx - 5, cy - 15, 10, 30, STEMLIGHT, LEAF, 1.5, 3) +
        path('M' + (cx - 5) + ',' + (cy - 5) + ' H' + (cx + 5) + ' M' + (cx - 5) + ',' + (cy + 5) + ' H' + (cx + 5), LEAF, 1.8) +
        KL.svg.arrow(cx + 14, cy + 12, cx + 14, cy - 14, GREEN, 3);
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
    if (c.game === 'tip') {
      s += drawTipLeft(c) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawTipResult(c);
      }
      s += KL.svg.t(100, 204, nbVi('nước +' + c.rise + ' cm'), nbEn('water +' + c.rise + ' cm'), { size: 22, weight: 700, fill: BLUE }) +
        KL.svg.t(300, 204, nbVi('cây +' + c.grow + ' cm'), nbEn('rice +' + c.grow + ' cm'), { size: 22, weight: 700, fill: GREEN });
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
    KL.ui.addStyle('b8-floating-rice-w', '.b8fr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8fr .wk-seg{flex-wrap:wrap}.b8fr .wk-seg button{min-height:46px;min-width:48px}.b8fr .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8fr'), redraw = [];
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
    marks: marks, TIPS: TIPS, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, waterBox: waterBox, ricePlant: ricePlant,
      fish: fish, sun: sun, rainCloud: rainCloud, bubble: bubble,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-floating-rice/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
