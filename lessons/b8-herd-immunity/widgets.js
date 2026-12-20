(function () {
  'use strict';

  const TOTAL_DOTS = 50; // lưới 10 × 5 (mô hình đơn giản, mỗi chấm = 2%)

  const DISEASES = {
    r2: {
      id: 'r2',
      r0: 2,
      label: { vi: 'R₀ ≈ 2 (cúm)', en: 'R₀ ≈ 2 (flu)' },
      short: { vi: 'R₀ ≈ 2 (mô hình đơn giản)', en: 'R₀ ≈ 2 (simple model)' }
    },
    r6: {
      id: 'r6',
      r0: 6,
      label: { vi: 'R₀ ≈ 6 (bại liệt)', en: 'R₀ ≈ 6 (polio)' },
      short: { vi: 'R₀ ≈ 6 (mô hình đơn giản)', en: 'R₀ ≈ 6 (simple model)' }
    },
    r15: {
      id: 'r15',
      r0: 15,
      label: { vi: 'R₀ ≈ 15 (sởi)', en: 'R₀ ≈ 15 (measles)' },
      short: { vi: 'R₀ ≈ 15 (mô hình đơn giản)', en: 'R₀ ≈ 15 (simple model)' }
    }
  };

  function evaluateHerdGrid(input) {
    const d = DISEASES[input && input.disease] || DISEASES.r6;
    const rawCov = Number(input && input.coverage);
    const coverage = Number.isFinite(rawCov) ? Math.max(0, Math.min(100, Math.round(rawCov / 2) * 2)) : 70;
    const immuneRatio = coverage / 100;
    const reff = Number((d.r0 * (1 - immuneRatio)).toFixed(2));
    const stopped = reff < 1;
    const immuneDots = Math.round(TOTAL_DOTS * immuneRatio);
    const susceptibleDots = TOTAL_DOTS - immuneDots;
    const infectedDots = stopped
      ? (susceptibleDots > 0 ? 1 : 0)
      : Math.min(susceptibleDots, Math.max(2, Math.round(susceptibleDots * Math.min(1, reff / 4))));
    return {
      disease: d.id,
      r0: d.r0,
      coverage,
      reff,
      stopped,
      totalDots: TOTAL_DOTS,
      immuneDots,
      infectedDots,
      susceptibleDots
    };
  }

  function setBi(el, bi) {
    el.textContent = '';
    el.appendChild(KL.i18n.node(bi));
  }

  function fmtVi(n) {
    return String(n).replace('.', ',');
  }

  function mountHerdGrid(container, ctx) {
    const doc = container.ownerDocument || document;
    const state = { disease: 'r6', coverage: 70 };

    const wrap = doc.createElement('div');
    wrap.className = 'kl-widget b8hi-widget';

    const title = doc.createElement('div');
    title.className = 'kl-w-title';
    setBi(title, {
      vi: 'Mô hình đơn giản: 50 người & chuỗi lây theo R₀',
      en: 'Simple model: 50 people & spread by R₀'
    });
    wrap.appendChild(title);

    const svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 400 250');
    svg.setAttribute('width', '100%');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Lưới 50 người mô phỏng miễn dịch cộng đồng / 50-person herd immunity model');
    wrap.appendChild(svg);

    const disRow = doc.createElement('div');
    disRow.className = 'kl-w-row';
    const disBtns = {};
    Object.keys(DISEASES).forEach(function (key) {
      const btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'kl-btn';
      btn.setAttribute('data-disease', key);
      setBi(btn, DISEASES[key].label);
      btn.addEventListener('click', function () {
        state.disease = key;
        render();
      });
      disBtns[key] = btn;
      disRow.appendChild(btn);
    });
    wrap.appendChild(disRow);

    const sliderRow = doc.createElement('div');
    sliderRow.className = 'kl-w-row';

    const sliderLabel = doc.createElement('label');
    sliderLabel.className = 'kl-w-label';
    setBi(sliderLabel, { vi: 'Tỉ lệ có miễn dịch (%):', en: 'Immune share (%):' });

    const slider = doc.createElement('input');
    slider.type = 'range';
    slider.min = '0';
    slider.max = '100';
    slider.step = '2';
    slider.value = '70';
    slider.setAttribute('aria-label', 'Tỉ lệ có miễn dịch / Immune share');
    slider.addEventListener('input', function () {
      state.coverage = Number(slider.value) || 0;
      render();
    });

    const covReadout = doc.createElement('span');
    covReadout.className = 'kl-w-readout';

    sliderRow.appendChild(sliderLabel);
    sliderRow.appendChild(slider);
    sliderRow.appendChild(covReadout);
    wrap.appendChild(sliderRow);

    const status = doc.createElement('div');
    status.className = 'kl-w-status';
    wrap.appendChild(status);

    container.appendChild(wrap);

    function render() {
      const res = evaluateHerdGrid(state);
      const dInfo = DISEASES[res.disease];

      Object.keys(disBtns).forEach(function (k) {
        disBtns[k].setAttribute('aria-pressed', k === res.disease ? 'true' : 'false');
      });
      slider.value = String(res.coverage);
      setBi(covReadout, { vi: res.coverage + '%', en: res.coverage + '%' });

      let dots = '';
      for (let i = 0; i < TOTAL_DOTS; i++) {
        const col = i % 10;
        const row = Math.floor(i / 10);
        const cx = 47 + col * 34;
        const cy = 82 + row * 24;
        let fill = '#cbd5e1'; // susceptible
        if (i < res.immuneDots) {
          fill = '#10b981'; // immune
        } else if (i < res.immuneDots + res.infectedDots) {
          fill = '#ef4444'; // infected
        }
        dots += '<circle cx="' + cx + '" cy="' + cy + '" r="8" fill="' + fill + '"/>';
      }

      const T = function (x, y, vi, en, o) {
        return KL.svg.t(x, y, vi, en, Object.assign({ size: 21 }, o || {}));
      };

      const resVi = res.stopped
        ? 'Chuỗi lây tắt (miễn dịch ' + res.coverage + '%)'
        : 'Chuỗi lây còn lan (' + res.coverage + '%)';
      const resEn = res.stopped
        ? 'Spread stops (' + res.coverage + '% immune)'
        : 'Still spreads (' + res.coverage + '% immune)';

      svg.innerHTML =
        '<rect x="6" y="6" width="388" height="238" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>'
        + T(200, 30, dInfo.short.vi, dInfo.short.en, { anchor: 'middle', fill: '#0f172a', weight: 'bold' })
        + dots
        + T(200, 214, resVi, resEn, { anchor: 'middle', fill: res.stopped ? '#047857' : '#b91c1c', weight: 'bold' });

      setBi(status, {
        vi: 'Mô hình đơn giản (' + dInfo.label.vi + ', ' + res.coverage + '% miễn dịch): 1 ca lây trung bình ' + fmtVi(res.reff) + ' người.',
        en: 'Simple model (' + dInfo.label.en + ', ' + res.coverage + '% immune): 1 case infects ~' + res.reff + ' people.'
      });

      if (ctx && typeof ctx.done === 'function') {
        if (res.disease === 'r6' && res.coverage >= 84 && res.stopped) {
          ctx.done('herd-r6');
        }
        if (res.disease === 'r15' && res.coverage >= 94 && res.stopped) {
          ctx.done('herd-r15');
        }
      }
    }

    render();
    return { destroy: function () {} };
  }

  KL.models = KL.models || {};
  KL.models['b8-herd-immunity/herd-grid'] = {
    TOTAL_DOTS,
    DISEASES,
    evaluateHerdGrid
  };
  KL.registerWidget('b8-herd-immunity/herd-grid', mountHerdGrid);
})();
