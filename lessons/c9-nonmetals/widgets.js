(function (root) {
  'use strict';
  var KL = root.KL;

  var ELEMENTS = {
    Fe: { metal: true, state: { vi: 'Rắn', en: 'Solid' }, note: { vi: 'Dẫn điện tốt, nhường e tạo ion dương, tạo oxide base.', en: 'Conducts well, loses e⁻ to form cations, forms basic oxide.' } },
    Cu: { metal: true, state: { vi: 'Rắn', en: 'Solid' }, note: { vi: 'Dẫn điện và dẫn nhiệt rất tốt, có ánh kim.', en: 'Excellent conductor of electricity and heat, metallic lustre.' } },
    Mg: { metal: true, state: { vi: 'Rắn', en: 'Solid' }, note: { vi: 'Cháy trong O₂ tạo oxide base MgO.', en: 'Burns in O₂ to form basic oxide MgO.' } },
    Na: { metal: true, state: { vi: 'Rắn', en: 'Solid' }, note: { vi: 'Nhường 1e tạo ion dương Na⁺ khi gặp Cl₂.', en: 'Loses 1e⁻ to form Na⁺ cation when reacting with Cl₂.' } },
    C:  { metal: false, state: { vi: 'Rắn', en: 'Solid' }, note: { vi: 'Phi kim rắn (than chì dẫn điện yếu; than hoạt tính hấp phụ).', en: 'Solid non-metal (graphite conducts weakly; activated carbon adsorbs).' } },
    S:  { metal: false, state: { vi: 'Rắn', en: 'Solid' }, note: { vi: 'Phi kim rắn, không dẫn điện, cháy tạo oxide acid SO₂.', en: 'Solid non-metal, non-conductor, burns to acidic oxide SO₂.' } },
    Cl: { metal: false, state: { vi: 'Khí', en: 'Gas' }, note: { vi: 'Phi kim khí, nhận 1e tạo ion âm Cl⁻, dùng khử trùng nước.', en: 'Gaseous non-metal, gains 1e⁻ to form Cl⁻, disinfects water.' } },
    Br: { metal: false, state: { vi: 'Lỏng', en: 'Liquid' }, note: { vi: 'Phi kim ở thể lỏng ở nhiệt độ thường, không dẫn điện.', en: 'Liquid non-metal at room temperature, does not conduct.' } }
  };

  function isMetal(el) {
    var item = ELEMENTS[el];
    return !!(item && item.metal);
  }

  function elementSorter(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var svgEl = KL.svg.el;
    var order = ['C', 'Fe', 'Cl', 'Mg', 'S', 'Br', 'Cu', 'Na'];
    var state = { idx: 0, picked: null, correctCount: 0 };

    var wrap = h('div', { class: 'wk-wrap' });
    var btnRow = h('div', { class: 'wk-row' });
    var btnMetal = h('button', { type: 'button', class: 'wk-btn' }, [bi({ vi: 'Kim loại', en: 'Metal' }, 'span')]);
    var btnNon = h('button', { type: 'button', class: 'wk-btn' }, [bi({ vi: 'Phi kim', en: 'Non-metal' }, 'span')]);
    var btnNext = h('button', { type: 'button', class: 'wk-btn' }, [bi({ vi: 'Nguyên tố tiếp', en: 'Next element' }, 'span')]);
    btnRow.appendChild(btnMetal);
    btnRow.appendChild(btnNon);
    btnRow.appendChild(btnNext);

    var svg = KL.svg.create(640, 240, { vi: 'Trò chơi phân loại kim loại và phi kim', en: 'Metal vs non-metal sorter' });
    var readBox = h('div', { class: 'wk-msg' });
    wrap.appendChild(btnRow);
    wrap.appendChild(svg);
    wrap.appendChild(readBox);
    host.appendChild(wrap);

    function choose(asMetal) {
      var sym = order[state.idx];
      var ok = isMetal(sym) === asMetal;
      state.picked = { asMetal: asMetal, ok: ok };
      if (ok) state.correctCount += 1;
      render();
    }

    btnMetal.addEventListener('click', function () { choose(true); });
    btnNon.addEventListener('click', function () { choose(false); });
    btnNext.addEventListener('click', function () {
      state.idx = (state.idx + 1) % order.length;
      state.picked = null;
      render();
    });

    function render() {
      var sym = order[state.idx];
      var info = ELEMENTS[sym];
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      svg.innerHTML = '';

      svg.appendChild(svgEl('rect', { x: 8, y: 8, width: 624, height: 224, rx: 14, fill: '#f8fafc', stroke: '#2563eb', 'stroke-width': 3 }));
      svg.appendChild(svgEl('rect', { x: 30, y: 36, width: 170, height: 168, rx: 12, fill: '#eff6ff', stroke: '#2563eb', 'stroke-width': 3 }));
      svg.appendChild(svgEl('text', { x: 115, y: 120, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: '#1e40af', text: 'Kim loại' }));

      svg.appendChild(svgEl('rect', { x: 440, y: 36, width: 170, height: 168, rx: 12, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 3 }));
      svg.appendChild(svgEl('text', { x: 525, y: 120, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: '#92400e', text: 'Phi kim' }));

      var cardX = 240;
      if (state.picked && state.picked.ok) cardX = info.metal ? 35 : 445;
      svg.appendChild(svgEl('rect', { x: cardX, y: 52, width: 160, height: 136, rx: 14, fill: '#ffffff', stroke: state.picked ? (state.picked.ok ? '#16a34a' : '#dc2626') : '#334155', 'stroke-width': 4 }));
      svg.appendChild(svgEl('text', { x: cardX + 80, y: 118, 'text-anchor': 'middle', 'font-size': 44, 'font-weight': 800, fill: '#0f172a', text: sym }));
      svg.appendChild(svgEl('text', { x: cardX + 80, y: 162, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 600, fill: '#475569', text: info.state.vi }));

      readBox.innerHTML = '';
      if (!state.picked) {
        readBox.appendChild(bi({
          vi: 'Nguyên tố ' + sym + ' (thể ' + info.state.vi.toLowerCase() + ' ở nhiệt độ thường): bấm chọn Kim loại hay Phi kim.',
          en: 'Element ' + sym + ' (' + info.state.en.toLowerCase() + ' at room temperature): classify as Metal or Non-metal.'
        }, 'span'));
      } else {
        readBox.appendChild(bi({
          vi: (state.picked.ok ? 'Đúng! ' : 'Chưa đúng! ') + sym + ' là ' + (info.metal ? 'kim loại' : 'phi kim') + ': ' + info.note.vi,
          en: (state.picked.ok ? 'Correct! ' : 'Not quite! ') + sym + ' is a ' + (info.metal ? 'metal' : 'non-metal') + ': ' + info.note.en
        }, 'span'));
      }

      if (state.correctCount >= 1) {
        if (ctx && ctx.done) ctx.done('c9nm-t1');
      }
      if (state.correctCount >= 3) {
        if (ctx && ctx.done) ctx.done('c9nm-t2');
      }
    }

    render();
  }

  elementSorter.model = { isMetal: isMetal, ELEMENTS: ELEMENTS };
  KL.registerWidget('c9-nonmetals/element-sorter', elementSorter);
})(typeof window !== 'undefined' ? window : globalThis);
