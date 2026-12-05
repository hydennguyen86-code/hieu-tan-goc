/* [Opus] m3-numbers-10000 widgets: "block-lab" = base-ten blocks (khối đếm) for numbers up to 10 000, with a
 * "rounding" view on a number line.
 *   - Blocks view: choose a place (nghìn, trăm, chục, đơn vị), add or take away one block. A place may hold up to 10 blocks:
 *     with 10 the child must trade them ("Đổi 10 chục lấy 1 trăm"), and a block can be broken back into 10 of the place below.
 *     The 4-room house under the blocks shows the digits (a room with 10 is drawn red: one room holds one digit).
 *     Readouts: the number written the SGK way (5 327), read in Vietnamese and English, and as a sum (5 000 + 300 + 20 + 7).
 *   - Rounding view: buttons move the number; choose tens or hundreds; "Làm tròn" slides it to the nearer mark (the middle goes up).
 * Pure model: KL.widgets['m3-numbers-10000/block-lab'].model (no DOM; also draws the SVG strings the lesson pictures use).
 *
 * Vietnamese reading rules (copied from m4-big-numbers, restricted to 0..10 000):
 *   - 10-19 "mười ...", 20-90 "... mươi"; after "mươi": 1 -> "mốt", 4 -> "tư", 5 -> "lăm"; after "mười": 5 -> "lăm";
 *   - 0 tens with non-zero ones after a hundreds word: "linh" (105 = một trăm linh năm, 2 005 = hai nghìn không trăm linh năm);
 *   - after "nghìn" the hundreds are always said, also when 0: 1 015 = một nghìn không trăm mười lăm;
 *   - 3 000 = ba nghìn (nothing after); 10 000 = mười nghìn; 0 = không.
 * Rounding (Toán 3): look at the digit just right of the rounding place; 0-4 round down, 5-9 round up (4 350 -> 4 400).
 *
 * Counted shapes (for tests): <g class="cube"> = 1 000, <g class="flat"> = 100, <g class="rod"> = 10, <rect class="unit"> = 1.
 * Every shape carries data-place. House: <rect class="room" data-place>, digits <text class="dg" data-place>.
 * Number line: <line class="mark" data-value> (the two round numbers), <circle class="pin" data-value>, <path class="to-mark" data-to>. */
(function (root) {
  'use strict';
  var KL = root.KL;

  var MAX = 10000, CAP = 10;
  var PLACES = [
    { id: 'thousands', size: 1000, vi: 'nghìn', en: 'thousands', one: { vi: 'khối nghìn', en: 'thousand cube' }, ink: '#6d28d9', fill: '#ede9fe', block: '#c4b5fd', side: '#a78bfa' },
    { id: 'hundreds', size: 100, vi: 'trăm', en: 'hundreds', one: { vi: 'tấm trăm', en: 'hundred flat' }, ink: '#1d4ed8', fill: '#dbeafe', block: '#93c5fd', side: '#60a5fa' },
    { id: 'tens', size: 10, vi: 'chục', en: 'tens', one: { vi: 'thanh chục', en: 'ten rod' }, ink: '#15803d', fill: '#dcfce7', block: '#86efac', side: '#4ade80' },
    { id: 'ones', size: 1, vi: 'đơn vị', en: 'ones', one: { vi: 'khối đơn vị', en: 'one cube' }, ink: '#c2410c', fill: '#ffedd5', block: '#fdba74', side: '#fb923c' }
  ];
  var BY_ID = {};
  PLACES.forEach(function (p, i) { p.index = i; BY_ID[p.id] = p; });

  var U_VI = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  var ONES_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
    'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var TENS_EN = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d';

  function isNum(n) { return typeof n === 'number' && Math.floor(n) === n && n >= 0 && n <= MAX; }
  function check(n) { if (!isNum(n)) throw new Error('m3-numbers-10000: need a whole number 0..10 000, got ' + n); }
  function placeOf(p) { var x = BY_ID[p]; if (!x) throw new Error('m3-numbers-10000: unknown place ' + p); return x; }
  function f1(v) { return +(+v).toFixed(1); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function num(x, y, s, size, fill, anchor, cls, extra) {   // a number: same in both languages, one line
    return '<text' + (cls ? ' class="' + cls + '"' : '') + (extra || '') + ' x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + size +
      '" font-weight="800" fill="' + (fill || INK) + '">' + esc(s) + '</text>';
  }

  /* one group of 3 digits (0..999) in Vietnamese. full = "nghìn" was already said, so a 0 hundreds is said "không trăm". */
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

  /* ---------- base-ten block shapes (STRING, coloured by place) ---------- */
  var P_TH = PLACES[0], P_H = PLACES[1], P_T = PLACES[2], P_O = PLACES[3];
  /* a cube of 1 000: front face 10a x 10a seen with a top and a right side of depth d; 10 layers marked */
  function cube(x, y, a, d) {
    var L = 10 * a, c = P_TH, sw = a < 5 ? 0.6 : 1, s = '<g class="cube" data-place="thousands">';
    s += '<path d="M' + f1(x) + ',' + f1(y) + ' l' + d + ',-' + d + ' h' + L + ' l-' + d + ',' + d + ' Z" fill="' + c.fill + '" stroke="' + c.ink + '" stroke-width="2" stroke-linejoin="round"/>';
    s += '<path d="M' + f1(x + L) + ',' + f1(y) + ' l' + d + ',-' + d + ' v' + L + ' l-' + d + ',' + d + ' Z" fill="' + c.side + '" stroke="' + c.ink + '" stroke-width="2" stroke-linejoin="round"/>';
    s += '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + L + '" height="' + L + '" fill="' + c.block + '" stroke="' + c.ink + '" stroke-width="2"/>';
    for (var i = 1; i < 10; i++) {
      s += '<path d="M' + f1(x) + ',' + f1(y + i * a) + ' h' + L + ' l' + d + ',-' + d + '" fill="none" stroke="' + c.ink + '" stroke-width="' + sw + '"/>';
      s += '<path d="M' + f1(x + i * a) + ',' + f1(y) + ' v' + L + '" stroke="' + c.ink + '" stroke-width="' + sw * 0.7 + '"/>';
    }
    return s + '</g>';
  }
  /* a flat of 100: 10 x 10 squares of side w */
  function flat(x, y, w) {
    var c = P_H, L = 10 * w, s = '<g class="flat" data-place="hundreds"><rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(L) + '" height="' + f1(L) + '" fill="' + c.block + '" stroke="' + c.ink + '" stroke-width="2"/>';
    for (var i = 1; i < 10; i++) s += '<path d="M' + f1(x + i * w) + ',' + f1(y) + ' v' + f1(L) + ' M' + f1(x) + ',' + f1(y + i * w) + ' h' + f1(L) + '" stroke="' + c.ink + '" stroke-width="' + (w < 4 ? 0.6 : 1) + '"/>';
    return s + '</g>';
  }
  /* a rod of 10 squares of side w, vertical (default) or horizontal */
  function rod(x, y, w, horizontal) {
    var c = P_T, s = '<g class="rod" data-place="tens"><rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(horizontal ? 10 * w : w) + '" height="' + f1(horizontal ? w : 10 * w) + '" fill="' + c.block + '" stroke="' + c.ink + '" stroke-width="2"/>';
    for (var i = 1; i < 10; i++) s += horizontal
      ? '<path d="M' + f1(x + i * w) + ',' + f1(y) + ' v' + f1(w) + '" stroke="' + c.ink + '" stroke-width="1"/>'
      : '<path d="M' + f1(x) + ',' + f1(y + i * w) + ' h' + f1(w) + '" stroke="' + c.ink + '" stroke-width="1"/>';
    return s + '</g>';
  }
  function unit(x, y, w) {
    return '<rect class="unit" data-place="ones" x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(w) + '" fill="' + P_O.block + '" stroke="' + P_O.ink + '" stroke-width="2"/>';
  }

  /* a bilingual label like KL.svg.t, but with its own (smaller) size for the English line, for narrow rooms */
  function label(x, y, vi, en, size, enSize, fill) {
    var a = ' x="' + f1(x) + '" text-anchor="middle" fill="' + (fill || INK) + '" font-weight="800"';
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + f1(y) + '" font-size="' + size + '">' + esc(vi) + '</text>' +
      '<text class="en"' + a + ' y="' + f1(y + Math.round(enSize * 1.25)) + '" font-size="' + enSize + '">' + esc(en) + '</text></g>';
  }

  /* number line geometry (400-wide frame) */
  var LINE = { x0: 56, x1: 344 };

  var model = {
    MAX: MAX,
    /** Most blocks one place may hold before they must be traded (10 make 1). */
    CAP: CAP,
    PLACES: PLACES,
    /** Start numbers offered in the blocks view and in the rounding view. */
    PRESETS: [0, 5327, 9999],
    ROUND_PRESETS: [4350, 4349, 2961, 1847, 75],

    /** A place by id: 'thousands' | 'hundreds' | 'tens' | 'ones'. */
    place: function (p) { return BY_ID[p] || null; },
    /** Written the SGK way, a space between thousands and hundreds: 5327 -> "5 327", 10000 -> "10 000", 999 -> "999". */
    format: function (n) {
      check(n);
      var s = String(n), out = '';
      while (s.length > 3) { out = ' ' + s.slice(-3) + out; s = s.slice(0, -3); }
      return s + out;
    },
    /** Digits as written, left to right, no leading zeros: digits(2005) = [2,0,0,5], digits(10000) = [1,0,0,0,0], digits(0) = [0]. */
    digits: function (n) { check(n); return String(n).split('').map(Number); },
    /** The digit in a place: digitAt(5327, 'hundreds') = 3 (0 when the number is too short). */
    digitAt: function (n, p) { check(n); return Math.floor(n / placeOf(p).size) % 10; },
    /** Read aloud in Vietnamese (SGK rules: linh, mười/mươi, mốt, tư, lăm; "không trăm" after "nghìn"). */
    readVi: function (n) {
      check(n);
      if (n === 0) return 'không';
      var th = Math.floor(n / 1000), rest = n % 1000, out = [];
      if (th) out.push(tripleVi(th, false) + ' nghìn');
      if (rest) out.push(tripleVi(rest, th > 0));
      return out.join(' ');
    },
    /** Read aloud in English (no "and"): 2005 -> "two thousand five", 5327 -> "five thousand three hundred twenty-seven". */
    readEn: function (n) {
      check(n);
      if (n === 0) return 'zero';
      var th = Math.floor(n / 1000), rest = n % 1000, out = [];
      if (th) out.push(tripleEn(th) + ' thousand');
      if (rest) out.push(tripleEn(rest));
      return out.join(' ');
    },
    /** The number as a sum of its places, zeros left out: expand(5327) = [5000, 300, 20, 7], expand(2005) = [2000, 5], expand(0) = [0]. */
    expand: function (n) {
      check(n);
      if (n === 0) return [0];
      var parts = [], s = String(n);
      for (var i = 0; i < s.length; i++) { var v = +s[i] * Math.pow(10, s.length - 1 - i); if (v) parts.push(v); }
      return parts;
    },
    /** expand(n) written out: "5 000 + 300 + 20 + 7". */
    expandText: function (n) { return model.expand(n).map(model.format).join(' + '); },
    /** -1 if a < b, 0 if equal, 1 if a > b. */
    compare: function (a, b) { check(a); check(b); return a < b ? -1 : a > b ? 1 : 0; },
    /** Why two numbers differ: 'digits' (not the same number of digits), else the first place from the left whose digits differ
     *  ('thousands' | 'hundreds' | 'tens' | 'ones'), or null when a = b. firstDiff(5099, 5100) = 'hundreds'. */
    firstDiff: function (a, b) {
      check(a); check(b);
      if (a === b) return null;
      var sa = String(a), sb = String(b);
      if (sa.length !== sb.length) return 'digits';
      for (var i = 0; i < sa.length; i++) if (sa[i] !== sb[i]) return PLACES[4 - sa.length + i].id;
      return null;
    },
    /** Round to the nearest ten (to = 10) or hundred (to = 100). Halfway goes up: round(4350, 100) = 4400, round(4349, 100) = 4300. */
    round: function (n, to) {
      check(n);
      if (to !== 10 && to !== 100) throw new Error('m3-numbers-10000: round to 10 or 100, got ' + to);
      return Math.floor((n + to / 2) / to) * to;
    },
    /** The two round numbers around n on the line (n = 10 000 sits on the right mark). */
    bounds: function (n, to) {
      check(n);
      var low = Math.min(Math.floor(n / to) * to, MAX - to);
      return { low: low, high: low + to, mid: low + to / 2 };
    },
    /** Everything the rounding view says: the digit looked at, up or down, the result. */
    roundInfo: function (n, to) {
      var b = model.bounds(n, to), r = model.round(n, to);
      return { low: b.low, high: b.high, mid: b.mid, digit: Math.floor(n / (to / 10)) % 10, look: to === 100 ? 'tens' : 'ones',
        exact: n % to === 0, middle: n === b.mid, up: r > n, result: r };
    },
    /** x of n on the 400-wide number line from low (x = 56) to high (x = 344). */
    lineX: function (n, low, high) { return f1(LINE.x0 + (LINE.x1 - LINE.x0) * (n - low) / (high - low)); },

    /* ---------- blocks ---------- */
    /** The tidy blocks of n: blocks(5327) = { thousands: 5, hundreds: 3, tens: 2, ones: 7 }; blocks(10000) has 10 thousands. */
    blocks: function (n) {
      check(n);
      return { thousands: Math.floor(n / 1000), hundreds: Math.floor(n / 100) % 10, tens: Math.floor(n / 10) % 10, ones: n % 10 };
    },
    /** How much a set of blocks is worth. */
    value: function (b) { return b.thousands * 1000 + b.hundreds * 100 + b.tens * 10 + b.ones; },
    /** True when no place (below thousands) holds 10 blocks, so each room of the house holds one digit. */
    isTidy: function (b) { return b.hundreds < 10 && b.tens < 10 && b.ones < 10; },
    /** Add (delta 1) or take away (delta -1) one block. Returns { b, ok, reason }:
     *  reason 'full' (that place already has 10: trade first), 'empty' (no block to take: break one from the place above),
     *  'max' (more than 10 000). b is a new object; unchanged when !ok. */
    add: function (b, p, delta) {
      placeOf(p);
      var nb = Object.assign({}, b), d = delta < 0 ? -1 : 1;
      if (d > 0 && b[p] >= CAP) return { b: b, ok: false, reason: 'full' };
      if (d < 0 && b[p] <= 0) return { b: b, ok: false, reason: 'empty' };
      nb[p] += d;
      if (model.value(nb) > MAX) return { b: b, ok: false, reason: 'max' };
      return { b: nb, ok: true, reason: null };
    },
    /** Trade 10 blocks of place p for 1 block of the place above. reason: 'top' (thousands), 'notTen' (fewer than 10), 'upperFull'. */
    tradeUp: function (b, p) {
      var x = placeOf(p);
      if (x.index === 0) return { b: b, ok: false, reason: 'top' };
      var up = PLACES[x.index - 1].id;
      if (b[p] < CAP) return { b: b, ok: false, reason: 'notTen' };
      if (b[up] >= CAP) return { b: b, ok: false, reason: 'upperFull' };
      var nb = Object.assign({}, b); nb[p] -= 10; nb[up] += 1;
      return { b: nb, ok: true, reason: null, to: up };
    },
    /** Break 1 block of place p into 10 blocks of the place below (only when that place is empty, so it ends with 10).
     *  reason: 'bottom' (ones), 'empty' (no block of p), 'lowerNotEmpty'. */
    tradeDown: function (b, p) {
      var x = placeOf(p);
      if (x.index === 3) return { b: b, ok: false, reason: 'bottom' };
      var low = PLACES[x.index + 1].id;
      if (b[p] < 1) return { b: b, ok: false, reason: 'empty' };
      if (b[low] !== 0) return { b: b, ok: false, reason: 'lowerNotEmpty' };
      var nb = Object.assign({}, b); nb[p] -= 1; nb[low] += 10;
      return { b: nb, ok: true, reason: null, to: low };
    },

    /* ---------- STRING pictures (shared by the widget and the lesson pictures) ---------- */
    shapes: { cube: cube, flat: flat, rod: rod, unit: unit },
    /** STRING bilingual label with a separate English size: label(x, y, vi, en, size, enSize, fill). */
    label: label,
    /** Blocks of b in four coloured columns across a 400-wide frame, from y; height 186. Up to 10 blocks per place.
     *  Columns: <rect class="col" data-place>. o: { y=0, hi: place id to outline }. */
    blocksSvg: function (b, o) {
      o = o || {};
      var y = o.y || 0, s = '', i;
      var REG = { thousands: [4, 144], hundreds: [152, 104], tens: [260, 74], ones: [338, 58] };
      PLACES.forEach(function (p) {
        var r = REG[p.id], on = o.hi === p.id;
        s += '<rect class="col" data-place="' + p.id + '" x="' + r[0] + '" y="' + y + '" width="' + r[1] + '" height="186" rx="10" fill="' + p.fill +
          '" stroke="' + (on ? '#ca8a04' : p.ink) + '" stroke-width="' + (on ? 5 : 2) + '"' + (on ? '' : ' stroke-opacity=".45"') + '/>';
      });
      for (i = 0; i < b.thousands; i++) s += cube(12 + (i % 3) * 46, y + 16 + Math.floor(i / 3) * 44, 3.2, 8);
      for (i = 0; i < b.hundreds; i++) s += flat(155.5 + (i % 3) * 34, y + 12 + Math.floor(i / 3) * 44, 2.9);
      for (i = 0; i < b.tens; i++) s += rod(267.5 + (i % 5) * 13, y + 14 + Math.floor(i / 5) * 86, 7);
      for (i = 0; i < b.ones; i++) s += unit(352 + (i % 2) * 18, y + 51 + Math.floor(i / 2) * 18, 12);
      return s;
    },
    /** The place-value house: a roof and 4 rooms (nghìn, trăm, chục, đơn vị), labels on top, one digit per room; 400 wide, height 150.
     *  b: a number or blocks. o: { y=0, hi: [place ids] to colour yellow, blankLeading=true (no digit before the number starts) }.
     *  A room holding 10 blocks shows a red "10" (not allowed in a written number), except 10 thousands = 10 000. */
    houseSvg: function (b, o) {
      o = o || {};
      if (typeof b === 'number') b = model.blocks(b);
      var y = o.y || 0, hi = o.hi || [], s = '', started = false;
      s += '<path class="roof" d="M8,' + (y + 36) + ' L36,' + (y + 4) + ' L364,' + (y + 4) + ' L392,' + (y + 36) + ' Z" fill="#fef3c7" stroke="#92400e" stroke-width="3" stroke-linejoin="round"/>';
      PLACES.forEach(function (p, i) {
        var rx = 8 + i * 96, on = hi.indexOf(p.id) >= 0, k = b[p.id];
        if (k > 0 || p.id === 'ones' || o.blankLeading === false) started = true;
        s += '<rect class="lab" x="' + rx + '" y="' + (y + 38) + '" width="96" height="54" fill="' + p.fill + '" stroke="' + p.ink + '" stroke-width="3"/>';
        s += label(rx + 48, y + 62, p.vi, p.en, 22, 15, p.ink);
        s += '<rect class="room" data-place="' + p.id + '" x="' + rx + '" y="' + (y + 92) + '" width="96" height="58" fill="' + (on ? '#fde047' : '#ffffff') + '" stroke="' + p.ink + '" stroke-width="3"/>';
        if (started) s += num(rx + 48, y + 136, String(k), k >= 10 ? 34 : 40, k >= 10 && p.id !== 'thousands' ? RED : INK, 'middle', 'dg', ' data-place="' + p.id + '"');
      });
      return s;
    },
    /** Number line from the round number below n to the one above (10 small steps), from y; 400 wide, height 142.
     *  Left half (round down) blue, right half from the middle (round up) orange.
     *  o: { y=0, result (draw the arrow to the rounded number and frame it), pin=true, low (force the left mark) }. */
    lineSvg: function (n, to, o) {
      o = o || {};
      var b = model.bounds(n, to), low = o.low != null ? o.low : b.low, high = low + to, mid = low + to / 2;
      var y = o.y || 0, X0 = LINE.x0, X1 = LINE.x1, W = X1 - X0, XM = (X0 + X1) / 2, ay = y + 82, s = '';
      var target = model.round(n, to);
      s += '<rect class="zone-down" x="' + X0 + '" y="' + (ay - 14) + '" width="' + W / 2 + '" height="28" fill="#dbeafe"/>';
      s += '<rect class="zone-up" x="' + XM + '" y="' + (ay - 14) + '" width="' + W / 2 + '" height="28" fill="#ffedd5"/>';
      s += '<line class="axis" x1="' + (X0 - 30) + '" y1="' + ay + '" x2="' + (X1 + 30) + '" y2="' + ay + '" stroke="' + INK + '" stroke-width="3"/>';
      for (var k = 1; k < 10; k++) {
        if (k === 5) continue;
        var tx = X0 + W * k / 10;
        s += '<line class="tick" data-value="' + (low + k * to / 10) + '" x1="' + tx + '" y1="' + (ay - 8) + '" x2="' + tx + '" y2="' + (ay + 8) + '" stroke="' + INK + '" stroke-width="2"/>';
      }
      s += '<line class="mid" data-value="' + mid + '" x1="' + XM + '" y1="' + (ay - 18) + '" x2="' + XM + '" y2="' + (ay + 18) + '" stroke="' + INK + '" stroke-width="3" stroke-dasharray="5 4"/>';
      [[low, X0], [high, X1]].forEach(function (m) {
        s += '<line class="mark" data-value="' + m[0] + '" x1="' + m[1] + '" y1="' + (ay - 22) + '" x2="' + m[1] + '" y2="' + (ay + 22) + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>';
      });
      [[low, X0], [high, X1], [mid, XM]].forEach(function (m) {
        var won = o.result && m[0] === target;
        if (won) s += '<rect class="won" x="' + (m[1] - 46) + '" y="' + (ay + 24) + '" width="92" height="34" rx="9" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>';
        if (m[0] === mid && (o.midLabel === false || (o.pin !== false && n === mid))) return;   // the pin already names the middle
        s += num(m[1], ay + 49, model.format(m[0]), 22, won ? GREEN : m[0] === mid ? MUTED : INK, 'middle', 'mark-label', ' data-value="' + m[0] + '"');
      });
      if (o.pin !== false) {
        var px = model.lineX(n, low, high), lx = Math.max(56, Math.min(344, px)), ly = y + 28;
        if (o.result && target !== n) {
          var tx2 = target === low ? X0 : X1, dir = tx2 > px ? 1 : -1, ax = y + 50;
          if (Math.abs(tx2 - px) > 20) s += '<path class="to-mark" data-from="' + n + '" data-to="' + target + '" d="M' + f1(px + dir * 6) + ',' + ax + ' L' + f1(tx2 - dir * 3) + ',' + ax +
            ' M' + f1(tx2 - dir * 15) + ',' + (ax - 9) + ' L' + f1(tx2 - dir * 3) + ',' + ax + ' L' + f1(tx2 - dir * 15) + ',' + (ax + 9) + '" fill="none" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
        }
        s += '<line x1="' + px + '" y1="' + (ly + 6) + '" x2="' + px + '" y2="' + (ay - 9) + '" stroke="' + RED + '" stroke-width="3"/>';
        s += '<circle class="pin" data-value="' + n + '" cx="' + px + '" cy="' + ay + '" r="9" fill="' + RED + '" stroke="#fff" stroke-width="2.5"/>';
        s += num(lx, ly, model.format(n), 26, RED, 'middle', 'pin-label');
      }
      return s;
    }
  };

  /* ---------- the widget ---------- */
  function blockLab(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'blocks', b: model.blocks(0), place: 'ones', last: null, n: 4350, to: 100, rounded: false };
    KL.ui.addStyle('m3-numbers-10000', '.nb3-lab .col,.nb3-lab .room{cursor:pointer}.nb3-row{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.6rem}' +
      '.nb3-row .wk-btn{min-height:52px;font-size:1rem;flex:1 1 9rem}.nb3-big{font-size:1.8rem;font-weight:900;white-space:nowrap}' +
      '.nb3-read{font-weight:800}.nb3-pane[hidden]{display:none}.nb3-lab .wk-seg button{min-height:46px}.nb3-steps .wk-btn{flex:1 1 4.5rem;min-height:50px}');
    var wrap = h('div.nb3-lab');
    host.appendChild(wrap);
    function fmt(n) { return model.format(n).replace(/ /g, ' '); }   // never break a number across lines
    function seg(role, options, get, set) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, typeof o.label === 'string' ? h('span', { text: o.label }) : bi(o.label)));
        });
      }
      draw();
      box.redraw = draw;
      return box;
    }

    var viewSeg = seg('view', [
      { value: 'blocks', label: { vi: 'Khối đếm', en: 'Blocks' } },
      { value: 'round', label: { vi: 'Làm tròn', en: 'Rounding' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); });
    wrap.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Chọn chế độ', en: 'Choose a view' }, 'span', 'wk-label'), viewSeg])]));

    /* ---------- blocks pane ---------- */
    var bPane = h('div.nb3-pane', { 'data-role': 'blocks-pane' });
    var bSvg = S.create(400, 346, { alt: { vi: 'Khối đếm xếp theo 4 cột: nghìn, trăm, chục, đơn vị; bên dưới là ngôi nhà 4 phòng ghi chữ số', en: 'Base-ten blocks in 4 columns: thousands, hundreds, tens, ones; below, a house with 4 rooms showing the digits' } });
    var bG = S.el('g');
    bSvg.appendChild(bG);
    bG.addEventListener('click', function (e) {
      var t = e.target;
      while (t && t !== bG && !(t.getAttribute && t.getAttribute('data-place'))) t = t.parentNode;
      var p = t && t !== bG && t.getAttribute('data-place');
      if (p) { st.place = p; st.last = null; drawBlocks(); }
    });
    var placeSeg = seg('place', PLACES.map(function (p) { return { value: p.id, label: { vi: p.vi, en: p.en } }; }),
      function () { return st.place; }, function (v) { st.place = v; st.last = null; drawBlocks(); });
    var plus = h('button.wk-btn', { type: 'button', 'data-role': 'plus', onclick: function () { act('add', 1); } });
    var minus = h('button.wk-btn', { type: 'button', 'data-role': 'minus', onclick: function () { act('add', -1); } });
    var up = h('button.wk-btn', { type: 'button', 'data-role': 'trade-up', onclick: function () { act('up'); } });
    var down = h('button.wk-btn', { type: 'button', 'data-role': 'trade-down', onclick: function () { act('down'); } });
    var presetSeg = h('div.wk-seg', { role: 'group', 'data-role': 'preset' });
    var big = h('div.wk-value.nb3-big', { 'data-role': 'number' });
    var read = h('div.wk-value.nb3-read', { 'data-role': 'read' });
    var sum = h('div.wk-value', { 'data-role': 'sum' });
    var bMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    bPane.appendChild(bSvg);
    bPane.appendChild(h('div.wk-group', null, [bi({ vi: 'Hàng đang chọn (chạm vào một cột)', en: 'Chosen place (tap a column)' }, 'span', 'wk-label'), placeSeg]));
    bPane.appendChild(h('div.nb3-row', null, [plus, minus]));
    bPane.appendChild(h('div.nb3-row', null, [up, down]));
    bPane.appendChild(h('div.wk-readout', null, [big, read, sum]));
    bPane.appendChild(bMsg);
    bPane.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Bắt đầu lại từ số', en: 'Start again from' }, 'span', 'wk-label'), presetSeg])]));
    wrap.appendChild(bPane);

    function act(kind, d) {
      var r = kind === 'add' ? model.add(st.b, st.place, d) : kind === 'up' ? model.tradeUp(st.b, st.place) : model.tradeDown(st.b, st.place);
      st.last = { kind: kind, d: d, r: r, place: st.place };
      if (r.ok) st.b = r.b;
      if (r.ok && kind === 'up') {
        ctx.done('trade');
        if (r.to !== 'thousands' && st.b[r.to] >= CAP) st.place = r.to;   // the place above is full now: the next trade is one press away
      }
      if (r.ok && kind === 'down') ctx.done('break');
      drawBlocks();
    }
    function drawPresets() {
      KL.ui.clear(presetSeg);
      model.PRESETS.forEach(function (v) {
        presetSeg.appendChild(h('button', { type: 'button', 'data-value': String(v), 'aria-pressed': model.value(st.b) === v && model.isTidy(st.b) ? 'true' : 'false',
          onclick: function () { st.b = model.blocks(v); st.last = null; drawBlocks(); } }, h('span', { text: fmt(v) })));
      });
    }
    function drawBlocks() {
      var p = model.place(st.place), n = model.value(st.b), tidy = model.isTidy(st.b);
      bG.innerHTML = model.blocksSvg(st.b, { y: 0, hi: st.place }) + model.houseSvg(st.b, { y: 194, hi: [st.place] });
      placeSeg.redraw(); drawPresets();
      var above = PLACES[p.index - 1], below = PLACES[p.index + 1];
      KL.ui.clear(plus).appendChild(bi({ vi: 'Thêm 1 ' + p.one.vi + ' (+' + fmt(p.size) + ')', en: 'Add 1 ' + p.one.en + ' (+' + fmt(p.size) + ')' }));
      KL.ui.clear(minus).appendChild(bi({ vi: 'Bớt 1 ' + p.one.vi + ' (−' + fmt(p.size) + ')', en: 'Take away 1 ' + p.one.en + ' (−' + fmt(p.size) + ')' }));
      KL.ui.clear(up).appendChild(bi(above ? { vi: 'Đổi 10 ' + p.vi + ' lấy 1 ' + above.vi, en: 'Trade 10 ' + p.en + ' for 1 ' + above.one.en }
        : { vi: '10 nghìn là 10 000', en: '10 thousands make 10 000' }));
      KL.ui.clear(down).appendChild(bi(below ? { vi: 'Đổi 1 ' + p.vi + ' lấy 10 ' + below.vi, en: 'Break 1 ' + p.one.en + ' into 10 ' + below.en }
        : { vi: 'Đơn vị là khối nhỏ nhất', en: 'Ones are the smallest blocks' }));
      up.disabled = !model.tradeUp(st.b, st.place).ok;
      down.disabled = !model.tradeDown(st.b, st.place).ok;
      KL.ui.clear(big).appendChild(h('span', { text: fmt(n) }));
      KL.ui.clear(read).appendChild(bi({ vi: 'Đọc là: ' + model.readVi(n), en: 'Say: ' + model.readEn(n) }));
      var parts = model.expand(n);
      KL.ui.clear(sum).appendChild(h('span', { text: parts.length < 2 ? fmt(n) : fmt(n) + ' = ' + parts.map(fmt).join(' + ') }));
      KL.ui.clear(bMsg).appendChild(bi(blockMessage(p, n, tidy)));
      if (tidy && n === 2005) ctx.done('build-2005');
      if (n === MAX && tidy) ctx.done('ten-thousand');
    }
    function blockMessage(p, n, tidy) {
      var L = st.last, full = PLACES.filter(function (q) { return q.id !== 'thousands' && st.b[q.id] >= 10; })[0];
      if (L && !L.r.ok) {
        var R = L.r.reason, q = model.place(L.place), qa = PLACES[q.index - 1], qb = PLACES[q.index + 1];
        if (R === 'full') return { vi: 'Cột ' + q.vi + ' đã có 10 khối. Con đổi 10 ' + q.vi + ' lấy 1 ' + (qa ? qa.vi : '') + ' trước nhé.', en: 'The ' + q.en + ' column already has 10. Trade 10 ' + q.en + ' for 1 ' + (qa ? qa.one.en : '') + ' first.' };
        if (R === 'empty' && L.kind === 'add') return qa && st.b[qa.id] > 0
          ? { vi: 'Cột ' + q.vi + ' hết khối rồi. Con đổi 1 ' + qa.vi + ' lấy 10 ' + q.vi + ' rồi bớt.', en: 'No ' + q.en + ' left. Break 1 ' + qa.one.en + ' into 10 ' + q.en + ', then take one away.' }
          : { vi: 'Cột ' + q.vi + ' không còn khối nào để bớt.', en: 'There are no ' + q.en + ' to take away.' };
        if (R === 'max') return { vi: 'Bài này chỉ đến 10 000, không thêm được nữa.', en: 'This lesson stops at 10 000. You cannot add more.' };
        if (R === 'notTen') return { vi: 'Cần đủ 10 ' + q.vi + ' mới đổi được 1 ' + (qa ? qa.vi : '') + '.', en: 'You need 10 ' + q.en + ' to trade for 1 ' + (qa ? qa.one.en : '') + '.' };
        if (R === 'lowerNotEmpty') return { vi: 'Cột ' + qb.vi + ' còn khối. Con bớt hết khối ở cột ' + qb.vi + ' rồi mới đổi.', en: 'The ' + qb.en + ' column is not empty. Take those away first, then break.' };
        if (R === 'top') return { vi: '10 nghìn là mười nghìn, viết 10 000.', en: '10 thousands is ten thousand, written 10 000.' };
        return { vi: 'Chưa làm được. Con thử nút khác nhé.', en: 'That does not work here. Try another button.' };
      }
      if (n === MAX && tidy) return { vi: '10 khối nghìn là mười nghìn, viết là 10 000. Số này có 5 chữ số.', en: '10 thousand cubes make ten thousand: 10 000. It has 5 digits.' };
      if (full) {
        var fa = PLACES[full.index - 1];
        if (L && L.r.ok && L.kind === 'up') return { vi: 'Đổi xong! Giờ cột ' + full.vi + ' lại đủ 10 khối. Bấm “Đổi 10 ' + full.vi + ' lấy 1 ' + fa.vi + '”.',
          en: 'Traded! Now the ' + full.en + ' column has 10 blocks too. Press “Trade 10 ' + full.en + ' for 1 ' + fa.one.en + '”.' };
        return { vi: 'Cột ' + full.vi + ' có 10 khối, mà một phòng chỉ ghi một chữ số. Đổi 10 ' + full.vi + ' lấy 1 ' + fa.vi + '.',
          en: 'The ' + full.en + ' column has 10 blocks, but a room holds one digit. Trade 10 ' + full.en + ' for 1 ' + fa.one.en + '.' };
      }
      if (L && L.r.ok && L.kind === 'up') return { vi: 'Đổi xong! 10 ' + model.place(L.place).vi + ' thành 1 ' + model.place(L.r.to).vi + '. Số vẫn là ' + fmt(n) + '.', en: 'Traded! 10 ' + model.place(L.place).en + ' became 1 ' + model.place(L.r.to).one.en + '. The number is still ' + fmt(n) + '.' };
      if (L && L.r.ok && L.kind === 'down') return { vi: 'Đổi xong! 1 ' + model.place(L.place).vi + ' thành 10 ' + model.place(L.r.to).vi + '. Số vẫn là ' + fmt(n) + '.', en: 'Done! 1 ' + model.place(L.place).one.en + ' became 10 ' + model.place(L.r.to).en + '. The number is still ' + fmt(n) + '.' };
      var zero = PLACES.filter(function (q) { return n >= q.size * 10 && st.b[q.id] === 0 && q.id !== 'thousands'; })[0];
      if (n >= 1000 && zero) return { vi: 'Hàng ' + zero.vi + ' không có khối nào, nên phòng ' + zero.vi + ' ghi 0.', en: 'There are no ' + zero.en + ', so the ' + zero.en + ' room shows 0.' };
      if (n === 0) return { vi: 'Con chạm vào một cột để chọn hàng, rồi bấm “Thêm 1”.', en: 'Tap a column to choose a place, then press “Add 1”.' };
      return { vi: 'Mỗi phòng ghi số khối của một hàng. Xem số và cách đọc thay đổi nhé.', en: 'Each room shows how many blocks a place has. Watch the number and its reading change.' };
    }

    /* ---------- rounding pane ---------- */
    var rPane = h('div.nb3-pane', { 'data-role': 'round-pane' });
    var rSvg = S.create(400, 146, { alt: { vi: 'Tia số giữa hai số tròn chục hoặc tròn trăm, có chấm đỏ là số cần làm tròn', en: 'A number line between two round numbers, with a red dot for the number to round' } });
    var rG = S.el('g');
    rSvg.appendChild(rG);
    var toSeg = seg('to', [
      { value: 10, label: { vi: 'Đến hàng chục', en: 'To the nearest ten' } },
      { value: 100, label: { vi: 'Đến hàng trăm', en: 'To the nearest hundred' } }
    ], function () { return st.to; }, function (v) { st.to = v; st.rounded = false; drawRound(); });
    var steps = h('div.nb3-row.nb3-steps', { 'data-role': 'steps' });
    [-100, -10, -1, 1, 10, 100].forEach(function (d) {
      steps.appendChild(h('button.wk-btn', { type: 'button', 'data-value': String(d), onclick: function () {
        st.n = Math.max(0, Math.min(MAX, st.n + d)); st.rounded = false; drawRound();
      } }, h('span', { text: (d > 0 ? '+' : '−') + Math.abs(d) })));
    });
    var roundBtn = h('button.wk-btn', { type: 'button', 'data-role': 'round', onclick: function () {
      st.rounded = true;
      if (st.n === 4350 && st.to === 100) ctx.done('round-4350');
      drawRound();
    } }, bi({ vi: 'Làm tròn', en: 'Round it' }));
    var rPresets = h('div.wk-seg', { role: 'group', 'data-role': 'round-preset' });
    var rBig = h('div.wk-value.nb3-big', { 'data-role': 'round-number' });
    var rMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'round-msg' });
    rPane.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Làm tròn', en: 'Round' }, 'span', 'wk-label'), toSeg])]));
    rPane.appendChild(rSvg);
    rPane.appendChild(steps);
    rPane.appendChild(h('div.nb3-row', null, [roundBtn]));
    rPane.appendChild(h('div.wk-readout', null, [rBig]));
    rPane.appendChild(rMsg);
    rPane.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Chọn số', en: 'Pick a number' }, 'span', 'wk-label'), rPresets])]));
    wrap.appendChild(rPane);

    function drawRound() {
      var I = model.roundInfo(st.n, st.to), look = model.place(I.look), name = st.to === 100 ? { vi: 'trăm', en: 'hundred' } : { vi: 'chục', en: 'ten' };
      rG.innerHTML = model.lineSvg(st.n, st.to, { y: 0, result: st.rounded });
      toSeg.redraw();
      KL.ui.clear(rPresets);
      model.ROUND_PRESETS.forEach(function (v) {
        rPresets.appendChild(h('button', { type: 'button', 'data-value': String(v), 'aria-pressed': st.n === v ? 'true' : 'false',
          onclick: function () { st.n = v; st.rounded = false; drawRound(); } }, h('span', { text: fmt(v) })));
      });
      KL.ui.clear(rBig).appendChild(h('span', { text: st.rounded ? fmt(st.n) + ' → ' + fmt(I.result) : fmt(st.n) }));
      var m;
      if (!st.rounded) {
        m = I.exact ? { vi: fmt(st.n) + ' đã là số tròn ' + name.vi + '. Bấm “Làm tròn” xem sao.', en: fmt(st.n) + ' is already a round ' + name.en + '. Press “Round it” to see.' }
          : { vi: fmt(st.n) + ' nằm giữa ' + fmt(I.low) + ' và ' + fmt(I.high) + '. Gần số nào hơn? Đoán rồi bấm “Làm tròn”.', en: fmt(st.n) + ' is between ' + fmt(I.low) + ' and ' + fmt(I.high) + '. Which is nearer? Guess, then press “Round it”.' };
      } else if (I.exact) {
        m = { vi: fmt(st.n) + ' đã tròn ' + name.vi + ' nên giữ nguyên.', en: fmt(st.n) + ' is already a round ' + name.en + ', so it stays the same.' };
      } else {
        var head = { vi: 'Chữ số hàng ' + look.vi + ' là ' + I.digit + '. ', en: 'The ' + look.en + ' digit is ' + I.digit + '. ' };
        m = I.up
          ? { vi: head.vi + (I.middle ? 'Số ở chính giữa thì làm tròn lên: ' : 'Từ 5 trở lên thì làm tròn lên: ') + fmt(I.result) + '.',
              en: head.en + (I.middle ? 'Exactly in the middle rounds up: ' : '5 or more rounds up: ') + fmt(I.result) + '.' }
          : { vi: head.vi + 'Bé hơn 5 thì làm tròn xuống: ' + fmt(I.result) + '.', en: head.en + 'Less than 5 rounds down: ' + fmt(I.result) + '.' };
      }
      KL.ui.clear(rMsg).appendChild(bi(m));
    }

    function show() {
      bPane.hidden = st.view !== 'blocks'; rPane.hidden = st.view !== 'round';
      if (st.view === 'blocks') drawBlocks(); else drawRound();
    }
    show();
    return { destroy: function () {} };
  }
  blockLab.model = model;

  KL.registerWidget('m3-numbers-10000/block-lab', blockLab);
})(typeof window !== 'undefined' ? window : globalThis);
