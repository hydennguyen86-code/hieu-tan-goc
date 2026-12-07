/* b8-hormones widgets: "b8-hormones/endocrine-lab" (Science 8, Chapter VII, Lesson 38: Human endocrine system).
 * Three interactive views with Predict -> Manipulate -> Explain flow, all driven by buttons:
 *   compare - nervous vs hormonal signaling: predict which reaches target faster, then fire both signals
 *             to see nerve impulses travel along nerves in milliseconds while hormones travel in blood more slowly and last longer.
 *   glands  - 5 main endocrine glands (pituitary, thyroid, pancreas, adrenal, gonads) & their hormones/roles.
 *   glucose - blood glucose regulation: switch between after-meal (high glucose -> insulin -> liver stores glycogen)
 *             and hungry/fasting (low glucose -> glucagon -> liver releases glucose).
 * Pure model & drawing helpers exported at KL.widgets['b8-hormones/endocrine-lab'].model so lesson.js reuses them.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', SKIN = '#fde7d4', SKIN_EDGE = '#d6a77a',
    BLOOD = '#dc2626', BLOOD_SOFT = '#fee2e2', NERVE = '#2563eb', NERVE_SOFT = '#dbeafe',
    HORMONE = '#7c3aed', HORMONE_SOFT = '#ede9fe', LIVER = '#9a3412', LIVER_SOFT = '#fed7aa',
    PANC = '#ca8a04', PANC_SOFT = '#fef08a', TEAL = '#0f766e';

  var GLANDS = [
    { id: 'pituitary', y: 42, name: { vi: 'Tuyến yên', en: 'Pituitary gland' }, hormone: 'GH, TSH', role: { vi: 'Tiết hormone tăng trưởng và kích thích nhiều tuyến khác', en: 'Secretes growth hormone and stimulates other glands' } },
    { id: 'thyroid', y: 92, name: { vi: 'Tuyến giáp', en: 'Thyroid gland' }, hormone: 'Thyroxine (TH)', role: { vi: 'Cần iodine để tạo TH, điều hoà trao đổi chất và năng lượng', en: 'Needs iodine to make TH, regulates metabolism and energy' } },
    { id: 'adrenal', y: 158, name: { vi: 'Tuyến trên thận', en: 'Adrenal glands' }, hormone: 'Adrenaline', role: { vi: 'Tăng nhịp tim, dãn phế quản, tăng đường huyết khi căng thẳng', en: 'Raises heart rate, widens airways and raises blood sugar under stress' } },
    { id: 'pancreas', y: 196, name: { vi: 'Tuyến tuỵ', en: 'Pancreas' }, hormone: 'Insulin, glucagon', role: { vi: 'Tuyến pha; tiết insulin hạ đường huyết và glucagon tăng đường huyết', en: 'Mixed gland; insulin lowers blood sugar and glucagon raises it' } },
    { id: 'gonads', y: 262, name: { vi: 'Tuyến sinh dục', en: 'Gonads' }, hormone: 'Testosterone / Estrogen', role: { vi: 'Gây biến đổi cơ thể tuổi dậy thì ở nam và nữ', en: 'Drives puberty changes in males and females' } }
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
    return KL.svg.t(x, y, vi, en, { size: size || 18, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function arrow(x1, y1, x2, y2, color, w) { return KL.svg.arrow(x1, y1, x2, y2, color, w || 4); }
  function ln(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 2.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }

  /* Compare nervous vs hormonal transmission (400 x 250). o: { fired: bool } */
  function compareSvg(o) {
    o = o || {};
    var fired = !!o.fired;
    var s = '';
    /* Top track: Nervous */
    s += '<rect x="18" y="24" width="364" height="86" rx="14" fill="' + NERVE_SOFT + '" stroke="' + NERVE + '" stroke-width="2.5"/>';
    s += T(30, 46, 'Thần kinh (dây thần kinh)', 'Nervous (nerves)', 18, NERVE, 'start');
    s += ln('M44,78 L342,78', NERVE, 5);
    s += '<circle cx="44" cy="78" r="10" fill="' + NERVE + '"/>';
    s += '<rect x="334" y="64" width="32" height="28" rx="6" fill="#fff" stroke="' + NERVE + '" stroke-width="2.5"/>';
    if (fired) {
      s += arrow(76, 78, 326, 78, '#1d4ed8', 6);
      s += T(200, 102, 'Rất nhanh, tác dụng ngắn', 'Very fast, short effect', 18, NERVE);
    } else {
      s += T(200, 102, 'Sẵn sàng truyền xung điện', 'Ready to send nerve impulse', 18, MUTED);
    }

    /* Bottom track: Hormonal */
    s += '<rect x="18" y="130" width="364" height="96" rx="14" fill="' + BLOOD_SOFT + '" stroke="' + BLOOD + '" stroke-width="2.5"/>';
    s += T(30, 152, 'Nội tiết (hormone theo máu)', 'Endocrine (hormone in blood)', 18, BLOOD, 'start');
    s += '<rect x="40" y="168" width="300" height="24" rx="12" fill="#fecaca" stroke="' + BLOOD + '" stroke-width="2"/>';
    s += '<circle cx="44" cy="180" r="10" fill="' + HORMONE + '"/>';
    s += '<rect x="334" y="166" width="32" height="28" rx="6" fill="#fff" stroke="' + HORMONE + '" stroke-width="2.5"/>';
    if (fired) {
      [96, 148, 200, 252, 298].forEach(function (cx) {
        s += '<circle class="hormone-dot" cx="' + cx + '" cy="180" r="6" fill="' + HORMONE + '" stroke="#fff" stroke-width="1.5"/>';
      });
      s += arrow(66, 180, 134, 180, HORMONE, 4);
      s += T(200, 214, 'Chậm hơn, tác dụng kéo dài', 'Slower, longer-lasting effect', 18, HORMONE);
    } else {
      s += T(200, 214, 'Sẵn sàng tiết hormone vào máu', 'Ready to release hormone into blood', 18, MUTED);
    }
    return s;
  }

  /* Body map of 5 endocrine glands (400 x 320). o: { active: glandId } */
  function glandsSvg(o) {
    o = o || {};
    var act = o.active || 'pituitary';
    var s = '';
    /* head + torso silhouette */
    s += '<circle cx="150" cy="48" r="34" fill="' + SKIN + '" stroke="' + SKIN_EDGE + '" stroke-width="3"/>';
    s += '<rect x="134" y="78" width="32" height="26" fill="' + SKIN + '"/>';
    s += '<path d="M84,104 Q150,94 216,104 L210,308 L90,308 Z" fill="' + SKIN + '" stroke="' + SKIN_EDGE + '" stroke-width="3"/>';
    /* glands */
    var shapes = {
      pituitary: '<circle cx="150" cy="46" r="8" />',
      thyroid: '<path d="M134,90 Q150,98 166,90 Q162,106 150,102 Q138,106 134,90 Z" />',
      adrenal: '<path d="M122,154 L138,154 L130,142 Z M162,154 L178,154 L170,142 Z" />',
      pancreas: '<ellipse cx="154" cy="194" rx="28" ry="10" />',
      gonads: '<circle cx="136" cy="264" r="9" /><circle cx="164" cy="264" r="9" />'
    };
    GLANDS.forEach(function (gl) {
      var isAct = gl.id === act;
      var fill = isAct ? HORMONE : '#f59e0b';
      var stroke = isAct ? '#3b0764' : '#92400e';
      s += '<g class="gland" data-gland="' + gl.id + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (isAct ? 3 : 2) + '">' + shapes[gl.id] + '</g>';
      s += ln('M182,' + gl.y + ' L226,' + gl.y, isAct ? HORMONE : MUTED, isAct ? 3 : 1.5);
      s += T(232, gl.y + 6, gl.name.vi, gl.name.en, 18, isAct ? HORMONE : INK, 'start');
    });
    return s;
  }

  /* Blood glucose balance diagram (400 x 240). state: 'high'|'low' */
  function glucoseSvg(state) {
    var high = state !== 'low';
    var s = '';
    /* Pancreas box */
    s += '<rect x="20" y="34" width="136" height="72" rx="14" fill="' + PANC_SOFT + '" stroke="' + PANC + '" stroke-width="3"/>';
    s += T(88, 66, 'Tuyến tuỵ', 'Pancreas', 18, INK);
    s += T(88, 92, high ? 'tiết insulin' : 'tiết glucagon', high ? 'releases insulin' : 'releases glucagon', 18, high ? TEAL : BLOOD);
    /* Liver box */
    s += '<rect x="244" y="34" width="136" height="72" rx="14" fill="' + LIVER_SOFT + '" stroke="' + LIVER + '" stroke-width="3"/>';
    s += T(312, 66, 'Gan', 'Liver', 18, LIVER);
    s += T(312, 92, high ? 'cất glycogen' : 'nhả glucose', high ? 'stores glycogen' : 'releases glucose', 18, INK);
    /* Arrow pancreas -> liver via blood */
    s += arrow(160, 70, 238, 70, HORMONE, 5);
    /* Blood glucose meter bar */
    s += '<rect x="34" y="138" width="332" height="36" rx="12" fill="' + BLOOD_SOFT + '" stroke="' + BLOOD + '" stroke-width="2.5"/>';
    var dots = high ? [76, 114, 152, 190, 228, 266, 304] : [132, 200, 268];
    dots.forEach(function (cx) {
      s += '<circle class="glucose-dot" cx="' + cx + '" cy="156" r="7" fill="' + (high ? BLOOD : TEAL) + '"/>';
    });
    s += T(200, 204, high ? 'Sau ăn: insulin hạ đường về mức ổn định' : 'Khi đói: glucagon tăng đường về mức ổn định', high ? 'After meal: insulin lowers sugar to normal' : 'Fasting: glucagon raises sugar to normal', 18, INK);
    return s;
  }

  model.draw = { compareSvg: compareSvg, glandsSvg: glandsSvg, glucoseSvg: glucoseSvg };

  /* ---------------------------------- DOM widget ---------------------------------- */
  function endocrineLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'compare', predicted: null, fired: false, gland: 'pituitary', seenGlands: { pituitary: true }, glucose: 'high', seenGlucose: { high: true } };
    KL.ui.addStyle('b8-hormones', '.hm8-lab .wk-seg button{min-height:46px}.hm8-pane[hidden]{display:none}.hm8-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}' +
      '.hm8-row .wk-btn{min-height:48px;font-size:1rem}.hm8-row .wk-btn[aria-pressed="true"]{outline:3px solid #7c3aed;outline-offset:1px}' +
      '.hm8-lab .kl-svg{max-width:440px;display:block;margin:0 auto}.hm8-pred{background:#f5f3ff;border:2px solid #c4b5fd;border-radius:12px;padding:.75rem;margin-bottom:.75rem}');
    var wrap = h('div.hm8-lab');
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
      { value: 'compare', label: { vi: '1. Thần kinh hay hormone?', en: '1. Nerve or hormone?' } },
      { value: 'glands', label: { vi: '2. Các tuyến nội tiết', en: '2. Endocrine glands' } },
      { value: 'glucose', label: { vi: '3. Điều hoà đường huyết', en: '3. Blood sugar balance' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); })]));

    /* ---------- Pane 1: Predict -> Manipulate -> Explain (Compare) ---------- */
    var cPane = h('div.hm8-pane');
    var predBox = h('div.hm8-pred', { 'data-role': 'predict-box' });
    var predMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'predict-msg' });
    var bPredNerve = btn('pred-nerve', { vi: 'Tín hiệu thần kinh nhanh hơn', en: 'Nervous signal is faster' }, function () { choosePred('nerve'); });
    var bPredHorm = btn('pred-hormone', { vi: 'Hormone theo đường máu nhanh hơn', en: 'Hormone in blood is faster' }, function () { choosePred('hormone'); });
    predBox.appendChild(bi({ vi: 'Dự đoán trước khi chạy: tín hiệu thần kinh hay hormone theo đường máu tới cơ quan đích nhanh hơn?', en: 'Predict first: does a nervous signal or a hormone in blood reach the target organ faster?' }, 'p', 'wk-label'));
    predBox.appendChild(h('div.hm8-row', null, [bPredNerve, bPredHorm]));
    predBox.appendChild(predMsg);

    var cSvg = S.create(400, 250, { alt: { vi: 'So sánh đường truyền thần kinh và hormone theo máu', en: 'Comparing nervous transmission and hormones in blood' } });
    var bFire = btn('fire-signals', { vi: 'Gửi cả hai tín hiệu', en: 'Send both signals' }, function () { st.fired = !st.fired; drawCompare(); });
    var cMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'compare-msg' });
    cPane.appendChild(predBox); cPane.appendChild(cSvg); cPane.appendChild(h('div.hm8-row', null, [bFire])); cPane.appendChild(cMsg);

    function choosePred(val) {
      st.predicted = val;
      bPredNerve.setAttribute('aria-pressed', val === 'nerve' ? 'true' : 'false');
      bPredHorm.setAttribute('aria-pressed', val === 'hormone' ? 'true' : 'false');
      KL.ui.clear(predMsg).appendChild(bi(val === 'nerve'
        ? { vi: 'Ghi nhận dự đoán của con. Bấm "Gửi cả hai tín hiệu" để kiểm chứng.', en: 'Prediction noted. Press "Send both signals" to check.' }
        : { vi: 'Ghi nhận dự đoán của con. Bấm "Gửi cả hai tín hiệu" xem đường nào tới trước nhé.', en: 'Prediction noted. Press "Send both signals" to see which arrives first.' }));
      ctx.done('predict');
    }

    function drawCompare() {
      S.clear(cSvg); cSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 250, rx: 16, fill: '#f8fafc' }));
      cSvg.appendChild(g(compareSvg({ fired: st.fired })));
      KL.ui.clear(bFire).appendChild(bi(st.fired ? { vi: 'Đặt lại tín hiệu', en: 'Reset signals' } : { vi: 'Gửi cả hai tín hiệu', en: 'Send both signals' }));
      KL.ui.clear(cMsg).appendChild(bi(st.fired
        ? { vi: 'Giải thích: xung thần kinh đi theo dây thần kinh nên rất nhanh và ngắn; hormone đi theo máu nên chậm hơn nhưng tác dụng kéo dài và rộng hơn.', en: 'Explanation: nerve impulses travel along nerves so they are very fast and brief; hormones travel in blood so they are slower but longer-lasting and wider.' }
        : { vi: 'Cơ thể có hai cách truyền lệnh: theo dây thần kinh hoặc theo hormone trong máu. Bấm nút để so sánh.', en: 'The body sends commands in two ways: along nerves or via hormones in blood. Press to compare.' }));
      if (st.fired) ctx.done('compare');
    }

    /* ---------- Pane 2: 5 Endocrine Glands ---------- */
    var gPane = h('div.hm8-pane');
    var gSvg = S.create(400, 320, { alt: { vi: 'Vị trí 5 tuyến nội tiết chính trên cơ thể người', en: 'Positions of 5 main endocrine glands in the human body' } });
    var gBtns = GLANDS.map(function (gl) {
      return btn('gland-' + gl.id, gl.name, function () { st.gland = gl.id; st.seenGlands[gl.id] = true; drawGlands(); });
    });
    var gMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'gland-msg' });
    gPane.appendChild(gSvg); gPane.appendChild(h('div.hm8-row', null, gBtns)); gPane.appendChild(gMsg);

    function drawGlands() {
      var cur = GLANDS.filter(function (x) { return x.id === st.gland; })[0];
      S.clear(gSvg); gSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 320, rx: 16, fill: '#f8fafc' }));
      gSvg.appendChild(g(glandsSvg({ active: cur.id })));
      gBtns.forEach(function (b, idx) { b.setAttribute('aria-pressed', GLANDS[idx].id === cur.id ? 'true' : 'false'); });
      KL.ui.clear(gMsg).appendChild(bi({ vi: cur.name.vi + ' (' + cur.hormone + '): ' + cur.role.vi + '.', en: cur.name.en + ' (' + cur.hormone + '): ' + cur.role.en + '.' }));
      if (Object.keys(st.seenGlands).length >= 4) ctx.done('glands');
    }

    /* ---------- Pane 3: Blood Glucose Balance ---------- */
    var bPane = h('div.hm8-pane');
    var bSvg = S.create(400, 240, { alt: { vi: 'Điều hoà đường huyết nhờ insulin và glucagon của tuyến tuỵ', en: 'Blood sugar regulation by insulin and glucagon from the pancreas' } });
    var bBtns = [
      btn('glucose-high', { vi: 'Sau bữa ăn (đường máu tăng)', en: 'After a meal (sugar rises)' }, function () { st.glucose = 'high'; st.seenGlucose.high = true; drawGlucose(); }),
      btn('glucose-low', { vi: 'Khi đói (đường máu giảm)', en: 'When hungry (sugar drops)' }, function () { st.glucose = 'low'; st.seenGlucose.low = true; drawGlucose(); })
    ];
    var bMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'glucose-msg' });
    bPane.appendChild(bSvg); bPane.appendChild(h('div.hm8-row', null, bBtns)); bPane.appendChild(bMsg);

    function drawGlucose() {
      S.clear(bSvg); bSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 240, rx: 16, fill: '#f8fafc' }));
      bSvg.appendChild(g(glucoseSvg(st.glucose)));
      bBtns[0].setAttribute('aria-pressed', st.glucose === 'high' ? 'true' : 'false');
      bBtns[1].setAttribute('aria-pressed', st.glucose === 'low' ? 'true' : 'false');
      KL.ui.clear(bMsg).appendChild(bi(st.glucose === 'high'
        ? { vi: 'Đường huyết tăng kích thích tuyến tuỵ tiết insulin. Insulin giúp chuyển glucose thành glycogen cất ở gan để hạ đường huyết.', en: 'High blood sugar triggers the pancreas to release insulin. Insulin converts glucose into glycogen stored in the liver to lower blood sugar.' }
        : { vi: 'Khi đói, đường huyết giảm nên tuyến tuỵ tiết glucagon. Glucagon giúp chuyển glycogen ở gan thành glucose đưa vào máu.', en: 'When hungry, low blood sugar triggers glucagon. Glucagon converts liver glycogen back into glucose for the blood.' }));
      if (st.seenGlucose.high && st.seenGlucose.low) ctx.done('glucose');
    }

    wrap.appendChild(cPane); wrap.appendChild(gPane); wrap.appendChild(bPane);
    function show() {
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
