/* Widget for c8-soda-vinegar: (1) whether a made-up change to a baseline vinegar-soak test
 * (100 g fresh vinegar, 1 hour soak, 2 g scale dissolved) dissolves more, nearly unchanged,
 * or less scale; (2) what six kitchen observations (red litmus in vinegar, pale-blue litmus
 * in baking soda water, balloon inflating on bottle, gritty dry powder, sour smell in air,
 * hard white crust on tap) tell you (Option A, B, or C). Every guess comes before its result;
 * only the first guess of each case counts. Pure SVG drawing helpers are exported on
 * mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|cm|phút|giờ|lít|câu|muỗng|đồng|đ)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|°C|cm|minutes?|min|hours?|hr|L|cases?|sentences?|spoons?|VND)(?![a-z²³])/g, '$1\u00a0$2');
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
    SURF = '#0284c7', MIST = '#e0f2fe', WATER = '#bae6fd', GREEN = '#15803d',
    RED = '#dc2626', AMBER = '#d97706', PINK = '#f43f5e',
    SCALE = '#cbd5e1', SCALE_DARK = '#94a3b8', CERAMIC = '#fef3c7',
    VINEGAR = '#e0f2fe', USED_VIN = '#cbd5e1', LITMUS_PURPLE = '#a855f7';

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
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '') + '/>';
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

  /** Clear trapezoid cup (or ceramic cup) with liquid, optional scale chunk, powder, and bubbles. */
  function openCup(cx, baseY, w, h, opts) {
    opts = opts || {};
    var topW = w, botW = w * 0.78;
    var ty = baseY - h;
    var fillBody = opts.ceramic ? CERAMIC : '#ffffff';
    var liqFill = opts.liq === 'used' ? USED_VIN : opts.liq === 'water' ? WATER : VINEGAR;
    var lv = opts.level != null ? opts.level : 0.62;
    var liqY = baseY - h * lv;
    var liqW = botW + (topW - botW) * lv;
    var s = poly(
      r1(cx - topW / 2) + ',' + r1(ty) + ' ' + r1(cx + topW / 2) + ',' + r1(ty) + ' ' +
      r1(cx + botW / 2) + ',' + r1(baseY) + ' ' + r1(cx - botW / 2) + ',' + r1(baseY),
      fillBody, LINE, 2.2
    );
    if (!opts.ceramic && lv > 0) {
      s += poly(
        r1(cx - liqW / 2 + 2) + ',' + r1(liqY) + ' ' + r1(cx + liqW / 2 - 2) + ',' + r1(liqY) + ' ' +
        r1(cx + botW / 2 - 2) + ',' + r1(baseY - 2) + ' ' + r1(cx - botW / 2 + 2) + ',' + r1(baseY - 2),
        liqFill, null, 0
      );
      s += path('M' + r1(cx - liqW / 2 + 2) + ',' + r1(liqY) + ' H' + r1(cx + liqW / 2 - 2), SURF, 1.8);
    }
    if (opts.ceramic) {
      s += path('M' + r1(cx + topW / 2 - 2) + ',' + r1(ty + 14) + ' C' + r1(cx + topW / 2 + 16) + ',' + r1(ty + 14) +
        ' ' + r1(cx + topW / 2 + 14) + ',' + r1(baseY - 14) + ' ' + r1(cx + botW / 2 + 2) + ',' + r1(baseY - 14),
        LINE, 3.2);
    }
    if (opts.scale) {
      var sw = opts.scale === 'small' ? botW * 0.34 : opts.scale === 'big' ? botW * 0.66 : botW * 0.5;
      var sh = opts.scale === 'small' ? 8 : opts.scale === 'big' ? 15 : 11;
      s += rect(cx - sw / 2, baseY - sh - 3, sw, sh, SCALE, SCALE_DARK, 1.6, 3);
    }
    if (opts.powder) {
      s += poly(
        r1(cx - botW * 0.36) + ',' + r1(baseY - 3) + ' ' + r1(cx) + ',' + r1(baseY - 17) + ' ' +
        r1(cx + botW * 0.36) + ',' + r1(baseY - 3),
        '#ffffff', SLATE, 1.6
      );
    }
    if (opts.bubbles) {
      var n = opts.bubbles === 'high' ? 7 : 3;
      var pts = [[-0.22, -4], [0.14, -8], [-0.04, -14], [0.22, 6], [-0.18, 10], [0.02, -20], [0.18, -16]];
      for (var i = 0; i < n; i++) {
        s += dot(cx + topW * pts[i][0], liqY + pts[i][1], i % 2 ? 4.2 : 3.2, '#ffffff', SURF);
      }
    }
    return s;
  }

  /** Clear vinegar bottle with grey border. */
  function vinegarBottle(cx, baseY, w, h) {
    var lx = cx - w / 2, ty = baseY - h, nw = w * 0.38, ny = ty + h * 0.24;
    var s = rect(cx - nw / 2, ty, nw, h * 0.24, '#ffffff', SLATE, 2, 3) +
      rect(cx - nw / 2 - 2, ty - 4, nw + 4, 6, '#e2e8f0', LINE, 1.8, 2) +
      rect(lx, ny, w, baseY - ny, '#ffffff', SLATE, 2.2, 8) +
      rect(lx + 2, ny + (baseY - ny) * 0.28, w - 4, (baseY - ny) * 0.70, VINEGAR, null, 0, 5);
    return s;
  }

  /** White baking soda pile with grey border. */
  function sodaPile(cx, baseY, w, h) {
    return poly(
      r1(cx - w / 2) + ',' + r1(baseY) + ' ' + r1(cx - w * 0.16) + ',' + r1(baseY - h) + ' ' +
      r1(cx + w * 0.14) + ',' + r1(baseY - h * 0.92) + ' ' + r1(cx + w / 2) + ',' + r1(baseY),
      '#ffffff', SLATE, 2
    );
  }

  /** Electric kettle with light-grey scale layer at base and optional fizz bubbles. */
  function kettle(cx, baseY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, ty = baseY - h;
    var s = path('M' + r1(lx + w - 2) + ',' + r1(ty + 14) + ' C' + r1(lx + w + 20) + ',' + r1(ty + 14) +
      ' ' + r1(lx + w + 18) + ',' + r1(baseY - 14) + ' ' + r1(lx + w - 2) + ',' + r1(baseY - 14),
      LINE, 4, ' stroke-linecap="round"');
    s += poly(
      r1(lx - 10) + ',' + r1(ty + 12) + ' ' + r1(lx + 4) + ',' + r1(ty + 6) + ' ' + r1(lx + 4) + ',' + r1(ty + 26),
      '#e2e8f0', LINE, 2
    );
    s += rect(lx, ty, w, h, '#ffffff', LINE, 2.2, 8);
    s += rect(lx + 4, ty - 6, w - 8, 8, '#cbd5e1', LINE, 1.8, 3);
    if (opts.liq) {
      s += rect(lx + 2, baseY - h * 0.56, w - 4, h * 0.54, VINEGAR, null, 0, 5);
    }
    if (opts.scale !== false) {
      s += rect(lx + 3, baseY - 12, w - 6, 10, SCALE, SCALE_DARK, 1.4, 3);
    }
    if (opts.bubbles) {
      var pts = [[-0.24, -4], [0, -10], [0.22, -6], [-0.12, -18], [0.14, -20], [0, -28]];
      pts.forEach(function (p, i) {
        s += dot(cx + w * p[0], ty + h * 0.42 + p[1], i % 2 ? 4.8 : 3.8, '#ffffff', SURF);
      });
    }
    return s;
  }

  /** Litmus paper strip: top purple, dipped bottom red-pink, pale blue, or unchanged purple. */
  function litmusStrip(cx, topY, w, h, tone) {
    var lx = cx - w / 2, split = topY + h * 0.52;
    var bot = tone === 'red' ? PINK : tone === 'blue' ? '#60a5fa' : LITMUS_PURPLE;
    return rect(lx, topY, w, h * 0.52, LITMUS_PURPLE, LINE, 1.6, 2) +
      rect(lx, split, w, h * 0.48, bot, LINE, 1.6, 2);
  }

  /** Simple clock dial showing short (10 min) or long (3 hr) duration. */
  function clockDial(cx, cy, r, longTime) {
    var s = dot(cx, cy, r, '#ffffff', LINE) +
      path('M' + r1(cx) + ',' + r1(cy) + ' V' + r1(cy - r * 0.62), LINE, 2.4, ' stroke-linecap="round"');
    if (longTime) {
      s += path('M' + r1(cx) + ',' + r1(cy) + ' H' + r1(cx + r * 0.58), SURF, 3, ' stroke-linecap="round"');
    } else {
      s += path('M' + r1(cx) + ',' + r1(cy) + ' L' + r1(cx + r * 0.42) + ',' + r1(cy - r * 0.34), AMBER, 3, ' stroke-linecap="round"');
    }
    return s;
  }

  /** Spoon with red or green handle. */
  function spoon(cx, cy, col) {
    return ellipse(cx - 18, cy, 12, 7, '#e2e8f0', LINE, 1.8) +
      rect(cx - 6, cy - 3.5, 34, 7, col, LINE, 1.6, 3);
  }

  /* Left-side action scene for Game 0 (strictly inside x in [18..184], y in [18..164]): shows ONLY the change */
  function soakCasePic(kind) {
    if (kind === 'ceramic') {
      return openCup(54, 148, 48, 66, { liq: 'vinegar', scale: 'mid' }) +
        path('M86,114 H108 M102,108 L108,114 L102,120', SLATE, 2.8, ' stroke-linecap="round" stroke-linejoin="round"') +
        openCup(144, 148, 48, 66, { ceramic: true });
    }
    if (kind === 'threeHr') {
      return openCup(70, 152, 56, 72, { liq: 'vinegar', scale: 'mid' }) +
        clockDial(142, 74, 28, true);
    }
    if (kind === 'dilute') {
      return openCup(62, 82, 38, 44, { liq: 'water', level: 0.72 }) +
        path('M86,62 Q114,62 118,90', SURF, 4, ' stroke-linecap="round"') +
        openCup(122, 154, 62, 68, { liq: 'vinegar', scale: 'mid', level: 0.72 });
    }
    if (kind === 'tenMin') {
      return openCup(70, 152, 56, 72, { liq: 'vinegar', scale: 'mid' }) +
        clockDial(142, 74, 28, false);
    }
    if (kind === 'usedVin') {
      return kettle(58, 92, 46, 48, { liq: true, scale: true }) +
        path('M88,74 Q118,74 122,98', SLATE, 3.6, ' stroke-linecap="round"') +
        openCup(126, 154, 58, 64, { liq: 'used', scale: 'mid' });
    }
    /* swapSpoon */
    return spoon(98, 64, RED) +
      path('M98,84 V104 M92,98 L98,104 L104,98', SLATE, 2.8, ' stroke-linecap="round" stroke-linejoin="round"') +
      spoon(98, 128, GREEN);
  }

  /* Mini-icons for Game 1 (strictly inside x in [48..76], y in [yc-14..yc+14], cx = 62) */
  function miniIcon(cx, cy, kind) {
    if (kind === 'acidRed') {
      return rect(cx - 5, cy - 11, 10, 11, LITMUS_PURPLE, LINE, 1.2, 1) +
        rect(cx - 5, cy, 10, 11, PINK, LINE, 1.2, 1);
    }
    if (kind === 'dyePaper') {
      return rect(cx - 6, cy - 11, 12, 22, '#ffffff', LINE, 1.2, 1) + dot(cx, cy + 3, 4.5, PINK);
    }
    if (kind === 'saltCup') {
      return rect(cx - 10, cy - 8, 20, 18, WATER, LINE, 1.3, 2) + dot(cx - 3, cy + 4, 2, '#ffffff') + dot(cx + 4, cy + 5, 2, '#ffffff');
    }
    if (kind === 'baseBlue') {
      return rect(cx - 5, cy - 11, 10, 11, LITMUS_PURPLE, LINE, 1.2, 1) +
        rect(cx - 5, cy, 10, 11, '#60a5fa', LINE, 1.2, 1);
    }
    if (kind === 'evap') {
      return rect(cx - 10, cy, 20, 10, MIST, LINE, 1.3, 2) +
        path('M' + (cx - 4) + ',' + (cy - 3) + ' V' + (cy - 11) + ' M' + (cx + 4) + ',' + (cy - 3) + ' V' + (cy - 11), SLATE, 1.8);
    }
    if (kind === 'gasUp') {
      return dot(cx, cy - 4, 8, '#ffffff', SURF) + rect(cx - 5, cy + 5, 10, 7, '#e2e8f0', LINE, 1.2, 1);
    }
    if (kind === 'pullIn') {
      return rect(cx - 7, cy - 6, 14, 16, MIST, LINE, 1.3, 2) + path('M' + cx + ',' + (cy - 12) + ' V' + (cy - 2), SLATE, 2);
    }
    if (kind === 'hotWater') {
      return rect(cx - 9, cy - 6, 18, 16, '#fed7aa', LINE, 1.3, 2);
    }
    if (kind === 'grit') {
      return dot(cx - 5, cy + 3, 3.2, '#ffffff', SLATE) + dot(cx + 3, cy - 2, 3.6, '#ffffff', SLATE) + dot(cx + 6, cy + 6, 2.8, '#ffffff', SLATE);
    }
    if (kind === 'clearDrop') {
      return dot(cx, cy, 8, MIST, SURF);
    }
    if (kind === 'vapor') {
      return rect(cx - 7, cy - 2, 14, 13, VINEGAR, SLATE, 1.3, 2) +
        path('M' + (cx - 3) + ',' + (cy - 4) + ' Q' + (cx - 6) + ',' + (cy - 8) + ' ' + (cx - 2) + ',' + (cy - 12) +
          ' M' + (cx + 3) + ',' + (cy - 4) + ' Q' + (cx + 6) + ',' + (cy - 8) + ' ' + (cx + 2) + ',' + (cy - 12), SURF, 1.8);
    }
    if (kind === 'scaleTap') {
      return rect(cx - 10, cy - 8, 16, 6, '#94a3b8', LINE, 1.3, 2) +
        rect(cx + 2, cy - 2, 6, 8, '#94a3b8', LINE, 1.3, 1) +
        rect(cx, cy + 6, 10, 5, SCALE, SCALE_DARK, 1.2, 2);
    }
    if (kind === 'soap') {
      return rect(cx - 9, cy - 5, 18, 11, '#fde68a', AMBER, 1.3, 4);
    }
    /* rust */
    return rect(cx - 10, cy - 6, 20, 12, '#e2e8f0', LINE, 1.3, 2) + dot(cx, cy, 4, '#ea580c');
  }

  /* ---------- Game 0: More or less scale dissolved? Answer places: [1, 0, 2, 2, 2, 1] ---------- */
  var SOAK_OPTS = [
    q('Tan nhiều hơn', 'More dissolved'),
    q('Gần như vẫn thế', 'Nearly unchanged'),
    q('Tan ít hơn', 'Less dissolved')
  ];
  var SOAK_SHORT = [
    q('Tan nhiều hơn', 'More'),
    q('Không đổi', 'Unchanged'),
    q('Tan ít hơn', 'Less')
  ];
  function s0Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'soak', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: SOAK_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var SOAK_CASES = [
    s0Case('c1', 'ceramic', 'Đổi li sứ', 'Ceramic cup', 1,
      q('Giả sử đổi li thuỷ tinh sang li sứ cùng cỡ, lượng giấm mới và thời gian ngâm giữ nguyên. Lượng cặn tan thay đổi thế nào?',
        'Suppose you swap the glass cup for a ceramic cup of the same size, keeping fresh vinegar and soak time the same. How does scale loss change?'),
      q('Thuỷ tinh và sứ tráng men đều không phản ứng với giấm, nên lượng acid tác dụng với cặn vẫn như cũ.',
        'Both glass and glazed ceramic do not react with vinegar, so the acid acting on the scale stays the same.')),
    s0Case('c2', 'threeHr', 'Ngâm 3 giờ', 'Soak 3 hr', 0,
      q('Giả sử vẫn dùng 100 g giấm mới nhưng để yên miếng cặn tới 3 giờ thay vì 1 giờ. Lượng cặn tan thay đổi thế nào?',
        'Suppose you keep 100 g of fresh vinegar but soak the scale piece for 3 hours instead of 1 hour. How does scale loss change?'),
      q('Ngâm lâu gấp ba lần cho acid trong giấm thêm thời gian ăn dần vào lớp cặn nên cặn tan nhiều hơn.',
        'Soaking three times longer gives the acid in vinegar more time to react with the scale, dissolving more.')),
    s0Case('c3', 'dilute', 'Pha loãng', 'Dilute 1:1', 2,
      q('Giả sử pha giấm mới với nước lã tỉ lệ một một rồi chỉ lấy 100 g hỗn hợp đó ngâm 1 giờ. Lượng cặn tan thay đổi thế nào?',
        'Suppose you dilute fresh vinegar one-to-one with plain water and use 100 g of that mix for 1 hour. How does scale loss change?'),
      q('Trong 100 g dung dịch loãng chỉ còn một nửa lượng acid acetic so với giấm ban đầu nên cặn tan ít hơn.',
        'In 100 g of diluted liquid only half as much acetic acid remains, so less scale dissolves.')),
    s0Case('c4', 'tenMin', 'Ngâm 10 phút', 'Soak 10 min', 2,
      q('Giả sử dùng 100 g giấm mới nhưng chỉ ngâm 10 phút rồi vớt miếng cặn ra ngay. Lượng cặn tan thay đổi thế nào?',
        'Suppose you use 100 g of fresh vinegar but pull the scale piece out after only 10 minutes. How does scale loss change?'),
      q('Thời gian tiếp xúc quá ngắn nên acid chưa kịp hoà tan nhiều cặn như khi ngâm đủ 1 giờ.',
        'Contact time is too short for the acid to dissolve as much scale as in a full hour.')),
    s0Case('c5', 'usedVin', 'Giấm cũ', 'Used vinegar', 2,
      q('Giả sử rót lại 100 g giấm hôm qua đã ngâm một ấm đóng cặn khác để ngâm 1 giờ. Lượng cặn tan thay đổi thế nào?',
        'Suppose you reuse 100 g of vinegar that soaked another scaled kettle yesterday for 1 hour. How does scale loss change?'),
      q('Giấm đã ngâm ấm khác bị hao mất một phần acid từ trước, nên hôm nay còn ít acid hơn và cặn tan ít hơn.',
        'Vinegar reused from another kettle already lost part of its acid, so less acid is left and less scale dissolves.')),
    s0Case('c6', 'swapSpoon', 'Đổi muỗng', 'Swap spoon', 1,
      q('Giả sử chỉ đổi chiếc muỗng nhựa cán đỏ sang muỗng nhựa cán xanh để gắp miếng cặn. Lượng cặn tan thay đổi thế nào?',
        'Suppose you only switch a red-handled plastic spoon for a green-handled one to lift the scale. How does scale loss change?'),
      q('Màu cán muỗng nhựa không làm tăng hay giảm lượng acid hay thời gian ngâm nên lượng cặn tan gần như vẫn thế.',
        'Spoon handle colour changes neither the acid amount nor soak time, so the scale dissolved stays nearly unchanged.'))
  ];

  /* ---------- Game 1: What does this clue tell you? Answer places: [0, 1, 1, 2, 2, 0] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function s1Case(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    s1Case('s1', [
      ['acidRed', 'Giấm có tính acid', 'Vinegar is an acid'],
      ['dyePaper', 'Giấm nhuộm đỏ giấy', 'Vinegar dyes paper'],
      ['saltCup', 'Giấm là nước muối', 'Vinegar is salt water']
    ], 0,
      q('Nhúng đầu giấy quỳ tím vào chén giấm ăn thấy giấy hoá đỏ ngay. Dấu này nói gì?',
        'Dipping purple litmus paper into vinegar turns the tip red right away. What does this clue tell you?'),
      q('Giấy quỳ hoá đỏ là dấu hiệu quen thuộc cho thấy giấm ăn là một dung dịch acid.',
        'Red litmus is the classic clue that vinegar is an acidic solution.')),
    s1Case('s2', [
      ['acidRed', 'Bột này rất chua', 'Powder is very sour'],
      ['baseBlue', 'Hơi có tính base', 'Mildly basic'],
      ['evap', 'Nước đã bốc hơi', 'Water evaporated']
    ], 1,
      q('Nhúng giấy quỳ tím ẩm vào nước pha baking soda thấy giấy ngả màu xanh nhạt. Dấu này nói gì?',
        'Dipping damp purple litmus into baking soda water turns it pale blue. What does this clue tell you?'),
      q('Giấy quỳ chuyển xanh nhạt cho biết dung dịch baking soda hơi có tính base.',
        'Pale-blue litmus shows baking soda in water is mildly basic.')),
    s1Case('s3', [
      ['pullIn', 'Chai hút không khí', 'Bottle pulled air'],
      ['gasUp', 'Có chất khí sinh ra', 'Gas was produced'],
      ['hotWater', 'Nước nóng nở ra', 'Hot water expanded']
    ], 1,
      q('Chụp miệng bong bóng lên chai hở chứa giấm và baking soda thì bong bóng phồng căng lên. Dấu này nói gì?',
        'Stretching a balloon over a bottle with vinegar and baking soda makes it swell up. What does this clue tell you?'),
      q('Bong bóng căng lên chứng tỏ phản ứng giữa hai chất đang sinh ra chất khí đẩy vào trong bóng.',
        'The swelling balloon proves the reaction between the two substances is producing gas.')),
    s1Case('s4', [
      ['clearDrop', 'Bột đã tan sạch', 'Powder dissolved'],
      ['gasUp', 'Bột hoá thành khí', 'Powder turned to gas'],
      ['grit', 'Hạt mịn, giúp cạo', 'Fine grit scrubs']
    ], 2,
      q('Bốc một nhúm baking soda khô xoa giữa hai đầu ngón tay thấy lợn cợn nhám mịn. Dấu này nói gì?',
        'Rubbing a pinch of dry baking soda between your fingers feels finely gritty. What does this clue tell you?'),
      q('Baking soda gồm các hạt mịn mà đủ cứng, giúp chà cơ học lên vết bẩn bám chặt trên bề mặt.',
        'Baking soda is made of fine, firm grains that can mechanically scrub stuck-on grime.')),
    s1Case('s5', [
      ['scaleTap', 'Cặn vôi bay lên', 'Scale floated up'],
      ['saltCup', 'Giấm đã hoá muối', 'Vinegar became salt'],
      ['vapor', 'Acid bay hơi được', 'Acid evaporates']
    ], 2,
      q('Vừa mở nắp chai giấm ăn để trên bàn đã ngửi thấy mùi chua thoang thoảng khắp góc bếp. Dấu này nói gì?',
        'Opening a vinegar bottle on the table spreads a sour smell across the kitchen corner. What does this clue tell you?'),
      q('Ta ngửi thấy mùi chua từ xa vì một phần acid acetic trong giấm có thể bay hơi vào không khí.',
        'You smell the sour scent from afar because some acetic acid in vinegar can evaporate into the air.')),
    s1Case('s6', [
      ['scaleTap', 'Cặn vôi bám lại', 'Limescale built up'],
      ['soap', 'Xà bông khô cứng', 'Soap dried hard'],
      ['rust', 'Vòi gỉ màu trắng', 'Tap rusted white']
    ], 0,
      q('Đầu vòi nước nhà tắm dùng lâu ngày xuất hiện lớp vỏ trắng cứng, lau khăn ướt không ra. Dấu này nói gì?',
        'A bathroom tap used for months grows a hard white crust that a wet cloth cannot wipe off. What does this clue tell you?'),
      q('Đó là lớp cặn vôi từ nước cứng lắng dần theo thời gian, bám chặt vào bề mặt kim loại.',
        'That is limescale from hard water slowly building up and clinging tightly to the tap.'))
  ];

  var GAMES = [
    {
      id: 'soak', task: 'c8sg-t1',
      name: q('Cặn tan nhiều hơn hay ít hơn?', 'More or less scale dissolved?'),
      rule: q('Mốc giả sử: ngâm miếng cặn vôi trong 100 g giấm mới, để yên 1 giờ thì tan được 2 g cặn. Đổi một chi tiết, con đoán cặn tan nhiều hơn hay ít hơn.',
        'Made-up baseline: soaking a scale piece in 100 g fresh vinegar for 1 hour dissolves 2 g. Change one detail and predict whether more or less scale dissolves.'),
      cases: SOAK_CASES
    },
    {
      id: 'sign', task: 'c8sg-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng dấu hiệu quen thuộc trong bếp rồi chọn một trong ba ý A, B, C.',
        'Read each kitchen observation, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawSoak(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += soakCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'more' : c.answer === 1 ? 'same' : 'less';
      var barW = c.answer === 0 ? 140 : c.answer === 1 ? 84 : 32;
      var barCol = c.answer === 0 ? GREEN : c.answer === 1 ? SLATE : AMBER;
      var sc = c.answer === 0 ? 'small' : c.answer === 1 ? 'mid' : 'big';
      s += '<g class="found" data-state="' + st + '">';
      s += openCup(300, 106, 60, 72, { liq: c.kind === 'usedVin' ? 'used' : 'vinegar', scale: sc, level: 0.65 });
      s += rect(226, 124, 148, 28, '#ffffff', SLATE, 2, 6) +
        rect(226, 124, barW, 28, barCol, null, 0, 6, ' class="dissolve-bar"');
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Cặn tan?', 'Dissolved?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = SOAK_SHORT[c.answer];
      var rCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : AMBER;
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

  function draw(c, done) { return c.game === 'soak' ? drawSoak(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-soda-vinegar-w', '.c8sg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8sg .wk-seg{flex-wrap:wrap}.c8sg .wk-seg button{min-height:46px;min-width:48px}.c8sg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8sg'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'soak' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, SOAK_CASES: SOAK_CASES, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ellipse: ellipse, poly: poly,
      openCup: openCup, vinegarBottle: vinegarBottle, sodaPile: sodaPile,
      kettle: kettle, litmusStrip: litmusStrip, clockDial: clockDial,
      spoon: spoon, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-soda-vinegar/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
