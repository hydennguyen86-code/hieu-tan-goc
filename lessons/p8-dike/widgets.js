/* Widget for p8-dike: (1) water pressure at a marked point on the dike face, (2) which of three dike sections seeps slowest.
 * Every guess comes before its result; only the first guess of a case counts. All depths and base widths are made up;
 * answers follow from p = d * h (still fresh water d = 10 000 N/m³) and seepage gradient h / L (smaller h / L means slower seepage).
 * The drawing functions are pure (SVG strings) and are reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m³|m²|cm³|cm|m|kg|N\/m³|N\/kg|N|Pa|L)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m³|m²|cm³|cm|m|kg|N\/m³|N\/kg|N|Pa|L)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function fmtIntVi(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function fmtIntEn(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function fmtDecVi(n) { return String(n).replace('.', ','); }
  function fmtDecEn(n) { return String(n); }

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

  /* ---------- drawings ---------- */
  var INK = '#0f172a', LINE = '#334155', WATER = '#bae6fd', SURF = '#0284c7',
    EARTH = '#d6b48c', EARTH_DARK = '#78350f', GRASS = '#86efac', RED = '#dc2626',
    BLUE = '#1d4ed8', ORANGE = '#ea580c', GREEN = '#15803d';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function poly(points, fill, stroke, sw, extra) {
    return '<polygon points="' + points + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '" stroke-linejoin="round"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, extra) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + (extra || '') + '/>';
  }
  /** Earth dike trapezoid on ground y = baseY: river toe x1, crest [x2, x3] at topY, field toe x4. */
  function dike(x1, x2, x3, x4, topY, baseY, fill) {
    return poly(r1(x1) + ',' + r1(baseY) + ' ' + r1(x2) + ',' + r1(topY) + ' ' +
      r1(x3) + ',' + r1(topY) + ' ' + r1(x4) + ',' + r1(baseY), fill || EARTH, EARTH_DARK, 2, ' class="dike"');
  }
  /** River water against river slope (x1, baseY) -> (x2, topY) up to y = surfY, starting at left x = xLeft. */
  function riverWater(xLeft, x1, x2, topY, baseY, surfY) {
    var xSurf = x1 + (baseY - surfY) * (x2 - x1) / (baseY - topY);
    return poly(r1(xLeft) + ',' + r1(surfY) + ' ' + r1(xSurf) + ',' + r1(surfY) + ' ' +
      r1(x1) + ',' + r1(baseY) + ' ' + r1(xLeft) + ',' + r1(baseY), WATER, null, 0) +
      path('M' + r1(xLeft) + ',' + r1(surfY) + ' H' + r1(xSurf), SURF, 3);
  }
  function slopeX(x1, x2, topY, baseY, y) {
    return x1 + (baseY - y) * (x2 - x1) / (baseY - topY);
  }

  /* ---------- cases ---------- */
  function paOpt(p) { return q(fmtIntVi(p) + ' Pa', fmtIntEn(p) + ' Pa'); }
  /* Game 1: water pressure at marked point. Answer places: [1, 0, 0, 2, 2, 1]. */
  function prCase(id, waterH, dotDepth, keys, answer, why) {
    var atBase = dotDepth === waterH;
    var ask = atBase
      ? q('Nước sông đứng yên sâu ' + fmtDecVi(waterH) + ' m, chấm đỏ nằm ngay chân đê.',
        'Still river water is ' + fmtDecEn(waterH) + ' m deep; the red dot is at the dike base.')
      : q('Nước sông sâu ' + fmtDecVi(waterH) + ' m, chấm đỏ nằm trên mái đê sâu ' + fmtDecVi(dotDepth) + ' m dưới mặt nước.',
        'River water is ' + fmtDecEn(waterH) + ' m deep; the red dot sits ' + fmtDecEn(dotDepth) + ' m below the surface.');
    return {
      id: id, game: 'press', waterH: waterH, dotDepth: dotDepth, keys: keys,
      opts: keys.map(paOpt), answer: answer, ask: ask, why: why
    };
  }
  var PRESS = [
    prCase('p1', 2.5, 2.5, [15000, 25000, 50000], 1,
      q('Độ sâu h = 2,5 m nên áp suất p = 10 000 · 2,5 = 25 000 Pa.',
        'Depth h = 2.5 m gives pressure p = 10,000 · 2.5 = 25,000 Pa.')),
    prCase('p2', 4.0, 4.0, [40000, 20000, 80000], 0,
      q('Chân đê ở độ sâu h = 4 m nên p = 10 000 · 4 = 40 000 Pa.',
        'At depth h = 4 m at the base, p = 10,000 · 4 = 40,000 Pa.')),
    prCase('p3', 5.0, 1.5, [15000, 50000, 65000], 0,
      q('Tính từ mặt nước tới chấm đỏ chỉ sâu 1,5 m nên p = 15 000 Pa, không lấy cả 5 m.',
        'The dot lies only 1.5 m below the surface, giving p = 15,000 Pa, not the full 5 m.')),
    prCase('p4', 6.0, 6.0, [30000, 45000, 60000], 2,
      q('Nước sâu h = 6 m nên áp suất ở chân đê là 10 000 · 6 = 60 000 Pa.',
        'Water 6 m deep gives a base pressure of 10,000 · 6 = 60,000 Pa.')),
    prCase('p5', 6.0, 2.0, [60000, 40000, 20000], 2,
      q('Độ sâu h đo từ mặt nước xuống chấm đỏ là 2 m nên p = 20 000 Pa.',
        'Depth h from the water surface down to the dot is 2 m, so p = 20,000 Pa.')),
    prCase('p6', 5.0, 5.0, [25000, 50000, 75000], 1,
      q('Chân đê sâu h = 5 m nên áp suất nước là 10 000 · 5 = 50 000 Pa.',
        'At 5 m depth at the base, water pressure is 10,000 · 5 = 50,000 Pa.'))
  ];

  var ABC = [q('Đoạn A', 'Dike A'), q('Đoạn B', 'Dike B'), q('Đoạn C', 'Dike C')];
  /* Game 2: rows are [waterH_m, baseL_m] for A, B, C. Smaller h / L = slower seepage.
   * Answer places: [0, 2, 2, 1, 1, 0]. */
  function spCase(id, rows, answer, ask, why) {
    return { id: id, game: 'seep', rows: rows, keys: [0, 1, 2], opts: ABC, answer: answer, ask: ask, why: why };
  }
  var SEEP = [
    spCase('s1', [[4, 20], [4, 10], [4, 12]], 0,
      q('Ba đoạn đê có cùng mực nước 4 m, bề rộng chân đê khác nhau.',
        'Three dike sections hold the same 4 m water depth, with different base widths.'),
      q('Cùng độ sâu 4 m thì đoạn A rộng nhất (20 m) có đường thấm dài nhất nên thấm chậm nhất.',
        'At equal 4 m depth, dike A has the widest base (20 m) and longest seepage path, so it seeps slowest.')),
    spCase('s2', [[6, 15], [4, 15], [2, 15]], 2,
      q('Ba đoạn đê rộng bằng nhau 15 m, độ sâu mực nước khác nhau.',
        'Three dike sections share a 15 m base width, with different water depths.'),
      q('Cùng chân đê 15 m thì đoạn C có mực nước thấp nhất (2 m), áp suất đẩy nhỏ nhất nên thấm chậm nhất.',
        'With equal 15 m bases, dike C has the lowest water (2 m) and smallest push, so it seeps slowest.')),
    spCase('s3', [[5, 10], [5, 20], [3, 20]], 2,
      q('Có hai đoạn cùng mực nước, hai đoạn cùng bề rộng chân đê.',
        'Two sections share the water depth, and two share the base width.'),
      q('Đoạn C vừa có mực nước thấp (3 m) vừa có chân đê rộng (20 m) nên thấm chậm nhất.',
        'Dike C combines shallow water (3 m) with a wide base (20 m), so it seeps slowest.')),
    spCase('s4', [[2, 5], [3, 18], [5, 15]], 1,
      q('Đoạn A có mực nước thấp nhất. Vậy đoạn A có thấm chậm nhất không?',
        'Dike A has the lowest water. Does it seep the slowest?'),
      q('Phải so tỉ số h : L. Đoạn A hẹp quá (2 : 5 = 0,4), còn đoạn B chỉ 3 : 18 ≈ 0,17 nên B chậm nhất.',
        'Check h / L. Dike A is too narrow (2 / 5 = 0.4), while B is only 3 / 18 ≈ 0.17, so B seeps slowest.')),
    spCase('s5', [[8, 24], [3, 18], [6, 12]], 1,
      q('Đoạn A có chân đê rộng nhất. Vậy đoạn A có thấm chậm nhất không?',
        'Dike A has the widest base. Does it seep the slowest?'),
      q('Đoạn A rộng nhưng nước quá sâu (8 : 24 ≈ 0,33). Đoạn B chỉ có 3 : 18 ≈ 0,17 nên B thấm chậm nhất.',
        'Dike A is wide but very deep (8 / 24 ≈ 0.33). Dike B has only 3 / 18 ≈ 0.17, so B seeps slowest.')),
    spCase('s6', [[4, 24], [5, 15], [3, 6]], 0,
      q('Ba đoạn đê khác nhau cả độ sâu mực nước lẫn bề rộng chân đê.',
        'All three sections differ in both water depth and base width.'),
      q('Tỉ số h : L của B là 1/3, C là 1/2, còn A chỉ 4 : 24 = 1/6 nên đoạn A thấm chậm nhất.',
        'Ratio h / L is 1/3 for B and 1/2 for C, while A is only 4 / 24 = 1/6, so A seeps slowest.'))
  ];

  var GAMES = [
    {
      id: 'press', task: 'p8dk-t1',
      name: q('Nước ép mạnh bao nhiêu?', 'How hard does water press?'),
      rule: q('Giả sử nước sông đứng yên có d = 10 000 N/m³. Con xem độ sâu h từ mặt nước tới chấm đỏ rồi đoán áp suất.',
        'Suppose still river water has d = 10,000 N/m³. Read depth h from the water surface to the red dot and guess the pressure.'),
      cases: PRESS
    },
    {
      id: 'seep', task: 'p8dk-t2',
      name: q('Đoạn đê nào thấm chậm nhất?', 'Which dike seeps slowest?'),
      rule: q('Ba đoạn đê cùng loại đất (số giả sử). Độ sâu h nhỏ và chân đê L rộng làm nước thấm chậm. Thanh cam ngắn hơn là thấm chậm hơn.',
        'Three dikes of the same soil (made-up numbers). Smaller depth h and wider base L slow seepage. A shorter orange bar means slower seepage.'),
      cases: SEEP
    }
  ];

  var NEED = 4, BAR = 84, MAX_GRAD = 0.55, PX_PER_M = 20, BASE_Y = 180, TOP_Y = 48, ARROW_SCALE = 14;

  function miniDike(yc, h, L) {
    var by = yc + 24, ty = yc - 14;
    var bw = Math.round(L * 3.5);
    var xRight = 158, xLeft = xRight - bw;
    var topW = Math.max(8, Math.round(bw * 0.24));
    var mid = (xLeft + xRight) / 2;
    var x2 = mid - topW / 2, x3 = mid + topW / 2;
    var surfY = by - h * 4;
    return riverWater(46, xLeft, x2, ty, by, surfY) +
      dike(xLeft, x2, x3, xRight, ty, by) +
      path('M46,' + by + ' H162', LINE, 2);
  }

  function seepRow(yc, g, name) {
    var hTxt = 'h = ' + g[0] + '\u00a0m', lTxt = 'L = ' + g[1] + '\u00a0m';
    return KL.svg.t(24, yc + 8, name, name, { size: 22, weight: 800, fill: INK }) +
      miniDike(yc, g[0], g[1]) +
      KL.svg.t(232, yc - 8, hTxt, hTxt, { size: 22, weight: 700, fill: BLUE }) +
      KL.svg.t(232, yc + 22, lTxt, lTxt, { size: 22, weight: 700, fill: EARTH_DARK });
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'press') {
      var x1 = 160, x2 = 220, x3 = 268, x4 = 358;
      var surfY = BASE_Y - c.waterH * PX_PER_M;
      var dotY = surfY + c.dotDepth * PX_PER_M;
      var dotX = slopeX(x1, x2, TOP_Y, BASE_Y, dotY);
      s += riverWater(12, x1, x2, TOP_Y, BASE_Y, surfY);
      s += rect(x4 - 4, BASE_Y, 392 - x4, 8, GRASS, null, 0, 2);
      s += dike(x1, x2, x3, x4, TOP_Y, BASE_Y);
      s += path('M12,' + BASE_Y + ' H388', LINE, 2.5);
      /* vertical depth bracket from water surface to the red dot */
      s += path('M36,' + r1(surfY) + ' H48 M42,' + r1(surfY) + ' V' + r1(dotY) + ' M36,' + r1(dotY) + ' H48', BLUE, 2.5);
      s += path('M48,' + r1(dotY) + ' H' + r1(dotX - 10), BLUE, 1.5, ' stroke-dasharray="4 4"');
      s += dot(dotX, dotY, 7, RED, '#ffffff', ' class="probe" data-h="' + c.dotDepth + '"');
      if (done) {
        var len = Math.round(c.dotDepth * ARROW_SCALE);
        var tipX = r1(dotX - 10), tailX = r1(tipX - len);
        s += '<g class="found" data-p="' + Math.round(c.dotDepth * 10000) + '">' +
          KL.svg.arrow(tailX, r1(dotY), tipX, r1(dotY), RED, 5) + '</g>';
      }
      var pVal = Math.round(c.dotDepth * 10000);
      s += KL.svg.t(104, 220, nbVi('sâu ' + fmtDecVi(c.dotDepth) + ' m'), nbEn('depth ' + fmtDecEn(c.dotDepth) + ' m'), { size: 22, weight: 700, fill: BLUE });
      s += done
        ? KL.svg.t(296, 220, nbVi(fmtIntVi(pVal) + ' Pa'), nbEn(fmtIntEn(pVal) + ' Pa'), { size: 22, weight: 800, fill: RED })
        : KL.svg.t(296, 220, 'áp suất: ?', 'pressure: ?', { size: 22, weight: 700, fill: RED });
      return s;
    }
    if (done) {
      s += '<rect class="best" x="6" y="' + (5 + 82 * c.answer) + '" width="388" height="82" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (g, i) { s += seepRow(46 + 82 * i, g, 'ABC'[i]); });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (g, i) {
        var grad = g[0] / g[1], y = 46 + 82 * i - 12;
        var bw = r1(Math.min(1, grad / MAX_GRAD) * BAR);
        return rect(302, y, BAR, 24, '#ffffff', '#64748b', 2, 5) +
          rect(302, y, bw, 24, ORANGE, null, 0, 5, ' class="seepbar"');
      }).join('') + '</g>';
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-dike-w', '.p8dk .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8dk .wk-seg{flex-wrap:wrap}.p8dk .wk-seg button{min-height:46px;min-width:48px}.p8dk .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8dk'), redraw = [];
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
      if (s.old) return book[g].ok[s.id]
        ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why)
        : join(c.why, AGAIN);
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
    marks: marks, PRESS: PRESS, SEEP: SEEP, GAMES: GAMES, NEED: NEED,
    BAR: BAR, MAX_GRAD: MAX_GRAD, PX_PER_M: PX_PER_M, BASE_Y: BASE_Y, TOP_Y: TOP_Y, ARROW_SCALE: ARROW_SCALE,
    draw: { path: path, rect: rect, poly: poly, dot: dot, dike: dike, riverWater: riverWater, slopeX: slopeX }
  };
  KL.registerWidget('p8-dike/dike-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
