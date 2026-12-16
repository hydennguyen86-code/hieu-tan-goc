/* [Qoder-dot11] m8-fractions-alg - Phân thức đại số. Tính chất cơ bản (Toán 8 KNTT, Chương VI Bài 21–22).
 * Original text and figures; the textbook is used only for scope, order and terminology.
 * Every figure is drawn from the pure model of the "frac-builder" widget (no hardcoded results):
 *   frac    : numerator blocks above a bar, denominator blocks below (state of factoring visible)
 *   chips   : factor blocks <rect class="fchip" data-tok="...">; struck chips carry class "gone"
 *   rows    : one-line formula labels via F() (white stroke), bilingual labels via KL.svg.t
 * Ranh giới Bài 21–22: chưa cộng, trừ phân thức (Bài 23 thuộc m8-fractions-alg-ops).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m8-fractions-alg/frac-builder'].model;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', AMBER = '#b45309', TEAL = '#0f766e', ORANGE = '#c2410c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function F(x, y, parts, size, color, anchor) {
    var inner = typeof parts === 'string' ? parts : parts.map(function (p) { return '<tspan fill="' + (p[1] || INK) + '">' + p[0] + '</tspan>'; }).join('');
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 22) + '" font-weight="800" fill="' + (color || INK) +
      '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + inner + '</text>';
  }
  function L(x, y, vi, en, size, fill) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: fill || INK }); }
  function tick(x, y, k) { k = k || 1; return '<path d="M' + x + ',' + y + ' l' + 10 * k + ',' + 12 * k + ' l' + 20 * k + ',-' + 26 * k + '" fill="none" stroke="' + GREEN + '" stroke-width="' + 5 * k + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 1; var d = 22 * k; return '<path d="M' + x + ',' + y + ' l' + d + ',' + d + ' M' + (x + d) + ',' + y + ' l-' + d + ',' + d + '" stroke="' + RED + '" stroke-width="' + 5 * k + '" stroke-linecap="round"/>'; }

  /* ---------- helpers: fraction picture from a model fraction ---------- */
  /** side tokens as blocks; returns { svg, w } */
  function blocks(fr, side, y, strikeTok) {
    var terms = fr[side], x = 0, s = '';
    terms.forEach(function (t, i) {
      if (i) { s += '<text x="' + (x + 9) + '" y="' + (y - 12) + '" font-size="20" font-weight="800" fill="' + INK + '">' + (t.s < 0 ? '−' : '+') + '</text>'; x += 30; }
      var toks = [];
      if (t.n !== 1 || !t.v.length) toks.push(String(t.n));
      t.v.forEach(function (k) { toks.push(k); });
      toks.forEach(function (tok) {
        var d = M.showTok(M.normToken(tok)), w = 24 + d.length * 11;
        var struck = strikeTok && M.normToken(tok) === M.normToken(strikeTok);
        s += '<g transform="translate(' + x + ',' + (y - 38) + ')"><rect class="fchip' + (struck ? ' gone' : '') + '" data-tok="' + M.normToken(tok) + '" width="' + w + '" height="38" rx="9" fill="' + (side === 'T' ? '#dbeafe' : '#fef3c7') + '" stroke="' + (side === 'T' ? BLUE : AMBER) + '" stroke-width="2.5"/>' +
          '<text x="' + (w / 2) + '" y="26" text-anchor="middle" font-size="19" font-weight="800" fill="' + INK + '">' + d + '</text>' +
          (struck ? '<path d="M5,33 L' + (w - 5) + ',5" stroke="' + RED + '" stroke-width="3.5"/>' : '') + '</g>';
        x += w + 10;
      });
    });
    return { svg: s, w: x - 10 };
  }
  /** plain fraction text A over B with a bar, centred at (cx, cy) */
  function fracAt(cx, cy, tTxt, bTxt, size, color) {
    var w = Math.max(tTxt.length, bTxt.length) * size * 0.62 + 16;
    return F(cx, cy - size * 0.55, tTxt, size, color) +
      '<rect x="' + (cx - w / 2) + '" y="' + (cy - 3) + '" width="' + w + '" height="5" rx="2.5" fill="' + (color || INK) + '"/>' +
      F(cx, cy + size * 1.25, bTxt, size, color);
  }

  /* ---------- model-checked facts used by the figures ---------- */
  var FR = function (T1, B1) { return { T: T1, B: B1 }; };
  var TT = function (s, n, v) { return { s: s, n: n, v: v }; };
  var frValue = M.cloneFrac(M.PRESETS.value.fr);                      // (2x + 1) / (x − 3)
  var vNeg1 = M.valueAt(frValue, -1), v3 = M.valueAt(frValue, 3);
  var dom1 = M.domain(frValue)[0].cond;                               // x ≠ 3
  var frD2 = FR([TT(1, 1, [])], [TT(1, 1, ['x2']), TT(-1, 1, [])]);   // 1 / (x² − 1)
  var dom2 = M.domain(frD2)[0].cond;                                  // x ≠ 1 và x ≠ −1
  var frD3 = FR([TT(1, 1, ['x'])], [TT(1, 1, ['x2']), TT(1, 1, ['x']), TT(1, 1, [])]); // x / (x² + x + 1)
  var dom3 = M.domain(frD3)[0];                                       // always
  var frEq1 = FR([TT(1, 1, ['(x+3)'])], [TT(1, 1, ['(x-2)'])]);
  var frEq2 = FR([TT(1, 1, ['x', '(x+3)'])], [TT(1, 1, ['x', '(x-2)'])]);
  var eq = M.equalFrac(frEq1, frEq2);                                 // AD = BC = x³ + x² − 6x
  var frRed0 = M.cloneFrac(M.PRESETS.reduce.fr);
  var frRed1 = M.cross(frRed0, '(x-1)').fr;                           // (x + 1) / (x² + x + 1)
  var eqRed = M.equalFrac(frRed0, frRed1);
  var facFrac = M.factorOut(M.cloneFrac(M.PRESETS.fac.fr), 'T').fr;   // 2(x + 1) / (x + 1)
  var trap = M.cloneFrac(M.PRESETS.trap.fr);
  var trapCross = M.cross(trap, 'x');                                 // refused: term-only
  var frB1 = FR([TT(1, 3, [])], [TT(1, 1, ['(x+1)'])]);               // 3 / (x + 1)
  var frB2 = FR([TT(1, 3, ['(x-1)'])], [TT(1, 1, ['(x+1)', '(x-1)'])]); // 3(x − 1) / ((x + 1)(x − 1))
  var eqB = M.equalFrac(frB1, frB2);
  var frQ1 = FR([TT(1, 5, [])], [TT(1, 2, ['x2'])]);
  var frQ2 = FR([TT(1, 7, [])], [TT(1, 6, ['x', 'y'])]);
  var frQ3 = FR([TT(1, 15, ['y'])], [TT(1, 6, ['x2', 'y'])]);
  var frQ4 = FR([TT(1, 7, ['x'])], [TT(1, 6, ['x2', 'y'])]);
  var eqQ1 = M.equalFrac(frQ1, frQ3), eqQ2 = M.equalFrac(frQ2, frQ4);
  var frW1 = FR([TT(1, 1, ['x2']), TT(-1, 1, [])], [TT(1, 1, ['x']), TT(-1, 1, [])]); // (x² − 1)/(x − 1)
  var frW2 = FR([TT(1, 1, ['x']), TT(1, 1, [])], [TT(1, 1, [])]);                     // (x + 1)/1
  var eqW = M.equalFrac(frW1, frW2);
  var w1 = M.valueAt(frW1, 1), w2 = M.valueAt(frW2, 1);
  var frC1 = FR([TT(1, 6, ['x2']), TT(1, 3, ['x'])], [TT(1, 9, ['x'])]);               // (6x² + 3x)/9x
  var cStep = M.cross(frC1, '3'), cStep2 = cStep.ok ? M.cross(cStep.fr, 'x') : null;
  var frSign1 = FR([TT(1, 1, ['(x+1)'])], [TT(1, 1, ['(1-x)'])]);
  var frSign2 = FR([TT(-1, 1, ['(x+1)'])], [TT(1, 1, ['(x-1)'])]);
  var eqSign = M.equalFrac(frSign1, frSign2);
  var fmtV = M.fmtFrac(frValue), fmtD2 = M.fmtFrac(frD2), fmtD3 = M.fmtFrac(frD3);
  var fmtW1 = M.fmtFrac(frW1), fmtW2 = M.fmtFrac(frW2), fmtR0 = M.fmtFrac(frRed0), fmtR1 = M.fmtFrac(frRed1);
  var fmtQ1 = M.fmtFrac(frQ1), fmtQ2 = M.fmtFrac(frQ2), fmtQ3 = M.fmtFrac(frQ3), fmtQ4 = M.fmtFrac(frQ4);
  var fmtB1 = M.fmtFrac(frB1), fmtB2 = M.fmtFrac(frB2);
  var fmtS1 = M.fmtFrac(frSign1), fmtS2 = M.fmtFrac(frSign2);
  /* hình vẽ dấu trừ đỏ đứng trước phân thức, nên tử vẽ ra là (x + 1); giá trị vẫn là frSign2 = −(x + 1)/(x − 1) */
  var fmtS2abs = M.fmtFrac(FR([TT(1, 1, ['(x+1)'])], [TT(1, 1, ['(x-1)'])]));

  /* ---------- figures ---------- */
  var picAnatomy = (function () {
    var s = fracAt(150, 82, fmtV.T, fmtV.B, 24) +
      arrow(96, 52, 118, 62, TEAL, 4) + L(56, 46, 'tử thức', 'numerator', 18, TEAL) +
      arrow(96, 112, 120, 100, AMBER, 4) + L(52, 128, 'mẫu thức', 'denominator', 18, AMBER) +
      F(330, 60, [[dom1, RED]], 20, RED) +
      F(200, 180, 'Đa thức cũng là phân thức (mẫu bằng 1)', 18, MUTED) +
      F(200, 206, '(y + 1)/0 không là phân thức: mẫu = 0', 18, MUTED);
    return card(s, 222);
  })();

  var picEqual = (function () {
    var s = fracAt(95, 66, M.fmtFrac(frEq1).T, M.fmtFrac(frEq1).B, 21) +
      F(200, 66, '=', 24, MUTED) +
      fracAt(305, 66, M.fmtFrac(frEq2).T, M.fmtFrac(frEq2).B, 21) +
      arrow(120, 92, 280, 40, BLUE, 3) + arrow(120, 40, 280, 92, GREEN, 3) +
      F(200, 140, 'AD = ' + eq.ADs, 18, BLUE) +
      F(200, 168, 'BC = ' + eq.BCs, 18, GREEN) +
      F(200, 200, 'AD = BC, hai phân thức này bằng nhau', 18, INK);
    return card(s, 218);
  })();

  var picDom = (function () {
    var s = fracAt(80, 46, fmtV.T, fmtV.B, 18) + F(236, 46, dom1, 18, RED) + L(356, 40, 'loại 3', 'drop 3', 18, MUTED) +
      fracAt(80, 120, fmtD2.T, fmtD2.B, 18) + F(236, 120, dom2, 18, RED) +
      fracAt(80, 194, fmtD3.T, fmtD3.B, 18) + F(250, 192, dom3.cond, 18, GREEN);
    s += tick(364, 178, 0.55);
    return card(s, 232);
  })();

  var picValue = (function () {
    var s = F(200, 30, 'Tính (' + fmtV.T + ') / (' + fmtV.B + ')', 18, INK) +
      F(200, 56, 'tại x = −1 và x = 3', 18, INK) +
      tick(24, 84, 0.6) + F(56, 94, 'B1. Soi ĐKXĐ, −1 ≠ 3 thì tính được', 18, INK, 'start') +
      F(56, 122, 'B2. Tử = ' + M.vnum(vNeg1.num) + ', mẫu = ' + M.vnum(vNeg1.den), 18, MUTED, 'start') +
      F(56, 150, [[M.vnum(vNeg1.num) + ' / ' + M.vnum(vNeg1.den) + ' = ' + vNeg1.str, GREEN]], 18, GREEN, 'start') +
      cross(24, 166, 0.6) + F(56, 180, 'ĐKXĐ là ' + dom1 + '.', 18, RED, 'start') +
      F(56, 206, 'Tại x = 3 mẫu = 0, dừng', 18, RED, 'start');
    return card(s, 222);
  })();

  var picChain1 = (function () {
    var bT = blocks(frRed0, 'T', 64), bB = blocks(frRed0, 'B', 146);
    var w = Math.max(bT.w, bB.w), x0 = (400 - w) / 2;
    var s = '<g transform="translate(' + x0 + ',0)">' + bT.svg + '</g>' +
      '<rect x="' + (x0 - 12) + '" y="78" width="' + (w + 24) + '" height="5" rx="2.5" fill="' + INK + '"/>' +
      '<g transform="translate(' + x0 + ',14)">' + bB.svg + '</g>' +
      F(200, 190, 'Cả hai bên đều đã là tích các nhân tử', 18, MUTED);
    return card(s, 204);
  })();
  var picChain2 = (function () {
    var bT = blocks(frRed0, 'T', 64, '(x-1)'), bB = blocks(frRed0, 'B', 146, '(x-1)');
    var w = Math.max(bT.w, bB.w), x0 = (400 - w) / 2;
    var s = '<g transform="translate(' + x0 + ',0)">' + bT.svg + '</g>' +
      '<rect x="' + (x0 - 12) + '" y="78" width="' + (w + 24) + '" height="5" rx="2.5" fill="' + INK + '"/>' +
      '<g transform="translate(' + x0 + ',14)">' + bB.svg + '</g>' +
      arrow(110, 166, 110, 188, MUTED, 3) +
      fracAt(110, 214, fmtR1.T, fmtR1.B, 18) +
      F(384, 222, 'đã cắt (x − 1)', 18, RED, 'end');
    return card(s, 252);
  })();
  var picChain3 = (function () {
    var s = fracAt(110, 60, fmtR1.T, fmtR1.B, 19) + F(210, 60, '×', 20, MUTED) + fracAt(300, 60, 'x − 1', 'x − 1', 19, TEAL) +
      F(200, 112, '=', 22, MUTED) + fracAt(200, 150, fmtR0.T, fmtR0.B, 18) +
      F(200, 204, 'Nhân ngược ra đúng phân thức ban đầu', 18, GREEN);
    return card(s, 218);
  })();

  var picBasic = (function () {
    var s = fracAt(90, 46, fmtB1.T, fmtB1.B, 18) +
      F(165, 46, '×', 20, MUTED) + fracAt(240, 46, 'x − 1', 'x − 1', 18, TEAL) +
      F(118, 122, '=', 22, MUTED) + fracAt(240, 116, fmtB2.T, fmtB2.B, 18) +
      F(200, 178, 'A/B = (A·M)/(B·M) và ngược lại (M ≠ 0)', 18, INK) +
      F(200, 206, 'Chia cả hai bên cho nhân tử N cũng vậy', 18, MUTED) +
      F(200, 238, eqB.ADs + ' = ' + eqB.BCs, 18, GREEN) +
      F(200, 262, '(thử lại bằng AD = BC)', 18, GREEN);
    return card(s, 276);
  })();

  var picNoCross = (function () {
    var bT = blocks(trap, 'T', 64, 'x'), bB = blocks(trap, 'B', 146, 'x');
    var w = Math.max(bT.w, bB.w), x0 = (400 - w) / 2;
    var s = '<g transform="translate(' + x0 + ',0)">' + bT.svg + '</g>' +
      '<rect x="' + (x0 - 12) + '" y="78" width="' + (w + 24) + '" height="5" rx="2.5" fill="' + INK + '"/>' +
      '<g transform="translate(' + x0 + ',14)">' + bB.svg + '</g>' +
      F(200, 190, 'x không chia hết hạng tử 2 của tử', 18, RED) +
      F(200, 216, 'Chỉ cắt nhân tử CHUNG của cả hai bên', 18, RED);
    return card(s, 230);
  })();

  var picCommon = (function () {
    var s = fracAt(95, 52, fmtQ1.T, fmtQ1.B, 18) + fracAt(215, 52, fmtQ2.T, fmtQ2.B, 18) +
      F(155, 52, ';', 20, MUTED) +
      arrow(100, 86, 148, 120, BLUE, 3) + arrow(212, 86, 166, 120, GREEN, 3) +
      F(104, 112, 'phụ 3y', 18, BLUE, 'end') + F(214, 112, 'phụ x', 18, GREEN, 'start') +
      F(200, 148, 'mẫu thức chung 6·x²·y', 18, INK) +
      fracAt(95, 196, fmtQ3.T, fmtQ3.B, 18) + fracAt(215, 196, fmtQ4.T, fmtQ4.B, 18) +
      F(155, 196, ';', 20, MUTED);
    return card(s, 234);
  })();

  var picSign = (function () {
    var s = fracAt(95, 56, fmtS1.T, fmtS1.B, 18) + F(190, 56, '=', 22, MUTED) +
      F(250, 62, '−', 26, RED) + fracAt(320, 56, fmtS2abs.T, fmtS2abs.B, 18) +
      F(200, 116, 'Đổi dấu mẫu 1 − x thành x − 1', 18, INK) +
      F(200, 140, 'thì đổi dấu cả tử', 18, INK) +
      F(200, 172, 'Đổi dấu đa thức là đổi dấu mọi hạng tử', 18, MUTED) +
      F(200, 206, eqSign.ADs + ' = ' + eqSign.BCs, 18, GREEN);
    return card(s, 222);
  })();

  var picRace = (function () {
    var x0 = 30, u = 6.8;
    var s = L(200, 26, 'Đường đua 50 km', 'A 50 km race track', 18, INK) +
      '<rect x="' + x0 + '" y="58" width="' + 9 * u + '" height="22" rx="4" fill="' + '#fdba74' + '" stroke="' + ORANGE + '" stroke-width="2"/>' +
      '<rect x="' + (x0 + 9 * u) + '" y="58" width="' + 36 * u + '" height="22" rx="4" fill="#5eead4" stroke="' + TEAL + '" stroke-width="2"/>' +
      '<rect x="' + (x0 + 45 * u) + '" y="58" width="' + 5 * u + '" height="22" rx="4" fill="#86efac" stroke="' + GREEN + '" stroke-width="2"/>' +
      F(x0 + 4.5 * u, 102, '9 km', 18, ORANGE) + F(x0 + 27 * u, 102, '36 km', 18, TEAL) + F(x0 + 47.5 * u, 102, '5 km', 18, GREEN) +
      F(200, 132, 'đường bằng chạy với vận tốc v km/h', 18, INK) +
      F(200, 158, 'leo dốc = v − 5, xuống dốc = v + 10', 18, INK) +
      F(200, 188, 'thời gian đoạn đường bằng = 36/v (giờ)', 18, BLUE);
    return card(s, 204);
  })();

  var picX1 = (function () {
    var s = fracAt(90, 52, fmtW1.T, fmtW1.B, 18) + F(175, 52, '=', 20, MUTED) + fracAt(255, 52, fmtW2.T, fmtW2.B, 18) +
      F(200, 110, 'Rút gọn đúng, vì ' + eqW.ADs + ' = ' + eqW.BCs, 18, GREEN) +
      F(200, 142, 'Tại x = 1 mẫu = 0,', 18, RED) +
      F(200, 166, 'phân thức gốc dừng lại', 18, RED) +
      F(200, 198, 'Còn x + 1 tại x = 1 thì bằng ' + w2.str, 18, MUTED) +
      F(200, 222, '(vẫn tính được)', 18, MUTED);
    return card(s, 236);
  })();

  var figMap = (function () {
    var s = '<rect x="140" y="104" width="120" height="44" rx="10" fill="#e0e7ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      F(200, 132, 'Phân thức', 18, BLUE) +
      '<rect x="10" y="10" width="186" height="72" rx="10" fill="#f8fafc" stroke="' + MUTED + '" stroke-width="2"/>' +
      F(103, 32, 'A/B, mẫu ≠ 0', 18, INK) + L(103, 56, 'tử, mẫu', 'top, bottom', 18, MUTED) +
      '<rect x="204" y="10" width="186" height="72" rx="10" fill="#f8fafc" stroke="' + MUTED + '" stroke-width="2"/>' +
      F(297, 32, 'AD = BC', 18, INK) + L(297, 56, 'bằng nhau', 'equal', 18, MUTED) +
      '<rect x="10" y="170" width="186" height="72" rx="10" fill="#f8fafc" stroke="' + MUTED + '" stroke-width="2"/>' +
      F(103, 192, 'x ≠ 3', 18, RED) + L(103, 216, 'ĐKXĐ, giá trị', 'domain, value', 18, MUTED) +
      '<rect x="204" y="170" width="186" height="72" rx="10" fill="#f8fafc" stroke="' + MUTED + '" stroke-width="2"/>' +
      F(297, 192, '×M, :N', 18, INK) + L(297, 216, 'rút gọn, quy đồng', 'reduce, common', 18, MUTED) +
      arrow(150, 84, 166, 102, MUTED, 2.5) + arrow(250, 84, 234, 102, MUTED, 2.5) +
      arrow(166, 150, 150, 168, MUTED, 2.5) + arrow(234, 150, 250, 168, MUTED, 2.5);
    return card(s, 254);
  })();

  /* Added 12/12/2026 (Tự soạn theo SGK Toán 8 KNTT, Chương VI, Bài 21–22, nguồn mở đợt 3 nhóm N; words and pictures our own) */
  /* practice what-if: the p-value fraction, old value x = 3 → 7 and new value x = 0 → ? */
  var picXZero = card(fracAt(200, 50, '4x + 2', 'x − 1', 22) +
    '<rect x="28" y="104" width="144" height="88" rx="14" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' + F(100, 156, 'x = 3 → 7', 22, BLUE) +
    arrow(182, 148, 218, 148, ORANGE, 4) +
    '<rect x="228" y="104" width="144" height="88" rx="14" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="7 5"/>' + F(300, 156, 'x = 0 → ?', 22, ORANGE), 220);
  /* apply: setup fee and price per shirt, the average-cost fraction, x = 20 shirts and "?" */
  var picShirt = card(L(120, 46, 'Khuôn: 600 nghìn', 'Setup: 600k', 19) + L(120, 98, 'Mỗi áo: 80 nghìn', 'Each shirt: 80k', 19) +
    '<rect x="30" y="134" width="180" height="76" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="3"/>' + fracAt(120, 166, '600 + 80x', 'x', 20, GREEN) +
    '<path d="M282,60 L296,52 Q310,62 324,52 L338,60 L356,80 L344,92 L336,86 L336,132 L284,132 L284,86 L276,92 L264,80 Z" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="3" stroke-linejoin="round"/>' +
    F(310, 120, '?', 34, ORANGE) + L(310, 166, 'x = 20 áo', 'x = 20 shirts', 20, BLUE), 220);

  KL.registerLesson({
    id: 'm8-fractions-alg',
    version: 6,
    minutes: 30,
    summary: q('Vì sao 36/v là một phân thức, còn trong (x + 4)/(x + 2) lại không được gạch bỏ x? Con tìm hiểu điều kiện xác định và cách rút gọn đúng.',
      'Why is 36/v an algebraic fraction, while in (x + 4)/(x + 2) you must not cross out x? Learn when it is defined and how to simplify correctly.'),

    terms: [
      { vi: 'phân thức đại số', en: 'algebraic fraction', note: q('biểu thức A/B với A, B là đa thức và B khác đa thức 0', 'an expression A/B where A and B are polynomials and B is not the zero polynomial') },
      { vi: 'tử thức', en: 'numerator', note: q('đa thức A ở trên gạch ngang của phân thức A/B', 'the polynomial A above the bar of A/B') },
      { vi: 'mẫu thức', en: 'denominator', note: q('đa thức B ở dưới gạch ngang, khác đa thức 0', 'the polynomial B below the bar, different from the zero polynomial') },
      { vi: 'hai phân thức bằng nhau', en: 'equal fractions', note: q('A/B = C/D khi AD = BC', 'A/B = C/D when AD = BC') },
      { vi: 'điều kiện xác định', en: 'domain condition', note: q('điều kiện của biến để mẫu khác 0, viết tắt ĐKXĐ', 'the condition on the variable so that the denominator is not 0') },
      { vi: 'giá trị của phân thức', en: 'value of a fraction', note: q('kết quả thay giá trị của biến vào phân thức khi thoả mãn điều kiện xác định', 'the result of substituting a value of the variable, when the domain condition holds') },
      { vi: 'tính chất cơ bản', en: 'basic property', note: q('nhân hoặc chia cả tử lẫn mẫu cho cùng một đa thức khác 0 thì được phân thức bằng nó', 'multiplying or dividing top and bottom by the same nonzero polynomial gives an equal fraction') },
      { vi: 'mẫu thức chung', en: 'common denominator', note: q('mẫu cùng có chứa mẫu của các phân thức đã cho, dùng khi quy đồng', 'a bottom that every given denominator divides, used for the common-denominator step') },
      { vi: 'nhân tử phụ', en: 'auxiliary factor', note: q('mẫu thức chung chia cho từng mẫu, đem nhân tiếp vào tử', 'the common denominator divided by one denominator; it multiplies that numerator too') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Nhận biết phân thức đại số và điều kiện xác định', en: 'Intro to algebraic fractions and domain rules' },
        url: 'https://www.youtube.com/watch?v=h_T9Pjuuh_Y' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tính chất cơ bản và quy tắc đổi dấu phân thức', en: 'Core properties and sign rules of fractions' },
        url: 'https://www.youtube.com/watch?v=xTGFjbLMQBc' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Các bước rút gọn phân thức đại số nhanh gọn', en: 'Step-by-step simplifying algebraic fractions' },
        url: 'https://www.youtube.com/watch?v=Sn-6A3gK4Lw' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Phân thức đại số nhập môn (tiếng Anh)', 'Rational expressions introduced (English)'), url: search('rational expressions introduction algebra') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Rút gọn phân thức đại số (tiếng Anh)', 'Simplifying rational expressions (English)'), url: search('simplifying rational expressions') }
    ],

    steps: {
      hook: {
        scenario: q('Một cuộc đua xe đạp gồm 3 chặng: 9 km leo dốc, 36 km đường bằng, 5 km xuống dốc. Vận tốc đường bằng là v km/h, hơn leo dốc 5 km/h và kém xuống dốc 10 km/h.',
          'A bike race has three stages: 9 km uphill, 36 km on flat road, 5 km downhill. The flat speed is v km/h, 5 km/h faster than uphill and 10 km/h slower than downhill.'),
        figure: { svg: picRace, alt: q('Đường đua ba chặng: dốc lên 9 km, đường bằng 36 km, dốc xuống 5 km.', 'A three-stage track: 9 km uphill, 36 km flat, 5 km downhill.') },
        prompt: q('Chặng đường bằng dài 36 km. Biểu thức nào là thời gian đi chặng đó (giờ)?', 'The flat stage is 36 km long. Which expression is the time for it (hours)?'),
        options: [
          { text: q('36/v', '36/v') },
          { text: q('v/36', 'v/36') },
          { text: q('36v', '36v') }
        ],
        answer: 0,
        reveal: q('Thời gian = quãng đường chia vận tốc, nên là 36/v. Với v = 30 thì 36/v = 36/30 = 6/5, tức 1,2 giờ. Hai đoạn kia cho 9/(v − 5) và 5/(v + 10). Những biểu thức như 36/v gọi là phân thức đại số. Hôm nay con học tử thức, mẫu thức, khi nào mẫu "cấm" một giá trị của biến, và tính chất cho phép đổi một phân thức thành phân thức đơn giản hơn mà không đổi giá trị.',
          'Time = distance divided by speed, so it is 36/v. With v = 30 that is 36/30 = 6/5, or 1.2 hours. The other stages give 9/(v − 5) and 5/(v + 10). Expressions like 36/v are algebraic fractions. Today you learn the numerator, the denominator, when the bottom bans a value of the variable, and the property that turns a fraction into a simpler equal one.')
      },

      explore: {
        intro: q('Máy dựng phân thức bày tử và mẫu thành các thẻ nhân tử. Con bấm "Đặt nhân tử chung" rồi bấm một thẻ để cắt. Thử cả mẫu (x + 2) trên x và chế độ Giá trị với x = 3.',
          'The builder lays top and bottom out as factor blocks. Press "Pull out the common factor", then tap a block to cross it. Try x + 2 over x, and Value mode with x = 3.')
        ,
        widget: 'm8-fractions-alg/frac-builder',
        tasks: [
          { id: 'factor', auto: true, text: q('Ở mẫu (2x + 2) trên (x + 1), tách nhân tử chung rồi cắt đến hết. Phân thức còn lại là gì?', 'On 2x + 2 over x + 1, pull out the common factor and cross until done. What fraction is left?') },
          { id: 'terms', auto: true, text: q('Chọn mẫu (x + 2) trên x và bấm thẻ x. Máy từ chối, vì sao?', 'Pick x + 2 over x and tap the x block. The machine refuses. Why?') },
          { id: 'value', auto: true, text: q('Ở chế độ Giá trị với (2x + 1) trên (x − 3), chỉnh x = 3 rồi bấm Tính giá trị. Máy nói gì?', 'In Value mode with 2x + 1 over x − 3, set x = 3 and press Compute. What does the machine say?') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Tử và mẫu đều là đa thức. Mọi đa thức, kể cả số 3 hay x, đều viết được thành phân thức có mẫu bằng 1. Mẫu là đa thức 0 thì biểu thức không phải phân thức.',
            'Top and bottom are both polynomials. Every polynomial, even 3 or x, is a fraction with bottom 1. If the bottom is the zero polynomial, it is not a fraction.') },
          { type: 'figure', svg: picAnatomy, alt: q('Phân thức (2x + 1)/(x − 3) với tử thức, mẫu thức chỉ tên, cạnh là x ≠ 3 và ghi chú (y + 1)/0 không là phân thức.',
            'The fraction (2x + 1)/(x − 3) with numerator and denominator labelled, beside x ≠ 3 and a note that (y + 1)/0 is not a fraction.'),
            caption: q('Một phân thức gồm tử thức, gạch ngang, mẫu thức.', 'A fraction has a numerator, a bar, a denominator.') },
          { type: 'check', question: { id: 'c-notfrac', type: 'mcq', skills: ['concept'],
            prompt: q('Biểu thức nào KHÔNG phải phân thức đại số?', 'Which expression is NOT an algebraic fraction?'),
            figure: { svg: picAnatomy, alt: q('Phân thức với tử và mẫu được gọi tên, cạnh là ghi chú mẫu khác 0.', 'A fraction with its parts named, beside a note on the bottom.'),
              caption: q('Nhìn mẫu để quyết định có phải phân thức không.', 'Look at the bottom to decide.') },
            options: [
              { text: q('(x + 1)/0', '(x + 1)/0'), correct: true, feedback: q('Mẫu là đa thức 0. Tử, mẫu phải là đa thức và mẫu khác đa thức 0 thì mới là phân thức.', 'The bottom is the zero polynomial. Both parts must be polynomials and the bottom must not be zero.') },
              { text: q('(2x + 1)/3', '(2x + 1)/3'), feedback: q('Đây là phân thức: 3 là đa thức khác 0. Mẫu không bắt buộc có biến.', 'It is a fraction: 3 is a nonzero polynomial. The bottom does not need a variable.') },
              { text: q('x', 'x'), feedback: q('x viết được thành x/1, nên vẫn là phân thức.', 'x can be written x/1, so it is a fraction too.') }
            ],
            explain: q('Chỉ cần kiểm tra mẫu: phải là đa thức khác đa thức 0.', 'Check the bottom only: it must be a polynomial different from 0.') } },
          { type: 'text', text: q('Hai phân thức bằng nhau khi tích chéo bằng nhau: A/B = C/D nếu AD = BC. Con kiểm bằng cách nhân đa thức như bài trước, không cần chia.',
            'Two fractions are equal when the cross products are equal: A/B = C/D if AD = BC. Check it by multiplying polynomials, no division needed.') },
          { type: 'figure', svg: picEqual, alt: q('Cặp phân thức bằng nhau với hai mũi tên chéo; bên dưới ghi AD và BC cùng bằng x³ + x² − 6x.',
            'Two equal fractions with cross arrows; below, AD and BC are both x³ + x² − 6x.'),
            caption: q('Tích chéo bằng nhau thì phân thức bằng nhau.', 'Equal cross products, equal fractions.') },
          { type: 'check', question: { id: 'c-equal', type: 'mcq', skills: ['compute', 'reason'],
            prompt: q('Cặp phân thức nào bằng nhau?', 'Which pair of fractions is equal?'),
            options: [
              { text: q('(x + 1)/(x + 2) và (x + 3)/(x + 4)', '(x + 1)/(x + 2) and (x + 3)/(x + 4)'), feedback: q('AD = x² + 5x + 4 còn BC = x² + 5x + 6. Hai tích lệch nhau 2 nên không bằng.', 'AD = x² + 5x + 4 but BC = x² + 5x + 6. They differ by 2, so no.') },
              { text: q('3x/(3y) và x/y', '3x/(3y) and x/y'), correct: true, feedback: q('AD = 3x·y = 3xy và BC = 3y·x = 3xy. Bằng nhau.', 'AD = 3x·y = 3xy and BC = 3y·x = 3xy. Equal.') },
              { text: q('(x + 2)/x và (2x + 2)/(2x)', '(x + 2)/x and (2x + 2)/(2x)'), feedback: q('AD = 2x² + 4x, BC = 2x² + 2x. Mẫu được nhân 2 nhưng tử chỉ được cộng thêm x, nên không bằng.', 'AD = 2x² + 4x, BC = 2x² + 2x. The bottom doubled but the top did not.') }
            ],
            explain: q('Nhân chéo rồi so sánh hai đa thức. Đó là định nghĩa, không phải mẹo.', 'Multiply crosswise and compare. That is the definition, not a trick.') } },
          { type: 'figure', svg: picDom, alt: q('Ba hàng: (2x+1)/(x−3) kèm x ≠ 3; 1/(x²−1) kèm x ≠ 1 và x ≠ −1; x/(x²+x+1) kèm mẫu luôn khác 0, có dấu tích.',
            'Three rows: (2x+1)/(x−3) with x ≠ 3; 1/(x²−1) with x ≠ 1 and x ≠ −1; x/(x²+x+1) whose bottom is never 0, with a tick.'),
            caption: q('Điều kiện xác định là điều kiện để mẫu khác 0.', 'The domain condition keeps the denominator away from 0.') },
          { type: 'chain', title: q('Rút gọn bằng máy dựng phân thức', 'Reducing with the fraction builder'), items: [
            { svg: picChain1, alt: q('Tử hai thẻ (x − 1) và (x + 1); mẫu hai thẻ (x − 1) và (x² + x + 1), chưa cắt gì.',
              'Top blocks (x − 1) and (x + 1); bottom blocks (x − 1) and (x² + x + 1), nothing crossed.'),
              text: q('Tử và mẫu đều là tích. Tìm nhân tử giống nhau ở cả hai bên.', 'Both sides are products. Find a block that appears on both sides.') },
            { svg: picChain2, alt: q('Thẻ (x − 1) ở tử và thẻ (x − 1) ở mẫu bị gạch chéo đỏ; kết quả (x + 1)/(x² + x + 1).',
              'The (x − 1) blocks on both sides get a red strike; the result is (x + 1)/(x² + x + 1).'),
              text: q('Cắt thẻ (x − 1) khỏi cả tử lẫn mẫu. Cắt toàn bộ thẻ, không cắt một hạng tử.', 'Cross the whole (x − 1) block from top and bottom, never a single term.') },
            { svg: picChain3, alt: q('(x + 1)/(x² + x + 1) nhân với (x − 1)/(x − 1) cho lại phân thức ban đầu.',
              '(x + 1)/(x² + x + 1) times (x − 1)/(x − 1) returns the original fraction.'),
              text: q('Nhân ngược phân thức đã cắt với (x − 1)/(x − 1) thì thấy lại đúng ban đầu.', 'Multiplying the result back by (x − 1)/(x − 1) rebuilds the original.') }
          ] },
          { type: 'figure', svg: picBasic, alt: q('3/(x+1) nhân cả tử cả mẫu với (x−1) thành 3(x−1)/((x+1)(x−1)); ghi A/B = A·M/B·M.',
            '3/(x+1) multiplied top and bottom by (x−1) becomes 3(x−1)/((x+1)(x−1)); note A/B = A·M/B·M.'),
            caption: q('Tính chất cơ bản: nhân hoặc chia cả hai bên cho cùng một đa thức.', 'Basic property: multiply or divide both sides by the same polynomial.') },
          { type: 'callout', kind: 'myth', text: q('Nhiều bạn thấy chữ x giống nhau là cắt, ví dụ (x + 4)/(x + 2) = 4/2 = 2. Thử x = 6 thì 10/8 đâu bằng 2. Chỉ cắt được nhân tử chung của cả tử.',
            'Many pupils cross matching letters, e.g. (x + 4)/(x + 2) = 4/2 = 2. Try x = 6: 10/8 is not 2. Cross only a common factor of the whole top.') },
          { type: 'callout', kind: 'warning', text: q('Mẫu 1 − x ngược chiều mẫu x − 1. Muốn đổi dấu một đa thức thì đổi dấu mọi hạng tử, nên (x + 1)/(1 − x) = −(x + 1)/(x − 1).',
            'The bottom 1 − x runs opposite to x − 1. Changing a polynomial’s sign flips every term, so (x + 1)/(1 − x) = −(x + 1)/(x − 1).') },
          { type: 'check', question: { id: 'c-value', type: 'mcq', skills: ['reason', 'compute'],
            prompt: q('Giá trị của (2x + 1)/(x − 3) tại x = 3 là gì?', 'What is the value of (2x + 1)/(x − 3) at x = 3?'),
            options: [
              { text: q('Không có giá trị', 'No value'), correct: true, feedback: q('Đúng. Tại x = 3 mẫu bằng 0, phân thức không có giá trị. Phải nhìn mẫu trước khi tính tử.', 'Right. At x = 3 the bottom is 0, so there is no value. Look at the bottom before the top.') },
              { text: q('Bằng 7, vì tử 2·3 + 1 = 7', 'It is 7, since the top is 2·3 + 1 = 7'), feedback: q('Con đã vội. Trước khi ghi 7 phải nhìn mẫu.', 'Too fast. Before writing 7, look at the bottom.'), gate: {
                prompt: q('Trước khi tính tử, mẫu x − 3 tại x = 3 bằng bao nhiêu?', 'Before the top, what is the bottom x − 3 at x = 3?'),
                options: [
                  { text: q('Bằng 0 nên phép tính dừng lại', 'It is 0, so the computation stops'), correct: true },
                  { text: q('Bằng 0 thì coi như 7/0 = 7', 'If it is 0, read 7/0 as 7') },
                  { text: q('Bằng 0, nên giá trị phân thức là 0', 'It is 0, so the fraction’s value is 0') }
                ] } },
              { text: q('Bằng 0', 'It is 0'), feedback: q('Tử tại x = 3 bằng 7, khác 0. Vấn đề nằm ở mẫu.', 'The top is 7 there, not 0. The trouble is the bottom.') }
            ],
            explain: q('Thứ tự đúng: kiểm tra điều kiện xác định, rồi mới thay số.', 'Correct order: check the domain condition, only then substitute.') } }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ "Phân thức" ở giữa, bốn góc: A/B mẫu khác 0; AD = BC; x ≠ 3 cho ĐKXĐ; ×M và :N cho rút gọn, quy đồng.',
            'A map with "Fraction" in the centre and four corners: A/B with nonzero bottom; AD = BC; x ≠ 3 for the domain; xM and :N for reducing and common denominators.'),
          caption: q('Bốn ý của bài gói trong một hình.', 'The four ideas of the lesson in one picture.') },
        keyPoints: [
          { svg: picAnatomy, alt: q('Tử 2x + 1, mẫu x − 3 với ghi chú mẫu khác 0.', 'Top 2x + 1, bottom x − 3, note that the bottom must differ from 0.'),
            text: q('A, B là đa thức, B khác 0 thì A/B là phân thức.', 'If A and B are polynomials and B is nonzero, A/B is a fraction.') },
          { svg: picEqual, alt: q('Tích chéo AD và BC cùng bằng x³ + x² − 6x.', 'Cross products AD and BC are both x³ + x² − 6x.'),
            text: q('Bằng nhau khi AD = BC, tức tích chéo bằng nhau.', 'They are equal when AD = BC, the cross products match.') },
          { svg: picValue, alt: q('Ba bước tính giá trị, kèm dòng đỏ x = 3 bị dừng.', 'Three value steps, with a red stop line at x = 3.'),
            text: q('Tính giá trị: kiểm tra mẫu khác 0 trước, rồi thay số.', 'To compute a value, check the bottom is nonzero, then substitute.') },
          { svg: picNoCross, alt: q('Thẻ x bị gạch chéo vì 2 không chia hết cho x.', 'The x block is crossed out because 2 has no factor x.'),
            text: q('Rút gọn: cắt nhân tử chung, không cắt hạng tử.', 'Reducing: cross common factors, never terms.') },
          { svg: picCommon, alt: q('Hai phân thức đổi về mẫu chung 6x²y với nhân tử phụ 3y và x.', 'Two fractions move to the common bottom 6x²y using factors 3y and x.'),
            text: q('Quy đồng: mẫu chung, nhân tử phụ, nhân cả tử lẫn mẫu.', 'Common denominator: find it, then multiply tops too.') }
        ],
        links: [
          { lesson: 'm8-poly-ops', note: q('Kiểm tra một rút gọn hay một cặp bằng nhau đều quay về nhân đa thức: (x − 1)(x² + x + 1) = x³ − 1. Bài trước cho con công cụ để bài này dùng ngay.',
            'Checking a reduction or an equal pair comes back to multiplying polynomials: (x − 1)(x² + x + 1) = x³ − 1. The last lesson gives the tool this one uses.') },
          { lesson: 'm8-factoring', note: q('Máy dựng phân thức chỉ cắt được khi hai bên đã là tích. Rút gọn (x² − 4)/(x + 2) đòi hỏi phân tích x² − 4 = (x − 2)(x + 2) như bài phân tích thành nhân tử.',
            'The builder can cross only once both sides are products. Reducing (x² − 4)/(x + 2) needs x² − 4 = (x − 2)(x + 2), the factoring lesson’s job.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-error', type: 'mcq', kind: 'find-error', skills: ['reason', 'concept'],
            prompt: q('Việt viết (x + 4)/(x + 2) = 4/2 = 2 vì "đã cắt x". Việt sai ở đâu?', 'Viet writes (x + 4)/(x + 2) = 4/2 = 2, "having crossed x". Where is the mistake?'),
            hint: q('Muốn cắt, hãy viết tử thành dạng một tích trước đã.', 'To cross anything, first rewrite the top as a product.'),
            options: [
              { text: q('x là hạng tử, không phải nhân tử chung của cả tử', 'x is a term, not a common factor of the whole top'), correct: true, feedback: q('Đúng. Muốn cắt, tử phải viết thành x(...). Ở đây 4 không chia hết cho x nên không có gì để cắt.', 'Right. To cross, the top must become x(...). Here 4 has no factor x, so nothing can be crossed.') },
              { text: q('Cắt đúng, nhưng phải viết kết quả 2/x', 'The crossing is fine; the answer is 2/x'), feedback: q('Nếu cắt đúng thì giá trị không đổi. Hãy thử một số.', 'A legal cross never changes values. Test a number.'), gate: {
                prompt: q('Thử x = 6: (x + 4)/(x + 2) = 10/8 = 5/4. Còn 2/x tại x = 6 bằng bao nhiêu?', 'Try x = 6: (x + 4)/(x + 2) = 10/8 = 5/4. What is 2/x at x = 6?'),
                options: [
                  { text: q('1/3, khác 5/4, nên 2/x sai', '1/3, not 5/4, so 2/x is wrong'), correct: true },
                  { text: q('5/4, nên 2/x đúng', '5/4, so 2/x is right') },
                  { text: q('3, khác 5/4, nên 2/x sai', '3, not 5/4, so 2/x is wrong') }
                ] } },
              { text: q('Việt quên điều kiện x ≠ −2 của mẫu', 'Viet forgot the condition x ≠ −2'), feedback: q('Điều kiện đó thiếu thật, nhưng nó chỉ quyết định tính được hay không; đẳng thức 2 vẫn sai dù x ≠ −2.', 'That condition is indeed missing, but it only decides whether values exist; the claim 2 is wrong for every allowed x.') }
            ],
            explain: q('Cắt là chia cả tử lẫn mẫu cho cùng một nhân tử. Tử x + 4 không có nhân tử x.', 'Crossing means dividing top and bottom by one common factor. x + 4 has no factor x.') },

          { id: 'p-dom', type: 'mcq', kind: 'explain', skills: ['concept'],
            prompt: q('Điều kiện xác định của phân thức 1/(x² − 1) là gì?', 'What is the domain condition of 1/(x² − 1)?'),
            hint: q('Tìm được x = 1 rồi thì thử thêm số đối của nó xem mẫu còn bằng 0 không.', 'After finding x = 1, also test its opposite to see whether the bottom still dies.'),
            options: [
              { text: q('x ≠ 1', 'x ≠ 1'), feedback: q('Mới loại được một giá trị. Hãy thử thêm một số khác.', 'Only one value is banned. Try one more number.'), gate: {
                prompt: q('Thay x = −1 vào mẫu: (−1)² − 1 bằng bao nhiêu?', 'Put x = −1 into the bottom: what is (−1)² − 1?'),
                options: [
                  { text: q('Bằng 0, nên phải loại cả −1', 'It is 0, so −1 must go too'), correct: true },
                  { text: q('Bằng 2, nên −1 vẫn dùng được', 'It is 2, so −1 stays allowed') },
                  { text: q('Bằng −2, nên −1 dùng được', 'It is −2, so −1 stays allowed') }
                ] } },
              { text: q('x ≠ −1', 'x ≠ −1'), feedback: q('Còn sót x = 1, vì 1² − 1 cũng bằng 0.', 'It misses x = 1, since 1² − 1 is 0 as well.') },
              { text: q('x ≠ 1 và x ≠ −1', 'x ≠ 1 and x ≠ −1'), correct: true, feedback: q('Đúng. x² − 1 = (x − 1)(x + 1), mỗi nhân tử cho một giá trị phải loại.', 'Right. x² − 1 = (x − 1)(x + 1); each factor bans one value.') }
            ],
            explain: q('Cho mẫu bằng 0, giải ra bao nhiêu nghiệm thì loại bấy nhiêu giá trị.', 'Set the bottom to 0 and ban every solution you get.'),
            variants: [
              { prompt: q('Điều kiện xác định của (x + 1)/(x(x − 2)) là gì?', 'What is the domain condition of (x + 1)/(x(x − 2))?'),
                options: [
                  { text: q('x ≠ 0 và x ≠ 2', 'x ≠ 0 and x ≠ 2'), correct: true, feedback: q('Mẫu là x(x − 2), hai nhân tử cho hai giá trị phải loại.', 'The bottom is x(x − 2); two factors, two banned values.') },
                  { text: q('x ≠ 2', 'x ≠ 2'), feedback: q('Còn x = 0 làm mẫu bằng 0 mà con quên.', 'x = 0 also zeroes the bottom; it was missed.') },
                  { text: q('x ≠ −1 và x ≠ 2', 'x ≠ −1 and x ≠ 2'), feedback: q('−1 làm tử bằng 0 chứ không làm mẫu bằng 0. Tử bằng 0 vẫn tính được.', '−1 zeroes the top, not the bottom. A zero top is fine.') }
                ],
                explain: q('Mẫu là tích x(x − 2). Chỉ nhân tử chứa biến ở mẫu mới sinh điều kiện.', 'The bottom is x(x − 2). Only bottom factors create conditions.') },
              { prompt: q('Phân thức (2x)/(x² + 4) có điều kiện xác định thế nào?', 'What is the domain condition of (2x)/(x² + 4)?'),
                options: [
                  { text: q('Xác định với mọi x', 'Defined for every x'), correct: true, feedback: q('x² ≥ 0 nên x² + 4 ≥ 4, mẫu không bao giờ bằng 0.', 'x² ≥ 0 gives x² + 4 ≥ 4, so the bottom is never 0.') },
                  { text: q('x ≠ 4', 'x ≠ 4'), feedback: q('Tại x = 4 mẫu là 20, khác 0. Số 4 đứng trong mẫu chứ không phải nghiệm.', 'At x = 4 the bottom is 20. The 4 sits inside x² + 4; it is not a root.') },
                  { text: q('x ≠ 2', 'x ≠ 2'), feedback: q('2² + 4 = 8, khác 0. Cần mẫu bằng 0 thì mới phải loại.', '2² + 4 = 8, not 0. A value is banned only when the bottom hits 0.') }
                ],
                explain: q('x² ≥ 0 nên x² + 4 ≥ 4, mẫu không bao giờ bằng 0. Phải giải thích được như vậy.', 'x² ≥ 0 gives x² + 4 ≥ 4, so the bottom is never 0. Say why, do not guess.') }
            ] },

          { id: 'p-value', type: 'numeric', kind: 'compute', skills: ['compute'],
            prompt: q('Tính giá trị của (4x + 2)/(x − 1) tại x = 3.', 'Compute the value of (4x + 2)/(x − 1) at x = 3.'),
            hint: q('Tính tử và mẫu riêng rẽ, xong mới đem chia cho nhau.', 'Compute top and bottom separately, only then divide one by the other.'),
            answer: 7, tolerance: 0,
            wrongFeedback: q('Mẫu tại x = 3 là 3 − 1 = 2, khác 0 nên tính được. Tử là 4·3 + 2 = 14, rồi 14 : 2.', 'At x = 3 the bottom is 3 − 1 = 2, nonzero, so the value exists. The top is 4·3 + 2 = 14, then 14 : 2.'),
            commonErrors: [
              { value: -7, feedback: q('Tử đúng 14, nhưng mẫu viết thành 1 − 3. Mẫu là x − 1, tại x = 3 bằng 2.', 'The top 14 is right, but the bottom became 1 − 3. It is x − 1, which is 2 at x = 3.') },
              { value: 14, feedback: q('Con mới tính tử, quên chia cho mẫu 2.', 'Only the top was computed; the bottom 2 still divides.') }
            ],
            explain: q('Tại x = 3: tử 14, mẫu 2, giá trị 14 : 2 = 7.', 'At x = 3: top 14, bottom 2, value 14 : 2 = 7.') },

          { id: 'p-equal', type: 'mcq', kind: 'explain', skills: ['reason', 'compute'],
            prompt: q('Cặp nào KHÔNG bằng nhau?', 'Which pair is NOT equal?'),
            options: [
              { text: q('(x − 2)/(x + 2) và (x² − 2x)/(x² + 2x)', '(x − 2)/(x + 2) and (x² − 2x)/(x² + 2x)'), feedback: q('AD = x³ − 4x = BC. Cặp này bằng nhau.', 'AD = x³ − 4x = BC. This pair is equal.') },
              { text: q('(x + 1)/(x − 1) và (x² + 1)/(x² − 1)', '(x + 1)/(x - 1) and (x^2 + 1)/(x^2 - 1)'), correct: true, feedback: q('AD = x³ + x² − x − 1 còn BC = x³ − x² + x − 1. Bình phương từng số hạng không tạo ra phân thức bằng nhau.', 'AD = x³ + x² − x − 1 while BC = x³ − x² + x − 1. Squaring each piece does not make an equal pair.') },
              { text: q('2x/(2) và x', '2x/2 and x'), feedback: q('AD = 2x·1 = 2x = BC. Bằng nhau.', 'AD = 2x·1 = 2x = BC. Equal.') }
            ],
            explain: q('Nhân chéo cả ba cặp. Chỉ cặp thứ hai cho hai tích khác nhau.', 'Cross-multiply all three pairs. Only the second gives two different products.'),
            variants: [
              { prompt: q('Vì sao cặp (x + 1)/(x − 1) và (x² + 1)/(x² − 1) không bằng nhau?', 'Why are (x + 1)/(x - 1) and (x^2 + 1)/(x^2 - 1) not equal?'),
                options: [
                  { text: q('Tích AD khác tích BC', 'The products AD and BC differ'), correct: true, feedback: q('Đúng: AD = x³ + x² − x − 1, BC = x³ − x² + x − 1.', 'Right: AD = x³ + x² − x − 1, BC = x³ − x² + x − 1.') },
                  { text: q('Vì hai mẫu đều chứa biến', 'Because both bottoms contain a variable'), feedback: q('Mẫu có biến vẫn có thể tạo cặp bằng nhau. Chỉ tích chéo mới quyết định.', 'Bottoms with variables still make equal pairs sometimes. Only cross products decide.') },
                  { text: q('Vì tử thứ hai là tổng hai bình phương', 'Because the second top is a sum of two squares'), feedback: q('Điều đó chỉ mô tả tử, không kết luận bằng hay không bằng.', 'That only describes the top; it proves nothing.') }
                ],
                explain: q('AD = (x + 1)(x² − 1) = x³ + x² − x − 1; BC = (x − 1)(x² + 1) = x³ − x² + x − 1. Định nghĩa chỉ nhìn hai tích này.', 'AD = x³ + x² − x − 1 but BC = x³ − x² + x − 1. The definition looks at these two products only.') }
            ] },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if', skills: ['reason'],
            prompt: q('Hương rút gọn (x² − 1)/(x − 1) = x + 1 rồi kết luận tại x = 1 phân thức có giá trị 2. Đúng hay sai?', 'Huong reduces (x² − 1)/(x − 1) = x + 1, then claims the value at x = 1 is 2. Right or wrong?'),
            hint: q('Với x = 1, hãy nhìn phân thức trước khi cắt, đừng nhìn kết quả sau khi cắt.', 'At x = 1 look at the fraction before the crossing, not at the reduced result.'),
            figure: { svg: picX1, alt: q('(x² − 1)/(x − 1) bằng x + 1, nhưng tại x = 1 mẫu bằng 0 nên phân thức gốc dừng.', 'Equality holds, but at x = 1 the original bottom is 0, so it stops.'),
              caption: q('Rút gọn không cứu được x = 1.', 'Reducing does not rescue x = 1.') },
            options: [
              { text: q('Sai, vì x = 1 vi phạm điều kiện xác định', 'Wrong, since x = 1 breaks the domain condition'), correct: true, feedback: q('Rút gọn đúng, nhưng phân thức ban đầu yêu cầu x ≠ 1. Tại đó nó không có giá trị.', 'The reduction is fine, but the original fraction demands x ≠ 1. There it has no value.') },
              { text: q('Đúng, vì phân thức bằng nhau thì cùng giá trị', 'Right, equal fractions share their values'), feedback: q('Hai phân thức bằng nhau chỉ hứa điều đó ở những x hợp lệ.', 'Equal fractions promise that only where both bottoms work.'), gate: {
                prompt: q('Hai phân thức bằng nhau thì cùng giá trị với những x nào?', 'For which x do equal fractions share their value?'),
                options: [
                  { text: q('Với mọi x làm cả hai mẫu khác 0', 'For every x where both bottoms are nonzero'), correct: true },
                  { text: q('Với mọi x, kể cả làm mẫu bằng 0', 'For all x, even zeroes of the bottom') },
                  { text: q('Với mọi x làm mẫu của phân thức đã rút gọn khác 0', 'For every x where the reduced fraction’s bottom is nonzero') }
                ] } },
              { text: q('Đúng, vì x + 1 tại x = 1 bằng 2', 'Right, since x + 1 equals 2 at x = 1'), feedback: q('x + 1 thì vậy, nhưng câu hỏi hỏi phân thức ban đầu, mà mẫu của nó bằng 0 tại x = 1.', 'x + 1 gives 2, but the question is about the original fraction, whose bottom is 0 there.') }
            ],
            explain: q('Rút gọn không mở rộng điều kiện xác định. Kiểm tra mẫu của phân thức gốc trước.', 'Reducing never widens the domain. Check the original bottom first.') },

          { id: 'p-connect', type: 'mcq', kind: 'connect', skills: ['apply'],
            prompt: q('Nhờ (x + 2)(x − 2) = x² − 4 đã học, tử của (x² − 4)/(x + 2) có nhân tử chung với mẫu là gì?', 'Using (x + 2)(x − 2) = x² − 4, which factor of the top of (x² − 4)/(x + 2) is shared with the bottom?'),
            figure: {
              svg: "<svg viewBox=\"0 0 400 371\" role=\"img\" aria-label=\"Sơ đồ nối phân tích nhân tử với rút gọn phân thức\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Phân tích nhân tử</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: Factoring</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">x² − 4 = (x + 2)(x − 2)</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">Tách tử thành tích</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">Write top as a product</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"139\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Rút gọn phân thức</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Reduce fraction</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"307\" font-size=\"22\">(x + 2)(x − 2)</text><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"339\" font-size=\"22\">x + 2</text></svg>",
              alt: q('Phân tích tử thành tích ở bài trước giúp lộ rõ nhân tử chung với mẫu để rút gọn.', 'Factoring the top reveals the common factor shared with the bottom.')
            },
            options: [
              { text: q('x + 2', 'x + 2'), correct: true, feedback: q('Đúng: tử = (x + 2)(x − 2) nên cắt được x + 2, còn lại x − 2.', 'Right: the top is (x + 2)(x − 2), so x + 2 crosses and x − 2 remains.') },
              { text: q('x − 2', 'x − 2'), feedback: q('Mẫu x + 2 không có nhân tử x − 2, nên không cắt được.', 'The bottom x + 2 has no factor x − 2, so nothing crosses.') },
              { text: q('4', '4'), feedback: q('4 là hệ số của hạng tử −4, không phải nhân tử của cả tử.', '4 sits inside the term −4; it is not a factor of the whole top.') }
            ],
            explain: q('Phân tích tử thành nhân tử bằng hằng đẳng thức bài trước, rồi nhìn nhân tử trùng với mẫu.', 'Factor the top with the identity from earlier, then spot the block matching the bottom.') },

          /* Added 12/12/2026 (Tự soạn theo SGK Toán 8 KNTT, Chương VI, Bài 21–22, nguồn mở đợt 3 nhóm N; words and pictures our own) */
          { id: 'm8-fa-whatif-x-zero', type: 'mcq', kind: 'what-if', skills: ['compute', 'reason'],
            prompt: q('Phân thức (4x + 2)/(x − 1) có giá trị bằng 7 tại x = 3. Nếu đổi sang x = 0, giá trị của phân thức là bao nhiêu?', 'The rational expression (4x + 2)/(x − 1) equals 7 at x = 3. If x changes to 0, what is its value?'),
            figure: { svg: picXZero, alt: q('Phân thức (4x + 2)/(x − 1) ở trên, bên dưới thẻ trái ghi x = 3 cho kết quả 7, mũi tên sang thẻ phải ghi x = 0 cho kết quả dấu hỏi.', 'Expression (4x + 2)/(x − 1) on top; left card shows x = 3 gives 7, arrow to right card showing x = 0 gives ?.') },
            options: [
              { text: q('−2', '−2'), correct: true, feedback: q('Đúng! Tại x = 0, tử bằng 4·0 + 2 = 2 và mẫu bằng 0 − 1 = −1, nên 2 : (−1) = −2.', 'Right! At x = 0, the numerator is 4·0 + 2 = 2 and the denominator is 0 − 1 = −1, so 2 / (−1) = −2.') },
              { text: q('2', '2'), feedback: q('Cẩn thận dấu ở mẫu: khi x = 0 thì x − 1 = −1 chứ không phải 1, nên 2 : (−1) = −2.', 'Watch the denominator sign: at x = 0, x − 1 = −1 rather than 1, so 2 / (−1) = −2.') },
              { text: q('Không có giá trị', 'Undefined'), feedback: q('Mẫu là x − 1, tại x = 0 bằng −1, khác 0. Chỉ x = 1 mới làm mẫu bằng 0.', 'The denominator is x − 1, which equals −1 at x = 0, not 0. Only x = 1 makes the denominator 0.') }
            ],
            explain: q('Kiểm tra mẫu tại x = 0: 0 − 1 = −1 ≠ 0 nên phân thức xác định. Tử là 2, mẫu là −1, kết quả là −2.', 'Check the denominator at x = 0: 0 − 1 = −1 ≠ 0, so it is defined. Numerator 2 divided by −1 gives −2.') }
        ]
      },

      apply: {
        intro: q('Ba việc thật với phân thức: đọc thời gian chặng đua từ 36/v, làm gọn phân thức của cô bán hàng, và chuẩn bị mẫu chung cho bài sau.',
          'Three real jobs: read a race time from 36/v, tidy a shopkeeper’s fraction, and prepare a common bottom for the next lesson.'),
        figure: { svg: picRace, alt: q('Sơ đồ đường đua với thời gian chặng bằng viết thành 36/v.', 'The race track with the flat time written as 36/v.') },
        questions: [
          { id: 'a-race', type: 'mcq', kind: 'real-world', skills: ['apply', 'concept'],
            prompt: q('Với v = 30, thời gian chặng đường bằng 36 km là bao nhiêu phút?', 'With v = 30, how many minutes is the 36 km flat stage?'),
            options: [
              { text: q('60 phút', '60 minutes'), feedback: q('36/30 = 6/5 giờ, lớn hơn 1 giờ.', '36/30 = 6/5 hours, which is more than 1.') },
              { text: q('72 phút', '72 minutes'), correct: true, feedback: q('36/30 = 6/5 giờ; nhân 60 được 72 phút. Rút gọn 36/30 bằng cách chia cả hai cho 6.', '36/30 = 6/5 hours; times 60 is 72 minutes. 36/30 reduces by 6.') },
              { text: q('120 phút', '120 minutes'), feedback: q('Đó là 2 giờ. 36/v với v = 30 chỉ là 1,2 giờ.', 'That is 2 hours. 36/v with v = 30 is only 1.2 hours.') }
            ],
            explain: q('Thời gian = 36/30 = 6/5 giờ = 72 phút.', 'Time = 36/30 = 6/5 hours = 72 minutes.') },
          { id: 'a-reduce', type: 'mcq', kind: 'explain', skills: ['compute', 'apply'],
            prompt: q('Rút gọn phân thức (6x² + 3x)/(9x) được?', 'Reduce the fraction (6x² + 3x)/(9x).'),
            options: [
              { text: q('(2x + 1)/3', '(2x + 1)/3'), correct: true, feedback: q('Tử = 3x(2x + 1), mẫu = 3x·3. Cắt 3, cắt x, còn (2x + 1)/3.', 'Top = 3x(2x + 1), bottom = 3x·3. Cross 3 and x, left with (2x + 1)/3.') },
              { text: q('(2x + 1)/(9x)', '(2x + 1)/(9x)'), feedback: q('Tử đã chia cho 3x nhưng mẫu chưa chia.', 'The top was divided by 3x but the bottom was not.'), gate: {
                prompt: q('Tử đã chia 3x thành 2x + 1. Mẫu 9x cũng chia cho 3x thì còn gì?', 'The top was divided by 3x into 2x + 1. Divide the bottom 9x by 3x too: what is left?'),
                options: [
                  { text: q('3', '3'), correct: true },
                  { text: q('9x', '9x') },
                  { text: q('3x', '3x') }
                ] } },
              { text: q('2x/3', '2x/3'), feedback: q('Quên hạng tử 3x: tử còn 2x + 1 sau khi cắt.', 'The term 3x was dropped: after crossing, the top is 2x + 1.') }
            ],
            explain: q('Đặt nhân tử chung 3x ở tử, rồi cắt 3 và x khỏi cả hai bên.', 'Pull out 3x from the top, then cross 3 and x from both sides.') },
          { id: 'a-quiz', type: 'mcq', kind: 'predict', skills: ['apply'],
            prompt: q('Muốn quy đồng 5/(2x²) và 7/(6xy), mẫu thức chung nhỏ nhất là gì?', 'To give 5/(2x²) and 7/(6xy) one bottom, what is the smallest common bottom?'),
            figure: { svg: picCommon, alt: q('Hai phân thức đổi về mẫu chung 6x²y.', 'Two fractions move to the bottom 6x²y.') },
            options: [
              { text: q('6x²y', '6x²y'), correct: true, feedback: q('BCNN(2, 6) = 6; lấy x² vì 2 ≥ 1; lấy y vì mẫu sau có y.', 'LCM(2, 6) = 6; keep x² since 2 ≥ 1; bring in y from the second bottom.') },
              { text: q('12x²y', '12x²y'), feedback: q('Vẫn dùng được nhưng lớn hơn 6x²y. Số ở mẫu chung lấy nhỏ nhất.', 'It works but is bigger than 6x²y; the common number should be the smallest.') },
              { text: q('6x³y²', '6x³y²'), feedback: q('Thừa mỗi bên một luỹ thừa. Mẫu chung lấy số mũ cao nhất, không cộng.', 'One power too many on each letter. Take the highest power, do not add.') }
            ],
            explain: q('Mẫu chung = 6x²y, nhân tử phụ theo thứ tự là 3y và x.', 'The common bottom is 6x²y, with auxiliary factors 3y and x.') },

          /* Added 12/12/2026 (Tự soạn theo SGK Toán 8 KNTT, Chương VI, Bài 21–22, nguồn mở đợt 3 nhóm N; words and pictures our own) */
          { id: 'm8-fa-apply-shirt-avg', type: 'mcq', kind: 'real-world', skills: ['apply', 'compute'],
            prompt: q('Xưởng in tính 600 nghìn đồng tiền khuôn và 80 nghìn đồng mỗi áo. Khi in x chiếc áo (x > 0), chi phí trung bình mỗi áo lúc x = 20 là bao nhiêu?', 'A print shop charges 600k VND for setup plus 80k VND per shirt. For x shirts (x > 0), what is the average cost per shirt when x = 20?'),
            figure: { svg: picShirt, alt: q('Bảng ghi công thức chi phí trung bình (600 + 80x)/x bên trái và áo đồng phục với x = 20 kèm dấu hỏi bên phải.', 'Left shows the average cost formula (600 + 80x)/x; right shows a shirt with x = 20 and a question mark.') },
            options: [
              { text: q('110 nghìn đồng', '110k VND'), correct: true, feedback: q('Đúng! Chi phí trung bình là (600 + 80x)/x. Thay x = 20 ta có (600 + 1600)/20 = 2200/20 = 110 nghìn đồng.', 'Right! Average cost is (600 + 80x)/x. At x = 20, (600 + 1600)/20 = 110k VND.') },
              { text: q('80 nghìn đồng', '80k VND'), feedback: q('80 nghìn đồng chỉ là giá in mỗi áo, chưa chia đều 600 nghìn đồng tiền khuôn (mỗi áo thêm 30 nghìn đồng).', '80k VND is only the per-shirt fee; you must also split the 600k setup fee (30k more per shirt).') },
              { text: q('2 200 nghìn đồng', '2,200k VND'), feedback: q('2 200 nghìn là tổng tiền của 20 áo. Chi phí trung bình phải chia tiếp cho 20.', '2,200k is the total cost of 20 shirts. Average cost must divide that total by 20.') }
            ],
            explain: q('Phân thức chi phí trung bình là (600 + 80x)/x = 600/x + 80. Tại x = 20, giá mỗi áo là 30 + 80 = 110 nghìn đồng.', 'Average cost is (600 + 80x)/x = 600/x + 80. At x = 20, each shirt costs 30 + 80 = 110k VND.') }
        ]
      },

      review: {
        cards: [
          { id: 'r-def', front: q('Phân thức đại số là gì, kèm điều kiện của mẫu?', 'What is an algebraic fraction, and what must the bottom obey?'),
            back: q('A/B với A, B là đa thức và B khác đa thức 0. A là tử thức, B là mẫu thức.', 'A/B where A and B are polynomials and B is not the zero polynomial. A is the numerator, B the denominator.'),
            figure: { svg: picAnatomy, alt: q('Tử 2x + 1, mẫu x − 3.', 'Top 2x + 1, bottom x − 3.') } },
          { id: 'r-equal', front: q('Dấu hiệu nào cho biết A/B = C/D?', 'What test shows A/B = C/D?'),
            back: q('AD = BC. Nhân chéo hai đa thức rồi so sánh kết quả.', 'AD = BC. Cross-multiply and compare the polynomials.'),
            figure: { svg: picEqual, alt: q('Hai mũi tên chéo trên cặp phân thức.', 'Two cross arrows over a pair of fractions.') } },
          { id: 'r-dom', front: q('Điều kiện xác định của 1/(x² − 1)? Vì sao có hai giá trị?', 'The domain of 1/(x² − 1)? Why two banned values?'),
            back: q('x ≠ 1 và x ≠ −1, vì x² − 1 = (x − 1)(x + 1): mỗi nhân tử gây một mẫu bằng 0.', 'x ≠ 1 and x ≠ −1, since x² − 1 = (x − 1)(x + 1); each factor zeroes the bottom.') },
          { id: 'r-value', front: q('Trước khi tính giá trị tại x = a phải làm gì?', 'What must happen before computing the value at x = a?'),
            back: q('Kiểm tra a có thoả mãn điều kiện xác định. Mẫu bằng 0 thì dừng, không có giá trị.', 'Check a against the domain condition. If the bottom is 0, stop: no value exists.'),
            figure: { svg: picValue, alt: q('Kiểm tra ĐKXĐ rồi mới thay số.', 'Check the domain, then substitute.') } },
          { id: 'r-cut', front: q('Vì sao không cắt x trong (x + 2)/x?', 'Why can’t the x in (x + 2)/x be crossed?'),
            back: q('Vì x không chia hết mọi hạng tử của tử: hạng tử 2 không có nhân tử x. Cắt vậy cho ra 1 ở tử, sai.', 'Because x does not divide every term of the top: the term 2 has no factor x. Crossing anyway is wrong.'),
            figure: { svg: picNoCross, alt: q('Thẻ x bị gạch, hạng tử 2 không chia được.', 'The x block is struck out; the term 2 has no factor x.') } },
          { id: 'r-basic', front: q('Tính chất cơ bản viết thế nào, dùng để làm gì?', 'State the basic property and its uses.'),
            back: q('A/B = (A·M)/(B·M) = (A : N)/(B : N) với N là nhân tử chung. Nhờ nó mà rút gọn và quy đồng được.', 'A/B = (A·M)/(B·M) = (A : N)/(B : N) for a common factor N. This is what reducing and common denominators rest on.'),
            figure: { svg: picBasic, alt: q('Nhân cả hai bên với x − 1.', 'Both sides multiplied by x − 1.') } },
          { id: 'r-common', front: q('Nhân tử phụ trong quy đồng là gì?', 'What is an auxiliary factor in the common-denominator step?'),
            back: q('Lấy mẫu thức chung chia cho mẫu đang xét. Ví dụ mẫu chung 6x²y, mẫu 2x² thì phụ 3y.', 'The common bottom divided by the fraction’s own bottom. E.g. common 6x²y, bottom 2x² gives 3y.'),
            figure: { svg: picCommon, alt: q('Mũi tên nhân tử phụ 3y và x.', 'Arrows for the auxiliary factors 3y and x.') } },
          { id: 'r-sign', front: q('Muốn đổi mẫu 1 − x thành x − 1 thì tử phải làm gì?', 'To turn the bottom 1 − x into x − 1, what must the top do?'),
            back: q('Đổi dấu mọi hạng tử của tử: (x + 1)/(1 − x) = −(x + 1)/(x − 1). Hai tích chéo đều bằng x² − 1.', 'Flip every term of the top: (x + 1)/(1 − x) = −(x + 1)/(x − 1). Both cross products equal x² − 1.'),
            figure: { svg: picSign, alt: q('(x + 1)/(1 − x) bằng −(x + 1)/(x − 1).', 'The fraction with bottom 1 − x equals the negative of the one with bottom x − 1.') } },
          { id: 'r-next', front: q('Bài sau sẽ cộng hai phân thức cùng mẫu. Hôm nay con đã sẵn sàng ý nào?', 'The next lesson adds fractions with one bottom. Which today’s idea is ready for it?'),
            back: q('Quy đồng đưa các phân thức về cùng mẫu bằng cách nhân tử với nhân tử phụ; cộng thì bài sau dạy.', 'The common-denominator step moves every fraction to one bottom using auxiliary factors; adding comes next.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
