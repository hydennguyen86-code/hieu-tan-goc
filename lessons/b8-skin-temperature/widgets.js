/* b8-skin-temperature widgets: "b8-skin-temperature/thermo-lab" (Science 8, Chapter VII, Lesson 39: Skin & thermoregulation).
 * Three interactive views with Predict -> Manipulate -> Explain flow, all driven by buttons:
 *   thermo - hot vs cold thermoregulation: predict what happens to skin blood vessels when hot, then switch between
 *            Hot (capillaries dilate, hair muscles relax, sweat glands secrete sweat -> more heat loss) and
 *            Cold (capillaries constrict, hair stands up, no sweat, shivering makes heat -> less heat loss).
 *   layers - 3 layers of skin: epidermis (protection), dermis (vessels, sweat glands, receptors, hair), hypodermis (fat insulation).
 *   care   - clean vs dirty skin bacteria defense (~85% vs ~5%) & safe hot/cold protection habits.
 * Pure model & drawing helpers exported at KL.widgets['b8-skin-temperature/thermo-lab'].model so lesson.js reuses them.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', EPI = '#fed7aa', EPI_EDGE = '#c2410c',
    DERM = '#fecdd3', DERM_EDGE = '#e11d48', FAT = '#fef08a', FAT_EDGE = '#ca8a04',
    BLOOD = '#dc2626', SWEAT = '#0284c7', HEAT = '#ea580c', COLD = '#2563eb', HAIR = '#78350f';

  var LAYERS = [
    { id: 'epidermis', y: 58, name: { vi: 'Lớp biểu bì', en: 'Epidermis' }, role: { vi: 'Tầng sừng ngoài cùng chắn vi khuẩn, chống thấm nước; tầng tế bào sống tái tạo da', en: 'Outer horny layer blocks bacteria and water loss; living cells renew skin' } },
    { id: 'dermis', y: 142, name: { vi: 'Lớp bì', en: 'Dermis' }, role: { vi: 'Chứa mạch máu, tuyến mồ hôi, tuyến nhờn, cơ chân lông và thụ quan cảm giác', en: 'Contains blood vessels, sweat and oil glands, hair muscles and sensory receptors' } },
    { id: 'fat', y: 224, name: { vi: 'Lớp mỡ dưới da', en: 'Subcutaneous fat' }, role: { vi: 'Cách nhiệt giữ ấm và làm lớp đệm giảm va đập cơ học', en: 'Insulates body heat and cushions mechanical impacts' } }
  ];

  var model = {
    LAYERS: LAYERS,
    layerOrder: function () { return LAYERS.map(function (l) { return l.id; }); },
    thermoState: function (env) {
      if (env === 'hot') return { env: 'hot', capillaries: 'dilated', sweat: true, hairMuscle: 'relaxed', shiver: false, heatLoss: 'high' };
      if (env === 'cold') return { env: 'cold', capillaries: 'constricted', sweat: false, hairMuscle: 'contracted', shiver: true, heatLoss: 'low' };
      return null;
    },
    cleanliness: function (state) {
      if (state === 'clean') return { state: 'clean', bacteriaKilledPct: 85 };
      if (state === 'dirty') return { state: 'dirty', bacteriaKilledPct: 5 };
      return null;
    }
  };

  function T(x, y, vi, en, size, fill, anchor) {
    return KL.svg.t(x, y, vi, en, { size: size || 18, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function arrow(x1, y1, x2, y2, color, w) { return KL.svg.arrow(x1, y1, x2, y2, color, w || 4); }
  function ln(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 2.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }

  /* Thermoregulation cross-section (400 x 260). env: 'hot'|'cold' */
  function thermoSvg(env) {
    var hot = env !== 'cold';
    var s = '';
    /* skin surface and dermis */
    s += '<rect x="24" y="84" width="352" height="24" rx="4" fill="' + EPI + '" stroke="' + EPI_EDGE + '" stroke-width="2"/>';
    s += '<rect x="24" y="108" width="352" height="106" rx="8" fill="' + DERM + '" stroke="' + DERM_EDGE + '" stroke-width="2"/>';
    /* capillaries: thick dilated vs thin constricted */
    var capW = hot ? 9 : 3.5;
    s += '<path class="capillary" data-state="' + (hot ? 'dilated' : 'constricted') + '" d="M62,210 L62,138 Q62,118 98,118 Q134,118 134,138 L134,210" fill="none" stroke="' + BLOOD + '" stroke-width="' + capW + '" stroke-linecap="round"/>';
    /* hair shaft: leaning (relaxed) vs upright (goosebumps) */
    var hairD = hot ? 'M208,184 Q212,130 246,42' : 'M208,184 Q208,126 208,36';
    s += '<path class="hair" data-state="' + (hot ? 'relaxed' : 'contracted') + '" d="' + hairD + '" fill="none" stroke="' + HAIR + '" stroke-width="6" stroke-linecap="round"/>';
    /* sweat gland coil + duct */
    s += '<circle cx="312" cy="176" r="18" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>';
    s += ln('M312,158 L312,84', '#b45309', 4);
    if (hot) {
      /* sweat droplets & heat waves */
      [[302, 66], [316, 54], [326, 68]].forEach(function (p) {
        s += '<circle class="sweat-drop" cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="' + SWEAT + '"/>';
      });
      [74, 100, 126].forEach(function (x) { s += arrow(x, 78, x, 38, HEAT, 4); });
      s += T(200, 26, 'Trời nóng: dãn mạch, đổ mồ hôi', 'Hot: dilated vessels, sweating', 18, HEAT);
      s += T(200, 240, 'Tăng toả nhiệt giữ thân nhiệt ~37 °C', 'More heat loss keeps body ~37 °C', 18, INK);
    } else {
      s += arrow(98, 76, 98, 56, COLD, 3);
      s += T(200, 26, 'Trời lạnh: co mạch, dựng lông, run cơ', 'Cold: narrow vessels, goosebumps, shiver', 18, COLD);
      s += T(200, 240, 'Giảm toả nhiệt và run cơ sinh nhiệt', 'Less heat loss plus shivering heat', 18, INK);
    }
    return s;
  }

  /* 3-layer skin diagram (400 x 270). o: { active: 'epidermis'|'dermis'|'fat' } */
  function layersSvg(o) {
    o = o || {};
    var act = o.active || 'epidermis';
    var hl = function (id, base) { return act === id ? ' stroke="#0284c7" stroke-width="4"' : ' stroke="' + base + '" stroke-width="2"'; };
    var s = '';
    s += '<rect class="layer" data-layer="epidermis" x="24" y="34" width="186" height="44" rx="6" fill="' + EPI + '"' + hl('epidermis', EPI_EDGE) + '/>';
    s += '<rect class="layer" data-layer="dermis" x="24" y="78" width="186" height="114" rx="6" fill="' + DERM + '"' + hl('dermis', DERM_EDGE) + '/>';
    s += '<rect class="layer" data-layer="fat" x="24" y="192" width="186" height="58" rx="6" fill="' + FAT + '"' + hl('fat', FAT_EDGE) + '/>';
    /* simple dermis details: capillary + sweat gland + hair */
    s += ln('M58,186 L58,110 Q58,94 82,94 Q106,94 106,110 L106,186', BLOOD, 4);
    s += ln('M134,174 L144,16', HAIR, 5);
    s += '<circle cx="178" cy="156" r="14" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' + ln('M178,142 L178,34', '#b45309', 3);
    /* fat globules */
    [48, 84, 120, 156, 188].forEach(function (cx) {
      s += '<circle cx="' + cx + '" cy="221" r="14" fill="#fde047" stroke="' + FAT_EDGE + '" stroke-width="1.5"/>';
    });
    LAYERS.forEach(function (ly) {
      var isAct = ly.id === act;
      s += ln('M212,' + ly.y + ' L238,' + ly.y, isAct ? '#0284c7' : MUTED, isAct ? 3 : 1.5);
      s += T(244, ly.y + 6, ly.name.vi, ly.name.en, 18, isAct ? '#0284c7' : INK, 'start');
    });
    return s;
  }

  /* Skin cleanliness bacteria bar (400 x 210). state: 'clean'|'dirty' */
  function careSvg(state) {
    var clean = state !== 'dirty';
    var pct = clean ? 85 : 5;
    var barW = Math.round(280 * pct / 100);
    var s = '';
    s += T(200, 38, clean ? 'Da sạch diệt khoảng 85% vi khuẩn' : 'Da bẩn chỉ diệt khoảng 5% vi khuẩn', clean ? 'Clean skin kills ~85% of bacteria' : 'Dirty skin kills only ~5% of bacteria', 18, clean ? '#0f766e' : '#b91c1c');
    s += '<rect x="60" y="68" width="280" height="44" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>';
    s += '<rect class="kill-bar" x="60" y="68" width="' + barW + '" height="44" rx="12" fill="' + (clean ? '#0d9488' : '#dc2626') + '"/>';
    s += T(200, 96, pct + '%', pct + '%', 20, clean ? '#fff' : INK);
    s += T(200, 156, clean ? 'Tắm rửa sạch giúp da khoẻ và ít mụn' : 'Mồ hôi và bụi bẩn làm bít lỗ chân lông', clean ? 'Washing keeps skin healthy and clear' : 'Sweat and dirt clog skin pores', 18, INK);
    return s;
  }

  model.draw = { thermoSvg: thermoSvg, layersSvg: layersSvg, careSvg: careSvg };

  /* ---------------------------------- DOM widget ---------------------------------- */
  function thermoLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'thermo', predicted: null, env: 'hot', seenEnv: {}, layer: 'epidermis', seenLayers: { epidermis: true }, care: 'clean', seenCare: { clean: true } };
    KL.ui.addStyle('b8-skin-temperature', '.st8-lab .wk-seg button{min-height:46px}.st8-pane[hidden]{display:none}.st8-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}' +
      '.st8-row .wk-btn{min-height:48px;font-size:1rem}.st8-row .wk-btn[aria-pressed="true"]{outline:3px solid #ea580c;outline-offset:1px}' +
      '.st8-lab .kl-svg{max-width:440px;display:block;margin:0 auto}.st8-pred{background:#fff7ed;border:2px solid #fdba74;border-radius:12px;padding:.75rem;margin-bottom:.75rem}');
    var wrap = h('div.st8-lab');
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
      { value: 'thermo', label: { vi: '1. Trời nóng và lạnh', en: '1. Hot and cold' } },
      { value: 'layers', label: { vi: '2. 3 lớp của da', en: '2. 3 skin layers' } },
      { value: 'care', label: { vi: '3. Giữ da sạch', en: '3. Clean skin' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); })]));

    /* ---------- Pane 1: Predict -> Manipulate -> Explain (Thermo) ---------- */
    var tPane = h('div.st8-pane');
    var predBox = h('div.st8-pred', { 'data-role': 'predict-box' });
    var predMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'predict-msg' });
    var bPredDil = btn('pred-dilate', { vi: 'Mao mạch dưới da dãn rộng ra', en: 'Skin capillaries widen (dilate)' }, function () { choosePred('dilate'); });
    var bPredCon = btn('pred-constrict', { vi: 'Mao mạch dưới da co nhỏ lại', en: 'Skin capillaries narrow (constrict)' }, function () { choosePred('constrict'); });
    predBox.appendChild(bi({ vi: 'Dự đoán trước khi thử: khi trời nóng hoặc chạy mệt, mao mạch dưới da sẽ dãn ra hay co lại?', en: 'Predict first: when it is hot or you run hard, do skin capillaries widen or narrow?' }, 'p', 'wk-label'));
    predBox.appendChild(h('div.st8-row', null, [bPredDil, bPredCon]));
    predBox.appendChild(predMsg);

    var tSvg = S.create(400, 260, { alt: { vi: 'Phản ứng của da khi trời nóng và khi trời lạnh', en: 'Skin response in hot weather vs cold weather' } });
    var bHot = btn('env-hot', { vi: 'Trời nóng (38 °C)', en: 'Hot (38 °C)' }, function () { st.env = 'hot'; st.seenEnv.hot = true; drawThermo(); });
    var bCold = btn('env-cold', { vi: 'Trời lạnh (10 °C)', en: 'Cold (10 °C)' }, function () { st.env = 'cold'; st.seenEnv.cold = true; drawThermo(); });
    var tMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'thermo-msg' });
    tPane.appendChild(predBox); tPane.appendChild(tSvg); tPane.appendChild(h('div.st8-row', null, [bHot, bCold])); tPane.appendChild(tMsg);

    function choosePred(val) {
      st.predicted = val;
      bPredDil.setAttribute('aria-pressed', val === 'dilate' ? 'true' : 'false');
      bPredCon.setAttribute('aria-pressed', val === 'constrict' ? 'true' : 'false');
      KL.ui.clear(predMsg).appendChild(bi(val === 'dilate'
        ? { vi: 'Ghi nhận dự đoán của con. Giờ bấm lần lượt "Trời nóng" và "Trời lạnh" để kiểm chứng.', en: 'Prediction noted. Now press "Hot" and "Cold" to check.' }
        : { vi: 'Ghi nhận dự đoán của con. Bấm "Trời nóng" và "Trời lạnh" xem mao mạch thay đổi thế nào nhé.', en: 'Prediction noted. Press "Hot" and "Cold" to see how capillaries change.' }));
      ctx.done('predict');
    }

    function drawThermo() {
      S.clear(tSvg); tSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 260, rx: 16, fill: '#f8fafc' }));
      tSvg.appendChild(g(thermoSvg(st.env)));
      bHot.setAttribute('aria-pressed', st.env === 'hot' ? 'true' : 'false');
      bCold.setAttribute('aria-pressed', st.env === 'cold' ? 'true' : 'false');
      KL.ui.clear(tMsg).appendChild(bi(st.env === 'hot'
        ? { vi: 'Trời nóng: não ra lệnh dãn mao mạch dưới da, dãn cơ chân lông và tăng tiết mồ hôi. Mồ hôi bay hơi giúp mang nhiệt ra ngoài.', en: 'Hot: the brain widens skin capillaries, relaxes hair muscles and boosts sweat. Evaporating sweat carries heat away.' }
        : { vi: 'Trời lạnh: mao mạch dưới da co lại, cơ chân lông co (nổi da gà), không tiết mồ hôi để giảm mất nhiệt; lạnh quá cơ sẽ run để sinh nhiệt.', en: 'Cold: skin capillaries narrow, hair muscles tighten (goosebumps) and sweating stops to save heat; shivering produces extra heat.' }));
      if (st.seenEnv.hot && st.seenEnv.cold) ctx.done('thermo');
    }

    /* ---------- Pane 2: 3 Skin Layers ---------- */
    var lPane = h('div.st8-pane');
    var lSvg = S.create(400, 270, { alt: { vi: 'Cấu tạo 3 lớp của da: biểu bì, bì và mỡ dưới da', en: 'Three layers of skin: epidermis, dermis and subcutaneous fat' } });
    var lBtns = LAYERS.map(function (ly) {
      return btn('layer-' + ly.id, ly.name, function () { st.layer = ly.id; st.seenLayers[ly.id] = true; drawLayers(); });
    });
    var lMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'layer-msg' });
    lPane.appendChild(lSvg); lPane.appendChild(h('div.st8-row', null, lBtns)); lPane.appendChild(lMsg);

    function drawLayers() {
      var cur = LAYERS.filter(function (x) { return x.id === st.layer; })[0];
      S.clear(lSvg); lSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 270, rx: 16, fill: '#f8fafc' }));
      lSvg.appendChild(g(layersSvg({ active: cur.id })));
      lBtns.forEach(function (b, idx) { b.setAttribute('aria-pressed', LAYERS[idx].id === cur.id ? 'true' : 'false'); });
      KL.ui.clear(lMsg).appendChild(bi({ vi: cur.name.vi + ': ' + cur.role.vi + '.', en: cur.name.en + ': ' + cur.role.en + '.' }));
      if (Object.keys(st.seenLayers).length >= 3) ctx.done('layers');
    }

    /* ---------- Pane 3: Clean vs Dirty Skin ---------- */
    var cPane = h('div.st8-pane');
    var cSvg = S.create(400, 210, { alt: { vi: 'So sánh khả năng diệt vi khuẩn của da sạch và da bẩn', en: 'Comparing bacteria-killing power of clean vs dirty skin' } });
    var cBtns = [
      btn('care-clean', { vi: 'Da sạch', en: 'Clean skin' }, function () { st.care = 'clean'; st.seenCare.clean = true; drawCare(); }),
      btn('care-dirty', { vi: 'Da bẩn', en: 'Dirty skin' }, function () { st.care = 'dirty'; st.seenCare.dirty = true; drawCare(); })
    ];
    var cMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'care-msg' });
    cPane.appendChild(cSvg); cPane.appendChild(h('div.st8-row', null, cBtns)); cPane.appendChild(cMsg);

    function drawCare() {
      S.clear(cSvg); cSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 210, rx: 16, fill: '#f8fafc' }));
      cSvg.appendChild(g(careSvg(st.care)));
      cBtns[0].setAttribute('aria-pressed', st.care === 'clean' ? 'true' : 'false');
      cBtns[1].setAttribute('aria-pressed', st.care === 'dirty' ? 'true' : 'false');
      KL.ui.clear(cMsg).appendChild(bi(st.care === 'clean'
        ? { vi: 'Da sạch có khả năng diệt khoảng 85% vi khuẩn bám trên bề mặt, giảm nguy cơ viêm da và mụn trứng cá.', en: 'Clean skin kills about 85% of surface bacteria, lowering the risk of skin infections and acne.' }
        : { vi: 'Da bẩn chỉ diệt khoảng 5% vi khuẩn; tế bào chết và chất nhờn bít tắc lỗ chân lông dễ gây mụn và nấm da.', en: 'Dirty skin kills only about 5% of bacteria; dead cells and oil clog pores, encouraging acne and fungal infections.' }));
      if (st.seenCare.clean && st.seenCare.dirty) ctx.done('care');
    }

    wrap.appendChild(tPane); wrap.appendChild(lPane); wrap.appendChild(cPane);
    function show() {
      tPane.hidden = st.view !== 'thermo';
      lPane.hidden = st.view !== 'layers';
      cPane.hidden = st.view !== 'care';
      if (st.view === 'thermo') drawThermo();
      else if (st.view === 'layers') drawLayers();
      else drawCare();
    }
    show();
    return { destroy: function () {} };
  }

  thermoLab.model = model;
  KL.registerWidget('b8-skin-temperature/thermo-lab', thermoLab);
})(typeof window !== 'undefined' ? window : globalThis);
