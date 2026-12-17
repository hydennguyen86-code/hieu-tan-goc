(function (root) {
  'use strict';

  var KL = root.KL;
  var TRUE_F = 100; // mm (thấu kính hội tụ mẫu trên giá quang học ảo)

  function focal(d, d2) {
    var dNum = Number(d);
    var d2Num = Number(d2);
    if (!(dNum > 0) || !(d2Num > 0)) {
      return { f: 0, symF: 0, sharpD2: Infinity, blur: 1, isSharp: false, isSymmetrical: false, magnification: 0 };
    }
    var fThin = (dNum * d2Num) / (dNum + d2Num);
    var symF = (dNum + d2Num) / 4;
    var sharpD2 = dNum > TRUE_F ? (dNum * TRUE_F) / (dNum - TRUE_F) : Infinity;
    var diff = isFinite(sharpD2) ? Math.abs(d2Num - sharpD2) : 999;
    var blur = Math.min(1, diff / 45);
    var isSharp = diff <= 6;
    var isSymmetrical = isSharp && Math.abs(dNum - d2Num) <= 10;
    var magnification = isFinite(sharpD2) ? sharpD2 / dNum : 0;
    return {
      f: Math.round(fThin * 10) / 10,
      symF: Math.round(symF * 10) / 10,
      sharpD2: isFinite(sharpD2) ? Math.round(sharpD2 * 10) / 10 : Infinity,
      blur: Math.round(blur * 100) / 100,
      isSharp: isSharp,
      isSymmetrical: isSymmetrical,
      magnification: Math.round(magnification * 100) / 100
    };
  }

  function meanFocal(trials) {
    if (!trials || !trials.length) {
      return { count: 0, meanD: 0, meanD2: 0, meanF: 0 };
    }
    var sumD = 0;
    var sumD2 = 0;
    for (var i = 0; i < trials.length; i++) {
      sumD += Number(trials[i].d);
      sumD2 += Number(trials[i].d2);
    }
    var n = trials.length;
    var meanD = sumD / n;
    var meanD2 = sumD2 / n;
    var meanF = (meanD + meanD2) / 4;
    return {
      count: n,
      meanD: Math.round(meanD * 10) / 10,
      meanD2: Math.round(meanD2 * 10) / 10,
      meanF: Math.round(meanF * 10) / 10
    };
  }

  function opticalBenchWidget(container, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, svgApi = KL.svg, el = svgApi.el;
    var state = { d: 160, d2: 160, trials: [] };

    var wrap = h('div', { class: 'wk-wrap' });
    var svg = svgApi.create(400, 210, {
      alt: { vi: 'Giá quang học ảo đo tiêu cự thấu kính hội tụ', en: 'Virtual optical bench measuring lens focal length' }
    });
    wrap.appendChild(svg);

    var controls = h('div', { style: 'display:flex;flex-direction:column;gap:8px;margin-top:10px;' });

    var valD = h('strong', {}, [String(state.d)]);
    var sliderD = h('input', { type: 'range', min: '120', max: '300', step: '5', value: String(state.d), style: 'width:100%;' });
    var rowD = h('div', {}, [
      h('label', { style: 'display:block;font-weight:600;' }, [
        bi({ vi: 'Khoảng cách vật d (mm): ', en: 'Object distance d (mm): ' }, 'span'),
        valD
      ]),
      sliderD
    ]);

    var valD2 = h('strong', {}, [String(state.d2)]);
    var sliderD2 = h('input', { type: 'range', min: '120', max: '300', step: '5', value: String(state.d2), style: 'width:100%;' });
    var rowD2 = h('div', {}, [
      h('label', { style: 'display:block;font-weight:600;' }, [
        bi({ vi: 'Khoảng cách màn d\' (mm): ', en: 'Screen distance d\' (mm): ' }, 'span'),
        valD2
      ]),
      sliderD2
    ]);

    var btnRow = h('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' });
    var btnSym = h('button', { type: 'button', class: 'btn btn-ghost' }, [
      bi({ vi: 'Đặt d = d\'', en: 'Set d = d\'' }, 'span')
    ]);
    var btnRecord = h('button', { type: 'button', class: 'btn btn-primary' }, [
      bi({ vi: 'Ghi lần đo', en: 'Record trial' }, 'span')
    ]);
    var btnReset = h('button', { type: 'button', class: 'btn btn-ghost' }, [
      bi({ vi: 'Xoá bảng', en: 'Reset table' }, 'span')
    ]);
    btnRow.appendChild(btnSym);
    btnRow.appendChild(btnRecord);
    btnRow.appendChild(btnReset);

    controls.appendChild(rowD);
    controls.appendChild(rowD2);
    controls.appendChild(btnRow);

    var statusBox = h('div', { style: 'margin-top:8px;font-weight:600;' });
    var tableBox = h('div', { style: 'margin-top:6px;font-size:0.95em;' });

    wrap.appendChild(controls);
    wrap.appendChild(statusBox);
    wrap.appendChild(tableBox);
    container.appendChild(wrap);

    function clearEl(node) {
      while (node.firstChild) node.removeChild(node.firstChild);
    }

    function render() {
      var res = focal(state.d, state.d2);
      valD.textContent = String(state.d);
      valD2.textContent = String(state.d2);

      clearEl(svg);
      svg.appendChild(el('rect', { x: 6, y: 6, width: 388, height: 198, rx: 12, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      svg.appendChild(el('rect', { x: 20, y: 156, width: 360, height: 12, rx: 4, fill: '#64748b' }));
      svg.appendChild(el('line', { x1: 24, y1: 108, x2: 376, y2: 108, stroke: '#94a3b8', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }));

      var lensX = 200;
      var scale = 0.5;
      var objX = Math.max(36, lensX - state.d * scale);
      var scrX = Math.min(364, lensX + state.d2 * scale);

      svg.appendChild(el('ellipse', { cx: lensX, cy: 108, rx: 9, ry: 38, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 2.5 }));
      svg.appendChild(el('text', { x: lensX, y: 60, 'text-anchor': 'middle', 'font-size': 19, 'font-weight': 700, fill: '#0369a1', text: 'O' }));

      svg.appendChild(el('line', { x1: objX, y1: 108, x2: objX, y2: 72, stroke: '#ea580c', 'stroke-width': 4 }));
      svg.appendChild(el('text', { x: objX, y: 64, 'text-anchor': 'middle', 'font-size': 19, 'font-weight': 700, fill: '#c2410c', text: 'F' }));

      svg.appendChild(el('rect', { x: scrX - 4, y: 66, width: 8, height: 84, rx: 2, fill: '#e2e8f0', stroke: '#334155', 'stroke-width': 2 }));
      var imgColor = res.isSymmetrical ? '#059669' : (res.isSharp ? '#0284c7' : '#94a3b8');
      var imgOpacity = res.isSharp ? 1 : Math.max(0.25, 1 - res.blur * 0.7);
      var imgH = Math.min(44, Math.max(16, Math.round(36 * (res.magnification || 1))));
      svg.appendChild(el('line', { x1: scrX, y1: 108, x2: scrX, y2: 108 + imgH, stroke: imgColor, 'stroke-width': res.isSharp ? 4 : 7, opacity: imgOpacity }));

      svg.appendChild(el('line', { x1: objX, y1: 72, x2: lensX, y2: 72, stroke: '#f59e0b', 'stroke-width': 2 }));
      svg.appendChild(el('line', { x1: lensX, y1: 72, x2: scrX, y2: 108 + imgH, stroke: '#f59e0b', 'stroke-width': 2, opacity: imgOpacity }));
      svg.appendChild(el('line', { x1: objX, y1: 72, x2: scrX, y2: 108 + imgH, stroke: '#0ea5e9', 'stroke-width': 1.8, opacity: imgOpacity }));

      svg.appendChild(el('text', { x: Math.round((objX + lensX) / 2), y: 194, 'text-anchor': 'middle', 'font-size': 19, fill: '#334155', text: 'd=' + state.d }));
      svg.appendChild(el('text', { x: Math.round((lensX + scrX) / 2), y: 194, 'text-anchor': 'middle', 'font-size': 19, fill: '#334155', text: 'd\'=' + state.d2 }));

      var badgeVi = res.isSymmetrical ? 'Rõ nét · h\' = h' : (res.isSharp ? 'Rõ nét · h\' ≠ h' : 'Ảnh mờ');
      var badgeEn = res.isSymmetrical ? 'Sharp · h\' = h' : (res.isSharp ? 'Sharp · h\' ≠ h' : 'Blurry');
      var badgeFill = res.isSymmetrical ? '#047857' : (res.isSharp ? '#0369a1' : '#b45309');
      svg.appendChild(svgApi.biText(200, 30, { vi: badgeVi, en: badgeEn }, { size: 19, weight: 700, fill: badgeFill }));

      clearEl(statusBox);
      if (res.isSymmetrical) {
        statusBox.appendChild(bi({
          vi: 'Đạt vị trí đối xứng! Ảnh chữ F rõ nét, h\' = h. Tính nhanh: (d + d\') / 4 = ' + res.symF + ' mm.',
          en: 'Symmetrical position reached! Sharp F image, h\' = h. Quick check: (d + d\') / 4 = ' + res.symF + ' mm.'
        }, 'span'));
      } else if (res.isSharp) {
        statusBox.appendChild(bi({
          vi: 'Ảnh rõ nét nhưng d ≠ d\' (h\' ≠ h). Chỉnh d = d\' để đo theo phương pháp đối xứng.',
          en: 'Sharp image, but d ≠ d\' (h\' ≠ h). Set d = d\' for the symmetrical method.'
        }, 'span'));
      } else {
        statusBox.appendChild(bi({
          vi: 'Ảnh đang mờ nhoè trên màn. Dịch đồng thời vật và màn ra xa dần cho đến khi ảnh rõ nét.',
          en: 'Image is blurry on the screen. Move object and screen outward equally until it turns sharp.'
        }, 'span'));
      }

      clearEl(tableBox);
      var stats = meanFocal(state.trials);
      if (stats.count === 0) {
        tableBox.appendChild(bi({
          vi: 'Bảng đo (0/3 lần): chỉnh ảnh rõ nét đối xứng rồi bấm "Ghi lần đo".',
          en: 'Trial table (0/3): focus a symmetrical sharp image and click "Record trial".'
        }, 'span'));
      } else {
        tableBox.appendChild(bi({
          vi: 'Đã ghi ' + stats.count + '/3 lần · d̄ = ' + stats.meanD + ' mm · d̄\' = ' + stats.meanD2 + ' mm · f̄ = ' + stats.meanF + ' mm.',
          en: 'Recorded ' + stats.count + '/3 · d̄ = ' + stats.meanD + ' mm · d̄\' = ' + stats.meanD2 + ' mm · f̄ = ' + stats.meanF + ' mm.'
        }, 'span'));
      }
    }

    sliderD.addEventListener('input', function () {
      state.d = Number(sliderD.value);
      render();
    });
    sliderD2.addEventListener('input', function () {
      state.d2 = Number(sliderD2.value);
      render();
    });
    btnSym.addEventListener('click', function () {
      state.d2 = state.d;
      sliderD2.value = String(state.d2);
      render();
    });
    btnRecord.addEventListener('click', function () {
      var res = focal(state.d, state.d2);
      if (res.isSymmetrical && state.trials.length < 3) {
        state.trials.push({ d: state.d, d2: state.d2 });
        if (ctx && ctx.done) ctx.done('p9lf-t2');
      }
      render();
    });
    btnReset.addEventListener('click', function () {
      state.trials = [];
      render();
    });

    render();
  }

  opticalBenchWidget.model = {
    TRUE_F: TRUE_F,
    focal: focal,
    meanFocal: meanFocal
  };

  KL.registerWidget('p9-lab-focal-length/optical-bench', opticalBenchWidget);
})(typeof window === 'undefined' ? globalThis : window);
