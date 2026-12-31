/* Widget for p8-submarine: (1) Need more ballast water or less? (2) What does this sign tell you?
 * Every guess comes before its result; only the first guess of a case counts. All scenarios are made-up models
 * where one factor changes at a time (treating the outer hull as rigid).
 * Pure SVG drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg\/m³|N\/m³|N\/kg|m³|m²|cm³|cm|m|kg|N|L)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (kg\/m³|N\/m³|N\/kg|m³|m²|cm³|cm|m|kg|N|L)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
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

  /* ---------- drawings (pure SVG strings, viewBox width 400) ---------- */
  var INK = '#0f172a', LINE = '#334155', HULL = '#64748b', CABIN = '#fef3c7',
    SEA = '#bae6fd', SALT = '#7dd3fc', FRESH = '#e0f2fe', SURF = '#0284c7',
    BALLAST = '#0369a1', AIR = '#f8fafc', RED = '#dc2626', GREEN = '#15803d',
    BLUE = '#1d4ed8', CRATE = '#d97706', PAINT = '#0d9488';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function sea(x, y, w, h, fill, surf) {
    return rect(x, y, w, h, fill || SEA, null, 0, 6) +
      path('M' + r1(x) + ',' + r1(y) + ' H' + r1(x + w), surf || SURF, 3);
  }
  function bubbles(cx, y0, count, dy) {
    var s = '', step = dy || 12;
    for (var i = 0; i < count; i++) {
      var bx = cx + (i % 2 === 0 ? -5 : 6), by = y0 - i * step, rad = 3 + (i % 3);
      s += '<circle cx="' + r1(bx) + '" cy="' + r1(by) + '" r="' + rad + '" fill="#ffffff" stroke="' + SURF + '" stroke-width="1.5"/>';
    }
    return s;
  }
  /** Submarine cross-section centred at (cx, cy).
   *  opts: { w=150, h=52, fill=0.5, hull=HULL, vent='closed', cargo=0, tilt=0, prop=true, holes=true } */
  function sub(cx, cy, opts) {
    opts = opts || {};
    var w = opts.w || 150, h = opts.h || 52, f = opts.fill == null ? 0.5 : opts.fill;
    var x0 = cx - w / 2, y0 = cy - h / 2, tw = Math.round(w * 0.19), th = Math.round(h * 0.62);
    var ty = cy - th / 2, lt = x0 + Math.round(w * 0.12), rt = x0 + w - Math.round(w * 0.12) - tw;
    var cw = rt - (lt + tw) - 8, cx0 = lt + tw + 4;
    var wh = Math.round(th * Math.max(0, Math.min(1, f)));
    var s = '';
    if (opts.tilt) s += '<g transform="rotate(' + opts.tilt + ' ' + r1(cx) + ' ' + r1(cy) + ')">';
    /* conning tower */
    s += rect(cx - Math.round(w * 0.11), y0 - Math.round(h * 0.36), Math.round(w * 0.22), Math.round(h * 0.4), opts.hull || HULL, LINE, 2, 5);
    /* rear propeller */
    if (opts.prop !== false) {
      s += rect(x0 - 8, cy - 11, 7, 22, LINE, LINE, 1, 2);
    }
    /* outer hull */
    s += rect(x0, y0, w, h, opts.hull || HULL, LINE, 2.5, Math.round(h / 2),
      ' class="subhull" data-fill="' + r1(f) + '" data-y="' + r1(cy) + '"');
    /* left and right ballast tanks */
    [lt, rt].forEach(function (tx) {
      s += rect(tx, ty, tw, th, AIR, LINE, 1.5, 4);
      if (wh > 0) {
        s += rect(tx + 1, ty + th - wh, tw - 2, wh - 1, BALLAST, null, 0, 3, ' class="tankfill" data-h="' + wh + '"');
      }
      /* top vent cap */
      if (opts.vent === 'open') {
        s += path('M' + r1(tx + tw / 2 - 5) + ',' + r1(y0 - 1) + ' H' + r1(tx + tw / 2 + 5), AIR, 4);
      } else {
        s += rect(tx + tw / 2 - 5, y0 - 3, 10, 4, LINE, null, 0, 1);
      }
      /* bottom sea hole */
      if (opts.holes !== false) {
        s += rect(tx + tw / 2 - 4, y0 + h - 3, 8, 4, SEA, null, 0, 1);
      }
    });
    /* sealed crew cabin */
    s += rect(cx0, ty, cw, th, CABIN, LINE, 1.5, 5);
    /* optional cargo crates inside cabin */
    if (opts.cargo > 0) {
      for (var i = 0; i < opts.cargo; i++) {
        s += rect(cx0 + 5 + i * 16, ty + th - 15, 13, 12, CRATE, LINE, 1.5, 2);
      }
    }
    if (opts.tilt) s += '</g>';
    return s;
  }

  /* ---------- Game 1: Need more ballast water or less? ---------- */
  /* Answer places: [0, 2, 2, 1, 1, 0] with 0 = more, 1 = same, 2 = less. Rhythm-proof for NEED = 4. */
  var OPTS1 = [
    q('Nhiều nước hơn', 'More water'),
    q('Vẫn thế', 'Same amount'),
    q('Ít nước hơn', 'Less water')
  ];
  function c1(id, kind, answer, fillAfter, ask, why) {
    return { id: id, game: 'ballast', kind: kind, opts: OPTS1, answer: answer, fillAfter: fillAfter, ask: ask, why: why };
  }
  var BALLAST_CASES = [
    c1('b1', 'saltier', 0, 0.78,
      q('Tàu chuyển sang vùng biển mặn hơn (khối lượng riêng lớn hơn tàu chuẩn).',
        'The sub moves into saltier seawater (denser than the reference sea).'),
      q('Biển mặn hơn đẩy vỏ tàu mạnh hơn, nên cần thêm nước trong khoang để giữ tàu đứng yên.',
        'Saltier water pushes the hull harder, so the tanks need more water to keep it still.')),
    c1('b2', 'cargo', 2, 0.25,
      q('Tàu chở thêm một kiện hàng nặng đặt trong khoang người.',
        'The sub carries an extra heavy crate inside the crew cabin.'),
      q('Kiện hàng làm thân tàu đã nặng sẵn hơn, nên khoang dằn cần ít nước hơn để tổng cân nặng như cũ.',
        'The crate already makes the sub heavier, so the tanks need less water for the same total weight.')),
    c1('b3', 'fresher', 2, 0.25,
      q('Tàu đi vào vùng nước nhạt gần cửa sông (khối lượng riêng nhỏ hơn tàu chuẩn).',
        'The sub enters fresher water near a river mouth (less dense than the reference sea).'),
      q('Nước vùng này nhẹ hơn trên mỗi mét khối nên sức nâng yếu hơn, tàu chỉ cần ít nước dằn hơn.',
        'Water here is lighter per cubic metre, so upward lift is smaller and the tanks need less water.')),
    c1('b4', 'paint', 1, 0.5,
      q('Tàu được sơn lại bằng lớp sơn mới nặng đúng bằng lớp sơn cũ, cỡ vỏ như cũ.',
        'The hull is repainted with a new coat of the exact same weight and size.'),
      q('Cả cân nặng lẫn cỡ vỏ tàu đều giữ nguyên, nên lượng nước dằn cần có vẫn thế.',
        'Both total weight and outer hull size stay unchanged, so the needed water stays the same.')),
    c1('b5', 'deeper', 1, 0.5,
      q('Tàu lặn xuống sâu hơn trong cùng vùng biển (coi như vỏ không bị bóp nhỏ).',
        'The sub dives deeper in the same seawater (treating the hull as rigid).'),
      q('Độ mặn của nước và cỡ vỏ ngoài đều giữ nguyên nên sức nâng không đổi, lượng nước dằn vẫn thế.',
        'Water density and outer hull size stay unchanged, so upward lift and needed water stay the same.')),
    c1('b6', 'unload', 0, 0.78,
      q('Trước chuyến đi, thuỷ thủ để bớt đồ nặng lại trên bến.',
        'Before the trip, crew leave some heavy gear behind on the dock.'),
      q('Thân tàu nhẹ đi so với tàu chuẩn trong khi cỡ vỏ giữ nguyên, nên khoang cần nhiều nước hơn.',
        'The sub is lighter than the reference while its hull size stays fixed, so it needs more water.'))
  ];

  /* ---------- Game 2: What does this sign tell you? ---------- */
  /* Answer places: [2, 0, 0, 1, 1, 2] with A = 0, B = 1, C = 2. Rhythm-proof for NEED = 4. */
  function c2(id, kind, answer, opts, ask, why) {
    return { id: id, game: 'signs', kind: kind, opts: opts, answer: answer, ask: ask, why: why };
  }
  var SIGN_CASES = [
    c2('s1', 'bubbles', 2,
      [
        q('A. Quạt đang thổi khô khoang', 'A. Blowers are drying the tanks'),
        q('B. Vỏ thép bị nứt ở trên nóc', 'B. The steel hull cracked on top'),
        q('C. Van nóc mở cho khí thoát ra', 'C. Top vents opened to let air out')
      ],
      q('Cột bọt khí phụt lên từ nóc tàu lúc tàu bắt đầu lặn.',
        'A column of air bubbles bursts from the top as the sub starts diving.'),
      q('Lúc bắt đầu lặn, van trên nóc khoang dằn mở để không khí trong khoang thoát lên mặt biển.',
        'At the start of a dive, top vents open so air inside the ballast tanks escapes upward.')),
    c2('s2', 'jet', 0,
      [
        q('A. Khí nén đang ép nước ra ngoài', 'A. Compressed air pushes water out'),
        q('B. Van nóc vừa mở để tàu lặn sâu', 'B. Top vents opened to dive deeper'),
        q('C. Tàu đang hút thêm nước vào khoang', 'C. The sub is pulling more water in')
      ],
      q('Nước phun mạnh ra ngoài từ các lỗ ở đáy khoang dằn.',
        'Water jets outward from the holes at the bottom of the ballast tanks.'),
      q('Khi van nóc đóng và khí nén thổi vào khoang, khí ép nước thoát ra qua các lỗ đáy.',
        'With top vents shut, compressed air blown into the tanks forces water out the bottom holes.')),
    c2('s3', 'steady', 0,
      [
        q('A. Trọng lượng tàu bằng lực đẩy', 'A. Ship weight matches buoyant force'),
        q('B. Khoang dằn lúc này đã rỗng hẳn', 'B. Ballast tanks are totally empty'),
        q('C. Lực đẩy lớn hơn trọng lượng tàu', 'C. Buoyant force exceeds ship weight')
      ],
      q('Tàu lặn kín, tắt động cơ mà kim đồng hồ độ sâu đứng yên một chỗ.',
        'Submerged with engines off, the depth gauge needle stays completely still.'),
      q('Độ sâu giữ nguyên khi tắt máy cho thấy tổng trọng lượng tàu đang cân bằng với lực đẩy.',
        'Holding a steady depth with engines off shows total ship weight equals buoyant force.')),
    c2('s4', 'sinking', 1,
      [
        q('A. Trọng lượng nhỏ hơn lực đẩy', 'A. Weight is less than buoyant force'),
        q('B. Trọng lượng lớn hơn lực đẩy', 'B. Weight is greater than buoyant force'),
        q('C. Khoang dằn không còn giọt nước nào', 'C. No water is left in the tanks')
      ],
      q('Tàu đang lặn, tắt động cơ mà kim đồng hồ độ sâu cứ tăng dần.',
        'Submerged with engines off, the depth gauge needle keeps climbing.'),
      q('Kim độ sâu tăng nghĩa là tàu đang tụt xuống sâu hơn vì tổng trọng lượng lớn hơn lực đẩy.',
        'A climbing depth needle means the sub is sinking deeper because weight exceeds buoyant force.')),
    c2('s5', 'blower', 1,
      [
        q('A. Quạt đang hút nước biển vào khoang', 'A. Blowers are pulling seawater in'),
        q('B. Quạt thổi nốt phần nước còn lại', 'B. Blowers clear the remaining water'),
        q('C. Quạt đẩy cả thân tàu bay lên trời', 'C. Blowers lift the hull into the air')
      ],
      q('Tàu vừa lên hẳn mặt biển mà vẫn nghe tiếng quạt thổi từ khoang dằn.',
        'Just after reaching the surface, a blower sound comes from the ballast tanks.'),
      q('Khi tàu đã ở mặt biển, quạt áp suất thấp thổi nốt nước còn sót để đỡ tốn khí nén.',
        'Once at the surface, low-pressure blowers push out remaining water to save compressed air.')),
    c2('s6', 'tilt', 2,
      [
        q('A. Lực đẩy lên cả thân tàu giảm mạnh', 'A. Total buoyant force dropped sharply'),
        q('B. Tổng trọng lượng cả tàu tăng lên', 'B. Total weight of the sub increased'),
        q('C. Trọng lượng dồn lệch về phía mũi', 'C. Weight shifted toward the nose')
      ],
      q('Mũi tàu chúi xuống sau khi nhiều người cùng đi về phía mũi.',
        'The submarine’s nose dips down after many crew walk toward the bow.'),
      q('Mọi người vẫn ở trong tàu nên tổng cân nặng không đổi, chỉ là phần nặng dồn về phía mũi.',
        'Everyone is still aboard so total weight is unchanged; weight simply shifted toward the bow.'))
  ];

  var GAMES = [
    {
      id: 'ballast', task: 'p8sm-t1',
      name: q('Cần nhiều nước hơn hay ít hơn?', 'Need more water or less?'),
      rule: q('Mỗi câu là mô hình giả sử đổi đúng một thứ so với tàu chuẩn đang lơ lửng ở biển. Đoán xem khoang dằn cần nhiều nước hơn, vẫn thế, hay ít hơn.',
        'Each case is a made-up model changing just one thing from a hovering reference sub. Guess if the tanks need more water, the same, or less.'),
      cases: BALLAST_CASES
    },
    {
      id: 'signs', task: 'p8sm-t2',
      name: q('Dấu này nói gì?', 'What does this sign tell you?'),
      rule: q('Nhìn hình dấu hiệu trên tàu ngầm (giả sử) rồi chọn ý A, B hoặc C đúng nhất. Kết quả chỉ hiện sau khi con đoán.',
        'Look at the sign on this made-up submarine and pick A, B or C. The result appears only after your guess.'),
      cases: SIGN_CASES
    }
  ];
  var NEED = 4;

  function gauge(cx, cy, r, deg, color) {
    var tip = KL.svg.onCircle(cx, cy, r - 8, deg);
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>' +
      path('M' + cx + ',' + cy + ' L' + tip.x + ',' + tip.y, color || RED, 4, ' stroke-linecap="round"') +
      '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="' + LINE + '"/>';
  }

  function drawBallast(c, done) {
    var seaCol = c.kind === 'saltier' ? SALT : c.kind === 'fresher' ? FRESH : SEA;
    var hullCol = c.kind === 'paint' ? PAINT : HULL;
    var cargo = c.kind === 'cargo' ? 2 : 0;
    var subY = c.kind === 'deeper' ? 156 : 128;
    var s = sea(12, 34, 180, 160, SEA, SURF) +
      sea(208, 34, 180, 160, seaCol, SURF) +
      path('M200,12 V198', '#cbd5e1', 2);
    /* Left: reference sub hovering at sea (fill = 0.5) */
    s += sub(102, 128, { w: 126, h: 46, fill: 0.5, cargo: c.kind === 'unload' ? 2 : 0 });
    /* Right: changed model sub */
    if (!done) {
      s += sub(298, subY, { w: 126, h: 46, fill: 0, hull: hullCol, cargo: cargo });
      s += KL.svg.t(298, 68, '?', '?', { size: 30, weight: 800, fill: RED });
    } else {
      s += '<g class="found" data-fill="' + r1(c.fillAfter) + '">';
      s += sub(298, subY, { w: 126, h: 46, fill: c.fillAfter, hull: hullCol, cargo: cargo });
      if (c.answer === 0) s += KL.svg.arrow(298, 44, 298, 72, BLUE, 5);
      else if (c.answer === 2) s += KL.svg.arrow(298, 72, 298, 44, GREEN, 5);
      s += '</g>';
    }
    s += KL.svg.t(102, 224, 'tàu chuẩn', 'reference', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(298, 224, 'tàu đổi', 'changed', { size: 22, weight: 700, fill: INK });
    return s;
  }

  function drawSigns(c, done) {
    var s = sea(12, 54, 376, 144, SEA, SURF);
    if (c.kind === 'bubbles') {
      s += sub(200, 102, { w: 156, h: 52, fill: 0.3, vent: 'open' });
      s += bubbles(156, 68, 3, 13) + bubbles(244, 68, 3, 13);
    } else if (c.kind === 'jet') {
      s += sub(200, 106, { w: 156, h: 52, fill: 0.45, vent: 'closed' });
      s += KL.svg.arrow(156, 138, 156, 182, BLUE, 5) + KL.svg.arrow(244, 138, 244, 182, BLUE, 5);
    } else if (c.kind === 'steady') {
      s += sub(144, 128, { w: 146, h: 48, fill: 0.5 });
      s += gauge(318, 126, 36, 90, GREEN);
    } else if (c.kind === 'sinking') {
      s += sub(144, 136, { w: 146, h: 48, fill: 0.8 });
      s += gauge(318, 126, 36, 145, RED);
      s += KL.svg.arrow(366, 96, 366, 156, RED, 5);
    } else if (c.kind === 'blower') {
      s += sub(200, 74, { w: 156, h: 52, fill: 0.15, vent: 'closed' });
      s += KL.svg.arrow(156, 108, 156, 144, SURF, 4) + KL.svg.arrow(244, 108, 244, 144, SURF, 4);
      s += path('M102,38 Q112,26 122,38 M92,28 Q112,12 132,28', BLUE, 3, ' stroke-linecap="round"');
    } else if (c.kind === 'tilt') {
      s += sub(200, 128, { w: 156, h: 50, fill: 0.5, tilt: 12 });
    }
    if (!done) {
      s += KL.svg.t(200, 232, '?', '?', { size: 32, weight: 800, fill: RED });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + letter + '">';
      s += rect(170, 206, 60, 42, '#dcfce7', GREEN, 3, 10);
      s += KL.svg.t(200, 235, letter, letter, { size: 24, weight: 800, fill: GREEN });
      s += '</g>';
    }
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    return s + (c.game === 'ballast' ? drawBallast(c, done) : drawSigns(c, done));
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-submarine-w', '.p8sm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8sm .wk-seg{flex-wrap:wrap}.p8sm .wk-seg button{min-height:46px;min-width:48px}.p8sm .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8sm'), redraw = [];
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

    var pic = KL.svg.create(400, 256, {
      alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Picture for the chosen case. The result shows only after your guess.')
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
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, BALLAST_CASES: BALLAST_CASES, SIGN_CASES: SIGN_CASES, GAMES: GAMES, NEED: NEED,
    draw: { path: path, rect: rect, sea: sea, bubbles: bubbles, sub: sub }
  };
  KL.registerWidget('p8-submarine/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
