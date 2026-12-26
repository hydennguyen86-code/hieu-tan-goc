/* Widget for p8-lightning. Game 1: three charged balls and three air gaps, where does the spark jump? Game 2: which way does lightning reach a person?
 * Every guess comes before its result; only the first guess of a case counts. The drawings are shared with lesson.js through .model.draw. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  var S = KL.svg, INK = '#334155', BLUE = '#0369a1', GREY = '#64748b', BROWN = '#92400e';
  function q(vi, en) { return { vi: vi, en: en }; }

  /* ---------- drawing ---------- */
  function line(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }
  function rect(x, y, w, h, fill, stroke, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 6 : r) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="2.5"/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2.5"/>'; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || '#0f172a', anchor: anchor }); }
  function puff(x, y, rx, ry, fill) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"/>'; }
  /** A dark storm cloud about 2w wide, centred on (x, y). */
  function cloud(x, y, w, fill) { fill = fill || '#94a3b8'; return puff(x - w * 0.5, y + 4, w * 0.5, w * 0.24, fill) + puff(x + w * 0.5, y + 4, w * 0.5, w * 0.24, fill) + puff(x, y - w * 0.08, w * 0.55, w * 0.2, fill); }
  /** One charge: red disc with +, blue disc with −; the sign is drawn, so colour is never the only mark. */
  function sign(x, y, plus, r) {
    r = r || 11; var k = r * 0.55;
    return '<circle class="' + (plus ? 'plus' : 'minus') + '" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (plus ? '#dc2626' : '#2563eb') + '"/>' + line('M' + (x - k) + ',' + y + ' H' + (x + k) + (plus ? ' M' + x + ',' + (y - k) + ' V' + (y + k) : ''), '#ffffff', 3);
  }
  function signs(list, y, plus, r) { return list.map(function (x) { return sign(x, y, plus, r); }).join(''); }
  /** A zigzag from (x1, y1) to (x2, y2): dark edge below, yellow on top. */
  function bolt(x1, y1, x2, y2, n, w) {
    n = n || 5; w = w || 6; var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy), d = 'M' + x1 + ',' + y1;
    for (var i = 1; i < n; i++) { var s = (i % 2 ? 1 : -1) * 9; d += ' L' + (x1 + dx * i / n - dy / len * s).toFixed(1) + ',' + (y1 + dy * i / n + dx / len * s).toFixed(1); }
    d += ' L' + x2 + ',' + y2;
    return '<g class="bolt">' + line(d, BROWN, w + 4) + line(d, '#fde047', w) + '</g>';
  }
  /** Standing person, feet at (x, y), 62 tall; arm: where the right hand goes. */
  function person(x, y, color, arm) {
    return dot(x, y - 53, 9, '#fde68a') + line('M' + x + ',' + (y - 43) + ' V' + (y - 20) + ' M' + x + ',' + (y - 20) + ' l-7,20 M' + x + ',' + (y - 20) + ' l7,20', color || BLUE, 5) +
      line('M' + x + ',' + (y - 38) + ' l-10,14 M' + x + ',' + (y - 38) + (arm ? ' L' + arm : ' l10,14'), color || BLUE, 4);
  }
  function tree(x, y, h) { return line('M' + x + ',' + y + ' V' + (y - h * 0.6), BROWN, 12) + puff(x, y - h * 0.72, h * 0.3, h * 0.28, '#4d7c0f'); }
  function ground(y, h) { return '<rect x="0" y="' + y + '" width="400" height="' + h + '" fill="#d6d3a5"/>' + line('M0,' + y + ' H400', '#78716c', 3); }
  function house(x, y, w, h) { return rect(x, y - h, w, h, '#fff7ed', INK, 2) + '<polygon points="' + (x - 14) + ',' + (y - h) + ' ' + (x + w / 2) + ',' + (y - h - 44) + ' ' + (x + w + 14) + ',' + (y - h) + '" fill="#fca5a5" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function cow(x, y) { return line('M' + (x - 18) + ',' + (y - 20) + ' V' + y + ' M' + (x - 10) + ',' + (y - 20) + ' V' + y + ' M' + (x + 12) + ',' + (y - 20) + ' V' + y + ' M' + (x + 20) + ',' + (y - 20) + ' V' + y, INK, 4) + rect(x - 24, y - 40, 50, 24, '#ffffff', INK, 10) + rect(x + 20, y - 50, 20, 18, '#ffffff', INK, 6) + puff(x - 6, y - 29, 9, 6, INK); }

  /* ---------- game 1: how much charge can an air gap hold back? (invented rule: 2 portions for each square of air) ---------- */
  var HOLD = 2;
  var GAPS = [   // rows: [charge on the ball, squares of air]
    { id: 'g1', rows: [[6, 2], [9, 5], [3, 2]] },
    { id: 'g2', rows: [[9, 6], [1, 1], [7, 3]] },
    { id: 'g3', rows: [[3, 2], [9, 5], [5, 1]] },
    { id: 'g4', rows: [[8, 5], [9, 4], [5, 3]] },
    { id: 'g5', rows: [[9, 5], [7, 2], [1, 1]] },
    { id: 'g6', rows: [[8, 3], [9, 6], [3, 2]] }
  ];
  var ROWS = { r0: q('Hàng 1', 'Row 1'), r1: q('Hàng 2', 'Row 2'), r2: q('Hàng 3', 'Row 3') };
  function sparkRow(c) { var hit = c.rows.map(function (r, i) { return r[0] > HOLD * r[1] ? i : -1; }).filter(function (i) { return i >= 0; }); return 'r' + hit[0]; }
  GAPS.forEach(function (c) {
    var i = Number(sparkRow(c).slice(1)), r = c.rows[i];
    c.order = ['r0', 'r1', 'r2'];
    c.why = q('Quả cầu ở hàng này có ' + r[0] + ' phần điện, còn ' + r[1] + ' ô không khí chỉ cản được ' + HOLD * r[1] + ' phần.', 'The ball in this row has ' + r[0] + ' portions, while ' + r[1] + (r[1] > 1 ? ' squares' : ' square') + ' of air can hold back only ' + HOLD * r[1] + '.');
  });
  function drawGaps(c, open) {
    var s = '<rect width="400" height="264" rx="16" fill="#f8fafc"/>', win = Number(sparkRow(c).slice(1));
    c.rows.forEach(function (r, i) {
      var y = 50 + 82 * i, x = 118, end = x + 30 * r[1];
      s += lab(28, y + 8, String(i + 1), String(i + 1), GREY) + dot(88, y, 28, '#dbeafe', '#2563eb') + lab(88, y + 8, '−' + r[0], '−' + r[0], '#1d4ed8');
      for (var k = 0; k < r[1]; k++) s += '<rect class="air" x="' + (x + 30 * k) + '" y="' + (y - 15) + '" width="30" height="30" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
      s += dot(end + 28, y, 24, '#e2e8f0') + line('M' + (end + 28) + ',' + (y + 25) + ' v12 M' + (end + 16) + ',' + (y + 37) + ' h24 M' + (end + 22) + ',' + (y + 43) + ' h12', INK, 3);
      if (open && i === win) s += '<g data-spark="' + i + '">' + bolt(x, y, end + 4, y, 2 * r[1] + 1, 5) + '</g>';
    });
    return s;
  }

  /* ---------- game 2: the way lightning takes to a person ---------- */
  var WAY = { hit: q('Đánh thẳng', 'Direct strike'), side: q('Nhảy ngang', 'Side flash'), soil: q('Lan trong đất', 'Through the ground'), wire: q('Theo kim loại', 'Along metal') };
  var WAYS = [
    { id: 'w1', way: 'side', order: ['hit', 'side', 'wire'], ask: q('Sét đánh vào cây. Lan đứng sát gốc, cách thân 50 cm. Phần điện phóng qua không khí tới Lan theo lối nào?', 'Lightning hits a tree. Lan stands 50 cm from the trunk. Part of it jumps through the air to Lan. Which way is that?'),
      why: q('Điện đang chạy theo thân cây thì một phần phóng sang người đứng sát bên.', 'As the current runs down the trunk, part of it leaps to anyone standing close by.') },
    { id: 'w2', way: 'wire', order: ['wire', 'side', 'hit'], ask: q('Sét đánh vào đầu kia của hàng rào thép. Bình đang tựa tay vào đầu bên này. Điện tới Bình theo lối nào?', 'Lightning hits the far end of a steel fence. Binh is leaning on the near end. Which way does it reach Binh?'),
      why: q('Thép dẫn điện tốt nên điện chạy dọc hàng rào tới tay Bình, dù chỗ sét đánh ở xa.', 'Steel conducts well, so the current runs along the fence to Binh\'s hand, however far off the strike is.') },
    { id: 'w3', way: 'soil', order: ['soil', 'wire', 'side'], ask: q('Sét đánh vào cây. Con bò đứng cách cây 15 m, không chạm vật gì. Điện tới con bò theo lối nào?', 'Lightning hits a tree. A cow stands 15 m away, touching nothing. Which way does it reach the cow?'),
      why: q('Tới mặt đất, điện toả ra xung quanh, đi lên chân này và xuống chân kia của con bò.', 'At the ground the current spreads out, going up one leg of the cow and down another.') },
    { id: 'w4', way: 'wire', order: ['hit', 'soil', 'wire'], ask: q('Sét đánh trúng nhà. Hoa đang rửa tay ở vòi nối với ống nước kim loại. Điện dễ tới Hoa theo lối nào?', 'Lightning hits a house. Hoa is washing hands at a tap on a metal water pipe. Which way does it easily reach Hoa?'),
      why: q('Ống nước kim loại dẫn điện từ tường tới vòi, rồi tới tay ướt của Hoa.', 'The metal pipe carries the current from the wall to the tap, then to Hoa\'s wet hands.') },
    { id: 'w5', way: 'hit', order: ['side', 'soil', 'hit'], ask: q('Nam đứng trên đỉnh đồi trọc, cao hơn mọi thứ xung quanh. Tia sét từ mây dễ tới Nam theo lối nào nhất?', 'Nam stands on a bare hilltop, taller than everything around. Which way is a bolt from the cloud most likely to reach Nam?'),
      why: q('Tia sét hay nhắm vào vật cao, đứng một mình. Trên đỉnh đồi trọc, vật đó là Nam.', 'Lightning often picks tall, lone objects. On a bare hilltop that object is Nam.') },
    { id: 'w6', way: 'soil', order: ['side', 'soil', 'hit'], ask: q('Sét đánh xuống bãi cỏ cách lều 10 m. Vy nằm trên đất trong lều. Điện tới Vy theo lối nào?', 'Lightning hits the grass 10 m from a tent. Vy is lying on the ground inside. Which way does it reach Vy?'),
      why: q('Điện toả trong đất tới chỗ Vy. Nằm dài thì thân người chạm đất ở nhiều chỗ, càng nguy hiểm.', 'The current spreads through the ground to Vy. Lying down touches the ground at many places, which is even worse.') }
  ];
  function drawWay(c, open) {
    var g = 200, s = '<rect width="400" height="264" rx="16" fill="#e0f2fe"/>' + ground(g, 60), hot = '';
    function red(d) { return '<g data-path="' + c.way + '">' + line(d, '#dc2626', 5, ' stroke-dasharray="9 7"') + '</g>'; }
    function waves(x, to) { var d = ''; for (var k = 1; k <= 4; k++) { var e = x + (to - x) * k / 4, r = 14 + 4 * k; d += (d ? ' ' : '') + 'M' + e.toFixed(1) + ',' + (g + 8) + ' q' + (to > x ? 8 : -8) + ',' + r / 2 + ' 0,' + r; } return red('M' + x + ',' + (g + 18) + ' H' + to) + line(d, '#dc2626', 3); }
    if (c.id === 'w1') { s += cloud(130, 34, 90) + tree(130, g, 130) + bolt(130, 52, 130, 92, 3) + person(186, g); hot = red('M134,100 L134,150 L180,156'); }
    if (c.id === 'w2') {
      s += cloud(70, 34, 60) + line('M60,' + g + ' V130 M130,' + g + ' V130 M200,' + g + ' V130 M270,' + g + ' V130 M60,142 H270 M60,164 H270', GREY, 4) + bolt(66, 48, 60, 128, 5) + person(306, g, BLUE, '272,142');
      hot = red('M62,142 H272 L302,162');
    }
    if (c.id === 'w3') { s += cloud(80, 34, 70) + tree(80, g, 130) + bolt(80, 50, 80, 92, 3) + cow(310, g) + lab(196, 130, '15 m', '15 m'); hot = waves(84, 292); }
    if (c.id === 'w4') {
      s += cloud(90, 26, 60) + house(110, g, 200, 104) + line('M130,98 V170 H200', GREY, 7) + line('M200,170 V150 H214 V158', GREY, 6) + rect(196, 176, 34, 24, '#ffffff', INK, 3) + person(262, g, BLUE, '218,166') + bolt(96, 40, 124, 90, 4);
      hot = red('M130,100 V170 H200 V150 H214 L262,162');
    }
    if (c.id === 'w5') { s += cloud(200, 30, 80) + '<path d="M20,' + g + ' Q200,60 380,' + g + ' Z" fill="#bef264" stroke="#4d7c0f" stroke-width="3"/>' + person(200, 132); hot = '<g data-path="hit">' + bolt(200, 46, 200, 70, 3) + '</g>'; }
    if (c.id === 'w6') {
      s += cloud(80, 34, 70) + bolt(80, 50, 80, g, 7) + '<polygon points="236,200 304,122 372,200" fill="#fed7aa" stroke="' + INK + '" stroke-width="3"/>' + dot(270, g - 9, 8, '#fde68a') + line('M280,' + (g - 8) + ' H336', BLUE, 7) + lab(176, 130, '10 m', '10 m');
      hot = waves(84, 330);
    }
    return s + (open ? hot : '');
  }

  var GAMES = [
    { task: 'p8li-t1', name: q('Tia lửa', 'Spark'), item: q('Bảng', 'Board'), list: GAPS, labels: ROWS, end: sparkRow, draw: drawGaps,
      ask: function () { return q('Mỗi ô không khí cản được ' + HOLD + ' phần điện. Tia lửa nhảy ở hàng nào?', 'Each square of air can hold back ' + HOLD + ' portions of charge. In which row does a spark jump?'); },
      alt: q('Ba hàng, mỗi hàng có một quả cầu ghi số phần điện âm, vài ô không khí và một quả cầu nối đất; đoán xong mới hiện tia lửa', 'Three rows, each with a ball marked with its negative charge, some squares of air and an earthed ball; the spark shows after the guess') },
    { task: 'p8li-t2', name: q('Lối đi của sét', 'The way in'), item: q('Cảnh', 'Scene'), list: WAYS, labels: WAY, end: function (c) { return c.way; }, draw: drawWay,
      ask: function (c) { return c.ask; },
      alt: q('Một cảnh ngoài trời hoặc trong nhà khi có sét; đoán xong mới hiện đường đi của dòng điện', 'A scene outdoors or at home during lightning; the path of the current shows after the guess') }
  ];
  var NEED = 4;

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    function free() { Object.keys(lock).forEach(function (k) { delete lock[k]; }); }
    return {
      ok: ok, lock: lock, count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) { ok[id] = true; out.freed = Object.keys(lock).length > 0; free(); return out; }
        lock[id] = true;
        if (ids.every(function (k) { return ok[k] || lock[k]; })) { out.reopened = true; free(); }
        return out;
      }
    };
  }

  function mount(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, mode = 0, redraw = [];
    KL.ui.addStyle('p8-lightning-w', '.p8li .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8li .wk-seg{flex-wrap:wrap}.p8li .wk-seg button{min-height:46px;min-width:48px}.p8li .wk-group{margin-top:.6rem}');
    var wrap = h('div.p8li');
    host.appendChild(wrap);
    /** A labelled group of buttons, made once; look(value) is read again after each press. */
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
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), [0, 1], function (v) { return { pressed: mode === v, label: GAMES[v].name }; }, function (v) { mode = v; }));
    GAMES.forEach(function (g, gi) {
      var st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; })), was = '';
      function now() { return g.list[st.at]; }
      function full(c) { var e = g.labels[g.end(c)]; return q(e.vi + '. ' + c.why.vi, e.en + '. ' + c.why.en); }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var pic = S.create(400, 264, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask' + gi }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' + gi });
      var panel = h('div', { 'data-role': 'panel' + gi }, [
        seg('case' + gi, q('Con chọn câu', 'Pick one'), g.list.map(function (_, i) { return i; }), function (i) {
          var id = g.list[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = ' ' + (i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
          return { pressed: st.at === i, mark: m, label: q(g.item.vi + t, g.item.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg('pick' + gi, q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === g.end(c), f = full(c), res, tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (b.count() >= NEED) ctx.done(g.task);
        }),
        msg]);
      wrap.appendChild(panel);
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== gi;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(g.ask(c))); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Con đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  mount.model = { sparkRow: sparkRow, marks: marks, GAMES: GAMES, GAPS: GAPS, WAYS: WAYS, HOLD: HOLD, NEED: NEED,
    draw: { line: line, rect: rect, dot: dot, lab: lab, puff: puff, cloud: cloud, sign: sign, signs: signs, bolt: bolt, person: person, tree: tree, ground: ground, house: house, cow: cow } };
  KL.registerWidget('p8-lightning/storm-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
