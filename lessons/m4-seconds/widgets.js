/* m4-seconds/widgets.js — Interactive second-hand clock, 10s mental estimator, and candle race.
 * Pure model exported on fn.model; uses ctx.done('t-…'); all text bilingual via .bi / KL.svg.biText. */
(function (root) {
  'use strict';
  var KL = root.KL;
  var NS = 'http://www.w3.org/2000/svg';

  function bi(vi, en) {
    return '<span class="bi"><span class="vi">' + vi + '</span><span class="en">' + en + '</span></span>';
  }

  function el(tag, attrs, children) {
    return KL.svg.el(tag, attrs || {}, children || []);
  }

  var model = {
    toSeconds: function (m, s) {
      return Math.max(0, Math.floor(Number(m) || 0)) * 60 + Math.max(0, Math.floor(Number(s) || 0));
    },
    toMinSec: function (total) {
      var t = Math.max(0, Math.floor(Number(total) || 0));
      return { m: Math.floor(t / 60), s: t % 60 };
    },
    handAngle: function (sec) {
      var s = ((Math.floor(Number(sec) || 0) % 60) + 60) % 60;
      return s * 6;
    },
    compare: function (a, b) {
      var x = Number(a) || 0, y = Number(b) || 0;
      if (x < y) return -1;
      if (x > y) return 1;
      return 0;
    }
  };

  function drawClockFace(svg, sec, opts) {
    opts = opts || {};
    var cx = opts.cx || 200, cy = opts.cy || 128, r = opts.r || 96;
    svg.appendChild(el('circle', { cx: cx, cy: cy, r: r, fill: '#ffffff', stroke: '#1e293b', 'stroke-width': 4 }, []));
    for (var i = 0; i < 60; i++) {
      var ang = (i * 6 - 90) * Math.PI / 180;
      var major = i % 5 === 0;
      var r1 = major ? r - 14 : r - 7;
      var r2 = r - 3;
      svg.appendChild(el('line', {
        x1: +(cx + r1 * Math.cos(ang)).toFixed(1),
        y1: +(cy + r1 * Math.sin(ang)).toFixed(1),
        x2: +(cx + r2 * Math.cos(ang)).toFixed(1),
        y2: +(cy + r2 * Math.sin(ang)).toFixed(1),
        stroke: major ? '#1e293b' : '#94a3b8',
        'stroke-width': major ? 2.8 : 1.4
      }, []));
    }
    for (var n = 1; n <= 12; n++) {
      var na = (n * 30 - 90) * Math.PI / 180;
      var nr = r - 28;
      svg.appendChild(el('text', {
        x: +(cx + nr * Math.cos(na)).toFixed(1),
        y: +(cy + nr * Math.sin(na) + 6).toFixed(1),
        'text-anchor': 'middle',
        'font-size': 18,
        'font-weight': 800,
        fill: '#1e293b',
        text: String(n)
      }, []));
    }
    if (opts.hidden) {
      svg.appendChild(el('circle', { cx: cx, cy: cy, r: r - 8, fill: '#e2e8f0', stroke: '#64748b', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, []));
      svg.appendChild(el('text', { x: cx, y: cy + 12, 'text-anchor': 'middle', 'font-size': 36, 'font-weight': 800, fill: '#475569', text: '?' }, []));
      return;
    }
    var a = (model.handAngle(sec) - 90) * Math.PI / 180;
    var hx = +(cx + (r - 40) * Math.cos(a)).toFixed(1);
    var hy = +(cy + (r - 40) * Math.sin(a)).toFixed(1);
    svg.appendChild(el('line', {
      x1: cx, y1: cy, x2: hx, y2: hy,
      stroke: '#dc2626', 'stroke-width': 3.5, 'stroke-linecap': 'round'
    }, []));
    svg.appendChild(el('circle', { cx: cx, cy: cy, r: 6, fill: '#dc2626' }, []));
  }

  var TARGETS = [
    { total: 85, vi: '85 giây', en: '85 seconds' },
    { total: 148, vi: '148 giây', en: '148 seconds' }
  ];

  function clockWidget(container, ctx) {
    var props = (ctx && ctx.props) || {};
    var nowFn = typeof props.now === 'function' ? props.now : function () { return Date.now(); };

    var state = {
      tab: 'est',
      estRunning: false,
      estStart: 0,
      estTries: 0,
      estLast: null,
      estMsg: null,

      setIdx: 0,
      setTurns: 0,
      setSec: 0,
      setTouched: false,
      setSolved: [false, false],
      setMsg: null,

      predChoice: null,
      predRevealed: false,
      predMsg: null
    };

    var rootEl = document.createElement('div');
    rootEl.className = 'm4se-widget';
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
      tabs.appendChild(makeBtn('tab-est', bi('1. Nhẩm 10 giây', '1. Count 10 s'), state.tab === 'est', '#1d4ed8', function () {
        state.tab = 'est';
        render();
      }));
      tabs.appendChild(makeBtn('tab-set', bi('2. Đặt kim giây', '2. Set the hand'), state.tab === 'set', '#1d4ed8', function () {
        state.tab = 'set';
        render();
      }));
      tabs.appendChild(makeBtn('tab-pred', bi('3. Đoán nến tắt', '3. Predict candles'), state.tab === 'pred', '#1d4ed8', function () {
        state.tab = 'pred';
        render();
      }));
      rootEl.appendChild(tabs);

      if (state.tab === 'est') renderEstimate();
      else if (state.tab === 'set') renderSetHand();
      else renderPredict();
    }

    function renderEstimate() {
      var box = document.createElement('div');
      box.style.cssText = 'background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px;align-items:center;';

      var info = document.createElement('div');
      info.style.cssText = 'text-align:center;font-weight:700;color:#1e293b;';
      info.innerHTML = bi('Bấm Bắt đầu, tự nhẩm đúng 10 giây rồi bấm Dừng. Thử 2 lần nhé.', 'Press Start, count 10 seconds in your head, then press Stop. Try twice.');
      box.appendChild(info);

      var svg = KL.svg.create(400, 240);
      svg.appendChild(el('rect', { width: 400, height: 240, rx: 14, fill: '#ffffff' }, []));
      drawClockFace(svg, state.estLast !== null ? state.estLast : 0, { cx: 200, cy: 100, r: 86, hidden: state.estRunning });
      var labelObj = state.estRunning
        ? { vi: 'Đang che đồng hồ…', en: 'Clock hidden…' }
        : (state.estLast !== null
          ? { vi: 'Lần vừa rồi: ' + state.estLast + ' giây', en: 'Last try: ' + state.estLast + ' s' }
          : { vi: 'Số lần thử: ' + state.estTries + ' / 2', en: 'Tries: ' + state.estTries + ' / 2' });
      svg.appendChild(KL.svg.biText(200, 210, labelObj, { size: 18, weight: 800, fill: '#1d4ed8' }));
      box.appendChild(svg);

      var btn = makeBtn(
        'est-btn',
        state.estRunning ? bi('Dừng lại', 'Stop') : bi('Bắt đầu nhẩm', 'Start counting'),
        true,
        state.estRunning ? '#dc2626' : '#15803d',
        function () {
          if (!state.estRunning) {
            state.estRunning = true;
            state.estStart = nowFn();
            state.estMsg = null;
          } else {
            state.estRunning = false;
            var elapsed = Math.max(0, Math.round((nowFn() - state.estStart) / 1000));
            state.estLast = elapsed;
            state.estTries += 1;
            var diff = Math.abs(elapsed - 10);
            if (diff <= 1) {
              state.estMsg = bi('Thật ra là ' + elapsed + ' giây, rất gần 10 giây!', 'Actually ' + elapsed + ' s, very close to 10 s!');
            } else {
              state.estMsg = bi('Thật ra là ' + elapsed + ' giây. Con thử nhẩm lại xem nhé.', 'Actually ' + elapsed + ' s. Try counting again.');
            }
            if (state.estTries >= 2 && ctx && ctx.done) ctx.done('t-estimate');
          }
          render();
        }
      );
      box.appendChild(btn);

      if (state.estMsg) {
        var msg = document.createElement('div');
        msg.setAttribute('data-role', 'est-status');
        msg.style.cssText = 'font-weight:700;color:#1e293b;text-align:center;';
        msg.innerHTML = state.estMsg;
        box.appendChild(msg);
      }
      rootEl.appendChild(box);
    }

    function adjustSeconds(delta) {
      var cur = model.toSeconds(state.setTurns, state.setSec);
      var next = Math.max(0, Math.min(600, cur + delta));
      var ms = model.toMinSec(next);
      state.setTurns = ms.m;
      state.setSec = ms.s;
      state.setTouched = true;
      state.setMsg = null;
      render();
    }

    function renderSetHand() {
      var target = TARGETS[state.setIdx];
      var box = document.createElement('div');
      box.style.cssText = 'background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px;align-items:center;';

      var head = document.createElement('div');
      head.style.cssText = 'text-align:center;font-weight:800;color:#1e293b;font-size:17px;';
      head.innerHTML = bi(
        'Đề ' + (state.setIdx + 1) + '/2: Đặt kim giây và số vòng cho đúng ' + target.vi,
        'Task ' + (state.setIdx + 1) + '/2: Set turns and second hand for ' + target.en
      );
      box.appendChild(head);

      var svg = KL.svg.create(400, 250);
      svg.appendChild(el('rect', { width: 400, height: 250, rx: 14, fill: '#ffffff' }, []));
      drawClockFace(svg, state.setSec, { cx: 145, cy: 125, r: 92 });

      svg.appendChild(el('rect', { x: 258, y: 34, width: 126, height: 176, rx: 12, fill: '#eff6ff', stroke: '#1d4ed8', 'stroke-width': 2 }, []));
      svg.appendChild(KL.svg.biText(321, 64, { vi: 'Số vòng', en: 'Full turns' }, { size: 17, weight: 800, fill: '#1d4ed8' }));
      svg.appendChild(el('text', { x: 321, y: 118, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 800, fill: '#1e293b', text: String(state.setTurns) }, []));
      svg.appendChild(KL.svg.biText(321, 152, { vi: 'Vạch lẻ', en: 'Extra ticks' }, { size: 17, weight: 800, fill: '#dc2626' }));
      svg.appendChild(el('text', { x: 321, y: 198, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 800, fill: '#dc2626', text: String(state.setSec) }, []));
      box.appendChild(svg);

      var row1 = document.createElement('div');
      row1.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;justify-content:center;';
      row1.appendChild(makeBtn('turn-m1', bi('−1 vòng', '−1 turn'), false, null, function () { adjustSeconds(-60); }));
      row1.appendChild(makeBtn('turn-p1', bi('+1 vòng', '+1 turn'), false, null, function () { adjustSeconds(60); }));
      var brk = document.createElement('div'); brk.style.cssText = 'flex-basis:100%;height:0;'; row1.appendChild(brk);
      row1.appendChild(makeBtn('sec-m5', '−5', false, null, function () { adjustSeconds(-5); }));
      row1.appendChild(makeBtn('sec-m1', '−1', false, null, function () { adjustSeconds(-1); }));
      row1.appendChild(makeBtn('sec-p1', '+1', false, null, function () { adjustSeconds(1); }));
      row1.appendChild(makeBtn('sec-p5', '+5', false, null, function () { adjustSeconds(5); }));
      box.appendChild(row1);

      var row2 = document.createElement('div');
      row2.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;justify-content:center;';
      row2.appendChild(makeBtn('sec-reset', bi('Đặt lại', 'Reset'), false, null, function () {
        state.setTurns = 0;
        state.setSec = 0;
        state.setTouched = false;
        state.setMsg = null;
        render();
      }));
      row2.appendChild(makeBtn('check-set', bi('Kiểm tra', 'Check'), true, '#15803d', function () {
        if (!state.setTouched) {
          state.setMsg = bi('Con bấm nút xoay kim giây trước rồi kiểm tra nhé.', 'Move the second hand first before checking.');
          render();
          return;
        }
        var cur = model.toSeconds(state.setTurns, state.setSec);
        if (cur === target.total) {
          state.setSolved[state.setIdx] = true;
          if (state.setIdx === 0) {
            state.setIdx = 1;
            state.setTurns = 0;
            state.setSec = 0;
            state.setTouched = false;
            state.setMsg = bi('Đúng rồi. Sang đề 2 nhé.', 'Right. Try task 2 now.');
          } else {
            state.setMsg = bi('Đúng rồi. Xong cả hai đề đặt kim.', 'Right. You finished both clock tasks.');
            if (ctx && ctx.done) ctx.done('t-set-hand');
          }
        } else {
          state.setMsg = bi('Chưa khớp, con đếm lại số vòng và số vạch.', 'Not a match yet; recount the turns and ticks.');
        }
        render();
      }));
      box.appendChild(row2);

      if (state.setMsg) {
        var msg = document.createElement('div');
        msg.setAttribute('data-role', 'set-status');
        msg.style.cssText = 'font-weight:700;color:#1e293b;text-align:center;';
        msg.innerHTML = state.setMsg;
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
        'Hai cây nến đồ chơi chạy pin được bật cùng lúc và tự tắt. Con đoán cây nào tắt trước?',
        'Two battery toy candles are switched on together. Each turns itself off. Which goes off first?'
      );
      box.appendChild(head);

      var svg = KL.svg.create(400, 230);
      svg.appendChild(el('rect', { width: 400, height: 230, rx: 14, fill: '#ffffff' }, []));

      var aH = 66;
      var bH = 66;
      var base = 148;

      /* Candle A */
      svg.appendChild(el('rect', { x: 86, y: base - aH, width: 48, height: aH, rx: 6, fill: '#fde68a', stroke: '#b45309', 'stroke-width': 2.5 }, []));
      if (!state.predRevealed) {
        svg.appendChild(el('path', { d: 'M110,' + (base - aH - 28) + ' Q120,' + (base - aH - 12) + ' 110,' + (base - aH - 4) + ' Q100,' + (base - aH - 12) + ' 110,' + (base - aH - 28) + ' Z', fill: '#f97316' }, []));
      } else {
        svg.appendChild(el('path', { d: 'M110,' + (base - aH - 28) + ' Q120,' + (base - aH - 12) + ' 110,' + (base - aH - 4) + ' Q100,' + (base - aH - 12) + ' 110,' + (base - aH - 28) + ' Z', fill: '#e2e8f0', stroke: '#64748b', 'stroke-width': 1.5 }, []));
      }
      svg.appendChild(KL.svg.biText(110, 174, { vi: 'Nến A: 2 phút 5 giây', en: 'Candle A: 2 min 5 s' }, { size: 17, weight: 800, fill: '#b45309' }));

      /* Candle B */
      svg.appendChild(el('rect', { x: 266, y: base - bH, width: 48, height: bH, rx: 6, fill: '#bfdbfe', stroke: '#1d4ed8', 'stroke-width': 2.5 }, []));
      svg.appendChild(el('path', { d: 'M290,' + (base - bH - 28) + ' Q300,' + (base - bH - 12) + ' 290,' + (base - bH - 4) + ' Q280,' + (base - bH - 12) + ' 290,' + (base - bH - 28) + ' Z', fill: '#f97316' }, []));
      svg.appendChild(KL.svg.biText(290, 174, { vi: 'Nến B: 130 giây', en: 'Candle B: 130 s' }, { size: 17, weight: 800, fill: '#1d4ed8' }));

      if (state.predRevealed) {
        svg.appendChild(KL.svg.biText(200, 20, { vi: 'Sau 125 giây: nến A đã tắt', en: 'After 125 s: candle A is off' }, { size: 17, weight: 800, fill: '#15803d' }));
      }
      box.appendChild(svg);

      var choices = document.createElement('div');
      choices.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;justify-content:center;';
      var opts = [
        { id: 'a', role: 'pred-a', vi: 'Nến A tắt trước', en: 'Candle A first' },
        { id: 'b', role: 'pred-b', vi: 'Nến B tắt trước', en: 'Candle B first' },
        { id: 'same', role: 'pred-same', vi: 'Tắt cùng lúc', en: 'Same time' }
      ];
      for (var i = 0; i < opts.length; i++) {
        (function (o) {
          var b = makeBtn(o.role, bi(o.vi, o.en), state.predChoice === o.id, '#1d4ed8', function () {
            if (state.predRevealed) return;
            state.predChoice = o.id;
            state.predMsg = null;
            render();
          });
          if (state.predRevealed) b.disabled = true;
          choices.appendChild(b);
        })(opts[i]);
      }
      box.appendChild(choices);

      var runBtn = makeBtn('run-pred', bi('Chạy thử (tua nhanh)', 'Run (fast-forward)'), true, '#15803d', function () {
        if (!state.predChoice) {
          state.predMsg = bi('Con chọn một dự đoán trước khi bấm chạy nhé.', 'Pick a prediction before pressing Run.');
          render();
          return;
        }
        state.predRevealed = true;
        var aSec = model.toSeconds(2, 5);
        var bSec = 130;
        var cmp = model.compare(aSec, bSec);
        var right = (cmp < 0 && state.predChoice === 'a');
        state.predMsg = right
          ? bi('Đúng rồi. 2 phút 5 giây = 125 giây, ít hơn 130 giây nên nến A tắt trước.', 'Right. 2 min 5 s = 125 s, less than 130 s, so Candle A goes off first.')
          : bi('Nến A tắt trước. 2 phút 5 giây = 125 giây, ít hơn 130 giây.', 'Candle A goes off first. 2 min 5 s = 125 s, less than 130 s.');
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

  clockWidget.model = model;
  KL.registerWidget('m4-seconds/clock', clockWidget);
})(typeof window !== 'undefined' ? window : globalThis);
