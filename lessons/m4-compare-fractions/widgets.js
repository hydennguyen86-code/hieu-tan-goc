/* CHỜ ĐỐI CHIẾU SGK
 * m4-compare-fractions/bars — Widget tương tác cho bài "Phân số nào lớn hơn?" (Toán 4).
 * Tự thiết kế mới 100%, không sao chép hay chuyển thể mô phỏng từ nguồn ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) {
      var t = a % b;
      a = b;
      b = t;
    }
    return a || 1;
  }

  function equal(a, b) {
    return a[0] * b[1] === b[0] * a[1];
  }

  function split(frac, k) {
    return [frac[0] * k, frac[1] * k];
  }

  function compare(a, b) {
    var left = a[0] * b[1];
    var right = b[0] * a[1];
    if (left < right) return -1;
    if (left > right) return 1;
    return 0;
  }

  function simplify(frac) {
    var g = gcd(frac[0], frac[1]);
    return [frac[0] / g, frac[1] / g];
  }

  var model = {
    equal: equal,
    split: split,
    compare: compare,
    simplify: simplify
  };

  function biHtml(vi, en, whiteEn) {
    var enStyle = whiteEn
      ? 'display:block;font-size:13px;font-weight:500;color:#ffffff;'
      : 'display:block;font-size:13px;font-weight:500;color:#475569;';
    return '<span class="bi" style="display:inline-flex;flex-direction:column;line-height:1.25;">'
      + '<span class="vi" style="' + (whiteEn ? 'color:#ffffff;' : '') + '">' + vi + '</span>'
      + '<span class="en" style="' + enStyle + '">' + en + '</span>'
      + '</span>';
  }

  var BTN_BASE = 'min-height:44px;padding:8px 12px;border-radius:10px;border:2px solid #cbd5e1;background:#f8fafc;color:#0f172a;font-size:15px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-align:center;';
  var BTN_DARK = 'min-height:44px;padding:8px 12px;border-radius:10px;border:2px solid #1e40af;background:#1d4ed8;color:#ffffff;font-size:15px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-align:center;';
  var BTN_DISABLED = 'min-height:44px;padding:8px 12px;border-radius:10px;border:2px solid #e2e8f0;background:#e2e8f0;color:#64748b;font-size:15px;font-weight:700;cursor:not-allowed;display:inline-flex;align-items:center;justify-content:center;text-align:center;';

  function makeBtn(role, vi, en, active, disabled) {
    var b = document.createElement('button');
    b.setAttribute('type', 'button');
    b.setAttribute('data-role', role);
    if (disabled) {
      b.setAttribute('disabled', 'disabled');
      b.setAttribute('style', BTN_DISABLED);
      b.innerHTML = biHtml(vi, en, false);
    } else {
      b.setAttribute('style', active ? BTN_DARK : BTN_BASE);
      b.innerHTML = biHtml(vi, en, !!active);
    }
    return b;
  }

  function drawBar(svg, x, y, w, h, num, den, fill, label) {
    var pw = w / den;
    for (var i = 0; i < den; i++) {
      svg.appendChild(KL.svg.el('rect', {
        x: (x + i * pw).toFixed(2),
        y: y,
        width: pw.toFixed(2),
        height: h,
        fill: i < num ? fill : '#f8fafc',
        stroke: '#334155',
        'stroke-width': 1.8
      }, []));
    }
    svg.appendChild(KL.svg.el('rect', {
      x: x, y: y, width: w, height: h,
      fill: 'none', stroke: '#0f172a', 'stroke-width': 2.5
    }, []));
    // Stacked fraction on the right
    var fx = x + w + 36;
    svg.appendChild(KL.svg.el('text', {
      x: fx, y: y + 17, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': '800', fill: '#0f172a', text: String(num)
    }, []));
    svg.appendChild(KL.svg.el('line', {
      x1: fx - 14, y1: y + 22, x2: fx + 14, y2: y + 22, stroke: '#0f172a', 'stroke-width': 2.2
    }, []));
    svg.appendChild(KL.svg.el('text', {
      x: fx, y: y + 40, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': '800', fill: '#0f172a', text: String(den)
    }, []));
    if (label) {
      svg.appendChild(KL.svg.biText(x + w / 2, y - 24, label, { size: 17, weight: '700', fill: '#334155' }));
    }
  }

  function renderEquivSvg(host, k, shade) {
    host.innerHTML = '';
    var svg = KL.svg.create(400, 210, { role: 'img' });
    svg.setAttribute('aria-label', 'Thanh trên tô 2/3, thanh dưới để cắt nhỏ và tô');
    svg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: 400, height: 210, fill: '#f8fafc' }, []));
    drawBar(svg, 20, 46, 300, 42, 2, 3, '#3b82f6', { vi: 'Thanh trên', en: 'Top bar' });
    drawBar(svg, 20, 140, 300, 42, shade, 3 * k, '#16a34a', { vi: 'Thanh dưới', en: 'Bottom bar' });
    host.appendChild(svg);
  }

  var COMPARE_PAIRS = [
    { a: [2, 3], b: [5, 6] },
    { a: [3, 4], b: [2, 3] }
  ];

  function renderCompareSvg(host, pair, ka, kb) {
    host.innerHTML = '';
    var svg = KL.svg.create(400, 210, { role: 'img' });
    svg.setAttribute('aria-label', 'Hai thanh bằng nhau để chia cùng cỡ phần và so sánh');
    svg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: 400, height: 210, fill: '#f8fafc' }, []));
    var sa = split(pair.a, ka);
    var sb = split(pair.b, kb);
    drawBar(svg, 20, 46, 300, 42, sa[0], sa[1], '#2563eb', { vi: 'Thanh trên', en: 'Top bar' });
    drawBar(svg, 20, 140, 300, 42, sb[0], sb[1], '#d97706', { vi: 'Thanh dưới', en: 'Bottom bar' });
    host.appendChild(svg);
  }

  function renderPredictSvg(host, revealed) {
    host.innerHTML = '';
    var svg = KL.svg.create(400, 205, { role: 'img' });
    svg.setAttribute('aria-label', 'So sánh 3/4 và 5/6 của hai thanh bằng nhau');
    svg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: 400, height: 205, fill: '#f8fafc' }, []));
    if (!revealed) {
      // Do NOT draw the answer bars before reveal — only show stacked fractions
      svg.appendChild(KL.svg.el('rect', { x: 46, y: 34, width: 120, height: 96, rx: 12, fill: '#dbeafe', stroke: '#1d4ed8', 'stroke-width': 2.5 }, []));
      svg.appendChild(KL.svg.el('text', { x: 106, y: 72, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': '800', fill: '#1d4ed8', text: '3' }, []));
      svg.appendChild(KL.svg.el('line', { x1: 86, y1: 82, x2: 126, y2: 82, stroke: '#1d4ed8', 'stroke-width': 3 }, []));
      svg.appendChild(KL.svg.el('text', { x: 106, y: 112, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': '800', fill: '#1d4ed8', text: '4' }, []));

      svg.appendChild(KL.svg.el('rect', { x: 234, y: 34, width: 120, height: 96, rx: 12, fill: '#fef3c7', stroke: '#b45309', 'stroke-width': 2.5 }, []));
      svg.appendChild(KL.svg.el('text', { x: 294, y: 72, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': '800', fill: '#b45309', text: '5' }, []));
      svg.appendChild(KL.svg.el('line', { x1: 274, y1: 82, x2: 314, y2: 82, stroke: '#b45309', 'stroke-width': 3 }, []));
      svg.appendChild(KL.svg.el('text', { x: 294, y: 112, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': '800', fill: '#b45309', text: '6' }, []));

      svg.appendChild(KL.svg.biText(200, 160, { vi: 'Đều thiếu 1 phần. Thanh nào tô nhiều hơn?', en: 'Each is 1 part short. Which has more shaded?' }, { size: 17, weight: '700', fill: '#0f172a' }));
    } else {
      drawBar(svg, 20, 44, 300, 42, 9, 12, '#2563eb', { vi: '3/4 = 9/12 (thiếu 3/12)', en: '3/4 = 9/12 (3/12 left)' });
      drawBar(svg, 20, 138, 300, 42, 10, 12, '#d97706', { vi: '5/6 = 10/12 (thiếu 2/12)', en: '5/6 = 10/12 (2/12 left)' });
    }
    host.appendChild(svg);
  }

  var MSG_OK = 'padding:10px 12px;border-radius:10px;background:#dcfce7;color:#14532d;border:1px solid #86efac;font-size:15px;';
  var MSG_BAD = 'padding:10px 12px;border-radius:10px;background:#fef2f2;color:#991b1b;border:1px solid #fca5a5;font-size:15px;';

  function barsWidget(el, ctx) {
    el.innerHTML = '';

    var wrap = document.createElement('div');
    wrap.setAttribute('style', 'display:flex;flex-direction:column;gap:12px;');

    var tabs = document.createElement('div');
    tabs.setAttribute('style', 'display:flex;flex-wrap:wrap;gap:8px;');
    var body = document.createElement('div');
    body.setAttribute('style', 'background:#fff;border:1.5px solid #e2e8f0;border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:10px;');
    wrap.appendChild(tabs);
    wrap.appendChild(body);
    el.appendChild(wrap);

    var currentTab = 'equiv';

    // Tab 1 state
    var splitK = 1, shade = 0;
    var found23 = {};
    var equivMsgHtml = '';
    var equivMsgStyle = 'padding:10px 12px;border-radius:10px;background:#f1f5f9;color:#0f172a;font-size:15px;';

    // Tab 2 state
    var pairIdx = 0, ka = 1, kb = 1, cmpPick = null;
    var solvedPairs = {};
    var cmpMsgHtml = '';
    var cmpMsgStyle = 'padding:10px 12px;border-radius:10px;background:#f1f5f9;color:#0f172a;font-size:15px;';

    // Tab 3 state
    var predChoice = null, predRevealed = false;
    var predMsgHtml = '';
    var predMsgStyle = 'padding:10px 12px;border-radius:10px;background:#f1f5f9;color:#0f172a;font-size:15px;';

    function renderTabs() {
      tabs.innerHTML = '';
      var t1 = makeBtn('tab-equiv', 'Chia nhỏ thanh', 'Split bar', currentTab === 'equiv', false);
      var t2 = makeBtn('tab-compare', 'So hai thanh', 'Compare bars', currentTab === 'compare', false);
      var t3 = makeBtn('tab-predict', 'Đoán trước', 'Predict', currentTab === 'predict', false);
      t1.addEventListener('click', function () { currentTab = 'equiv'; renderAll(); });
      t2.addEventListener('click', function () { currentTab = 'compare'; renderAll(); });
      t3.addEventListener('click', function () { currentTab = 'predict'; renderAll(); });
      tabs.appendChild(t1);
      tabs.appendChild(t2);
      tabs.appendChild(t3);
    }

    function renderEquivTab() {
      body.innerHTML = '';
      var svgHost = document.createElement('div');
      body.appendChild(svgHost);
      renderEquivSvg(svgHost, splitK, shade);

      function row() {
        var r = document.createElement('div');
        r.setAttribute('style', 'display:flex;flex-wrap:wrap;align-items:center;gap:8px;');
        body.appendChild(r);
        return r;
      }
      var r1 = row();
      [2, 3, 4].forEach(function (k) {
        var b = makeBtn('split-' + k, 'Cắt mỗi phần làm ' + k, 'Cut each part in ' + k, splitK === k, false);
        b.addEventListener('click', function () { splitK = k; shade = 0; equivMsgHtml = ''; renderEquivTab(); });
        r1.appendChild(b);
      });
      var r2 = row();
      var bDec = makeBtn('shade-dec', 'Bớt 1 phần', '1 less', false, splitK === 1 || shade <= 0);
      var bInc = makeBtn('shade-inc', 'Tô thêm 1 phần', 'Shade 1 more', false, splitK === 1 || shade >= 3 * splitK);
      var bChk = makeBtn('shade-check', 'Kiểm tra', 'Check', true, splitK === 1);
      bDec.addEventListener('click', function () { if (shade > 0) { shade--; equivMsgHtml = ''; renderEquivTab(); } });
      bInc.addEventListener('click', function () { if (splitK > 1 && shade < 3 * splitK) { shade++; equivMsgHtml = ''; renderEquivTab(); } });
      bChk.addEventListener('click', function () {
        if (splitK === 1) return;
        var made = [shade, 3 * splitK];
        if (equal([2, 3], made)) {
          found23[made.join('/')] = true;
          var many = Object.keys(found23).length >= 2;
          equivMsgStyle = MSG_OK;
          equivMsgHtml = many
            ? biHtml('2/3 = ' + made.join('/') + '. Lần nào tử và mẫu cũng cùng nhân với một số.', '2/3 = ' + made.join('/') + '. Each time, top and bottom are multiplied by the same number.', false)
            : biHtml('Bằng nhau: 2/3 = ' + made.join('/') + '. Con thử một cách cắt khác nhé.', 'Equal: 2/3 = ' + made.join('/') + '. Now try another way to cut.', false);
          if (many && ctx && typeof ctx.done === 'function') ctx.done('t-equiv');
        } else {
          var less = compare(made, [2, 3]) < 0;
          equivMsgStyle = MSG_BAD;
          equivMsgHtml = less
            ? biHtml('Phần tô ở thanh dưới còn ngắn hơn thanh trên.', 'The shaded part of the bottom bar is still shorter.', false)
            : biHtml('Phần tô ở thanh dưới dài hơn thanh trên rồi.', 'The shaded part of the bottom bar is now longer.', false);
        }
        renderEquivTab();
      });
      r2.appendChild(bDec); r2.appendChild(bInc); r2.appendChild(bChk);

      var msg = document.createElement('div');
      msg.setAttribute('data-role', 'equiv-msg');
      msg.setAttribute('style', equivMsgHtml ? equivMsgStyle : 'display:none;');
      msg.innerHTML = equivMsgHtml;
      body.appendChild(msg);
    }

    function renderCompareTab() {
      body.innerHTML = '';
      var pair = COMPARE_PAIRS[pairIdx];

      var pRow = document.createElement('div');
      pRow.setAttribute('style', 'display:flex;gap:8px;flex-wrap:wrap;');
      var bP0 = makeBtn('pair-0', 'Cặp 1', 'Pair 1', pairIdx === 0, false);
      var bP1 = makeBtn('pair-1', 'Cặp 2', 'Pair 2', pairIdx === 1, false);
      bP0.addEventListener('click', function () { pairIdx = 0; ka = 1; kb = 1; cmpPick = null; cmpMsgHtml = ''; renderCompareTab(); });
      bP1.addEventListener('click', function () { pairIdx = 1; ka = 1; kb = 1; cmpPick = null; cmpMsgHtml = ''; renderCompareTab(); });
      pRow.appendChild(bP0);
      pRow.appendChild(bP1);
      body.appendChild(pRow);

      var svgHost = document.createElement('div');
      body.appendChild(svgHost);
      renderCompareSvg(svgHost, pair, ka, kb);

      function addSplitRow(prefix, labelVi, labelEn, baseDen, curK, onPick) {
        var row = document.createElement('div');
        row.setAttribute('style', 'display:flex;flex-wrap:wrap;align-items:center;gap:8px;');
        var lbl = document.createElement('span');
        lbl.setAttribute('style', 'font-weight:700;font-size:15px;color:#1e293b;min-width:84px;');
        lbl.innerHTML = biHtml(labelVi, labelEn, false);
        row.appendChild(lbl);
        var opts = [1, 2, 3, 4];
        for (var i = 0; i < opts.length; i++) {
          (function (kv) {
            if (baseDen * kv > 12) return;
            var btn = makeBtn(prefix + '-' + kv, '× ' + kv, '× ' + kv, curK === kv, false);
            btn.addEventListener('click', function () { cmpMsgHtml = ''; onPick(kv); renderCompareTab(); });
            row.appendChild(btn);
          })(opts[i]);
        }
        body.appendChild(row);
      }

      addSplitRow('sa', 'Thanh trên:', 'Top bar:', pair.a[1], ka, function (v) { ka = v; });
      addSplitRow('sb', 'Thanh dưới:', 'Bottom:', pair.b[1], kb, function (v) { kb = v; });

      var pickRow = document.createElement('div');
      pickRow.setAttribute('style', 'display:flex;flex-wrap:wrap;gap:8px;');
      var bPickA = makeBtn('pick-top', 'Thanh trên lớn hơn', 'Top is larger', cmpPick === 'top', false);
      var bPickB = makeBtn('pick-bot', 'Thanh dưới lớn hơn', 'Bottom is larger', cmpPick === 'bot', false);
      var bCheck = makeBtn('cmp-check', 'Kiểm tra', 'Check', true, false);

      bPickA.addEventListener('click', function () { cmpPick = 'top'; cmpMsgHtml = ''; renderCompareTab(); });
      bPickB.addEventListener('click', function () { cmpPick = 'bot'; cmpMsgHtml = ''; renderCompareTab(); });

      bCheck.addEventListener('click', function () {
        var sa = split(pair.a, ka);
        var sb = split(pair.b, kb);
        if (!cmpPick) {
          cmpMsgStyle = MSG_BAD;
          cmpMsgHtml = biHtml('Con chọn thanh lớn hơn trước rồi bấm Kiểm tra.', 'Pick the larger bar first, then tap Check.', false);
          renderCompareTab();
          return;
        }
        if (sa[1] !== sb[1]) {
          cmpMsgStyle = 'padding:10px 12px;border-radius:10px;background:#fef2f2;color:#991b1b;border:1px solid #fca5a5;font-size:15px;';
          cmpMsgHtml = biHtml(
            'Hai thanh chưa có cùng cỡ phần. Con chia nhỏ lại để hai thanh có cùng mẫu số trước nhé.',
            'The two bars do not have the same part size yet. Split them to match denominators first.',
            false
          );
          renderCompareTab();
          return;
        }
        var cmp = compare(pair.a, pair.b);
        var rightPick = cmp > 0 ? 'top' : 'bot';
        if (cmpPick === rightPick) {
          solvedPairs[pairIdx] = true;
          var doneCount = Object.keys(solvedPairs).length;
          cmpMsgStyle = 'padding:10px 12px;border-radius:10px;background:#dcfce7;color:#14532d;border:1px solid #86efac;font-size:15px;';
          if (doneCount >= COMPARE_PAIRS.length) {
            cmpMsgHtml = biHtml(
              'Đúng cả hai cặp! Khi cùng cỡ phần, chỉ cần so số phần đã tô.',
              'Both pairs right! With matching part sizes, just compare the coloured parts.',
              false
            );
            if (ctx && typeof ctx.done === 'function') ctx.done('t-compare');
          } else {
            cmpMsgHtml = biHtml(
              'Đúng rồi. ' + sa.join('/') + ' và ' + sb.join('/') + ' cùng cỡ phần nên so được. Con làm tiếp cặp kia.',
              'Right. ' + sa.join('/') + ' and ' + sb.join('/') + ' have equal-sized parts, so you can compare them. Now try the other pair.',
              false
            );
          }
        } else {
          cmpMsgStyle = 'padding:10px 12px;border-radius:10px;background:#fef2f2;color:#991b1b;border:1px solid #fca5a5;font-size:15px;';
          cmpMsgHtml = biHtml(
            'Chưa đúng. Hai thanh đã cùng cỡ phần, con đếm lại số phần tô của từng thanh.',
            'Not quite. Both bars now have equal-sized parts; recount the coloured parts on each.',
            false
          );
        }
        renderCompareTab();
      });

      pickRow.appendChild(bPickA);
      pickRow.appendChild(bPickB);
      pickRow.appendChild(bCheck);
      body.appendChild(pickRow);

      var msg = document.createElement('div');
      msg.setAttribute('data-role', 'cmp-msg');
      msg.setAttribute('style', cmpMsgHtml ? cmpMsgStyle : 'display:none;');
      msg.innerHTML = cmpMsgHtml;
      body.appendChild(msg);
    }

    function renderPredictTab() {
      body.innerHTML = '';
      var svgHost = document.createElement('div');
      body.appendChild(svgHost);
      renderPredictSvg(svgHost, predRevealed);

      var r1 = document.createElement('div');
      r1.setAttribute('style', 'display:flex;flex-wrap:wrap;gap:8px;');
      var bA = makeBtn('pred-a', '3/4 nhiều hơn', '3/4 is more', predChoice === 'a', predRevealed);
      var bB = makeBtn('pred-b', '5/6 nhiều hơn', '5/6 is more', predChoice === 'b', predRevealed);
      var bEq = makeBtn('pred-eq', 'Bằng nhau', 'Equal', predChoice === 'eq', predRevealed);
      var bRev = makeBtn('pred-reveal', 'Xem hình', 'See bars', true, predRevealed);

      bA.addEventListener('click', function () { if (!predRevealed) { predChoice = 'a'; predMsgHtml = ''; renderPredictTab(); } });
      bB.addEventListener('click', function () { if (!predRevealed) { predChoice = 'b'; predMsgHtml = ''; renderPredictTab(); } });
      bEq.addEventListener('click', function () { if (!predRevealed) { predChoice = 'eq'; predMsgHtml = ''; renderPredictTab(); } });
      bRev.addEventListener('click', function () {
        if (!predChoice) {
          predMsgStyle = 'padding:10px 12px;border-radius:10px;background:#fef2f2;color:#991b1b;border:1px solid #fca5a5;font-size:15px;';
          predMsgHtml = biHtml('Con chọn một dự đoán trước khi xem hình.', 'Choose a prediction before viewing the bars.', false);
          renderPredictTab();
          return;
        }
        predRevealed = true;
        predMsgStyle = 'padding:10px 12px;border-radius:10px;background:#dcfce7;color:#14532d;border:1px solid #86efac;font-size:15px;';
        predMsgHtml = biHtml(
          (predChoice === 'b' ? 'Con đoán đúng. ' : 'Con nhìn hai thanh nhé. ') + 'Phần thiếu 1/6 nhỏ hơn phần thiếu 1/4, nên 5/6 = 10/12 > 9/12 = 3/4.',
          (predChoice === 'b' ? 'Your guess is right. ' : 'Look at the two bars. ') + 'The missing 1/6 is smaller than 1/4, so 5/6 = 10/12 > 9/12 = 3/4.',
          false
        );
        if (ctx && typeof ctx.done === 'function') ctx.done('t-predict');
        renderPredictTab();
      });

      r1.appendChild(bA); r1.appendChild(bB); r1.appendChild(bEq); r1.appendChild(bRev);
      body.appendChild(r1);

      var msg = document.createElement('div');
      msg.setAttribute('data-role', 'pred-msg');
      msg.setAttribute('style', predMsgHtml ? predMsgStyle : 'display:none;');
      msg.innerHTML = predMsgHtml;
      body.appendChild(msg);
    }

    function renderAll() {
      renderTabs();
      if (currentTab === 'equiv') renderEquivTab();
      else if (currentTab === 'compare') renderCompareTab();
      else renderPredictTab();
    }

    renderAll();
  }

  barsWidget.model = model;
  KL.registerWidget('m4-compare-fractions/bars', barsWidget);
})(typeof window !== 'undefined' ? window : globalThis);
