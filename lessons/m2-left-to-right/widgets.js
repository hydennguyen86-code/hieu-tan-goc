/* [Gemini] m2-left-to-right widgets · Tính có hai dấu cộng, trừ: từ trái sang phải (Toán lớp 2).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * Pure model: KL.widgets['m2-left-to-right/bus'].model
 * Toàn bộ mã, mô hình và hình vẽ SVG tự viết mới 100%.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function applyOp(x, op, y) {
    return op === '+' ? x + y : x - y;
  }

  var TRIPS = [
    {
      id: 0, a: 16, op1: '+', b: 5, op2: '-', c: 4,
      vi: 'Chuyến 1', en: 'Trip 1',
      exprs: ['16 + 5 − 4', '16 − 5 + 4', '16 + 5 + 4'],
      ansChoices: [17, 21, 15]
    },
    {
      id: 1, a: 24, op1: '-', b: 9, op2: '+', c: 6,
      vi: 'Chuyến 2', en: 'Trip 2',
      exprs: ['24 + 9 − 6', '24 − 9 + 6', '24 − 9 − 6'],
      ansChoices: [9, 15, 21]
    },
    {
      id: 2, a: 32, op1: '-', b: 9, op2: '-', c: 7,
      vi: 'Chuyến 3', en: 'Trip 3',
      exprs: ['32 − 9 + 7', '32 + 9 − 7', '32 − 9 − 7'],
      ansChoices: [16, 23, 30]
    },
    {
      id: 3, a: 18, op1: '+', b: 7, op2: '+', c: 4,
      vi: 'Chuyến 4', en: 'Trip 4',
      exprs: ['18 + 7 + 4', '18 + 7 − 4', '18 − 7 + 4'],
      ansChoices: [25, 29, 21]
    }
  ];

  var model = {
    W: 400,
    H: 224,
    TRIPS: TRIPS,
    PREDICT: { a: 20, op1: '-', b: 8, op2: '+', c: 5 },
    /** Compute left-to-right: returns { mid, end } */
    run: function (a, op1, b, op2, c) {
      var mid = applyOp(a, op1, b);
      var end = applyOp(mid, op2, c);
      return { mid: mid, end: end };
    },
    /** Valid Grade 2 expression: 3 integers in 0..100, + or -, mid and end in 0..100 */
    valid: function (a, op1, b, op2, c) {
      if (!Number.isInteger(a) || !Number.isInteger(b) || !Number.isInteger(c)) return false;
      if (a < 0 || a > 100 || b < 0 || b > 100 || c < 0 || c > 100) return false;
      if ((op1 !== '+' && op1 !== '-') || (op2 !== '+' && op2 !== '-')) return false;
      var r = model.run(a, op1, b, op2, c);
      return r.mid >= 0 && r.mid <= 100 && r.end >= 0 && r.end <= 100;
    },
    exprStr: function (a, op1, b, op2, c) {
      return a + ' ' + (op1 === '-' ? '−' : '+') + ' ' + b + ' ' + (op2 === '-' ? '−' : '+') + ' ' + c;
    }
  };

  function drawBusIcon(x, y, countLabel, color) {
    var col = color || '#f59e0b';
    return '<g class="bus-icon">' +
      '<rect x="' + (x - 42) + '" y="' + (y - 34) + '" width="84" height="44" rx="10" fill="' + col + '" stroke="#92400e" stroke-width="2.5"/>' +
      '<rect x="' + (x - 32) + '" y="' + (y - 26) + '" width="24" height="16" rx="3" fill="#e0f2fe" stroke="#92400e" stroke-width="1.5"/>' +
      '<rect x="' + (x + 2) + '" y="' + (y - 26) + '" width="28" height="16" rx="3" fill="#e0f2fe" stroke="#92400e" stroke-width="1.5"/>' +
      '<circle cx="' + (x - 22) + '" cy="' + (y + 12) + '" r="8" fill="#334155"/><circle cx="' + (x - 22) + '" cy="' + (y + 12) + '" r="3" fill="#cbd5e1"/>' +
      '<circle cx="' + (x + 22) + '" cy="' + (y + 12) + '" r="8" fill="#334155"/><circle cx="' + (x + 22) + '" cy="' + (y + 12) + '" r="3" fill="#cbd5e1"/>' +
      '<text x="' + x + '" y="' + (y - 44) + '" text-anchor="middle" font-size="28" font-weight="800" fill="#1e293b">' + countLabel + '</text>' +
      '</g>';
  }

  function bus(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m2-left-to-right',
      '.lr{display:flex;flex-direction:column;gap:.65rem}' +
      '.lr svg{width:100%;height:auto;display:block;background:#f8fafc;border-radius:14px;border:2px solid #cbd5e1}' +
      '.lr-row{display:flex;flex-wrap:wrap;gap:.45rem;justify-content:center;align-items:center}' +
      '.lr .wk-btn{min-height:56px;font-size:1rem;font-weight:800;min-width:4.4rem;padding:.4rem .8rem}' +
      '.lr .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}'
    );

    var st = {
      view: 'trip',
      tripId: 0,
      pickedExpr: null,
      exprCorrect: false,
      stage: 0, // 0=start, 1=after stop 1, 2=after stop 2
      pickedAns: null,
      predGuess: null,
      predRevealed: false
    };

    var wrap = h('div', { 'class': 'lr' });
    var msg = h('div', { 'class': 'wk-msg', 'aria-live': 'polite', 'data-role': 'lr-msg' });
    var svg = S.create(model.W, model.H, { alt: { vi: 'Xe buýt đi qua hai bến có khách lên và xuống', en: 'A bus going through two stops with riders getting on and off' } });
    svg.setAttribute('data-role', 'bus-board');

    function showMsg(x, speakNow) {
      KL.ui.clear(msg).appendChild(bi(x));
      if (speakNow && KL.speak) KL.speak.say(x);
    }

    function mkBtn(label, role, fn, extra) {
      var attrs = Object.assign({ type: 'button', 'class': 'wk-btn', 'data-role': role, onclick: fn }, extra || {});
      return h('button', attrs, [typeof label === 'string' ? h('span', { text: label }) : bi(label)]);
    }

    var tabTrip = mkBtn({ vi: 'Chuyến xe buýt', en: 'Bus trip' }, 'tab-trip', function () {
      st.view = 'trip';
      showMsg({ vi: 'Con chọn phép tính khớp chuyến xe, rồi bấm Qua bến 1 và Qua bến 2 nhé.', en: 'Pick the matching calculation, then tap Stop 1 and Stop 2.' }, true);
      draw();
    });
    var tabPredict = mkBtn({ vi: 'Đoán trước', en: 'Predict' }, 'tab-predict', function () {
      st.view = 'predict';
      showMsg({ vi: 'Với 20 − 8 + 5: Minh ra 17, Lan ra 7. Con đoán ai đúng rồi bấm Cho xe chạy.', en: 'For 20 − 8 + 5: Minh gets 17, Lan gets 7. Guess who is right, then tap Run the bus.' }, true);
      draw();
    });

    var tripBtns = model.TRIPS.map(function (tr) {
      return mkBtn({ vi: tr.vi, en: tr.en }, 'trip-' + tr.id, function () {
        st.tripId = tr.id;
        st.pickedExpr = null;
        st.exprCorrect = false;
        st.stage = 0;
        st.pickedAns = null;
        showMsg({ vi: 'Đã đổi sang ' + tr.vi.toLowerCase() + '. Con chọn phép tính khớp hai bến trước nhé.', en: 'Switched to ' + tr.en.toLowerCase() + '. Pick the calculation matching both stops first.' }, true);
        draw();
      }, { 'data-trip': String(tr.id) });
    });

    var exprRow = h('div', { 'class': 'lr-row', 'data-role': 'expr-row' });
    var ansRow = h('div', { 'class': 'lr-row', 'data-role': 'ans-row' });

    var stop1Btn = mkBtn({ vi: 'Qua bến 1', en: 'Stop 1' }, 'btn-stop1', function () {
      var tr = model.TRIPS[st.tripId];
      var r = model.run(tr.a, tr.op1, tr.b, tr.op2, tr.c);
      st.stage = Math.max(st.stage, 1);
      var actVi = tr.op1 === '+' ? 'lên thêm ' + tr.b : 'xuống ' + tr.b;
      var actEn = tr.op1 === '+' ? tr.b + ' get on' : tr.b + ' get off';
      showMsg({
        vi: 'Qua bến 1 (' + actVi + '): trên xe có ' + r.mid + ' khách. Con bấm Qua bến 2 nhé.',
        en: 'At Stop 1 (' + actEn + '): ' + r.mid + ' riders on the bus. Now tap Stop 2.'
      }, true);
      draw();
    });

    var stop2Btn = mkBtn({ vi: 'Qua bến 2', en: 'Stop 2' }, 'btn-stop2', function () {
      if (st.stage < 1) {
        showMsg({ vi: 'Xe cần đi qua bến 1 trước khi tới bến 2 con nhé.', en: 'The bus needs to pass Stop 1 before Stop 2.' }, true);
        return;
      }
      var tr = model.TRIPS[st.tripId];
      st.stage = 2;
      var actVi = tr.op2 === '+' ? 'lên thêm ' + tr.c : 'xuống ' + tr.c;
      var actEn = tr.op2 === '+' ? tr.c + ' get on' : tr.c + ' get off';
      showMsg({
        vi: 'Qua bến 2 (' + actVi + '). Giờ trên xe có bao nhiêu khách? Con chọn số ở dưới nhé.',
        en: 'At Stop 2 (' + actEn + '). How many riders now? Pick the final number below.'
      }, true);
      draw();
    });

    var predMinh = mkBtn({ vi: 'Minh đúng (17)', en: 'Minh is right (17)' }, 'pred-minh', function () {
      st.predGuess = 'minh';
      st.predRevealed = false;
      showMsg({ vi: 'Con đoán Minh đúng. Giờ bấm Cho xe chạy để kiểm tra từng bến nhé.', en: 'You picked Minh. Now tap Run the bus to check each stop.' }, true);
      draw();
    }, { 'data-pred': 'minh' });

    var predLan = mkBtn({ vi: 'Lan đúng (7)', en: 'Lan is right (7)' }, 'pred-lan', function () {
      st.predGuess = 'lan';
      st.predRevealed = false;
      showMsg({ vi: 'Con đoán Lan đúng. Giờ bấm Cho xe chạy để kiểm tra từng bến nhé.', en: 'You picked Lan. Now tap Run the bus to check each stop.' }, true);
      draw();
    }, { 'data-pred': 'lan' });

    var predRunBtn = mkBtn({ vi: 'Cho xe chạy', en: 'Run the bus' }, 'pred-run', function () {
      if (!st.predGuess) {
        showMsg({ vi: 'Con đoán xem Minh hay Lan đúng trước khi cho xe chạy nhé.', en: 'Guess whether Minh or Lan is right before running the bus.' }, true);
        return;
      }
      st.predRevealed = true;
      ctx.done('predict');
      showMsg({
        vi: 'Xe có 20 khách, bến 1 xuống 8 còn 12 khách, bến 2 lên 5 thành 17 khách. Minh tính từ trái sang phải nên đúng.',
        en: 'The bus starts with 20, 8 get off leaving 12, then 5 get on making 17. Minh worked left to right and got it right.'
      }, true);
      draw();
    });

    var tripPanel = h('div', { 'class': 'lr' }, [
      h('div', { 'class': 'lr-row' }, tripBtns),
      exprRow,
      h('div', { 'class': 'lr-row' }, [stop1Btn, stop2Btn]),
      ansRow
    ]);

    var predictPanel = h('div', { 'class': 'lr' }, [
      h('div', { 'class': 'lr-row' }, [predMinh, predLan]),
      h('div', { 'class': 'lr-row' }, [predRunBtn])
    ]);

    function rebuildDynamicRows() {
      var tr = model.TRIPS[st.tripId];
      var correctExpr = model.exprStr(tr.a, tr.op1, tr.b, tr.op2, tr.c);
      var r = model.run(tr.a, tr.op1, tr.b, tr.op2, tr.c);

      KL.ui.clear(exprRow);
      tr.exprs.forEach(function (ex, idx) {
        var b = mkBtn(ex, 'expr-' + idx, function () {
          st.pickedExpr = ex;
          if (ex === correctExpr) {
            st.exprCorrect = true;
            ctx.done('expr');
            showMsg({ vi: 'Đúng phép tính rồi. Con bấm Qua bến 1 để xem số khách nhé.', en: 'Right calculation. Now tap Stop 1 to see the riders.' }, true);
          } else {
            st.exprCorrect = false;
            showMsg({ vi: 'Con nhìn lại từng bến: lên xe là cộng, xuống xe là trừ theo đúng thứ tự nhé.', en: 'Check each stop again: getting on is plus, getting off is minus, in order.' }, true);
          }
          draw();
        }, { 'data-expr': ex, 'aria-pressed': st.pickedExpr === ex ? 'true' : 'false' });
        exprRow.appendChild(b);
      });

      KL.ui.clear(ansRow);
      tr.ansChoices.forEach(function (val, idx) {
        var b = mkBtn(String(val), 'ans-' + idx, function () {
          if (st.stage < 2) {
            showMsg({ vi: 'Con bấm cho xe qua đủ bến 1 và bến 2 trước khi chọn số khách cuối nhé.', en: 'Move the bus through Stop 1 and Stop 2 before picking the final count.' }, true);
            return;
          }
          st.pickedAns = val;
          if (val === r.end) {
            ctx.done('stops');
            showMsg({ vi: 'Chính xác. Từ trái sang phải ra ' + r.mid + ' rồi ra ' + r.end + ' khách.', en: 'Correct. Left to right gives ' + r.mid + ', then ' + r.end + ' riders.' }, true);
          } else {
            showMsg({ vi: 'Chưa khớp. Sau bến 1 còn ' + r.mid + ' khách, con tính tiếp ở bến 2 nhé.', en: 'Not quite. After Stop 1 there are ' + r.mid + ' riders; work out Stop 2.' }, true);
          }
          draw();
        }, { 'data-ans': String(val), 'aria-pressed': st.pickedAns === val ? 'true' : 'false' });
        ansRow.appendChild(b);
      });
    }

    function drawTrip() {
      var tr = model.TRIPS[st.tripId];
      var r = model.run(tr.a, tr.op1, tr.b, tr.op2, tr.c);
      // words first; the signs appear only once the right calculation is picked
      var sign = function (cx, op, k, box, edge, ink) {
        var out = '<rect x="' + (cx - 50) + '" y="12" width="100" height="58" rx="10" fill="' + box + '" stroke="' + edge + '" stroke-width="2.2"/>';
        if (st.exprCorrect) return out + '<text x="' + cx + '" y="51" text-anchor="middle" font-size="30" font-weight="800" fill="' + ink + '">' + (op === '+' ? '+ ' : '− ') + k + '</text>';
        return out + KL.svg.t(cx, 38, (op === '+' ? 'lên ' : 'xuống ') + k, k + (op === '+' ? ' on' : ' off'), { size: 24, weight: 800, fill: ink });
      };
      var busX = st.stage === 0 ? 74 : st.stage === 1 ? 200 : 326;
      var busLabel = st.stage === 0 ? String(tr.a) : st.stage === 1 ? String(r.mid) : (st.pickedAns === r.end ? String(r.end) : '?');

      var out = '<line x1="20" y1="184" x2="380" y2="184" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>';
      // Stop 1 and Stop 2 signposts
      out += sign(137, tr.op1, tr.b, '#eff6ff', '#2563eb', '#1d4ed8') + sign(263, tr.op2, tr.c, '#f0fdf4', '#16a34a', '#15803d');
      // Start badge
      out += '<text x="74" y="212" text-anchor="middle" font-size="22" font-weight="800" fill="#475569">' + tr.a + '</text>';
      out += '<text x="200" y="212" text-anchor="middle" font-size="22" font-weight="800" fill="#475569">' + (st.stage >= 1 ? r.mid : '?') + '</text>';
      out += '<text x="326" y="212" text-anchor="middle" font-size="22" font-weight="800" fill="#475569">' + (st.stage >= 2 && st.pickedAns === r.end ? r.end : '?') + '</text>';
      out += drawBusIcon(busX, 168, busLabel, '#f59e0b');

      svg.innerHTML = out;
      svg.setAttribute('data-view', 'trip');
      svg.setAttribute('data-trip', String(tr.id));
      svg.setAttribute('data-stage', String(st.stage));
      svg.setAttribute('data-expr-ok', st.exprCorrect ? '1' : '0');
      svg.setAttribute('data-ans', st.pickedAns != null ? String(st.pickedAns) : '');
    }

    function drawPredict() {
      var p = model.PREDICT;
      var r = model.run(p.a, p.op1, p.b, p.op2, p.c);
      var out = '<text x="200" y="40" text-anchor="middle" font-size="34" font-weight="800" fill="#1e293b">20 − 8 + 5 = ?</text>';
      out += '<line x1="20" y1="184" x2="380" y2="184" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>';
      if (st.predRevealed) {
        out += '<rect x="106" y="60" width="74" height="40" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>' +
          '<text x="143" y="88" text-anchor="middle" font-size="24" font-weight="800" fill="#1d4ed8">− 8</text>';
        out += '<rect x="232" y="60" width="74" height="40" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="2.2"/>' +
          '<text x="269" y="88" text-anchor="middle" font-size="24" font-weight="800" fill="#15803d">+ 5</text>';
        out += '<text x="74" y="212" text-anchor="middle" font-size="24" font-weight="800" fill="#1e293b">20</text>';
        out += '<text x="200" y="212" text-anchor="middle" font-size="24" font-weight="800" fill="#2563eb">' + r.mid + '</text>';
        out += '<text x="326" y="212" text-anchor="middle" font-size="24" font-weight="800" fill="#15803d">' + r.end + '</text>';
        out += drawBusIcon(326, 168, String(r.end), '#22c55e');
      } else {
        out += '<rect x="24" y="66" width="166" height="90" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2.2"/>' +
          '<text x="107" y="104" text-anchor="middle" font-size="24" font-weight="800" fill="#1e293b">Minh</text>' +
          '<text x="107" y="142" text-anchor="middle" font-size="32" font-weight="800" fill="#1e293b">17</text>';
        out += '<rect x="210" y="66" width="166" height="90" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2.2"/>' +
          '<text x="293" y="104" text-anchor="middle" font-size="24" font-weight="800" fill="#1e293b">Lan</text>' +
          '<text x="293" y="142" text-anchor="middle" font-size="32" font-weight="800" fill="#1e293b">7</text>';
      }
      svg.innerHTML = out;
      svg.setAttribute('data-view', 'predict');
      svg.setAttribute('data-pred-guess', st.predGuess || '');
      svg.setAttribute('data-pred-revealed', st.predRevealed ? '1' : '0');
    }

    function draw() {
      rebuildDynamicRows();
      if (st.view === 'trip') drawTrip(); else drawPredict();
      tabTrip.setAttribute('aria-pressed', st.view === 'trip' ? 'true' : 'false');
      tabPredict.setAttribute('aria-pressed', st.view === 'predict' ? 'true' : 'false');
      tripPanel.hidden = st.view !== 'trip';
      predictPanel.hidden = st.view !== 'predict';
      tripBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-trip') === String(st.tripId) ? 'true' : 'false'); });
      predMinh.setAttribute('aria-pressed', st.predGuess === 'minh' ? 'true' : 'false');
      predLan.setAttribute('aria-pressed', st.predGuess === 'lan' ? 'true' : 'false');
    }

    wrap.appendChild(h('div', { 'class': 'lr-row' }, [tabTrip, tabPredict]));
    wrap.appendChild(svg);
    wrap.appendChild(tripPanel);
    wrap.appendChild(predictPanel);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    showMsg({ vi: 'Con chọn phép tính khớp chuyến xe buýt rồi bấm Qua bến 1, Qua bến 2 nhé.', en: 'Pick the calculation matching the bus trip, then tap Stop 1 and Stop 2.' }, false);
    draw();
    return { destroy: function () {} };
  }

  bus.model = model;
  KL.registerWidget('m2-left-to-right/bus', bus);
})(typeof window !== 'undefined' ? window : globalThis);
