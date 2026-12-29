/* Widget for p8-siphon: (1) both ends of a hose are opened: does water run out, back into the tank, or not at all, (2) a siphon has stopped: what stopped it.
 * Every guess comes before its result; only the first guess of a case counts. The scenes are made up; answers follow from the drawn heights:
 * a full hose with both ends under water (or its outer end hanging) moves water from the higher surface (or end) to the lower one; an empty hose moves nothing.
 * The drawing functions are pure (SVG strings) and are used by lesson.js too, so pictures and game match. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi, en: en }; }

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
  var LINE = '#334155', INK = '#0f172a', WATER = '#7dd3fc', DEEP = '#0284c7', RED = '#dc2626', MARK = '#b45309';
  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function box(x, y, w, h, fill, rx, sw) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 2) + '" fill="' + fill + '" stroke="' + LINE + '" stroke-width="' + (sw || 2.5) + '"/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  /** An open vessel: v = { x, y (rim), w, h, s (height of the water surface, as a y on the picture; none: empty) } */
  function vessel(v) {
    var b = v.y + v.h, s = '';
    if (v.s) s += '<rect class="water" x="' + v.x + '" y="' + r1(v.s) + '" width="' + v.w + '" height="' + r1(b - v.s) + '" fill="' + (v.c || '#bae6fd') + '"/>' + path('M' + v.x + ',' + r1(v.s) + ' H' + (v.x + v.w), DEEP, 3);
    return s + path('M' + v.x + ',' + v.y + ' V' + b + ' H' + (v.x + v.w) + ' V' + v.y, LINE, 4);
  }
  /** The centre line of a hose: up at x1 from y1, over the top, down at x2 to y2. */
  function line(o) { return 'M' + o.x1 + ',' + o.y1 + ' V' + (o.top + 18) + ' Q' + o.x1 + ',' + o.top + ' ' + (o.x1 + 18) + ',' + o.top + ' H' + (o.x2 - 18) + ' Q' + o.x2 + ',' + o.top + ' ' + o.x2 + ',' + (o.top + 18) + ' V' + o.y2; }
  /** o.fill: 'water' (default), 'air', or 'gap' (air has gathered in the highest part) */
  function hose(o) {
    var w = o.w || 14, d = line(o), s = path(d, LINE, w), full = o.fill !== 'air';
    s += '<path class="hose" data-fill="' + (o.fill || 'water') + '" d="' + d + '" fill="none" stroke="' + (full ? '#38bdf8' : '#ffffff') + '" stroke-width="' + (w - 5) + '"/>';
    if (o.fill === 'gap') s += path(line({ x1: o.x1, x2: o.x2, top: o.top, y1: o.top + 26, y2: o.top + 26 }), '#ffffff', w - 5);
    return s;
  }
  function cap(x, y) { return box(x - 11, y - 4, 22, 11, RED, 3); }
  /** Drops falling from an open end down to y2. */
  function drops(x, y1, y2) { var s = '', y; for (y = y1 + 12; y < y2 - 4; y += 17) s += path('M' + x + ',' + y + ' v8', DEEP, 5, ' stroke-linecap="round"'); return s; }
  function level(y, x1, x2) { return path('M' + x1 + ',' + y + ' H' + x2, MARK, 2.5, ' stroke-dasharray="7 6"'); }
  function table(x, y, w, floor) { return box(x, y, w, 9, '#d6b48a', 2) + path('M' + (x + 12) + ',' + (y + 9) + ' V' + floor + ' M' + (x + w - 12) + ',' + (y + 9) + ' V' + floor, '#a16207', 6); }
  function floorLine(y) { return path('M14,' + y + ' H386', '#78716c', 4); }
  function bubble(x, y, r) { return dot(x, y, r, '#ffffff', LINE); }

  /* ---------- cases ---------- */
  var GO = { out: q('Chảy ra ngoài', 'It runs out'), back: q('Chảy ngược vào bể', 'It runs back into the tank'), none: q('Không chảy', 'No flow') };
  /* Every scene: the tank on the left, its surface at tank.s; the hose; sometimes a second vessel (right) */
  function tank(s) { return { x: 40, y: 70, w: 120, h: 110, s: s }; }
  /** What must happen, read from the drawing itself. */
  function flow(c) {
    if (c.hose.fill === 'air') return 'none';
    var outer = c.right && c.hose.y2 > c.right.s ? c.right.s : c.hose.y2;
    return outer === c.tank.s ? 'none' : outer > c.tank.s ? 'out' : 'back';
  }
  function open(id, o, opts, answer, ask, why) { o.hose.x1 = o.hose.x1 || 134; var c = { id: id, tank: tank(o.s), hose: o.hose, right: o.right, stand: o.stand, keys: opts, opts: opts.map(function (k) { return GO[k]; }), answer: answer, ask: ask, why: why }; c.cause = flow(c); return c; }
  var OPEN = [
    open('r1', { s: 92, hose: { x2: 262, y1: 158, y2: 172, top: 48 }, right: { x: 222, y: 178, w: 80, h: 38 } }, ['out', 'back', 'none'], 0, q('Ống đầy nước. Đầu ngoài treo thấp, ngay trên cái xô.', 'The hose is full of water. Its outer end hangs low, just above a bucket.'), q('Đầu ngoài thấp hơn mặt nước trong bể nhiều, nên nước chảy ra xô.', 'The outer end is far below the water surface in the tank, so water runs into the bucket.')),
    open('r2', { s: 128, hose: { x2: 262, y1: 164, y2: 92, top: 48 } }, ['none', 'out', 'back'], 2, q('Ống đầy nước. Đầu ngoài treo cao hơn mặt nước trong bể.', 'The hose is full of water. Its outer end hangs above the water surface in the tank.'), q('Đầu ngoài cao hơn mặt nước, nên nước trong ống tụt về bể. Khí theo vào, ống trống dần.', 'The outer end is above the surface, so the water in the hose falls back into the tank. Air follows it in.')),
    open('r3', { s: 96, hose: { x2: 262, y1: 158, y2: 196, top: 48, fill: 'air' } }, ['back', 'out', 'none'], 2, q('Ống chưa có giọt nước nào, bên trong toàn không khí. Đầu ngoài để sát sàn.', 'There is no water in the hose at all, only air. Its outer end is near the floor.'), q('Trong ống chưa có cột nước nào ép xuống. Nước trong bể không tự leo lên được.', 'There is no column of water in the hose to press down. The water in the tank cannot climb up by itself.')),
    open('r4', { s: 116, hose: { x2: 262, y1: 164, y2: 170, top: 48 }, right: { x: 222, y: 84, w: 120, h: 96, s: 116 } }, ['out', 'none', 'back'], 1, q('Ống đầy nước, hai đầu ngập trong hai bể. Hai mặt nước cao bằng nhau.', 'The hose is full and both ends are under water, in two tanks. The two surfaces are level.'), q('Hai mặt nước ngang nhau, hai bên ép bằng nhau. Nước đứng yên dù ống vẫn đầy.', 'The surfaces are level, so both sides press equally. Nothing moves, although the hose is full.')),
    open('r5', { s: 118, hose: { x2: 262, y1: 164, y2: 184, top: 16 }, right: { x: 222, y: 188, w: 80, h: 28 } }, ['back', 'out', 'none'], 1, q('Ống đầy nước, vòng lên cao rất nhiều so với thành bể. Đầu ngoài vẫn treo thấp.', 'The hose is full and loops far above the side of the tank. Its outer end still hangs low.'), q('Đoạn vòng lên cao không đổi được chiều chảy. Đầu ngoài vẫn thấp hơn mặt nước trong bể.', 'The high loop does not change the direction. The outer end is still below the surface in the tank.')),
    open('r6', { s: 142, hose: { x2: 252, y1: 168, y2: 128, top: 48 }, right: { x: 228, y: 74, w: 50, h: 66, s: 96 }, stand: { x: 212, y: 142, w: 84 } }, ['back', 'none', 'out'], 0, q('Ống đầy nước. Đầu ngoài ngập trong một cái ca nhỏ kê cao, mặt nước trong ca cao hơn trong bể.', 'The hose is full. Its outer end is under water in a small raised jug, whose surface is higher than the tank’s.'), q('Ca nhỏ, ít nước, nhưng mặt nước cao hơn thì nước vẫn từ ca chảy vào bể.', 'The jug is small and holds little water, but its surface is higher, so water runs from the jug into the tank.'))
  ];
  var STOP = { level: q('Hai bên đã ngang nhau', 'Both sides are level'), lift: q('Đầu trong nhô khỏi nước', 'The inner end left the water'), gas: q('Khí tụ ở đỉnh ống', 'Air gathered at the top') };
  function cause(c) {
    if (c.hose.fill === 'gap') return 'gas';
    if (c.hose.y1 < c.tank.s) return 'lift';
    var outer = c.right && c.right.s && c.hose.y2 > c.right.s ? c.right.s : c.hose.y2;
    return outer === c.tank.s ? 'level' : 'running';
  }
  function halt(id, o, opts, answer, ask, why) { o.hose.x1 = 134; var c = { id: id, tank: tank(o.s), hose: o.hose, right: o.right, stand: o.stand, keys: opts, opts: opts.map(function (k) { return STOP[k]; }), answer: answer, ask: ask, why: why }; c.cause = cause(c); return c; }
  var HALT = [
    halt('s1', { s: 162, hose: { x2: 262, y1: 156, y2: 160, top: 48, fill: 'air' }, right: { x: 216, y: 124, w: 92, h: 92, s: 178 } }, ['gas', 'lift', 'level'], 1, q('Bể đã vơi gần hết. Ống kêu ọc một tiếng rồi ngừng chảy.', 'The tank is nearly empty. The hose gurgled once and the flow stopped.'), q('Mặt nước hạ xuống dưới đầu ống. Khí chui vào từ đầu ấy, nên ống trống và kêu ọc.', 'The surface dropped below the end of the hose. Air went in there, so the hose emptied with a gurgle.')),
    halt('s2', { s: 122, hose: { x2: 262, y1: 166, y2: 172, top: 48 }, right: { x: 216, y: 92, w: 92, h: 96, s: 122 }, stand: { x: 206, y: 190, w: 112 } }, ['level', 'gas', 'lift'], 0, q('Cái xô kê trên ghế thấp cứ đầy dần lên. Ống vẫn đầy nước nhưng không chảy nữa.', 'The bucket on a low stool filled up little by little. The hose is still full, but nothing flows.'), q('Nước trong xô dâng lên, nước trong bể hạ xuống, tới lúc hai mặt nước ngang nhau.', 'The water in the bucket rose and the water in the tank fell until the two surfaces were level.')),
    halt('s3', { s: 90, hose: { x2: 262, y1: 164, y2: 186, top: 48, fill: 'gap' }, right: { x: 222, y: 190, w: 80, h: 26, s: 203 } }, ['gas', 'lift', 'level'], 0, q('Lúc mồi, trong ống còn nhiều bọt khí. Nước chảy yếu một lúc rồi ngừng.', 'Many bubbles were left in the hose when it was filled. It ran weakly for a while and stopped.'), q('Bọt khí nổi lên, dồn vào chỗ cao nhất và cắt cột nước ra làm đôi.', 'Bubbles rise, gather at the highest part and cut the column of water in two.')),
    halt('s4', { s: 118, hose: { x2: 262, y1: 98, y2: 186, top: 44, fill: 'air' }, right: { x: 222, y: 190, w: 80, h: 26, s: 203 } }, ['level', 'gas', 'lift'], 2, q('Con mèo vướng vào ống, ống bị kéo lên một chút. Bể còn nhiều nước mà ống ngừng chảy.', 'The cat got caught in the hose and pulled it up a little. The tank still holds plenty of water, yet the flow stopped.'), q('Đầu trong bị nhấc lên khỏi mặt nước. Nó chỉ còn lấy được không khí.', 'The inner end was lifted out of the water. All it can take in is air.')),
    halt('s5', { s: 134, hose: { x2: 262, y1: 168, y2: 134, top: 48 } }, ['gas', 'lift', 'level'], 2, q('Đầu ngoài móc lưng chừng, nước nhỏ xuống sân. Nước trong bể hạ dần rồi ống ngừng, ống vẫn đầy.', 'The outer end is hooked halfway up and drips onto the yard. The tank level sank until the flow stopped. The hose is still full.'), q('Mặt nước trong bể đã hạ tới ngang đầu ngoài. Muốn chảy nữa thì phải hạ đầu ngoài thấp xuống.', 'The tank surface has come down level with the outer end. To go on, the outer end must be lowered.')),
    halt('s6', { s: 98, hose: { x2: 262, y1: 164, y2: 188, top: 20, fill: 'gap' }, right: { x: 222, y: 192, w: 80, h: 24, s: 204 } }, ['level', 'gas', 'lift'], 1, q('Ống vòng lên cao, nước chảy rất chậm cả ngày. Khí tan trong nước thoát dần ra. Tới tối ống ngừng.', 'The hose loops high and ran very slowly all day. Gas dissolved in the water came out bit by bit. By evening it stopped.'), q('Khí thoát ra nằm lại ở đoạn cao nhất, càng lúc càng nhiều, tới khi cột nước đứt.', 'The gas stayed in the highest part and grew until the column of water broke.'))
  ];
  var GAMES = [
    { id: 'open', task: 'p8si-t1', name: q('Buông tay, nước đi đâu?', 'Let go: where does the water go?'), rule: q('Hai đầu ống vừa được mở ra. Nước trong ống sẽ thế nào? Vạch cam cho con so độ cao.', 'Both ends of the hose have just been opened. What will the water do? The orange line helps you compare heights.'), cases: OPEN },
    { id: 'halt', task: 'p8si-t2', name: q('Vì sao ống ngừng?', 'Why did it stop?'), rule: q('Ống đang chảy thì ngừng. Con nhìn hình, tìm nguyên nhân đầu tiên.', 'The hose was running and then stopped. Look at the picture and find what caused it first.'), cases: HALT }
  ];
  var NEED = 4;

  function scene(c) {
    var s = floorLine(218) + table(24, 182, 152, 216);
    if (c.stand) s += table(c.stand.x, c.stand.y, c.stand.w, 216);
    if (c.right) s += vessel(c.right);
    return s + vessel(c.tank);
  }
  function drawOpen(c, done) {
    var s = scene(c) + level(c.tank.s, 164, 372) + hose(c.hose), y = c.hose.top === 16 ? 40 : 28, x = 338;
    if (!done) return s + cap(c.hose.x1, c.hose.y1) + cap(c.hose.x2, c.hose.y2) + KL.svg.t(x, y + 16, '?', '?', { size: 44, weight: 800, fill: MARK });
    s += '<g class="found" data-cause="' + c.cause + '">';
    if (c.cause === 'out') s += drops(c.hose.x2, c.hose.y2, 214) + KL.svg.arrow(x - 26, y, x + 28, y, MARK, 7);
    else if (c.cause === 'back') s += KL.svg.arrow(x + 28, y, x - 26, y, MARK, 7);
    else s += path('M' + (x - 14) + ',' + (y - 14) + ' l28,28 M' + (x + 14) + ',' + (y - 14) + ' l-28,28', MARK, 7);
    return s + '</g>';
  }
  function drawHalt(c, done) {
    var s = scene(c) + hose(c.hose);
    if (!done) return s + KL.svg.t(350, 50, '?', '?', { size: 44, weight: 800, fill: MARK });
    s += '<g class="found" data-cause="' + c.cause + '">';
    if (c.cause === 'level') s += level(c.tank.s, 40, 372);
    else s += '<circle cx="' + (c.cause === 'lift' ? c.hose.x1 : (c.hose.x1 + c.hose.x2) / 2) + '" cy="' + (c.cause === 'lift' ? c.hose.y1 : c.hose.top) + '" r="' + (c.cause === 'lift' ? 22 : 18) + '" fill="none" stroke="' + MARK + '" stroke-width="5"/>';
    return s + '</g>';
  }
  function draw(c, done) { return '<rect width="400" height="236" rx="16" fill="#f1f5f9"/>' + (c.id.charAt(0) === 'r' ? drawOpen(c, done) : drawHalt(c, done)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-siphon-w', '.p8si .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8si .wk-seg{flex-wrap:wrap}.p8si .wk-seg button{min-height:46px;min-width:48px}.p8si .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8si'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 236, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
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
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a case first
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
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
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

  mount.model = { marks: marks, GO: GO, STOP: STOP, OPEN: OPEN, HALT: HALT, GAMES: GAMES, NEED: NEED, flow: flow, cause: cause,
    draw: { path: path, box: box, dot: dot, vessel: vessel, hose: hose, cap: cap, drops: drops, level: level, table: table, floorLine: floorLine, bubble: bubble } };
  KL.registerWidget('p8-siphon/hose-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
