(function (root) {
  'use strict';

  var KL = root.KL;
  var FRUITS = [
    { id: 'apple', label: { vi: 'Táo', en: 'Apples' }, counts: [4, 2], color: '#b91c1c' },
    { id: 'banana', label: { vi: 'Chuối', en: 'Bananas' }, counts: [2, 5], color: '#a16207' },
    { id: 'orange', label: { vi: 'Cam', en: 'Oranges' }, counts: [3, 3], color: '#c2410c' }
  ];
  var TIMES = [{ vi: 'Sáng', en: 'Morning' }, { vi: 'Chiều', en: 'Afternoon' }];

  function read(fruit, time) {
    return FRUITS.find(function (row) { return row.id === fruit; }).counts[time];
  }

  /* Trays of fruit for the tally mode: each tray repeats one column of the table, in a shuffled order. */
  var TRAYS = [
    ['apple', 'orange', 'banana', 'apple', 'apple', 'orange', 'banana', 'apple', 'orange'],
    ['banana', 'apple', 'banana', 'orange', 'banana', 'orange', 'banana', 'apple', 'banana', 'orange']
  ];

  function trayCount(time, fruit) {
    return TRAYS[time].filter(function (id) { return id === fruit; }).length;
  }

  /** Tally marks for n: groups of five (four bars and one diagonal) plus the bars left over. */
  function tallyMarks(n) {
    return { fives: Math.floor(n / 5), ones: n % 5 };
  }

  function total(time) {
    return FRUITS.reduce(function (sum, row) { return sum + read(row.id, time); }, 0);
  }

  function lab(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, S = KL.svg;
    var cells = [], rowHeads = [], colHeads = [], chosen = {};

    ui.addStyle('m3-data-tables', '.dt-table{border-collapse:collapse;width:100%;table-layout:fixed;margin:.5rem 0}' +
      '.dt-table caption{font-weight:750;padding:.25rem}.dt-table td,.dt-table th{padding:.35rem;text-align:center;border:1px solid #94a3b8}' +
      '.dt-table th{color:#172554;background:#eff6ff}.dt-table .dt-active{background:#dbeafe;color:#172554}' +
      '.dt-table button{width:100%;min-height:44px;background:#fff;color:#172554;border:2px solid #64748b;border-radius:.45rem;font:inherit;font-weight:750;cursor:pointer}' +
      '.dt-table button[aria-pressed=true]{background:#1e40af;color:#fff;border-color:#1e3a8a}' +
      '.dt-table button:focus-visible,.dt-total:focus-visible{outline:3px solid #92400e;outline-offset:2px}' +
      '.dt-display{padding:.5rem;margin:.5rem 0;border:1px solid #94a3b8;background:#f8fafc;border-radius:.6rem;color:#172554}' +
      '.dt-display svg{max-width:350px;display:block}.dt-totals{display:flex;flex-wrap:wrap;gap:.5rem}' +
      '.dt-pane[hidden]{display:none}.dt-display svg.dt-tray{max-width:100%}.dt-table td svg{max-width:150px;margin:0 auto;display:block}' +
      '.dt-fruit:focus-visible{outline:3px solid #92400e}.dt-fruit{outline-offset:2px}');

    var display = h('div.dt-display', { 'aria-live': 'polite', 'aria-atomic': 'true' });
    var head = h('tr', null, [h('th', { scope: 'col' }, bi({ vi: 'Loại quả', en: 'Fruit' }))]);
    TIMES.forEach(function (time, index) {
      colHeads[index] = h('th', { scope: 'col' }, bi(time));
      head.appendChild(colHeads[index]);
    });

    function drawCounts(text, groups) {
      ui.clear(display).appendChild(bi(text, 'p'));
      var svg = S.create(300, 42);
      svg.setAttribute('aria-hidden', 'true');
      var position = 18;
      groups.forEach(function (group) {
        for (var i = 0; i < group.count; i++) {
          svg.appendChild(S.el('circle', { cx: position, cy: 21, r: 9, fill: group.color }));
          position += 23;
        }
        position += 10;
      });
      display.appendChild(svg);
    }

    function highlight(rowIndex, time) {
      rowHeads.forEach(function (head, index) { head.classList.toggle('dt-active', index === rowIndex); });
      colHeads.forEach(function (head, index) { head.classList.toggle('dt-active', index === time); });
      cells.forEach(function (cell) {
        cell.td.classList.toggle('dt-active', cell.row === rowIndex || cell.time === time);
        cell.button.setAttribute('aria-pressed', String(cell.row === rowIndex && cell.time === time));
      });
    }

    function select(rowIndex, time) {
      var row = FRUITS[rowIndex], count = read(row.id, time);
      highlight(rowIndex, time);
      drawCounts({
        vi: row.label.vi + ' · ' + TIMES[time].vi + ' · ' + count + ' quả',
        en: row.label.en + ' · ' + TIMES[time].en + ' · ' + count
      }, [{ count: count, color: row.color }]);
      chosen[row.id + time] = true;
      if (chosen.apple0) ctx.done('read-cell');
      if (chosen.banana0 && chosen.banana1) ctx.done('compare-row');
    }

    var rows = FRUITS.map(function (row, rowIndex) {
      var title = h('th', { scope: 'row' }, bi(row.label));
      rowHeads.push(title);
      var body = h('tr', null, [title]);
      TIMES.forEach(function (time, index) {
        var count = read(row.id, index);
        var label = { vi: row.label.vi + ', ' + time.vi + ', ' + count, en: row.label.en + ', ' + time.en + ', ' + count };
        var button = h('button', {
          type: 'button', 'aria-pressed': 'false', 'data-role': 'data-cell',
          'data-fruit': row.id, 'data-time': index, onclick: function () { select(rowIndex, index); }
        }, String(count));
        function labelCell() { button.setAttribute('aria-label', KL.i18n.plain(label)); }
        labelCell();
        ctx.onLang(labelCell);
        var td = h('td', null, button);
        cells.push({ row: rowIndex, time: index, td: td, button: button });
        body.appendChild(td);
      });
      return body;
    });

    var totals = h('div.dt-totals', null, TIMES.map(function (time, index) {
      return h('button.wk-btn.dt-total', {
        type: 'button', 'data-role': 'data-total', 'data-time': index, onclick: function () {
          highlight(-1, index);
          var terms = FRUITS.map(function (row) { return read(row.id, index); }).join(' + ');
          drawCounts({
            vi: 'Tổng ' + time.vi.toLowerCase() + ': ' + terms + ' = ' + total(index) + ' quả',
            en: time.en + ' total: ' + terms + ' = ' + total(index) + ' fruits'
          }, FRUITS.map(function (row) { return { count: read(row.id, index), color: row.color }; }));
          if (index === 1) ctx.done('total-column');
        }
      }, bi({ vi: 'Tổng ' + time.vi.toLowerCase(), en: time.en + ' total' }));
    }));

    var readPane = h('div.dt-pane', { 'data-pane': 'read' });
    readPane.appendChild(h('table.dt-table', null, [
      h('caption', null, bi({ vi: 'Quả bán ở sạp', en: 'Fruit sold at the stall' })),
      h('thead', null, head), h('tbody', null, rows)
    ]));
    readPane.appendChild(totals);
    readPane.appendChild(display);
    display.appendChild(bi({ vi: 'Bấm vào một ô có số.', en: 'Select a cell with a number.' }, 'p'));

    /* ---------- tally mode ---------- */
    var tallyPane = h('div.dt-pane', { 'data-pane': 'tally', hidden: 'hidden' });
    var tray = 0, counted = {}, tallyMsg = h('div.dt-display', { 'aria-live': 'polite' });
    var traySvg = S.create(560, 78, { class: 'dt-tray', alt: { vi: 'Khay trái cây cần đếm', en: 'A tray of fruit to count' } });
    var tallyBody = h('tbody');
    var tallyRows = {};

    function fruitShape(id, x, color, done) {
      var g = S.el('g', { class: 'dt-fruit', 'data-role': 'fruit-item', 'data-fruit': id, tabindex: 0, role: 'button', cursor: 'pointer', opacity: done ? 0.35 : 1 });
      if (id === 'banana') g.appendChild(S.el('path', { d: 'M' + (x - 24) + ',30 Q' + x + ',62 ' + (x + 24) + ',26 Q' + x + ',48 ' + (x - 24) + ',30 Z', fill: '#facc15', stroke: '#854d0e', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
      else {
        g.appendChild(S.el('circle', { cx: x, cy: 40, r: 22, fill: id === 'apple' ? '#ef4444' : '#fb923c', stroke: '#7c2d12', 'stroke-width': 3 }));
        if (id === 'apple') g.appendChild(S.el('path', { d: 'M' + x + ',18 L' + (x + 5) + ',8', stroke: '#166534', 'stroke-width': 4, 'stroke-linecap': 'round' }));
        else { g.appendChild(S.el('circle', { cx: x - 7, cy: 36, r: 2.5, fill: '#9a3412' })); g.appendChild(S.el('circle', { cx: x + 6, cy: 46, r: 2.5, fill: '#9a3412' })); g.appendChild(S.el('circle', { cx: x + 7, cy: 33, r: 2.5, fill: '#9a3412' })); }
      }
      if (done) g.appendChild(S.el('path', { d: 'M' + (x - 11) + ',42 L' + (x - 2) + ',52 L' + (x + 13) + ',30', fill: 'none', stroke: '#166534', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
      return g;
    }

    function tallySvg(n) {
      var m = tallyMarks(n), svg = S.create(150, 34), x = 12, i, g;
      svg.setAttribute('aria-hidden', 'true');
      for (g = 0; g < m.fives; g++) {
        for (i = 0; i < 4; i++) svg.appendChild(S.el('line', { x1: x + i * 10, y1: 5, x2: x + i * 10, y2: 29, stroke: '#172554', 'stroke-width': 4, 'stroke-linecap': 'round' }));
        svg.appendChild(S.el('line', { x1: x - 6, y1: 24, x2: x + 36, y2: 10, stroke: '#b91c1c', 'stroke-width': 4, 'stroke-linecap': 'round' }));
        x += 56;
      }
      for (i = 0; i < m.ones; i++) svg.appendChild(S.el('line', { x1: x + i * 10, y1: 5, x2: x + i * 10, y2: 29, stroke: '#172554', 'stroke-width': 4, 'stroke-linecap': 'round' }));
      return svg;
    }

    function tallyCounts() {
      var c = { apple: 0, banana: 0, orange: 0 };
      TRAYS[tray].forEach(function (id, i) { if (counted[tray + ':' + i]) c[id]++; });
      return c;
    }

    function drawTally() {
      var c = tallyCounts(), done = 0;
      ui.clear(traySvg);
      TRAYS[tray].forEach(function (id, i) {
        var isDone = !!counted[tray + ':' + i];
        if (isDone) done++;
        var x = 32 + i * 54, g = fruitShape(id, x, null, isDone);
        g.setAttribute('aria-label', KL.i18n.plain({ vi: 'Quả ' + FRUITS.filter(function (f) { return f.id === id; })[0].label.vi + (isDone ? ', đã đếm' : ', chưa đếm'), en: FRUITS.filter(function (f) { return f.id === id; })[0].label.en + (isDone ? ', counted' : ', not counted yet') }));
        g.setAttribute('data-index', i);
        function hit() { if (!counted[tray + ':' + i]) { counted[tray + ':' + i] = true; drawTally(); } }
        g.addEventListener('click', hit);
        g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hit(); } });
        traySvg.appendChild(g);
      });
      FRUITS.forEach(function (row) {
        var r = tallyRows[row.id];
        ui.clear(r.marks).appendChild(tallySvg(c[row.id]));
        r.num.textContent = String(c[row.id]);
      });
      var all = done === TRAYS[tray].length;
      ui.clear(tallyMsg);
      if (all) {
        var tt = total(tray);
        tallyMsg.appendChild(bi({
          vi: 'Đếm xong! ' + FRUITS.map(function (r) { return r.label.vi + ' ' + c[r.id]; }).join(', ') + '. Tổng: ' + tt + ' quả. Số này khớp với cột ' + TIMES[tray].vi + ' của bảng.',
          en: 'All counted! ' + FRUITS.map(function (r) { return r.label.en + ' ' + c[r.id]; }).join(', ') + '. Total: ' + tt + ' fruits. These match the ' + TIMES[tray].en + ' column of the table.'
        }, 'p'));
        ctx.done(tray === 0 ? 'tally-morning' : 'tally-afternoon');
      } else {
        tallyMsg.appendChild(bi({ vi: 'Đã đếm ' + done + ' trên ' + TRAYS[tray].length + ' quả. Bấm từng quả để kẻ một vạch.', en: 'Counted ' + done + ' of ' + TRAYS[tray].length + ' fruits. Tap each fruit to add one mark.' }, 'p'));
        if (c.apple === 5 || c.banana === 5 || c.orange === 5) tallyMsg.appendChild(bi({ vi: 'Vạch thứ năm gạch chéo qua bốn vạch, để con đếm theo nhóm năm cho nhanh.', en: 'The fifth mark crosses the four: count in fives to go faster.' }, 'p'));
      }
    }

    FRUITS.forEach(function (row) {
      var marks = h('td'), num = h('td', { 'data-role': 'tally-count', 'data-fruit': row.id }, '0');
      tallyRows[row.id] = { marks: marks, num: num };
      tallyBody.appendChild(h('tr', null, [h('th', { scope: 'row' }, bi(row.label)), marks, num]));
    });

    var traySeg = h('div.wk-seg', { role: 'group', 'data-role': 'tray' }, TIMES.map(function (time, index) {
      return h('button', { type: 'button', 'data-value': String(index), 'aria-pressed': index === 0 ? 'true' : 'false', onclick: function () {
        tray = index; counted = {};
        Array.prototype.forEach.call(traySeg.children, function (b, k) { b.setAttribute('aria-pressed', String(k === index)); });
        drawTally();
      } }, bi({ vi: 'Khay ' + time.vi.toLowerCase(), en: time.en + ' tray' }));
    }));
    tallyPane.appendChild(h('div.wk-group', null, [bi({ vi: 'Chọn khay quả', en: 'Choose a tray' }, 'span', 'wk-label'), traySeg]));
    tallyPane.appendChild(h('div.dt-display', null, [traySvg]));
    tallyPane.appendChild(h('table.dt-table', null, [
      h('caption', null, bi({ vi: 'Bảng kiểm đếm', en: 'Tally chart' })),
      h('thead', null, h('tr', null, [h('th', { scope: 'col' }, bi({ vi: 'Loại quả', en: 'Fruit' })), h('th', { scope: 'col' }, bi({ vi: 'Vạch', en: 'Marks' })), h('th', { scope: 'col' }, bi({ vi: 'Số', en: 'Number' }))])),
      tallyBody
    ]));
    tallyPane.appendChild(tallyMsg);
    drawTally();

    /* ---------- mode switch ---------- */
    var mode = 'read';
    var modeSeg = h('div.wk-seg', { role: 'group', 'data-role': 'mode' }, [['read', { vi: 'Đọc bảng', en: 'Read the table' }], ['tally', { vi: 'Kiểm đếm bằng vạch', en: 'Count with tally marks' }]].map(function (m) {
      return h('button', { type: 'button', 'data-value': m[0], 'aria-pressed': m[0] === mode ? 'true' : 'false', onclick: function () {
        mode = m[0];
        Array.prototype.forEach.call(modeSeg.children, function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-value') === mode)); });
        readPane.hidden = mode !== 'read'; tallyPane.hidden = mode !== 'tally';
      } }, bi(m[1]));
    }));
    host.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Chế độ', en: 'Mode' }, 'span', 'wk-label'), modeSeg])]));
    host.appendChild(readPane);
    host.appendChild(tallyPane);
  }

  lab.model = { read: read, total: total, TRAYS: TRAYS, trayCount: trayCount, tallyMarks: tallyMarks };
  KL.registerWidget('m3-data-tables/fruit-table', lab);
})(typeof window !== 'undefined' ? window : globalThis);
