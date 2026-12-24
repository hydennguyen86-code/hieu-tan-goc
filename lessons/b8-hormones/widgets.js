/* b8-hormones widgets: "b8-hormones/endocrine-lab" (Science 8, Chapter VII, Lesson 38: Human endocrine system).
 * Three interactive views with Predict -> Manipulate -> Explain flow, all driven by buttons:
 *   compare - nervous vs hormonal signaling: predict which reaches target faster, then fire both signals.
 *   glands  - 5 main endocrine glands shown in anatomical positions; each line tells where the gland sits and what it releases.
 *   glucose - the pancreas releases a hormone into BLOOD, the liver answers from the blood; the hormone is not named here.
 * Every pane opens with nothing chosen. Body map seen from the front: the person's right is on the left of the picture.
 * Pure model & drawing helpers exported at KL.widgets['b8-hormones/endocrine-lab'].model so lesson.js reuses them.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#475569', SKIN = '#fde8d0', SKIN_EDGE = '#d6a77a',
    BLOOD = '#b91c1c', BLOOD_SOFT = '#fee2e2', NERVE = '#1d4ed8', NERVE_SOFT = '#dbeafe',
    HORMONE = '#6d28d9', HORMONE_SOFT = '#ede9fe', LIVER = '#7c2d12', PANC = '#92400e', GREEN = '#15803d';

  var GLANDS = [
    { id: 'pituitary', at: [98, 83], y: 40, name: { vi: 'Tuyến yên', en: 'Pituitary' }, hormone: 'GH, TSH',
      obs: { vi: 'Nằm ở đáy não; tiết hormone giúp cơ thể lớn lên và hormone điều khiển tuyến khác.', en: 'Sits at the base of the brain; releases a growth hormone and hormones that control other glands.' } },
    { id: 'thyroid', at: [108, 130], y: 100, name: { vi: 'Tuyến giáp', en: 'Thyroid' }, hormone: 'Thyroxine (TH)',
      obs: { vi: 'Nằm phía trước cổ; tiết hormone TH, giúp điều hoà tốc độ trao đổi chất.', en: 'Sits at the front of the neck; releases the hormone TH, which helps set the metabolic rate.' } },
    { id: 'adrenal', at: [138, 202], y: 172, name: { vi: 'Tuyến trên thận', en: 'Adrenals' }, hormone: 'Adrenaline',
      obs: { vi: 'Hai tuyến nhỏ nằm trên đỉnh hai quả thận; tiết adrenaline khi hồi hộp.', en: 'Two small glands on top of the kidneys; they release adrenaline when you are nervous.' } },
    { id: 'pancreas', at: [132, 226], y: 234, name: { vi: 'Tuyến tuỵ', en: 'Pancreas' }, hormone: 'Insulin, glucagon',
      obs: { vi: 'Nằm sau dạ dày; tiết insulin và glucagon vào máu.', en: 'Lies behind the stomach; releases insulin and glucagon into the blood.' } },
    { id: 'gonads', at: [116, 320], y: 300, name: { vi: 'Tuyến sinh dục', en: 'Gonads' }, hormone: 'Testosterone / Estrogen',
      obs: { vi: 'Góp phần tạo ra những thay đổi ở tuổi dậy thì; mỗi bạn bắt đầu vào một lúc khác nhau.', en: 'Help bring about the changes of puberty, which start at a different age for each person.' } }
  ];

  var SIGNALS = {
    nervous: { id: 'nervous', path: 'nerve', speed: 'fast', duration: 'short' },
    hormonal: { id: 'hormonal', path: 'blood', speed: 'slow', duration: 'long' }
  };

  var model = {
    GLANDS: GLANDS,
    SIGNALS: SIGNALS,
    glandIds: function () { return GLANDS.map(function (g) { return g.id; }); },
    signalInfo: function (kind) { return SIGNALS[kind] || null; },
    glucoseState: function (state) {
      if (state === 'high') return { state: 'high', hormone: 'insulin', liverAction: 'store_glycogen', bloodResult: 'normal' };
      if (state === 'low') return { state: 'low', hormone: 'glucagon', liverAction: 'release_glucose', bloodResult: 'normal' };
      return null;
    }
  };

  function T(x, y, vi, en, size, fill, anchor) {
    return KL.svg.t(x, y, vi, en, { size: size || 23, weight: 700, fill: fill || INK, anchor: anchor || 'middle' });
  }
  function arrow(x1, y1, x2, y2, color, w) { return KL.svg.arrow(x1, y1, x2, y2, color, w || 4); }
  function shape(d, fill, stroke, w, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 2.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }

  /* Nerve fibre vs blood vessel (400 x 300). o: { fired: bool } */
  function compareSvg(o) {
    o = o || {};
    var fired = !!o.fired;
    var s = '';
    /* Top track: nerve cell + fibre with its sheath + muscle */
    s += T(24, 30, 'Dây thần kinh', 'Nerve pathway', 23, NERVE, 'start');
    s += '<circle cx="48" cy="88" r="16" fill="' + NERVE_SOFT + '" stroke="' + NERVE + '" stroke-width="3"/>';
    s += '<line x1="64" y1="88" x2="328" y2="88" stroke="' + NERVE + '" stroke-width="6"/>';
    [94, 152, 210, 268].forEach(function (mx) {
      s += '<rect x="' + mx + '" y="78" width="42" height="20" rx="8" fill="' + NERVE_SOFT + '" stroke="' + NERVE + '" stroke-width="2"/>';
    });
    s += '<ellipse cx="354" cy="88" rx="24" ry="16" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>';
    if (fired) {
      s += arrow(76, 88, 322, 88, NERVE, 5);
      s += T(200, 126, 'Rất nhanh, ngắn', 'Very fast, brief', 23, NERVE);
    } else {
      s += T(200, 126, 'Sẵn sàng phát xung', 'Ready to fire', 23, MUTED);
    }

    /* Bottom track: gland + blood vessel + organ */
    s += T(24, 174, 'Đường máu (hormone)', 'Blood (hormone)', 23, BLOOD, 'start');
    s += '<circle cx="46" cy="222" r="15" fill="' + HORMONE_SOFT + '" stroke="' + HORMONE + '" stroke-width="3"/>';
    s += '<rect x="66" y="208" width="262" height="28" fill="' + BLOOD_SOFT + '" stroke="' + BLOOD + '" stroke-width="2.5"/>';
    s += '<ellipse cx="354" cy="222" rx="24" ry="15" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>';
    if (fired) {
      [160, 208, 256, 304].forEach(function (cx) {
        s += '<circle class="hormone-dot" cx="' + cx + '" cy="222" r="6" fill="' + HORMONE + '" stroke="#fff" stroke-width="1.5"/>';
      });
      s += arrow(72, 222, 138, 222, HORMONE, 4);
      s += T(200, 262, 'Chậm hơn, kéo dài', 'Slower, lasting', 23, HORMONE);
    } else {
      s += T(200, 262, 'Chờ tiết vào máu', 'Waiting to enter blood', 23, MUTED);
    }
    return s;
  }

  /* A kidney whose hollow faces the middle of the body. d = 1: kidney on the left of the picture */
  function kidney(x, y, d) {
    function P(a, b) { return (x + a * d * 0.62).toFixed(1) + ',' + (y + b * 0.62).toFixed(1); }
    return shape('M' + P(12, -34) + ' C' + P(-34, -46) + ' ' + P(-38, 46) + ' ' + P(12, 34) + ' C' + P(28, 28) + ' ' + P(10, 12) + ' ' + P(10, 0) + ' C' + P(10, -12) + ' ' + P(28, -28) + ' ' + P(12, -34) + ' Z',
      '#fecaca', BLOOD, 2, ' class="kidney"');
  }

  /* Body map of 5 endocrine glands (400 x 352). o: { active: glandId | null } */
  function glandsSvg(o) {
    var act = (o && o.active) || null;
    var s = shape('M92,24 C58,24 50,60 56,82 C60,102 72,112 76,116 L76,136 C42,142 14,148 8,172 L8,340 L176,340 L176,172 C170,148 142,142 108,136 L108,116 C112,112 126,102 128,82 C134,56 126,24 92,24 Z', SKIN, SKIN_EDGE, 2.5, ' class="body"');
    /* brain; the pituitary hangs at its base */
    s += '<ellipse class="brain" cx="92" cy="56" rx="30" ry="22" fill="' + HORMONE_SOFT + '" stroke="#a78bfa" stroke-width="2"/>';
    s += kidney(54, 232, 1) + kidney(130, 228, -1);

    var shapes = {
      pituitary: '<circle cx="92" cy="83" r="6"/>',
      thyroid: '<path d="M79,122 Q74,134 84,136 Q92,130 100,136 Q110,134 105,122 Q98,130 92,128 Q86,130 79,122 Z"/>',
      adrenal: '<path d="M44,210 L56,198 L66,210 Z"/><path d="M118,206 L128,194 L140,206 Z"/>',
      pancreas: '<path d="M64,238 C74,224 88,232 108,222 C120,216 128,216 132,222 C126,236 100,240 88,246 C74,250 64,248 64,238 Z"/>',
      gonads: '<circle cx="78" cy="320" r="9"/><circle cx="106" cy="320" r="9"/>'
    };
    function draw(gl) {
      var on = gl.id === act;
      return '<g class="gland" data-gland="' + gl.id + '" fill="' + (on ? HORMONE : '#f59e0b') + '" stroke="' + (on ? '#3b0764' : PANC) + '" stroke-width="' + (on ? 3 : 2) + '">' + shapes[gl.id] + '</g>';
    }
    GLANDS.forEach(function (gl) { s += draw(gl); });
    /* the stomach (see-through) lies IN FRONT of the pancreas */
    s += shape('M88,190 C118,184 124,206 114,222 C106,236 90,240 84,232 C98,224 94,206 88,190 Z', '#fff7ed', SKIN_EDGE, 2, ' class="stomach" fill-opacity="0.45" stroke-dasharray="4 4"');
    GLANDS.forEach(function (gl) {
      var on = gl.id === act;
      s += '<line x1="' + gl.at[0] + '" y1="' + gl.at[1] + '" x2="192" y2="' + (gl.y - 4) + '" stroke="' + (on ? HORMONE : MUTED) + '" stroke-width="' + (on ? 3 : 1.8) + '"/>';
      s += T(198, gl.y + 4, gl.name.vi, gl.name.en, 23, on ? HORMONE : INK, 'start');
    });
    return s;
  }

  /* Blood glucose (400 x 288). The hormone goes pancreas -> blood -> liver. Hormones are not named. state: 'high' | 'low' | null (before a choice) */
  function glucoseSvg(state) {
    var high = state === 'high', low = state === 'low', s = '', i;
    /* seen from the front: liver on the left of the picture, pancreas towards the other side */
    s += T(76, 24, 'Gan', 'Liver', 23, LIVER);
    s += shape('M20,70 C24,58 60,56 132,64 C150,66 148,74 128,80 C96,88 84,112 50,112 C22,112 16,90 20,70 Z', '#c2703d', LIVER, 2.5, ' class="liver"');
    s += T(316, 24, 'Tuyến tuỵ', 'Pancreas', 23, PANC);
    s += shape('M262,80 C270,68 290,70 300,76 C320,78 344,64 368,62 C380,62 382,72 370,78 C346,90 318,98 296,102 C272,106 256,96 262,80 Z', '#fbbf24', PANC, 2.5, ' class="pancreas"');
    s += '<rect class="vessel" x="-6" y="176" width="412" height="46" fill="' + BLOOD_SOFT + '" stroke="' + BLOOD + '" stroke-width="2.5"/>';
    var n = high ? 9 : low ? 3 : 6;
    for (i = 0; i < n; i++) {
      s += '<rect class="glucose" x="' + Math.round(200 + (i - (n - 1) / 2) * (high ? 41 : low ? 120 : 62) - 7) + '" y="192" width="14" height="14" rx="3" fill="#fff" stroke="' + INK + '" stroke-width="2"/>';
    }
    if (high || low) {
      s += '<g class="hormone-in">' + arrow(316, 108, 316, 170, HORMONE, 5) + '</g>' + T(302, 146, 'Hormone', null, 23, HORMONE, 'end');
      [[296, 184], [240, 214], [180, 184], [112, 214]].forEach(function (p) { s += '<circle class="hormone-dot" cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="' + HORMONE + '"/>'; });
      s += '<g class="liver-' + (high ? 'in' : 'out') + '">' + (high ? arrow(70, 170, 70, 118, GREEN, 5) : arrow(70, 118, 70, 170, '#c2410c', 5)) + '</g>';
      s += T(86, 136, high ? 'Cất vào' : 'Đưa ra', high ? 'Store' : 'Release', 23, high ? GREEN : '#c2410c', 'start');
    } else {
      s += T(200, 152, '?', null, 36, HORMONE);
    }
    s += '<rect x="20" y="240" width="14" height="14" rx="3" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + T(42, 254, 'glucose', null, 21, MUTED, 'start') + T(196, 254, 'Máu', 'Blood', 23, BLOOD);
    s += high ? T(388, 254, 'Sau bữa ăn', 'After a meal', 23, INK, 'end') : low ? T(388, 254, 'Lúc đói', 'When hungry', 23, INK, 'end') : T(388, 254, 'Lúc nào?', 'When?', 23, INK, 'end');
    return s;
  }

  model.draw = { compareSvg: compareSvg, glandsSvg: glandsSvg, glucoseSvg: glucoseSvg };

  /* ---------------------------------- DOM widget ---------------------------------- */
  function endocrineLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'compare', predicted: null, fired: false, seenFire: false, gland: null, seenGlands: {}, glucose: null, seenGlucose: {} };
    var reported = {};
    function markDone(id) {
      if (reported[id]) return;
      reported[id] = true;
      ctx.done(id);
    }

    KL.ui.addStyle('b8-hormones', '.hm8-lab .wk-seg button,.hm8-lab .wk-btn{min-height:46px}.hm8-pane[hidden]{display:none}.hm8-pane>.wk-seg,.hm8-row{margin-top:.6rem}' +
      '.hm8-lab .kl-svg{max-width:440px;display:block;margin:0 auto}.hm8-pred{background:#f5f3ff;border:2px solid #c4b5fd;border-radius:12px;padding:.75rem;margin-bottom:.75rem}');
    var wrap = h('div.hm8-lab');
    host.appendChild(wrap);

    function btn(role, label, fn) { return h('button', { type: 'button', 'data-role': role, 'aria-pressed': 'false', onclick: fn }, bi(label)); }
    function group(label, buttons) { return h('div.wk-seg', { role: 'group', 'aria-label': label.vi + ' / ' + label.en }, buttons); }
    function press(b, on) { b.setAttribute('aria-pressed', on ? 'true' : 'false'); }
    function say(box, vi, en) { KL.ui.clear(box).appendChild(bi({ vi: vi, en: en })); }
    function g(markup) { var n = el('g'); n.innerHTML = markup; return n; }
    function paint(svg, height, markup) {
      S.clear(svg); svg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: height, rx: 16, fill: '#f8fafc' })); svg.appendChild(g(markup));
    }

    var VIEWS = [['compare', { vi: '1. Thần kinh hay hormone?', en: '1. Nerve or hormone?' }],
      ['glands', { vi: '2. Các tuyến nội tiết', en: '2. Endocrine glands' }],
      ['glucose', { vi: '3. Điều hoà đường huyết', en: '3. Blood sugar balance' }]];
    var vBtns = VIEWS.map(function (v) {
      return h('button', { type: 'button', 'data-value': v[0], 'aria-pressed': 'false', onclick: function () { st.view = v[0]; show(); } }, bi(v[1]));
    });
    var viewBox = group({ vi: 'Chọn phần', en: 'Choose a part' }, vBtns);
    viewBox.setAttribute('data-role', 'view');
    wrap.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Chọn phần', en: 'Choose a part' }, 'span', 'wk-label'), viewBox])]));

    /* ---------- Pane 1: Predict -> Manipulate -> Explain (Compare) ---------- */
    var cPane = h('div.hm8-pane');
    var predBox = h('div.hm8-pred', { 'data-role': 'predict-box' });
    var predMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'predict-msg' });
    var bPredNerve = btn('pred-nerve', { vi: 'Tín hiệu theo dây thần kinh nhanh hơn', en: 'Signal along nerves is faster' }, function () { choosePred('nerve'); });
    var bPredHorm = btn('pred-hormone', { vi: 'Tín hiệu theo dòng máu nhanh hơn', en: 'Signal carried in blood is faster' }, function () { choosePred('hormone'); });
    predBox.appendChild(bi({ vi: 'Dự đoán trước: tín hiệu theo dây thần kinh hay theo dòng máu tới cơ quan đích nhanh hơn?', en: 'Predict first: does a nerve signal or a blood-borne hormone reach its target faster?' }, 'p', 'wk-label'));
    predBox.appendChild(group({ vi: 'Dự đoán', en: 'Prediction' }, [bPredNerve, bPredHorm]));
    predBox.appendChild(predMsg);

    var cSvg = S.create(400, 300, { alt: { vi: 'Hai đường truyền: dây thần kinh ở trên, mạch máu ở dưới', en: 'Two pathways: a nerve fibre above, a blood vessel below' } });
    var bFire = h('button.wk-btn', { type: 'button', 'data-role': 'fire-signals', onclick: function () {
      if (!st.predicted) { say(cMsg, 'Con chọn một dự đoán ở khung trên trước đã nhé.', 'Pick a prediction in the box above first.'); return; }
      st.fired = !st.fired;
      if (st.fired) { st.seenFire = true; markDone('compare'); }
      drawCompare();
    } });
    var cMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'compare-msg' });
    cPane.appendChild(predBox); cPane.appendChild(cSvg); cPane.appendChild(h('div.hm8-row', null, [bFire])); cPane.appendChild(cMsg);

    function choosePred(val) { st.predicted = val; markDone('predict'); drawCompare(); }

    function drawCompare() {
      paint(cSvg, 300, compareSvg({ fired: st.fired }));
      press(bPredNerve, st.predicted === 'nerve'); press(bPredHorm, st.predicted === 'hormone');
      if (!st.predicted) say(predMsg, 'Chưa có dự đoán.', 'No prediction yet.');
      else if (!st.seenFire) say(predMsg, 'Đã ghi dự đoán. Giờ con gửi thử cả hai tín hiệu.', 'Prediction noted. Now send both signals.');
      else if (st.predicted === 'nerve') say(predMsg, 'Dự đoán này khớp với mô hình.', 'This prediction matches the model.');
      else say(predMsg, 'Dự đoán này chưa khớp với mô hình. Con nhìn lại hai đường truyền nhé.', 'This prediction does not match the model. Look at both pathways again.');
      KL.ui.clear(bFire).appendChild(bi(st.fired ? { vi: 'Đặt lại tín hiệu', en: 'Reset signals' } : { vi: 'Gửi cả hai tín hiệu', en: 'Send both signals' }));
      if (st.fired) say(cMsg, 'Quan sát: xung chạy dọc dây thần kinh, tới đích gần như tức thì rồi dứt nhanh. Hormone trôi theo dòng máu nên tới chậm hơn nhưng ở lại lâu hơn.', 'Observation: the impulse runs along the nerve, arrives almost instantly and ends quickly. Hormones drift in blood, so they arrive later but stay longer.');
      else if (st.predicted) say(cMsg, 'Bấm nút để so sánh hai đường truyền.', 'Press the button to compare both pathways.');
      else say(cMsg, 'Con chọn một dự đoán ở khung trên, rồi bấm nút để so sánh.', 'Pick a prediction above, then press the button to compare.');
    }

    /* ---------- Pane 2: 5 Endocrine Glands ---------- */
    var gPane = h('div.hm8-pane');
    var gSvg = S.create(400, 352, { alt: { vi: 'Vị trí 5 tuyến nội tiết trên cơ thể người, nhìn từ phía trước', en: 'Where 5 endocrine glands sit in the human body, seen from the front' } });
    var gBtns = GLANDS.map(function (gl) {
      return btn('gland-' + gl.id, gl.name, function () { st.gland = gl.id; st.seenGlands[gl.id] = true; drawGlands(); });
    });
    var gMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'gland-msg' });
    gPane.appendChild(gSvg); gPane.appendChild(group({ vi: 'Chọn tuyến', en: 'Choose a gland' }, gBtns)); gPane.appendChild(gMsg);

    function drawGlands() {
      var cur = GLANDS.filter(function (x) { return x.id === st.gland; })[0];
      paint(gSvg, 352, glandsSvg({ active: st.gland }));
      gBtns.forEach(function (b, i) { press(b, GLANDS[i].id === st.gland); });
      if (!cur) say(gMsg, 'Bấm tên từng tuyến để xem tuyến đó nằm ở đâu.', 'Tap each gland name to see where it sits.');
      else say(gMsg, cur.name.vi + ': ' + cur.obs.vi, cur.name.en + ': ' + cur.obs.en);
      if (Object.keys(st.seenGlands).length >= 4) markDone('glands');
    }

    /* ---------- Pane 3: Blood Glucose Balance ---------- */
    var bPane = h('div.hm8-pane');
    var bSvg = S.create(400, 288, { alt: { vi: 'Tuyến tuỵ, gan và một mạch máu có glucose', en: 'The pancreas, the liver and a blood vessel with glucose' } });
    var bBtns = [
      btn('glucose-high', { vi: 'Sau bữa ăn (đường máu tăng)', en: 'After a meal (sugar rises)' }, function () { st.glucose = 'high'; st.seenGlucose.high = true; drawGlucose(); }),
      btn('glucose-low', { vi: 'Khi đói (đường máu giảm)', en: 'When hungry (sugar drops)' }, function () { st.glucose = 'low'; st.seenGlucose.low = true; drawGlucose(); })
    ];
    var bMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'glucose-msg' });
    bPane.appendChild(bSvg); bPane.appendChild(group({ vi: 'Chọn lúc', en: 'Choose a moment' }, bBtns)); bPane.appendChild(bMsg);

    function drawGlucose() {
      paint(bSvg, 288, glucoseSvg(st.glucose));
      press(bBtns[0], st.glucose === 'high'); press(bBtns[1], st.glucose === 'low');
      if (!st.glucose) say(bMsg, 'Bấm từng nút, nhìn số ô glucose trong máu và mũi tên ở gan.', 'Press each button; watch the glucose squares in the blood and the arrow at the liver.');
      else if (st.glucose === 'high') say(bMsg, 'Quan sát: glucose trong máu nhiều. Tuyến tuỵ thả một hormone vào máu. Hormone theo máu tới gan, gan cất bớt glucose.', 'Observation: there is a lot of glucose in the blood. The pancreas releases a hormone into the blood. It reaches the liver, which stores some glucose.');
      else say(bMsg, 'Quan sát: glucose trong máu ít đi. Tuyến tuỵ thả một hormone khác vào máu. Hormone theo máu tới gan, gan đưa glucose ra máu.', 'Observation: there is less glucose in the blood. The pancreas releases another hormone into the blood. It reaches the liver, which lets glucose out.');
      if (st.seenGlucose.high && st.seenGlucose.low) markDone('glucose');
    }

    wrap.appendChild(cPane); wrap.appendChild(gPane); wrap.appendChild(bPane);
    function show() {
      vBtns.forEach(function (b, i) { press(b, VIEWS[i][0] === st.view); });
      cPane.hidden = st.view !== 'compare';
      gPane.hidden = st.view !== 'glands';
      bPane.hidden = st.view !== 'glucose';
      if (st.view === 'compare') drawCompare();
      else if (st.view === 'glands') drawGlands();
      else drawGlucose();
    }
    show();
    return { destroy: function () {} };
  }

  endocrineLab.model = model;
  KL.registerWidget('b8-hormones/endocrine-lab', endocrineLab);
})(typeof window !== 'undefined' ? window : globalThis);
