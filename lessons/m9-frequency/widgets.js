(function (root) {
  'use strict';
  var KL = root.KL;
  var ui = KL.ui;

  var PAPER = '#f8fafc';
  var INK = '#1e293b';
  var MUTED = '#64748b';
  var BLUE = '#2563eb';
  var GREEN = '#16a34a';
  var ORANGE = '#ea580c';
  var GRID = '#e2e8f0';

  // 20 study-time records (minutes) in [10; 30) — clean exact percentages (multiples of 5%)
  var SAMPLE_DATA = [10, 12, 13, 14, 15, 15, 16, 17, 18, 19, 20, 20, 21, 22, 23, 24, 25, 26, 27, 29];

  function round1(n) {
    return Math.round(n * 10) / 10;
  }

  function groupCounts(data, start, width) {
    if (!data || !data.length || width <= 0) return [];
    var maxVal = Math.max.apply(null, data);
    var bins = [];
    var cur = start;
    while (cur <= maxVal) {
      var end = cur + width;
      var count = 0;
      for (var i = 0; i < data.length; i++) {
        if (data[i] >= cur && data[i] < end) count++;
      }
      bins.push({
        start: cur,
        end: end,
        label: '[' + cur + '; ' + end + ')',
        count: count,
        relFreq: round1((count * 100) / data.length)
      });
      cur = end;
    }
    return bins;
  }

  var model = {
    SAMPLE_DATA: SAMPLE_DATA,
    groupCounts: groupCounts
  };

  function buildBarSvg(bins) {
    var w = 360;
    var h = 220;
    var left = 46;
    var right = 342;
    var bottom = 172;
    var top = 38;
    var chartW = right - left;
    var chartH = bottom - top;
    var maxPct = 60;

    var grid = '';
    [0, 20, 40, 60].forEach(function (pct) {
      var py = bottom - (pct / maxPct) * chartH;
      grid += '<line x1="' + left + '" y1="' + py.toFixed(1) + '" x2="' + right + '" y2="' + py.toFixed(1) + '" stroke="' + GRID + '" stroke-width="1"/>';
      grid += '<text x="' + (left - 6) + '" y="' + (py + 5).toFixed(1) + '" text-anchor="end" font-size="15" fill="' + MUTED + '">' + pct + '%</text>';
    });

    var barW = chartW / bins.length;
    var bars = '';
    bins.forEach(function (b, idx) {
      var bh = (b.relFreq / maxPct) * chartH;
      var bx = left + idx * barW + 4;
      var bw = Math.max(18, barW - 8);
      var by = bottom - bh;
      bars += '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="4" fill="' + BLUE + '" opacity="0.86"/>';
      bars += '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (by - 6).toFixed(1) + '" text-anchor="middle" font-size="15" font-weight="700" fill="' + BLUE + '">' + b.relFreq + '%</text>';
      bars += '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (bottom + 20) + '" text-anchor="middle" font-size="15" fill="' + INK + '">' + b.start + '–' + b.end + '</text>';
    });

    return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-label="Biểu đồ tần số tương đối ghép nhóm">' +
      '<rect width="' + w + '" height="' + h + '" rx="10" fill="' + PAPER + '"/>' +
      grid +
      '<line x1="' + left + '" y1="' + bottom + '" x2="' + right + '" y2="' + bottom + '" stroke="' + INK + '" stroke-width="1.6"/>' +
      '<line x1="' + left + '" y1="' + bottom + '" x2="' + left + '" y2="' + (top - 8) + '" stroke="' + INK + '" stroke-width="1.6"/>' +
      bars +
      '<g class="bi-svg">' +
      '<text class="vi" x="190" y="22" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">Biểu đồ tần số tương đối ghép nhóm (n = 20)</text>' +
      '<text class="en en-swap" x="190" y="22" text-anchor="middle" font-size="15" font-weight="700" fill="' + INK + '">Grouped relative frequency chart (n = 20)</text>' +
      '</g></svg>';
  }

  function mount(el, ctx) {
    ui.addStyle('m9-fq-style', [
      '.m9fq-wrap{display:flex;flex-direction:column;gap:10px}',
      '.m9fq-ctrl{display:flex;flex-wrap:wrap;align-items:center;gap:8px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:10px 12px}',
      '.m9fq-btn{border:1px solid #cbd5e1;background:#fff;color:#1e293b;border-radius:8px;padding:5px 10px;font-size:14px;font-weight:600;cursor:pointer}',
      '.m9fq-btn.active{background:#2563eb;color:#fff;border-color:#2563eb}',
      '.m9fq-tbl{width:100%;border-collapse:collapse;font-size:14px;background:#fff}',
      '.m9fq-tbl th,.m9fq-tbl td{border:1px solid #cbd5e1;padding:6px 8px;text-align:center}',
      '.m9fq-tbl th{background:#f1f5f9;color:#1e293b}',
      '.m9fq-note{font-size:14px;color:#334155;background:#f0fdf4;border-left:4px solid #16a34a;padding:8px 10px;border-radius:6px}'
    ].join(''));

    var state = { width: 5 };
    var wrap = ui.h('div.m9fq-wrap');
    var ctrl = ui.h('div.m9fq-ctrl');
    var label = ui.h('span', { style: 'font-weight:700;font-size:15px;color:#1e293b' });
    var btns = ui.h('div', { style: 'display:flex;gap:6px;flex-wrap:wrap' });
    var svgHost = ui.h('div');
    var tblHost = ui.h('div');
    var note = ui.h('div.m9fq-note');

    function setWidth(w) {
      state.width = w;
      if (ctx && ctx.done) {
        if (w === 4) ctx.done('try-width-4');
        if (w === 10) ctx.done('try-width-10');
      }
      render();
    }

    function render() {
      ui.clear(label);
      label.appendChild(ui.bi({ vi: 'Độ rộng nhóm:', en: 'Bin width:' }, 'span'));
      ui.clear(btns);
      [4, 5, 10].forEach(function (w) {
        btns.appendChild(ui.h('button', {
          type: 'button',
          class: 'm9fq-btn' + (state.width === w ? ' active' : ''),
          onclick: function () { setWidth(w); }
        }, w + ' phút'));
      });

      var bins = groupCounts(SAMPLE_DATA, 10, state.width);
      svgHost.innerHTML = buildBarSvg(bins);

      ui.clear(tblHost);
      var tbl = ui.h('table.m9fq-tbl');
      var head = ui.h('tr', null, [
        ui.h('th', null, ui.bi({ vi: 'Nhóm [a; b)', en: 'Interval [a; b)' }, 'span')),
        ui.h('th', null, ui.bi({ vi: 'Tần số (nᵢ)', en: 'Freq (nᵢ)' }, 'span')),
        ui.h('th', null, ui.bi({ vi: 'Tần số tương đối', en: 'Rel. freq (%)' }, 'span'))
      ]);
      tbl.appendChild(head);
      var sumN = 0;
      var sumP = 0;
      bins.forEach(function (b) {
        sumN += b.count;
        sumP += b.relFreq;
        tbl.appendChild(ui.h('tr', null, [
          ui.h('td', { style: 'font-weight:600' }, b.label),
          ui.h('td', null, String(b.count)),
          ui.h('td', { style: 'font-weight:700;color:' + BLUE }, b.relFreq + '%')
        ]));
      });
      tbl.appendChild(ui.h('tr', { style: 'background:#f8fafc;font-weight:700' }, [
        ui.h('td', null, ui.bi({ vi: 'Tổng cộng', en: 'Total' }, 'span')),
        ui.h('td', null, String(sumN)),
        ui.h('td', { style: 'color:' + GREEN }, round1(sumP) + '%')
      ]));
      tblHost.appendChild(tbl);

      ui.clear(note);
      note.appendChild(ui.bi({
        vi: 'Quy ước nửa khoảng [a; b): giá trị biên như 15 hay 20 chỉ được đếm vào nhóm bắt đầu bằng nó, không bao giờ đếm hai lần. Tổng tần số tương đối luôn bằng 100%.',
        en: 'Half-open [a; b) rule: boundary values like 15 or 20 belong only to the bin starting at them, never counted twice. Relative frequencies always sum to 100%.'
      }, 'span'));
    }

    ctrl.appendChild(label);
    ctrl.appendChild(btns);
    wrap.appendChild(ctrl);
    wrap.appendChild(svgHost);
    wrap.appendChild(tblHost);
    wrap.appendChild(note);
    el.appendChild(wrap);
    render();
  }

  mount.model = model;
  KL.registerWidget('m9-frequency/group-data', mount);
})(typeof window !== 'undefined' ? window : globalThis);
