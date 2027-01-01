/* [Qoder-dot11] m8-fractions-alg - Phân thức đại số. Tính chất cơ bản (Chương trình GDPT 2018 lớp 8).
 * Original text and figures; curriculum used only for scope, order and terminology.
 * Every figure is drawn from the pure model of the "frac-builder" widget (no hardcoded results):
 *   frac    : numerator blocks above a bar, denominator blocks below (state of factoring visible)
 *   chips   : factor blocks <rect class="fchip" data-tok="...">; struck chips carry class "gone"
 *   rows    : one-line formula labels via F() (white stroke), bilingual labels via biT()
 * Ranh giới: chưa cộng, trừ phân thức (thuộc m8-fractions-alg-ops).
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m8-fractions-alg/frac-builder'].model;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', AMBER = '#b45309', TEAL = '#0f766e', ORANGE = '#c2410c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function F(x, y, parts, size, color, anchor) {
    var inner = typeof parts === 'string' ? parts : parts.map(function (p) { return '<tspan fill="' + (p[1] || INK) + '">' + p[0] + '</tspan>'; }).join('');
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) +
      '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + inner + '</text>';
  }
  function biT(x, y, vi, en, fill, anchor, viSize, enSize) {
    var vs = viSize || 21, es = enSize || 18, dy = Math.ceil(vs * 1.15) + 1;
    var anc = anchor || 'middle', col = fill || INK;
    return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + vs + '" font-weight="800" fill="' + col + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + dy) + '" text-anchor="' + anc + '" font-size="' + es + '" font-weight="700" fill="' + col + '">' + en + '</text></g>';
  }
  function tick(x, y, k) { k = k || 1; return '<path d="M' + x + ',' + y + ' l' + 10 * k + ',' + 12 * k + ' l' + 20 * k + ',-' + 26 * k + '" fill="none" stroke="' + GREEN + '" stroke-width="' + 5 * k + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 1; var d = 22 * k; return '<path d="M' + x + ',' + y + ' l' + d + ',' + d + ' M' + (x + d) + ',' + y + ' l-' + d + ',' + d + '" stroke="' + RED + '" stroke-width="' + 5 * k + '" stroke-linecap="round"/>'; }

  /* ---------- helpers: fraction picture from a model fraction ---------- */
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
          (struck ? '<path data-strike="1" d="M5,33 L' + (w - 5) + ',5" stroke="' + RED + '" stroke-width="3.5"/>' : '') + '</g>';
        x += w + 10;
      });
    });
    return { svg: s, w: x - 10 };
  }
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
  var vNeg1 = M.valueAt(frValue, -1);
  var dom1 = M.domain(frValue)[0].cond;                               // x ≠ 3
  /* đổi hàng 2 của picDom sang 1/(x² − 4) để không lộ đáp án p-dom (1/(x² − 1)) */
  var frD2 = FR([TT(1, 1, [])], [TT(1, 1, ['x2']), TT(-1, 4, [])]);   // 1 / (x² − 4)
  var dom2 = M.domain(frD2)[0].cond;                                  // x ≠ 2 và x ≠ −2
  var frD3 = FR([TT(1, 1, ['x'])], [TT(1, 1, ['x2']), TT(1, 1, ['x']), TT(1, 1, [])]); // x / (x² + x + 1)
  var frEq1 = FR([TT(1, 1, ['(x+3)'])], [TT(1, 1, ['(x-2)'])]);
  var frEq2 = FR([TT(1, 1, ['x', '(x+3)'])], [TT(1, 1, ['x', '(x-2)'])]);
  var eq = M.equalFrac(frEq1, frEq2);                                 // AD = BC = x³ + x² − 6x
  var frRed0 = M.cloneFrac(M.PRESETS.reduce.fr);
  var frRed1 = M.cross(frRed0, '(x-1)').fr;                           // (x + 1) / (x² + x + 1)
  var trap = M.cloneFrac(M.PRESETS.trap.fr);
  var frB1 = FR([TT(1, 3, [])], [TT(1, 1, ['(x+1)'])]);               // 3 / (x + 1)
  var frB2 = FR([TT(1, 3, ['(x-1)'])], [TT(1, 1, ['(x+1)', '(x-1)'])]); // 3(x − 1) / ((x + 1)(x − 1))
  var eqB = M.equalFrac(frB1, frB2);
  /* đổi ví dụ quy đồng trong picCommon sang 3/(4x²) và 5/(12xy) → MTC 12x²y (không lộ 6x²y của a-quiz) */
  var frQ1 = FR([TT(1, 3, [])], [TT(1, 4, ['x2'])]);
  var frQ2 = FR([TT(1, 5, [])], [TT(1, 12, ['x', 'y'])]);
  var frQ3 = FR([TT(1, 9, ['y'])], [TT(1, 12, ['x2', 'y'])]);
  var frQ4 = FR([TT(1, 5, ['x'])], [TT(1, 12, ['x2', 'y'])]);
  var frW1 = FR([TT(1, 1, ['x2']), TT(-1, 1, [])], [TT(1, 1, ['x']), TT(-1, 1, [])]); // (x² − 1)/(x − 1)
  var frW2 = FR([TT(1, 1, ['x']), TT(1, 1, [])], [TT(1, 1, [])]);                     // (x + 1)/1
  var frSign1 = FR([TT(1, 1, ['(x+1)'])], [TT(1, 1, ['(1-x)'])]);
  var frSign2 = FR([TT(-1, 1, ['(x+1)'])], [TT(1, 1, ['(x-1)'])]);
  var eqSign = M.equalFrac(frSign1, frSign2);
  var fmtV = M.fmtFrac(frValue), fmtD2 = M.fmtFrac(frD2), fmtD3 = M.fmtFrac(frD3);
  var fmtW1 = M.fmtFrac(frW1), fmtW2 = M.fmtFrac(frW2), fmtR0 = M.fmtFrac(frRed0), fmtR1 = M.fmtFrac(frRed1);
  var fmtQ1 = M.fmtFrac(frQ1), fmtQ2 = M.fmtFrac(frQ2), fmtQ3 = M.fmtFrac(frQ3), fmtQ4 = M.fmtFrac(frQ4);
  var fmtB1 = M.fmtFrac(frB1), fmtB2 = M.fmtFrac(frB2);
  var fmtS1 = M.fmtFrac(frSign1);
  var fmtS2abs = M.fmtFrac(FR([TT(1, 1, ['(x+1)'])], [TT(1, 1, ['(x-1)'])]));

  /* ---------- figures ---------- */
/* note: thêm dòng "mẫu bằng 0"; hình của câu c-notfrac không có dòng này để không lộ cách trả lời */
  function anatomy(note) {
    var s = fracAt(210, 74, fmtV.T, fmtV.B, 22) +
      arrow(128, 44, 158, 56, TEAL, 3.5) + biT(68, 36, 'tử thức', 'numerator', TEAL) +
      arrow(128, 108, 158, 96, AMBER, 3.5) + biT(68, 114, 'mẫu thức', 'denominator', AMBER) +
      F(342, 74, [[dom1, RED]], 20, RED) +
      biT(200, 176, 'Đa thức có mẫu bằng 1', 'A polynomial has bottom 1', MUTED);
    if (note) s += biT(200, 232, '(y + 1)/0 không là phân thức', '(y + 1)/0 is not a fraction', RED);
    return card(s, note ? 272 : 216);
  }
  var picAnatomy = anatomy(true), picParts = anatomy(false);

  /* A → D màu xanh dương, B → C màu xanh lá, cùng màu với dòng AD và BC ở dưới */
  var picEqual = (function () {
    var s = fracAt(82, 64, M.fmtFrac(frEq1).T, M.fmtFrac(frEq1).B, 20) +
      fracAt(316, 64, M.fmtFrac(frEq2).T, M.fmtFrac(frEq2).B, 20) +
      F(16, 53, 'A', 18, BLUE) + F(16, 89, 'B', 18, GREEN) + F(389, 53, 'C', 18, GREEN) + F(389, 89, 'D', 18, BLUE) +
      arrow(130, 48, 252, 82, BLUE, 3) + arrow(130, 82, 252, 48, GREEN, 3) +
      '<circle cx="191" cy="65" r="13" fill="#fff"/>' + F(191, 72, '=', 22, MUTED) +
      F(200, 134, 'AD = ' + eq.ADs, 19, BLUE) +
      F(200, 162, 'BC = ' + eq.BCs, 19, GREEN) +
      biT(200, 198, 'AD = BC → hai phân thức bằng nhau', 'AD = BC → equal fractions', INK);
    return card(s, 238);
  })();

  var picDom = (function () {
    var s = fracAt(82, 46, fmtV.T, fmtV.B, 18) + F(218, 46, dom1, 19, RED) + biT(334, 40, 'loại 3', 'drop 3', MUTED) +
      fracAt(82, 126, fmtD2.T, fmtD2.B, 18) + biT(264, 120, dom2, 'x ≠ 2 and x ≠ −2', RED) +
      fracAt(82, 208, fmtD3.T, fmtD3.B, 18) + biT(246, 202, 'Mẫu luôn khác 0', 'Bottom never 0', GREEN) +
      tick(354, 196, 0.55);
    return card(s, 258);
  })();

  var picValue = (function () {
    var s = F(200, 28, '(' + fmtV.T + ') / (' + fmtV.B + ')', 20, INK) +
      F(200, 56, 'x = −1 , x = 3', 19, MUTED) +
      tick(16, 86, 0.55) + biT(50, 94, 'B1. Soi ĐKXĐ: −1 ≠ 3', '1. Check domain: −1 ≠ 3', INK, 'start') +
      F(50, 146, M.vnum(vNeg1.num) + ' / ' + M.vnum(vNeg1.den) + ' = ' + vNeg1.str, 20, GREEN, 'start') +
      cross(16, 174, 0.55) + F(50, 184, dom1, 19, RED, 'start') +
      biT(50, 214, 'x = 3: mẫu = 0, dừng', 'x = 3: bottom = 0, stop', RED, 'start');
    return card(s, 254);
  })();

  var picChain1 = (function () {
    var bT = blocks(frRed0, 'T', 60), bB = blocks(frRed0, 'B', 142);
    var w = Math.max(bT.w, bB.w), x0 = (400 - w) / 2;
    var s = '<g transform="translate(' + x0 + ',0)">' + bT.svg + '</g>' +
      '<rect x="' + (x0 - 12) + '" y="74" width="' + (w + 24) + '" height="5" rx="2.5" fill="' + INK + '"/>' +
      '<g transform="translate(' + x0 + ',14)">' + bB.svg + '</g>' +
      biT(200, 194, 'Tử và mẫu đều là tích', 'Both sides are products', MUTED);
    return card(s, 234);
  })();
  var picChain2 = (function () {
    var bT = blocks(frRed0, 'T', 60, '(x-1)'), bB = blocks(frRed0, 'B', 142, '(x-1)');
    var w = Math.max(bT.w, bB.w), x0 = (400 - w) / 2;
    var s = '<g transform="translate(' + x0 + ',0)">' + bT.svg + '</g>' +
      '<rect x="' + (x0 - 12) + '" y="74" width="' + (w + 24) + '" height="5" rx="2.5" fill="' + INK + '"/>' +
      '<g transform="translate(' + x0 + ',14)">' + bB.svg + '</g>' +
      arrow(105, 162, 105, 184, MUTED, 3) +
      fracAt(105, 212, fmtR1.T, fmtR1.B, 18) +
      biT(305, 210, 'đã cắt (x − 1)', 'crossed (x − 1)', RED);
    return card(s, 256);
  })();
  var picChain3 = (function () {
    var s = fracAt(110, 58, fmtR1.T, fmtR1.B, 19) + F(210, 58, '×', 20, MUTED) + fracAt(300, 58, 'x − 1', 'x − 1', 19, TEAL) +
      F(200, 108, '=', 22, MUTED) + fracAt(200, 146, fmtR0.T, fmtR0.B, 18) +
      biT(200, 206, 'Nhân ngược ra đúng ban đầu', 'Multiplying back matches start', GREEN);
    return card(s, 246);
  })();

  var picBasic = (function () {
    var s = fracAt(90, 46, fmtB1.T, fmtB1.B, 18) +
      F(165, 46, '×', 20, MUTED) + fracAt(240, 46, 'x − 1', 'x − 1', 18, TEAL) +
      F(118, 118, '=', 22, MUTED) + fracAt(240, 112, fmtB2.T, fmtB2.B, 18) +
      F(200, 168, 'A/B = (A·M)/(B·M), M ≠ 0', 19, INK) +
      biT(200, 202, 'Nhân hoặc chia nhân tử chung', 'Multiply or divide top and bottom', MUTED) +
      F(200, 256, eqB.ADs + ' = ' + eqB.BCs, 19, GREEN);
    return card(s, 276);
  })();

  var picNoCross = (function () {
    var bT = blocks(trap, 'T', 60, 'x'), bB = blocks(trap, 'B', 142, 'x');
    var w = Math.max(bT.w, bB.w), x0 = (400 - w) / 2;
    var s = '<g transform="translate(' + x0 + ',0)">' + bT.svg + '</g>' +
      '<rect x="' + (x0 - 12) + '" y="74" width="' + (w + 24) + '" height="5" rx="2.5" fill="' + INK + '"/>' +
      '<g transform="translate(' + x0 + ',14)">' + bB.svg + '</g>' +
      biT(200, 190, '2 không chia hết cho x', '2 has no factor x', RED) +
      biT(200, 244, 'Chỉ cắt nhân tử CHUNG', 'Cross only a COMMON factor', RED);
    return card(s, 284);
  })();

  function tight(s) { return s.replace('·y', 'y'); }   // 12x²·y viết gọn 12x²y như trong lời
  var picCommon = (function () {
    var s = fracAt(105, 48, fmtQ1.T, fmtQ1.B, 18) + fracAt(295, 48, fmtQ2.T, tight(fmtQ2.B), 18) +
      F(200, 48, ';', 20, MUTED) +
      arrow(105, 84, 152, 116, BLUE, 3) + arrow(295, 84, 248, 116, GREEN, 3) +
      F(108, 108, '× 3y', 19, BLUE, 'end') + F(292, 108, '× x', 19, GREEN, 'start') +
      biT(200, 146, 'MTC: 12x²y', 'LCD: 12x²y', INK) +
      fracAt(105, 224, fmtQ3.T, tight(fmtQ3.B), 18) + fracAt(295, 224, fmtQ4.T, tight(fmtQ4.B), 18) +
      F(200, 224, ';', 20, MUTED);
    return card(s, 266);
  })();

  var picCommonQuiz = (function () {
    var s = fracAt(105, 58, '5', '2x²', 21, BLUE) + F(200, 58, ';', 22, MUTED) +
      fracAt(295, 58, '7', '6xy', 21, GREEN) +
      arrow(105, 96, 165, 134, BLUE, 3) + arrow(295, 96, 235, 134, GREEN, 3) +
      '<rect x="120" y="142" width="160" height="58" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="7 5"/>' +
      biT(200, 168, 'MTC = ?', 'LCD = ?', ORANGE);
    return card(s, 214);
  })();

  var picSign = (function () {
    var s = fracAt(95, 52, fmtS1.T, fmtS1.B, 18) + F(190, 52, '=', 22, MUTED) +
      F(250, 58, '−', 26, RED) + fracAt(320, 52, fmtS2abs.T, fmtS2abs.B, 18) +
      biT(200, 118, 'Đổi dấu mẫu, đổi dấu cả phân thức', 'Flip the bottom, flip the fraction', INK) +
      F(200, 174, eqSign.ADs + ' = ' + eqSign.BCs, 19, GREEN);
    return card(s, 196);
  })();

  /* real-object road elevation profile + bicycle silhouette for the 50 km bike race */
  var picRace = (function () {
    var s = biT(200, 28, 'Đường đua xe đạp 50 km', 'A 50 km bike race', INK) +
      /* road profile: uphill 9 km, flat 36 km, downhill 5 km */
      '<path d="M22,138 L92,98 L314,98 L378,136" fill="none" stroke="#94a3b8" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M22,138 L92,98" fill="none" stroke="' + ORANGE + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M92,98 L314,98" fill="none" stroke="' + TEAL + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M314,98 L378,136" fill="none" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round"/>' +
      /* simple bicycle on flat road */
      '<circle cx="186" cy="86" r="9" fill="none" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      '<circle cx="216" cy="86" r="9" fill="none" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      '<path d="M186,86 L199,74 L216,86 M199,74 L196,68 M211,74 L218,74" fill="none" stroke="' + BLUE + '" stroke-width="2.5" stroke-linecap="round"/>' +
      F(56, 160, '9 km', 18, ORANGE) + F(203, 126, '36 km', 19, TEAL) + F(348, 160, '5 km', 18, GREEN) +
      F(56, 188, 'v − 5', 18, INK) + F(203, 156, 'v km/h', 19, INK) + F(348, 188, 'v + 10', 18, INK) +
      biT(203, 196, 'không theo tỉ lệ', 'not to scale', MUTED);
    return card(s, 236);
  })();

/* chỉ đặt hai biểu thức cạnh nhau: không ghi x = 1, không ghi giá trị nào */
  var picX1 = card(fracAt(115, 56, fmtW1.T, fmtW1.B, 22) + F(208, 63, '?', 26, ORANGE) + F(290, 63, fmtW2.T, 22) +
    biT(200, 132, 'Khi nào hai giá trị khác nhau?', 'When do the values differ?', ORANGE), 174);

  var figMap = (function () {
    var s = '<rect x="128" y="112" width="144" height="60" rx="10" fill="#e0e7ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      biT(200, 137, 'Phân thức', 'Fraction', BLUE) +
      '<rect x="8" y="8" width="186" height="86" rx="10" fill="#f8fafc" stroke="' + MUTED + '" stroke-width="2"/>' +
      F(101, 30, 'A/B (B ≠ 0)', 18, INK) + biT(101, 56, 'tử, mẫu', 'top, bottom', MUTED) +
      '<rect x="206" y="8" width="186" height="86" rx="10" fill="#f8fafc" stroke="' + MUTED + '" stroke-width="2"/>' +
      F(299, 30, 'AD = BC', 18, INK) + biT(299, 56, 'bằng nhau', 'equal', MUTED) +
      '<rect x="8" y="190" width="186" height="86" rx="10" fill="#f8fafc" stroke="' + MUTED + '" stroke-width="2"/>' +
      F(101, 212, 'B(x) ≠ 0', 18, RED) + biT(101, 238, 'ĐKXĐ, giá trị', 'domain, value', MUTED) +
      '<rect x="206" y="190" width="186" height="86" rx="10" fill="#f8fafc" stroke="' + MUTED + '" stroke-width="2"/>' +
      F(299, 212, '×M , :N', 18, INK) + biT(299, 238, 'rút gọn, QĐ', 'reduce, LCD', MUTED) +
      arrow(144, 96, 158, 110, MUTED, 2.5) + arrow(256, 96, 242, 110, MUTED, 2.5) +
      arrow(158, 174, 144, 188, MUTED, 2.5) + arrow(242, 174, 256, 188, MUTED, 2.5);
    return card(s, 286);
  })();

  /* practice connect: tử tách thành hai ô "?", mẫu thành số 3 và một ô "?" */
  var picConnect = (function () {
    var tile = function (x, y, t, fill, col) {
      return '<rect x="' + x + '" y="' + y + '" width="68" height="44" rx="10" fill="' + fill + '" stroke="' + col + '" stroke-width="2.5"' + (t === '?' ? ' stroke-dasharray="7 5"' : '') + '/>' + F(x + 34, y + 30, t, 22, col);
    };
    var s = fracAt(88, 86, 'x² − 36', '3x + 18', 20) + F(168, 93, '=', 22, MUTED) +
      tile(204, 28, '?', '#dbeafe', BLUE) + tile(288, 28, '?', '#dbeafe', BLUE) +
      '<rect x="192" y="83" width="176" height="5" rx="2.5" fill="' + INK + '"/>' +
      tile(204, 99, '3', '#fef3c7', AMBER) + tile(288, 99, '?', '#fef3c7', AMBER) +
      biT(200, 182, 'Nhân tử nào có ở cả tử lẫn mẫu?', 'Which factor is in both?', GREEN);
    return card(s, 224);
  })();

  /* practice what-if (reverse): (4x + 2)/(x − 1), x = 3 → 7 and x = ? → 3 */
  var picXZero = card(fracAt(200, 48, '4x + 2', 'x − 1', 22) +
    '<rect x="24" y="104" width="148" height="84" rx="14" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' + F(98, 154, 'x = 3 → 7', 22, BLUE) +
    arrow(182, 146, 218, 146, ORANGE, 4) +
    '<rect x="228" y="104" width="148" height="84" rx="14" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="7 5"/>' + F(302, 154, 'x = ? → 3', 22, ORANGE), 206);

  /* apply: T-shirt drawing + setup fee, per-shirt fee, average cost formula, target 100k → x = ? */
  var picShirt = card(
    biT(116, 36, 'Khuôn: 600 nghìn', 'Setup: 600k', INK) +
    biT(116, 94, 'Mỗi áo: 80 nghìn', 'Per shirt: 80k', INK) +
    '<rect x="24" y="138" width="184" height="76" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="3"/>' + fracAt(116, 172, '600 + 80x', 'x', 20, GREEN) +
    '<path d="M278,44 L296,34 Q312,46 328,34 L346,44 L366,68 L352,82 L342,74 L342,130 L282,130 L282,74 L272,82 L258,68 Z" fill="#bfdbfe" stroke="' + BLUE + '" stroke-width="3" stroke-linejoin="round"/>' +
    F(312, 102, '100k', 22, BLUE) +
    biT(312, 166, 'Cần x = ? áo', 'x = ? shirts', ORANGE), 226);

  KL.registerLesson({
    id: 'm8-fractions-alg',
    version: 7,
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
        figure: { svg: picRace, alt: q('Đường đua xe đạp ba chặng: dốc lên 9 km, đường bằng 36 km, dốc xuống 5 km; dưới mỗi chặng ghi vận tốc v − 5, v, v + 10.', 'A three-stage bike track: 9 km uphill, 36 km flat, 5 km downhill; under each stage its speed v − 5, v, v + 10.') },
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
          'The builder lays top and bottom out as factor blocks. Press "Pull out common factor", then tap a block to cross it. Try (x + 2) over x, and Value mode with x = 3.'),
        widget: 'm8-fractions-alg/frac-builder',
        tasks: [
          { id: 'factor', auto: true, text: q('Ở mẫu (2x + 2) trên (x + 1), đặt nhân tử chung rồi cắt đến hết. Còn lại gì?', 'On (2x + 2) over (x + 1), pull out the common factor and cross until done. What is left?') },
          { id: 'terms', auto: true, text: q('Chọn mẫu (x + 2) trên x và bấm thẻ x. Máy từ chối, vì sao?', 'Pick (x + 2) over x and tap the x block. The machine refuses. Why?') },
          { id: 'value', auto: true, text: q('Ở chế độ Giá trị với (2x + 1) trên (x − 3), chỉnh x = 3 rồi bấm Tính giá trị. Máy nói gì?', 'In Value mode with (2x + 1) over (x − 3), set x = 3 and press Compute value. What does the machine say?') }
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
            figure: { svg: picParts, alt: q('Phân thức với tử và mẫu được gọi tên, cạnh là ghi chú mẫu khác 0.', 'A fraction with its parts named, beside a note on the bottom.'),
              caption: q('Nhìn mẫu để quyết định có phải phân thức không.', 'Look at the bottom to decide.') },
            options: [
            { text: q('(x + 1)/(2x − 2x)', '(x + 1)/(2x − 2x)'), correct: true,
              feedback: q('Đúng. Mẫu 2x − 2x là đa thức 0, nên biểu thức này không phải phân thức.', 'Right. The bottom 2x − 2x is the zero polynomial, so this is not a fraction.') },
            { text: q('(2x + 1)/3', '(2x + 1)/3'),
              feedback: q('Đây là phân thức: 3 là đa thức khác 0. Mẫu không bắt buộc có biến.', 'It is a fraction: 3 is a nonzero polynomial. The bottom does not need a variable.') },
            { text: q('0/(x + 5)', '0/(x + 5)'),
              feedback: q('Tử bằng 0 vẫn được. Mẫu x + 5 là đa thức khác 0, nên đây là phân thức.', 'A zero top is allowed. The bottom x + 5 is a nonzero polynomial, so this is a fraction.') }
          ],
            explain: q('Thu gọn mẫu trước rồi mới xét: mẫu phải là đa thức khác đa thức 0.', 'Simplify the bottom first, then check: it must not be the zero polynomial.')} },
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
          { type: 'figure', svg: picDom, alt: q('Ba hàng: (2x+1)/(x−3) kèm x ≠ 3; 1/(x²−4) kèm x ≠ 2 và x ≠ −2; x/(x²+x+1) kèm mẫu luôn khác 0, có dấu tích.',
            'Three rows: (2x+1)/(x−3) with x ≠ 3; 1/(x²−4) with x ≠ 2 and x ≠ −2; x/(x²+x+1) whose bottom is never 0, with a tick.'),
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
            caption: q('Tính chất cơ bản: nhân hoặc chia cả tử lẫn mẫu cho cùng một đa thức khác 0.', 'Basic property: multiply or divide top and bottom by the same nonzero polynomial.') },
          { type: 'callout', kind: 'myth', text: q('Nhiều bạn thấy chữ x giống nhau là cắt, ví dụ (x + 4)/(x + 2) = 4/2 = 2. Thử x = 6 thì 10/8 đâu bằng 2. Chỉ cắt được nhân tử chung của cả tử lẫn mẫu.',
            'Many pupils cross matching letters, e.g. (x + 4)/(x + 2) = 4/2 = 2. Try x = 6: 10/8 is not 2. Cross only a factor of the whole top and the whole bottom.') },
          { type: 'callout', kind: 'warning', text: q('Mẫu 1 − x ngược chiều mẫu x − 1. Muốn đổi dấu một đa thức thì đổi dấu mọi hạng tử, nên (x + 1)/(1 − x) = −(x + 1)/(x − 1).',
            'The bottom 1 − x runs opposite to x − 1. Changing a polynomial’s sign flips every term, so (x + 1)/(1 − x) = −(x + 1)/(x − 1).') },
          { type: 'check', question: { id: 'c-value', type: 'mcq', skills: ['reason', 'compute'],
            prompt: q('Giá trị nào của x làm phân thức (x² − 9)/(x − 3) bằng 0?', 'Which value of x makes the fraction (x² − 9)/(x − 3) equal to 0?'),
            options: [
              { text: q('Chỉ x = −3', 'Only x = −3'), correct: true, feedback: q('Đúng. Tử x² − 9 = 0 khi x = 3 hoặc x = −3, nhưng ĐKXĐ là x ≠ 3 nên chỉ nhận x = −3.', 'Right. The top x² − 9 = 0 at x = 3 or x = −3, but the domain is x ≠ 3, so only x = −3 works.') },
              { text: q('Cả x = 3 và x = −3', 'Both x = 3 and x = −3'), feedback: q('Con đã vội nhận x = 3. Trước khi kết luận, phải kiểm tra mẫu tại x = 3.', 'Too fast accepting x = 3. Check the bottom at x = 3 first.'), gate: {
                prompt: q('Tại x = 3, mẫu x − 3 bằng bao nhiêu?', 'At x = 3, what is the bottom x − 3?'),
                options: [
                  { text: q('Bằng 0 nên phải loại x = 3', 'It is 0, so x = 3 must be dropped'), correct: true },
                  { text: q('Bằng 0 nhưng vẫn nhận vì tử bằng 0', 'It is 0, yet keep it since the top is 0') },
                  { text: q('Bằng 6 nên vẫn nhận x = 3', 'It is 6, so x = 3 stays valid') }
                ] } },
              { text: q('Chỉ x = 3', 'Only x = 3'), feedback: q('Tại x = 3 mẫu x − 3 bằng 0 nên phân thức không xác định; con thử kiểm tra nghiệm còn lại của tử.', 'At x = 3, the denominator x − 3 is 0, so the fraction is undefined; check the other root of the numerator.') }
            ],
            explain: q('Phân thức bằng 0 khi tử bằng 0 VÀ mẫu khác 0. Kiểm tra ĐKXĐ trước để loại nghiệm làm mẫu bằng 0.', 'A fraction equals 0 when the top is 0 AND the bottom is nonzero. Check the domain first to drop invalid roots.') } }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ "Phân thức" ở giữa, bốn góc: A/B mẫu khác 0; AD = BC; B(x) ≠ 0 cho ĐKXĐ; ×M và :N cho rút gọn, quy đồng.',
            'A map with "Fraction" in the centre and four corners: A/B with nonzero bottom; AD = BC; B(x) ≠ 0 for the domain; xM and :N for reducing and common denominators.'),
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
          { svg: picCommon, alt: q('Hai phân thức 3/(4x²) và 5/(12xy) đổi về mẫu chung 12x²y với nhân tử phụ 3y và x.', 'Two fractions 3/(4x²) and 5/(12xy) move to the common bottom 12x²y using factors 3y and x.'),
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
            prompt: q('Việt viết (x² + 5x)/(x² − 25) = x(x + 5)/((x − 5)(x + 5)) = x/(x − 5) = −1/5. Việt sai ở bước nào?', 'Viet writes (x² + 5x)/(x² − 25) = x(x + 5)/((x − 5)(x + 5)) = x/(x − 5) = −1/5. Which step is wrong?'),
            hint: q('Thay x = 10 vào từng biểu thức rồi xem giá trị bắt đầu lệch ở đâu.', 'Put x = 10 into each expression and see where the value first changes.'),
            options: [
            { text: q('Bước cắt x để ra −1/5', 'Crossing x to get −1/5'), correct: true,
              feedback: q('Đúng. Trong mẫu x − 5, x chỉ là một hạng tử. Kết quả phải dừng ở x/(x − 5).', 'Right. In the bottom x − 5, x is only a term. The result must stop at x/(x − 5).') },
            { text: q('Bước cắt x + 5', 'Crossing x + 5'),
              feedback: q('x + 5 nhân với cả phần còn lại của tử và của mẫu, nên bước này đúng.', 'x + 5 multiplies the rest of the top and the rest of the bottom, so this step is right.'),
              gate: { prompt: q('x + 5 có vai trò gì trong x(x + 5) và (x − 5)(x + 5)?', 'What is x + 5 in x(x + 5) and (x − 5)(x + 5)?'), options: [
                { text: q('Nhân tử của cả tử lẫn mẫu', 'A factor of both top and bottom'), correct: true },
                { text: q('Hạng tử của cả tử lẫn mẫu', 'A term of both top and bottom') },
                { text: q('Nhân tử của riêng mẫu', 'A factor of the bottom only') }
              ] } },
            { text: q('Bước phân tích tử và mẫu', 'Factoring top and bottom'),
              feedback: q('Nhân lại thử xem: x(x + 5) = x² + 5x và (x − 5)(x + 5) = x² − 25. Bước này đúng.', 'Multiply back: x(x + 5) = x² + 5x and (x − 5)(x + 5) = x² − 25. This step is right.') }
          ],
            explain: q('Tại x = 10, ba biểu thức đầu đều bằng 2, còn −1/5 thì khác. Chỉ được cắt nhân tử chung của cả tử lẫn mẫu.', 'At x = 10 the first three expressions equal 2, but −1/5 does not. Only a factor of the whole top and the whole bottom may be crossed.')},

          { id: 'p-dom', type: 'mcq', kind: 'explain', skills: ['concept'],
            prompt: q('Điều kiện xác định của phân thức 1/(x² − 1) là gì?', 'What is the domain condition of 1/(x² − 1)?'),
            hint: q('Cho mẫu bằng 0 rồi tìm hết các giá trị của x.', 'Set the bottom to 0 and find every value of x.'),
            options: [
              { text: q('x ≠ 1 và x ≠ 0', 'x ≠ 1 and x ≠ 0'), feedback: q('Tại x = 0 mẫu bằng −1 ≠ 0 nên không cần loại 0; còn một nghiệm khác làm mẫu bằng 0.', 'At x = 0 the bottom is −1 ≠ 0, so 0 is fine; another root zeroes the bottom.'), gate: {
                prompt: q('Thay x = −1 vào mẫu: (−1)² − 1 bằng bao nhiêu?', 'Put x = −1 into the bottom: what is (−1)² − 1?'),
                options: [
                  { text: q('Bằng 0, nên phải loại cả −1', 'It is 0, so −1 must go too'), correct: true },
                  { text: q('Bằng 2, nên −1 vẫn dùng được', 'It is 2, so −1 stays allowed') },
                  { text: q('Bằng −2, nên −1 dùng được', 'It is −2, so −1 stays allowed') }
                ] } },
              { text: q('x ≠ −1 và x ≠ 0', 'x ≠ −1 and x ≠ 0'), feedback: q('Tại x = 0 mẫu bằng −1 ≠ 0 nên không cần loại 0; con tìm nghiệm còn lại làm x² − 1 = 0.', 'At x = 0, the denominator is −1 ≠ 0 so 0 need not be excluded; find the other value where x² − 1 = 0.') },
              { text: q('x ≠ 1 và x ≠ −1', 'x ≠ 1 and x ≠ −1'), correct: true, feedback: q('Đúng. x² − 1 = (x − 1)(x + 1), mỗi nhân tử cho một giá trị phải loại.', 'Right. x² − 1 = (x − 1)(x + 1); each factor bans one value.') }
            ],
            explain: q('Cho mẫu bằng 0, giải ra bao nhiêu nghiệm thì loại bấy nhiêu giá trị.', 'Set the bottom to 0 and ban every solution you get.'),
            variants: [
              { prompt: q('Điều kiện xác định của (x + 1)/(x(x − 2)) là gì?', 'What is the domain condition of (x + 1)/(x(x − 2))?'),
                options: [
                  { text: q('x ≠ 0 và x ≠ 2', 'x ≠ 0 and x ≠ 2'), correct: true, feedback: q('Mẫu là x(x − 2), hai nhân tử cho hai giá trị phải loại.', 'The bottom is x(x − 2); two factors, two banned values.') },
                  { text: q('x ≠ 2 và x ≠ 1', 'x ≠ 2 and x ≠ 1'), feedback: q('Còn x = 0 làm mẫu bằng 0 mà con quên, còn x = 1 cho mẫu bằng −1 ≠ 0.', 'x = 0 also zeroes the bottom, while x = 1 gives bottom −1 ≠ 0.') },
                  { text: q('x ≠ −1 và x ≠ 2', 'x ≠ −1 and x ≠ 2'), feedback: q('−1 làm tử bằng 0 chứ không làm mẫu bằng 0. Tử bằng 0 vẫn tính được.', '−1 zeroes the top, not the bottom. A zero top is fine.') }
                ],
                explain: q('Mẫu là tích x(x − 2). Chỉ nhân tử chứa biến ở mẫu mới sinh điều kiện.', 'The bottom is x(x − 2). Only bottom factors create conditions.') },
              { prompt: q('Phân thức 2x/(x² + 4) có điều kiện xác định thế nào?', 'What is the domain condition of 2x/(x² + 4)?'),
                options: [
                  { text: q('Xác định với mọi x', 'Defined for every x'), correct: true, feedback: q('x² ≥ 0 nên x² + 4 ≥ 4, mẫu không bao giờ bằng 0.', 'x² ≥ 0 gives x² + 4 ≥ 4, so the bottom is never 0.') },
                  { text: q('Chỉ loại x = 4', 'Only exclude x = 4'), feedback: q('Tại x = 4 mẫu là 20, khác 0. Số 4 đứng trong mẫu chứ không phải nghiệm.', 'At x = 4 the bottom is 20. The 4 sits inside x² + 4; it is not a root.') },
                  { text: q('Chỉ loại x = 2', 'Only exclude x = 2'), feedback: q('2² + 4 = 8, khác 0. Cần mẫu bằng 0 thì mới phải loại.', '2² + 4 = 8, not 0. A value is banned only when the bottom hits 0.') }
                ],
                explain: q('x² ≥ 0 nên x² + 4 ≥ 4, mẫu không bao giờ bằng 0. Phải giải thích được như vậy.', 'x² ≥ 0 gives x² + 4 ≥ 4, so the bottom is never 0. Say why, do not guess.') }
            ] },

          { id: 'p-value', type: 'numeric', kind: 'compute', skills: ['compute'],
            prompt: q('Thay x = 3 vào phân thức (4x + 2)/(x − 1) thì thu được kết quả bao nhiêu?', 'Substitute x = 3 into (4x + 2)/(x − 1). What value do you get?'),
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
              { text: q('(x + 1)/(x − 1) và (x² + 1)/(x² − 1)', '(x + 1)/(x − 1) and (x² + 1)/(x² − 1)'), correct: true, feedback: q('AD = x³ + x² − x − 1 còn BC = x³ − x² + x − 1. Bình phương từng số hạng không tạo ra phân thức bằng nhau.', 'AD = x³ + x² − x − 1 while BC = x³ − x² + x − 1. Squaring each piece does not make an equal pair.') },
              { text: q('2x/2 và x', '2x/2 and x'), feedback: q('AD = 2x·1 = 2x = BC. Bằng nhau.', 'AD = 2x·1 = 2x = BC. Equal.') }
            ],
            explain: q('Nhân chéo cả ba cặp. Chỉ cặp thứ hai cho hai tích khác nhau.', 'Cross-multiply all three pairs. Only the second gives two different products.'),
            variants: [
              { prompt: q('Vì sao cặp (x + 1)/(x − 1) và (x² + 1)/(x² − 1) không bằng nhau?', 'Why are (x + 1)/(x − 1) and (x² + 1)/(x² − 1) not equal?'),
                options: [
                  { text: q('Tích AD khác tích BC', 'The products AD and BC differ'), correct: true, feedback: q('Đúng: AD = x³ + x² − x − 1, BC = x³ − x² + x − 1.', 'Right: AD = x³ + x² − x − 1, BC = x³ − x² + x − 1.') },
                  { text: q('Hai mẫu đều chứa biến x', 'Both bottoms contain x'), feedback: q('Mẫu có biến vẫn có thể tạo cặp bằng nhau. Chỉ tích chéo mới quyết định.', 'Bottoms with variables still make equal pairs sometimes. Only cross products decide.') },
                  { text: q('Tử thứ hai là tổng hai bình phương', 'The second top is a sum of squares'), feedback: q('Điều đó chỉ mô tả tử, không kết luận bằng hay không bằng.', 'That only describes the top; it proves nothing.') }
                ],
                explain: q('AD = (x + 1)(x² − 1) = x³ + x² − x − 1; BC = (x − 1)(x² + 1) = x³ − x² + x − 1. Định nghĩa chỉ nhìn hai tích này.', 'AD = x³ + x² − x − 1 but BC = x³ − x² + x − 1. The definition looks at these two products only.') }
            ] },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if', skills: ['reason'],
            prompt: q('Hương rút gọn (x² − 1)/(x − 1) thành x + 1. Với giá trị nào của x, hai biểu thức này không cùng giá trị?', 'Huong reduces (x² − 1)/(x − 1) to x + 1. For which x do the two expressions not share a value?'),
            hint: q('Xét mẫu của phân thức ban đầu.', 'Look at the bottom of the original fraction.'),
            figure: { svg: picX1, alt: q('Hai biểu thức (x² − 1)/(x − 1) và x + 1 đặt cạnh nhau, ở giữa là dấu hỏi.', 'The expressions (x² − 1)/(x − 1) and x + 1 side by side with a question mark between them.'),
              caption: q('Trước và sau khi rút gọn.', 'Before and after reducing.') },
            options: [
            { text: q('Chỉ tại x = 1', 'Only at x = 1'), correct: true,
              feedback: q('Đúng. Tại x = 1, x + 1 bằng 2 còn phân thức ban đầu không xác định.', 'Right. At x = 1, x + 1 is 2 while the original fraction is undefined.') },
            { text: q('Không có x nào', 'At no x at all'),
              feedback: q('Rút gọn đúng, nhưng phân thức ban đầu có điều kiện xác định riêng.', 'The reduction is right, but the original fraction has its own domain condition.'),
              gate: { prompt: q('Tại x = 1, mẫu x − 1 bằng 0. Phân thức ban đầu khi đó thế nào?', 'At x = 1 the bottom x − 1 is 0. What happens to the original fraction?'), options: [
                { text: q('Không có giá trị', 'It has no value'), correct: true },
                { text: q('Có giá trị 2', 'Its value is 2') },
                { text: q('Có giá trị 0', 'Its value is 0') }
              ] } },
            { text: q('Chỉ tại x = −1', 'Only at x = −1'),
              feedback: q('Tại x = −1, phân thức bằng 0/(−2) = 0 và x + 1 cũng bằng 0, nên hai giá trị bằng nhau.', 'At x = −1 the fraction is 0/(−2) = 0 and x + 1 is 0 too, so the values match.') }
          ],
            explain: q('Rút gọn không đổi điều kiện xác định. Hai biểu thức bằng nhau với mọi x ≠ 1.', 'Reducing does not change the domain. The two expressions are equal for every x ≠ 1.')},

          { id: 'p-connect', type: 'mcq', kind: 'connect', skills: ['apply'],
            prompt: q('Nhờ hằng đẳng thức đã học, con tìm nhân tử chung của tử và mẫu trong (x² − 36)/(3x + 18).', 'Use an identity you know to find the common factor of top and bottom in (x² − 36)/(3x + 18).'),
            figure: {
              svg: picConnect,
              alt: q('Phân thức (x² − 36)/(3x + 18); tử tách thành hai ô dấu hỏi, mẫu tách thành số 3 và một ô dấu hỏi.', 'The fraction (x² − 36)/(3x + 18); the top splits into two question-mark tiles, the bottom into 3 and one question-mark tile.')
            },
            options: [
            { text: q('x + 6', 'x + 6'), correct: true,
              feedback: q('Đúng. Tử là (x − 6)(x + 6), mẫu là 3(x + 6).', 'Right. The top is (x − 6)(x + 6) and the bottom is 3(x + 6).') },
            { text: q('x − 6', 'x − 6'),
              feedback: q('x − 6 là nhân tử của tử, nhưng mẫu 3x + 18 không có nhân tử này.', 'x − 6 is a factor of the top, but the bottom 3x + 18 does not have it.') },
            { text: q('6', '6'),
              feedback: q('36 và 18 chia hết cho 6, nhưng x² và 3x thì không.', '36 and 18 divide by 6, but x² and 3x do not.') }
          ],
            explain: q('x² − 36 = (x − 6)(x + 6) và 3x + 18 = 3(x + 6), nên nhân tử chung là x + 6.', 'x² − 36 = (x − 6)(x + 6) and 3x + 18 = 3(x + 6), so the common factor is x + 6.')},

          /* hỏi ngược: cho giá trị phân thức bằng 3, tìm x */
          { id: 'm8-fa-whatif-x-zero', type: 'mcq', kind: 'what-if', skills: ['compute', 'reason'],
            prompt: q('Phân thức (4x + 2)/(x − 1) bằng 7 tại x = 3. Thay thử ba số dưới đây: số nào làm phân thức bằng 3?', 'The fraction (4x + 2)/(x − 1) equals 7 at x = 3. Try the three numbers below: which one makes it equal 3?'),
            figure: { svg: picXZero, alt: q('Phân thức (4x + 2)/(x − 1) ở trên; thẻ trái ghi x = 3 cho kết quả 7, mũi tên sang thẻ phải ghi x = ? cho kết quả 3.', 'Fraction (4x + 2)/(x − 1) on top; left card shows x = 3 gives 7, arrow to right card showing x = ? gives 3.') },
            options: [
            { text: q('x = −5', 'x = −5'), correct: true,
              feedback: q('Đúng. Tử bằng −18, mẫu bằng −6, nên giá trị là 3.', 'Right. The top is −18 and the bottom is −6, so the value is 3.') },
            { text: q('x = 5', 'x = 5'),
              feedback: q('Tại x = 5, tử bằng 22, mẫu bằng 4, nên giá trị là 5,5.', 'At x = 5 the top is 22 and the bottom is 4, so the value is 5.5.') },
            { text: q('x = 1', 'x = 1'),
              feedback: q('Tại x = 1, mẫu bằng 0 nên phân thức không xác định.', 'At x = 1 the bottom is 0, so the fraction is undefined.') }
          ],
            explain: q('Thay x = −5: tử 4 · (−5) + 2 = −18, mẫu −5 − 1 = −6, giá trị (−18)/(−6) = 3.', 'Put x = −5: top 4 · (−5) + 2 = −18, bottom −5 − 1 = −6, value (−18)/(−6) = 3.')}
        ]
      },

      apply: {
        intro: q('Bốn việc với phân thức: so sánh thời gian chặng đua theo vận tốc, rút gọn biểu thức, chọn mẫu chung và tính cỡ đơn in áo.',
          'Four jobs with fractions: compare race times by speed, reduce a fraction, pick a common bottom, and size a shirt print order.'),
        figure: { svg: picRace, alt: q('Sơ đồ đường đua xe đạp với vận tốc ba chặng.', 'The bike race profile with speeds on all three stages.') },
        questions: [
          { id: 'a-race', type: 'mcq', kind: 'real-world', skills: ['apply', 'concept'],
            prompt: q('Trên chặng đường bằng 36 km, An chạy vận tốc v km/h còn Bình chạy nhanh gấp rưỡi (1,5v km/h). Thời gian của Bình bằng bao nhiêu lần thời gian của An?', 'On the 36 km flat stage, An rides at v km/h and Binh rides 1.5 times as fast (1.5v km/h). Binh’s time is what fraction of An’s time?'),
            options: [
              { text: q('Bằng 3/2 thời gian của An', '3/2 of An’s time'), feedback: q('Bình chạy nhanh hơn nên thời gian phải nhỏ hơn An, không thể lớn hơn 1 lần.', 'Binh is faster, so Binh’s time must be smaller than An’s, not greater than 1.') },
              { text: q('Bằng 2/3 thời gian của An', '2/3 of An’s time'), correct: true, feedback: q('Đúng! Thời gian của Bình là 36/(1,5v) = (2/3)·(36/v), tức bằng 2/3 thời gian của An với mọi v > 0.', 'Right! Binh’s time is 36/(1.5v) = (2/3)·(36/v), so 2/3 of An’s time for every v > 0.') },
              { text: q('Ít hơn An đúng 1,5 giờ', '1.5 hours less than An'), feedback: q('Tỉ số 36/(1,5v) rút gọn theo tỉ lệ 2/3, không phải trừ đi một số giờ cố định.', '36/(1.5v) scales by a ratio of 2/3 rather than subtracting a fixed number of hours.') }
            ],
            explain: q('Nhân cả tử và mẫu của 36/(1,5v) với 2 được 72/(3v) = 24/v = (2/3)·(36/v). Vận tốc tăng gấp 3/2 thì thời gian còn 2/3.', 'Multiply top and bottom of 36/(1.5v) by 2 to get 24/v = (2/3)·(36/v). Multiplying speed by 3/2 leaves 2/3 of the time.') },
          { id: 'a-reduce', type: 'mcq', kind: 'explain', skills: ['compute', 'apply'],
            prompt: q('Rút gọn phân thức (6x² + 3x)/(9x) thì được gì?', 'Reduce (6x² + 3x)/(9x). What do you get?'),
            options: [
              { text: q('(2x + 1)/3', '(2x + 1)/3'), correct: true, feedback: q('Tử = 3x(2x + 1), mẫu = 3x·3. Cắt 3, cắt x, còn (2x + 1)/3.', 'Top = 3x(2x + 1), bottom = 3x·3. Cross 3 and x, left with (2x + 1)/3.') },
              { text: q('(2x + 1)/(9x)', '(2x + 1)/(9x)'), feedback: q('Tử đã chia cho 3x nhưng mẫu chưa chia.', 'The top was divided by 3x but the bottom was not.'), gate: {
                prompt: q('Tử đã chia 3x thành 2x + 1. Mẫu 9x cũng chia cho 3x thì còn gì?', 'The top was divided by 3x into 2x + 1. Divide the bottom 9x by 3x too: what is left?'),
                options: [
                  { text: q('3', '3'), correct: true },
                  { text: q('9x', '9x') },
                  { text: q('3x', '3x') }
                ] } },
              { text: q('2x/3', '2x/3'), feedback: q('Con quên hạng tử 3x ở tử: khi chia cả tử cho 3x, 3x : 3x bằng bao nhiêu?', 'You missed the 3x term in the numerator: when dividing the numerator by 3x, what is 3x ÷ 3x?') }
            ],
            explain: q('Đặt nhân tử chung 3x ở tử, rồi cắt 3 và x khỏi cả hai bên.', 'Pull out 3x from the top, then cross 3 and x from both sides.') },
          { id: 'a-quiz', type: 'mcq', kind: 'predict', skills: ['apply'],
            prompt: q('Muốn quy đồng 5/(2x²) và 7/(6xy), mẫu thức chung nhỏ nhất là gì?', 'To give 5/(2x²) and 7/(6xy) one bottom, what is the smallest common bottom?'),
            figure: { svg: picCommonQuiz, alt: q('Hai phân thức 5/(2x²) và 7/(6xy) chỉ mũi tên xuống ô dấu hỏi tìm mẫu thức chung.', 'Two fractions 5/(2x²) and 7/(6xy) with arrows to a question-mark box for the LCD.') },
            options: [
              { text: q('6x²y', '6x²y'), correct: true, feedback: q('BCNN(2, 6) = 6; lấy x² vì 2 ≥ 1; lấy y vì mẫu sau có y.', 'LCM(2, 6) = 6; keep x² since 2 ≥ 1; bring in y from the second bottom.') },
              { text: q('12x²y', '12x²y'), feedback: q('Vẫn chia hết cho cả hai mẫu nhưng chưa gọn nhất. Con tìm BCNN của 2 và 6 nhé.', 'It is divisible by both denominators, but not the simplest. Find the LCM of 2 and 6.') },
              { text: q('6x³y', '6x³y'), feedback: q('Con cộng số mũ của x: 2 + 1 = 3. Mẫu chung chỉ lấy số mũ cao nhất của x trong hai mẫu.', 'You added the powers of x: 2 + 1 = 3. Take only the highest power of x across the two denominators.') }
            ],
            explain: q('Mẫu chung = 6x²y, nhân tử phụ theo thứ tự là 3y và x.', 'The common bottom is 6x²y, with auxiliary factors 3y and x.') },

          /* quyết định cỡ đơn in áo từ phân thức chi phí trung bình */
          { id: 'm8-fa-apply-shirt-avg', type: 'mcq', kind: 'real-world', skills: ['apply', 'compute'],
            prompt: q('Giả sử in áo lớp tốn 600 nghìn đồng tiền khuôn và 80 nghìn đồng mỗi áo. In bao nhiêu áo thì chi phí trung bình (600 + 80x)/x đúng 100 nghìn đồng?', 'Suppose class shirts cost 600 thousand dong for setup plus 80 thousand each. How many shirts make the average cost (600 + 80x)/x exactly 100 thousand?'),
            figure: { svg: picShirt, alt: q('Công thức chi phí trung bình (600 + 80x)/x bên trái và áo đồng phục ghi mục tiêu 100 nghìn kèm x = ? bên phải.', 'Left shows average cost (600 + 80x)/x; right shows a shirt with target 100k and x = ?.') },
            options: [
              { text: q('30 chiếc áo', '30 shirts'), correct: true, feedback: q('Đúng! (600 + 80x)/x = 600/x + 80 = 100 ⇒ 600/x = 20 ⇒ x = 30 chiếc áo.', 'Right! (600 + 80x)/x = 600/x + 80 = 100 gives 600/x = 20, so x = 30 shirts.') },
              { text: q('20 chiếc áo', '20 shirts'), feedback: q('Với x = 20, mỗi áo gánh 600/20 = 30 nghìn tiền khuôn, tổng thành 110 nghìn đồng/áo, vẫn cao hơn 100 nghìn.', 'At x = 20, each shirt carries 600/20 = 30k setup, making 110k VND per shirt, still above 100k.') },
              { text: q('10 chiếc áo', '10 shirts'), feedback: q('Với x = 10, mỗi áo gánh 600/10 = 60 nghìn tiền khuôn, tổng tới 140 nghìn đồng/áo.', 'At x = 10, each shirt carries 600/10 = 60k setup, making 140k VND per shirt.') }
            ],
            explain: q('Viết (600 + 80x)/x = 600/x + 80. Muốn mỗi áo 100 nghìn thì tiền khuôn chia đều mỗi áo phải bằng 20 nghìn, nên x = 600 : 20 = 30 chiếc áo.', 'Rewrite (600 + 80x)/x = 600/x + 80. For 100k per shirt, the shared setup must be 20k per shirt, so x = 600 / 20 = 30 shirts.') }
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
          { id: 'r-dom', front: q('Điều kiện xác định của 1/(x² − 4)? Vì sao có hai giá trị?', 'The domain of 1/(x² − 4)? Why two banned values?'),
            back: q('x ≠ 2 và x ≠ −2, vì x² − 4 = (x − 2)(x + 2): mỗi nhân tử gây một mẫu bằng 0.', 'x ≠ 2 and x ≠ −2, since x² − 4 = (x − 2)(x + 2); each factor zeroes the bottom.') },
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
            back: q('Lấy mẫu thức chung chia cho mẫu đang xét. Ví dụ mẫu chung 12x²y, mẫu 4x² thì nhân tử phụ là 3y.', 'The common bottom divided by the fraction’s own bottom. E.g. common 12x²y, bottom 4x² gives 3y.'),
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
