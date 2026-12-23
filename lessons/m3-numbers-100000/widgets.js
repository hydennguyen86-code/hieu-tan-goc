/* [Opus] m3-numbers-100000 widgets: "place-lab" = number cards (thẻ số 10 000, 1 000, 100, 10, 1) for numbers up to 100 000,
 * with three views (Toán 3 KNTT, Chủ đề 11, Bài 59–62):
 *   - Cards: choose a place (chục nghìn, nghìn, trăm, chục, đơn vị), add or take away one card. A place may hold up to 10 cards:
 *     with 10 the child must trade them ("Đổi 10 thẻ 1 000 lấy 1 thẻ 10 000"), and a card can be broken back into 10 of the place
 *     below. The 5-room house under the cards shows the digits (a room with 10 is drawn red: one room holds one digit).
 *     Readouts: the number written the SGK way (42 357), read in Vietnamese and English, and as a sum.
 *   - Compare: two numbers in place columns; "So hàng tiếp" compares one place at a time from the left until the first difference.
 *   - Rounding: a number line between two round thousands (or ten thousands); "Làm tròn" slides the number to the nearer mark.
 * Pure model: KL.widgets['m3-numbers-100000/place-lab'].model (no DOM; it also draws the SVG strings the lesson pictures use).
 *
 * Vietnamese reading rules (same as m3-numbers-10000 and m4-big-numbers, restricted to 0..100 000):
 *   - 10-19 "mười ...", 20-90 "... mươi"; after "mươi": 1 -> "mốt", 4 -> "tư", 5 -> "lăm"; after "mười": 5 -> "lăm";
 *   - 0 tens with non-zero ones after a hundreds word: "linh" (30 005 = ba mươi nghìn không trăm linh năm);
 *   - after "nghìn" the hundreds are always said, also when 0: 30 050 = ba mươi nghìn không trăm năm mươi;
 *   - 40 000 = bốn mươi nghìn (nothing after); 100 000 = một trăm nghìn; 0 = không.
 * Rounding (Toán 3, Bài 61): look at the digit just right of the rounding place; 0-4 round down, 5-9 round up (46 700 -> 47 000).
 *
 * Counted shapes (for tests): <g class="card" data-place data-value> one number card. House: <rect class="room" data-place>,
 * digits <text class="dg" data-place>. Compare: <rect class="cmp-cell" data-place data-state>. Number line: <line class="mark"
 * data-value> (the two round numbers), <circle class="pin" data-value>, <path class="to-mark" data-to>. */
(function (root) {
  'use strict';
  var KL = root.KL;

  var MAX = 100000, CAP = 10, ROUND_MIN = 1000;   // the rounding buttons stop at 1 000: rounding 100 to 0 is right but strange in grade 3
  var PLACES = [
    { id: 'tenThousands', size: 10000, vi: 'chục nghìn', en: 'ten thousands', one: { vi: 'thẻ 10 000', en: '10 000 card' }, ink: '#be123c', fill: '#ffe4e6', block: '#fda4af' },
    { id: 'thousands', size: 1000, vi: 'nghìn', en: 'thousands', one: { vi: 'thẻ 1 000', en: '1 000 card' }, ink: '#6d28d9', fill: '#ede9fe', block: '#c4b5fd' },
    { id: 'hundreds', size: 100, vi: 'trăm', en: 'hundreds', one: { vi: 'thẻ 100', en: '100 card' }, ink: '#1d4ed8', fill: '#dbeafe', block: '#93c5fd' },
    { id: 'tens', size: 10, vi: 'chục', en: 'tens', one: { vi: 'thẻ 10', en: '10 card' }, ink: '#15803d', fill: '#dcfce7', block: '#86efac' },
    { id: 'ones', size: 1, vi: 'đơn vị', en: 'ones', one: { vi: 'thẻ 1', en: '1 card' }, ink: '#c2410c', fill: '#ffedd5', block: '#fdba74' }
  ];
  var BY_ID = {};
  PLACES.forEach(function (p, i) { p.index = i; BY_ID[p.id] = p; });
  /* the sixth place, only for the 1 of 100 000 (compare pictures); not a card place */
  var HT = { id: 'hundredThousands', size: 100000, vi: 'trăm nghìn', en: 'hundred thousands', ink: '#b45309', fill: '#fef3c7' };

  var U_VI = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  var ONES_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
    'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var TENS_EN = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', HI = '#fde047';

  function isNum(n) { return typeof n === 'number' && Math.floor(n) === n && n >= 0 && n <= MAX; }
  function check(n) { if (!isNum(n)) throw new Error('m3-numbers-100000: need a whole number 0..100 000, got ' + n); }
  function placeOf(p) { var x = BY_ID[p]; if (!x) throw new Error('m3-numbers-100000: unknown place ' + p); return x; }
  function f1(v) { return +(+v).toFixed(1); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function num(x, y, s, size, fill, anchor, cls, extra) {   // a number: same in both languages, one line
    return '<text' + (cls ? ' class="' + cls + '"' : '') + (extra || '') + ' x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + size +
      '" font-weight="800" fill="' + (fill || INK) + '">' + esc(s) + '</text>';
  }
  /* a bilingual label like KL.svg.t (English line under the Vietnamese one) */
  function label(x, y, vi, en, size, fill, anchor) {
    var a = ' x="' + f1(x) + '" text-anchor="' + (anchor || 'middle') + '" fill="' + (fill || INK) + '" font-weight="800"';
    if (!en || en === vi) return '<text' + a + ' y="' + f1(y) + '" font-size="' + size + '">' + esc(vi) + '</text>';
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + f1(y) + '" font-size="' + size + '">' + esc(vi) + '</text>' +
      '<text class="en"' + a + ' y="' + f1(y + Math.round(size * 1.05)) + '" font-size="' + Math.round(size * 0.8) + '">' + esc(en) + '</text></g>';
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
  function format(n) {
    check(n);
    var s = String(n), out = '';
    while (s.length > 3) { out = ' ' + s.slice(-3) + out; s = s.slice(0, -3); }
    return s + out;
  }

  /* ---------- number cards (STRING, coloured by place) ---------- */
  /** One card of place p, top-left (x, y), w x h; the value is written on it when withLabel. */
  /** Font size for a number label in a box w wide: as big as fits, up to max (22 for grade 3: about 18px on a phone), never below min.
   *  A bold digit is about 0.56 em wide, a space 0.28 em. */
  function fitSize(label, w, max, min) {
    var digits = label.replace(/\s/g, '').length, spaces = label.length - digits;
    return Math.max(min, Math.min(max, Math.floor((w - 6) / (digits * 0.56 + spaces * 0.28))));
  }
  function numCard(x, y, p, o) {
    o = o || {};
    var P = placeOf(p), w = o.w || 70, h = o.h || 30;
    var size = o.size || fitSize(format(P.size), w - 16, 22, 18);
    var s = '<g class="card" data-place="' + P.id + '" data-value="' + P.size + '"><rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + w + '" height="' + h +
      '" rx="6" fill="' + P.block + '" stroke="' + P.ink + '" stroke-width="2.5"/>';
    if (o.withLabel !== false) s += num(x + w / 2, y + h / 2 + size * 0.36, format(P.size), size, INK);
    return s + '</g>';
  }
  /** A pile of k cards of place p centred on cx, from y down; each card shifted by `step`. Only the front card is labelled. */
  function pile(cx, y, p, k, o) {
    o = o || {};
    var w = o.w || 70, h = o.h || 30, step = o.step == null ? 12 : o.step, s = '';
    for (var i = 0; i < k; i++) s += numCard(cx - w / 2, y + i * step, p, { w: w, h: h, size: o.size, withLabel: i === k - 1 });
    return s;
  }

  /* layout of the five place columns across a 400-wide frame */
  var COL = { x0: 4, w: 78.4 };
  function colX(i) { return COL.x0 + i * COL.w; }
  function colC(i) { return colX(i) + COL.w / 2; }
  /* number line geometry (400-wide frame) */
  var LINE = { x0: 56, x1: 344 };

  var model = {
    MAX: MAX,
    /** Most cards one place may hold before they must be traded (10 make 1). */
    CAP: CAP,
    PLACES: PLACES,
    /** Start numbers offered in the cards view, pairs in the compare view, numbers in the rounding view. */
    PRESETS: [0, 42357, 99999],
    PAIRS: [[67409, 67490], [9999, 10000], [80512, 79999], [93260, 92360], [31806, 31806]],
    ROUND_PRESETS: [46700, 74500, 34499, 98600, 5300],
    ROUND_TO: [1000, 10000],

    /** A place by id: 'tenThousands' | 'thousands' | 'hundreds' | 'tens' | 'ones'. */
    place: function (p) { return BY_ID[p] || null; },
    /** Written the SGK way, a space between thousands and hundreds: 42357 -> "42 357", 100000 -> "100 000", 999 -> "999". */
    format: format,
    /** Digits as written, left to right, no leading zeros: digits(30050) = [3,0,0,5,0], digits(0) = [0]. */
    digits: function (n) { check(n); return String(n).split('').map(Number); },
    /** The digit in a place: digitAt(42357, 'thousands') = 2 (0 when the number is too short). */
    digitAt: function (n, p) { check(n); return Math.floor(n / placeOf(p).size) % 10; },
    /** The value of the digit in a place: valueAt(42357, 'thousands') = 2 000. */
    valueAt: function (n, p) { return model.digitAt(n, p) * placeOf(p).size; },
    /** Read aloud in Vietnamese (SGK rules: linh, mười/mươi, mốt, tư, lăm; "không trăm" after "nghìn"). */
    readVi: function (n) {
      check(n);
      if (n === 0) return 'không';
      var th = Math.floor(n / 1000), rest = n % 1000, out = [];
      if (th) out.push(tripleVi(th, false) + ' nghìn');
      if (rest) out.push(tripleVi(rest, th > 0));
      return out.join(' ');
    },
    /** Read aloud in English (no "and"): 30050 -> "thirty thousand fifty", 100000 -> "one hundred thousand". */
    readEn: function (n) {
      check(n);
      if (n === 0) return 'zero';
      var th = Math.floor(n / 1000), rest = n % 1000, out = [];
      if (th) out.push(tripleEn(th) + ' thousand');
      if (rest) out.push(tripleEn(rest));
      return out.join(' ');
    },
    /** The number as a sum of its places, zeros left out: expand(42357) = [40000, 2000, 300, 50, 7], expand(30050) = [30000, 50]. */
    expand: function (n) {
      check(n);
      if (n === 0) return [0];
      var parts = [], s = String(n);
      for (var i = 0; i < s.length; i++) { var v = +s[i] * Math.pow(10, s.length - 1 - i); if (v) parts.push(v); }
      return parts;
    },
    /** expand(n) written out: "40 000 + 2 000 + 300 + 50 + 7". */
    expandText: function (n) { return model.expand(n).map(format).join(' + '); },
    /** -1 if a < b, 0 if equal, 1 if a > b. */
    compare: function (a, b) { check(a); check(b); return a < b ? -1 : a > b ? 1 : 0; },
    /** '<', '>' or '='. */
    sign: function (a, b) { return ['<', '=', '>'][model.compare(a, b) + 1]; },
    /** Why two numbers differ: 'digits' (not the same number of digits), else the first place from the left whose digits differ,
     *  or null when a = b. firstDiff(67409, 67490) = 'tens'. Both numbers must be below 100 000 to compare place by place. */
    firstDiff: function (a, b) {
      check(a); check(b);
      if (a === b) return null;
      var sa = String(a), sb = String(b);
      if (sa.length !== sb.length) return 'digits';
      for (var i = 0; i < sa.length; i++) if (sa[i] !== sb[i]) return PLACES[5 - sa.length + i].id;
      return null;
    },
    /** The compare steps the child walks through, from the left: [{ place, da, db, rel }] up to the first difference
     *  (all places when equal). Different numbers of digits: one step { place: 'digits', la, lb, rel }. */
    compareSteps: function (a, b) {
      check(a); check(b);
      var sa = String(a), sb = String(b), out = [], cols = sa.length > 5 ? [HT].concat(PLACES) : PLACES;
      if (sa.length !== sb.length) return [{ place: 'digits', la: sa.length, lb: sb.length, rel: sa.length < sb.length ? '<' : '>' }];
      for (var i = 0; i < sa.length; i++) {
        var p = cols[cols.length - sa.length + i].id, da = +sa[i], db = +sb[i];
        out.push({ place: p, da: da, db: db, rel: da < db ? '<' : da > db ? '>' : '=' });
        if (da !== db) break;
      }
      return out;
    },
    /** Round to the nearest 10, 100, 1 000 or 10 000. Halfway goes up: round(46500, 1000) = 47000, round(46499, 1000) = 46000. */
    round: function (n, to) {
      check(n);
      if ([10, 100, 1000, 10000].indexOf(to) < 0) throw new Error('m3-numbers-100000: round to 10, 100, 1 000 or 10 000, got ' + to);
      return Math.floor((n + to / 2) / to) * to;
    },
    /** The two round numbers around n on the line (n = 100 000 sits on the right mark). */
    bounds: function (n, to) {
      check(n);
      var low = Math.min(Math.floor(n / to) * to, MAX - to);
      return { low: low, high: low + to, mid: low + to / 2 };
    },
    /** Everything the rounding view says: the place looked at and its digit, up or down, the result. */
    roundInfo: function (n, to) {
      var b = model.bounds(n, to), r = model.round(n, to), look = PLACES.filter(function (p) { return p.size === to / 10; })[0];
      return { low: b.low, high: b.high, mid: b.mid, digit: Math.floor(n / (to / 10)) % 10, look: look.id,
        exact: n % to === 0, middle: n === b.mid, up: r > n, result: r };
    },
    /** x of n on the 400-wide number line from low (x = 56) to high (x = 344). */
    lineX: function (n, low, high) { return f1(LINE.x0 + (LINE.x1 - LINE.x0) * (n - low) / (high - low)); },

    /* ---------- cards ---------- */
    /** The tidy cards of n: cards(42357) = { tenThousands: 4, thousands: 2, hundreds: 3, tens: 5, ones: 7 }; cards(100000) has 10 ten thousands. */
    cards: function (n) {
      check(n);
      return { tenThousands: Math.floor(n / 10000), thousands: Math.floor(n / 1000) % 10, hundreds: Math.floor(n / 100) % 10, tens: Math.floor(n / 10) % 10, ones: n % 10 };
    },
    /** How much a set of cards is worth. */
    value: function (c) { return c.tenThousands * 10000 + c.thousands * 1000 + c.hundreds * 100 + c.tens * 10 + c.ones; },
    /** True when no place below ten thousands holds 10 cards, so each room of the house holds one digit. */
    isTidy: function (c) { return c.thousands < 10 && c.hundreds < 10 && c.tens < 10 && c.ones < 10; },
    /** Add (delta 1) or take away (delta -1) one card. Returns { c, ok, reason }:
     *  reason 'full' (that place already has 10: trade first), 'empty' (no card to take), 'max' (more than 100 000). */
    add: function (c, p, delta) {
      placeOf(p);
      var nc = Object.assign({}, c), d = delta < 0 ? -1 : 1;
      if (d > 0 && c[p] >= CAP) return { c: c, ok: false, reason: 'full' };
      if (d < 0 && c[p] <= 0) return { c: c, ok: false, reason: 'empty' };
      nc[p] += d;
      if (model.value(nc) > MAX) return { c: c, ok: false, reason: 'max' };
      return { c: nc, ok: true, reason: null };
    },
    /** Trade 10 cards of place p for 1 card of the place above. reason: 'top' (ten thousands), 'notTen', 'upperFull'. */
    tradeUp: function (c, p) {
      var x = placeOf(p);
      if (x.index === 0) return { c: c, ok: false, reason: 'top' };
      var up = PLACES[x.index - 1].id;
      if (c[p] < CAP) return { c: c, ok: false, reason: 'notTen' };
      if (c[up] >= CAP) return { c: c, ok: false, reason: 'upperFull' };
      var nc = Object.assign({}, c); nc[p] -= 10; nc[up] += 1;
      return { c: nc, ok: true, reason: null, to: up };
    },
    /** Break 1 card of place p into 10 cards of the place below (only when that place is empty, so it ends with 10).
     *  reason: 'bottom' (ones), 'empty' (no card of p), 'lowerNotEmpty'. */
    tradeDown: function (c, p) {
      var x = placeOf(p);
      if (x.index === 4) return { c: c, ok: false, reason: 'bottom' };
      var low = PLACES[x.index + 1].id;
      if (c[p] < 1) return { c: c, ok: false, reason: 'empty' };
      if (c[low] !== 0) return { c: c, ok: false, reason: 'lowerNotEmpty' };
      var nc = Object.assign({}, c); nc[p] -= 1; nc[low] += 10;
      return { c: nc, ok: true, reason: null, to: low };
    },

    /* ---------- STRING pictures (shared by the widget and the lesson pictures) ---------- */
    numCard: numCard,
    pile: pile,
    label: label,
    colX: colX,
    colC: colC,
    COL: COL,
    /** Card piles of c in five coloured columns across a 400-wide frame, from y; height 168. Up to 10 cards per place.
     *  Columns: <rect class="col" data-place>. o: { y=0, hi: place id to outline, step=13 (shift between stacked cards; up to 14 keeps 10 cards inside) }. */
    cardsSvg: function (c, o) {
      o = o || {};
      var y = o.y || 0, s = '';
      PLACES.forEach(function (p, i) {
        var on = o.hi === p.id;
        s += '<rect class="col" data-place="' + p.id + '" x="' + f1(colX(i) + 1) + '" y="' + y + '" width="' + f1(COL.w - 2) + '" height="168" rx="10" fill="' + p.fill +
          '" stroke="' + (on ? '#ca8a04' : p.ink) + '" stroke-width="' + (on ? 5 : 2) + '"' + (on ? '' : ' stroke-opacity=".45"') + '/>';
        s += pile(colC(i), y + 10, p.id, c[p.id], { w: p.id === 'tenThousands' ? 76 : 68, h: 30, step: o.step || 13 });
      });
      return s;
    },
    /** The place-value house: a roof and 5 rooms; on top of each room the value of one card of that place (10 000, 1 000, 100, 10, 1),
     *  one digit per room; 400 wide, height 132. c: a number or cards. o: { y=0, hi: [place ids] to colour yellow }.
     *  Before the number starts a room stays empty. A room holding 10 cards shows a red "10" (not allowed in a written number),
     *  except 10 ten thousands = 100 000. */
    houseSvg: function (c, o) {
      o = o || {};
      if (typeof c === 'number') c = model.cards(c);
      var y = o.y || 0, hi = o.hi || [], s = '', started = false;
      s += '<path class="roof" d="M4,' + (y + 30) + ' L30,' + (y + 3) + ' L370,' + (y + 3) + ' L396,' + (y + 30) + ' Z" fill="#fef3c7" stroke="#92400e" stroke-width="3" stroke-linejoin="round"/>';
      PLACES.forEach(function (p, i) {
        var rx = colX(i), on = hi.indexOf(p.id) >= 0, k = c[p.id];
        if (k > 0 || p.id === 'ones') started = true;
        s += '<rect class="lab" x="' + f1(rx) + '" y="' + (y + 32) + '" width="' + COL.w + '" height="40" fill="' + p.fill + '" stroke="' + p.ink + '" stroke-width="3"/>';
        s += num(colC(i), y + 59, format(p.size), fitSize(format(p.size), COL.w - 14, 22, 18), p.ink);   // '10 000' must not touch the walls
        s += '<rect class="room" data-place="' + p.id + '" x="' + f1(rx) + '" y="' + (y + 72) + '" width="' + COL.w + '" height="58" fill="' + (on ? HI : '#ffffff') + '" stroke="' + p.ink + '" stroke-width="3"/>';
        if (started) s += num(colC(i), y + 116, String(k), k >= 10 ? 32 : 40, k >= 10 && p.id !== 'tenThousands' ? RED : INK, 'middle', 'dg', ' data-place="' + p.id + '"');
      });
      return s;
    },
    /** Two numbers in place columns (right-aligned), compared one place at a time from the left; 400 wide, height 196 (+44 with result).
     *  o: { y=0, upto (steps shown, default all), result (write "a < b" under it) }.
     *  Cells: <rect class="cmp-cell" data-place data-state="same|diff|todo|none">. */
    compareSvg: function (a, b, o) {
      o = o || {};
      var y = o.y || 0, steps = model.compareSteps(a, b), upto = o.upto == null ? steps.length : o.upto, s = '';
      var sa = String(a), sb = String(b), state = {};
      /* 100 000 has six digits: then a sixth, narrower column is added on the left (the widget never offers it) */
      var cols = Math.max(sa.length, sb.length) > 5 ? [HT].concat(PLACES) : PLACES, n = cols.length, w = (400 - 2 * COL.x0) / n;
      steps.slice(0, upto).forEach(function (st) { if (st.place !== 'digits') state[st.place] = st.rel === '=' ? 'same' : 'diff'; });
      cols.forEach(function (p, i) {
        var x = COL.x0 + i * w, cx = x + w / 2;
        s += '<rect x="' + f1(x) + '" y="' + y + '" width="' + f1(w) + '" height="38" fill="' + p.fill + '" stroke="' + p.ink + '" stroke-width="3"/>' + num(cx, y + 26, format(p.size), fitSize(format(p.size), w - 14, 22, 18), p.ink);
        [[sa, y + 38], [sb, y + 92]].forEach(function (r) {
          var k = i - (n - r[0].length), has = k >= 0, st = has ? state[p.id] || 'todo' : 'none';
          var fill = st === 'diff' ? HI : st === 'same' ? '#dcfce7' : '#ffffff';
          s += '<rect class="cmp-cell" data-place="' + p.id + '" data-state="' + st + '" x="' + f1(x) + '" y="' + r[1] + '" width="' + f1(w) + '" height="54" fill="' + fill + '" stroke="' + p.ink + '" stroke-width="3"/>';
          if (has) s += num(cx, r[1] + 40, r[0][k], 36, INK);
        });
        var done = steps.slice(0, upto).filter(function (st) { return st.place === p.id; })[0];
        if (done) s += num(cx, y + 176, done.da + ' ' + done.rel + ' ' + done.db, 22, done.rel === '=' ? GREEN : RED, 'middle', 'cmp-rel');
      });
      if (steps[0].place === 'digits' && upto > 0) {
        s += label(200, y + 176, sa.length + ' chữ số ' + steps[0].rel + ' ' + sb.length + ' chữ số', sa.length + ' digits ' + steps[0].rel + ' ' + sb.length + ' digits', 22, RED);
      }
      if (o.result && upto >= steps.length) s += num(200, y + 228, format(a) + ' ' + model.sign(a, b) + ' ' + format(b), 32, INK, 'middle', 'cmp-result');
      return s;
    },
    /** Height of compareSvg (with or without the result line). */
    compareHeight: function (result) { return result ? 240 : 196; },
    /** Number line from the round number below n to the one above (10 small steps), from y; 400 wide, height 142.
     *  Left half (round down) blue, right half from the middle (round up) orange.
     *  o: { y=0, result (draw the arrow to the rounded number and frame it), pin=true }. */
    lineSvg: function (n, to, o) {
      o = o || {};
      var b = model.bounds(n, to), low = b.low, high = b.high, mid = b.mid;
      var y = o.y || 0, X0 = LINE.x0, X1 = LINE.x1, W = X1 - X0, XM = (X0 + X1) / 2, ay = y + 82, s = '';
      var target = model.round(n, to);
      s += '<rect class="zone-down" x="' + X0 + '" y="' + (ay - 14) + '" width="' + W / 2 + '" height="28" fill="#dbeafe"/>';
      s += '<rect class="zone-up" x="' + XM + '" y="' + (ay - 14) + '" width="' + W / 2 + '" height="28" fill="#ffedd5"/>';
      s += '<line class="axis" x1="' + (X0 - 30) + '" y1="' + ay + '" x2="' + (X1 + 30) + '" y2="' + ay + '" stroke="' + INK + '" stroke-width="3"/>';
      for (var k = 1; k < 10; k++) {
        if (k === 5) continue;
        var tx = f1(X0 + W * k / 10);
        s += '<line class="tick" data-value="' + (low + k * to / 10) + '" x1="' + tx + '" y1="' + (ay - 8) + '" x2="' + tx + '" y2="' + (ay + 8) + '" stroke="' + INK + '" stroke-width="2"/>';
      }
      s += '<line class="mid" data-value="' + mid + '" x1="' + XM + '" y1="' + (ay - 18) + '" x2="' + XM + '" y2="' + (ay + 18) + '" stroke="' + INK + '" stroke-width="3" stroke-dasharray="5 4"/>';
      [[low, X0], [high, X1]].forEach(function (m) {
        s += '<line class="mark" data-value="' + m[0] + '" x1="' + m[1] + '" y1="' + (ay - 22) + '" x2="' + m[1] + '" y2="' + (ay + 22) + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>';
      });
      [[low, X0], [high, X1], [mid, XM]].forEach(function (m) {
        var won = o.result && m[0] === target;
        if (won) s += '<rect class="won" x="' + (m[1] - 46) + '" y="' + (ay + 24) + '" width="92" height="34" rx="9" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>';
        if (m[0] === mid && o.pin !== false && n === mid) return;   // the pin already names the middle
        s += num(m[1], ay + 48, format(m[0]), 22, won ? GREEN : m[0] === mid ? MUTED : INK, 'middle', 'mark-label', ' data-value="' + m[0] + '"');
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
        s += num(lx, ly, format(n), 24, RED, 'middle', 'pin-label');
      }
      return s;
    }
  };

  /* ---------- the widget ---------- */
  function placeLab(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'cards', c: model.cards(0), place: 'ones', last: null, pair: 0, cmp: 0, n: 46700, to: 1000, rounded: false };
    KL.ui.addStyle('m3-numbers-100000', '.nb5-lab .col{cursor:pointer}.nb5-row{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.6rem}' +
      '.nb5-row .wk-btn{min-height:52px;font-size:1rem;flex:1 1 9rem}.nb5-big{font-size:1.8rem;font-weight:900;white-space:nowrap}' +
      '.nb5-read{font-weight:800}.nb5-pane[hidden]{display:none}.nb5-lab .wk-seg{flex-wrap:wrap}.nb5-lab .wk-seg button{min-height:46px}.nb5-steps .wk-btn{flex:1 1 5.5rem;min-height:50px}');
    var wrap = h('div.nb5-lab');
    host.appendChild(wrap);
    function fmt(n) { return format(n).replace(/ /g, ' '); }   // never break a number across lines
    function seg(role, options, get, set) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        (typeof options === 'function' ? options() : options).forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, typeof o.label === 'string' ? h('span', { text: o.label }) : bi(o.label)));
        });
      }
      draw();
      box.redraw = draw;
      return box;
    }

    var viewSeg = seg('view', [
      { value: 'cards', label: { vi: 'Thẻ số', en: 'Cards' } },
      { value: 'compare', label: { vi: 'So sánh', en: 'Compare' } },
      { value: 'round', label: { vi: 'Làm tròn', en: 'Rounding' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); });
    wrap.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Chọn chế độ', en: 'Choose a view' }, 'span', 'wk-label'), viewSeg])]));

    /* ---------- cards pane ---------- */
    var cPane = h('div.nb5-pane', { 'data-role': 'cards-pane' });
    var cSvg = S.create(400, 312, { alt: { vi: 'Thẻ số xếp theo 5 cột: 10 000, 1 000, 100, 10, 1; bên dưới là ngôi nhà 5 phòng ghi chữ số', en: 'Number cards in 5 columns: 10 000, 1 000, 100, 10, 1; below, a house with 5 rooms showing the digits' } });
    var cG = S.el('g');
    cSvg.appendChild(cG);
    cG.addEventListener('click', function (e) {
      var t = e.target;
      while (t && t !== cG && !(t.getAttribute && t.getAttribute('data-place'))) t = t.parentNode;
      var p = t && t !== cG && t.getAttribute('data-place');
      if (p) { st.place = p; st.last = null; drawCards(); }
    });
    var placeSeg = seg('place', PLACES.map(function (p) { return { value: p.id, label: { vi: p.vi, en: p.en } }; }),
      function () { return st.place; }, function (v) { st.place = v; st.last = null; drawCards(); });
    var plus = h('button.wk-btn', { type: 'button', 'data-role': 'plus', onclick: function () { act('add', 1); } });
    var minus = h('button.wk-btn', { type: 'button', 'data-role': 'minus', onclick: function () { act('add', -1); } });
    var up = h('button.wk-btn', { type: 'button', 'data-role': 'trade-up', onclick: function () { act('up'); } });
    var down = h('button.wk-btn', { type: 'button', 'data-role': 'trade-down', onclick: function () { act('down'); } });
    var presetSeg = h('div.wk-seg', { role: 'group', 'data-role': 'preset' });
    var big = h('div.wk-value.nb5-big', { 'data-role': 'number' });
    var read = h('div.wk-value.nb5-read', { 'data-role': 'read' });
    var sum = h('div.wk-value', { 'data-role': 'sum' });
    var cMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    cPane.appendChild(cSvg);
    cPane.appendChild(h('div.wk-group', null, [bi({ vi: 'Hàng đang chọn (chạm vào một cột)', en: 'Chosen place (tap a column)' }, 'span', 'wk-label'), placeSeg]));
    cPane.appendChild(h('div.nb5-row', null, [plus, minus]));
    cPane.appendChild(h('div.nb5-row', null, [up, down]));
    cPane.appendChild(h('div.wk-readout', null, [big, read, sum]));
    cPane.appendChild(cMsg);
    cPane.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Bắt đầu lại từ số', en: 'Start again from' }, 'span', 'wk-label'), presetSeg])]));
    wrap.appendChild(cPane);

    function act(kind, d) {
      var r = kind === 'add' ? model.add(st.c, st.place, d) : kind === 'up' ? model.tradeUp(st.c, st.place) : model.tradeDown(st.c, st.place);
      st.last = { kind: kind, d: d, r: r, place: st.place };
      if (r.ok) st.c = r.c;
      if (r.ok && kind === 'down') st.place = r.to;   // the place below now has 10 cards: taking one away is one press away
      if (r.ok && kind === 'up') {
        ctx.done('trade');
        if (r.to !== 'tenThousands' && st.c[r.to] >= CAP) st.place = r.to;   // the place above is full now: the next trade is one press away
      }
      drawCards();
    }
    function drawPresets() {
      KL.ui.clear(presetSeg);
      model.PRESETS.forEach(function (v) {
        presetSeg.appendChild(h('button', { type: 'button', 'data-value': String(v), 'aria-pressed': model.value(st.c) === v && model.isTidy(st.c) ? 'true' : 'false',
          onclick: function () { st.c = model.cards(v); st.last = null; drawCards(); } }, h('span', { text: fmt(v) })));
      });
    }
    function drawCards() {
      var p = model.place(st.place), n = model.value(st.c), tidy = model.isTidy(st.c);
      cG.innerHTML = model.cardsSvg(st.c, { y: 0, hi: st.place }) + model.houseSvg(st.c, { y: 176, hi: [st.place] });
      placeSeg.redraw(); drawPresets();
      var above = PLACES[p.index - 1], below = PLACES[p.index + 1];
      KL.ui.clear(plus).appendChild(bi({ vi: 'Thêm 1 ' + p.one.vi + ' (+' + fmt(p.size) + ')', en: 'Add one ' + p.one.en + ' (+' + fmt(p.size) + ')' }));
      KL.ui.clear(minus).appendChild(bi({ vi: 'Bớt 1 ' + p.one.vi + ' (−' + fmt(p.size) + ')', en: 'Take away one ' + p.one.en + ' (−' + fmt(p.size) + ')' }));
      KL.ui.clear(up).appendChild(bi(above ? { vi: 'Đổi 10 ' + p.one.vi + ' lấy 1 ' + above.one.vi, en: 'Trade ten ' + p.one.en + 's for one ' + above.one.en }
        : { vi: '10 thẻ 10 000 là 100 000', en: '10 cards of 10 000 make 100 000' }));
      KL.ui.clear(down).appendChild(bi(below ? { vi: 'Đổi 1 ' + p.one.vi + ' lấy 10 ' + below.one.vi, en: 'Break one ' + p.one.en + ' into ten ' + below.one.en + 's' }
        : { vi: 'Thẻ 1 là thẻ nhỏ nhất', en: 'The 1 card is the smallest' }));
      up.disabled = !model.tradeUp(st.c, st.place).ok;
      down.disabled = !model.tradeDown(st.c, st.place).ok;
      KL.ui.clear(big).appendChild(h('span', { text: fmt(n) }));
      KL.ui.clear(read).appendChild(bi({ vi: 'Đọc là: ' + model.readVi(n), en: 'Say: ' + model.readEn(n) }));
      var parts = model.expand(n);
      KL.ui.clear(sum).appendChild(h('span', { text: parts.length < 2 ? fmt(n) : fmt(n) + ' = ' + parts.map(fmt).join(' + ') }));
      KL.ui.clear(cMsg).appendChild(bi(cardMessage(n, tidy)));
      if (tidy && n === 30050) ctx.done('build-30050');
      if (n === MAX && tidy) ctx.done('hundred-thousand');
    }
    function cardMessage(n, tidy) {
      var L = st.last, full = PLACES.filter(function (q) { return q.id !== 'tenThousands' && st.c[q.id] >= 10; })[0];
      if (L && !L.r.ok) {
        var R = L.r.reason, q = model.place(L.place), qa = PLACES[q.index - 1], qb = PLACES[q.index + 1];
        if (R === 'full') return qa ? { vi: 'Cột ' + q.vi + ' đã có 10 thẻ. Con đổi 10 ' + q.one.vi + ' lấy 1 ' + qa.one.vi + ' trước nhé.', en: 'The ' + q.en + ' column already has 10 cards. Trade them for one ' + qa.one.en + ' first.' }
          : { vi: '10 thẻ 10 000 là 100 000 rồi, không thêm được nữa.', en: '10 cards of 10 000 already make 100 000. You cannot add more.' };
        if (R === 'empty' && L.kind === 'add') return qa && st.c[qa.id] > 0
          ? { vi: 'Cột ' + q.vi + ' hết thẻ rồi. Con đổi 1 ' + qa.one.vi + ' lấy 10 ' + q.one.vi + ' rồi bớt.', en: 'No ' + q.en + ' left. Break one ' + qa.one.en + ' into ten ' + q.one.en + 's, then take one away.' }
          : { vi: 'Cột ' + q.vi + ' không còn thẻ nào để bớt.', en: 'There are no ' + q.en + ' cards to take away.' };
        if (R === 'max') return { vi: 'Bài này chỉ đến 100 000, không thêm được nữa.', en: 'This lesson stops at 100 000. You cannot add more.' };
        if (R === 'notTen') return { vi: 'Cần đủ 10 ' + q.one.vi + ' mới đổi được 1 ' + qa.one.vi + '.', en: 'You need ten ' + q.one.en + 's to trade for one ' + qa.one.en + '.' };
        if (R === 'lowerNotEmpty') return { vi: 'Cột ' + qb.vi + ' còn thẻ. Con bớt hết thẻ ở cột ' + qb.vi + ' rồi mới đổi.', en: 'The ' + qb.en + ' column is not empty. Take those cards away first, then break.' };
        return { vi: 'Chưa làm được. Con thử nút khác nhé.', en: 'That does not work here. Try another button.' };
      }
      /* a break always leaves 10 cards in the place below, so say what just happened before the "10 cards" advice (that advice would undo it) */
      if (L && L.r.ok && L.kind === 'down') return { vi: 'Đổi xong! 1 ' + model.place(L.place).one.vi + ' thành 10 ' + model.place(L.r.to).one.vi + '. Số vẫn là ' + fmt(n) + '. Giờ con bớt ' + model.place(L.r.to).one.vi + ' được rồi.',
        en: 'Done! One ' + model.place(L.place).one.en + ' became ten ' + model.place(L.r.to).one.en + 's. The number is still ' + fmt(n) + '. Now you can take a ' + model.place(L.r.to).one.en + ' away.' };
      if (n === MAX && tidy) return { vi: '10 chục nghìn là một trăm nghìn, viết là 100 000. Số này có 6 chữ số.', en: '10 ten thousands make one hundred thousand: 100 000. It has 6 digits.' };
      if (full) {
        var fa = PLACES[full.index - 1];
        if (L && L.r.ok && L.kind === 'up') return { vi: 'Đổi xong! Giờ cột ' + full.vi + ' lại đủ 10 thẻ. Bấm “Đổi 10 ' + full.one.vi + ' lấy 1 ' + fa.one.vi + '”.',
          en: 'Traded! Now the ' + full.en + ' column has 10 cards too. Press “Trade ten ' + full.one.en + 's for one ' + fa.one.en + '”.' };
        return { vi: 'Cột ' + full.vi + ' có 10 thẻ, mà một phòng chỉ ghi một chữ số. Con bớt đi một thẻ, hoặc đổi 10 ' + full.one.vi + ' lấy 1 ' + fa.one.vi + '.',
          en: 'The ' + full.en + ' column has 10 cards, but a room holds one digit. Take one away, or trade ten ' + full.one.en + 's for one ' + fa.one.en + '.' };
      }
      if (L && L.r.ok && L.kind === 'up') return { vi: 'Đổi xong! 10 ' + model.place(L.place).one.vi + ' thành 1 ' + model.place(L.r.to).one.vi + '. Số vẫn là ' + fmt(n) + '.', en: 'Traded! Ten ' + model.place(L.place).one.en + 's became one ' + model.place(L.r.to).one.en + '. The number is still ' + fmt(n) + '.' };
      var zero = PLACES.filter(function (q) { return n >= q.size * 10 && st.c[q.id] === 0 && q.id !== 'tenThousands'; })[0];
      if (n >= 10000 && zero) return { vi: 'Hàng ' + zero.vi + ' không có thẻ nào, nên phòng ' + fmt(zero.size) + ' ghi 0.', en: 'There are no ' + zero.en + ', so the ' + fmt(zero.size) + ' room shows 0.' };
      if (n === 0) return { vi: 'Con chạm vào một cột để chọn hàng, rồi bấm “Thêm 1”.', en: 'Tap a column to choose a place, then press “Add 1”.' };
      return { vi: 'Mỗi phòng ghi số thẻ của một hàng. Xem số và cách đọc thay đổi nhé.', en: 'Each room shows how many cards a place has. Watch the number and its reading change.' };
    }

    /* ---------- compare pane ---------- */
    var kPane = h('div.nb5-pane', { 'data-role': 'compare-pane' });
    var kSvg = S.create(400, 240, { alt: { vi: 'Hai số xếp theo hàng, so từng hàng từ trái sang phải', en: 'Two numbers in place columns, compared place by place from the left' } });
    var kG = S.el('g');
    kSvg.appendChild(kG);
    function pairLabel(p) { return fmt(p[0]) + ' … ' + fmt(p[1]); }
    var pairSeg = seg('pair', model.PAIRS.map(function (p, i) { return { value: i, label: pairLabel(p) }; }),
      function () { return st.pair; }, function (v) { st.pair = v; st.cmp = 0; drawCompare(); });
    var stepBtn = h('button.wk-btn', { type: 'button', 'data-role': 'cmp-step', onclick: function () { st.cmp++; drawCompare(); } }, bi({ vi: 'So hàng tiếp', en: 'Next place' }));
    var againBtn = h('button.wk-btn', { type: 'button', 'data-role': 'cmp-reset', onclick: function () { st.cmp = 0; drawCompare(); } }, bi({ vi: 'So lại', en: 'Start again' }));
    var kBig = h('div.wk-value.nb5-big', { 'data-role': 'cmp-number' });
    var kMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'cmp-msg' });
    kPane.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Chọn hai số', en: 'Pick two numbers' }, 'span', 'wk-label'), pairSeg])]));
    kPane.appendChild(kSvg);
    kPane.appendChild(h('div.nb5-row', null, [stepBtn, againBtn]));
    kPane.appendChild(h('div.wk-readout', null, [kBig]));
    kPane.appendChild(kMsg);
    wrap.appendChild(kPane);

    function drawCompare() {
      var p = model.PAIRS[st.pair], a = p[0], b = p[1], steps = model.compareSteps(a, b), k = Math.min(st.cmp, steps.length), done = k >= steps.length;
      kG.innerHTML = model.compareSvg(a, b, { y: 0, upto: k, result: done });
      pairSeg.redraw();
      stepBtn.disabled = done; againBtn.disabled = k === 0;
      KL.ui.clear(kBig).appendChild(h('span', { text: fmt(a) + ' ' + (done ? model.sign(a, b) : '?') + ' ' + fmt(b) }));
      var m;
      if (k === 0) m = { vi: 'Đếm chữ số trước. Bằng nhau thì so từ hàng bên trái. Bấm “So hàng tiếp”.', en: 'Count the digits first. If equal, compare from the left. Press “Next place”.' };
      else {
        var last = steps[k - 1];
        if (last.place === 'digits') m = { vi: fmt(a) + ' có ' + last.la + ' chữ số, ' + fmt(b) + ' có ' + last.lb + ' chữ số. Số nhiều chữ số hơn thì lớn hơn: ' + fmt(a) + ' ' + model.sign(a, b) + ' ' + fmt(b) + '.',
          en: fmt(a) + ' has ' + last.la + ' digits, ' + fmt(b) + ' has ' + last.lb + '. More digits means bigger: ' + fmt(a) + ' ' + model.sign(a, b) + ' ' + fmt(b) + '.' };
        else {
          var P = model.place(last.place), head = { vi: 'Hàng ' + P.vi + ': ' + last.da + ' ' + last.rel + ' ' + last.db + '. ', en: P.en.charAt(0).toUpperCase() + P.en.slice(1) + ': ' + last.da + ' ' + last.rel + ' ' + last.db + '. ' };
          if (last.rel !== '=') m = { vi: head.vi + 'Hai chữ số đã khác nhau, nên ' + fmt(a) + ' ' + last.rel + ' ' + fmt(b) + '.', en: head.en + 'The digits differ, so ' + fmt(a) + ' ' + last.rel + ' ' + fmt(b) + '.' };
          else if (done) m = { vi: head.vi + 'Mọi hàng đều bằng nhau nên hai số bằng nhau.', en: head.en + 'Every place is the same, so the numbers are equal.' };
          else m = { vi: head.vi + 'Bằng nhau thì so tiếp hàng bên phải.', en: head.en + 'Equal, so compare the next place to the right.' };
        }
      }
      KL.ui.clear(kMsg).appendChild(bi(m));
      if (done) ctx.done('compare');
    }

    /* ---------- rounding pane ---------- */
    var rPane = h('div.nb5-pane', { 'data-role': 'round-pane' });
    var rSvg = S.create(400, 146, { alt: { vi: 'Tia số giữa hai số tròn nghìn hoặc tròn chục nghìn, có chấm đỏ là số cần làm tròn', en: 'A number line between two round thousands or ten thousands, with a red dot for the number to round' } });
    var rG = S.el('g');
    rSvg.appendChild(rG);
    var toSeg = seg('to', [
      { value: 1000, label: { vi: 'Đến hàng nghìn', en: 'To the nearest thousand' } },
      { value: 10000, label: { vi: 'Đến hàng chục nghìn', en: 'To the nearest ten thousand' } }
    ], function () { return st.to; }, function (v) { st.to = v; st.rounded = false; drawRound(); });
    var steps = h('div.nb5-row.nb5-steps', { 'data-role': 'steps' });
    [-10000, -1000, -100, 100, 1000, 10000].forEach(function (d) {
      steps.appendChild(h('button.wk-btn', { type: 'button', 'data-value': String(d), onclick: function () {
        st.n = Math.max(ROUND_MIN, Math.min(MAX, st.n + d)); st.rounded = false; drawRound();
      } }, h('span', { text: (d > 0 ? '+' : '−') + fmt(Math.abs(d)) })));
    });
    var roundBtn = h('button.wk-btn', { type: 'button', 'data-role': 'round', onclick: function () {
      st.rounded = true;
      if (st.n === 46700 && st.to === 10000) ctx.done('round-46700');
      drawRound();
    } }, bi({ vi: 'Làm tròn', en: 'Round it' }));
    var rPresets = h('div.wk-seg', { role: 'group', 'data-role': 'round-preset' });
    var rBig = h('div.wk-value.nb5-big', { 'data-role': 'round-number' });
    var rMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'round-msg' });
    rPane.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Làm tròn', en: 'Round' }, 'span', 'wk-label'), toSeg])]));
    rPane.appendChild(rSvg);
    rPane.appendChild(steps);
    rPane.appendChild(h('div.nb5-row', null, [roundBtn]));
    rPane.appendChild(h('div.wk-readout', null, [rBig]));
    rPane.appendChild(rMsg);
    rPane.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Chọn số', en: 'Pick a number' }, 'span', 'wk-label'), rPresets])]));
    wrap.appendChild(rPane);

    function drawRound() {
      var I = model.roundInfo(st.n, st.to), look = model.place(I.look), name = st.to === 10000 ? { vi: 'chục nghìn', en: 'ten thousand' } : { vi: 'nghìn', en: 'thousand' };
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
      cPane.hidden = st.view !== 'cards'; kPane.hidden = st.view !== 'compare'; rPane.hidden = st.view !== 'round';
      if (st.view === 'cards') drawCards(); else if (st.view === 'compare') drawCompare(); else drawRound();
    }
    show();
    return { destroy: function () {} };
  }
  placeLab.model = model;

  KL.registerWidget('m3-numbers-100000/place-lab', placeLab);
})(typeof window !== 'undefined' ? window : globalThis);
