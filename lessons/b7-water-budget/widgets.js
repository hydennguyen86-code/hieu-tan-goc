/* Widget: b7-water-budget/pot-balance
 * Interactive 4-stage whole-system pot weighing simulator (predict -> test -> explain -> solve)
 * Progressive stage disclosure + strict callback gating.
 * Stage 1 records any unmeasured prediction as a hypothesis (never graded wrong before weighing),
 * then compares it with hypothetical measurements in Stage 2; only post-measurement conclusions are graded.
 * Hypothetical control-pot data (Rule 80). Uses KL.i18n.node + ctx.done only (Rules 78, 81).
 */
(function () {
  'use strict';
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const CONDITIONS = {
    mild: {
      id: 'mild',
      label: { vi: 'Nắng nhẹ, ít gió (4 giờ)', en: 'Mild sun, light breeze (4 h)' },
      short: { vi: 'Nắng nhẹ · 4 giờ', en: 'Mild sun · 4 h' },
      pot1Start: 1200, pot1Loss: 32, // Plant + covered soil -> leaf transpiration
      pot2Start: 1050, pot2Loss: 12, // Bare moist soil -> soil evaporation
      pot3Start: 1200, pot3Loss: 44  // Idealised sum (assumes soil under canopy evaporates like bare soil)
    },
    windy: {
      id: 'windy',
      label: { vi: 'Nắng gắt, có gió (4 giờ)', en: 'Strong sun, breezy (4 h)' },
      short: { vi: 'Nắng gắt + gió · 4 giờ', en: 'Strong sun + wind · 4 h' },
      pot1Start: 1200, pot1Loss: 54,
      pot2Start: 1050, pot2Loss: 22,
      pot3Start: 1200, pot3Loss: 76
    }
  };

  function evaluateBalance(state) {
    const c = CONDITIONS[state.condition] || CONDITIONS.mild;
    const weighed = !!state.weighed;
    const p1 = { start: c.pot1Start, end: weighed ? c.pot1Start - c.pot1Loss : c.pot1Start, loss: weighed ? c.pot1Loss : 0 };
    const p2 = { start: c.pot2Start, end: weighed ? c.pot2Start - c.pot2Loss : c.pot2Start, loss: weighed ? c.pot2Loss : 0 };
    const p3 = { start: c.pot3Start, end: weighed ? c.pot3Start - c.pot3Loss : c.pot3Start, loss: weighed ? c.pot3Loss : 0 };
    const leafSharePct = weighed ? Math.round((c.pot1Loss / c.pot3Loss) * 100) : 0;
    return { condition: c.id, short: c.short, weighed, p1, p2, p3, leafSharePct };
  }

  function setBi(el, bi) {
    el.textContent = '';
    el.appendChild(KL.i18n.node(bi));
  }

  function mk(doc, tag, cls, bi) {
    const el = doc.createElement(tag);
    if (cls) el.className = cls;
    if (bi) setBi(el, bi);
    return el;
  }

  function setStageVisible(el, visible) {
    el.hidden = !visible;
    el.setAttribute('aria-hidden', visible ? 'false' : 'true');
    if (el.style) el.style.display = visible ? '' : 'none';
  }

  function renderSvg(res) {
    const statusVi = res.weighed ? `Sau 4 giờ (${res.short.vi})` : `Trước cân (${res.short.vi})`;
    const statusEn = res.weighed ? `After 4 h (${res.short.en})` : `Before (${res.short.en})`;
    return [
      `<rect x="4" y="4" width="392" height="247" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>`,
      KL.svg.t(200, 26, statusVi, statusEn, { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),

      /* Pot 1: Plant + covered soil */
      `<rect x="14" y="64" width="118" height="148" rx="10" fill="#ecfdf5" stroke="#15803d" stroke-width="2"/>`,
      KL.svg.t(73, 88, 'Chậu 1', 'Pot 1', { size: 21, anchor: 'middle', fill: '#14532d', weight: '700' }),
      KL.svg.t(73, 122, 'Cây · Che', 'Plant · Wrap', { size: 21, anchor: 'middle', fill: '#166534', weight: '600' }),
      res.weighed ? `<line x1="73" y1="154" x2="73" y2="140" stroke="#0284c7" stroke-width="3"/><polygon points="67,142 73,132 79,142" fill="#0284c7"/>` : '',
      KL.svg.t(73, 182, res.weighed ? `−${res.p1.loss} g` : `${res.p1.start} g`, res.weighed ? `−${res.p1.loss} g` : `${res.p1.start} g`, {
        size: 21, anchor: 'middle', fill: '#0f172a', weight: '700'
      }),

      /* Pot 2: Soil only, uncovered */
      `<rect x="141" y="64" width="118" height="148" rx="10" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>`,
      KL.svg.t(200, 88, 'Chậu 2', 'Pot 2', { size: 21, anchor: 'middle', fill: '#854d0e', weight: '700' }),
      KL.svg.t(200, 122, 'Đất hở', 'Bare soil', { size: 21, anchor: 'middle', fill: '#a16207', weight: '600' }),
      res.weighed ? `<line x1="200" y1="154" x2="200" y2="140" stroke="#ca8a04" stroke-width="3"/><polygon points="194,142 200,132 206,142" fill="#ca8a04"/>` : '',
      KL.svg.t(200, 182, res.weighed ? `−${res.p2.loss} g` : `${res.p2.start} g`, res.weighed ? `−${res.p2.loss} g` : `${res.p2.start} g`, {
        size: 21, anchor: 'middle', fill: '#0f172a', weight: '700'
      }),

      /* Pot 3: Plant + uncovered soil */
      `<rect x="268" y="64" width="118" height="148" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>`,
      KL.svg.t(327, 88, 'Chậu 3', 'Pot 3', { size: 21, anchor: 'middle', fill: '#4c1d95', weight: '700' }),
      KL.svg.t(327, 122, 'Cây + Hở', 'Both open', { size: 21, anchor: 'middle', fill: '#6d28d9', weight: '600' }),
      res.weighed ? `<line x1="327" y1="154" x2="327" y2="140" stroke="#7c3aed" stroke-width="3"/><polygon points="321,142 327,132 333,142" fill="#7c3aed"/>` : '',
      KL.svg.t(327, 182, res.weighed ? `−${res.p3.loss} g` : `${res.p3.start} g`, res.weighed ? `−${res.p3.loss} g` : `${res.p3.start} g`, {
        size: 21, anchor: 'middle', fill: '#0f172a', weight: '700'
      }),

      KL.svg.t(200, 232, 'Số liệu giả sử · Cân cả hệ', 'Hypothetical · Whole-pot scale', {
        size: 21, anchor: 'middle', fill: '#475569', weight: '600'
      })
    ].join('');
  }

  function mount(host, ctx) {
    const doc = host.ownerDocument || document;
    const done = (id) => { if (ctx && typeof ctx.done === 'function') ctx.done(id); };
    const state = {
      prediction: null,
      condition: 'mild',
      weighed: false,
      testedConditions: new Set(),
      testedBoth: false,
      explained: false,
      solved: false
    };

    const wrap = mk(doc, 'div', 'kl-widget kl-pot-balance');

    /* Stage 1: Predict (record hypothesis without grading wrong before measurement) */
    const s1 = mk(doc, 'div', 'kl-stage kl-stage-predict');
    s1.appendChild(mk(doc, 'p', 'kl-stage-title', {
      vi: 'Bước 1 · Dự đoán (chưa có số liệu): Đặt Chậu 1 (có cây, đất bọc kín) và Chậu 2 (chỉ có đất ẩm, để hở) cùng nơi nắng nhẹ trong 4 giờ rồi cân cả hệ. Em dự đoán thế nào?',
      en: 'Step 1 · Predict (before data): Place Pot 1 (plant, covered soil) and Pot 2 (bare moist soil) side by side in mild sun for 4 hours, then weigh each whole system. What is your hypothesis?'
    }));
    const predRow = mk(doc, 'div', 'kl-btn-row');
    const predMsg = mk(doc, 'p', 'kl-msg');

    /* Stage 2: Test (hidden until Stage 1 recorded) */
    const s2 = mk(doc, 'div', 'kl-stage kl-stage-test');
    s2.appendChild(mk(doc, 'p', 'kl-stage-title', {
      vi: 'Bước 2 · Thử nghiệm & đối chiếu: Chọn từng điều kiện thời tiết rồi bấm Cân sau 4 giờ (thử cả hai điều kiện nắng nhẹ và nắng gắt + gió để mở Bước 3).',
      en: 'Step 2 · Test & compare: Pick each weather condition and click Weigh after 4 h (test both mild sun and strong sun + wind to unlock Step 3).'
    }));

    const svg = doc.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 400 255');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Control pots mass balance simulator');
    s2.appendChild(svg);

    const condRow = mk(doc, 'div', 'kl-btn-row');
    const actRow = mk(doc, 'div', 'kl-btn-row');
    const statusMsg = mk(doc, 'p', 'kl-msg');

    /* Stage 3: Explain (hidden until both conditions weighed) */
    const s3 = mk(doc, 'div', 'kl-stage kl-stage-explain');
    s3.appendChild(mk(doc, 'p', 'kl-stage-title', {
      vi: 'Bước 3 · Vì sao Chậu 3 (cây + đất hở) giảm nhiều nhất?',
      en: 'Step 3 · Why does Pot 3 (plant + bare soil) lose the most?'
    }));
    const expRow = mk(doc, 'div', 'kl-btn-row');
    const expMsg = mk(doc, 'p', 'kl-msg');

    /* Stage 4: Solve a new problem (hidden until Stage 3 complete) */
    const s4 = mk(doc, 'div', 'kl-stage kl-stage-solve');
    s4.appendChild(mk(doc, 'p', 'kl-stage-title', {
      vi: 'Bước 4 · Tự giải câu mới (số liệu giả sử): Sau 5 giờ cùng điều kiện, chậu có cây + đất hở giảm 60 g; chậu đối chứng đất ẩm để hở giảm 18 g. Giả định đơn giản mặt đất dưới tán bay hơi gần bằng chậu đất hở, ước tính nước thoát qua cây là bao nhiêu gam?',
      en: 'Step 4 · Solve new (hypothetical): After 5 h under the same conditions, a pot with plant + bare soil loses 60 g; a bare-soil control pot loses 18 g. Assuming soil under the canopy evaporates similarly to bare soil, estimate leaf transpiration.'
    }));
    const solveRow = mk(doc, 'div', 'kl-btn-row');
    const solveMsg = mk(doc, 'p', 'kl-msg');

    function syncStages() {
      setStageVisible(s1, true);
      setStageVisible(s2, !!state.prediction);
      setStageVisible(s3, state.testedBoth);
      setStageVisible(s4, state.explained);
    }

    function comparePredictionVi(res) {
      if (state.prediction === 'pot1') {
        return `Đối chiếu: khớp bộ số liệu giả sử này (Chậu 1 mất ${res.p1.loss} g > Chậu 2 mất ${res.p2.loss} g); lưu ý ngoài thực tế nếu cây rất nhỏ còn bề mặt đất rộng, Chậu 2 vẫn có thể mất nhiều hơn.`;
      }
      if (state.prediction === 'pot2') {
        return `Đối chiếu: khác dự đoán của em — ở bộ số liệu giả sử này (cây tán khá rộng), Chậu 1 mất ${res.p1.loss} g > Chậu 2 mất ${res.p2.loss} g; nhưng nếu cây nhỏ ít lá, dự đoán Chậu 2 mất nhiều hơn vẫn có thể xảy ra ngoài thực tế.`;
      }
      return `Đối chiếu: trong bộ số liệu giả sử này, Chậu 1 vẫn giảm mạnh (${res.p1.loss} g > Chậu 2 mất ${res.p2.loss} g) vì lá thoát hơi nước qua khí khổng dù đất đã che.`;
    }

    function comparePredictionEn(res) {
      if (state.prediction === 'pot1') {
        return `Compare: matches this hypothetical dataset (Pot 1 lost ${res.p1.loss} g > Pot 2 lost ${res.p2.loss} g); note that in reality, a small plant in wide bare soil could still lose less than Pot 2.`;
      }
      if (state.prediction === 'pot2') {
        return `Compare: differs from your prediction — in this hypothetical trial (leafy plant), Pot 1 lost ${res.p1.loss} g > Pot 2 lost ${res.p2.loss} g; with a small seedling, Pot 2 could indeed lose more.`;
      }
      return `Compare: in this hypothetical trial, Pot 1 still lost ${res.p1.loss} g (> Pot 2’s ${res.p2.loss} g) because leaves transpire vapour through stomata even when soil is sealed.`;
    }

    function redraw() {
      const res = evaluateBalance(state);
      svg.innerHTML = renderSvg(res);
      if (res.weighed && state.prediction) {
        state.testedConditions.add(res.condition);
        if (state.testedConditions.size >= 2) {
          state.testedBoth = true;
          done('test');
          syncStages();
        }
        setBi(statusMsg, {
          vi: `Số liệu giả sử (${res.short.vi}): Chậu 1 −${res.p1.loss} g, Chậu 2 −${res.p2.loss} g, Chậu 3 −${res.p3.loss} g (cộng thẳng giả định đất dưới tán bay hơi như đất hở; thực tế tán lá che nắng gió nên bay hơi đất dưới tán có thể khác). ${comparePredictionVi(res)}`,
          en: `Hypothetical (${res.short.en}): Pot 1 −${res.p1.loss} g, Pot 2 −${res.p2.loss} g, Pot 3 −${res.p3.loss} g (adding them assumes soil under the canopy evaporates like bare soil; in reality canopy shade/shelter can alter soil evaporation). ${comparePredictionEn(res)}`
        });
      } else {
        setBi(statusMsg, {
          vi: `Đã đặt 3 chậu ở điều kiện ${res.short.vi}. Bấm "Cân sau 4 giờ" để xem độ giảm khối lượng và đối chiếu dự đoán.`,
          en: `All 3 pots are set under ${res.short.en}. Click "Weigh after 4 h" to see mass loss and compare with your prediction.`
        });
      }
    }

    const predOpts = [
      { id: 'pot1', vi: 'Chậu 1 (có cây, đất che) giảm nhiều hơn', en: 'Pot 1 (plant, covered soil) loses more' },
      { id: 'pot2', vi: 'Chậu 2 (đất ẩm để hở) giảm nhiều hơn', en: 'Pot 2 (bare moist soil) loses more' },
      { id: 'equal', vi: 'Hai chậu giảm gần bằng nhau', en: 'Both pots lose roughly the same' },
      { id: 'zero', vi: 'Chậu 1 không giảm vì đất đã bọc kín', en: 'Pot 1 loses zero since soil is wrapped' }
    ];
    predOpts.forEach((opt) => {
      const b = mk(doc, 'button', 'kl-btn', { vi: opt.vi, en: opt.en });
      b.setAttribute('type', 'button');
      b.addEventListener('click', () => {
        state.prediction = opt.id;
        done('predict');
        syncStages();
        setBi(predMsg, {
          vi: `Đã ghi nhận dự đoán "${opt.vi}". Chưa chấm đúng/sai trước khi đo vì kết quả thực tế tùy cỡ cây, diện tích lá và mặt đất ẩm — sang Bước 2 để cân đối chiếu!`,
          en: `Recorded your hypothesis: "${opt.en}". Predictions are not graded before measuring since outcomes depend on plant size, leaf area, and exposed soil — move to Step 2 to weigh and compare!`
        });
        if (state.weighed) redraw();
      });
      predRow.appendChild(b);
    });
    s1.appendChild(predRow);
    s1.appendChild(predMsg);

    ['mild', 'windy'].forEach((cid) => {
      const b = mk(doc, 'button', 'kl-btn', CONDITIONS[cid].label);
      b.setAttribute('type', 'button');
      b.addEventListener('click', () => {
        if (!state.prediction) return;
        state.condition = cid;
        state.weighed = false;
        redraw();
      });
      condRow.appendChild(b);
    });

    const weighBtn = mk(doc, 'button', 'kl-btn kl-btn-primary', { vi: 'Cân sau 4 giờ', en: 'Weigh after 4 h' });
    weighBtn.setAttribute('type', 'button');
    weighBtn.addEventListener('click', () => {
      if (!state.prediction) return;
      state.weighed = true;
      redraw();
    });
    actRow.appendChild(weighBtn);

    s2.appendChild(condRow);
    s2.appendChild(actRow);
    s2.appendChild(statusMsg);

    const expOpts = [
      { ok: false, vi: 'Vì đất hở hút thêm hơi nước từ không khí', en: 'Bare soil pulls in vapour from the air' },
      { ok: true, vi: 'Vì mất nước cả qua lá lẫn mặt đất hở', en: 'It loses water through leaves and bare soil' },
      { ok: false, vi: 'Vì cây ở Chậu 3 không giữ lại nước', en: 'Pot 3’s plant keeps no water' }
    ];
    expOpts.forEach((opt) => {
      const b = mk(doc, 'button', 'kl-btn', { vi: opt.vi, en: opt.en });
      b.setAttribute('type', 'button');
      b.addEventListener('click', () => {
        if (!state.testedBoth) return;
        if (opt.ok) {
          state.explained = true;
          done('explain');
          syncStages();
          setBi(expMsg, {
            vi: 'Chuẩn xác! Chậu 3 mất nước theo hai đường: thoát hơi qua lá (như Chậu 1) và bay hơi ở mặt đất hở (như Chậu 2). Bước 4 đã mở!',
            en: 'Spot on! Pot 3 loses water two ways: leaf transpiration (like Pot 1) and bare-soil evaporation (like Pot 2). Step 4 is open!'
          });
        } else {
          setBi(expMsg, {
            vi: 'Chưa đúng. Đất hở để nước bay hơi ra, không hút thêm làm chậu nhẹ đi; cây cũng giữ lại một ít nước. So Chậu 3 với Chậu 1 và Chậu 2: nó có những đường mất nước nào?',
            en: 'Not quite. Bare soil lets water evaporate out rather than pulling vapour in, and plants do keep a little water. Compare Pot 3 with Pots 1 and 2: which ways does it lose water?'
          });
        }
      });
      expRow.appendChild(b);
    });
    s3.appendChild(expRow);
    s3.appendChild(expMsg);

    [18, 42, 60, 78].forEach((val) => {
      const b = mk(doc, 'button', 'kl-btn', { vi: `${val} g`, en: `${val} g` });
      b.setAttribute('type', 'button');
      b.addEventListener('click', () => {
        if (!state.explained) return;
        if (val === 42) {
          state.solved = true;
          done('solve');
          setBi(solveMsg, {
            vi: 'Chính xác! Lấy 60 g − 18 g = 42 g ước tính thoát qua cây (theo giả định đơn giản đất dưới tán bay hơi như đất hở; thực tế tán lá che nên bay hơi đất có thể nhỏ hơn).',
            en: 'Exact! 60 g − 18 g = 42 g estimated plant loss (under the simplifying assumption that soil under the canopy evaporates like bare soil; in reality canopy shade can lower soil evaporation).'
          });
        } else {
          setBi(solveMsg, {
            vi: 'Thử lại nhé: lấy tổng độ giảm của chậu có cây + đất hở trừ đi độ giảm của chậu đối chứng đất hở.',
            en: 'Try again: subtract the bare-soil control loss from the total loss of the plant + bare-soil pot.'
          });
        }
      });
      solveRow.appendChild(b);
    });
    s4.appendChild(solveRow);
    s4.appendChild(solveMsg);

    wrap.appendChild(s1);
    wrap.appendChild(s2);
    wrap.appendChild(s3);
    wrap.appendChild(s4);
    host.appendChild(wrap);
    syncStages();
    redraw();
  }

  KL.models = KL.models || {};
  KL.models['b7-water-budget/pot-balance'] = { CONDITIONS, evaluateBalance };
  KL.registerWidget('b7-water-budget/pot-balance', mount);
})();
