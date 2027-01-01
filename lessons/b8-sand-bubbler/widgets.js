/* Widget: b8-sand-bubbler/lab — hai trò đoán trước cho bài Dã tràng xe cát.
 * Trò 1: Một giờ làm được mấy viên? (mẫu giả sử: 1 giờ nước ròng làm 300 viên).
 * Trò 2: Phần nào đang làm việc? (A = hai cái càng, B = cái miệng, C = các chân).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', BROWN = '#92400e',
    DARK_BROWN = '#78350f', SAND = '#fef3c7', BALL = '#d97706', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155', WATER = '#60a5fa',
    ORANGE = '#f97316';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (viên|giờ|phút|cm|g|lần|con|ô|ngày|đêm|người|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (balls?|hours?|h|min|minutes?|cm|g|times?|crabs?|plots?|days?|nights?|people|cases?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, hh, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="' + (rx || 6) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"/>';
  }

  /* Con dã tràng: cua tròn nhỏ màu cát nâu, hai càng và các chân mảnh */
  function crab(cx, cy, sc, hi) {
    var k = sc || 1;
    var clawCol = hi === 'claw' ? RED : BROWN;
    var legCol = hi === 'leg' ? RED : DARK_BROWN;
    var mouthCol = hi === 'mouth' ? RED : '#fef3c7';
    var r = Math.round(13 * k);
    var legs =
      path('M' + (cx - r) + ',' + (cy - 2) + ' L' + (cx - r - 12 * k) + ',' + (cy - 8 * k), legCol, 2.5 * k) +
      path('M' + (cx - r) + ',' + (cy + 3) + ' L' + (cx - r - 13 * k) + ',' + (cy + 4 * k), legCol, 2.5 * k) +
      path('M' + (cx - r + 2) + ',' + (cy + 8 * k) + ' L' + (cx - r - 10 * k) + ',' + (cy + 14 * k), legCol, 2.5 * k) +
      path('M' + (cx + r) + ',' + (cy - 2) + ' L' + (cx + r + 12 * k) + ',' + (cy - 8 * k), legCol, 2.5 * k) +
      path('M' + (cx + r) + ',' + (cy + 3) + ' L' + (cx + r + 13 * k) + ',' + (cy + 4 * k), legCol, 2.5 * k) +
      path('M' + (cx + r - 2) + ',' + (cy + 8 * k) + ' L' + (cx + r + 10 * k) + ',' + (cy + 14 * k), legCol, 2.5 * k);
    var claws =
      path('M' + (cx - 8 * k) + ',' + (cy - r + 2) + ' Q' + (cx - 18 * k) + ',' + (cy - r - 12 * k) + ' ' + (cx - 6 * k) + ',' + (cy - r - 14 * k), clawCol, 3.2 * k) +
      path('M' + (cx + 8 * k) + ',' + (cy - r + 2) + ' Q' + (cx + 18 * k) + ',' + (cy - r - 12 * k) + ' ' + (cx + 6 * k) + ',' + (cy - r - 14 * k), clawCol, 3.2 * k);
    var body = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + Math.round(14 * k) + '" ry="' + Math.round(11 * k) + '" fill="#d97706" stroke="' + DARK_BROWN + '" stroke-width="2"/>';
    var eyes = dot(cx - 5 * k, cy - 8 * k, 2.2 * k, INK) + dot(cx + 5 * k, cy - 8 * k, 2.2 * k, INK);
    var mouth = '<ellipse cx="' + cx + '" cy="' + (cy - 3 * k) + '" rx="' + Math.round(4.5 * k) + '" ry="' + Math.round(2.5 * k) + '" fill="' + mouthCol + '" stroke="' + DARK_BROWN + '" stroke-width="1.2"/>';
    return legs + claws + body + eyes + mouth;
  }

  /* Hang lỗ tròn nâu đậm + các viên cát vàng nâu toả tia */
  function burrow(cx, cy, rays) {
    var out = dot(cx, cy, 7.5, DARK_BROWN, '#451a03', 1.8);
    var n = rays || 6;
    for (var i = 0; i < n; i++) {
      var ang = (Math.PI * 2 * i) / n;
      for (var d = 15; d <= 33; d += 9) {
        out += dot(Math.round(cx + Math.cos(ang) * d), Math.round(cy + Math.sin(ang) * d), 3, BALL, BROWN, 0.8);
      }
    }
    return out;
  }

  /* Bãi cát vàng nhạt + dải nước biển xanh dương */
  function beach(x, y, w, hh, tideH) {
    var th = tideH || 0;
    var s = rect(x, y, w, hh, SAND, BROWN, 1.5, 8);
    if (th > 0) s += rect(x, y, w, th, WATER, BLUE, 1.5, 6);
    return s;
  }

  /* Chấm xanh lá vụn thức ăn */
  function specks(pts) {
    return pts.map(function (p) { return dot(p[0], p[1], 3, '#16a34a'); }).join('');
  }

  function frame(left, right, capVi, capEn, col) {
    return card(
      rect(10, 16, 210, 148, SAND, BROWN, 2, 10) + left +
      right +
      lab(200, 198, capVi, capEn, col || BLUE),
      238
    );
  }
  function mystery() {
    return rect(228, 32, 168, 116, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
      same(312, 104, '?', RED, 40);
  }
  function resultBox(vi, en, col, fill) {
    return rect(228, 48, 168, 84, fill || '#eff6ff', col || BLUE, 2.5, 12, ' class="found"') +
      lab(312, 82, vi, en, col || BLUE);
  }

  var NEED = 4;
  var GAMES = [
    {
      name: q('Một giờ làm được mấy viên?', 'How many balls in one hour?'),
      picks: [
        q('Ít hơn 300 viên', 'Less than 300 balls'),
        q('Gần như vẫn thế', 'About the same'),
        q('Nhiều hơn 300 viên', 'More than 300 balls')
      ],
      cases: [
        {
          label: q('Đổi màu dù trên bờ', 'Beach umbrella colour'),
          answer: 1,
          why: q('Vẫn cỡ 300 viên: màu cây dù ở xa trên bờ không đổi lượng thức ăn hay nhịp ăn của cua.', 'Still about 300 balls: a faraway umbrella’s colour changes neither food nor feeding pace.'),
          before: frame(
            burrow(76, 118, 5) + crab(76, 118, 0.7) +
            path('M162,74 V134', LINE, 3) + path('M134,74 Q162,42 190,74 Z', BLUE, 2, '#93c5fd'),
            mystery(), 'đổi màu dù ở xa trên bờ', 'faraway umbrella colour', BLUE
          ),
          after: frame(
            burrow(76, 118, 5) + crab(76, 118, 0.7) +
            path('M162,74 V134', LINE, 3) + path('M134,74 Q162,42 190,74 Z', BLUE, 2, '#93c5fd'),
            resultBox('cỡ 300', 'about 300', BLUE, '#eff6ff'), 'màu dù xa không đổi gì', 'umbrella colour has no role', BLUE
          )
        },
        {
          label: q('Mưa to suốt nửa giờ', 'Heavy rain half hour'),
          answer: 0,
          why: q('Ít hơn 300 viên (giả sử cỡ 150 viên): mưa lớn đập cát làm cua phải chui trốn, ăn ít giờ hơn.', 'Less than 300 balls (suppose 150 balls): heavy rain sends the crab inside, cutting feeding time.'),
          before: frame(
            path('M58,56 Q72,38 96,46 Q116,32 142,46 Q162,44 166,58 Z', SLATE, 2, '#cbd5e1') +
            path('M72,66 L66,90 M96,66 L90,90 M120,66 L114,90 M144,66 L138,90', BLUE, 2.5) +
            burrow(115, 132, 4),
            mystery(), 'mưa to suốt nửa giờ', 'heavy rain for half hour', RED
          ),
          after: frame(
            path('M58,56 Q72,38 96,46 Q116,32 142,46 Q162,44 166,58 Z', SLATE, 2, '#cbd5e1') +
            path('M72,66 L66,90 M96,66 L90,90 M120,66 L114,90 M144,66 L138,90', BLUE, 2.5) +
            burrow(115, 132, 4),
            resultBox('cỡ 150', 'about 150', RED, '#fef2f2'), 'mưa làm cua rút vô hang', 'rain cuts feeding time', RED
          )
        },
        {
          label: q('Chim sà xuống liên tục', 'Birds swoop often'),
          answer: 0,
          why: q('Ít hơn 300 viên (giả sử cỡ 120 viên): chim sà liên tục làm cua cứ phải nấp, sàng cát ít hơn.', 'Less than 300 balls (suppose 120 balls): swooping birds make the crab hide often, rolling less.'),
          before: frame(
            path('M64,54 Q84,38 100,54 Q116,38 136,54', INK, 3) +
            path('M124,72 Q140,60 154,72 Q168,60 184,72', INK, 2.5) +
            burrow(115, 128, 4) + crab(115, 128, 0.7),
            mystery(), 'chim sà xuống liên tục', 'birds swoop repeatedly', RED
          ),
          after: frame(
            path('M64,54 Q84,38 100,54 Q116,38 136,54', INK, 3) +
            path('M124,72 Q140,60 154,72 Q168,60 184,72', INK, 2.5) +
            burrow(115, 128, 4) + crab(115, 128, 0.7),
            resultBox('cỡ 120', 'about 120', RED, '#fef2f2'), 'bị gián đoạn nên ít viên', 'hiding often lowers count', RED
          )
        },
        {
          label: q('Đếm trong hai giờ', 'Count over two hours'),
          answer: 2,
          why: q('Nhiều hơn 300 viên (giả sử cỡ 600 viên): thời gian ăn gấp đôi nên số viên cát tăng gần gấp đôi.', 'More than 300 balls (suppose 600 balls): twice the feeding time yields nearly twice as many balls.'),
          before: frame(
            dot(80, 92, 26, '#ffffff', BLUE, 2.5) + path('M80,92 V74 M80,92 L94,92', BLUE, 2.5) +
            dot(154, 92, 26, '#ffffff', BLUE, 2.5) + path('M154,92 V74 M154,92 L168,92', BLUE, 2.5),
            mystery(), 'đếm suốt hai giờ liên tục', 'count over two full hours', GREEN
          ),
          after: frame(
            dot(80, 92, 26, '#ffffff', BLUE, 2.5) + path('M80,92 V74 M80,92 L94,92', BLUE, 2.5) +
            dot(154, 92, 26, '#ffffff', BLUE, 2.5) + path('M154,92 V74 M154,92 L168,92', BLUE, 2.5),
            resultBox('cỡ 600', 'about 600', GREEN, '#f0fdf4'), 'gấp đôi giờ, nhiều viên', 'double time, more balls', GREEN
          )
        },
        {
          label: q('Cát nhiều vụn thức ăn', 'Richer food in sand'),
          answer: 2,
          why: q('Nhiều hơn 300 viên (giả sử cỡ 420 viên): cát giàu vụn thức ăn làm cua sàng tích cực hơn.', 'More than 300 balls (suppose 420 balls): richer organic food keeps the crab sifting faster.'),
          before: frame(
            burrow(115, 96, 6) + crab(115, 96, 0.75) +
            specks([[40, 48], [62, 62], [166, 52], [186, 74], [48, 134], [178, 136], [92, 42], [140, 144]]),
            mystery(), 'mặt cát giàu vụn thức ăn', 'sand rich in food specks', GREEN
          ),
          after: frame(
            burrow(115, 96, 6) + crab(115, 96, 0.75) +
            specks([[40, 48], [62, 62], [166, 52], [186, 74], [48, 134], [178, 136], [92, 42], [140, 144]]),
            resultBox('cỡ 420', 'about 420', GREEN, '#f0fdf4'), 'nhiều thức ăn, sàng nhiều', 'more food, more balls', GREEN
          )
        },
        {
          label: q('Sơn lại bảng tên bãi', 'Repaint beach sign'),
          answer: 1,
          why: q('Vẫn cỡ 300 viên: sơn lại tấm bảng trên bờ không tác động tới cát hay con dã tràng.', 'Still about 300 balls: repainting a sign onshore does not affect the sand or crab.'),
          before: frame(
            burrow(76, 114, 5) + crab(76, 114, 0.7) +
            path('M162,90 V138', LINE, 3) + rect(134, 56, 56, 34, '#fde68a', AMBER, 2, 4),
            mystery(), 'sơn lại bảng tên trên bờ', 'repaint the shore sign', BLUE
          ),
          after: frame(
            burrow(76, 114, 5) + crab(76, 114, 0.7) +
            path('M162,90 V138', LINE, 3) + rect(134, 56, 56, 34, '#fde68a', AMBER, 2, 4),
            resultBox('cỡ 300', 'about 300', BLUE, '#eff6ff'), 'bảng tên không đổi số viên', 'sign paint changes nothing', BLUE
          )
        }
      ]
    },
    {
      name: q('Phần nào đang làm việc?', 'Which body part is working?'),
      picks: [
        q('A · Hai cái càng', 'A · Two claws'),
        q('B · Cái miệng', 'B · The mouth'),
        q('C · Các chân', 'C · The legs')
      ],
      cases: [
        {
          label: q('Kẹp lấy lớp cát mặt', 'Scoops surface sand'),
          answer: 0,
          why: q('Hai cái càng kẹp lấy từng nhúm cát trên mặt bãi rồi đưa lên.', 'The two claws pinch and scoop bits of surface sand.'),
          before: frame(
            crab(115, 96, 1.35) + dot(104, 62, 4, BALL, BROWN, 1) + dot(126, 62, 4, BALL, BROWN, 1),
            mystery(), 'kẹp lấy lớp cát trên mặt', 'scoops surface sand bits', BLUE
          ),
          after: frame(
            crab(115, 96, 1.35, 'claw') + dot(104, 62, 4, BALL, BROWN, 1) + dot(126, 62, 4, BALL, BROWN, 1),
            resultBox('A · Càng', 'A · Claws', BLUE, '#eff6ff'), 'hai càng kẹp lớp cát mặt', 'claws pinch surface sand', BLUE
          )
        },
        {
          label: q('Chạy nhanh về hang', 'Sprints to burrow'),
          answer: 2,
          why: q('Các chân mảnh giúp dã tràng chạy thật nhanh ngang bãi cát về hang.', 'The slender legs carry the crab swiftly back to its burrow.'),
          before: frame(
            crab(84, 96, 1.1) + S.arrow(122, 96, 160, 96, ORANGE, 3.5) + dot(180, 96, 11, DARK_BROWN),
            mystery(), 'chạy thật nhanh về hang', 'runs swiftly to burrow', AMBER
          ),
          after: frame(
            crab(84, 96, 1.1, 'leg') + S.arrow(122, 96, 160, 96, ORANGE, 3.5) + dot(180, 96, 11, DARK_BROWN),
            resultBox('C · Chân', 'C · Legs', AMBER, '#fff7ed'), 'các chân chạy nhanh về hang', 'legs dash back to burrow', AMBER
          )
        },
        {
          label: q('Hút nước từ cát ướt', 'Draws water from sand'),
          answer: 2,
          why: q('Lớp lông nhỏ ở các chân giúp hút nước từ cát ẩm để giữ trong người.', 'Fine hairs on the legs draw water up from damp sand.'),
          before: frame(
            crab(115, 86, 1.25) + rect(24, 122, 182, 26, '#bae6fd', BLUE, 1.5, 4) +
            S.arrow(82, 124, 82, 104, BLUE, 3) + S.arrow(148, 124, 148, 104, BLUE, 3),
            mystery(), 'lông hút nước từ cát ẩm', 'hairs pull water from sand', AMBER
          ),
          after: frame(
            crab(115, 86, 1.25, 'leg') + rect(24, 122, 182, 26, '#bae6fd', BLUE, 1.5, 4) +
            S.arrow(82, 124, 82, 104, BLUE, 3) + S.arrow(148, 124, 148, 104, BLUE, 3),
            resultBox('C · Chân', 'C · Legs', AMBER, '#fff7ed'), 'lông ở chân hút nước ẩm', 'leg hairs draw damp water', AMBER
          )
        },
        {
          label: q('Tách vụn ăn khỏi cát', 'Sorts food from sand'),
          answer: 1,
          why: q('Cái miệng tách riêng vụn thức ăn nhỏ li ti khỏi các hạt cát.', 'The mouthparts separate tiny organic food specks from sand grains.'),
          before: frame(
            crab(115, 98, 1.35) + specks([[104, 72], [116, 68], [126, 74]]) + dot(115, 54, 4, BALL),
            mystery(), 'tách vụn thức ăn khỏi cát', 'separates food from sand', GREEN
          ),
          after: frame(
            crab(115, 98, 1.35, 'mouth') + specks([[104, 72], [116, 68], [126, 74]]) + dot(115, 54, 4, BALL),
            resultBox('B · Miệng', 'B · Mouth', GREEN, '#f0fdf4'), 'miệng giữ lại vụn thức ăn', 'mouth keeps food specks', GREEN
          )
        },
        {
          label: q('Trộn cát với nước', 'Mixes sand and water'),
          answer: 1,
          why: q('Cái miệng trộn cát với nước giữ sẵn để sàng lấy phần ăn được.', 'The mouth mixes sand with stored water to sift out food.'),
          before: frame(
            crab(115, 98, 1.35) + dot(106, 68, 3.5, WATER) + dot(124, 68, 3.5, WATER) + dot(115, 62, 3.5, BALL),
            mystery(), 'trộn cát với nước để sàng', 'mixes sand and water', GREEN
          ),
          after: frame(
            crab(115, 98, 1.35, 'mouth') + dot(106, 68, 3.5, WATER) + dot(124, 68, 3.5, WATER) + dot(115, 62, 3.5, BALL),
            resultBox('B · Miệng', 'B · Mouth', GREEN, '#f0fdf4'), 'miệng trộn nước để sàng', 'mouth sifts with water', GREEN
          )
        },
        {
          label: q('Luân phiên đưa cát lên', 'Lifts sand in turns'),
          answer: 0,
          why: q('Hai cái càng thay phiên nhau liên tục đưa cát từ mặt bãi lên.', 'The two claws take rapid turns lifting sand up from the beach.'),
          before: frame(
            crab(115, 102, 1.3) + S.arrow(92, 90, 92, 56, BLUE, 3) + S.arrow(138, 90, 138, 56, BLUE, 3),
            mystery(), 'thay phiên đưa cát lên cao', 'lifts sand up in turns', BLUE
          ),
          after: frame(
            crab(115, 102, 1.3, 'claw') + S.arrow(92, 90, 92, 56, BLUE, 3) + S.arrow(138, 90, 138, 56, BLUE, 3),
            resultBox('A · Càng', 'A · Claws', BLUE, '#eff6ff'), 'hai càng đưa cát lên đều', 'both claws lift sand up', BLUE
          )
        }
      ]
    }
  ];

  function marks(done, lock, n) {
    var out = [];
    for (var i = 0; i < n; i++) out.push(done[i] ? 'done' : lock[i] ? 'lock' : 'open');
    return out;
  }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    var st = {
      mode: 0, idx: [0, 0], seen: [{}, {}], done: [{}, {}], lock: [{}, {}],
      note: [null, null], taskDone: [false, false]
    };
    var TASK_IDS = ['b8tt-t1', 'b8tt-t2'];

    var modeRow = h('div.wk-seg', { 'data-role': 'mode' });
    var caseRow = h('div.wk-seg', { 'data-role': 'case' });
    var pickRow = h('div.wk-seg', { 'data-role': 'pick' });
    var pic = h('div', { 'data-role': 'picture' });
    var msg = h('p.wk-msg', { 'data-role': 'msg' });

    var modeBtns = GAMES.map(function (g, i) {
      var b = h('button', { type: 'button', 'data-value': String(i) },
        [h('span.vi', null, [g.name.vi]), h('span.en', null, [g.name.en])]);
      b.addEventListener('click', function () { st.mode = i; render(); });
      modeRow.appendChild(b);
      return b;
    });

    var caseBtns = GAMES[0].cases.map(function (_, i) {
      var b = h('button', { type: 'button', 'data-value': String(i) },
        [h('span.vi', null, ['']), h('span.en', null, [''])]);
      b.addEventListener('click', function () {
        st.idx[st.mode] = i;
        st.note[st.mode] = null;
        render();
      });
      caseRow.appendChild(b);
      return b;
    });

    var pickBtns = GAMES[0].picks.map(function (_, i) {
      var b = h('button', { type: 'button', 'data-value': String(i) },
        [h('span.vi', null, ['']), h('span.en', null, [''])]);
      b.addEventListener('click', function () { onPick(i); });
      pickRow.appendChild(b);
      return b;
    });

    function onPick(p) {
      var m = st.mode, g = GAMES[m], id = st.idx[m], c = g.cases[id];
      var done = st.done[m], lock = st.lock[m], seen = st.seen[m];
      if (done[id]) {
        st.note[m] = q('Câu này đã tính xong. Con chọn câu khác.', 'This case is already counted. Pick another case.');
        render();
        return;
      }
      if (lock[id]) {
        st.note[m] = q('Câu này đã hiện kết quả nên đang khoá; con làm một câu khác rồi quay lại.', 'This case already showed the result and is locked; try another case first.');
        render();
        return;
      }
      seen[id] = true;
      var unlocked = false;
      if (p === c.answer) {
        Object.keys(lock).forEach(function (k) {
          if (String(k) !== String(id) && lock[k]) {
            delete lock[k];
            delete seen[k];
            unlocked = true;
          }
        });
        done[id] = true;
        var cnt = Object.keys(done).length;
        if (cnt >= NEED && !st.taskDone[m]) {
          st.taskDone[m] = true;
          if (ctx && ctx.done) ctx.done(TASK_IDS[m]);
          else if (ctx && ctx.completeTask) ctx.completeTask(TASK_IDS[m]);
        }
        st.note[m] = q(
          'Khớp ngay lần đầu (' + cnt + '/' + NEED + '): ' + c.why.vi + (unlocked ? ' Câu khoá trước đã mở lại.' : ''),
          'First-try match (' + cnt + '/' + NEED + '): ' + c.why.en + (unlocked ? ' Earlier locked case reopened.' : '')
        );
      } else {
        lock[id] = true;
        var openCount = g.cases.filter(function (_, k) { return !done[k] && !lock[k]; }).length;
        if (openCount === 0) {
          g.cases.forEach(function (_, k) { if (lock[k]) { delete lock[k]; delete seen[k]; } });
          seen[id] = true;
          st.note[m] = q(
            'Chưa khớp: ' + c.why.vi + ' Các câu khoá đã mở lại, con bấm thử tiếp.',
            'Not a match: ' + c.why.en + ' Locked cases reopened—try again.'
          );
        } else {
          st.note[m] = q(
            'Chưa khớp: ' + c.why.vi + ' Câu này tạm khoá; làm câu khác rồi quay lại.',
            'Not a match: ' + c.why.en + ' Case locked; try another then return.'
          );
        }
      }
      render();
    }

    function render() {
      var m = st.mode, g = GAMES[m], id = st.idx[m], c = g.cases[id];
      var mk = marks(st.done[m], st.lock[m], g.cases.length);
      modeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === m ? 'true' : 'false'); });
      caseBtns.forEach(function (b, i) {
        b.children[0].textContent = (i + 1) + '. ' + g.cases[i].label.vi;
        b.children[1].textContent = (i + 1) + '. ' + g.cases[i].label.en;
        b.setAttribute('aria-pressed', i === id ? 'true' : 'false');
        b.setAttribute('data-mark', mk[i]);
      });
      pickBtns.forEach(function (b, i) {
        b.children[0].textContent = g.picks[i].vi;
        b.children[1].textContent = g.picks[i].en;
      });
      var showAfter = !!st.seen[m][id];
      pic.innerHTML = showAfter ? c.after : c.before;
      var note = st.note[m] || q('Đoán trước bằng 1 trong 3 nút bên dưới rồi mới thấy kết quả.', 'Guess using one of the 3 buttons below to reveal the result.');
      clear(msg).appendChild(bi(note));
    }

    container.appendChild(modeRow);
    container.appendChild(caseRow);
    container.appendChild(pic);
    container.appendChild(pickRow);
    container.appendChild(msg);
    render();
  }

  mount.model = {
    marks: marks,
    GAMES: GAMES,
    NEED: NEED,
    draw: { path: path, rect: rect, dot: dot, crab: crab, burrow: burrow, beach: beach, specks: specks }
  };
  KL.registerWidget('b8-sand-bubbler/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
