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
  function dn(x, y, vi, size, fill, anchor) { return rich(x, y, [[vi, fill || INK]], size, anchor); }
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
  var picHundredths = card(grid(20, 22, 156, 250) + frac(230, 84, 25, 100, 36, INK) + num(288, 112, '=', 38) +
    dn(344, 114, M.fromFraction(25, 100), 36, BLUE), 200);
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
    num(44, 136, '1 dm', 22, RED) + dn(200, 172, '1 dm = ' + M.fromFraction(1, 10) + ' m', 30), 214);
  var picDm = card(ruler(20, 18, 10, 36, 20, 'dm', 0) +
    '<path d="M20,38 L20,78 M56,38 L380,78" stroke="' + RED + '" stroke-width="2" stroke-dasharray="6 5"/>' +
    ruler(20, 80, 10, 36, 40, 'cm', 0, '#fb923c') + '<path d="M20,126 v8 h36 v-8" fill="none" stroke="' + RED + '" stroke-width="2.5"/>' +
    num(44, 158, '1 cm', 22, RED) + num(104, 74, '1 dm', 22, RED) + dn(200, 196, '1 cm = ' + M.fromFraction(1, 100) + ' m', 30), 236);
  var picTwoM = card(num(200, 38, '2 m 45 cm', 32) +
    M.tableSvg([2450], { y: 54, places: 2, noTens: true, noFaint: true, dx: 5, heads: ['', 'm', 'dm', 'cm', 'mm'] }) + dn(200, 210, '= ' + M.formatVi(2.45) + ' m', 30), 250);

  /* ---------- the place-value table ---------- */
  var picTable = card(M.tableSvg([2450], { y: 8, places: 2, noFaint: true, dx: 37 }) +
    '<path d="M51,138 v8 h124 v-8 M205,138 v8 h144 v-8" fill="none" stroke="' + MUTED + '" stroke-width="2.5"/>' +
    T(113, 174, 'phần nguyên', 'whole part', { size: 22, weight: 800, fill: W.ink }) +
    T(277, 174, 'phần thập phân', 'decimal part', { size: 22, weight: 800, fill: F.ink }), 214);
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
    })(), M.fromFraction(1, 1000), ['phần nghìn', 'a thousandth']), 262);
  var picTimes10 = card((function () {
    var cols = M.columns({}), c = {}, s = M.tableSvg([], { y: 78 });
    cols.forEach(function (k) { c[k.id] = k.x + k.w / 2; });
    [['thousandths', 'hundredths'], ['hundredths', 'tenths'], ['tenths', 'ones'], ['ones', 'tens']].forEach(function (p) {
      s += curved(c[p[0]], 74, c[p[1]] + 6, 74, 30, RED) + num((c[p[0]] + c[p[1]]) / 2, 34, '×10', 22, RED);
    });
    return s;
  })(), 148);
  var picRead = card(num(90, 100, '2', 84, W.ink) + M.sepSvg(146, 94, 7) + num(268, 100, '45', 84, F.ink) +
    '<path d="M88,118 v12 M148,118 v12 M276,118 v12" stroke="' + MUTED + '" stroke-width="2.5"/>' +
    T(86, 160, 'hai', 'two', { size: 24, weight: 800, fill: W.ink }) +
    T(152, 160, 'phẩy', 'point', { size: 24, weight: 800, fill: MUTED }) +
    T(280, 160, 'bốn mươi lăm', 'four five', { size: 24, weight: 800, fill: F.ink }), 200);

  /* ---------- myths and comparing ---------- */
  var picHalf = card(grid(30, 16, 130, 500, { mode: 'cols' }) + num(200, 96, '=', 46) + grid(240, 16, 130, 500) +
    dn(95, 184, M.fromFraction(5, 10), 32) + dn(305, 184, M.fromFraction(50, 100), 32), 224);
  var picWholeFirst = card(dn(104, 62, M.formatVi(9.125), 40, RED) + num(200, 62, '<', 44) + dn(296, 62, M.formatVi(12.5), 40, BLUE) +
    M.lineSvg(8000, 13000, { y: 146, major: 1000, labels: [8000, 9000, 10000, 11000, 12000, 13000],
      points: [{ th: 9125, color: RED }, { th: 12500, color: BLUE }] }), 200);
  var picTenthsCmp = card(M.tableSvg([250, 300], { y: 8, places: 2, hi: 'tenths', noFaint: true, dx: 37 }) + num(277, 226, '2 < 3', 30, RED), 240);
  function twoGrids(a, b, sign) {
    return grid(30, 16, 130, a) + num(200, 96, sign, 46) + grid(240, 16, 130, b) +
      dn(95, 184, M.fromThousandths(a).vi, 32) + dn(305, 184, M.fromThousandths(b).vi, 32);
  }
  var picGridsCmp = card(twoGrids(250, 300, '<'), 224);
  var picLine01 = card((function () {     // 0..1 in 10 equal parts; the part 0,2..0,3 zoomed below with its 10 hundredths
    var s = M.lineSvg(0, 1000, { y: 30, major: 100, labels: [0, 1000] });
    s += '<path d="M92,16 h36" stroke="' + RED + '" stroke-width="6" stroke-linecap="round"/>';
    s += '<path d="M92,44 L40,154 M128,44 L360,154" stroke="' + RED + '" stroke-width="2" stroke-dasharray="6 5"/>';
    s += M.lineSvg(200, 300, { x0: 40, x1: 360, y: 172, minor: 10, major: 100, points: [{ th: 250, color: RED }, { th: 300, color: BLUE }] });
    s += dn(40, 214, M.fromFraction(2, 10), 24, MUTED) + dn(360, 214, M.fromFraction(3, 10), 24, BLUE);
    s += dn(200, 116, M.fromFraction(25, 100), 28, RED) + '<path d="M200,150 v10" stroke="' + RED + '" stroke-width="2.5"/>';
    return s;
  })(), 250);
  var picDigits = card(twoGrids(125, 300, '<'), 224);

  /* check figure: 7 hundredths */
  var picSeven = card(grid(40, 20, 160, 70) + frac(300, 92, 7, 100, 40, INK), 200);

  /* ---------- summary map ---------- */
  var figMap = (function () {
    var H = 742, s = '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + H + '" fill="#f8fafc"/>';
    s += '<rect x="90" y="10" width="220" height="58" rx="29" fill="' + F.fill + '" stroke="' + F.ink + '" stroke-width="4"/>' + T(200, 36, 'Số thập phân', 'Decimals', { size: 24, weight: 800, fill: F.ink });
    function panel(y, hgt, title, inner, stroke) {
      return '<rect x="10" y="' + y + '" width="380" height="' + hgt + '" rx="16" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' +
        T(200, y + 30, title[0], title[1], { size: 22, weight: 800, fill: INK }) + inner;
    }
    var y = 80;
    s += panel(y, 160, ['Phân số thập phân', 'Decimal fractions'], grid(34, y + 66, 80, 250) + frac(190, y + 92, 25, 100, 30, INK) + num(244, y + 118, '=', 32) +
      dn(312, y + 116, M.fromFraction(25, 100), 32, BLUE), F.ink);
    y = 252;
    s += panel(y, 150, ['Phần nguyên, phần thập phân', 'Whole part, decimal part'], num(150, y + 122, '2', 64, W.ink) + M.sepSvg(186, y + 117, 6) + num(240, y + 122, '45', 64, F.ink), W.ink);
    y = 414;
    s += panel(y, 150, ['Thêm 0 ở cuối: không đổi', 'Zeros at the end: same value'], grid(28, y + 62, 76, 500, { mode: 'cols' }) + dn(150, y + 108, M.fromFraction(5, 10), 30) +
      num(200, y + 108, '=', 34) + grid(230, y + 62, 76, 500) + dn(350, y + 108, M.fromFraction(50, 100), 30), GREEN);
    y = 576;
    s += panel(y, 156, ['So từng hàng, từ trái sang', 'Compare place by place'], rich(200, y + 100, [['0,', INK], ['2', RED], ['5 < 0,', INK], ['3', RED]], 44), RED);
    return s + '</svg>';
  })();

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm5-decimals',
    version: 3,
    minutes: 30,
    summary: q('Vì sao 0,3 lại lớn hơn 0,25, dù 25 lớn hơn 3? Con sẽ hiểu phần mười, phần trăm, phần nghìn và cách so sánh số thập phân.', 'Why is 0.3 bigger than 0.25, even though 25 is bigger than 3? Learn tenths, hundredths, thousandths and how to compare decimals.'),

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
          { id: 'build-245', auto: true, text: q('Con tự tạo số 2,45 rồi xem cách đọc bằng tiếng Việt và tiếng Anh.', 'Make 2.45 yourself and look at how it is read in Vietnamese and in English.') },
          { id: 'compare', auto: true, text: q('Con chuyển sang “So sánh hai số” và chọn 0,25 và 0,3. Số nào lớn hơn? Vì sao?', 'Switch to “Compare two numbers” and choose 0.25 and 0.3. Which is bigger? Why?') }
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
            prompt: q('Số 3,07 đọc là gì?', 'How do you read 3,07 in Vietnamese?'),
            options: [
              { text: q('ba phẩy không bảy', 'three point zero seven'), correct: true, feedback: q('Chính xác. Chữ số 0 ngay sau dấu phẩy đọc là “không”, rồi đọc tiếp “bảy”.', 'Yes! The 0 right after the point is read “zero”, then “seven”.') },
              { text: q('ba phẩy bảy', 'three point seven'), feedback: q('Đó là số 3,7. Con quên đọc chữ số 0 ở hàng phần mười.', 'That is 3.7. You left out the 0 in the tenths place.') },
              { text: q('ba phẩy không không bảy', 'three point zero zero seven'), feedback: q('Đó là cách đọc 3,007, có ba chữ số sau dấu phẩy. Số 3,07 chỉ có hai.', 'That is how 3.007 is read, with three digits after the point. 3.07 has only two.') }
            ],
            explain: q('Mỗi chữ số 0 đứng ngay sau dấu phẩy đều đọc là “không”.', 'Every 0 right after the point is read “zero”.') } },
          { type: 'callout', kind: 'myth', text: q('**“0,5 và 0,50 khác nhau.”** Không đâu. 5 cột hay 50 ô đều là nửa hình vuông. Thêm 0 vào cuối phần thập phân, giá trị không đổi.', '**“0.5 and 0.50 are different.”** No. 5 columns or 50 cells are both half the square. A 0 at the end of the decimal part does not change the value.') },
          { type: 'figure', svg: picHalf,
            alt: q('Bên trái: hình vuông tô 5 cột, ghi 0,5. Bên phải: hình vuông tô 50 ô, ghi 0,50. Phần tô bằng nhau.', 'Left: 5 columns coloured, 0.5. Right: 50 cells coloured, 0.50. The same amount is coloured.') },
          { type: 'chain', title: q('So sánh hai số thập phân', 'Comparing two decimals'), items: [
            { svg: picWholeFirst, alt: q('9,125 < 12,5. Trên trục số từ 8 đến 13, chấm đỏ ở 9,125 nằm bên trái chấm xanh ở 12,5.', '9.125 < 12.5. On a number line from 8 to 13, the red dot at 9.125 is left of the blue dot at 12.5.'),
              text: q('So phần nguyên trước, thấy 9 < 12 nên 9,125 < 12,5.', 'Compare the whole parts first: 9 < 12, so 9.125 < 12.5.') },
            { svg: picTenthsCmp, alt: q('0,25 và 0,30 viết thẳng cột trong bảng hàng. Cột phần mười tô vàng: 2 < 3.', '0.25 and 0.30 lined up in the table. The tenths column is yellow: 2 < 3.'),
              text: q('Phần nguyên bằng nhau thì so hàng phần mười, thấy 2 < 3.', 'Same whole part? Compare the tenths: 2 < 3.') },
            { svg: picGridsCmp, alt: q('Hình vuông 0,25 tô 25 ô, hình vuông 0,3 tô 30 ô.', 'The 0.25 square has 25 cells coloured, the 0.3 square has 30.'),
              text: q('Nhìn hình sẽ thấy 0,3 tô 30 ô, nhiều hơn 25 ô của 0,25.', 'Look: 0.3 colours 30 cells, more than the 25 of 0.25.') },
            { svg: picLine01, alt: q('Trục số từ 0 đến 1 chia 10 phần bằng nhau. Chấm đỏ 0,25 nằm giữa 0,2 và 0,3; chấm xanh ở 0,3.', 'A number line from 0 to 1 in 10 equal parts. The red dot 0.25 is halfway between 0.2 and 0.3; the blue dot is at 0.3.'),
              text: q('Trên trục số, 0,3 nằm bên phải 0,25 nên lớn hơn.', 'On the number line 0.3 is to the right of 0.25, so it is bigger.') }
          ] },
          { type: 'check', question: { id: 'c-compare', type: 'mcq',
            prompt: q('Hai số 0,7 và 0,65, số nào lớn hơn?', 'Which is bigger, 0.7 or 0.65?'),
            options: [
              { text: q('0,7', '0.7'), correct: true, feedback: q('Giỏi lắm. Phần nguyên đều là 0, hàng phần mười 7 > 6, nên 0,7 lớn hơn.', 'Well done! Both whole parts are 0, and in the tenths 7 > 6, so 0.7 is bigger.') },
              { text: q('0,65', '0.65'), feedback: q('Con đang so 65 với 7 như số tự nhiên. Phải so hàng phần mười trước, thấy 6 < 7.', 'You compared 65 with 7 like whole numbers. Compare the tenths first: 6 < 7.') },
              { text: q('Hai số bằng nhau', 'They are equal'), feedback: q('Hai số có phần nguyên bằng nhau, nhưng hàng phần mười khác nhau: 7 và 6.', 'The whole parts are equal, but the tenths differ: 7 and 6.') }
            ],
            explain: q('So phần nguyên, rồi so lần lượt hàng phần mười, phần trăm…', 'Compare the whole parts, then the tenths, then the hundredths...') } },
          { type: 'callout', kind: 'myth', text: q('**“0,25 lớn hơn 0,3 vì 25 lớn hơn 3.”** Sai rồi. Phần nguyên bằng nhau thì so hàng phần mười trước, thấy 2 < 3 nên 0,25 < 0,3.', '**“0.25 is bigger than 0.3 because 25 is bigger than 3.”** Wrong. With the same whole part, compare the tenths first: 2 < 3, so 0.25 < 0.3.') },
          { type: 'callout', kind: 'tip', text: q('Có một mẹo nhỏ là thêm chữ số 0 vào cuối cho cùng số chữ số sau dấu phẩy, như 0,30 và 0,25. Lúc đó 30 > 25.', 'Tip: add zeros at the end so both numbers have the same number of digits after the point, like 0.30 and 0.25. Then 30 > 25.') },
          { type: 'callout', kind: 'myth', text: q('**“Số nào nhiều chữ số hơn thì lớn hơn.”** Điều này chỉ đúng với số tự nhiên. 0,125 có nhiều chữ số hơn nhưng vẫn bé hơn 0,3.', '**“The number with more digits is bigger.”** That only works for whole numbers. 0.125 has more digits but is still smaller than 0.3.') },
          { type: 'figure', svg: picDigits,
            alt: q('Hình vuông 0,125 tô 12 ô và 5 lát mỏng; hình vuông 0,3 tô 30 ô. 0,125 < 0,3.', 'The 0.125 square has 12 cells and 5 thin slices coloured; the 0.3 square has 30 cells. 0.125 < 0.3.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ Số thập phân gồm bốn ô. Phân số thập phân: 25/100 = 0,25. Phần nguyên, phần thập phân: 2,45. Thêm 0 ở cuối: 0,5 = 0,50. So từng hàng: 0,25 < 0,3 vì 2 < 3 ở hàng phần mười.', 'A map of decimals in four panels. Decimal fractions: 25/100 = 0.25. Whole part and decimal part: 2.45. Zeros at the end: 0.5 = 0.50. Compare place by place: 0.25 < 0.3 because 2 < 3 in the tenths.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picHundredths, alt: q('25 ô trong 100 ô: 25/100 = 0,25.', '25 cells of 100: 25/100 = 0.25.'), text: q('Phân số thập phân: 25/100 = 0,25.', 'Decimal fraction: 25/100 = 0.25.') },
          { svg: picTable, alt: q('Bảng hàng của 2,45.', 'The place-value table for 2.45.'), text: q('Phần nguyên, dấu phẩy, rồi phần thập phân.', 'Whole part, point, then the decimal part.') },
          { svg: picTimes10, alt: q('Mỗi hàng gấp 10 lần hàng bên phải.', 'Each place is 10 times the place on its right.'), text: q('Mỗi hàng gấp 10 lần hàng liền sau.', 'Each place is 10 times the next one.') },
          { svg: picRead, alt: q('2,45 đọc là hai phẩy bốn mươi lăm.', '2.45 is read two point four five.'), text: q('Đọc: hai phẩy bốn mươi lăm.', 'Say: two point four five.') },
          { svg: picHalf, alt: q('0,5 = 0,50 vì cùng là nửa hình vuông.', '0.5 = 0.50: the same half square.'), text: q('Thêm 0 ở cuối, giá trị không đổi.', 'Zeros at the end change nothing.') },
          { svg: picTenthsCmp, alt: q('0,25 < 0,3 vì ở hàng phần mười 2 < 3.', '0.25 < 0.3 because 2 < 3 in the tenths.'), text: q('So phần nguyên, rồi so từng hàng.', 'Compare whole parts, then place by place.') }
        ],
        links: [
          { lesson: 'm4-fractions', note: q('Ở lớp 4 con đã học phân số. Phân số có mẫu 10, 100, 1000 là phân số thập phân, viết gọn thành số thập phân được, ví dụ 1/2 = 5/10 = 0,5.', 'In grade 4 you learned fractions. Fractions over 10, 100, 1000 are decimal fractions and can be written as decimals: 1/2 = 5/10 = 0.5.') },
          { lesson: 'm4-big-numbers', note: q('Bảng hàng ở lớp 4 nay kéo dài sang bên phải dấu phẩy. Vẫn như cũ, 10 đơn vị của một hàng bằng 1 đơn vị của hàng liền trước.', 'The grade 4 place-value table now goes on past the point: 10 of a place still make 1 of the place on its left.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Nam nói: “0,25 lớn hơn 0,3 vì 25 lớn hơn 3.” Nam sai ở đâu?', 'Nam says: “0.25 is bigger than 0.3 because 25 is bigger than 3.” What is wrong?'),
            options: [
              { text: q('Nam so 25 với 3, quên so từng hàng', 'Nam compared 25 with 3, not place by place'), correct: true, feedback: q('Đúng. Phải so hàng phần mười trước, thấy 2 < 3 nên 0,25 < 0,3.', 'Yes! Compare the tenths first: 2 < 3, so 0.25 < 0.3.') },
              { text: q('Nam đúng, vì 25 lớn hơn 3', 'Nam is right: 25 is bigger than 3'), feedback: q('25 > 3 chỉ đúng với số tự nhiên. Chữ số 2 trong 0,25 là 2 phần mười, còn 3 trong 0,3 là 3 phần mười.', '25 > 3 is true for whole numbers. The 2 in 0.25 means 2 tenths; the 3 in 0.3 means 3 tenths.') },
              { text: q('Hai số bằng nhau vì phần nguyên đều là 0', 'They are equal: both whole parts are 0'), feedback: q('Phần nguyên bằng nhau mới là bước đầu. Còn phải so tiếp hàng phần mười.', 'Equal whole parts are only the first step. Next, compare the tenths.') }
            ],
            explain: q('So phần nguyên trước, rồi so lần lượt từng hàng sau dấu phẩy.', 'Compare the whole parts first, then each place after the point in turn.') },

          { id: 'p-zero-end', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu viết thêm chữ số 0 vào cuối 4,7 để được 4,70 thì giá trị thay đổi thế nào?', 'If you write a 0 at the end of 4.7 to get 4.70, how does the value change?'),
            options: [
              { text: q('Không đổi', 'It stays the same'), correct: true, feedback: q('Đúng rồi. 4,70 là 4 và 70 phần trăm, mà 70 phần trăm bằng 7 phần mười.', 'Right. 4.70 is 4 and 70 hundredths, and 70 hundredths are 7 tenths.') },
              { text: q('Gấp 10 lần', '10 times bigger'), feedback: q('Thêm 0 vào cuối số tự nhiên mới gấp 10 lần, như 47 thành 470. Ở phần thập phân thì không.', 'A 0 at the end of a whole number makes it 10 times bigger, like 47 to 470. Not in the decimal part.') },
              { text: q('Lớn hơn một chút', 'A little bigger'), feedback: q('Chữ số 0 thêm vào là 0 phần trăm, nên không thêm được chút nào.', 'The new 0 is 0 hundredths: it adds nothing at all.') }
            ],
            explain: q('Thêm hay bớt chữ số 0 ở tận cùng bên phải phần thập phân thì giá trị không đổi.', 'Adding or removing zeros at the right end of the decimal part keeps the value.') },

          { id: 'p-zero-inside', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu chèn chữ số 0 ngay sau dấu phẩy, 0,5 thành 0,05, thì số đó thế nào?', 'If you put a 0 right after the point, 0.5 becomes 0.05. What happens to the number?'),
            options: [
              { text: q('Bé đi 10 lần', '10 times smaller'), correct: true, feedback: q('Đúng. 0,5 là 5 phần mười, còn 0,05 chỉ là 5 phần trăm.', 'Yes! 0.5 is 5 tenths, but 0.05 is only 5 hundredths.') },
              { text: q('Không đổi, vì chỉ thêm số 0', 'Same: only a 0 was added'), feedback: q('Chữ số 0 chen vào giữa đẩy chữ số 5 sang hàng phần trăm. Chỉ chữ số 0 ở tận cùng bên phải mới không làm đổi giá trị.', 'This 0 pushes the 5 into the hundredths place. Only zeros at the right end keep the value.') },
              { text: q('Lớn gấp 10 lần', '10 times bigger'), feedback: q('Chữ số 5 lùi sang hàng nhỏ hơn, nên số bé đi chứ không lớn lên.', 'The 5 moved to a lower place, so the number got smaller, not bigger.') }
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
            prompt: q('Số 5,08 đọc là gì?', 'How do you read 5,08 in Vietnamese?'),
            options: [
              { text: q('năm phẩy không tám', 'five point zero eight'), correct: true, feedback: q('Đúng rồi. Chữ số 0 ở hàng phần mười đọc là “không”, rồi đọc “tám”.', 'Right. The 0 in the tenths place is read “zero”, then “eight”.') },
              { text: q('năm phẩy tám', 'five point eight'), feedback: q('Đó là số 5,8. Con bỏ mất chữ số 0 ở hàng phần mười.', 'That is 5.8. You dropped the 0 in the tenths place.') },
              { text: q('năm phẩy không không tám', 'five point zero zero eight'), feedback: q('Đó là cách đọc 5,008. Số 5,08 chỉ có hai chữ số sau dấu phẩy.', 'That is 5.008. 5.08 has only two digits after the point.') }
            ],
            explain: q('Đọc phần nguyên, đọc “phẩy”, rồi đọc phần thập phân; chữ số 0 ngay sau dấu phẩy đọc là “không”.', 'Read the whole part, say “point”, then the decimal part; a 0 right after the point is read “zero”.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Xếp các số từ bé đến lớn.', 'Put the numbers in order from smallest to biggest.'),
            items: [
              { text: q('0,125', '0.125') },
              { text: q('0,25', '0.25') },
              { text: q('0,3', '0.3') },
              { text: q('0,5', '0.5') },
              { text: q('1,05', '1.05') }
            ],
            wrongFeedback: q('Con đừng nhìn số chữ số. Hãy so phần nguyên trước, rồi so hàng phần mười: 1, 2, 3, 5.', 'Do not count digits. Compare the whole parts first, then the tenths: 1, 2, 3, 5.'),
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
              { value: 0.0045, feedback: q('Con viết thừa một chữ số 0. Sau dấu phẩy chỉ có ba chữ số: 0, 4, 5.', 'One 0 too many. There are only three digits after the point: 0, 4, 5.') }
            ],
            wrongFeedback: q('Mẫu 1000 có ba chữ số 0, nên sau dấu phẩy có ba chữ số. Viết thêm 0 vào trước 45 cho đủ.', '1000 has three zeros, so write three digits after the point. Put a 0 in front of 45 to make three.'),
            explain: q('45/1000 = 0,045.', '45/1000 = 0.045.') }
        ]
      },

      apply: {
        intro: q('Số thập phân có trên cân, thước dây, đồng hồ bấm giờ. Con thử dùng nhé.', 'Decimals are on scales, tape measures and stopwatches. Try these.'),
        questions: [
          { id: 'a-melon', type: 'mcq', kind: 'real-world',
            prompt: q('Quả dưa hấu nặng 2,4 kg, quả bí nặng 2,35 kg. Quả nào nặng hơn?', 'A watermelon weighs 2.4 kg and a pumpkin 2.35 kg. Which is heavier?'),
            options: [
              { text: q('Quả dưa hấu', 'The watermelon'), correct: true, feedback: q('Đúng. Phần nguyên đều là 2, hàng phần mười 4 > 3, nên 2,4 kg nặng hơn.', 'Yes! Both whole parts are 2, and in the tenths 4 > 3, so 2.4 kg is heavier.') },
              { text: q('Quả bí', 'The pumpkin'), feedback: q('Con đang so 35 với 4 như số tự nhiên. Phải so hàng phần mười trước, thấy 3 < 4.', 'You compared 35 with 4 like whole numbers. Compare the tenths: 3 < 4.') },
              { text: q('Hai quả nặng bằng nhau', 'They weigh the same'), feedback: q('Phần nguyên bằng nhau, nhưng hàng phần mười khác nhau: 4 và 3.', 'The whole parts match, but the tenths differ: 4 and 3.') }
            ],
            explain: q('2,4 = 2,40 > 2,35.', '2.4 = 2.40 > 2.35.') },

          { id: 'a-height', type: 'numeric', kind: 'compute',
            prompt: q('Bạn Hà cao 1 m 35 cm. Viết chiều cao đó bằng mét.', 'Ha is 1 m 35 cm tall. Write that height in metres.'),
            answer: 1.35, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 1.035, feedback: q('35 cm là 35 phần trăm mét, nên sau dấu phẩy chỉ có hai chữ số là 1,35.', '35 cm is 35 hundredths of a metre: two digits after the point, 1.35.') },
              { value: 13.5, feedback: q('Dấu phẩy phải đứng ngay sau số mét. Bạn Hà cao hơn 1 m một chút, không phải 13 m.', 'The point goes right after the metres. Ha is a bit over 1 m, not 13 m.') },
              { value: 135, feedback: q('135 là số xăng-ti-mét. Đề bài hỏi đơn vị mét.', '135 is the number of centimetres. The question asks for metres.') }
            ],
            wrongFeedback: q('1 cm = 0,01 m, nên 35 cm = 0,35 m. Cộng với 1 m.', '1 cm = 0.01 m, so 35 cm = 0.35 m. Add the 1 m.'),
            explain: q('1 m 35 cm = 1,35 m.', '1 m 35 cm = 1.35 m.') },

          { id: 'a-half', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 396\" role=\"img\" aria-label=\"Sơ đồ nối phân số 1/2 = 5/10 lớp 4 với số thập phân 0,5 lớp 5\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Lớp 4: Phân số thập phân</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Gr 4: Decimal fraction</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">1/2 = 5/10</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">Đưa mẫu về 10 phần bằng nhau</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">Rewrite over 10 equal parts</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Lớp 5: Số thập phân</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Gr 5: Decimal number</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"24\">5/10 = 0,5</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"341\" font-size=\"22\">Chữ số 5 ở hàng phần mười</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"364\" font-size=\"18\">Digit 5 sits in tenths place</text></g></svg>", alt: {"vi":"Đổi 1/2 thành phân số thập phân 5/10 rồi viết thành số thập phân 0,5.","en":"Convert 1/2 into the decimal fraction 5/10, which writes as 0.5."} },
            prompt: q('Ở lớp 4 con đã học 1/2 cái bánh, và 1/2 = 5/10. Vậy 1/2 viết thành số thập phân là gì?', 'In grade 4 you met 1/2 of a cake, and 1/2 = 5/10. So what is 1/2 as a decimal?'),
            options: [
              { text: q('0,5', '0.5'), correct: true, feedback: q('Đúng rồi. 1/2 = 5/10 = 0,5, tức 5 cột của hình vuông.', 'Yes! 1/2 = 5/10 = 0.5: 5 columns of the square.') },
              { text: q('1,2', '1.2'), feedback: q('Dấu phẩy không thay được gạch phân số. 1,2 còn lớn hơn 1 cái bánh.', 'The point does not replace the fraction bar. 1.2 is more than one whole cake.') },
              { text: q('0,2', '0.2'), feedback: q('0,2 là 2/10. Số 2 ở mẫu của 1/2 không phải chữ số sau dấu phẩy.', '0.2 is 2/10. The 2 under the bar in 1/2 is not a digit after the point.') }
            ],
            explain: q('Đổi về phân số thập phân trước: 1/2 = 5/10 = 0,5.', 'Turn it into a decimal fraction first: 1/2 = 5/10 = 0.5.') },

          { id: 'a-race', type: 'mcq', kind: 'real-world',
            prompt: q('Trong cuộc thi chạy, An về đích sau 9,8 giây, Bình sau 10,2 giây. Ai chạy nhanh hơn?', 'In a race, An finishes in 9.8 seconds and Binh in 10.2 seconds. Who is faster?'),
            options: [
              { text: q('An', 'An'), correct: true, feedback: q('Chính xác. 9,8 < 10,2 vì phần nguyên 9 < 10. An chạy ít thời gian hơn nên nhanh hơn.', 'Yes! 9.8 < 10.2 because 9 < 10. An took less time, so An is faster.') },
              { text: q('Bình', 'Binh'), feedback: q('10,2 giây là nhiều thời gian hơn. Chạy cùng quãng đường, ai tốn ít thời gian hơn thì nhanh hơn.', '10.2 seconds is more time. On the same track, less time means faster.') },
              { text: q('Không biết, vì 8 lớn hơn 2', 'Cannot tell: 8 is bigger than 2'), feedback: q('So phần nguyên trước, thấy 9 < 10. Phần nguyên đã khác nhau thì không cần nhìn phần thập phân.', 'Compare the whole parts first: 9 < 10. If they differ, the decimal part does not matter.') }
            ],
            explain: q('Phần nguyên khác nhau thì số nào có phần nguyên lớn hơn là số lớn hơn.', 'If the whole parts differ, the bigger whole part wins.') }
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
            back: q('Hai phẩy bốn mươi lăm. Tiếng Anh viết 2.45 và đọc two point four five.', 'Hai phay bon muoi lam. In English it is written 2.45: two point four five.') },
          { id: 'zeros-end', front: q('Vì sao 0,5 = 0,50?', 'Why is 0.5 = 0.50?'),
            back: q('5 phần mười bằng 50 phần trăm, cả hai đều tô nửa hình vuông.', '5 tenths equal 50 hundredths: both colour half the square.'),
            figure: { svg: picHalf, alt: q('5 cột và 50 ô tô bằng nhau.', '5 columns and 50 cells cover the same area.') } },
          { id: 'compare-myth', front: q('0,25 và 0,3, số nào lớn hơn? Vì sao?', 'Which is bigger, 0.25 or 0.3? Why?'),
            back: q('0,3 lớn hơn. Phần nguyên bằng nhau thì so hàng phần mười, thấy 2 < 3.', '0.3 is bigger. The whole parts are equal, so compare the tenths: 2 < 3.'),
            figure: { svg: picGridsCmp, alt: q('25 ô so với 30 ô.', '25 cells next to 30 cells.') } },
          { id: 'half-decimal', front: q('Phân số 1/2 viết thành số thập phân thế nào? Cho ví dụ.', 'How do you write 1/2 as a decimal? Give an example.'),
            back: q('1/2 = 5/10 = 0,5. Ví dụ nửa mét là 0,5 m, tức 5 dm.', '1/2 = 5/10 = 0.5. For example half a metre is 0.5 m, that is 5 dm.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
