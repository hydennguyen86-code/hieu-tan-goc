/* CHỜ ĐỐI CHIẾU SGK — m4-even-odd/widgets.js
 * Nguồn và bản quyền: 100% tự viết mới và tự vẽ SVG gốc cho dự án Hiểu Tận Gốc; không sao chép hay chuyển thể từ nguồn bên ngoài.
 * Pure model attached to KL.widgets['m4-even-odd/pairs'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  KL.widgets = KL.widgets || {};

  function biHtml(vi, en) {
    return '<span class="bi"><span class="vi">' + vi + '</span><span class="en">' + en + '</span></span>';
  }

  /* ---------- Pure model ---------- */
  function isEven(n) {
    return typeof n === 'number' && isFinite(n) && Math.floor(n) === n && n % 2 === 0;
  }

  function pairs(n) {
    var k = Math.max(0, Math.floor(Number(n) || 0));
    return { pairs: Math.floor(k / 2), left: k % 2 };
  }

  function sumParity(list) {
    var arr = Array.isArray(list) ? list : [];
    var total = 0;
    for (var i = 0; i < arr.length; i++) total += Math.floor(Number(arr[i]) || 0);
    return isEven(total) ? 'even' : 'odd';
  }

  var STREET_HOUSES = [
    { num: 327, label: '327' },
    { num: 14, label: '14' },
    { num: 806, label: '806' },
    { num: 1045, label: '1 045' },
    { num: 2530, label: '2 530' }
  ];

  var model = {
    isEven: isEven,
    pairs: pairs,
    sumParity: sumParity,
    STREET_HOUSES: STREET_HOUSES
  };

  /* ---------- DOM helpers ---------- */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'html') node.innerHTML = attrs[k];
        else if (k === 'text') node.textContent = attrs[k];
        else if (k === 'style') node.setAttribute('style', attrs[k]);
        else node.setAttribute(k, attrs[k]);
      });
    }
    if (Array.isArray(children)) {
      children.forEach(function (c) {
        if (c == null) return;
        if (typeof c === 'string') node.appendChild(document.createTextNode(c));
        else node.appendChild(c);
      });
    }
    return node;
  }

  function btnStyle(active, accent) {
    var bg = active ? (accent || '#1d4ed8') : '#ffffff';
    var bd = active ? (accent || '#1d4ed8') : '#cbd5e1';
    var col = active ? '#ffffff' : '#1e293b';
    return 'min-height:44px;padding:8px 12px;border-radius:10px;font-weight:700;font-size:15px;cursor:pointer;' +
      'border:2px solid ' + bd + ';background:' + bg + ';color:' + col + ';';
  }

  function setBtnColors(btn, active, accent) {
    btn.setAttribute('style', btnStyle(active, accent));
    var spans = btn.querySelectorAll('.vi, .en');
    for (var i = 0; i < spans.length; i++) {
      spans[i].style.color = active ? '#ffffff' : '';
    }
  }

  /* ---------- SVG renderers ---------- */
  function drawButton(cx, cy, fill) {
    return KL.svg.el('g', { class: 'obj-btn' }, [
      KL.svg.el('circle', { cx: cx, cy: cy, r: 7, fill: fill, stroke: '#1e293b', 'stroke-width': 1.2 }, []),
      KL.svg.el('circle', { cx: cx - 2, cy: cy, r: 1.2, fill: '#ffffff' }, []),
      KL.svg.el('circle', { cx: cx + 2, cy: cy, r: 1.2, fill: '#ffffff' }, [])
    ]);
  }

  function renderBasketsSvg(countA, countB, mode) {
    var svg = KL.svg.el('svg', { viewBox: '0 0 400 218', width: '100%', role: 'img' }, []);
    svg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: 400, height: 218, rx: 14, fill: '#f8fafc' }, []));

    if (mode === 'merged') {
      var total = countA + countB;
      var p = pairs(total);
      svg.appendChild(KL.svg.biText(200, 24, { vi: 'Dồn hai rổ: ' + total + ' nút', en: 'Combined: ' + total + ' buttons' }, { size: 20, weight: 800, fill: '#1e293b' }));
      for (var i = 0; i < p.pairs; i++) {
        var col = i % 10;
        var row = Math.floor(i / 10);
        var x = 32 + col * 34;
        var y = 68 + row * 56;
        /* pairs from basket 1 are blue, from basket 2 teal; the pair made of the two leftovers has one of each */
        var made = i === p.pairs - 1 && !isEven(countA) && !isEven(countB);
        if (made) svg.appendChild(KL.svg.el('rect', { x: x - 14, y: y - 14, width: 28, height: 46, rx: 8, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 3 }, []));
        svg.appendChild(drawButton(x, y, i < Math.floor(countA / 2) || made ? '#2563eb' : '#0d9488'));
        svg.appendChild(drawButton(x, y + 18, i < Math.floor(countA / 2) ? '#2563eb' : '#0d9488'));
      }
      if (p.left === 1) {
        svg.appendChild(KL.svg.el('rect', { x: 342, y: 142, width: 42, height: 42, rx: 8, fill: '#fee2e2', stroke: '#dc2626', 'stroke-width': 2 }, []));
        svg.appendChild(drawButton(363, 163, '#dc2626'));
      }
      var resVi = p.left === 0 ? 'Vừa hết, không thừa nút nào' : 'Còn thừa 1 nút';
      var resEn = p.left === 0 ? 'All paired, none left' : '1 button left over';
      svg.appendChild(KL.svg.biText(200, 182, { vi: resVi, en: resEn }, { size: 20, weight: 800, fill: p.left === 0 ? '#15803d' : '#b91c1c' }));
      return svg;
    }

    /* Separate baskets A (top) and B (bottom) */
    var rows = [
      { n: countA, y0: 44, vi: 'Rổ 1 (' + countA + ')', en: 'Basket 1 (' + countA + ')', col: '#2563eb' },
      { n: countB, y0: 142, vi: 'Rổ 2 (' + countB + ')', en: 'Basket 2 (' + countB + ')', col: '#0d9488' }
    ];
    rows.forEach(function (r) {
      svg.appendChild(KL.svg.el('rect', { x: 10, y: r.y0 - 28, width: 380, height: 84, rx: 10, fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 1.5 }, []));
      svg.appendChild(KL.svg.biText(64, r.y0 + 6, { vi: r.vi, en: r.en }, { size: 20, weight: 800, fill: '#1e293b' }));
      if (mode === 'paired') {
        var pr = pairs(r.n);
        for (var j = 0; j < pr.pairs; j++) {
          var bx = 122 + j * 24;
          svg.appendChild(drawButton(bx, r.y0, r.col));
          svg.appendChild(drawButton(bx, r.y0 + 20, r.col));
        }
        if (pr.left === 1) {
          svg.appendChild(KL.svg.el('rect', { x: 344, y: r.y0 - 6, width: 36, height: 36, rx: 8, fill: '#fee2e2', stroke: '#dc2626', 'stroke-width': 2 }, []));
          svg.appendChild(drawButton(362, r.y0 + 12, '#dc2626'));
        }
      } else {
        for (var k = 0; k < r.n; k++) {
          var cx = 122 + (k % 10) * 24;
          var cy = r.y0 + Math.floor(k / 10) * 20;
          svg.appendChild(drawButton(cx, cy, r.col));
        }
      }
    });
    return svg;
  }

  function renderPredictSvg() {
    var svg = KL.svg.el('svg', { viewBox: '0 0 400 184', width: '100%', role: 'img' }, []);
    svg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: 400, height: 184, rx: 14, fill: '#f8fafc' }, []));
    svg.appendChild(KL.svg.biText(200, 24, { vi: '3 số lẻ → có 3 nút thừa', en: '3 odd numbers → 3 leftovers' }, { size: 20, weight: 800, fill: '#1e293b' }));
    /* 2 leftovers pair up in green box, 1 remains in red box */
    svg.appendChild(KL.svg.el('rect', { x: 76, y: 66, width: 112, height: 48, rx: 10, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2 }, []));
    svg.appendChild(drawButton(112, 90, '#16a34a'));
    svg.appendChild(drawButton(152, 90, '#16a34a'));
    svg.appendChild(KL.svg.el('rect', { x: 244, y: 66, width: 64, height: 48, rx: 10, fill: '#fee2e2', stroke: '#dc2626', 'stroke-width': 2 }, []));
    svg.appendChild(drawButton(276, 90, '#dc2626'));
    svg.appendChild(KL.svg.biText(200, 146, { vi: 'Ghép được 1 đôi, vẫn thừa 1', en: 'One pair, still 1 left' }, { size: 20, weight: 800, fill: '#b91c1c' }));
    return svg;
  }

  /* ---------- Widget factory ---------- */
  function widget(container, ctx) {
    var state = {
      tab: 'baskets',
      countA: 5,
      countB: 4,
      mode: 'raw',
      street: {},
      streetChecked: false,
      predChoice: null,
      predRevealed: false
    };

    function render() {
      container.innerHTML = '';
      var wrap = el('div', { style: 'font-family:inherit;display:flex;flex-direction:column;gap:12px;' }, []);

      var tabs = el('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;' }, []);
      [
        { id: 'baskets', role: 'tab-baskets', vi: 'Hai rổ nút', en: 'Two baskets' },
        { id: 'street', role: 'tab-street', vi: 'Hai bên phố', en: 'Street sides' },
        { id: 'predict', role: 'tab-predict', vi: 'Đoán trước', en: 'Predict' }
      ].forEach(function (t) {
        var b = el('button', { type: 'button', 'data-role': t.role, html: biHtml(t.vi, t.en) }, []);
        setBtnColors(b, state.tab === t.id);
        b.addEventListener('click', function () { state.tab = t.id; render(); });
        tabs.appendChild(b);
      });
      wrap.appendChild(tabs);

      if (state.tab === 'baskets') {
        wrap.appendChild(renderBasketsSvg(state.countA, state.countB, state.mode));

        var ctrl = el('div', { style: 'display:flex;flex-wrap:wrap;gap:12px;align-items:center;' }, []);
        [
          { key: 'countA', role: 'a', vi: 'Rổ 1', en: 'Basket 1' },
          { key: 'countB', role: 'b', vi: 'Rổ 2', en: 'Basket 2' }
        ].forEach(function (item) {
          var grp = el('div', { style: 'display:flex;align-items:center;gap:6px;background:#f1f5f9;padding:6px 10px;border-radius:10px;' }, []);
          grp.appendChild(el('span', { style: 'font-weight:800;color:#1e293b;', html: biHtml(item.vi + ': ' + state[item.key], item.en + ': ' + state[item.key]) }, []));
          var dec = el('button', { type: 'button', 'data-role': item.role + '-dec', text: '−' }, []);
          setBtnColors(dec, false);
          dec.addEventListener('click', function () {
            if (state[item.key] > 1) { state[item.key]--; state.mode = 'raw'; render(); }
          });
          var inc = el('button', { type: 'button', 'data-role': item.role + '-inc', text: '+' }, []);
          setBtnColors(inc, false);
          inc.addEventListener('click', function () {
            if (state[item.key] < 19) { state[item.key]++; state.mode = 'raw'; render(); }
          });
          grp.appendChild(dec);
          grp.appendChild(inc);
          ctrl.appendChild(grp);
        });
        wrap.appendChild(ctrl);

        var act = el('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;' }, []);
        var pairBtn = el('button', { type: 'button', 'data-role': 'pair-btn', html: biHtml('Xếp đôi', 'Pair up') }, []);
        setBtnColors(pairBtn, state.mode === 'paired');
        pairBtn.addEventListener('click', function () { state.mode = 'paired'; render(); });

        var mergeBtn = el('button', { type: 'button', 'data-role': 'merge-btn', html: biHtml('Dồn hai rổ', 'Merge baskets') }, []);
        setBtnColors(mergeBtn, state.mode === 'merged', '#15803d');
        mergeBtn.addEventListener('click', function () {
          state.mode = 'merged';
          if (!isEven(state.countA) && !isEven(state.countB) && ctx && typeof ctx.done === 'function') {
            ctx.done('t-merge');
          }
          render();
        });
        act.appendChild(pairBtn);
        act.appendChild(mergeBtn);
        wrap.appendChild(act);

        if (state.mode === 'merged' && !isEven(state.countA) && !isEven(state.countB)) {
          wrap.appendChild(el('div', {
            style: 'background:#ecfdf5;border:2px solid #16a34a;border-radius:10px;padding:10px;font-weight:700;color:#14532d;',
            html: biHtml(
              'Đôi trong khung xanh gồm hai nút thừa của hai rổ. Vậy lẻ + lẻ = chẵn.',
              'The pair in the green box is the two leftovers. So odd + odd = even.'
            )
          }, []));
        }
      } else if (state.tab === 'street') {
        wrap.appendChild(el('div', {
          style: 'font-size:15px;font-weight:700;color:#1e293b;',
          html: biHtml('Đặt 5 số nhà vào đúng Bên chẵn hoặc Bên lẻ rồi bấm Kiểm tra.', 'Place all 5 house numbers on the Even or Odd side, then tap Check.')
        }, []));

        var list = el('div', { style: 'display:flex;flex-direction:column;gap:8px;' }, []);
        STREET_HOUSES.forEach(function (h, i) {
          var row = el('div', { style: 'display:flex;align-items:center;justify-content:space-between;gap:8px;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:8px 12px;' }, []);
          row.appendChild(el('span', { style: 'font-size:18px;font-weight:800;color:#0f172a;', text: h.label }, []));
          var btns = el('div', { style: 'display:flex;gap:6px;' }, []);
          var bEven = el('button', { type: 'button', 'data-role': 'house-' + i + '-even', html: biHtml('Bên chẵn', 'Even side') }, []);
          var bOdd = el('button', { type: 'button', 'data-role': 'house-' + i + '-odd', html: biHtml('Bên lẻ', 'Odd side') }, []);
          setBtnColors(bEven, state.street[i] === 'even');
          setBtnColors(bOdd, state.street[i] === 'odd', '#b45309');
          bEven.addEventListener('click', function () { state.street[i] = 'even'; state.streetChecked = false; render(); });
          bOdd.addEventListener('click', function () { state.street[i] = 'odd'; state.streetChecked = false; render(); });
          btns.appendChild(bEven);
          btns.appendChild(bOdd);
          row.appendChild(btns);
          list.appendChild(row);
        });
        wrap.appendChild(list);

        var chk = el('button', { type: 'button', 'data-role': 'street-check', html: biHtml('Kiểm tra', 'Check') }, []);
        setBtnColors(chk, true);
        chk.addEventListener('click', function () {
          state.streetChecked = true;
          var wrong = 0;
          STREET_HOUSES.forEach(function (h, i) {
            var want = isEven(h.num) ? 'even' : 'odd';
            if (state.street[i] !== want) wrong++;
          });
          if (wrong === 0 && ctx && typeof ctx.done === 'function') ctx.done('t-street');
          render();
        });
        wrap.appendChild(el('div', {}, [chk]));

        if (state.streetChecked) {
          var wrongCnt = 0;
          STREET_HOUSES.forEach(function (h, i) {
            if (state.street[i] !== (isEven(h.num) ? 'even' : 'odd')) wrongCnt++;
          });
          wrap.appendChild(el('div', {
            style: wrongCnt === 0
              ? 'background:#ecfdf5;border:2px solid #16a34a;border-radius:10px;padding:10px;font-weight:700;color:#14532d;'
              : 'background:#fef2f2;border:2px solid #dc2626;border-radius:10px;padding:10px;font-weight:700;color:#991b1b;',
            html: wrongCnt === 0
              ? biHtml('Đúng cả 5 số nhà rồi!', 'All 5 house numbers are on the right side!')
              : biHtml('Còn ' + wrongCnt + ' số nhà chưa đúng bên. Con nhìn chữ số hàng đơn vị.', wrongCnt + ' not on the right side yet. Check the ones digit.')
          }, []));
        }
      } else {
        wrap.appendChild(el('div', {
          style: 'font-size:16px;font-weight:700;color:#1e293b;',
          html: biHtml('Đoán trước: cộng 3 số lẻ bất kì lại với nhau thì được số chẵn hay số lẻ?', 'Guess first: adding any 3 odd numbers gives an even or odd sum?')
        }, []));
        var pRow = el('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;' }, []);
        [
          { id: 'even', role: 'pred-even', vi: 'Luôn là số chẵn', en: 'Always even' },
          { id: 'odd', role: 'pred-odd', vi: 'Luôn là số lẻ', en: 'Always odd' },
          { id: 'depends', role: 'pred-depends', vi: 'Tuỳ từng số', en: 'Depends on the numbers' }
        ].forEach(function (opt) {
          var b = el('button', { type: 'button', 'data-role': opt.role, html: biHtml(opt.vi, opt.en) }, []);
          setBtnColors(b, state.predChoice === opt.id);
          b.addEventListener('click', function () { state.predChoice = opt.id; render(); });
          pRow.appendChild(b);
        });
        wrap.appendChild(pRow);

        if (state.predChoice !== null && !state.predRevealed) {
          var rev = el('button', { type: 'button', 'data-role': 'pred-reveal', html: biHtml('Xem xếp đôi', 'Show pairing') }, []);
          setBtnColors(rev, true);
          rev.addEventListener('click', function () {
            state.predRevealed = true;
            if (ctx && typeof ctx.done === 'function') ctx.done('t-predict');
            render();
          });
          wrap.appendChild(el('div', {}, [rev]));
        }
        if (state.predRevealed) {
          wrap.appendChild(renderPredictSvg());
          wrap.appendChild(el('div', {
            style: 'background:#ecfdf5;border:2px solid #16a34a;border-radius:10px;padding:10px;font-weight:700;color:#14532d;',
            html: biHtml('Số lẻ nào cũng là nhiều đôi và thừa 1. Ba nút thừa ghép được 1 đôi, còn 1. Vậy tổng luôn lẻ.', 'Every odd number is pairs and 1 left. Three leftovers make 1 pair and 1 more. So the sum is always odd.')
          }, []));
        }
      }

      container.appendChild(wrap);
    }

    render();
  }

  widget.model = model;
  KL.registerWidget('m4-even-odd/pairs', widget);
})(typeof window !== 'undefined' ? window : globalThis);
