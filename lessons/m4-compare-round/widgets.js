/* [Opus] m4-compare-round widgets: "round-line" = a piece of the number line between two round marks.
 * Mode "round": +/- buttons move the number, buttons choose the place to round to; "Round" slides the pin to the nearer mark.
 * Mode "compare": two numbers written in place-value columns; the first place (from the left) where they differ is yellow.
 * Pure model: KL.widgets['m4-compare-round/round-line'].model (no DOM). The lesson pictures use the same drawing functions
 * (lineSvg, columnsSvg) so every position in the lesson is computed, never placed by eye.
 *
 * Rules (Chương trình GDPT 2018 lớp 4):
 *   - compare: more digits -> bigger; same number of digits -> compare digit pairs from the left, the first different pair decides.
 *   - round to a place: look at the digit in the place just after it; 0-4 -> round down (keep), 5-9 -> round up (+1, carrying if needed);
 *     all places after the rounding place become 0.
 *   - natural numbers: 0, 1, 2, ...; n + 1 is the next one (liền sau), n - 1 the one before (liền trước); 0 has none before it.
 *
 * Number line geometry (viewBox 400 wide): the mark "low" sits at x = LINE.x0 = 70, "high" at x = LINE.x1 = 330,
 * a number n is drawn at x = 70 + 260 * (n - low) / (high - low)  (model.lineX). Classes in the SVG:
 *   <line class="mark" data-value>, <line class="mid" data-value>, <line class="tick">, <circle class="pin" data-value cx>,
 *   <text class="mark-label" data-value>, <path class="to-mark" data-from data-to>, <text class="zone-digit" data-digit>.
 * Columns: <rect class="cell" data-row="a|b" data-pow>, <text class="dg" data-row data-pow>, highlighted cells have class "cell hi".
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var MAX = 999999999;
  var POW = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000];
  var PLACES = [
    { id: 'ones',              pow: 0, vi: 'đơn vị',     en: 'ones' },
    { id: 'tens',              pow: 1, vi: 'chục',       en: 'tens' },
    { id: 'hundreds',          pow: 2, vi: 'trăm',       en: 'hundreds' },
    { id: 'thousands',         pow: 3, vi: 'nghìn',      en: 'thousands' },
    { id: 'ten-thousands',     pow: 4, vi: 'chục nghìn', en: 'ten thousands' },
    { id: 'hundred-thousands', pow: 5, vi: 'trăm nghìn', en: 'hundred thousands' },
    { id: 'millions',          pow: 6, vi: 'triệu',      en: 'millions' },
    { id: 'ten-millions',      pow: 7, vi: 'chục triệu', en: 'ten millions' },
    { id: 'hundred-millions',  pow: 8, vi: 'trăm triệu', en: 'hundred millions' }
  ];
  /* period colours: the same as m4-big-numbers (millions purple, thousands blue, ones orange) */
  var CLASSES = [
    { id: 'units',     fill: '#ffedd5', ink: '#c2410c' },
    { id: 'thousands', fill: '#dbeafe', ink: '#1d4ed8' },
    { id: 'millions',  fill: '#ede9fe', ink: '#6d28d9' }
  ];
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', HI = '#fde047';
  var DOWN = { fill: '#dbeafe', ink: '#1d4ed8' }, UP = { fill: '#ffedd5', ink: '#c2410c' };
  var LINE = { x0: 70, x1: 330 };

  function isNum(n) { return typeof n === 'number' && Math.floor(n) === n && n >= 0 && n <= MAX; }
  function check(n) { if (!isNum(n)) throw new Error('m4-compare-round: need a whole number 0..999 999 999, got ' + n); }
  function placeOf(p) {
    var x = typeof p === 'number' ? PLACES[p] : PLACES.filter(function (q) { return q.id === p; })[0];
    if (!x) throw new Error('m4-compare-round: unknown place ' + p);
    return x;
  }
  function roundPlace(p) { var x = placeOf(p); if (x.pow < 1) throw new Error('m4-compare-round: cannot round to the ones place'); return x; }
  function num(x, y, s, size, fill, anchor, cls, extra) {   // a number: the same in both languages, one line
    return '<text' + (cls ? ' class="' + cls + '"' : '') + (extra || '') + ' x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + size +
      '" font-weight="800" fill="' + (fill || INK) + '">' + s + '</text>';
  }
  function f1(v) { return +v.toFixed(1); }

  var model = {
    MAX: MAX,
    PLACES: PLACES,
    LINE: LINE,
    /** The places the widget can round to. */
    ROUND_PLACES: ['ten-thousands', 'hundred-thousands'],
    /** Start numbers of the round mode, and pairs of the compare mode. */
    PRESETS: [3452000, 3420000, 2960000, 7250000],
    PAIRS: [[9999, 10000], [352000, 325000], [4560000, 4506000]],

    /** A place by id ('ten-thousands') or by power of ten (4). */
    place: function (p) { return placeOf(p); },
    /** Written the SGK way: 3452000 -> "3 452 000". */
    format: function (n) {
      check(n);
      var s = String(n), out = '';
      while (s.length > 3) { out = ' ' + s.slice(-3) + out; s = s.slice(0, -3); }
      return s + out;
    },
    /** How many digits n has (0 has 1). */
    digitCount: function (n) { check(n); return String(n).length; },
    /** The digit in a place (0 when the number is too short to reach it). */
    digitAt: function (n, p) { check(n); return Math.floor(n / POW[placeOf(p).pow]) % 10; },

    /** -1 when a < b, 0 when equal, 1 when a > b. */
    compare: function (a, b) { check(a); check(b); return a < b ? -1 : a > b ? 1 : 0; },
    /** The sign to write between a and b: '<', '=' or '>'. */
    sign: function (a, b) { return ['<', '=', '>'][model.compare(a, b) + 1]; },
    /** The first place, reading from the left (highest place first), where a and b have different digits; null when a = b.
     *  firstDiff(352000, 325000) = 'ten-thousands'; firstDiff(9999, 10000) = 'ten-thousands' (10 000 has a digit there, 9 999 has none). */
    firstDiff: function (a, b) {
      check(a); check(b);
      for (var p = 8; p >= 0; p--) if (model.digitAt(a, p) !== model.digitAt(b, p)) return PLACES[p].id;
      return null;
    },
    /** Why a and b compare the way they do: { rule: 'equal' | 'digits' | 'place', place, da, db, ca, cb }.
     *  'digits' = different numbers of digits (more digits wins); 'place' = same number of digits, decided at `place` (da vs db). */
    reason: function (a, b) {
      var ca = model.digitCount(a), cb = model.digitCount(b), place = model.firstDiff(a, b);
      if (!place) return { rule: 'equal', place: null, da: null, db: null, ca: ca, cb: cb };
      return { rule: ca !== cb ? 'digits' : 'place', place: place, da: model.digitAt(a, place), db: model.digitAt(b, place), ca: ca, cb: cb };
    },

    /** The two round marks around n for a place: { low, high, mid }. low = n with every digit from that place down cut to 0. */
    bounds: function (n, p) {
      check(n);
      var P = POW[roundPlace(p).pow], low = Math.floor(n / P) * P;
      return { low: low, high: low + P, mid: low + P / 2 };
    },
    /** The digit looked at when rounding to place p: the one in the place just after it. { pow, place, digit }. */
    deciding: function (n, p) {
      var k = roundPlace(p).pow - 1;
      return { pow: k, place: PLACES[k].id, digit: model.digitAt(n, k) };
    },
    /** 'exact' (already round), 'down' (deciding digit 0-4) or 'up' (deciding digit 5-9). */
    direction: function (n, p) {
      var b = model.bounds(n, p);
      if (n === b.low) return 'exact';
      return model.deciding(n, p).digit >= 5 ? 'up' : 'down';
    },
    /** Round n to a place: round(3452000, 'hundred-thousands') = 3500000, round(2960000, 'hundred-thousands') = 3000000. */
    round: function (n, p) {
      var b = model.bounds(n, p);
      return model.direction(n, p) === 'up' ? b.high : b.low;
    },
    /** Where n sits between its marks: 0 at low, 1 at high. */
    fraction: function (n, p) { var b = model.bounds(n, p); return (n - b.low) / (b.high - b.low); },
    /** x of n on the drawn line (n between the marks of `low` for that place). */
    lineX: function (n, p, low) {
      var P = POW[roundPlace(p).pow], L = low == null ? model.bounds(n, p).low : low;
      return f1(LINE.x0 + (LINE.x1 - LINE.x0) * (n - L) / P);
    },

    /** The natural numbers next to n: { before: n - 1 (null for 0, nothing comes before 0), after: n + 1 }. */
    neighbors: function (n) { check(n); return { before: n > 0 ? n - 1 : null, after: n + 1 }; },

    /** STRING: a piece of the number line from `low` to `low + 10^place`, 400 wide, starting at y. Height about 136.
     *  pins: [{ n, color, level (0 = label high, 1 = label lower) }] (default: one red pin at n; pass pins: [] for none).
     *  o: { y, low (default: bounds(n).low), pins, arrow (pin 0 -> nearer mark), result (colour the label of round(n) green),
     *       zones (blue = rounds down, orange = rounds up; default true), digits (write the deciding digit 0..9 over each tenth), midLabel (default true) } */
    lineSvg: function (n, p, o) {
      o = o || {};
      var pl = roundPlace(p), P = POW[pl.pow], y = o.y || 0, low = o.low != null ? o.low : model.bounds(n, p).low, high = low + P, mid = low + P / 2;
      var X0 = LINE.x0, X1 = LINE.x1, W = X1 - X0, XM = (X0 + X1) / 2, ay = y + 80, s = '';
      var target = model.round(n, p);
      if (o.zones !== false) {
        s += '<rect class="zone-down" x="' + X0 + '" y="' + (ay - 14) + '" width="' + W / 2 + '" height="28" fill="' + DOWN.fill + '"/>';
        s += '<rect class="zone-up" x="' + XM + '" y="' + (ay - 14) + '" width="' + W / 2 + '" height="28" fill="' + UP.fill + '"/>';
      }
      s += '<line class="axis" x1="' + (X0 - 22) + '" y1="' + ay + '" x2="' + (X1 + 22) + '" y2="' + ay + '" stroke="' + INK + '" stroke-width="3"/>';
      for (var k = 1; k < 10; k++) {
        if (k === 5) continue;
        var tx = X0 + W * k / 10;
        s += '<line class="tick" data-value="' + (low + k * P / 10) + '" x1="' + tx + '" y1="' + (ay - 8) + '" x2="' + tx + '" y2="' + (ay + 8) + '" stroke="' + INK + '" stroke-width="2"/>';
      }
      s += '<line class="mid" data-value="' + mid + '" x1="' + XM + '" y1="' + (ay - 18) + '" x2="' + XM + '" y2="' + (ay + 18) + '" stroke="' + INK + '" stroke-width="3" stroke-dasharray="5 4"/>';
      [[low, X0], [high, X1]].forEach(function (m) {
        s += '<line class="mark" data-value="' + m[0] + '" x1="' + m[1] + '" y1="' + (ay - 22) + '" x2="' + m[1] + '" y2="' + (ay + 22) + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>';
      });
      if (o.digits) for (var d = 0; d < 10; d++) {
        s += num(f1(X0 + W * (d + 0.5) / 10), ay - 28, String(d), 22, d < 5 ? DOWN.ink : UP.ink, 'middle', 'zone-digit', ' data-digit="' + d + '"');
      }
      var labels = [[low, X0], [high, X1]];
      if (o.midLabel !== false) labels.push([mid, XM]);
      labels.forEach(function (m) {
        var won = o.result && m[0] === target && m[0] !== mid;
        if (won) s += '<rect class="won" x="' + (m[1] - 64) + '" y="' + (ay + 28) + '" width="128" height="34" rx="9" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>';
        s += num(m[1], ay + 53, model.format(m[0]), 22, won ? GREEN : m[0] === mid ? MUTED : INK, 'middle', 'mark-label', ' data-value="' + m[0] + '"');
      });
      var pins = o.pins || [{ n: n }];
      pins.forEach(function (pin, i) {
        var px = model.lineX(pin.n, p, low), c = pin.color || RED, ly = y + (pin.level ? 54 : 28), lx = Math.max(66, Math.min(334, px));
        s += '<g class="pin-g" data-value="' + pin.n + '">';
        s += '<line x1="' + px + '" y1="' + (ly + 6) + '" x2="' + px + '" y2="' + (ay - 9) + '" stroke="' + c + '" stroke-width="3"/>';
        s += '<circle class="pin" data-value="' + pin.n + '" cx="' + px + '" cy="' + ay + '" r="9" fill="' + c + '" stroke="#fff" stroke-width="2.5"/>';
        s += '</g><g class="pin-lab">' + num(lx, ly, model.format(pin.n), pin.size || 24, c, 'middle', 'pin-label') + '</g>';
        if (o.arrow && i === 0 && target !== pin.n) {
          var tx2 = target === low ? X0 : X1, dir = tx2 > px ? 1 : -1, ax = y + 50;
          if (Math.abs(tx2 - px) > 24) s += '<path class="to-mark" data-from="' + pin.n + '" data-to="' + target + '" d="M' + (px + dir * 8) + ',' + ax + ' L' + (tx2 - dir * 4) + ',' + ax +
            ' M' + (tx2 - dir * 16) + ',' + (ax - 9) + ' L' + (tx2 - dir * 4) + ',' + ax + ' L' + (tx2 - dir * 16) + ',' + (ax + 9) + '" fill="none" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
        }
      });
      return s;
    },

    /** STRING: a and b written one under the other in place-value columns (right-aligned, coloured by period), 400 wide, from y.
     *  Height 128. o: { y, cols (default 7, enough for both numbers), hi (default true: colour the first different column yellow) } */
    columnsSvg: function (a, b, o) {
      o = o || {};
      var y = o.y || 0, cols = o.cols || Math.max(7, model.digitCount(a), model.digitCount(b)), cw = 46, gap = 12;
      var nGaps = Math.floor((cols - 1) / 3), total = cols * cw + nGaps * gap, x0 = 200 - total / 2;
      var hiPlace = o.hi === false ? null : model.firstDiff(a, b), hiPow = hiPlace ? placeOf(hiPlace).pow : -1, s = '';
      function colX(pw) { var k = cols - 1 - pw; return x0 + k * cw + (Math.floor((cols - 1) / 3) - Math.floor(pw / 3)) * gap; }
      for (var g = 0; g * 3 < cols; g++) {   // period bands, right to left
        var top = Math.min(cols - 1, g * 3 + 2), c = CLASSES[g] || CLASSES[2];
        var bx = colX(top) - 4, bw = colX(g * 3) + cw + 4 - bx;
        s += '<rect class="band" x="' + f1(bx) + '" y="' + y + '" width="' + f1(bw) + '" height="128" rx="10" fill="' + c.fill + '"/>';
      }
      [['a', a, 4], ['b', b, 68]].forEach(function (row) {
        var len = model.digitCount(row[1]);
        for (var pw = cols - 1; pw >= 0; pw--) {
          var cx = colX(pw), c = CLASSES[Math.floor(pw / 3)] || CLASSES[2], on = pw === hiPow;
          s += '<rect class="cell' + (on ? ' hi' : '') + '" data-row="' + row[0] + '" data-pow="' + pw + '" x="' + f1(cx + 2) + '" y="' + (y + row[2]) + '" width="' + (cw - 4) + '" height="56" rx="6" fill="' +
            (on ? HI : '#ffffff') + '" stroke="' + (on ? RED : c.ink) + '" stroke-width="' + (on ? 4 : 2.5) + '"/>';
          if (pw < len) s += num(f1(cx + cw / 2), y + row[2] + 40, String(model.digitAt(row[1], pw)), 32, INK, 'middle', 'dg', ' data-row="' + row[0] + '" data-pow="' + pw + '"');
        }
      });
      return s;
    },
    /** x of the centre of the column of place `pow` in columnsSvg with that many columns (for arrows drawn over it). */
    columnX: function (pow, cols) {
      cols = cols || 7;
      var cw = 46, gap = 12, nGaps = Math.floor((cols - 1) / 3), x0 = 200 - (cols * cw + nGaps * gap) / 2;
      return f1(x0 + (cols - 1 - pow) * cw + (nGaps - Math.floor(pow / 3)) * gap + cw / 2);
    }
  };

  /* ---------------- the widget ---------------- */
  function roundLine(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var st = { mode: 'round', n: 3452000, place: 'hundred-thousands', rounded: false, a: 352000, b: 325000, edited: false, done: {} };
    KL.ui.addStyle('m4-compare-round', '.cr4-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}.cr4-row .wk-btn{min-height:52px;font-size:1rem;flex:1 1 4.5rem;padding:.35rem .3rem}' +
      '.cr4-go{background:#dcfce7!important;border-color:#15803d!important}.cr4-big{font-size:1.5rem;font-weight:900;white-space:nowrap}' +
      '.cr4-big .cr4-d{color:#dc2626;text-decoration:underline}.cr4-big .cr4-r{background:#fde047;border-radius:4px}.cr4-sign{color:#dc2626;padding:0 .4rem}' +
      '.cr4-svg .pin-g,.cr4-svg .pin-lab{transition:transform .8s ease-in-out}.cr4-svg .cell{cursor:pointer}@media (prefers-reduced-motion: reduce){.cr4-svg .pin-g,.cr4-svg .pin-lab{transition:none}}');
    var wrap = h('div.cr4-lab');
    host.appendChild(wrap);
    var modeSeg = h('div.wk-seg', { role: 'group', 'data-role': 'mode' });
    var svg = S.create(400, 148, { class: 'cr4-svg', alt: { vi: 'Đoạn tia số giữa hai mốc tròn, số cần làm tròn là một chấm đỏ', en: 'A piece of the number line between two round marks; the number is a red dot' } });
    var g = S.el('g');
    svg.appendChild(g);
    var roundBox = h('div'), compareBox = h('div');
    var placeSeg = h('div.wk-seg', { role: 'group', 'data-role': 'place' });
    var steps = h('div.cr4-row', { 'data-role': 'steps' });
    var go = h('button.wk-btn.cr4-go', { type: 'button', 'data-role': 'round', onclick: function () { doRound(); } });
    var presetSeg = h('div.wk-seg', { role: 'group', 'data-role': 'preset' });
    var pairSeg = h('div.wk-seg', { role: 'group', 'data-role': 'pair' });
    var big = h('div.wk-value.cr4-big', { 'data-role': 'number' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    roundBox.appendChild(h('div.wk-group', null, [bi({ vi: 'Làm tròn đến hàng', en: 'Round to the' }, 'span', 'wk-label'), placeSeg]));
    roundBox.appendChild(steps);
    roundBox.appendChild(h('div.cr4-row', null, [go]));
    roundBox.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Bắt đầu lại từ số', en: 'Start again from' }, 'span', 'wk-label'), presetSeg])]));
    compareBox.appendChild(h('div.wk-group', null, [bi({ vi: 'Chạm vào một ô để tăng chữ số đó thêm 1 (9 thành 0)', en: 'Tap a box to raise that digit by 1 (9 becomes 0)' }, 'span', 'wk-label')]));
    compareBox.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Chọn cặp số', en: 'Choose a pair' }, 'span', 'wk-label'), pairSeg])]));

    wrap.appendChild(h('div.wk-group', null, [bi({ vi: 'Chế độ', en: 'Mode' }, 'span', 'wk-label'), modeSeg]));
    wrap.appendChild(svg);
    wrap.appendChild(h('div.wk-readout', null, [big]));
    wrap.appendChild(msg);
    wrap.appendChild(roundBox);
    wrap.appendChild(compareBox);

    g.addEventListener('click', function (e) {
      var t = e.target, row = t && t.getAttribute && t.getAttribute('data-row');
      if (st.mode !== 'compare' || !row) return;
      bump(row, +t.getAttribute('data-pow'));
    });

    function fmt(n) { return model.format(n).replace(/ /g, ' '); }
    function seg(box, items, isOn, onPick) {
      KL.ui.clear(box);
      items.forEach(function (it) {
        box.appendChild(h('button', { type: 'button', 'data-value': it.value, 'aria-pressed': isOn(it) ? 'true' : 'false', onclick: function () { onPick(it); } },
          typeof it.label === 'string' ? h('span', { text: it.label }) : bi(it.label)));
      });
    }
    function bump(row, pw) {
      var n = st[row], d = model.digitAt(n, pw), next = n - d * Math.pow(10, pw) + ((d + 1) % 10) * Math.pow(10, pw);
      st[row] = next; st.edited = true;
      draw();
    }
    function move(delta) {
      var n = st.n + delta;
      if (n < 0 || n > 9999999) return;
      st.n = n; st.rounded = false;
      draw();
    }
    function doRound() {
      st.rounded = true;
      draw();
      var b = model.bounds(st.n, st.place), r = model.round(st.n, st.place), pin = g.querySelector('.pin-g'), lab = g.querySelector('.pin-lab');
      if (pin && r !== st.n) {
        var dx = model.lineX(r, st.place, b.low) - model.lineX(st.n, st.place, b.low);
        var x0 = model.lineX(st.n, st.place, b.low), x1 = model.lineX(r, st.place, b.low), clamp = function (x) { return Math.max(66, Math.min(334, x)); };
        var ldx = clamp(x1) - clamp(x0);   // the label slides too, but stays inside the frame
        pin.getBoundingClientRect();
        root.requestAnimationFrame(function () { pin.style.transform = 'translateX(' + dx + 'px)'; if (lab) lab.style.transform = 'translateX(' + ldx + 'px)'; });
      }
      if (st.place === 'hundred-thousands' && st.n === 3452000 && !st.done['round-3452']) { st.done['round-3452'] = true; ctx.done('round-3452'); }
      if (st.place === 'hundred-thousands' && st.n === 2960000 && !st.done['carry-2960']) { st.done['carry-2960'] = true; ctx.done('carry-2960'); }
      if (st.n === b.mid && !st.done['middle']) { st.done['middle'] = true; ctx.done('middle'); }
    }
    function draw() {
      seg(modeSeg, [{ value: 'round', label: { vi: 'Làm tròn', en: 'Round' } }, { value: 'compare', label: { vi: 'So sánh', en: 'Compare' } }],
        function (it) { return it.value === st.mode; }, function (it) { st.mode = it.value; draw(); });
      roundBox.style.display = st.mode === 'round' ? '' : 'none';
      compareBox.style.display = st.mode === 'compare' ? '' : 'none';
      if (st.mode === 'round') drawRound(); else drawCompare();
    }
    function drawRound() {
      var pl = model.place(st.place), P = Math.pow(10, pl.pow), b = model.bounds(st.n, st.place), dec = model.deciding(st.n, st.place);
      svg.setAttribute('viewBox', '0 0 400 148');
      svg.setAttribute('aria-label', KL.i18n.plain({ vi: 'Tia số từ ' + model.format(b.low) + ' đến ' + model.format(b.high) + ', số ' + model.format(st.n) + ' là chấm đỏ',
        en: 'Number line from ' + model.format(b.low) + ' to ' + model.format(b.high) + '; ' + model.format(st.n) + ' is the red dot' }));
      g.innerHTML = model.lineSvg(st.n, st.place, { y: 2, result: st.rounded });
      seg(placeSeg, model.ROUND_PLACES.map(function (id) { var x = model.place(id); return { value: id, label: { vi: x.vi, en: x.en } }; }),
        function (it) { return it.value === st.place; }, function (it) { st.place = it.value; st.rounded = false; draw(); });
      seg(presetSeg, model.PRESETS.map(function (v) { return { value: String(v), label: model.format(v) }; }),
        function (it) { return +it.value === st.n; }, function (it) { st.n = +it.value; st.rounded = false; draw(); });
      KL.ui.clear(steps);
      [-P / 10, -P / 100, P / 100, P / 10].forEach(function (d) {
        steps.appendChild(h('button.wk-btn', { type: 'button', 'data-step': String(d), onclick: function () { move(d); } },
          h('span', { text: (d > 0 ? '+' : '−') + fmt(Math.abs(d)) })));
      });
      KL.ui.clear(go).appendChild(bi({ vi: 'Làm tròn', en: 'Round' }));
      var digits = model.format(st.n).split(''), out = h('span'), pos = 0;
      for (var i = digits.length - 1; i >= 0; i--) {   // mark the rounding digit (yellow) and the deciding digit (red)
        var ch = digits[i];
        if (ch === ' ') continue;
        digits[i] = pos === pl.pow ? '<r>' + ch : pos === dec.pow ? '<d>' + ch : ch;
        pos++;
      }
      digits.forEach(function (ch) {
        if (ch.indexOf('<r>') === 0) out.appendChild(h('span.cr4-r', { text: ch.slice(3) }));
        else if (ch.indexOf('<d>') === 0) out.appendChild(h('span.cr4-d', { text: ch.slice(3) }));
        else out.appendChild(document.createTextNode(ch === ' ' ? ' ' : ch));
      });
      KL.ui.clear(big).appendChild(out);
      if (st.rounded) big.appendChild(h('span', { text: ' ≈ ' + fmt(model.round(st.n, st.place)) }));
      KL.ui.clear(msg).appendChild(bi(roundMessage(pl, b, dec)));
    }
    function roundMessage(pl, b, dec) {
      var nx = model.place(dec.pow), dir = model.direction(st.n, st.place);
      if (!st.rounded) return { vi: 'Số ' + fmt(st.n) + ' nằm giữa mốc ' + fmt(b.low) + ' và ' + fmt(b.high) + '. Số này gần mốc nào hơn? Bấm “Làm tròn” để xem.',
        en: fmt(st.n) + ' is between the marks ' + fmt(b.low) + ' and ' + fmt(b.high) + '. Which mark is it closer to? Press “Round” to see.' };
      if (dir === 'exact') return { vi: 'Số ' + fmt(st.n) + ' đã tròn ' + pl.vi + ' rồi, giữ nguyên.', en: fmt(st.n) + ' is already a round number of ' + pl.en + '. It stays.' };
      var r = model.round(st.n, st.place);
      if (dir === 'down') return { vi: 'Chữ số hàng ' + nx.vi + ' là ' + dec.digit + ', bé hơn 5, nên làm tròn xuống: ' + fmt(r) + '.',
        en: 'The ' + nx.en + ' digit is ' + dec.digit + ', less than 5, so round down: ' + fmt(r) + '.' };
      var carry = model.digitAt(st.n, pl.pow) === 9;
      return { vi: 'Chữ số hàng ' + nx.vi + ' là ' + dec.digit + (st.n === b.mid ? ', đúng điểm giữa' : '') + ', từ 5 trở lên, nên làm tròn lên: ' + fmt(r) + '.' + (carry ? ' Chữ số 9 thêm 1 thành 10, nhớ 1 sang hàng bên trái.' : ''),
        en: 'The ' + nx.en + ' digit is ' + dec.digit + (st.n === b.mid ? ', exactly the middle' : '') + ', 5 or more, so round up: ' + fmt(r) + '.' + (carry ? ' The 9 plus 1 makes 10: carry 1 to the place on the left.' : '') };
    }
    function drawCompare() {
      svg.setAttribute('viewBox', '0 0 400 134');
      svg.setAttribute('aria-label', KL.i18n.plain({ vi: 'Hai số viết thẳng cột: ' + model.format(st.a) + ' ở trên, ' + model.format(st.b) + ' ở dưới',
        en: 'Two numbers in columns: ' + model.format(st.a) + ' on top, ' + model.format(st.b) + ' below' }));
      g.innerHTML = model.columnsSvg(st.a, st.b, { y: 3 });
      Array.prototype.forEach.call(g.querySelectorAll('.cell'), function (c) {
        var row = c.getAttribute('data-row'), pw = +c.getAttribute('data-pow');
        c.setAttribute('role', 'button'); c.setAttribute('tabindex', '0');
        c.setAttribute('aria-label', KL.i18n.plain({ vi: 'tăng chữ số hàng ' + PLACES[pw].vi, en: 'raise the ' + PLACES[pw].en + ' digit' }));
        c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bump(row, pw); } });
      });
      seg(pairSeg, model.PAIRS.map(function (p, i) { return { value: String(i), label: model.format(p[0]) + ' | ' + model.format(p[1]), pair: p }; }),
        function (it) { return it.pair[0] === st.a && it.pair[1] === st.b; }, function (it) { st.a = it.pair[0]; st.b = it.pair[1]; st.edited = false; draw(); });
      KL.ui.clear(big).appendChild(h('span', null, [fmt(st.a), h('span.cr4-sign', { text: model.sign(st.a, st.b) }), fmt(st.b)]));
      var r = model.reason(st.a, st.b), m;
      if (r.rule === 'equal') m = { vi: 'Các chữ số ở từng hàng của hai số đều giống nhau, nên hai số bằng nhau.', en: 'Every place has the same digit, so the numbers are equal.' };
      else if (r.rule === 'digits') m = { vi: 'Số trên có ' + r.ca + ' chữ số, số dưới có ' + r.cb + ' chữ số. Số nào nhiều chữ số hơn thì lớn hơn.',
        en: 'The top number has ' + r.ca + ' digits, the bottom one has ' + r.cb + '. More digits means bigger.' };
      else {
        var pl = model.place(r.place);
        m = { vi: 'Cùng ' + r.ca + ' chữ số. So từ trái sang phải, hàng đầu tiên khác nhau là hàng ' + pl.vi + ': ' + r.da + ' ' + model.sign(r.da, r.db) + ' ' + r.db + '.',
          en: 'Both have ' + r.ca + ' digits. From the left, the first different place is the ' + pl.en + ': ' + r.da + ' ' + model.sign(r.da, r.db) + ' ' + r.db + '.' };
      }
      KL.ui.clear(msg).appendChild(bi(m));
      if (st.a === 9999 && st.b === 10000 && !st.done['compare-9999']) { st.done['compare-9999'] = true; ctx.done('compare-9999'); }
      if (st.edited && st.a === st.b && !st.done['make-equal']) { st.done['make-equal'] = true; ctx.done('make-equal'); }
    }
    draw();
    return { destroy: function () {} };
  }
  roundLine.model = model;

  KL.registerWidget('m4-compare-round/round-line', roundLine);
})(typeof window !== 'undefined' ? window : globalThis);
