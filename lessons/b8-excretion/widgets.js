/* b8-excretion widgets: "b8-excretion/kidney-lab" (Science 8, Chapter VII, Lesson 35: Human excretory system).
 * Three interactive views with Predict -> Manipulate -> Explain flow, all driven by buttons:
 *   filter  - glomerulus filtration (30-40 A pores) & tubular reabsorption: red blood cells and large proteins stay
 *             in blood while water, glucose, mineral salts and urea enter glomerular filtrate; then the renal tubule
 *             reabsorbs needed water, glucose and salts back into blood, leaving final urine.
 *   pathway - urine pathway: step through kidney -> ureter -> bladder -> urethra, contrasting kidney (filters blood)
 *             with bladder (stores urine temporarily).
 *   water   - drinking water & kidney stones: compare low water (concentrated urine, crystals form) vs enough water
 *             (dilute urine, salts flushed out).
 * Pure model & drawing helpers exported at KL.widgets['b8-excretion/kidney-lab'].model so lesson.js reuses them.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', KIDNEY = '#b91c1c', KIDNEY_SOFT = '#fecaca',
    BLOOD = '#dc2626', URINE = '#eab308', URINE_DARK = '#b45309', URINE_PALE = '#fef08a',
    TUBE = '#fde68a', TUBE_EDGE = '#ca8a04', BLADDER = '#fef3c7', BLADDER_EDGE = '#d97706',
    WATER = '#0284c7', UREA = '#7c3aed', PROT = '#0f766e', SKIN = '#fde7d4', SKIN_EDGE = '#d6a77a',
    GREEN = '#15803d';

  var PATH_STEPS = [
    { id: 'kidney', name: { vi: 'Thận', en: 'Kidneys' }, role: { vi: 'Lọc máu, tạo ra nước tiểu', en: 'Filter blood and make urine' } },
    { id: 'ureter', name: { vi: 'Ống dẫn nước tiểu', en: 'Ureters' }, role: { vi: 'Dẫn nước tiểu từ thận xuống bóng đái', en: 'Carry urine from kidneys to bladder' } },
    { id: 'bladder', name: { vi: 'Bóng đái (bàng quang)', en: 'Bladder' }, role: { vi: 'Chứa tạm nước tiểu, không lọc máu', en: 'Stores urine temporarily, does not filter blood' } },
    { id: 'urethra', name: { vi: 'Ống đái', en: 'Urethra' }, role: { vi: 'Đưa nước tiểu ra ngoài cơ thể', en: 'Carries urine out of the body' } }
  ];

  var PARTICLES = [
    { id: 'rbc', passes: false, vi: 'Tế bào máu đỏ', en: 'Red blood cell', r: 10, fill: BLOOD },
    { id: 'protein', passes: false, vi: 'Protein lớn', en: 'Large protein', r: 9, fill: PROT },
    { id: 'water', passes: true, vi: 'Nước', en: 'Water', r: 5, fill: WATER },
    { id: 'glucose', passes: true, vi: 'Glucose (tái hấp thụ ở ống thận)', en: 'Glucose (reabsorbed in tubule)', r: 4.5, fill: GREEN },
    { id: 'urea', passes: true, vi: 'Urea và chất thải', en: 'Urea and waste', r: 5, fill: UREA },
    { id: 'salt', passes: true, vi: 'Muối khoáng', en: 'Mineral salts', r: 4.5, fill: URINE_DARK }
  ];

  var model = {
    PATH_STEPS: PATH_STEPS,
    PARTICLES: PARTICLES,
    colors: { ink: INK, muted: MUTED, kidney: KIDNEY, kidneySoft: KIDNEY_SOFT, blood: BLOOD, urine: URINE, urineDark: URINE_DARK, urinePale: URINE_PALE, bladder: BLADDER, bladderEdge: BLADDER_EDGE, water: WATER, urea: UREA, prot: PROT, skin: SKIN, skinEdge: SKIN_EDGE },
    pathOrder: function () { return PATH_STEPS.map(function (s) { return s.id; }); },
    passesFilter: function (id) {
      var p = PARTICLES.filter(function (x) { return x.id === id; })[0];
      return p ? p.passes : null;
    },
    hydration: function (level) {
      if (level === 'low') return { level: 'low', urineColor: '#d97706', crystals: 7, risk: 'high' };
      if (level === 'enough') return { level: 'enough', urineColor: '#fef08a', crystals: 1, risk: 'low' };
      return null;
    }
  };

  function T(x, y, vi, en, size, fill, anchor) {
    return KL.svg.t(x, y, vi, en, { size: size || 18, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function arrow(x1, y1, x2, y2, color, w) { return KL.svg.arrow(x1, y1, x2, y2, color, w || 4); }
  function ln(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 2.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }

  /* Full urinary system front view (400 x 320). o: { active: 'kidney'|'ureter'|'bladder'|'urethra'|null, labels: bool } */
  function system(o) {
    o = o || {};
    var act = o.active || null;
    var hl = function (id, base, w) { return act === id ? ' stroke="#0284c7" stroke-width="' + (w + 2) + '"' : ' stroke="' + base + '" stroke-width="' + w + '"'; };
    var s = '<path d="M56,320 L56,56 Q56,16 116,14 L284,14 Q344,16 344,56 L344,320 Z" fill="' + SKIN + '" stroke="' + SKIN_EDGE + '" stroke-width="3"/>';
    /* blood vessels to kidneys */
    s += ln('M192,18 L192,130 M208,18 L208,130', BLOOD, 5) + ln('M192,86 L152,86 M208,86 L248,86', BLOOD, 4);
    /* left & right kidneys (bean-shaped) */
    s += '<g class="organ" data-organ="kidney">' +
      '<path d="M150,52 C112,52 106,120 150,120 C166,120 166,102 158,92 C152,86 158,76 164,68 C168,58 162,52 150,52 Z" fill="' + KIDNEY_SOFT + '"' + hl('kidney', KIDNEY, 3.5) + '/>' +
      '<path d="M250,52 C288,52 294,120 250,120 C234,120 234,102 242,92 C248,86 242,76 236,68 C232,58 238,52 250,52 Z" fill="' + KIDNEY_SOFT + '"' + hl('kidney', KIDNEY, 3.5) + '/>' +
      '</g>';
    /* ureters */
    s += '<g class="organ" data-organ="ureter">' +
      '<path d="M158,96 Q162,158 182,212" fill="none"' + hl('ureter', TUBE_EDGE, 6) + ' stroke-linecap="round"/>' +
      '<path d="M242,96 Q238,158 218,212" fill="none"' + hl('ureter', TUBE_EDGE, 6) + ' stroke-linecap="round"/>' +
      '</g>';
    /* bladder */
    var bFill = act === 'bladder' || act === 'urethra' ? '#fde047' : BLADDER;
    s += '<g class="organ" data-organ="bladder">' +
      '<path d="M162,226 Q162,194 200,194 Q238,194 238,226 Q238,264 200,268 Q162,264 162,226 Z" fill="' + bFill + '"' + hl('bladder', BLADDER_EDGE, 3.5) + '/>' +
      '</g>';
    /* urethra */
    s += '<g class="organ" data-organ="urethra">' +
      '<path d="M200,268 L200,308" fill="none"' + hl('urethra', TUBE_EDGE, 7) + ' stroke-linecap="round"/>' +
      '</g>';
    /* urine flow arrows */
    if (act === 'kidney') s += arrow(192, 46, 158, 74, BLOOD, 4) + arrow(208, 46, 242, 74, BLOOD, 4);
    if (act === 'ureter') s += arrow(162, 132, 174, 184, URINE_DARK, 4) + arrow(238, 132, 226, 184, URINE_DARK, 4);
    if (act === 'bladder') s += arrow(180, 184, 192, 212, URINE_DARK, 4) + arrow(220, 184, 208, 212, URINE_DARK, 4);
    if (act === 'urethra') s += arrow(200, 266, 200, 304, URINE_DARK, 5);
    if (o.labels !== false) {
      s += T(94, 72, 'thận', 'kidney', 18, KIDNEY, 'end') + ln('M98,66 L124,78', MUTED, 2) +
        T(122, 158, 'ống dẫn', 'ureter', 18, TUBE_EDGE, 'end') + ln('M126,152 L166,152', MUTED, 2) +
        T(264, 232, 'bóng đái', 'bladder', 18, BLADDER_EDGE, 'start') + ln('M260,226 L238,226', MUTED, 2) +
        T(264, 294, 'ống đái', 'urethra', 18, TUBE_EDGE, 'start') + ln('M260,288 L206,288', MUTED, 2);
    }
    return s;
  }

  /* Filtration sieve diagram (400 x 260). o: { filtered: bool } */
  function filterSvg(o) {
    o = o || {};
    var done = !!o.filtered;
    var s = '';
    /* upper blood vessel */
    s += '<rect x="18" y="30" width="364" height="68" rx="14" fill="#fee2e2" stroke="' + BLOOD + '" stroke-width="3"/>';
    /* sieve membrane with 30-40 A pores */
    s += '<rect x="64" y="98" width="188" height="14" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>';
    for (var x = 80; x <= 232; x += 28) s += '<rect x="' + x + '" y="98" width="10" height="14" fill="#f8fafc"/>';
    /* lower glomerular filtrate / renal tubule chamber */
    s += '<rect x="44" y="112" width="228" height="84" rx="16" fill="' + URINE_PALE + '" stroke="' + TUBE_EDGE + '" stroke-width="3"/>';
    /* particles: large stay in blood, small pass into glomerular filtrate */
    var largePos = done ? [[274, 54], [312, 72], [344, 54], [240, 74]] : [[74, 54], [118, 72], [164, 54], [202, 74]];
    largePos.forEach(function (p, i) {
      var isRbc = i % 2 === 0;
      s += '<circle class="particle particle-' + (isRbc ? 'rbc' : 'protein') + '" data-side="blood" cx="' + p[0] + '" cy="' + p[1] + '" r="' + (isRbc ? 11 : 9) + '" fill="' + (isRbc ? BLOOD : PROT) + '" stroke="#fff" stroke-width="1.5"/>';
    });
    var smallPos = done
      ? [[88, 144], [120, 168], [156, 146], [192, 168], [224, 148], [164, 176]]
      : [[102, 54], [142, 62], [184, 56], [224, 62], [254, 56], [280, 68]];
    smallPos.forEach(function (p, i) {
      var cols = [WATER, GREEN, UREA, URINE_DARK];
      s += '<circle class="particle particle-small" data-side="' + (done ? 'filtrate' : 'blood') + '" cx="' + p[0] + '" cy="' + p[1] + '" r="5.5" fill="' + cols[i % 4] + '" stroke="#fff" stroke-width="1"/>';
    });
    s += arrow(26, 64, 64, 64, BLOOD, 4) + arrow(332, 64, 374, 64, BLOOD, 4);
    if (done) {
      s += arrow(120, 92, 120, 132, WATER, 4) + arrow(196, 92, 196, 132, UREA, 4);
      /* renal tubule reabsorption arrow returning glucose/water/salts to blood */
      s += arrow(284, 168, 284, 96, GREEN, 5);
      s += T(334, 136, 'tái hấp thụ', 'reabsorbed', 18, GREEN);
    }
    s += T(200, 22, 'Máu qua cầu thận', 'Blood in glomerulus', 18, BLOOD) +
      T(200, 224, done ? 'Dịch lọc -> ống thận tái hấp thụ' : 'Màng lọc cầu thận (30-40 Å)', done ? 'Filtrate -> tubule reabsorbs' : 'Glomerular filter (30-40 Å)', 18, INK);
    return s;
  }

  /* Hydration vs kidney stone crystals (400 x 230). level: 'low'|'enough' */
  function waterSvg(level) {
    var h = model.hydration(level || 'low');
    var s = '<rect x="116" y="24" width="168" height="156" rx="26" fill="' + h.urineColor + '" stroke="' + TUBE_EDGE + '" stroke-width="3.5"/>';
    var pts = [[154, 152], [180, 162], [206, 156], [232, 162], [250, 148], [192, 140], [220, 138]];
    for (var i = 0; i < h.crystals; i++) {
      var p = pts[i];
      s += '<polygon class="crystal" points="' + p[0] + ',' + (p[1] - 8) + ' ' + (p[0] + 7) + ',' + p[1] + ' ' + p[0] + ',' + (p[1] + 8) + ' ' + (p[0] - 7) + ',' + p[1] + '" fill="#78350f" stroke="#fef3c7" stroke-width="1.5"/>';
    }
    if (level === 'enough') {
      s += arrow(74, 54, 114, 74, WATER, 5) + T(58, 44, 'uống đủ', 'enough', 18, WATER) +
        T(200, 208, 'Nước tiểu loãng, muối dễ trôi', 'Dilute urine, salts flush out', 18, WATER);
    } else {
      s += T(200, 208, 'Nước tiểu đặc, muối dễ đóng sỏi', 'Concentrated urine, salts form stones', 18, URINE_DARK);
    }
    return s;
  }

  model.draw = { system: system, filterSvg: filterSvg, waterSvg: waterSvg };

  /* ---------------------------------- DOM widget ---------------------------------- */
  function kidneyLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'filter', predicted: null, filtered: false, step: 0, seenSteps: { 0: true }, water: 'low', seenWater: { low: true } };
    KL.ui.addStyle('b8-excretion', '.ex8-lab .wk-seg button{min-height:46px}.ex8-pane[hidden]{display:none}.ex8-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}' +
      '.ex8-row .wk-btn{min-height:48px;font-size:1rem}.ex8-row .wk-btn[aria-pressed="true"]{outline:3px solid #0284c7;outline-offset:1px}' +
      '.ex8-lab .kl-svg{max-width:440px;display:block;margin:0 auto}.ex8-pred{background:#eff6ff;border:2px solid #93c5fd;border-radius:12px;padding:.75rem;margin-bottom:.75rem}');
    var wrap = h('div.ex8-lab');
    host.appendChild(wrap);

    function btn(role, label, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, bi(label)); }
    function g(markup) { var n = el('g'); n.innerHTML = markup; return n; }
    function seg(label, role, options, get, set) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': o.value,
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn phần', en: 'Choose a part' }, 'view', [
      { value: 'filter', label: { vi: '1. Lọc máu ở thận', en: '1. Kidney filter' } },
      { value: 'pathway', label: { vi: '2. Đường đi nước tiểu', en: '2. Urine pathway' } },
      { value: 'water', label: { vi: '3. Uống nước và sỏi thận', en: '3. Water & stones' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); })]));

    /* ---------- Pane 1: Predict -> Manipulate -> Explain (Filter) ---------- */
    var fPane = h('div.ex8-pane');
    var predBox = h('div.ex8-pred', { 'data-role': 'predict-box' });
    var predMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'predict-msg' });
    var bPredYes = btn('pred-yes', { vi: 'Có, lọt vào dịch lọc cầu thận', en: 'Yes, into glomerular filtrate' }, function () { choosePred('yes'); });
    var bPredNo = btn('pred-no', { vi: 'Không, bị giữ lại trong máu', en: 'No, they stay in blood' }, function () { choosePred('no'); });
    predBox.appendChild(bi({ vi: 'Dự đoán trước khi lọc: tế bào máu đỏ có đi qua màng lọc cầu thận vào dịch lọc không?', en: 'Predict first: do red blood cells pass through the glomerular filter into the filtrate?' }, 'p', 'wk-label'));
    predBox.appendChild(h('div.ex8-row', null, [bPredYes, bPredNo]));
    predBox.appendChild(predMsg);

    var fSvg = S.create(400, 260, { alt: { vi: 'Sơ đồ màng lọc cầu thận và ống thận tái hấp thụ', en: 'Glomerular filter membrane and renal tubule reabsorption' } });
    var bFilter = btn('run-filter', { vi: 'Bắt đầu lọc máu', en: 'Run blood filtration' }, function () { st.filtered = !st.filtered; drawFilter(); });
    var fMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'filter-msg' });
    fPane.appendChild(predBox); fPane.appendChild(fSvg); fPane.appendChild(h('div.ex8-row', null, [bFilter])); fPane.appendChild(fMsg);

    function choosePred(val) {
      st.predicted = val;
      bPredYes.setAttribute('aria-pressed', val === 'yes' ? 'true' : 'false');
      bPredNo.setAttribute('aria-pressed', val === 'no' ? 'true' : 'false');
      KL.ui.clear(predMsg).appendChild(bi(val === 'no'
        ? { vi: 'Ghi nhận dự đoán của con. Giờ bấm "Bắt đầu lọc máu" để kiểm chứng.', en: 'Prediction noted. Now press "Run blood filtration" to check.' }
        : { vi: 'Ghi nhận dự đoán của con. Con bấm "Bắt đầu lọc máu" xem chuyện gì thật sự xảy ra nhé.', en: 'Prediction noted. Press "Run blood filtration" to see what really happens.' }));
      ctx.done('predict');
    }

    function drawFilter() {
      S.clear(fSvg); fSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 260, rx: 16, fill: '#f8fafc' }));
      fSvg.appendChild(g(filterSvg({ filtered: st.filtered })));
      KL.ui.clear(bFilter).appendChild(bi(st.filtered ? { vi: 'Đặt lại trước khi lọc', en: 'Reset before filtering' } : { vi: 'Bắt đầu lọc máu', en: 'Run blood filtration' }));
      KL.ui.clear(fMsg).appendChild(bi(st.filtered
        ? { vi: 'Giải thích: lỗ màng lọc (30-40 Å) giữ tế bào máu đỏ và protein lớn trong máu. Nước, glucose, muối khoáng và urea lọt qua tạo dịch lọc cầu thận; sau đó ống thận tái hấp thụ nước, glucose và muối cần thiết về máu, phần còn lại mới thành nước tiểu.', en: 'Explanation: tiny pores (30-40 Å) keep red blood cells and large proteins in blood. Water, glucose, salts and urea enter glomerular filtrate; the renal tubule then reabsorbs needed water, glucose and salts into blood, leaving final urine.' }
        : { vi: 'Máu mang tế bào máu, protein, nước, glucose và chất thải tới cầu thận. Bấm nút để lọc máu.', en: 'Blood brings blood cells, proteins, water, glucose and wastes to the glomerulus. Press the button to filter.' }));
      if (st.filtered) ctx.done('filter');
    }

    /* ---------- Pane 2: Urine pathway ---------- */
    var pPane = h('div.ex8-pane');
    var pSvg = S.create(400, 320, { alt: { vi: 'Các cơ quan của hệ bài tiết nước tiểu', en: 'Organs of the human urinary system' } });
    var pBtns = PATH_STEPS.map(function (s2, idx) {
      return btn('step-' + s2.id, { vi: (idx + 1) + '. ' + s2.name.vi, en: (idx + 1) + '. ' + s2.name.en }, function () {
        st.step = idx; st.seenSteps[idx] = true; drawPath();
      });
    });
    var pMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'path-msg' });
    pPane.appendChild(pSvg); pPane.appendChild(h('div.ex8-row', null, pBtns)); pPane.appendChild(pMsg);

    function drawPath() {
      var cur = PATH_STEPS[st.step];
      S.clear(pSvg); pSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 320, rx: 16, fill: '#f8fafc' }));
      pSvg.appendChild(g(system({ active: cur.id, labels: true })));
      pBtns.forEach(function (b, idx) { b.setAttribute('aria-pressed', idx === st.step ? 'true' : 'false'); });
      KL.ui.clear(pMsg).appendChild(bi({ vi: cur.name.vi + ': ' + cur.role.vi + '.', en: cur.name.en + ': ' + cur.role.en + '.' }));
      if (Object.keys(st.seenSteps).length >= 4) ctx.done('pathway');
    }

    /* ---------- Pane 3: Water & kidney stones ---------- */
    var wPane = h('div.ex8-pane');
    var wSvg = S.create(400, 230, { alt: { vi: 'So sánh nước tiểu khi uống ít nước và khi uống đủ nước', en: 'Comparing urine when drinking little water vs enough water' } });
    var wBtns = [
      btn('water-low', { vi: 'Uống ít nước', en: 'Little water' }, function () { st.water = 'low'; st.seenWater.low = true; drawWater(); }),
      btn('water-enough', { vi: 'Uống đủ nước', en: 'Enough water' }, function () { st.water = 'enough'; st.seenWater.enough = true; drawWater(); })
    ];
    var wMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'water-msg' });
    wPane.appendChild(wSvg); wPane.appendChild(h('div.ex8-row', null, wBtns)); wPane.appendChild(wMsg);

    function drawWater() {
      S.clear(wSvg); wSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 230, rx: 16, fill: '#f8fafc' }));
      wSvg.appendChild(g(waterSvg(st.water)));
      wBtns[0].setAttribute('aria-pressed', st.water === 'low' ? 'true' : 'false');
      wBtns[1].setAttribute('aria-pressed', st.water === 'enough' ? 'true' : 'false');
      KL.ui.clear(wMsg).appendChild(bi(st.water === 'low'
        ? { vi: 'Uống ít nước làm nước tiểu đặc, các muối như calcium oxalate dễ kết tinh tạo sỏi thận.', en: 'Drinking too little water makes urine concentrated, so salts like calcium oxalate can crystallise into kidney stones.' }
        : { vi: 'Uống đủ nước giúp nước tiểu loãng, cuốn trôi muối cặn ra ngoài và giảm nguy cơ sỏi thận.', en: 'Drinking enough water keeps urine dilute, flushing out extra salts and lowering the risk of kidney stones.' }));
      if (st.seenWater.low && st.seenWater.enough) ctx.done('water');
    }

    wrap.appendChild(fPane); wrap.appendChild(pPane); wrap.appendChild(wPane);
    function show() {
      fPane.hidden = st.view !== 'filter';
      pPane.hidden = st.view !== 'pathway';
      wPane.hidden = st.view !== 'water';
      if (st.view === 'filter') drawFilter();
      else if (st.view === 'pathway') drawPath();
      else drawWater();
    }
    show();
    return { destroy: function () {} };
  }

  kidneyLab.model = model;
  KL.registerWidget('b8-excretion/kidney-lab', kidneyLab);
})(typeof window !== 'undefined' ? window : globalThis);
