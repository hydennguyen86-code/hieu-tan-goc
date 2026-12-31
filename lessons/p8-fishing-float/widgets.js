/* Widget for p8-fishing-float: (1) whether a single made-up change to a balanced freshwater
 * fishing float (standing upright, showing five marks, lead hanging clear of the bottom) makes
 * the tip show higher, still five marks, or lower; (2) what six real-world clues about a float
 * tell you (Option A, B, or C). Every guess comes before its result; only the first guess of each
 * case counts. Pure SVG helpers are exported on mount.model.draw. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|mm|cm|cm³|m|N|N\/m³|câu|vạch|kẹp)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|mm|cm|cm³|m|N|N\/m³|cases?|marks?|clips?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SURF = '#0284c7', MIST = '#e0f2fe', WATER = '#bae6fd', SALT = '#a5f3fc',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706', ORANGE = '#ea580c',
    BODY = '#fde68a', LEAD = '#475569', BAIT = '#b45309', BED = '#cbd5e1';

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
  function ellipse(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') + '/>';
  }
  function poly(pts, fill, stroke, sw, extra) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '" stroke-linejoin="round"' : '') +
      (extra || '') + '/>';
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

  /** Water tank / pond slice with horizontal surface line and optional salt tint. */
  function waterBox(x, y, w, h, waterY, opts) {
    opts = opts || {};
    var fill = opts.salty ? SALT : WATER;
    var s = rect(x, y, w, h, '#ffffff', SLATE, 1.8, 8) +
      rect(x + 1.5, waterY, w - 3, y + h - waterY - 1.5, fill, null, 0, 6) +
      path('M' + r1(x + 2) + ',' + r1(waterY) + ' H' + r1(x + w - 2), SURF, 2.2);
    if (opts.bed) {
      s += rect(x + 2, y + h - 10, w - 4, 8, BED, null, 0, 3);
    }
    return s;
  }

  /** Upright or tilted fishing float: thin striped tip on top, grain-shaped plump body,
   *  thin foot, fishing line down to lead weight and bait.
   *  bodyY is the vertical centre of the plump body; tip rises above it. */
  function floatRig(cx, bodyY, opts) {
    opts = opts || {};
    var sc = opts.scale || 1;
    var tipW = (opts.thickTip ? 5.6 : 3.2) * sc;
    var tipH = (opts.tipH || 34) * sc;
    var rx = (opts.bigBody ? 11 : 7.5) * sc;
    var ry = (opts.bigBody ? 22 : 16) * sc;
    var footH = 18 * sc;
    var bodyTop = bodyY - ry;
    var bodyBot = bodyY + ry;
    var tipTop = bodyTop - tipH;
    var footBot = bodyBot + footH;
    var tipCol = opts.tipCol || RED;
    var s = '';
    if (opts.tilted) {
      /* Lying nearly flat on the water surface (no lead weight) */
      s += '<g transform="rotate(74 ' + r1(cx) + ' ' + r1(bodyY) + ')">';
    }
    /* Fishing line from foot down to lead & bait */
    if (!opts.noLine) {
      var leadY = footBot + (opts.lineLen || 18) * sc;
      var baitY = leadY + (opts.baitDrop || 12) * sc;
      s += path('M' + r1(cx) + ',' + r1(footBot) + ' V' + r1(baitY), LINE, 1.5);
      if (!opts.noLead) {
        var lr = (opts.heavyLead ? 5.2 : opts.lightLead ? 2.6 : 3.8) * sc;
        s += rect(cx - lr, leadY - lr * 0.75, lr * 2, lr * 1.5, LEAD, INK, 1.2, 2);
      }
      if (!opts.noBait) {
        var br = (opts.bigBait ? 5.5 : 3.4) * sc;
        s += dot(cx, baitY, br, BAIT, INK);
      }
    }
    /* Thin foot */
    s += path('M' + r1(cx) + ',' + r1(bodyBot) + ' V' + r1(footBot), LINE, 2.2 * sc, ' stroke-linecap="round"');
    /* Plump grain-shaped body */
    s += ellipse(cx, bodyY, rx, ry, opts.bodyFill || BODY, AMBER, 1.8);
    /* Thin striped tip (topmost) */
    s += rect(cx - tipW / 2, tipTop, tipW, tipH, '#ffffff', LINE, 1.1, 1);
    var bands = 5;
    var bh = tipH / bands;
    for (var i = 0; i < bands; i++) {
      if (i % 2 === 0) {
        s += rect(cx - tipW / 2 + 0.4, tipTop + i * bh, tipW - 0.8, bh, i === 0 ? tipCol : ORANGE, null, 0, 0.5);
      }
    }
    if (opts.tilted) s += '</g>';
    return s;
  }

  /** Vertical force arrow (up for buoyancy F_A, down for weight P). */
  function forceArrow(x, y1, y2, col) {
    var up = y2 < y1;
    var hy = up ? y2 + 7 : y2 - 7;
    return path('M' + r1(x) + ',' + r1(y1) + ' V' + r1(y2) +
      ' M' + r1(x - 5) + ',' + r1(hy) + ' L' + r1(x) + ',' + r1(y2) + ' L' + r1(x + 5) + ',' + r1(hy),
      col, 3, ' stroke-linecap="round" stroke-linejoin="round"');
  }

  /* Left-side action scene for Game 1 (strictly inside x in [18..184], y in [18..164]): shows ONLY the action before the result */
  function levelCasePic(kind) {
    if (kind === 'addLead') {
      return waterBox(22, 22, 158, 138, 72) +
        floatRig(84, 96, { scale: 0.85, lineLen: 14, baitDrop: 10 }) +
        rect(134, 102, 18, 12, LEAD, INK, 1.6, 2) +
        path('M130,108 H108 M114,103 L108,108 L114,113', RED, 2.4, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    if (kind === 'cutLead') {
      return waterBox(22, 22, 158, 138, 72) +
        floatRig(84, 96, { scale: 0.85, lineLen: 14, baitDrop: 10 }) +
        path('M114,122 L144,106 M114,106 L144,122', RED, 2.6, ' stroke-linecap="round"') +
        dot(148, 104, 5, '#ffffff', SLATE) + dot(148, 124, 5, '#ffffff', SLATE);
    }
    if (kind === 'paintTip') {
      return waterBox(22, 22, 158, 138, 72) +
        floatRig(84, 96, { scale: 0.85, lineLen: 14, baitDrop: 10, tipCol: GREEN }) +
        rect(126, 36, 32, 12, GREEN, INK, 1.4, 3) +
        path('M124,42 H98 M104,37 L98,42 L104,47', GREEN, 2.2, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    if (kind === 'saltWater') {
      return waterBox(22, 22, 158, 138, 72, { salty: true }) +
        floatRig(74, 96, { scale: 0.85, lineLen: 14, baitDrop: 10 }) +
        dot(132, 92, 3, '#ffffff', SURF) + dot(148, 104, 3, '#ffffff', SURF) +
        dot(126, 118, 3, '#ffffff', SURF) + dot(154, 128, 3, '#ffffff', SURF) +
        dot(138, 140, 3, '#ffffff', SURF);
    }
    if (kind === 'bigBait') {
      return waterBox(22, 22, 158, 138, 72) +
        floatRig(82, 96, { scale: 0.85, lineLen: 14, baitDrop: 10 }) +
        dot(144, 134, 9, BAIT, INK) +
        path('M130,134 H104 M110,129 L104,134 L110,139', AMBER, 2.4, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    /* slideUp */
    return waterBox(22, 22, 158, 138, 72) +
      floatRig(92, 96, { scale: 0.85, lineLen: 14, baitDrop: 10 }) +
      path('M134,116 V74 M128,82 L134,74 L140,82', BLUE, 2.6, ' stroke-linecap="round" stroke-linejoin="round"');
  }

  /* Every miniIcon stays strictly inside x in [48, 76] and y in [yc - 14, yc + 14] (cx = 62) */
  function miniIcon(cx, cy, kind) {
    if (kind === 'windPush') {
      return path('M' + (cx - 10) + ',' + (cy - 4) + ' H' + (cx + 8) + ' M' + (cx - 8) + ',' + (cy + 4) + ' H' + (cx + 10), SURF, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'fishPull') {
      return ellipse(cx - 2, cy, 8, 5, ORANGE, INK, 1.3) +
        poly((cx + 6) + ',' + cy + ' ' + (cx + 11) + ',' + (cy - 5) + ' ' + (cx + 11) + ',' + (cy + 5), ORANGE, INK, 1.2);
    }
    if (kind === 'leadDrop') {
      return rect(cx - 5, cy + 2, 10, 7, LEAD, INK, 1.3, 1.5) +
        path('M' + cx + ',' + (cy - 10) + ' V' + (cy - 1), RED, 2);
    }
    if (kind === 'saltyPond') {
      return rect(cx - 10, cy - 6, 20, 14, SALT, SURF, 1.4, 2) +
        dot(cx - 4, cy + 1, 2, '#ffffff', SURF) + dot(cx + 4, cy + 2, 2, '#ffffff', SURF);
    }
    if (kind === 'bodySwell') {
      return ellipse(cx, cy, 9, 10, BODY, AMBER, 1.5);
    }
    if (kind === 'baitGone') {
      return path('M' + cx + ',' + (cy - 10) + ' V' + (cy + 8), LINE, 1.6) +
        dot(cx - 5, cy + 5, 2, BAIT) + dot(cx + 6, cy + 6, 2, BAIT);
    }
    if (kind === 'leadBed') {
      return rect(cx - 10, cy + 5, 20, 5, BED, SLATE, 1.2, 1) +
        rect(cx - 4, cy - 1, 8, 6, LEAD, INK, 1.3, 1);
    }
    if (kind === 'lineSnap') {
      return path('M' + (cx - 8) + ',' + (cy - 8) + ' L' + (cx - 2) + ',' + (cy - 2) + ' M' + (cx + 2) + ',' + (cy + 2) + ' L' + (cx + 8) + ',' + (cy + 8), RED, 2.2);
    }
    if (kind === 'lightWater') {
      return rect(cx - 10, cy - 6, 20, 14, WATER, SURF, 1.4, 2);
    }
    if (kind === 'thinTip') {
      return rect(cx - 6, cy - 10, 3, 20, RED, LINE, 1, 1) +
        rect(cx + 2, cy - 10, 7, 20, ORANGE, LINE, 1, 1);
    }
    if (kind === 'heavierBait') {
      return dot(cx, cy, 7, BAIT, INK);
    }
    if (kind === 'slipPaint') {
      return rect(cx - 4, cy - 10, 8, 20, '#ffffff', LINE, 1.2, 1) +
        rect(cx - 4, cy - 2, 8, 5, RED, null, 0, 0);
    }
    if (kind === 'zeroWeight') {
      return dot(cx, cy, 7, '#ffffff', SLATE) + path('M' + (cx - 5) + ',' + (cy + 5) + ' L' + (cx + 5) + ',' + (cy - 5), SLATE, 1.6);
    }
    if (kind === 'fingerPush') {
      return path('M' + cx + ',' + (cy - 10) + ' V' + (cy + 6) + ' M' + (cx - 4) + ',' + (cy + 1) + ' L' + cx + ',' + (cy + 6) + ' L' + (cx + 4) + ',' + (cy + 1), RED, 2.2);
    }
    if (kind === 'bigLift') {
      return path('M' + cx + ',' + (cy + 10) + ' V' + (cy - 9) + ' M' + (cx - 5) + ',' + (cy - 3) + ' L' + cx + ',' + (cy - 9) + ' L' + (cx + 5) + ',' + (cy - 3), GREEN, 2.6, ' stroke-linecap="round"');
    }
    if (kind === 'bentStem') {
      return path('M' + (cx - 8) + ',' + (cy + 8) + ' Q' + cx + ',' + (cy - 6) + ' ' + (cx + 8) + ',' + (cy - 8), AMBER, 2.4);
    }
    if (kind === 'noBottomLead') {
      return path('M' + (cx - 10) + ',' + (cy + 2) + ' L' + (cx + 10) + ',' + (cy - 4), AMBER, 4, ' stroke-linecap="round"');
    }
    /* calmWater */
    return path('M' + (cx - 10) + ',' + cy + ' H' + (cx + 10), SURF, 2.2);
  }

  /* ---------- Game 1: Does the tip show higher or lower? Answer places: [0, 1, 1, 2, 2, 0] ---------- */
  var LEVEL_OPTS = [
    q('Ló cao hơn', 'Shows higher'),
    q('Vẫn năm vạch', 'Still five marks'),
    q('Ló thấp hơn', 'Shows lower')
  ];
  var LEVEL_SHORT = [
    q('Cao hơn', 'Higher'),
    q('Như cũ', 'Same'),
    q('Thấp hơn', 'Lower')
  ];
  function s1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'level', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: LEVEL_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var LEVEL_CASES = [
    s1Case('f1', 'cutLead', 'Cắt chì', 'Trim lead', 0,
      q('Giả sử cắt bớt một mẩu chì nhỏ ở cây phao mẫu rồi thả lại. Đầu tăm sẽ thế nào?',
        'Suppose you trim a small bit off the lead weight and drop the float back in. What happens to the tip?'),
      q('Tổng trọng lượng giảm nên phao chỉ cần chiếm ít nước hơn để cân bằng; đầu tăm ló cao hơn.',
        'Total weight drops so the float needs less displaced water to balance; the tip shows higher.')),
    s1Case('f2', 'paintTip', 'Đổi màu', 'Repaint tip', 1,
      q('Giả sử đổi màu sơn đầu tăm bằng lớp sơn rất mỏng, coi như không nặng thêm. Đầu tăm sẽ thế nào?',
        'Suppose you repaint the tip with a very thin coat that adds no weight. What happens to the tip?'),
      q('Cả trọng lượng bộ phao lẫn nước ao đều không đổi nên thể tích chìm giữ nguyên; tăm vẫn năm vạch.',
        'Neither total weight nor pond water changed, so submerged volume stays the same; still five marks.')),
    s1Case('f3', 'slideUp', 'Dời phao', 'Slide float', 1,
      q('Giả sử dời cây phao lên dọc dây câu một chút mà miếng chì vẫn lơ lửng không chạm đáy. Đầu tăm sẽ thế nào?',
        'Suppose you slide the float slightly up the line while the lead still hangs off the bottom. What happens to the tip?'),
      q('Chì vẫn lơ lửng nên tổng trọng lượng phao phải đỡ không hề đổi; đầu tăm vẫn ló năm vạch.',
        'With the lead still hanging freely, the total weight carried by the float is unchanged; still five marks.')),
    s1Case('f4', 'addLead', 'Thêm chì', 'Add lead', 2,
      q('Giả sử kẹp thêm một mẩu chì nhỏ vào dây của cây phao mẫu. Đầu tăm sẽ thế nào?',
        'Suppose you clip one more tiny bit of lead onto the baseline float’s line. What happens to the tip?'),
      q('Tổng trọng lượng tăng thêm nên phao phải lún sâu hơn để chiếm thêm nước; đầu tăm ló thấp hơn.',
        'Total weight increases so the float sinks deeper to displace more water; the tip shows lower.')),
    s1Case('f5', 'bigBait', 'Mồi to hơn', 'Bigger bait', 2,
      q('Giả sử móc một viên mồi to và nặng hơn vào lưỡi của cây phao mẫu. Đầu tăm sẽ thế nào?',
        'Suppose you put a larger, heavier piece of bait onto the baseline rig’s hook. What happens to the tip?'),
      q('Viên mồi nặng hơn kéo bộ phao chìm sâu thêm để lực đẩy tăng bằng tổng trọng lượng mới; tăm ló thấp hơn.',
        'The heavier bait pulls the rig deeper until buoyant force matches the new weight; the tip shows lower.')),
    s1Case('f6', 'saltWater', 'Nước muối', 'Salt water', 0,
      q('Giả sử nhấc nguyên bộ phao mẫu thả vào chậu nước muối đậm. Đầu tăm sẽ thế nào?',
        'Suppose you move the whole baseline rig into a tub of strong salt water. What happens to the tip?'),
      q('Nước muối có trọng lượng riêng lớn hơn nên chỉ cần phần chìm nhỏ hơn đã đủ đỡ phao; tăm ló cao hơn.',
        'Salt water has greater specific weight, so less submerged volume balances the rig; the tip shows higher.'))
  ];

  /* ---------- Game 2: What does this clue tell you? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function s2Case(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    s2Case('s1', [
      ['saltyPond', 'Nước ao tự mặn thêm', 'Pond turned salty'],
      ['bodySwell', 'Thân phao nở to ra', 'Float body swelled'],
      ['baitGone', 'Mồi bột đã tan hết', 'Paste bait melted']
    ], 2,
      q('Ngồi câu một lúc, thấy đầu tăm nhô dần lên tới đúng vạch của lúc chưa móc mồi. Dấu này nói gì?',
        'After waiting a while, the tip rises back to the exact mark it showed before baiting. What does this clue tell you?'),
      q('Mồi bột đã tan hết khỏi lưỡi nên tổng trọng lượng giảm về đúng mức lúc chưa móc mồi.',
        'The paste bait dissolved off the hook, lowering total weight back to the unbaited level.')),
    s2Case('s2', [
      ['leadBed', 'Đáy đỡ chì hộ phao', 'Bed holds the lead'],
      ['lineSnap', 'Dây câu bị đứt đôi', 'Line snapped off'],
      ['lightWater', 'Nước ao nhẹ hẳn đi', 'Water got lighter']
    ], 0,
      q('Thả phao xuống chỗ cạn, thấy phao nằm ngả trên mặt nước còn đoạn dây phía dưới chùng lại. Dấu này nói gì?',
        'Dropped in shallow water, the float lies flat on the surface with a slack line underneath. What does this clue tell you?'),
      q('Miếng chì đã chạm xuống đáy nên đáy ao đỡ chì thay cho phao, không còn vật nặng kéo chân phao đứng thẳng.',
        'The lead rests on the bed, so the bottom supports it instead of the float, leaving nothing pulling the foot straight.')),
    s2Case('s3', [
      ['thinTip', 'Tăm mảnh, ít nước', 'Thin tip: less vol.'],
      ['heavierBait', 'Mồi bên mảnh nặng', 'Bait was heavier'],
      ['slipPaint', 'Vạch sơn bị vẽ thưa', 'Marks painted wider']
    ], 0,
      q('Cùng một viên mồi, phao tăm mảnh lún tới ba vạch, còn phao tăm to chưa lún hết một vạch. Dấu này nói gì?',
        'With the exact same bait, a thin-tip float sinks three marks while a thick-tip one sinks under one mark. What does this clue tell you?'),
      q('Mỗi đoạn tăm mảnh chiếm chỗ rất ít nước, nên cần lún nhiều vạch hơn mới đẩy thêm đủ lượng nước đỡ viên mồi.',
        'Each mark of a thin tip displaces very little water, so it must sink more marks to displace enough water for the bait.')),
    s2Case('s4', [
      ['windPush', 'Gió nhẹ thổi ngang', 'Light breeze blew'],
      ['fishPull', 'Cá ngậm mồi kéo đi', 'Fish pulls the bait'],
      ['leadDrop', 'Chì bị tuột mất', 'Lead slipped off']
    ], 1,
      q('Đang yên, đầu tăm chìm phắt xuống nước rồi cả cây phao chạy ngang trên mặt ao. Dấu này nói gì?',
        'Suddenly the tip plunges under and the whole float glides sideways across the pond. What does this clue tell you?'),
      q('Có con cá đã ngậm mồi và kéo dây đi xuống lẫn sang ngang, tạo lực kéo thêm làm tăm chìm hẳn.',
        'A fish took the bait and pulled the line down and sideways, adding downward pull that sank the tip.')),
    s2Case('s5', [
      ['bentStem', 'Thân phao bị cong', 'Float stem is bent'],
      ['noBottomLead', 'Thiếu chì kéo dưới', 'No lead pulling low'],
      ['calmWater', 'Mặt ao quá phẳng', 'Pond is too calm']
    ], 1,
      q('Thả cây phao mới chưa kẹp chì xuống chậu nước, thấy phao cứ nằm nghiêng chứ không chịu đứng thẳng. Dấu này nói gì?',
        'Dropped into a tub without lead, a brand-new float lies sideways instead of standing upright. What does this clue tell you?'),
      q('Chưa có miếng chì kéo chân phao xuống dưới trong khi thân phao nhẹ nổi lên trên, nên phao nằm nghiêng trên mặt nước.',
        'Without lead pulling the foot downward while the buoyant body lifts upward, the float rests sideways on the surface.')),
    s2Case('s6', [
      ['zeroWeight', 'Phao không còn nặng', 'Float lost weight'],
      ['fingerPush', 'Tay hút phao đi lên', 'Hand pulled it up'],
      ['bigLift', 'Lực đẩy lớn hơn P', 'Lift beats weight']
    ], 2,
      q('Lấy ngón tay dìm cả cây phao xuống sâu hơn rồi buông tay, thấy phao vọt ngược lên mặt nước. Dấu này nói gì?',
        'You push the whole float deeper with a finger and let go; it shoots back up. What does this clue tell you?'),
      q('Lúc bị dìm sâu, phần chìm lớn hơn bình thường nên lực đẩy Archimedes lớn hơn trọng lượng, đẩy phao vọt lên.',
        'When pushed under, more volume is submerged so buoyant force exceeds weight and pushes the float back up.'))
  ];

  var GAMES = [
    {
      id: 'level', task: 'p8ff-t1',
      name: q('Tăm ló cao hơn hay thấp hơn?', 'Does the tip show higher or lower?'),
      rule: q('Mọi ca đều giả sử, đổi đúng một thứ so với phao mẫu: đã cân ở ao nước ngọt, đứng thẳng, ló đúng năm vạch, chì lơ lửng không chạm đáy.',
        'All cases are made up, changing one thing from a baseline float: balanced in fresh water, upright, showing five marks, lead off the bottom.'),
      cases: LEVEL_CASES
    },
    {
      id: 'sign', task: 'p8ff-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng dấu hiệu quan sát thấy ở cây phao câu rồi chọn một trong ba ý A, B, C.',
        'Read each observation on a fishing float, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawLevel(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += levelCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'higher' : c.answer === 1 ? 'same' : 'lower';
      var bodyY = c.answer === 0 ? 84 : c.answer === 1 ? 96 : 108;
      s += '<g class="found" data-state="' + st + '">';
      s += waterBox(222, 22, 156, 138, 72, { salty: c.kind === 'saltWater' });
      s += path('M226,50 H374', SLATE, 1.4, ' stroke-dasharray="4 3"');
      s += floatRig(300, bodyY, {
        scale: 0.85, lineLen: 14, baitDrop: 10,
        tipCol: c.kind === 'paintTip' ? GREEN : RED,
        heavyLead: c.kind === 'addLead',
        lightLead: c.kind === 'cutLead',
        bigBait: c.kind === 'bigBait'
      });
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Mực tăm?', 'Tip level?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = LEVEL_SHORT[c.answer];
      var rCol = c.answer === 0 ? GREEN : c.answer === 1 ? SLATE : RED;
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

  function draw(c, done) { return c.game === 'level' ? drawLevel(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-fishing-float-w', '.p8ff .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8ff .wk-seg{flex-wrap:wrap}.p8ff .wk-seg button{min-height:46px;min-width:48px}.p8ff .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8ff'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'level' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, LEVEL_CASES: LEVEL_CASES, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ellipse: ellipse, poly: poly,
      waterBox: waterBox, floatRig: floatRig, forceArrow: forceArrow,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('p8-fishing-float/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
