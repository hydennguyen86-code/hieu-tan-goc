/* [Qoder-dot10] m7-order-transpose - lesson: order of operations, then transposing terms
 * (Toan 7 tap 1, KNTT Bai 4 only; Bai 3 lives in m7-powers). Original wording and figures; the
 * textbook is used only for scope, order and terminology.
 * Colour code: BLUE = a number chip, ORANGE = a multiplication/division sign, PURPLE = the rule or
 * the chip being acted on, GREEN = the correct value, RED = the trap a child actually writes.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', BLUE = '#2563eb', ORANGE = '#ea580c', GREEN = '#15803d', MUTED = '#64748b', RED = '#dc2626', PURPLE = '#7c3aed';
  var M = '−';

  function ln(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function dot(x, y, r, color) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 5) + '" fill="' + (color || INK) + '"/>'; }
  function L(x, y, s, color, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 22) + '" font-weight="800" fill="' + (color || INK) + '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + s + '</text>';
  }
  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function check(x, y, color) { return '<path d="M' + x + ',' + y + ' l10,12 l20,-24" fill="none" stroke="' + (color || GREEN) + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, color) { return '<path d="M' + x + ',' + y + ' l20,20 M' + (x + 20) + ',' + y + ' l-20,20" stroke="' + (color || RED) + '" stroke-width="5" stroke-linecap="round"/>'; }
  function arrowR(x1, y1, x2, y2, color) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = function (d) { return (x2 - 14 * Math.cos(a + d)).toFixed(1) + ',' + (y2 - 14 * Math.sin(a + d)).toFixed(1); };
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + h(0.5) + ' L' + x2 + ',' + y2 + ' L' + h(-0.5) + '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /** An expression written as chips: [text, kind], kind n = number, o = operator or sign, b = bracket. */
  function geom(list) {
    var x = 0, out = [];
    list.forEach(function (c) {
      var w = c[1] === 'o' ? 26 : (c[1] === 'b' ? 20 : (String(c[0]).length > 3 ? 62 : (String(c[0]).length === 3 ? 54 : 42)));
      out.push({ s: c[0], k: c[1], w: w, x: x }); x += w + 6;
    });
    return { it: out, total: x - 6 };
  }
  /** Draws the chip row centred in the 400 frame; opts.hl = chip indexes to light up, opts.range = a frame around a run. */
  function expr(list, y, opts) {
    opts = opts || {};
    var g = geom(list), x0 = Math.round((400 - g.total) / 2), s = '';
    if (opts.range) {
      var a = g.it[opts.range[0]], b = g.it[opts.range[1]];
      s += box(a.x + x0 - 8, y - 5, (b.x + b.w) - a.x + 16, 54, '#fef9c3', PURPLE);
    }
    g.it.forEach(function (c, k) {
      var on = (opts.hl || []).indexOf(k) >= 0;
      var col = c.k === 'o' ? ORANGE : (c.k === 'b' ? MUTED : BLUE);
      if (c.k === 'n') s += box(c.x + x0 + 6, y + 5, c.w - 12, 44, on ? '#fef9c3' : '#ffffff', on ? PURPLE : col);
      else if (on) s += box(c.x + x0 + 1, y + 9, c.w - 2, 36, '#fef9c3', PURPLE);
      s += L(c.x + x0 + c.w / 2, y + 35, c.s, on ? PURPLE : (c.k === 'n' ? INK : col), 22);
    });
    var mid = function (k) { return Math.round(x0 + g.it[k].x + g.it[k].w / 2); };
    return { svg: s, mid: mid, left: x0, right: x0 + g.total, y: y };
  }

  /* ---------- 1. hook: a balance with a pomelo on one pan ---------- */
  var figScale = (function () {
    var s = ln(110, 96, 310, 96, INK, 5) +
      '<path d="M210,100 L188,150 L232,150 Z" fill="#e2e8f0" stroke="' + MUTED + '" stroke-width="2.5"/>' +
      ln(176, 150, 244, 150, MUTED, 4) + ln(110, 96, 110, 132, MUTED, 3) + ln(310, 96, 310, 132, MUTED, 3) +
      box(40, 132, 140, 58, '#eff6ff', BLUE) + box(50, 144, 76, 34, '#ffffff', BLUE) + L(88, 167, '5,1 kg', INK, 22) +
      dot(152, 161, 21, '#fbbf24') + L(152, 169, '?', INK, 22) +
      box(240, 132, 140, 58, '#fff7ed', ORANGE) + box(262, 144, 96, 34, '#ffffff', ORANGE) + L(310, 167, '7 kg', INK, 22);
    s += T(200, 38, 'cân đang thăng bằng', 'the scale balances', { size: 22, weight: 800, fill: PURPLE });
    s += T(200, 216, 'Quả bưởi nặng bao nhiêu?', 'How heavy is the pomelo?', { size: 22, weight: 800, fill: INK });
    return pic(s, 252);
  })();

  /* ---------- chain 1: the four levels ---------- */
  var eBrackets = expr([['5', 'n'], ['+', 'o'], ['2', 'n'], ['·', 'o'], ['(', 'b'], ['8', 'n'], [M, 'o'], ['3²', 'n'], [')', 'b']], 26, { range: [4, 8] });
  var figBrackets = (function () {
    var s = eBrackets.svg;
    s += ln(280, 78, 280, 104, PURPLE, 3);
    s += T(280, 128, 'trong ngoặc', 'inside first', { size: 22, weight: 800, fill: PURPLE });
    s += L(110, 128, '8 ' + M + ' 3² = ' + M + '1', INK, 22);
    s += L(200, 176, '5 + 2 · (' + M + '1) = 3', GREEN, 24);
    s += T(200, 214, 'ngoặc chưa xong thì chưa ra', 'brackets first, then out', { size: 22, weight: 800, fill: INK });
    return pic(s, 250);
  })();
  var ePower = expr([['1,2', 'n'], [M, 'o'], ['3²', 'n'], ['+', 'o'], ['7,5', 'n'], [':', 'o'], ['3', 'n']], 20, { hl: [2] });
  var figPower = (function () {
    var s = ePower.svg;
    s += T(ePower.mid(2), 96, 'luỹ thừa trước', 'the power first', { size: 22, weight: 800, fill: PURPLE });
    s += L(200, 154, '= 1,2 ' + M + ' 9 + 2,5', INK, 24);
    s += L(200, 192, '= ' + M + '7,8 + 2,5 = ' + M + '5,3', GREEN, 24);
    s += T(200, 230, 'mũ, rồi nhân chia, rồi cộng trừ', 'power, then × and :, then + and −', { size: 22, weight: 800, fill: INK });
    return pic(s, 266);
  })();
  /* nested brackets: round, then square, then curly */
  var figNested = (function () {
    var s = L(200, 42, '( )  →  [ ]  →  { }', PURPLE, 26);
    s += box(70, 62, 260, 52, '#ffffff', MUTED) + L(200, 98, '2 + [3 · (4 ' + M + ' 1)]', INK, 26);
    s += L(200, 150, '( ):  4 ' + M + ' 1 = 3', INK, 22);
    s += L(200, 186, '[ ]:  3 · 3 = 9', INK, 22);
    s += L(200, 224, '2 + 9 = 11', GREEN, 24);
    s += T(200, 264, 'tròn, rồi vuông, rồi nhọn', 'round, then square, then curly', { size: 22, weight: 800, fill: INK });
    return pic(s, 300);
  })();
  var eMulDiv = expr([['10', 'n'], ['+', 'o'], ['36', 'n'], [':', 'o'], ['2', 'n'], ['·', 'o'], ['3', 'n']], 20, { hl: [2, 3, 4] });
  var figMulDiv = (function () {
    var s = eMulDiv.svg;
    s += T(200, 96, 'nhân và chia ngang hàng nhau', 'multiply and divide share a level', { size: 22, weight: 800, fill: PURPLE });
    s += L(200, 154, '36 : 2 = 18', INK, 24);
    s += L(200, 190, '18 · 3 = 54, rồi 10 + 54 = 64', INK, 22);
    s += L(200, 228, '10 + 36 : (2 · 3) = 16 ✗', RED, 22);
    return pic(s, 246);
  })();
  var eAddSub = expr([['7,5', 'n'], [M, 'o'], ['2,5', 'n'], ['+', 'o'], ['4,5', 'n']], 20, { hl: [0, 1, 2] });
  var figAddSub = (function () {
    var s = eAddSub.svg;
    s += T(200, 96, 'cộng trừ là hàng cuối', 'add and subtract come last', { size: 22, weight: 800, fill: PURPLE });
    s += L(200, 154, '7,5 ' + M + ' 2,5 = 5', INK, 24);
    s += L(200, 190, '5 + 4,5 = 9,5', GREEN, 24);
    s += L(200, 228, '7,5 ' + M + ' 7 = 0,5 ✗', RED, 22);
    return pic(s, 246);
  })();

  /* ---------- check 1: three ways to read 20 − 2·3² ---------- */
  var eVal = expr([['20', 'n'], [M, 'o'], ['2', 'n'], ['·', 'o'], ['3²', 'n'], ['=', 'o'], ['?', 'n']], 18, {});
  var figValue = (function () {
    var s = eVal.svg;
    var lv = [['( )', MUTED], ['aⁿ', PURPLE], ['· :', ORANGE], ['+ ' + M, BLUE]];
    lv.forEach(function (c, k) {
      var x = 22 + k * 94;
      s += box(x, 96, 74, 52, '#ffffff', c[1]) + L(x + 37, 131, c[0], c[1], 24);
      if (k < 3) s += arrowR(x + 76, 122, x + 92, 122, MUTED);
    });
    s += T(200, 190, 'tầng nào làm trước?', 'which level goes first?', { size: 22, weight: 800, fill: INK });
    return pic(s, 228);
  })();

  /* ---------- chain 2: equalities and moving a term ---------- */
  var eTerms = expr([['x', 'n'], ['+', 'o'], ['7,25', 'n'], ['=', 'o'], ['15,75', 'n']], 20, {});
  var figEqTerms = (function () {
    var s = eTerms.svg;
    s += T(150, 100, 'vế trái', 'left side', { size: 22, weight: 800, fill: BLUE });
    s += T(290, 100, 'vế phải', 'right side', { size: 22, weight: 800, fill: ORANGE });
    s += ln(240, 74, 240, 112, MUTED, 2, '6 5');
    s += L(200, 156, 'x + 7,25 = 15,75', INK, 22);
    s += T(200, 196, 'hai vế bằng nhau', 'the two sides match', { size: 22, weight: 800, fill: PURPLE });
    return pic(s, 234);
  })();
  var figSubBoth = (function () {
    var s = box(20, 30, 170, 92, '#eff6ff', BLUE) + box(30, 48, 62, 46, '#ffffff', BLUE) + L(61, 78, 'x', INK, 24) +
      box(104, 48, 74, 46, '#ffffff', MUTED) + L(141, 78, '5,1', INK, 24) + ln(110, 52, 172, 90, RED, 5) +
      L(205, 84, '=', PURPLE, 30) +
      box(210, 30, 170, 92, '#fff7ed', ORANGE) + box(220, 48, 62, 46, '#ffffff', ORANGE) + L(251, 78, '7', INK, 24) +
      box(292, 48, 78, 46, '#fef2f2', RED) + L(331, 78, M + '5,1', INK, 24);
    s += T(200, 152, 'bớt 5,1 ở cả hai bên', 'take 5.1 off both sides', { size: 22, weight: 800, fill: PURPLE });
    s += L(200, 208, 'x = 7 − 5,1 = 1,9', GREEN, 24);
    var top = T(200, 32, 'tính chất của đẳng thức', 'properties of equality', { size: 22, weight: 800, fill: PURPLE }) +
      box(40, 70, 320, 84, '#ede9fe', PURPLE) +
      L(200, 104, 'a = b  ⟹  b = a', INK, 22) + L(200, 140, 'a = b  ⟹  a + c = b + c', INK, 22);
    return pic(top + '<g transform="translate(0,166)">' + s + '</g>', 396);
  })();
  var eUp = expr([['a', 'n'], ['+', 'o'], ['b', 'n'], ['=', 'o'], ['c', 'n']], 18, { hl: [2] });
  var eDown = expr([['a', 'n'], ['=', 'o'], ['c', 'n'], [M, 'o'], ['b', 'n']], 104, { hl: [3, 4] });
  var figTranspose = (function () {
    var s = eUp.svg;
    s += arrowR(200, 70, 252, 102, PURPLE);
    s += eDown.svg;
    s += T(200, 176, 'đi qua dấu = thì đổi dấu', 'crossing = flips the sign', { size: 22, weight: 800, fill: RED });
    s += L(200, 236, 'x + 2,5 = 6  →  x = 6 ' + M + ' 2,5', INK, 22);
    s += L(200, 272, 'x = 3,5', GREEN, 24);
    return pic(s, 292);
  })();
  /* the same rule with fractions: x + 1/2 = 3/4 */
  function fracRow(cy, list) {
    var w = function (c) { return typeof c === 'string' ? (c.length > 1 ? 40 : 30) : 40; };
    var total = list.reduce(function (a, c) { return a + w(c) + 8; }, -8), x = (400 - total) / 2, out = '';
    list.forEach(function (c) {
      var cx = x + w(c) / 2, col = c.col || INK;
      if (typeof c === 'string') out += L(cx, cy + 9, c, c === '=' || c === '⟹' ? PURPLE : INK, 26);
      else out += L(cx, cy - 6, c.n, col, 24) + ln(cx - 15, cy + 2, cx + 15, cy + 2, col, 3) + L(cx, cy + 28, c.d, col, 24);
      x += w(c) + 8;
    });
    return out;
  }
  var figFrac = (function () {
    var s = fracRow(52, ['x', '+', { n: '1', d: '2', col: BLUE }, '=', { n: '3', d: '4' }]);
    s += arrowR(200, 94, 200, 118, PURPLE);
    s += fracRow(156, ['x', '=', { n: '3', d: '4' }, M, { n: '1', d: '2', col: RED }]);
    s += fracRow(244, ['=', { n: '3', d: '4' }, M, { n: '2', d: '4' }, '=', { n: '1', d: '4', col: GREEN }]);
    s += T(200, 312, '+ ½ sang vế phải thành − ½', '+ ½ crosses over as − ½', { size: 22, weight: 800, fill: RED });
    return pic(s, 346);
  })();

  /* ---------- check 2: which x really fits x + 6 = −9 ---------- */
  function moveCards(solved) {
    var rows = [['−15', '−9', true], ['−3', '3', false], ['3', '9', false]], s = '';
    rows.forEach(function (r, k) {
      var y = 20 + k * 72, fill = !solved ? '#ffffff' : (r[2] ? '#dcfce7' : '#fee2e2'), stroke = !solved ? MUTED : (r[2] ? GREEN : RED);
      s += box(24, y, 352, 58, fill, stroke) + L(solved ? 180 : 200, y + 36, 'x = ' + r[0] + ': ' + r[0] + ' + 6 = ' + (solved ? r[1] : '?'), INK, 22);
      if (solved) s += r[2] ? check(340, y + 16, GREEN) : cross(340, y + 16, RED);
    });
    return pic(s, 232);
  }
  var figMoveCheck = moveCards(false), figMoveSolved = moveCards(true);

  /* ---------- 4. summary map ---------- */
  var figMap = (function () {
    var H = 814, s = '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg" style="max-width:460px"><rect width="400" height="' + H + '" rx="16" fill="#f8fafc"/>';
    s += '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M104,180 L104,196"/><path d="M296,180 L296,196"/><path d="M200,544 L200,560"/></g>';
    s += '<rect x="20" y="12" width="360" height="168" rx="20" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="4"/>' +
      T(200, 46, 'THỨ TỰ', 'ORDER', { size: 26, weight: 800, fill: '#4c1d95' }) +
      L(200, 108, '( )  →  [ ]  →  { }', INK, 24) +
      T(200, 142, 'mũ → × : → + −', 'power → × : → + −', { size: 22, weight: 800, fill: INK });
    function cell(tx, ty, stroke, lines, vi, en, ink) {
      var g = '<g transform="translate(' + tx + ',' + ty + ')"><rect x="0" y="0" width="176" height="168" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>';
      lines.forEach(function (l, k) { g += L(88, 34 + k * 33, l[0], l[1] || INK, 22); });
      return g + T(88, 136, vi, en, { size: 22, weight: 800, fill: ink }) + '</g>';
    }
    s += cell(16, 196, BLUE, [['5 + 2·(8 − 3²)'], ['= 5 + 2·(−1)'], ['= 3', GREEN]], 'Ngoặc trước', 'Brackets first', '#1d4ed8');
    s += cell(208, 196, PURPLE, [['20 − 2·3²'], ['= 20 − 18'], ['= 2', GREEN]], 'Mũ trước', 'Powers first', '#4c1d95');
    s += cell(16, 376, ORANGE, [['10 + 36 : 2·3'], ['= 10 + 18·3'], ['= 64', GREEN]], 'Trái trước', 'Left first', '#c2410c');
    s += cell(208, 376, MUTED, [['7,5 − 2,5 + 4,5'], ['= 5 + 4,5'], ['= 9,5', GREEN]], 'Cộng trừ cuối', '+ and − last', '#475569');
    s += '<rect x="20" y="560" width="360" height="240" rx="20" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      T(200, 596, 'CHUYỂN VẾ', 'MOVE A TERM', { size: 26, weight: 800, fill: RED }) +
      L(200, 660, 'a + b = c ⟹ a = c − b', INK, 22) + L(200, 694, 'a − b = c ⟹ a = c + b', INK, 22) +
      L(200, 740, 'x − 5 = 12 ⟹ x = 17 ✓', GREEN, 22) +
      L(200, 776, 'x = 12 − 5 = 7 ✗', RED, 22);
    return s + '</svg>';
  })();

  /* ---------- 6. apply: the banh chung bar ---------- */
  var figBar = (function () {
    var s = '<svg viewBox="0 0 400 316" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="316" rx="16" fill="#f8fafc"/>';
    var X = 20, TOT = 360, kg = [0.5, 0.125, 0.04, 0.135], fill = ['#dbeafe', '#ffedd5', '#ede9fe', '#dcfce7'], col = [BLUE, ORANGE, PURPLE, GREEN], xs = [];
    s += T(200, 30, 'cả chiếc bánh 0,8 kg', 'the whole cake weighs 0.8 kg', { size: 22, weight: 800, fill: INK });
    kg.forEach(function (k, i) { var w = TOT * k / 0.8; xs.push(X + w / 2); s += box(X, 70, w, 60, fill[i], col[i]); X += w; });
    s += T(xs[0], 98, 'gạo 0,5', 'rice 0.5', { size: 22, weight: 800, fill: INK });
    s += ln(xs[1], 130, 178, 160, ORANGE, 3) + T(160, 184, 'đậu 0,125', 'beans 0.125', { size: 22, weight: 800, fill: INK });
    s += ln(xs[2], 130, 290, 210, PURPLE, 3) + T(276, 236, 'lá 0,04', 'leaves 0.04', { size: 22, weight: 800, fill: INK });
    s += ln(xs[3], 130, 352, 160, GREEN, 3) + T(340, 184, 'thịt ?', 'meat ?', { size: 22, weight: 800, fill: INK });
    s += L(200, 294, '0,5 + 0,125 + 0,04 + ? = 0,8', INK, 22);
    return s + '</svg>';
  })();


  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics 6–8, grade 7 unit 6, CC BY 4.0; words and pictures our own) ---------- */
  /** A level balance: beam centred at cx, half-width hw, pans hang to y = py; left/right = inner svg placed by the caller. */
  function scale(cx, by, hw, py) {
    return ln(cx - hw, by, cx + hw, by, INK, 4) +
      '<path d="M' + cx + ',' + (by + 3) + ' L' + (cx - 16) + ',' + (by + 40) + ' L' + (cx + 16) + ',' + (by + 40) + ' Z" fill="#e2e8f0" stroke="' + MUTED + '" stroke-width="2.5"/>' +
      ln(cx - hw, by, cx - hw, py, MUTED, 2.5) + ln(cx + hw, by, cx + hw, py, MUTED, 2.5) +
      ln(cx - hw - 34, py, cx - hw + 34, py, MUTED, 4) + ln(cx + hw - 34, py, cx + hw + 34, py, MUTED, 4);
  }
  function chip(x, y, w, h, s, fill, stroke, size, dash) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"' + (dash ? ' stroke-dasharray="6 4"' : '') + '/>' +
      L(x + w / 2, y + h / 2 + 7, s, INK, size || 20);
  }
  /* why: remove 5.1 from both pans of x + 5.1 = 7, the scale stays level */
  var figBalanceBoth = (function () {
    var s = T(200, 30, 'Bỏ 5,1 ở hai đĩa', 'Remove 5.1 on both', { size: 18, weight: 800, fill: RED });
    s += scale(96, 66, 58, 150) + chip(6, 118, 30, 32, 'x', '#dbeafe', BLUE, 20) + chip(38, 118, 42, 32, '5,1', '#ffedd5', RED, 18, true) +
      arrowR(59, 114, 59, 92, RED) + L(59, 84, M + '5,1', RED, 18) +
      chip(138, 118, 32, 32, '7', '#bfdbfe', '#1d4ed8', 20) + arrowR(154, 114, 154, 92, RED) + L(154, 84, M + '5,1', RED, 18);
    s += L(96, 196, 'x + 5,1 = 7', INK, 18);
    s += arrowR(188, 104, 212, 104, PURPLE);
    s += scale(290, 66, 54, 150) + chip(221, 118, 30, 32, 'x', '#dbeafe', BLUE, 20) + chip(306, 118, 76, 32, '7 ' + M + ' 5,1', '#bfdbfe', '#1d4ed8', 18);
    s += L(290, 196, 'x = 1,9', GREEN, 18);
    return pic(s, 220);
  })();
  /* check: x + 4 = 11 on a level scale (no arrows, so the answer is not shown) */
  var figBalance4 = (function () {
    var s = scale(200, 70, 120, 128) +
      chip(46, 86, 56, 42, 'x', '#dbeafe', BLUE, 22) + chip(104, 86, 60, 42, '4 kg', '#ffedd5', ORANGE, 22) +
      chip(276, 86, 84, 42, '11 kg', '#cbd5e1', '#334155', 22);
    s += L(200, 196, 'x + 4 = 11', INK, 22);
    return pic(s, 220);
  })();
  /* apply: 60 thousand dong = 4 notebooks of a + 16 change, drawn to scale (5.733 px per thousand) */
  var figNotebooks = (function () {
    var k = 344 / 60, wa = 11 * k, s = '';
    s += T(200, 24, '60 nghìn đồng', '60 thousand dong', { size: 18, weight: 800, fill: INK });
    s += '<path d="M28,64 L28,54 L372,54 L372,64" fill="none" stroke="' + MUTED + '" stroke-width="2.5"/>';
    for (var i = 0; i < 4; i++) s += '<rect x="' + (28 + i * wa).toFixed(1) + '" y="70" width="' + wa.toFixed(1) + '" height="50" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' + L((28 + (i + 0.5) * wa).toFixed(1), 102, 'a', '#1d4ed8', 20);
    s += '<rect x="' + (28 + 4 * wa).toFixed(1) + '" y="70" width="' + (16 * k).toFixed(1) + '" height="50" fill="#ffedd5" stroke="' + ORANGE + '" stroke-width="2.5"/>' + L((28 + 4 * wa + 8 * k).toFixed(1), 102, '16', '#c2410c', 20);
    s += L(200, 176, '60 ' + M + ' 4a = 16', INK, 20);
    return pic(s, 220);
  })();
  /* apply: banh chung bar with more mung beans: 0.5 + 0.15 + 0.04 + ? = 0.8 (340 px = 0.8 kg) */
  var figBanh2 = (function () {
    var s = '', X = 30, parts = [[212, '#dbeafe', BLUE, '0,5'], [64, '#fef9c3', '#ca8a04', '0,15'], [18, '#dcfce7', GREEN, ''], [46, '#ffedd5', ORANGE, '?']];
    parts.forEach(function (p) {
      s += '<rect x="' + X + '" y="74" width="' + p[0] + '" height="52" fill="' + p[1] + '" stroke="' + p[2] + '" stroke-width="2.5"/>';
      if (p[3]) s += L(X + p[0] / 2, 107, p[3], INK, 18);
      X += p[0];
    });
    s += ln(315, 72, 315, 46, GREEN, 2.5) + L(315, 38, '0,04', GREEN, 18);
    s += '<path d="M30,136 L30,146 L370,146 L370,136" fill="none" stroke="' + MUTED + '" stroke-width="2.5"/>';
    s += T(200, 176, 'Tổng 0,8 kg', 'Total 0.8 kg', { size: 18, weight: 800, fill: INK });
    return pic(s, 220);
  })();

  KL.registerLesson({
    id: 'm7-order-transpose',
    version: 5,
    minutes: 30,
    summary: { vi: 'Vì sao 2 + 3·4 bằng 14 chứ không phải 20, và vì sao đẩy một số hạng qua dấu = thì phải đổi dấu nó.', en: 'Why 2 + 3·4 is 14 and not 20, and why a term pushed across the = sign has to change its sign.' },

    terms: [
      { vi: 'thứ tự thực hiện các phép tính', en: 'order of operations', note: { vi: 'quy ước ai tính trước: ngoặc, luỹ thừa, nhân chia, cộng trừ', en: 'the agreed order: brackets, powers, × and ÷, then + and −' } },
      { vi: 'trong ngoặc', en: 'inside brackets', note: { vi: 'phần nằm giữa ( ) hoặc [ ] hoặc { }', en: 'whatever sits between ( ) or [ ] or { }' } },
      { vi: 'luỹ thừa', en: 'power', note: { vi: 'phép tính viết gọn của một tích các thừa số bằng nhau', en: 'short form of a product of equal factors' } },
      { vi: 'cùng mức', en: 'same level', note: { vi: 'nhân và chia cùng mức; cộng và trừ cùng mức', en: '× and ÷ share a level; + and − share one' } },
      { vi: 'trái sang phải', en: 'left to right', note: { vi: 'cách chọn giữa hai phép tính cùng mức', en: 'how to pick between two operations of one level' } },
      { vi: 'đẳng thức', en: 'equality', note: { vi: 'hai biểu thức viết bằng nhau, nối bởi dấu =', en: 'two expressions joined by an = sign' } },
      { vi: 'vế trái', en: 'left-hand side', note: { vi: 'phần đứng trước dấu =', en: 'everything before the = sign' } },
      { vi: 'vế phải', en: 'right-hand side', note: { vi: 'phần đứng sau dấu =', en: 'everything after the = sign' } },
      { vi: 'quy tắc chuyển vế', en: 'transposing terms', note: { vi: 'chuyển một số hạng sang vế kia thì đổi dấu nó', en: 'moving a term to the other side flips its sign' } },
      { vi: 'tính chất của đẳng thức', en: 'properties of equality', note: { vi: 'nếu a = b thì b = a và a + c = b + c', en: 'if a = b then b = a, and a + c = b + c' } },
      { vi: 'giá trị x thoả mãn', en: 'a value of x that fits', note: { vi: 'số thay vào x làm hai vế bằng nhau thật', en: 'a number that, put in for x, makes both sides truly equal' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-16',
        title: { vi: 'Cô giáo luyện tìm x bằng chuyển vế', en: 'A teacher practises finding x by moving terms' },
        url: 'https://www.youtube.com/watch?v=T64n3erLv54' },
      { kind: 'video', lang: 'vi', source: 'Thầy Giang - Học Toán Không Khó', verified: '2026-12-16',
        title: { vi: 'Chuyển vế phải đổi dấu: tránh nhầm dấu', en: 'Moving a term changes its sign: avoiding sign errors' },
        url: 'https://www.youtube.com/watch?v=ch_ZHgrAKxM' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Thứ tự phép tính với số hữu tỉ', en: 'Order of operations with rational numbers' },
        url: 'https://www.youtube.com/watch?v=GkbIWiQvSyc' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Thứ tự phép tính và vì sao ngoặc đổi kết quả (tiếng Anh)', en: 'BODMAS and why brackets change the answer' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('order of operations brackets BODMAS grade 7') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Một cái cân đĩa đang thăng bằng. Đĩa trái có một túi đường 5,1 kg và một quả bưởi. Đĩa phải có một quả cân 7 kg. Bạn Ngân nói: "Bưởi nặng 5,1 + 7 = 12,1 kg, vì hai đĩa đều có cân nặng."', en: 'A balance scale is level. The left pan holds a 5.1 kg bag of sugar and a pomelo; the right pan holds a 7 kg weight. Ngan says: "The pomelo weighs 5.1 + 7 = 12.1 kg, because both pans have weights on them."' },
        figure: { svg: figScale, alt: { vi: 'Cân thăng bằng: đĩa trái có khối ghi 5,1 kg và một quả bưởi tròn mang dấu hỏi; đĩa phải có khối ghi 7 kg.', en: 'A level balance: the left pan holds a 5.1 kg block and a round pomelo marked with a question mark; the right pan holds a 7 kg block.' } },
        prompt: { vi: 'Quả bưởi nặng bao nhiêu ki-lô-gam?', en: 'How many kilograms does the pomelo weigh?' },
        options: [
          { text: { vi: '12,1 kg, vì cộng nặng hai đĩa', en: '12.1 kg, by adding both pans together' } },
          { text: { vi: '1,9 kg, vì đĩa trái cũng phải đủ 7 kg', en: '1.9 kg, because the left pan must reach 7 kg too' } },
          { text: { vi: '5,1 kg, vì hai đĩa cân bằng nhau', en: '5.1 kg, because the two pans match' } }
        ],
        answer: 1,
        reveal: { vi: 'Quả bưởi nặng **1,9 kg**. Cân thăng bằng nghĩa là **hai vế bằng nhau**: 5,1 + bưởi = 7. Muốn biết bưởi, con bớt 5,1 kg ở đĩa trái thì cũng phải bớt 5,1 kg ở đĩa phải, còn lại bưởi = 7 − 5,1 = 1,9 kg. Cách viết gọn của việc bớt cùng một số ở hai vế gọi là **quy tắc chuyển vế**. Hôm nay con học hai việc đi cùng nhau: làm phép tính nào trước, và chuyển một số hạng qua dấu = thì phải làm gì với dấu của nó.', en: 'The pomelo weighs **1.9 kg**. A level scale means **two equal sides**: 5.1 + pomelo = 7. To see the pomelo, take 5.1 kg off the left pan and the same 5.1 kg off the right, leaving pomelo = 7 − 5.1 = 1.9 kg. The short way of writing "take the same number off both sides" is called the **transposing rule**. Today you learn the two rules that travel together: which operation to do first, and what happens to a sign when a term crosses the = sign.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Đây là cái cân số hạng. Mỗi ô chữ nhật là một số hạng của đẳng thức. Con **bấm vào một ô** để đẩy nó qua dấu =, và ô đó tự đổi dấu. Bên dưới hình, app tính lại **vế trái** và **vế phải** sau mỗi lần đẩy. Bấm **Đề khác** để sang đẳng thức có số hạng mang dấu trừ.', en: 'This is the term balance. Each rectangle is one term of the equality. **Tap a box** to push it across the = sign and it flips its own sign. Under the picture the app recomputes the **left side** and the **right side** after every push. Press **New equation** to reach an equality that has a negative term.' },
        widget: 'm7-order-transpose/balance',
        tasks: [
          { id: 'move-plus', auto: true, text: { vi: 'Bấm vào ô 5,1 ở vế trái để đẩy nó sang vế phải. Ô đó đổi thành số nào?', en: 'Tap the 5.1 box on the left side to push it across. What does it become?' } },
          { id: 'move-minus', auto: true, text: { vi: 'Bấm "Đề khác" tới khi gặp một ô mang dấu trừ, rồi bấm vào ô đó. Sang bên kia nó thành dấu gì?', en: 'Press "New equation" until a box carries a minus, then tap that box. Which sign does it arrive with?' } },
          { id: 'isolate', auto: true, text: { vi: 'Chuyển các ô số cho tới khi một bên chỉ còn đúng một mình chữ x.', en: 'Keep moving boxes until one side holds nothing but the letter x on its own.' } },
          { id: 'both-sides', auto: true, text: { vi: 'Bấm "Tính hai vế" để xem sau khi chuyển, hai vế có còn ra cùng một số không.', en: 'Press "Evaluate both sides" to see whether the two sides still give one and the same number.' } }
        ],
        phet: {
          sim: 'equality-explorer', locale: 'vi',
          title: { vi: 'Đẳng thức', en: 'Equality Explorer' },
          task: { vi: 'Màn **Phép toán**: đặt x và số lên hai đĩa cho cân. Đoán phải bớt gì để một đĩa chỉ còn x, rồi bớt thứ đó ở cả hai đĩa. Cân có còn thăng bằng?', en: 'On the **Operations** screen, balance x and numbers on the two pans. Predict what to remove so one pan holds only x, then remove it from both pans. Does it stay balanced?' }
        }
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Lớp 6 con đã tính với số tự nhiên. Với số hữu tỉ, có cả số âm, **thứ tự ấy vẫn không đổi**. Câu hỏi duy nhất: biểu thức có mấy tầng phép tính chồng nhau?', en: 'In grade 6 you computed with natural numbers. With rationals, negatives included, **that order does not change**. One question only: how many layers of operations are stacked here?' } },
          { type: 'chain', title: { vi: 'Bốn tầng ưu tiên', en: 'The four levels' }, items: [
            { svg: figBrackets, alt: { vi: 'Hàng ô 5 + 2 · (8 − 3²), khung vàng ôm trọn cụm trong ngoặc.', en: 'A chip row 5 + 2 · (8 − 3²) with a yellow frame around the whole bracketed group.' },
              text: { vi: 'Ngoặc như một phòng riêng: tính hết trong ngoặc rồi mới ra ngoài. Ở 5 + 2·(8 − 3²), ngoặc đi trước.', en: 'A bracket is a closed room: finish inside it before going out. In 5 + 2·(8 − 3²) the bracket goes first.' } },
            { svg: figNested, alt: { vi: 'Dòng ( ) → [ ] → { }; biểu thức 2 + [3 · (4 − 1)]; bên dưới 4 − 1 = 3, rồi 3 · 3 = 9, rồi 2 + 9 = 11.', en: 'The line ( ) → [ ] → { }; the expression 2 + [3 · (4 − 1)]; below, 4 − 1 = 3, then 3 · 3 = 9, then 2 + 9 = 11.' },
              text: { vi: 'Ngoặc lồng nhau: ngoặc tròn ( ) trước, rồi ngoặc vuông [ ], sau cùng ngoặc nhọn { }.', en: 'Nested brackets: round ( ) first, then square [ ], and curly { } last.' } },
            { svg: figPower, alt: { vi: 'Hàng ô 1,2 − 3² + 7,5 : 3 với ô 3² được tô vàng; bên dưới = 1,2 − 9 + 2,5 = −7,8 + 2,5 = −5,3.', en: 'Chip row 1.2 − 3² + 7.5 : 3 with the 3² chip lit; below, = 1.2 − 9 + 2.5 = −7.8 + 2.5 = −5.3.' },
              text: { vi: 'Luỹ thừa, rồi nhân chia: 1,2 − 3² + 7,5 : 3 = 1,2 − 9 + 2,5 = **−5,3**.', en: 'Powers, then × and ÷: 1.2 − 3² + 7.5 : 3 = 1.2 − 9 + 2.5 = **−5.3**.' } },
            { svg: figMulDiv, alt: { vi: 'Hàng ô 10 + 36 : 2 · 3 với cụm 36 : 2 tô vàng; dòng dưới ghi 16 bị gạch.', en: 'Chip row 10 + 36 : 2 · 3 with the 36 : 2 group lit; the line below crosses out 16.' },
              text: { vi: 'Nhân và chia ngang hàng, làm trái sang phải: 36 : 2 = 18, rồi 18 · 3 = 54.', en: '× and ÷ are equals, so work left to right: 36 : 2 = 18, then 18 · 3 = 54.' } },
            { svg: figAddSub, alt: { vi: 'Hàng ô 7,5 − 2,5 + 4,5 tô vàng cụm đầu; bên dưới 5 + 4,5 = 9,5 và dòng 0,5 bị gạch.', en: 'Chip row 7.5 − 2.5 + 4.5 with the first group lit; below, 5 + 4.5 = 9.5 and a crossed-out 0.5.' },
              text: { vi: 'Cộng trừ đến sau cùng: 7,5−2,5+4,5 = 5+4,5 = 9,5. Ai gộp 2,5+4,5 trước sẽ ra 0,5.', en: 'Add and subtract wait until last: 7.5−2.5+4.5 = 5+4.5 = 9.5. Grouping the plus first gives 0.5.' } }
          ] },
          { type: 'widget', widget: 'm7-order-transpose/ops' },
          { type: 'check', question: { id: 'c-value', type: 'mcq',
            figure: { svg: figValue, alt: { vi: 'Hàng ô 20 − 2 · 3² = ?, bên dưới bốn tầng nối mũi tên: ngoặc, luỹ thừa, nhân chia, cộng trừ.', en: 'Chip row 20 − 2 · 3² = ?, and below it four levels joined by arrows: brackets, powers, × and ÷, + and −.' } },
            prompt: { vi: 'Giá trị của 20 − 2·3² là bao nhiêu?', en: 'What is the value of 20 − 2·3²?' },
            options: [
              { text: { vi: '2', en: '2' }, correct: true, feedback: { vi: 'Đúng. 3² = 9, rồi 2·9 = 18, cuối cùng 20 − 18 = 2.', en: 'Right. 3² = 9, then 2·9 = 18, and last 20 − 18 = 2.' } },
              { text: { vi: '162', en: '162' }, feedback: { vi: 'Đó là (20 − 2)·3². Con làm trừ trước dù không có ngoặc, rồi nâng mũ số 18.', en: 'That is (20 − 2)·3². You subtracted first with no bracket to justify it, then squared the 18.' } },
              { text: { vi: '−16', en: '−16' }, feedback: { vi: 'Đó là 20 − (2·3)². Con ghép 2 vào cơ số, nhưng dấu mũ chỉ đứng trên số 3.', en: 'That is 20 − (2·3)². You pulled the 2 into the base, but the exponent sits only on the 3.' } }
            ],
            explain: { vi: 'Không có ngoặc thì theo thứ tự: luỹ thừa, rồi nhân chia, rồi cộng trừ.', en: 'With no brackets the order is: powers, then × and ÷, then + and −.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**"2 + 3 · 4 = 20" vì đọc từ trái sang phải.** Sai. Nhân đứng trên cộng, nên 3·4 = 12 trước, được **14**. Muốn làm cộng trước thì phải viết hẳn **2 + 3** trong ngoặc.', en: '**"2 + 3 · 4 = 20" because you read left to right.** Wrong. Multiplication outranks addition, so 3·4 = 12 comes first and the answer is **14**. To add first you would have to write **(2 + 3)** inside brackets.' } },
          { type: 'chain', title: { vi: 'Đẳng thức và quy tắc chuyển vế', en: 'Equalities and the transposing rule' }, items: [
            { svg: figEqTerms, alt: { vi: 'Hàng ô x + 7,25 = 15,75 với nhãn vế trái chỉ sang trái dấu =, nhãn vế phải chỉ sang phải.', en: 'Chip row x + 7.25 = 15.75, labelled left side on the left of the = sign and right side on the right.' },
              text: { vi: 'Đẳng thức có hai vế ngăn bởi dấu =. Ở x+7,25 = 15,75, vế trái là x+7,25, vế phải là 15,75.', en: 'An equality has two sides split by =. In x+7.25 = 15.75 the left side is x+7.25, the right side is 15.75.' } },
            { svg: figSubBoth, alt: { vi: 'Khung tím ghi a = b ⟹ b = a và a = b ⟹ a + c = b + c. Dưới là hai đĩa: trái có ô x và ô 5,1 bị gạch; phải có ô 7 và ô −5,1; cuối cùng x = 7 − 5,1 = 1,9.', en: 'A purple box reads a = b ⟹ b = a and a = b ⟹ a + c = b + c. Below, two pans: left holds x and a crossed-out 5.1; right holds 7 and −5.1; last, x = 7 − 5.1 = 1.9.' },
              text: { vi: '**Tính chất đẳng thức:** a = b thì b = a và a + c = b + c. Ở đây c = −5,1.', en: '**Properties of equality:** if a = b then b = a, and a + c = b + c. Here c = −5.1.' } },
            { svg: figTranspose, alt: { vi: 'Hai hàng ô: a + b = c ở trên, mũi tên tím chỉ xuống hàng a = c − b, dấu trừ và ô b tô vàng; ví dụ x + 2,5 = 6 → x = 6 − 2,5, x = 3,5.', en: 'Two chip rows: a + b = c above, a purple arrow down to a = c − b with the minus and the b lit; example x + 2.5 = 6 → x = 6 − 2.5, x = 3.5.' },
              text: { vi: '**Quy tắc chuyển vế:** a + b = c ⟹ a = c − b. Qua dấu = thì đổi dấu.', en: '**Transposing rule:** a + b = c implies a = c − b. Crossing = flips the sign.' } },
            { svg: figFrac, alt: { vi: 'Ba dòng phân số: x + 1/2 = 3/4; mũi tên xuống x = 3/4 − 1/2 với −1/2 màu đỏ; rồi = 3/4 − 2/4 = 1/4 màu xanh lá.', en: 'Three fraction rows: x + 1/2 = 3/4; an arrow down to x = 3/4 − 1/2 with the −1/2 in red; then = 3/4 − 2/4 = 1/4 in green.' },
              text: { vi: 'Với phân số cũng vậy: x + 1/2 = 3/4 ⟹ x = 3/4 − 1/2 = **1/4**.', en: 'Fractions work the same way: x + 1/2 = 3/4 gives x = 3/4 − 1/2 = **1/4**.' } }
          ] },
          { type: 'figure', svg: figBalanceBoth,
            alt: { vi: 'Hai hình cân đĩa thăng bằng: bên trái bỏ 5,1 ở cả hai đĩa từ x + 5,1 = 7; bên phải còn x cân bằng với 7 − 5,1 = 1,9.', en: 'Two level balance scales: left removes 5.1 from both pans of x + 5.1 = 7; right shows x balancing 7 − 5.1 = 1.9.' },
            caption: { vi: 'Bỏ 5,1 kg ở hai đĩa, cân vẫn bằng: x = 7 − 5,1 = 1,9. Đó là gốc chuyển vế đổi dấu.', en: 'Remove 5.1 kg from both pans and the scale stays level: x = 7 − 5.1 = 1.9. That is why moving a term flips its sign.' } },
          { type: 'check', question: { id: 'c-move', type: 'mcq',
            figure: { svg: figMoveCheck, alt: { vi: 'Ba thẻ để thử: x = −15, x = −3, x = 3, mỗi thẻ ghi vế trái x + 6 = ? chưa tính.', en: 'Three cards to test: x = −15, x = −3, x = 3, each showing the left side x + 6 = ? not yet worked out.' } },
            prompt: { vi: 'Tìm x biết x + 6 = −9.', en: 'Find x when x + 6 = −9.' },
            options: [
              { text: { vi: 'x = −15', en: 'x = −15' }, correct: true, feedback: { vi: 'Đúng. Chuyển +6 sang phải thành −6: x = −9 − 6 = −15. Thử lại: −15 + 6 = −9.', en: 'Right. Move the +6 across as −6: x = −9 − 6 = −15. Check: −15 + 6 = −9.' } },
              { text: { vi: 'x = −3, vì lấy −9 + 6', en: 'x = −3, from −9 + 6' }, feedback: { vi: 'Đó là −9 + 6: con chuyển vế mà **quên đổi dấu**. Số 6 sang bên kia phải thành −6.', en: 'That is −9 + 6: you moved the term but **forgot to flip its sign**. Across the = the 6 must become −6.' } },
              { text: { vi: 'x = 3', en: 'x = 3' }, feedback: { vi: 'Con lấy 9 − 6 rồi bỏ luôn dấu trừ của vế phải. Vế phải là −9, nên kết quả cũng mang dấu trừ.', en: 'You did 9 − 6 and dropped the minus of the right side. The right side is −9, so the answer is negative too.' } }
            ],
            explain: { vi: 'Chuyển vế rồi mới tính: x = −9 − 6 = −15, và luôn thay số trở lại để thử.', en: 'Transpose first, then compute: x = −9 − 6 = −15, and always substitute the value back to test it.' } } },
          { type: 'check', question: { id: 'm7-ot-chk-balance-op', type: 'mcq',
            figure: { svg: figBalance4, alt: { vi: 'Cân đĩa thăng bằng: đĩa trái có túi x và quả cân 4 kg, đĩa phải có quả cân 11 kg; bên dưới ghi x + 4 = 11.', en: 'A level balance scale with bag x and a 4 kg weight on the left, an 11 kg weight on the right, and x + 4 = 11 below.' } },
            prompt: { vi: 'Cân thăng bằng: đĩa trái có gói x (kg) và quả cân 4 kg, đĩa phải có quả cân 11 kg. Muốn bên trái chỉ còn x mà cân vẫn thăng bằng, con làm gì?', en: 'A level scale has a bag x (kg) and a 4 kg weight on the left, and an 11 kg weight on the right. To leave x alone and keep it level, what do you do?' },
            options: [
              { text: { vi: 'Bỏ 4 kg ở cả hai đĩa, được x = 11 − 4 = 7', en: 'Remove 4 kg from both pans, giving x = 11 − 4 = 7' }, correct: true, feedback: { vi: 'Đúng. Bỏ cùng 4 kg ở hai đĩa thì cân không nghiêng, và vế phải thành 11 − 4 = 7.', en: 'Right. Removing 4 kg from both pans keeps it level, leaving 11 − 4 = 7 on the right.' } },
              { text: { vi: 'Bỏ 4 kg ở đĩa trái, giữ nguyên đĩa phải để được x = 11', en: 'Remove 4 kg on the left only, giving x = 11' }, feedback: { vi: 'Chỉ bỏ một bên thì cân nghiêng ngay. Muốn giữ dấu bằng, phải trừ 4 ở cả hai vế.', en: 'Taking off one side tips the scale. To keep equality, subtract 4 from both sides.' } },
              { text: { vi: 'Thêm 4 kg vào đĩa phải để được x = 11 + 4 = 15', en: 'Add 4 kg to the right pan, giving x = 11 + 4 = 15' }, feedback: { vi: 'Bỏ bên trái mà lại thêm bên phải làm hai bên càng lệch. Chuyển +4 sang phải phải đổi thành −4.', en: 'Removing on the left while adding on the right tips it further. Moving +4 across turns it into −4.' } }
            ],
            explain: { vi: 'Quy tắc chuyển vế đổi dấu chính là làm cùng một phép trừ (hoặc cộng) ở cả hai đĩa cân để giữ thăng bằng.', en: 'Moving a term and flipping its sign is simply subtracting (or adding) the same amount on both pans to stay level.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**"x − 5 = 12 ⟹ x = 12 − 5 = 7".** Số hạng đi qua dấu = mà giữ nguyên dấu là sai. Phải thành x = 12 + 5 = **17**, vì 17 − 5 = 12.', en: '**"x − 5 = 12 implies x = 12 − 5 = 7."** Keeping a term\'s sign while moving it across = is wrong. It must be x = 12 + 5 = **17**, since 17 − 5 = 12.' } },
          { type: 'callout', kind: 'tip', text: { vi: 'Làm xong thì **thay số trở lại** vào hai vế. Hai vế ra cùng một số thì đáp án đúng; khác nhau nghĩa là con đổi dấu thiếu một chỗ.', en: 'When you finish, **put the number back** into both sides. Same value on both sides means the answer works; different values mean a sign was missed.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: trên cùng là THỨ TỰ với ( ) → [ ] → { } và mũ → nhân chia → cộng trừ, nối xuống bốn ô ví dụ (5+2·(8−3²)=3; 20−2·3²=2; 10+36:2·3=64; 7,5−2,5+4,5=9,5). Dưới cùng là CHUYỂN VẾ với a+b=c ⟹ a=c−b, a−b=c ⟹ a=c+b, x−5=12 ⟹ x=17 được tích và x=12−5=7 bị gạch.', en: 'Map: at the top ORDER, with ( ) → [ ] → { } and power → × and ÷ → + and −, feeding four example cells (5+2·(8−3²)=3; 20−2·3²=2; 10+36:2·3=64; 7.5−2.5+4.5=9.5). At the bottom MOVE A TERM: a+b=c implies a=c−b, a−b=c implies a=c+b, with x−5=12 implies x=17 ticked and x=12−5=7 crossed out.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: figBrackets, alt: { vi: 'Cụm trong ngoặc được khung vàng ôm lấy.', en: 'The bracketed group held in a yellow frame.' },
            text: { vi: 'Ngoặc trước, rồi mới ra ngoài.', en: 'Finish brackets before stepping out.' } },
          { svg: figPower, alt: { vi: 'Ô 3² sáng đèn trong 1,2 − 3² + 7,5 : 3.', en: 'The 3² chip lit inside 1.2 − 3² + 7.5 : 3.' },
            text: { vi: 'Luỹ thừa trước nhân chia.', en: 'Powers before × and ÷.' } },
          { svg: figMulDiv, alt: { vi: 'Cụm 36 : 2 sáng đèn trong 10 + 36 : 2 · 3.', en: 'The 36 : 2 group lit inside 10 + 36 : 2 · 3.' },
            text: { vi: 'Cùng mức thì trái trước.', en: 'Same level: left first.' } },
          { svg: figSubBoth, alt: { vi: 'Bớt 5,1 ở cả hai đĩa cân.', en: 'Taking 5.1 off both pans.' },
            text: { vi: 'Bớt hai bên cùng số thì vẫn bằng.', en: 'Off both sides keeps equality.' } },
          { svg: figTranspose, alt: { vi: 'a + b = c đổi thành a = c − b với ô b đổi dấu.', en: 'a + b = c becomes a = c − b with b flipped.' },
            text: { vi: 'Chuyển vế thì đổi dấu.', en: 'Crossing = flips the sign.' } },
          { svg: figMoveSolved, alt: { vi: 'Ba thẻ thử lại: x = −15 cho −15 + 6 = −9 được tích; x = −3 cho 3 và x = 3 cho 9, bị gạch.', en: 'Three test cards: x = −15 gives −15 + 6 = −9 and is ticked; x = −3 gives 3 and x = 3 gives 9, crossed out.' },
            text: { vi: 'Thay lại vào hai vế để thử.', en: 'Substitute back to test.' } }
        ],
        links: [
          { lesson: 'm7-powers', note: { vi: 'Chính bài Luỹ thừa giải thích vì sao mũ đi trước: 3² chỉ là một số (bằng 9) viết gọn của 3·3. Rút gọn nó xong thì biểu thức không còn luỹ thừa nào nữa.', en: 'The powers lesson is exactly why the exponent goes first: 3² is just one number (9) written short for 3·3. Once you collapse it, no power is left in the row.' } },
          { lesson: 'm7-rational', note: { vi: 'Chuyển vế dùng số đối: +6 đổi thành −6 chính là lấy số đối. Cộng trừ số hữu tỉ, kể cả số âm và số thập phân, con học ở bài đó.', en: 'Transposing uses opposites: +6 becoming −6 is taking the opposite. Adding and subtracting rationals, negatives and decimals included, comes from that lesson.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-order-ops', type: 'order', kind: 'explain',
            prompt: { vi: 'Sắp các bước tính giá trị của 2·(1,5 + 4,5) : 2² theo đúng thứ tự làm.', en: 'Order the steps for evaluating 2·(1.5 + 4.5) : 2² from FIRST to LAST.' },
            items: [
              { text: { vi: 'Tính trong ngoặc: 1,5 + 4,5 = 6', en: 'Inside the bracket: 1.5 + 4.5 = 6' } },
              { text: { vi: 'Tính luỹ thừa: 2² = 4', en: 'The power: 2² = 4' } },
              { text: { vi: 'Nhân trước vì đứng bên trái: 2 · 6 = 12', en: 'Multiply first, being on the left: 2 · 6 = 12' } },
              { text: { vi: 'Chia: 12 : 4 = 3', en: 'Divide: 12 : 4 = 3' } }
            ],
            wrongFeedback: { vi: 'Ngoặc là tầng cao nhất nên 1,5 + 4,5 đi trước, dù dấu cộng đứng giữa biểu thức. Sau ngoặc mới tới 2², rồi hai phép × và : làm trái sang phải.', en: 'The bracket is the top layer, so 1.5 + 4.5 goes first even though its plus sits mid-row. Then the power, then × and ÷ from left to right.' },
            explain: { vi: 'Ngoặc ⟶ luỹ thừa ⟶ nhân, chia (trái trước) ⟶ cộng, trừ. Biểu thức này ra 3.', en: 'Brackets, powers, then × and ÷ left to right, then + and −. This expression gives 3.' } },

          { id: 'p-priority', type: 'multi', kind: 'explain',
            prompt: { vi: 'Ở những biểu thức nào phải tính luỹ thừa trước khi làm phép nhân hoặc phép chia?', en: 'In which expressions must the power be computed before any multiplication or division?' },
            options: [
              { text: { vi: '20 − 2·3²', en: '20 − 2·3²' }, correct: true, feedback: { vi: 'Đúng. Không có ngoặc nên 3² = 9 trước, rồi mới 2·9 = 18.', en: 'Right. No brackets, so 3² = 9 first and only then 2·9 = 18.' } },
              { text: { vi: '12·3² + 5', en: '12·3² + 5' }, correct: true, feedback: { vi: 'Đúng. 3² = 9, rồi 12·9 = 108, cuối cùng 108 + 5 = 113.', en: 'Right. 3² = 9, then 12·9 = 108, and last 108 + 5 = 113.' } },
              { text: { vi: '12 : 4 : 3', en: '12 : 4 : 3' }, feedback: { vi: 'Biểu thức này không có luỹ thừa nào. Hai phép chia cùng mức nên làm trái sang phải: 12 : 4 = 3 rồi 3 : 3 = 1.', en: 'There is no power here at all. Both divisions share a level, so left to right: 12 : 4 = 3 then 3 : 3 = 1.' } },
              { text: { vi: '10 + 36 : 2 · 3', en: '10 + 36 : 2 · 3' }, feedback: { vi: 'Cũng không có luỹ thừa. Việc đầu tiên là 36 : 2 = 18, vì nhân chia trên cộng trừ.', en: 'Again no power. The first job is 36 : 2 = 18, since × and ÷ outrank +.' } },
              { text: { vi: '7,5 − 2,5 + 4,5', en: '7.5 − 2.5 + 4.5' }, feedback: { vi: 'Chỉ có cộng trừ, tức là tầng thấp nhất, nên làm trái sang phải: 5 + 4,5 = 9,5.', en: 'Only add and subtract, the lowest level, so left to right: 5 + 4.5 = 9.5.' } }
            ],
            explain: { vi: 'Luỹ thừa chỉ cần tính trước khi trong biểu thức thực sự có một số mang số mũ.', en: 'The power rule only matters when a number in the row really carries an exponent.' } },

          { id: 'p-steps', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bạn Hương tính 9,8 + 1,5·6 + (6,8 − 2) : 3 và viết bước đầu là (9,8 + 1,5)·6 = 67,8. Hương sai chỗ nào?', en: 'Huong evaluates 9.8 + 1.5·6 + (6.8 − 2) : 3 and starts with (9.8 + 1.5)·6 = 67.8. Where is Huong wrong?' },
            options: [
              { text: { vi: 'Hương gộp 9,8 + 1,5 trước phép nhân; phải tính ngoặc (6,8 − 2) và nhân, chia trước, cộng sau', en: 'Huong joined 9.8 + 1.5 before the multiplication; the bracket (6.8 − 2) and the × and ÷ come first, the adding last' }, correct: true, feedback: { vi: 'Đúng. Dấu cộng giữa 9,8 và 1,5 không cho phép gộp hai số đó: ngoặc, nhân và chia đều ưu tiên hơn cộng.', en: 'Right. The plus between 9.8 and 1.5 does not license grouping them: brackets, × and ÷ all outrank adding.' } },
              { text: { vi: 'Hương đúng, biểu thức nào cũng đọc từ trái sang phải', en: 'Huong is right, every expression is read left to right' }, feedback: { vi: 'Trái sang phải chỉ dùng khi hai phép **cùng mức**. Ở đây 1,5·6 cao mức hơn 9,8 + 1,5.', en: 'Left to right only breaks ties within **one level**. Here 1.5·6 sits on a higher level than 9.8 + 1.5.' } },
              { text: { vi: 'Sai ở ngoặc: 6,8 − 2 phải bằng 3,8', en: 'The bracket is wrong: 6.8 − 2 should be 3.8' }, feedback: { vi: '6,8 − 2 = 4,8: phần nguyên 6 − 2 = 4, phần thập phân 0,8 giữ nguyên. Giá trị đúng của cả biểu thức là 20,4.', en: '6.8 − 2 = 4.8: the whole part gives 6 − 2 = 4 and the 0.8 stays. The whole expression is worth 20.4.' } }
            ],
            explain: { vi: 'Thứ tự đúng: ngoặc 6,8 − 2 = 4,8; nhân 1,5·6 = 9; chia 4,8 : 3 = 1,6; cuối cùng cộng 9,8 + 9 + 1,6 = 20,4.', en: 'Correct order: bracket 6.8 − 2 = 4.8; multiply 1.5·6 = 9; divide 4.8 : 3 = 1.6; last, add 9.8 + 9 + 1.6 = 20.4.' } },

          { id: 'p-class', type: 'classify', kind: 'explain',
            prompt: { vi: 'Xếp mỗi biểu thức vào tầng phép tính phải làm ĐẦU TIÊN.', en: 'Put each expression into the level that must be done FIRST.' },
            buckets: [
              { id: 'ngoac', label: { vi: 'Trong ngoặc', en: 'In brackets' } },
              { id: 'luy', label: { vi: 'Luỹ thừa', en: 'Powers' } },
              { id: 'nc', label: { vi: 'Nhân và chia', en: 'Multiply, divide' } },
              { id: 'ct', label: { vi: 'Cộng và trừ', en: 'Add, subtract' } }
            ],
            items: [
              { text: { vi: '5 + 2·(8 − 3²)', en: '5 + 2·(8 − 3²)' }, bucket: 'ngoac', feedback: { vi: 'Ngoặc sâu nhất được ưu tiên, và bên trong nó 3² = 9 làm trước 8 − 9.', en: 'The innermost bracket wins, and inside it 3² = 9 comes before 8 − 9.' } },
              { text: { vi: '2·(1,5 + 4,5) : 2²', en: '2·(1.5 + 4.5) : 2²' }, bucket: 'ngoac', feedback: { vi: 'Có ngoặc thì ngoặc trước: 1,5 + 4,5 = 6. Chỉ sau đó mới tới 2².', en: 'Brackets first: 1.5 + 4.5 = 6. The power 2² waits until after that.' } },
              { text: { vi: '20 − 2·3²', en: '20 − 2·3²' }, bucket: 'luy', feedback: { vi: 'Không ngoặc, nên luỹ thừa là tầng cao nhất còn lại: 3² = 9.', en: 'No brackets, so the power is the highest level left: 3² = 9.' } },
              { text: { vi: '12 · 3² + 5', en: '12·3² + 5' }, bucket: 'luy', feedback: { vi: '3² = 9 trước, rồi nhân 12·9 = 108, rồi mới cộng 5.', en: 'First 3² = 9, then 12·9 = 108, only then the +5.' } },
              { text: { vi: '10 + 36 : 2 · 3', en: '10 + 36 : 2 · 3' }, bucket: 'nc', feedback: { vi: 'Không ngoặc, không mũ, nên xuống tầng nhân chia và làm trái trước: 36 : 2 = 18.', en: 'No brackets, no powers, so drop to × and ÷ and start left: 36 : 2 = 18.' } },
              { text: { vi: '7,5 − 2,5 + 4,5', en: '7.5 − 2.5 + 4.5' }, bucket: 'ct', feedback: { vi: 'Chỉ có cộng trừ nên đây là tầng đầu tiên và cũng là tầng cuối: làm trái sang phải.', en: 'Only add and subtract, so this level is first and last: work left to right.' } }
            ],
            explain: { vi: 'Hỏi ba câu theo thứ tự: có ngoặc không? có luỹ thừa không? còn phép nào cùng mức để phải chọn trái trước?', en: 'Ask three questions in order: any brackets? any powers? which same-level operations are left, so the leftmost goes first?' } },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Con biết 20 − 2·3² = 2. Nếu thêm ngoặc thành (20 − 2)·3² thì kết quả đổi thế nào?', en: 'You know 20 − 2·3² = 2. If brackets are added to make (20 − 2)·3², how does the value change?' },
            options: [
              { text: { vi: 'Thành 162, vì ngoặc buộc trừ trước rồi mới nâng mũ', en: 'It becomes 162, since the bracket forces the subtraction, then the squaring' }, correct: true, feedback: { vi: 'Đúng. 20 − 2 = 18, 3² = 9, rồi 18·9 = 162. Ngoặc đổi hẳn thứ tự nên đổi luôn đáp số.', en: 'Right. 20 − 2 = 18 and 3² = 9, so 18·9 = 162. A bracket rewrites the order and so rewrites the answer.' } },
              { text: { vi: 'Vẫn 2, vì ngoặc chỉ thêm vào cho biểu thức dễ đọc hơn thôi', en: 'Still 2, since brackets are only added to make the line easier to read' }, feedback: { vi: 'Ngoặc là lệnh ưu tiên, không phải trang trí. Chính nó kéo phép trừ lên làm trước.', en: 'A bracket is an instruction, not decoration. It pushes the subtraction to the front of the queue.' } },
              { text: { vi: 'Thành −16, vì ngoặc gộp 2·3 lại rồi mới nâng lên luỹ thừa', en: 'It becomes −16, since the bracket joins 2·3 before the squaring' }, feedback: { vi: 'Đó là giá trị của 20 − (2·3)², một cách thêm ngoặc khác. Với (20 − 2)·3² thì nhân nằm ngoài luỹ thừa.', en: 'That is the value of 20 − (2·3)², a different bracket placement. In (20 − 2)·3² the multiplication stands outside the power.' } }
            ],
            explain: { vi: 'Cùng các số, khác ngoặc, khác kết quả: 2 và 162. Vì vậy đọc biểu thức phải nhìn ngoặc trước khi nhìn dấu.', en: 'Same numbers, different brackets, different result: 2 versus 162. So scan for brackets before you scan for signs.' } },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Bạn Toàn giải x − 5 = 12 và viết "chuyển 5 sang vế phải: x = 12 − 5 = 7". Toàn sai ở đâu?', en: 'Toan solves x − 5 = 12 and writes "move the 5 across: x = 12 − 5 = 7". Where is Toan wrong?' },
            options: [
              { text: { vi: 'Toàn quên đổi dấu: đúng ra x = 12 + 5 = 17', en: 'Toan forgot the sign flip: it should be x = 12 + 5 = 17' }, correct: true, feedback: { vi: 'Đúng. Thử lại: 17 − 5 = 12, khớp vế phải. Chuyển vế mà không đổi dấu thì không bao giờ khớp.', en: 'Right. Check: 17 − 5 = 12, matching the right side. Move a term without flipping its sign and it never matches.' } },
              { text: { vi: 'Phải chia hai vế cho 5 trước khi chuyển', en: 'Divide both sides by 5 first, then move' }, feedback: { vi: 'Ở đây 5 là một số hạng cộng thêm, không phải thừa số. Chia hai vế dùng cho 5·x = 12, không dùng cho x − 5 = 12.', en: 'Here 5 is an added term, not a factor. Dividing both sides belongs to 5·x = 12, not to x − 5 = 12.' } },
              { text: { vi: 'Toàn đúng, vì vế phải luôn lấy hiệu hai số', en: 'Toan is right, the right side is always a difference' }, feedback: { vi: 'Vế phải 12 − 5 = 7 không thỏa: thay 7 vào thì 7 − 5 = 2, khác 12. Quy tắc là đổi dấu, không phải cứ trừ.', en: 'The 12 − 5 = 7 fails the test: 7 − 5 = 2, not 12. The rule is flip the sign, not always subtract.' } },
              { text: { vi: 'Phải chuyển 12 sang vế trái thì mới được đổi dấu', en: 'The 12 must be moved to the left side for a sign flip' }, feedback: { vi: 'Chuyển vế nào cũng phải đổi dấu số hạng bị chuyển. Ở đây con chỉ cần chuyển số 5 và đổi −5 thành +5.', en: 'Whichever side you move to, the travelling term flips. Here just move the 5 and turn −5 into +5.' } }
            ],
            explain: { vi: 'Quy tắc chuyển vế: a − b = c ⟹ a = c + b. Với x − 5 = 12 thì x = 17.', en: 'The transposing rule: a − b = c implies a = c + b. For x − 5 = 12 that gives x = 17.' } },

          { id: 'p-solve', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Tìm x biết x + 7,25 = 15,75. Trả lời bằng số thập phân.', en: 'Find x when x + 7.25 = 15.75. Answer with a decimal.' },
            answer: 8.5, tolerance: 0.0001,
            commonErrors: [
              { value: 23, feedback: { vi: 'Con chuyển +7,25 mà không đổi dấu, thành ra cộng. Đúng phải là x = 15,75 − 7,25.', en: 'You moved the +7.25 without flipping it and ended up adding. It should be x = 15.75 − 7.25.' } },
              { value: -8.5, feedback: { vi: 'Độ lớn đúng nhưng dấu sai: x = 15,75 − 7,25 là hiệu dương, không phải −8,5.', en: 'Right size, wrong sign: 15.75 − 7.25 is a positive difference, not −8.5.' } }
            ],
            wrongFeedback: { vi: 'Chuyển +7,25 sang vế phải thành −7,25: x = 15,75 − 7,25 = 8,5.', en: 'Move the +7.25 across as −7.25: x = 15.75 − 7.25 = 8.5.' },
            explain: { vi: 'x = 8,5. Thử lại: 8,5 + 7,25 = 15,75, hai vế khớp nhau.', en: 'x = 8.5. Check: 8.5 + 7.25 = 15.75, so both sides match.' } },

          { id: 'p-connect', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 479\" role=\"img\" aria-label=\"Sơ đồ nối khái niệm luỹ thừa với thứ tự thực hiện phép tính\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Luỹ thừa</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: Powers</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">2³ = 2 × 2 × 2</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">Luỹ thừa là phép nhân viết gọn</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">A power is compact multiplication</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"247\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Thứ tự phép tính</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Order of operations</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"24\">Luỹ thừa → Nhân chia →</text><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"339\" font-size=\"24\">Cộng trừ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"364\" font-size=\"19\">Powers → × ÷ → + −</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"396\" font-size=\"22\">Mở luỹ thừa trước khi nhân,</text><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"424\" font-size=\"22\">cộng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"447\" font-size=\"18\">Evaluate powers before × and +</text></g></svg>", alt: {"vi":"Vì luỹ thừa là phép nhân nhiều thừa số giống nhau viết gọn nên phải tính luỹ thừa trước nhân chia và cộng trừ.","en":"Because a power is repeated multiplication, evaluate powers before multiplying, dividing, adding or subtracting."} },
            prompt: { vi: 'Bài Luỹ thừa dạy aⁿ là một tích viết gọn. Điều đó giải thích gì về việc tính 3² trước trong 20 − 2·3²?', en: 'The powers lesson says aⁿ is a product written short. What does that explain about doing 3² first in 20 − 2·3²?' },
            options: [
              { text: { vi: '3² đã là một số duy nhất bằng 9, phải rút gọn trước khi nhân', en: '3² is already a single number equal to 9, so collapse it before multiplying' }, correct: true, feedback: { vi: 'Đúng. 3² = 3·3 = 9. Khi số mũ còn chưa được rút thành 9 thì 2·3² vẫn chưa tính được.', en: 'Right. 3² = 3·3 = 9. Until the exponent is collapsed into 9, the product 2·3² cannot be finished.' } },
              { text: { vi: 'Luỹ thừa viết ở phía sau nên đương nhiên được tính sau, trái trước', en: 'A power is written later, so of course it is computed later, left first' }, feedback: { vi: 'Vị trí viết không quyết định thứ tự; chính **thứ tự lồng nhau** quyết định: luỹ thừa nằm trong nhân nên phải rút trước.', en: 'Where it is written decides nothing; the nesting does: a power hides inside the product, so it collapses first.' } },
              { text: { vi: 'Phép nhân ngắn hơn nên được làm trước', en: 'The shorter operation goes first' }, feedback: { vi: 'Độ dài không liên quan. Bảng ưu tiên là: ngoặc, luỹ thừa, nhân chia, cộng trừ.', en: 'Length is irrelevant. The priority table is brackets, powers, × and ÷, then + and −.' } }
            ],
            explain: { vi: 'Luỹ thừa là phép nhân lặp, tức là nó "ở trong" tích. Muốn tính tích thì phải biết mỗi thừa số đã.', en: 'A power is repeated multiplication, so it lives inside the product. To take a product you must know each factor first.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Đi chợ, chia bánh, tính tiền hóa đơn: chỗ nào có "một tổng đã biết, thiếu một phần" là chỗ đó có chuyển vế. Con hãy viết đẳng thức trước, rồi mới tính.', en: 'Market trips, splitting a cake, adding up a bill: anywhere a known total is missing one part, transposing is what you need. Write the equality first, then compute.' },
        figure: { svg: figBar, alt: { vi: 'Thanh dài 660 chia bốn đoạn tỉ lệ: gạo 0,5, đậu 0,125, lá 0,04, thịt dấu hỏi; bên dưới ghi 0,5 + 0,125 + 0,04 + ? = 0,8.', en: 'A long bar split into four proportional pieces: rice 0.5, beans 0.125, leaves 0.04, meat with a question mark; below, 0.5 + 0.125 + 0.04 + ? = 0.8.' },
          caption: { vi: 'Bốn phần ghép lại thành chiếc bánh 0,8 kg.', en: 'Four pieces build one 0.8 kg cake.' } },
        questions: [
          { id: 'a-banh', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một chiếc bánh chưng nặng 0,8 kg, gồm 0,5 kg gạo nếp, 0,125 kg đậu xanh, 0,04 kg lá và phần thịt. Thịt nặng bao nhiêu ki-lô-gam?', en: 'A square sticky-rice cake weighs 0.8 kg: 0.5 kg of rice, 0.125 kg of beans, 0.04 kg of leaves and some meat. How many kilograms of meat?' },
            answer: 0.135, tolerance: 0.0001, unit: { vi: 'kg', en: 'kg' },
            commonErrors: [
              { value: 1.465, feedback: { vi: 'Con cộng hết các số, kể cả tổng 0,8. Tổng 0,8 kg là kết quả cuối, không phải một phần của nó.', en: 'You added every number, including the total 0.8. The 0.8 kg is the final result, not one of the parts.' } },
              { value: 0.665, feedback: { vi: '0,5 + 0,125 + 0,04 = 0,665 mới là ba phần đã biết. Thịt là 0,8 − 0,665.', en: '0.5 + 0.125 + 0.04 = 0.665 covers only the three known parts. The meat is 0.8 − 0.665.' } }
            ],
            wrongFeedback: { vi: 'Lập đẳng thức 0,5 + 0,125 + 0,04 + thịt = 0,8 rồi chuyển vế: thịt = 0,8 − 0,5 − 0,125 − 0,04.', en: 'Write 0.5 + 0.125 + 0.04 + meat = 0.8, then transpose: meat = 0.8 − 0.5 − 0.125 − 0.04.' },
            explain: { vi: 'Thịt = 0,135 kg. Thử lại: 0,5 + 0,125 + 0,04 + 0,135 = 0,8, khớp cân nặng.', en: 'The meat is 0.135 kg. Check: 0.5 + 0.125 + 0.04 + 0.135 = 0.8, matching the scale.' } },

          { id: 'a-check', type: 'multi', kind: 'explain',
            prompt: { vi: 'Câu nào đúng: giá trị x thoả mãn đẳng thức? (chọn tất cả những câu đúng)', en: 'Which statements are true: the value really fits the equality? (tick every correct statement)' },
            options: [
              { text: { vi: 'x = 1,9 thoả mãn 5,1 + x = 7', en: 'x = 1.9 fits 5.1 + x = 7' }, correct: true, feedback: { vi: 'Đúng. 5,1 + 1,9 = 7, hai vế bằng nhau.', en: 'Right. 5.1 + 1.9 = 7, so the two sides agree.' } },
              { text: { vi: 'x = 8,5 thoả mãn x + 7,25 = 15,75', en: 'x = 8.5 fits x + 7.25 = 15.75' }, correct: true, feedback: { vi: 'Đúng. 8,5 + 7,25 = 15,75. Đây là kết quả của x = 15,75 − 7,25.', en: 'Right. 8.5 + 7.25 = 15.75, coming from x = 15.75 − 7.25.' } },
              { text: { vi: 'a = −3 thoả mãn a + 6 = −9', en: 'a = −3 fits a + 6 = −9' }, feedback: { vi: 'Sai. −3 + 6 = 3, khác −9. Con chuyển +6 mà quên đổi dấu, thành −9 + 6.', en: 'No. −3 + 6 = 3, not −9. You moved the +6 without flipping it, writing −9 + 6.' } },
              { text: { vi: 'b = −11 thoả mãn b − 8 = −3', en: 'b = −11 fits b − 8 = −3' }, feedback: { vi: 'Sai. −11 − 8 = −19. Đúng là b = −3 + 8 = 5 vì số −8 sang vế kia thành +8.', en: 'No. −11 − 8 = −19. It should be b = −3 + 8 = 5, since the −8 arrives as +8.' } }
            ],
            explain: { vi: 'Hai câu đúng là x = 1,9 và x = 8,5. Còn a + 6 = −9 cho a = −15, b − 8 = −3 cho b = 5.', en: 'The two true statements are x = 1.9 and x = 8.5. As for the others, a + 6 = −9 gives a = −15 and b − 8 = −3 gives b = 5.' } },

          { id: 'a-flowers', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Lớp 7A đặt 4 bó hoa, mỗi bó 45 nghìn đồng, và trả thêm 12 nghìn đồng tiền gói. Lớp đó trả bao nhiêu tiền?', en: 'Class 7A orders 4 bouquets at 45 thousand dong each plus 12 thousand for wrapping. How much do they pay?' },
            options: [
              { text: { vi: '192 nghìn đồng, vì 4·45 = 180 rồi mới + 12', en: '192 thousand dong, since 4·45 = 180 comes before the + 12' }, correct: true, feedback: { vi: 'Đúng. Nhân đứng trên cộng nên 4·45 = 180, rồi 180 + 12 = 192.', en: 'Right. Multiplication outranks addition, so 4·45 = 180 and then 180 + 12 = 192.' } },
              { text: { vi: '720 nghìn đồng, vì (4 + 12)·45', en: '720 thousand dong, from (4 + 12)·45' }, feedback: { vi: 'Con cộng số bó với tiền gói, hai đại lượng khác đơn vị nên không cộng được.', en: 'You added bouquets to dong. Different units never add: 4 is a count, 12 is money.' } },
              { text: { vi: '228 nghìn đồng, vì 4·(45 + 12) = 4·57, tiền gói bị tính bốn lần', en: '228 thousand dong, from 4·(45 + 12) = 4·57, which pays the wrapping fee four times' }, feedback: { vi: 'Cách đó coi như mỗi bó đều phải trả thêm 12 nghìn, nhưng tiền gói chỉ tính một lần cho cả lớp.', en: 'That charges the 12 thousand inside every bouquet, but the wrapping fee is paid once for the class.' } }
            ],
            explain: { vi: 'Biểu thức đúng là 4·45 + 12 = 192. Muốn cộng 12 trước thì phải viết ngoặc, và ngoặc đó sẽ sai.', en: 'The right expression is 4·45 + 12 = 192. Adding the 12 first would need brackets, and those brackets would be wrong.' } },

          { id: 'm7-ot-apply-notebooks-change', type: 'mcq', kind: 'real-world',
            figure: { svg: figNotebooks, alt: { vi: 'Sơ đồ thanh dài 60 nghìn đồng gồm 4 ô bằng nhau ghi a và 1 ô tiền thừa ghi 16; phía dưới ghi 60 − 4a = 16.', en: 'A tape diagram of 60 thousand dong made of four equal cells labelled a and one change cell labelled 16, with 60 − 4a = 16 below.' } },
            prompt: { vi: 'An mua 4 quyển sổ giá a nghìn đồng, đưa 60 nghìn và nhận lại 16 nghìn tiền thừa (minh hoạ). Từ 60 − 4a = 16, mỗi quyển sổ giá bao nhiêu?', en: 'An buys 4 notebooks at a thousand dong each, pays 60 thousand dong, and gets 16 thousand dong in change (illustrative). From 60 − 4a = 16, what does one notebook cost?' },
            options: [
              { text: { vi: '11 nghìn đồng', en: '11 thousand dong' }, correct: true, feedback: { vi: 'Đúng. Tiền mua 4 quyển sổ là 4a = 60 − 16 = 44 nghìn đồng, nên mỗi quyển giá 44 : 4 = 11 nghìn đồng.', en: 'Right. Four notebooks cost 4a = 60 − 16 = 44 thousand dong, so each costs 44 ÷ 4 = 11 thousand dong.' } },
              { text: { vi: '19 nghìn đồng', en: '19 thousand dong' }, feedback: { vi: 'Con cộng 60 + 16 = 76 rồi chia 4 vì quên đổi dấu khi chuyển 16 sang vế kia. Phải lấy 60 − 16 = 44.', en: 'You added 60 + 16 = 76 before dividing by 4, forgetting to flip the sign when moving 16. Subtract 60 − 16 = 44 first.' } },
              { text: { vi: '15 nghìn đồng', en: '15 thousand dong' }, feedback: { vi: '60 : 4 = 15 là khi tiêu hết cả 60 nghìn đồng. An còn nhận lại 16 nghìn đồng nên chỉ tiêu 44 nghìn đồng.', en: '60 ÷ 4 = 15 spends all 60 thousand dong. An received 16 thousand dong back, so only 44 thousand dong was spent.' } }
            ],
            explain: { vi: 'Từ 60 − 4a = 16, chuyển vế được 4a = 60 − 16 = 44, suy ra a = 44 : 4 = 11 (nghìn đồng).', en: 'From 60 − 4a = 16, moving terms gives 4a = 60 − 16 = 44, so a = 44 ÷ 4 = 11 (thousand dong).' } },

          { id: 'm7-ot-apply-banh-meat', type: 'mcq', kind: 'real-world',
            figure: { svg: figBanh2, alt: { vi: 'Thanh ngang biểu diễn bánh chưng 0,8 kg gồm 0,5 kg nếp, 0,15 kg đậu xanh, 0,04 kg lá và phần thịt đánh dấu hỏi.', en: 'A bar for a 0.8 kg banh chung split into 0.5 kg rice, 0.15 kg mung beans, 0.04 kg leaves, and meat marked with a question mark.' } },
            prompt: { vi: 'Vẫn chiếc bánh chưng nặng 0,8 kg (0,5 kg nếp và 0,04 kg lá), nhưng tăng đậu xanh từ 0,125 kg lên 0,15 kg. Phần thịt còn lại nặng bao nhiêu ki-lô-gam?', en: 'Keeping the same 0.8 kg banh chung (0.5 kg sticky rice and 0.04 kg leaves), mung beans rise from 0.125 kg to 0.15 kg. How heavy is the meat now?' },
            options: [
              { text: { vi: '0,11 kg', en: '0.11 kg' }, correct: true, feedback: { vi: 'Đúng. 0,5 + 0,15 + 0,04 = 0,69 kg, nên phần thịt là 0,8 − 0,69 = 0,11 kg.', en: 'Right. 0.5 + 0.15 + 0.04 = 0.69 kg, so the meat is 0.8 − 0.69 = 0.11 kg.' } },
              { text: { vi: '0,135 kg', en: '0.135 kg' }, feedback: { vi: '0,135 kg là phần thịt cũ. Tăng đậu xanh thêm 0,025 kg thì phần thịt phải giảm đi 0,025 kg.', en: '0.135 kg was the old amount. Adding 0.025 kg of mung beans reduces the meat by 0.025 kg.' } },
              { text: { vi: '0,16 kg', en: '0.16 kg' }, feedback: { vi: 'Con cộng thêm 0,025 kg vào phần thịt cũ thay vì trừ đi. Tổng khối lượng bánh giữ nguyên 0,8 kg.', en: 'You added 0.025 kg to the meat instead of subtracting. The total mass stays 0.8 kg.' } }
            ],
            explain: { vi: 'Lập đẳng thức x + 0,5 + 0,15 + 0,04 = 0,8 ⇒ x + 0,69 = 0,8 ⇒ x = 0,8 − 0,69 = 0,11 (kg).', en: 'Write x + 0.5 + 0.15 + 0.04 = 0.8 ⇒ x + 0.69 = 0.8 ⇒ x = 0.8 − 0.69 = 0.11 (kg).' } }
        ],
        mission: { vi: 'Nhờ bố mẹ đưa một cái cân đồng hồ hoặc cân điện tử trong bếp. Đặt một gói đường lên cân và ghi số cân, rồi đặt thêm một quả cam và đọc lại số cân. Lập đẳng thức "gói đường + cam = số mới" rồi chuyển vế để tính cân nặng quả cam. Sau đó nhấc gói đường ra, chỉ đặt cam lên cân để kiểm tra đáp số. Ghi ba số con đo được vào vở: nếu kết quả lệch vì cân làm tròn, đó là lúc con hiểu vì sao phải thử lại.', en: 'Ask a parent for a kitchen scale. Put a bag of sugar on it and write the reading, then add an orange and read again. Write the equality "sugar + orange = new reading", transpose to get the orange, then take the sugar away and weigh the orange alone to test your answer. Copy the three numbers you measured into your notebook; if the scale rounds, that is exactly why checking back matters.' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'levels', front: { vi: 'Nêu thứ tự làm một biểu thức không có ngoặc, rồi có ngoặc.', en: 'State the order for an expression with no brackets, then with brackets.' },
            back: { vi: 'Có ngoặc thì làm trong ngoặc trước, theo thứ tự ( ) → [ ] → { }. Ngoài ngoặc: luỹ thừa, rồi nhân và chia, rồi cộng và trừ.', en: "Finish brackets first, in the order ( ) → [ ] → { }. Outside them: powers, then × and ÷, then + and −." } },
          { id: 'same-level', front: { vi: '10 + 36 : 2 · 3: vì sao 36 : 2 làm trước 2 · 3?', en: 'In 10 + 36 : 2 · 3, why does 36 : 2 come before 2 · 3?' },
            back: { vi: 'Nhân và chia cùng mức nên chọn phép bên trái trước: 36 : 2 = 18, rồi 18 · 3 = 54, rồi 10 + 54 = 64.', en: "× and ÷ share one level, so the left one runs first: 36 : 2 = 18, then 18 · 3 = 54, then 10 + 54 = 64." } },
          { id: 'power-times', front: { vi: '2·3² bằng bao nhiêu? Vì sao không phải 36?', en: 'What is 2·3²? Why is it not 36?' },
            back: { vi: 'Bằng 18: 3² = 9 trước rồi 2·9 = 18. Số 36 đến từ (2·3)², tức là ngoặc đã đổi thứ tự.', en: "It is 18: 3² = 9 comes first, then 2·9 = 18. The 36 comes from (2·3)², where brackets rewrote the order." } },
          { id: 'no-bracket', front: { vi: 'Không ngoặc, biểu thức nào làm trước: 2 + 3·4 hay 3·4?', en: 'With no brackets, which part of 2 + 3·4 goes first?' },
            back: { vi: 'Phần 3·4 = 12 trước, rồi 2 + 12 = 14. Muốn cộng trước phải viết (2 + 3)·4.', en: "The 3·4 = 12 part goes first, then 2 + 12 = 14. To add first you would have to write (2 + 3)·4." } },
          { id: 'transpose-sign', front: { vi: 'Viết quy tắc chuyển vế dưới dạng chữ và giải thích vì sao phải đổi dấu.', en: 'State the transposing rule in letters and say why the sign flips.' },
            back: { vi: 'a + b = c ⟹ a = c − b và a − b = c ⟹ a = c + b. Đổi dấu vì chuyển vế chính là cộng (hoặc trừ) cùng một số vào cả hai vế: a = b thì a + c = b + c.', en: "a + b = c gives a = c − b, and a − b = c gives a = c + b. The sign flips because moving a term means adding (or subtracting) the same number on both sides: if a = b then a + c = b + c." } },
          { id: 'transpose-vs-divide', front: { vi: 'Ở x − 5 = 12, số 5 là số hạng hay thừa số? Vậy làm gì với nó?', en: 'In x − 5 = 12, is the 5 a term or a factor? So what do you do with it?' },
            back: { vi: 'Số 5 là số hạng bị trừ, nên chuyển vế và đổi dấu: x = 12 + 5 = 17. (Chỉ khi 5 nhân với x, như 5·x = 12, mới phải chia.)', en: "The 5 is a term being subtracted, so transpose it and flip its sign: x = 12 + 5 = 17. (Only when 5 multiplies x, as in 5·x = 12, would you divide.)" } },
          { id: 'check-value', front: { vi: 'Làm sao biết x = 7 có thoả mãn x − 5 = 12 không?', en: 'How do you test whether x = 7 fits x − 5 = 12?' },
            back: { vi: 'Thay vào vế trái: 7 − 5 = 2, khác 12, nên x = 7 không thoả mãn. Giá trị x thoả mãn là 17.', en: "Substitute into the left side: 7 − 5 = 2, which is not 12, so x = 7 does not fit. The value that fits is 17." } },
          { id: 'pomelo', front: { vi: 'Cân thăng bằng: đĩa trái có túi 5,1 kg và một quả bưởi, đĩa phải 7 kg. Bưởi nặng bao nhiêu?', en: 'A level scale: left pan has a 5.1 kg bag plus a pomelo, right pan has 7 kg. How heavy is the pomelo?' },
            back: { vi: '1,9 kg, vì 5,1 + x = 7 ⟹ x = 7 − 5,1 = 1,9.', en: "It is 1.9 kg, since 5.1 + x = 7 gives x = 7 − 5.1 = 1.9." } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-order-transpose", {
 "figures": {
  "p-steps": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><rect x=\"20\" y=\"20\" width=\"360\" height=\"52\" rx=\"10\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"200\" y=\"53\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">9,8 + 1,5·6 + (6,8 − 2) : 3</text><rect x=\"34\" y=\"92\" width=\"332\" height=\"106\" rx=\"12\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"120\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Bước đầu của Hương</text><text class=\"en\" x=\"200\" y=\"139\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Huong first step</text></g><rect x=\"64\" y=\"150\" width=\"218\" height=\"36\" rx=\"18\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"173\" y=\"175\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">(9,8 + 1,5)·6 = 67,8</text><text x=\"314\" y=\"176\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#dc2626\">?</text></svg>",
   "alt": {
    "vi": "Biểu thức 9,8 + 1,5·6 + (6,8 − 2) : 3 phía trên ô bài làm Hương khoanh đỏ.",
    "en": "Expression above Huong work box circling (9.8 + 1.5) times 6 with a question mark."
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0f9ff\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"102\" y=\"42\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">Không ngoặc</text><text class=\"en\" x=\"102\" y=\"61\" text-anchor=\"middle\" font-size=\"14\" fill=\"#2563eb\">No brackets</text></g><text x=\"102\" y=\"124\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#1e293b\">20 − 2 · 3² = 2</text><line x1=\"102\" y1=\"168\" x2=\"116.6\" y2=\"142.1\" stroke=\"#2563eb\" stroke-width=\"2\"/><polygon points=\"120,136 119.3,143.6 113.8,140.6\" fill=\"#2563eb\"/><text x=\"102\" y=\"190\" text-anchor=\"middle\" font-size=\"18\" fill=\"#2563eb\">3² = 9</text><g class=\"bi-svg\"><text class=\"vi\" x=\"298\" y=\"42\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">Thêm ngoặc</text><text class=\"en\" x=\"298\" y=\"61\" text-anchor=\"middle\" font-size=\"14\" fill=\"#ea580c\">Add brackets</text></g><rect x=\"220\" y=\"96\" width=\"84\" height=\"40\" rx=\"8\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"298\" y=\"124\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#ea580c\">(20 − 2) · 3² = ?</text></svg>",
   "alt": {
    "vi": "So sánh 20 − 2·3² không ngoặc và (20 − 2)·3² có ngoặc.",
    "en": "Comparison of 20 - 2*3^2 = 2 without brackets versus (20 - 2)*3^2 = ? with brackets."
   }
  },
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><line x1=\"86\" y1=\"74\" x2=\"314\" y2=\"74\" stroke=\"#475569\" stroke-width=\"3.5\"/><polygon points=\"200,74 188,104 212,104\" fill=\"#64748b\"/><rect x=\"64\" y=\"34\" width=\"102\" height=\"36\" rx=\"8\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"115\" y=\"59\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#2563eb\">x − 5</text><rect x=\"242\" y=\"34\" width=\"86\" height=\"36\" rx=\"8\" fill=\"#ecfdf5\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"285\" y=\"59\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#059669\">12</text><rect x=\"44\" y=\"118\" width=\"312\" height=\"84\" rx=\"10\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"110\" y=\"146\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">Toàn viết:</text><text class=\"en\" x=\"110\" y=\"165\" text-anchor=\"middle\" font-size=\"14\" fill=\"#475569\">Toan wrote:</text></g><text x=\"244\" y=\"168\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">x = 12 − 5 = 7 ?</text></svg>",
   "alt": {
    "vi": "Cân thăng bằng x − 5 và 12, bên dưới bài làm Toàn chuyển 5 nhưng giữ dấu trừ.",
    "en": "Balance scale with x - 5 and 12 above Toan solution moving 5 without flipping its sign."
   }
  },
  "p-solve": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0fdf4\"/><line x1=\"66\" y1=\"138\" x2=\"334\" y2=\"138\" stroke=\"#475569\" stroke-width=\"4\"/><polygon points=\"200,138 184,186 216,186\" fill=\"#64748b\"/><rect x=\"52\" y=\"88\" width=\"54\" height=\"44\" rx=\"8\" fill=\"#2563eb\"/><text x=\"79\" y=\"118\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ffffff\">x</text><rect x=\"114\" y=\"88\" width=\"66\" height=\"44\" rx=\"8\" fill=\"#ea580c\"/><text x=\"147\" y=\"118\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">7,25</text><rect x=\"248\" y=\"88\" width=\"82\" height=\"44\" rx=\"8\" fill=\"#059669\"/><text x=\"289\" y=\"118\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">15,75</text><path d=\"M147,84 Q218,22 282,78\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-dasharray=\"6,4\"/><polygon points=\"288,84 275,80 284,70\" fill=\"#dc2626\"/><text x=\"218\" y=\"42\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#dc2626\">?</text></svg>",
   "alt": {
    "vi": "Cân thăng bằng đĩa trái có x và 7,25, đĩa phải có 15,75 với mũi tên chuyển 7,25.",
    "en": "Balance scale with x and 7.25 on left, 15.75 on right, and arrow moving 7.25 across."
   }
  },
  "a-banh": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff7ed\"/><rect x=\"26\" y=\"24\" width=\"168\" height=\"168\" rx=\"12\" fill=\"#86efac\" stroke=\"#15803d\" stroke-width=\"3\"/><line x1=\"26\" y1=\"108\" x2=\"194\" y2=\"108\" stroke=\"#15803d\" stroke-width=\"2\"/><line x1=\"110\" y1=\"24\" x2=\"110\" y2=\"192\" stroke=\"#15803d\" stroke-width=\"2\"/><text x=\"68\" y=\"72\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">0,5</text><text x=\"152\" y=\"72\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">0,125</text><text x=\"68\" y=\"156\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">0,04</text><text x=\"152\" y=\"156\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">x ?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"296\" y=\"52\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">Tổng: 0,8 kg</text><text class=\"en\" x=\"296\" y=\"71\" text-anchor=\"middle\" font-size=\"14\" fill=\"#15803d\">Total: 0.8 kg</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"296\" y=\"118\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Thịt: x kg?</text><text class=\"en\" x=\"296\" y=\"137\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Pork: x kg?</text></g></svg>",
   "alt": {
    "vi": "Bánh chưng vuông tổng 0,8 kg chia thành gạo nếp, đậu xanh, lá và thịt lợn x kg.",
    "en": "Square banh chung totaling 0.8 kg split into rice, beans, leaves, and x kg pork."
   }
  },
  "a-flowers": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><circle cx=\"52\" cy=\"70\" r=\"18\" fill=\"#f472b6\"/><circle cx=\"104\" cy=\"70\" r=\"18\" fill=\"#f472b6\"/><circle cx=\"156\" cy=\"70\" r=\"18\" fill=\"#f472b6\"/><circle cx=\"208\" cy=\"70\" r=\"18\" fill=\"#f472b6\"/><line x1=\"52\" y1=\"88\" x2=\"52\" y2=\"118\" stroke=\"#15803d\" stroke-width=\"4\"/><line x1=\"104\" y1=\"88\" x2=\"104\" y2=\"118\" stroke=\"#15803d\" stroke-width=\"4\"/><line x1=\"156\" y1=\"88\" x2=\"156\" y2=\"118\" stroke=\"#15803d\" stroke-width=\"4\"/><line x1=\"208\" y1=\"88\" x2=\"208\" y2=\"118\" stroke=\"#15803d\" stroke-width=\"4\"/><text x=\"130\" y=\"148\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">4 × 45</text><text x=\"254\" y=\"96\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ea580c\">+ 12</text><line x1=\"284\" y1=\"90\" x2=\"315\" y2=\"90\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><polygon points=\"322,90 315,93.2 315,86.9\" fill=\"#1e293b\"/><rect x=\"328\" y=\"64\" width=\"54\" height=\"52\" rx=\"10\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"355\" y=\"98\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#dc2626\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"180\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">Đơn vị: nghìn đồng</text><text class=\"en\" x=\"200\" y=\"199\" text-anchor=\"middle\" font-size=\"14\" fill=\"#475569\">Unit: thousand VND</text></g></svg>",
   "alt": {
    "vi": "Bốn bó hoa giá 45 nghìn mỗi bó và giấy gói cộng 12 nghìn chỉ sang tổng tiền chấm hỏi.",
    "en": "Four flower bouquets at 45k each plus 12k wrapping pointing to total question mark."
   }
  }
 },
 "cards": {
  "levels": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"20\" width=\"236\" height=\"52\" rx=\"8\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"138\" y=\"42\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">1. Luỹ thừa (aⁿ)</text><text class=\"en\" x=\"138\" y=\"61\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">1. Powers</text></g><rect x=\"44\" y=\"84\" width=\"236\" height=\"52\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"162\" y=\"106\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">2. Nhân · Chia</text><text class=\"en\" x=\"162\" y=\"125\" text-anchor=\"middle\" font-size=\"14\" fill=\"#2563eb\">2. Multiply · Divide</text></g><rect x=\"68\" y=\"148\" width=\"236\" height=\"52\" rx=\"8\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"186\" y=\"170\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">3. Cộng + Trừ</text><text class=\"en\" x=\"186\" y=\"189\" text-anchor=\"middle\" font-size=\"14\" fill=\"#ea580c\">3. Add + Subtract</text></g><text x=\"344\" y=\"72\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#059669\">( )</text><text x=\"344\" y=\"114\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#059669\">[ ]</text><text x=\"344\" y=\"156\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#059669\">{ }</text></svg>",
   "alt": {
    "vi": "Cầu thang ba bậc thứ tự phép tính: luỹ thừa, nhân chia, cộng trừ và cổng ngoặc.",
    "en": "Three-step order of operations stairs: powers, multiply/divide, add/subtract, and brackets."
   }
  },
  "power-times": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><rect x=\"16\" y=\"22\" width=\"176\" height=\"176\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"104\" y=\"78\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#2563eb\">2 · 3²</text><text x=\"104\" y=\"122\" text-anchor=\"middle\" font-size=\"20\" fill=\"#1e293b\">= 2 · 9</text><text x=\"104\" y=\"166\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#2563eb\">= 18</text><rect x=\"208\" y=\"22\" width=\"176\" height=\"176\" rx=\"12\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2\"/><rect x=\"242\" y=\"48\" width=\"108\" height=\"44\" rx=\"22\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"296\" y=\"78\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">(2 · 3)²</text><text x=\"296\" y=\"122\" text-anchor=\"middle\" font-size=\"20\" fill=\"#1e293b\">= 6²</text><text x=\"296\" y=\"166\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">= 36</text></svg>",
   "alt": {
    "vi": "Bảng chia đôi so sánh 2·3² = 18 bên trái và (2·3)² = 36 bên phải.",
    "en": "Split board comparing 2*3^2 = 18 on the left versus (2*3)^2 = 36 on the right."
   }
  },
  "transpose-sign": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0fdf4\"/><line x1=\"200\" y1=\"24\" x2=\"200\" y2=\"160\" stroke=\"#059669\" stroke-width=\"4\" stroke-dasharray=\"6,4\"/><text x=\"200\" y=\"102\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#059669\">=</text><text x=\"88\" y=\"66\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">+ b</text><text x=\"312\" y=\"66\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">− b</text><path d=\"M122,58 Q200,18 274,58\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><polygon points=\"280,62 268,62 274,50\" fill=\"#dc2626\"/><text x=\"88\" y=\"140\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">− b</text><text x=\"312\" y=\"140\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">+ b</text><path d=\"M122,134 Q200,170 274,134\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"280,130 274,142 268,130\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">Qua dấu = phải đổi dấu</text><text class=\"en\" x=\"200\" y=\"203\" text-anchor=\"middle\" font-size=\"14\" fill=\"#059669\">Flip sign across =</text></g></svg>",
   "alt": {
    "vi": "Dấu bằng ở giữa như chiếc cầu, chuyển +b thành −b và −b thành +b.",
    "en": "Equals sign as a bridge turning +b into -b and -b into +b when moved across."
   }
  },
  "check-value": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0f9ff\"/><rect x=\"20\" y=\"72\" width=\"88\" height=\"52\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"64\" y=\"105\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">x = 7</text><line x1=\"112\" y1=\"98\" x2=\"144\" y2=\"98\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"152,98 144,101.6 144,94.4\" fill=\"#2563eb\"/><rect x=\"156\" y=\"72\" width=\"90\" height=\"52\" rx=\"10\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"201\" y=\"105\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">x − 5</text><line x1=\"250\" y1=\"98\" x2=\"278\" y2=\"98\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><polygon points=\"286,98 278,101.6 278,94.4\" fill=\"#dc2626\"/><rect x=\"290\" y=\"72\" width=\"94\" height=\"52\" rx=\"10\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"337\" y=\"105\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#dc2626\">2 ≠ 12</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"166\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Thay vào vế trái</text><text class=\"en\" x=\"200\" y=\"185\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Plug into left side</text></g></svg>",
   "alt": {
    "vi": "Sơ đồ thay x = 7 vào vế trái x − 5 cho kết quả 2 khác 12.",
    "en": "Check diagram plugging x = 7 into x - 5 giving 2 which does not equal 12."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Nam có x nghìn đồng, tiêu 15 nghìn còn 25 nghìn. Nam viết x − 15 = 25 rồi giải x = 25 − 15 = 10. Nam sai ở đâu? Giải thích bằng thực tế và chuyển vế.",
   "en": "Nam has x thousand VND, spends 15 on notebooks, and has 25 left. Nam writes x - 15 = 25 then x = 25 - 15 = 10. Where is Nam wrong? Explain using the spending context and transposition."
  },
  "points": [
   {
    "vi": "Chuyển −15 từ vế trái sang vế phải phải đổi dấu thành +15, nên x = 25 + 15 = 40",
    "en": "Moving -15 across the equals sign changes it to +15, so x = 25 + 15 = 40"
   },
   {
    "vi": "Thực tế tiền ban đầu phải nhiều hơn tiền còn lại, không thể chỉ có 10 nghìn",
    "en": "In reality the starting money must exceed what is left, not be just 10"
   },
   {
    "vi": "Thử lại x = 10: 10 − 15 = −5 ≠ 25, nên Nam sai",
    "en": "Checking x = 10 gives 10 - 15 = -5, not 25, so Nam is wrong"
   }
  ],
  "model": {
   "vi": "Nam sai vì khi chuyển −15 sang vế phải lại quên đổi dấu thành +15. Đúng là x = 25 + 15 = 40 nghìn đồng; thực tế tiêu 15 nghìn còn 25 nghìn thì lúc đầu phải có 40 nghìn, không thể có 10 nghìn.",
   "en": "Nam forgot to flip -15 to +15 when transposing. It should be x = 25 + 15 = 40 thousand VND; spending 15 and keeping 25 means starting with 40, not 10."
  },
  "explain": {
   "vi": "Chuyển một số hạng sang vế kia luôn phải đổi dấu, và thử lại bằng thực tế giúp phát hiện ngay lỗi sai.",
   "en": "Transposing a term always flips its sign, and checking against reality catches mistakes fast."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"34\" y=\"88\" width=\"130\" height=\"44\" rx=\"6\" fill=\"#fb923c\"/><rect x=\"166\" y=\"88\" width=\"200\" height=\"44\" rx=\"6\" fill=\"#22c55e\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"99\" y=\"106\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">Tiêu 15</text><text class=\"en\" x=\"99\" y=\"125\" text-anchor=\"middle\" font-size=\"14\" fill=\"#ffffff\">Spent 15</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"266\" y=\"106\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">Còn 25</text><text class=\"en\" x=\"266\" y=\"125\" text-anchor=\"middle\" font-size=\"14\" fill=\"#ffffff\">Left 25</text></g><path d=\"M34,76 Q34,64 48,64 L188,64 Q200,64 200,52 Q200,64 212,64 L352,64 Q366,64 366,76\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"200\" y=\"42\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#2563eb\">x</text></svg>",
   "alt": {
    "vi": "Sơ đồ đoạn thẳng tổng x nghìn gồm hai phần đã tiêu 15 và còn lại 25.",
    "en": "Segment diagram of total x split into spent 15 and remaining 25."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
