/* p8-heat-transfer/heat-paths: guess the main way heat travels in six scenes, then see its path. Only the first guess of a scene counts.
 * Rod, pot and Sun (model.draw) are drawn exactly as in lesson.js; the lesson test compares them. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var INK = '#334155', RED = '#b91c1c', NEED = 4, PAIR = 2;

  /** First tries of a group of scenes. A miss locks the scene until a NEW one is right the first time;
   *  when every scene left is locked, all of them open again. */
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

  /* way: main way; order: places of the three buttons in this scene; why: shown only after a guess. */
  var CASES = [
    { id: 'rice-bowl', way: 'conduction', order: ['convection', 'conduction', 'radiation'],
      name: { vi: 'Bát cơm nóng', en: 'Hot rice bowl' },
      ask: { vi: 'Tay bưng bát cơm nóng. Nhiệt đi từ cơm, qua thành bát tới tay chủ yếu bằng cách nào?', en: 'A hand holds a bowl of hot rice. How does heat mainly get from the rice through the bowl to the hand?' },
      why: { vi: 'Cơm, thành bát và tay chạm sát nhau. Nhiệt truyền dần qua thành bát, không có dòng nào chảy qua đó.', en: 'Rice, bowl and hand touch each other. Heat passes step by step through the bowl; nothing flows through it.' } },
    { id: 'spin-lantern', way: 'convection', order: ['convection', 'radiation', 'conduction'],
      name: { vi: 'Đèn kéo quân', en: 'Spinning lantern' },
      ask: { vi: 'Nến trong đèn kéo quân làm chong chóng giấy ở trên quay. Nhiệt lên tới chong chóng chủ yếu bằng cách nào?', en: 'The candle in this lantern makes the paper wheel above it spin. How does heat mainly get up to the wheel?' },
      why: { vi: 'Không khí quanh nến nóng lên rồi dâng lên thành dòng. Dòng ấy vừa mang nhiệt, vừa đẩy cánh giấy quay.', en: 'Air around the candle warms and rises as a current. That current carries heat and also pushes the paper blades.' } },
    { id: 'skin-meter', way: 'radiation', order: ['radiation', 'conduction', 'convection'],
      name: { vi: 'Nhiệt kế hồng ngoại', en: 'Infrared thermometer' },
      ask: { vi: 'Nhiệt kế hồng ngoại không chạm vào trán mà vẫn đo được ngay. Nó nhận nhiệt từ trán bằng cách nào?', en: 'An infrared thermometer reads at once without touching the forehead. How does heat from the forehead reach it?' },
      why: { vi: 'Da ấm phát ra tia nhiệt mà mắt không thấy. Đầu đo hứng tia ấy, không cần chạm, cũng không chờ luồng khí.', en: 'Warm skin gives off rays that eyes cannot see. The sensor catches them, with no touch and no wait for moving air.' } },
    { id: 'metal-rod', way: 'conduction', order: ['radiation', 'convection', 'conduction'],
      name: { vi: 'Thanh nhôm', en: 'Aluminum rod' },
      ask: { vi: 'Thầy cô hơ nóng một đầu thanh nhôm, sáp trên thanh chảy dần. Nhiệt đi dọc thanh chủ yếu bằng cách nào?', en: 'A teacher heats one end of an aluminum rod and the wax on it melts bit by bit. How does heat mainly travel along the rod?' },
      why: { vi: 'Phần nóng truyền năng lượng cho phần kề bên, cứ thế dọc theo thanh. Bản thân nhôm không chảy đi đâu.', en: 'The hot part passes energy to the part next to it, and so on along the rod. The aluminum itself flows nowhere.' } },
    { id: 'sun-earth', way: 'radiation', order: ['conduction', 'convection', 'radiation'],
      name: { vi: 'Mặt Trời', en: 'The Sun' },
      ask: { vi: 'Giữa Mặt Trời và Trái Đất gần như không có chất nào. Nhiệt từ Mặt Trời tới đây bằng cách nào?', en: 'There is almost no matter between the Sun and Earth. How does heat from the Sun get here?' },
      why: { vi: 'Không có hạt nào để va chạm, cũng không có gì để chảy thành dòng. Chỉ tia nhiệt đi được qua khoảng trống ấy.', en: 'There are no particles to collide and nothing to flow. Only thermal rays can cross that empty space.' } },
    { id: 'water-pot', way: 'convection', order: ['radiation', 'convection', 'conduction'],
      name: { vi: 'Nồi nước', en: 'Pot of water' },
      ask: { vi: 'Bếp chỉ nóng ở đáy nồi. Nhiệt từ lớp nước dưới đáy lên tới mặt nước chủ yếu bằng cách nào?', en: 'The stove heats only the bottom of the pot. How does heat mainly get from the bottom water up to the surface?' },
      why: { vi: 'Nước ở đáy nóng lên thì dâng lên, nước lạnh hơn chìm xuống thế chỗ, tạo thành dòng.', en: 'Water warmed at the bottom rises and cooler water sinks to take its place, forming a current.' } }
  ];
  var WAYS = ['conduction', 'convection', 'radiation'];
  var WAY_LABEL = {
    conduction: { vi: 'Dẫn nhiệt', en: 'Conduction' },
    convection: { vi: 'Đối lưu', en: 'Convection' },
    radiation: { vi: 'Bức xạ nhiệt', en: 'Radiation' }
  };
  var TASK = { conduction: 't-conduction', convection: 't-convection', radiation: 't-radiation' };

  function caseOf(id) { return CASES.find(function (x) { return x.id === id; }) || null; }
  function mainWay(caseId) { var c = caseOf(caseId); return c ? c.way : null; }
  function canTravelInVacuum(way) { return way === 'radiation'; }
  function check(caseId, way) { return mainWay(caseId) === way; }
  /** A task needs both scenes of its way, and at least NEED right scenes in all: always pressing one name finishes nothing. */
  function tasksDone(state) {
    var out = {}, got = CASES.filter(function (c) { return (state.solved || {})[c.id]; });
    if (got.length >= NEED) WAYS.forEach(function (w) { if (got.filter(function (c) { return c.way === w; }).length >= PAIR) out[TASK[w]] = true; });
    return out;
  }

  /* ---------- drawings ---------- */
  function label(x, y, vi, en, color, anchor) { return S.t(x, y, vi, en, { size: 23, weight: 800, fill: color || INK, anchor: anchor || 'middle' }); }
  function flame(x, y) {
    return '<path class="flame" d="M' + (x - 13) + ',' + y + ' Q' + (x - 12) + ',' + (y - 16) + ' ' + x + ',' + (y - 32) + ' Q' + (x + 12) + ',' + (y - 16) + ' ' + (x + 13) + ',' + y +
      ' Q' + x + ',' + (y + 9) + ' ' + (x - 13) + ',' + y + ' Z" fill="#f97316" stroke="#dc2626" stroke-width="2"/>';
  }
  /** Rod heated at its left end, four bits of wax on it. melt[i]: 0 solid, 1 softening, 2 melted and dripping. */
  function rod(melt, arrow) {
    var out = '<rect class="rod" x="56" y="84" width="320" height="24" rx="5" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>' + flame(76, 146);
    melt.forEach(function (m, i) {
      var x = 146 + i * 66, r = [16, 19, 24][m], top = [58, 68, 78][m];
      out += '<path class="wax" data-melt="' + m + '" d="M' + (x - r) + ',84 Q' + (x - r) + ',' + top + ' ' + x + ',' + top + ' Q' + (x + r) + ',' + top + ' ' + (x + r) + ',84 Z" fill="#fde68a" stroke="#ca8a04" stroke-width="2"/>';
      if (m === 2) out += '<path class="drip" d="M' + (x + 14) + ',109 Q' + (x + 6) + ',124 ' + (x + 14) + ',130 Q' + (x + 22) + ',124 ' + (x + 14) + ',109 Z" fill="#fde68a" stroke="#ca8a04" stroke-width="2"/>';
      out += '<text x="' + x + '" y="46" text-anchor="middle" font-size="23" font-weight="800" fill="' + INK + '">' + (i + 1) + '</text>';
    });
    return out + (arrow ? S.arrow(98, 96, 350, 96, '#dc2626', 4) : '');
  }
  /** Vessel of water over a flame, centred on x; the current goes up the middle, down both sides and back along the bottom. */
  function pot(x, current) {
    var out = '<rect x="' + (x - 78) + '" y="70" width="156" height="96" fill="#dbeafe"/>' +
      '<path d="M' + (x - 78) + ',60 V166 H' + (x + 78) + ' V60" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' + flame(x, 206);
    if (!current) return out;
    [-1, 1].forEach(function (k) {
      out += '<path class="loop" d="M' + x + ',92 Q' + x + ',82 ' + (x + k * 24) + ',82 Q' + (x + k * 54) + ',82 ' + (x + k * 54) + ',102 M' + (x + k * 54) + ',134 Q' + (x + k * 54) + ',154 ' + (x + k * 28) + ',154 Q' + x + ',154 ' + x + ',144" fill="none" stroke="#64748b" stroke-width="4"/>' +
        S.arrow(x + k * 54, 100, x + k * 54, 136, '#0369a1', 5).replace('<path ', '<path class="down" ');
    });
    return out + S.arrow(x, 146, x, 92, '#dc2626', 5).replace('<path ', '<path class="up" ');
  }
  function sun(x1, x2, y, rays) {
    var out = '<circle class="sun" cx="' + x1 + '" cy="' + y + '" r="26" fill="#fbbf24" stroke="#d97706" stroke-width="3"/><circle class="earth" cx="' + x2 + '" cy="' + y + '" r="18" fill="#38bdf8" stroke="#0369a1" stroke-width="3"/>';
    return out + (rays ? [-14, 0, 14].map(function (d) { return S.arrow(x1 + 34, y + d, x2 - 26, y + d, '#ea580c', 4).replace('<path ', '<path class="ray" '); }).join('') : '');
  }
  /** Bowl of hot rice held by a hand on its right; arrows go from the rice through the wall into the fingers. */
  function bowl(path) {
    var out = [150, 190, 230].map(function (x) { return '<path class="steam" d="M' + x + ',52 q-8,-9 0,-18 q8,-9 0,-18" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>'; }).join('') +
      '<path d="M112,92 Q130,60 190,60 Q250,60 268,92 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>' +
      '<path class="bowl" d="M98,92 H282 Q278,164 220,172 H160 Q102,164 98,92 Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path class="rice" d="M114,92 H266 Q260,150 214,156 H166 Q120,150 114,92 Z" fill="#ffffff" stroke="#1d4ed8" stroke-width="2"/>' +
      '<path class="hand" d="M392,120 H316 Q300,100 286,104 Q278,112 280,124 Q272,160 226,176 Q216,190 234,196 Q290,196 322,172 H392 Z" fill="#fcd9b6" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>';
    return out + (path ? S.arrow(214, 116, 300, 126, '#dc2626', 5).replace('<path ', '<path class="through" ') + S.arrow(206, 138, 272, 172, '#dc2626', 5).replace('<path ', '<path class="through" ') : '');
  }
  /** Paper lantern: candle at the bottom, paper wheel with blades at the top. */
  function lantern(path) {
    var out = '<rect class="shade" x="52" y="62" width="156" height="136" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="4"/><path d="M130,20 V40" fill="none" stroke="#b45309" stroke-width="4"/>' +
      '<ellipse class="wheel" cx="130" cy="50" rx="80" ry="12" fill="#fca5a5" stroke="#b91c1c" stroke-width="3"/><path d="M74,58 L186,42 M74,42 L186,58 M130,38 V62" fill="none" stroke="#b91c1c" stroke-width="3"/>' +
      '<rect class="candle" x="120" y="166" width="20" height="32" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>' + flame(130, 156);
    if (!path) return out;
    out += S.arrow(130, 118, 130, 70, '#dc2626', 5).replace('<path ', '<path class="up" ');
    [-1, 1].forEach(function (k) { out += S.arrow(130 + k * 26, 134, 130 + k * 36, 72, '#dc2626', 5).replace('<path ', '<path class="up" '); });
    return out + S.arrow(222, 214, 164, 188, '#0369a1', 5).replace('<path ', '<path class="in" ') + S.arrow(38, 214, 96, 188, '#0369a1', 5).replace('<path ', '<path class="in" ');
  }
  /** A face on the left, a thermometer on the right that does not touch it. */
  function meter(path) {
    var out = '<circle class="face" cx="90" cy="106" r="62" fill="#fcd9b6" stroke="#b45309" stroke-width="3"/><path d="M36,76 Q50,34 96,36 Q136,40 142,70 Q90,52 36,76 Z" fill="#334155"/>' +
      '<circle cx="104" cy="102" r="5" fill="#334155"/><path d="M96,138 Q112,146 126,134" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>' +
      '<path class="device" d="M262,62 H362 V104 H338 L346,166 H308 L300,104 H262 Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/><rect x="312" y="70" width="40" height="22" rx="4" fill="#bbf7d0" stroke="' + INK + '" stroke-width="2"/><rect class="sensor" x="252" y="68" width="12" height="30" fill="#334155"/>';
    return out + (path ? [74, 83, 92].map(function (y) { return S.arrow(158, y, 244, y, '#ea580c', 4).replace('<path ', '<path class="ray" '); }).join('') : '');
  }
  function picture(caseId, solved) {
    var c = caseOf(caseId), way = WAY_LABEL[c.way], inner, x = 200, y = 200;
    if (caseId === 'metal-rod') inner = rod(solved ? [2, 2, 1, 0] : [2, 1, 0, 0], solved);
    else if (caseId === 'water-pot') { inner = pot(200, solved); y = 28; }
    else if (caseId === 'sun-earth') inner = sun(70, 334, 110, solved);
    else if (caseId === 'rice-bowl') { inner = bowl(solved); y = 218; }
    else if (caseId === 'spin-lantern') { inner = lantern(solved); x = 300; y = 110; }
    else inner = meter(solved);
    return S.card(inner + (solved ? label(x, y, way.vi, way.en, RED) : S.t(376, 44, '?', '?', { size: 34, weight: 800, fill: RED })), HEIGHT);
  }
  function altText(caseId, solved) {
    return {
      'rice-bowl': solved ? { vi: 'Bát cơm nóng và bàn tay bưng bát; mũi tên đi từ cơm xuyên qua thành bát vào tay.', en: 'A bowl of hot rice held by a hand; arrows go from the rice through the bowl into the hand.' } : { vi: 'Bàn tay bưng một bát cơm đang bốc hơi.', en: 'A hand holding a steaming bowl of rice.' },
      'spin-lantern': solved ? { vi: 'Đèn kéo quân: mũi tên đỏ đi từ ngọn nến lên chong chóng, mũi tên xanh đi vào từ bên dưới.', en: 'A spinning lantern: red arrows rise from the candle to the wheel, blue arrows come in from below.' } : { vi: 'Đèn kéo quân có ngọn nến ở dưới và chong chóng giấy ở trên.', en: 'A lantern with a candle at the bottom and a paper wheel at the top.' },
      'skin-meter': solved ? { vi: 'Ba tia đi thẳng từ trán tới đầu đo của nhiệt kế.', en: 'Three rays go straight from the forehead to the sensor.' } : { vi: 'Nhiệt kế hồng ngoại hướng vào trán một bạn, không chạm da.', en: 'An infrared thermometer points at a forehead without touching it.' },
      'metal-rod': solved ? { vi: 'Thanh nhôm nóng dần từ trái sang phải, thêm một miếng sáp đã chảy.', en: 'The aluminum rod warms from left to right and one more bit of wax has melted.' } : { vi: 'Thanh nhôm được hơ nóng ở đầu trái, trên thanh có bốn miếng sáp đánh số 1 đến 4; miếng gần đầu nóng đã chảy.', en: 'An aluminum rod heated at its left end with four numbered bits of wax; the one nearest the hot end has melted.' },
      'water-pot': solved ? { vi: 'Nồi nước đun từ đáy: dòng nước nóng đi lên ở giữa, nước lạnh hơn đi xuống hai bên.', en: 'A pot heated from below: warm water rises in the middle and cooler water sinks at the sides.' } : { vi: 'Nồi nước đang được đun từ đáy.', en: 'A pot of water heated from below.' },
      'sun-earth': solved ? { vi: 'Ba tia đi thẳng từ Mặt Trời tới Trái Đất.', en: 'Three rays go straight from the Sun to Earth.' } : { vi: 'Mặt Trời ở bên trái, Trái Đất ở bên phải.', en: 'The Sun on the left and Earth on the right.' }
    }[caseId];
  }

  var HEIGHT = 250, WAIT = { vi: 'Cảnh này đang để sau. Con đoán đúng một cảnh mới đã.', en: 'This scene is waiting. Get a new one right first.' };
  function heatPaths(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-heat-transfer-w', '.p8ht .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8ht .wk-seg{flex-wrap:wrap}.p8ht .wk-seg button{min-height:46px;min-width:48px}.p8ht .wk-group{margin-top:.6rem}');
    var wrap = h('div.p8ht'), redraw = [], b = marks(CASES.map(function (c) { return c.id; })), reported = {};
    var st = { at: 0, pick: null, seen: false, note: null }, was = '';
    function now() { return CASES[st.at]; }
    function full(c) { var w = WAY_LABEL[c.way]; return { vi: w.vi + '. ' + c.why.vi, en: w.en + '. ' + c.why.en }; }

    function seg(role, title, n, look, press) {
      var btns = Array.from({ length: n }, function (_, i) { return { was: '', el: h('button', { type: 'button', 'data-value': String(i), onclick: function () { press(i); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (x, i) {
          var o = look(i);
          x.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          x.el.setAttribute('data-mark', o.mark || '');
          if (x.was !== o.label.vi) { clear(x.el).appendChild(bi(o.label)); x.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(title)]), h('div.wk-seg', { role: 'group', 'aria-label': KL.i18n.plain(title), 'data-role': role }, btns.map(function (x) { return x.el; }))]);
    }
    var pic = S.create(400, HEIGHT, { alt: altText(CASES[0].id, false) });
    pic.setAttribute('data-role', 'picture');
    var ask = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    var scenes = seg('case', { vi: 'Con xem cảnh nào?', en: 'Which scene?' }, CASES.length, function (i) {
      var c = CASES[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
      return { pressed: st.at === i, mark: m, label: { vi: c.name.vi + t, en: c.name.en + t } };
    }, function (i) {
      st.at = i; st.pick = null; st.seen = !!b.ok[now().id];
      st.note = st.seen ? full(now()) : b.lock[now().id] ? WAIT : null;
      if (st.seen) st.pick = now().order.indexOf(now().way);
    });
    var picks = seg('pick', { vi: 'Con đoán: cách truyền chính', en: 'Your guess: the main way' }, 3, function (i) {
      return { pressed: st.pick === i, label: WAY_LABEL[now().order[i]] };
    }, function (i) {
      var c = now(), right = check(c.id, c.order[i]), res, f = full(c), tail, done;
      if (b.lock[c.id]) { st.note = WAIT; return; }
      if (b.ok[c.id]) { st.note = { vi: 'Cảnh này con đã đoán đúng. Con chọn cảnh khác nhé.', en: 'You already have this scene. Pick another.' }; return; }
      res = b.guess(c.id, right); st.pick = i; st.seen = true;
      tail = right ? (res.freed ? { vi: ' Cảnh sai lúc trước đã mở lại.', en: ' The scene you missed is open again.' } : { vi: '', en: '' })
        : res.reopened ? { vi: ' Con được thử lại các cảnh còn lại.', en: ' You can try the remaining scenes again.' } : { vi: ' Con đoán đúng một cảnh mới rồi quay lại cảnh này.', en: ' Get a new scene right, then come back to this one.' };
      st.note = { vi: (right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, en: (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en };
      done = tasksDone({ solved: b.ok });
      Object.keys(done).forEach(function (id) { if (!reported[id]) { reported[id] = true; ctx.done(id); } });
    });
    [scenes, ask, pic, picks, msg].forEach(function (x) { wrap.appendChild(x); });
    host.appendChild(wrap);

    redraw.push(function () {
      var c = now();
      pic.innerHTML = picture(c.id, st.seen).replace(/^<svg[^>]*>|<\/svg>$/g, '');
      pic.setAttribute('aria-label', KL.i18n.plain(altText(c.id, st.seen)));
      if (was !== c.id) { clear(ask).appendChild(bi(c.ask)); was = c.id; }
      clear(msg).appendChild(bi(st.note || { vi: 'Đoán trước, rồi hình mới hiện đường đi của nhiệt. Đã đúng ' + b.count() + ' cảnh.', en: 'Guess first, then the picture shows the path of the heat. Right so far: ' + b.count() + '.' }));
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  heatPaths.model = {
    CASES: CASES, NEED: NEED, PAIR: PAIR, marks: marks, mainWay: mainWay, canTravelInVacuum: canTravelInVacuum, check: check, tasksDone: tasksDone,
    picture: picture, draw: { rod: rod, pot: pot, sun: sun }
  };

  KL.registerWidget('p8-heat-transfer/heat-paths', heatPaths);
})(typeof window === 'undefined' ? globalThis : window);
