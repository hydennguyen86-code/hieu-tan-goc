/* b8-nerves-senses widgets: "b8-nerves-senses/signal-lab" (Science 8, Chapter VII, Lesson 37: Nervous system and sense organs).
 * Three interactive views with Predict -> Manipulate -> Explain flow, all driven by buttons:
 *   signal - stimulus -> receptor -> sensory nerve -> spinal cord (reflex) or brain (voluntary) -> motor nerve -> effector
 *            two cases, hot cup (spinal reflex) and bell (voluntary); the task needs all 5 stages of BOTH
 *   eye    - light focus: normal (on the retina), myopia (in front), hyperopia (behind), and both corrected with glasses
 *   ear    - sound wave path (buttons shuffled so order is not given away)
 * Pure model & drawing helpers exported at KL.widgets['b8-nerves-senses/signal-lab'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#475569', BRAIN = '#7c3aed', BRAIN_SOFT = '#ede9fe',
    SENS = '#0284c7', MOT = '#ea580c', EFFECT = '#15803d', EFFECT_SOFT = '#dcfce7',
    STIM = '#dc2626', EYE = '#0ea5e9', EAR = '#d97706', LENS = '#bae6fd';

  var SIGNAL_STEPS = [
    { id: 'receptor', vi: 'Cơ quan thụ cảm', en: 'Receptor',
      desc: {
        hot: { vi: 'Thụ thể ở da bàn tay nhận nhiệt nóng và phát xung thần kinh.', en: 'Heat receptors in hand skin detect warmth and fire nerve impulses.' },
        bell: { vi: 'Ốc tai trong tai tiếp nhận rung động từ tiếng chuông và phát xung.', en: 'Receptors inside the ear detect bell vibrations and fire impulses.' }
      } },
    { id: 'sensory', vi: 'Dây thần kinh cảm giác', en: 'Sensory nerve',
      desc: {
        hot: { vi: 'Xung thần kinh chạy dọc dây cảm giác hướng về tuỷ sống.', en: 'Nerve impulses travel along sensory nerves toward the spinal cord.' },
        bell: { vi: 'Xung thần kinh theo dây thính giác truyền lên não bộ.', en: 'Impulses travel along the auditory nerve up to the brain.' }
      } },
    { id: 'cns', vi: 'Trung ương xử lí', en: 'Central processing',
      desc: {
        hot: { vi: 'Phản xạ rụt tay: tuỷ sống ra lệnh ngay lập tức; não nhận cảm giác nóng sau một tích tắc.', en: 'Spinal reflex: the spinal cord commands withdrawal right away; the brain feels heat a moment later.' },
        bell: { vi: 'Hành động có ý thức: não nhận diện tiếng chuông rồi quyết định quay đầu.', en: 'Voluntary action: the brain recognises the bell and decides to turn the head.' }
      } },
    { id: 'motor', vi: 'Dây thần kinh vận động', en: 'Motor nerve',
      desc: {
        hot: { vi: 'Lệnh từ tuỷ sống đi theo dây vận động xuống cơ cánh tay.', en: 'The command from the spinal cord runs along motor nerves to arm muscles.' },
        bell: { vi: 'Lệnh từ não truyền theo dây vận động tới cơ cổ.', en: 'The command from the brain travels along motor nerves to neck muscles.' }
      } },
    { id: 'effector', vi: 'Cơ quan phản ứng', en: 'Effector (muscle)',
      desc: {
        hot: { vi: 'Cơ cánh tay co lại kéo bàn tay rời khỏi vật nóng.', en: 'Arm muscles contract and pull the hand away from the hot cup.' },
        bell: { vi: 'Cơ cổ co nhịp nhàng giúp đầu quay về phía tiếng chuông.', en: 'Neck muscles contract smoothly to turn the head toward the bell.' }
      } }
  ];

  /* The retina is the back of the eyeball (centre 250, radius 74); a sharp image needs the focus exactly there. */
  var RETINA_X = 322;
  var EYE_MODES = {
    normal: { focusX: RETINA_X, lens: 'none',
      vi: 'Quan sát điểm đỏ: tia sáng đi qua thể thuỷ tinh và hội tụ đúng trên đường cong màng lưới (võng mạc).',
      en: 'Observe the red dot: light rays pass through the lens and meet right on the curved retina.' },
    myopia: { focusX: 276, lens: 'none',
      vi: 'Quan sát điểm đỏ: tia sáng hội tụ ở phía trước màng lưới (võng mạc) nên vật ở xa bị mờ.',
      en: 'Observe the red dot: rays meet in front of the retina, so distant objects look blurry.' },
    myopia_fix: { focusX: RETINA_X, lens: 'concave',
      vi: 'Thấu kính lõm hai mặt làm chùm tia hơi loe nhẹ trước khi vào mắt, nhờ đó điểm hội tụ lùi về đúng màng lưới.',
      en: 'The concave glass spreads rays slightly before entering the eye, shifting the focus point back onto the retina.' },
    hyperopia: { focusX: 372, lens: 'none',
      vi: 'Điểm hội tụ nằm sau màng lưới nên vật ở gần bị mờ.',
      en: 'The focus falls behind the retina, so near things look blurry.' },
    hyperopia_fix: { focusX: RETINA_X, lens: 'convex',
      vi: 'Ở mắt viễn thị (nhìn gần khó hơn nhìn xa), ảnh rơi sau màng lưới; thấu kính lồi kéo điểm hội tụ về đúng màng lưới.',
      en: 'In hyperopia (near objects are harder to see than far ones), focus lies behind the retina; the convex glass pulls it onto the retina.' }
  };

  var EAR_STEPS = [
    { id: 'outer', vi: 'Vành tai & ống tai', en: 'Pinna & canal',
      desc: { vi: 'Hứng sóng âm từ không khí và dẫn sâu vào trong ống tai.', en: 'Collects sound waves from the air and guides them inward.' } },
    { id: 'middle', vi: 'Màng nhĩ & xương tai', en: 'Eardrum & ossicles',
      desc: { vi: 'Sóng âm làm rung màng nhĩ rồi truyền rung động qua chuỗi xương nhỏ.', en: 'Sound vibrates the eardrum and passes vibrations across tiny bones.' } },
    { id: 'inner', vi: 'Ốc tai (tai trong)', en: 'Cochlea (inner ear)',
      desc: { vi: 'Rung động kích thích tế bào thụ cảm trong xoắn ốc tai phát xung thần kinh.', en: 'Vibrations trigger receptor cells inside the spiral cochlea to fire nerve impulses.' } },
    { id: 'brain', vi: 'Dây thính giác về não', en: 'Auditory nerve to brain',
      desc: { vi: 'Xung thần kinh chạy tới vùng thính giác ở não để nhận biết âm thanh.', en: 'Nerve impulses reach the brain’s hearing area so we recognise sounds.' } }
  ];

  /* Shuffled button display order for ear pane so button sequence does not spoil p-ear-order */
  var EAR_BUTTON_ORDER = [2, 0, 3, 1];

  var model = {
    SIGNAL_STEPS: SIGNAL_STEPS,
    EYE_MODES: EYE_MODES,
    EAR_STEPS: EAR_STEPS,
    EAR_BUTTON_ORDER: EAR_BUTTON_ORDER,
    colors: { ink: INK, muted: MUTED, brain: BRAIN, brainSoft: BRAIN_SOFT, sens: SENS, mot: MOT, effect: EFFECT, effectSoft: EFFECT_SOFT, stim: STIM, eye: EYE, ear: EAR, lens: LENS },
    signalOrder: function () { return SIGNAL_STEPS.map(function (s) { return s.id; }); },
    earOrder: function () { return EAR_STEPS.map(function (s) { return s.id; }); },
    eyeState: function (mode) { return EYE_MODES[mode] || null; }
  };

  function T(x, y, vi, en, size, fill, anchor) {
    return KL.svg.t(x, y, vi, en, { size: size || 23, weight: 700, fill: fill || INK, anchor: anchor || 'middle' });
  }
  function arrow(x1, y1, x2, y2, color, w) { return KL.svg.arrow(x1, y1, x2, y2, color, w || 4); }

  function path(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (extra || '') + '/>'; }
  var GLOW = '#fde047', GREY = '#cbd5e1';

  /* Signal pathway (400 x 312). o: { step: 0..4 = stage lit up, none = whole path, stim: 'hot'|'bell', ask: true = before the prediction } */
  function signalSvg(o) {
    o = o || {};
    var st = typeof o.step === 'number' ? o.step : 5;
    return o.stim === 'bell' && !o.ask ? bellSvg(st) : hotSvg(st, o.ask);
  }

  /* Reflex arc. The cord is cut across with the BACK side on top: the sensory nerve (with its ganglion) enters at the back, the motor nerve leaves at the front. */
  function hotSvg(st, ask) {
    var s = '', sens = 'M340,70 C300,40 250,48 226,66 C206,80 184,84 160,92', mot = 'M158,134 C176,176 220,186 284,186';
    /* the hot cup, the finger on it, the arm muscle */
    s += '<g class="ns-node" data-node="receptor">' + (st === 0 && !ask ? '<circle class="glow" cx="352" cy="60" r="20" fill="' + GLOW + '"/>' : '') +
      '<rect x="366" y="26" width="28" height="36" rx="5" fill="#fee2e2" stroke="' + STIM + '" stroke-width="2.5"/>' + path('M374,18 Q370,13 374,8 M386,18 Q382,13 386,8', '#ef4444', 2.5) +
      path('M336,72 L364,54', '#d97706', 16) + path('M336,72 L364,54', '#fde8d0', 11) + '</g>';
    s += '<g class="ns-node" data-node="effector">' + (st === 4 && !ask ? '<ellipse class="glow" cx="326" cy="186" rx="42" ry="25" fill="' + GLOW + '"/>' : '') +
      '<ellipse cx="326" cy="186" rx="32" ry="15" fill="#fca5a5" stroke="#b91c1c" stroke-width="2.5"/></g>';
    s += T(360, 102, 'Da', 'Skin', 23, '#a16207') + T(344, 230, 'Cơ', 'Muscle', 23, '#b91c1c');
    if (ask) {
      return s + '<rect x="50" y="50" width="190" height="160" rx="24" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="7 6"/>' +
        T(145, 146, '?', '?', 46, BRAIN) + T(200, 280, 'Tín hiệu đi đâu?', 'Where does the signal go?', 23, INK);
    }
    s += '<g class="ns-node" data-node="cns">' + (st === 2 ? '<ellipse class="glow" cx="130" cy="112" rx="72" ry="57" fill="' + GLOW + '"/>' : '') +
      '<ellipse class="cord" cx="130" cy="112" rx="62" ry="48" fill="' + BRAIN_SOFT + '" stroke="' + BRAIN + '" stroke-width="3"/>' +
      '<path d="M96,84 Q114,112 92,144 Q118,136 130,122 Q142,136 168,144 Q146,112 164,84 Q142,92 130,104 Q118,92 96,84 Z" fill="#c4b5fd" stroke="' + BRAIN + '" stroke-width="2"/>' +
      path('M160,92 Q148,112 158,134', st >= 2 ? BRAIN : GREY, 4) + '</g>';
    s += '<g class="ns-node" data-node="sensory">' + (st === 1 ? path(sens, GLOW, 15, 'class="glow"') : '') + path(sens, st >= 1 ? SENS : GREY, 5, 'data-nerve="sensory"') +
      '<ellipse class="ganglion" cx="220" cy="68" rx="15" ry="11" fill="' + (st >= 1 ? '#7dd3fc' : '#e2e8f0') + '" stroke="' + (st >= 1 ? SENS : GREY) + '" stroke-width="2.5"/>' + arrow(188, 84, 164, 91, st >= 1 ? SENS : GREY, 5) + '</g>';
    s += '<g class="ns-node" data-node="motor">' + (st === 3 ? path(mot, GLOW, 15, 'class="glow"') : '') + path(mot, st >= 3 ? MOT : GREY, 5, 'data-nerve="motor"') +
      '<circle cx="158" cy="134" r="6" fill="' + (st >= 3 ? MOT : GREY) + '"/>' + arrow(268, 186, 292, 186, st >= 3 ? MOT : GREY, 5) + '</g>';
    s += T(130, 24, 'Phía lưng', 'Back side', 23, MUTED) + T(84, 188, 'Tuỷ sống', 'Spinal cord', 23, BRAIN) +
      T(266, 130, 'Cảm giác', 'Sensory', 23, st >= 1 ? '#0369a1' : MUTED) + T(222, 216, 'Vận động', 'Motor', 23, st >= 3 ? '#c2410c' : MUTED);
    if (st >= 2) s += T(200, 280, 'Não biết nóng sau một chút', 'The brain feels heat a bit later', 23, INK);
    return s;
  }

  /* Voluntary action: ear -> brain -> neck muscle */
  function bellSvg(st) {
    var s = '', sens = 'M120,166 C114,130 120,92 156,72', mot = 'M244,72 C280,92 292,120 298,152';
    var brain = 'M160,58 C154,32 178,18 200,22 C222,18 246,32 240,58 C246,72 232,82 214,78 L206,86 L194,86 L186,78 C168,82 154,72 160,58 Z';
    s += '<g class="ns-node" data-node="cns">' + (st === 2 ? path(brain, GLOW, 16, 'class="glow"') : '') +
      '<path d="' + brain + '" fill="' + BRAIN_SOFT + '" stroke="' + BRAIN + '" stroke-width="3"/>' +
      path('M178,42 Q192,34 200,44 Q212,34 224,46 M174,60 Q190,52 204,62 Q216,54 226,62', BRAIN, 2) + T(200, 118, 'Não xử lí', 'Brain decides', 23, BRAIN) + '</g>';
    s += '<g class="ns-node" data-node="receptor">' + (st === 0 ? '<ellipse class="glow" cx="120" cy="195" rx="24" ry="34" fill="' + GLOW + '"/>' : '') +
      '<path d="M20,212 Q22,176 44,176 Q66,176 68,212 Z" fill="#fef3c7" stroke="' + EAR + '" stroke-width="2.5"/><circle cx="44" cy="217" r="6" fill="' + EAR + '"/>' +
      path('M78,184 Q86,194 78,204 M87,178 Q98,194 87,210', EAR, 2.5) +
      '<path d="M116,170 C138,164 142,192 130,202 C124,208 126,222 114,220 C104,218 104,176 116,170 Z" fill="#fde8d0" stroke="#d97706" stroke-width="3"/>' + path('M118,182 C128,182 126,196 118,198', '#d97706', 2.5) +
      T(88, 254, 'Tai nghe', 'Ear hears', 23, '#b45309') + '</g>';
    s += '<g class="ns-node" data-node="effector">' + (st === 4 ? '<ellipse class="glow" cx="316" cy="194" rx="34" ry="40" fill="' + GLOW + '"/>' : '') +
      '<path d="M306,204 L306,228 M326,204 L326,228" fill="none" stroke="' + EFFECT + '" stroke-width="7" stroke-linecap="round"/><circle cx="316" cy="188" r="20" fill="' + EFFECT_SOFT + '" stroke="' + EFFECT + '" stroke-width="3"/>' +
      arrow(346, 176, 372, 190, EFFECT, 4) + T(316, 254, 'Quay đầu', 'Turn head', 23, EFFECT) + '</g>';
    s += '<g class="ns-node" data-node="sensory">' + (st === 1 ? path(sens, GLOW, 15, 'class="glow"') : '') + path(sens, st >= 1 ? SENS : GREY, 5, 'data-nerve="sensory"') + arrow(142, 80, 157, 71, st >= 1 ? SENS : GREY, 5) +
      T(60, 104, 'Cảm giác', 'Sensory', 23, st >= 1 ? '#0369a1' : MUTED) + '</g>';
    s += '<g class="ns-node" data-node="motor">' + (st === 3 ? path(mot, GLOW, 15, 'class="glow"') : '') + path(mot, st >= 3 ? MOT : GREY, 5, 'data-nerve="motor"') + arrow(295, 134, 299, 156, st >= 3 ? MOT : GREY, 5) +
      T(344, 104, 'Vận động', 'Motor', 23, st >= 3 ? '#c2410c' : MUTED) + '</g>';
    return s;
  }

  /* Eye cross-section (400 x 256). Parallel rays bend at the glasses (if any) and at the cornea and lens, then meet at focusX. */
  var EYE_TITLES = {
    normal: ['Mắt bình thường', 'Normal eye'], myopia: ['Cận thị, nhìn xa', 'Myopia, far object'], myopia_fix: ['Cận thị + kính phân kì', 'Myopia + diverging lens'],
    hyperopia: ['Viễn thị, chưa đeo kính', 'Hyperopia, no glasses'], hyperopia_fix: ['Viễn thị + kính hội tụ', 'Hyperopia + converging lens']
  };
  function eyeSvg(mode) {
    mode = EYE_MODES[mode] ? mode : 'normal';
    var m = EYE_MODES[mode], fx = m.focusX, Y = 118, LX = 194, GX = 104, RAY = '#ca8a04', s = '';
    s += '<path d="M320,106 L372,112 V130 L320,134 Z" fill="#fde68a" stroke="#ca8a04" stroke-width="2.5"/>' +
      '<circle class="eyeball" cx="250" cy="118" r="74" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M182,88 Q160,118 182,148" fill="#e0f2fe" stroke="' + SENS + '" stroke-width="3"/>' +
      '<path class="retina" d="M290,56 A74,74 0 0,1 290,180" fill="none" stroke="' + STIM + '" stroke-width="6" stroke-linecap="round"/>' +
      '<ellipse cx="194" cy="118" rx="10" ry="30" fill="' + LENS + '" stroke="' + SENS + '" stroke-width="2.5"/>';
    if (m.lens === 'concave') s += '<path class="glasses-lens" data-lens="concave" d="M92,70 Q106,118 92,166 H116 Q102,118 116,70 Z" fill="#e0f2fe" stroke="' + BRAIN + '" stroke-width="2.5"/>';
    if (m.lens === 'convex') s += '<path class="glasses-lens" data-lens="convex" d="M104,70 Q84,118 104,166 Q124,118 104,70 Z" fill="#e0f2fe" stroke="' + BRAIN + '" stroke-width="2.5"/>';
    [-1, 1].forEach(function (side) {
      var yLens = Y + side * 24, yFar = Y + side * (m.lens === 'concave' ? 18 : m.lens === 'convex' ? 32 : 24);
      var d = 'M14,' + yFar + ' L' + (m.lens === 'none' ? '' : GX + ',' + yFar + ' L') + LX + ',' + yLens;
      function yAt(x) { return +(yLens + (Y - yLens) * (x - LX) / (fx - LX)).toFixed(1); }
      if (fx > RETINA_X) {
        s += path(d + ' L' + RETINA_X + ',' + yAt(RETINA_X), RAY, 3.5, 'class="ray"') + path('M' + RETINA_X + ',' + yAt(RETINA_X) + ' L' + fx + ',' + Y, RAY, 3, 'class="ray-beyond" stroke-dasharray="5 6"');
      } else {
        s += path(d + ' L' + fx + ',' + Y + (fx < RETINA_X ? ' L' + RETINA_X + ',' + yAt(RETINA_X) : ''), RAY, 3.5, 'class="ray"');
      }
    });
    s += '<circle class="focus-dot" data-x="' + fx + '" cx="' + fx + '" cy="118" r="7" fill="' + STIM + '" stroke="#fff" stroke-width="1.5"/>';
    s += '<line x1="330" y1="62" x2="319" y2="82" stroke="' + STIM + '" stroke-width="2"/>';
    return s + T(78, 30, 'Ánh sáng', 'Light', 23, '#a16207') + T(388, 30, 'Màng lưới', 'Retina', 23, STIM, 'end') + T(200, 220, EYE_TITLES[mode][0], EYE_TITLES[mode][1], 23, INK);
  }

  /* Ear cross-section (400 x 248). step: 0..3 = part lit up, none = all plain; ask: question marks on the three inner parts */
  function earSvg(step, ask) {
    var st = typeof step === 'number' ? step : -1, nerve = 'M256,112 C290,112 300,96 330,96', bones = 'M157,104 L172,90 L184,104 L200,106', s = '';
    var pinna = 'M60,56 C22,40 8,110 34,150 C44,168 62,158 60,134 L66,122 H150 V92 H66 Z', brain = 'M330,70 C348,52 384,60 386,86 C392,108 372,128 350,122 C332,124 322,92 330,70 Z';
    if (st === 0) s += path(pinna, GLOW, 16, 'class="glow"');
    if (st === 1) s += '<ellipse class="glow" cx="153" cy="107" rx="13" ry="30" fill="' + GLOW + '"/>' + path(bones, GLOW, 18, 'class="glow"');
    if (st === 2) s += '<circle class="glow" cx="228" cy="108" r="38" fill="' + GLOW + '"/>';
    if (st === 3) s += path(nerve, GLOW, 18, 'class="glow"') + path(brain, GLOW, 16, 'class="glow"');
    s += '<path d="' + pinna + '" fill="#fde8d0" stroke="#d6a77a" stroke-width="3" stroke-linejoin="round"/>' + path('M84,99 Q92,107 84,115 M98,99 Q106,107 98,115 M112,99 Q120,107 112,115', EAR, 2.5, 'class="sound"') +
      '<ellipse cx="153" cy="107" rx="5" ry="22" fill="#fdba74" stroke="#c2410c" stroke-width="2.5"/>' + path(bones, '#78716c', 7) +
      '<circle cx="228" cy="108" r="28" fill="#ccfbf1" stroke="#0d9488" stroke-width="3"/>' + path('M212,110 a16,16 0 1,1 30,5 a11,11 0 1,1 -20,-4 a5,5 0 1,1 8,2', '#0f766e', 3.5) +
      path(nerve, '#eab308', 7) + '<path d="' + brain + '" fill="' + BRAIN_SOFT + '" stroke="' + BRAIN + '" stroke-width="3"/>' + path('M344,78 Q356,70 366,82 M344,98 Q358,90 372,102', BRAIN, 2);
    if (ask) s += T(153, 70, '?', '?', 30, '#c2410c') + T(228, 66, '?', '?', 30, '#0f766e') + T(358, 44, '?', '?', 30, BRAIN);
    s += '<line x1="228" y1="138" x2="238" y2="190" stroke="#0f766e" stroke-width="2"/>';
    return s + T(150, 166, 'Màng nhĩ', 'Eardrum', 23, '#c2410c') + T(244, 212, 'Ốc tai', 'Cochlea', 23, '#0f766e') + T(350, 166, 'Não', 'Brain', 23, BRAIN) + T(60, 212, 'Vành tai', 'Pinna', 23, '#a16207');
  }

  model.draw = { signalSvg: signalSvg, eyeSvg: eyeSvg, earSvg: earSvg };

  /* ---------------------------------- DOM widget ---------------------------------- */
  function signalLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'signal', predicted: null, stim: 'hot', sigStep: 0, seen: { hot: {}, bell: {} }, eyeMode: 'normal', seenEye: {}, earStep: 0, seenEar: {} };
    var reported = {};
    function markDone(id) {
      if (reported[id]) return;
      reported[id] = true;
      ctx.done(id);
    }

    KL.ui.addStyle('b8-nerves-senses', '.ns8-lab .wk-seg button{min-height:46px}.ns8-pane[hidden]{display:none}.ns8-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}.ns8-lab .ns8-row button{text-align:left}' +
      '.ns8-lab .ns8-row button{min-height:48px;font-size:1rem}' +
      '.ns8-lab .kl-svg{max-width:440px;display:block;margin:0 auto}.ns8-pred{background:#f5f3ff;border:2px solid #c4b5fd;border-radius:12px;padding:.75rem;margin-bottom:.75rem}');
    var wrap = h('div.ns8-lab');
    host.appendChild(wrap);

    function row(label, buttons) { return h('div.wk-seg.ns8-row', { role: 'group', 'aria-label': label.vi + ' / ' + label.en }, buttons); }
    function btn(role, label, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, bi(label)); }
    /* a choice (pressed look comes from .wk-seg); btn() above is for actions */
    function choice(role, label, fn) { return h('button', { type: 'button', 'data-role': role, 'aria-pressed': 'false', onclick: fn }, bi(label)); }
    function g(markup) { var n = el('g'); n.innerHTML = markup; return n; }
    function seg(label, role, options, get, set) {
      var box2 = h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': label.vi + ' / ' + label.en });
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
    var bPredCns = choice('pred-cns', { vi: 'Tín hiệu về tuỷ sống ra lệnh ngay cho cơ rụt tay', en: 'Signal goes to the spinal cord to command muscles right away' }, function () { pickPred('cns'); });
    var bPredSkin = choice('pred-skin', { vi: 'Da tay tự kéo cơ co lại, không cần dây thần kinh', en: 'Hand skin pulls muscles directly without nerves' }, function () { pickPred('skin'); });
    predBox.appendChild(bi({ vi: 'Dự đoán trước: khi tay vô tình chạm cốc nước nóng, tín hiệu đi đâu để tay rụt ngay lập tức?', en: 'Predict first: when your hand touches a hot cup, where does the signal go so it pulls back immediately?' }, 'p', 'wk-label'));
    predBox.appendChild(row({ vi: 'Dự đoán', en: 'Prediction' }, [bPredCns, bPredSkin]));
    predBox.appendChild(predMsg);

    var sSvg = S.create(400, 312, { alt: { vi: 'Hình vẽ ngón tay chạm cốc nóng hoặc tai nghe tiếng chuông, và đường tín hiệu trong cơ thể', en: 'Drawing of a finger on a hot cup, or an ear hearing a bell, and the signal path inside the body' } });
    var bNextSig = btn('sig-next', { vi: 'Chạy chặng tiếp theo', en: 'Next signal step' }, function () {
      if (!st.predicted) return askFirst();
      st.sigStep = (st.sigStep + 1) % SIGNAL_STEPS.length;
      drawSig();
    });
    var bStim = btn('sig-stim', { vi: 'Đổi tình huống: phản xạ chạm nóng / chủ động nghe chuông', en: 'Switch case: hot-cup reflex / voluntary bell turn' }, function () {
      if (!st.predicted) return askFirst();
      st.stim = st.stim === 'hot' ? 'bell' : 'hot';
      st.sigStep = 0;                       /* a new case starts at its first stage */
      drawSig();
    });
    var sMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'sig-msg' });
    sPane.appendChild(predBox); sPane.appendChild(sSvg); sPane.appendChild(h('div.ns8-row', null, [bNextSig, bStim])); sPane.appendChild(sMsg);

    function askFirst() {
      KL.ui.clear(sMsg).appendChild(bi({ vi: 'Con chọn một dự đoán ở khung trên trước khi bấm chạy nhé.', en: 'Pick a prediction above before stepping through.' }));
    }
    function pickPred(v) {
      st.predicted = v;
      bPredCns.setAttribute('aria-pressed', v === 'cns' ? 'true' : 'false');
      bPredSkin.setAttribute('aria-pressed', v === 'skin' ? 'true' : 'false');
      KL.ui.clear(predMsg).appendChild(bi({ vi: 'Đã ghi nhận dự đoán. Giờ con bấm "Chạy chặng tiếp theo" qua đủ 5 chặng để đối chiếu nhé.', en: 'Prediction noted. Now press "Next signal step" through all 5 stages to check it.' }));
      markDone('predict');
      drawSig();
    }

    function drawSig() {
      var cur = SIGNAL_STEPS[st.sigStep];
      S.clear(sSvg); sSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 312, rx: 16, fill: '#f8fafc' }));
      sSvg.appendChild(g(signalSvg({ step: st.sigStep, stim: st.stim, ask: !st.predicted })));
      if (!st.predicted) {
        KL.ui.clear(sMsg).appendChild(bi({ vi: 'Chọn dự đoán ở trên trước, rồi bấm "Chạy chặng tiếp theo" để theo dõi đường tín hiệu.', en: 'Pick a prediction above first, then press "Next signal step" to trace the signal.' }));
      } else {
        var d = cur.desc[st.stim], other = st.stim === 'hot' ? 'bell' : 'hot', full;
        st.seen[st.stim][st.sigStep] = true;  /* only a stage that is on screen, after the prediction */
        full = Object.keys(st.seen[st.stim]).length === 5 && Object.keys(st.seen[other]).length < 5;
        KL.ui.clear(sMsg).appendChild(bi({ vi: 'Chặng ' + (st.sigStep + 1) + '/5 · ' + cur.vi + ': ' + d.vi + (full ? ' Giờ con bấm "Đổi tình huống" nhé.' : ''),
          en: 'Stage ' + (st.sigStep + 1) + '/5 · ' + cur.en + ': ' + d.en + (full ? ' Now press "Switch case".' : '') }));
        if (Object.keys(st.seen.hot).length === 5 && Object.keys(st.seen.bell).length === 5) markDone('signal');
      }
    }

    /* ---------- Pane 2: Eye focus ---------- */
    var ePane = h('div.ns8-pane');
    var eSvg = S.create(400, 256, { alt: { vi: 'Mặt cắt cầu mắt cho thấy tia sáng đi qua thể thuỷ tinh tới màng lưới', en: 'Eye cross-section showing light rays through the lens to the retina' } });
    var eyeBtns = [
      choice('eye-normal', { vi: 'Mắt bình thường', en: 'Normal eye' }, function () { setEye('normal'); }),
      choice('eye-myopia', { vi: 'Cận thị', en: 'Myopia' }, function () { setEye('myopia'); }),
      choice('eye-myopia_fix', { vi: 'Cận thị + thấu kính lõm', en: 'Myopia + concave lens' }, function () { setEye('myopia_fix'); }),
      choice('eye-hyperopia', { vi: 'Viễn thị', en: 'Hyperopia' }, function () { setEye('hyperopia'); }),
      choice('eye-hyperopia_fix', { vi: 'Viễn thị + thấu kính lồi', en: 'Hyperopia + convex lens' }, function () { setEye('hyperopia_fix'); })
    ];
    var eMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'eye-msg' });
    ePane.appendChild(eSvg); ePane.appendChild(row({ vi: 'Chọn mắt và kính', en: 'Choose an eye and glasses' }, eyeBtns)); ePane.appendChild(eMsg);

    function setEye(mode) {
      st.eyeMode = mode; st.seenEye[mode] = true; drawEye();
    }
    function drawEye() {
      var m = EYE_MODES[st.eyeMode];
      S.clear(eSvg); eSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 256, rx: 16, fill: '#f8fafc' }));
      eSvg.appendChild(g(eyeSvg(st.eyeMode)));
      ['normal', 'myopia', 'myopia_fix', 'hyperopia', 'hyperopia_fix'].forEach(function (k, i) { eyeBtns[i].setAttribute('aria-pressed', st.eyeMode === k ? 'true' : 'false'); });
      KL.ui.clear(eMsg).appendChild(bi({ vi: m.vi, en: m.en }));
      if (st.seenEye.myopia && st.seenEye.myopia_fix) markDone('eye');
    }

    /* ---------- Pane 3: Ear pathway (buttons shuffled) ---------- */
    var aPane = h('div.ns8-pane');
    var aSvg = S.create(400, 256, { alt: { vi: 'Mặt cắt tai người có ghi tên vành tai, màng nhĩ, ốc tai và não', en: 'Human ear cross-section with the pinna, eardrum, cochlea and brain labelled' } });
    var aBtns = EAR_BUTTON_ORDER.map(function (stepIdx) {
      var es = EAR_STEPS[stepIdx];
      return {
        idx: stepIdx,
        el: choice('ear-' + es.id, { vi: es.vi, en: es.en }, function () {
          st.earStep = stepIdx; st.seenEar[stepIdx] = true; drawEar();
        })
      };
    });
    var aMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'ear-msg' });
    aPane.appendChild(aSvg); aPane.appendChild(row({ vi: 'Chọn một phần của tai', en: 'Choose a part of the ear' }, aBtns.map(function (b) { return b.el; }))); aPane.appendChild(aMsg);

    function drawEar() {
      var cur = EAR_STEPS[st.earStep];
      S.clear(aSvg); aSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 256, rx: 16, fill: '#f8fafc' }));
      aSvg.appendChild(g(earSvg(Object.keys(st.seenEar).length ? st.earStep : null)));
      aBtns.forEach(function (b) { b.el.setAttribute('aria-pressed', st.seenEar[b.idx] && b.idx === st.earStep ? 'true' : 'false'); });
      if (Object.keys(st.seenEar).length === 0) {
        KL.ui.clear(aMsg).appendChild(bi({ vi: 'Bấm lần lượt từng bộ phận của tai (các nút đang xáo trộn) để xem vai trò của từng chặng.', en: 'Tap each ear part (buttons are shuffled) to inspect what each stage does.' }));
      } else {
        KL.ui.clear(aMsg).appendChild(bi({ vi: cur.vi + ': ' + cur.desc.vi, en: cur.en + ': ' + cur.desc.en }));
        if (Object.keys(st.seenEar).length >= 4) markDone('ear');
      }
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
