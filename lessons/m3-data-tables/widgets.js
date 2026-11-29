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
      '.dt-display svg{max-width:350px;display:block}.dt-totals{display:flex;flex-wrap:wrap;gap:.5rem}');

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
        en: row.label.en + ' · ' + TIMES[time].en + ' · ' + count + (count === 1 ? ' piece' : ' pieces')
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
            en: time.en + ' total: ' + terms + ' = ' + total(index) + ' pieces'
          }, FRUITS.map(function (row) { return { count: read(row.id, index), color: row.color }; }));
          if (index === 1) ctx.done('total-column');
        }
      }, bi({ vi: 'Tổng ' + time.vi.toLowerCase(), en: time.en + ' total' }));
    }));

    host.appendChild(h('table.dt-table', null, [
      h('caption', null, bi({ vi: 'Quả trong giỏ', en: 'Fruit in each basket' })),
      h('thead', null, head), h('tbody', null, rows)
    ]));
    host.appendChild(totals);
    host.appendChild(display);
    display.appendChild(bi({ vi: 'Bấm vào một ô có số.', en: 'Select a cell with a number.' }, 'p'));
  }

  lab.model = { read: read, total: total };
  KL.registerWidget('m3-data-tables/fruit-table', lab);
})(typeof window !== 'undefined' ? window : globalThis);
