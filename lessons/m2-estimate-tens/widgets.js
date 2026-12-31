/* [Gemini] m2-estimate-tens widgets · Ước lượng số đồ vật theo nhóm chục (Toán lớp 2).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * Pure model: KL.widgets['m2-estimate-tens/jar'].model
 * Shared deterministic drawing helpers: KL.widgets['m2-estimate-tens/jar'].art
 * Toàn bộ mã, mô hình và hình vẽ SVG tự viết mới 100%.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var BASKETS = [
    { id: 0, n: 21, kind: 'bead', color: '#ef4444', stroke: '#991b1b', vi: 'Rổ đỏ', en: 'Red basket' },
    { id: 1, n: 39, kind: 'bead', color: '#2563eb', stroke: '#1e3a8a', vi: 'Rổ xanh', en: 'Blue basket' },
    { id: 2, n: 51, kind: 'bead', color: '#f59e0b', stroke: '#92400e', vi: 'Rổ vàng', en: 'Yellow basket' },
    { id: 3, n: 62, kind: 'bead', color: '#7c3aed', stroke: '#4c1d95', vi: 'Rổ tím', en: 'Purple basket' }
  ];

  var model = {
    W: 400,
    H: 224,
    BASKETS: BASKETS,
    GUESSES: [20, 30, 40, 50, 60],
    PREDICT_N: 22,
    /** Nearest multiple of 10 */
    tens: function (n) {
      return Math.round(n / 10) * 10;
    },
    /** Number of full rows of 10 and remainder */
    rows: function (n) {
      return { full: Math.floor(n / 10), rem: n % 10 };
    },
    /** Evaluate an estimation guess (round ten like 20..80) against exact count n */
    near: function (guess, n) {
      var target = model.tens(n);
      var diff = Math.abs(guess - n);
      return {
        exact: guess === target,
        close: Math.abs(guess - target) <= 10,
        diff: diff,
        target: target
      };
    }
  };

  function f1(v) { return (Math.round(v * 10) / 10).toString(); }

  function drawItem(kind, x, y, r, fill, stroke, cls) {
    var c = cls || 'obj-item';
    var attrs = ' class="' + c + '" data-x="' + f1(x) + '" data-y="' + f1(y) + '"';
    if (kind === 'shell') {
      return '<g' + attrs + '><path d="M' + f1(x - r * 1.2) + ',' + f1(y + r * 0.8) + ' H' + f1(x + r * 0.5) + ' A' + f1(r) + ',' + f1(r * 0.95) + ' 0 1 0 ' + f1(x - r * 0.6) + ',' + f1(y + r * 0.1) + ' Q' + f1(x - r * 0.7) + ',' + f1(y + r * 0.5) + ' ' + f1(x - r * 1.2) + ',' + f1(y + r * 0.8) + ' Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + f1(Math.max(1.6, r * 0.09)) + '" stroke-linejoin="round"/>' +
        '<path d="M' + f1(x + r * 0.35) + ',' + f1(y - r * 0.1) + ' a' + f1(r * 0.25) + ',' + f1(r * 0.25) + ' 0 1 1 ' + f1(-r * 0.15) + ',' + f1(r * 0.3) + ' a' + f1(r * 0.55) + ',' + f1(r * 0.55) + ' 0 0 1 ' + f1(-r * 0.4) + ',' + f1(-r * 0.6) + '" fill="none" stroke="' + stroke + '" stroke-width="' + f1(Math.max(1.4, r * 0.08)) + '"/></g>';
    }
    if (kind === 'button') {
      return '<g' + attrs + '><circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(r) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.8"/>' +
        '<circle cx="' + f1(x - r * 0.28) + '" cy="' + f1(y) + '" r="' + f1(r * 0.16) + '" fill="' + stroke + '"/>' +
        '<circle cx="' + f1(x + r * 0.28) + '" cy="' + f1(y) + '" r="' + f1(r * 0.16) + '" fill="' + stroke + '"/></g>';
    }
    if (kind === 'stick') {
      return '<g' + attrs + '><rect x="' + f1(x - r * 0.4) + '" y="' + f1(y - r * 1.25) + '" width="' + f1(r * 0.8) + '" height="' + f1(r * 2.5) + '" rx="2.5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"/></g>';
    }
    return '<g' + attrs + '><circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(r) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.7"/>' +
      '<circle cx="' + f1(x - r * 0.3) + '" cy="' + f1(y - r * 0.3) + '" r="' + f1(r * 0.24) + '" fill="#ffffff" opacity="0.55"/></g>';
  }

  /* Guide loops found ahead of time: [jitter seed, cx, cy, rx, ry] for "how many on the tray / how many in the loop". */
  var LOOPS = {
    '19/10': [14, 158.4, 107.1, 106.4, 85.1], '41/10': [11, 140.1, 86.1, 68.1, 68.1], '58/10': [31, 94.5, 144.5, 54.5, 54.5], '31/6': [21, 71.2, 89.7, 51.2, 71.7],
    '21/10': [29, 139.4, 115.9, 95.4, 85.9], '39/10': [13, 160.1, 130.1, 68.1, 68.1], '51/10': [9, 138.1, 76.1, 58.1, 58.1], '62/10': [19, 75.5, 108, 55.5, 50]
  };
  /** n points spread evenly over the tray, plus the ellipse that holds exactly k of them.
   *  Same density inside and outside the loop, so comparing areas gives an honest estimate. */
  function layout(n, k) {
    var L = LOOPS[n + '/' + k], seed = L ? L[0] : 0;
    var x0 = 30, x1 = 370, y0 = 28, y1 = 192, pts = [], i = 0;
    var rows = Math.max(1, Math.round(Math.sqrt(n * (y1 - y0) / (x1 - x0)))), step = (y1 - y0) / rows;
    for (var row = 0; row < rows; row++) {
      var inRow = Math.floor((row + 1) * n / rows) - Math.floor(row * n / rows), dx = (x1 - x0) / inRow;
      for (var c = 0; c < inRow; c++, i++) {
        pts.push([
          x0 + (c + (row % 2 ? 0.7 : 0.3)) * dx + (((i * 7 + 3 + seed) % 5) - 2) * dx * 0.07,
          y0 + (row + 0.5) * step + (((i * 11 + 5 + seed * 3) % 7) - 3) * step * 0.06
        ]);
      }
    }
    return { pts: pts, loop: L ? { cx: L[1], cy: L[2], rx: L[3], ry: L[4] } : null };
  }

  /** Draw `n` objects over the tray; with loopCount a dashed guide loop can show exactly that many. */
  function scatter(n, opts) {
    var o = opts || {}, lay = layout(n, o.loopCount || 0), l = lay.loop, out = '';
    var r = n > 45 ? 6.5 : 8;
    if (o.showLoop && l) {
      out += '<ellipse class="sample-loop" cx="' + f1(l.cx) + '" cy="' + f1(l.cy) + '" rx="' + f1(l.rx) + '" ry="' + f1(l.ry) +
        '" fill="rgba(37,99,235,0.08)" stroke="#2563eb" stroke-width="3" stroke-dasharray="7 5"/>';
    }
    return out + lay.pts.map(function (p) { return drawItem(o.kind || 'bead', p[0], p[1], r, o.fill, o.stroke, o.cls); }).join('');
  }

  /** Line up `n` objects into rows of 10 + remainder for counting */
  function lineUp(n, opts) {
    var o = opts || {};
    var kind = o.kind || 'bead';
    var fill = o.fill || '#ef4444';
    var stroke = o.stroke || '#991b1b';
    var cls = o.cls || 'obj-item';
    var r = 7.2;
    var out = '';
    var info = model.rows(n);
    var totalRows = info.full + (info.rem > 0 ? 1 : 0);
    var stepY = Math.min(28, 176 / Math.max(1, totalRows));
    var y0 = 26 + (176 - stepY * (totalRows - 1)) / 2;

    for (var row = 0; row < totalRows; row++) {
      var countInRow = row < info.full ? 10 : info.rem;
      var ry = y0 + row * stepY;
      if (countInRow === 10) {
        out += '<rect x="34" y="' + f1(ry - 11) + '" width="290" height="22" rx="11" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>';
        out += '<text x="358" y="' + f1(ry + 7) + '" text-anchor="middle" font-size="22" font-weight="800" fill="#1d4ed8">10</text>';
      } else {
        out += '<text x="358" y="' + f1(ry + 7) + '" text-anchor="middle" font-size="22" font-weight="800" fill="#475569">+' + countInRow + '</text>';
      }
      for (var c = 0; c < countInRow; c++) {
        out += drawItem(kind, 50 + c * 28.5, ry, r, fill, stroke, cls);
      }
    }
    return out;
  }

  function jar(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m2-estimate-tens',
      '.et{display:flex;flex-direction:column;gap:.65rem}' +
      '.et svg{width:100%;height:auto;display:block;background:#f8fafc;border-radius:14px;border:2px solid #cbd5e1}' +
      '.et-row{display:flex;flex-wrap:wrap;gap:.45rem;justify-content:center;align-items:center}' +
      '.et .wk-btn{min-height:56px;font-size:1rem;font-weight:800;min-width:4.2rem;padding:.4rem .8rem}' +
      '.et .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}' +
      '.et-sub{font-size:.95rem;font-weight:700;text-align:center;color:#334155}'
    );

    var st = {
      view: 'baskets',
      basketId: 0,
      circled: false,
      counted: false,
      guess: null,
      countedBaskets: {},
      predGuess: null,
      predRevealed: false
    };

    var wrap = h('div', { 'class': 'et' });
    var msg = h('div', { 'class': 'wk-msg', 'aria-live': 'polite', 'data-role': 'et-msg' });
    var svg = S.create(model.W, model.H, { alt: { vi: 'Rổ hạt để ước lượng theo nhóm chục', en: 'Basket of beads to estimate by tens' } });
    svg.setAttribute('data-role', 'jar-board');

    function showMsg(x, speakNow) {
      KL.ui.clear(msg).appendChild(bi(x));
      if (speakNow && KL.speak) KL.speak.say(x);
    }

    function mkBtn(label, role, fn, extra) {
      var attrs = Object.assign({ type: 'button', 'class': 'wk-btn', 'data-role': role, onclick: fn }, extra || {});
      return h('button', attrs, [typeof label === 'string' ? h('span', { text: label }) : bi(label)]);
    }

    var tabBaskets = mkBtn({ vi: 'Rổ hạt', en: 'Baskets' }, 'tab-baskets', function () {
      st.view = 'baskets';
      showMsg({ vi: 'Con bấm Khoanh 1 chục rồi đoán chừng mấy chục nhé.', en: 'Tap Circle 1 ten, then guess how many tens.' }, true);
      draw();
    });
    var tabPredict = mkBtn({ vi: 'Đoán trước', en: 'Predict' }, 'tab-predict', function () {
      st.view = 'predict';
      showMsg({ vi: 'Rổ trái hạt to xếp thưa, rổ phải hạt nhỏ xếp sít. Con đoán rổ nào nhiều hơn rồi bấm Xếp ra đếm.', en: 'Left has big spaced beads, right has small packed beads. Guess which has more, then tap Line up.' }, true);
      draw();
    });

    var basketBtns = model.BASKETS.map(function (b) {
      return mkBtn({ vi: b.vi, en: b.en }, 'basket-' + b.id, function () {
        st.basketId = b.id;
        st.circled = false;
        st.counted = false;
        st.guess = null;
        showMsg({ vi: 'Đã đổi sang ' + b.vi.toLowerCase() + '. Con bấm Khoanh 1 chục trước nhé.', en: 'Switched to the ' + b.en.toLowerCase() + '. Tap Circle 1 ten first.' }, true);
        draw();
      }, { 'data-basket': String(b.id) });
    });

    var circleBtn = mkBtn({ vi: 'Khoanh 1 chục', en: 'Circle 1 ten' }, 'btn-circle', function () {
      st.circled = true;
      showMsg({ vi: 'Trong vòng có đúng 10 hạt. Con nhắm xem cả rổ có chừng mấy chục?', en: 'There are 10 beads in the loop. About how many tens are in the basket?' }, true);
      draw();
    });

    var guessBtns = model.GUESSES.map(function (g) {
      var tCount = g / 10;
      return mkBtn({ vi: tCount + ' chục', en: tCount + ' tens' }, 'guess-' + g, function () {
        if (!st.circled) {
          showMsg({ vi: 'Con bấm Khoanh 1 chục trước để có nhóm mẫu nhé.', en: 'Tap Circle 1 ten first to see a guide group.' }, true);
          return;
        }
        st.guess = g;
        var b = model.BASKETS[st.basketId];
        var res = model.near(g, b.n);
        ctx.done('circle');
        if (res.exact) {
          showMsg({ vi: 'Rất gần. Con bấm Xếp ra đếm để xem số hạt thật nhé.', en: 'Very close. Tap Line up to count to see the exact number.' }, true);
        } else if (res.close) {
          showMsg({ vi: 'Cũng khá gần rồi. Con bấm Xếp ra đếm để so lại với nhóm mẫu nhé.', en: 'Quite close. Tap Line up to count to check against the guide group.' }, true);
        } else {
          showMsg({ vi: 'Hơi xa một chút. Con nhìn lại vòng 1 chục xem cả rổ gấp mấy lần vòng đó nhé.', en: 'A bit far. Look at the 10-bead loop again to see how many loops fit.' }, true);
        }
        draw();
      }, { 'data-guess': String(g) });
    });

    var countBtn = mkBtn({ vi: 'Xếp ra đếm', en: 'Line up to count' }, 'btn-count', function () {
      var b = model.BASKETS[st.basketId];
      st.counted = true;
      st.countedBaskets[b.id] = true;
      var info = model.rows(b.n);
      var target = model.tens(b.n);
      var msgVi = 'Có ' + b.n + ' hạt (' + info.full + ' hàng chục và ' + info.rem + ' hạt lẻ), rất gần ' + target + '.';
      var msgEn = 'There are ' + b.n + ' beads (' + info.full + ' rows of ten and ' + info.rem + ' left), very close to ' + target + '.';
      if (Object.keys(st.countedBaskets).length >= 2) ctx.done('count');
      showMsg({ vi: msgVi, en: msgEn }, true);
      draw();
    });

    var predBtns = [
      { id: 'left', vi: 'Rổ trái nhiều hơn', en: 'Left has more' },
      { id: 'equal', vi: 'Hai rổ bằng nhau', en: 'Both are equal' },
      { id: 'right', vi: 'Rổ phải nhiều hơn', en: 'Right has more' }
    ].map(function (opt) {
      return mkBtn({ vi: opt.vi, en: opt.en }, 'pred-' + opt.id, function () {
        st.predGuess = opt.id;
        st.predRevealed = false;
        showMsg({ vi: 'Con đã chọn dự đoán. Giờ bấm Xếp ra đếm để xem kết quả nhé.', en: 'Prediction saved. Now tap Line up to count to see.' }, true);
        draw();
      }, { 'data-pred': opt.id });
    });

    var predCountBtn = mkBtn({ vi: 'Xếp ra đếm', en: 'Line up to count' }, 'pred-count', function () {
      if (!st.predGuess) {
        showMsg({ vi: 'Con chọn một dự đoán trước khi xếp ra đếm nhé.', en: 'Pick a prediction before lining them up.' }, true);
        return;
      }
      st.predRevealed = true;
      ctx.done('predict');
      showMsg({
        vi: 'Cả hai rổ đều có 22 hạt (2 hàng chục và 2 hạt lẻ). Hạt to xếp thưa không làm nhiều hơn.',
        en: 'Both baskets have 22 beads (2 rows of ten and 2 left). Bigger spaced beads do not mean more.'
      }, true);
      draw();
    });

    var basketsPanel = h('div', { 'class': 'et' }, [
      h('div', { 'class': 'et-row' }, basketBtns),
      h('div', { 'class': 'et-row' }, [circleBtn, countBtn]),
      h('div', { 'class': 'et-row' }, guessBtns)
    ]);

    var predictPanel = h('div', { 'class': 'et' }, [
      h('div', { 'class': 'et-row' }, predBtns),
      h('div', { 'class': 'et-row' }, [predCountBtn])
    ]);

    function drawBaskets() {
      var b = model.BASKETS[st.basketId];
      var out = '<rect x="14" y="10" width="372" height="204" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>';
      if (st.counted) {
        out += lineUp(b.n, { kind: b.kind, fill: b.color, stroke: b.stroke, cls: 'obj-bead' });
      } else {
        out += scatter(b.n, { kind: b.kind, fill: b.color, stroke: b.stroke, cls: 'obj-bead', loopCount: 10, showLoop: st.circled });
      }
      svg.innerHTML = out;
      svg.setAttribute('data-view', 'baskets');
      svg.setAttribute('data-basket', String(b.id));
      svg.setAttribute('data-n', String(b.n));
      svg.setAttribute('data-circled', st.circled ? '1' : '0');
      svg.setAttribute('data-counted', st.counted ? '1' : '0');
      svg.setAttribute('data-guess', st.guess ? String(st.guess) : '');
    }

    function drawPredict() {
      var out = '<rect x="10" y="10" width="184" height="204" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>' +
        '<rect x="206" y="10" width="184" height="204" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>';
      if (st.predRevealed) {
        var r = 6.0;
        for (var side = 0; side < 2; side++) {
          var ox = side === 0 ? 22 : 218;
          var fill = side === 0 ? '#f97316' : '#0ea5e9';
          var stroke = side === 0 ? '#9a3412' : '#0369a1';
          for (var i = 0; i < model.PREDICT_N; i++) {
            var row = Math.floor(i / 10), col = i % 10;
            out += drawItem('bead', ox + 10 + col * 15.5, 58 + row * 32, r, fill, stroke, side === 0 ? 'obj-left' : 'obj-right');
          }
          out += '<text x="' + (ox + 80) + '" y="184" text-anchor="middle" font-size="28" font-weight="800" fill="#1e293b">22</text>';
        }
      } else {
        // Left: 22 large spaced beads (5x5 grid minus 3)
        for (var i = 0; i < model.PREDICT_N; i++) {
          var c1 = i % 5, r1 = Math.floor(i / 5);
          var jx = (((i * 5 + 1) % 3) - 1) * 2.5;
          var jy = (((i * 7 + 2) % 3) - 1) * 2.5;
          out += drawItem('bead', 34 + c1 * 34 + jx, 38 + r1 * 34 + jy, 9.5, '#f97316', '#9a3412', 'obj-left');
        }
        // Right: 22 small tightly packed beads in the centre
        for (var j = 0; j < model.PREDICT_N; j++) {
          var c2 = j % 6, r2 = Math.floor(j / 6);
          out += drawItem('bead', 256 + c2 * 16, 78 + r2 * 17, 5.2, '#0ea5e9', '#0369a1', 'obj-right');
        }
      }
      svg.innerHTML = out;
      svg.setAttribute('data-view', 'predict');
      svg.setAttribute('data-pred-guess', st.predGuess || '');
      svg.setAttribute('data-pred-revealed', st.predRevealed ? '1' : '0');
    }

    function draw() {
      if (st.view === 'baskets') drawBaskets(); else drawPredict();
      tabBaskets.setAttribute('aria-pressed', st.view === 'baskets' ? 'true' : 'false');
      tabPredict.setAttribute('aria-pressed', st.view === 'predict' ? 'true' : 'false');
      basketsPanel.hidden = st.view !== 'baskets';
      predictPanel.hidden = st.view !== 'predict';
      basketBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-basket') === String(st.basketId) ? 'true' : 'false'); });
      circleBtn.setAttribute('aria-pressed', st.circled ? 'true' : 'false');
      guessBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-guess') === String(st.guess) ? 'true' : 'false'); });
      predBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-pred') === String(st.predGuess) ? 'true' : 'false'); });
    }

    wrap.appendChild(h('div', { 'class': 'et-row' }, [tabBaskets, tabPredict]));
    wrap.appendChild(svg);
    wrap.appendChild(basketsPanel);
    wrap.appendChild(predictPanel);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    showMsg({ vi: 'Con bấm Khoanh 1 chục để xem nhóm mẫu rồi đoán cả rổ có chừng mấy chục nhé.', en: 'Tap Circle 1 ten to see a guide group, then guess how many tens.' }, false);
    draw();
    return { destroy: function () {} };
  }

  jar.model = model;
  jar.art = { layout: layout, scatter: scatter, lineUp: lineUp, drawItem: drawItem };
  KL.registerWidget('m2-estimate-tens/jar', jar);
})(typeof window !== 'undefined' ? window : globalThis);
