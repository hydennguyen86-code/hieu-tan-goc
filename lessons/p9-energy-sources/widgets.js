(function (root) {
  'use strict';
  var KL = root.KL;

  function suggest(site) {
    var s = site || 'sunny';
    if (s === 'sunny') {
      return {
        id: 'solar',
        name: { vi: 'Điện mặt trời', en: 'Solar power' },
        pro: { vi: 'Sẵn có, không ồn, không thải khí nhà kính', en: 'Abundant, quiet, zero greenhouse gas emissions' },
        con: { vi: 'Pin giá cao, cần diện tích lớn, rác thải sau ~25 năm', en: 'High panel cost, large area, waste after ~25 years' },
        color: '#d97706'
      };
    }
    if (s === 'windy') {
      return {
        id: 'wind',
        name: { vi: 'Điện gió', en: 'Wind power' },
        pro: { vi: 'Sạch, gió ngoài khơi ổn định và mạnh hơn đất liền', en: 'Clean; offshore wind is steadier and stronger' },
        con: { vi: 'Đầu tư cao, gây ồn, ảnh hưởng chim di cư và dơi', en: 'High setup cost, noise, impacts migrating birds/bats' },
        color: '#0284c7'
      };
    }
    if (s === 'river') {
      return {
        id: 'hydro',
        name: { vi: 'Thuỷ điện (dòng sông)', en: 'Hydropower (river)' },
        pro: { vi: 'Dòng nước được mưa bổ sung thường xuyên, ít ô nhiễm khí', en: 'Replenished by rain, low air pollution' },
        con: { vi: 'Đập làm ngập thượng nguồn, cản động vật, mất rừng', en: 'Dams flood upstream, block wildlife, reduce forest' },
        color: '#2563eb'
      };
    }
    return {
      id: 'wave',
      name: { vi: 'Điện sóng biển', en: 'Ocean wave power' },
      pro: { vi: 'Dồi dào ở vùng biển gió mạnh, không tạo chất thải', en: 'Abundant on windy coasts, produces no waste' },
      con: { vi: 'Đầu tư cao, phụ thuộc mùa, cản giao thông biển', en: 'High cost, seasonal, affects marine traffic' },
      color: '#0f766e'
    };
  }

  function villagePower(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var el = KL.svg.el;
    var state = { site: 'sunny', seen: {} };

    var wrap = h('div', { class: 'wk-wrap' });
    var btnRow = h('div', { class: 'wk-row' });
    var sites = [
      { id: 'sunny', vi: 'Nắng nhiều', en: 'Sunny plateau' },
      { id: 'windy', vi: 'Gió mạnh', en: 'Windy coast' },
      { id: 'river', vi: 'Sông dốc', en: 'Steep river' },
      { id: 'wave', vi: 'Sóng lớn', en: 'Big waves' }
    ];
    var btns = {};
    sites.forEach(function (st) {
      var b = h('button', { type: 'button', class: 'wk-btn' }, [bi({ vi: st.vi, en: st.en }, 'span')]);
      b.addEventListener('click', function () {
        state.site = st.id;
        state.seen[st.id] = true;
        render();
      });
      btns[st.id] = b;
      btnRow.appendChild(b);
    });

    var svg = KL.svg.create(640, 240, { vi: 'Mô phỏng chọn nguồn năng lượng tái tạo theo địa hình', en: 'Renewable energy selector by terrain' });
    var readBox = h('div', { class: 'wk-msg' });
    wrap.appendChild(btnRow);
    wrap.appendChild(svg);
    wrap.appendChild(readBox);
    host.appendChild(wrap);

    function drawScene(info) {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      svg.innerHTML = '';
      svg.appendChild(el('rect', { x: 8, y: 8, width: 624, height: 224, rx: 14, fill: '#f8fafc', stroke: info.color, 'stroke-width': 3 }));

      if (state.site === 'sunny') {
        svg.appendChild(el('circle', { cx: 120, cy: 86, r: 36, fill: '#fbbf24', stroke: '#d97706', 'stroke-width': 4 }));
        svg.appendChild(el('rect', { x: 240, y: 120, width: 160, height: 74, rx: 8, fill: '#1d4ed8', stroke: '#0f172a', 'stroke-width': 3 }));
        svg.appendChild(el('line', { x1: 240, y1: 157, x2: 400, y2: 157, stroke: '#93c5fd', 'stroke-width': 3 }));
        svg.appendChild(el('line', { x1: 320, y1: 120, x2: 320, y2: 194, stroke: '#93c5fd', 'stroke-width': 3 }));
      } else if (state.site === 'windy') {
        svg.appendChild(el('line', { x1: 200, y1: 196, x2: 200, y2: 92, stroke: '#334155', 'stroke-width': 8 }));
        svg.appendChild(el('line', { x1: 200, y1: 92, x2: 200, y2: 36, stroke: '#0284c7', 'stroke-width': 6 }));
        svg.appendChild(el('line', { x1: 200, y1: 92, x2: 252, y2: 122, stroke: '#0284c7', 'stroke-width': 6 }));
        svg.appendChild(el('line', { x1: 200, y1: 92, x2: 148, y2: 122, stroke: '#0284c7', 'stroke-width': 6 }));
        svg.appendChild(el('circle', { cx: 200, cy: 92, r: 9, fill: '#0f172a' }));
      } else if (state.site === 'river') {
        svg.appendChild(el('rect', { x: 60, y: 70, width: 150, height: 126, fill: '#93c5fd', stroke: '#2563eb', 'stroke-width': 3 }));
        svg.appendChild(el('rect', { x: 210, y: 56, width: 34, height: 140, fill: '#64748b', stroke: '#0f172a', 'stroke-width': 3 }));
        svg.appendChild(el('path', { d: 'M244,142 Q300,150 360,190 L244,196 Z', fill: '#3b82f6' }));
      } else {
        svg.appendChild(el('path', { d: 'M40,150 Q100,100 160,150 T280,150 T400,150 L400,204 L40,204 Z', fill: '#5eead4', stroke: '#0f766e', 'stroke-width': 4 }));
        svg.appendChild(el('rect', { x: 185, y: 100, width: 54, height: 34, rx: 8, fill: '#f59e0b', stroke: '#0f172a', 'stroke-width': 3 }));
      }

      svg.appendChild(el('text', {
        x: 495, y: 104, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: info.color,
        text: info.name.vi
      }));
      svg.appendChild(el('text', {
        x: 495, y: 148, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 600, fill: '#334155',
        text: info.name.en
      }));
    }

    function render() {
      sites.forEach(function (st) {
        btns[st.id].classList.toggle('active', state.site === st.id);
      });
      var info = suggest(state.site);
      drawScene(info);
      readBox.innerHTML = '';
      readBox.appendChild(bi({
        vi: 'Gợi ý: ' + info.name.vi + ' — Ưu: ' + info.pro.vi + '. Nhược: ' + info.con.vi + '.',
        en: 'Suggested: ' + info.name.en + ' — Pro: ' + info.pro.en + '. Con: ' + info.con.en + '.'
      }, 'span'));
      if (state.seen.sunny || state.seen.windy) {
        if (ctx && ctx.done) ctx.done('p9es-t1');
      }
      if (Object.keys(state.seen).length >= 3) {
        if (ctx && ctx.done) ctx.done('p9es-t2');
      }
    }

    state.seen.sunny = true;
    render();
  }

  villagePower.model = { suggest: suggest };
  KL.registerWidget('p9-energy-sources/village-power', villagePower);
})(typeof window !== 'undefined' ? window : globalThis);
