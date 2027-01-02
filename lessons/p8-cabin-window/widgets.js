/* Widget for p8-cabin-window: (1) is the outer pane pushed less or more, (2) which side pushes harder.
 * Every guess comes before its result; only the first guess of a case counts. All cabin and altitude numbers
 * in the game are made up for comparison; answers follow from pressure difference Delta_p = p_in - p_out.
 * The drawing functions are pure SVG strings and are reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kPa|Pa|m|cm|mm|phút)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (kPa|Pa|m|cm|mm|min)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- pure SVG helpers ---------- */
  var INK = '#0f172a', LINE = '#334155', CABIN = '#fef9c3', GAP = '#e0f2fe', SKY = '#bae6fd',
    INNER = '#cbd5e1', MID = '#3b82f6', OUTER = '#1e3a8a', DOT = '#f97316', PUSH = '#dc2626';

  function r1(n) { return Math.round(n * 10) / 10; }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function dots(x0, y0, w, h, count) {
    var s = '', cols = Math.max(1, Math.round(Math.sqrt(count * (w / h)))), rows = Math.max(1, Math.ceil(count / cols));
    for (var i = 0; i < count; i++) {
      var c = i % cols, r = Math.floor(i / cols);
      var cx = r1(x0 + ((c + 0.5) / cols) * w), cy = r1(y0 + ((r + 0.5) / rows) * h);
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="' + DOT + '"/>';
    }
    return s;
  }

  function paneStack(x, y, w, h, opt) {
    opt = opt || {};
    var cabW = Math.round(w * 0.36), gapW = Math.round(w * 0.24), skyW = w - cabW - gapW;
    var xIn = x + cabW - 6, xMid = x + cabW + 8, xOut = x + cabW + gapW;
    var s = rect(x, y, cabW + 8, h, CABIN, null, 0, 6) +
      rect(x + cabW + 8, y, gapW - 8, h, GAP, null, 0, 0) +
      rect(xOut, y, skyW, h, SKY, null, 0, 6) +
      rect(x, y, w, h, 'none', LINE, 2, 6);
    if (opt.shade) s += rect(xIn - 7, y + 6, 5, h - 12, '#94a3b8', LINE, 1, 1);
    s += rect(xIn, y + 4, 4, h - 8, INNER, LINE, 1, 1);
    if (opt.noHole) {
      s += rect(xMid, y + 4, 6, h - 8, MID, LINE, 1, 1);
    } else {
      var holeY = y + h - 22;
      s += rect(xMid, y + 4, 6, holeY - y - 4, MID, LINE, 1, 1) +
        rect(xMid, holeY + 6, 6, y + h - 4 - (holeY + 6), MID, LINE, 1, 1);
    }
    s += rect(xOut, y + 4, 10, h - 8, OUTER, LINE, 1.5, 1);
    if (opt.cabDots) s += dots(x + 6, y + 10, cabW - 18, h - 20, opt.cabDots);
    if (opt.gapDots) s += dots(xMid + 9, y + 10, gapW - 22, h - 20, opt.gapDots);
    if (opt.skyDots) s += dots(xOut + 14, y + 10, skyW - 20, h - 20, opt.skyDots);
    return s;
  }

  /* ---------- Game 1: outer pane push (less / same / more) ---------- */
  var G1_OPTS = [q('Nhẹ hơn', 'Less'), q('Gần như vẫn thế', 'About the same'), q('Mạnh hơn', 'More')];
  /* Answer places: [1, 0, 0, 2, 2, 1] */
  var G1_CASES = [
    {
      id: 'p1', answer: 1, opts: G1_OPTS, shade: true, cabDots: 8, gapDots: 6, skyDots: 2,
      ask: q('Kéo rèm nhựa che nắng xuống sát khung cửa sổ.', 'Pull the plastic window shade down over the window.'),
      why: q('Rèm không kín khí nên áp suất trong khoang và ngoài trời không đổi; lực đẩy lên tấm ngoài vẫn thế.',
        'The shade is not airtight, so cabin and sky pressures stay unchanged; the push on the outer pane stays the same.')
    },
    {
      id: 'p2', answer: 0, opts: G1_OPTS, cabDots: 8, gapDots: 6, skyDots: 5,
      ask: q('Máy bay hạ xuống thêm 3 000 m, áp suất trong khoang giữ như cũ.', 'The plane flies 3,000 m lower while cabin pressure stays the same.'),
      why: q('Xuống thấp thì không khí ngoài trời đặc hơn, ép ngược vào mạnh hơn nên chênh lệch giảm và tấm ngoài bị đẩy nhẹ hơn.',
        'Lower down, outside air is denser and pushes back harder, so the difference shrinks and the outer pane is pushed less.')
    },
    {
      id: 'p3', answer: 0, opts: G1_OPTS, cabDots: 10, gapDots: 8, skyDots: 10,
      ask: q('Máy bay đậu ở sân bay và mở cửa khoang đón khách.', 'The plane is parked at the airport with the cabin door open.'),
      why: q('Mở cửa khoang thì áp suất trong và ngoài bằng nhau, không còn chênh lệch nên lực đẩy ra ngoài gần như bằng 0.',
        'With the door open, inside and outside pressures match, leaving no difference and almost zero outward push.')
    },
    {
      id: 'p4', answer: 2, opts: G1_OPTS, cabDots: 8, gapDots: 6, skyDots: 1,
      ask: q('Máy bay leo lên thêm 1 500 m, áp suất trong khoang giữ như cũ.', 'The plane climbs 1,500 m higher while cabin pressure stays the same.'),
      why: q('Lên cao hơn nữa thì không khí ngoài trời càng loãng, ép ngược càng yếu nên chênh lệch tăng và tấm ngoài bị đẩy mạnh hơn.',
        'Higher up, outside air is even thinner and pushes back less, so the difference grows and the outer pane is pushed more.')
    },
    {
      id: 'p5', answer: 2, opts: G1_OPTS, cabDots: 11, gapDots: 8, skyDots: 2,
      ask: q('Giữ nguyên độ cao bay, tăng áp suất trong khoang thêm 4 kPa.', 'Keep the same altitude and raise cabin pressure by 4 kPa.'),
      why: q('Khoang ép mạnh thêm mà ngoài trời vẫn thế, nên chênh lệch áp suất tăng và tấm ngoài bị đẩy mạnh hơn.',
        'The cabin pushes harder while the sky stays the same, so the pressure difference grows and the outer pane is pushed more.')
    },
    {
      id: 'p6', answer: 1, opts: G1_OPTS, cabDots: 8, gapDots: 6, skyDots: 2,
      ask: q('Tiếp viên lau sạch dấu tay trên tấm nhựa mỏng gần ghế.', 'A flight attendant wipes fingerprints off the thin inner pane.'),
      why: q('Lau bề mặt tấm trong không làm đổi áp suất trong khoang hay ngoài trời, nên lực đẩy lên tấm ngoài vẫn thế.',
        'Wiping the inner pane does not change cabin or outside pressure, so the push on the outer pane stays the same.')
    }
  ];

  /* ---------- Game 2: which side pushes harder ---------- */
  var G2_OPTS = [
    q('Bên trong ép mạnh hơn', 'Inside pushes harder'),
    q('Bên ngoài ép mạnh hơn', 'Outside pushes harder'),
    q('Hai bên gần bằng nhau', 'Both nearly equal')
  ];
  /* Answer places: [0, 2, 2, 1, 1, 0] */
  var G2_CASES = [
    {
      id: 's1', shape: 'outer', answer: 0, opts: G2_OPTS,
      ask: q('Tấm kính ngoài của cửa sổ máy bay khi đang bay cao.', 'The outer pane of an aeroplane window in high flight.'),
      why: q('Trong khe kính có áp suất gần bằng khoang, lớn hơn nhiều so với trời cao, nên bên trong ép mạnh hơn.',
        'The gap pressure nearly matches the cabin, far above the thin sky outside, so the inside pushes harder.')
    },
    {
      id: 's2', shape: 'middle', answer: 2, opts: G2_OPTS,
      ask: q('Tấm kính giữa có lỗ nhỏ khi máy bay đang bay cao ổn định.', 'The middle pane with the tiny hole during steady high flight.'),
      why: q('Nhờ lỗ nhỏ, không khí đi qua lại khiến áp suất trong khe gần bằng áp suất khoang, nên hai bên ép gần bằng nhau.',
        'Air moves through the tiny hole so gap pressure nearly equals cabin pressure, making both sides nearly equal.')
    },
    {
      id: 's3', shape: 'house', answer: 2, opts: G2_OPTS,
      ask: q('Tấm kính cửa sổ phòng đang mở hé một khe.', 'A house window pane cracked slightly open.'),
      why: q('Không khí trong phòng thông với bên ngoài qua khe mở nên áp suất hai mặt kính gần bằng nhau.',
        'Indoor air connects with outdoor air through the open gap, so both faces feel nearly equal pressure.')
    },
    {
      id: 's4', shape: 'sub', answer: 1, opts: G2_OPTS,
      ask: q('Vỏ tàu ngầm đang lặn sâu dưới đáy biển.', 'A submarine hull diving deep under the sea.'),
      why: q('Càng lặn sâu, áp suất nước càng lớn, hơn hẳn áp suất không khí trong tàu, nên bên ngoài ép mạnh hơn.',
        'Deep water pressure is far larger than the air inside the hull, so the outside pushes much harder.')
    },
    {
      id: 's5', shape: 'box', answer: 1, opts: G2_OPTS,
      ask: q('Vỏ hộp sữa giấy vừa bị hút gần hết không khí bên trong.', 'A juice box right after air has been sucked out of it.'),
      why: q('Bên trong còn rất ít khí nên ép yếu; khí quyển bên ngoài ép mạnh hơn làm thân hộp móp vào.',
        'Little air remains inside to push out, so the outside atmosphere pushes harder and dents the box.')
    },
    {
      id: 's6', shape: 'ball', answer: 0, opts: G2_OPTS,
      ask: q('Vỏ quả bóng đá vừa được bơm căng để ra sân.', 'A football freshly pumped tight for a match.'),
      why: q('Không khí nén trong bóng có áp suất lớn hơn khí quyển xung quanh nên bên trong ép mạnh hơn, giữ bóng căng tròn.',
        'Compressed air inside has higher pressure than the atmosphere outside, so the inside pushes harder and keeps it firm.')
    }
  ];

  var GAMES = [
    {
      id: 'outer', task: 'p8cs-t1',
      name: q('Tấm ngoài bị đẩy nhẹ hơn hay mạnh hơn?', 'Is the outer pane pushed less or more?'),
      rule: q('Mốc so sánh: giả sử máy bay bay đều ở 10 000 m, trong khoang 78 kPa. Con đoán lực đẩy ra ngoài lên tấm ngoài đổi thế nào.',
        'Reference: suppose the plane cruises at 10,000 m with cabin 78 kPa. Guess how the outward push on the outer pane changes.'),
      cases: G1_CASES
    },
    {
      id: 'side', task: 'p8cs-t2',
      name: q('Bên nào ép mạnh hơn?', 'Which side pushes harder?'),
      rule: q('Giả sử xét sáu tình huống quen thuộc. Con đoán bên trong hay bên ngoài ép mạnh hơn, hay hai bên gần bằng nhau.',
        'Suppose we check six familiar cases. Guess whether the inside or outside pushes harder, or both are nearly equal.'),
      cases: G2_CASES
    }
  ];
  var NEED = 4;

  function drawScene(shape, done) {
    var s = rect(14, 24, 174, 208, '#ffffff', '#94a3b8', 2, 12);
    if (shape === 'outer' || shape === 'middle') {
      s += paneStack(26, 48, 150, 148, { cabDots: 7, gapDots: 6, skyDots: 2 });
      var hlX = shape === 'outer' ? 116 : 88;
      s += '<circle cx="' + hlX + '" cy="122" r="14" fill="none" stroke="' + PUSH + '" stroke-width="2.5" stroke-dasharray="4 3"/>';
      if (done) {
        if (shape === 'outer') {
          s += KL.svg.arrow(98, 122, 136, 122, PUSH, 5);
        } else {
          s += KL.svg.arrow(66, 114, 84, 114, PUSH, 4) + KL.svg.arrow(114, 130, 96, 130, PUSH, 4);
        }
      }
    } else if (shape === 'house') {
      s += rect(30, 56, 142, 132, '#e0f2fe', LINE, 2, 6) +
        rect(40, 66, 56, 112, '#ffffff', LINE, 2, 2) +
        '<polygon points="96,66 146,76 146,168 96,178" fill="#bae6fd" stroke="' + LINE + '" stroke-width="2"/>';
      if (done) s += KL.svg.arrow(56, 122, 80, 122, PUSH, 4) + KL.svg.arrow(156, 122, 132, 122, PUSH, 4);
    } else if (shape === 'sub') {
      s += rect(22, 48, 158, 148, '#bae6fd', null, 0, 8) +
        '<ellipse cx="101" cy="126" rx="54" ry="26" fill="#475569" stroke="' + INK + '" stroke-width="2"/>' +
        rect(90, 86, 22, 20, '#475569', INK, 2, 3);
      if (done) {
        s += KL.svg.arrow(32, 126, 54, 126, PUSH, 4) + KL.svg.arrow(170, 126, 148, 126, PUSH, 4) +
          KL.svg.arrow(101, 60, 101, 82, PUSH, 4) + KL.svg.arrow(101, 184, 101, 158, PUSH, 4);
      }
    } else if (shape === 'box') {
      s += '<path d="M70,74 L132,74 L122,126 L132,178 L70,178 L80,126 Z" fill="#fde68a" stroke="' + LINE + '" stroke-width="2"/>' +
        path('M112,74 L118,52 L134,48', '#ef4444', 3);
      if (done) s += KL.svg.arrow(42, 126, 72, 126, PUSH, 5) + KL.svg.arrow(160, 126, 130, 126, PUSH, 5);
    } else {
      s += '<circle cx="101" cy="124" r="46" fill="#f8fafc" stroke="' + LINE + '" stroke-width="2.5"/>' +
        '<polygon points="101,106 116,117 110,135 92,135 86,117" fill="#334155"/>';
      if (done) {
        s += KL.svg.arrow(101, 124, 101, 86, PUSH, 4) + KL.svg.arrow(101, 124, 138, 124, PUSH, 4) +
          KL.svg.arrow(101, 124, 101, 162, PUSH, 4) + KL.svg.arrow(101, 124, 64, 124, PUSH, 4);
      }
    }
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.shape) {
      s += drawScene(c.shape, done);
      var labels = [
        ['A: Trong', 'A: Inside'],
        ['B: Ngoài', 'B: Outside'],
        ['C: Bằng', 'C: Equal']
      ];
      labels.forEach(function (lb, i) {
        var y = 66 + i * 64;
        var txt = KL.svg.t(278, y, lb[0], lb[1], { size: 22, weight: done && i === c.answer ? 800 : 700, fill: done && i === c.answer ? '#15803d' : INK });
        if (done && i === c.answer) {
          s += '<g class="found"><g class="best">' + txt + '</g>' +
            '<path d="M364,' + (y - 6) + ' l6,7 l13,-14" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>';
        } else {
          s += txt;
        }
      });
      if (!done) s += KL.svg.t(101, 218, '?', '?', { size: 28, weight: 800, fill: PUSH });
      return s;
    }

    /* Game 1: Reference vs New */
    s += KL.svg.t(102, 22, 'Mốc chuẩn', 'Reference', { size: 22, weight: 700, fill: INK }) +
      KL.svg.t(298, 22, 'Cảnh mới', 'New case', { size: 22, weight: 700, fill: INK });
    s += paneStack(16, 58, 172, 134, { cabDots: 8, gapDots: 6, skyDots: 2 });
    s += KL.svg.arrow(102, 125, 134, 125, PUSH, 5);
    s += paneStack(212, 58, 172, 134, { shade: c.shade, cabDots: c.cabDots, gapDots: c.gapDots, skyDots: c.skyDots });
    if (!done) {
      s += KL.svg.t(298, 232, '?', '?', { size: 30, weight: 800, fill: PUSH });
    } else {
      var len = c.answer === 0 ? 14 : c.answer === 1 ? 32 : 48;
      var tagVi = c.answer === 0 ? 'Nhẹ hơn' : c.answer === 1 ? 'Vẫn thế' : 'Mạnh hơn';
      var tagEn = c.answer === 0 ? 'Less' : c.answer === 1 ? 'Same' : 'More';
      s += '<g class="found"><g class="badge" data-ans="' + c.answer + '">' +
        KL.svg.arrow(298, 125, 298 + len, 125, PUSH, 5) +
        KL.svg.t(298, 220, tagVi, tagEn, { size: 22, weight: 800, fill: '#15803d' }) +
        '</g></g>';
    }
    s += KL.svg.t(102, 232, '78 kPa', '78 kPa', { size: 22, weight: 700, fill: LINE });
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-cabin-window-w', '.p8cs .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8cs .wk-seg{flex-wrap:wrap}.p8cs .wk-seg button{min-height:46px;min-width:48px}.p8cs .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8cs'), redraw = [];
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
      alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
      var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: now().opts[i] };
    }, function (i) {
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
    marks: marks, G1_CASES: G1_CASES, G2_CASES: G2_CASES, GAMES: GAMES, NEED: NEED,
    draw: { rect: rect, path: path, dots: dots, paneStack: paneStack }
  };
  KL.registerWidget('p8-cabin-window/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
