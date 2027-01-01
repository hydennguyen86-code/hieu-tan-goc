/* Widget for b8-mud-butterfly: (1) whether a made-up change to a sample sand tray
 * (damp sand, very dilute salt water, tarp covering half, warm sunny morning) attracts fewer,
 * about the same, or more butterflies; (2) matching six field clues to the butterfly's role
 * (A: helps pollinate flowers, B: eats plants, C: prey for other animals). Every guess comes
 * before its result; only the first guess of each case counts. Pure SVG drawing helpers are
 * exported on mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|m²|kg|g|%|°C|giờ|phút|ngày|con|loài|câu|khay|ô|khách)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|m²|kg|g|%|°C|hours?|hr|minutes?|min|days?|species|cases?|trays?|plots?|visitors?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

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

  /* ---------- pure SVG drawing helpers ---------- */
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    SURF = '#0284c7', WATER = '#bae6fd', GREEN = '#15803d',
    RED = '#dc2626', WING_STROKE = '#2563eb', BODY_BLUE = '#1e3a8a',
    SOIL_DAMP = '#78350f', SOIL_DRY = '#d6a271', MINERAL = '#f97316',
    FLOWER_PINK = '#ec4899', FLOWER_MID = '#facc15', SUN_FILL = '#fde047';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8),
      GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) +
      ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /** White butterfly with four rounded wings outlined in blue, dark blue body, curved proboscis. */
  function butterfly(cx, cy, s, opts) {
    opts = opts || {};
    var k = s || 1;
    var w1 = 10 * k, h1 = 8 * k, w2 = 8 * k, h2 = 6 * k;
    var out = '<circle cx="' + r1(cx - 9 * k) + '" cy="' + r1(cy - 5 * k) + '" r="' + r1(w1) + '" fill="#ffffff" stroke="' + WING_STROKE + '" stroke-width="1.8"/>' +
      '<circle cx="' + r1(cx + 9 * k) + '" cy="' + r1(cy - 5 * k) + '" r="' + r1(w1) + '" fill="#ffffff" stroke="' + WING_STROKE + '" stroke-width="1.8"/>' +
      '<circle cx="' + r1(cx - 7 * k) + '" cy="' + r1(cy + 7 * k) + '" r="' + r1(w2) + '" fill="#ffffff" stroke="' + WING_STROKE + '" stroke-width="1.8"/>' +
      '<circle cx="' + r1(cx + 7 * k) + '" cy="' + r1(cy + 7 * k) + '" r="' + r1(w2) + '" fill="#ffffff" stroke="' + WING_STROKE + '" stroke-width="1.8"/>' +
      path('M' + r1(cx) + ',' + r1(cy - 10 * k) + ' V' + r1(cy + 12 * k), BODY_BLUE, Math.max(2.2, 3.2 * k), ' stroke-linecap="round"');
    if (opts.sip) {
      out += path('M' + r1(cx) + ',' + r1(cy - 10 * k) + ' Q' + r1(cx + 6 * k) + ',' + r1(cy + 2 * k) + ' ' + r1(cx + 2 * k) + ',' + r1(cy + 18 * k), BODY_BLUE, 1.5, ' stroke-linecap="round"');
    }
    return out;
  }

  /** Five-petal pink flower with yellow center. */
  function flower(cx, cy, s) {
    var r = 8 * (s || 1), d = 9 * (s || 1), out = '';
    for (var i = 0; i < 5; i++) {
      var a = (Math.PI * 2 * i) / 5 - Math.PI / 2;
      out += dot(cx + Math.cos(a) * d, cy + Math.sin(a) * d, r * 0.72, FLOWER_PINK, '#be185d', 1.2);
    }
    out += dot(cx, cy, r * 0.62, FLOWER_MID, '#ca8a04', 1.2);
    return out;
  }

  /** Blue water droplet. */
  function drop(cx, cy, s) {
    return '<path d="M' + r1(cx) + ',' + r1(cy - s) + ' Q' + r1(cx + s * 0.85) + ',' + r1(cy + s * 0.25) + ' ' +
      r1(cx) + ',' + r1(cy + s) + ' Q' + r1(cx - s * 0.85) + ',' + r1(cy + s * 0.25) + ' ' + r1(cx) + ',' + r1(cy - s) +
      ' Z" fill="' + WATER + '" stroke="' + SURF + '" stroke-width="1.6"/>';
  }

  /** Small orange square mineral speck. */
  function mineral(x, y, sz) {
    return rect(x, y, sz || 7, sz || 7, MINERAL, '#c2410c', 1, 1);
  }

  /** Yellow sun circle with rays. */
  function sun(cx, cy, r) {
    var s = dot(cx, cy, r, SUN_FILL, '#ca8a04', 1.6);
    for (var i = 0; i < 8; i++) {
      var a = (Math.PI * 2 * i) / 8;
      s += path('M' + r1(cx + Math.cos(a) * (r + 3)) + ',' + r1(cy + Math.sin(a) * (r + 3)) +
        ' L' + r1(cx + Math.cos(a) * (r + 8)) + ',' + r1(cy + Math.sin(a) * (r + 8)), '#eab308', 2.2, ' stroke-linecap="round"');
    }
    return s;
  }

  /** Damp (dark brown) or dry (light brown) sand tray. */
  function soilStrip(x, y, w, h, damp) {
    return rect(x, y, w, h, damp ? SOIL_DAMP : SOIL_DRY, LINE, 1.8, 6);
  }

  /** Simple leaf shape. */
  function leaf(cx, cy, s) {
    var k = s || 1;
    return '<path d="M' + r1(cx - 12 * k) + ',' + r1(cy + 6 * k) + ' Q' + r1(cx) + ',' + r1(cy - 14 * k) + ' ' +
      r1(cx + 12 * k) + ',' + r1(cy - 2 * k) + ' Q' + r1(cx + 2 * k) + ',' + r1(cy + 14 * k) + ' ' +
      r1(cx - 12 * k) + ',' + r1(cy + 6 * k) + ' Z" fill="#86efac" stroke="' + GREEN + '" stroke-width="1.6"/>';
  }

  /* Left-side scene for Game 1 (strictly inside x in [18..186], y in [18..164]) */
  function trayCasePic(kind) {
    if (kind === 'brick') {
      return soilStrip(36, 98, 128, 28, true) +
        rect(48, 128, 34, 18, '#b91c1c', LINE, 1.4, 2) +
        rect(118, 128, 34, 18, '#ea580c', LINE, 1.4, 2) +
        mineral(66, 108, 6) + mineral(102, 110, 6) + mineral(134, 106, 6);
    }
    if (kind === 'dry') {
      return soilStrip(36, 104, 128, 30, false) + sun(100, 56, 12) +
        path('M64,88 Q74,80 64,72 M100,88 Q110,80 100,72 M136,88 Q146,80 136,72', SLATE, 2);
    }
    if (kind === 'rain') {
      return rect(56, 36, 88, 28, '#cbd5e1', SLATE, 1.8, 14) +
        drop(72, 82, 7) + drop(100, 90, 7) + drop(128, 82, 7) +
        soilStrip(36, 114, 128, 28, true);
    }
    if (kind === 'notarp') {
      return sun(100, 50, 12) +
        soilStrip(36, 108, 128, 30, true) +
        mineral(64, 118, 6) + mineral(100, 118, 6) + mineral(136, 118, 6);
    }
    if (kind === 'two') {
      return soilStrip(26, 108, 66, 28, true) + mineral(54, 118, 6) +
        soilStrip(108, 108, 66, 28, true) + mineral(136, 118, 6) +
        sun(100, 54, 12);
    }
    /* notebook */
    return soilStrip(36, 108, 128, 28, true) + mineral(68, 118, 6) + mineral(124, 118, 6) +
      rect(76, 40, 48, 52, '#ffffff', LINE, 1.8, 4) +
      path('M84,56 H116 M84,68 H116 M84,80 H108', SLATE, 2);
  }

  function miniIcon(cx, cy, kind) {
    if (kind === 'flower') return flower(cx, cy, 0.72);
    if (kind === 'leaf') return leaf(cx, cy, 0.9);
    return '<path d="M' + r1(cx - 12) + ',' + r1(cy + 2) + ' Q' + r1(cx) + ',' + r1(cy - 12) + ' ' + r1(cx + 12) + ',' + r1(cy - 4) + '" fill="none" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>' +
      dot(cx + 6, cy - 2, 4, '#fecaca', RED, 1.4);
  }

  /* ---------- Game 1: More or fewer butterflies? Answer places: [1, 0, 0, 2, 2, 1] ---------- */
  var COUNT_OPTS = [
    q('Vắng hơn', 'Fewer'),
    q('Gần như vẫn thế', 'About the same'),
    q('Đông hơn', 'More')
  ];
  var COUNT_SHORT = [
    q('Vắng hơn', 'Fewer'),
    q('Vẫn thế', 'Same'),
    q('Đông hơn', 'More')
  ];
  function s1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'tray', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: COUNT_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var TRAY_CASES = [
    s1Case('t1', 'brick', 'Đổi gạch kê', 'Swap brick', 1,
      q('Giả sử ta thay viên gạch kê dưới khay mẫu bằng viên gạch màu khác. Số bướm đậu hút thế nào?',
        'Suppose we swap the brick under the sample tray for a different-coloured one. How does the butterfly count change?'),
      q('Độ ẩm, nắng ấm và chỗ đậu vẫn như cũ nên số bướm gần như vẫn thế.',
        'Moisture, warmth, and landing space stay unchanged, so the count stays about the same.')),
    s1Case('t2', 'dry', 'Cát khô queo', 'Dry sand', 0,
      q('Giả sử ta để khay mẫu khô queo, không còn nước ẩm nữa. Số bướm đậu hút thế nào?',
        'Suppose we let the sample tray dry out completely with no moisture left. How does the butterfly count change?'),
      q('Không còn nước ẩm để hút khoáng nên khay sẽ vắng bướm hơn.',
        'Without damp water to sip minerals from, fewer butterflies visit the tray.')),
    s1Case('t3', 'rain', 'Mưa lạnh', 'Cold rain', 0,
      q('Giả sử trời bất chợt đổ mưa lạnh ngay lúc buổi sáng. Số bướm đậu ở khay mẫu thế nào?',
        'Suppose cold rain suddenly falls during the morning. How does the butterfly count change?'),
      q('Trời mưa lạnh làm bướm bay đi trú nên khay vắng hơn hẳn.',
        'Cold rain sends butterflies into shelter, leaving fewer at the tray.')),
    s1Case('t4', 'notarp', 'Gỡ tấm bạt', 'Remove tarp', 2,
      q('Giả sử ta gỡ tấm bạt đang che mất nửa khay mẫu ra cho nắng ấm và rộng chỗ đậu. Số bướm thế nào?',
        'Suppose we remove the tarp covering half the sample tray, opening warm sunlit space. How does the count change?'),
      q('Thêm nắng ấm và rộng chỗ đậu nên khay sẽ đông bướm hơn.',
        'More warm sunlight and open landing space bring more butterflies.')),
    s1Case('t5', 'two', 'Thêm một khay', 'Add a tray', 2,
      q('Giả sử ta đặt thêm một khay y hệt sát bên khay mẫu rồi đếm chung cả hai khay. Số bướm thế nào?',
        'Suppose we place a second matching tray right beside the sample and count both together. How does the count change?'),
      q('Có gấp đôi chỗ đậu ẩm ấm nên tổng số bướm đông hơn.',
        'Twice the damp, warm landing space draws more butterflies in total.')),
    s1Case('t6', 'notebook', 'Đổi người ghi', 'Swap counter', 1,
      q('Giả sử ta đổi người đứng yên ghi sổ đếm bướm, mọi thứ ở khay giữ nguyên. Số bướm thế nào?',
        'Suppose a different quiet person records the butterfly count while the tray stays the same. How does the count change?'),
      q('Độ ẩm, nắng ấm và chỗ đậu không đổi nên số bướm gần như vẫn thế.',
        'Moisture, warmth, and landing space stay the same, so the count stays about the same.'))
  ];

  /* ---------- Game 2: Which role is the butterfly in? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  var ROLE_ROWS = [
    ['flower', 'Giúp hoa thụ phấn', 'Pollinates flowers'],
    ['leaf', 'Ăn cây', 'Eats plants'],
    ['prey', 'Làm mồi', 'Prey for others']
  ];
  function s2Case(id, answer, ask, why) {
    return { id: id, game: 'role', rows: ROLE_ROWS, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var ROLES = [
    s2Case('r1', 0,
      q('Bướm bay từ hoa bầu này sang hoa bầu kia, chân dính phấn.',
        'A butterfly flies from one gourd flower to another with pollen on its legs.'),
      q('Nó mang phấn giữa các hoa nên đang giúp hoa thụ phấn.',
        'Carrying pollen between flowers helps pollinate them.')),
    s2Case('r2', 2,
      q('Con chim đớp con bướm đang bay ngang bãi cỏ.',
        'A bird catches a butterfly flying across the grassy edge.'),
      q('Bướm là thức ăn của chim nên đang ở vai làm mồi.',
        'The butterfly feeds the bird, so it is prey here.')),
    s2Case('r3', 2,
      q('Con bọ ngựa chụp gọn con bướm đang đậu trên cành nhỏ.',
        'A praying mantis grabs a butterfly resting on a small twig.'),
      q('Bướm bị bọ ngựa bắt ăn nên đang ở vai làm mồi.',
        'The mantis catches it for food, so the butterfly is prey.')),
    s2Case('r4', 1,
      q('Sâu bướm gặm từng miếng lá bưởi non trong vườn.',
        'A caterpillar chews through young pomelo leaves in the garden.'),
      q('Sâu bướm ăn lá cây nên đang ở vai ăn cây.',
        'The caterpillar eats leaves, so it is in the plant-eater role.')),
    s2Case('r5', 1,
      q('Sâu của bướm trắng cạp lá cải xanh ngoài luống.',
        'A white butterfly caterpillar bites green cabbage leaves in a bed.'),
      q('Sâu ăn lá cải nên đang ở vai ăn cây.',
        'It feeds on cabbage leaves, playing the plant-eater role.')),
    s2Case('r6', 0,
      q('Phấn trên vòi bướm rớt vô nhuỵ một bông hoa khác cùng loài.',
        'Pollen on the butterfly’s proboscis drops onto another flower’s pistil.'),
      q('Phấn chuyển sang nhuỵ hoa cùng loài nên bướm đang giúp hoa thụ phấn.',
        'Moving pollen to the pistil helps the flowers pollinate.'))
  ];

  var GAMES = [
    {
      id: 'tray', task: 'b8ss-t1',
      name: q('Khay cát này đông bướm hơn hay vắng hơn?', 'More or fewer butterflies?'),
      rule: q('Mọi ca đều giả sử, đổi một thứ so với khay mẫu (cát ẩm, nước muối rất loãng, bạt che nửa khay, nắng ấm). Con đoán số bướm đổi thế nào.',
        'All cases are made up, changing one thing from the sample tray (damp sand, very dilute salt water, tarp over half, warm sun). Predict the butterfly count.'),
      cases: TRAY_CASES
    },
    {
      id: 'role', task: 'b8ss-t2',
      name: q('Bướm đang ở vai nào?', 'Which role is it?'),
      rule: q('Đọc từng ý rồi chọn đúng vai: A Giúp hoa thụ phấn, B Ăn cây hay C Làm mồi.',
        'Read each clue and pick the role: A Pollinates flowers, B Eats plants, or C Prey for others.'),
      cases: ROLES
    }
  ];

  var NEED = 4;

  function drawTray(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += trayCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'fewer' : c.answer === 1 ? 'same' : 'more';
      s += '<g class="found" data-state="' + st + '">';
      if (c.answer === 0) {
        s += butterfly(300, 92, 0.9);
      } else if (c.answer === 1) {
        s += butterfly(272, 92, 0.8) + butterfly(328, 92, 0.8);
      } else {
        s += butterfly(262, 66, 0.72) + butterfly(338, 66, 0.72) +
          butterfly(262, 122, 0.72) + butterfly(338, 122, 0.72);
      }
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Số bướm?', 'Count?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = COUNT_SHORT[c.answer];
      var rCol = c.answer === 0 ? SURF : c.answer === 1 ? BLUE : GREEN;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawRole(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (8 + 88 * c.answer) + '" width="388" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 52 + 88 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += KL.svg.t(22, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        miniIcon(62, yc, row[0]) +
        KL.svg.t(214, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(372, yc) : crossMark(372, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'tray' ? drawTray(c, done) : drawRole(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-mud-butterfly-w', '.b8ss .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8ss .wk-seg{flex-wrap:wrap}.b8ss .wk-seg button{min-height:46px;min-width:48px}.b8ss .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8ss'), redraw = [];
    container.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) {
        return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) };
      });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [
        h('span.wk-label', null, [bi(label)]),
        h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))
      ]);
    }

    var pic = KL.svg.create(400, 280, {
      alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5],
      function (i) {
        var b = book[st.game], id = GAMES[st.game].cases[i].id;
        var m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
        var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
        return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
      },
      function (i) {
        var g = st.game, id = GAMES[g].cases[i].id;
        st.at[g] = i;
        st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
      }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2],
      function (i) {
        var s = st.shown[st.game];
        return { pressed: !!s && s.pick === i, label: now().opts[i] };
      },
      function (i) {
        var g = st.game, c = now();
        if (st.shown[g]) { st.shown[g].late = true; return; }
        var right = i === c.answer;
        st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
        if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
      }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      var c = now();
      pic.setAttribute('viewBox', c.game === 'tray' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, TRAY_CASES: TRAY_CASES, ROLES: ROLES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, butterfly: butterfly, flower: flower,
      drop: drop, mineral: mineral, sun: sun, soilStrip: soilStrip, leaf: leaf,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-mud-butterfly/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
