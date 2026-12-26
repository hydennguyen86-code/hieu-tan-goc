/* Widget for p8-circuit-protection. Game 1: a fuse and a wire with numbers, what happens? Game 2: a relay, what does the second circuit do?
 * Every guess comes before its result; only the first guess of a case counts. The drawings are shared with lesson.js through .model.draw. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  var S = KL.svg, INK = '#334155', RED = '#b91c1c', BLUE = '#0369a1', GREY = '#64748b', COPPER = '#c2410c';
  function q(vi, en) { return { vi: vi, en: en }; }

  /* ---------- drawing ---------- */
  function line(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }
  function rect(x, y, w, h, fill, stroke, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 6 : r) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="2.5"/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2.5"/>'; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || '#0f172a', anchor: anchor }); }
  /** Cell symbol on a horizontal wire; it needs a gap of 18 in the wire. */
  function cell(x, y) { return line('M' + (x - 9) + ',' + (y - 16) + ' v32', INK, 3) + '<path d="M' + (x + 9) + ',' + (y - 9) + ' v18" fill="none" stroke="' + INK + '" stroke-width="7"/>'; }
  function lamp(x, y, lit) {
    var rays = lit ? [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { var c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return a % 180 === 90 ? '' : line('M' + (x + 22 * c).toFixed(1) + ',' + (y + 22 * s).toFixed(1) + ' L' + (x + 30 * c).toFixed(1) + ',' + (y + 30 * s).toFixed(1), '#d97706', 3); }).join('') : '';
    return '<g class="lamp" data-lit="' + (lit ? 1 : 0) + '">' + dot(x, y, 17, lit ? '#fde047' : '#ffffff') + line('M' + (x - 12) + ',' + (y - 12) + ' l24,24 M' + (x + 12) + ',' + (y - 12) + ' l-24,24', INK, 2.5) + rays + '</g>';
  }
  /** A glass fuse, 76 wide, centred on (x, y). */
  function fuse(x, y, blown) {
    return '<g class="fuse" data-blown="' + (blown ? 1 : 0) + '">' + rect(x - 38, y - 15, 76, 30, '#ffffff', GREY, 8) + rect(x - 38, y - 15, 14, 30, '#cbd5e1', GREY, 4) + rect(x + 24, y - 15, 14, 30, '#cbd5e1', GREY, 4) +
      (blown ? line('M' + (x - 24) + ',' + y + ' h12 M' + (x + 24) + ',' + y + ' h-12', INK, 3) + dot(x - 6, y + 7, 2.5, INK) + dot(x + 7, y + 8, 2.5, INK) : line('M' + (x - 24) + ',' + y + ' h48', INK, 3)) + '</g>';
  }
  function waves(xs, y) { return xs.map(function (x) { return line('M' + x + ',' + y + ' q-7,-7 0,-14 q7,-7 0,-14', RED, 3); }).join(''); }

  /** What the relay does. nc: the contacts touch when the strip is let go. */
  function relayState(o) {
    var live = !!o.k && !o.dead, pull = live && !o.copper, touch = o.nc ? !pull : pull;
    return { live: live, pull: pull, touch: touch, lit: touch && !o.cut };
  }
  /** The head of a relay: strip on a pivot, spring, contact stud, coil. */
  function head(o) {
    var st = relayState(o), tip = o.nc ? (st.pull ? 80 : 54) : (st.pull ? 84 : 58), at = function (x) { return 66 + (tip - 66) * (x - 120) / 112; };
    var coil = '';
    for (var i = 0; i < 6; i++) coil += line('M152,' + (114 + 12 * i) + ' L184,' + (108 + 12 * i), st.live ? BLUE : GREY, 5);
    return line('M150,30 l-6,6 l12,6 l-12,6 l12,6 L150,' + at(150).toFixed(1), GREY, 2.5) + line('M138,30 H162', INK, 4) +
      rect(161, 90, 14, 96, '#cbd5e1', INK, 2) + coil +
      line('M120,66 L232,' + tip, o.copper ? COPPER : '#475569', 8, ' class="strip" data-touch="' + (st.touch ? 1 : 0) + '"') + dot(120, 66, 6, '#ffffff') +
      dot(230, o.nc ? 43 : 95, 6, '#ffffff');
  }
  /** Two separate loops, about 400 x 212. Blue thick wire = current flows there. */
  function relay(o) {
    var st = relayState(o), a = st.live ? BLUE : INK, b = st.lit ? BLUE : INK, wa = st.live ? 4.5 : 3, wb = st.lit ? 4.5 : 3, stud = o.nc ? 43 : 95;
    return line('M150,118 H124 V92 H98 M60,92 H28 V200 H71 M89,200 H124 V178 H150', a, wa) +
      line('M60,92 L98,' + (o.k ? 92 : 72), INK, 4) + dot(60, 92, 4, '#ffffff') + dot(98, 92, 4, '#ffffff') + cell(80, 200) + lab(78, 62, 'K', 'K') +
      line('M120,60 V14 H356 V93 M356,127 V200 H319 M301,200 H' + (o.cut ? '288 M268,200 H262' : '262') + ' V' + stud + ' H236', b, wb) + (o.cut ? dot(288, 200, 4, '#ffffff') + dot(268, 200, 4, '#ffffff') : '') +
      cell(310, 200) + lamp(356, 110, st.lit) + head(o);
  }
  function loops() { return lab(76, 240, 'Mạch 1', 'Circuit 1') + lab(318, 240, 'Mạch 2', 'Circuit 2'); }

  /* ---------- cases ---------- */
  /** Simple model: over the fuse number the circuit is cut; if the fuse lets it pass, the wire decides. */
  function outcome(c) { return c.now > c.fuse ? 'cut' : c.now > c.wire ? 'hot' : 'run'; }
  var ENDS = { run: q('Máy chạy bình thường', 'It runs normally'), cut: q('Cầu chì ngắt mạch', 'The fuse cuts it off'), hot: q('Dây nóng quá mức', 'The wire gets too hot') };
  var FUSES = [
    { id: 'f1', now: 2, fuse: 3, wire: 10, order: ['run', 'hot', 'cut'], why: q('2 A nhỏ hơn cả hai mức kia.', '2 A is below both limits.') },
    { id: 'f2', now: 25, fuse: 10, wire: 16, order: ['hot', 'run', 'cut'], why: q('25 A vượt xa 10 A nên dây chảy đứt trước khi dây dẫn kịp nóng quá.', '25 A is far above 10 A, so the fuse melts before the wire gets too hot.') },
    { id: 'f3', now: 18, fuse: 32, wire: 12, order: ['run', 'cut', 'hot'], why: q('Cầu chì 32 A cho 18 A đi qua, còn dây chỉ chịu được 12 A.', 'The 32 A fuse lets 18 A through, but the wire can bear only 12 A.') },
    { id: 'f4', now: 40, fuse: 8, wire: 12, order: ['hot', 'cut', 'run'], why: q('40 A vượt xa 8 A nên cầu chì đứt.', '40 A is far above 8 A, so the fuse blows.') },
    { id: 'f5', now: 22, fuse: 40, wire: 15, order: ['cut', 'hot', 'run'], why: q('22 A chưa tới mức 40 A nên cầu chì không đứt, dây thì đã quá 15 A.', '22 A is below 40 A, so the fuse stays whole while the wire is past 15 A.') },
    { id: 'f6', now: 7, fuse: 13, wire: 18, order: ['run', 'cut', 'hot'], why: q('7 A chưa tới mức của cầu chì và cũng chưa tới mức của dây.', '7 A is below the fuse number and below the wire limit.') }
  ];
  var LAMP = { on: q('Từ tắt thành sáng', 'From off to on'), off: q('Từ sáng thành tắt', 'From on to off'), same: q('Vẫn như cũ', 'No change') };
  /* before / after: what relay() draws */
  var RELAYS = [
    { id: 'r1', before: { k: 0 }, after: { k: 1 }, order: ['same', 'on', 'off'], ask: q('Con đóng K.', 'You close K.'), why: q('Nam châm hút lá sắt xuống, chạm tiếp điểm, mạch 2 kín.', 'The magnet pulls the strip down onto the contact and circuit 2 is closed.') },
    { id: 'r2', before: { k: 0, dead: 1 }, after: { k: 1, dead: 1 }, order: ['same', 'off', 'on'], ask: q('Pin của mạch 1 đã hết sạch. Con đóng K.', 'The cell in circuit 1 is completely flat. You close K.'), why: q('Mạch 1 không có dòng điện nên không có lực hút.', 'No current in circuit 1 means no pull.') },
    { id: 'r3', before: { k: 0, nc: 1 }, after: { k: 1, nc: 1 }, order: ['off', 'on', 'same'], ask: q('Rơ-le này có tiếp điểm ở phía trên lá sắt. Con đóng K.', 'This relay has its contact above the strip. You close K.'), why: q('Lá sắt bị hút xuống, rời tiếp điểm ở trên, mạch 2 hở.', 'The strip is pulled down, away from the upper contact, and circuit 2 opens.') },
    { id: 'r4', before: { k: 1, nc: 1 }, after: { k: 0, nc: 1 }, order: ['off', 'same', 'on'], ask: q('Tiếp điểm ở phía trên, K đang đóng. Con mở K.', 'The contact is above and K is closed. You open K.'), why: q('Hết lực hút, lò xo kéo lá sắt lên chạm tiếp điểm.', 'With no pull, the spring lifts the strip onto the contact.') },
    { id: 'r5', before: { k: 0, nc: 1, cut: 1 }, after: { k: 1, nc: 1, cut: 1 }, order: ['on', 'off', 'same'], ask: q('Dây của mạch 2 bị đứt một chỗ. Con đóng K.', 'The wire of circuit 2 is broken at one place. You close K.'), why: q('Lá sắt có bị hút, nhưng mạch 2 đã hở sẵn ở chỗ đứt.', 'The strip does move, but circuit 2 is already open at the break.') },
    { id: 'r6', before: { k: 1 }, after: { k: 0 }, order: ['on', 'off', 'same'], ask: q('Tiếp điểm ở phía dưới, K đang đóng. Con mở K.', 'The contact is below and K is closed. You open K.'), why: q('Hết lực hút, lò xo kéo lá sắt lên, rời tiếp điểm.', 'With no pull, the spring lifts the strip off the contact.') }
  ];
  function change(c) { var a = relayState(c.before).lit, b = relayState(c.after).lit; return a === b ? 'same' : b ? 'on' : 'off'; }
  var NEED = 4;

  function drawFuse(c, open) {
    var end = outcome(c), hot = open && end === 'hot', cut = open && end === 'cut', s = '<rect width="400" height="264" rx="16" fill="#f8fafc"/>';
    s += line('M14,56 H52 M128,56 H320', hot ? '#dc2626' : INK, hot ? 9 : 6, ' class="feed" data-hot="' + (hot ? 1 : 0) + '"') + fuse(90, 56, cut) + (hot ? waves([170, 220, 270], 46) : '');
    s += open ? lamp(338, 56, !cut) : dot(338, 56, 20, '#ffffff') + lab(338, 64, '?', '?');
    [['Dòng điện', 'Current', c.now, '#0369a1'], ['Cầu chì', 'Fuse', c.fuse, '#ca8a04'], ['Dây chịu', 'Wire limit', c.wire, '#64748b']].forEach(function (b, i) {
      var y = 118 + 52 * i;
      s += lab(12, y, b[0], b[1], INK, 'start') + '<rect class="bar" x="150" y="' + (y - 16) + '" width="' + 4 * b[2] + '" height="26" fill="' + b[3] + '"/>' + lab(162 + 4 * b[2], y + 5, b[2] + ' A', b[2] + ' A', INK, 'start');
    });
    return s;
  }
  function drawRelay(c, open) { return '<rect width="400" height="272" rx="16" fill="#f8fafc"/>' + relay(open ? c.after : c.before) + loops(); }

  var GAMES = [
    { task: 'p8cp-t1', name: q('Cầu chì và dây', 'Fuse and wire'), item: q('Mạch', 'Circuit'), list: FUSES, labels: ENDS, end: outcome, h: 264, draw: drawFuse,
      ask: function (c) { return q('Dòng điện ' + c.now + ' A chạy lâu trong mạch. Chuyện gì xảy ra?', 'A current of ' + c.now + ' A keeps flowing. What happens?'); },
      alt: q('Dây dẫn đi qua một cầu chì tới máy, bên dưới là ba thanh so dòng điện, mức cầu chì và mức dây chịu được; đoán xong mới hiện kết quả', 'A wire goes through a fuse to an appliance; three bars compare the current, the fuse number and the wire limit; the result shows after the guess') },
    { task: 'p8cp-t2', name: q('Rơ-le', 'Relay'), item: q('Rơ-le', 'Relay'), list: RELAYS, labels: LAMP, end: change, h: 272, draw: drawRelay,
      ask: function (c) { return q(c.ask.vi + ' Đèn ở mạch 2 thế nào?', c.ask.en + ' What does the lamp in circuit 2 do?'); },
      alt: q('Mạch 1 có pin, công tắc K và cuộn dây nam châm điện. Mạch 2 có pin, đèn, lá sắt và tiếp điểm; đoán xong mới hiện kết quả', 'Circuit 1 has a cell, switch K and an electromagnet coil. Circuit 2 has a cell, a lamp, the iron strip and a contact; the result shows after the guess') }
  ];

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
    KL.ui.addStyle('p8-circuit-protection-w', '.p8cp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8cp .wk-seg{flex-wrap:wrap}.p8cp .wk-seg button{min-height:46px;min-width:48px}.p8cp .wk-group{margin-top:.6rem}');
    var wrap = h('div.p8cp');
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
      var pic = S.create(400, g.h, { alt: g.alt });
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

  mount.model = { outcome: outcome, relayState: relayState, change: change, marks: marks, GAMES: GAMES, FUSES: FUSES, RELAYS: RELAYS, NEED: NEED,
    draw: { line: line, rect: rect, dot: dot, lab: lab, cell: cell, lamp: lamp, fuse: fuse, waves: waves, head: head, relay: relay, loops: loops } };
  KL.registerWidget('p8-circuit-protection/guard-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
