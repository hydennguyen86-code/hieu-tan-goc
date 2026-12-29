/* b8-skin-temperature widgets: "b8-skin-temperature/thermo-lab" (Science 8: skin and thermoregulation). Version 6: four games, guess first and
 * only then see the result (what the vessels do; is heat lost faster, slower or gained; which layer it is; good or bad for the skin).
 * Only the first guess of a case counts. Sources of the facts are listed at the top of lesson.js.
 * Not shown anywhere: why cheeks flush (p2), what makes extra heat (p3), a damp day (p7-humid), the thick heel (p4), washing and pimples (p5),
 * a fan in an empty room (a5-fan), blood in the dermis (c1).
 * Hair muscle: it runs from low on the hair root to the top of the dermis on the side the hair leans to, so pulling makes the hair stand up.
 * Pure model and drawing helpers are at KL.widgets['b8-skin-temperature/thermo-lab'].model; lesson.js reuses them.
 */
(function (root) {
  'use strict';
  var KL = root.KL, NEED = 4;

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

  var model = {
    LAYERS: LAYERS,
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
      s += ln('M204,' + ly.y + ' L229,' + ly.y, on ? '#0369a1' : MUTED, on ? 3 : 1.5);
      s += T(243, ly.y + 4, ly.name.vi, ly.name.en, 23, on ? '#0369a1' : INK, 'start');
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
    s += state === 'clean' ? T(200, 180, 'Da sạch: diệt nhiều hơn', 'Clean skin: more killed', 23, '#0f766e')
      : state === 'dirty' ? T(200, 180, 'Da chưa rửa: diệt ít hơn', 'Unwashed skin: fewer killed', 23, '#b91c1c')
        : T(200, 180, 'Vi khuẩn lúc bắt đầu', 'Bacteria at the start', 23, INK);
    return s + germ(48, 236, false) + T(68, 244, 'còn sống', 'alive', 23, '#14532d', 'start') + germ(230, 236, true) + T(250, 244, 'bị diệt', 'killed', 23, MUTED, 'start');
  }

  /* ---------- pictures of the games; `open` = after the guess ---------- */
  function q(v, e) { return { vi: v, en: e }; }
  function heat(x1, y1, x2, y2, color, w) { return '<g class="heat">' + arrow(x1, y1, x2, y2, color || HEAT, w || 5) + '</g>'; }
  function ask(x, y) { return T(x, y, '?', '?', 46, '#64748b'); }

  /* Vessel under the skin (400 x 300). how: 'wide' | 'narrow' | 'same' | null = before the guess (usual width, no arrows) */
  var FLOW = { wide: { w: 24, at: [80, 140, 200, 260, 320] }, same: { w: 13, at: [140, 260] }, narrow: { w: 5, at: [200] } };
  function flowSvg(how, tag) {
    var f = FLOW[how || 'same'], s = box(20, 116, 360, 22, EPI, EPI_EDGE) + box(20, 138, 360, 92, DERM, DERM_EDGE);
    s += ln('M62,216 L62,196 Q62,172 88,172 L312,172 Q338,172 338,196 L338,216', BLOOD, f.w, ' class="flow" data-state="' + (how || 'before') + '"');
    if (!how) return s + ask(200, 88) + T(200, 262, 'Mạch máu dưới da', 'Vessel under the skin', 23, INK);
    f.at.forEach(function (x) { s += heat(x, 110, x, 74, HEAT, 5); });
    return s + T(200, 28, 'nhiệt toả ra', 'heat going out', 23, HEAT) + T(200, 262, tag.vi, tag.en, 23, INK);
  }

  /* Heat game (400 x 292): a person, the thing next to them, arrows of heat. how: 'fast' | 'slow' | 'gain' | null */
  var THINGS = {
    wind: [78, 118, 158].map(function (y) { return ln('M222,' + y + ' Q246,' + (y - 16) + ' 270,' + y + ' Q294,' + (y + 16) + ' 318,' + y + ' Q342,' + (y - 16) + ' 366,' + y, '#64748b', 5); }).join(''),
    fire: '<path d="M300,70 C318,104 352,122 344,164 C338,196 262,196 256,164 C250,134 284,122 300,70 Z" fill="#fb923c" stroke="#c2410c" stroke-width="3"/><path d="M300,124 C312,142 322,152 318,168 C314,184 286,184 282,168 C280,152 292,144 300,124 Z" fill="#fde047"/>' + ln('M254,204 L346,190 M254,190 L346,204', '#78350f', 9),
    rain: '<path d="M252,92 Q234,90 236,72 Q240,56 260,60 Q272,34 302,46 Q330,38 336,62 Q360,64 356,82 Q352,94 336,92 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>' + ln('M262,110 L254,134 M296,110 L288,134 M330,110 L322,134 M278,146 L270,170 M312,146 L304,170', SWEAT_EDGE, 4),
    wall: '<rect x="236" y="44" width="136" height="166" fill="#fdba74" stroke="#9a3412" stroke-width="3"/>' + ln('M236,86 L372,86 M236,128 L372,128 M236,170 L372,170 M304,44 L304,86 M270,86 L270,128 M338,86 L338,128 M304,128 L304,170 M270,170 L270,210 M338,170 L338,210', '#9a3412', 2),
    bag: '', curl: ''
  };
  function heatSvg(id, how, tag) {
    var s = '', cloth = id === 'rain' ? '#7dd3fc' : '#86efac', face = '#fde8d0', edge = '#b98a5a';
    s += THINGS[id];
    if (id === 'curl') s += '<ellipse cx="150" cy="150" rx="58" ry="46" fill="' + cloth + '" stroke="#15803d" stroke-width="3"/><circle cx="112" cy="116" r="28" fill="' + face + '" stroke="' + edge + '" stroke-width="3"/>' + ln('M98,176 Q150,214 196,168', '#15803d', 3);
    else {
      s += '<rect x="104" y="106" width="64" height="104" rx="22" fill="' + cloth + '" stroke="' + (id === 'rain' ? SWEAT_EDGE : '#15803d') + '" stroke-width="3"/>';
      if (id === 'bag') s += '<rect x="90" y="96" width="92" height="118" rx="26" fill="#c7d2fe" stroke="#4338ca" stroke-width="3"/>' + ln('M92,132 L180,132 M92,164 L180,164 M136,98 L136,212', '#4338ca', 2);
      if (id === 'rain') s += drop(120, 140) + drop(150, 132) + drop(134, 168) + drop(152, 190) + drop(118, 194);
      s += '<circle cx="136" cy="76" r="30" fill="' + face + '" stroke="' + edge + '" stroke-width="3"/>';
    }
    [id === 'curl' ? [112, 116] : [136, 76]].forEach(function (p) { s += '<circle cx="' + (p[0] - 10) + '" cy="' + (p[1] - 4) + '" r="3.5" fill="' + INK + '"/><circle cx="' + (p[0] + 10) + '" cy="' + (p[1] - 4) + '" r="3.5" fill="' + INK + '"/>' + ln('M' + (p[0] - 8) + ',' + (p[1] + 11) + ' H' + (p[0] + 8), INK, 2.5); });
    if (!how) return s + ask(46, 164) + T(200, 246, 'Nhiệt đi đường nào?', 'Which way does heat go?', 23, INK);
    if (how === 'gain') [112, 146, 180].forEach(function (y) { s += heat(232, y, 178, y); });
    else (how === 'fast' ? [92, 122, 152, 182] : [152]).forEach(function (y) { s += heat(84, y, 28, y); });
    return s + T(200, 246, tag.vi, tag.en, 23, INK);
  }

  /* Skin as a wall against germs (400 x 270). how: 'do' | 'dont' | 'adult' | null */
  function germ(x, y) { return '<ellipse class="germ" cx="' + x + '" cy="' + y + '" rx="11" ry="6" fill="#22c55e" stroke="#14532d" stroke-width="2"/>'; }
  function wallSvg(how, tag) {
    var s = box(20, 118, 360, 82, DERM, DERM_EDGE), gap = how === 'dont' || how === 'adult';
    s += gap ? box(20, 94, 140, 24, EPI, EPI_EDGE) + box(240, 94, 140, 24, EPI, EPI_EDGE) : box(20, 94, 360, 24, EPI, EPI_EDGE);
    if (!how) return s + '<rect x="140" y="40" width="120" height="140" rx="16" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' + ask(200, 126) + T(200, 232, 'Da có còn kín không?', 'Is the skin still closed?', 23, INK);
    if (how === 'adult') s += '<ellipse cx="200" cy="140" rx="72" ry="20" fill="#f87171" stroke="#b91c1c" stroke-width="2"/>' + ln('M306,28 L306,68 M286,48 L326,48', '#b91c1c', 12);
    s += germ(60, 74) + germ(120, 56) + (gap ? germ(200, 92) + germ(176, 142) + germ(222, 146) : germ(200, 74) + germ(280, 56) + germ(340, 74));
    return s + T(200, 232, tag.vi, tag.en, 23, INK);
  }

  /* ---------------------------------- the four games ---------------------------------- */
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

  /* game 1: what the vessels under the skin do */
  var VEIN_L = { wide: q('Dãn rộng ra', 'They widen'), narrow: q('Co hẹp lại', 'They narrow'), same: q('Gần như không đổi', 'Hardly any change') };
  var VEIN = [
    { id: 'foot', name: q('Chậu nước ấm', 'A bowl of warm water'), result: 'wide', order: ['wide', 'same', 'narrow'],
      say: q('Tối mùa đông, Lan ngâm chân vào chậu nước ấm. Mạch máu dưới da bàn chân sẽ thế nào?', 'On a winter evening Lan soaks her feet in warm water. What do the vessels under the skin of her feet do?'),
      why: q('Da chân ấm lên thì mạch máu ở đó dãn ra, máu chảy qua nhiều hơn.', 'When the skin of the feet warms up, its vessels widen and more blood flows through.') },
    { id: 'ice', name: q('Nắm đá viên', 'A handful of ice'), result: 'narrow', order: ['wide', 'narrow', 'same'],
      say: q('An bốc một nắm đá viên cho vào cốc. Mạch máu dưới da lòng bàn tay sẽ thế nào?', 'An picks up a handful of ice cubes for a glass. What do the vessels under the skin of the palm do?'),
      why: q('Da lạnh đi thì mạch máu ở đó co lại. Ít máu ấm đi qua nên cơ thể mất ít nhiệt hơn.', 'When skin gets cold, its vessels narrow. Less warm blood passes, so the body loses less heat.') },
    { id: 'read', name: q('Đọc truyện', 'Reading a story'), result: 'same', order: ['wide', 'same', 'narrow'],
      say: q('Hà ngồi đọc truyện trong phòng, thấy không nóng cũng không lạnh. Mạch máu dưới da thế nào?', 'Ha sits reading in a room that feels neither hot nor cold. What do the vessels under her skin do?'),
      why: q('Cơ thể chẳng cần toả thêm hay giữ thêm nhiệt, nên mạch máu không phải đổi nhiều.', 'The body need not lose more heat or save more, so the vessels have little to change.') },
    { id: 'stove', name: q('Đứng bếp trưa hè', 'Cooking at noon'), result: 'wide', order: ['same', 'narrow', 'wide'],
      say: q('Trưa hè, bố đứng nấu ăn cạnh bếp đang đỏ lửa. Mạch máu dưới da của bố thế nào?', 'On a summer noon Dad cooks beside a hot stove. What do the vessels under his skin do?'),
      why: q('Cơ thể đang nóng lên. Mạch dãn cho nhiều máu ấm đi qua da, nhiệt dễ toả ra ngoài hơn.', 'The body is heating up. Wider vessels let more warm blood pass through the skin, so heat gets out more easily.') },
    { id: 'nose', name: q('Đợi xe buýt', 'Waiting for the bus'), result: 'narrow', order: ['same', 'wide', 'narrow'],
      say: q('Sáng rét đậm, Nam đứng đợi xe buýt, mặt để hở. Mạch máu dưới da chóp mũi thế nào?', 'On a very cold morning Nam waits for the bus with his face uncovered. What do the vessels in the tip of his nose do?'),
      why: q('Mạch ở chóp mũi và đầu ngón co lại nhiều để bớt mất nhiệt. Vì vậy mấy chỗ ấy lạnh trước.', 'Vessels in the nose tip and fingertips narrow a lot to lose less heat. That is why those places get cold first.') },
    { id: 'quilt', name: q('Chăn dày đêm hè', 'A quilt in summer'), result: 'wide', order: ['wide', 'narrow', 'same'],
      say: q('Đêm hè, Tí ngủ quên trong chiếc chăn bông dày, người nóng dần. Mạch máu dưới da thế nào?', 'On a summer night Ti falls asleep under a thick quilt and slowly gets hot. What do the vessels under the skin do?'),
      why: q('Nhiệt bị giữ lại trong chăn nên người nóng lên. Mạch dãn ra để toả bớt nhiệt.', 'The quilt holds heat in, so the body warms up. The vessels widen to let some of it out.') }
  ];

  /* game 2: which way heat goes, and how fast */
  var HEAT_L = { fast: q('Mất nhiệt nhanh hơn', 'Loses heat faster'), slow: q('Mất nhiệt chậm hơn', 'Loses heat more slowly'), gain: q('Nhận thêm nhiệt', 'Gains heat') };
  var HEATS = [
    { id: 'wind', name: q('Thả dốc', 'Rolling downhill'), result: 'fast', order: ['gain', 'slow', 'fast'],
      say: q('Chiều mát, Vy đạp xe thả dốc, gió tạt vào người. So với lúc đứng yên, cơ thể Vy thế nào?', 'On a cool afternoon Vy rolls downhill on a bike and the wind hits her. Compared with standing still, her body…'),
      why: q('Gió thổi bay lớp không khí ấm sát da, không khí mát tràn vào thay.', 'Wind blows away the warm air next to the skin and cooler air takes its place.') },
    { id: 'fire', name: q('Ngồi gần lửa trại', 'Beside a campfire'), result: 'gain', order: ['gain', 'fast', 'slow'],
      say: q('Khoa ngồi quay mặt về đống lửa trại. Phía da hướng về lửa thế nào?', 'Khoa sits facing a campfire. The skin on the side facing the fire…'),
      why: q('Lửa nóng hơn da rất nhiều nên nhiệt đi từ lửa sang da. Con ngồi lùi ra và phải có người lớn trông lửa.', 'Fire is far hotter than skin, so heat goes from the fire to the skin. Sit well back, with an adult watching the fire.') },
    { id: 'bag', name: q('Túi ngủ', 'A sleeping bag'), result: 'slow', order: ['slow', 'gain', 'fast'],
      say: q('Đêm lạnh, Mi chui vào túi ngủ bông. Túi không cắm điện, không có lò sưởi. Cơ thể Mi thế nào?', 'On a cold night Mi gets into a padded sleeping bag. It has no plug and no heater. Her body…'),
      why: q('Lớp bông giữ không khí đứng yên nên nhiệt khó đi qua. Hơi ấm trong túi là của chính Mi.', 'The padding holds still air, so heat passes slowly. The warmth in the bag is Mi’s own.') },
    { id: 'rain', name: q('Áo dính mưa', 'A rain-soaked shirt'), result: 'fast', order: ['gain', 'fast', 'slow'],
      say: q('Chiều có gió, Đức dính mưa, áo ướt sũng mà chưa thay. So với mặc áo khô, cơ thể Đức thế nào?', 'On a windy afternoon Duc is caught in the rain and keeps his soaked shirt on. Compared with a dry shirt, his body…'),
      why: q('Áo ướt để nhiệt đi qua dễ hơn áo khô, nước trong áo còn lấy nhiệt để bay hơi. Con nên thay áo khô sớm.', 'A wet shirt lets heat through more easily than a dry one, and its water takes heat to evaporate. Change into dry clothes soon.') },
    { id: 'curl', name: q('Nằm co tròn', 'Curled up'), result: 'slow', order: ['fast', 'slow', 'gain'],
      say: q('Phòng lạnh, em Bi nằm co tròn như con tôm. So với nằm duỗi thẳng tay chân, cơ thể em thế nào?', 'In a cold room little Bi lies curled up like a shrimp. Compared with lying stretched out, his body…'),
      why: q('Co người lại thì ít da chạm vào không khí lạnh hơn, nhiệt có ít chỗ để thoát.', 'Curled up, less skin touches the cold air, so heat has fewer places to escape.') },
    { id: 'wall', name: q('Bức tường phơi nắng', 'A sunny wall'), result: 'gain', order: ['fast', 'slow', 'gain'],
      say: q('Chiều hè, Sơn tựa lưng vào bức tường vừa phơi nắng cả ngày, sờ nóng rẫy. Lưng Sơn thế nào?', 'On a summer afternoon Son leans on a wall that has been in the sun all day and feels burning hot. His back…'),
      why: q('Nhiệt luôn đi từ chỗ nóng sang chỗ mát hơn. Tường nóng hơn da nên lưng nóng thêm.', 'Heat flows from the hotter thing to the cooler one. The wall is hotter than the skin, so the back heats up.') }
  ];

  /* game 3: which layer of the skin */
  var LAYER_L = { epidermis: q('Biểu bì', 'Epidermis'), dermis: q('Lớp bì', 'Dermis'), fat: q('Mỡ dưới da', 'Fat layer') };
  var LAYER_G = [
    { id: 'guitar', name: q('Tập đàn guitar', 'Playing the guitar'), result: 'epidermis', order: ['fat', 'epidermis', 'dermis'],
      say: q('Chị Ngân tập đàn guitar nhiều tháng. Đầu ngón tay chị có chỗ dày và cứng. Lớp nào đã dày lên?', 'Ngan has practised the guitar for months. Her fingertips have thick, hard patches. Which layer has thickened?'),
      why: q('Da bị ấn và cọ nhiều thì lớp tế bào chết ở mặt ngoài dày lên. Chỗ ấy gọi là chai tay.', 'Where skin is pressed and rubbed a lot, the dead cells at the surface build up. The patch is called a callus.') },
    { id: 'needle', name: q('Mũi tiêm sởi', 'A measles jab'), result: 'fat', order: ['epidermis', 'dermis', 'fat'],
      say: q('Vắc-xin sởi thường được tiêm dưới da. Kim xuyên qua hai lớp rồi đưa thuốc vào lớp nào?', 'Measles vaccine is usually injected under the skin. The needle passes two layers and leaves the vaccine in which one?'),
      why: q('Mũi tiêm này dừng ở lớp mỡ, chưa chạm tới cơ bắp.', 'This kind of injection stops in the fat layer and does not reach the muscle.') },
    { id: 'hair', name: q('Sợi lông dựng lên', 'Hair standing up'), result: 'dermis', order: ['fat', 'epidermis', 'dermis'],
      say: q('Khi con nổi da gà, có những cơ tí hon kéo chân lông. Con tìm trên hình xem chúng nằm ở lớp nào?', 'When you get goosebumps, tiny muscles pull on the hair roots. Find them in the picture: which layer are they in?'),
      why: q('Cơ chân lông nằm trong lớp bì, một đầu bám vào chân lông.', 'Hair muscles lie in the dermis, with one end fixed to the hair root.') },
    { id: 'shower', name: q('Tắm thật lâu', 'A long shower'), result: 'epidermis', order: ['epidermis', 'fat', 'dermis'],
      say: q('Con tắm cả mười phút mà nước không ngấm vào trong người. Lớp nào chặn nước lại?', 'You shower for ten minutes, yet water does not soak into your body. Which layer stops it?'),
      why: q('Lớp tế bào chết xếp sít nhau ở mặt ngoài gần như không cho nước qua. Nước trong người cũng nhờ thế mà khó thoát ra.', 'The tightly packed dead cells at the surface let almost no water through. They also keep the body’s own water in.') },
    { id: 'coin', name: q('Mò đồng xu', 'Feeling for a coin'), result: 'dermis', order: ['dermis', 'fat', 'epidermis'],
      say: q('Không cần nhìn, con vẫn mò ra đồng xu lạnh trong cặp. Phần lớn dây thần kinh nhận cảm giác của da nằm ở lớp nào?', 'Without looking, you find a cold coin in your bag. Which layer holds most of the nerves that let skin feel?'),
      why: q('Lớp bì có nhiều dây thần kinh và thụ quan. Đầu ngón tay có rất nhiều nên sờ rất tinh.', 'The dermis has many nerves and receptors. Fingertips have a great many, so they feel very finely.') },
    { id: 'store', name: q('Kho năng lượng', 'An energy store'), result: 'fat', order: ['dermis', 'fat', 'epidermis'],
      say: q('Có những tế bào to, tròn, chuyên cất năng lượng để dùng dần. Chúng nằm nhiều ở lớp nào?', 'Some big, round cells store energy for later. Which layer has many of them?'),
      why: q('Tế bào mỡ cất năng lượng dự trữ. Ai cũng cần có lớp này.', 'Fat cells store spare energy. Everyone needs this layer.') }
  ];

  /* game 4: is it good for the skin? (NHS advice, see lesson.js) */
  var CARE_L = { 'do': q('Nên làm', 'Good to do'), dont: q('Không nên làm', 'Better not'), adult: q('Nhờ người lớn xem', 'Show an adult') };
  var CARE = [
    { id: 'toes', name: q('Kẽ ngón chân', 'Between the toes'), result: 'do', order: ['dont', 'do', 'adult'],
      say: q('Lội mưa về, Bo rửa chân rồi lau khô từng kẽ ngón. Con thấy việc này thế nào?', 'After wading through rain, Bo washes his feet and dries between every toe. What do you think?'),
      why: q('Kẽ ngón ẩm lâu thì dễ bị nấm chân. Lau khô giúp phòng nấm.', 'Toes that stay damp get athlete’s foot more easily. Drying them helps prevent it.') },
    { id: 'blister', name: q('Bọng nước ở gót', 'A heel blister'), result: 'dont', order: ['dont', 'adult', 'do'],
      say: q('Giày mới làm gót Linh phồng một bọng nước. Linh định lấy kim chọc cho xẹp. Con thấy sao?', 'New shoes gave Linh a blister on the heel. She wants to pop it with a needle. What do you think?'),
      why: q('Lớp da phồng đang che cho chỗ bên dưới. Linh để yên, dán băng mềm và đi giày khác.', 'The raised skin is protecting the place below. Linh should leave it, cover it with a soft plaster and wear other shoes.') },
    { id: 'grit', name: q('Vết trầy còn đất', 'Grit in a graze'), result: 'adult', order: ['adult', 'dont', 'do'],
      say: q('Phúc ngã xe, đã rửa vết trầy bằng nước sạch mà đất cát vẫn còn bên trong. Làm gì tiếp?', 'Phuc fell off his bike. He rinsed the graze with clean water but grit is still inside. What next?'),
      why: q('Đất còn trong vết thương dễ gây nhiễm khuẩn. Người lớn cần đưa Phúc đi khám sớm.', 'Dirt left in a wound can cause infection. An adult should take Phuc to be seen soon.') },
    { id: 'crack', name: q('Da tay nứt nẻ', 'Cracked hands'), result: 'do', order: ['adult', 'dont', 'do'],
      say: q('Trời hanh, da tay Thu khô và hơi nứt. Rửa tay xong Thu bôi kem dưỡng ẩm. Con thấy sao?', 'In dry weather Thu’s hands are dry and slightly cracked. After washing them she puts on moisturiser. What do you think?'),
      why: q('Da nứt là chỗ vi khuẩn có thể lọt vào. Kem dưỡng giúp da đỡ khô và liền lại.', 'Bacteria can get in through cracked skin. Moisturiser helps it to be less dry and to heal.') },
    { id: 'socks', name: q('Mượn tất', 'Borrowed socks'), result: 'dont', order: ['adult', 'do', 'dont'],
      say: q('Bạn cùng đội đang bị nấm chân. Quên mang tất, Kiên mượn đôi bạn vừa cởi. Con thấy sao?', 'A teammate has athlete’s foot. Kien forgot his socks and borrows the pair his friend has just taken off. What do you think?'),
      why: q('Nấm chân có thể lây qua tất, giày và khăn dùng chung.', 'Athlete’s foot can spread through shared socks, shoes and towels.') },
    { id: 'bite', name: q('Vết muỗi đốt', 'A mosquito bite'), result: 'adult', order: ['do', 'adult', 'dont'],
      say: q('Nga gãi xước vết muỗi đốt. Hôm sau quanh đó nóng, sưng và đau hơn hẳn. Làm gì bây giờ?', 'Nga scratched a mosquito bite open. Next day the skin around it is hot, swollen and much more painful. What now?'),
      why: q('Có thể vi khuẩn đã vào qua chỗ xước. Nga cần đi khám ngay hôm đó.', 'Bacteria may have got in through the scratch. Nga needs to see a doctor that same day.') }
  ];
  var CARE_TAG = { 'do': q('Da được giữ kín', 'The skin stays closed'), dont: q('Mầm bệnh dễ lọt vào', 'Germs get in easily'), adult: q('Cần người lớn xem', 'An adult should look') };

  function back(h) { return '<rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>'; }
  model.draw = { thermoSvg: thermoSvg, layersSvg: layersSvg, careSvg: careSvg, flowSvg: flowSvg };

  var GAMES = {
    vein: { task: 'predict', list: VEIN, height: 300, labels: VEIN_L, tab: q('1. Mạch máu làm gì?', '1. What do vessels do?'),
      draw: function (c, open) { return back(300) + flowSvg(open ? c.result : null, VEIN_L[c.result]); },
      note: q('Đường đỏ là một mạch máu nhỏ dưới da. Mũi tên là nhiệt toả ra, vẽ nhiều hay ít để so sánh.', 'The red line is a small vessel under the skin. Arrows are heat going out: more or fewer, just to compare.'),
      alt: q('Mặt cắt da có một mạch máu; đoán xong mới thấy mạch rộng hay hẹp', 'A cut through skin with one blood vessel; its width shows only after the guess') },
    heat: { task: 'thermo', list: HEATS, height: 292, labels: HEAT_L, tab: q('2. Nhiệt đi đâu?', '2. Where does heat go?'),
      draw: function (c, open) { return back(292) + heatSvg(c.id, open ? c.result : null, HEAT_L[c.result]); },
      note: q('Mũi tên cam là nhiệt. Số mũi tên chỉ để so nhanh hay chậm, không phải số đo.', 'Orange arrows are heat. Their number only compares fast and slow; it is not a measurement.'),
      alt: q('Một người và vật ở bên cạnh; đoán xong mới thấy mũi tên nhiệt', 'A person and the thing beside them; the heat arrows show only after the guess') },
    layer: { task: 'layers', list: LAYER_G, height: 304, labels: LAYER_L, tab: q('3. Lớp da nào?', '3. Which layer?'),
      draw: function (c, open) { return back(304) + layersSvg({ active: open ? c.result : null }) + (open ? '' : ask(376, 62)); },
      note: q('Đoán xong, lớp ấy được tô viền xanh.', 'After your guess, that layer gets a blue outline.'),
      alt: q('Mặt cắt ba lớp của da; đoán xong mới tô viền một lớp', 'A cut through the three layers of skin; one layer is outlined only after the guess') },
    care: { task: 'care', list: CARE, height: 270, labels: CARE_L, tab: q('4. Tốt cho da không?', '4. Good for the skin?'),
      draw: function (c, open) { return back(270) + wallSvg(open ? c.result : null, CARE_TAG[c.result]); },
      note: q('Da giống một hàng rào. Chấm xanh lá là mầm bệnh.', 'Skin is like a wall. The green dots are germs.'),
      alt: q('Lớp da như hàng rào chắn mầm bệnh; đoán xong mới thấy hàng rào kín hay hở', 'Skin as a wall against germs; whether it is closed or open shows only after the guess') }
  };

  function thermoLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('b8-skin-temperature', '.st8-lab .kl-svg{max-width:440px;display:block;margin:.6rem auto}.st8-lab .wk-seg{flex-wrap:wrap}.st8-lab .wk-seg button{min-height:46px;min-width:48px}.st8-lab .wk-group{margin-top:.6rem}');
    var wrap = h('div.st8-lab'), redraw = [], mode = 'vein';
    host.appendChild(wrap);

    /* Buttons are built once; redraw only changes their state and words, so a keyboard user keeps the focus. */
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

    wrap.appendChild(seg('mode', q('Chọn phần', 'Choose a part'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function full(c) { var l = g.labels[c.result]; return q(l.vi + '. ' + c.why.vi, l.en + '. ' + c.why.en); }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var pic = S.create(400, g.height, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', q('Chọn một câu', 'Pick a case'), g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: q(c.name.vi + t, c.name.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (b.count() >= NEED) ctx.done(g.task);
        }),
        msg, h('p.muted', { 'data-role': 'note-' + key }, [bi(g.note)])]);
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

  model.marks = marks; model.NEED = NEED; model.VEIN = VEIN; model.HEATS = HEATS; model.LAYER_G = LAYER_G; model.CARE = CARE;
  thermoLab.model = model;
  KL.registerWidget('b8-skin-temperature/thermo-lab', thermoLab);
})(typeof window !== 'undefined' ? window : globalThis);
