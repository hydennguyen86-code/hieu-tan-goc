/* p6-star-north/widgets.js — Interactive northern sky & fist-angle lab.
 * Task 1 (predict-fists): predict Polaris height in fists (~10 deg/fist) at Ha Noi (~21 deg N) before revealing angle.
 * Task 2 (rotate-sky): slide night time (20:00 -> 04:00) to watch Big Dipper rotate around nearly fixed Polaris.
 * Rule 70: Pointer line from Merak passes strictly through Dubhe's center to Polaris with exact 5x distance ratio.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var CITIES = {
    hanoi: { id: 'hanoi', vi: 'Hà Nội', en: 'Ha Noi', lat: 21 },
    hue: { id: 'hue', vi: 'Huế', en: 'Hue', lat: 16 },
    hcm: { id: 'hcm', vi: 'TP.HCM', en: 'HCMC', lat: 11 },
    camau: { id: 'camau', vi: 'Cà Mau', en: 'Ca Mau', lat: 9 }
  };

  /* 7 Big Dipper stars in polar offsets (radius px, base angle deg) around Polaris.
   * Dubhe (r=65, deg=-22) and Merak (r=78, deg=-22) are strictly collinear with Polaris (r=0):
   * dist(Merak, Dubhe) = 13 px, dist(Dubhe, Polaris) = 65 px -> exact 5.0x ratio! */
  var DIPPER_POLAR = [
    { r: 65, deg: -22 }, /* 0: Dubhe (pointer 2) */
    { r: 78, deg: -22 }, /* 1: Merak (pointer 1) */
    { r: 82, deg: -10 }, /* 2: Phecda */
    { r: 69, deg: -8 },  /* 3: Megrez */
    { r: 76, deg: 5 },   /* 4: Alioth */
    { r: 85, deg: 17 },  /* 5: Mizar */
    { r: 96, deg: 28 }   /* 6: Alkaid */
  ];

  var model = {
    CITIES: CITIES,
    FIST_DEG: 10,
    fistsForLat: function (latDeg) {
      return Math.round(latDeg / 10);
    },
    starPositions: function (cx, cy, hoursElapsed) {
      /* Sky rotates counter-clockwise around Polaris as Earth spins */
      var rot = -hoursElapsed * 15;
      return DIPPER_POLAR.map(function (s) {
        var rad = ((s.deg + rot) * Math.PI) / 180;
        return {
          x: Math.round((cx + s.r * Math.cos(rad)) * 10) / 10,
          y: Math.round((cy + s.r * Math.sin(rad)) * 10) / 10
        };
      });
    },
    check: function (task, ans) {
      if (task === 'predict-fists') return Number(ans) === 2;
      if (task === 'rotate-sky') return Number(ans) >= 4;
      return false;
    }
  };

  function addBiText(S, svg, x, y, vi, en, opts) {
    var base = {
      x: x,
      y: y,
      'text-anchor': (opts && opts.anchor) || 'middle',
      'font-size': (opts && opts.size) || 18,
      'font-weight': (opts && opts.weight) || 800,
      fill: (opts && opts.fill) || '#f8fafc'
    };
    svg.appendChild(S.el('text', Object.assign({}, base, { class: 'vi', text: vi })));
    svg.appendChild(S.el('text', Object.assign({}, base, { class: 'en', text: en })));
  }

  function northStarWidget(host, ctx) {
    var ui = KL.ui, S = KL.svg;
    var state = {
      city: 'hanoi',
      hours: 0,
      predicted: false,
      maxHoursSeen: 0
    };

    var readout = ui.h('div', { class: 'kl-readout', 'aria-live': 'polite' });
    var svgWrap = ui.h('div', { class: 'kl-svg-wrap' });
    var controls = ui.h('div', { class: 'kl-controls' });
    var status = ui.h('div', { class: 'kl-status', 'aria-live': 'polite' });

    function predictFists(n) {
      ui.clear(status);
      if (model.check('predict-fists', n)) {
        state.predicted = true;
        status.appendChild(ui.bi({
          vi: 'Đúng! Hà Nội ở vĩ độ ≈ 21°B nên sao Bắc Cực cao khoảng 2 nắm tay (~20°). Con hãy bấm đổi thành phố và kéo thanh giờ xem nhé!',
          en: 'Right! Ha Noi is at ~21°N so Polaris sits about 2 fists (~20°) high. Switch cities and slide the night clock to explore!'
        }, 'span'));
        if (ctx && ctx.done) ctx.done('predict-fists');
      } else {
        status.appendChild(ui.bi({
          vi: 'Chưa khớp: 1 nắm tay duỗi thẳng ≈ 10°, còn Hà Nội ở vĩ độ ≈ 21°B. Hãy ước lượng lại số nắm tay gần nhất nhé!',
          en: 'Not quite: 1 outstretched fist ≈ 10°, and Ha Noi is near 21°N. Try estimating the closest number of fists!'
        }, 'span'));
      }
      render();
    }

    function setCity(id) {
      if (!state.predicted) {
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: 'Hãy dự đoán số nắm tay ở Hà Nội trước khi đổi sang thành phố khác nhé!',
          en: 'Predict the number of fists for Ha Noi first before switching cities!'
        }, 'span'));
        return;
      }
      state.city = id;
      render();
    }

    function setHours(h) {
      state.hours = Number(h);
      if (state.hours > state.maxHoursSeen) state.maxHoursSeen = state.hours;
      if (model.check('rotate-sky', state.maxHoursSeen) && ctx && ctx.done) {
        ctx.done('rotate-sky');
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: 'Quan sát rõ rồi! Sau ' + state.hours + ' giờ, chòm Gấu Lớn quay vòng nhưng hai sao miệng gáo vẫn trỏ thẳng về sao Bắc Cực.',
          en: 'Clear observation! After ' + state.hours + ' hours, the Big Dipper swings around while its pointers still aim straight at Polaris.'
        }, 'span'));
      }
      render();
    }

    function render() {
      var city = CITIES[state.city];
      var clockHour = (20 + state.hours) % 24;
      var clockStr = (clockHour < 10 ? '0' : '') + clockHour + ':00';
      var fists = Math.round((city.lat / 10) * 10) / 10;

      ui.clear(readout);
      readout.appendChild(ui.bi({
        vi: 'Địa điểm: ' + city.vi + ' · Giờ: ' + clockStr +
          (state.predicted ? (' · Độ cao sao Bắc Cực ≈ ' + city.lat + '° (~' + String(fists).replace('.', ',') + ' nắm tay)') : ' · Độ cao: dự đoán trước'),
        en: 'City: ' + city.en + ' · Time: ' + clockStr +
          (state.predicted ? (' · Polaris altitude ≈ ' + city.lat + '° (~' + fists + ' fists)') : ' · Altitude: predict first')
      }, 'span'));

      ui.clear(svgWrap);
      var svg = S.el('svg', {
        viewBox: '0 0 400 264',
        role: 'group',
        'aria-label': 'Bầu trời phương Bắc với chòm Gấu Lớn quay quanh sao Bắc Cực / Northern sky with Big Dipper rotating around Polaris'
      });
      svg.appendChild(S.el('rect', { x: 4, y: 4, width: 392, height: 256, rx: 14, fill: '#0f172a', stroke: '#38bdf8', 'stroke-width': 2 }));

      /* Horizon band */
      var horizonY = 216;
      svg.appendChild(S.el('rect', { x: 6, y: horizonY, width: 388, height: 42, fill: '#1e293b' }));
      svg.appendChild(S.el('line', { x1: 12, y1: horizonY, x2: 388, y2: horizonY, stroke: '#64748b', 'stroke-width': 2 }));
      addBiText(S, svg, 200, 244, 'Chân trời hướng Bắc', 'Northern horizon', { size: 21, weight: 700, fill: '#cbd5e1' });

      /* Polaris height proportional to latitude (3.5 px per degree) */
      var px = 122;
      var py = Math.round(horizonY - city.lat * 3.5);

      /* Big Dipper stars & connecting lines */
      var pts = model.starPositions(px, py, state.hours);
      var pathD = 'M' + pts[0].x + ',' + pts[0].y;
      for (var i = 1; i < pts.length; i++) pathD += ' L' + pts[i].x + ',' + pts[i].y;
      svg.appendChild(S.el('path', { d: pathD, fill: 'none', stroke: '#7dd3fc', 'stroke-width': 2 }));
      /* Dashed pointer line from Merak (pts[1]) straight through Dubhe (pts[0]) to Polaris (px, py) */
      svg.appendChild(S.el('line', {
        x1: pts[1].x, y1: pts[1].y, x2: px, y2: py,
        stroke: '#fbbf24', 'stroke-dasharray': '5 4', 'stroke-width': 2,
        'data-pointer-line': 'merak-dubhe-polaris'
      }));
      pts.forEach(function (pt, idx) {
        svg.appendChild(S.el('circle', { cx: pt.x, cy: pt.y, r: idx < 2 ? 4.8 : 3.6, fill: idx < 2 ? '#fde047' : '#e0f2fe', 'data-dipper-star': String(idx) }));
      });

      /* Polaris star */
      svg.appendChild(S.el('circle', { cx: px, cy: py, r: 7, fill: '#facc15', stroke: '#ffffff', 'stroke-width': 2, 'data-polaris-y': String(py) }));

      /* Vertical altitude marker & right info card (x=236..388, width 152) */
      svg.appendChild(S.el('line', { x1: px, y1: horizonY, x2: px, y2: py + 9, stroke: '#34d399', 'stroke-dasharray': '4 4', 'stroke-width': 2 }));

      svg.appendChild(S.el('rect', { x: 236, y: 18, width: 152, height: 186, rx: 12, fill: '#1e293b', stroke: '#38bdf8', 'stroke-width': 2 }));
      addBiText(S, svg, 312, 50, city.vi, city.en, { size: 21, weight: 800, fill: '#38bdf8' });
      addBiText(S, svg, 312, 96, clockStr, clockStr, { size: 21, weight: 700, fill: '#e2e8f0' });
      if (state.predicted) {
        addBiText(S, svg, 312, 142, '≈ ' + city.lat + '°', '≈ ' + city.lat + '°', { size: 21, weight: 800, fill: '#4ade80' });
        addBiText(S, svg, 312, 182, '≈ ' + String(fists).replace('.', ',') + ' tay', '≈ ' + fists + ' fist', { size: 21, weight: 700, fill: '#fde047' });
      } else {
        addBiText(S, svg, 312, 144, 'Độ cao: ?', 'Alt: ?', { size: 21, weight: 800, fill: '#fbbf24' });
        addBiText(S, svg, 312, 182, 'Dự đoán', 'Predict', { size: 21, weight: 700, fill: '#94a3b8' });
      }

      svgWrap.appendChild(svg);
    }

    var row1 = ui.h('div', { class: 'kl-row' }, [
      ui.bi({ vi: '1) Dự đoán độ cao sao Bắc Cực tại Hà Nội (~21°B, 1 nắm tay ≈ 10°): ', en: '1) Predict Polaris height in Ha Noi (~21°N, 1 fist ≈ 10°): ' }, 'span')
    ]);
    [1, 2, 5].forEach(function (n) {
      row1.appendChild(ui.h('button', {
        type: 'button',
        'data-pred-fists': String(n),
        onclick: function () { predictFists(n); }
      }, [ui.bi({ vi: n + ' nắm tay', en: n + (n === 1 ? ' fist' : ' fists') }, 'span')]));
    });

    var row2 = ui.h('div', { class: 'kl-row' }, [
      ui.bi({ vi: '2) Đổi thành phố (mở sau khi dự đoán): ', en: '2) Switch city (unlocks after predicting): ' }, 'span')
    ]);
    ['hanoi', 'hue', 'hcm', 'camau'].forEach(function (id) {
      row2.appendChild(ui.h('button', {
        type: 'button',
        'data-city': id,
        onclick: function () { setCity(id); }
      }, [ui.bi({ vi: CITIES[id].vi, en: CITIES[id].en }, 'span')]));
    });

    var slider = ui.h('input', {
      type: 'range',
      min: 0,
      max: 8,
      step: 1,
      value: 0,
      'data-role': 'night-hours',
      'aria-label': 'Số giờ trôi qua từ 20:00 / Hours elapsed since 20:00',
      oninput: function (e) { setHours(e.target.value); }
    });
    slider.value = '0';
    var row3 = ui.h('div', { class: 'kl-row' }, [
      ui.bi({ vi: '3) Kéo thanh thời gian trong đêm (20:00 → 04:00): ', en: '3) Slide night time (20:00 → 04:00): ' }, 'span'),
      slider
    ]);

    controls.appendChild(row1);
    controls.appendChild(row2);
    controls.appendChild(row3);
    host.appendChild(readout);
    host.appendChild(svgWrap);
    host.appendChild(controls);
    host.appendChild(status);
    render();
  }

  northStarWidget.model = model;
  KL.registerWidget('p6-star-north/north-star-lab', northStarWidget);
})(typeof window !== 'undefined' ? window : globalThis);
