/* Widget for p9-induction-ac: predict the needle of a galvanometer, then watch it. Only the first guess of each experiment counts.
 * The needle is worked out from the field lines through the coil (their rate of change), never typed in by hand. */
(function (root) {
  'use strict';
  var KL = root.KL;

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

  /* ---------- the physics: p runs from 0 (start) to 1 (everything at rest again) ---------- */
  var FAR = 70, NEAR = -20;   // gap between the north pole and the coil; below 0 the pole is inside the coil
  function smooth(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function gap(c, p) {
    if (c.move === 'in') return FAR + (NEAR - FAR) * smooth(p / 0.6);
    if (c.move === 'out') return NEAR + (FAR - NEAR) * smooth(p / 0.6);
    if (c.move === 'inout') return FAR + (NEAR - FAR) * (1 - Math.cos(4 * Math.PI * smooth(p / 0.9))) / 2;
    return FAR;
  }
  /** Field lines through the coil (any unit). A turning magnet sends them through one way, then the other way. */
  function lines(c, p) {
    if (c.move === 'turn') return 6 * Math.cos(4 * Math.PI * smooth(p / 0.9));
    if (c.move === 'switch') return 6 * smooth((p - 0.3) / 0.2);
    if (c.move === 'roll' || c.move === 'rest') return 6;
    return 10 / (1 + Math.pow((gap(c, p) - NEAR) / 45, 2));
  }
  function rate(c, p) { return c.open ? 0 : (lines(c, Math.min(1, p + 0.002)) - lines(c, Math.max(0, p - 0.002))) / 0.004; }
  /** Largest swing to each side, as a part of the largest swing of all. */
  function swings(c) {
    var hi = 0, lo = 0;
    for (var i = 0; i <= 200; i++) { var r = rate(c, i / 200); hi = Math.max(hi, r); lo = Math.min(lo, r); }
    return { right: hi, left: -lo, top: Math.max(hi, -lo) };
  }
  function needle(c, p) { var s = swings(c); return s.top < 1e-6 ? 0 : 35 * rate(c, p) / s.top; }
  function inducedSign(dPhi) { return dPhi > 0 ? 1 : dPhi < 0 ? -1 : 0; }
  function reversalsPerSec(freqHz) { return 2 * freqHz; }

  /* ---------- the experiments; "right" is the key of the right option, "order" the order of the buttons ---------- */
  var SIDE = {
    left: { vi: 'Lệch sang trái', en: 'It swings left' }, right: { vi: 'Lệch sang phải', en: 'It swings right' }, none: { vi: 'Đứng ở vạch 0', en: 'It stays at 0' }
  };
  var KIND = {
    none: { vi: 'Không có dòng điện', en: 'No current' }, once: { vi: 'Có một lát, chỉ một chiều', en: 'For a moment, one way only' }, both: { vi: 'Có, đổi chiều qua lại', en: 'Yes, back and forth' }
  };
  var SIDES = [
    { id: 'pull', move: 'out', part: 'magnet', right: 'left', order: ['right', 'none', 'left'],
      ask: { vi: 'Kéo nam châm ra xa cuộn dây.', en: 'Pull the magnet away from the coil.' },
      why: { vi: 'Số đường sức từ qua cuộn dây giảm nên kim lệch ngược với lúc lại gần, tức là sang trái.', en: 'Fewer field lines go through the coil, so the needle swings the opposite way: left.' } },
    { id: 'roll', move: 'roll', part: 'magnet', right: 'none', order: ['left', 'none', 'right'],
      ask: { vi: 'Nam châm không lại gần, không ra xa. Nó chỉ xoay tròn quanh trục dọc của nó, như cái bút lăn giữa hai ngón tay.', en: 'The magnet comes no closer and goes no farther. It only rolls about its long axis, like a pen between two fingers.' },
      why: { vi: 'Nam châm có chuyển động, nhưng số đường sức từ qua cuộn dây vẫn như cũ. Kim đứng ở vạch 0.', en: 'The magnet does move, but the number of field lines through the coil stays the same. The needle stays at 0.' } },
    { id: 'coilin', move: 'in', part: 'coil', right: 'right', order: ['left', 'right', 'none'],
      ask: { vi: 'Nam châm nằm yên. Con đẩy cuộn dây lại gần nam châm.', en: 'The magnet stays put. You push the coil towards it.' },
      why: { vi: 'Vật nào chuyển động cũng được. Hai vật gần nhau hơn thì số đường sức từ qua cuộn dây tăng, kim lệch sang phải.', en: 'Either one may move. When they get closer, more field lines go through the coil and the needle swings right.' } },
    { id: 'coilout', move: 'out', part: 'coil', right: 'left', order: ['left', 'none', 'right'],
      ask: { vi: 'Nam châm nằm yên. Con kéo cuộn dây ra xa nam châm.', en: 'The magnet stays put. You pull the coil away from it.' },
      why: { vi: 'Hai vật xa nhau hơn thì số đường sức từ qua cuộn dây giảm, kim lệch sang trái.', en: 'When they get farther apart, fewer field lines go through the coil and the needle swings left.' } },
    { id: 'strong', move: 'rest', part: 'none', right: 'none', order: ['right', 'left', 'none'],
      ask: { vi: 'Một nam châm mạnh gấp đôi đã nằm yên sẵn trong lòng cuộn dây. Kim lúc này thế nào?', en: 'A magnet twice as strong is already lying still inside the coil. What does the needle do now?' },
      why: { vi: 'Nhiều đường sức từ hơn, nhưng số đó không thay đổi. Kim đứng ở vạch 0.', en: 'There are more field lines, but their number does not change. The needle stays at 0.' } }
  ];
  var KINDS = [
    { id: 'push', move: 'in', part: 'magnet', right: 'once', order: ['both', 'once', 'none'],
      ask: { vi: 'Đẩy nam châm vào cuộn dây rồi để nó nằm yên ở đó.', en: 'Push the magnet into the coil, then leave it there.' },
      why: { vi: 'Số đường sức từ chỉ tăng trong lúc đẩy. Nam châm dừng thì dòng điện hết.', en: 'The field lines only increase during the push. When the magnet stops, the current ends.' } },
    { id: 'shake', move: 'inout', part: 'magnet', right: 'both', order: ['once', 'both', 'none'],
      ask: { vi: 'Đẩy nam châm vào, kéo ra, lại đẩy vào, kéo ra.', en: 'Push the magnet in, pull it out, push it in and pull it out again.' },
      why: { vi: 'Số đường sức từ tăng, giảm, rồi lại tăng, giảm. Dòng điện cứ thế đổi chiều.', en: 'The field lines increase, decrease, increase, decrease. The current changes direction each time.' } },
    { id: 'cut', move: 'turn', part: 'magnet', open: true, right: 'none', order: ['none', 'both', 'once'],
      ask: { vi: 'Nam châm quay trước cuộn dây, nhưng dây nối bị đứt một chỗ.', en: 'The magnet turns in front of the coil, but the wire is broken in one place.' },
      why: { vi: 'Mạch hở nên dòng điện không chạy được. Cuộn dây phải là một mạch kín.', en: 'The circuit is open, so no current can flow. The coil has to be part of a closed circuit.' } },
    { id: 'switch', move: 'switch', part: 'none', right: 'once', order: ['none', 'both', 'once'],
      ask: { vi: 'Thay nam châm bằng nam châm điện chạy pin. Con đóng công tắc rồi để nguyên như thế.', en: 'Swap the magnet for a battery electromagnet. You close the switch and leave it closed.' },
      why: { vi: 'Lúc đóng công tắc, từ trường mới xuất hiện nên số đường sức từ tăng. Sau đó từ trường không đổi nữa, kim về 0.', en: 'As the switch closes, the field appears and the lines increase. After that the field is steady and the needle goes back to 0.' } },
    { id: 'turn', move: 'turn', part: 'magnet', right: 'both', order: ['both', 'none', 'once'],
      ask: { vi: 'Nam châm quay tròn trước cuộn dây, hai cực lần lượt đi ngang qua.', en: 'The magnet spins in front of the coil, so its two poles pass by in turn.' },
      why: { vi: 'Mỗi lần một cực đi ngang qua, số đường sức từ đang tăng chuyển sang giảm nên dòng điện đổi chiều.', en: 'Each time a pole passes, the lines stop increasing and start decreasing, so the current changes direction.' } }
  ];
  var NEED = 4;
  var GAMES = [
    { id: 'side', task: 'p9ia-t1', name: { vi: 'Kim lệch về đâu?', en: 'Which way?' }, cases: SIDES, opts: SIDE },
    { id: 'kind', task: 'p9ia-t2', name: { vi: 'Dòng điện kiểu nào?', en: 'What kind of current?' }, cases: KINDS, opts: KIND }
  ];

  /* ---------- picture, width 400 ---------- */
  var Y = 156, MAG = 110, RED = '#dc2626', BLUE = '#2563eb', COPPER = '#b45309';
  function r1(v) { return Math.round(v * 10) / 10; }
  function rot(cx, cy, x, y, a) { return r1(cx + x * Math.cos(a) - y * Math.sin(a)) + ',' + r1(cy + x * Math.sin(a) + y * Math.cos(a)); }
  function letter(x, y, s) { return KL.svg.t(r1(x), r1(y + 8), s, s, { size: 23, weight: 700, fill: '#ffffff' }); }
  /** A bar magnet, its middle at (cx, cy), turned by a (radians); the letters stay upright. */
  function magnet(cx, cy, len, thick, a, off) {
    function half(from, to, fill) { return '<polygon points="' + [rot(cx, cy, from, -thick / 2, a), rot(cx, cy, to, -thick / 2, a), rot(cx, cy, to, thick / 2, a), rot(cx, cy, from, thick / 2, a)].join(' ') + '" fill="' + fill + '" stroke="#0f172a" stroke-width="2"/>'; }
    return half(-len / 2, 0, BLUE) + half(0, len / 2, RED) + letter(cx - off * Math.cos(a), cy - off * Math.sin(a), 'S') + letter(cx + off * Math.cos(a), cy + off * Math.sin(a), 'N');
  }
  /** Five loops from x = L to L + 60. The magnet is drawn between the back halves and the front halves. */
  function loops(L, front) {
    var s = '', k = front ? 10.7 : -10.7;
    for (var i = 0; i < 5; i++) { var x = L + 8 + 11 * i; s += '<path d="M' + x + ',' + (Y - 44) + ' C' + r1(x + k) + ',' + (Y - 44) + ' ' + r1(x + k) + ',' + (Y + 44) + ' ' + x + ',' + (Y + 44) + '" fill="none" stroke="' + (front ? COPPER : '#d6a06a') + '" stroke-width="4"/>'; }
    return s;
  }
  function hand(gx, gy, deg, ghost) {
    var a = deg * Math.PI / 180;
    return '<path class="' + (ghost ? 'ghost' : 'needle') + '" d="M' + gx + ',' + (gy + 26) + ' L' + r1(gx + 56 * Math.sin(a)) + ',' + r1(gy + 26 - 56 * Math.cos(a)) + '" fill="none" stroke="' + (ghost ? '#94a3b8' : RED) + '" stroke-width="4" stroke-linecap="round"' + (ghost ? ' stroke-dasharray="6 6"' : '') + '/>';
  }
  function dial(gx, gy, deg, ghosts) {
    var s = '<circle cx="' + gx + '" cy="' + gy + '" r="44" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>';
    [-35, -17.5, 0, 17.5, 35].forEach(function (d) { var a = d * Math.PI / 180; s += '<path d="M' + r1(gx + 58 * Math.sin(a)) + ',' + r1(gy + 26 - 58 * Math.cos(a)) + ' L' + r1(gx + 64 * Math.sin(a)) + ',' + r1(gy + 26 - 64 * Math.cos(a)) + '" stroke="#1e293b" stroke-width="2.5"/>'; });
    return s + ghosts.map(function (g) { return hand(gx, gy, g, true); }).join('') + hand(gx, gy, deg) + '<circle cx="' + gx + '" cy="' + (gy + 26) + '" r="5" fill="#0f172a"/>' + KL.svg.t(gx, gy - 50, '0', '0', { size: 23, weight: 700, fill: '#0f172a' });
  }
  /** c at moment p; seen = the result may be shown (dashed needles: the swings during the motion). */
  function picture(c, p, seen) {
    var S = KL.svg, g = gap(c, p), L = 195, tip = 125, s = '<rect width="400" height="244" rx="16" fill="#f8fafc"/>', body = '', arrow = '';
    if (c.part === 'coil') L = tip + g; else tip = L - g;
    if (c.move === 'rest') L = 130;
    L = r1(L); tip = r1(tip);
    s += '<path d="M' + (L + 8) + ',' + (Y + 44) + ' V222 H' + (c.open ? '262 M294,222 H' : '') + '350 V112" fill="none" stroke="#334155" stroke-width="3"/><path d="M' + (L + 52) + ',' + (Y + 44) + ' V208 H312 V112" fill="none" stroke="#334155" stroke-width="3"/>';
    if (c.open) s += '<path class="break" d="M262,222 L270,232 M294,222 L286,232" stroke="#334155" stroke-width="3"/>';
    if (c.move === 'rest') body = magnet(L + 30, Y, 170, 50, 0, 66);
    else if (c.move === 'turn') { var a = 4 * Math.PI * smooth(p / 0.9); body = magnet(106, Y, 110, 40, p >= 1 ? 0 : a, 28); }
    else if (c.move === 'switch') {
      var on = p > 0.3, w = '';
      for (var i = 0; i < 7; i++) w += 'M' + (68 + 14 * i) + ',' + (Y - 24) + ' l8,48 ';
      body = '<rect x="52" y="' + (Y - 18) + '" width="118" height="36" fill="#94a3b8" stroke="#0f172a" stroke-width="2"/><path d="' + w + '" fill="none" stroke="' + COPPER + '" stroke-width="4"/>' +
        '<path d="M68,' + (Y - 24) + ' H30 V94 H52 M160,' + (Y + 24) + ' H182 V94 H150 M66,94 H104" fill="none" stroke="#334155" stroke-width="3"/><path d="M52,78 V110 M66,86 V102" stroke="#0f172a" stroke-width="4"/>' +
        '<path class="' + (on ? 'closed' : 'opened') + '" d="M104,94 L' + (on ? '150,94' : '142,70') + '" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/><circle cx="104" cy="94" r="4" fill="#0f172a"/><circle cx="150" cy="94" r="4" fill="#0f172a"/>';
    } else body = magnet(tip - MAG / 2, Y, MAG, c.move === 'roll' ? 44 : 40, 0, 20);
    if (c.move === 'roll' && p > 0 && p < 1) body += '<path d="M' + (tip - MAG) + ',' + r1(Y + 20 * Math.cos(12 * Math.PI * p)) + ' h' + MAG + '" stroke="#ffffff" stroke-width="2"/>';
    if (!seen) {
      var m = tip - MAG / 2, up = Y - 40;
      if (c.part === 'coil') arrow = c.move === 'in' ? S.arrow(L + 58, 90, L + 4, 90) : S.arrow(L + 4, 90, L + 58, 90);
      else if (c.move === 'in') arrow = S.arrow(m - 32, up, m + 32, up);
      else if (c.move === 'out') arrow = S.arrow(m + 32, up, m - 32, up);
      else if (c.move === 'inout') arrow = S.arrow(m - 32, up - 10, m + 32, up - 10) + S.arrow(m + 32, up + 8, m - 32, up + 8);
      else if (c.move === 'turn') arrow = '<path d="M62,90 C88,72 124,72 150,90 M133,88 L150,90 L143,75" fill="none" stroke="#64748b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
      else if (c.move === 'roll') arrow = '<path d="M' + (m - 8) + ',' + (Y - 32) + ' C' + (m - 34) + ',' + (Y - 62) + ' ' + (m + 34) + ',' + (Y - 62) + ' ' + (m + 10) + ',' + (Y - 32) + ' M' + (m + 11) + ',' + (Y - 48) + ' L' + (m + 10) + ',' + (Y - 32) + ' L' + (m + 26) + ',' + (Y - 38) + '" fill="none" stroke="#64748b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    var w2 = swings(c), ghosts = [];
    if (seen && w2.right > 1e-6) ghosts.push(35 * w2.right / w2.top);
    if (seen && w2.left > 1e-6) ghosts.push(-35 * w2.left / w2.top);
    return s + loops(L, false) + body + loops(L, true) + arrow + dial(331, 80, seen ? needle(c, p) : 0, ghosts);
  }

  var model = { inducedSign: inducedSign, reversalsPerSec: reversalsPerSec, marks: marks, gap: gap, lines: lines, rate: rate, swings: swings, needle: needle, GAMES: GAMES, NEED: NEED, FAR: FAR, NEAR: NEAR };

  var AGAIN = { vi: ' Con đoán đúng một thí nghiệm mới rồi quay lại thí nghiệm này.', en: ' Get a new experiment right, then come back to this one.' };
  var REOPEN = { vi: ' Con được thử lại các thí nghiệm còn lại.', en: ' You can try the remaining experiments again.' };
  var FREED = { vi: ' Thí nghiệm đoán sai lúc trước đã mở lại.', en: ' The ones you missed are open again.' };
  var DASH = { vi: ' Kim nét đứt cho thấy lúc đang có dòng điện, kim liền nét là lúc cuối.', en: ' The dashed needle shows the moment with current, the solid one shows the end.' };
  function join(a, b) { return b ? { vi: a.vi + b.vi, en: a.en + b.en } : a; }

  function magnetCoil(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('p9-induction-ac-w', '.p9ia .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p9ia .wk-seg button,.p9ia .wk-btn{min-height:46px;min-width:46px}.p9ia .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], seen: [null, null], note: [null, null], p: 1 }, stop = null, redraw = [];
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    function halt() { if (stop) stop(); stop = null; st.p = 1; }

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

    var pic = S.create(400, 244, { alt: { vi: 'Nam châm, cuộn dây và điện kế có kim; đoán xong kim mới chạy', en: 'A magnet, a coil and a galvanometer; the needle moves after the guess' } });
    pic.setAttribute('data-role', 'picture');
    var ask = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' }), asked = '';
    var picked = [null, null];

    function run() {
      halt();
      if (typeof root.requestAnimationFrame !== 'function' || S.reducedMotion()) return;
      st.p = 0;
      stop = S.animate(host, function (dt) { st.p = Math.min(1, st.p + dt / 3.2); draw(); if (st.p >= 1) halt(); });
    }
    function guess(i) {
      var g = st.game, G = GAMES[g], c = now(), b = book[g];
      if (st.seen[g] && !b.ok[c.id] && !b.lock[c.id]) st.seen[g] = null;   // opened again: a new guess starts it afresh
      if (st.seen[g]) { st.note[g] = { vi: 'Thí nghiệm này đã chạy rồi. Con chọn thí nghiệm khác nhé.', en: 'This experiment has been run already. Pick another one.' }; return; }
      var right = c.order[i] === c.right, res = b.guess(c.id, right);
      picked[g] = i; st.seen[g] = c.id;
      st.note[g] = join(join({ vi: right ? 'Đúng. ' : 'Chưa đúng. ', en: right ? 'Right. ' : 'Not yet. ' }, c.why), join(swings(c).top > 1e-6 ? DASH : { vi: '', en: '' }, right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN));
      run();
      if (b.count() >= NEED) ctx.done(G.task);
    }

    host.appendChild(h('div.p9ia', null, [
      seg('game', { vi: 'Con đoán điều gì?', en: 'What will you predict?' }, [0, 1], function (v) { return { pressed: st.game === v, label: GAMES[v].name }; }, function (v) { if (v !== st.game) { halt(); st.game = v; } }),
      seg('case', { vi: 'Thí nghiệm số', en: 'Experiment number' }, [0, 1, 2, 3, 4], function (i) {
        var id = GAMES[st.game].cases[i].id, b = book[st.game], m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = (i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
        return { pressed: st.at[st.game] === i, mark: m, label: { vi: t, en: t } };
      }, function (i) {
        var g = st.game, c = GAMES[g].cases[i];
        if (book[g].lock[c.id]) { st.note[g] = { vi: 'Thí nghiệm này đang để sau. Con đoán đúng một thí nghiệm mới đã.', en: 'This one is waiting. Get a new experiment right first.' }; return; }
        halt(); st.at[g] = i; st.seen[g] = book[g].ok[c.id] ? c.id : null; picked[g] = st.seen[g] ? c.order.indexOf(c.right) : null; st.note[g] = st.seen[g] ? c.why : null;
      }),
      ask, pic,
      seg('pick', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2], function (i) { return { pressed: picked[st.game] === i, label: GAMES[st.game].opts[now().order[i]] }; }, guess),
      h('div.wk-controls', null, [h('button.wk-btn', { type: 'button', 'data-role': 'replay', onclick: function () {
        if (!st.seen[st.game]) st.note[st.game] = { vi: 'Con đoán trước đã, rồi mới xem kim chạy.', en: 'Guess first, then watch the needle.' }; else run();
        render();
      } }, [bi({ vi: 'Xem kim chạy lại', en: 'Watch again' })])]),
      msg]));

    function draw() { pic.innerHTML = picture(now(), st.seen[st.game] ? st.p : 0, !!st.seen[st.game]); }
    function render() {
      var c = now(), key = st.game + c.id;
      redraw.forEach(function (f) { f(); });
      if (asked !== key) {
        clear(ask).appendChild(bi(st.game ? c.ask : join({ vi: 'Biết rằng khi đẩy nam châm lại gần cuộn dây, kim lệch sang phải. ', en: 'When the magnet is pushed towards the coil, the needle swings right. ' }, c.ask))); asked = key;
      }
      clear(msg).appendChild(bi(st.note[st.game] || { vi: 'Con chọn một câu đoán. Đã đúng ' + book[st.game].count() + ' thí nghiệm.', en: 'Choose your guess. Right so far: ' + book[st.game].count() + '.' }));
      draw();
    }
    render();
    return { destroy: function () { halt(); } };
  }
  magnetCoil.model = model;
  KL.registerWidget('p9-induction-ac/magnet-coil', magnetCoil);
})(typeof window !== 'undefined' ? window : globalThis);
