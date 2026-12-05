/* Read the first twenty cells by atomic number, period and main group. */
(function (root) {
  'use strict';
  var KL = root.KL;
  var groups = ['IA', 'IIA', 'IIIA', 'IVA', 'VA', 'VIA', 'VIIA', 'VIIIA'];
  var rows = [
    ['H', '', '', '', '', '', '', 'He'],
    ['Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'],
    ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'],
    ['K', 'Ca', '', '', '', '', '', '']
  ];
  var elements = [];
  rows.forEach(function (row, period) {
    row.forEach(function (symbol, group) {
      if (symbol) elements.push({ symbol: symbol, number: elements.length + 1, period: period + 1, group: groups[group] });
    });
  });
  function find(symbol) {
    return elements.find(function (entry) { return entry.symbol === symbol; }) || null;
  }
  function compare(a, b) {
    var first = find(a), second = find(b);
    if (!first || !second) return null;
    return { samePeriod: first.period === second.period, sameGroup: first.group === second.group };
  }

  function tableLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var selected = [];
    var buttons = {};
    var result = h('div.wk-msg', { 'aria-live': 'polite' });
    KL.ui.addStyle('c7-periodic-table', '.c7-pt-grid{width:100%;text-align:center;border-spacing:2px}' +
      '.c7-pt-grid th{font-size:.75rem;padding:0 .12rem}' +
      '.c7-pt-grid td{padding:0}.c7-pt-grid .wk-btn{width:100%;min-width:30px;padding:.3rem .18rem}' +
      '.c7-pt-grid button[aria-pressed="true"]{background:var(--subj-soft,var(--info-soft));border-color:var(--subj,var(--primary))}');
    var grid = h('table.c7-pt-grid', null, h('caption', null, bi({ vi: '20 nguyên tố đầu', en: 'First 20 elements' })));
    var head = h('tr', null, h('th', { scope: 'col' }, '↘'));
    groups.forEach(function (g) { head.appendChild(h('th', { scope: 'col' }, g)); });
    grid.appendChild(h('thead', null, head));
    var body = h('tbody');
    rows.forEach(function (row, period) {
      var tr = h('tr', null, h('th', { scope: 'row' }, String(period + 1)));
      row.forEach(function (symbol) {
        var cell = h('td');
        if (symbol) {
          buttons[symbol] = h('button.wk-btn', {
            type: 'button', 'aria-pressed': 'false', onclick: function () { pick(symbol); }
          }, symbol);
          cell.appendChild(buttons[symbol]);
        }
        tr.appendChild(cell);
      });
      body.appendChild(tr);
    });
    grid.appendChild(body);

    function pick(symbol) {
      if (selected.length === 2 || selected[0] === symbol) selected = [];
      selected.push(symbol);
      Object.keys(buttons).forEach(function (key) {
        buttons[key].setAttribute('aria-pressed', String(selected.indexOf(key) >= 0));
      });
      KL.ui.clear(result);
      selected.map(find).forEach(function (entry) {
        result.appendChild(h('div', null, bi({
          vi: entry.symbol + ' · ô ' + entry.number + ' · chu kì ' + entry.period + ' · nhóm ' + entry.group,
          en: entry.symbol + ' · cell ' + entry.number + ' · period ' + entry.period + ' · group ' + entry.group
        })));
      });
      if (selected.length === 1) {
        ctx.done('read-cell');
        return;
      }
      var pair = compare(selected[0], selected[1]);
      var message = pair.samePeriod ? { vi: 'Cùng chu kì.', en: 'Same period.' } :
        pair.sameGroup ? { vi: 'Cùng nhóm.', en: 'Same group.' } :
        { vi: 'Khác cả chu kì lẫn nhóm.', en: 'Different periods and groups.' };
      result.appendChild(bi(message));
      if (pair.samePeriod) ctx.done('read-row');
      if (pair.sameGroup) ctx.done('read-column');
    }

    var scroll = h('div', { style: 'overflow-x:auto' }, grid);
    host.appendChild(scroll);
    host.appendChild(result);
    return { destroy: function () {} };
  }

  tableLab.model = { find: find, compare: compare };
  KL.registerWidget('c7-periodic-table/table-lab', tableLab);
})(typeof window !== 'undefined' ? window : globalThis);
