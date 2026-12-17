(function (root) {
  'use strict';

  var KL = root.KL;

  var STEPS = [
    { id: 'peel',   vi: 'Lột lớp biểu bì mỏng (ô 7–8 mm)', en: 'Peel thin epidermis (7–8 mm)',    hintVi: 'Tách mặt trong vảy hành thật mỏng',     hintEn: 'Peel one thin layer inside the scale' },
    { id: 'mount',  vi: 'Đặt mẫu vào giọt nước cất',       en: 'Place sample in water drop',      hintVi: 'Nhỏ sẵn giọt nước cất trên lam kính',   hintEn: 'On a glass slide with distilled water' },
    { id: 'cover',  vi: 'Trượt nghiêng lamen từ một cạnh', en: 'Slide coverslip from one edge',   hintVi: 'Giảm bọt khí che khuất tế bào',         hintEn: 'Prevent air bubbles hiding cells' },
    { id: 'blot',   vi: 'Dùng giấy thấm thấm nước thừa',   en: 'Blot excess water with paper',    hintVi: 'Giữ tiêu bản gọn, không ướt bàn kính',  hintEn: 'Keep slide neat and stage dry' },
    { id: 'focus',  vi: 'Soi ở vật kính 10x rồi sang 40x', en: 'Focus at 10x then switch to 40x', hintVi: 'Tìm mẫu ở 10x trước cho dễ và an toàn', hintEn: 'Find sample at 10x safely first' }
  ];

  var DEFAULT_SHUFFLED = ['cover', 'peel', 'blot', 'mount', 'focus'];

  function slideSteps() {
    return STEPS.map(function (s, idx) {
      return { index: idx + 1, id: s.id, vi: s.vi, en: s.en };
    });
  }

  function evaluateOrder(orderIds) {
    var expected = STEPS.map(function (s) { return s.id; });
    var matches = [];
    var correctCount = 0;
    for (var i = 0; i < expected.length; i++) {
      var ok = orderIds[i] === expected[i];
      matches.push(ok);
      if (ok) correctCount++;
    }
    return {
      total: expected.length,
      correctCount: correctCount,
      allCorrect: correctCount === expected.length,
      matches: matches
    };
  }

  function swapOrder(orderIds, i, j) {
    var copy = orderIds.slice();
    if (i < 0 || j < 0 || i >= copy.length || j >= copy.length) return copy;
    var tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
    return copy;
  }

  function byId(id) {
    for (var i = 0; i < STEPS.length; i++) {
      if (STEPS[i].id === id) return STEPS[i];
    }
    return STEPS[0];
  }

  function slideStepsWidget(container, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, svgApi = KL.svg, el = svgApi.el;
    var order = DEFAULT_SHUFFLED.slice();
    var movedOnce = false;

    var wrap = h('div', { class: 'wk-wrap' });
    var bar = h('div', { class: 'wk-controls', style: 'display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;' });
    var btnReset = h('button', { type: 'button', class: 'btn btn-ghost' }, [
      bi({ vi: 'Xáo trộn lại', en: 'Shuffle again' }, 'span')
    ]);
    var btnSolve = h('button', { type: 'button', class: 'btn btn-ghost' }, [
      bi({ vi: 'Xem thứ tự chuẩn SGK', en: 'Show textbook order' }, 'span')
    ]);
    bar.appendChild(btnReset);
    bar.appendChild(btnSolve);
    wrap.appendChild(bar);

    var svg = svgApi.create(400, 130, { alt: { vi: 'Tiến độ sắp xếp 5 bước làm tiêu bản hành tây', en: 'Progress sorting 5 onion slide steps' } });
    wrap.appendChild(svg);

    var statusMsg = h('div', { class: 'wk-msg', style: 'margin:8px 0;font-weight:600;' });
    wrap.appendChild(statusMsg);

    var listEl = h('div', { class: 'wk-list', style: 'display:flex;flex-direction:column;gap:6px;' });
    wrap.appendChild(listEl);
    container.appendChild(wrap);

    function renderSvg(ev) {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      svg.appendChild(el('rect', { x: 4, y: 4, width: 392, height: 122, rx: 12, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.5 }));
      svg.appendChild(svgApi.biText(200, 30, {
        vi: 'Đúng thứ tự: ' + ev.correctCount + ' / ' + ev.total,
        en: 'Right step: ' + ev.correctCount + ' / ' + ev.total
      }, { size: 19, weight: 700, fill: ev.allCorrect ? '#15803d' : '#1e3a8a' }));
      for (var i = 0; i < 5; i++) {
        var x = 28 + i * 72;
        var ok = ev.matches[i];
        svg.appendChild(el('rect', {
          x: x, y: 66, width: 56, height: 42, rx: 8,
          fill: ok ? '#dcfce7' : '#fef3c7',
          stroke: ok ? '#16a34a' : '#d97706',
          'stroke-width': 2
        }));
        svg.appendChild(el('text', {
          x: x + 28, y: 94,
          'text-anchor': 'middle',
          'font-size': 19,
          'font-weight': 700,
          fill: ok ? '#166534' : '#92400e',
          text: String(i + 1)
        }));
      }
    }

    function render() {
      var ev = evaluateOrder(order);
      renderSvg(ev);

      while (statusMsg.firstChild) statusMsg.removeChild(statusMsg.firstChild);
      if (ev.allCorrect) {
        statusMsg.appendChild(bi({
          vi: 'Tuyệt vời! Con đã xếp đúng cả 5 bước làm tiêu bản và soi kính hiển vi.',
          en: 'Great! All 5 slide preparation and microscope steps are in order.'
        }, 'span'));
        if (ctx && ctx.done) ctx.done('b6lc-t2');
      } else {
        statusMsg.appendChild(bi({
          vi: 'Bấm Lên / Xuống để xếp đúng 5 bước từ 1 đến 5.',
          en: 'Press Up / Down to place all 5 steps in order.'
        }, 'span'));
      }

      while (listEl.firstChild) listEl.removeChild(listEl.firstChild);
      order.forEach(function (id, idx) {
        var item = byId(id);
        var ok = ev.matches[idx];
        var row = h('div', {
          style: 'display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;border:1.5px solid ' + (ok ? '#16a34a' : '#cbd5e1') + ';background:' + (ok ? '#f0fdf4' : '#ffffff') + ';'
        });
        var left = h('div', { style: 'display:flex;flex-direction:column;gap:2px;' }, [
          h('div', { style: 'font-weight:700;' }, [
            bi({ vi: (idx + 1) + '. ' + item.vi, en: (idx + 1) + '. ' + item.en }, 'span')
          ]),
          h('div', { style: 'font-size:0.88em;opacity:0.85;' }, [
            bi({ vi: item.hintVi, en: item.hintEn }, 'span')
          ])
        ]);
        var btns = h('div', { style: 'display:flex;gap:4px;flex-shrink:0;' });
        var upBtn = h('button', { type: 'button', class: 'btn btn-ghost', disabled: idx === 0 ? 'disabled' : null }, [
          bi({ vi: 'Lên', en: 'Up' }, 'span')
        ]);
        var dnBtn = h('button', { type: 'button', class: 'btn btn-ghost', disabled: idx === order.length - 1 ? 'disabled' : null }, [
          bi({ vi: 'Xuống', en: 'Down' }, 'span')
        ]);
        upBtn.addEventListener('click', function () {
          order = swapOrder(order, idx, idx - 1);
          if (!movedOnce) { movedOnce = true; if (ctx && ctx.done) ctx.done('b6lc-t1'); }
          render();
        });
        dnBtn.addEventListener('click', function () {
          order = swapOrder(order, idx, idx + 1);
          if (!movedOnce) { movedOnce = true; if (ctx && ctx.done) ctx.done('b6lc-t1'); }
          render();
        });
        btns.appendChild(upBtn);
        btns.appendChild(dnBtn);
        row.appendChild(left);
        row.appendChild(btns);
        listEl.appendChild(row);
      });
    }

    btnReset.addEventListener('click', function () {
      order = DEFAULT_SHUFFLED.slice();
      render();
    });
    btnSolve.addEventListener('click', function () {
      order = STEPS.map(function (s) { return s.id; });
      if (!movedOnce) { movedOnce = true; if (ctx && ctx.done) ctx.done('b6lc-t1'); }
      render();
    });

    render();
  }

  slideStepsWidget.model = {
    slideSteps: slideSteps,
    evaluateOrder: evaluateOrder,
    swapOrder: swapOrder,
    DEFAULT_SHUFFLED: DEFAULT_SHUFFLED.slice()
  };

  KL.registerWidget('b6-lab-cells/slide-steps', slideStepsWidget);
})(typeof window === 'undefined' ? globalThis : window);
