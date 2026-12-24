/* b8-excretion widgets: "b8-excretion/kidney-lab" (Science 8, Chapter VII, Lesson 35: Human excretory system).
 * Three interactive views with Predict -> Manipulate -> Explain flow, all driven by buttons:
 *   filter  - glomerulus filtration: red blood cells and large proteins stay in blood while part of the water, glucose,
 *             mineral salts and urea enters the filtrate (the rest stays in blood). What happens next is left to the questions.
 *   pathway - urine pathway: explore kidney, ureter, bladder, urethra (shuffled buttons so order is not spoiled).
 *   water   - drinking water & kidney stones: compare low water vs enough water visually without spoiling answers.
 * Pure model & drawing helpers exported at KL.widgets['b8-excretion/kidney-lab'].model so lesson.js reuses them.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', KIDNEY = '#b91c1c', KIDNEY_SOFT = '#fecaca',
    BLOOD = '#dc2626', URINE = '#eab308', URINE_DARK = '#b45309', URINE_PALE = '#fef08a',
    TUBE_EDGE = '#ca8a04', BLADDER = '#fef3c7', BLADDER_EDGE = '#d97706',
    WATER = '#0284c7', UREA = '#7c3aed', PROT = '#0f766e', SKIN = '#fde7d4', SKIN_EDGE = '#d6a77a',
    GREEN = '#15803d', VEIN = '#2563eb', TUBE_TEXT = '#a16207';

  var PATH_STEPS = [
    { id: 'kidney', name: { vi: 'Thận', en: 'Kidneys' }, role: { vi: 'Hai cơ quan hình hạt đậu nằm hai bên cột sống, nhận máu để lọc và tạo dịch lọc ban đầu', en: 'Two bean-shaped organs on either side of the spine that receive blood and filter it' } },
    { id: 'ureter', name: { vi: 'Ống dẫn nước tiểu', en: 'Ureters' }, role: { vi: 'Hai ống mảnh nối từ mỗi quả thận đi xuống phía dưới', en: 'Two narrow tubes running downward from each kidney' } },
    { id: 'bladder', name: { vi: 'Bóng đái (bàng quang)', en: 'Bladder' }, role: { vi: 'Túi cơ co giãn nằm ở bụng dưới, chứa tạm nước tiểu trước khi đi tiểu', en: 'A stretchy muscular sac in the lower abdomen that holds urine temporarily' } },
    { id: 'urethra', name: { vi: 'Ống đái', en: 'Urethra' }, role: { vi: 'Ống ngắn dẫn nước tiểu từ túi chứa ra ngoài cơ thể', en: 'Short tube carrying urine from the storage sac out of the body' } }
  ];

  /* Shuffled button display order in pane 2 so it does not spoil p-path */
  var PATH_BUTTON_ORDER = [2, 0, 3, 1];

  var PARTICLES = [
    { id: 'rbc', passes: false, vi: 'Tế bào máu đỏ', en: 'Red blood cell', r: 10, fill: BLOOD },
    { id: 'protein', passes: false, vi: 'Protein lớn', en: 'Large protein', r: 9, fill: PROT },
    { id: 'water', passes: true, vi: 'Nước', en: 'Water', r: 5, fill: WATER },
    { id: 'glucose', passes: true, vi: 'Glucose', en: 'Glucose', r: 4.5, fill: GREEN },
    { id: 'urea', passes: true, vi: 'Urea và chất thải', en: 'Urea and waste', r: 5, fill: UREA },
    { id: 'salt', passes: true, vi: 'Muối khoáng', en: 'Mineral salts', r: 4.5, fill: URINE_DARK }
  ];

  var model = {
    PATH_STEPS: PATH_STEPS,
    PARTICLES: PARTICLES,
    colors: { ink: INK, muted: MUTED, kidney: KIDNEY, kidneySoft: KIDNEY_SOFT, blood: BLOOD, urine: URINE, urineDark: URINE_DARK, urinePale: URINE_PALE, bladder: BLADDER, bladderEdge: BLADDER_EDGE, water: WATER, urea: UREA, prot: PROT, skin: SKIN, skinEdge: SKIN_EDGE, vein: VEIN, tubeText: TUBE_TEXT },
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
    return KL.svg.t(x, y, vi, en, { size: size || 23, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function arrow(x1, y1, x2, y2, color, w) { return KL.svg.arrow(x1, y1, x2, y2, color, w || 4); }
  function ln(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 2.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }

  /* One kidney, hilum towards the spine. side 1: on the left of the picture, side -1: on the right. */
  function kidney(x, y, side, scale, look) {
    function X(v) { return +(x + v * side * scale).toFixed(1); }
    function Y(v) { return +(y + v * scale).toFixed(1); }
    return '<path class="kidney" d="M' + X(12) + ',' + Y(-34) + ' C' + X(-34) + ',' + Y(-46) + ' ' + X(-38) + ',' + Y(46) + ' ' + X(12) + ',' + Y(34) +
      ' C' + X(28) + ',' + Y(28) + ' ' + X(10) + ',' + Y(12) + ' ' + X(10) + ',' + Y(0) + ' C' + X(10) + ',' + Y(-12) + ' ' + X(28) + ',' + Y(-28) + ' ' + X(12) + ',' + Y(-34) + ' Z" ' +
      (look || 'fill="' + KIDNEY_SOFT + '" stroke="' + KIDNEY + '" stroke-width="3"') + '/>';
  }

  /* Urinary system seen from the front (400 x 318), so the person's right side is on the left of the picture:
   * vena cava (blue) left, aorta (red) right; each kidney has one artery and one vein. The artery to the kidney on the left
   * passes behind the vena cava, the vein from the kidney on the right passes in front of the aorta.
   * o: { active: 'kidney'|'ureter'|'bladder'|'urethra'|null, labels: bool } */
  function system(o) {
    o = o || {};
    var act = o.active || null, s = '', i;
    function on(id, base, width) { return act === id ? 'stroke="#0284c7" stroke-width="' + (width + 2.5) + '"' : 'stroke="' + base + '" stroke-width="' + width + '"'; }
    function vessel(cls, d, color, width) { return '<path class="' + cls + '" d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + width + '" stroke-linecap="round"/>'; }
    for (i = 0; i < 7; i++) s += '<rect class="vertebra" x="126" y="' + (16 + i * 25) + '" width="48" height="19" rx="6" fill="#e7e5e4" stroke="#a8a29e" stroke-width="1.5"/>';
    s += vessel('aorta', 'M160,14 L160,190', BLOOD, 9) + vessel('artery', 'M156,82 L104,82', BLOOD, 4) +
      vessel('vena-cava', 'M140,14 L140,190', VEIN, 9) + vessel('vein', 'M136,96 L104,96', VEIN, 5) +
      vessel('artery', 'M164,76 L196,76', BLOOD, 4) + vessel('vein', 'M144,90 L196,90', VEIN, 5);
    s += '<g class="organ" data-organ="ureter">' +
      '<path class="ureter" d="M104,106 C116,150 128,192 138,216" fill="none" ' + on('ureter', TUBE_EDGE, 6) + ' stroke-linecap="round"/>' +
      '<path class="ureter" d="M196,100 C186,150 172,192 162,216" fill="none" ' + on('ureter', TUBE_EDGE, 6) + ' stroke-linecap="round"/></g>';
    var look = 'fill="' + KIDNEY_SOFT + '" ' + on('kidney', KIDNEY, 3);
    s += '<g class="organ" data-organ="kidney">' + kidney(92, 90, 1, 1, look) + kidney(208, 84, -1, 1, look) + '</g>';
    s += '<g class="organ" data-organ="urethra"><path class="urethra" d="M150,262 L150,298" fill="none" ' + on('urethra', TUBE_EDGE, 7) + ' stroke-linecap="round"/></g>';
    s += '<g class="organ" data-organ="bladder"><ellipse class="bladder" cx="150" cy="236" rx="34" ry="27" fill="' + (act === 'bladder' ? '#fde047' : BLADDER) + '" ' + on('bladder', BLADDER_EDGE, 3) + '/></g>';
    if (o.labels !== false) {
      s += ln('M235,80 L262,62', KIDNEY, 2) + T(268, 58, 'Thận', 'Kidneys', 23, KIDNEY, 'start') +
        ln('M184,150 L262,138', TUBE_TEXT, 2) + T(268, 132, 'Ống dẫn', 'Ureters', 23, TUBE_TEXT, 'start') +
        ln('M186,234 L262,212', TUBE_TEXT, 2) + T(268, 206, 'Bóng đái', 'Bladder', 23, TUBE_TEXT, 'start') +
        ln('M157,286 L262,286', TUBE_TEXT, 2) + T(268, 280, 'Ống đái', 'Urethra', 23, TUBE_TEXT, 'start');
    }
    return s;
  }

  /* Filter of the glomerulus (400 x 356). o: { filtered: bool }. Two of each small particle: before, all are in the blood;
   * after, one of each has gone down and one of each is still in the blood. Cells and proteins never move down. */
  function filterSvg(o) {
    o = o || {};
    var done = !!o.filtered, s = '', x;
    function dot(id, cx, cy, side) {
      var p = PARTICLES.filter(function (q) { return q.id === id; })[0], look = ' data-side="' + side + '" fill="' + p.fill + '" stroke="' + (id === 'rbc' ? '#7f1d1d' : id === 'protein' ? '#134e4a' : '#fff') + '" stroke-width="' + (p.passes ? 1 : 2) + '"/>';
      return id === 'protein'
        ? '<rect class="particle p-protein" x="' + (cx - 9) + '" y="' + (cy - 8) + '" width="18" height="16" rx="4"' + look
        : '<circle class="particle p-' + id + '" cx="' + cx + '" cy="' + cy + '" r="' + (p.r + 1) + '"' + look;
    }
    s += T(200, 24, 'Máu ở cầu thận', 'Blood in the glomerulus', 23, KIDNEY);
    s += '<path d="M36,134 L364,134 C360,206 300,236 200,236 C100,236 40,206 36,134 Z" fill="#fef9c3" stroke="' + TUBE_EDGE + '" stroke-width="3"/>';
    s += '<rect x="16" y="58" width="368" height="66" rx="14" fill="#fee2e2" stroke="' + KIDNEY + '" stroke-width="2.5"/>';
    for (x = 40; x <= 340; x += 27) s += '<rect class="filter-wall" x="' + x + '" y="122" width="19" height="11" rx="2" fill="#64748b"/>';
    [[62, 78], [168, 104], [262, 78], [346, 104]].forEach(function (p) { s += dot('rbc', p[0], p[1], 'blood'); });
    [[110, 100], [214, 78], [306, 104]].forEach(function (p) { s += dot('protein', p[0], p[1], 'blood'); });
    [['water', 88, 76], ['glucose', 138, 76], ['salt', 140, 106], ['urea', 190, 86]].forEach(function (p) { s += dot(p[0], p[1], p[2], 'blood'); });
    [['water', 238, 106, 100, 160], ['glucose', 286, 78, 166, 178], ['salt', 326, 76, 232, 160], ['urea', 86, 108, 298, 172]].forEach(function (p) {
      s += done ? dot(p[0], p[3], p[4], 'filtrate') : dot(p[0], p[1], p[2], 'blood');
    });
    s += done ? T(200, 206, 'Dịch lọc', 'Filtrate', 23, TUBE_TEXT) : T(200, 192, '?', '?', 34, TUBE_TEXT);
    s += dot('rbc', 30, 262, 'key') + T(48, 270, 'Tế bào máu', 'Blood cell', 23, INK, 'start') + dot('protein', 222, 262, 'key') + T(240, 270, 'Protein', 'Protein', 23, INK, 'start');
    [['water', 28, 'Nước', 'Water'], ['glucose', 112, 'Glucose', 'Glucose'], ['salt', 230, 'Muối', 'Salts'], ['urea', 312, 'Urea', 'Urea']].forEach(function (p) {
      s += dot(p[0], p[1], 311, 'key') + T(p[1] + 12, 319, p[2], p[3], 23, INK, 'start');
    });
    return s;
  }

  /* Hydration vs kidney stone crystals (400 x 256). level: 'low'|'enough'; nothing chosen yet: an empty beaker without a label */
  function waterSvg(level) {
    var h = model.hydration(level), s = '';
    /* beaker / glass of urine */
    s += '<path d="M132,32 L144,174 Q146,184 156,184 L244,184 Q254,184 256,174 L268,32 Z" fill="#f1f5f9" stroke="#64748b" stroke-width="3"/>';
    if (!h) return s;
    s += '<path d="M138,72 L144,174 Q146,182 156,182 L244,182 Q254,182 256,174 L262,72 Z" fill="' + h.urineColor + '" stroke="' + TUBE_EDGE + '" stroke-width="2"/>';
    s += '<ellipse cx="200" cy="72" rx="62" ry="8" fill="' + (level === 'enough' ? '#fef9c3' : '#f59e0b') + '" stroke="' + TUBE_EDGE + '" stroke-width="1.5"/>';
    /* salt crystals settled at bottom */
    var pts = [[162, 166], [182, 172], [202, 168], [222, 172], [240, 164], [190, 154], [216, 152]];
    for (var i = 0; i < h.crystals; i++) {
      var p = pts[i];
      s += '<polygon class="crystal" points="' + p[0] + ',' + (p[1] - 7) + ' ' + (p[0] + 6) + ',' + p[1] + ' ' + p[0] + ',' + (p[1] + 7) + ' ' + (p[0] - 6) + ',' + p[1] + '" fill="#78350f" stroke="#fef3c7" stroke-width="1.5"/>';
    }
    if (level === 'enough') {
      /* a glass of water beside the sample (nothing is poured into it) */
      s += '<path d="M36,42 L44,90 L76,90 L84,42 Z" fill="#bae6fd" stroke="' + WATER + '" stroke-width="2.5"/>';
      s += T(200, 218, 'Nước tiểu loãng, ít tinh thể', 'Dilute urine, few crystals', 23, WATER);
    } else {
      s += T(200, 218, 'Nước tiểu đặc, nhiều tinh thể', 'Dark urine, many crystals', 23, URINE_DARK);
    }
    return s;
  }

  model.draw = { kidney: kidney, system: system, filterSvg: filterSvg, waterSvg: waterSvg };

  /* ---------------------------------- DOM widget ---------------------------------- */
  function kidneyLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'filter', predicted: null, filtered: false, step: null, seenSteps: {}, water: null, seenWater: {} };
    var reported = {};
    function markDone(id) {
      if (!reported[id]) {
        reported[id] = true;
        ctx.done(id);
      }
    }

    KL.ui.addStyle('b8-excretion', '.ex8-lab .wk-seg button{min-height:46px}.ex8-pane[hidden]{display:none}.ex8-row{gap:.5rem;margin-top:.6rem}' +
      '.ex8-lab .ex8-row button,.ex8-lab .ex8-run{min-height:48px;font-size:1rem}.ex8-lab .ex8-run{margin-top:.6rem}' +
      '.ex8-lab .kl-svg{max-width:440px;display:block;margin:0 auto}.ex8-pred{background:#eff6ff;border:2px solid #93c5fd;border-radius:12px;padding:.75rem;margin-bottom:.75rem}');
    var wrap = h('div.ex8-lab');
    host.appendChild(wrap);

    function btn(role, label, fn) { return h('button', { type: 'button', 'data-role': role, 'aria-pressed': 'false', onclick: fn }, bi(label)); }
    function row(label, buttons) { return h('div.wk-seg.ex8-row', { role: 'group', 'aria-label': label.vi + ' / ' + label.en }, buttons); }
    function g(markup) { var n = el('g'); n.innerHTML = markup; return n; }
    function seg(label, role, options, get, set) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': label.vi + ' / ' + label.en });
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
      { value: 'pathway', label: { vi: '2. Các cơ quan bài tiết', en: '2. Urinary organs' } },
      { value: 'water', label: { vi: '3. Lượng nước uống', en: '3. Water intake' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); })]));

    /* ---------- Pane 1: Predict -> Manipulate -> Observe (Filter) ---------- */
    var fPane = h('div.ex8-pane');
    var predBox = h('div.ex8-pred', { 'data-role': 'predict-box' });
    var predMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'predict-msg' });
    var bPredYes = btn('pred-yes', { vi: 'Có, lọt vào dịch lọc cầu thận', en: 'Yes, into glomerular filtrate' }, function () { choosePred('yes'); });
    var bPredNo = btn('pred-no', { vi: 'Không, bị giữ lại trong máu', en: 'No, they stay in blood' }, function () { choosePred('no'); });
    predBox.appendChild(bi({ vi: 'Dự đoán trước khi lọc: tế bào máu đỏ có đi qua màng lọc cầu thận vào dịch lọc không?', en: 'Predict first: do red blood cells pass through the glomerular filter into the filtrate?' }, 'p', 'wk-label'));
    predBox.appendChild(row({ vi: 'Dự đoán của con', en: 'Your prediction' }, [bPredYes, bPredNo]));
    predBox.appendChild(predMsg);

    var fSvg = S.create(400, 356, { alt: { vi: 'Mạch máu có các hạt lớn nhỏ, bên dưới là màng lọc cầu thận và túi hứng dịch lọc', en: 'A blood vessel with large and small particles above the glomerular filter and the sac that collects the filtrate' } });
    var bFilter = h('button.wk-btn.ex8-run', { type: 'button', 'data-role': 'run-filter', onclick: function () {
      if (!st.predicted) {
        KL.ui.clear(fMsg).appendChild(bi({ vi: 'Con hãy chọn dự đoán ở khung phía trên trước khi bấm lọc máu nhé.', en: 'Pick your prediction in the box above before running filtration.' }));
        return;
      }
      st.filtered = !st.filtered;
      drawFilter();
      if (st.filtered) markDone('filter');
    } }, bi({ vi: 'Bắt đầu lọc máu', en: 'Run blood filtration' }));
    var fMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'filter-msg' });
    fPane.appendChild(predBox); fPane.appendChild(fSvg); fPane.appendChild(bFilter); fPane.appendChild(fMsg);

    function choosePred(val) {
      st.predicted = val;
      bPredYes.setAttribute('aria-pressed', val === 'yes' ? 'true' : 'false');
      bPredNo.setAttribute('aria-pressed', val === 'no' ? 'true' : 'false');
      KL.ui.clear(predMsg).appendChild(bi({ vi: 'Đã ghi nhận dự đoán. Giờ con bấm "Bắt đầu lọc máu" để quan sát kết quả.', en: 'Prediction noted. Now press "Run blood filtration" to observe what happens.' }));
      markDone('predict');
    }

    function drawFilter() {
      S.clear(fSvg); fSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 356, rx: 16, fill: '#f8fafc' }));
      fSvg.appendChild(g(filterSvg({ filtered: st.filtered })));
      KL.ui.clear(bFilter).appendChild(bi(st.filtered ? { vi: 'Đặt lại trước khi lọc', en: 'Reset before filtering' } : { vi: 'Bắt đầu lọc máu', en: 'Run blood filtration' }));
      KL.ui.clear(fMsg).appendChild(bi(st.filtered
        ? { vi: 'Con nhìn xem hạt nào còn ở mạch máu, hạt nào đã xuống túi dưới. So với dự đoán của con thì sao?', en: 'See which particles stay in the vessel and which reach the sac below. How does that compare with your prediction?' }
        : { vi: 'Máu mang các hạt lớn nhỏ khác nhau tới cầu thận. Con dự đoán rồi bấm nút để lọc máu.', en: 'Blood brings particles of different sizes to the glomerulus. Make a prediction, then press the button to filter.' }));
    }

    /* ---------- Pane 2: Urinary organs (shuffled buttons so order is not spoiled) ---------- */
    var pPane = h('div.ex8-pane');
    var pSvg = S.create(400, 318, { alt: { vi: 'Các cơ quan của hệ bài tiết nước tiểu', en: 'Organs of the human urinary system' } });
    var pBtns = PATH_BUTTON_ORDER.map(function (stepIdx) {
      var s2 = PATH_STEPS[stepIdx];
      return {
        idx: stepIdx,
        el: btn('step-' + s2.id, { vi: s2.name.vi, en: s2.name.en }, function () {
          st.step = stepIdx;
          st.seenSteps[s2.id] = true;
          drawPath();
          if (Object.keys(st.seenSteps).length >= 4) markDone('pathway');
        })
      };
    });
    var pMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'path-msg' });
    pPane.appendChild(pSvg);
    pPane.appendChild(row({ vi: 'Chọn cơ quan', en: 'Choose an organ' }, pBtns.map(function (b) { return b.el; })));
    pPane.appendChild(pMsg);

    function drawPath() {
      var cur = st.step !== null ? PATH_STEPS[st.step] : null;
      S.clear(pSvg); pSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 318, rx: 16, fill: '#f8fafc' }));
      pSvg.appendChild(g(system({ active: cur ? cur.id : null, labels: true })));
      pBtns.forEach(function (b) { b.el.setAttribute('aria-pressed', b.idx === st.step ? 'true' : 'false'); });
      KL.ui.clear(pMsg).appendChild(bi(cur
        ? { vi: cur.name.vi + ': ' + cur.role.vi + '. Con bấm đủ 4 cơ quan để lần theo hình xem nước tiểu đi đường nào.', en: cur.name.en + ': ' + cur.role.en + '. Tap all 4 organs and use the picture to trace how urine travels.' }
        : { vi: 'Bấm vào từng cơ quan (các nút đang xếp ngẫu nhiên) để xem nó nằm ở đâu và nối với phần nào.', en: 'Tap each organ (buttons are in shuffled order) to see where it is and what it joins.' }));
    }

    /* ---------- Pane 3: Water intake comparison (observation-only) ---------- */
    var wPane = h('div.ex8-pane');
    var wSvg = S.create(400, 256, { alt: { vi: 'So sánh nước tiểu khi uống ít nước và khi uống đủ nước', en: 'Comparing urine when drinking little water vs enough water' } });
    var wBtns = [
      btn('water-low', { vi: 'Uống ít nước', en: 'Little water' }, function () {
        st.water = 'low';
        st.seenWater.low = true;
        drawWater();
        if (st.seenWater.low && st.seenWater.enough) markDone('water');
      }),
      btn('water-enough', { vi: 'Uống đủ nước', en: 'Enough water' }, function () {
        st.water = 'enough';
        st.seenWater.enough = true;
        drawWater();
        if (st.seenWater.low && st.seenWater.enough) markDone('water');
      })
    ];
    var wMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'water-msg' });
    wPane.appendChild(wSvg); wPane.appendChild(row({ vi: 'Chọn mức uống nước', en: 'Choose a water level' }, wBtns)); wPane.appendChild(wMsg);

    function drawWater() {
      S.clear(wSvg); wSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 256, rx: 16, fill: '#f8fafc' }));
      wSvg.appendChild(g(waterSvg(st.water)));
      wBtns[0].setAttribute('aria-pressed', st.water === 'low' ? 'true' : 'false');
      wBtns[1].setAttribute('aria-pressed', st.water === 'enough' ? 'true' : 'false');
      KL.ui.clear(wMsg).appendChild(bi(st.water === 'low'
        ? { vi: 'Quan sát mẫu nước tiểu: màu vàng sẫm và có nhiều hạt tinh thể lắng dưới đáy cốc. Thử bấm mức còn lại để so sánh.', en: 'Observe the sample: dark yellow colour with many crystal specks at the bottom. Try the other level to compare.' }
        : st.water === 'enough'
          ? { vi: 'Quan sát mẫu nước tiểu: màu vàng nhạt và chỉ thấy rất ít hạt tinh thể. Con rút ra nhận xét gì về lượng nước uống?', en: 'Observe the sample: pale yellow colour with very few crystal specks. What do you notice about water intake?' }
          : { vi: 'Bấm lần lượt hai nút để so sánh màu sắc và số hạt tinh thể lắng ở đáy cốc.', en: 'Press both buttons to compare the colour and number of crystal specks at the bottom.' }));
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
