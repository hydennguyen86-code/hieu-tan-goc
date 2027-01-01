/* Widget for c8-hartshorn-biscuit:
 * (1) Higher or lower rise? (6 assumed cases compared with a +6 mm baseline; answers [2, 0, 0, 1, 1, 2])
 * (2) What does this sign show? (6 observations from oven and teacher lab tests; answers [0, 2, 2, 1, 1, 0])
 * Every guess comes before its result; only the first guess of each case counts.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|mm|cm|phút|ngày|năm|câu|mol|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|mm|cm|minutes?|min|days?|years?|yr|cases?|sentences?|mol|times?)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#2563eb',
    STEAM = '#38bdf8', CO2 = '#475569', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', BISCUIT = '#f59e0b', CRUST = '#92400e', OVEN = '#e2e8f0';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + '/>';
  }
  function ellipse(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') + '/>';
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8),
      GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) +
      ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }
  function grain(x, y, r) { return dot(x, y, r || 5, '#ffffff', SLATE, 1.5); }
  function nh3(x, y, r) { return dot(x, y, r || 5, BLUE); }
  function co2(x, y, r) { return dot(x, y, r || 5, CO2); }
  function steam(x, y, r) { return dot(x, y, r || 5, 'none', STEAM, 2); }
  function biscuit(cx, baseY, w, h) {
    var lx = cx - w / 2, ty = baseY - h;
    return rect(lx, ty, w, h, BISCUIT, CRUST, 1.8, Math.min(12, h * 0.45)) +
      dot(cx - w * 0.25, ty + h * 0.48, 2.5, '#fef3c7') +
      dot(cx, ty + h * 0.56, 2.5, '#fef3c7') +
      dot(cx + w * 0.25, ty + h * 0.46, 2.5, '#fef3c7');
  }
  function oven(x, y, w, h, warm) {
    return rect(x, y, w, h, OVEN, SLATE, 2, 6) +
      rect(x + 10, y + 14, w - 20, h - 30, warm ? '#fef3c7' : '#f8fafc', CRUST, 1.6, 4) +
      dot(x + 16, y + 7, 2.5, LINE) + dot(x + 28, y + 7, 2.5, LINE);
  }
  function tube(cx, topY, w, h) {
    return rect(cx - w / 2, topY, w, h, '#f8fafc', SLATE, 2, w / 2);
  }

  /* Left-side action scene for Game 1 (strictly inside x in [18..184], y in [18..164]) */
  function riseCasePic(kind) {
    if (kind === 'more') {
      return rect(38, 126, 124, 14, '#94a3b8', LINE, 1.6, 4) +
        biscuit(100, 126, 86, 24) +
        grain(78, 54, 6) + grain(100, 48, 6) + grain(122, 54, 6) + grain(90, 68, 6) + grain(112, 68, 6) +
        path('M100,78 V96 M94,90 L100,96 L106,90', BLUE, 2.5, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    if (kind === 'less') {
      return rect(38, 126, 124, 14, '#94a3b8', LINE, 1.6, 4) +
        biscuit(100, 126, 86, 24) +
        grain(100, 58, 5.5) +
        path('M100,74 V96 M94,90 L100,96 L106,90', SLATE, 2.5, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    if (kind === 'cold') {
      return oven(40, 40, 120, 108, false) +
        KL.svg.t(100, 100, '30\u00a0°C', '30 °C', { size: 22, weight: 800, fill: BLUE });
    }
    if (kind === 'tray') {
      return rect(30, 88, 58, 16, '#94a3b8', LINE, 1.6, 4) +
        path('M94,96 H112 M106,90 L112,96 L106,102', SLATE, 2.5, ' stroke-linecap="round" stroke-linejoin="round"') +
        rect(118, 88, 58, 16, '#475569', LINE, 1.6, 4);
    }
    if (kind === 'tin') {
      return rect(30, 64, 54, 62, '#bfdbfe', LINE, 1.6, 6) +
        path('M90,95 H110 M104,89 L110,95 L104,101', SLATE, 2.5, ' stroke-linecap="round" stroke-linejoin="round"') +
        rect(116, 64, 54, 62, '#fde68a', LINE, 1.6, 6);
    }
    /* halfMore */
    return rect(38, 126, 124, 14, '#94a3b8', LINE, 1.6, 4) +
      biscuit(100, 126, 86, 24) +
      grain(68, 48, 6) + grain(88, 44, 6) + grain(108, 44, 6) + grain(128, 48, 6) +
      grain(78, 64, 6) + grain(100, 64, 6) + grain(120, 64, 6);
  }

  /* Mini icons for Game 2 (strictly inside x in [48..76], y in [cy-14..cy+14]) */
  function miniIcon(cx, cy, kind) {
    if (kind === 'nh3') return nh3(cx - 5, cy - 3, 4.5) + nh3(cx + 5, cy + 4, 4.5) + nh3(cx + 2, cy - 7, 3.5);
    if (kind === 'burn') return rect(cx - 9, cy + 2, 18, 8, '#78350f', LINE, 1.2, 2) + path('M' + cx + ',' + (cy - 10) + ' Q' + (cx + 6) + ',' + (cy - 2) + ' ' + cx + ',' + (cy + 2), RED, 2.2);
    if (kind === 'rust') return rect(cx - 10, cy - 4, 20, 12, '#94a3b8', LINE, 1.2, 2) + dot(cx - 3, cy + 2, 3, '#c2410c') + dot(cx + 4, cy + 1, 2.5, '#c2410c');
    if (kind === 'stick') return rect(cx - 6, cy - 11, 12, 22, '#f8fafc', SLATE, 1.4, 5) + grain(cx - 3, cy - 2, 2.5) + grain(cx + 3, cy + 4, 2.5);
    if (kind === 'diss') return rect(cx - 9, cy - 8, 18, 18, '#bae6fd', SLATE, 1.4, 2) + grain(cx, cy + 3, 2.5);
    if (kind === 'toGas') return nh3(cx - 6, cy - 4, 3.5) + co2(cx + 6, cy - 2, 3.5) + steam(cx, cy + 6, 3.5);
    if (kind === 'sand') return rect(cx - 10, cy - 6, 20, 14, BISCUIT, CRUST, 1.2, 3) + dot(cx - 4, cy + 1, 2, '#64748b') + dot(cx + 4, cy + 2, 2, '#64748b');
    if (kind === 'cut') return rect(cx - 10, cy - 6, 20, 14, BISCUIT, CRUST, 1.2, 3) + path('M' + (cx - 6) + ',' + (cy - 6) + ' L' + (cx + 6) + ',' + (cy + 8), LINE, 1.6);
    if (kind === 'puff') return rect(cx - 10, cy - 6, 20, 14, BISCUIT, CRUST, 1.2, 4) + dot(cx - 4, cy, 2.5, '#fef3c7') + dot(cx + 4, cy + 2, 2.5, '#fef3c7');
    if (kind === 'crack') return rect(cx - 6, cy - 11, 12, 22, '#f8fafc', SLATE, 1.4, 5) + path('M' + (cx - 5) + ',' + cy + ' L' + (cx + 5) + ',' + (cy + 5), RED, 1.6);
    if (kind === 'vapour') return steam(cx - 5, cy - 3, 4) + steam(cx + 5, cy + 3, 4);
    if (kind === 'melt') return ellipse(cx, cy + 6, 10, 4, '#bae6fd', SLATE, 1.2) + grain(cx, cy - 4, 3.5);
    if (kind === 'o2') return dot(cx - 4, cy, 4, '#22c55e') + dot(cx + 4, cy, 4, '#22c55e');
    if (kind === 'co2') return co2(cx - 5, cy - 2, 4.5) + co2(cx + 5, cy + 3, 4.5);
    if (kind === 'base') return rect(cx - 5, cy - 11, 10, 22, '#3b82f6', LINE, 1.2, 2);
    if (kind === 'acid') return rect(cx - 5, cy - 11, 10, 22, RED, LINE, 1.2, 2);
    return rect(cx - 8, cy - 8, 16, 16, '#e2e8f0', SLATE, 1.2, 3);
  }

  /* ---------- Game 1: Higher or lower rise? Answers: [2, 0, 0, 1, 1, 2] ---------- */
  var RISE_OPTS = [
    q('Thấp hơn 6 mm', 'Lower than 6 mm'),
    q('Gần như vẫn thế', 'About the same'),
    q('Cao hơn 6 mm', 'Higher than 6 mm')
  ];
  var RISE_SHORT = [
    q('Thấp hơn', 'Lower'),
    q('Vẫn thế', 'Same'),
    q('Cao hơn', 'Higher')
  ];
  function s1Case(id, kind, tagVi, tagEn, answer, resH, resVi, resEn, ask, why) {
    return {
      id: id, game: 'rise', kind: kind, tag: q(tagVi, tagEn), resH: resH, res: q(resVi, resEn),
      keys: [0, 1, 2], opts: RISE_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var RISE_CASES = [
    s1Case('r1', 'more', 'Thêm bột khai', 'More powder', 2, 42, '+7,5 mm', '+7.5 mm',
      q('Giả sử cho thêm một chút bột khai so với mẻ mẫu nở 6 mm. Bánh nở cao hơn hay thấp hơn?',
        'Suppose you add a bit more baker\'s ammonia than the +6 mm baseline. Higher or lower rise?'),
      q('Giả sử nở thêm 7,5 mm: thêm bột khai sinh thêm khí đẩy bột cao hơn.',
        'Assumed +7.5 mm rise: more powder releases more gas to lift the dough.')),
    s1Case('r2', 'less', 'Bớt bột khai', 'Less powder', 0, 16, '+3,5 mm', '+3.5 mm',
      q('Giả sử cho bớt bột khai so với mẻ mẫu nở 6 mm. Bánh nở cao hơn hay thấp hơn?',
        'Suppose you use less baker\'s ammonia than the +6 mm baseline. Higher or lower rise?'),
      q('Giả sử nở thêm 3,5 mm: ít bột khai hơn nên lượng khí đẩy bột ít đi.',
        'Assumed +3.5 mm rise: less powder makes less gas to lift the dough.')),
    s1Case('r3', 'cold', 'Quên bật lò', 'Oven off', 0, 9, '+1 mm', '+1.0 mm',
      q('Giả sử quên bật lò nên khay chỉ ấm cỡ 30 °C. Bánh nở cao hơn hay thấp hơn 6 mm?',
        'Suppose the oven is off so the tray stays around 30 °C. Higher or lower than 6 mm?'),
      q('Giả sử chỉ nở 1 mm: 30 °C còn dưới 60 °C nên bột khai hầu như chưa phân huỷ.',
        'Assumed +1 mm rise: 30 °C is below 60 °C, so the powder barely decomposes.')),
    s1Case('r4', 'tray', 'Đổi màu khay', 'Tray colour', 1, 28, '+6 mm', '+6.0 mm',
      q('Giả sử đổi sang khay khác màu nhưng cùng loại, cùng lò và bột. Bánh nở ra sao?',
        'Suppose you switch to a different colour tray of the same type, oven and dough. How does it rise?'),
      q('Giả sử vẫn nở 6 mm: màu khay cùng loại không đổi lượng khí sinh ra.',
        'Assumed still +6 mm: tray colour of the same type does not change gas output.')),
    s1Case('r5', 'tin', 'Đổi hộp đựng', 'Different tin', 1, 28, '+6 mm', '+6.0 mm',
      q('Giả sử đổi hộp đựng bánh sau khi nướng nguội. Độ nở của bánh thay đổi thế nào?',
        'Suppose you change the storage tin after the biscuits cool. How does their rise change?'),
      q('Giả sử vẫn nở 6 mm: hộp đựng bánh nguội không đổi độ nở trong lò.',
        'Assumed still +6 mm: the storage tin after cooling does not affect oven rise.')),
    s1Case('r6', 'halfMore', 'Gấp rưỡi bột', '1.5x powder', 2, 48, '+10 mm', '+10.0 mm',
      q('Giả sử cho bột khai nhiều gấp rưỡi mẻ mẫu nở 6 mm. Bánh nở cao hơn hay thấp hơn?',
        'Suppose you use half as much baker\'s ammonia again over the +6 mm baseline. Higher or lower?'),
      q('Giả sử nở thêm 10 mm: nhiều bột khai hơn sinh nhiều khí đẩy bánh lên cao hơn.',
        'Assumed +10 mm rise: more powder releases more gas and pushes the biscuit higher.'))
  ];

  /* ---------- Game 2: What does this sign show? Answers: [0, 2, 2, 1, 1, 0] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function s2Case(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    s2Case('s1', [
      ['nh3', 'Có khí amoniac', 'Ammonia gas'],
      ['burn', 'Đường bị cháy', 'Sugar burnt'],
      ['rust', 'Khay bị gỉ sét', 'Rusty tray']
    ], 0,
      q('Thợ vừa mở cửa lò nướng bánh quy thì nghe mùi khai xộc ra. Dấu này nói gì?',
        'The baker opens the biscuit oven and a sharp ammonia smell rushes out. What does this sign show?'),
      q('Mùi khai đặc trưng báo hiệu có khí amoniac thoát ra từ phản ứng phân huỷ.',
        'The sharp smell signals ammonia gas escaping from the decomposition.')),
    s2Case('s2', [
      ['stick', 'Hạt dính thành', 'Stuck to glass'],
      ['diss', 'Hạt tan vô nước', 'Dissolved'],
      ['toGas', 'Rắn thành khí', 'Solid to gases']
    ], 2,
      q('Thầy cô đổ hạt trắng vô ống nghiệm rồi đun trong phòng thí nghiệm; xong không còn hạt nào. Dấu này nói gì?',
        'A teacher heats white grains in a lab test tube until none remain. What does this sign show?'),
      q('Chất rắn đã phân huỷ thành các chất khí và hơi bay đi nên không còn hạt rắn.',
        'The solid decomposed into gases and vapour, leaving no solid grains behind.')),
    s2Case('s3', [
      ['sand', 'Cát lẫn trong bột', 'Sand in flour'],
      ['cut', 'Dao khía mặt bánh', 'Knife cuts'],
      ['puff', 'Khí đẩy bột phồng', 'Gas puffed dough']
    ], 2,
      q('Bẻ đôi chiếc bánh quy chín thấy ruột bánh có rất nhiều lỗ li ti. Dấu này nói gì?',
        'Breaking a baked biscuit open reveals many tiny holes inside. What does this sign show?'),
      q('Các lỗ li ti là chỗ khí từng nở ra, đẩy khối bột bánh phồng lên.',
        'The tiny holes are spaces where expanding gas pushed the dough upward.')),
    s2Case('s4', [
      ['crack', 'Ống nghiệm nứt', 'Cracked tube'],
      ['vapour', 'Có hơi nước ra', 'Water vapour'],
      ['melt', 'Bột chảy lỏng', 'Melted powder']
    ], 1,
      q('Trong phòng thí nghiệm, thầy cô đun hạt trắng thấy miệng ống nghiệm đọng giọt nước. Dấu này nói gì?',
        'In the lab, water droplets form on the rim of the tube heated by the teacher. What does this sign show?'),
      q('Giọt nước đọng trên miệng ống nghiệm cho biết phản ứng có sinh ra hơi nước.',
        'Water droplets on the tube rim show that water vapour was produced.')),
    s2Case('s5', [
      ['o2', 'Có khí oxygen', 'Oxygen gas'],
      ['co2', 'Có khí CO₂', 'CO₂ gas'],
      ['vapour', 'Chỉ có hơi nước', 'Steam only']
    ], 1,
      q('Thầy cô dẫn khí đã lọc hết mùi khai qua nước vôi trong thì thấy nước vôi đục. Dấu này nói gì?',
        'A teacher passes the gas (with ammonia filtered out) into limewater and it turns cloudy. What does this sign show?'),
      q('Nước vôi trong hoá đục là dấu hiệu đặc trưng của khí carbon dioxide (CO₂).',
        'Cloudy limewater is the classic test showing carbon dioxide (CO₂) gas.')),
    s2Case('s6', [
      ['base', 'Khí có tính base', 'Basic gas'],
      ['acid', 'Khí có tính acid', 'Acidic gas'],
      ['none', 'Khí không mùi', 'Odourless gas']
    ], 0,
      q('Thầy cô đưa giấy quỳ đỏ ẩm lại gần miệng ống nghiệm đang đun thì giấy đổi sang xanh. Dấu này nói gì?',
        'A teacher holds moist red litmus paper near the heated tube mouth and it turns blue. What does this sign show?'),
      q('Giấy quỳ đỏ ẩm đổi sang xanh cho biết khí khai sinh ra có tính base.',
        'Moist red litmus turning blue shows the sharp gas has basic properties.'))
  ];

  var GAMES = [
    {
      id: 'rise', task: 'c8vn-t1',
      name: q('Bánh nở cao hay thấp?', 'Higher or lower rise?'),
      rule: q('Mọi ca đều giả sử, đổi đúng một thứ so với mẻ mẫu nở cao thêm 6 mm. Con đoán bánh nở thấp hơn, gần như vẫn thế hay cao hơn.',
        'All cases are assumed, changing one thing from a +6 mm baseline. Guess whether the rise is lower, about the same, or higher.'),
      cases: RISE_CASES
    },
    {
      id: 'sign', task: 'c8vn-t2',
      name: q('Dấu này nói gì?', 'What does this sign show?'),
      rule: q('Đọc từng dấu hiệu ở lò bánh và thí nghiệm thầy cô làm (trò đứng xa nhìn), rồi chọn Ý A, B hoặc C.',
        'Read each sign from the oven and teacher lab tests (watched from afar), then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawRise(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += riseCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      s += '<g class="found">' +
        rect(236, 134, 128, 14, '#94a3b8', LINE, 1.6, 4) +
        biscuit(300, 134, 92, c.resH) +
        KL.svg.t(300, 52, c.res.vi, c.res.en, { size: 22, weight: 800, fill: BLUE }) +
        '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Độ nở?', 'Rise?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = RISE_SHORT[c.answer];
      var rCol = c.answer === 2 ? GREEN : c.answer === 1 ? BLUE : RED;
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
        KL.svg.t(219, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(372, yc) : crossMark(372, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'rise' ? drawRise(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-hartshorn-biscuit-w', '.c8vn .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8vn .wk-seg{flex-wrap:wrap}.c8vn .wk-seg button{min-height:46px;min-width:48px}.c8vn .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8vn'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'rise' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, RISE_CASES: RISE_CASES, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ellipse: ellipse,
      grain: grain, nh3: nh3, co2: co2, steam: steam,
      biscuit: biscuit, oven: oven, tube: tube,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-hartshorn-biscuit/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
