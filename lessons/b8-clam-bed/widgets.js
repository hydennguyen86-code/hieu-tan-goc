/* Widget for b8-clam-bed: (1) whether a made-up change to a baseline clam bed
 * (100 clams per m², standard mesh, 20% adults left) leaves more, about the same, or fewer clams in 3 years;
 * (2) what six observations on a clam bed tell you (Option A, B, or C).
 * Every guess comes before its result; only the first guess counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m²|%|con|năm|tuần|giờ|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m²|%|clams?|years?|weeks?|hours?|cases?|times?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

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

  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    GREEN = '#15803d', RED = '#dc2626', SAND = '#fde68a', WATER = '#bae6fd',
    SHELL = '#fef3c7', RIDGE = '#92400e', LARVA = '#2563eb';

  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + '/>';
  }
  function clam(cx, cy, sc) {
    var w = Math.round(13 * sc), h = Math.round(10 * sc);
    return '<path d="M' + cx + ',' + (cy - h) + ' Q' + (cx + w) + ',' + (cy - 2) + ' ' + (cx + Math.round(w * 0.7)) + ',' + (cy + h) +
      ' Q' + cx + ',' + (cy + Math.round(h * 1.25)) + ' ' + (cx - Math.round(w * 0.7)) + ',' + (cy + h) +
      ' Q' + (cx - w) + ',' + (cy - 2) + ' ' + cx + ',' + (cy - h) + ' Z" fill="' + SHELL + '" stroke="' + RIDGE + '" stroke-width="1.6"/>' +
      path('M' + (cx - Math.round(w * 0.45)) + ',' + (cy + 2) + ' Q' + cx + ',' + (cy + Math.round(h * 0.7)) + ' ' + (cx + Math.round(w * 0.45)) + ',' + (cy + 2), RIDGE, 1.2);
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

  function bedPic(kind) {
    var s = rect(18, 36, 168, 54, WATER, '#38bdf8', 1.2, 8) +
      rect(18, 86, 168, 72, SAND, '#ca8a04', 1.4, 8) +
      clam(60, 126, 1.0) + clam(108, 124, 1.0) + clam(148, 130, 0.7);
    if (kind === 'paintHut') {
      s += rect(126, 46, 40, 32, '#38bdf8', BLUE, 1.5, 4) +
        path('M120,48 L146,30 L172,48 Z', RIDGE, 1.6, ' fill="#f59e0b"');
    } else if (kind === 'tinyMesh') {
      s += rect(40, 40, 72, 42, '#ffffff', RIDGE, 2, 4) +
        path('M52,40 V82 M64,40 V82 M76,40 V82 M88,40 V82 M100,40 V82 M40,54 H112 M40,68 H112', SLATE, 1.2);
    } else if (kind === 'churnSand') {
      s += path('M34,88 Q64,66 94,88 Q124,66 154,88', '#b45309', 3) +
        dot(66, 68, 3, '#b45309') + dot(96, 62, 3, '#b45309') + dot(126, 68, 3, '#b45309');
    } else if (kind === 'leave40') {
      s += clam(82, 112, 1.0) + clam(132, 112, 1.0);
    } else if (kind === 'noTakeZone') {
      s += rect(108, 92, 68, 56, '#fef9c3', GREEN, 2, 6, ' stroke-dasharray="5 3"') +
        clam(128, 118, 1.0) + clam(156, 122, 1.0);
    } else {
      s += dot(148, 56, 12, '#ffffff', LINE) + path('M148,56 V48 M148,56 H155', BLUE, 2);
    }
    return s;
  }

  function miniIcon(cx, cy, kind) {
    if (kind === 'holes') return rect(cx - 12, cy - 4, 24, 12, SAND, '#ca8a04', 1.2, 3) + dot(cx - 4, cy + 1, 2.5, RIDGE) + dot(cx + 4, cy + 1, 2.5, RIDGE);
    if (kind === 'clear') return rect(cx - 12, cy - 6, 24, 14, WATER, '#0284c7', 1.4, 3);
    if (kind === 'rings') return clam(cx, cy, 0.9);
    if (kind === 'bird') return path('M' + (cx - 10) + ',' + (cy + 2) + ' Q' + (cx - 4) + ',' + (cy - 6) + ' ' + cx + ',' + (cy + 1) + ' Q' + (cx + 4) + ',' + (cy - 6) + ' ' + (cx + 10) + ',' + (cy + 2), INK, 2.2);
    if (kind === 'basket') return rect(cx - 11, cy - 6, 22, 14, '#ffffff', RIDGE, 1.6, 3) + path('M' + (cx - 11) + ',' + (cy + 1) + ' H' + (cx + 11) + ' M' + cx + ',' + (cy - 6) + ' V' + (cy + 8), SLATE, 1.2);
    if (kind === 'larva') return rect(cx - 12, cy - 6, 24, 14, WATER, '#38bdf8', 1.2, 3) + dot(cx - 4, cy, 2.5, LARVA) + dot(cx + 4, cy + 2, 2.5, LARVA);
    return dot(cx, cy, 8, '#cbd5e1', LINE);
  }

  /* ---------- Game 1: More or fewer clams in 3 years? Answer places: [1, 2, 2, 0, 0, 1] ---------- */
  var BED_OPTS = [
    q('Đông hơn', 'More'),
    q('Gần như vẫn thế', 'About the same'),
    q('Thưa hơn', 'Fewer')
  ];
  var BED_SHORT = [
    q('Đông hơn', 'More'),
    q('Vẫn thế', 'Unchanged'),
    q('Thưa hơn', 'Fewer')
  ];
  function g1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'bed', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: BED_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var BED_CASES = [
    g1Case('g1', 'paintHut', 'Sơn chòi canh', 'Paint hut', 1,
      q('Giả sử hợp tác xã sơn lại chòi canh trên bãi bằng màu sơn mới, cách bắt giữ nguyên. 3 năm sau nghêu đông hơn hay thưa hơn?',
        'Suppose the co-op repaints the beach watch hut while harvest rules stay unchanged. 3 years later: more or fewer clams?'),
      q('Giả sử vẫn quanh 100 con/m²: sơn lại chòi canh không đổi bãi cát hay lượng nghêu bắt.',
        'Supposed: stays near 100 clams/m²—painting the watch hut changes neither sand nor harvest.')),
    g1Case('g2', 'tinyMesh', 'Lưới mắt nhỏ', 'Tiny mesh', 2,
      q('Giả sử cả bãi đổi sang lưới mắt thật nhỏ nên bắt luôn cả nghêu con lẫn nghêu lớn. 3 năm sau nghêu đông hơn hay thưa hơn?',
        'Suppose everyone switches to very fine mesh that keeps tiny clams too. 3 years later: more or fewer clams?'),
      q('Giả sử tụt còn khoảng 35 con/m²: bãi mất nhiều nghêu non nên vài năm sau thưa hẳn.',
        'Supposed: drops to about 35 clams/m²—removing young clams leaves the bed sparse years later.')),
    g1Case('g3', 'churnSand', 'Thổi tung cát', 'Blow sand', 2,
      q('Giả sử dùng máy thổi tung lớp cát mặt bãi lên để gom nghêu cho thật nhanh. 3 năm sau nghêu đông hơn hay thưa hơn?',
        'Suppose machines blast the surface sand loose to collect clams faster. 3 years later: more or fewer clams?'),
      q('Giả sử tụt còn khoảng 30 con/m²: xới tung mặt bãi làm hư chỗ sống của nghêu trên cát.',
        'Supposed: drops to about 30 clams/m²—blasting the sand damages the habitat clams live in.')),
    g1Case('g4', 'leave40', 'Chừa lại 40%', 'Leave 40%', 0,
      q('Giả sử sau mỗi đợt bắt, tổ để lại 40% nghêu lớn trên bãi thay vì 20%. 3 năm sau nghêu đông hơn hay thưa hơn?',
        'Suppose harvesters leave 40% of adult clams instead of 20% after each harvest. 3 years later: more or fewer?'),
      q('Giả sử tăng lên khoảng 135 con/m²: còn nhiều nghêu lớn trên bãi hơn cho các mùa kế tiếp.',
        'Supposed: rises to about 135 clams/m²—more adult clams stay behind for future seasons.')),
    g1Case('g5', 'noTakeZone', 'Khu không bắt', 'No-take zone', 0,
      q('Giả sử khoanh thêm một khu không ai được bắt, giữ toàn nghêu bố mẹ ngay cạnh bãi. 3 năm sau nghêu đông hơn hay thưa hơn?',
        'Suppose the co-op sets aside a no-take zone full of adult clams beside the bed. 3 years later: more or fewer?'),
      q('Giả sử tăng lên khoảng 145 con/m²: khu cấm bắt bổ sung thêm nhiều nghêu mới cho vùng bãi.',
        'Supposed: rises to about 145 clams/m²—the protected zone supplies extra young clams to nearby sand.')),
    g1Case('g6', 'shiftMeeting', 'Dời giờ họp', 'Move meeting', 1,
      q('Giả sử tổ dời buổi họp chia phiếu từ buổi sáng sang buổi chiều, cỡ lưới và ngày bắt vẫn thế. 3 năm sau nghêu thế nào?',
        'Suppose the co-op moves its ticket meeting from morning to afternoon while rules stay equal. 3 years later?'),
      q('Giả sử vẫn quanh 100 con/m²: đổi giờ họp trên bờ không tác động tới quần thể nghêu ngoài bãi.',
        'Supposed: stays near 100 clams/m²—shifting a meeting time onshore does not affect the clam bed.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function g2Case(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    g2Case('s1', [
      ['clear', 'Chân chim để lại', 'Bird footprints'],
      ['bird', 'Hang của cua nhỏ', 'Tiny crab burrows'],
      ['holes', 'Hai ống nghêu vùi', 'Buried clam siphons']
    ], 2,
      q('Mặt cát lúc nước rút có từng cặp lỗ nhỏ sát nhau. Dấu này nói gì?',
        'At low tide, pairs of tiny holes dot the wet sand. What does this clue say?'),
      q('Nghêu đang vùi mình bên dưới cát, đó là chỗ hai ống hút và phun nước của nó.',
        'A clam lies buried underneath—those pairs mark its two water tubes.')),
    g2Case('s2', [
      ['clear', 'Nghêu lọc hạt đục', 'Clams filter bits'],
      ['holes', 'Hạt đục tự tan ra', 'Bits dissolved'],
      ['larva', 'Nước bớt mặn đi', 'Water less salty']
    ], 0,
      q('Thả nghêu vào thau nước biển đục, vài giờ sau nước trong hơn hẳn. Dấu này nói gì?',
        'Put clams in a basin of cloudy seawater and hours later it turns clearer. What does this clue say?'),
      q('Nghêu hút nước qua cơ thể và lọc bớt các hạt lơ lửng nhỏ trong nước.',
        'Clams draw seawater through and filter out tiny suspended particles.')),
    g2Case('s3', [
      ['rings', 'Vỏ lớn ra phía mép', 'Shell grows outward'],
      ['holes', 'Vỏ bị sóng bào mòn', 'Waves wore shell'],
      ['basket', 'Dấu lưới cào vào', 'Marks from the net']
    ], 0,
      q('Vỏ nghêu có nhiều vòng khía nối tiếp nhau từ gốc ra tới mép vỏ. Dấu này nói gì?',
        'Clam shells show neat ridges curving outward from hinge to rim. What does this clue say?'),
      q('Vỏ nghêu bồi thêm dần ra phía mép khi con nghêu lớn lên theo thời gian.',
        'The shell grows step by step toward the rim as the clam gets older.')),
    g2Case('s4', [
      ['holes', 'Bãi sắp hết nghêu', 'Bed is empty soon'],
      ['bird', 'Nhiều mồi, yên tĩnh', 'Rich food and calm'],
      ['clear', 'Nước bãi bị quá mặn', 'Water is too salty']
    ], 1,
      q('Chim di cư về kiếm ăn trên bãi nghêu rất đông vào mùa nước ròng. Dấu này nói gì?',
        'Migratory shorebirds gather in large numbers to feed on the tidal flats. What does this clue say?'),
      q('Bãi vẫn còn nhiều thức ăn tự nhiên và môi trường đủ yên tĩnh cho chim tìm đến.',
        'The tidal flat still holds rich natural food and stays quiet enough for birds.')),
    g2Case('s5', [
      ['rings', 'Bãi hết con nhỏ', 'No young left'],
      ['basket', 'Đã sàng thả con nhỏ', 'Small ones screened'],
      ['bird', 'Con nhỏ vùi sâu hơn', 'Small ones dug deep']
    ], 1,
      q('Đo cả rổ nghêu vừa bắt lên thấy con nào cũng dài trên 3 cm. Dấu này nói gì?',
        'Measuring a full harvest basket shows every clam is longer than 3 cm. What does this clue say?'),
      q('Người bắt đã dùng lưới sàng để những con nhỏ lọt trở lại xuống bãi cát.',
        'Harvesters screened the catch so smaller clams fell back onto the sand.')),
    g2Case('s6', [
      ['clear', 'Trứng chờ nước ấm', 'Eggs await warmth'],
      ['rings', 'Con non nằm rất sâu', 'Young lie very deep'],
      ['larva', 'Trôi nước, bám cát', 'Drift then settle']
    ], 2,
      q('Sau mùa nghêu nhả trứng phải vài tuần mới thấy nghêu con li ti trên cát. Dấu này nói gì?',
        'Weeks pass after spawning before tiny baby clams appear on the sand. What does this clue say?'),
      q('Có một giai đoạn ấu trùng trôi trong nước rồi mới rơi xuống bám vào đáy cát.',
        'Larvae drift in the water for a while before settling down into the sand.'))
  ];

  var GAMES = [
    {
      id: 'bed', task: 'b8nc-t1',
      name: q('Ba năm sau nghêu đông hơn hay thưa hơn?', 'More or fewer clams in three years?'),
      rule: q('Mọi ca đều giả sử, đổi một thứ so với bãi mẫu (100 con/m², lưới đúng cỡ, để lại 20% con lớn). Con đoán đông hay thưa hơn.',
        'All cases are supposed, changing one thing from baseline (100 clams/m², standard mesh, 20% adults left). Predict more or fewer.'),
      cases: BED_CASES
    },
    {
      id: 'sign', task: 'b8nc-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc từng dấu hiệu quan sát trên bãi nghêu rồi chọn một trong ba ý A, B, C.',
        'Read each observation on the clam beds, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawBed(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += bedPic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'more' : c.answer === 1 ? 'same' : 'less';
      var barW = c.answer === 0 ? 140 : c.answer === 1 ? 82 : 34;
      var barCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
      var cnt = c.answer === 0 ? 5 : c.answer === 1 ? 3 : 1;
      s += '<g class="found" data-state="' + st + '">';
      for (var k = 0; k < cnt; k++) {
        s += clam(238 + k * 28, 72 + (k % 2) * 18, 0.85);
      }
      s += rect(226, 126, 148, 26, '#ffffff', SLATE, 2, 6) +
        rect(226, 126, barW, 26, barCol, null, 0, 6, ' class="nc-bar"');
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Đông / thưa?', 'More / fewer?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = BED_SHORT[c.answer];
      var rCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawSign(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (8 + 88 * c.answer) + '" width="388" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 52 + 88 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += KL.svg.t(22, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        miniIcon(62, yc, row[0]) +
        KL.svg.t(219, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(372, yc) : crossMark(372, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'bed' ? drawBed(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-clam-bed-w', '.b8nc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8nc .wk-seg{flex-wrap:wrap}.b8nc .wk-seg button{min-height:46px;min-width:48px}.b8nc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8nc'), redraw = [];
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
        var t = ['I', 'II', 'III', 'IV', 'V', 'VI'][i] + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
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
      pic.setAttribute('viewBox', c.game === 'bed' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, BED_CASES: BED_CASES, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED
  };
  KL.registerWidget('b8-clam-bed/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
