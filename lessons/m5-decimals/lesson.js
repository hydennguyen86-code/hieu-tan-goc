/* [Opus] m5-decimals - Số thập phân (Toán 5). Original text and figures.
 * Pictures that tests can count (all drawn with the widget model, so lesson and widget look the same):
 *   1 whole = a square of 10 columns x 10 cells: coloured tenths <rect class="col on">, coloured hundredths <rect class="cell on">,
 *   thousandths <rect class="thou"> (a slice = 1/10 of a cell), a full square <rect class="whole">;
 *   the place-value table: digits <text class="dg" data-place="tens|ones|tenths|hundredths|thousandths">;
 *   rulers: every segment is <rect class="seg"> (data-unit="dm" or "cm"), the highlighted one also has class "hi";
 *   number lines: every tick is <path class="tick ...">, every dot <circle class="pt">.
 * Every reading written here is the output of model.readVi / model.readEn; every decimal is model.fromFraction / formatVi. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow, esc = KL.svg.esc;
  var M = KL.widgets['m5-decimals/decimal-board'].model;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', BLUE = '#2563eb', GREEN = '#15803d', HI = '#fde047';
  var W = M.WHOLE, F = M.FRAC, grid = M.gridSvg;

  function num(x, y, s, size, fill, anchor) {   // digits and symbols: the same in both languages, one line
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + size + '" font-weight="800" fill="' + (fill || INK) + '">' + esc(s) + '</text>';
  }
  /* coloured pieces: parts = [[text, colour], ...]; Vietnamese line with commas, English line (smaller, below) with points */
  function rich(x, y, parts, size, anchor) {
    var vi = parts.map(function (p) { return p[0]; }).join(''), en = vi.replace(/,/g, '.');
    function line(cls, yy, sz, dot) {
      return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + yy + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + sz + '" font-weight="800">' +
        parts.map(function (p) { return '<tspan fill="' + (p[1] || INK) + '">' + esc(dot ? p[0].replace(/,/g, '.') : p[0]) + '</tspan>'; }).join('') + '</text>';
    }
    if (vi === en) return line('', y, size, false);
    return '<g class="bi-svg">' + line('vi', y, size, false) + line('en', y + Math.round(size * 1.05), Math.round(size * 0.8), true) + '</g>';
  }
  /* a decimal written Vietnamese style (vi) and English style (en, below) */
  function dn(x, y, vi, size, fill, anchor) { return T(x, y, vi, vi.replace(/,/g, '.'), { size: size, weight: 800, fill: fill || INK, anchor: anchor }); }
  /* a stacked fraction a/b: numerator baseline y, bar, denominator below. zeros: colour of the 0s of the denominator */
  function frac(x, y, a, b, size, fill, zeros) {
    var w = Math.max(String(a).length, String(b).length) * size * 0.62 + 8, den = esc(String(b));
    if (zeros) den = den.replace(/0/g, '<tspan fill="' + zeros + '">0</tspan>');
    return num(x, y, String(a), size, fill) +
      '<path d="M' + (x - w / 2).toFixed(1) + ',' + (y + 9) + ' h' + w.toFixed(1) + '" stroke="' + (fill || INK) + '" stroke-width="3"/>' +
      '<text x="' + x + '" y="' + (y + size + 12) + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="' + (fill || INK) + '">' + den + '</text>';
  }
  /* a ruler bar from x0, n equal segments of width sw; hi = index of the highlighted segment */
  function ruler(x0, y, n, sw, h, unit, hi, hiFill) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var on = i === hi;
      s += '<rect class="seg' + (on ? ' hi' : '') + '" data-unit="' + unit + '" x="' + (x0 + i * sw).toFixed(1) + '" y="' + y + '" width="' + sw.toFixed(1) + '" height="' + h + '" fill="' +
        (on ? (hiFill || HI) : (i % 2 ? '#fef3c7' : '#fde68a')) + '" stroke="#92400e" stroke-width="2"/>';
    }
    return s;
  }
  function curved(x1, y1, x2, y2, cy, color) {   // curved arrow over the table, head at (x2, y2)
    var mx = (x1 + x2) / 2, a = Math.atan2(y2 - cy, x2 - mx), L = 12;
    return '<path d="M' + x1 + ',' + y1 + ' Q' + mx + ',' + cy + ' ' + x2 + ',' + y2 + '" fill="none" stroke="' + color + '" stroke-width="3.5"/>' +
      '<path d="M' + (x2 - L * Math.cos(a - 0.5)).toFixed(1) + ',' + (y2 - L * Math.sin(a - 0.5)).toFixed(1) + ' L' + x2 + ',' + y2 + ' L' + (x2 - L * Math.cos(a + 0.5)).toFixed(1) + ',' + (y2 - L * Math.sin(a + 0.5)).toFixed(1) +
      '" fill="none" stroke="' + color + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function kid(cx, shirt, hair) {
    return '<g class="kid"><path d="M' + (cx - 8) + ',84 l-3,20 M' + (cx + 8) + ',84 l3,20" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="' + (cx - 20) + '" y="48" width="40" height="40" rx="12" fill="' + shirt + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<circle cx="' + cx + '" cy="30" r="17" fill="#fcd9b6" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path d="M' + (cx - 17.5) + ',28 A17.5,17.5 0 0 1 ' + (cx + 17.5) + ',28 Z" fill="' + hair + '"/>' +
      '<circle cx="' + (cx - 6) + '" cy="32" r="2" fill="' + INK + '"/><circle cx="' + (cx + 6) + '" cy="32" r="2" fill="' + INK + '"/>' +
      '<path d="M' + (cx - 6) + ',38 Q' + cx + ',43 ' + (cx + 6) + ',38" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/></g>';
  }

  /* ---------- hook: the long jump ---------- */
  var picHook = card(kid(90, '#f472b6', '#3f2a1d') + kid(310, '#38bdf8', '#1f2937') +
    '<path d="M20,106 H380" stroke="#d6a65b" stroke-width="6" stroke-linecap="round"/>' +
    num(90, 136, 'Lan', 26) + num(310, 136, 'Mai', 26) + num(200, 86, '?', 64, '#ca8a04') +
    dn(90, 180, M.formatVi(2.3) + ' m', 34, '#be185d') + dn(310, 180, M.formatVi(2.25) + ' m', 34, '#0369a1'), 230);

  /* ---------- chain 1: decimal fractions ---------- */
  var picTenths = card(grid(20, 22, 156, 300, { mode: 'cols' }) + frac(232, 84, 3, 10, 38, INK) + num(286, 112, '=', 40) +
    dn(344, 114, M.fromFraction(3, 10), 40, BLUE), 200);
  var picHundredths = card(grid(20, 22, 156, 250) + frac(230, 84, 25, 100, 36, INK) + num(285, 111, '=', 32) +
    dn(346, 112, M.fromFraction(25, 100), 32, BLUE), 200);
  var picThousandths = card((function () {
    var s = grid(16, 30, 120, 0, { outline: [0, 0] }), x = 160, y = 30, z = 120, i;
    s += '<path d="M28,30 L' + x + ',' + y + ' M28,42 L' + x + ',' + (y + z) + '" stroke="' + RED + '" stroke-width="2" stroke-dasharray="6 5"/>';
    s += '<rect x="' + x + '" y="' + y + '" width="' + z + '" height="' + z + '" fill="#ffffff"/>';
    for (i = 0; i < 7; i++) s += '<rect class="zthou" x="' + (x + i * z / 10) + '" y="' + y + '" width="' + (z / 10) + '" height="' + z + '" fill="#1d4ed8"/>';
    for (i = 1; i < 10; i++) s += '<path d="M' + (x + i * z / 10) + ',' + y + ' v' + z + '" stroke="#94a3b8" stroke-width="1.5"/>';
    s += '<rect x="' + x + '" y="' + y + '" width="' + z + '" height="' + z + '" fill="none" stroke="' + RED + '" stroke-width="3"/>';
    return s + frac(340, 58, 7, 1000, 30, INK) + num(340, 136, '=', 30) + dn(340, 176, M.fromFraction(7, 1000), 30, BLUE);
  })(), 220);
  function zeroRow(y, a, b) {   // 3/10 = 0,3 with the zeros of 10 and the digits after the comma in red
    var d = M.fromFraction(a, b), i = d.indexOf(',');
    return frac(110, y - 18, a, b, 28, INK, RED) + num(190, y + 2, '=', 32) + rich(290, y + 2, [[d.slice(0, i + 1), INK], [d.slice(i + 1), RED]], 34);
  }
  var picZeros = card(zeroRow(60, 3, 10) + zeroRow(148, 25, 100) + zeroRow(236, 7, 1000), 284);

  /* ---------- chain 2: the metre ruler ---------- */
  var picMeter = card(num(200, 32, '1 m', 28) + '<path d="M20,52 V40 H380 V52" fill="none" stroke="' + INK + '" stroke-width="2.5"/>' +
    ruler(20, 58, 10, 36, 36, 'dm', 0) + '<path d="M20,102 v8 h36 v-8" fill="none" stroke="' + RED + '" stroke-width="2.5"/>' +
    num(44, 136, '1 dm', 23, RED) + dn(200, 172, '1 dm = ' + M.fromFraction(1, 10) + ' m', 30), 214);
  var picDm = card(ruler(20, 18, 10, 36, 20, 'dm', 0) +
    '<path d="M20,38 L20,78 M56,38 L380,78" stroke="' + RED + '" stroke-width="2" stroke-dasharray="6 5"/>' +
    ruler(20, 80, 10, 36, 40, 'cm', 0, '#fb923c') + '<path d="M20,126 v8 h36 v-8" fill="none" stroke="' + RED + '" stroke-width="2.5"/>' +
    num(44, 158, '1 cm', 23, RED) + num(104, 74, '1 dm', 23, RED) + dn(200, 196, '1 cm = ' + M.fromFraction(1, 100) + ' m', 30), 236);
  var picTwoM = card(num(200, 38, '2 m 45 cm', 32) +
    M.tableSvg([2450], { y: 54, places: 2, noTens: true, noFaint: true, dx: 5, heads: ['', 'm', 'dm', 'cm', 'mm'] }) + dn(200, 210, '= ' + M.formatVi(2.45) + ' m', 30), 250);

  /* ---------- the place-value table ---------- */
  var picTable = card(M.tableSvg([2450], { y: 8, places: 2, noFaint: true, dx: 37 }) +
    '<path d="M51,138 v8 h124 v-8 M205,138 v8 h144 v-8" fill="none" stroke="' + MUTED + '" stroke-width="2.5"/>' +
    T(106, 174, 'phần nguyên', 'whole part', { size: 22, weight: 800, fill: W.ink }) +
    T(284, 174, 'phần thập phân', 'decimal part', { size: 22, weight: 800, fill: F.ink }), 216);
  function nameRow(y, pic, vi, name) {
    return pic + dn(156, y + 10, vi, 30, F.ink) + T(292, y + 6, name[0], name[1], { size: 24, weight: 800, fill: INK });
  }
  var picPlaceNames = card(
    nameRow(46, grid(24, 16, 64, 100, { mode: 'cols' }), M.fromFraction(1, 10), ['phần mười', 'a tenth']) +
    nameRow(130, grid(24, 100, 64, 10, { fill: '#1d4ed8', outline: [0, 0] }), M.fromFraction(1, 100), ['phần trăm', 'a hundredth']) +
    nameRow(214, (function () {     // one cell, zoomed: 10 slices, 1 coloured
      var s = '<rect x="24" y="184" width="64" height="64" fill="#ffffff"/><rect class="zthou" x="24" y="184" width="6.4" height="64" fill="#1d4ed8"/>';
      for (var i = 1; i < 10; i++) s += '<path d="M' + (24 + i * 6.4).toFixed(1) + ',184 v64" stroke="#94a3b8" stroke-width="1"/>';
      return s + '<rect x="24" y="184" width="64" height="64" fill="none" stroke="' + RED + '" stroke-width="2.5"/>';
    })(), M.fromFraction(1, 1000), ['phần nghìn', 'a thousandth']), 270);
  var picTimes10 = card((function () {
    var cols = M.columns({}), c = {}, s = M.tableSvg([], { y: 78 });
    cols.forEach(function (k) { c[k.id] = k.x + k.w / 2; });
    [['thousandths', 'hundredths'], ['hundredths', 'tenths'], ['tenths', 'ones'], ['ones', 'tens']].forEach(function (p) {
      s += curved(c[p[0]], 74, c[p[1]] + 6, 74, 30, RED) + num((c[p[0]] + c[p[1]]) / 2, 34, '×10', 23, RED);
    });
    return s;
  })(), 148);
  var picRead = card(num(90, 100, '2', 84, W.ink) + M.sepSvg(146, 94, 7) + num(268, 100, '45', 84, F.ink) +
    '<path d="M88,118 v12 M148,118 v12 M276,118 v12" stroke="' + MUTED + '" stroke-width="2.5"/>' +
    T(86, 160, 'hai', 'two', { size: 24, weight: 800, fill: W.ink }) +
    T(152, 160, 'phẩy', 'point', { size: 24, weight: 800, fill: MUTED }) +
    T(280, 160, 'bốn mươi lăm', 'four five', { size: 24, weight: 800, fill: F.ink }), 200);

  /* ---------- myths and comparing (uses 0,4 = 0,40; 0,85 < 0,9; 0,165 < 0,4 so practice/apply answers never leak) ---------- */
  var picHalf = card(grid(30, 16, 130, 400, { mode: 'cols' }) + num(200, 96, '=', 46) + grid(240, 16, 130, 400) +
    dn(95, 184, M.fromFraction(4, 10), 32) + dn(305, 184, M.fromFraction(40, 100), 32), 236);
  var picWholeFirst = card(dn(104, 62, M.formatVi(9.125), 40, RED) + num(200, 62, '<', 44) + dn(296, 62, M.formatVi(12.5), 40, BLUE) +
    M.lineSvg(8000, 13000, { y: 146, major: 1000, labels: [8000, 9000, 10000, 11000, 12000, 13000],
      points: [{ th: 9125, color: RED }, { th: 12500, color: BLUE }] }), 200);
  var picTenthsCmp = card(M.tableSvg([850, 900], { y: 8, places: 2, hi: 'tenths', noFaint: true, dx: 37 }) + num(277, 226, '8 < 9', 30, RED), 240);
  function twoGrids(a, b, sign) {
    return grid(30, 16, 130, a) + num(200, 96, sign, 46) + grid(240, 16, 130, b) +
      dn(95, 184, M.fromThousandths(a).vi, 32) + dn(305, 184, M.fromThousandths(b).vi, 32);
  }
  var picGridsCmp = card(twoGrids(850, 900, '<'), 236);
  var picLine01 = card((function () {     // 0..1 in 10 equal parts; the part 0,8..0,9 zoomed below with its 10 hundredths
    var s = M.lineSvg(0, 1000, { y: 48, major: 100, labels: [0, 1000] });
    s += '<path d="M308,48 H344" stroke="' + RED + '" stroke-width="8" stroke-linecap="round"/>';
    s += '<path d="M308,60 L40,170 M344,60 L360,170" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="7 6"/>';
    s += M.lineSvg(800, 900, { x0: 40, x1: 360, y: 190, minor: 10, major: 100, points: [{ th: 850, color: RED }, { th: 900, color: BLUE }] });
    s += dn(46, 230, M.fromFraction(8, 10), 24, MUTED) + dn(200, 230, M.fromFraction(85, 100), 24, RED) + dn(354, 230, M.fromFraction(9, 10), 24, BLUE);
    return s;
  })(), 270);
  var picDigits = card(twoGrids(165, 400, '<'), 236);

  /* check figure: 7 hundredths */
  var picSeven = card(grid(40, 20, 160, 70) + frac(300, 92, 7, 100, 40, INK), 200);

  /* a-half: half a cake marked 1/2 = ? (neither 5/10 nor the decimal is shown) */
  var picHalfCake = card('<path d="M110,30 A66,66 0 0 1 110,162 Z" fill="#fde68a" stroke="#92400e" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M110,30 A66,66 0 0 0 110,162" fill="none" stroke="#92400e" stroke-width="3" stroke-dasharray="7 6"/>' +
    [[136, 66], [152, 100], [134, 130]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="' + RED + '"/>'; }).join('') +
    frac(232, 84, 1, 2, 36) + num(284, 112, '=', 36) + num(334, 114, '?', 44, RED), 192);

  /* ---------- summary map ---------- */
  var figMap = (function () {
    var H = 742, s = '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + H + '" fill="#f8fafc"/>';
    s += '<rect x="90" y="10" width="220" height="58" rx="29" fill="' + F.fill + '" stroke="' + F.ink + '" stroke-width="4"/>' + T(200, 36, 'Số thập phân', 'Decimals', { size: 24, weight: 800, fill: F.ink });
    function panel(y, hgt, title, inner, stroke) {
      return '<rect x="10" y="' + y + '" width="380" height="' + hgt + '" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' +
        T(200, y + 30, title[0], title[1], { size: 23, weight: 800, fill: INK }) + inner;
    }
    var y = 80;
    s += panel(y, 160, ['Phân số thập phân', 'Decimal fractions'], grid(34, y + 66, 80, 250) + frac(190, y + 92, 25, 100, 30, INK) + num(244, y + 118, '=', 32) +
      dn(312, y + 116, M.fromFraction(25, 100), 32, BLUE), F.ink);
    y = 252;
    s += panel(y, 150, ['Phần nguyên, phần thập phân', 'Whole part, decimal part'], num(150, y + 122, '2', 64, W.ink) + M.sepSvg(186, y + 117, 6) + num(240, y + 122, '45', 64, F.ink), W.ink);
    y = 414;
    s += panel(y, 150, ['Thêm 0 ở cuối: không đổi', 'Zeros at the end: same value'], grid(28, y + 62, 76, 400, { mode: 'cols' }) + dn(150, y + 107, M.fromFraction(4, 10), 26) +
      num(200, y + 108, '=', 34) + grid(230, y + 62, 76, 400) + dn(347, y + 107, M.fromFraction(40, 100), 26), GREEN);
    y = 576;
    s += panel(y, 156, ['So từng hàng, từ trái sang', 'Compare place by place'], rich(200, y + 100, [['0,', INK], ['8', RED], ['5 < 0,', INK], ['9', RED]], 44), RED);
    return s + '</svg>';
  })();

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm5-decimals',
    version: 4,
    minutes: 30,
    summary: q('Vì sao 0,9 lại lớn hơn 0,85, dù 85 lớn hơn 9? Con sẽ hiểu phần mười, phần trăm, phần nghìn và cách so sánh số thập phân.', 'Why is 0.9 bigger than 0.85, even though 85 is bigger than 9? Learn tenths, hundredths, thousandths and how to compare decimals.'),

    terms: [
      { vi: 'số thập phân', en: 'decimal', note: q('số viết có dấu phẩy, như 2,45', 'a number written with a decimal mark, like 2.45') },
      { vi: 'phân số thập phân', en: 'decimal fraction', note: q('phân số có mẫu số là 10, 100, 1000…', 'a fraction with denominator 10, 100, 1000...') },
      { vi: 'dấu phẩy', en: 'decimal point', note: q('tiếng Việt viết 2,45; tiếng Anh viết 2.45', 'Vietnamese writes 2,45; English writes 2.45') },
      { vi: 'phần nguyên', en: 'whole number part', note: q('phần đứng trước dấu phẩy: 2 trong 2,45', 'the part before the point: 2 in 2.45') },
      { vi: 'phần thập phân', en: 'decimal part', note: q('phần đứng sau dấu phẩy: 45 trong 2,45', 'the part after the point: 45 in 2.45') },
      { vi: 'hàng phần mười', en: 'tenths place', note: q('chữ số đầu tiên sau dấu phẩy', 'the first digit after the point') },
      { vi: 'hàng phần trăm', en: 'hundredths place', note: q('chữ số thứ hai sau dấu phẩy', 'the second digit after the point') },
      { vi: 'hàng phần nghìn', en: 'thousandths place', note: q('chữ số thứ ba sau dấu phẩy', 'the third digit after the point') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VioEdu TV', verified: '2026-12-16',
        title: { vi: 'Đổi số đo độ dài sang số thập phân', en: 'Writing length measurements as decimals' },
        url: 'https://www.youtube.com/watch?v=AjyO6GMldDY' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Nhận biết phần nguyên, dấu phẩy và phần thập phân', en: 'Whole part, decimal point, and fractional part' },
        url: 'https://www.youtube.com/watch?v=2MgP2jAOCOg' },
      { kind: 'video', lang: 'vi', source: 'VioEdu TV', verified: '2026-12-16',
        title: { vi: 'Thêm chữ số 0 ở cuối số thập phân không đổi giá trị', en: 'Adding trailing zeros keeps decimal value equal' },
        url: 'https://www.youtube.com/watch?v=grUJmlqXUbc' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Phần mười và phần trăm (tiếng Anh)', 'Tenths and hundredths for kids (English)'),
        url: search('tenths and hundredths decimals for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('So sánh số thập phân (tiếng Anh)', 'Comparing decimals for kids (English)'),
        url: search('comparing decimals place value for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Giờ thể dục, Lan nhảy xa được 2,3 m, còn Mai nhảy được 2,25 m.', 'In PE, Lan does a long jump of 2.3 m and Mai jumps 2.25 m.'),
        figure: { svg: picHook, alt: q('Hai bạn Lan và Mai đứng ở hố cát. Dưới Lan ghi 2,3 m, dưới Mai ghi 2,25 m, ở giữa có dấu hỏi.', 'Lan and Mai at the sand pit. Under Lan: 2.3 m; under Mai: 2.25 m; a question mark between them.') },
        prompt: q('Bạn nào nhảy xa hơn?', 'Who jumped farther?'),
        options: [
          { text: q('Lan', 'Lan') },
          { text: q('Mai', 'Mai') },
          { text: q('Hai bạn nhảy xa bằng nhau', 'They jumped the same') }
        ],
        answer: 0,
        reveal: q('Lan nhảy xa hơn. 2,3 m là 2 m 30 cm, còn 2,25 m chỉ là 2 m 25 cm.\nNhiều bạn chọn Mai vì thấy 25 lớn hơn 3. Hôm nay con sẽ hiểu vì sao phải so từng hàng.', 'Lan jumped farther. 2.3 m is 2 m 30 cm, but 2.25 m is only 2 m 25 cm.\nMany children pick Mai because 25 is bigger than 3. Today you will see why we compare place by place.')
      },

      explore: {
        intro: q('Đây là **bảng hàng** của số thập phân, kèm một hình vuông 100 ô. Cả hình vuông là 1 đơn vị. Con chọn một hàng rồi bấm **Thêm** hoặc **Bớt**.', 'This is a **place-value table** for decimals, with a 100-square. The whole square is 1. Choose a place, then press **Add** or **Take away**.'),
        widget: 'm5-decimals/decimal-board',
        tasks: [
          { id: 'three-tenths', auto: true, text: q('Con bắt đầu từ 0 và thêm 3 phần mười. Hình vuông tô mấy cột? Số mới là số nào?', 'Start from 0 and add 3 tenths. How many columns are coloured? What is the number?') },
          { id: 'carry', auto: true, text: q('Con bấm nút 0,9 rồi thêm 1 phần mười. Hàng đơn vị thay đổi thế nào?', 'Press 0.9, then add 1 tenth. What happens in the ones place?') },
          { id: 'build-245', auto: true, text: q('Con đổi từng hàng để tạo số 2,45, rồi xem cách đọc bằng tiếng Việt và tiếng Anh.', 'Change the places one by one to make 2.45, then look at how it is read in Vietnamese and in English.') },
          { id: 'compare', auto: true, text: q('Con chuyển sang “So sánh hai số”: 0,85 và 0,9. Con đoán số lớn hơn trước, rồi xem vì sao.', 'Switch to “Compare two numbers”: 0.85 and 0.9. Guess the bigger one first, then see why.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Khi đo, ta hay gặp phần nhỏ hơn 1 mét. Số thập phân giúp viết những phần ấy.', 'When we measure, we often meet parts smaller than 1 metre. Decimals let us write those parts.') },
          { type: 'chain', title: q('Phân số thập phân viết thành số thập phân', 'Decimal fractions become decimals'), items: [
            { svg: picTenths, alt: q('Hình vuông chia 10 cột, tô 3 cột. 3/10 = 0,3.', 'A square cut into 10 columns, 3 coloured. 3/10 = 0.3.'),
              text: q('Chia hình vuông thành 10 cột. Tô 3 cột là 3/10, viết 0,3.', 'Cut the square into 10 columns. 3 columns are 3/10, written 0.3.') },
            { svg: picHundredths, alt: q('Hình vuông chia 100 ô, tô 25 ô: 2 cột và 5 ô. 25/100 = 0,25.', 'A square cut into 100 cells, 25 coloured: 2 columns and 5 cells. 25/100 = 0.25.'),
              text: q('Chia thành 100 ô. Tô 25 ô là 25/100, viết 0,25.', 'Cut it into 100 cells. 25 cells are 25/100, written 0.25.') },
            { svg: picThousandths, alt: q('Phóng to một ô của hình vuông rồi chia thành 10 phần, tô 7 phần. 7/1000 = 0,007.', 'One cell of the square, zoomed in and cut into 10 slices, 7 coloured. 7/1000 = 0.007.'),
              text: q('Chia mỗi ô thành 10 phần thì 7 phần là 7/1000, viết 0,007.', 'Cut each cell into 10 slices: 7 slices are 7/1000, written 0.007.') },
            { svg: picZeros, alt: q('3/10 = 0,3; 25/100 = 0,25; 7/1000 = 0,007. Các chữ số 0 ở mẫu và các chữ số sau dấu phẩy tô đỏ.', '3/10 = 0.3; 25/100 = 0.25; 7/1000 = 0.007. The zeros of the denominator and the digits after the point are red.'),
              text: q('Mẫu có mấy chữ số 0 thì sau dấu phẩy có mấy chữ số.', 'As many zeros in the denominator, as many digits after the point.') }
          ] },
          { type: 'chain', title: q('Trên thước 1 mét', 'On a 1-metre ruler'), items: [
            { svg: picMeter, alt: q('Thước 1 m chia 10 phần bằng nhau, phần đầu tô vàng là 1 dm. 1 dm = 0,1 m.', 'A 1 m ruler in 10 equal parts; the first, yellow, is 1 dm. 1 dm = 0.1 m.'),
              text: q('Chia 1 m thành 10 phần, mỗi phần là 1 dm = 0,1 m.', 'Split 1 m into 10 parts: each part is 1 dm = 0.1 m.') },
            { svg: picDm, alt: q('Phóng to 1 dm thành 10 phần, phần đầu tô cam là 1 cm. 1 cm = 0,01 m.', '1 dm zoomed in: 10 parts, the first, orange, is 1 cm. 1 cm = 0.01 m.'),
              text: q('Chia 1 dm thành 10 phần, mỗi phần là 1 cm = 0,01 m.', 'Split 1 dm into 10 parts: each part is 1 cm = 0.01 m.') },
            { svg: picTwoM, alt: q('2 m 45 cm đặt vào bảng: cột m là 2, cột dm là 4, cột cm là 5. Bằng 2,45 m.', '2 m 45 cm in the table: 2 in the m column, 4 in dm, 5 in cm. That is 2.45 m.'),
              text: q('2 m 45 cm là 2 m, 4 dm, 5 cm, viết 2,45 m.', '2 m 45 cm is 2 m, 4 dm and 5 cm: 2.45 m.') }
          ] },
          { type: 'check', question: { id: 'c-hundredth', type: 'mcq',
            prompt: q('Phân số 7/100 viết thành số thập phân là số nào?', 'Which decimal is 7/100?'),
            figure: { svg: picSeven, alt: q('Hình vuông 100 ô tô 7 ô, bên cạnh là phân số 7/100.', 'A 100-square with 7 cells coloured, next to the fraction 7/100.') },
            options: [
              { text: q('0,07', '0.07'), correct: true, feedback: q('Đúng rồi. Mẫu 100 có hai chữ số 0, nên sau dấu phẩy có hai chữ số, viết là 0,07.', 'Yes! 100 has two zeros, so there are two digits after the point: 0.07.') },
              { text: q('0,7', '0.7'), feedback: q('0,7 là 7/10, tức 7 cột. Hình chỉ tô 7 ô trong 100 ô thôi.', '0.7 is 7/10: 7 whole columns. The picture has only 7 cells out of 100.') },
              { text: q('0,007', '0.007'), feedback: q('0,007 là 7/1000, nhỏ hơn cả một ô. Mẫu 100 chỉ có hai chữ số 0.', '0.007 is 7/1000, smaller than one cell. 100 has only two zeros.') }
            ],
            explain: q('Mẫu 100 có hai chữ số 0, nên số thập phân có hai chữ số sau dấu phẩy.', '100 has two zeros, so the decimal has two digits after the point.') } },
          { type: 'chain', title: q('Bảng hàng của số thập phân', 'The place-value table for decimals'), items: [
            { svg: picTable, alt: q('Số 2,45 trong bảng hàng: đơn vị 2, phần mười 4, phần trăm 5. Bên trái dấu phẩy là phần nguyên, bên phải là phần thập phân.', '2.45 in the table: 2 ones, 4 tenths, 5 hundredths. Left of the point is the whole part, right of it the decimal part.'),
              text: q('Phần nguyên đứng trước dấu phẩy, phần thập phân đứng sau.', 'The whole part comes before the point, the decimal part after it.') },
            { svg: picPlaceNames, alt: q('1 cột là 0,1, phần mười. 1 ô là 0,01, phần trăm. 1 lát của ô là 0,001, phần nghìn.', '1 column is 0.1, a tenth. 1 cell is 0.01, a hundredth. 1 slice of a cell is 0.001, a thousandth.'),
              text: q('Sau dấu phẩy là hàng phần mười, phần trăm, phần nghìn.', 'After the point come the tenths, hundredths and thousandths places.') },
            { svg: picTimes10, alt: q('Đầu bảng hàng: 10, 1, 1/10, 1/100, 1/1000. Mũi tên ×10 đi từ mỗi hàng sang hàng bên trái.', 'Table headings: 10, 1, 1/10, 1/100, 1/1000. A ×10 arrow goes from each place to the place on its left.'),
              text: q('Mỗi đơn vị của một hàng bằng 10 đơn vị của hàng liền sau.', '1 of each place equals 10 of the next place to the right.') },
            { svg: picRead, alt: q('2,45 đọc là hai phẩy bốn mươi lăm.', '2.45 is read: two, point, four five.'),
              text: q('Đọc phần nguyên, đọc “phẩy”, rồi đọc phần thập phân.', 'Read the whole part, say “point”, then read the decimal part.') }
          ] },
          { type: 'check', question: { id: 'c-read', type: 'mcq',
            prompt: q('Số 3,07 đọc là gì?', 'How do you read 3.07?'),
            options: [
              { text: q('ba phẩy không bảy', 'three point zero seven'), correct: true, feedback: q('Chính xác. Chữ số 0 ngay sau dấu phẩy đọc là “không”, rồi đọc tiếp “bảy”.', 'Yes! The 0 right after the point is read “zero”, then “seven”.') },
              { text: q('ba phẩy bảy', 'three point seven'), feedback: q('Đó là số 3,7. Con quên đọc chữ số 0 ở hàng phần mười.', 'That is 3.7. You left out the 0 in the tenths place.') },
              { text: q('ba phẩy không không bảy', 'three point zero zero seven'), feedback: q('Đó là cách đọc 3,007, có ba chữ số sau dấu phẩy. Số 3,07 chỉ có hai.', 'That is how 3.007 is read, with three digits after the point. 3.07 has only two.') }
            ],
            explain: q('Mỗi chữ số 0 đứng ngay sau dấu phẩy đều đọc là “không”.', 'Every 0 right after the point is read “zero”.') } },
          { type: 'callout', kind: 'myth', text: q('**“0,4 và 0,40 khác nhau.”** Không đâu. 4 cột hay 40 ô đều tô phần hình bằng nhau. Thêm 0 vào cuối phần thập phân, giá trị không đổi.', '**“0.4 and 0.40 are different.”** No. 4 columns or 40 cells colour the exact same area. A 0 at the end of the decimal part keeps the value.') },
          { type: 'figure', svg: picHalf,
            alt: q('Bên trái: hình vuông tô 4 cột, ghi 0,4. Bên phải: hình vuông tô 40 ô, ghi 0,40. Phần tô bằng nhau.', 'Left: 4 columns coloured, 0.4. Right: 40 cells coloured, 0.40. The same amount is coloured.') },
          { type: 'chain', title: q('So sánh hai số thập phân', 'Comparing two decimals'), items: [
            { svg: picWholeFirst, alt: q('9,125 < 12,5. Trên trục số từ 8 đến 13, chấm đỏ ở 9,125 nằm bên trái chấm xanh ở 12,5.', '9.125 < 12.5. On a number line from 8 to 13, the red dot at 9.125 is left of the blue dot at 12.5.'),
              text: q('So phần nguyên trước, thấy 9 < 12 nên 9,125 < 12,5.', 'Compare the whole parts first: 9 < 12, so 9.125 < 12.5.') },
            { svg: picTenthsCmp, alt: q('0,85 và 0,90 viết thẳng cột trong bảng hàng. Cột phần mười tô vàng: 8 < 9.', '0.85 and 0.90 lined up in the table. The tenths column is yellow: 8 < 9.'),
              text: q('Phần nguyên bằng nhau thì so hàng phần mười, thấy 8 < 9.', 'Same whole part? Compare the tenths: 8 < 9.') },
            { svg: picGridsCmp, alt: q('Hình vuông 0,85 tô 85 ô, hình vuông 0,9 tô 90 ô.', 'The 0.85 square has 85 cells coloured, the 0.9 square has 90.'),
              text: q('Nhìn hình sẽ thấy 0,9 tô 90 ô, nhiều hơn 85 ô của 0,85.', 'Look: 0.9 colours 90 cells, more than the 85 of 0.85.') },
            { svg: picLine01, alt: q('Trục số từ 0 đến 1; đoạn từ 0,8 đến 0,9 được phóng to. Chấm đỏ 0,85 ở giữa, chấm xanh ở 0,9.', 'A number line from 0 to 1; the part from 0.8 to 0.9 is enlarged. The red dot 0.85 is in the middle, the blue dot is at 0.9.'),
              text: q('Trên trục số, 0,9 nằm bên phải 0,85 nên lớn hơn.', 'On the number line 0.9 is to the right of 0.85, so it is bigger.') }
          ] },
          { type: 'check', question: { id: 'c-compare', type: 'mcq',
            prompt: q('Khi so 1,482 với 1,485, phải nhìn tới hàng nào mới biết số nào lớn hơn?', 'Comparing 1.482 with 1.485, which place finally tells you the bigger one?'),
            options: [
              { text: q('hàng phần nghìn', 'thousandths'), correct: true, feedback: q('Đúng rồi. Phần nguyên, phần mười, phần trăm đều giống nhau. Tới hàng phần nghìn mới khác: 2 < 5.', 'Yes. The whole parts, tenths and hundredths all match. They first differ in the thousandths: 2 < 5.') },
              { text: q('hàng phần trăm', 'hundredths'), feedback: q('Ở hàng phần trăm cả hai số đều có chữ số 8, nên chưa phân được. Con nhìn tiếp hàng bên phải.', 'Both numbers have 8 in the hundredths place, so you cannot tell yet. Look one place further right.') },
              { text: q('hàng phần mười', 'tenths'), feedback: q('Ở hàng phần mười cả hai số đều có chữ số 4. Khi bằng nhau, con so tiếp hàng sau.', 'Both numbers have 4 in the tenths place. When they match, go on to the next place.') }
            ],
            explain: q('So lần lượt từ trái sang. Hàng đầu tiên khác nhau là hàng quyết định.', 'Compare from left to right. The first place that differs decides.') } },
          { type: 'callout', kind: 'myth', text: q('**“0,85 lớn hơn 0,9 vì 85 lớn hơn 9.”** Sai rồi. Phần nguyên bằng nhau thì so hàng phần mười trước, thấy 8 < 9 nên 0,85 < 0,9.', '**“0.85 is bigger than 0.9 because 85 is bigger than 9.”** Wrong. With the same whole part, compare the tenths first: 8 < 9, so 0.85 < 0.9.') },
          { type: 'callout', kind: 'tip', text: q('Có một mẹo nhỏ là thêm chữ số 0 vào cuối cho cùng số chữ số sau dấu phẩy, như 0,60 và 0,58. Lúc đó 60 > 58.', 'Tip: add zeros at the end so both numbers have the same number of digits after the point, like 0.60 and 0.58. Then 60 > 58.') },
          { type: 'callout', kind: 'myth', text: q('**“Số nào nhiều chữ số hơn thì lớn hơn.”** Điều này chỉ đúng với số tự nhiên. 0,165 có nhiều chữ số hơn nhưng vẫn bé hơn 0,4.', '**“The number with more digits is bigger.”** That only works for whole numbers. 0.165 has more digits but is still smaller than 0.4.') },
          { type: 'figure', svg: picDigits,
            alt: q('Hình vuông 0,165 tô 16 ô và 5 lát mỏng; hình vuông 0,4 tô 40 ô. 0,165 < 0,4.', 'The 0.165 square has 16 cells and 5 thin slices coloured; the 0.4 square has 40 cells. 0.165 < 0.4.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ Số thập phân gồm bốn ô. Phân số thập phân: 25/100 = 0,25. Phần nguyên, phần thập phân: 2,45. Thêm 0 ở cuối: 0,4 = 0,40. So từng hàng: 0,85 < 0,9 vì 8 < 9 ở hàng phần mười.', 'A map of decimals in four panels. Decimal fractions: 25/100 = 0.25. Whole part and decimal part: 2.45. Zeros at the end: 0.4 = 0.40. Compare place by place: 0.85 < 0.9 because 8 < 9 in the tenths.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picHundredths, alt: q('25 ô trong 100 ô: 25/100 = 0,25.', '25 cells of 100: 25/100 = 0.25.'), text: q('Phân số thập phân: 25/100 = 0,25.', 'Decimal fraction: 25/100 = 0.25.') },
          { svg: picTable, alt: q('Bảng hàng của 2,45.', 'The place-value table for 2.45.'), text: q('Phần nguyên, dấu phẩy, rồi phần thập phân.', 'Whole part, point, then the decimal part.') },
          { svg: picTimes10, alt: q('Mỗi hàng gấp 10 lần hàng bên phải.', 'Each place is 10 times the place on its right.'), text: q('Mỗi hàng gấp 10 lần hàng liền sau.', 'Each place is 10 times the next one.') },
          { svg: picRead, alt: q('2,45 đọc là hai phẩy bốn mươi lăm.', '2.45 is read two point four five.'), text: q('Đọc: hai phẩy bốn mươi lăm.', 'Say: two point four five.') },
          { svg: picHalf, alt: q('0,4 = 0,40 vì cùng tô 40 ô.', '0.4 = 0.40: the same 40 cells.'), text: q('Thêm 0 ở cuối, giá trị không đổi.', 'Zeros at the end change nothing.') },
          { svg: picTenthsCmp, alt: q('0,85 < 0,9 vì ở hàng phần mười 8 < 9.', '0.85 < 0.9 because 8 < 9 in the tenths.'), text: q('So phần nguyên, rồi so từng hàng.', 'Compare whole parts, then place by place.') }
        ],
        links: [
          { lesson: 'm4-fractions', note: q('Ở lớp 4 con đã học phân số. Phân số có mẫu 10, 100, 1000 là phân số thập phân, viết gọn thành số thập phân được, ví dụ 3/5 = 6/10 = 0,6.', 'In grade 4 you learned fractions. Fractions over 10, 100, 1000 are decimal fractions and can be written as decimals: 3/5 = 6/10 = 0.6.') },
          { lesson: 'm4-big-numbers', note: q('Bảng hàng ở lớp 4 nay kéo dài sang bên phải dấu phẩy. Vẫn như cũ, 10 đơn vị của một hàng bằng 1 đơn vị của hàng liền trước.', 'The grade 4 place-value table now goes on past the point: 10 of a place still make 1 of the place on its left.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Nam nói: “0,25 lớn hơn 0,3 vì 25 lớn hơn 3.” Làm cách nào Nam tự thấy mình sai?', 'Nam says: “0.25 is bigger than 0.3 because 25 is bigger than 3.” How can Nam find the mistake?'),
            options: [
              { text: q('Viết 0,3 thành 0,30 rồi so 25 với 30', 'Write 0.3 as 0.30, then compare 25 and 30'), correct: true, feedback: q('Đúng. Lúc này cả hai đều đếm bằng phần trăm: 25 phần trăm ít hơn 30 phần trăm.', 'Yes. Now both are counted in hundredths: 25 hundredths are fewer than 30 hundredths.') },
              { text: q('Bỏ dấu phẩy ở hai số rồi so 25 với 3', 'Drop both points, then compare 25 and 3'), feedback: q('Bỏ dấu phẩy là lặp lại lỗi của Nam. 25 là số phần trăm, còn 3 là số phần mười.', 'Dropping the points repeats the mistake. 25 counts hundredths, but 3 counts tenths.') },
              { text: q('Đếm xem số nào có nhiều chữ số hơn', 'Count which number has more digits in it'), feedback: q('Số thập phân dài hơn chưa chắc lớn hơn. Con cần so các phần cùng cỡ với nhau.', 'A longer decimal is not always bigger. You need to compare parts of the same size.') }
            ],
            explain: q('Muốn so, hai số phải đếm bằng cùng một loại phần: 0,25 là 25 phần trăm, 0,3 là 30 phần trăm.', 'To compare, count in the same kind of part: 0.25 is 25 hundredths, 0.3 is 30 hundredths.') },

          { id: 'p-zero-end', type: 'mcq', kind: 'what-if',
            prompt: q('Bỏ chữ số 0 trong mỗi số dưới đây. Số nào vẫn giữ nguyên giá trị?', 'Take away the digit 0 in each number below. Which one keeps its value?'),
            options: [
              { text: q('3,20', '3.20'), correct: true, feedback: q('Đúng rồi. Bỏ chữ số 0 còn 3,2, vì 20 phần trăm cũng là 2 phần mười.', 'Right. Without the 0 it is 3.2, because 20 hundredths are the same as 2 tenths.') },
              { text: q('3,02', '3.02'), feedback: q('Bỏ chữ số 0 thì chữ số 2 nhảy từ hàng phần trăm lên hàng phần mười, nên số lớn lên.', 'Without the 0, the 2 jumps from hundredths to tenths, so the number gets bigger.') },
              { text: q('320', '320'), feedback: q('320 là số tự nhiên. Bỏ chữ số 0 còn 32, bé đi 10 lần.', '320 is a whole number. Without the 0 it is 32, ten times smaller.') }
            ],
            explain: q('Chỉ chữ số 0 ở tận cùng phần thập phân mới bỏ được mà không đổi giá trị.', 'Only a 0 at the very end of the decimal part can go without changing the value.') },

          { id: 'p-zero-inside', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu chèn chữ số 0 ngay sau dấu phẩy, 0,5 thành 0,05, thì số đó thế nào?', 'If you put a 0 right after the point, 0.5 becomes 0.05. What happens to the number?'),
            options: [
              { text: q('Giảm đi 10 lần', 'Becomes 10 times smaller'), correct: true, feedback: q('Đúng. 0,5 là 5 phần mười, còn 0,05 chỉ là 5 phần trăm.', 'Yes! 0.5 is 5 tenths, but 0.05 is only 5 hundredths.') },
              { text: q('Không đổi vì chỉ thêm 0', 'Same, only a zero was added'), feedback: q('Chữ số 0 chen vào giữa đẩy chữ số 5 sang hàng phần trăm. Chỉ chữ số 0 ở tận cùng bên phải mới không làm đổi giá trị.', 'This 0 pushes the 5 into the hundredths place. Only zeros at the right end keep the value.') },
              { text: q('Gấp 10 lần', '10 times bigger'), feedback: q('Chữ số 5 lùi sang hàng nhỏ hơn, nên số bé đi chứ không lớn lên.', 'The 5 moved to a lower place, so the number got smaller, not bigger.') }
            ],
            explain: q('Giá trị của chữ số phụ thuộc vào hàng. Đổi hàng là đổi giá trị.', 'The value of a digit depends on its place. Change the place, change the value.') },

          { id: 'p-place', type: 'mcq', kind: 'explain',
            prompt: q('Trong số 8,163, chữ số 6 ở hàng nào?', 'In 8.163, which place is the digit 6 in?'),
            options: [
              { text: q('hàng phần trăm', 'hundredths'), correct: true, feedback: q('Chính xác. Sau dấu phẩy có 1 ở hàng phần mười, 6 ở hàng phần trăm, 3 ở hàng phần nghìn.', 'Yes! After the point: 1 tenth, 6 hundredths, 3 thousandths.') },
              { text: q('hàng phần mười', 'tenths'), feedback: q('Hàng phần mười là chữ số đầu tiên sau dấu phẩy, tức chữ số 1.', 'The tenths place is the first digit after the point: the 1.') },
              { text: q('hàng phần nghìn', 'thousandths'), feedback: q('Hàng phần nghìn là chữ số thứ ba sau dấu phẩy, tức chữ số 3.', 'The thousandths place is the third digit after the point: the 3.') },
              { text: q('hàng chục', 'tens'), feedback: q('Hàng chục nằm trước dấu phẩy. Số 8,163 chỉ có một chữ số ở phần nguyên.', 'The tens place is before the point. 8.163 has only one digit in its whole part.') }
            ],
            explain: q('Sau dấu phẩy, đếm từ trái sang: phần mười, phần trăm, phần nghìn.', 'After the point, from the left: tenths, hundredths, thousandths.') },

          { id: 'p-read', type: 'mcq', kind: 'explain',
            prompt: q('Số đọc là “năm phẩy không tám” được viết bằng chữ số thế nào?', 'Which decimal is read “five point zero eight”?'),
            options: [
              { text: q('5,08', '5.08'), correct: true, feedback: q('Đúng rồi. “Không” là chữ số 0 ở hàng phần mười, tiếp theo là chữ số 8 ở hàng phần trăm.', 'Right. “Zero” gives 0 in the tenths place, followed by 8 in the hundredths place.') },
              { text: q('5,8', '5.8'), feedback: q('5,8 đọc là “năm phẩy tám”, đã bỏ mất chữ số 0 ở hàng phần mười.', '5.8 is read “five point eight”; it drops the 0 in the tenths place.') },
              { text: q('5,008', '5.008'), feedback: q('5,008 đọc là “năm phẩy không không tám”, có hai chữ số 0 ngay sau dấu phẩy.', '5.008 is read “five point zero zero eight”, with two zeros after the point.') }
            ],
            explain: q('Mỗi chữ “không” đứng ngay sau chữ “phẩy” tương ứng với một chữ số 0 ở phần thập phân.', 'Each “zero” right after “point” writes a 0 in the decimal part.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Xếp các số từ bé đến lớn.', 'Put the numbers in order, smallest first.'),
            items: [
              { text: q('0,125', '0.125') },
              { text: q('0,25', '0.25') },
              { text: q('0,3', '0.3') },
              { text: q('0,5', '0.5') },
              { text: q('1,05', '1.05') }
            ],
            wrongFeedback: q('So phần nguyên trước. Nếu bằng nhau, con so tiếp từng hàng sau dấu phẩy, bắt đầu từ hàng phần mười.', 'Compare the whole parts first. If they match, compare each place after the point, starting with the tenths.'),
            explain: q('1,05 có phần nguyên là 1 nên lớn nhất. Các số còn lại so hàng phần mười.', '1.05 has whole part 1, so it is the biggest. The rest are ordered by their tenths.') },

          { id: 'p-classify', type: 'classify', kind: 'explain',
            prompt: q('Số nào bằng 0,5, số nào không?', 'Which numbers are equal to 0.5, and which are not?'),
            buckets: [ { id: 'same', label: q('Bằng 0,5', 'Equal to 0.5') }, { id: 'diff', label: q('Khác 0,5', 'Not equal to 0.5') } ],
            items: [
              { text: q('0,50', '0.50'), bucket: 'same', feedback: q('Thêm 0 ở cuối, giá trị không đổi.', 'A 0 at the end changes nothing.') },
              { text: q('0,500', '0.500'), bucket: 'same', feedback: q('500 phần nghìn cũng là nửa hình vuông.', '500 thousandths are also half the square.') },
              { text: q('5/10', '5/10'), bucket: 'same', feedback: q('5/10 viết là 0,5.', '5/10 is written 0.5.') },
              { text: q('50/100', '50/100'), bucket: 'same', feedback: q('50/100 viết là 0,50, bằng 0,5.', '50/100 is 0.50, the same as 0.5.') },
              { text: q('0,05', '0.05'), bucket: 'diff', feedback: q('0,05 chỉ là 5 phần trăm, tức 5 ô.', '0.05 is only 5 hundredths: 5 cells.') },
              { text: q('5/100', '5/100'), bucket: 'diff', feedback: q('5/100 = 0,05, không phải 0,5.', '5/100 = 0.05, not 0.5.') },
              { text: q('0,005', '0.005'), bucket: 'diff', feedback: q('0,005 là 5 phần nghìn, nhỏ hơn cả một ô.', '0.005 is 5 thousandths, less than one cell.') }
            ],
            explain: q('Chỉ chữ số 0 ở cuối mới không làm đổi giá trị. Chữ số 0 chen ngay sau dấu phẩy thì làm đổi giá trị.', 'Only zeros at the end keep the value. A 0 squeezed in after the point changes it.') },

          { id: 'p-convert', type: 'numeric', kind: 'compute',
            prompt: q('Viết phân số 45/1000 thành số thập phân.', 'Write the fraction 45/1000 as a decimal.'),
            answer: 0.045, tolerance: 0,
            commonErrors: [
              { value: 0.45, feedback: q('0,45 là 45/100. Mẫu 1000 có ba chữ số 0, nên sau dấu phẩy phải có ba chữ số.', '0.45 is 45/100. 1000 has three zeros, so you need three digits after the point.') },
              { value: 4.5, feedback: q('4,5 là 45/10. Con thử đếm số chữ số 0 của 1000 xem.', '4.5 is 45/10. Count the zeros in 1000.') },
              { value: 0.0045, feedback: q('Con viết thừa một chữ số 0. Mẫu 1000 có mấy chữ số 0 thì sau dấu phẩy có bấy nhiêu chữ số.', 'One 0 too many. Count the zeros in 1000: you need that many digits after the point.') }
            ],
            wrongFeedback: q('Mẫu 1000 có ba chữ số 0, nên sau dấu phẩy có ba chữ số. Viết thêm 0 vào trước 45 cho đủ.', '1000 has three zeros, so write three digits after the point. Put a 0 in front of 45 to make three.'),
            explain: q('45/1000 = 0,045.', '45/1000 = 0.045.') }
        ]
      },

      apply: {
        intro: q('Số thập phân có trên cân, thước dây, đồng hồ bấm giờ. Con thử dùng nhé.', 'Decimals are on scales, tape measures and stopwatches. Try these.'),
        questions: [
          { id: 'a-melon', type: 'mcq', kind: 'real-world',
            prompt: q('Con cần mua một quả nặng gần 2,5 kg nhất. Dưa hấu nặng 2,45 kg, bí ngô nặng 2,05 kg (giả sử). Con chọn quả nào?', 'You need the fruit whose mass is closest to 2.5 kg. The watermelon is 2.45 kg, the pumpkin 2.05 kg (assumed). Which one?'),
            options: [
              { text: q('Quả dưa hấu', 'The watermelon'), correct: true, feedback: q('Đúng. 2,5 = 2,50. Số 2,45 chỉ kém 5 phần trăm, còn 2,05 kém tới 45 phần trăm.', 'Yes. 2.5 = 2.50. 2.45 is only 5 hundredths less, while 2.05 is 45 hundredths less.') },
              { text: q('Quả bí ngô', 'The pumpkin'), feedback: q('2,05 khác 2,5. Chữ số 5 ở đây là 5 phần trăm, nên quả bí ngô chỉ nặng hơn 2 kg một chút.', '2.05 is not 2.5. Here the 5 means 5 hundredths, so the pumpkin is only a little over 2 kg.') },
              { text: q('Hai quả như nhau', 'Both the same'), feedback: q('Con viết 2,5 thành 2,50 rồi xem mỗi số còn cách bao xa.', 'Write 2.5 as 2.50, then see how far each number is from it.') }
            ],
            explain: q('Viết cùng số chữ số sau dấu phẩy: 2,45 và 2,05 so với 2,50. Số 2,45 gần hơn.', 'Use the same number of digits after the point: 2.45 and 2.05 against 2.50. 2.45 is closer.') },

          { id: 'a-height', type: 'numeric', kind: 'compute',
            prompt: q('Bạn Hà cao 1 m 35 cm. Viết chiều cao đó bằng mét.', 'Ha is 1 m 35 cm tall. Write that height in metres.'),
            answer: 1.35, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 1.035, feedback: q('35 phần nghìn mét chỉ là 3 cm rưỡi. Con nghĩ lại xem 1 cm là một phần mấy của mét.', '35 thousandths of a metre is only 3.5 cm. Think again: what part of a metre is 1 cm?') },
              { value: 13.5, feedback: q('Dấu phẩy phải đứng ngay sau số mét. Bạn Hà cao hơn 1 m một chút, không phải 13 m.', 'The point goes right after the metres. Ha is a bit over 1 m, not 13 m.') },
              { value: 135, feedback: q('135 là số xăng-ti-mét. Đề bài hỏi đơn vị mét.', '135 is the number of centimetres. The question asks for metres.') }
            ],
            wrongFeedback: q('1 cm = 0,01 m. Con đổi 35 cm ra mét trước, rồi ghép với 1 m.', '1 cm = 0.01 m. Change 35 cm into metres first, then join it to the 1 m.'),
            explain: q('1 m 35 cm = 1,35 m.', '1 m 35 cm = 1.35 m.') },

          { id: 'a-half', type: 'mcq', kind: 'connect',
            figure: { svg: picHalfCake, alt: q('Nửa cái bánh ghi 1/2, bên cạnh là dấu hỏi.', 'Half a cake marked 1/2, with a question mark beside it.') },
            prompt: q('Ở lớp 4 con đã học 1/2 cái bánh. Viết 1/2 thành số thập phân thì được số nào?', 'In grade 4 you met 1/2 of a cake. Which decimal is equal to 1/2?'),
            options: [
              { text: q('0,5', '0.5'), correct: true, feedback: q('Đúng rồi. 1/2 = 5/10 = 0,5, tức 5 trong 10 phần bằng nhau.', 'Yes! 1/2 = 5/10 = 0.5: 5 out of 10 equal parts.') },
              { text: q('1,2', '1.2'), feedback: q('Dấu phẩy không thay được gạch phân số. 1,2 còn lớn hơn 1 cái bánh.', 'The point does not replace the fraction bar. 1.2 is more than one whole cake.') },
              { text: q('0,2', '0.2'), feedback: q('0,2 là 2/10. Số 2 ở mẫu của 1/2 không phải chữ số sau dấu phẩy.', '0.2 is 2/10. The 2 under the bar in 1/2 is not a digit after the point.') }
            ],
            explain: q('Đổi về phân số thập phân trước: 1/2 = 5/10 = 0,5.', 'Turn it into a decimal fraction first: 1/2 = 5/10 = 0.5.') },

          { id: 'a-race', type: 'mcq', kind: 'real-world',
            prompt: q('Trong cuộc thi chạy, An về đích sau 9,8 giây, Bình sau 10,2 giây. Ai chạy nhanh hơn?', 'In a race, An finishes in 9.8 seconds and Binh in 10.2 seconds. Who is faster?'),
            options: [
              { text: q('An', 'An'), correct: true, feedback: q('Chính xác. 9,8 < 10,2 vì phần nguyên 9 < 10. An chạy ít thời gian hơn nên nhanh hơn.', 'Yes! 9.8 < 10.2 because 9 < 10. An took less time, so An is faster.') },
              { text: q('Bình', 'Binh'), feedback: q('10,2 giây là nhiều thời gian hơn. Chạy cùng quãng đường, ai tốn ít thời gian hơn thì nhanh hơn.', '10.2 seconds is more time. On the same track, less time means faster.') },
              { text: q('Không biết được', 'Cannot tell'), feedback: q('So phần nguyên trước, thấy 9 < 10. Phần nguyên đã khác nhau thì không cần nhìn phần thập phân.', 'Compare the whole parts first: 9 < 10. If they differ, the decimal part does not matter.') }
            ],
            explain: q('9,8 < 10,2 vì 9 < 10. Cùng một quãng đường, ai hết ít thời gian hơn thì chạy nhanh hơn.', '9.8 < 10.2 because 9 < 10. Over the same distance, less time means a faster run.') }
        ],
        mission: q('Con lấy thước dây đo chiều dài bàn học và chiều cao của con. Ghi lại bằng mét, ví dụ 1 m 20 cm là 1,2 m, rồi đọc to cho bố mẹ nghe.', 'Use a tape measure to measure your desk and your own height. Write them in metres, for example 1 m 20 cm is 1.2 m, and read them aloud to your parents.')
      },

      review: {
        cards: [
          { id: 'seven-hundredths', front: q('Vì sao 7/100 viết là 0,07 chứ không phải 0,7?', 'Why is 7/100 written 0.07 and not 0.7?'),
            back: q('Mẫu 100 có hai chữ số 0, nên sau dấu phẩy có hai chữ số. Còn 0,7 là 7/10.', '100 has two zeros, so there are two digits after the point. 0.7 is 7/10.'),
            figure: { svg: picSeven, alt: q('Hình vuông 100 ô tô 7 ô: 7/100.', 'A 100-square with 7 cells coloured: 7/100.') } },
          { id: 'place-names', front: q('Các hàng sau dấu phẩy tên là gì?', 'What are the places after the point called?'),
            back: q('Hàng phần mười, hàng phần trăm, rồi hàng phần nghìn.', 'Tenths, hundredths, then thousandths.') },
          { id: 'ten-make-one', front: q('Bao nhiêu phần trăm thì bằng 1 phần mười? Vì sao?', 'How many hundredths make 1 tenth? Why?'),
            back: q('10 phần trăm, vì 10 ô gộp lại thành 1 cột.', '10 hundredths, because 10 cells make 1 column.') },
          { id: 'read-245', front: q('Số 2,45 đọc thế nào bằng tiếng Việt và tiếng Anh?', 'How do you read 2,45 in Vietnamese and in English?'),
            back: q('Hai phẩy bốn mươi lăm. Tiếng Anh viết 2.45 và đọc two point four five.', 'Vietnamese says “two comma forty-five”. In English it is written 2.45: two point four five.') },
          { id: 'zeros-end', front: q('Vì sao 0,4 = 0,40?', 'Why is 0.4 = 0.40?'),
            back: q('4 phần mười bằng 40 phần trăm, cả hai đều tô cùng một phần hình vuông.', '4 tenths equal 40 hundredths: both colour the exact same part of the square.'),
            figure: { svg: picHalf, alt: q('4 cột và 40 ô tô bằng nhau.', '4 columns and 40 cells cover the same area.') } },
          { id: 'compare-myth', front: q('0,85 và 0,9, số nào lớn hơn? Vì sao?', 'Which is bigger, 0.85 or 0.9? Why?'),
            back: q('0,9 lớn hơn. Phần nguyên bằng nhau thì so hàng phần mười, thấy 8 < 9.', '0.9 is bigger. The whole parts are equal, so compare the tenths: 8 < 9.'),
            figure: { svg: picGridsCmp, alt: q('85 ô so với 90 ô.', '85 cells next to 90 cells.') } },
          { id: 'half-decimal', front: q('Đổi phân số như 3/5 sang số thập phân bằng cách nào?', 'How do you write a fraction like 3/5 as a decimal?'),
            back: q('Đưa về phân số thập phân có mẫu 10, 100 rồi viết: 3/5 = 6/10 = 0,6. Ví dụ 3/5 mét là 0,6 m, tức 6 dm.', 'Rewrite it over 10 or 100 first: 3/5 = 6/10 = 0.6. For example 3/5 of a metre is 0.6 m, that is 6 dm.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
