(function (root) {
  'use strict';
  var KL = root.KL;
  var ui = KL.ui;

  var PAPER = '#f8fafc';
  var INK = '#1e293b';
  var MUTED = '#64748b';
  var BLUE = '#2563eb';
  var ORANGE = '#ea580c';
  var GREEN = '#16a34a';
  var GRID = '#e2e8f0';

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function y(a, x) {
    return round2(a * x * x);
  }

  function tableValues(a, xs) {
    var list = xs || [-2, -1, 0, 1, 2];
    return list.map(function (xv) {
      return { x: xv, y: y(a, xv) };
    });
  }

  var model = {
    y: y,
    tableValues: tableValues
  };

  function fmtNum(n) {
    if (Object.is(n, -0) || n === 0) return '0';
    return String(round2(n)).replace('.', ',');
  }

  function buildParabolaSvg(a) {
    var w = 360;
    var h = 230;
    var cx = 180;
    var cy = 118;
    var sx = 46;
    var sy = 16;

    var gridLines = '';
    for (var gx = -3; gx <= 3; gx++) {
      var px = cx + gx * sx;
      gridLines += '<line x1="' + px + '" y1="18" x2="' + px + '" y2="216" stroke="' + GRID + '" stroke-width="1"/>';
    }
    for (var gy = -6; gy <= 6; gy += 2) {
      var py = cy - gy * sy;
      gridLines += '<line x1="28" y1="' + py + '" x2="332" y2="' + py + '" stroke="' + GRID + '" stroke-width="1"/>';
    }

    var pts = [];
    for (var i = -30; i <= 30; i++) {
      var xv = i * 0.1;
      var yv = a * xv * xv;
      if (yv > 6.4 || yv < -6.4) continue;
      var sxp = (cx + xv * sx).toFixed(1);
      var syp = (cy - yv * sy).toFixed(1);
      pts.push(sxp + ',' + syp);
    }

    var strokeColor = a > 0 ? BLUE : ORANGE;
    var dots = '';
    var sampleXs = [-2, -1, 0, 1, 2];
    sampleXs.forEach(function (xv) {
      var yv = a * xv * xv;
      if (yv <= 6.2 && yv >= -6.2) {
        var dx = (cx + xv * sx).toFixed(1);
        var dy = (cy - yv * sy).toFixed(1);
        dots += '<circle cx="' + dx + '" cy="' + dy + '" r="4.5" fill="' + strokeColor + '" stroke="' + PAPER + '" stroke-width="1.5"/>';
      }
    });

    var dirVi = a > 0 ? 'a > 0: nằm trên Ox' : 'a < 0: nằm dưới Ox';
    var dirEn = a > 0 ? 'a > 0: above Ox' : 'a < 0: below Ox';

    return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-label="Đồ thị hàm số y = ax²">' +
      '<rect x="0" y="0" width="' + w + '" height="' + h + '" rx="10" fill="' + PAPER + '"/>' +
      gridLines +
      '<line x1="28" y1="' + cy + '" x2="336" y2="' + cy + '" stroke="' + INK + '" stroke-width="1.6"/>' +
      '<line x1="' + cx + '" y1="216" x2="' + cx + '" y2="16" stroke="' + INK + '" stroke-width="1.6"/>' +
      '<polygon points="338,' + cy + ' 330,' + (cy - 4) + ' 330,' + (cy + 4) + '" fill="' + INK + '"/>' +
      '<polygon points="' + cx + ',12 ' + (cx - 4) + ',20 ' + (cx + 4) + ',20" fill="' + INK + '"/>' +
      '<text x="342" y="' + (cy + 5) + '" font-size="15" font-weight="700" fill="' + INK + '">x</text>' +
      '<text x="' + (cx + 10) + '" y="24" font-size="15" font-weight="700" fill="' + INK + '">y</text>' +
      '<text x="' + (cx - 16) + '" y="' + (cy + 17) + '" font-size="15" fill="' + MUTED + '">O</text>' +
      '<text x="' + (cx + sx - 4) + '" y="' + (cy + 17) + '" font-size="15" fill="' + MUTED + '">1</text>' +
      '<text x="' + (cx + 2 * sx - 4) + '" y="' + (cy + 17) + '" font-size="15" fill="' + MUTED + '">2</text>' +
      '<text x="' + (cx - sx - 10) + '" y="' + (cy + 17) + '" font-size="15" fill="' + MUTED + '">-1</text>' +
      '<text x="' + (cx - 2 * sx - 10) + '" y="' + (cy + 17) + '" font-size="15" fill="' + MUTED + '">-2</text>' +
      (pts.length > 1 ? '<polyline fill="none" stroke="' + strokeColor + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="' + pts.join(' ') + '"/>' : '') +
      dots +
      '<g class="bi-svg">' +
      '<text class="vi" x="14" y="24" font-size="15" font-weight="700" fill="' + strokeColor + '">y = ' + fmtNum(a) + 'x² (' + dirVi + ')</text>' +
      '<text class="en en-swap" x="14" y="24" font-size="15" font-weight="700" fill="' + strokeColor + '">y = ' + round2(a) + 'x² (' + dirEn + ')</text>' +
      '</g>' +
      '</svg>';
  }

  function mount(el, ctx) {
    ui.addStyle('m9-pb-style', [
      '.m9pb-wrap{display:flex;flex-direction:column;gap:10px}',
      '.m9pb-ctrl{display:flex;flex-wrap:wrap;align-items:center;gap:10px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:10px 12px}',
      '.m9pb-ctrl input[type=range]{flex:1;min-width:140px;accent-color:#2563eb}',
      '.m9pb-btns{display:flex;flex-wrap:wrap;gap:6px}',
      '.m9pb-btn{border:1px solid #cbd5e1;background:#fff;color:#1e293b;border-radius:8px;padding:5px 10px;font-size:14px;font-weight:600;cursor:pointer}',
      '.m9pb-btn.active{background:#2563eb;color:#fff;border-color:#2563eb}',
      '.m9pb-tbl{width:100%;border-collapse:collapse;font-size:14px;background:#fff;border-radius:8px;overflow:hidden}',
      '.m9pb-tbl th,.m9pb-tbl td{border:1px solid #cbd5e1;padding:6px 8px;text-align:center}',
      '.m9pb-tbl th{background:#f1f5f9;color:#1e293b}',
      '.m9pb-note{font-size:14px;color:#334155;background:#eff6ff;border-left:4px solid #2563eb;padding:8px 10px;border-radius:6px}'
    ].join(''));

    var aValues = [-2, -1, -0.5, 0.5, 1, 2];
    var state = { a: 1, sawNeg: false, sawNarrow: false, sawWide: false };

    var wrap = ui.h('div.m9pb-wrap');
    var ctrl = ui.h('div.m9pb-ctrl');
    var label = ui.h('span', { style: 'font-weight:700;color:#1e293b;font-size:15px' });
    var btns = ui.h('div.m9pb-btns');
    var svgHost = ui.h('div.m9pb-svg');
    var tblHost = ui.h('div');
    var note = ui.h('div.m9pb-note');

    function setA(val) {
      state.a = val;
      if (val < 0) {
        state.sawNeg = true;
        if (ctx && ctx.done) ctx.done('flip-sign');
      }
      if (Math.abs(val) >= 2) {
        state.sawNarrow = true;
      }
      if (Math.abs(val) <= 0.5) {
        state.sawWide = true;
      }
      if (state.sawNarrow && state.sawWide && ctx && ctx.done) {
        ctx.done('compare-width');
      }
      if (ctx && ctx.done && val !== 1) {
        ctx.done('check-symmetry');
      }
      render();
    }

    function render() {
      ui.clear(label);
      label.appendChild(ui.bi({ vi: 'Hệ số a = ' + fmtNum(state.a), en: 'Coefficient a = ' + state.a }, 'span'));

      ui.clear(btns);
      aValues.forEach(function (v) {
        var b = ui.h('button', {
          type: 'button',
          class: 'm9pb-btn' + (state.a === v ? ' active' : ''),
          onclick: function () { setA(v); }
        }, 'a = ' + fmtNum(v));
        btns.appendChild(b);
      });

      svgHost.innerHTML = buildParabolaSvg(state.a);

      ui.clear(tblHost);
      var rows = tableValues(state.a, [-2, -1, 0, 1, 2]);
      var tbl = ui.h('table.m9pb-tbl');
      var trX = ui.h('tr', null, [ui.h('th', null, 'x')]);
      var trY = ui.h('tr', null, [ui.h('th', null, 'y = ax²')]);
      rows.forEach(function (r) {
        trX.appendChild(ui.h('td', null, fmtNum(r.x)));
        trY.appendChild(ui.h('td', { style: 'font-weight:700;color:' + (state.a > 0 ? BLUE : ORANGE) }, fmtNum(r.y)));
      });
      tbl.appendChild(trX);
      tbl.appendChild(trY);
      tblHost.appendChild(tbl);

      ui.clear(note);
      var widthVi = Math.abs(state.a) >= 2 ? 'Nhánh hẹp hơn (dốc hơn) vì |a| lớn.' : (Math.abs(state.a) <= 0.5 ? 'Nhánh mở rộng hơn vì |a| nhỏ.' : 'Độ mở chuẩn (|a| = 1). Hai điểm (-x; y) và (x; y) luôn đối xứng qua Oy.');
      var widthEn = Math.abs(state.a) >= 2 ? 'Narrower (steeper) branches since |a| is large.' : (Math.abs(state.a) <= 0.5 ? 'Wider branches since |a| is small.' : 'Standard width (|a| = 1). Points (-x, y) and (x, y) are symmetric across Oy.');
      note.appendChild(ui.bi({ vi: widthVi, en: widthEn }, 'span'));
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
  KL.registerWidget('m9-parabola/drag-a', mount);
})(typeof window !== 'undefined' ? window : globalThis);
