/* [Opus] m5-decimals widgets: "decimal-board" = a place-value table for decimals (tens, ones | comma | tenths, hundredths,
 * thousandths) with +/- buttons in every place (10 of a place carry into 1 of the place on its left, and borrow back),
 * a 100-square (1 whole = 10 columns = 100 cells, a cell = 10 thousandths) coloured to match the number,
 * the number written the Vietnamese way (2,45) and the English way (2.45), read aloud in both languages,
 * and a "compare two numbers" mode: the child guesses first (A, B or equal), then sees the table, the number line and the reason.
 * Only the first guess of a pair counts. After a wrong guess two pairs in a row must be right; the answers go B, A, equal, B, A, equal...
 * so pressing one button all the time, or the three buttons in turn, never gets two in a row.
 * The widget works in WHOLE THOUSANDTHS (2,45 is 2450) so 0,1 + 0,2 never turns into 0,30000000000000004.
 * Pure model: KL.widgets['m5-decimals/decimal-board'].model (no DOM; the string pictures are used by lesson.js too).
 *
 * Reading rules (SGK Toán 5): read the whole part, then "phẩy", then the decimal part like a whole number;
 * every 0 right after the comma is read "không": 2,45 = hai phẩy bốn mươi lăm; 0,07 = không phẩy không bảy;
 * 8,105 = tám phẩy một trăm linh năm. English reads the digits after the point one by one: 2.45 = two point four five.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var MAX = 99999;                       // 99,999 in thousandths
  /* the 5 places, left to right as written; th = value of 1 in that place, in thousandths */
  var PLACES = [
    { id: 'tens',        th: 10000, pow: 1,  vi: 'chục',      en: 'tens',        one: { vi: '1 chục', en: '1 ten' } },
    { id: 'ones',        th: 1000,  pow: 0,  vi: 'đơn vị',    en: 'ones',        one: { vi: '1 đơn vị', en: '1 one' } },
    { id: 'tenths',      th: 100,   pow: -1, vi: 'phần mười', en: 'tenths',      one: { vi: '1 phần mười', en: '1 tenth' } },
    { id: 'hundredths',  th: 10,    pow: -2, vi: 'phần trăm', en: 'hundredths',  one: { vi: '1 phần trăm', en: '1 hundredth' } },
    { id: 'thousandths', th: 1,     pow: -3, vi: 'phần nghìn', en: 'thousandths', one: { vi: '1 phần nghìn', en: '1 thousandth' } }
  ];
  var WHOLE = { fill: '#ffedd5', ink: '#c2410c' };     // whole part: orange (as the ones period in m4-big-numbers)
  var FRAC = { fill: '#dbeafe', ink: '#1d4ed8' };      // decimal part: blue
  var CELL = '#60a5fa', SLIVER = '#1d4ed8', HI = '#fde047', INK = '#1e293b', LINE = '#94a3b8', MUTED = '#64748b';

  /* ---------- reading whole numbers (copied from m4-big-numbers: same SGK rules) ---------- */
  var U_VI = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  var ONES_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
    'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var TENS_EN = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  function tripleVi(n, full) {
    var h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, u = n % 10, w = [];
    var said = h > 0 || full;
    if (said) w.push(U_VI[h], 'trăm');
    if (t === 0) {
      if (u > 0) { if (said) w.push('linh'); w.push(U_VI[u]); }
    } else if (t === 1) {
      w.push('mười');
      if (u === 5) w.push('lăm'); else if (u > 0) w.push(U_VI[u]);
    } else {
      w.push(U_VI[t], 'mươi');
      if (u === 1) w.push('mốt'); else if (u === 4) w.push('tư'); else if (u === 5) w.push('lăm'); else if (u > 0) w.push(U_VI[u]);
    }
    return w.join(' ');
  }
  function tripleEn(n) {
    var h = Math.floor(n / 100), r = n % 100, w = [];
    if (h) w.push(ONES_EN[h] + ' hundred');
    if (r) w.push(r < 20 ? ONES_EN[r] : TENS_EN[Math.floor(r / 10)] + (r % 10 ? '-' + ONES_EN[r % 10] : ''));
    return w.join(' ');
  }
  function intVi(n) {      // 0 .. 999 999 999
    if (n === 0) return 'không';
    var p = [Math.floor(n / 1000000), Math.floor(n / 1000) % 1000, n % 1000], names = ['triệu', 'nghìn', ''], out = [], started = false;
    for (var i = 0; i < 3; i++) {
      if (p[i] === 0) continue;
      out.push(tripleVi(p[i], started) + (names[i] ? ' ' + names[i] : ''));
      started = true;
    }
    return out.join(' ');
  }
  function intEn(n) {
    if (n === 0) return 'zero';
    var p = [Math.floor(n / 1000000), Math.floor(n / 1000) % 1000, n % 1000], names = [' million', ' thousand', ''], out = [];
    for (var i = 0; i < 3; i++) if (p[i]) out.push(tripleEn(p[i]) + names[i]);
    return out.join(' ');
  }

  /* ---------- decimals as strings: exact, no floating point ---------- */
  function group(intStr) {               // "10000" -> "10 000" (SGK: a space between groups of three)
    var s = intStr, out = '';
    while (s.length > 3) { out = ' ' + s.slice(-3) + out; s = s.slice(0, -3); }
    return s + out;
  }
  /** Split '2,45' / '2.45' / '10 000,5' / 2.45 into { neg, int: '2', frac: '45' } (int without leading zeros). */
  function parts(x) {
    var s;
    if (typeof x === 'number') {
      if (!isFinite(x)) throw new Error('m5-decimals: not a number: ' + x);
      s = String(Number(x.toPrecision(15)));               // 0.1 + 0.2 -> "0.3"
      if (/e/i.test(s)) s = Math.abs(x) < 1 ? x.toFixed(12) : BigInt(Math.round(x)).toString();   // toFixed(0) gives "1e+21" from 1e21 up
    } else s = String(x);
    s = s.replace(/[\s  ]/g, '').replace(/−/g, '-');
    var neg = s.charAt(0) === '-';
    if (neg || s.charAt(0) === '+') s = s.slice(1);
    var m = /^(\d*)(?:[.,](\d*))?$/.exec(s);
    if (!m || (m[1] === '' && !m[2])) throw new Error('m5-decimals: not a decimal: ' + x);
    var int = m[1].replace(/^0+(?=\d)/, '') || '0';
    return { neg: neg, int: int, frac: m[2] || '', hasSep: m[2] !== undefined && /[.,]/.test(s) };
  }
  /** Add 1 to a string of digits: "199" -> "200", "99" -> "100". */
  function inc(d) {
    var a = d.split(''), i = a.length - 1;
    while (i >= 0 && a[i] === '9') { a[i] = '0'; i--; }
    if (i < 0) a.unshift('1'); else a[i] = String(+a[i] + 1);
    return a.join('');
  }
  /** Round p to `places` digits after the comma (half up), or trim trailing zeros when places is undefined. */
  function fix(p, places) {
    var int = p.int, frac = p.frac;
    if (places == null) frac = frac.replace(/0+$/, '');
    else if (frac.length <= places) while (frac.length < places) frac += '0';
    else {
      var up = frac.charAt(places) >= '5', d = int + frac.slice(0, places);
      if (up) d = inc(d);
      while (d.length < places + 1) d = '0' + d;
      int = d.slice(0, d.length - places).replace(/^0+(?=\d)/, '');
      frac = d.slice(d.length - places);
    }
    var zero = /^0*$/.test(int + frac);
    return { neg: p.neg && !zero, int: int, frac: frac };
  }
  function write(p, sep) { return (p.neg ? '-' : '') + group(p.int) + (p.frac ? sep + p.frac : ''); }
  function digitsVi(d) { return d.split('').map(function (c) { return U_VI[+c]; }).join(' '); }
  function digitsEn(d) { return d.split('').map(function (c) { return ONES_EN[+c]; }).join(' '); }

  /* ---------- pictures (STRING markup, used by the widget and by lesson.js) ---------- */
  function r1(v) { return Math.round(v * 10) / 10; }
  /** One whole as a square of 10 columns x 10 rows. th = how much is coloured, in thousandths of the square (0..1000).
   *  Colouring goes column by column (a column = 1 tenth), top to bottom (a cell = 1 hundredth); the thousandths left over
   *  colour thin slices of the next cell (a slice = 1/10 of a cell).
   *  o.mode: 'cells' (default: every coloured hundredth is <rect class="cell on">, every slice <rect class="thou">),
   *          'cols'  (only column lines; every coloured tenth is <rect class="col on">; th must be a multiple of 100),
   *          'solid' (one full square, <rect class="whole">, with its grid).
   *  o.fill, o.outline (red outline on cell [col,row]). */
  function gridSvg(x, y, size, th, o) {
    o = o || {};
    var c = size / 10, s = '<g class="unit-sq">', fill = o.fill || CELL, mode = o.mode || 'cells', i;
    th = Math.max(0, Math.min(1000, Math.round(th)));
    s += '<rect x="' + x + '" y="' + y + '" width="' + size + '" height="' + size + '" fill="#ffffff"/>';
    if (mode === 'solid') s += '<rect class="whole" x="' + x + '" y="' + y + '" width="' + size + '" height="' + size + '" fill="' + fill + '"/>';
    else if (mode === 'cols') {
      for (i = 0; i < Math.floor(th / 100); i++) s += '<rect class="col on" x="' + r1(x + i * c) + '" y="' + y + '" width="' + r1(c) + '" height="' + size + '" fill="' + fill + '"/>';
    } else {
      var k = Math.floor(th / 10), t = th % 10;
      for (i = 0; i < k; i++) s += '<rect class="cell on" x="' + r1(x + Math.floor(i / 10) * c) + '" y="' + r1(y + (i % 10) * c) + '" width="' + r1(c) + '" height="' + r1(c) + '" fill="' + fill + '"/>';
      for (i = 0; i < t; i++) s += '<rect class="thou" x="' + r1(x + Math.floor(k / 10) * c + i * c / 10) + '" y="' + r1(y + (k % 10) * c) + '" width="' + r1(c / 10) + '" height="' + r1(c) + '" fill="' + SLIVER + '"/>';
    }
    var thin = size < 60 ? 0.5 : 1, d = '';
    for (i = 1; i < 10; i++) {
      d += 'M' + r1(x + i * c) + ',' + y + ' v' + size + ' ';
      if (mode !== 'cols') d += 'M' + x + ',' + r1(y + i * c) + ' h' + size + ' ';
    }
    s += '<path d="' + d + '" stroke="' + (mode === 'solid' ? '#1e3a8a' : LINE) + '" stroke-width="' + thin + '" fill="none"/>';
    if (mode !== 'cols' && size >= 60) {      // the column (tenth) borders a little stronger
      d = '';
      for (i = 1; i < 10; i++) d += 'M' + r1(x + i * c) + ',' + y + ' v' + size + ' ';
      s += '<path d="' + d + '" stroke="#64748b" stroke-width="1.6" fill="none"/>';
    }
    if (o.outline) s += '<rect x="' + r1(x + o.outline[0] * c) + '" y="' + r1(y + o.outline[1] * c) + '" width="' + r1(c) + '" height="' + r1(c) + '" fill="none" stroke="#dc2626" stroke-width="3"/>';
    s += '<rect x="' + x + '" y="' + y + '" width="' + size + '" height="' + size + '" fill="none" stroke="' + INK + '" stroke-width="' + (size < 60 ? 2 : 3) + '"/>';
    return s + '</g>';
  }
  /** The decimal separator as a shape: a round dot, plus a tail that only the Vietnamese view shows (class "vi").
   *  Vietnamese and bilingual views see a comma, the English view sees a point. */
  function sepSvg(cx, cy, r) {
    return '<g class="sep"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + INK + '"/>' +
      '<path class="vi" d="M' + r1(cx + r * 0.75) + ',' + cy + ' Q' + r1(cx + r * 0.9) + ',' + r1(cy + r * 2.4) + ' ' + r1(cx - r * 1.2) + ',' + r1(cy + r * 3.4) + '" fill="none" stroke="' + INK + '" stroke-width="' + r1(r * 0.95) + '" stroke-linecap="round"/></g>';
  }
  function fracHead(cx, y, den, size, fill) {    // a stacked 1/den
    var w = String(den).length * size * 0.62 + 6;
    return '<text x="' + cx + '" y="' + (y + size) + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="' + fill + '">1</text>' +
      '<path d="M' + r1(cx - w / 2) + ',' + r1(y + size + 6) + ' h' + r1(w) + '" stroke="' + fill + '" stroke-width="2.5"/>' +
      '<text x="' + cx + '" y="' + r1(y + 2 * size + 8) + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="' + fill + '">' + den + '</text>';
  }
  /* column layout of the table, left to right: [label?] tens, ones, sep, tenths, hundredths, thousandths */
  function columns(o) {
    var lab = o.labels ? 34 : 0, x = (o.labels ? 6 : 12) + (o.dx || 0), w = o.labels ? [56, 60, 24, 72, 72, 72] : [64, 64, 26, 74, 74, 74], out = [];
    x += lab;
    ['tens', 'ones', 'sep', 'tenths', 'hundredths', 'thousandths'].forEach(function (id, i) { out.push({ id: id, x: x, w: w[i] }); x += w[i]; });
    return out;
  }
  /** The place-value table. rows = list of numbers in thousandths (one table row each).
   *  o: { y=0, hi: place id to highlight (yellow column), places: decimal digits shown (0..3, default 3; digits past the
   *  number's last non-zero decimal digit are drawn light grey: they can be dropped), labels: ['A','B'] row labels,
   *  heads: custom header strings for [tens, ones, tenths, hundredths, thousandths] (default 10, 1, 1/10, 1/100, 1/1000),
   *  showTens: force the tens digit (default: only when the number reaches 10), noTens: leave the tens column out,
   *  noFaint: leave unused decimal columns out, dx: shift the whole table right }.
   *  Height: 60 + 62 per row. Digits are <text class="dg" data-place>, body cells <rect class="cellb" data-place>. */
  function tableSvg(rows, o) {
    o = o || {};
    var y = o.y || 0, cols = columns(o), s = '', places = o.places == null ? 3 : o.places, HEAD = 60, ROW = 62;
    var heads = o.heads || ['10', '1', 1, 2, 3];
    cols.forEach(function (c) {
      if (c.id === 'sep' || (c.id === 'tens' && o.noTens)) return;
      var whole = c.id === 'tens' || c.id === 'ones', pal = whole ? WHOLE : FRAC, hi = o.hi === c.id;
      var pl = PLACES.filter(function (p) { return p.id === c.id; })[0], k = PLACES.indexOf(pl);
      if (!whole && k - 1 > places) {   // a decimal column not used by this table: drawn faint
        if (o.noFaint) return;
        s += '<rect x="' + c.x + '" y="' + y + '" width="' + c.w + '" height="' + (HEAD + ROW * rows.length) + '" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/>';
        return;
      }
      s += '<rect class="head" data-place="' + c.id + '" x="' + c.x + '" y="' + y + '" width="' + c.w + '" height="' + HEAD + '" fill="' + pal.fill + '" stroke="' + pal.ink + '" stroke-width="2.5"/>';
      var hd = heads[k];
      if (typeof hd === 'number') s += fracHead(c.x + c.w / 2, y + 2, Math.pow(10, hd), 23, pal.ink);
      else s += '<text x="' + (c.x + c.w / 2) + '" y="' + (y + 40) + '" text-anchor="middle" font-size="' + (hd.length > 3 ? 23 : 28) + '" font-weight="800" fill="' + pal.ink + '">' + hd + '</text>';
      rows.forEach(function (n, ri) {
        var ry = y + HEAD + ri * ROW, d = Math.floor(n / pl.th) % 10;
        s += '<rect class="cellb" data-place="' + c.id + '" x="' + c.x + '" y="' + ry + '" width="' + c.w + '" height="' + ROW + '" fill="' + (hi ? HI : '#ffffff') + '" stroke="' + pal.ink + '" stroke-width="' + (hi ? 4 : 2.5) + '"/>';
        var show = c.id === 'tens' ? (n >= 10000 || o.showTens) : true;
        if (show) {
          var last = model.lastPlace(n), faint = (!whole && k - 1 > last) || (c.id === 'tens' && d === 0);     // a trailing zero, or a leading 0 shown only to line up
          s += '<text class="dg" data-place="' + c.id + '" x="' + (c.x + c.w / 2) + '" y="' + (ry + 46) + '" text-anchor="middle" font-size="40" font-weight="800" fill="' + (faint ? '#94a3b8' : INK) + '">' + d + '</text>';
        }
      });
    });
    var sep = cols[2];
    rows.forEach(function (n, ri) {
      var ry = y + HEAD + ri * ROW;
      s += sepSvg(sep.x + sep.w / 2, ry + 42, 4.5);
      if (o.labels) s += '<text x="' + (cols[0].x - 18) + '" y="' + (ry + 42) + '" text-anchor="middle" font-size="26" font-weight="800" fill="' + MUTED + '">' + o.labels[ri] + '</text>';
    });
    return s;
  }
  /** A number line from a to b (thousandths). o: { x0=20, x1=380, y, minor, major (thousandths between ticks),
   *  labels: list of thousandths to label (only whole numbers are labelled here: digits are the same in both languages),
   *  points: [{ th, color, text }] (dots, with a short label above) }. Every tick is <path class="tick">. */
  function lineSvg(a, b, o) {
    var x0 = o.x0 == null ? 20 : o.x0, x1 = o.x1 == null ? 380 : o.x1, y = o.y, s = '';
    function X(v) { return x0 + (v - a) * (x1 - x0) / (b - a); }
    s += '<path d="M' + x0 + ',' + y + ' H' + x1 + '" stroke="' + INK + '" stroke-width="3"/>';
    var v;
    if (o.minor) for (v = a; v <= b; v += o.minor) if (!o.major || (v - a) % o.major !== 0) s += '<path class="tick minor" d="M' + r1(X(v)) + ',' + (y - 6) + ' v12" stroke="' + MUTED + '" stroke-width="1.5"/>';
    if (o.major) for (v = a; v <= b; v += o.major) s += '<path class="tick major" d="M' + r1(X(v)) + ',' + (y - 11) + ' v22" stroke="' + INK + '" stroke-width="2.5"/>';
    (o.labels || []).forEach(function (t) {
      s += '<text x="' + r1(X(t)) + '" y="' + (y + 36) + '" text-anchor="middle" font-size="23" font-weight="800" fill="' + INK + '">' + group(String(t / 1000)) + '</text>';
    });
    (o.points || []).forEach(function (p, i) {
      var px = r1(X(p.th)), ly = y - 22 - (p.up || 0);
      s += '<circle class="pt" cx="' + px + '" cy="' + y + '" r="8" fill="' + p.color + '" stroke="#ffffff" stroke-width="2"/>';
      if (p.text) s += '<text x="' + r1(px + (p.dx || 0)) + '" y="' + ly + '" text-anchor="middle" font-size="24" font-weight="800" fill="' + p.color + '">' + p.text + '</text>';
    });
    return s;
  }

  var model = {
    MAX: MAX,
    PLACES: PLACES,
    WHOLE: WHOLE,
    FRAC: FRAC,
    /** Numbers the widget can start from (thousandths): 0 and 0,9. (0,3 and 2,45 are for the child to make.) */
    PRESETS: [0, 900],
    /** Pairs for the compare mode: [A, B, digits after the comma to write for A, for B] (A, B in thousandths).
     *  Order matters: the bigger one is B, A, neither, B, A, neither... Every pair tempts the child to read the decimal part as a whole number. */
    PAIRS: [[850, 900], [700, 650], [600, 600, 1, 2], [9125, 12500], [2300, 2250], [1700, 1700, 1, 2], [1380, 1400], [2600, 2590], [800, 800, 2, 1]],
    /** The right guess for a pair: 'a', 'b' or 'eq'. */
    bigger: function (p) { return p[0] > p[1] ? 'a' : p[0] < p[1] ? 'b' : 'eq'; },
    /** Marks one guess. quiz = { wrong: a guess was wrong before, streak: right guesses in a row since, passed }. Returns a new quiz. */
    mark: function (quiz, right) {
      var streak = right ? quiz.streak + 1 : 0;
      return { wrong: quiz.wrong || !right, streak: streak, passed: quiz.passed || (right && (!quiz.wrong || streak >= 2)) };
    },

    /** A place by id. */
    place: function (id) { return PLACES.filter(function (p) { return p.id === id; })[0] || null; },
    /** Decimal fraction -> decimal, Vietnamese style. den is 10, 100, 1000 (any power of ten): as many digits after
     *  the comma as there are zeros in den. fromFraction(7, 100) = '0,07'; fromFraction(125, 10) = '12,5'; fromFraction(40, 100) = '0,40'. */
    fromFraction: function (num, den) {
      var z = String(den), k = z.length - 1;
      if (!/^10+$/.test(z)) throw new Error('m5-decimals: den must be 10, 100, 1000...: ' + den);
      if (!(num >= 0 && Math.floor(num) === num)) throw new Error('m5-decimals: num must be a whole number: ' + num);
      var d = String(num);
      while (d.length < k + 1) d = '0' + d;
      return group(d.slice(0, d.length - k)) + ',' + d.slice(d.length - k);
    },
    /** Written the Vietnamese way: comma, groups of three in the whole part. places = digits after the comma
     *  (rounded half up); without places, trailing zeros are dropped. formatVi(2.45) = '2,45'; formatVi(0.5, 2) = '0,50'. */
    formatVi: function (x, places) { return write(fix(parts(x), places), ','); },
    /** Same, the English way (point): formatEn(2.45) = '2.45'. Groups of three keep the SGK space: 10 000.5. */
    formatEn: function (x, places) { return write(fix(parts(x), places), '.'); },
    /** A number in thousandths written both ways: fromThousandths(2450) = { vi: '2,45', en: '2.45' }. */
    fromThousandths: function (n, places) {
      var p = { neg: n < 0, int: String(Math.floor(Math.abs(n) / 1000)), frac: ('00' + Math.abs(n) % 1000).slice(-3) };
      p = fix(p, places);
      return { vi: write(p, ','), en: write(p, '.') };
    },
    /** '2,45' / '2.45' / 2.45 -> 2450 thousandths (null when it needs more than 3 decimal places). */
    toThousandths: function (x) {
      var p = parts(x), f = p.frac.replace(/0+$/, '');
      if (f.length > 3) return null;
      var n = +p.int * 1000 + +((f + '000').slice(0, 3));
      return p.neg ? -n : n;
    },
    /** Read aloud in Vietnamese: readVi('2,45') = 'hai phẩy bốn mươi lăm'; readVi('0,07') = 'không phẩy không bảy'. */
    readVi: function (str) {
      var p = parts(str), out = (p.neg ? 'âm ' : '') + intVi(+p.int);
      if (!p.frac) return out;
      var lead = /^0*/.exec(p.frac)[0], rest = p.frac.slice(lead.length);
      var w = [];
      if (lead) w.push(digitsVi(lead));
      if (rest) w.push(intVi(+rest));
      return out + ' phẩy ' + w.join(' ');
    },
    /** Read aloud in English: readEn('2,45') = 'two point four five'; readEn('12.5') = 'twelve point five'. */
    readEn: function (str) {
      var p = parts(str), out = (p.neg ? 'minus ' : '') + intEn(+p.int);
      return p.frac ? out + ' point ' + digitsEn(p.frac) : out;
    },
    /** Digits after the comma (or point) as written: places('0,50') = 2; places('7') = 0; places(2.45) = 2. */
    places: function (str) { return parts(typeof str === 'number' ? model.formatEn(str) : str).frac.length; },
    /** Compare two decimals place by place: -1 (a < b), 0 (equal), 1 (a > b). Exact for any length. */
    compare: function (a, b) {
      var d = model.firstDiff(a, b);
      if (!d) return 0;
      var s = d.a > d.b ? 1 : -1;
      return d.neg ? -s : s;
    },
    /** The first place (from the left) where a and b differ, or null when they are equal.
     *  { pow: 0 ones, 1 tens, ... -1 tenths, -2 hundredths, -3 thousandths; a, b: the two digits there }.
     *  The whole parts are compared first; the shorter decimal part counts as having zeros at the end (0,3 = 0,30). */
    firstDiff: function (a, b) {
      var A = parts(a), B = parts(b);
      var az = /^0*$/.test(A.int + A.frac), bz = /^0*$/.test(B.int + B.frac);
      var an = A.neg && !az, bn = B.neg && !bz;
      if (an !== bn) return { pow: null, a: an ? -1 : 1, b: an ? 1 : -1, sign: true };
      var L = Math.max(A.int.length, B.int.length), ai = A.int, bi = B.int, i;
      while (ai.length < L) ai = '0' + ai;
      while (bi.length < L) bi = '0' + bi;
      for (i = 0; i < L; i++) if (ai[i] !== bi[i]) return { pow: L - 1 - i, a: +ai[i], b: +bi[i], neg: an };
      var F = Math.max(A.frac.length, B.frac.length), af = A.frac, bf = B.frac;
      while (af.length < F) af += '0';
      while (bf.length < F) bf += '0';
      for (i = 0; i < F; i++) if (af[i] !== bf[i]) return { pow: -(i + 1), a: +af[i], b: +bf[i], neg: an };
      return null;
    },
    /** The place with power pow (-3..1) or null. */
    placeOfPow: function (pow) { return PLACES.filter(function (p) { return p.pow === pow; })[0] || null; },
    /** The digit of n (thousandths) in a place. */
    digitAt: function (n, id) { return Math.floor(n / model.place(id).th) % 10; },
    /** How many decimal places n (thousandths) really needs: lastPlace(2450) = 2, lastPlace(2000) = 0. */
    lastPlace: function (n) { var f = n % 1000; return f === 0 ? 0 : f % 100 === 0 ? 1 : f % 10 === 0 ? 2 : 3; },
    /** What the 100-square shows for n (thousandths): whole squares, full columns (tenths), extra cells (hundredths),
     *  slices (thousandths), and cells = coloured hundredth cells in the square. */
    picture: function (n) {
      var f = n % 1000;
      return { wholes: Math.floor(n / 1000), cols: Math.floor(f / 100), extra: Math.floor(f / 10) % 10, slices: f % 10, cells: Math.floor(f / 10) };
    },
    /** One press of "+" (delta 1) or "-" (delta -1) in a place. Returns { n, carries, borrows, blocked }
     *  (carries: places that went 9 -> 0 and passed 1 to the left; borrows: places that went 0 -> 9). */
    step: function (n, id, delta) {
      var p = model.place(id), next = n + (delta < 0 ? -1 : 1) * p.th;
      if (next < 0 || next > MAX) return { n: n, carries: 0, borrows: 0, blocked: true };
      var k = 0, th = p.th, want = delta > 0 ? 9 : 0;
      while (th <= 10000 && Math.floor(n / th) % 10 === want) { k++; th *= 10; }
      return delta > 0 ? { n: next, carries: k, borrows: 0, blocked: false } : { n: next, carries: 0, borrows: k, blocked: false };
    },

    gridSvg: gridSvg,
    tableSvg: tableSvg,
    sepSvg: sepSvg,
    fracHead: fracHead,
    lineSvg: lineSvg,
    columns: columns
  };

  /* ---------- the widget ---------- */
  function decimalBoard(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    /* run = presses of "+1 tenth" in a row since the number was 0 (null: it did not start from 0) */
    var st = { mode: 'one', n: 0, run: 0, k: 0, pair: model.PAIRS[0].slice(), guess: null, edited: false, quiz: { wrong: false, streak: 0, passed: false }, target: 0, place: 'tenths', last: null };
    KL.ui.addStyle('m5-decimals', '.dc5-lab .wk-seg button{min-height:46px}.dc5-row{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.6rem}' +
      '.dc5-row .wk-btn{min-height:52px;font-size:1rem;flex:1 1 9rem}.dc5-svg .cellb,.dc5-svg .head{cursor:pointer}' +
      '.dc5-out{display:grid;grid-template-columns:auto 1fr;gap:.25rem .7rem;align-items:baseline;margin-top:.6rem}' +
      '.dc5-out .wk-label{font-size:.85rem}.dc5-num{font-size:1.5rem;font-weight:900;white-space:nowrap}.dc5-say{font-weight:800}.dc5-lab [hidden]{display:none}.dc5-lab .wk-seg button:disabled{opacity:1;cursor:default}.dc5-lab .wk-seg button:disabled[aria-pressed="false"]{opacity:.5}');
    var wrap = h('div.dc5-lab');
    host.appendChild(wrap);

    function seg(role, getOpts, get, set, locked) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      box.redraw = function () {
        KL.ui.clear(box);
        getOpts().forEach(function (o) {
          var b = h('button', { type: 'button', 'data-value': String(o.value), 'aria-pressed': get() === o.value ? 'true' : 'false',
            onclick: function () { if (locked && locked()) return; set(o.value); draw(); refocus(role, o.value); } }, bi(o.label));
          b.disabled = !!(locked && locked());
          box.appendChild(b);
        });
      };
      return box;
    }
    var modeSeg = seg('mode', function () {
      return [{ value: 'one', label: { vi: 'Một số', en: 'One number' } }, { value: 'compare', label: { vi: 'So sánh hai số', en: 'Compare two numbers' } }];
    }, function () { return st.mode; }, function (v) {
      st.mode = v; st.last = null;
      wrap.insertBefore(editBox, v === 'one' ? out : presetBox);      // one number: the buttons right under the picture; two numbers: the result first
    });
    var targetSeg = seg('target', function () {
      return [{ value: 0, label: { vi: 'Sửa số A', en: 'Change A' } }, { value: 1, label: { vi: 'Sửa số B', en: 'Change B' } }];
    }, function () { return st.target; }, function (v) { st.target = v; st.last = null; });
    var placeSeg = seg('place', function () {
      return PLACES.map(function (p) { return { value: p.id, label: { vi: p.vi, en: p.en } }; });
    }, function () { return st.place; }, function (v) { st.place = v; st.last = null; });
    var presetSeg = seg('preset', function () {
      return model.PRESETS.map(function (v) { return { value: String(v), label: { vi: model.fromThousandths(v).vi, en: model.fromThousandths(v).en } }; });
    }, function () { return String(st.n); }, function (v) { st.n = +v; st.run = st.n === 0 ? 0 : null; st.last = null; });
    var guessSeg = seg('guess', function () {
      return [{ value: 'a', label: { vi: 'A lớn hơn', en: 'A is bigger' } }, { value: 'b', label: { vi: 'B lớn hơn', en: 'B is bigger' } }, { value: 'eq', label: { vi: 'Bằng nhau', en: 'They are equal' } }];
    }, function () { return st.guess; }, function (v) {
      st.guess = v; st.last = null;
      st.quiz = model.mark(st.quiz, v === model.bigger(st.pair));
      if (st.quiz.passed) ctx.done('compare');
    }, function () { return st.guess !== null; });
    /* the buttons of a group are rebuilt on every press: give the keyboard its place back */
    function refocus(role, value) {
      if (!wrap.querySelector) return;
      var b = wrap.querySelector('[data-role="' + role + '"] [data-value="' + value + '"]');
      if (b && b.disabled) b = nextBtn;
      if (b && b.focus) b.focus({ preventScroll: true });
    }
    var nextBtn = h('button.wk-btn', { type: 'button', 'data-role': 'next-pair', onclick: function () {
      if (st.guess === null) return;
      st.k = (st.k + 1) % model.PAIRS.length;
      st.pair = model.PAIRS[st.k].slice(); st.guess = null; st.edited = false; st.target = 0; st.last = null;
      draw(); refocus('guess', 'a');
    } }, bi({ vi: 'Cặp số khác', en: 'Another pair' }));

    var svg = S.create(400, 420, { class: 'dc5-svg', alt: { vi: 'Bảng hàng của số thập phân và hình vuông 100 ô tô màu theo số', en: 'Place-value table for a decimal and a 100-square coloured to match' } });
    var g = S.el('g');
    svg.appendChild(g);
    g.addEventListener('click', function (e) {
      var id = e.target && e.target.getAttribute && e.target.getAttribute('data-place');
      if (id && (st.mode === 'one' || st.guess !== null)) { st.place = id; st.last = null; draw(); }
    });
    var plus = h('button.wk-btn', { type: 'button', 'data-role': 'plus', onclick: function () { press(1); } });
    var minus = h('button.wk-btn', { type: 'button', 'data-role': 'minus', onclick: function () { press(-1); } });
    var out = h('div.dc5-out', { 'data-role': 'out' });
    var info = h('div.wk-value', { 'data-role': 'info' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var targetBox = h('div.wk-group', null, [bi({ vi: 'Con đổi số nào?', en: 'Which number to change?' }, 'span', 'wk-label'), targetSeg]);
    var guessBox = h('div.wk-group', { 'data-role': 'guess-box' }, [bi({ vi: 'Số nào lớn hơn? Con đoán trước nhé.', en: 'Which is bigger? Guess first.' }, 'span', 'wk-label'), guessSeg]);
    var nextRow = h('div.dc5-row', null, [nextBtn]);
    var editBox = h('div', { 'data-role': 'edit-box' });
    var presetBox = h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Bắt đầu lại từ', en: 'Start again from' }, 'span', 'wk-label'), presetSeg])]);
    var readout = h('div.wk-readout', null, [info]);

    wrap.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Chế độ', en: 'Mode' }, 'span', 'wk-label'), modeSeg])]));
    wrap.appendChild(svg);
    wrap.appendChild(guessBox);
    editBox.appendChild(targetBox);
    editBox.appendChild(h('div.wk-group', null, [bi({ vi: 'Hàng đang chọn (chạm vào một cột của bảng hoặc một nút)', en: 'Chosen place (tap a column or a button)' }, 'span', 'wk-label'), placeSeg]));
    editBox.appendChild(h('div.dc5-row', null, [plus, minus]));
    wrap.appendChild(editBox);
    wrap.appendChild(out);
    wrap.appendChild(readout);
    wrap.appendChild(msg);
    wrap.appendChild(nextRow);
    wrap.appendChild(presetBox);

    function cur() { return st.mode === 'one' ? st.n : st.pair[st.target]; }
    function setCur(v) { if (st.mode === 'one') st.n = v; else { st.pair[st.target] = v; st.pair[st.target + 2] = null; st.edited = true; } }
    function press(delta) {
      var from = cur(), r = model.step(from, st.place, delta);
      st.last = { delta: delta, r: r, from: from };
      if (!r.blocked) setCur(r.n);
      if (!r.blocked && st.mode === 'one') {
        st.run = r.n === 0 ? 0 : st.run !== null && st.place === 'tenths' && delta > 0 ? st.run + 1 : null;
        if (st.run === 3) ctx.done('three-tenths');
        if (r.n === 2450) ctx.done('build-245');
      }
      if (!r.blocked && st.mode === 'one' && r.carries > 0 && model.place(st.place).th <= 100 && Math.floor(r.n / 1000) !== Math.floor(from / 1000)) ctx.done('carry');
      draw();
    }
    function nb(s) { return s.replace(/ /g, ' '); }
    function row(label, value, cls) { return [bi(label, 'span', 'wk-label'), h('span.' + cls, { text: value })]; }

    /* whole part: up to 9 tens (boxes marked 10) and 9 ones (full squares), each in its own row of 9 slots */
    function wholeRows(n, y) {
      var s = '', t = Math.floor(n / 10000), u = Math.floor(n / 1000) % 10, i, x;
      for (i = 0; i < 9; i++) {
        x = 34 + i * 38;
        s += i < t ? '<g class="ten"><rect x="' + x + '" y="' + y + '" width="34" height="34" rx="5" fill="#ede9fe" stroke="#6d28d9" stroke-width="2.5"/>' +
          '<text x="' + (x + 17) + '" y="' + (y + 25) + '" text-anchor="middle" font-size="23" font-weight="800" fill="#6d28d9">10</text></g>'
          : '<rect x="' + x + '" y="' + y + '" width="34" height="34" rx="5" fill="none" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="4 4"/>';
        s += i < u ? '<g class="one">' + gridSvg(x, y + 40, 34, 1000, { mode: 'solid' }) + '</g>'
          : '<rect x="' + x + '" y="' + (y + 40) + '" width="34" height="34" rx="2" fill="none" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="4 4"/>';
      }
      s += '<text x="18" y="' + (y + 25) + '" text-anchor="middle" font-size="23" font-weight="800" fill="#6d28d9">' + t + '</text>' +
        '<text x="18" y="' + (y + 65) + '" text-anchor="middle" font-size="23" font-weight="800" fill="' + WHOLE.ink + '">' + u + '</text>';
      return s;
    }
    function drawOne() {
      var n = st.n, pic = model.picture(n);
      svg.setAttribute('viewBox', '0 0 400 412');
      g.innerHTML = tableSvg([n], { y: 4, hi: st.place }) + wholeRows(n, 132) + gridSvg(100, 210, 200, n % 1000);
      var w = model.fromThousandths(n);
      KL.ui.clear(out);
      KL.ui.add(out, row({ vi: 'Viết kiểu Việt', en: 'Vietnamese style' }, nb(w.vi), 'dc5-num'));
      KL.ui.add(out, row({ vi: 'Viết kiểu Anh', en: 'English style' }, nb(w.en), 'dc5-num'));
      KL.ui.add(out, row({ vi: 'Đọc tiếng Việt', en: 'Read in Vietnamese' }, model.readVi(w.vi), 'dc5-say'));
      KL.ui.add(out, row({ vi: 'Đọc tiếng Anh', en: 'Read in English' }, model.readEn(w.en), 'dc5-say'));
      var eq = [], p0 = model.lastPlace(n);
      for (var p = Math.max(1, p0); p <= 3; p++) eq.push(model.fromThousandths(n, p));
      var eqVi = eq.length > 1 ? ' ' + eq.map(function (e) { return e.vi; }).join(' = ') + '.' : '';
      var eqEn = eq.length > 1 ? ' ' + eq.map(function (e) { return e.en; }).join(' = ') + '.' : '';
      KL.ui.clear(info).appendChild(bi({
        vi: 'Hình vuông: tô ' + pic.cols + ' cột và ' + pic.extra + ' ô' + (pic.slices ? ', thêm ' + pic.slices + ' phần nghìn' : '') + ', tức ' + pic.cells + ' ô trong 100 ô.' + eqVi,
        en: 'Square: ' + pic.cols + ' columns and ' + pic.extra + ' cells' + (pic.slices ? ', plus ' + pic.slices + ' thousandths' : '') + ': ' + pic.cells + ' cells out of 100.' + eqEn }));
    }
    /** One number of the pair as written: [600, 600, 1, 2] is 0,6 and 0,60. */
    function written(i) { return model.fromThousandths(st.pair[i], st.pair[i + 2] == null ? undefined : st.pair[i + 2]); }
    /** Before the guess: only the two numbers, nothing that shows which one is bigger. */
    function drawAsk() {
      var s = '';
      [['A', written(0), 14, '#dc2626'], ['B', written(1), 206, '#2563eb']].forEach(function (c) {
        s += '<rect x="' + c[2] + '" y="14" width="180" height="152" rx="14" fill="#ffffff" stroke="' + c[3] + '" stroke-width="4"/>' +
          '<text x="' + (c[2] + 90) + '" y="52" text-anchor="middle" font-size="30" font-weight="800" fill="' + c[3] + '">' + c[0] + '</text>' +
          S.t(c[2] + 90, 104, c[1].vi, c[1].en, { size: 44, weight: 800, fill: INK });
      });
      svg.setAttribute('viewBox', '0 0 400 180');
      g.innerHTML = s;
      KL.ui.clear(out); KL.ui.clear(info);
    }
    function drawCompare() {
      var a = st.pair[0], b = st.pair[1], A = written(0), B = written(1);
      var d = model.firstDiff(A.en, B.en), c = model.compare(A.en, B.en), sign = c < 0 ? '<' : c > 0 ? '>' : '=';
      var dp = d ? model.placeOfPow(d.pow) : null, places = Math.max(1, model.places(A.vi), model.places(B.vi));
      var s = tableSvg([a, b], { y: 4, labels: ['A', 'B'], hi: dp ? dp.id : null, places: places, showTens: a >= 10000 || b >= 10000 });
      var wa = Math.floor(a / 1000), wb = Math.floor(b / 1000), lo, hi2, line = '';
      if (wa === wb) {
        lo = wa * 1000; hi2 = lo + 1000;
        line = lineSvg(lo, hi2, { y: 232, minor: 10, major: 100, labels: [lo, hi2], points: pts(a, b) });
        s += line + gridSvg(40, 270, 110, a % 1000) + gridSvg(250, 270, 110, b % 1000) +
          '<text x="20" y="300" text-anchor="middle" font-size="24" font-weight="800" fill="#dc2626">A</text>' +
          '<text x="380" y="300" text-anchor="middle" font-size="24" font-weight="800" fill="#2563eb">B</text>' +
          '<text x="200" y="340" text-anchor="middle" font-size="44" font-weight="900" fill="' + INK + '">' + sign + '</text>';
        svg.setAttribute('viewBox', '0 0 400 386');
      } else {
        var u0 = Math.min(wa, wb), u1 = Math.max(Math.ceil(a / 1000), Math.ceil(b / 1000)), span = u1 - u0;
        if (span < 1) span = 1;
        var step = [1, 2, 5, 10, 20, 50, 100].filter(function (k) { return span / k <= 6; })[0];
        u0 = Math.floor(u0 / step) * step; u1 = Math.ceil(u1 / step) * step;
        var labels = [];
        for (var v = u0; v <= u1; v += step) labels.push(v * 1000);
        s += lineSvg(u0 * 1000, u1 * 1000, { y: 232, minor: span <= 20 ? 1000 : 0, major: step * 1000, labels: labels, points: pts(a, b) });
        svg.setAttribute('viewBox', '0 0 400 280');
      }
      g.innerHTML = s;
      KL.ui.clear(out);
      KL.ui.add(out, row({ vi: 'Số A', en: 'A' }, nb(A.vi) + '   (' + nb(A.en) + ')', 'dc5-num'));
      KL.ui.add(out, row({ vi: 'Số B', en: 'B' }, nb(B.vi) + '   (' + nb(B.en) + ')', 'dc5-num'));
      KL.ui.add(out, [bi({ vi: 'Kết quả', en: 'Result' }, 'span', 'wk-label'), h('span.dc5-num', null, [bi({ vi: nb(A.vi + ' ' + sign + ' ' + B.vi), en: nb(A.en + ' ' + sign + ' ' + B.en) })])]);
      var why;
      if (!d) why = { vi: 'Hai số bằng nhau vì mọi hàng đều có chữ số giống nhau.', en: 'The two numbers are equal: every place has the same digit.' };
      else if (d.pow >= 0) why = { vi: 'Phần nguyên khác nhau: ' + wa + ' ' + (wa < wb ? '<' : '>') + ' ' + wb + '. Không cần nhìn phần thập phân nữa.',
        en: 'The whole parts differ: ' + wa + ' ' + (wa < wb ? '<' : '>') + ' ' + wb + '. No need to look at the decimal part.' };
      else {
        var before = PLACES.filter(function (p) { return p.pow < 0 && p.pow > d.pow; }).map(function (p) { return p.vi; });
        var beforeEn = PLACES.filter(function (p) { return p.pow < 0 && p.pow > d.pow; }).map(function (p) { return p.en; });
        why = { vi: 'Phần nguyên bằng nhau (' + wa + ')' + (before.length ? ', hàng ' + before.join(', ') + ' cũng bằng nhau' : '') + '. Ở hàng ' + dp.vi + ': ' + d.a + ' ' + (d.a < d.b ? '<' : '>') + ' ' + d.b + '.',
          en: 'Same whole part (' + wa + ')' + (beforeEn.length ? ', same ' + beforeEn.join(', ') : '') + '. In the ' + dp.en + ' place: ' + d.a + ' ' + (d.a < d.b ? '<' : '>') + ' ' + d.b + '.' };
      }
      KL.ui.clear(info).appendChild(bi(why));
    }
    function pts(a, b) {
      return [{ th: a, color: '#dc2626', text: 'A', dx: a <= b ? -12 : 12 }, { th: b, color: '#2563eb', text: 'B', dx: b < a ? -12 : 12 }];
    }
    function draw() {
      var cmp = st.mode === 'compare', ask = cmp && st.guess === null;
      modeSeg.redraw(); targetSeg.redraw(); placeSeg.redraw(); presetSeg.redraw(); guessSeg.redraw();
      targetBox.hidden = !cmp;
      guessBox.hidden = !cmp || st.edited;
      nextRow.hidden = !cmp || ask;
      editBox.hidden = out.hidden = readout.hidden = ask;
      presetBox.hidden = cmp;
      var p = model.place(st.place), unit = model.fromThousandths(p.th);
      KL.ui.clear(plus).appendChild(bi({ vi: 'Thêm ' + p.one.vi + ' (+' + unit.vi + ')', en: 'Add ' + p.one.en + ' (+' + unit.en + ')' }));
      KL.ui.clear(minus).appendChild(bi({ vi: 'Bớt ' + p.one.vi + ' (−' + unit.vi + ')', en: 'Take away ' + p.one.en + ' (−' + unit.en + ')' }));
      svg.setAttribute('aria-label', KL.i18n.plain(!cmp ? { vi: 'Bảng hàng của số thập phân và hình vuông 100 ô tô màu theo số', en: 'Place-value table for a decimal and a 100-square coloured to match' }
        : ask ? { vi: 'Hai số cần so sánh: A là ' + written(0).vi + ', B là ' + written(1).vi, en: 'Two numbers to compare: A is ' + written(0).en + ', B is ' + written(1).en }
          : { vi: 'Hai số A và B trong bảng hàng và trên trục số', en: 'The numbers A and B in the place-value table and on a number line' }));
      if (!cmp) drawOne(); else if (ask) drawAsk(); else drawCompare();
      KL.ui.clear(msg).appendChild(bi(message(p)));
    }
    /** What the guess was worth. Only used while the pair on screen is the one that was guessed (st.edited is false). */
    function guessMessage() {
      var A = written(0), B = written(1), right = model.bigger(st.pair), d = model.firstDiff(A.en, B.en), ok = st.guess === right;
      var NAME = { a: { vi: 'A lớn hơn', en: 'A is bigger' }, b: { vi: 'B lớn hơn', en: 'B is bigger' }, eq: { vi: 'hai số bằng nhau', en: 'they are equal' } };
      var r = d ? d.a + (d.a < d.b ? ' < ' : ' > ') + d.b : '', wa = Math.floor(st.pair[0] / 1000), wb = Math.floor(st.pair[1] / 1000), where;
      if (!d) where = { vi: 'Mọi hàng đều giống nhau, chữ số 0 ở cuối không thêm gì', en: 'Every place matches, and the 0 at the end adds nothing' };
      else if (d.pow >= 0) where = { vi: 'Phần nguyên ' + wa + (wa < wb ? ' < ' : ' > ') + wb, en: 'The whole parts: ' + wa + (wa < wb ? ' < ' : ' > ') + wb };
      else where = { vi: 'Ở hàng ' + model.placeOfPow(d.pow).vi + ', ' + r, en: 'In the ' + model.placeOfPow(d.pow).en + ' place, ' + r };
      var vi = where.vi + ', nên ' + NAME[right].vi + '.', en = where.en + ', so ' + NAME[right].en + '.';
      if (!ok) return { vi: 'Con đoán ' + NAME[st.guess].vi + '. ' + vi + ' Con thử cặp khác nhé.', en: 'You guessed: ' + NAME[st.guess].en + '. ' + en + ' Try another pair.' };
      if (!st.quiz.passed) return { vi: 'Đúng rồi. ' + vi + ' Con đoán đúng thêm một cặp nữa nhé.', en: 'Yes. ' + en + ' Get one more pair right.' };
      return { vi: 'Đúng rồi. ' + vi, en: 'Yes. ' + en };
    }
    function message(p) {
      var L = st.last;
      if (st.mode === 'compare' && st.guess === null) return { vi: 'Con nhìn kĩ hai số rồi bấm một nút. Mỗi cặp chỉ đoán một lần.', en: 'Look at the two numbers, then press one button. One guess for each pair.' };
      if (st.mode === 'compare' && !L) return !st.edited ? guessMessage()
        : { vi: 'Con chọn số A hoặc số B rồi đổi từng hàng. Hàng tô vàng (nếu có) là chỗ đầu tiên hai số khác nhau.', en: 'Choose A or B and change its places. The yellow column, if there is one, is the first place where the two numbers differ.' };
      if (!L) return { vi: 'Con chọn một hàng rồi bấm “Thêm” hoặc “Bớt”. Xem bảng, hình vuông và cách đọc cùng thay đổi.', en: 'Choose a place, then press “Add” or “Take away”. Watch the table, the square and the reading change together.' };
      var r = L.r, i = PLACES.indexOf(p), up = PLACES[Math.max(0, i - 1)];
      if (r.blocked) return L.delta > 0
        ? { vi: 'Bảng này chỉ tới 99,999, không thêm được nữa.', en: 'This table stops at 99.999. You cannot add more.' }
        : { vi: 'Không bớt được nữa, vì số không thể nhỏ hơn 0.', en: 'You cannot take away more: the number cannot go below 0.' };
      if (r.carries === 1) return { vi: 'Hàng ' + p.vi + ' đủ 10 rồi, nên đổi thành ' + up.one.vi + '. Hàng ' + p.vi + ' về 0.',
        en: 'The ' + p.en + ' place reached 10, so it became ' + up.one.en + '. The ' + p.en + ' place is back to 0.' };
      if (r.carries > 1) {
        var f = model.fromThousandths(L.from), t = model.fromThousandths(r.n);
        return { vi: 'Đủ 10 đổi 1, liền ' + r.carries + ' lần: ' + f.vi + ' thành ' + t.vi + '.', en: '10 make 1, ' + r.carries + ' times in a row: ' + f.en + ' became ' + t.en + '.' };
      }
      if (r.borrows > 0) return { vi: 'Hàng ' + p.vi + ' đang là 0, nên đổi 1 ở hàng bên trái ra 10 ' + p.vi + ' rồi mới bớt.',
        en: 'The ' + p.en + ' place was 0, so 1 from the place on its left was broken into 10 ' + p.en + ' first.' };
      return L.delta > 0
        ? { vi: 'Thêm ' + p.one.vi + ': chữ số ở hàng ' + p.vi + ' tăng 1.', en: 'Added ' + p.one.en + ': the digit in the ' + p.en + ' place went up by 1.' }
        : { vi: 'Bớt ' + p.one.vi + ': chữ số ở hàng ' + p.vi + ' giảm 1.', en: 'Took away ' + p.one.en + ': the digit in the ' + p.en + ' place went down by 1.' };
    }
    draw();
    return { destroy: function () {} };
  }
  decimalBoard.model = model;

  KL.registerWidget('m5-decimals/decimal-board', decimalBoard);
})(typeof window !== 'undefined' ? window : globalThis);
