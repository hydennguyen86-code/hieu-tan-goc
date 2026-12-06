/* [new-n1] m3-money widgets: "shop" = a small stall (pay with notes, see the change) + exchange table (one big note = many small notes).
 * Notes are plain coloured rectangles with a big number (not copies of real banknotes). Prices are illustrative.
 * Pure model is exposed as KL.widgets['m3-money/shop'].model for unit tests.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var DENOMS = [1000, 2000, 5000, 10000, 20000, 50000, 100000];
  /* approximate colours of the real notes (fill, edge, text); the number is what counts */
  var LOOK = {
    1000: { f: '#b9a0c4', s: '#5b3f6b', t: '#2e1a3a' },
    2000: { f: '#a9bbb0', s: '#3f5a4b', t: '#1b2c23' },
    5000: { f: '#2f5fb0', s: '#1a3a75', t: '#ffffff' },
    10000: { f: '#c9ae4a', s: '#7a621a', t: '#3a2f08' },
    20000: { f: '#5bbbe0', s: '#1f6f93', t: '#0b2f40' },
    50000: { f: '#e58aab', s: '#a03860', t: '#4a0f26' },
    100000: { f: '#6fb36f', s: '#2f6a2f', t: '#0f2e0f' }
  };
  var ITEMS = [
    { id: 'milk', price: 8000, vi: 'Hộp sữa', en: 'Carton of milk' },
    { id: 'notebook', price: 12000, vi: 'Cuốn vở', en: 'Notebook' },
    { id: 'bread', price: 15000, vi: 'Bánh mì', en: 'Bread roll' },
    { id: 'combo', price: 27000, vi: 'Bánh mì và vở', en: 'Bread roll and notebook' },
    { id: 'pencils', price: 35000, vi: 'Hộp bút màu', en: 'Box of colour pencils' }
  ];

  function group(n, sep) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep); }
  var model = {
    DENOMS: DENOMS, ITEMS: ITEMS, MAX_BILLS: 30,
    fmtVi: function (n) { return group(n, ' '); },
    fmtEn: function (n) { return group(n, ','); },
    total: function (bills) { return bills.reduce(function (a, b) { return a + b; }, 0); },
    /** Fewest notes that make `amount` (a multiple of 1 000). Greedy; the test checks it against an exhaustive search. */
    fewest: function (amount) {
      var out = [], left = amount;
      for (var i = DENOMS.length - 1; i >= 0; i--) while (left >= DENOMS[i]) { out.push(DENOMS[i]); left -= DENOMS[i]; }
      return out;
    },
    /** Pay `given` for something that costs `price`. */
    status: function (given, price) {
      if (given < price) return { kind: 'short', missing: price - given, change: 0 };
      if (given === price) return { kind: 'exact', missing: 0, change: 0 };
      return { kind: 'change', missing: 0, change: given - price };
    },
    /** Same set of notes = same signature (order does not matter). */
    signature: function (bills) { return bills.slice().sort(function (a, b) { return a - b; }).join('+'); },
    /** How many small notes equal one big note (null when it does not divide evenly). */
    exchange: function (big, small) { return small < big && big % small === 0 ? big / small : null; }
  };

  function money(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var st = { view: 'shop', item: 4, bills: [], seen: {}, big: 10000, small: 1000, ex: {} };
    KL.ui.addStyle('m3-money',
      '.mn-lab .md-pane[hidden]{display:none}.mn-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;align-items:flex-end;margin-top:.6rem}' +
      '.mn-wallet,.mn-tray,.mn-ex{display:flex;flex-wrap:wrap;gap:.4rem;align-items:center}' +
      '.mn-bill{padding:2px;border:2px solid transparent;background:none;border-radius:10px;cursor:pointer;min-width:44px;min-height:44px;line-height:0}' +
      '.mn-bill:hover{border-color:#94a3b8}.mn-bill:focus-visible{outline:3px solid var(--primary,#2563eb)}' +
      '.mn-tray{min-height:84px;border:3px dashed #94a3b8;border-radius:16px;padding:.5rem;background:#f8fafc}' +
      '.mn-tray.mn-ok{border-color:#16a34a;background:#f0fdf4}.mn-tray.mn-chg{border-color:#7c3aed;background:#faf5ff}' +
      '.mn-empty{color:#64748b;font-weight:700;font-size:.9rem}.mn-stall{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;margin-top:.6rem}' +
      '.mn-tag{background:#fef3c7;border:3px solid #b45309;border-radius:14px;padding:.4rem .8rem;font-weight:800}' +
      '.mn-seg button[aria-disabled="true"]{opacity:.4;cursor:not-allowed}.mn-eq{font-weight:800;font-size:1.4rem;padding:0 .3rem}');
    var lab = h('div.mn-lab');
    host.appendChild(lab);

    function plain(v) { return KL.i18n.plain(v); }
    function dual(n) { return { vi: model.fmtVi(n), en: model.fmtEn(n) }; }

    /* one note as a small SVG: coloured rectangle, inner frame, big number */
    function billNode(den, w) {
      var l = LOOK[den], len = model.fmtVi(den).length;
      var svg = el('svg', { viewBox: '0 0 120 60', width: w, height: Math.round(w / 2), 'aria-hidden': 'true', focusable: 'false' });
      svg.appendChild(el('rect', { x: 2, y: 2, width: 116, height: 56, rx: 7, fill: l.f, stroke: l.s, 'stroke-width': 3 }));
      svg.appendChild(el('rect', { x: 9, y: 9, width: 102, height: 42, rx: 4, fill: 'none', stroke: l.t, 'stroke-width': 1.5, opacity: 0.45 }));
      svg.appendChild(el('text', { x: 60, y: 39, 'text-anchor': 'middle', 'font-size': len > 6 ? 21 : 25, 'font-weight': 800, fill: l.t, text: model.fmtVi(den) }));
      return svg;
    }
    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg.mn-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          var off = o.disabled && o.disabled();
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'aria-disabled': off ? 'true' : null, 'data-value': String(o.value),
            onclick: function () { if (off) return; set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return { node: h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]), redraw: draw };
    }

    var viewSeg = seg({ vi: 'Chọn cách xem', en: 'View' }, [
      { value: 'shop', label: { vi: 'Quầy hàng', en: 'Shop' } },
      { value: 'exchange', label: { vi: 'Đổi tiền', en: 'Exchange' } }
    ], function () { return st.view; }, function (v) { st.view = v; showView(); }, 'view');
    lab.appendChild(h('div.wk-controls', null, [viewSeg.node]));

    /* ---------- SHOP pane ---------- */
    var shopPane = h('div.md-pane');
    var itemSeg = seg({ vi: 'Con mua gì? (giá minh hoạ)', en: 'What do you buy? (example prices)' }, ITEMS.map(function (it, i) {
      return { value: i, label: { vi: it.vi + ' · ' + model.fmtVi(it.price), en: it.en + ' · ' + model.fmtEn(it.price) } };
    }), function () { return st.item; }, function (v) { st.item = v; st.bills = []; drawShop(); }, 'item');
    var priceTag = h('div.mn-tag', { 'data-role': 'price' });
    var wallet = h('div.mn-wallet', { 'data-role': 'wallet' });
    DENOMS.forEach(function (d) {
      wallet.appendChild(h('button.mn-bill', { type: 'button', 'data-den': d, 'aria-label': plain({ vi: 'Bỏ tờ ' + model.fmtVi(d) + ' đồng vào khay', en: 'Put a ' + model.fmtEn(d) + ' dong note on the tray' }),
        onclick: function () { if (st.bills.length < model.MAX_BILLS) { st.bills.push(d); drawShop(); } } }, [billNode(d, 92)]));
    });
    var tray = h('div.mn-tray', { 'data-role': 'tray' });
    var changeTray = h('div.mn-tray.mn-chg', { 'data-role': 'change' });
    var clearBtn = h('button.wk-btn', { type: 'button', 'data-role': 'clear', onclick: function () { st.bills = []; drawShop(); } }, bi({ vi: 'Lấy hết tiền về', en: 'Take all the money back' }));
    var out = h('div.wk-readout', { 'data-role': 'shop-out' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    shopPane.appendChild(itemSeg.node);
    shopPane.appendChild(h('div.mn-stall', null, [priceTag]));
    shopPane.appendChild(h('div.mn-row', null, [h('div.wk-group', null, [bi({ vi: 'Ví của con (bấm một tờ để đưa)', en: 'Your wallet (tap a note to hand it over)' }, 'span', 'wk-label'), wallet])]));
    shopPane.appendChild(h('div.mn-row', null, [h('div.wk-group', { style: 'flex:1;min-width:240px' }, [bi({ vi: 'Khay trả tiền (bấm một tờ để lấy lại)', en: 'Payment tray (tap a note to take it back)' }, 'span', 'wk-label'), tray]), clearBtn]));
    shopPane.appendChild(out);
    shopPane.appendChild(h('div.mn-row', null, [h('div.wk-group', { style: 'flex:1;min-width:240px' }, [bi({ vi: 'Tiền thối người bán trả lại', en: 'Change the seller gives back' }, 'span', 'wk-label'), changeTray])]));
    shopPane.appendChild(msg);

    function drawShop() {
      var item = ITEMS[st.item], given = model.total(st.bills), s = model.status(given, item.price);
      KL.ui.clear(priceTag).appendChild(bi({ vi: item.vi + ': ' + model.fmtVi(item.price) + ' đồng', en: item.en + ': ' + model.fmtEn(item.price) + ' dong' }));
      KL.ui.clear(tray);
      tray.className = 'mn-tray' + (s.kind === 'exact' ? ' mn-ok' : '');
      if (!st.bills.length) tray.appendChild(bi({ vi: 'Khay còn trống', en: 'The tray is empty' }, 'span', 'mn-empty'));
      st.bills.forEach(function (d, i) {
        tray.appendChild(h('button.mn-bill', { type: 'button', 'data-role': 'tray-bill', 'data-den': d, 'aria-label': plain({ vi: 'Lấy lại tờ ' + model.fmtVi(d) + ' đồng', en: 'Take back the ' + model.fmtEn(d) + ' dong note' }),
          onclick: function () { st.bills.splice(i, 1); drawShop(); } }, [billNode(d, 76)]));
      });
      KL.ui.clear(changeTray);
      if (s.kind === 'change') model.fewest(s.change).forEach(function (d) { changeTray.appendChild(h('span', { style: 'line-height:0', 'data-role': 'change-bill', 'data-den': d }, [billNode(d, 70)])); });
      else changeTray.appendChild(bi({ vi: 'Chưa có tiền thối', en: 'No change yet' }, 'span', 'mn-empty'));

      KL.ui.clear(out);
      out.appendChild(bi({ vi: 'Giá: ' + model.fmtVi(item.price), en: 'Price: ' + model.fmtEn(item.price) }, 'span', 'wk-value'));
      out.appendChild(h('span.wk-value', { 'data-role': 'given' }, [bi({ vi: 'Con đưa: ' + model.fmtVi(given) + ' (' + st.bills.length + ' tờ)', en: 'You give: ' + model.fmtEn(given) + ' (' + st.bills.length + (st.bills.length === 1 ? ' note)' : ' notes)') })]));
      if (s.kind === 'short' && given > 0) out.appendChild(bi({ vi: 'Còn thiếu: ' + model.fmtVi(s.missing), en: 'Still missing: ' + model.fmtEn(s.missing) }, 'span', 'wk-value'));
      if (s.kind === 'change') out.appendChild(h('span.wk-value', { 'data-role': 'change-total' }, [bi({ vi: 'Tiền thối: ' + model.fmtVi(s.change), en: 'Change: ' + model.fmtEn(s.change) })]));

      var m;
      if (!st.bills.length) m = { vi: 'Bấm các tờ tiền trong ví để đưa cho người bán. Con trả sao cho vừa đủ giá nhé.', en: 'Tap notes in your wallet to hand them over. Try to pay exactly the price.' };
      else if (s.kind === 'short') m = { vi: 'Mới đưa ' + model.fmtVi(given) + ', còn thiếu ' + model.fmtVi(s.missing) + '. Con đưa thêm tờ nữa nhé.', en: 'You gave ' + model.fmtEn(given) + ', still missing ' + model.fmtEn(s.missing) + '. Add more notes.' };
      else if (s.kind === 'exact') {
        var best = model.fewest(item.price).length;
        m = st.bills.length === best
          ? { vi: 'Vừa đủ ' + model.fmtVi(item.price) + ' bằng ' + st.bills.length + ' tờ. Không thể ít tờ hơn nữa. Thử một cách khác với cùng số tiền!', en: 'Exactly ' + model.fmtEn(item.price) + ' with ' + st.bills.length + ' notes. It cannot be fewer. Try a different way to make the same amount!' }
          : { vi: 'Vừa đủ ' + model.fmtVi(item.price) + ' bằng ' + st.bills.length + ' tờ. Còn có cách ít tờ hơn đấy. Con tìm thử.', en: 'Exactly ' + model.fmtEn(item.price) + ' with ' + st.bills.length + ' notes. There is a way with fewer notes. Can you find it?' };
      } else m = { vi: 'Con đưa ' + model.fmtVi(given) + ', giá ' + model.fmtVi(item.price) + '. Tiền thối = ' + model.fmtVi(given) + ' − ' + model.fmtVi(item.price) + ' = ' + model.fmtVi(s.change) + '. Kiểm tra: ' + model.fmtVi(item.price) + ' + ' + model.fmtVi(s.change) + ' = ' + model.fmtVi(given) + '.',
        en: 'You gave ' + model.fmtEn(given) + ', the price is ' + model.fmtEn(item.price) + '. Change = ' + model.fmtEn(given) + ' − ' + model.fmtEn(item.price) + ' = ' + model.fmtEn(s.change) + '. Check: ' + model.fmtEn(item.price) + ' + ' + model.fmtEn(s.change) + ' = ' + model.fmtEn(given) + '.' };
      KL.ui.clear(msg).appendChild(bi(m));
      clearBtn.disabled = !st.bills.length;

      /* tasks */
      if (s.kind === 'exact') {
        if (item.price === 35000 && st.bills.length === model.fewest(35000).length) ctx.done('fewest');
        var seen = st.seen[item.id] = st.seen[item.id] || {};
        seen[model.signature(st.bills)] = true;
        if (Object.keys(seen).length >= 2) ctx.done('two-ways');
      }
      if (item.price === 27000 && given === 50000) ctx.done('change');
    }

    /* ---------- EXCHANGE pane ---------- */
    var exPane = h('div.md-pane');
    var bigSeg, smallSeg;
    function fixSmall() {
      var ok = DENOMS.filter(function (d) { var n = model.exchange(st.big, d); return n !== null && n <= 24; });
      if (ok.indexOf(st.small) < 0) st.small = ok[ok.length - 1];
    }
    bigSeg = seg({ vi: 'Tờ lớn', en: 'Big note' }, [5000, 10000, 20000, 50000, 100000].map(function (d) { return { value: d, label: String(model.fmtVi(d)) }; }),
      function () { return st.big; }, function (v) { st.big = v; fixSmall(); smallSeg.redraw(); drawEx(); }, 'big');
    smallSeg = seg({ vi: 'Đổi ra tờ nhỏ', en: 'Swap for small notes' }, DENOMS.slice(0, 6).map(function (d) {
      return { value: d, label: String(model.fmtVi(d)), disabled: function () { var n = model.exchange(st.big, d); return n === null || n > 24; } };
    }), function () { return st.small; }, function (v) { st.small = v;
        st.ex[st.big + ':' + st.small] = true;
        if (st.ex['10000:1000'] && st.ex['50000:10000']) ctx.done('exchange');
        drawEx(); }, 'small');
    var exBig = h('div', { style: 'line-height:0' });
    var exSmall = h('div.mn-ex', { 'data-role': 'ex-small' });
    var exOut = h('div.wk-readout', { 'data-role': 'ex-out' });
    var exMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'ex-msg' });
    exPane.appendChild(h('div.wk-controls', null, [bigSeg.node, smallSeg.node]));
    exPane.appendChild(h('div.mn-row', null, [exBig, h('span.mn-eq', null, '='), exSmall]));
    exPane.appendChild(exOut);
    exPane.appendChild(exMsg);

    function drawEx() {
      var n = model.exchange(st.big, st.small);
      KL.ui.clear(exBig).appendChild(billNode(st.big, 120));
      KL.ui.clear(exSmall);
      for (var i = 0; i < n; i++) exSmall.appendChild(h('span', { style: 'line-height:0' }, [billNode(st.small, n > 12 ? 64 : 84)]));
      KL.ui.clear(exOut);
      exOut.appendChild(h('span.wk-value', { 'data-role': 'ex-count' }, [bi({ vi: '1 tờ ' + model.fmtVi(st.big) + ' = ' + n + ' tờ ' + model.fmtVi(st.small), en: '1 note of ' + model.fmtEn(st.big) + ' = ' + n + ' notes of ' + model.fmtEn(st.small) })]));
      exOut.appendChild(bi({ vi: n + ' × ' + model.fmtVi(st.small) + ' = ' + model.fmtVi(st.big), en: n + ' × ' + model.fmtEn(st.small) + ' = ' + model.fmtEn(st.big) }, 'span', 'wk-value'));
      KL.ui.clear(exMsg).appendChild(bi({ vi: 'Tờ lớn và ' + n + ' tờ nhỏ có cùng giá trị ' + model.fmtVi(st.big) + ' đồng. Đổi tiền chỉ đổi số tờ, không đổi số tiền.',
        en: 'The big note and the ' + n + ' small notes are worth the same: ' + model.fmtEn(st.big) + ' dong. Swapping changes the number of notes, not the amount of money.' }));
    }

    lab.appendChild(shopPane);
    lab.appendChild(exPane);
    function showView() { shopPane.hidden = st.view !== 'shop'; exPane.hidden = st.view !== 'exchange'; if (st.view === 'shop') drawShop(); else drawEx(); }
    showView();
    return { destroy: function () {} };
  }
  money.model = model;

  KL.registerWidget('m3-money/shop', money);
})(typeof window !== 'undefined' ? window : globalThis);
