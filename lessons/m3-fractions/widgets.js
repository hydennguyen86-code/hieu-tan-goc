/* [Sonnet-B] m3-fractions widgets: "slice-lab" = cut a bar or circle (equal / uneven), compare unit fractions, take 1/n of a group.
 * Pure model: KL.widgets['m3-fractions/slice-lab'].model (unit tests in tests/m3-fractions.test.js).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var WORDS = {
    2: { vi: 'một phần hai', en: 'one half' }, 3: { vi: 'một phần ba', en: 'one third' }, 4: { vi: 'một phần tư', en: 'one quarter' },
    5: { vi: 'một phần năm', en: 'one fifth' }, 6: { vi: 'một phần sáu', en: 'one sixth' }, 8: { vi: 'một phần tám', en: 'one eighth' }
  };

  var model = {
    PARTS: [2, 3, 4, 5, 6, 8],
    WORDS: WORDS,
    GROUP_TOTALS: [6, 8, 12],
    GROUP_PARTS: [2, 3, 6],   /* no 4: the check "12 marbles in 4 bags" and "1/4 of 32" must not be read off the lab */
    /** Sizes of the n pieces as fractions of the whole. 'equal': all 1/n. 'uneven': ratio 1:2:...:(n-1):(n+1), so no single piece is exactly 1/n. */
    sizes: function (n, kind) {
      var out = [], i, sum = n * (n + 1) / 2 + 1;
      for (i = 0; i < n; i++) out.push(kind === 'uneven' ? (i === n - 1 ? n + 1 : i + 1) / sum : 1 / n);
      return out;
    },
    allEqual: function (sizes) { return sizes.every(function (s) { return Math.abs(s - sizes[0]) < 1e-9; }); },
    /** The piece may be called "one n-th" only when ALL pieces are equal. Returns n or null. */
    unitName: function (sizes) { return model.allEqual(sizes) ? sizes.length : null; },
    /** Which unit fraction is bigger: returns 'a', 'b' or 'same' for 1/a versus 1/b (same whole). */
    bigger: function (a, b) { return a === b ? 'same' : (1 / a > 1 / b ? 'a' : 'b'); },
    /** 1/n of a group of `total` things: total : n when it divides exactly, otherwise null (cannot make equal groups). */
    groupShare: function (total, n) { return total % n === 0 ? total / n : null; }
  };

  function sliceLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var st = { view: 'one', shape: 'bar', n: 4, kind: 'equal', sel: -1, a: 2, b: 4, total: 12, gparts: 3 };
    KL.ui.addStyle('m3-fractions', '.fr3-lab .wk-seg button{min-height:46px}.fr3-pane[hidden]{display:none}.fr3-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;margin-top:.6rem}.fr3-big{font-size:1.5rem;font-weight:800}');
    var wrap = h('div.fr3-lab');
    host.appendChild(wrap);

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
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }
    function nums(list) { return list.map(function (n) { return { value: n, label: String(n) }; }); }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn cách xem', en: 'View' }, [
      { value: 'one', label: { vi: 'Cắt một cái bánh', en: 'Cut one cake' } },
      { value: 'compare', label: { vi: 'So sánh hai bánh', en: 'Compare two cakes' } },
      { value: 'group', label: { vi: 'Nhóm viên bi', en: 'Group of marbles' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); }, 'view')]));

    /* ---------- ONE ---------- */
    var onePane = h('div.fr3-pane');
    var oneSvg = S.create(640, 272, { alt: { vi: 'Một cái bánh cắt thành các phần', en: 'A cake cut into pieces' } });
    var oneOut = h('div.wk-readout', { 'data-role': 'one-out' });
    var oneMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    onePane.appendChild(oneSvg);
    onePane.appendChild(h('div.fr3-row', null, [
      seg({ vi: 'Hình bánh', en: 'Cake shape' }, [{ value: 'bar', label: { vi: 'Thanh', en: 'Bar' } }, { value: 'circle', label: { vi: 'Tròn', en: 'Round' } }], function () { return st.shape; }, function (v) { st.shape = v; st.sel = -1; drawOne(); }, 'shape'),
      seg({ vi: 'Cắt thành mấy phần?', en: 'How many pieces?' }, nums(model.PARTS), function () { return st.n; }, function (v) { st.n = v; st.sel = -1; drawOne(); }, 'parts'),
      seg({ vi: 'Cách cắt', en: 'How to cut' }, [{ value: 'equal', label: { vi: 'Bằng nhau', en: 'Equal' } }, { value: 'uneven', label: { vi: 'Không bằng nhau', en: 'Not equal' } }], function () { return st.kind; }, function (v) { st.kind = v; st.sel = -1; drawOne(); }, 'kind')
    ]));
    onePane.appendChild(oneOut); onePane.appendChild(oneMsg);

    function slicePath(cx, cy, r, a0, a1) {
      var p0 = S.polar(cx, cy, r, 90 - a0 * 360), p1 = S.polar(cx, cy, r, 90 - a1 * 360);
      return 'M' + cx + ',' + cy + ' L' + p0.x.toFixed(2) + ',' + p0.y.toFixed(2) + ' A' + r + ',' + r + ' 0 ' + ((a1 - a0) > 0.5 ? 1 : 0) + ' 1 ' + p1.x.toFixed(2) + ',' + p1.y.toFixed(2) + ' Z';
    }
    var PAL = ['#fde68a', '#fbcfe8', '#bfdbfe', '#bbf7d0', '#ddd6fe', '#fed7aa', '#fecaca', '#a5f3fc'];
    function pick(i) {
      st.sel = i; drawOne();
      var sizes = model.sizes(st.n, st.kind);
      if (model.unitName(sizes)) { if (st.kind === 'equal') ctx.done('equal'); } else ctx.done('uneven');
    }
    function drawOne() {
      var sizes = model.sizes(st.n, st.kind), acc = 0, i;
      S.clear(oneSvg);
      for (i = 0; i < sizes.length; i++) {
        var a0 = acc, a1 = acc + sizes[i]; acc = a1;
        var attrs = { fill: i === st.sel ? '#f59e0b' : PAL[i % PAL.length], stroke: '#78350f', 'stroke-width': 4, 'stroke-linejoin': 'round', 'data-role': 'piece', 'data-index': i, tabindex: 0, role: 'button', cursor: 'pointer',
          'aria-label': KL.i18n.plain({ vi: 'phần ' + (i + 1), en: 'piece ' + (i + 1) }) };
        var node = st.shape === 'bar'
          ? el('rect', Object.assign({ x: 40 + a0 * 560, y: 40, width: sizes[i] * 560, height: 150 }, attrs))
          : el('path', Object.assign({ d: sizes.length === 1 ? '' : slicePath(320, 108, 88, a0, a1) }, attrs));
        (function (k) { node.addEventListener('click', function () { pick(k); }); node.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(k); } }); })(i);
        oneSvg.appendChild(node);
      }
      if (st.shape === 'bar') oneSvg.appendChild(el('rect', { x: 40, y: 40, width: 560, height: 150, fill: 'none', stroke: '#78350f', 'stroke-width': 5, 'pointer-events': 'none' }));
      oneSvg.appendChild(S.biText(320, 232, { vi: 'Chạm vào một phần để tô màu', en: 'Tap a piece to colour it' }, { size: 30, fill: C.muted, weight: 700 }));
      var eq = model.allEqual(sizes);
      KL.ui.clear(oneOut);
      oneOut.appendChild(bi(eq ? { vi: st.n + ' phần bằng nhau', en: st.n + ' equal pieces' } : { vi: st.n + ' phần không bằng nhau', en: st.n + ' pieces, NOT equal' }, 'span', 'wk-value'));
      var msg;
      if (st.sel < 0) msg = eq ? { vi: 'Các phần bằng nhau. Hãy chạm vào một phần.', en: 'The pieces are equal. Tap one piece.' } : { vi: 'Các phần to nhỏ khác nhau. Hãy chạm vào một phần.', en: 'The pieces are different sizes. Tap one piece.' };
      else if (eq) {
        var w = WORDS[st.n];
        oneOut.appendChild(bi({ vi: 'Phần đã tô: 1/' + st.n + ' (' + w.vi + ')', en: 'Coloured: 1/' + st.n + ' (' + w.en + ')' }, 'span', 'wk-value'));
        msg = { vi: 'Các phần bằng nhau, nên phần tô là ' + w.vi + ' cái bánh (1/' + st.n + ').', en: 'All pieces are equal, so the coloured piece is ' + w.en + ' of the cake (1/' + st.n + ').' };
      } else msg = { vi: 'Các phần không bằng nhau, nên không gọi được là “' + WORDS[st.n].vi + '”. Phải cắt bằng nhau mới gọi được!', en: 'The pieces are not equal, so we cannot call it “' + WORDS[st.n].en + '”. Pieces must be equal to name them!' };
      KL.ui.clear(oneMsg).appendChild(bi(msg));
    }

    /* ---------- COMPARE ---------- */
    var cmpPane = h('div.fr3-pane');
    var cmpSvg = S.create(640, 310, { alt: { vi: 'Hai thanh bánh bằng nhau, một thanh chia ít phần, một thanh chia nhiều phần', en: 'Two equal cakes, one cut in fewer pieces and one in more' } });
    var cmpOut = h('div.wk-readout', { 'data-role': 'cmp-out' });
    var cmpMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'cmp-msg' });
    cmpPane.appendChild(cmpSvg);
    cmpPane.appendChild(h('div.fr3-row', null, [
      seg({ vi: 'Bánh trên: chia thành', en: 'Top cake: pieces' }, nums(model.PARTS), function () { return st.a; }, function (v) { st.a = v; drawCmp(true); }, 'den-a'),
      seg({ vi: 'Bánh dưới: chia thành', en: 'Bottom cake: pieces' }, nums(model.PARTS), function () { return st.b; }, function (v) { st.b = v; drawCmp(true); }, 'den-b')
    ]));
    cmpPane.appendChild(cmpOut); cmpPane.appendChild(cmpMsg);
    function drawCmp(touched) {
      S.clear(cmpSvg);
      [[st.a, 10], [st.b, 164]].forEach(function (p) {
        var n = p[0], y = p[1];
        for (var i = 0; i < n; i++) cmpSvg.appendChild(el('rect', { x: 40 + i * 560 / n, y: y, width: 560 / n, height: 70, fill: i === 0 ? '#f59e0b' : '#fef3c7', stroke: '#78350f', 'stroke-width': 4 }));
        cmpSvg.appendChild(S.biText(320, y + 104, { vi: '1/' + n + ' (' + WORDS[n].vi + ')', en: '1/' + n + ' (' + WORDS[n].en + ')' }, { size: 30, weight: 800, fill: C.ink }));
      });
      var res = model.bigger(st.a, st.b);
      KL.ui.clear(cmpOut);
      cmpOut.appendChild(bi({ vi: 'Phần tô ở trên: 1/' + st.a, en: 'Top piece: 1/' + st.a }, 'span', 'wk-value'));
      cmpOut.appendChild(bi({ vi: 'Phần tô ở dưới: 1/' + st.b, en: 'Bottom piece: 1/' + st.b }, 'span', 'wk-value'));
      var msg = res === 'same' ? { vi: 'Hai bánh chia như nhau nên hai phần bằng nhau. Hãy đổi một bánh.', en: 'Both cakes are cut the same, so the pieces are equal. Change one cake.' }
        : { vi: 'Hai cái bánh to bằng nhau. Bánh chia ' + (res === 'a' ? 'ít' : 'nhiều') + ' phần hơn thì mỗi phần ' + (res === 'a' ? 'to' : 'bé') + ' hơn. Phần ' + (res === 'a' ? '1/' + st.a : '1/' + st.b) + ' là phần lớn hơn.',
          en: 'The two cakes are the same size. The cake with ' + (res === 'a' ? 'fewer' : 'more') + ' pieces has ' + (res === 'a' ? 'bigger' : 'smaller') + ' pieces. 1/' + (res === 'a' ? st.a : st.b) + ' is the bigger piece.' };
      KL.ui.clear(cmpMsg).appendChild(bi(msg));
      if (touched && res !== 'same') ctx.done('compare');
    }

    /* ---------- GROUP ---------- */
    var grpPane = h('div.fr3-pane');
    var grpSvg = S.create(640, 262, { alt: { vi: 'Các viên bi chia thành các nhóm bằng nhau', en: 'Marbles split into equal groups' } });
    var grpOut = h('div.wk-readout', { 'data-role': 'grp-out' });
    var grpMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'grp-msg' });
    grpPane.appendChild(grpSvg);
    grpPane.appendChild(h('div.fr3-row', null, [
      seg({ vi: 'Số viên bi', en: 'Marbles' }, nums(model.GROUP_TOTALS), function () { return st.total; }, function (v) { st.total = v; drawGrp(true); }, 'total'),
      seg({ vi: 'Chia thành mấy nhóm?', en: 'How many groups?' }, nums(model.GROUP_PARTS), function () { return st.gparts; }, function (v) { st.gparts = v; drawGrp(true); }, 'gparts')
    ]));
    grpPane.appendChild(grpOut); grpPane.appendChild(grpMsg);
    function drawGrp(touched) {
      var share = model.groupShare(st.total, st.gparts), n = st.gparts;
      S.clear(grpSvg);
      if (share === null) {
        for (var i = 0; i < st.total; i++) grpSvg.appendChild(el('circle', { cx: 60 + (i % 8) * 70, cy: 70 + Math.floor(i / 8) * 70, r: 22, fill: '#e2e8f0', stroke: '#64748b', 'stroke-width': 3 }));
        grpSvg.appendChild(S.biText(320, 220, { vi: 'Không chia đều được', en: 'Cannot be shared equally' }, { size: 30, weight: 800, fill: C.red }));
      } else {
        var gw = 600 / n, k = 0;
        for (var g = 0; g < n; g++) {
          var gx = 20 + g * gw;
          grpSvg.appendChild(el('rect', { x: gx + 6, y: 14, width: gw - 12, height: 160, rx: 18, fill: g === 0 ? '#fef3c7' : '#f8fafc', stroke: g === 0 ? '#d97706' : '#94a3b8', 'stroke-width': g === 0 ? 5 : 3 }));
          var cols = Math.max(1, Math.floor((gw - 24) / 34));
          for (var m = 0; m < share; m++, k++) grpSvg.appendChild(el('circle', { cx: gx + 22 + (m % cols) * 34, cy: 44 + Math.floor(m / cols) * 34, r: 13, fill: g === 0 ? '#f59e0b' : PAL[(g + 2) % PAL.length], stroke: '#334155', 'stroke-width': 2.5 }));
        }
        grpSvg.appendChild(S.biText(320, 212, { vi: '1/' + n + ' của ' + st.total + ' = ' + st.total + ' : ' + n + ' = ' + share, en: '1/' + n + ' of ' + st.total + ' = ' + st.total + ' ÷ ' + n + ' = ' + share }, { size: 30, weight: 800, fill: C.purple }));
      }
      KL.ui.clear(grpOut);
      grpOut.appendChild(bi(share === null ? { vi: st.total + ' không chia đều cho ' + n + ' nhóm', en: st.total + ' cannot split equally into ' + n + ' groups' } : { vi: 'Một nhóm có ' + share + ' viên', en: 'One group has ' + share + ' marbles' }, 'span', 'wk-value'));
      KL.ui.clear(grpMsg).appendChild(bi(share === null
        ? { vi: 'Các nhóm không bằng nhau thì không có “' + WORDS[n].vi + '”. Hãy thử số khác.', en: 'If the groups are not equal there is no “' + WORDS[n].en + '”. Try another number.' }
        : { vi: 'Chia ' + st.total + ' viên bi thành ' + n + ' nhóm bằng nhau. Nhóm được tô là 1/' + n + ' của ' + st.total + ', tức là ' + share + ' viên. Đây là phép chia ' + st.total + ' : ' + n + '.', en: 'Split ' + st.total + ' marbles into ' + n + ' equal groups. The coloured group is 1/' + n + ' of ' + st.total + ': ' + share + ' marbles. That is the division ' + st.total + ' ÷ ' + n + '.' }));
      if (touched && share !== null) ctx.done('group');
    }

    wrap.appendChild(onePane); wrap.appendChild(cmpPane); wrap.appendChild(grpPane);
    function show() {
      onePane.hidden = st.view !== 'one'; cmpPane.hidden = st.view !== 'compare'; grpPane.hidden = st.view !== 'group';
      if (st.view === 'one') drawOne(); else if (st.view === 'compare') drawCmp(false); else drawGrp(false);
    }
    show();
    return { destroy: function () {} };
  }
  sliceLab.model = model;

  KL.registerWidget('m3-fractions/slice-lab', sliceLab);
})(typeof window !== 'undefined' ? window : globalThis);
