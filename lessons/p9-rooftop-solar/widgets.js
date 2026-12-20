/* p9-rooftop-solar/widgets.js — Phòng thử: Chọn nơi & lắp tấm pin 400 W đạt 300 kWh/tháng
 * Luật 74: dùng tấm 400 W (0,40 kWp) để số tấm khác hẳn bài luyện tập 550 W (0,55 kWp).
 * Luật 77: viewBox 400×286, mọi nhãn tiếng Việt size >= 21 (17,85 px >= 17,5 px).
 * Luật 78: dùng setBi cục bộ qua KL.i18n.node (không có KL.i18n.set).
 * Luật 80: PVout năm gốc theo bài VietNamNet Global (05/09/2026) dẫn bảng EVN 2026: Lâm Đồng 1 583, TP.HCM 1 426, Hà Nội 912 kWh/kWp/năm; tính bằng số gốc annualPvout/365 trước khi làm tròn số tấm.
 * Luật 81: chỉ gọi api.done(id), không dùng nhánh onTask.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var NS = 'http://www.w3.org/2000/svg';

  var PANEL_KWP = 0.4; /* Giả sử tấm 400 W, khác 550 W trong bài luyện tập */
  var TARGET_KWH = 300;
  var DAYS = 30;
  var MIN_PANELS = 1;
  var MAX_PANELS = 12;

  var CITIES = {
    lamdong: { id: 'lamdong', vi: 'Lâm Đồng', en: 'Lam Dong', annualPvout: 1583, dailyPvout: +(1583 / 365).toFixed(2) },
    hcm: { id: 'hcm', vi: 'TP.HCM', en: 'HCMC', annualPvout: 1426, dailyPvout: +(1426 / 365).toFixed(2) },
    hanoi: { id: 'hanoi', vi: 'Hà Nội', en: 'Hanoi', annualPvout: 912, dailyPvout: +(912 / 365).toFixed(2) }
  };

  function setBi(el, bi) {
    el.textContent = '';
    el.appendChild(KL.i18n.node(bi));
  }

  function createModel() {
    return { city: 'lamdong', panels: 4 };
  }

  function evaluateRoof(st) {
    var c = CITIES[st.city] || CITIES.lamdong;
    var dailyExact = c.annualPvout / 365;
    var monthlyExact = st.panels * PANEL_KWP * dailyExact * DAYS;
    var monthly = +monthlyExact.toFixed(1);
    var minNeeded = Math.ceil(TARGET_KWH / (PANEL_KWP * dailyExact * DAYS));
    return {
      city: c,
      panels: st.panels,
      dailyExact: dailyExact,
      monthlyExact: monthlyExact,
      monthly: monthly,
      met: monthlyExact >= TARGET_KWH,
      minNeeded: minNeeded
    };
  }

  function stepPanels(st, delta) {
    st.panels = Math.max(MIN_PANELS, Math.min(MAX_PANELS, st.panels + delta));
    return st;
  }

  function getTaskStates(st) {
    var ev = evaluateRoof(st);
    return {
      'size-lam-dong': st.city === 'lamdong' && ev.met,
      'size-hcm': st.city === 'hanoi' && ev.met
    };
  }

  KL.models = KL.models || {};
  KL.models['p9-rooftop-solar/roof-sizer'] = {
    PANEL_KWP: PANEL_KWP,
    TARGET_KWH: TARGET_KWH,
    DAYS: DAYS,
    CITIES: CITIES,
    createModel: createModel,
    evaluateRoof: evaluateRoof,
    stepPanels: stepPanels,
    getTaskStates: getTaskStates
  };

  KL.registerWidget('p9-rooftop-solar/roof-sizer', function (host, api) {
    var doc = host.ownerDocument || document;
    var st = createModel();
    var T = KL.svg.t;

    function el(tag, cls) {
      var n = doc.createElement(tag);
      if (cls) n.className = cls;
      return n;
    }

    var wrap = el('div', 'wk-box');
    var intro = el('p', 'wk-msg');
    setBi(intro, {
      vi: 'Giả sử mỗi tấm pin 400 W (0,40 kWp). Chọn thành phố rồi bấm + / − để thanh điện năng tháng đạt 300 kWh.',
      en: 'Assume 400 W (0.40 kWp) panels. Pick a city and tap + / − until monthly energy reaches 300 kWh.'
    });
    wrap.appendChild(intro);

    var svg = doc.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 400 286');
    svg.setAttribute('role', 'group');
    svg.setAttribute('aria-label', 'Mô phỏng chọn số tấm pin 400 W đạt 300 kWh mỗi tháng');
    wrap.appendChild(svg);

    var cityRow = el('div', 'wk-row');
    var cityOrder = ['lamdong', 'hcm', 'hanoi'];
    var cityBtns = [];
    for (var i = 0; i < cityOrder.length; i++) {
      (function (cid) {
        var b = el('button', 'wk-btn');
        b.type = 'button';
        b.setAttribute('data-city', cid);
        setBi(b, { vi: CITIES[cid].vi, en: CITIES[cid].en });
        b.addEventListener('click', function () {
          st.city = cid;
          render();
        });
        cityRow.appendChild(b);
        cityBtns.push({ el: b, id: cid });
      })(cityOrder[i]);
    }
    wrap.appendChild(cityRow);

    var ctrlRow = el('div', 'wk-row');
    var minusBtn = el('button', 'wk-btn');
    minusBtn.type = 'button';
    minusBtn.setAttribute('data-action', 'minus');
    setBi(minusBtn, { vi: '− 1 tấm', en: '− 1 panel' });
    minusBtn.addEventListener('click', function () {
      stepPanels(st, -1);
      render();
    });
    ctrlRow.appendChild(minusBtn);

    var plusBtn = el('button', 'wk-btn');
    plusBtn.type = 'button';
    plusBtn.setAttribute('data-action', 'plus');
    setBi(plusBtn, { vi: '+ 1 tấm', en: '+ 1 panel' });
    plusBtn.addEventListener('click', function () {
      stepPanels(st, 1);
      render();
    });
    ctrlRow.appendChild(plusBtn);
    wrap.appendChild(ctrlRow);

    var readout = el('p', 'wk-msg');
    wrap.appendChild(readout);
    host.appendChild(wrap);

    function syncTasks() {
      var ts = getTaskStates(st);
      if (api && typeof api.done === 'function') {
        if (ts['size-lam-dong']) api.done('size-lam-dong');
        if (ts['size-hcm']) api.done('size-hcm');
      }
    }

    function render() {
      var ev = evaluateRoof(st);
      var barMaxW = 340;
      var fillW = Math.min(barMaxW, Math.round((ev.monthlyExact / 360) * barMaxW));
      var targetX = 30 + Math.round((TARGET_KWH / 360) * barMaxW);
      var barCol = ev.met ? '#059669' : '#0284c7';
      var enVal = ev.monthly.toFixed(1);
      var viVal = enVal.replace('.', ',');
      var enPv = ev.city.dailyPvout.toFixed(2);
      var viPv = enPv.replace('.', ',');

      var parts = [
        '<rect width="400" height="286" rx="14" fill="#f8fafc"/>',
        T(200, 26, ev.city.vi + ' · ' + ev.panels + ' tấm 400 W', ev.city.en + ' · ' + ev.panels + ' × 400 W', { size: 21, weight: 800, fill: '#0f172a' }),
        T(200, 76, 'Sản lượng: ' + viVal + ' / 300 kWh', 'Output: ' + enVal + ' / 300 kWh', { size: 21, weight: 800, fill: barCol }),
        '<rect x="30" y="122" width="' + barMaxW + '" height="44" rx="10" fill="#e2e8f0"/>',
        '<rect x="30" y="122" width="' + fillW + '" height="44" rx="10" fill="' + barCol + '"/>',
        '<line x1="' + targetX + '" y1="112" x2="' + targetX + '" y2="176" stroke="#b91c1c" stroke-width="3" stroke-dasharray="5,4"/>',
        T(200, 206, ev.met ? 'Đủ mục tiêu 300 kWh/tháng' : 'Chưa đủ 300 kWh/tháng', ev.met ? 'Meets 300 kWh/month' : 'Below 300 kWh/month', { size: 21, weight: 800, fill: ev.met ? '#047857' : '#b91c1c' }),
        T(200, 254, 'PVout năm: ' + ev.city.annualPvout + ' kWh/kWp', 'Annual PVout: ' + ev.city.annualPvout + ' kWh/kWp', { size: 21, fill: '#475569' })
      ];

      svg.innerHTML = parts.join('');
      for (var i = 0; i < cityBtns.length; i++) {
        cityBtns[i].el.setAttribute('aria-pressed', cityBtns[i].id === st.city ? 'true' : 'false');
      }
      setBi(readout, {
        vi: ev.city.vi + ': ' + ev.panels + ' tấm (0,40 kWp/tấm) → khoảng ' + viVal + ' kWh/tháng.',
        en: ev.city.en + ': ' + ev.panels + ' panels (0.40 kWp each) → about ' + enVal + ' kWh/month.'
      });
      syncTasks();
    }

    render();
  });
})(typeof window !== 'undefined' ? window : globalThis);
