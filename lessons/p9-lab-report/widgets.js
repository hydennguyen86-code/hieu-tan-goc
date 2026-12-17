(function (root) {
  'use strict';

  var KL = root.KL;

  var SECTIONS = [
    { id: 'title',    vi: 'Tiêu đề',            en: 'Title',        hintVi: 'Tên gọn, rõ vấn đề nghiên cứu',       hintEn: 'Short, clear topic name' },
    { id: 'abstract', vi: 'Tóm tắt',            en: 'Abstract',     hintVi: 'Tóm gọn mục tiêu và kết quả chính',   hintEn: 'Brief goal and main findings' },
    { id: 'intro',    vi: 'Giới thiệu',         en: 'Introduction', hintVi: 'Lí do chọn đề tài và mục tiêu',       hintEn: 'Background and research goal' },
    { id: 'methods',  vi: 'Phương pháp',        en: 'Methods',      hintVi: 'Dụng cụ, hoá chất và cách đo đạc',    hintEn: 'Tools, chemicals, and procedure' },
    { id: 'results',  vi: 'Kết quả',            en: 'Results',      hintVi: 'Bảng số liệu, biểu đồ, đồ thị',       hintEn: 'Data tables, charts, and graphs' },
    { id: 'discuss',  vi: 'Thảo luận',          en: 'Discussion',   hintVi: 'Phân tích số liệu và so sánh',        hintEn: 'Analyze data and compare' },
    { id: 'conclude', vi: 'Kết luận',           en: 'Conclusion',   hintVi: 'Khẳng định phát hiện và kiến nghị',   hintEn: 'State findings and suggestions' },
    { id: 'refs',     vi: 'Tài liệu tham khảo', en: 'References',   hintVi: 'Liệt kê nguồn sách, bài báo đã dùng', hintEn: 'List books and sources cited' }
  ];

  var DEFAULT_SHUFFLED = ['intro', 'title', 'methods', 'abstract', 'discuss', 'results', 'refs', 'conclude'];

  function reportOrder() {
    return SECTIONS.map(function (s, idx) {
      return { index: idx + 1, id: s.id, vi: s.vi, en: s.en };
    });
  }

  function evaluateOrder(orderIds) {
    var expected = SECTIONS.map(function (s) { return s.id; });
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
    for (var i = 0; i < SECTIONS.length; i++) {
      if (SECTIONS[i].id === id) return SECTIONS[i];
    }
    return SECTIONS[0];
  }

  function reportOrderWidget(container, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, svgApi = KL.svg, el = svgApi.el;
    var order = DEFAULT_SHUFFLED.slice();
    var movedOnce = false;

    var wrap = h('div', { class: 'wk-wrap' });
    var bar = h('div', { class: 'wk-controls', style: 'display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;' });
    var btnShuffle = h('button', { type: 'button', class: 'btn btn-ghost' }, [
      bi({ vi: 'Đặt lại xáo trộn', en: 'Reset shuffled' }, 'span')
    ]);
    var btnSolve = h('button', { type: 'button', class: 'btn btn-ghost' }, [
      bi({ vi: 'Xem thứ tự chuẩn SGK', en: 'Show textbook order' }, 'span')
    ]);
    bar.appendChild(btnShuffle);
    bar.appendChild(btnSolve);
    wrap.appendChild(bar);

    var svg = svgApi.create(400, 130, { alt: { vi: 'Tiến độ xếp 8 mục báo cáo khoa học', en: 'Progress sorting 8 science report sections' } });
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
        vi: 'Đúng vị trí: ' + ev.correctCount + ' / ' + ev.total,
        en: 'In right slot: ' + ev.correctCount + ' / ' + ev.total
      }, { size: 19, weight: 700, fill: ev.allCorrect ? '#15803d' : '#1e3a8a' }));
      for (var i = 0; i < 8; i++) {
        var x = 20 + i * 46;
        var ok = ev.matches[i];
        svg.appendChild(el('rect', {
          x: x, y: 66, width: 38, height: 42, rx: 8,
          fill: ok ? '#dcfce7' : '#fef3c7',
          stroke: ok ? '#16a34a' : '#d97706',
          'stroke-width': 2
        }));
        svg.appendChild(el('text', {
          x: x + 19, y: 94,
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
          vi: 'Đạt chuẩn SGK: đủ 8 mục từ Tiêu đề đến Tài liệu tham khảo.',
          en: 'Matches textbook order: all 8 sections from Title to References.'
        }, 'span'));
        if (ctx && ctx.done) ctx.done('p9lr-t2');
      } else {
        statusMsg.appendChild(bi({
          vi: 'Dùng nút Lên / Xuống để đưa từng mục về đúng vị trí 1 đến 8.',
          en: 'Use Up / Down buttons to place each section into slots 1 to 8.'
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
          if (!movedOnce) {
            movedOnce = true;
            if (ctx && ctx.done) ctx.done('p9lr-t1');
          }
          render();
        });
        dnBtn.addEventListener('click', function () {
          order = swapOrder(order, idx, idx + 1);
          if (!movedOnce) {
            movedOnce = true;
            if (ctx && ctx.done) ctx.done('p9lr-t1');
          }
          render();
        });
        btns.appendChild(upBtn);
        btns.appendChild(dnBtn);
        row.appendChild(left);
        row.appendChild(btns);
        listEl.appendChild(row);
      });
    }

    btnShuffle.addEventListener('click', function () {
      order = DEFAULT_SHUFFLED.slice();
      render();
    });
    btnSolve.addEventListener('click', function () {
      order = SECTIONS.map(function (s) { return s.id; });
      if (!movedOnce) {
        movedOnce = true;
        if (ctx && ctx.done) ctx.done('p9lr-t1');
      }
      render();
    });

    render();
  }

  reportOrderWidget.model = {
    reportOrder: reportOrder,
    evaluateOrder: evaluateOrder,
    swapOrder: swapOrder,
    DEFAULT_SHUFFLED: DEFAULT_SHUFFLED.slice()
  };

  KL.registerWidget('p9-lab-report/report-order', reportOrderWidget);
})(typeof window === 'undefined' ? globalThis : window);
