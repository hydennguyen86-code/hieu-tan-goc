/* Widget for c8-turmeric-stain: (1) predicting the colour of a dry yellow turmeric stain on white
 * cloth after one action (all yellow, all red-brown, or partly yellow and partly red-brown):
 * soaking in bar-soap water, splashing drops of bar-soap water, draping cloth so only one end dips
 * in bar-soap water, covering with lemon juice, soaking in distilled water, adult with gloves
 * soaking in limewater;
 * (2) reading six real-world clues about turmeric indicator (red stain rinsed in lots of clean
 * water returns to yellow with same shape, wash basin water turns orange-red after rubbing with
 * soap, pH 7 liquid keeps stain yellow, turmeric settles in water but dyes alcohol deep yellow,
 * dilute soap turns strip orange while limewater turns it dark red, sun-dried stained cloth fades
 * faster than cloth kept in a cupboard).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mg|ml|ngày|câu|lần|cốc|giọt|que|chỗ)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|mg|ml|days?|cases?|times?|cups?|drops?|sticks?|spots?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', WATER = '#bae6fd', SURF = '#0284c7', BLUE = '#1d4ed8',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706',
    TURM = '#facc15', TURM_EDGE = '#ca8a04',
    REDBROWN = '#b91c1c', REDBROWN_DARK = '#7f1d1d',
    ORANGE = '#ea580c', SOAP = '#e0f2fe', CLOTH = '#ffffff';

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

  /** White T-shirt outline with a turmeric stain. mode: 'yellow' | 'red' | 'half' | 'spots' */
  function shirt(cx, cy, s, mode) {
    var k = s || 1;
    var pts = [
      (cx - 20 * k) + ',' + (cy - 30 * k),
      (cx - 10 * k) + ',' + (cy - 30 * k),
      (cx - 4 * k) + ',' + (cy - 24 * k),
      (cx + 4 * k) + ',' + (cy - 24 * k),
      (cx + 10 * k) + ',' + (cy - 30 * k),
      (cx + 20 * k) + ',' + (cy - 30 * k),
      (cx + 36 * k) + ',' + (cy - 14 * k),
      (cx + 28 * k) + ',' + (cy - 2 * k),
      (cx + 22 * k) + ',' + (cy - 8 * k),
      (cx + 22 * k) + ',' + (cy + 32 * k),
      (cx - 22 * k) + ',' + (cy + 32 * k),
      (cx - 22 * k) + ',' + (cy - 8 * k),
      (cx - 28 * k) + ',' + (cy - 2 * k),
      (cx - 36 * k) + ',' + (cy - 14 * k)
    ].join(' ');
    var out = poly(pts, CLOTH, LINE, 1.8 * k);
    if (mode === 'yellow') {
      out += oval(cx, cy + 4 * k, 15 * k, 9 * k, TURM, TURM_EDGE, -6);
    } else if (mode === 'red') {
      out += oval(cx, cy + 4 * k, 15 * k, 9 * k, REDBROWN, REDBROWN_DARK, -6);
    } else if (mode === 'half') {
      out += oval(cx - 7 * k, cy + 4 * k, 9 * k, 8 * k, REDBROWN, REDBROWN_DARK) +
        oval(cx + 7 * k, cy + 4 * k, 9 * k, 8 * k, TURM, TURM_EDGE);
    } else if (mode === 'spots') {
      out += oval(cx, cy + 4 * k, 15 * k, 9 * k, TURM, TURM_EDGE, -6) +
        dot(cx - 6 * k, cy + 2 * k, 3.2 * k, REDBROWN) +
        dot(cx + 5 * k, cy + 6 * k, 3.2 * k, REDBROWN) +
        dot(cx + 1 * k, cy + 1 * k, 2.5 * k, REDBROWN);
    }
    return out;
  }

  /** Turmeric indicator strip: top yellow, dipped bottom either yellow or red-brown */
  function strip(cx, cy, s, tipCol) {
    var k = s || 1, w = 14 * k, h = 54 * k;
    return rect(cx - w / 2, cy - h / 2, w, h, TURM, TURM_EDGE, 1.4 * k, 3) +
      rect(cx - w / 2, cy + h * 0.08, w, h * 0.42, tipCol || TURM, LINE, 1.1 * k, 2);
  }

  /** Beaker/cup with liquid */
  function cup(cx, cy, s, liqCol) {
    var k = s || 1, w = 42 * k, h = 44 * k;
    return rect(cx - w / 2, cy - h / 2, w, h, '#ffffff', LINE, 1.8 * k, 5) +
      rect(cx - w / 2 + 2, cy - h * 0.04, w - 4, h * 0.52, liqCol || WATER, null, 0, 3);
  }

  /** Bar of soap with bubbles */
  function soapBar(cx, cy, s) {
    var k = s || 1;
    return rect(cx - 18 * k, cy - 10 * k, 36 * k, 20 * k, '#fbcfe8', '#be185d', 1.6 * k, 7) +
      dot(cx + 16 * k, cy - 12 * k, 4 * k, '#ffffff', SURF) +
      dot(cx + 22 * k, cy - 5 * k, 3 * k, '#ffffff', SURF);
  }

  /** Horizontal pH scale 0..14 with 7 at centre and turmeric band 7.4..8.6 just right of 7 */
  function phScale(x, y, w, h) {
    var out = '';
    var cols = ['#dc2626', '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', '#22c55e',
      '#14b8a6', '#06b6d4', '#0ea5e9', '#3b82f6', '#6366f1', '#7c3aed', '#6d28d9'];
    var cw = w / 14;
    for (var i = 0; i < 14; i++) {
      out += rect(x + i * cw, y, cw + 0.5, h, cols[i], null, 0, 0);
    }
    out += rect(x, y, w, h, 'none', LINE, 1.8, 4);
    /* Mark 7 in the middle */
    var x7 = x + 7 * cw;
    out += path('M' + r1(x7) + ',' + r1(y - 6) + ' V' + r1(y + h + 6), INK, 2.2);
    /* Highlight turmeric change zone 7.4..8.6 just right of 7 */
    var xA = x + 7.4 * cw, xB = x + 8.6 * cw;
    out += rect(xA, y - 5, xB - xA, h + 10, 'none', REDBROWN, 3, 2);
    return out;
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: What colour will the stain turn? Answer places: [1, 2, 2, 0, 0, 1] ---------- */
  var COL_OPTS = [
    q('Vàng cả vệt', 'All yellow'),
    q('Đỏ nâu cả vệt', 'All red-brown'),
    q('Chỗ vàng, chỗ đỏ nâu', 'Partly yellow, partly red-brown')
  ];
  function kCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'color', kind: kind, tag: tag, keys: [0, 1, 2], opts: COL_OPTS, answer: answer, ask: ask, why: why };
  }
  var COL_CASES = [
    kCase('k1', 'soakSoap', q('nhúng ngập nước xà phòng', 'soak in bar-soap water'), 1,
      q('Mảnh vải trắng có một vệt nghệ vàng khô. Nhúng ngập cả vệt vào nước xà phòng bánh thì vệt nghệ sẽ có màu gì?',
        'A white cloth has a dry yellow turmeric stain. If you soak the whole stain in bar-soap water, what colour does it turn?'),
      q('Nước xà phòng bánh có tính base nên toàn bộ vệt nghệ ngập trong nước đều chuyển đỏ nâu.',
        'Bar-soap water is basic, so the entire submerged stain turns red-brown.')),
    kCase('k2', 'soapDrops', q('vài giọt xà phòng bắn vào', 'drops of soap splash on'), 2,
      q('Mảnh vải trắng có một vệt nghệ vàng khô. Chỉ vài giọt nước xà phòng bánh bắn lấm tấm lên vệt thì vệt nghệ sẽ có màu gì?',
        'A white cloth has a dry yellow turmeric stain. If only a few drops of bar-soap water splash onto it, what colour does it look?'),
      q('Chỉ đúng mấy chấm gặp nước xà phòng chuyển đỏ nâu, còn phần vệt khô xung quanh vẫn vàng.',
        'Only the spots hit by soap drops turn red-brown, while the untouched stain stays yellow.')),
    kCase('k3', 'halfDip', q('một đầu ngập nước xà phòng', 'one end dipped in soap'), 2,
      q('Vắt mảnh vải qua thành chậu sao cho chỉ một đầu vệt nghệ ngập trong nước xà phòng bánh. Vệt nghệ sẽ có màu gì?',
        'Drape the stained cloth over a basin rim so only one end of the stain dips into bar-soap water. What colour does it look?'),
      q('Đầu ngập nước xà phòng chuyển đỏ nâu đúng theo mép nước, còn đầu khô ngoài thành chậu vẫn vàng.',
        'The dipped end turns red-brown right up to the waterline while the dry end stays yellow.')),
    kCase('k4', 'lemonCover', q('nhỏ nước chanh phủ kín', 'cover with lemon juice'), 0,
      q('Mảnh vải trắng có một vệt nghệ vàng khô. Nhỏ nước chanh phủ kín cả vệt thì vệt nghệ sẽ có màu gì?',
        'A white cloth has a dry yellow turmeric stain. If you cover the whole stain with lemon juice, what colour is it?'),
      q('Nước chanh có tính acid nên chất màu curcumin trong nghệ vẫn giữ nguyên màu vàng.',
        'Lemon juice is acidic, so the turmeric pigment curcumin stays yellow.')),
    kCase('k5', 'distilled', q('nhúng ngập nước cất', 'soak in distilled water'), 0,
      q('Mảnh vải trắng có một vệt nghệ vàng khô. Nhúng ngập cả vệt vào nước cất thì vệt nghệ sẽ có màu gì?',
        'A white cloth has a dry yellow turmeric stain. If you soak the whole stain in distilled water, what colour is it?'),
      q('Nước cất trung tính (pH 7), thấp hơn ngưỡng đổi màu 7,4 nên cả vệt vẫn giữ màu vàng.',
        'Distilled water is neutral (pH 7), below the 7.4 shift zone, so the stain stays yellow.')),
    kCase('k6', 'limewater', q('nhúng ngập nước vôi trong', 'soak in limewater'), 1,
      q('Người lớn đeo găng nhúng ngập cả vệt nghệ vàng vào nước vôi trong. Vệt nghệ sẽ có màu gì?',
        'An adult wearing gloves soaks the whole yellow turmeric stain in limewater. What colour does it turn?'),
      q('Nước vôi trong có tính base rõ nên toàn bộ vệt nghệ chuyển sang màu đỏ nâu.',
        'Limewater is clearly basic, so the entire turmeric stain turns red-brown.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['dyeGone', q('nghệ đã bay hết', 'turmeric is gone')],
      ['clothBurn', q('vải đã bị cháy', 'cloth got burned')],
      ['soapWash', q('xà phòng trôi đi', 'soap rinsed away')]
    ], 2,
      q('Vệt nghệ đang đỏ nâu, xả thật nhiều nước sạch thì lại về màu vàng và vẫn còn nguyên hình vệt. Dấu này nói gì?',
        'A red-brown stain returns to yellow with the same shape after heavy rinsing in clean water. What does this clue say?'),
      q('Nước sạch cuốn trôi hết xà phòng (base), còn chất màu nghệ hầu như không tan trong nước nên vẫn ở lại vải (Ý C).',
        'Clean water rinses away the basic soap while water-insoluble turmeric stays on the cloth (Choice C).')),
    cCase('u2', [
      ['leftCloth', q('nghệ rời bớt vải', 'some left fabric')],
      ['soapRed', q('xà phòng vốn đỏ', 'soap was red')],
      ['waterRust', q('nước máy bị gỉ', 'tap water rusted')]
    ], 0,
      q('Vò áo dính nghệ với xà phòng trong chậu nước trong, một lát sau nước trong chậu ngả màu cam đỏ. Dấu này nói gì?',
        'Rubbing a turmeric-stained shirt with soap in clear water turns the basin water orange-red. What does this clue say?'),
      q('Dung dịch có tính base hoà tan được nghệ tốt hơn nước lã nên đã kéo bớt một phần nghệ rời khỏi vải (Ý A).',
        'Basic soap water dissolves turmeric better than plain water, lifting part of it off the cloth (Choice A).')),
    cCase('u3', [
      ['notBase', q('không tính base', 'not a base')],
      ['fakeTurm', q('nghệ bị hỏng màu', 'turmeric broke')],
      ['needHeat', q('thiếu nước nóng', 'needed hot water')]
    ], 0,
      q('Một chai nước rửa ghi pH 7, nhỏ lên vệt nghệ vàng thấy màu vẫn vàng nguyên. Dấu này nói gì?',
        'A wash liquid labelled pH 7 is dropped on a yellow turmeric stain and the colour stays yellow. What does this clue say?'),
      q('Dung dịch pH 7 là trung tính, không có tính base đủ mạnh nên không làm nghệ đổi sang đỏ nâu (Ý A).',
        'A pH 7 liquid is neutral, not basic enough to shift turmeric to red-brown (Choice A).')),
    cCase('u4', [
      ['alcBleach', q('cồn tẩy trắng nghệ', 'alcohol bleaches')],
      ['alcDiss', q('tan tốt trong cồn', 'dissolves in alc.')],
      ['waterCold', q('nước lã quá nặng', 'water too heavy')]
    ], 1,
      q('Khuấy bột nghệ trong nước lã thấy bột lắng gần hết xuống đáy; khuấy trong cồn thì cồn vàng đậm. Dấu này nói gì?',
        'Turmeric powder mostly settles in plain water, yet turns alcohol deep yellow. What does this clue say?'),
      q('Chất màu nghệ tan trong cồn tốt hơn rất nhiều so với trong nước lã (Ý B).',
        'Turmeric pigment dissolves far better in alcohol than in plain water (Choice B).')),
    cCase('u5', [
      ['sameBase', q('hai cốc y hệt pH', 'both same pH')],
      ['diffBase', q('độ base mạnh yếu', 'base strength diff')],
      ['paperBad', q('giấy thử bị ẩm', 'strip was damp')]
    ], 1,
      q('Nhúng hai mẩu giấy nghệ giống nhau: cốc nước xà phòng loãng làm giấy ngả cam, cốc nước vôi trong làm giấy đỏ sẫm. Dấu này nói gì?',
        'Matching turmeric strips turn orange in dilute soap water but dark red in limewater. What does this clue say?'),
      q('Hai dung dịch đều có tính base nhưng độ mạnh yếu (pH) khác nhau nên sắc đỏ đậm nhạt khác nhau (Ý B).',
        'Both liquids are basic, yet their base strength (pH) differs so the shade differs (Choice B).')),
    cCase('u6', [
      ['windBlow', q('gió thổi bay màu', 'wind blew dye')],
      ['cupboard', q('tủ làm tăng màu', 'closet adds dye')],
      ['sunFade', q('nắng làm hỏng màu', 'sun fades dye')]
    ], 2,
      q('Hai mảnh vải dính nghệ như nhau: mảnh phơi nắng cả ngày nhạt màu hẳn so với mảnh cất trong tủ tối. Dấu này nói gì?',
        'Two matching stained cloths: the one left in sunlight all day fades far more than one kept in a dark cupboard. What does this clue say?'),
      q('Ánh sáng mặt trời làm hỏng dần chất màu nghệ nên phơi nắng giúp vết nghệ nhạt đi (Ý C).',
        'Sunlight gradually breaks down turmeric pigment, making sun-dried stains fade (Choice C).'))
  ];

  var GAMES = [
    {
      id: 'color', task: 'c8tm-t1',
      name: q('Vệt nghệ sẽ có màu gì?', 'What colour will the stain turn?'),
      rule: q('Mỗi ca bắt đầu từ cùng một vệt nghệ vàng khô trên vải trắng. Con đoán sau khi làm xong, vệt nghệ sẽ vàng cả vệt, đỏ nâu cả vệt, hay chỗ vàng chỗ đỏ nâu.',
        'Each case starts from the same dry yellow turmeric stain on white cloth. Guess if the stain ends up all yellow, all red-brown, or partly both.'),
      cases: COL_CASES
    },
    {
      id: 'clue', task: 'c8tm-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ từng dấu hiệu thực tế khi thử và giặt vết nghệ rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each real-world turmeric clue carefully, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawColEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the action on yellow stain, NEVER the final colour */
    var s = rect(18, 18, 164, 144, '#ffffff', LINE, 2, 10);
    if (kind === 'soakSoap') {
      s += rect(46, 56, 108, 86, SOAP, SURF, 2, 8) +
        rect(64, 72, 72, 48, CLOTH, LINE, 1.5, 4) +
        oval(100, 96, 20, 11, TURM, TURM_EDGE) +
        soapBar(100, 38, 0.72);
    } else if (kind === 'soapDrops') {
      s += rect(48, 72, 104, 68, CLOTH, LINE, 1.6, 5) +
        oval(100, 106, 26, 14, TURM, TURM_EDGE) +
        dot(86, 48, 4, SURF) + dot(102, 42, 4, SURF) + dot(116, 52, 4, SURF) +
        KL.svg.arrow(100, 56, 100, 76, SURF, 3);
    } else if (kind === 'halfDip') {
      s += rect(92, 66, 74, 76, SOAP, SURF, 2, 6) +
        path('M42,126 L42,60 L126,60 L126,118', CLOTH, 12) +
        path('M42,126 L42,60 L126,60 L126,118', LINE, 1.6) +
        oval(88, 60, 26, 7, TURM, TURM_EDGE);
    } else if (kind === 'lemonCover') {
      s += rect(48, 76, 104, 64, CLOTH, LINE, 1.6, 5) +
        oval(100, 108, 24, 13, TURM, TURM_EDGE) +
        dot(100, 44, 15, '#fde047', AMBER) +
        KL.svg.arrow(100, 62, 100, 82, AMBER, 3);
    } else if (kind === 'distilled') {
      s += rect(46, 56, 108, 86, WATER, SURF, 2, 8) +
        rect(64, 74, 72, 48, CLOTH, LINE, 1.5, 4) +
        oval(100, 98, 20, 11, TURM, TURM_EDGE);
    } else if (kind === 'limewater') {
      s += rect(46, 56, 108, 86, '#e2e8f0', SLATE, 2, 8) +
        rect(64, 74, 72, 48, CLOTH, LINE, 1.5, 4) +
        oval(100, 98, 20, 11, TURM, TURM_EDGE) +
        rect(86, 26, 28, 22, '#93c5fd', BLUE, 1.4, 5);
    }
    return s;
  }

  function drawColResult(ans, kind) {
    /* Right panel x=224..382, y=18..162: shows final stain colour */
    var bg = ans === 0 ? '#fefce8' : ans === 1 ? '#fef2f2' : '#fff7ed';
    var bd = ans === 0 ? AMBER : ans === 1 ? REDBROWN : ORANGE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      rect(250, 56, 106, 72, CLOTH, LINE, 1.8, 6);
    if (ans === 0) {
      s += oval(303, 92, 30, 16, TURM, TURM_EDGE);
    } else if (ans === 1) {
      s += oval(303, 92, 30, 16, REDBROWN, REDBROWN_DARK);
    } else if (kind === 'soapDrops') {
      s += oval(303, 92, 30, 16, TURM, TURM_EDGE) +
        dot(290, 88, 5, REDBROWN) + dot(308, 96, 5, REDBROWN) + dot(314, 86, 4, REDBROWN);
    } else {
      s += oval(289, 92, 18, 15, TURM, TURM_EDGE) + oval(317, 92, 18, 15, REDBROWN, REDBROWN_DARK);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'dyeGone') {
      s += rect(cx - 14, cy - 10, 28, 20, CLOTH, LINE, 1.3, 3);
    } else if (kind === 'clothBurn') {
      s += oval(cx, cy, 12, 9, '#292524', INK);
    } else if (kind === 'soapWash') {
      s += rect(cx - 14, cy - 10, 28, 20, CLOTH, LINE, 1.3, 3) + oval(cx, cy, 9, 5, TURM, TURM_EDGE);
    } else if (kind === 'leftCloth') {
      s += cup(cx, cy + 2, 0.65, ORANGE);
    } else if (kind === 'soapRed') {
      s += rect(cx - 14, cy - 8, 28, 16, REDBROWN, LINE, 1.3, 5);
    } else if (kind === 'waterRust') {
      s += cup(cx, cy + 2, 0.65, '#92400e');
    } else if (kind === 'notBase') {
      s += strip(cx, cy, 0.62, TURM);
    } else if (kind === 'fakeTurm') {
      s += oval(cx, cy, 11, 7, TURM, TURM_EDGE) + crossMark(cx, cy, 6);
    } else if (kind === 'needHeat') {
      s += path('M' + (cx - 6) + ',' + (cy + 10) + ' Q' + (cx - 9) + ',' + cy + ' ' + (cx - 6) + ',' + (cy - 10) +
        ' M' + (cx + 6) + ',' + (cy + 10) + ' Q' + (cx + 3) + ',' + cy + ' ' + (cx + 6) + ',' + (cy - 10), RED, 2);
    } else if (kind === 'alcBleach') {
      s += cup(cx, cy + 2, 0.65, '#ffffff');
    } else if (kind === 'alcDiss') {
      s += cup(cx, cy + 2, 0.65, TURM);
    } else if (kind === 'waterCold') {
      s += cup(cx, cy + 2, 0.65, WATER);
    } else if (kind === 'sameBase') {
      s += strip(cx - 8, cy, 0.56, ORANGE) + strip(cx + 8, cy, 0.56, ORANGE);
    } else if (kind === 'diffBase') {
      s += strip(cx - 8, cy, 0.56, ORANGE) + strip(cx + 8, cy, 0.56, REDBROWN);
    } else if (kind === 'paperBad') {
      s += strip(cx, cy, 0.6, WATER);
    } else if (kind === 'windBlow') {
      s += path('M' + (cx - 14) + ',' + (cy - 5) + ' Q' + cx + ',' + (cy - 12) + ' ' + (cx + 14) + ',' + (cy - 5) +
        ' M' + (cx - 12) + ',' + (cy + 5) + ' Q' + cx + ',' + (cy - 2) + ' ' + (cx + 12) + ',' + (cy + 5), SURF, 2);
    } else if (kind === 'cupboard') {
      s += rect(cx - 13, cy - 13, 26, 26, '#78350f', INK, 1.3, 2);
    } else if (kind === 'sunFade') {
      s += dot(cx, cy - 4, 8, TURM, AMBER) + rect(cx - 12, cy + 8, 24, 6, '#fef9c3', LINE, 1, 2);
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
    if (c.game === 'color') {
      s += drawColEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawColResult(c.answer, c.kind);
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
    KL.ui.addStyle('c8-turmeric-stain-w', '.c8tm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8tm .wk-seg{flex-wrap:wrap}.c8tm .wk-seg button{min-height:46px;min-width:48px}.c8tm .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8tm'), redraw = [];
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
        var sh = st.shown[st.game], c = now();
        return { pressed: !!(sh && sh.id === c.id && sh.pick === i), label: c.opts[i] };
      },
      function (i) {
        var g = st.game, c = now(), b = book[g], sh = st.shown[g];
        if (sh && sh.id === c.id) { st.shown[g] = { id: c.id, pick: sh.pick, again: true }; return; }
        var right = i === c.answer, out = b.guess(c.id, right);
        st.shown[g] = { id: c.id, pick: i, right: right, reopened: out.reopened, freed: out.freed };
        if (ctx && ctx.done && b.count() >= NEED) ctx.done(GAMES[g].task);
      }));
    wrap.appendChild(msg);

    function message(c, sh) {
      var b = book[st.game], n = b.count();
      if (!sh || sh.id !== c.id) {
        if (b.lock[c.id]) return { kind: 'hint', text: q('Câu này đang khoá.' + AGAIN.vi, 'This case is locked.' + AGAIN.en) };
        return { kind: 'hint', text: q('Con đoán trước rồi mới thấy kết quả. Đã đúng ngay lần đầu: ' + n + '/' + NEED + '.',
          'Guess first to see the result. Right on first try: ' + n + '/' + NEED + '.') };
      }
      if (sh.again) return { kind: 'hint', text: q('Câu này đã hiện kết quả rồi. Con chọn câu khác ở hàng trên.', 'This case already showed its result. Pick another case above.') };
      if (sh.old) return { kind: b.ok[c.id] ? 'ok' : 'hint', text: b.ok[c.id] ? c.why : join(c.why, AGAIN) };
      var tail = sh.reopened ? REOPEN : sh.freed ? FREED : null;
      if (sh.right) return { kind: 'ok', text: join(q(c.why.vi + ' (' + n + '/' + NEED + ')', c.why.en + ' (' + n + '/' + NEED + ')'), tail) };
      return { kind: 'bad', text: join(c.why, tail || AGAIN) };
    }

    function render() {
      var c = now(), sh = st.shown[st.game], b = book[st.game];
      var done = !!(sh && sh.id === c.id) || !!b.ok[c.id];
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, done);
      var m = message(c, sh);
      msg.className = 'wk-msg ' + m.kind;
      clear(msg).appendChild(bi(m.text));
    }
    render();
  }

  mount.model = {
    GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, poly: poly,
      shirt: shirt, strip: strip, cup: cup, soapBar: soapBar, phScale: phScale,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-turmeric-stain/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
