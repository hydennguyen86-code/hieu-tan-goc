/* [Opus] m5-area-units widgets: "area-zoom" = zoom into a square: 1 km² holds 100 squares of 1 ha, 1 ha holds 100 squares of side 10 m (100 m² each),
 * then 1 m², 1 dm², 1 cm²; plus a unit converter on the ladder km² -> ha -> (10 m square) -> m² -> dm² -> cm², every rung × 100.
 * Pure model: KL.widgets['m5-area-units/area-zoom'].model (unit tests in tests/m5-area-units.test.js).
 * All conversions work on decimal digit strings (shift the decimal point 2 places per rung), never on floating-point products,
 * so 0,5 ha -> 5000 m² and 3 km² -> 3 000 000 m² come out exact.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* Rungs of the ladder, big to small. 'ha' is the square of side 100 m; the unnamed rung 2 is the square of side 10 m (100 m²),
   * so ha -> m² is TWO rungs (× 10 000). Neighbouring rungs always differ by 100, because the side differs by 10. */
  var UNITS = ['km2', 'ha', 'm2', 'dm2', 'cm2'];
  var RANK = { km2: 0, ha: 1, m2: 3, dm2: 4, cm2: 5 };
  var SYMBOL = { km2: 'km²', ha: 'ha', m2: 'm²', dm2: 'dm²', cm2: 'cm²' };
  var NAME = {
    km2: { vi: 'ki-lô-mét vuông', en: 'square kilometre' },
    ha: { vi: 'héc-ta', en: 'hectare' },
    m2: { vi: 'mét vuông', en: 'square metre' },
    dm2: { vi: 'đề-xi-mét vuông', en: 'square decimetre' },
    cm2: { vi: 'xăng-ti-mét vuông', en: 'square centimetre' }
  };

  function zeros(n) { var s = ''; while (s.length < n) s += '0'; return s; }
  function check(u) { if (!Object.prototype.hasOwnProperty.call(RANK, u)) throw new Error('unknown area unit ' + u); }

  /** A decimal number as { neg, digits, exp }: value = digits × 10^exp. Accepts numbers and strings ("0,5", "0.5", "10 000"). */
  function toDec(x) {
    var s = typeof x === 'number' ? String(x) : String(x).replace(/[\s  ]/g, '').replace(',', '.');
    var m = /^(-?)(\d*)(?:\.(\d*))?(?:e([+-]?\d+))?$/i.exec(s);
    if (!m || !/\d/.test((m[2] || '') + (m[3] || ''))) throw new Error('not a number: ' + x);
    var ip = m[2] || '', fp = m[3] || '', digits = (ip + fp).replace(/^0+/, '') || '0';
    return { neg: m[1] === '-' && digits !== '0', digits: digits, exp: parseInt(m[4] || '0', 10) - fp.length };
  }
  /** Plain decimal string with a dot and no grouping: { digits: '5', exp: 3 } -> '5000'; { digits: '25', exp: -3 } -> '0.025'. */
  function decStr(d) {
    var digits = d.digits, k = -d.exp, s;
    if (digits === '0') return '0';
    if (d.exp >= 0) s = digits + zeros(d.exp);
    else {
      if (digits.length <= k) digits = zeros(k - digits.length + 1) + digits;
      s = (digits.slice(0, digits.length - k) + '.' + digits.slice(digits.length - k)).replace(/0+$/, '').replace(/\.$/, '');
    }
    return (d.neg ? '-' : '') + s;
  }
  /** Groups of 3 digits from the right, one space between (SGK style: 10 000; 1 000 000); decimal mark ',' (vi) or '.' (en). */
  function format(x, mark) {
    var s = decStr(toDec(x)), neg = s[0] === '-';
    if (neg) s = s.slice(1);
    var parts = s.split('.'), ip = parts[0], out = '';
    while (ip.length > 3) { out = ' ' + ip.slice(-3) + out; ip = ip.slice(0, -3); }
    return (neg ? '-' : '') + ip + out + (parts[1] ? mark + parts[1] : '');
  }

  var model = {
    UNITS: UNITS,
    RANK: RANK,
    SYMBOL: SYMBOL,
    NAME: NAME,
    /** Signed number of ×100 rungs from `from` down to `to`: positive = to a smaller unit (multiply), negative = to a bigger unit (divide).
     *  steps('km2','ha') = 1, steps('ha','m2') = 2, steps('km2','m2') = 3, steps('cm2','m2') = -2. */
    steps: function (from, to) { check(from); check(to); return RANK[to] - RANK[from]; },
    /** What to do to the number: { op: 'mul'|'div'|'same', by: 100^|steps| }. */
    factor: function (from, to) {
      var s = model.steps(from, to);
      return { op: s > 0 ? 'mul' : s < 0 ? 'div' : 'same', by: Math.pow(100, Math.abs(s)) };
    },
    /** Exact conversion as a decimal string with a dot: exact('0,5', 'ha', 'm2') = '5000'. */
    exact: function (value, from, to) {
      var d = toDec(value);
      d.exp += 2 * model.steps(from, to);
      return decStr(d);
    },
    /** convert(3, 'km2', 'ha') = 300; convert(0.5, 'ha', 'm2') = 5000; convert(250, 'm2', 'ha') = 0.025. */
    convert: function (value, from, to) { return Number(model.exact(value, from, to)); },
    /** Area in m²: toM2(1, 'km2') = 1000000, toM2(1, 'ha') = 10000, toM2(5, 'dm2') = 0.05. */
    toM2: function (value, unit) { return model.convert(value, unit, 'm2'); },
    /** Area in m² of a square with the given side in metres (exact for decimals: square(0.1) = 0.01). */
    square: function (sideM) {
      var d = toDec(sideM), n = Number(d.digits);
      return Number(decStr({ neg: false, digits: String(n * n), exp: 2 * d.exp }));
    },
    /** Area in m² of a rectangle, sides in metres (exact for the whole numbers used in the lesson). */
    rect: function (aM, bM) {
      var a = toDec(aM), b = toDec(bM);
      return Number(decStr({ neg: false, digits: String(Number(a.digits) * Number(b.digits)), exp: a.exp + b.exp }));
    },
    /** Written the Vietnamese way: formatVi(10000) = '10 000', formatVi(0.5) = '0,5', formatVi('2,5') = '2,5'. */
    formatVi: function (x) { return format(x, ','); },
    /** Written the English way: formatEn(10000) = '10 000', formatEn(0.5) = '0.5'. */
    formatEn: function (x) { return format(x, '.'); },
    /** Zoom levels: the square on screen and the 10 × 10 small squares inside it. sideCm keeps every length a whole number. */
    LEVELS: [
      { sideCm: 100000, side: '1 km', area: '1 km²', cellSide: '100 m', cellArea: '1 ha', cellUnit: 'ha' },
      { sideCm: 10000, side: '100 m', area: '1 ha', cellSide: '10 m', cellArea: '100 m²', cellUnit: null },
      { sideCm: 1000, side: '10 m', area: '100 m²', cellSide: '1 m', cellArea: '1 m²', cellUnit: 'm2' },
      { sideCm: 100, side: '1 m', area: '1 m²', cellSide: '1 dm', cellArea: '1 dm²', cellUnit: 'dm2' },
      { sideCm: 10, side: '1 dm', area: '1 dm²', cellSide: '1 cm', cellArea: '1 cm²', cellUnit: 'cm2' }
    ],
    /** A square split into 10 rows of 10: always 100 small squares. */
    CELLS: 100,
    cellsPerSquare: function () { return 10 * 10; },
    /** How many squares like the one shown at `level` cover 1 km²: 1, 100, 10 000, 1 000 000, 100 000 000. */
    perKm2: function (level) { return Math.pow(100, level); },
    /** Area of the square shown at `level`, in m² (exact): 1 000 000, 10 000, 100, 1, 0.01. */
    levelAreaM2: function (level) { var cm = model.LEVELS[level].sideCm; return model.square(decStr({ neg: false, digits: String(cm), exp: -2 })); },
    /** A football pitch of 105 m × 68 m (a common size) = 7 140 m², about 0,7 ha. */
    PITCH: { a: 105, b: 68 },
    pitchHa: function () { return model.convert(model.rect(105, 68), 'm2', 'ha'); },
    VALUES: [1, 3, 0.5, 2.5, 25, 300, 5000, 60000]
  };

  function areaZoom(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var st = { view: 'zoom', level: 0, cell: 0, pitch: false, value: 3, from: 'm2', to: 'dm2' };
    var FILL = ['#bbf7d0', '#d9f99d', '#fde68a', '#ddd6fe', '#bfdbfe'], LINE = ['#15803d', '#4d7c0f', '#b45309', '#7c3aed', '#2563eb'];
    var ORANGE = '#ea580c', BLUE = '#2563eb';
    KL.ui.addStyle('m5-area-units', '.au5-lab .wk-seg button{min-height:46px;min-width:46px}.au5-pane[hidden]{display:none}' +
      '.au5-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;margin-top:.6rem}.au5-big{font-size:1.5rem;font-weight:800}' +
      '.au5-trail{display:flex;flex-wrap:wrap;gap:.3rem;margin:.4rem 0;font-weight:700}.au5-trail span{padding:.15rem .5rem;border-radius:999px;background:#f1f5f9}' +
      '.au5-trail span.on{background:#fed7aa;color:#9a3412}');
    var wrap = h('div.au5-lab');
    host.appendChild(wrap);
    function nb(s) { return String(s).replace(/ /g, ' '); }   // never break a number across lines
    function num(x) { return { vi: nb(model.formatVi(x)), en: nb(model.formatEn(x)) }; }

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      var group = h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
      group.redraw = draw;
      return group;
    }
    function unitOpts() { return UNITS.map(function (u) { return { value: u, label: { vi: SYMBOL[u], en: SYMBOL[u] } }; }); }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn cách xem', en: 'View' }, [
      { value: 'zoom', label: { vi: 'Phóng to, thu nhỏ', en: 'Zoom in and out' } },
      { value: 'convert', label: { vi: 'Máy đổi đơn vị', en: 'Unit converter' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); }, 'view')]));

    /* ---------- ZOOM: a square of 10 × 10 small squares; tap a small square (or the button) to zoom into it ---------- */
    var zoomPane = h('div.au5-pane');
    var X0 = 50, Y0 = 46, SIDE = 300, CELL = SIDE / 10;
    var zoomSvg = S.create(400, 400, { alt: { vi: 'Một hình vuông chia thành 10 hàng, mỗi hàng 10 ô vuông nhỏ', en: 'A square split into 10 rows of 10 small squares' } });
    var trail = h('div.au5-trail', { 'data-role': 'trail' });
    var zoomOut = h('div.wk-readout', { 'data-role': 'zoom-out' });
    var zoomMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'zoom-msg' });
    var inBtn = h('button.wk-btn', { type: 'button', 'data-role': 'zoom-in', onclick: function () { zoomTo(st.level + 1); } });
    var outBtn = h('button.wk-btn', { type: 'button', 'data-role': 'zoom-out-btn', onclick: function () { zoomTo(st.level - 1); } });
    var pitchBtn = h('button.wk-btn', { type: 'button', 'data-role': 'pitch', onclick: function () { st.pitch = !st.pitch; drawZoom(); } });
    zoomPane.appendChild(trail);
    zoomPane.appendChild(zoomSvg);
    zoomPane.appendChild(h('div.au5-row', null, [inBtn, outBtn, pitchBtn]));
    zoomPane.appendChild(zoomOut); zoomPane.appendChild(zoomMsg);

    function zoomTo(level) {
      if (level < 0 || level >= model.LEVELS.length) return;
      st.level = level; st.cell = 0; st.pitch = false;
      drawZoom();
      if (level >= 1) ctx.done('zoom-ha');
      if (level >= 3) ctx.done('zoom-m2');
    }
    function txt(x, y, s, size, fill, anchor) {
      return el('text', { x: x, y: y, 'text-anchor': anchor || 'middle', 'font-size': size, 'font-weight': 800, fill: fill, text: s });
    }
    function drawPitch() {   // 105 m × 68 m at the scale of the 100 m square (3 px per metre), centred vertically
      var k = SIDE / 100, w = 105 * k, hgt = 68 * k, x = X0, y = Y0 + (SIDE - hgt) / 2, g = el('g', { 'data-role': 'pitch-shape', 'pointer-events': 'none' });
      var white = { fill: 'none', stroke: '#ffffff', 'stroke-width': 3 };
      g.appendChild(el('rect', { x: x, y: y, width: w, height: hgt, fill: '#16a34a', 'fill-opacity': 0.85, stroke: '#ffffff', 'stroke-width': 4 }));
      g.appendChild(el('line', Object.assign({ x1: x + w / 2, y1: y, x2: x + w / 2, y2: y + hgt }, white)));
      g.appendChild(el('circle', Object.assign({ cx: x + w / 2, cy: y + hgt / 2, r: 9.15 * k }, white)));
      g.appendChild(el('rect', Object.assign({ x: x, y: y + (hgt - 40.3 * k) / 2, width: 16.5 * k, height: 40.3 * k }, white)));
      g.appendChild(el('rect', Object.assign({ x: x + w - 16.5 * k, y: y + (hgt - 40.3 * k) / 2, width: 16.5 * k, height: 40.3 * k }, white)));
      g.appendChild(txt(X0 + SIDE + 5, Y0 + SIDE + 46, '105 m × 68 m', 26, '#166534', 'end'));   // under the square, right of the side label
      return g;
    }
    function drawZoom() {
      var L = model.LEVELS[st.level], r, c, i;
      S.clear(zoomSvg);
      zoomSvg.appendChild(txt(X0 + SIDE / 2, Y0 - 14, '← ' + L.side + ' →', 28, C.ink));
      for (r = 0; r < 10; r++) for (c = 0; c < 10; c++) {
        i = r * 10 + c;
        var hot = i === st.cell && st.level < model.LEVELS.length - 1;
        var cellNode = el('rect', { x: X0 + c * CELL, y: Y0 + r * CELL, width: CELL, height: CELL, fill: hot ? '#fdba74' : FILL[st.level], stroke: hot ? ORANGE : LINE[st.level],
          'stroke-width': hot ? 4 : 1.5, 'data-role': 'cell', 'data-index': i, cursor: st.level < model.LEVELS.length - 1 ? 'pointer' : null });
        cellNode.addEventListener('click', function () { zoomTo(st.level + 1); });
        zoomSvg.appendChild(cellNode);
      }
      zoomSvg.appendChild(el('rect', { x: X0, y: Y0, width: SIDE, height: SIDE, fill: 'none', stroke: LINE[st.level], 'stroke-width': 5, 'pointer-events': 'none' }));
      /* one small square's side, under the bottom-left square */
      zoomSvg.appendChild(el('path', { d: 'M' + X0 + ',' + (Y0 + SIDE + 8) + ' v10 h' + CELL + ' v-10', fill: 'none', stroke: ORANGE, 'stroke-width': 3 }));
      zoomSvg.appendChild(txt(X0, Y0 + SIDE + 46, L.cellSide, 26, '#9a3412', 'start'));
      if (st.pitch && st.level === 1) zoomSvg.appendChild(drawPitch());

      KL.ui.clear(trail);
      model.LEVELS.forEach(function (lv, k) { trail.appendChild(h('span', { class: k === st.level ? 'on' : null }, nb(lv.area))); });
      inBtn.disabled = st.level >= model.LEVELS.length - 1;
      outBtn.disabled = st.level === 0;
      pitchBtn.hidden = st.level !== 1;
      KL.ui.clear(inBtn).appendChild(bi({ vi: 'Phóng to ô màu cam', en: 'Zoom into the orange square' }));
      KL.ui.clear(outBtn).appendChild(bi({ vi: 'Thu nhỏ', en: 'Zoom out' }));
      KL.ui.clear(pitchBtn).appendChild(bi(st.pitch ? { vi: 'Cất sân bóng', en: 'Remove the pitch' } : { vi: 'Đặt sân bóng đá vào', en: 'Put a football pitch on it' }));

      var many = model.perKm2(st.level);
      KL.ui.clear(zoomOut);
      zoomOut.appendChild(h('span.wk-value.au5-big', null, bi({ vi: nbUnits('Cạnh ' + L.side + ': ' + L.area), en: nbUnits('Side ' + L.side + ': ' + L.area) })));
      zoomOut.appendChild(bi({ vi: nbUnits('10 × 10 = 100 ô, mỗi ô ' + L.cellArea), en: nbUnits('10 × 10 = 100 squares of ' + L.cellArea) }, 'span', 'wk-value'));
      if (st.level > 0) zoomOut.appendChild(bi({ vi: nbUnits('Phủ kín 1 km² cần ' + model.formatVi(many) + ' hình như thế này'), en: nbUnits(model.formatEn(many) + ' squares like this cover 1 km²') }, 'span', 'wk-value'));
      var m;
      if (st.level === 0) m = { vi: 'Hình vuông cạnh 1 km có diện tích 1 km². Cạnh 1 km = 1 000 m chia thành 10 đoạn, mỗi đoạn 100 m. Mỗi ô vuông cạnh 100 m là 1 héc-ta, nên 1 km² = 100 ha.',
        en: 'A square with 1 km sides has an area of 1 km². The 1 km = 1 000 m side is cut into 10 pieces of 100 m. Each square with 100 m sides is 1 hectare, so 1 km² = 100 ha.' };
      else if (st.level === 1) m = st.pitch
        ? { vi: 'Sân bóng đá 105 m × 68 m = 7 140 m², khoảng 0,7 ha. Sân dài hơn 100 m một chút nhưng hẹp hơn nhiều, nên nhỏ hơn 1 ha.', en: 'A 105 m × 68 m football pitch is 7 140 m², about 0.7 ha. It is a little longer than 100 m but much narrower, so it is smaller than 1 ha.' }
        : { vi: 'Đây là 1 ha, tức hình vuông cạnh 100 m. Mỗi ô nhỏ cạnh 10 m có diện tích 10 × 10 = 100 m². 100 ô × 100 m² = 10 000 m², nên 1 ha = 10 000 m².',
          en: 'This is 1 ha: a square with 100 m sides. Each small square has 10 m sides, so its area is 10 × 10 = 100 m². 100 squares × 100 m² = 10 000 m², so 1 ha = 10 000 m².' };
      else if (st.level === 2) m = { vi: 'Hình vuông cạnh 10 m có 100 ô 1 m², tức là 100 m². Mỗi lần phóng to, cạnh nhỏ đi 10 lần nhưng diện tích nhỏ đi 100 lần.', en: 'A square with 10 m sides holds 100 squares of 1 m², that is 100 m². Each zoom makes the side 10 times smaller but the area 100 times smaller.' };
      else if (st.level === 3) m = { vi: 'Đây là 1 m². Cạnh 1 m = 10 dm, nên có 10 × 10 = 100 ô 1 dm². Vậy 1 m² = 100 dm². Phủ kín 1 km² cần 1 000 000 ô 1 m², nên 1 km² = 1 000 000 m².',
        en: 'This is 1 m². 1 m = 10 dm, so there are 10 × 10 = 100 squares of 1 dm². So 1 m² = 100 dm². It takes 1 000 000 squares of 1 m² to cover 1 km², so 1 km² = 1 000 000 m².' };
      else m = { vi: 'Đây là 1 dm². Cạnh 1 dm = 10 cm, nên 1 dm² = 100 cm². Ô nhỏ nhất là 1 cm², bằng cỡ móng tay con.', en: 'This is 1 dm². 1 dm = 10 cm, so 1 dm² = 100 cm². The smallest square is 1 cm², about the size of your fingernail.' };
      KL.ui.clear(zoomMsg).appendChild(bi({ vi: nbUnits(m.vi), en: nbUnits(m.en) }));
    }
    function nbUnits(s) { return s.replace(/(\d) (?=\d{3}\b)/g, '$1 ').replace(/(\d) (km²|m²|dm²|cm²|ha|km|m|dm|cm)\b/g, '$1 $2'); }

    /* ---------- CONVERT: pick a number and two units; the ladder shows how many × 100 steps ---------- */
    var convPane = h('div.au5-pane');
    var RUNG = [{ u: 'km2', label: 'km²' }, { u: 'ha', label: 'ha' }, { u: null, label: '…' }, { u: 'm2', label: 'm²' }, { u: 'dm2', label: 'dm²' }, { u: 'cm2', label: 'cm²' }];
    var convSvg = S.create(400, 370, { alt: { vi: 'Bậc thang đơn vị đo diện tích, mỗi bậc gấp 100 lần', en: 'The ladder of area units, each step 100 times' } });
    var convOut = h('div.wk-readout', { 'data-role': 'conv-out' });
    var convMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'conv-msg' });
    convPane.appendChild(h('div.au5-row', null, [
      seg({ vi: 'Số', en: 'Number' }, model.VALUES.map(function (v) { return { value: v, label: num(v) }; }), function () { return st.value; }, function (v) { st.value = v; drawConv(); }, 'value'),
      seg({ vi: 'Từ đơn vị', en: 'From' }, unitOpts(), function () { return st.from; }, function (v) { st.from = v; drawConv(); }, 'from'),
      seg({ vi: 'Sang đơn vị', en: 'To' }, unitOpts(), function () { return st.to; }, function (v) { st.to = v; drawConv(); }, 'to')
    ]));
    convPane.appendChild(convSvg);
    convPane.appendChild(convOut); convPane.appendChild(convMsg);

    function drawConv() {
      var a = RANK[st.from], b = RANK[st.to], lo = Math.min(a, b), hi = Math.max(a, b), down = b > a, i;
      S.clear(convSvg);
      for (i = 0; i < RUNG.length; i++) {
        var y = 14 + i * 60, yc = y + 22, isFrom = i === a, isTo = i === b && a !== b, on = i >= lo && i <= hi;
        convSvg.appendChild(el('rect', { x: 140, y: y, width: 120, height: 44, rx: 10, 'data-role': 'rung', 'data-unit': RUNG[i].u || '',
          fill: isFrom ? '#dbeafe' : isTo ? '#ffedd5' : '#ffffff', stroke: isFrom ? BLUE : isTo ? ORANGE : on ? C.ink : '#cbd5e1',
          'stroke-width': isFrom || isTo ? 4 : 2, 'stroke-dasharray': RUNG[i].u ? null : '6 5' }));
        convSvg.appendChild(txt(200, y + 31, RUNG[i].label, 26, RUNG[i].u ? C.ink : C.muted));
        if (i < RUNG.length - 1) {
          var used = i >= lo && i < hi, col = used ? (down ? ORANGE : BLUE) : '#cbd5e1';
          var y1 = yc + 6, y2 = yc + 54;   // from the middle of this rung to the middle of the next one
          convSvg.appendChild(el('path', { d: down ? 'M120,' + y1 + ' L120,' + y2 + ' M113,' + (y2 - 8) + ' L120,' + y2 + ' L127,' + (y2 - 8) : 'M120,' + y2 + ' L120,' + y1 + ' M113,' + (y1 + 8) + ' L120,' + y1 + ' L127,' + (y1 + 8),
            fill: 'none', stroke: col, 'stroke-width': used ? 4 : 2, 'stroke-linecap': 'round' }));
          convSvg.appendChild(S.biText(108, yc + 38, down ? '× 100' : { vi: ': 100', en: '÷ 100' }, { size: 24, weight: 800, fill: col, anchor: 'end' }));
        }
      }
      var f = model.factor(st.from, st.to), s = Math.abs(model.steps(st.from, st.to)), res = model.exact(st.value, st.from, st.to);
      var chainVi = [], chainEn = [];
      for (i = 0; i < s; i++) { chainVi.push(f.op === 'mul' ? '× 100' : ': 100'); chainEn.push(f.op === 'mul' ? '× 100' : '÷ 100'); }
      KL.ui.clear(convOut);
      convOut.appendChild(h('span.wk-value.au5-big', { 'data-role': 'result' }, bi({
        vi: nbUnits(model.formatVi(st.value) + ' ' + SYMBOL[st.from] + ' = ' + model.formatVi(res) + ' ' + SYMBOL[st.to]),
        en: nbUnits(model.formatEn(st.value) + ' ' + SYMBOL[st.from] + ' = ' + model.formatEn(res) + ' ' + SYMBOL[st.to]) })));
      if (s) convOut.appendChild(bi({ vi: nbUnits(chainVi.join(' ') + (s > 1 ? ' = ' + (f.op === 'mul' ? '× ' : ': ') + model.formatVi(f.by) : '')),
        en: nbUnits(chainEn.join(' ') + (s > 1 ? ' = ' + (f.op === 'mul' ? '× ' : '÷ ') + model.formatEn(f.by) : '')) }, 'span', 'wk-value'));
      var m;
      if (!s) m = { vi: 'Hai đơn vị giống nhau thì số giữ nguyên. Con chọn đơn vị khác nhé.', en: 'Same unit, same number. Pick a different unit.' };
      else if (f.op === 'mul') m = { vi: 'Đổi sang đơn vị bé hơn thì số lớn lên. Đi xuống ' + s + ' bậc, mỗi bậc nhân 100.',
        en: 'A smaller unit needs a bigger number. Go down ' + s + (s > 1 ? ' steps' : ' step') + ', multiplying by 100 each time.' };
      else m = { vi: 'Đổi sang đơn vị lớn hơn thì số bé đi. Đi lên ' + s + ' bậc, mỗi bậc chia cho 100.', en: 'A bigger unit needs a smaller number. Go up ' + s + (s > 1 ? ' steps' : ' step') + ', dividing by 100 each time.' };
      if (lo <= RANK.ha && hi >= RANK.m2) m = { vi: m.vi + ' Giữa ha và m² có 2 bậc, bậc “…” là ô vuông cạnh 10 m (100 m²). Vậy 1 ha = 10 000 m².',
        en: m.en + ' Between ha and m² there are 2 steps; the “…” step is a square with 10 m sides (100 m²). So 1 ha = 10 000 m².' };
      KL.ui.clear(convMsg).appendChild(bi({ vi: nbUnits(m.vi), en: nbUnits(m.en) }));
      if (st.from === 'ha' && st.to === 'm2') ctx.done('convert-ha');
      if (st.from === 'ha' && st.to === 'm2' && st.value === 0.5) ctx.done('convert-half');
      if (st.from === 'km2' && st.to === 'ha') ctx.done('convert-km');
    }

    wrap.appendChild(zoomPane); wrap.appendChild(convPane);
    function show() {
      zoomPane.hidden = st.view !== 'zoom'; convPane.hidden = st.view !== 'convert';
      if (st.view === 'zoom') drawZoom(); else drawConv();
    }
    show();
    return { destroy: function () {} };
  }
  areaZoom.model = model;

  KL.registerWidget('m5-area-units/area-zoom', areaZoom);
})(typeof window !== 'undefined' ? window : globalThis);
