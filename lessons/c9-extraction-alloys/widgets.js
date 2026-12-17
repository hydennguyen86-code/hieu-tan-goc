(function (root) {
  'use strict';
  var KL = root.KL;

  function method(metal) {
    var m = (metal || 'Al').trim();
    if (m === 'Na' || m === 'Ca' || m === 'Mg' || m === 'Al') {
      return {
        metal: m,
        group: { vi: 'Hoạt động mạnh', en: 'Highly active' },
        methodId: 'electrolysis',
        methodName: { vi: 'Điện phân nóng chảy', en: 'Molten electrolysis' },
        eq: m === 'Al' ? '2Al₂O₃ → 4Al + 3O₂ (đpnc, cryolite)' : 'Điện phân nóng chảy muối/oxide ' + m,
        ore: m === 'Al' ? { vi: 'Quặng bauxite (Al₂O₃)', en: 'Bauxite ore (Al₂O₃)' } : { vi: 'Hợp chất của ' + m, en: 'Compounds of ' + m },
        color: '#2563eb'
      };
    }
    if (m === 'Fe' || m === 'Zn') {
      return {
        metal: m,
        group: { vi: 'Hoạt động trung bình', en: 'Moderately active' },
        methodId: 'pyrometallurgy',
        methodName: { vi: 'Nhiệt luyện (dùng C, CO)', en: 'Pyrometallurgy (using C, CO)' },
        eq: m === 'Fe' ? 'Fe₂O₃ + 3CO → 2Fe + 3CO₂ (t°)' : '2ZnS + 3O₂ → 2ZnO + 2SO₂; ZnO + C → Zn + CO',
        ore: m === 'Fe' ? { vi: 'Quặng hematite (Fe₂O₃)', en: 'Hematite ore (Fe₂O₃)' } : { vi: 'Quặng sphalerite (ZnS)', en: 'Sphalerite ore (ZnS)' },
        color: '#d97706'
      };
    }
    return {
      metal: m,
      group: { vi: 'Hoạt động yếu', en: 'Low activity' },
      methodId: 'hydrometallurgy',
      methodName: { vi: 'Thuỷ luyện', en: 'Hydrometallurgy' },
      eq: 'Chuyển thành muối tan → dùng kim loại mạnh hơn đẩy ' + m,
      ore: { vi: 'Quặng / hạt đơn chất ' + m, en: 'Ore or native ' + m },
      color: '#0f766e'
    };
  }

  function metalExtractor(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var el = KL.svg.el;
    var metals = ['Al', 'Na', 'Fe', 'Zn', 'Ag'];
    var state = { metal: 'Al', seenGroups: {} };

    var wrap = h('div', { class: 'wk-wrap' });
    var btnRow = h('div', { class: 'wk-row' });
    var btns = {};
    metals.forEach(function (sym) {
      var b = h('button', { type: 'button', class: 'wk-btn' }, [bi({ vi: sym, en: sym }, 'span')]);
      b.addEventListener('click', function () {
        state.metal = sym;
        var info = method(sym);
        state.seenGroups[info.methodId] = true;
        render();
      });
      btns[sym] = b;
      btnRow.appendChild(b);
    });

    var svg = KL.svg.create(640, 240, { vi: 'Mô phỏng chọn phương pháp tách kim loại theo dãy hoạt động', en: 'Metal extraction method selector by activity series' });
    var readBox = h('div', { class: 'wk-msg' });
    wrap.appendChild(btnRow);
    wrap.appendChild(svg);
    wrap.appendChild(readBox);
    host.appendChild(wrap);

    function draw(info) {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      svg.innerHTML = '';
      svg.appendChild(el('rect', { x: 8, y: 8, width: 624, height: 224, rx: 14, fill: '#f8fafc', stroke: info.color, 'stroke-width': 3 }));
      svg.appendChild(el('rect', { x: 30, y: 34, width: 150, height: 172, rx: 12, fill: '#ffffff', stroke: info.color, 'stroke-width': 3 }));
      svg.appendChild(el('text', { x: 105, y: 112, 'text-anchor': 'middle', 'font-size': 44, 'font-weight': 800, fill: info.color, text: info.metal }));
      svg.appendChild(el('text', { x: 105, y: 162, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 600, fill: '#334155', text: info.methodId === 'electrolysis' ? 'Mạnh' : info.methodId === 'pyrometallurgy' ? 'TB' : 'Yếu' }));

      svg.appendChild(el('line', { x1: 192, y1: 120, x2: 244, y2: 120, stroke: '#334155', 'stroke-width': 5 }));
      svg.appendChild(el('polygon', { points: '250,120 234,110 234,130', fill: '#334155' }));

      svg.appendChild(el('rect', { x: 262, y: 34, width: 348, height: 172, rx: 12, fill: '#ffffff', stroke: info.color, 'stroke-width': 3 }));
      svg.appendChild(el('text', { x: 436, y: 100, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: info.color, text: info.methodName.vi }));
      svg.appendChild(el('text', { x: 436, y: 150, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 600, fill: '#475569', text: info.methodName.en }));
    }

    function render() {
      metals.forEach(function (sym) {
        btns[sym].classList.toggle('active', state.metal === sym);
      });
      var info = method(state.metal);
      draw(info);
      readBox.innerHTML = '';
      readBox.appendChild(bi({
        vi: info.metal + ' (' + info.group.vi + ') · ' + info.ore.vi + ' → ' + info.methodName.vi + ' · PT: ' + info.eq,
        en: info.metal + ' (' + info.group.en + ') · ' + info.ore.en + ' → ' + info.methodName.en + ' · Eq: ' + info.eq
      }, 'span'));
      if (state.seenGroups.electrolysis && state.seenGroups.pyrometallurgy) {
        if (ctx && ctx.done) ctx.done('c9ea-t1');
      }
      if (Object.keys(state.seenGroups).length >= 3) {
        if (ctx && ctx.done) ctx.done('c9ea-t2');
      }
    }

    state.seenGroups.electrolysis = true;
    render();
  }

  metalExtractor.model = { method: method };
  KL.registerWidget('c9-extraction-alloys/metal-extractor', metalExtractor);
})(typeof window !== 'undefined' ? window : globalThis);
