/* b8-nerves-senses/signal-lab. Version 6: four games, guess first and only then see the result
 *   predict - which part of the signal path does this job (6 scenes);  signal - who gives the order: spinal cord, brain, or lower brain without thinking;
 *   eye     - light meets in front of, on or behind the retina;        ear    - which part of the ear path does this job.
 * Only the first guess of a case counts. No state may show: the retina as the sensor (c-eye-path), the 5 stages as a named list (p-order-signal),
 * which glasses are thin in the middle for whom (p-myopia), what loud sound harms (a-sound-link). Drawing helpers are shared with lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#475569', BRAIN = '#7c3aed', BRAIN_SOFT = '#ede9fe', SENS = '#0284c7', MOT = '#ea580c', EFFECT = '#15803d', EFFECT_SOFT = '#dcfce7',
    STIM = '#dc2626', EAR = '#d97706', LENS = '#bae6fd', GLOW = '#fde047', GREY = '#94a3b8', SKIN = '#fde8d0', SKIN_EDGE = '#d6a77a', WOOD = '#92400e';

  /* The front of every eyeball is at x = 176 and light from far away meets at x = 322 when the eye bends it normally.
   * A longer or shorter eyeball moves the retina (back), not the meeting point. */
  var FRONT = 176, RETINA_X = 322;
  var EYE_MODES = {
    normal: { focusX: RETINA_X, lens: 'none' }, myopia: { focusX: 276, lens: 'none' }, myopia_fix: { focusX: RETINA_X, lens: 'concave' },
    hyperopia: { focusX: 372, lens: 'none' }, hyperopia_fix: { focusX: RETINA_X, lens: 'convex' },
    long: { focusX: RETINA_X, lens: 'none', half: 90 }, short: { focusX: RETINA_X, lens: 'none', half: 57 }, worn: { focusX: RETINA_X, lens: 'hidden' }
  };

  function q(vi, en) { return { vi: vi, en: en }; }
  function T(x, y, vi, en, size, fill, anchor) { return KL.svg.t(x, y, vi, en, { size: size || 23, weight: 700, fill: fill || INK, anchor: anchor || 'middle' }); }
  function arrow(x1, y1, x2, y2, color, w) { return KL.svg.arrow(x1, y1, x2, y2, color, w || 4); }
  function path(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (extra || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"/>'; }
  function dot(x, y, r, fill, stroke, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2.5) + '"' : '') + '/>'; }

  /* Whole signal path (400 x 312): stim 'bell' = ear, brain, neck muscle; otherwise the reflex arc of a hot cup */
  function signalSvg(o) { return o && o.stim === 'bell' ? bellSvg() : hotSvg(); }

  /* The cord is cut across with the BACK side on top: the sensory nerve (with its ganglion) enters at the back, the motor nerve leaves at the front. */
  function hotSvg() {
    return '<rect x="366" y="26" width="28" height="36" rx="5" fill="#fee2e2" stroke="' + STIM + '" stroke-width="2.5"/>' + path('M374,18 Q370,13 374,8 M386,18 Q382,13 386,8', '#ef4444', 2.5) +
      path('M336,72 L364,54', EAR, 16) + path('M336,72 L364,54', SKIN, 11) + '<ellipse cx="326" cy="186" rx="32" ry="15" fill="#fca5a5" stroke="#b91c1c" stroke-width="2.5"/>' +
      T(360, 102, 'Da', 'Skin', 23, '#a16207') + T(344, 230, 'Cơ', 'Muscle', 23, '#b91c1c') +
      '<ellipse class="cord" cx="130" cy="112" rx="62" ry="48" fill="' + BRAIN_SOFT + '" stroke="' + BRAIN + '" stroke-width="3"/>' +
      '<path d="M96,84 Q114,112 92,144 Q118,136 130,122 Q142,136 168,144 Q146,112 164,84 Q142,92 130,104 Q118,92 96,84 Z" fill="#c4b5fd" stroke="' + BRAIN + '" stroke-width="2"/>' + path('M160,92 Q148,112 158,134', BRAIN, 4) +
      path('M340,70 C300,40 250,48 226,66 C206,80 184,84 160,92', SENS, 5, 'data-nerve="sensory"') + '<ellipse class="ganglion" cx="220" cy="68" rx="15" ry="11" fill="#7dd3fc" stroke="' + SENS + '" stroke-width="2.5"/>' + arrow(188, 84, 164, 91, SENS, 5) +
      path('M158,134 C176,176 220,186 284,186', MOT, 5, 'data-nerve="motor"') + dot(158, 134, 6, MOT) + arrow(268, 186, 292, 186, MOT, 5) +
      T(130, 24, 'Phía lưng', 'Back side', 23, MUTED) + T(84, 188, 'Tuỷ sống', 'Spinal cord', 23, BRAIN) + T(266, 130, 'Cảm giác', 'Sensory', 23, '#0369a1') + T(222, 216, 'Vận động', 'Motor', 23, '#c2410c') +
      T(200, 280, 'Não biết nóng sau một chút', 'The brain feels heat a bit later', 23, INK);
  }
  var BRAIN_D = 'M160,58 C154,32 178,18 200,22 C222,18 246,32 240,58 C246,72 232,82 214,78 L206,86 L194,86 L186,78 C168,82 154,72 160,58 Z';
  function brainAt(x, y, k, lit) {   /* centre of the brain, scale, glow */
    return '<g transform="translate(' + (x - 200 * k).toFixed(1) + ' ' + (y - 52 * k).toFixed(1) + ') scale(' + k + ')">' + (lit ? path(BRAIN_D, GLOW, 18, 'class="glow"') : '') + '<path d="' + BRAIN_D + '" fill="' + BRAIN_SOFT + '" stroke="' + BRAIN + '" stroke-width="3"/>' +
      path('M178,42 Q192,34 200,44 Q212,34 224,46 M174,60 Q190,52 204,62 Q216,54 226,62', BRAIN, 2) + '</g>';
  }
  function bellSvg() {
    return brainAt(200, 52, 1) + T(200, 118, 'Não xử lí', 'Brain decides', 23, BRAIN) +
      '<path d="M20,212 Q22,176 44,176 Q66,176 68,212 Z" fill="#fef3c7" stroke="' + EAR + '" stroke-width="2.5"/>' + dot(44, 217, 6, EAR) + path('M78,184 Q86,194 78,204 M87,178 Q98,194 87,210', EAR, 2.5) +
      '<path d="M116,170 C138,164 142,192 130,202 C124,208 126,222 114,220 C104,218 104,176 116,170 Z" fill="' + SKIN + '" stroke="' + EAR + '" stroke-width="3"/>' + path('M118,182 C128,182 126,196 118,198', EAR, 2.5) + T(88, 254, 'Tai nghe', 'Ear hears', 23, '#b45309') +
      path('M306,204 L306,228 M326,204 L326,228', EFFECT, 7) + dot(316, 188, 20, EFFECT_SOFT, EFFECT, 3) + arrow(346, 176, 372, 190, EFFECT, 4) + T(316, 254, 'Quay đầu', 'Turn head', 23, EFFECT) +
      path('M120,166 C114,130 120,92 156,72', SENS, 5, 'data-nerve="sensory"') + arrow(142, 80, 157, 71, SENS, 5) + T(68, 60, 'Cảm giác', 'Sensory', 23, '#0369a1') +
      path('M244,72 C280,92 292,120 298,152', MOT, 5, 'data-nerve="motor"') + arrow(295, 134, 299, 156, MOT, 5) + T(330, 60, 'Vận động', 'Motor', 23, '#c2410c');
  }

  /* Eye cross-section (400 x 256). Parallel rays bend at the glasses (if any) and at the cornea and lens, then meet at focusX.
   * ask = before the guess: the rays stop at the lens. */
  var EYE_TITLES = {
    normal: ['Mắt bình thường', 'Normal eye'], myopia: ['Cận thị, nhìn xa', 'Myopia, far object'], myopia_fix: ['Cận thị + kính phân kì', 'Myopia + diverging lens'],
    hyperopia: ['Viễn thị, chưa đeo kính', 'Hyperopia, no glasses'], hyperopia_fix: ['Viễn thị + kính hội tụ', 'Hyperopia + converging lens'],
    long: ['Cầu mắt dài', 'Long eyeball'], short: ['Cầu mắt ngắn', 'Short eyeball'], worn: ['Cận thị, đeo đúng kính', 'Myopia, right glasses']
  };
  function eyeSvg(mode, ask) {
    mode = EYE_MODES[mode] ? mode : 'normal';
    var m = EYE_MODES[mode], fx = m.focusX, Y = 118, LX = 194, GX = 104, RAY = '#ca8a04', half = m.half || 74, cx = FRONT + half, back = m.half ? FRONT + 2 * half : RETINA_X, s = '';
    var ax = +(cx + half * 0.54).toFixed(1), tip = +(cx + half * 0.93).toFixed(1), bx = +(cx + half * 1.1543).toFixed(1);   /* retina: one cubic along the back of the eyeball */
    s += '<path d="M' + (back - 2) + ',106 L' + Math.min(394, back + 50) + ',112 V130 L' + (back - 2) + ',134 Z" fill="#fde68a" stroke="#ca8a04" stroke-width="2.5"/>' +
      (m.half ? '<ellipse class="eyeball" cx="' + cx + '" cy="118" rx="' + half + '" ry="74" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' : '<circle class="eyeball" cx="250" cy="118" r="74" fill="#fff" stroke="' + INK + '" stroke-width="3"/>') +
      '<path d="M182,88 Q160,118 182,148" fill="#e0f2fe" stroke="' + SENS + '" stroke-width="3"/>' +
      '<path class="retina" d="M' + ax + ',55.7 C' + bx + ',84.8 ' + bx + ',151.2 ' + ax + ',180.3" fill="none" stroke="' + STIM + '" stroke-width="6" stroke-linecap="round"/>' +
      '<ellipse cx="194" cy="118" rx="10" ry="30" fill="' + LENS + '" stroke="' + SENS + '" stroke-width="2.5"/>';
    if (m.lens === 'concave') s += '<path class="glasses-lens" data-lens="concave" d="M92,70 Q106,118 92,166 H116 Q102,118 116,70 Z" fill="#e0f2fe" stroke="' + BRAIN + '" stroke-width="2.5"/>';
    if (m.lens === 'convex') s += '<path class="glasses-lens" data-lens="convex" d="M104,70 Q84,118 104,166 Q124,118 104,70 Z" fill="#e0f2fe" stroke="' + BRAIN + '" stroke-width="2.5"/>';
    [-1, 1].forEach(function (side) {
      var yLens = Y + side * 24, yFar = Y + side * (m.lens === 'concave' || m.lens === 'hidden' ? 18 : m.lens === 'convex' ? 32 : 24);
      var d = 'M14,' + yFar + ' L' + (m.lens === 'none' ? '' : GX + ',' + yFar + ' L') + LX + ',' + yLens;
      function yAt(x) { return +(yLens + (Y - yLens) * (x - LX) / (fx - LX)).toFixed(1); }
      if (ask) s += path(d, RAY, 3.5, 'class="ray-in"');
      else if (fx > back) s += path(d + ' L' + back + ',' + yAt(back), RAY, 3.5, 'class="ray"') + path('M' + back + ',' + yAt(back) + ' L' + fx + ',' + Y, RAY, 3, 'class="ray-beyond" stroke-dasharray="5 6"');
      else s += path(d + ' L' + fx + ',' + Y + (fx < back ? ' L' + back + ',' + yAt(back) : ''), RAY, 3.5, 'class="ray"');
    });
    /* the worn glasses only as a closed frame: their shape is for later */
    if (m.lens === 'hidden') s += '<rect class="frame" x="88" y="72" width="32" height="92" rx="12" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>';
    if (ask) s += T((back + 204) / 2, 131, '?', null, 40, STIM);
    else s += '<circle class="focus-dot" data-x="' + fx + '" cx="' + fx + '" cy="118" r="7" fill="' + STIM + '" stroke="#fff" stroke-width="1.5"/>';
    s += '<line x1="' + (m.half ? Math.max(322, Math.min(352, tip)) : 330) + '" y1="62" x2="' + tip + '" y2="86" stroke="' + STIM + '" stroke-width="2"/>';
    return s + T(78, 26, 'Ánh sáng', 'Light', 23, '#a16207') + T(388, 26, 'Màng lưới', 'Retina', 23, STIM, 'end') + T(200, 220, EYE_TITLES[mode][0], EYE_TITLES[mode][1], 23, INK);
  }

  /* Ear cross-section (400 x 256). lit: outer | drum | bones | cochlea | nerve | brain, or nothing; ask: question marks on the three inner parts */
  function earSvg(lit, ask) {
    var nerve = 'M256,112 C290,112 300,96 330,96', bones = 'M157,104 L172,90 L184,104 L200,106', s = '';
    var pinna = 'M60,56 C22,40 8,110 34,150 C44,168 62,158 60,134 L66,122 H150 V92 H66 Z', brain = 'M330,70 C348,52 384,60 386,86 C392,108 372,128 350,122 C332,124 322,92 330,70 Z';
    var glow = { outer: path(pinna, GLOW, 16, 'class="glow" data-lit="outer"'), drum: '<ellipse class="glow" data-lit="drum" cx="153" cy="107" rx="13" ry="30" fill="' + GLOW + '"/>', bones: path(bones, GLOW, 20, 'class="glow" data-lit="bones"'),
      cochlea: '<circle class="glow" data-lit="cochlea" cx="228" cy="108" r="38" fill="' + GLOW + '"/>', nerve: path(nerve, GLOW, 20, 'class="glow" data-lit="nerve"'), brain: path(brain, GLOW, 16, 'class="glow" data-lit="brain"') };
    s += '<path d="' + pinna + '" fill="' + SKIN + '" stroke="' + SKIN_EDGE + '" stroke-width="3" stroke-linejoin="round"/>';
    if (lit === 'outer') s = glow.outer + s; else if (lit) s += glow[lit];
    s += path('M84,99 Q92,107 84,115 M98,99 Q106,107 98,115 M112,99 Q120,107 112,115', EAR, 2.5, 'class="sound"') +
      '<ellipse cx="153" cy="107" rx="5" ry="22" fill="#fdba74" stroke="#c2410c" stroke-width="2.5"/>' + path(bones, '#78716c', 7) + dot(228, 108, 28, '#ccfbf1', '#0d9488', 3) + path('M212,110 a16,16 0 1,1 30,5 a11,11 0 1,1 -20,-4 a5,5 0 1,1 8,2', '#0f766e', 3.5) +
      path(nerve, '#eab308', 7) + '<path d="' + brain + '" fill="' + BRAIN_SOFT + '" stroke="' + BRAIN + '" stroke-width="3"/>' + path('M344,78 Q356,70 366,82 M344,98 Q358,90 372,102', BRAIN, 2);
    if (ask) s += T(153, 70, '?', '?', 30, '#c2410c') + T(228, 66, '?', '?', 30, '#0f766e') + T(358, 44, '?', '?', 30, BRAIN);
    s += '<line x1="228" y1="138" x2="238" y2="190" stroke="#0f766e" stroke-width="2"/>';
    return s + T(150, 166, 'Màng nhĩ', 'Eardrum', 23, '#c2410c') + T(244, 212, 'Ốc tai', 'Cochlea', 23, '#0f766e') + T(350, 166, 'Não', 'Brain', 23, BRAIN) + T(66, 212, 'Vành tai', 'Pinna', 23, '#a16207');
  }

  /* ---------- small everyday scenes, 150 x 130, top left corner at 0,0 ---------- */
  var SCENES = {
    rice: function () { return shape('M28,66 H122 L114,112 Q112,118 104,118 H46 Q38,118 36,112 Z', '#94a3b8', INK, 3) + path('M22,66 H128', INK, 6) + path('M52,54 Q42,42 54,32 Q64,22 52,10 M78,54 Q68,42 80,32 Q90,22 78,10 M104,54 Q94,42 106,32 Q116,22 104,10', '#78716c', 5); },
    pencil: function () { return shape('M18,44 L104,34 L118,118 L30,126 Z', '#fff', GREY, 2.5) + path('M36,62 L88,56 M38,80 L70,76', SENS, 3) + path('M80,78 L130,26', '#f59e0b', 12) + shape('M75,72 L70,90 L87,81 Z', SKIN, WOOD, 2) + path('M70,90 L73,85', INK, 4); },
    tooth: function () { return shape('M40,36 C52,20 64,32 76,32 C88,32 100,20 112,36 C122,58 108,74 106,92 C104,116 94,120 90,100 C86,84 66,84 62,100 C58,120 48,116 46,92 C44,74 30,58 40,36 Z', '#fff', MUTED, 3) + path('M122,24 L144,8 M128,40 L150,34', STIM, 4); },
    sum: function () { return '<rect x="8" y="24" width="138" height="88" rx="8" fill="#166534" stroke="' + WOOD + '" stroke-width="6"/>' + T(77, 78, '7 × 8', null, 34, '#fff'); },
    kick: function () { return path('M36,14 L70,58 L112,84', '#334155', 20) + path('M112,84 L134,72', '#dc2626', 16) + shape('M112,46 L98,16 L112,24 L122,10 L130,26 L144,20 L126,48 Z', '#fde68a', WOOD, 2.5) + dot(120, 50, 8, '#94a3b8', INK, 2); },
    ice: function () { return shape('M52,16 H98 Q108,16 108,28 V84 H42 V28 Q42,16 52,16 Z', '#f9a8d4', '#9d174d', 3) + '<rect x="67" y="84" width="16" height="38" rx="6" fill="#fde68a" stroke="' + WOOD + '" stroke-width="2.5"/>' + shape('M86,14 Q90,26 98,24 Q98,36 110,36 V12 Z', '#f8fafc', '#9d174d', 2); },
    brick: function () { return shape('M24,18 H58 V52 C78,58 112,62 118,76 V84 H24 Z', SKIN, SKIN_EDGE, 3) + '<rect x="50" y="98" width="52" height="24" rx="3" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/><rect x="57" y="90" width="12" height="8" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/><rect x="82" y="90" width="12" height="8" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/>'; },
    caro: function () { return path('M46,16 V118 M92,16 V118 M12,50 H126 M12,86 H126', MUTED, 4) + path('M18,24 L36,42 M36,24 L18,42 M58,58 L80,78 M80,58 L58,78', STIM, 5) + dot(110, 32, 10, 'none', SENS, 5) + dot(28, 104, 10, 'none', SENS, 5); },
    drop: function () { return shape('M14,84 Q70,34 128,84 Q70,126 14,84 Z', '#fff', INK, 3) + dot(70, 82, 20, '#92400e', INK, 2) + dot(70, 82, 9, INK) + shape('M112,14 C118,28 126,34 122,44 C118,54 104,52 102,42 C100,34 108,28 112,14 Z', LENS, SENS, 2.5); },
    knee: function () { return path('M14,40 L84,40 L90,112', '#334155', 24) + path('M90,112 L112,116', SKIN_EDGE, 14) + path('M108,62 L146,40', WOOD, 6) + shape('M98,50 L114,50 L116,76 L100,76 Z', '#ea580c', '#7c2d12', 2.5); },
    cloud: function () { return shape('M34,66 C10,66 12,36 36,38 C40,12 80,10 88,32 C116,24 130,64 104,66 Z', '#64748b', INK, 3) + shape('M70,112 C50,112 52,88 72,90 C76,70 108,70 114,86 C136,82 144,112 124,112 Z', '#94a3b8', INK, 3); },
    sneeze: function () { return shape('M54,12 C52,40 22,62 28,80 C34,94 58,88 66,92 L90,88 L88,12 Z', SKIN, SKIN_EDGE, 3) + path('M40,82 Q46,74 54,80', WOOD, 3) + dot(16, 100, 4, INK) + dot(30, 112, 4, INK) + dot(46, 104, 4, INK) + dot(10, 120, 4, INK) + dot(56, 120, 4, INK); }
  };

  /* game 1 (400 x 296): scene, then one road: sense organ, nerve in, centre, nerve out, muscle. Names appear only for the part that was asked. */
  function roadSvg(scene, lit) {
    var Y = 184, s = '<g transform="translate(124 4)">' + SCENES[scene]() + '</g>', on = function (k) { return lit === k; };
    function wire(k, x1, x2, color) { return (on(k) ? path('M' + x1 + ',' + Y + ' H' + x2, GLOW, 20, 'class="glow" data-lit="' + k + '"') : '') + arrow(x1, Y, x2, Y, on(k) ? color : GREY, on(k) ? 7 : 4); }
    s += (on('receptor') ? '<circle class="glow" data-lit="receptor" cx="42" cy="' + Y + '" r="32" fill="' + GLOW + '"/>' : '') + dot(42, Y, 22, on('receptor') ? '#fdba74' : '#e2e8f0', on('receptor') ? '#c2410c' : GREY, 3) + path('M34,' + (Y + 8) + ' V' + (Y - 6) + ' M42,' + (Y + 8) + ' V' + (Y - 10) + ' M50,' + (Y + 8) + ' V' + (Y - 6), INK, 3);
    s += wire('sensory', 74, 150, SENS) + wire('motor', 250, 322, MOT);
    s += (on('centre') ? '<ellipse class="glow" data-lit="centre" cx="200" cy="' + Y + '" rx="46" ry="38" fill="' + GLOW + '"/>' : '') + '<ellipse cx="200" cy="' + Y + '" rx="34" ry="27" fill="' + (on('centre') ? '#c4b5fd' : '#e2e8f0') + '" stroke="' + (on('centre') ? BRAIN : GREY) + '" stroke-width="3"/>';
    s += (on('muscle') ? '<ellipse class="glow" data-lit="muscle" cx="360" cy="' + Y + '" rx="38" ry="28" fill="' + GLOW + '"/>' : '') + '<ellipse cx="360" cy="' + Y + '" rx="28" ry="15" fill="' + (on('muscle') ? '#fca5a5' : '#e2e8f0') + '" stroke="' + (on('muscle') ? '#b91c1c' : GREY) + '" stroke-width="3"/>';
    return s + (lit ? T(200, 252, ROAD[lit].vi, ROAD[lit].en, 23, INK) : T(200, 256, '?', null, 34, BRAIN));
  }

  /* game 2 (400 x 288): scene on the left, brain and spinal cord on the right */
  var ORDER_LINE = { cord: q('Tuỷ sống ra lệnh ngay', 'The cord orders at once'), brain: q('Não nghĩ rồi ra lệnh', 'The brain thinks, then orders'), low: q('Phần dưới não lo ngay', 'The lower brain acts at once') };
  function orderSvg(scene, lit) {
    var CX = 256, s = '<g transform="translate(10 28)">' + SCENES[scene]() + '</g>';
    if (lit === 'cord') s += path('M' + CX + ',104 V196', GLOW, 26, 'class="glow" data-lit="cord"');
    s += path('M' + CX + ',92 V200', lit === 'cord' ? BRAIN : '#c4b5fd', 11, 'class="cord-line"') + brainAt(CX, 56, 0.9, lit === 'brain');
    if (lit === 'low') s += '<circle class="glow" data-lit="low" cx="' + CX + '" cy="92" r="17" fill="' + GLOW + '"/>' + path('M' + CX + ',84 V102', BRAIN, 12);
    if (lit) {
      var y = lit === 'cord' ? 146 : lit === 'low' ? 92 : 56;
      s += arrow(168, y - 8, lit === 'brain' ? 206 : 234, y - 8, SENS, 4) + arrow(lit === 'brain' ? 206 : 234, y + 10, 168, y + 10, MOT, 4);
    }
    return s + T(346, 58, 'Não', 'Brain', 23, BRAIN) + T(330, 152, 'Tuỷ sống', 'Spinal cord', 23, BRAIN) + (lit ? T(200, 244, ORDER_LINE[lit].vi, ORDER_LINE[lit].en, 23, INK) : T(200, 250, '?', null, 34, BRAIN));
  }

  /* ---------- game 1: which part of the path does this job? ---------- */
  var ROAD = { receptor: q('Cơ quan thụ cảm', 'Receptors'), sensory: q('Dây thần kinh cảm giác', 'Sensory nerve'), centre: q('Bộ phận trung ương', 'Central part'), motor: q('Dây thần kinh vận động', 'Motor nerve'), muscle: q('Cơ', 'Muscles') };
  var JOBS = [
    { id: 'rice', name: q('Cơm khét', 'Burnt rice'), order: ['sensory', 'centre', 'receptor'], result: 'receptor',
      say: q('Nồi cơm bị khét. Mùi bay tới chỗ con ngồi học. Phần nào bắt được mùi trước tiên?', 'The rice is burning. The smell drifts to your desk. Which part catches the smell first?'),
      why: q('Trong mũi có tế bào thụ cảm. Chúng gặp mùi rồi tạo ra xung thần kinh.', 'There are receptor cells inside the nose. They meet the smell and set off nerve impulses.') },
    { id: 'pencil', name: q('Viết bài', 'Writing'), order: ['motor', 'sensory', 'muscle'], result: 'motor',
      say: q('Con đang chép bài. Lệnh “viết tiếp” ra tới bàn tay bằng đường nào?', 'You are copying notes. Which road brings the order “keep writing” out to your hand?'),
      why: q('Lệnh đi ra cơ thì theo dây vận động.', 'Orders going out to muscles use a motor nerve.') },
    { id: 'tooth', name: q('Thuốc tê', 'Numbing'), order: ['sensory', 'motor', 'muscle'], result: 'sensory',
      say: q('Nha sĩ gây tê rồi mới nhổ răng. Con không thấy đau. Thuốc đã chặn tin “đau” ở đâu?', 'The dentist numbs your gum, then pulls a tooth. You feel no pain. Where was the message “pain” blocked?'),
      why: q('Răng vẫn bị nhổ, nhưng dây cảm giác không gửi được tin đau về não.', 'The tooth is still pulled, but the sensory nerve cannot send the pain message to the brain.') },
    { id: 'sum', name: q('Tính nhẩm', 'Mental maths'), order: ['receptor', 'centre', 'motor'], result: 'centre',
      say: q('Con nhìn lên bảng và nhẩm phép nhân. Phần nào tìm ra kết quả?', 'You look at the board and work out the product in your head. Which part finds the answer?'),
      why: q('Mắt chỉ gửi tin về. Hiểu phép tính và nhẩm ra số là việc của não.', 'Your eyes only send the message. Understanding the sum and finding the number is the brain’s job.') },
    { id: 'kick', name: q('Tâng cầu', 'Shuttlecock'), order: ['motor', 'muscle', 'receptor'], result: 'muscle',
      say: q('Con tâng cầu. Lệnh đã tới chân rồi. Phần nào kéo cẳng chân hất lên?', 'You are kicking a shuttlecock. The order has reached your leg. Which part pulls the leg up?'),
      why: q('Dây thần kinh chỉ chở lệnh. Cơ co lại mới kéo được chân.', 'Nerves only carry the order. Muscles pull the leg by contracting.') },
    { id: 'ice', name: q('Cắn que kem', 'Ice lolly'), order: ['motor', 'centre', 'sensory'], result: 'sensory',
      say: q('Con cắn một miếng kem. Tin “lạnh quá” chạy về não bằng đường nào?', 'You bite an ice lolly. Which road carries the message “so cold” to the brain?'),
      why: q('Tin từ giác quan đi về thì theo dây cảm giác.', 'Messages coming in from the senses use a sensory nerve.') }
  ];

  /* ---------- game 2: who gives the order? ---------- */
  var BOSS = { cord: q('Tuỷ sống, làm ngay', 'Spinal cord, at once'), brain: q('Não, con có nghĩ', 'Brain, you think'), low: q('Não, chưa kịp nghĩ', 'Brain, no time to think') };
  var MOVES = [
    { id: 'brick', name: q('Giẫm đồ chơi', 'Toy brick'), order: ['cord', 'brain', 'low'], result: 'cord',
      say: q('Con đi chân trần, giẫm trúng miếng xếp hình nhọn. Chân co lên liền. Ai ra lệnh?', 'You walk barefoot onto a sharp toy brick. Your foot jerks up at once. Who gives the order?'),
      why: q('Tin chỉ chạy tới tuỷ sống là có lệnh co chân. Đường ngắn nên rất nhanh.', 'The message only has to reach the spinal cord to get the order. The short road makes it fast.') },
    { id: 'caro', name: q('Cờ ca-rô', 'Noughts and crosses'), order: ['cord', 'low', 'brain'], result: 'brain',
      say: q('Con đánh cờ ca-rô, chọn một ô để chặn bạn rồi đặt bút. Ai ra lệnh cho tay?', 'You play noughts and crosses, choose a square to block your friend, then draw. Who orders your hand?'),
      why: q('Phải nhìn, nhớ và cân nhắc. Những việc ấy chỉ não làm được.', 'You have to look, remember and weigh things up. Only the brain can do that.') },
    { id: 'drop', name: q('Nước bắn', 'A splash'), order: ['brain', 'cord', 'low'], result: 'low',
      say: q('Con rửa rau. Một giọt nước bắn vào mắt, mi mắt sập xuống liền. Ai ra lệnh?', 'You are washing vegetables. A drop hits your eye and the eyelid snaps shut. Who gives the order?'),
      why: q('Phản xạ của mắt đi qua phần dưới của não, không xuống tuỷ sống. Con chớp xong mới biết.', 'This eye reflex runs through the lower brain, not down the spinal cord. You blink before you know it.') },
    { id: 'knee', name: q('Gõ gối', 'Knee tap'), order: ['brain', 'cord', 'low'], result: 'cord',
      say: q('Bác sĩ gõ búa cao su ngay dưới đầu gối. Cẳng chân tự đá nhẹ lên. Ai ra lệnh?', 'A doctor taps just below your knee with a rubber hammer. Your lower leg gives a small kick. Who gives the order?'),
      why: q('Cơ đùi bị kéo căng, báo về tuỷ sống. Tuỷ sống bảo cơ co lại, không hỏi não.', 'The thigh muscle is stretched and reports to the spinal cord. The cord tells it to contract without asking the brain.') },
    { id: 'cloud', name: q('Mây đen', 'Dark clouds'), order: ['low', 'brain', 'cord'], result: 'brain',
      say: q('Sắp đi học thì trời kéo mây đen. Con quay vào lấy áo mưa. Ai ra lệnh?', 'You are leaving for school when dark clouds gather. You go back for your raincoat. Who gives the order?'),
      why: q('Con phải đoán trời sắp mưa rồi mới quyết định. Đó là việc của não.', 'You have to guess that rain is coming and then decide. That is the brain’s work.') },
    { id: 'sneeze', name: q('Hạt tiêu', 'Pepper'), order: ['low', 'cord', 'brain'], result: 'low',
      say: q('Bụi hạt tiêu bay vào mũi. Con hắt hơi, muốn nhịn cũng khó. Ai ra lệnh?', 'Pepper dust gets up your nose. You sneeze, and it is hard to hold back. Who gives the order?'),
      why: q('Hắt hơi là phản xạ do phần dưới của não lo. Con không cần nghĩ.', 'Sneezing is a reflex run by the lower brain. You do not have to think.') }
  ];

  /* ---------- game 3: where does the light meet? ---------- */
  var PLACE = { front: q('Trước màng lưới', 'In front of the retina'), on: q('Đúng màng lưới', 'On the retina'), behind: q('Sau màng lưới', 'Behind the retina') };
  var LIGHT = [
    { id: 'tree', name: q('Nhìn rõ', 'Sharp view'), mode: 'normal', order: ['front', 'on', 'behind'], result: 'on',
      say: q('Mắt con bình thường. Con nhìn ngọn cây ở xa, thấy rõ từng cành. Ánh sáng gom lại ở đâu?', 'Your eyes are normal. You look at a far treetop and see every branch. Where does the light meet?'),
      why: q('Gom đúng chỗ thì ảnh nét.', 'When it meets in the right place, the image is sharp.') },
    { id: 'long', name: q('Mắt dài', 'Long eye'), mode: 'long', order: ['front', 'behind', 'on'], result: 'front',
      say: q('Cầu mắt của anh Phúc dài hơn bình thường, nên màng lưới lùi ra xa. Ánh sáng vẫn gom ở chỗ cũ. So với màng lưới, chỗ ấy ở đâu?', 'Phuc’s eyeball is longer than normal, so the retina sits farther back. Light still meets at the old spot. Where is that spot compared with the retina?'),
      why: q('Màng lưới lùi ra nên chỗ gom thành ra ở phía trước. Người cận thị thường có cầu mắt dài.', 'The retina moved back, so the meeting point is now in front of it. Short-sighted people often have long eyeballs.') },
    { id: 'short', name: q('Mắt ngắn', 'Short eye'), mode: 'short', order: ['behind', 'on', 'front'], result: 'behind',
      say: q('Cầu mắt của bé Na ngắn hơn bình thường, nên màng lưới nằm gần hơn. Mắt đang thả lỏng, ánh sáng vẫn hướng tới chỗ cũ. Chỗ ấy ở đâu?', 'Little Na’s eyeball is shorter than normal, so the retina sits closer. The eye is relaxed and light still heads for the old spot. Where is that spot?'),
      why: q('Ánh sáng gặp màng lưới trước khi kịp gom lại. Người viễn thị thường có cầu mắt ngắn.', 'Light reaches the retina before it can meet. Long-sighted people often have short eyeballs.') },
    { id: 'worn', name: q('Đeo đúng kính', 'Right glasses'), mode: 'worn', order: ['behind', 'front', 'on'], result: 'on',
      say: q('Hà bị cận. Đeo kính của mình vào, Hà đọc rõ chữ trên bảng. Lúc này ánh sáng gom ở đâu?', 'Ha is short-sighted. With her own glasses on, she reads the board clearly. Where does the light meet now?'),
      why: q('Thấy rõ nghĩa là ánh sáng đã gom đúng chỗ. Kính làm việc ấy, còn mắt thì vẫn vậy.', 'Seeing clearly means the light meets in the right place. The glasses do that; the eye itself has not changed.') },
    { id: 'sign', name: q('Biển báo mờ', 'Blurry sign'), mode: 'myopia', order: ['on', 'behind', 'front'], result: 'front',
      say: q('Chú Ba bị cận mà quên kính. Biển báo ở xa nhoè hết, tờ giấy sát mặt thì rõ. Ánh sáng từ biển báo gom ở đâu?', 'Uncle Ba is short-sighted and forgot his glasses. A far sign is all blurry, a paper close up is clear. Where does light from the sign meet?'),
      why: q('Mắt cận gom ánh sáng quá sớm. Tới màng lưới thì chùm sáng đã loe ra, ảnh bị nhoè.', 'A short-sighted eye brings light together too early. By the time it reaches the retina it has spread again, so the image blurs.') },
    { id: 'page', name: q('Trang sách mờ', 'Blurry page'), mode: 'hyperopia', order: ['front', 'behind', 'on'], result: 'behind',
      say: q('Cô Tư bị viễn thị, đọc sách gần khó hơn nhìn xa. Lúc mắt thả lỏng và chưa đeo kính, ánh sáng hướng tới đâu?', 'Aunt Tu is long-sighted; a book up close is harder than a far view. With relaxed eyes and no glasses, where does light head for?'),
      why: q('Mắt viễn gom ánh sáng chưa đủ sớm. Ánh sáng gặp màng lưới khi chưa kịp gom lại.', 'A long-sighted eye does not bring light together soon enough. Light hits the retina before it meets.') }
  ];

  /* ---------- game 4: which part of the ear path? ---------- */
  var PART = { outer: q('Vành tai và ống tai', 'Pinna and canal'), drum: q('Màng nhĩ', 'Eardrum'), bones: q('Ba xương tai', 'Three ear bones'), cochlea: q('Ốc tai', 'Cochlea'), nerve: q('Dây thính giác', 'Auditory nerve'), brain: q('Não', 'Brain') };
  var SOUND = [
    { id: 'cup', name: q('Khum tay', 'Cupped hand'), order: ['bones', 'outer', 'cochlea'], result: 'outer',
      say: q('Bạn gọi từ cuối sân. Con khum bàn tay sau tai thì nghe rõ hơn. Bàn tay đang làm giúp việc của phần nào?', 'A friend calls from the far end of the yard. You cup a hand behind your ear and hear better. Whose job is your hand helping with?'),
      why: q('Bàn tay thành cái phễu to, hứng thêm sóng âm vào ống tai.', 'Your hand becomes a bigger funnel and gathers more sound into the ear canal.') },
    { id: 'voice', name: q('Giọng bà', 'Grandma’s voice'), order: ['cochlea', 'brain', 'drum'], result: 'brain',
      say: q('Chuông điện thoại reo. Con nghe “A lô” là nhận ra bà. Phần nào nhận ra giọng bà?', 'The phone rings. You hear “Hello” and know it is Grandma. Which part recognises her voice?'),
      why: q('Tai chỉ gửi xung về. So với giọng đã nhớ rồi nhận ra bà là việc của não.', 'The ear only sends impulses. Matching them with a voice you remember is the brain’s job.') },
    { id: 'drum', name: q('Mặt trống', 'Drum skin'), order: ['drum', 'cochlea', 'nerve'], result: 'drum',
      say: q('Có một lớp màng mỏng, căng. Sóng âm đập vào là nó rung lên như mặt trống. Đó là phần nào?', 'There is a thin, tight skin. When sound hits it, it shakes like a drum. Which part is it?'),
      why: q('Nó nằm cuối ống tai và rung theo sóng âm.', 'It sits at the end of the ear canal and vibrates with the sound.') },
    { id: 'wire', name: q('Chở xung', 'Carrying impulses'), order: ['nerve', 'bones', 'outer'], result: 'nerve',
      say: q('Âm thanh đã thành xung thần kinh. Phần nào chở xung về não?', 'The sound has become nerve impulses. Which part carries them to the brain?'),
      why: q('Xung thần kinh chạy theo dây thần kinh, không chạy theo xương.', 'Nerve impulses travel along nerves, not along bones.') },
    { id: 'turn', name: q('Đổi tín hiệu', 'Changing signals'), order: ['bones', 'drum', 'cochlea'], result: 'cochlea',
      say: q('Não không hiểu được rung động. Phải có một phần đổi rung động thành xung thần kinh. Đó là phần nào?', 'The brain cannot use vibrations. Some part has to turn them into nerve impulses. Which one?'),
      why: q('Trong ống cuộn ấy có tế bào thụ cảm. Rung động làm chúng phát xung.', 'Inside that coiled tube are receptor cells. Vibrations make them fire impulses.') },
    { id: 'chain', name: q('Chuyền tay', 'Passing it on'), order: ['nerve', 'outer', 'bones'], result: 'bones',
      say: q('Màng nhĩ rung. Phần nào nối liền nó và chuyền rung động vào tai trong?', 'The eardrum is shaking. Which part is joined to it and passes the shaking into the inner ear?'),
      why: q('Ba xương nhỏ nối nhau như dây chuyền. Chúng còn làm rung động mạnh lên.', 'Three tiny bones linked in a chain. They also make the vibrations stronger.') }
  ];

  var GAMES = {
    road: { task: 'predict', need: 4, list: JOBS, labels: ROAD, height: 296, tab: q('1. Phần nào lo?', '1. Which part?'), pickCase: q('Chọn chuyện', 'Pick a story'),
      draw: function (c, open) { return roadSvg(c.id, open ? c.result : null); },
      alt: q('Một cảnh đời thường, bên dưới là đường tín hiệu năm chặng chưa ghi tên; đoán xong mới sáng một chặng', 'An everyday scene above an unnamed signal road of five parts; one lights up only after the guess') },
    order: { task: 'signal', need: 4, list: MOVES, labels: BOSS, height: 288, tab: q('2. Ai ra lệnh?', '2. Who gives orders?'), pickCase: q('Chọn chuyện', 'Pick a story'),
      draw: function (c, open) { return orderSvg(c.id, open ? c.result : null); },
      alt: q('Một cảnh đời thường bên cạnh não và tuỷ sống; đoán xong mới biết nơi ra lệnh', 'An everyday scene beside the brain and spinal cord; the one in charge shows only after the guess') },
    eye: { task: 'eye', need: 4, list: LIGHT, labels: PLACE, height: 256, tab: q('3. Ánh sáng ở mắt', '3. Light in the eye'), pickCase: q('Chọn con mắt', 'Pick an eye'),
      draw: function (c, open) { return eyeSvg(c.mode, !open); },
      alt: q('Mặt cắt cầu mắt, tia sáng mới tới thể thuỷ tinh; đoán xong mới thấy điểm gom', 'A cut-open eye with rays reaching the lens; the meeting point shows only after the guess') },
    ear: { task: 'ear', need: 4, list: SOUND, labels: PART, height: 256, tab: q('4. Âm thanh ở tai', '4. Sound in the ear'), pickCase: q('Chọn câu', 'Pick a question'),
      draw: function (c, open) { return earSvg(open ? c.result : null); },
      alt: q('Mặt cắt tai có ghi tên vành tai, màng nhĩ, ốc tai và não; đoán xong mới sáng một phần', 'A cut-open ear with the pinna, eardrum, cochlea and brain named; one part lights up only after the guess') }
  };

  var model = {
    GAMES: GAMES, EYE_MODES: EYE_MODES,
    colors: { ink: INK, muted: MUTED, brain: BRAIN, brainSoft: BRAIN_SOFT, sens: SENS, mot: MOT, effect: EFFECT, effectSoft: EFFECT_SOFT, stim: STIM, ear: EAR, lens: LENS, skin: SKIN, skinEdge: SKIN_EDGE },
    signalOrder: function () { return ['receptor', 'sensory', 'cns', 'motor', 'effector']; },
    earOrder: function () { return ['outer', 'middle', 'inner', 'brain']; },
    eyeState: function (mode) { return EYE_MODES[mode] || null; },
    draw: { signalSvg: signalSvg, eyeSvg: eyeSvg, earSvg: earSvg, roadSvg: roadSvg, orderSvg: orderSvg, brainAt: brainAt }
  };

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  function signalLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('b8-nerves-senses', '.ns8-lab .kl-svg{max-width:440px;display:block;margin:.6rem auto}.ns8-lab .wk-seg{flex-wrap:wrap}.ns8-lab .wk-seg button{min-height:46px;min-width:48px}.ns8-lab .wk-group{margin-top:.6rem}');
    var wrap = h('div.ns8-lab'), redraw = [], mode = 'road';
    host.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': label.vi + ' / ' + label.en }, btns.map(function (b) { return b.el; }))]);
    }

    wrap.appendChild(seg('view', q('Chọn phần', 'Choose a part'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      function now() { return g.list[st.at]; }
      function full(c) { var l = g.labels[c.result]; return q(l.vi + '. ' + c.why.vi, l.en + '. ' + c.why.en); }
      var pic = S.create(400, g.height, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', g.pickCase, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: q(c.name.vi + t, c.name.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), g.list[0].order.map(function (_, i) { return i; }), function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (b.count() >= g.need) ctx.done(g.task);
        }),
        msg]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(c.say)); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  model.marks = marks;
  signalLab.model = model;
  KL.registerWidget('b8-nerves-senses/signal-lab', signalLab);
})(typeof window !== 'undefined' ? window : globalThis);
