(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    BARKS: ['light', 'dark'],
    MOTHS: ['light', 'dark'],
    survive: function (barkColor, mothColor) {
      var bark = barkColor === 'dark' ? 'dark' : 'light';
      var moth = mothColor === 'dark' ? 'dark' : 'light';
      var camouflaged = bark === moth;
      return {
        barkColor: bark,
        mothColor: moth,
        camouflaged: camouflaged,
        outcome: camouflaged ? 'higher' : 'lower',
        dominantAfterGenerations: bark
      };
    }
  };

  function clearSvg(svg) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
  }

  function drawMoth(svg, cx, cy, isDark, strokeHi) {
    var fill = isDark ? '#334155' : '#f1f5f9';
    var stroke = strokeHi ? '#fbbf24' : (isDark ? '#94a3b8' : '#64748b');
    svg.appendChild(KL.svg.el('ellipse', {
      cx: cx - 14, cy: cy, rx: 14, ry: 9,
      fill: fill, stroke: stroke, 'stroke-width': strokeHi ? 2.5 : 1.5
    }));
    svg.appendChild(KL.svg.el('ellipse', {
      cx: cx + 14, cy: cy, rx: 14, ry: 9,
      fill: fill, stroke: stroke, 'stroke-width': strokeHi ? 2.5 : 1.5
    }));
    svg.appendChild(KL.svg.el('rect', {
      x: cx - 3, y: cy - 11, width: 6, height: 22, rx: 3,
      fill: isDark ? '#0f172a' : '#475569'
    }));
  }

  function mount(container, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var bark = 'light';
    var moth = 'light';
    var seenLightBark = true;
    var seenDarkBark = false;
    var seenMismatch = false;

    var rootEl = h('div', { className: 'wk-wrap' });
    var ctrl1 = h('div', { className: 'wk-controls' });
    var btnBarkLight = h('button', { className: 'wk-btn is-active', type: 'button' }, [
      bi({ vi: 'Vỏ cây sáng (sạch)', en: 'Light bark (clean)' }, 'span')
    ]);
    var btnBarkDark = h('button', { className: 'wk-btn', type: 'button' }, [
      bi({ vi: 'Vỏ cây sẫm (khói bụi)', en: 'Dark bark (soot)' }, 'span')
    ]);
    ctrl1.appendChild(btnBarkLight);
    ctrl1.appendChild(btnBarkDark);

    var ctrl2 = h('div', { className: 'wk-controls' });
    var btnMothLight = h('button', { className: 'wk-btn is-active', type: 'button' }, [
      bi({ vi: 'Theo dõi bướm sáng', en: 'Track light moth' }, 'span')
    ]);
    var btnMothDark = h('button', { className: 'wk-btn', type: 'button' }, [
      bi({ vi: 'Theo dõi bướm sẫm', en: 'Track dark moth' }, 'span')
    ]);
    ctrl2.appendChild(btnMothLight);
    ctrl2.appendChild(btnMothDark);

    var svg = KL.svg.create(400, 220, {
      alt: {
        vi: 'Minh hoạ chọn lọc tự nhiên ở bướm Biston betularia trên vỏ cây sáng và sẫm',
        en: 'Illustrative natural selection of peppered moths on light and dark tree bark'
      }
    });
    var msg = h('div', { className: 'wk-msg' });

    rootEl.appendChild(ctrl1);
    rootEl.appendChild(ctrl2);
    rootEl.appendChild(svg);
    rootEl.appendChild(msg);
    container.appendChild(rootEl);

    function render() {
      clearSvg(svg);
      var res = model.survive(bark, moth);
      var barkFill = bark === 'dark' ? '#1e293b' : '#cbd5e1';
      var titleFill = bark === 'dark' ? '#f8fafc' : '#0f172a';

      svg.appendChild(KL.svg.el('rect', {
        x: 6, y: 6, width: 388, height: 208, rx: 12,
        fill: barkFill, stroke: '#475569', 'stroke-width': 2
      }));

      svg.appendChild(KL.svg.biText(200, 32, {
        vi: bark === 'dark' ? 'Vỏ bạch dương sẫm (minh hoạ)' : 'Vỏ bạch dương sáng (minh hoạ)',
        en: bark === 'dark' ? 'Dark birch bark (illustrative)' : 'Light birch bark (illustrative)'
      }, { size: 19, anchor: 'middle', fill: titleFill, bold: true }));

      drawMoth(svg, 115, 96, false, moth === 'light');
      drawMoth(svg, 285, 96, true, moth === 'dark');

      svg.appendChild(KL.svg.el('rect', {
        x: 22, y: 132, width: 356, height: 70, rx: 10,
        fill: res.camouflaged ? '#064e3b' : '#450a0a',
        stroke: res.camouflaged ? '#34d399' : '#f87171',
        'stroke-width': 2
      }));
      svg.appendChild(KL.svg.biText(200, 160, {
        vi: res.camouflaged ? 'Nguỵ trang tốt: sống sót cao hơn' : 'Dễ bị chim ăn: sống sót thấp hơn',
        en: res.camouflaged ? 'Camouflaged: higher survival' : 'Spotted by birds: lower survival'
      }, { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }));

      msg.innerHTML = '';
      msg.appendChild(bi({
        vi: res.camouflaged
          ? 'Bướm trùng màu vỏ cây ít bị chim phát hiện nên sinh sản nhiều hơn; qua nhiều thế hệ, dạng này chiếm ưu thế (minh hoạ chọn lọc tự nhiên).'
          : 'Bướm lệch màu vỏ cây dễ bị chim ăn thịt nên sống sót thấp hơn; bướm trùng màu vỏ cây dần chiếm ưu thế qua các thế hệ.',
        en: res.camouflaged
          ? 'Moths matching the bark hide from birds and reproduce more; over generations, this form dominates (illustrative natural selection).'
          : 'Moths contrasting with the bark are eaten more often; bark-matching moths gradually dominate over generations.'
      }, 'span'));

      if (ctx && ctx.completeTask) {
        if (seenLightBark && seenDarkBark) ctx.completeTask('b9ev-t1');
        if (seenMismatch) ctx.completeTask('b9ev-t2');
        if (bark === 'dark' && moth === 'dark') ctx.completeTask('b9ev-t3');
      }
    }

    function updateBtns() {
      btnBarkLight.className = 'wk-btn' + (bark === 'light' ? ' is-active' : '');
      btnBarkDark.className = 'wk-btn' + (bark === 'dark' ? ' is-active' : '');
      btnMothLight.className = 'wk-btn' + (moth === 'light' ? ' is-active' : '');
      btnMothDark.className = 'wk-btn' + (moth === 'dark' ? ' is-active' : '');
    }

    btnBarkLight.addEventListener('click', function () {
      bark = 'light';
      seenLightBark = true;
      if (bark !== moth) seenMismatch = true;
      updateBtns();
      render();
    });
    btnBarkDark.addEventListener('click', function () {
      bark = 'dark';
      seenDarkBark = true;
      if (bark !== moth) seenMismatch = true;
      updateBtns();
      render();
    });
    btnMothLight.addEventListener('click', function () {
      moth = 'light';
      if (bark !== moth) seenMismatch = true;
      updateBtns();
      render();
    });
    btnMothDark.addEventListener('click', function () {
      moth = 'dark';
      if (bark !== moth) seenMismatch = true;
      updateBtns();
      render();
    });

    render();
  }

  mount.model = model;
  KL.registerWidget('b9-evolution/moth-bark', mount);
})(typeof window !== 'undefined' ? window : globalThis);
