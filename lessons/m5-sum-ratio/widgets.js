/* m5-sum-ratio/widgets.js — Interactive bar-model & seed-dealing widget for sum-and-ratio problems.
 * Pure model exported on fn.model; uses ctx.done('t-…'); all text bilingual via .bi / KL.svg.biText. */
(function (root) {
  'use strict';
  var KL = root.KL;

  function bi(vi, en) {
    return '<span class="bi"><span class="vi">' + vi + '</span><span class="en">' + en + '</span></span>';
  }

  function el(tag, attrs, children) {
    return KL.svg.el(tag, attrs || {}, children || []);
  }

  function gcd(a, b) {
    a = Math.abs(Math.floor(a));
    b = Math.abs(Math.floor(b));
    while (b) { var t = a % b; a = b; b = t; }
    return a || 1;
  }

  var model = {
    solve: function (sum, a, b) {
      var S = Number(sum), A = Number(a), B = Number(b);
      if (!Number.isInteger(S) || !Number.isInteger(A) || !Number.isInteger(B)) return null;
      if (S <= 0 || A <= 0 || B <= 0) return null;
      var totalParts = A + B;
      if (S % totalParts !== 0) return null;
      var unit = S / totalParts;
      return { totalParts: totalParts, unit: unit, first: unit * A, second: unit * B };
    },
    simplify: function (x, y) {
      var X = Number(x), Y = Number(y);
      if (!Number.isInteger(X) || !Number.isInteger(Y) || X <= 0 || Y <= 0) return null;
      var g = gcd(X, Y);
      return { a: X / g, b: Y / g };
    },
    check: function (x, y, sum, a, b) {
      var X = Number(x), Y = Number(y), S = Number(sum), A = Number(a), B = Number(b);
      if (!Number.isInteger(X) || !Number.isInteger(Y) || X <= 0 || Y <= 0) return false;
      if (!Number.isInteger(S) || !Number.isInteger(A) || !Number.isInteger(B) || A <= 0 || B <= 0) return false;
      return (X + Y === S) && (X * B === Y * A);
    }
  };

  function drawSeedsInSeg(svg, x, y, w, h, count, fill) {
    if (count <= 0) return;
    var cols = Math.min(4, Math.max(2, Math.ceil(Math.sqrt(count))));
    var rows = Math.ceil(count / cols);
    var r = Math.min(5, Math.floor(Math.min((w - 8) / (cols * 2.4), (h - 8) / (rows * 2.4))));
    r = Math.max(2.5, r);
    var dx = (w - 8) / cols;
    var dy = (h - 8) / rows;
    for (var i = 0; i < count; i++) {
      var c = i % cols;
      var row = Math.floor(i / cols);
      var cx = +(x + 4 + dx * (c + 0.5)).toFixed(1);
      var cy = +(y + 4 + dy * (row + 0.5)).toFixed(1);
      svg.appendChild(el('g', { 'class': 'obj-seed' }, [
        el('circle', { cx: cx, cy: cy, r: r, fill: fill, stroke: '#1e293b', 'stroke-width': 1 }, [])
      ]));
    }
  }

  function drawBarPanel(svg, partsA, partsB, rounds, totalSeeds) {
    svg.appendChild(el('rect', { width: 400, height: 244, rx: 14, fill: '#ffffff' }, []));
    var maxP = Math.max(partsA, partsB, 1);
    var segW = Math.min(58, Math.floor(276 / maxP));
    var x0 = 104;

    svg.appendChild(KL.svg.biText(52, 54, { vi: 'Luống A', en: 'Bed A' }, { size: 19, weight: 800, fill: '#15803d' }));
    for (var i = 0; i < partsA; i++) {
      var sx = x0 + i * segW;
      svg.appendChild(el('rect', { x: sx, y: 30, width: segW - 2, height: 48, rx: 6, fill: '#dcfce7', stroke: '#15803d', 'stroke-width': 2 }, []));
      drawSeedsInSeg(svg, sx, 30, segW - 2, 48, rounds, '#15803d');
    }

    svg.appendChild(KL.svg.biText(52, 124, { vi: 'Luống B', en: 'Bed B' }, { size: 19, weight: 800, fill: '#b45309' }));
    for (var j = 0; j < partsB; j++) {
      var bx = x0 + j * segW;
      svg.appendChild(el('rect', { x: bx, y: 100, width: segW - 2, height: 48, rx: 6, fill: '#fef3c7', stroke: '#b45309', 'stroke-width': 2 }, []));
      drawSeedsInSeg(svg, bx, 100, segW - 2, 48, rounds, '#b45309');
    }

    var dealt = (partsA + partsB) * rounds;
    var diff = totalSeeds - dealt;
    var statusObj;
    var col;
    if (diff > 0) {
      statusObj = { vi: 'Đã rải ' + dealt + ' hạt · Còn dư ' + diff + ' hạt', en: 'Dealt ' + dealt + ' · ' + diff + ' left over' };
      col = '#1d4ed8';
    } else if (diff === 0) {
      statusObj = { vi: 'Đã rải vừa đủ ' + totalSeeds + ' hạt!', en: 'Dealt all ' + totalSeeds + ' seeds!' };
      col = '#15803d';
    } else {
      statusObj = { vi: 'Đã rải ' + dealt + ' hạt · Thiếu ' + (-diff) + ' hạt', en: 'Dealt ' + dealt + ' · Short by ' + (-diff) };
      col = '#dc2626';
    }
    svg.appendChild(KL.svg.biText(200, 186, statusObj, { size: 19, weight: 800, fill: col }));
  }

  function barsWidget(container, ctx) {
    var state = {
      tab: 'ab',
      ab: { partsA: 1, partsB: 1, rounds: 0, valA: '', valB: '', msg: null },
      frac: { partsA: 1, partsB: 1, rounds: 0, valA: '', valB: '', msg: null },
      predChoice: null,
      predRevealed: false,
      predMsg: null
    };

    var rootEl = document.createElement('div');
    rootEl.className = 'm5sr-widget';
    rootEl.style.cssText = 'font-family:inherit;display:flex;flex-direction:column;gap:12px;';
    container.innerHTML = '';
    container.appendChild(rootEl);

    function btnStyle(active, bg) {
      var fill = active ? (bg || '#1d4ed8') : '#f1f5f9';
      var col = active ? '#ffffff' : '#1e293b';
      var bd = active ? (bg || '#1d4ed8') : '#cbd5e1';
      return 'min-height:44px;padding:8px 14px;border-radius:10px;border:2px solid ' + bd +
        ';background:' + fill + ';color:' + col + ';font-weight:700;cursor:pointer;font-size:15px;';
    }

    function applyWhiteText(btn, active) {
      if (!active) return;
      var spans = btn.querySelectorAll('.vi, .en');
      for (var i = 0; i < spans.length; i++) spans[i].style.color = '#ffffff';
    }

    function makeBtn(role, labelHtml, active, bg, onClick) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('data-role', role);
      b.style.cssText = btnStyle(active, bg);
      b.innerHTML = labelHtml;
      applyWhiteText(b, active);
      b.addEventListener('click', onClick);
      return b;
    }

    function render() {
      rootEl.innerHTML = '';

      var tabs = document.createElement('div');
      tabs.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;';
      tabs.appendChild(makeBtn('tab-ab', bi('1. Tỉ số 2 : 3', '1. Ratio 2 : 3'), state.tab === 'ab', '#1d4ed8', function () {
        state.tab = 'ab'; render();
      }));
      tabs.appendChild(makeBtn('tab-frac', bi('2. Bằng 1/3', '2. One third'), state.tab === 'frac', '#1d4ed8', function () {
        state.tab = 'frac'; render();
      }));
      tabs.appendChild(makeBtn('tab-pred', bi('3. Đoán tỉ số', '3. Predict ratio'), state.tab === 'pred', '#1d4ed8', function () {
        state.tab = 'pred'; render();
      }));
      rootEl.appendChild(tabs);

      if (state.tab === 'ab') {
        renderTask('ab', 35, 2, 3, 't-ratio-ab',
          bi('Chia tổng 35 hạt giống vào hai luống theo tỉ số 2 : 3.', 'Split 35 seeds into two beds in the ratio 2 : 3.'));
      } else if (state.tab === 'frac') {
        renderTask('frac', 24, 1, 3, 't-ratio-frac',
          bi('Chia tổng 24 hạt giống sao cho Luống A bằng 1/3 Luống B.', 'Split 24 seeds so Bed A is 1/3 of Bed B.'));
      } else {
        renderPredict();
      }
    }

    function renderTask(key, totalSeeds, ratioA, ratioB, taskId, titleHtml) {
      var st = state[key];
      var box = document.createElement('div');
      box.style.cssText = 'background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px;align-items:center;';

      var head = document.createElement('div');
      head.style.cssText = 'text-align:center;font-weight:800;color:#1e293b;font-size:16px;';
      head.innerHTML = titleHtml;
      box.appendChild(head);

      var svg = KL.svg.create(400, 244);
      drawBarPanel(svg, st.partsA, st.partsB, st.rounds, totalSeeds);
      box.appendChild(svg);

      var partRow = document.createElement('div');
      partRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;';
      partRow.appendChild(makeBtn(key + '-a-m1', bi('Luống A −1 phần', 'Bed A −1'), false, null, function () {
        st.partsA = Math.max(1, st.partsA - 1); st.msg = null; render();
      }));
      partRow.appendChild(makeBtn(key + '-a-p1', bi('Luống A +1 phần', 'Bed A +1'), false, null, function () {
        st.partsA = Math.min(7, st.partsA + 1); st.msg = null; render();
      }));
      partRow.appendChild(makeBtn(key + '-b-m1', bi('Luống B −1 phần', 'Bed B −1'), false, null, function () {
        st.partsB = Math.max(1, st.partsB - 1); st.msg = null; render();
      }));
      partRow.appendChild(makeBtn(key + '-b-p1', bi('Luống B +1 phần', 'Bed B +1'), false, null, function () {
        st.partsB = Math.min(7, st.partsB + 1); st.msg = null; render();
      }));
      box.appendChild(partRow);

      var dealRow = document.createElement('div');
      dealRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;justify-content:center;';
      dealRow.appendChild(makeBtn(key + '-deal', bi('Rải một lượt (+1 hạt/phần)', 'Deal 1 round (+1/part)'), true, '#0369a1', function () {
        st.rounds = Math.min(12, st.rounds + 1); st.msg = null; render();
      }));
      dealRow.appendChild(makeBtn(key + '-reset', bi('Thu hạt lại', 'Clear seeds'), false, null, function () {
        st.rounds = 0; st.msg = null; render();
      }));
      box.appendChild(dealRow);

      var ansRow = document.createElement('div');
      ansRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;';

      var lblA = document.createElement('label');
      lblA.style.cssText = 'display:flex;align-items:center;gap:6px;font-weight:700;color:#15803d;';
      lblA.innerHTML = bi('Luống A:', 'Bed A:');
      var inpA = document.createElement('input');
      inpA.type = 'number';
      inpA.setAttribute('data-role', key + '-ans-a');
      inpA.value = st.valA;
      inpA.style.cssText = 'width:76px;min-height:44px;padding:6px 8px;border:2px solid #cbd5e1;border-radius:8px;font-size:16px;font-weight:700;text-align:center;';
      inpA.addEventListener('input', function (e) { st.valA = e.target.value; st.msg = null; });
      lblA.appendChild(inpA);

      var lblB = document.createElement('label');
      lblB.style.cssText = 'display:flex;align-items:center;gap:6px;font-weight:700;color:#b45309;';
      lblB.innerHTML = bi('Luống B:', 'Bed B:');
      var inpB = document.createElement('input');
      inpB.type = 'number';
      inpB.setAttribute('data-role', key + '-ans-b');
      inpB.value = st.valB;
      inpB.style.cssText = 'width:76px;min-height:44px;padding:6px 8px;border:2px solid #cbd5e1;border-radius:8px;font-size:16px;font-weight:700;text-align:center;';
      inpB.addEventListener('input', function (e) { st.valB = e.target.value; st.msg = null; });
      lblB.appendChild(inpB);

      ansRow.appendChild(lblA);
      ansRow.appendChild(lblB);
      ansRow.appendChild(makeBtn(key + '-check', bi('Kiểm tra', 'Check'), true, '#15803d', function () {
        if (String(st.valA).trim() === '' || String(st.valB).trim() === '') {
          st.msg = bi('Con nhập số hạt của cả hai luống trước khi kiểm tra nhé.', 'Enter seeds for both beds before checking.');
          render();
          return;
        }
        var aNum = Number(st.valA), bNum = Number(st.valB);
        if (model.check(aNum, bNum, totalSeeds, ratioA, ratioB)) {
          st.msg = bi('Đúng rồi. Cộng lại vừa đủ tổng và đúng tỉ số đề bài.', 'Right. Both the total and the ratio match.');
          if (ctx && ctx.done) ctx.done(taskId);
        } else {
          st.msg = bi('Chưa khớp. Con xem lại số phần của từng luống và đếm lại hạt đã rải nhé.', 'Not a match yet. Check each bed’s parts and recount the seeds.');
        }
        render();
      }));
      box.appendChild(ansRow);

      if (st.msg) {
        var msg = document.createElement('div');
        msg.setAttribute('data-role', key + '-status');
        msg.style.cssText = 'font-weight:700;color:#1e293b;text-align:center;';
        msg.innerHTML = st.msg;
        box.appendChild(msg);
      }
      rootEl.appendChild(box);
    }

    function renderPredict() {
      var box = document.createElement('div');
      box.style.cssText = 'background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px;align-items:center;';

      var head = document.createElement('div');
      head.style.cssText = 'text-align:center;font-weight:700;color:#1e293b;';
      head.innerHTML = bi(
        'Luống A có 2 hạt, Luống B có 4 hạt (tỉ số 1 : 2). Thêm vào mỗi luống cùng 2 hạt thì tỉ số thế nào?',
        'Bed A has 2 seeds, Bed B has 4 seeds (ratio 1 : 2). Add 2 seeds to each bed: what happens to the ratio?'
      );
      box.appendChild(head);

      var svg = KL.svg.create(400, 210);
      svg.appendChild(el('rect', { width: 400, height: 210, rx: 14, fill: '#ffffff' }, []));
      var countA = state.predRevealed ? 4 : 2;
      var countB = state.predRevealed ? 6 : 4;

      svg.appendChild(KL.svg.biText(56, 56, { vi: 'Luống A', en: 'Bed A' }, { size: 19, weight: 800, fill: '#15803d' }));
      svg.appendChild(el('rect', { x: 112, y: 34, width: countA * 38, height: 42, rx: 8, fill: '#dcfce7', stroke: '#15803d', 'stroke-width': 2.5 }, []));
      for (var i = 0; i < countA; i++) {
        svg.appendChild(el('g', { 'class': 'obj-seed' }, [
          el('circle', { cx: 131 + i * 38, cy: 55, r: 9, fill: i >= 2 ? '#0ea5e9' : '#15803d' }, [])
        ]));
      }

      svg.appendChild(KL.svg.biText(56, 120, { vi: 'Luống B', en: 'Bed B' }, { size: 19, weight: 800, fill: '#b45309' }));
      svg.appendChild(el('rect', { x: 112, y: 98, width: countB * 38, height: 42, rx: 8, fill: '#fef3c7', stroke: '#b45309', 'stroke-width': 2.5 }, []));
      for (var j = 0; j < countB; j++) {
        svg.appendChild(el('g', { 'class': 'obj-seed' }, [
          el('circle', { cx: 131 + j * 38, cy: 119, r: 9, fill: j >= 4 ? '#0ea5e9' : '#b45309' }, [])
        ]));
      }

      if (state.predRevealed) {
        var simp = model.simplify(countA, countB);
        svg.appendChild(KL.svg.biText(200, 174, {
          vi: '4 : 6 rút gọn thành ' + simp.a + ' : ' + simp.b + '',
          en: '4 : 6 simplifies to ' + simp.a + ' : ' + simp.b + ''
        }, { size: 19, weight: 800, fill: '#1d4ed8' }));
      } else {
        svg.appendChild(KL.svg.biText(200, 174, { vi: 'Mỗi luống thêm 2 hạt thì sao?', en: 'What if each bed gets 2 more?' }, { size: 19, weight: 800, fill: '#64748b' }));
      }
      box.appendChild(svg);

      var choices = document.createElement('div');
      choices.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;justify-content:center;';
      var opts = [
        { id: 'same', role: 'pred-same', vi: 'Giữ nguyên 1 : 2', en: 'Stays 1 : 2' },
        { id: 'diff', role: 'pred-diff', vi: 'Đổi sang tỉ số khác', en: 'Changes ratio' },
        { id: 'eq', role: 'pred-eq', vi: 'Hai luống bằng nhau', en: 'Both become equal' }
      ];
      for (var k = 0; k < opts.length; k++) {
        (function (o) {
          var b = makeBtn(o.role, bi(o.vi, o.en), state.predChoice === o.id, '#1d4ed8', function () {
            if (state.predRevealed) return;
            state.predChoice = o.id;
            state.predMsg = null;
            render();
          });
          if (state.predRevealed) b.disabled = true;
          choices.appendChild(b);
        })(opts[k]);
      }
      box.appendChild(choices);

      var runBtn = makeBtn('run-pred', bi('Xem kết quả', 'Show result'), true, '#15803d', function () {
        if (!state.predChoice) {
          state.predMsg = bi('Con chọn một dự đoán trước khi xem kết quả nhé.', 'Pick a prediction before showing the result.');
          render();
          return;
        }
        state.predRevealed = true;
        state.predMsg = state.predChoice === 'diff'
          ? bi('Đúng rồi. Bây giờ có 4 và 6 hạt. 4 : 6 = 2 : 3, khác 1 : 2.', 'Right. Now there are 4 and 6 seeds. 4 : 6 = 2 : 3, not 1 : 2.')
          : bi('Bây giờ có 4 và 6 hạt, tỉ số là 2 : 3. Hai luống thêm cùng số hạt, nhưng tỉ số đã khác.', 'Now there are 4 and 6 seeds, so the ratio is 2 : 3. Both beds got the same number, but the ratio is different.');
        if (ctx && ctx.done) ctx.done('t-predict');
        render();
      });
      if (state.predRevealed) runBtn.disabled = true;
      box.appendChild(runBtn);

      if (state.predMsg) {
        var msg = document.createElement('div');
        msg.setAttribute('data-role', 'pred-status');
        msg.style.cssText = 'font-weight:700;color:#1e293b;text-align:center;';
        msg.innerHTML = state.predMsg;
        box.appendChild(msg);
      }
      rootEl.appendChild(box);
    }

    render();
  }

  barsWidget.model = model;
  KL.registerWidget('m5-sum-ratio/bars', barsWidget);
})(typeof window !== 'undefined' ? window : globalThis);
