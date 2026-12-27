/* Widget for c8-tofu: (1) whether a pot of hot soy milk yields more, the same,
 * or fewer curds when one thing changes compared with a standard pot (hot soy milk
 * that has slightly too little sour whey poured in); (2) what six real observations
 * about soy milk, whey clarity, litmus paper, pressing weight, and over-acidified tofu
 * tell you (Option A, B, or C).
 * Every guess comes before its result; only the first guess of each case counts.
 * All cases in Game 1 are made-up models (giả sử); Game 2 presents real observations.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|mm|cm|m|%|°C|giây|phút|giờ|ngày|ca|mẻ|lần|cốc|thìa)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|kg|mm|cm|m|%|°C|seconds?|minutes?|hours?|days?|ladles?|batches?|times?|cups?|teaspoons?)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    SURF = '#0284c7', MIST = '#e0f2fe', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', GOLD = '#f59e0b', CREAM = '#fef9c3', MILK = '#fefce8',
    WHEY = '#fde68a', CURD = '#fffbeb', BEAN = '#eab308', BEAN_DARK = '#a16207',
    WOOD = '#b45309', POT_BODY = '#94a3b8', POT_DARK = '#475569';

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
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '') + '/>';
  }
  function ellipse(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') + '/>';
  }
  function soyBean(cx, cy, r) {
    var k = r || 7;
    return ellipse(cx, cy, k * 1.15, k * 0.85, BEAN, BEAN_DARK, 1.5) +
      path('M' + r1(cx - k * 0.45) + ',' + r1(cy) + ' Q' + r1(cx) + ',' + r1(cy - k * 0.25) + ' ' + r1(cx + k * 0.45) + ',' + r1(cy), BEAN_DARK, 1.4, ' stroke-linecap="round"');
  }
  function pot(x, y, w, h, liqFill, steam) {
    var s = rect(x - 8, y + 12, 10, 12, POT_DARK, LINE, 1.5, 3) +
      rect(x + w - 2, y + 12, 10, 12, POT_DARK, LINE, 1.5, 3) +
      rect(x, y + 8, w, h - 8, POT_BODY, LINE, 2, 8) +
      ellipse(x + w / 2, y + 10, w / 2 - 2, 9, liqFill || MILK, LINE, 2);
    if (steam) {
      var cx = x + w / 2;
      s += path('M' + r1(cx - 16) + ',' + r1(y - 2) + ' Q' + r1(cx - 20) + ',' + r1(y - 10) + ' ' + r1(cx - 14) + ',' + r1(y - 17) +
        ' M' + r1(cx) + ',' + r1(y - 4) + ' Q' + r1(cx - 4) + ',' + r1(y - 12) + ' ' + r1(cx + 2) + ',' + r1(y - 19) +
        ' M' + r1(cx + 16) + ',' + r1(y - 2) + ' Q' + r1(cx + 12) + ',' + r1(y - 10) + ' ' + r1(cx + 18) + ',' + r1(y - 17),
        SLATE, 2.2, ' stroke-linecap="round"');
    }
    return s;
  }
  function cup(x, y, w, h, liqFill, level) {
    var lvl = level == null ? 0.65 : level;
    var lh = Math.round((h - 8) * lvl);
    return rect(x, y, w, h, '#ffffff', LINE, 2, 6) +
      rect(x + 3, y + h - 3 - lh, w - 6, lh, liqFill || MILK, null, 0, 4) +
      path('M' + r1(x + 3) + ',' + r1(y + h - 3 - lh) + ' H' + r1(x + w - 3), SLATE, 1.5);
  }
  function ladle(x, y, w, h, bodyFill, handleFill) {
    return rect(x, y, w, h, bodyFill || '#f8fafc', LINE, 2, 5) +
      path('M' + r1(x + w) + ',' + r1(y + 6) + ' L' + r1(x + w + 24) + ',' + r1(y - 8), handleFill || LINE, 4, ' stroke-linecap="round"');
  }
  function curdHeap(cx, yBase, size, extra) {
    /* size: 'small' (fewer), 'mid' (same), 'big' (more) — visually distinct sizes */
    var r = size === 'big' ? 14 : size === 'small' ? 8 : 11;
    var dx = size === 'big' ? 18 : size === 'small' ? 11 : 14;
    var s = '<g class="curd-heap" data-size="' + size + '"' + (extra || '') + '>';
    s += dot(cx - dx, yBase - r, r, CURD, AMBER) +
      dot(cx + dx, yBase - r, r, CURD, AMBER) +
      dot(cx, yBase - r, r * 1.05, CURD, AMBER);
    if (size !== 'small') {
      s += dot(cx - dx * 0.5, yBase - r * 2.1, r * 0.9, CURD, AMBER) +
        dot(cx + dx * 0.5, yBase - r * 2.1, r * 0.9, CURD, AMBER);
    }
    if (size === 'big') {
      s += dot(cx, yBase - r * 3.1, r * 0.85, CURD, AMBER);
    }
    return s + '</g>';
  }
  function tofuBlock(x, y, w, h, firm) {
    var fill = firm ? '#fef3c7' : '#fffbeb';
    var stroke = firm ? AMBER : '#cbd5e1';
    var s = rect(x, y, w, h, fill, stroke, firm ? 2.4 : 2, 6);
    if (firm) {
      s += path('M' + r1(x + 8) + ',' + r1(y + h * 0.35) + ' H' + r1(x + w - 8) +
        ' M' + r1(x + 8) + ',' + r1(y + h * 0.68) + ' H' + r1(x + w - 8), '#fcd34d', 1.5);
    }
    return s;
  }
  function pressMould(x, y, w, h, weightH) {
    var wh = weightH || 20;
    return rect(x, y + wh + 6, w, h, '#e2e8f0', LINE, 2, 5) +
      rect(x + 6, y + wh + 14, w - 12, h - 20, CURD, AMBER, 1.8, 3) +
      rect(x + 12, y, w - 24, wh, '#64748b', LINE, 2, 4, ' class="press-weight" data-wh="' + wh + '"') +
      path('M' + r1(x + w / 2) + ',' + r1(y + wh) + ' V' + r1(y + wh + 14), LINE, 3);
  }
  function lemon(cx, cy, r) {
    return ellipse(cx, cy, r * 1.25, r * 0.9, '#fde047', '#ca8a04', 2) +
      dot(cx - r * 1.2, cy, 2.5, '#ca8a04') + dot(cx + r * 1.2, cy, 2.5, '#ca8a04');
  }
  function proteinDot(cx, cy, r, charged) {
    var s = dot(cx, cy, r, '#fef3c7', AMBER);
    if (charged) {
      s += path('M' + r1(cx - r * 0.45) + ',' + r1(cy) + ' H' + r1(cx + r * 0.45), RED, 2.4, ' stroke-linecap="round"');
    }
    return s;
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /* Left-side scene for Game 1 (strictly inside x in [18..184], y in [18..164]) */
  function yieldCasePic(kind) {
    if (kind === 'moreSour') {
      return pot(46, 94, 96, 62, MILK, false) +
        ladle(66, 36, 26, 20, WHEY, LINE) +
        path('M79,56 V84', GOLD, 3, ' stroke-dasharray="4 3" stroke-linecap="round"') +
        dot(79, 88, 3, GOLD);
    }
    if (kind === 'dilute') {
      return cup(28, 36, 46, 56, MIST, 0.85) +
        path('M78,60 Q98,60 108,82', SURF, 3.2, ' stroke-linecap="round"') +
        pot(82, 96, 86, 58, '#f1f5f9', false) +
        dot(114, 86, 3, SURF) + dot(122, 92, 3, SURF);
    }
    if (kind === 'thinMilk') {
      return pot(46, 94, 98, 62, '#f8fafc', false) +
        soyBean(76, 52, 7) + soyBean(114, 52, 7) +
        path('M95,66 V88', SLATE, 2.6, ' stroke-linecap="round"');
    }
    if (kind === 'blueLadle') {
      return pot(46, 94, 96, 62, MILK, false) +
        ladle(66, 36, 32, 26, '#3b82f6', BLUE) +
        path('M82,64 V86', GOLD, 2.8, ' stroke-dasharray="4 3" stroke-linecap="round"');
    }
    if (kind === 'corner') {
      return rect(24, 134, 152, 22, '#e2e8f0', LINE, 2, 4) +
        rect(30, 82, 54, 52, 'none', SLATE, 2, 6, ' stroke-dasharray="5 4"') +
        path('M90,106 H112', BLUE, 3, ' stroke-linecap="round"') +
        pot(118, 86, 54, 48, MILK, false);
    }
    /* richMilk */
    return pot(46, 94, 98, 62, CREAM, false) +
      soyBean(56, 38, 7) + soyBean(80, 34, 7) + soyBean(104, 38, 7) +
      soyBean(68, 56, 7) + soyBean(92, 56, 7) + soyBean(116, 56, 7) +
      ladle(132, 40, 24, 22, WHEY, LINE);
  }

  /* Every miniIcon stays strictly inside x in [48, 76] and y in [yc - 14, yc + 14] (cx = 62) */
  function miniIcon(cx, cy, kind) {
    if (kind === 'pulp') {
      return rect(cx - 11, cy - 10, 22, 20, '#fef3c7', LINE, 1.6, 3) +
        rect(cx - 9, cy + 3, 18, 5, BEAN_DARK, null, 0, 2);
    }
    if (kind === 'oil') {
      return rect(cx - 11, cy - 10, 22, 20, MIST, LINE, 1.6, 3) +
        dot(cx - 4, cy - 5, 3, GOLD) + dot(cx + 4, cy - 5, 3, GOLD);
    }
    if (kind === 'float') {
      return rect(cx - 11, cy - 10, 22, 20, MILK, LINE, 1.6, 3) +
        dot(cx - 5, cy - 4, 2.2, AMBER) + dot(cx + 4, cy - 3, 2.2, AMBER) +
        dot(cx - 3, cy + 4, 2.2, AMBER) + dot(cx + 5, cy + 3, 2.2, AMBER);
    }
    if (kind === 'doneCurd') {
      return rect(cx - 11, cy - 10, 22, 20, WHEY, LINE, 1.6, 3) +
        dot(cx - 3, cy + 2, 4.5, CURD, AMBER) + dot(cx + 4, cy + 3, 4, CURD, AMBER);
    }
    if (kind === 'burnt') {
      return rect(cx - 11, cy - 10, 22, 20, '#78350f', LINE, 1.6, 3) +
        path('M' + (cx - 4) + ',' + (cy - 3) + ' L' + (cx + 4) + ',' + (cy + 5), '#f97316', 2.4);
    }
    if (kind === 'waterAdd') {
      return rect(cx - 11, cy - 10, 22, 20, MIST, LINE, 1.6, 3) +
        dot(cx, cy, 4, SURF);
    }
    if (kind === 'moreLeft') {
      return rect(cx - 11, cy - 10, 22, 20, MILK, LINE, 1.6, 3) +
        dot(cx - 5, cy - 3, 2.5, AMBER) + dot(cx + 5, cy - 4, 2.5, AMBER) + dot(cx, cy + 4, 3.5, CURD, AMBER);
    }
    if (kind === 'tooMuch') {
      return rect(cx - 11, cy - 10, 22, 20, WHEY, LINE, 1.6, 3) +
        path('M' + (cx - 6) + ',' + cy + ' H' + (cx + 6) + ' M' + cx + ',' + (cy - 6) + ' V' + (cy + 6), RED, 2.4);
    }
    if (kind === 'skins') {
      return rect(cx - 11, cy - 10, 22, 20, '#f1f5f9', LINE, 1.6, 3) +
        ellipse(cx - 3, cy, 4, 2.5, BEAN_DARK) + ellipse(cx + 4, cy + 3, 4, 2.5, BEAN_DARK);
    }
    if (kind === 'base') {
      return rect(cx - 5, cy - 11, 10, 22, '#a855f7', LINE, 1.5, 2) +
        rect(cx - 4, cy, 8, 10, '#2563eb', null, 0, 1);
    }
    if (kind === 'acid') {
      return rect(cx - 5, cy - 11, 10, 22, '#a855f7', LINE, 1.5, 2) +
        rect(cx - 4, cy, 8, 10, RED, null, 0, 1);
    }
    if (kind === 'neutral') {
      return rect(cx - 5, cy - 11, 10, 22, '#a855f7', LINE, 1.5, 2);
    }
    if (kind === 'lostProt') {
      return rect(cx - 11, cy - 10, 22, 20, '#ffffff', SLATE, 1.6, 3, ' stroke-dasharray="3 2"');
    }
    if (kind === 'waterOut') {
      return rect(cx - 11, cy - 10, 22, 12, CURD, AMBER, 1.5, 2) +
        dot(cx - 5, cy + 8, 2.6, SURF) + dot(cx + 5, cy + 8, 2.6, SURF);
    }
    if (kind === 'airIn') {
      return rect(cx - 11, cy - 10, 22, 20, CURD, AMBER, 1.5, 3) +
        dot(cx - 4, cy - 2, 3, '#ffffff', SLATE) + dot(cx + 4, cy + 3, 3, '#ffffff', SLATE);
    }
    if (kind === 'underCook') {
      return rect(cx - 11, cy - 10, 22, 20, MIST, LINE, 1.6, 3) +
        path('M' + (cx - 6) + ',' + (cy + 4) + ' H' + (cx + 6), BLUE, 2.4);
    }
    if (kind === 'littleSour') {
      return rect(cx - 11, cy - 10, 22, 20, MILK, LINE, 1.6, 3) +
        dot(cx, cy - 4, 2.5, GOLD);
    }
    /* tightNet */
    return rect(cx - 10, cy - 9, 20, 18, '#fde68a', AMBER, 2, 3) +
      path('M' + (cx - 6) + ',' + (cy - 5) + ' L' + (cx + 6) + ',' + (cy + 5) + ' M' + (cx + 6) + ',' + (cy - 5) + ' L' + (cx - 6) + ',' + (cy + 5), AMBER, 2);
  }

  /* ---------- Game 1: More curds or fewer curds? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var YIELD_OPTS = [
    q('Nhiều óc đậu hơn nồi chuẩn', 'More curds than standard'),
    q('Vẫn bằng nồi chuẩn', 'Same as standard'),
    q('Ít óc đậu hơn nồi chuẩn', 'Fewer curds than standard')
  ];
  var YIELD_SHORT = [
    q('Nhiều hơn', 'More curds'),
    q('Vẫn thế', 'Same amount'),
    q('Ít hơn', 'Fewer curds')
  ];
  function yCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'yield', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: YIELD_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var YIELDS = [
    yCase('y1', 'moreSour', 'Thêm nửa ca', 'Half ladle more', 0,
      q('Giả sử rót thêm nửa ca nước chua vào nồi chuẩn vốn đang hơi thiếu nước chua. Lượng óc đậu thu được ra sao?',
        'Suppose you add half a ladle more sour whey to the standard pot, which has slightly too little. How much curd forms?'),
      q('Nồi chuẩn đang hơi thiếu nước chua nên nhiều protein còn lơ lửng; thêm nửa ca giúp phần này kết thêm óc đậu.',
        'The standard pot had slightly too little sour whey, leaving proteins floating; half a ladle more turns more of them into curds.')),
    yCase('y2', 'dilute', 'Pha loãng', 'Diluted whey', 2,
      q('Giả sử pha loãng nước chua bằng nhiều nước lã rồi vẫn rót đúng số ca như nồi chuẩn. Lượng óc đậu ra sao?',
        'Suppose you dilute the sour whey with lots of plain water and still pour the same number of ladles. How much curd forms?'),
      q('Pha loãng làm lượng acid trong mỗi ca ít đi hẳn, nên càng ít hạt protein kết lại thành óc đậu hơn nồi chuẩn.',
        'Diluting lowers the acid inside each ladle, so fewer protein particles link into curds than in the standard pot.')),
    yCase('y3', 'thinMilk', 'Sữa xay loãng', 'Thin soy milk', 2,
      q('Giả sử nồi sữa đậu được xay loãng hơn, dùng ít hạt đậu tương hơn trong cùng lượng nước. Lượng óc đậu ra sao?',
        'Suppose the soy milk is ground thinner using fewer soybeans in the same amount of water. How much curd forms?'),
      q('Dùng ít đậu tương hơn nghĩa là nồi sữa có ít protein hơn ngay từ đầu, nên lượng óc đậu tạo thành ít hơn.',
        'Using fewer soybeans means less protein in the pot from the start, so fewer curds can form.')),
    yCase('y4', 'blueLadle', 'Đổi ca xanh', 'Blue ladle', 1,
      q('Giả sử thợ đổi sang chiếc ca màu xanh cùng cỡ để múc đúng lượng nước chua như nồi chuẩn. Lượng óc đậu ra sao?',
        'Suppose the maker switches to a blue ladle of the exact same size to pour the same sour whey. How much curd forms?'),
      q('Màu chiếc ca không làm đổi lượng sữa đậu hay lượng acid rót vào nồi, nên lượng óc đậu vẫn bằng nồi chuẩn.',
        'The ladle’s colour does not change the soy milk or the acid poured in, so the curd amount stays the same.')),
    yCase('y5', 'corner', 'Đổi góc bếp', 'Other corner', 1,
      q('Giả sử đặt nồi sữa đậu ở một góc bếp khác có cùng nhiệt độ rồi làm y hệt nồi chuẩn. Lượng óc đậu ra sao?',
        'Suppose you set the pot in another corner of the kitchen at the same temperature and repeat the standard pot. How much curd forms?'),
      q('Chỉ dời nồi sang góc khác trong cùng bếp không đổi nguyên liệu hay nhiệt độ, nên lượng óc đậu vẫn như cũ.',
        'Moving the pot to another spot at the same temperature changes neither ingredients nor heat, so curds stay the same.')),
    yCase('y6', 'richMilk', 'Sữa xay đặc', 'Richer milk', 0,
      q('Giả sử nồi sữa đậu xay đặc từ nhiều hạt đậu tương hơn, và nước chua cũng tăng theo tương ứng. Lượng óc đậu ra sao?',
        'Suppose the soy milk is ground richer with more soybeans, and sour whey is increased to match. How much curd forms?'),
      q('Sữa đậu xay đặc có nhiều protein hơn cùng lượng nước chua tương xứng, nên kết lại thành nhiều óc đậu hơn.',
        'Richer soy milk holds more protein along with matching sour whey, so it forms more curds than standard.'))
  ];

  /* ---------- Game 2: What does this clue tell you? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function sCase(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    sCase('s1', [
      ['pulp', 'Còn lẫn nhiều bã', 'Coarse pulp left'],
      ['oil', 'Chỉ toàn giọt dầu', 'Only oil drops'],
      ['float', 'Hạt nhỏ lơ lửng', 'Tiny bits stay up']
    ], 2,
      q('Sữa đậu đã lọc kĩ để yên trong nồi vẫn trắng đục đều, không lắng thành lớp dưới đáy. Dấu này nói gì?',
        'Well-strained soy milk left resting in a pot stays evenly milky without settling to the bottom. What does this clue tell you?'),
      q('Vô số hạt protein rất nhỏ lơ lửng đều khắp nồi chứ không tự tụ lại hay chìm xuống đáy.',
        'Countless tiny protein particles stay evenly suspended instead of clumping together or sinking.')),
    sCase('s2', [
      ['doneCurd', 'Protein đã kết gọn', 'Curds mostly set'],
      ['burnt', 'Nồi sữa bị khét', 'Milk got scorched'],
      ['waterAdd', 'Pha quá nhiều nước', 'Too much tap water']
    ], 0,
      q('Sau khi rót nước chua và quấy đều, phần nước tách ra quanh óc đậu trở nên trong và hơi vàng. Dấu này nói gì?',
        'After pouring sour whey and stirring, the liquid separating around the curds turns clear and pale yellow. What does this tell you?'),
      q('Phần lớn hạt protein đã gom vào các mảng óc đậu nên phần nước còn lại không còn trắng đục nữa.',
        'Most protein particles have gathered into curds, leaving the remaining liquid clear instead of milky.')),
    sCase('s3', [
      ['moreLeft', 'Còn nhiều đạm nổi', 'Protein still left'],
      ['tooMuch', 'Đã thừa nước chua', 'Too much sour whey'],
      ['skins', 'Chỉ còn bã vỏ đậu', 'Only bean skins']
    ], 0,
      q('Trong nồi mới có ít óc đậu mà phần nước tách ra xung quanh vẫn còn trắng đục như sữa. Dấu này nói gì?',
        'Only a few curds have appeared and the liquid around them still looks as white as milk. What does this show?'),
      q('Nước tách ra vẫn trắng đục báo hiệu nhiều hạt protein vẫn đang lơ lửng trong nước chưa kết thành óc đậu.',
        'Milky leftover liquid signals that plenty of protein particles are still floating and have not joined the curds.')),
    sCase('s4', [
      ['base', 'Nước có tính base', 'Whey is a base'],
      ['acid', 'Nước có tính acid', 'Whey is acidic'],
      ['neutral', 'Nước trung tính', 'Whey is neutral']
    ], 1,
      q('Nhúng mẩu giấy quỳ tím vào ca nước chua để dành từ mẻ đậu trước, giấy đổi sang màu đỏ. Dấu này nói gì?',
        'Dipping purple litmus paper into sour whey saved from an earlier tofu batch turns the paper red. What does this tell you?'),
      q('Giấy quỳ tím hoá đỏ chứng tỏ nước đậu để lên men tự nhiên đã tạo ra chất có tính acid.',
        'Purple litmus turning red shows that naturally fermented tofu whey contains acid.')),
    sCase('s5', [
      ['lostProt', 'Mất hết chất đạm', 'Protein washed out'],
      ['waterOut', 'Nước đã chảy bớt', 'Water drained out'],
      ['airIn', 'Không khí tràn vào', 'Air filled curds']
    ], 1,
      q('Sau khi đặt vật ép óc đậu trong khuôn vải một lúc, nhấc bìa đậu ra cân thấy nhẹ hẳn đi so với lúc mới múc. Dấu này nói gì?',
        'After pressing curds in a cloth mould for a while, the tofu block weighs noticeably less than the freshly ladled curds. What does this show?'),
      q('Khi ép, phần nước bị giữ trong mạng óc đậu chảy qua lớp vải thoát ra ngoài nên bìa đậu nhẹ hẳn đi.',
        'Pressing pushes trapped water out through the cloth, making the finished tofu block much lighter.')),
    sCase('s6', [
      ['underCook', 'Sữa chưa được đun', 'Milk was uncooked'],
      ['littleSour', 'Thiếu nước chua', 'Too little whey'],
      ['tightNet', 'Mạng co, nhả nước', 'Net shrank tightly']
    ], 2,
      q('Lỡ rót quá tay nước chua vào nồi sữa đậu, bìa đậu làm xong bị cứng và khô xốp. Dấu này nói gì?',
        'After accidentally pouring far too much sour whey into the pot, the tofu turns out hard and crumbly. What does this tell you?'),
      q('Quá nhiều nước chua làm mạng lưới protein co chặt lại và nhả quá nhiều nước ra ngoài, khiến đậu bị cứng.',
        'Excess sour whey makes the protein network contract tightly and expel too much water, turning the tofu hard.'))
  ];

  var GAMES = [
    {
      id: 'yield', task: 'c8tf-t1',
      name: q('Óc đậu nhiều hơn hay ít hơn?', 'More curds or fewer curds?'),
      rule: q('Mọi ca đều là mô hình giả sử, chỉ đổi đúng một thứ so với nồi chuẩn (sữa đậu nóng, đã rót hơi thiếu nước chua). Con đoán thu được nhiều óc đậu hơn, vẫn thế hay ít hơn.',
        'Every case is a made-up model changing just one thing from a standard pot (hot soy milk with slightly too little sour whey). Guess more curds, same amount, or fewer curds.'),
      cases: YIELDS
    },
    {
      id: 'sign', task: 'c8tf-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng hiện tượng quen thuộc khi làm đậu phụ rồi chọn một trong ba ý A, B, C.',
        'Read each familiar observation from tofu making, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawYield(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += yieldCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'more' : c.answer === 1 ? 'same' : 'fewer';
      var sz = c.answer === 0 ? 'big' : c.answer === 1 ? 'mid' : 'small';
      s += '<g class="found" data-state="' + st + '">';
      s += rect(238, 136, 114, 14, POT_BODY, LINE, 1.8, 5) +
        curdHeap(295, 136, sz);
      if (c.answer === 0) {
        s += dot(358, 44, 15, '#ffffff', GREEN) + checkMark(358, 44);
      } else if (c.answer === 1) {
        s += dot(358, 44, 15, '#ffffff', BLUE) +
          path('M350,40 H366 M350,48 H366', BLUE, 3.2, ' stroke-linecap="round"');
      } else {
        s += dot(358, 44, 15, '#ffffff', RED) + crossMark(358, 44, 6);
      }
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Nhiều hay ít?', 'More or fewer?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = YIELD_SHORT[c.answer];
      var rCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawSign(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (8 + 88 * c.answer) + '" width="388" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 52 + 88 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += KL.svg.t(22, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        miniIcon(62, yc, row[0]) +
        KL.svg.t(220, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(372, yc) : crossMark(372, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'yield' ? drawYield(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-tofu-w', '.c8tf .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8tf .wk-seg{flex-wrap:wrap}.c8tf .wk-seg button{min-height:46px;min-width:48px}.c8tf .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8tf'), redraw = [];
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

    var pic = KL.svg.create(400, 280, {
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
      var c = now();
      pic.setAttribute('viewBox', c.game === 'yield' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, YIELDS: YIELDS, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ellipse: ellipse,
      soyBean: soyBean, pot: pot, cup: cup, ladle: ladle,
      curdHeap: curdHeap, tofuBlock: tofuBlock, pressMould: pressMould,
      lemon: lemon, proteinDot: proteinDot,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-tofu/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
