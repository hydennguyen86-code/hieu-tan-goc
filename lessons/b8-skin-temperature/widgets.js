/* b8-skin-temperature widgets: "b8-skin-temperature/thermo-lab" (Science 8, Chapter VII, Lesson 39: Skin & thermoregulation).
 * Three interactive views with Predict -> Manipulate -> Explain flow, all driven by buttons:
 *   thermo - hot vs cold thermoregulation: neutral skin first, predict, then compare what the skin does.
 *   layers - 3 layers of skin (buttons shuffled so order does not spoil b8-st-p1).
 *   care   - clean vs unwashed skin: more / fewer bacteria killed, no numbers (no medical source for a percentage was found).
 * Hair muscle: it runs from low on the hair root to the top of the dermis on the side the hair leans to, so pulling makes the hair stand up.
 * Pure model & drawing helpers exported at KL.widgets['b8-skin-temperature/thermo-lab'].model so lesson.js reuses them.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#475569', EPI = '#fed7aa', EPI_EDGE = '#c2410c',
    DERM = '#fecdd3', DERM_EDGE = '#e11d48', FAT = '#fef08a', FAT_EDGE = '#ca8a04',
    BLOOD = '#dc2626', SWEAT = '#38bdf8', SWEAT_EDGE = '#0284c7', HEAT = '#c2410c', COLD = '#1d4ed8', HAIR = '#78350f', MUSCLE = '#be123c';

  var LAYERS = [
    { id: 'epidermis', y: 60, name: { vi: 'Biểu bì', en: 'Epidermis' },
      obs: { vi: 'Tiếp xúc với không khí; có tầng sừng chắn vi khuẩn và tầng tế bào sống tạo da mới.', en: 'Touches the air; its horny layer keeps microbes out while living cells make new skin.' } },
    { id: 'dermis', y: 152, name: { vi: 'Lớp bì', en: 'Dermis' },
      obs: { vi: 'Có mạch máu nhỏ, tuyến mồ hôi, tuyến nhờn, cơ chân lông và thụ quan.', en: 'Holds small blood vessels, sweat and oil glands, hair muscles and sensory receptors.' } },
    { id: 'fat', y: 240, name: { vi: 'Mỡ dưới da', en: 'Fat layer' },
      obs: { vi: 'Gồm nhiều tế bào mỡ tròn; giúp cơ thể giữ ấm.', en: 'Made of many round fat cells; helps keep the body warm.' } }
  ];

  /* Shuffled button display order for layers pane so button order does not spoil b8-st-p1 */
  var LAYER_BUTTON_ORDER = [2, 0, 1];

  var model = {
    LAYERS: LAYERS,
    LAYER_BUTTON_ORDER: LAYER_BUTTON_ORDER,
    layerOrder: function () { return LAYERS.map(function (l) { return l.id; }); },
    thermoState: function (env) {
      if (env === 'hot') return { env: 'hot', capillaries: 'dilated', sweat: true, hairMuscle: 'relaxed', shiver: false, heatLoss: 'high' };
      if (env === 'cold') return { env: 'cold', capillaries: 'constricted', sweat: false, hairMuscle: 'contracted', shiver: true, heatLoss: 'low' };
      return null;
    },
    /* only the order clean > dirty is used; the numbers are never shown */
    cleanliness: function (state) {
      if (state === 'clean') return { state: 'clean', bacteriaKilledPct: 85 };
      if (state === 'dirty') return { state: 'dirty', bacteriaKilledPct: 5 };
      return null;
    }
  };

  function T(x, y, vi, en, size, fill, anchor) {
    return KL.svg.t(x, y, vi, en, { size: size || 23, weight: 700, fill: fill || INK, anchor: anchor || 'middle' });
  }
  function arrow(x1, y1, x2, y2, color, w) { return KL.svg.arrow(x1, y1, x2, y2, color, w || 4); }
  function ln(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 2.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }
  function box(x, y, w, h, fill, stroke, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 4 : r) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>'; }
  function drop(x, y) { return '<circle class="sweat-drop" cx="' + x + '" cy="' + y + '" r="5.5" fill="' + SWEAT + '" stroke="' + SWEAT_EDGE + '" stroke-width="1.5"/>'; }

  /* Skin cross-section (400 x 296). env: 'hot' | 'cold' | null = before the test: middle-sized vessel, no sweat, no goosebump, no heat arrows */
  function thermoSvg(env) {
    var hot = env === 'hot', cold = env === 'cold', s = '';
    s += box(20, 84, 360, 24, EPI, EPI_EDGE) + box(20, 108, 360, 96, DERM, DERM_EDGE) + box(20, 204, 360, 34, FAT, FAT_EDGE);
    [44, 82, 120, 158, 196, 234, 272, 310, 348].forEach(function (x) { s += '<circle cx="' + x + '" cy="221" r="11" fill="#fde047" stroke="' + FAT_EDGE + '" stroke-width="1.5"/>'; });
    if (cold) s += '<path class="goosebump" d="M176,84 Q196,66 216,84 Z" fill="' + EPI + '" stroke="' + EPI_EDGE + '" stroke-width="2"/>';
    s += ln('M54,203 L54,140 Q54,122 84,122 Q114,122 114,140 L114,203', BLOOD, hot ? 12 : cold ? 4 : 7.5, ' class="capillary" data-state="' + (hot ? 'dilated' : cold ? 'constricted' : 'normal') + '"');
    if (cold) s += ln('M192,186 L196,36', HAIR, 6, ' class="hair" data-state="upright"') + ln('M194,166 Q212,146 224,110', MUSCLE, 7, ' class="hair-muscle"');
    else s += ln('M176,186 L236,40', HAIR, 6, ' class="hair" data-state="relaxed"') + ln('M184,170 Q214,150 232,110', MUSCLE, 4, ' class="hair-muscle"');
    s += '<ellipse cx="' + (cold ? 192 : 176) + '" cy="188" rx="8" ry="10" fill="#fde68a" stroke="' + HAIR + '" stroke-width="2"/>';
    s += '<circle class="gland" cx="310" cy="176" r="16" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' + ln('M310,160 L310,84', '#b45309', 4);
    if (hot) {
      s += drop(298, 74) + drop(312, 66) + drop(326, 75);
      [62, 84, 106].forEach(function (x) { s += '<g class="heat-out">' + arrow(x, 78, x, 42, HEAT, 4) + '</g>'; });
      s += T(200, 262, 'Trời nóng 38 °C', 'Hot, 38 °C', 23, HEAT);
    } else if (cold) {
      s += '<g class="heat-out">' + arrow(84, 78, 84, 58, COLD, 3) + '</g>';
      s += T(200, 262, 'Trời lạnh 10 °C', 'Cold, 10 °C', 23, COLD);
    } else {
      s += T(200, 262, 'Da trước khi thử', 'Skin before the test', 23, INK);
    }
    return s;
  }

  /* 3-layer skin cross-section (400 x 304). o: { active: 'epidermis' | 'dermis' | 'fat' | null } */
  function layersSvg(o) {
    var act = (o && o.active) || null;
    function hl(id, base) { return act === id ? ' stroke="#0284c7" stroke-width="4"' : ' stroke="' + base + '" stroke-width="2"'; }
    var R = {
      epidermis: '<rect class="layer" data-layer="epidermis" x="18" y="34" width="182" height="46" rx="6" fill="' + EPI + '"' + hl('epidermis', EPI_EDGE) + '/>',
      dermis: '<rect class="layer" data-layer="dermis" x="18" y="80" width="182" height="122" rx="6" fill="' + DERM + '"' + hl('dermis', DERM_EDGE) + '/>',
      fat: '<rect class="layer" data-layer="fat" x="18" y="202" width="182" height="68" rx="6" fill="' + FAT + '"' + hl('fat', FAT_EDGE) + '/>'
    };
    /* the chosen layer is drawn last so that its whole outline shows */
    var s = ['epidermis', 'dermis', 'fat'].sort(function (a, b) { return (a === act) - (b === act); }).map(function (id) { return R[id]; }).join('');
    s += ln('M44,196 L44,114 Q44,98 66,98 Q88,98 88,114 L88,196', BLOOD, 4);
    s += '<ellipse cx="116" cy="184" rx="7" ry="10" fill="#fde68a" stroke="' + HAIR + '" stroke-width="1.5"/>';
    s += ln('M116,182 L136,16', HAIR, 5) + ln('M118,164 Q134,140 142,84', MUSCLE, 4, ' class="hair-muscle"');
    s += '<circle cx="172" cy="166" r="14" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' + ln('M172,152 L172,34', '#b45309', 3);
    [38, 72, 108, 144, 180].forEach(function (cx) { s += '<circle cx="' + cx + '" cy="236" r="14" fill="#fde047" stroke="' + FAT_EDGE + '" stroke-width="1.5"/>'; });
    LAYERS.forEach(function (ly) {
      var on = ly.id === act;
      s += ln('M204,' + ly.y + ' L232,' + ly.y, on ? '#0369a1' : MUTED, on ? 3 : 1.5);
      s += T(238, ly.y + 4, ly.name.vi, ly.name.en, 23, on ? '#0369a1' : INK, 'start');
    });
    return s;
  }

  /* Bacteria on a piece of skin (400 x 290): green = alive, grey = killed. A picture of "more / fewer", not data. state: 'clean' | 'dirty' | null */
  function careSvg(state) {
    var killed = state === 'clean' ? 15 : state === 'dirty' ? 4 : 0, s = box(30, 24, 340, 118, EPI, EPI_EDGE, 16), i;
    if (state === 'dirty') [[52, 46], [128, 74], [208, 104], [288, 48], [348, 92]].forEach(function (p) { s += '<ellipse class="grime" cx="' + p[0] + '" cy="' + p[1] + '" rx="15" ry="7" fill="#a8a29e" fill-opacity="0.6"/>'; });
    function germ(x, y, dead) {
      return '<ellipse class="germ-' + (dead ? 'killed' : 'alive') + '" cx="' + x + '" cy="' + y + '" rx="11" ry="6" fill="' + (dead ? '#f1f5f9' : '#22c55e') + '" stroke="' + (dead ? '#64748b' : '#14532d') + '" stroke-width="2"' + (dead ? ' stroke-dasharray="3 3"' : '') + '/>';
    }
    for (i = 0; i < 20; i++) s += germ(68 + (i % 5) * 66, 46 + Math.floor(i / 5) * 25, (i * 7) % 20 < killed);
    s += state === 'clean' ? T(200, 180, 'Da sạch: diệt được nhiều hơn', 'Clean skin: more killed', 23, '#0f766e')
      : state === 'dirty' ? T(200, 180, 'Da chưa rửa: diệt ít hơn', 'Unwashed skin: fewer killed', 23, '#b91c1c')
        : T(200, 180, 'Vi khuẩn lúc bắt đầu', 'Bacteria at the start', 23, INK);
    return s + germ(48, 236, false) + T(68, 244, 'còn sống', 'alive', 23, '#14532d', 'start') + germ(230, 236, true) + T(250, 244, 'bị diệt', 'killed', 23, MUTED, 'start');
  }

  model.draw = { thermoSvg: thermoSvg, layersSvg: layersSvg, careSvg: careSvg };

  /* ---------------------------------- DOM widget ---------------------------------- */
  function thermoLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'thermo', predicted: null, env: null, seenEnv: {}, layer: null, seenLayers: {}, care: null, seenCare: {} };
    var reported = {};
    function markDone(id) {
      if (reported[id]) return;
      reported[id] = true;
      ctx.done(id);
    }

    KL.ui.addStyle('b8-skin-temperature', '.st8-lab .wk-seg button{min-height:46px}.st8-pane[hidden]{display:none}.st8-pane>.wk-seg{margin-top:.6rem}' +
      '.st8-lab .kl-svg{max-width:440px;display:block;margin:0 auto}.st8-pred{background:#fff7ed;border:2px solid #fdba74;border-radius:12px;padding:.75rem;margin-bottom:.75rem}');
    var wrap = h('div.st8-lab');
    host.appendChild(wrap);

    function btn(role, label, fn) { return h('button', { type: 'button', 'data-role': role, 'aria-pressed': 'false', onclick: fn }, bi(label)); }
    function group(label, buttons) { return h('div.wk-seg', { role: 'group', 'aria-label': label.vi + ' / ' + label.en }, buttons); }
    function press(b, on) { b.setAttribute('aria-pressed', on ? 'true' : 'false'); }
    function say(where, vi, en) { KL.ui.clear(where).appendChild(bi({ vi: vi, en: en })); }
    function g(markup) { var n = el('g'); n.innerHTML = markup; return n; }
    function paint(svg, height, markup) {
      S.clear(svg); svg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: height, rx: 16, fill: '#f8fafc' })); svg.appendChild(g(markup));
    }

    var VIEWS = [['thermo', { vi: '1. Trời nóng và lạnh', en: '1. Hot and cold' }],
      ['layers', { vi: '2. 3 lớp của da', en: '2. 3 skin layers' }],
      ['care', { vi: '3. Giữ da sạch', en: '3. Clean skin' }]];
    var vBtns = VIEWS.map(function (v) {
      return h('button', { type: 'button', 'data-value': v[0], 'aria-pressed': 'false', onclick: function () { st.view = v[0]; show(); } }, bi(v[1]));
    });
    var viewBox = group({ vi: 'Chọn phần', en: 'Choose a part' }, vBtns);
    viewBox.setAttribute('data-role', 'view');
    wrap.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Chọn phần', en: 'Choose a part' }, 'span', 'wk-label'), viewBox])]));

    /* ---------- Pane 1: Predict -> Manipulate -> Explain (Thermo) ---------- */
    var tPane = h('div.st8-pane');
    var predBox = h('div.st8-pred', { 'data-role': 'predict-box' });
    var predMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'predict-msg' });
    var bPredDil = btn('pred-dilate', { vi: 'Mao mạch dưới da dãn rộng hơn', en: 'Skin capillaries widen (dilate)' }, function () { choosePred('dilate'); });
    var bPredCon = btn('pred-constrict', { vi: 'Mao mạch dưới da co hẹp lại', en: 'Skin capillaries narrow (constrict)' }, function () { choosePred('constrict'); });
    predBox.appendChild(bi({ vi: 'Dự đoán trước khi thử: khi trời nóng 38 °C, mao mạch dưới da sẽ rộng ra hay hẹp lại?', en: 'Predict first: in 38 °C heat, do skin capillaries widen or narrow?' }, 'p', 'wk-label'));
    predBox.appendChild(group({ vi: 'Dự đoán', en: 'Prediction' }, [bPredDil, bPredCon]));
    predBox.appendChild(predMsg);

    var tSvg = S.create(400, 296, { alt: { vi: 'Mặt cắt da: mạch máu đỏ, một sợi lông và một tuyến mồ hôi', en: 'Skin cross-section: a red blood vessel, a hair and a sweat gland' } });
    function test(env) {
      return function () {
        if (!st.predicted) { say(tMsg, 'Con chọn một dự đoán ở khung trên trước đã nhé.', 'Pick a prediction in the box above first.'); return; }
        st.env = env; st.seenEnv[env] = true; drawThermo();
      };
    }
    var bHot = btn('env-hot', { vi: 'Trời nóng (38 °C)', en: 'Hot (38 °C)' }, test('hot'));
    var bCold = btn('env-cold', { vi: 'Trời lạnh (10 °C)', en: 'Cold (10 °C)' }, test('cold'));
    var tMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'thermo-msg' });
    tPane.appendChild(predBox); tPane.appendChild(tSvg); tPane.appendChild(group({ vi: 'Chọn thời tiết', en: 'Choose the weather' }, [bHot, bCold])); tPane.appendChild(tMsg);

    function choosePred(val) { st.predicted = val; markDone('predict'); drawThermo(); }

    function drawThermo() {
      paint(tSvg, 296, thermoSvg(st.env));
      press(bPredDil, st.predicted === 'dilate'); press(bPredCon, st.predicted === 'constrict');
      press(bHot, st.env === 'hot'); press(bCold, st.env === 'cold');
      if (!st.predicted) say(predMsg, 'Chưa có dự đoán.', 'No prediction yet.');
      else if (!st.seenEnv.hot) say(predMsg, 'Đã ghi dự đoán. Con bấm Trời nóng để kiểm tra.', 'Prediction noted. Press Hot to check it.');
      else if (st.predicted === 'dilate') say(predMsg, 'Dự đoán này khớp với hình lúc trời nóng.', 'This prediction matches the hot picture.');
      else say(predMsg, 'Dự đoán này chưa khớp với hình lúc trời nóng. Con so lại mạch máu đỏ nhé.', 'This prediction does not match the hot picture. Compare the red vessel again.');
      if (st.env === 'hot') say(tMsg, 'Quan sát ở 38 °C: đường mạch máu đỏ rộng ra, sợi lông nằm nghiêng, giọt mồ hôi xuất hiện trên da.', 'At 38 °C: the red vessel widens, the hair leans over and drops of sweat appear on the skin.');
      else if (st.env === 'cold') say(tMsg, 'Quan sát ở 10 °C: đường mạch máu đỏ hẹp lại, cơ chân lông co kéo sợi lông dựng lên, da nổi nốt sần; không thấy giọt mồ hôi.', 'At 10 °C: the red vessel narrows, the hair muscle pulls the hair upright, the skin forms a bump; no sweat is seen.');
      else if (st.predicted) say(tMsg, 'Bấm từng nút thời tiết để xem da thay đổi.', 'Press each weather button to see the skin change.');
      else say(tMsg, 'Con chọn một dự đoán ở khung trên, rồi thử hai loại thời tiết.', 'Pick a prediction above, then try both kinds of weather.');
      if (st.seenEnv.hot && st.seenEnv.cold) markDone('thermo');
    }

    /* ---------- Pane 2: 3 Skin Layers (buttons shuffled) ---------- */
    var lPane = h('div.st8-pane');
    var lSvg = S.create(400, 304, { alt: { vi: 'Mặt cắt 3 lớp của da người', en: 'Cross-section of the 3 human skin layers' } });
    var lBtns = LAYER_BUTTON_ORDER.map(function (idx) {
      var ly = LAYERS[idx];
      return btn('layer-' + ly.id, ly.name, function () { st.layer = ly.id; st.seenLayers[ly.id] = true; drawLayers(); });
    });
    var lMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'layer-msg' });
    lPane.appendChild(lSvg); lPane.appendChild(group({ vi: 'Chọn lớp da', en: 'Choose a skin layer' }, lBtns)); lPane.appendChild(lMsg);

    function drawLayers() {
      var cur = LAYERS.filter(function (x) { return x.id === st.layer; })[0];
      paint(lSvg, 304, layersSvg({ active: st.layer }));
      lBtns.forEach(function (b, i) { press(b, LAYERS[LAYER_BUTTON_ORDER[i]].id === st.layer); });
      if (!cur) say(lMsg, 'Bấm từng nút để tìm lớp đó trên mặt cắt da.', 'Press each button to find that layer in the cross-section.');
      else say(lMsg, cur.name.vi + ': ' + cur.obs.vi, cur.name.en + ': ' + cur.obs.en);
      if (Object.keys(st.seenLayers).length >= 3) markDone('layers');
    }

    /* ---------- Pane 3: Clean vs Unwashed Skin ---------- */
    var cPane = h('div.st8-pane');
    var cSvg = S.create(400, 290, { alt: { vi: 'Vi khuẩn trên một mảng da: con màu xanh còn sống, con màu xám đã bị diệt', en: 'Bacteria on a patch of skin: green ones are alive, grey ones have been killed' } });
    var cBtns = [
      btn('care-clean', { vi: 'Da sạch', en: 'Clean skin' }, function () { st.care = 'clean'; st.seenCare.clean = true; drawCare(); }),
      btn('care-dirty', { vi: 'Da chưa rửa', en: 'Unwashed skin' }, function () { st.care = 'dirty'; st.seenCare.dirty = true; drawCare(); })
    ];
    var cMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'care-msg' });
    cPane.appendChild(cSvg); cPane.appendChild(group({ vi: 'Chọn mảng da', en: 'Choose a patch of skin' }, cBtns)); cPane.appendChild(cMsg);

    function drawCare() {
      paint(cSvg, 290, careSvg(st.care));
      press(cBtns[0], st.care === 'clean'); press(cBtns[1], st.care === 'dirty');
      if (!st.care) say(cMsg, 'Bấm cả hai nút để so sánh. Hình chỉ minh hoạ nhiều hay ít, không phải số đo.', 'Press both buttons to compare. The picture only shows more or fewer; it is not a measurement.');
      else if (st.care === 'clean') say(cMsg, 'Trong một thí nghiệm minh hoạ, da sạch diệt được nhiều vi khuẩn hơn. Rửa nhẹ nhàng là đủ.', 'In an illustrative experiment, clean skin killed more bacteria. Gentle washing is enough.');
      else say(cMsg, 'Da chưa rửa diệt được ít vi khuẩn hơn, vì bụi và mồ hôi đọng lại.', 'Unwashed skin killed fewer bacteria, because dust and sweat had built up.');
      if (st.seenCare.clean && st.seenCare.dirty) markDone('care');
    }

    wrap.appendChild(tPane); wrap.appendChild(lPane); wrap.appendChild(cPane);
    function show() {
      vBtns.forEach(function (b, i) { press(b, VIEWS[i][0] === st.view); });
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
