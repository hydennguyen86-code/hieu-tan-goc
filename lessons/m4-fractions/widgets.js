/* [Opus] m4-fractions widgets: "fraction-lab" = colour a fraction (numerator over denominator), share cakes among friends (a : b = a/b).
 * Pure model: KL.widgets['m4-fractions/fraction-lab'].model (unit tests in tests/m4-fractions.test.js).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* How a fraction is read aloud. Vietnamese: "ba phần tư" (SGK reads 4 as "tư" after "phần"). English: "three quarters". */
  var NUM_VI = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
  var NUM_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  var DEN_VI = { 2: 'hai', 3: 'ba', 4: 'tư', 5: 'năm', 6: 'sáu', 7: 'bảy', 8: 'tám', 9: 'chín', 10: 'mười' };
  var DEN_EN = { 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['quarter', 'quarters'], 5: ['fifth', 'fifths'], 6: ['sixth', 'sixths'],
    7: ['seventh', 'sevenths'], 8: ['eighth', 'eighths'], 9: ['ninth', 'ninths'], 10: ['tenth', 'tenths'] };

  var FRIEND = ['#f59e0b', '#38bdf8', '#a78bfa', '#4ade80', '#f472b6'];
  var LETTER = ['A', 'B', 'C', 'D', 'E'];
  var HAIR = ['#3f2a1d', '#1f2937', '#7c2d12', '#3f2a1d', '#1f2937'];

  /** A child drawn as SVG markup: hair, smiling face, a shirt in the friend's colour with the friend's letter, two legs.
   *  (cx, cy) is the middle of the shirt; s scales it (s = 1: about 70 units tall, 36 wide). Exactly ONE <circle class="kid">. */
  function kidSvg(cx, cy, p, s) {
    s = s || 1;
    var f = function (v) { return +(v * s).toFixed(1); }, x = function (d) { return +(cx + d * s).toFixed(1); }, y = function (d) { return +(cy + d * s).toFixed(1); };
    return '<g class="friend">' +
      '<path d="M' + x(-6) + ',' + y(24) + ' L' + x(-7) + ',' + y(36) + ' M' + x(6) + ',' + y(24) + ' L' + x(7) + ',' + y(36) + '" stroke="#1e293b" stroke-width="' + f(4) + '" stroke-linecap="round"/>' +
      '<rect x="' + x(-17) + '" y="' + y(-6) + '" width="' + f(34) + '" height="' + f(32) + '" rx="' + f(10) + '" fill="' + FRIEND[p] + '" stroke="#1e293b" stroke-width="' + f(2.5) + '"/>' +
      '<circle class="kid" cx="' + cx + '" cy="' + y(-20) + '" r="' + f(13) + '" fill="#fcd9b6" stroke="#1e293b" stroke-width="' + f(2.5) + '"/>' +
      '<path d="M' + x(-13.5) + ',' + y(-22) + ' A' + f(13.5) + ',' + f(13.5) + ' 0 0 1 ' + x(13.5) + ',' + y(-22) + ' Z" fill="' + HAIR[p] + '"/>' +
      '<circle cx="' + x(-4.5) + '" cy="' + y(-18) + '" r="' + f(1.9) + '" fill="#1e293b"/><circle cx="' + x(4.5) + '" cy="' + y(-18) + '" r="' + f(1.9) + '" fill="#1e293b"/>' +
      '<path d="M' + x(-5) + ',' + y(-13) + ' Q' + cx + ',' + y(-8) + ' ' + x(5) + ',' + y(-13) + '" fill="none" stroke="#1e293b" stroke-width="' + f(2) + '" stroke-linecap="round"/>' +
      '<text x="' + cx + '" y="' + y(17) + '" text-anchor="middle" font-size="' + Math.max(24, Math.round(24 * s)) + '" font-weight="800" fill="#1e293b">' + LETTER[p] + '</text></g>';
  }

  var model = {
    FRIEND: FRIEND,
    LETTER: LETTER,
    kidSvg: kidSvg,
    DENS: [2, 3, 4, 5, 6, 8],
    CAKES: [1, 2, 3, 4],
    FRIENDS: [2, 3, 4, 5],
    /** Spoken name of a/b, 0 <= a <= 10, 2 <= b <= 10. */
    read: function (a, b) {
      return { vi: NUM_VI[a] + ' phần ' + DEN_VI[b], en: NUM_EN[a] + ' ' + DEN_EN[b][a === 1 ? 0 : 1] };
    },
    /** a coloured parts out of b equal parts. */
    fraction: function (a, b) {
      return { num: a, den: b, text: a + '/' + b, whole: a === b, lessThanOne: a < b };
    },
    /** Toggle piece i of the coloured set (a sorted list of indexes): returns the new list. */
    toggle: function (on, i) {
      var out = on.filter(function (k) { return k !== i; });
      if (out.length === on.length) out.push(i);
      return out.sort(function (x, y) { return x - y; });
    },
    /** Share `cakes` equal cakes among `friends` children: cut every cake into `friends` equal pieces,
     *  child j takes piece j of every cake. owners[c][p] = the child who gets piece p of cake c. */
    share: function (cakes, friends) {
      var owners = [], c, p, count = [];
      for (p = 0; p < friends; p++) count.push(0);
      for (c = 0; c < cakes; c++) {
        owners.push([]);
        for (p = 0; p < friends; p++) { owners[c].push(p); count[p]++; }
      }
      return { piecesPerCake: friends, totalPieces: cakes * friends, owners: owners, piecesEach: count, each: model.fraction(cakes, friends) };
    },
    /** The lab only shares at most as many cakes as friends: this lesson stops at fractions up to 1 (4 cakes, 4 friends = 4/4 = 1). */
    fits: function (cakes, friends) { return cakes <= friends; },
    /** Same denominator: more parts taken means more. Returns 'a', 'b' or 'same' for a/den versus b/den. */
    sameDenBigger: function (a, b) { return a === b ? 'same' : (a > b ? 'a' : 'b'); }
  };


  function fractionLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var st = { view: 'color', den: 4, on: [], shape: 'bar', cakes: 3, friends: 4, step: 0, done: {} };
    KL.ui.addStyle('m4-fractions', '.fr4-lab .wk-seg button{min-height:46px}.fr4-pane[hidden]{display:none}.fr4-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;margin-top:.6rem}.fr4-lab .wk-seg button:disabled{opacity:.3;cursor:not-allowed}');
    var wrap = h('div.fr4-lab');
    host.appendChild(wrap);

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            disabled: o.off && o.off() ? true : null, onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      var group = h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
      group.redraw = draw;
      return group;
    }
    function nums(list) { return list.map(function (n) { return { value: n, label: String(n) }; }); }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn cách xem', en: 'View' }, [
      { value: 'color', label: { vi: 'Tô phân số', en: 'Colour a fraction' } },
      { value: 'share', label: { vi: 'Chia bánh cho các bạn', en: 'Share cakes' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); }, 'view')]));

    /* ---------- COLOUR: tap pieces, read numerator and denominator ---------- */
    var colorPane = h('div.fr4-pane');
    var colorSvg = S.create(640, 215, { alt: { vi: 'Một cái bánh chia thành các phần bằng nhau, chạm để tô', en: 'A cake cut into equal pieces, tap to colour' } });
    var colorOut = h('div.wk-readout', { 'data-role': 'color-out' });
    var colorMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    colorPane.appendChild(colorSvg);
    colorPane.appendChild(h('div.fr4-row', null, [
      seg({ vi: 'Hình bánh', en: 'Cake shape' }, [{ value: 'bar', label: { vi: 'Thanh', en: 'Bar' } }, { value: 'circle', label: { vi: 'Tròn', en: 'Round' } }],
        function () { return st.shape; }, function (v) { st.shape = v; drawColor(); }, 'shape'),
      seg({ vi: 'Chia thành mấy phần bằng nhau?', en: 'How many equal pieces?' }, nums(model.DENS),
        function () { return st.den; }, function (v) { st.den = v; st.on = []; drawColor(); }, 'den')
    ]));
    colorPane.appendChild(colorOut); colorPane.appendChild(colorMsg);

    function slicePath(cx, cy, r, i, n) {
      var p0 = S.polar(cx, cy, r, 90 - (i / n) * 360), p1 = S.polar(cx, cy, r, 90 - ((i + 1) / n) * 360);
      return 'M' + cx + ',' + cy + ' L' + p0.x.toFixed(2) + ',' + p0.y.toFixed(2) + ' A' + r + ',' + r + ' 0 0 1 ' + p1.x.toFixed(2) + ',' + p1.y.toFixed(2) + ' Z';
    }
    function tap(i) {
      st.on = model.toggle(st.on, i); drawColor();
      if (st.den === 4 && st.on.length === 3 && !st.done['three-quarters']) { st.done['three-quarters'] = true; ctx.done('three-quarters'); }
      if (st.on.length === st.den && !st.done['whole']) { st.done['whole'] = true; ctx.done('whole'); }
    }
    function drawColor() {
      var n = st.den, a = st.on.length, i;
      S.clear(colorSvg);
      for (i = 0; i < n; i++) {
        var lit = st.on.indexOf(i) >= 0;
        var attrs = { fill: lit ? '#f59e0b' : '#fef3c7', stroke: '#78350f', 'stroke-width': 4, 'stroke-linejoin': 'round', 'data-role': 'piece', 'data-index': i,
          tabindex: 0, role: 'button', cursor: 'pointer', 'aria-pressed': lit ? 'true' : 'false', 'aria-label': KL.i18n.plain({ vi: 'phần ' + (i + 1), en: 'piece ' + (i + 1) }) };
        var node = st.shape === 'bar'
          ? el('rect', Object.assign({ x: 30 + i * 400 / n, y: 50, width: 400 / n, height: 120 }, attrs))
          : el('path', Object.assign({ d: slicePath(200, 110, 95, i, n) }, attrs));
        (function (k) {
          node.addEventListener('click', function () { tap(k); });
          node.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(k); } });
        })(i);
        colorSvg.appendChild(node);
      }
      /* the fraction itself, big, with what each number counts */
      colorSvg.appendChild(el('text', { x: 530, y: 92, 'text-anchor': 'middle', 'font-size': 48, 'font-weight': 800, fill: '#b45309', text: String(a) }));
      colorSvg.appendChild(el('path', { d: 'M490,112 L570,112', stroke: C.ink, 'stroke-width': 5, 'stroke-linecap': 'round' }));
      colorSvg.appendChild(el('text', { x: 530, y: 160, 'text-anchor': 'middle', 'font-size': 48, 'font-weight': 800, fill: C.ink, text: String(n) }));
      /* no hint drawn inside the picture: at phone width it would be ~9px; the message below says what to do */
      var f = model.fraction(a, n), r = model.read(a, n);
      KL.ui.clear(colorOut);
      colorOut.appendChild(bi({ vi: 'Tử số ' + a + ': số phần đã tô', en: 'Numerator ' + a + ': pieces coloured' }, 'span', 'wk-value'));
      colorOut.appendChild(bi({ vi: 'Mẫu số ' + n + ': số phần bằng nhau', en: 'Denominator ' + n + ': equal pieces' }, 'span', 'wk-value'));
      var msg;
      if (a === 0) msg = { vi: 'Chưa tô phần nào. Con chạm vào các phần bánh để tô màu nhé.', en: 'Nothing is coloured yet. Tap the pieces to colour them.' };
      else if (f.whole) msg = { vi: 'Con đã tô hết ' + n + ' phần. ' + f.text + ' (' + r.vi + ') là cả cái bánh, tức là bằng 1.', en: 'You coloured all ' + n + ' pieces. ' + f.text + ' (' + r.en + ') is the whole cake, that is 1.' };
      else msg = { vi: 'Phần đã tô là ' + f.text + ' cái bánh, đọc là “' + r.vi + '”.', en: 'The coloured part is ' + f.text + ' of the cake, read “' + r.en + '”.' };
      KL.ui.clear(colorMsg).appendChild(bi(msg));
    }

    /* ---------- SHARE: a cakes among b friends = a/b cake each ---------- */
    var sharePane = h('div.fr4-pane');
    var shareSvg = S.create(456, 300, { alt: { vi: 'Những cái bánh đã cắt nhỏ và chia đều cho các bạn', en: 'Cakes cut up and shared equally among friends' } });
    var shareOut = h('div.wk-readout', { 'data-role': 'share-out' });
    var shareMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'share-msg' });
    var cakeSeg;   // cake buttons above the number of friends are switched off (fractions up to 1 only)
    var stepBtn = h('button.wk-btn', { type: 'button', 'data-role': 'share-step', onclick: function () { if (st.step < 2) st.step++; else st.step = 0; drawShare(); } });
    sharePane.appendChild(shareSvg);
    sharePane.appendChild(h('div.fr4-row', null, [
      cakeSeg = seg({ vi: 'Số cái bánh', en: 'Cakes' }, model.CAKES.map(function (n) { return { value: n, label: String(n), off: function () { return !model.fits(n, st.friends); } }; }),
        function () { return st.cakes; }, function (v) { st.cakes = v; st.step = 0; drawShare(); }, 'cakes'),
      seg({ vi: 'Số bạn', en: 'Friends' }, nums(model.FRIENDS), function () { return st.friends; },
        function (v) { st.friends = v; if (!model.fits(st.cakes, v)) st.cakes = v; st.step = 0; cakeSeg.redraw(); drawShare(); }, 'friends'),
      h('div.wk-group', null, [bi({ vi: 'Làm tiếp', en: 'Next' }, 'span', 'wk-label'), stepBtn])
    ]));
    sharePane.appendChild(shareOut); sharePane.appendChild(shareMsg);

    function drawShare() {
      var a = st.cakes, b = st.friends, sh = model.share(a, b), c, p;
      S.clear(shareSvg);
      shareSvg.setAttribute('viewBox', '0 0 456 ' + (Math.max(a * 52, b * 76) + 16));   // narrow frame: the letters are >= 21 at width 400
      for (c = 0; c < a; c++) {
        var y = 14 + c * 52;
        for (p = 0; p < (st.step === 0 ? 1 : b); p++) {
          var w = st.step === 0 ? 280 : 280 / b;
          shareSvg.appendChild(el('rect', { x: 20 + p * w, y: y, width: w, height: 40, fill: st.step === 2 ? FRIEND[sh.owners[c][p]] : '#fef3c7', stroke: '#78350f', 'stroke-width': 3 }));
          if (st.step === 2) shareSvg.appendChild(el('text', { x: 20 + p * w + w / 2, y: y + 29, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 800, fill: C.ink, text: LETTER[p] }));
        }
      }
      /* the friends, each with the pieces they got */
      for (p = 0; p < b; p++) {
        var fy = 4 + p * 76;
        var who = el('g'); who.innerHTML = kidSvg(338, fy + 36, p, 1); shareSvg.appendChild(who);
        if (st.step === 2) shareSvg.appendChild(el('text', { x: 366, y: fy + 46, 'font-size': 30, 'font-weight': 800, fill: C.ink, text: '= ' + sh.each.text }));   // next to the child's shirt
      }
      KL.ui.clear(stepBtn).appendChild(bi(st.step === 0 ? { vi: 'Cắt mỗi bánh thành ' + b + ' phần', en: 'Cut each cake into ' + b } :
        st.step === 1 ? { vi: 'Chia cho các bạn', en: 'Give out the pieces' } : { vi: 'Làm lại', en: 'Start again' }));
      KL.ui.clear(shareOut);
      if (st.step === 2) shareOut.appendChild(bi({ vi: a + ' : ' + b + ' = ' + a + '/' + b, en: a + ' ÷ ' + b + ' = ' + a + '/' + b }, 'span', 'wk-value'));
      var msg;
      if (st.step === 0) msg = { vi: a + ' cái bánh chia đều cho ' + b + ' bạn. Mỗi bạn được bao nhiêu?', en: a + ' cakes shared equally among ' + b + ' friends. How much does each get?' };
      else if (st.step === 1) msg = { vi: 'Mỗi cái bánh cắt thành ' + b + ' phần bằng nhau. Mỗi phần là 1/' + b + ' cái bánh.', en: 'Each cake is cut into ' + b + ' equal pieces. Each piece is 1/' + b + ' of a cake.' };
      else msg = { vi: 'Mỗi bạn lấy 1 phần của mỗi bánh: ' + a + ' phần 1/' + b + ', tức là ' + a + '/' + b + (a === b ? ' = 1 cái bánh.' : ' cái bánh.'),
        en: 'Each friend takes 1 piece of every cake: ' + a + ' pieces of 1/' + b + ', that is ' + a + '/' + b + (a === b ? ' = 1 whole cake.' : ' of a cake.') };
      KL.ui.clear(shareMsg).appendChild(bi(msg));
      if (st.step === 2 && a === 3 && b === 4 && !st.done['share']) { st.done['share'] = true; ctx.done('share'); }
    }

    wrap.appendChild(colorPane); wrap.appendChild(sharePane);
    function show() {
      colorPane.hidden = st.view !== 'color'; sharePane.hidden = st.view !== 'share';
      if (st.view === 'color') drawColor(); else drawShare();
    }
    show();
    return { destroy: function () {} };
  }
  fractionLab.model = model;

  KL.registerWidget('m4-fractions/fraction-lab', fractionLab);
})(typeof window !== 'undefined' ? window : globalThis);
