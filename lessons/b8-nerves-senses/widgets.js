/* b8-nerves-senses widgets: "b8-nerves-senses/signal-lab" (Science 8, Chapter VII, Lesson 37: Nervous system and sense organs).
 * Three interactive views with Predict -> Manipulate -> Explain flow, all driven by buttons:
 *   signal - stimulus -> receptor -> sensory nerve -> brain/spinal cord -> motor nerve -> effector (response)
 *   eye    - light focus on retina: normal, myopia (in front of retina), myopia + diverging lens, hyperopia + converging lens
 *   ear    - sound wave path: pinna & canal -> eardrum & ossicles -> cochlea -> auditory nerve to brain
 * Pure model & drawing helpers exported at KL.widgets['b8-nerves-senses/signal-lab'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', BRAIN = '#7c3aed', BRAIN_SOFT = '#ede9fe',
    SENS = '#0284c7', MOT = '#ea580c', EFFECT = '#15803d', EFFECT_SOFT = '#dcfce7',
    STIM = '#dc2626', EYE = '#0ea5e9', EAR = '#d97706', LENS = '#bae6fd';

  var SIGNAL_STEPS = [
    { id: 'receptor', vi: 'Cơ quan thụ cảm', en: 'Receptor', desc: { vi: 'Da tay hoặc tai tiếp nhận kích thích từ môi trường.', en: 'Skin or ear receives the stimulus from the surroundings.' } },
    { id: 'sensory', vi: 'Dây thần kinh cảm giác', en: 'Sensory nerve', desc: { vi: 'Truyền xung thần kinh từ cơ quan thụ cảm về trung ương.', en: 'Carries nerve impulses from the receptor to the CNS.' } },
    { id: 'cns', vi: 'Não / Tuỷ sống', en: 'Brain / Spinal cord', desc: { vi: 'Bộ phận trung ương xử lí thông tin và đưa ra lệnh phản ứng.', en: 'Central nervous system processes the signal and decides the response.' } },
    { id: 'motor', vi: 'Dây thần kinh vận động', en: 'Motor nerve', desc: { vi: 'Truyền lệnh từ trung ương tới cơ quan thực hiện.', en: 'Carries the command from the CNS to the effector organ.' } },
    { id: 'effector', vi: 'Cơ quan phản ứng', en: 'Effector (muscle)', desc: { vi: 'Cơ co lại giúp tay rụt ngay khỏi cốc nóng hoặc quay đầu lại.', en: 'Muscles contract to pull the hand away or turn the head.' } }
  ];

  var EYE_MODES = {
    normal: { focusX: 300, lens: 'none', vi: 'Mắt bình thường: ảnh rơi đúng trên màng lưới.', en: 'Normal eye: the image falls right on the retina.' },
    myopia: { focusX: 258, lens: 'none', vi: 'Cận thị: ảnh rơi phía trước màng lưới nên nhìn xa bị mờ.', en: 'Short-sightedness: image falls in front of the retina, so far objects look blurry.' },
    myopia_fix: { focusX: 300, lens: 'concave', vi: 'Đeo kính cận (kính phân kì) đẩy ảnh lùi về đúng màng lưới.', en: 'A diverging lens shifts the image back onto the retina.' },
    hyperopia_fix: { focusX: 300, lens: 'convex', vi: 'Mắt viễn thị có ảnh sau màng lưới; kính lão (kính hội tụ) kéo ảnh về đúng màng lưới.', en: 'Long-sightedness focuses behind the retina; a converging lens pulls it onto the retina.' }
  };

  var EAR_STEPS = [
    { id: 'outer', vi: 'Vành tai và ống tai', en: 'Pinna and ear canal', desc: { vi: 'Vành tai hứng sóng âm và dẫn qua ống tai vào trong.', en: 'The pinna collects sound waves and guides them down the ear canal.' } },
    { id: 'middle', vi: 'Màng nhĩ và xương tai', en: 'Eardrum and ossicles', desc: { vi: 'Sóng âm làm rung màng nhĩ, truyền qua chuỗi xương tai giữa.', en: 'Sound vibrates the eardrum and passes through the middle-ear bones.' } },
    { id: 'inner', vi: 'Ốc tai (tai trong)', en: 'Cochlea (inner ear)', desc: { vi: 'Rung động kích thích cơ quan thụ cảm trong ốc tai tạo xung thần kinh.', en: 'Vibrations trigger receptors inside the cochlea to form nerve impulses.' } },
    { id: 'brain', vi: 'Dây thần kinh về não', en: 'Auditory nerve to brain', desc: { vi: 'Xung thần kinh theo dây thần kinh thính giác lên vùng thính giác ở não.', en: 'Impulses travel along the auditory nerve to the brain so we hear.' } }
  ];

  var model = {
    SIGNAL_STEPS: SIGNAL_STEPS,
    EYE_MODES: EYE_MODES,
    EAR_STEPS: EAR_STEPS,
    colors: { ink: INK, muted: MUTED, brain: BRAIN, brainSoft: BRAIN_SOFT, sens: SENS, mot: MOT, effect: EFFECT, effectSoft: EFFECT_SOFT, stim: STIM, eye: EYE, ear: EAR, lens: LENS },
    signalOrder: function () { return SIGNAL_STEPS.map(function (s) { return s.id; }); },
    earOrder: function () { return EAR_STEPS.map(function (s) { return s.id; }); },
    eyeState: function (mode) { return EYE_MODES[mode] || null; }
  };

  function T(x, y, vi, en, size, fill, anchor) {
    return KL.svg.t(x, y, vi, en, { size: size || 18, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function arrow(x1, y1, x2, y2, color, w) { return KL.svg.arrow(x1, y1, x2, y2, color, w || 4); }
  function box(x, y, w, h, stroke, fill, sw) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="' + (sw || 2.5) + '"/>';
  }

  /* Signal pathway diagram (400 x 260). o: { step: 0..4, stim: 'hot'|'bell' } */
  function signalSvg(o) {
    o = o || {};
    var st = typeof o.step === 'number' ? o.step : 4;
    var hot = o.stim !== 'bell';
    var on = function (idx, base) { return st === idx ? '#0284c7' : base; };
    var sw = function (idx) { return st === idx ? 4.5 : 2.5; };
    var s = '';
    /* CNS top center */
    s += '<g class="ns-node" data-node="cns">' + box(112, 16, 176, 62, on(2, BRAIN), BRAIN_SOFT, sw(2)) +
      T(200, 44, 'Não / Tuỷ sống', 'Brain / Spinal cord', 18, BRAIN) +
      T(200, 68, 'Xử lí tín hiệu', 'Processes signal', 18, MUTED) + '</g>';
    /* Receptor bottom left */
    s += '<g class="ns-node" data-node="receptor">' + box(14, 156, 152, 74, on(0, STIM), '#fee2e2', sw(0)) +
      T(90, 188, hot ? 'Da tay' : 'Tai nghe', hot ? 'Hand skin' : 'Ear', 18, STIM) +
      T(90, 214, hot ? 'Chạm nóng' : 'Tiếng chuông', hot ? 'Hot touch' : 'Bell sound', 18, INK) + '</g>';
    /* Effector bottom right */
    s += '<g class="ns-node" data-node="effector">' + box(234, 156, 152, 74, on(4, EFFECT), EFFECT_SOFT, sw(4)) +
      T(310, 188, 'Cơ phản ứng', 'Muscle effector', 18, EFFECT) +
      T(310, 214, hot ? 'Rụt tay lại' : 'Quay đầu lại', hot ? 'Pull hand back' : 'Turn head', 18, INK) + '</g>';
    /* Sensory & motor arrows */
    s += '<g class="ns-node" data-node="sensory">' + arrow(86, 154, 146, 82, st >= 1 ? SENS : '#cbd5e1', st === 1 ? 6 : 4) +
      T(70, 114, 'Cảm giác', 'Sensory', 18, st >= 1 ? SENS : MUTED) + '</g>';
    s += '<g class="ns-node" data-node="motor">' + arrow(254, 82, 314, 154, st >= 3 ? MOT : '#cbd5e1', st === 3 ? 6 : 4) +
      T(330, 114, 'Vận động', 'Motor', 18, st >= 3 ? MOT : MUTED) + '</g>';
    return s;
  }

  /* Eye focus diagram (400 x 240). mode: 'normal'|'myopia'|'myopia_fix'|'hyperopia_fix' */
  function eyeSvg(mode) {
    var m = EYE_MODES[mode || 'normal'] || EYE_MODES.normal;
    var s = '';
    /* Eyeball */
    s += '<circle cx="240" cy="116" r="76" fill="#fff" stroke="' + INK + '" stroke-width="3"/>';
    /* Retina arc on the right side (x ~ 300..316) */
    s += '<path d="M294,64 A72,72 0 0,1 294,168" fill="none" stroke="' + STIM + '" stroke-width="6" stroke-linecap="round"/>';
    /* Crystalline lens */
    s += '<ellipse cx="186" cy="116" rx="12" ry="34" fill="' + LENS + '" stroke="' + EYE + '" stroke-width="2.5"/>';
    /* Corrective glasses lens if any */
    if (m.lens === 'concave') {
      s += '<path class="glasses-lens" data-lens="concave" d="M116,74 Q126,116 116,158 L130,158 Q120,116 130,74 Z" fill="#e0f2fe" stroke="' + SENS + '" stroke-width="2.5"/>';
    } else if (m.lens === 'convex') {
      s += '<path class="glasses-lens" data-lens="convex" d="M122,74 Q108,116 122,158 Q136,116 122,74 Z" fill="#e0f2fe" stroke="' + SENS + '" stroke-width="2.5"/>';
    }
    /* Light rays from left -> lens -> focus point */
    s += '<path d="M24,90 L186,90 L' + m.focusX + ',116 M24,142 L186,142 L' + m.focusX + ',116" fill="none" stroke="#eab308" stroke-width="3"/>';
    s += '<circle class="focus-dot" data-x="' + m.focusX + '" cx="' + m.focusX + '" cy="116" r="6" fill="' + STIM + '"/>';
    s += T(74, 34, 'Ánh sáng', 'Light rays', 18, '#a16207') +
      T(200, 220, mode === 'myopia' ? 'Ảnh trước màng lưới' : 'Ảnh đúng màng lưới', mode === 'myopia' ? 'Focus before retina' : 'Focus on retina', 18, mode === 'myopia' ? STIM : EFFECT) +
      T(354, 116, 'Màng lưới', 'Retina', 18, STIM);
    return s;
  }

  /* Ear sound pathway (400 x 230). step: 0..3 */
  function earSvg(step) {
    var st = typeof step === 'number' ? step : 3;
    var col = function (i, c) { return st === i ? '#0284c7' : c; };
    var sw = function (i) { return st === i ? 4.5 : 2.5; };
    var s = '';
    s += box(14, 48, 84, 96, col(0, EAR), '#fef3c7', sw(0)) + T(56, 86, 'Vành', 'Pinna', 18, EAR) + T(56, 114, 'ống tai', 'canal', 18, INK);
    s += arrow(98, 96, 118, 96, INK, 3);
    s += box(118, 48, 86, 96, col(1, '#ea580c'), '#ffedd5', sw(1)) + T(161, 86, 'Màng nhĩ', 'Eardrum', 18, '#c2410c') + T(161, 114, 'xương tai', 'ossicles', 18, INK);
    s += arrow(204, 96, 224, 96, INK, 3);
    s += box(224, 48, 74, 96, col(2, '#0d9488'), '#ccfbf1', sw(2)) + T(261, 102, 'Ốc tai', 'Cochlea', 18, '#0f766e');
    s += arrow(298, 96, 318, 96, INK, 3);
    s += box(318, 48, 68, 96, col(3, BRAIN), BRAIN_SOFT, sw(3)) + T(352, 102, 'Não', 'Brain', 18, BRAIN);
    s += T(200, 198, 'Đường truyền âm thanh từ tai tới não', 'Path of sound from ear to brain', 18, INK);
    return s;
  }

  model.draw = { signalSvg: signalSvg, eyeSvg: eyeSvg, earSvg: earSvg };

  /* ---------------------------------- DOM widget ---------------------------------- */
  function signalLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'signal', predicted: null, stim: 'hot', sigStep: 0, seenSig: { 0: true }, eyeMode: 'normal', seenEye: { normal: true }, earStep: 0, seenEar: { 0: true } };
    KL.ui.addStyle('b8-nerves-senses', '.ns8-lab .wk-seg button{min-height:46px}.ns8-pane[hidden]{display:none}.ns8-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}' +
      '.ns8-row .wk-btn{min-height:48px;font-size:1rem}.ns8-row .wk-btn[aria-pressed="true"]{outline:3px solid #0284c7;outline-offset:1px}' +
      '.ns8-lab .kl-svg{max-width:440px;display:block;margin:0 auto}.ns8-pred{background:#f5f3ff;border:2px solid #c4b5fd;border-radius:12px;padding:.75rem;margin-bottom:.75rem}');
    var wrap = h('div.ns8-lab');
    host.appendChild(wrap);

    function btn(role, label, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, bi(label)); }
    function g(markup) { var n = el('g'); n.innerHTML = markup; return n; }
    function seg(label, role, options, get, set) {
      var box2 = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box2);
        options.forEach(function (o) {
          box2.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': o.value,
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box2]);
    }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn phần', en: 'Choose a part' }, 'view', [
      { value: 'signal', label: { vi: '1. Đường tín hiệu', en: '1. Signal path' } },
      { value: 'eye', label: { vi: '2. Ánh sáng ở mắt', en: '2. Eye focus' } },
      { value: 'ear', label: { vi: '3. Âm thanh ở tai', en: '3. Ear path' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); })]));

    /* ---------- Pane 1: Signal pathway (Predict -> Manipulate -> Explain) ---------- */
    var sPane = h('div.ns8-pane');
    var predBox = h('div.ns8-pred', { 'data-role': 'predict-box' });
    var predMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'predict-msg' });
    var bPredCns = btn('pred-cns', { vi: 'Tín hiệu về trung ương (não/tuỷ sống) rồi mới lệnh cho cơ', en: 'Signal goes to brain/spinal cord first, then commands muscles' }, function () { pickPred('cns'); });
    var bPredSkin = btn('pred-skin', { vi: 'Da tay tự ra lệnh cho cơ co luôn, không cần dây thần kinh', en: 'Hand skin directly moves muscles without nerves' }, function () { pickPred('skin'); });
    predBox.appendChild(bi({ vi: 'Dự đoán trước: khi tay chạm cốc nước nóng, tín hiệu đi thế nào để tay rụt lại?', en: 'Predict first: when your hand touches a hot cup, how does the signal make it pull back?' }, 'p', 'wk-label'));
    predBox.appendChild(h('div.ns8-row', null, [bPredCns, bPredSkin]));
    predBox.appendChild(predMsg);

    var sSvg = S.create(400, 260, { alt: { vi: 'Sơ đồ đường truyền tín hiệu thần kinh từ thụ cảm qua trung ương tới cơ phản ứng', en: 'Nerve signal path from receptor through CNS to muscle' } });
    var bNextSig = btn('sig-next', { vi: 'Chạy chặng tiếp theo', en: 'Next signal step' }, function () {
      st.sigStep = (st.sigStep + 1) % SIGNAL_STEPS.length;
      st.seenSig[st.sigStep] = true;
      drawSig();
    });
    var bStim = btn('sig-stim', { vi: 'Đổi kích thích: chạm nóng / tiếng chuông', en: 'Switch stimulus: hot cup / bell' }, function () {
      st.stim = st.stim === 'hot' ? 'bell' : 'hot';
      drawSig();
    });
    var sMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'sig-msg' });
    sPane.appendChild(predBox); sPane.appendChild(sSvg); sPane.appendChild(h('div.ns8-row', null, [bNextSig, bStim])); sPane.appendChild(sMsg);

    function pickPred(v) {
      st.predicted = v;
      bPredCns.setAttribute('aria-pressed', v === 'cns' ? 'true' : 'false');
      bPredSkin.setAttribute('aria-pressed', v === 'skin' ? 'true' : 'false');
      KL.ui.clear(predMsg).appendChild(bi({ vi: 'Đã ghi nhận dự đoán. Con bấm "Chạy chặng tiếp theo" để theo dõi đủ 5 chặng tín hiệu nhé.', en: 'Prediction noted. Press "Next signal step" to follow all 5 stages.' }));
      ctx.done('predict');
    }

    function drawSig() {
      var cur = SIGNAL_STEPS[st.sigStep];
      S.clear(sSvg); sSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 260, rx: 16, fill: '#f8fafc' }));
      sSvg.appendChild(g(signalSvg({ step: st.sigStep, stim: st.stim })));
      KL.ui.clear(sMsg).appendChild(bi({ vi: 'Chặng ' + (st.sigStep + 1) + '/5 · ' + cur.vi + ': ' + cur.desc.vi, en: 'Step ' + (st.sigStep + 1) + '/5 · ' + cur.en + ': ' + cur.desc.en }));
      if (Object.keys(st.seenSig).length >= 5) ctx.done('signal');
    }

    /* ---------- Pane 2: Eye focus ---------- */
    var ePane = h('div.ns8-pane');
    var eSvg = S.create(400, 240, { alt: { vi: 'Sơ đồ tia sáng đi qua thể thuỷ tinh tới màng lưới ở mắt', en: 'Diagram of light rays passing through the lens to the retina' } });
    var eyeBtns = [
      btn('eye-normal', { vi: 'Mắt bình thường', en: 'Normal eye' }, function () { setEye('normal'); }),
      btn('eye-myopia', { vi: 'Cận thị', en: 'Myopia' }, function () { setEye('myopia'); }),
      btn('eye-myopia_fix', { vi: 'Cận thị + kính phân kì', en: 'Myopia + diverging lens' }, function () { setEye('myopia_fix'); }),
      btn('eye-hyperopia_fix', { vi: 'Viễn thị + kính hội tụ', en: 'Hyperopia + converging lens' }, function () { setEye('hyperopia_fix'); })
    ];
    var eMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'eye-msg' });
    ePane.appendChild(eSvg); ePane.appendChild(h('div.ns8-row', null, eyeBtns)); ePane.appendChild(eMsg);

    function setEye(mode) {
      st.eyeMode = mode; st.seenEye[mode] = true; drawEye();
    }
    function drawEye() {
      var m = EYE_MODES[st.eyeMode];
      S.clear(eSvg); eSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 240, rx: 16, fill: '#f8fafc' }));
      eSvg.appendChild(g(eyeSvg(st.eyeMode)));
      ['normal', 'myopia', 'myopia_fix', 'hyperopia_fix'].forEach(function (k, i) { eyeBtns[i].setAttribute('aria-pressed', st.eyeMode === k ? 'true' : 'false'); });
      KL.ui.clear(eMsg).appendChild(bi({ vi: m.vi, en: m.en }));
      if (st.seenEye.myopia && st.seenEye.myopia_fix) ctx.done('eye');
    }

    /* ---------- Pane 3: Ear pathway ---------- */
    var aPane = h('div.ns8-pane');
    var aSvg = S.create(400, 230, { alt: { vi: 'Đường truyền sóng âm từ vành tai qua màng nhĩ, ốc tai lên não', en: 'Path of sound from pinna through eardrum and cochlea to brain' } });
    var aBtns = EAR_STEPS.map(function (es, i) {
      return btn('ear-' + es.id, { vi: (i + 1) + '. ' + es.vi, en: (i + 1) + '. ' + es.en }, function () {
        st.earStep = i; st.seenEar[i] = true; drawEar();
      });
    });
    var aMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'ear-msg' });
    aPane.appendChild(aSvg); aPane.appendChild(h('div.ns8-row', null, aBtns)); aPane.appendChild(aMsg);

    function drawEar() {
      var cur = EAR_STEPS[st.earStep];
      S.clear(aSvg); aSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 230, rx: 16, fill: '#f8fafc' }));
      aSvg.appendChild(g(earSvg(st.earStep)));
      aBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === st.earStep ? 'true' : 'false'); });
      KL.ui.clear(aMsg).appendChild(bi({ vi: cur.vi + ': ' + cur.desc.vi, en: cur.en + ': ' + cur.desc.en }));
      if (Object.keys(st.seenEar).length >= 4) ctx.done('ear');
    }

    wrap.appendChild(sPane); wrap.appendChild(ePane); wrap.appendChild(aPane);
    function show() {
      sPane.hidden = st.view !== 'signal';
      ePane.hidden = st.view !== 'eye';
      aPane.hidden = st.view !== 'ear';
      if (st.view === 'signal') drawSig();
      else if (st.view === 'eye') drawEye();
      else drawEar();
    }
    show();
    return { destroy: function () {} };
  }

  signalLab.model = model;
  KL.registerWidget('b8-nerves-senses/signal-lab', signalLab);
})(typeof window !== 'undefined' ? window : globalThis);
