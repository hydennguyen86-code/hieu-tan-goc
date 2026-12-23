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
      weather: { vi: 'nắng nhẹ', en: 'mild sun' },
      pot1Start: 1200, pot1Loss: 32, // Plant + covered soil -> leaf transpiration
      pot2Start: 1050, pot2Loss: 12, // Bare moist soil -> soil evaporation
      pot3Start: 1200, pot3Loss: 44  // Idealised sum (assumes soil under canopy evaporates like bare soil)
    },
    windy: {
      id: 'windy',
      label: { vi: 'Nắng gắt, có gió (4 giờ)', en: 'Strong sun, breezy (4 h)' },
      short: { vi: 'Nắng gắt + gió · 4 giờ', en: 'Strong sun + wind · 4 h' },
      weather: { vi: 'nắng gắt + gió', en: 'strong sun + wind' },
      pot1Start: 1200, pot1Loss: 54,
      pot2Start: 1050, pot2Loss: 22,
      pot3Start: 1200, pot3Loss: 76
    }
  };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function T(x, y, vi, en, o) {
    var opts = o || {}, fs = opts.size || 21, gap = opts.gap || 25;
    var common = ' text-anchor="' + (opts.anchor || 'middle') + '" fill="' + (opts.fill || '#0f172a') + '" font-weight="' + (opts.weight || '700') + '"';
    if (vi === en) return '<text x="' + x + '" y="' + y + '" font-size="' + fs + '"' + common + '>' + esc(vi) + '</text>';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" font-size="' + fs + '"' + common + '>' + esc(vi) + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" font-size="18"' + common + '>' + esc(en) + '</text></g>';
  }

  /* ---- drawing parts: every length is k times the full-size pot (84 wide, 50 high) ---- */
  function r1(v) { return Math.round(v * 10) / 10; }
  function pts(list) { return list.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' '); }
  function leaf(x, y, dx, dy, w) {
    var len = Math.sqrt(dx * dx + dy * dy), nx = -dy / len * w, ny = dx / len * w, mx = x + dx / 2, my = y + dy / 2;
    return '<path d="M' + r1(x) + ' ' + r1(y) + ' Q' + r1(mx + nx) + ' ' + r1(my + ny) + ' ' + r1(x + dx) + ' ' + r1(y + dy) +
      ' Q' + r1(mx - nx) + ' ' + r1(my - ny) + ' ' + r1(x) + ' ' + r1(y) + ' Z" fill="#4ade80" stroke="#15803d" stroke-width="1.5"/>';
  }
  function plant(cx, soilY, k) {
    var s = '<line x1="' + cx + '" y1="' + r1(soilY) + '" x2="' + cx + '" y2="' + r1(soilY - 62 * k) + '" stroke="#15803d" stroke-width="' + r1(5 * k) + '" stroke-linecap="round"/>';
    [24, 42, 58].forEach(function (h) {
      s += leaf(cx, soilY - h * k, -34 * k, -12 * k, 11 * k) + leaf(cx, soilY - h * k, 34 * k, -12 * k, 11 * k);
    });
    return s + leaf(cx, soilY - 62 * k, 0, -24 * k, 10 * k);
  }
  /** o: { k, plant, wrap, tag } — wrap = clear film over the soil, tied round the stem; no wrap = open wet soil. */
  function pot(cx, top, o) {
    var k = o.k || 1, s = '';
    s += '<polygon data-role="pot" points="' + pts([[cx - 38 * k, top + 8 * k], [cx + 38 * k, top + 8 * k], [cx + 28 * k, top + 50 * k], [cx - 28 * k, top + 50 * k]]) + '" fill="#fdba74" stroke="#9a3412" stroke-width="1.5"/>';
    s += '<rect x="' + r1(cx - 42 * k) + '" y="' + r1(top) + '" width="' + r1(84 * k) + '" height="' + r1(10 * k) + '" fill="#fb923c" stroke="#9a3412" stroke-width="1.5"/>';
    s += '<ellipse data-role="soil" cx="' + cx + '" cy="' + r1(top) + '" rx="' + r1(37 * k) + '" ry="' + r1(7 * k) + '" fill="#78350f"/>';
    if (o.plant) s += plant(cx, top, k);
    if (o.wrap) {
      s += '<path data-role="film" d="M' + r1(cx - 44 * k) + ' ' + r1(top + 14 * k) + ' L' + r1(cx - 44 * k) + ' ' + r1(top - 3 * k) + ' Q' + r1(cx - 24 * k) + ' ' + r1(top - 15 * k) + ' ' + r1(cx - 4 * k) + ' ' + r1(top - 16 * k) +
        ' L' + r1(cx + 4 * k) + ' ' + r1(top - 16 * k) + ' Q' + r1(cx + 24 * k) + ' ' + r1(top - 15 * k) + ' ' + r1(cx + 44 * k) + ' ' + r1(top - 3 * k) + ' L' + r1(cx + 44 * k) + ' ' + r1(top + 14 * k) + ' Z" fill="#dbeafe" fill-opacity="0.82" stroke="#2563eb" stroke-width="1.8"/>' +
        '<line x1="' + r1(cx - 7 * k) + '" y1="' + r1(top - 15 * k) + '" x2="' + r1(cx + 7 * k) + '" y2="' + r1(top - 15 * k) + '" stroke="#dc2626" stroke-width="' + r1(4 * k) + '"/>';
    }
    if (o.tag) s += '<circle cx="' + cx + '" cy="' + r1(top + 29 * k) + '" r="16" fill="#ffffff" stroke="#9a3412" stroke-width="1.5"/>' + T(cx, r1(top + 29 * k + 7.5), o.tag, o.tag, { fill: '#7c2d12' });
    return s;
  }
  function scale(cx, y, txt, k) {
    k = k || 1;
    var s = '<rect x="' + r1(cx - 50 * k) + '" y="' + r1(y) + '" width="' + r1(100 * k) + '" height="' + r1(6 * k) + '" fill="#64748b"/>' +
      '<rect x="' + r1(cx - 54 * k) + '" y="' + r1(y + 6 * k) + '" width="' + r1(108 * k) + '" height="' + r1(46 * k) + '" rx="6" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>' +
      '<rect x="' + r1(cx - 46 * k) + '" y="' + r1(y + 12 * k) + '" width="' + r1(92 * k) + '" height="' + r1(34 * k) + '" rx="4" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>';
    return txt ? s + T(cx, y + 36, txt, txt) : s;
  }
  function sun(cx, cy, r) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#facc15" stroke="#ca8a04" stroke-width="1.5"/>';
    for (var i = 0; i < 8; i++) {
      var c = Math.cos(i * Math.PI / 4), d = Math.sin(i * Math.PI / 4);
      s += '<line x1="' + r1(cx + c * (r + 3)) + '" y1="' + r1(cy + d * (r + 3)) + '" x2="' + r1(cx + c * (r + 9)) + '" y2="' + r1(cy + d * (r + 9)) + '" stroke="#ca8a04" stroke-width="2.5"/>';
    }
    return s;
  }
  function wind(x, y) {
    return [0, 12, 24].map(function (d, i) {
      return '<path d="M' + x + ' ' + (y + d) + ' Q' + (x + 11) + ' ' + (y + d - 8) + ' ' + (x + 22) + ' ' + (y + d) + ' Q' + (x + 32) + ' ' + (y + d + 7) + ' ' + (x + 40 - i * 4) + ' ' + (y + d) + '" fill="none" stroke="#0369a1" stroke-width="3" stroke-linecap="round"/>';
    }).join('');
  }

  function evaluateBalance(state) {
    const c = CONDITIONS[state.condition] || CONDITIONS.mild;
    const weighed = !!state.weighed;
    const p1 = { start: c.pot1Start, end: weighed ? c.pot1Start - c.pot1Loss : c.pot1Start, loss: weighed ? c.pot1Loss : 0 };
    const p2 = { start: c.pot2Start, end: weighed ? c.pot2Start - c.pot2Loss : c.pot2Start, loss: weighed ? c.pot2Loss : 0 };
    const p3 = { start: c.pot3Start, end: weighed ? c.pot3Start - c.pot3Loss : c.pot3Start, loss: weighed ? c.pot3Loss : 0 };
    const leafSharePct = weighed ? Math.round((c.pot1Loss / c.pot3Loss) * 100) : 0;
    return { condition: c.id, short: c.short, weather: c.weather, weighed, p1, p2, p3, leafSharePct };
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
    const at = res.weighed ? { vi: 'Sau 4 giờ', en: 'After 4 h' } : { vi: 'Trước khi cân', en: 'Before' };
    const mass = (p) => (res.weighed ? `−${p.loss} g` : `${p.start} g`);
    const top = 152;
    const column = (cx, tag, p, o, vi, en, fill) => pot(cx, top, Object.assign({ tag }, o)) + scale(cx, top + 50, mass(p)) + T(cx, 280, vi, en, { fill });
    return [
      '<rect x="4" y="4" width="392" height="366" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      T(200, 30, `${at.vi} (${res.weather.vi})`, `${at.en} (${res.weather.en})`),
      sun(200, 96, res.condition === 'windy' ? 15 : 9),
      res.condition === 'windy' ? wind(236, 82) : '',
      column(72, '1', res.p1, { plant: true, wrap: true }, 'Đất bọc', 'Sealed soil', '#166534'),
      column(200, '2', res.p2, {}, 'Đất hở', 'Open soil', '#854d0e'),
      column(328, '3', res.p3, { plant: true }, 'Đất hở', 'Open soil', '#6d28d9'),
      T(200, 335, 'Số liệu giả sử · Cân cả hệ', 'Assumed data · Whole-pot scale', { fill: '#475569' })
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
    svg.setAttribute('viewBox', '0 0 400 374');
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

    /* Stage 4: Choose a fair control setup (avoids duplicating b7wb-p2 subtraction) */
    const s4 = mk(doc, 'div', 'kl-stage kl-stage-solve');
    s4.appendChild(mk(doc, 'p', 'kl-stage-title', {
      vi: 'Bước 4 · Chọn cách bố trí đối chứng: Muốn tách riêng phần nước thoát qua lá của cây húng quế trong 4 giờ, cần ghép cặp chậu nào đặt cạnh nhau?',
      en: 'Step 4 · Pick the fair control pair: To isolate leaf transpiration of a basil plant over 4 hours, which pair of pots should sit side by side?'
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
          vi: `Số liệu giả sử (${res.short.vi}): Chậu 1 −${res.p1.loss} g, Chậu 2 −${res.p2.loss} g, Chậu 3 −${res.p3.loss} g (giả định đất dưới tán bay hơi như đất hở; thực tế tán lá che nắng gió nên bay hơi đất có thể khác). ${comparePredictionVi(res)}`,
          en: `Hypothetical (${res.short.en}): Pot 1 −${res.p1.loss} g, Pot 2 −${res.p2.loss} g, Pot 3 −${res.p3.loss} g (assuming soil under the canopy evaporates like bare soil; in reality canopy shade/shelter can alter soil evaporation). ${comparePredictionEn(res)}`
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
            vi: 'Đúng! Chậu 3 mất nước theo hai đường: thoát hơi qua lá (như Chậu 1) và bay hơi ở mặt đất hở (như Chậu 2). Bước 4 đã mở!',
            en: 'Right! Pot 3 loses water two ways: leaf transpiration (like Pot 1) and bare-soil evaporation (like Pot 2). Step 4 is open!'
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

    const solveOpts = [
      { ok: false, vi: 'Hai chậu húng quế: một đặt nắng, một đặt râm', en: 'Two basil pots: one in sun, one in shade' },
      { ok: true, vi: 'Chậu húng quế bọc đất + chậu đất ẩm hở cùng nơi', en: 'Wrapped-soil basil pot + bare moist soil pot' },
      { ok: false, vi: 'Chậu húng quế đất hở + chậu rỗng không đất', en: 'Open-soil basil pot + empty pot without soil' },
      { ok: false, vi: 'Chậu bọc kín cả lá lẫn đất + chậu đất khô', en: 'Pot wrapping both leaves and soil + dry soil' }
    ];
    solveOpts.forEach((opt) => {
      const b = mk(doc, 'button', 'kl-btn', { vi: opt.vi, en: opt.en });
      b.setAttribute('type', 'button');
      b.addEventListener('click', () => {
        if (!state.explained) return;
        if (opt.ok) {
          state.solved = true;
          done('solve');
          setBi(solveMsg, {
            vi: 'Chính xác! Chậu bọc đất đo riêng thoát hơi qua lá, còn chậu đất ẩm hở đặt cạnh nhau đo phần bay hơi từ đất trong cùng điều kiện.',
            en: 'Right! The wrapped-soil pot isolates leaf transpiration, while the bare moist soil pot beside it measures soil evaporation under matching weather.'
          });
        } else {
          setBi(solveMsg, {
            vi: 'Chưa hợp lí: cần giữ cùng nắng gió và tách được phần thoát hơi qua lá khỏi bay hơi từ mặt đất ẩm.',
            en: 'Not quite: keep weather identical and separate leaf transpiration from moist-soil evaporation.'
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
