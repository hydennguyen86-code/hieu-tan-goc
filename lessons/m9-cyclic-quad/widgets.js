/* m9-cyclic-quad widget: circle through A, B, C and a fourth vertex D (Toán 9 tập hai, Chương IX Bài 29, Kết nối tri thức).
 * Predict first, then see the angles or the circle. Only the first guess of each case counts. All cases are self-written.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL) return;
  var INK = '#0f172a', RED = '#b91c1c', BLUE = '#1d4ed8', GREEN = '#166534';

  function isCyclic(angles) {
    if (!Array.isArray(angles) || angles.length !== 4) return false;
    for (var i = 0; i < 4; i++) {
      if (!Number.isFinite(angles[i]) || angles[i] <= 0 || angles[i] >= 180) return false;
    }
    var sum = angles[0] + angles[1] + angles[2] + angles[3];
    if (Math.abs(sum - 360) > 1e-3) return false;
    var opp1 = angles[0] + angles[2];
    var opp2 = angles[1] + angles[3];
    return Math.abs(opp1 - 180) <= 0.5 && Math.abs(opp2 - 180) <= 0.5;
  }

  function angleAt(P, prev, next) {
    var v1x = prev.x - P.x, v1y = prev.y - P.y;
    var v2x = next.x - P.x, v2y = next.y - P.y;
    var dot = v1x * v2x + v1y * v2y;
    var mag = Math.hypot(v1x, v1y) * Math.hypot(v2x, v2y);
    if (mag === 0) return 0;
    var c = Math.max(-1, Math.min(1, dot / mag));
    return Math.acos(c) * 180 / Math.PI;
  }

  function computeQuad(scaleD) {
    var Ox = 180, Oy = 122, R = 78;
    var pt = function (deg, rad) {
      var a = deg * Math.PI / 180;
      return { x: Ox + rad * Math.cos(a), y: Oy + rad * Math.sin(a) };
    };
    var A = pt(-145, R);
    var B = pt(-40, R);
    var C = pt(35, R);
    var D = pt(130, R * scaleD);

    var angA = angleAt(A, D, B);
    var angB = angleAt(B, A, C);
    var angC = angleAt(C, B, D);
    var angD = angleAt(D, C, A);
    var sumBD = angB + angD;
    var pos = Math.abs(scaleD - 1) <= 0.015 ? 'on' : (scaleD < 1 ? 'inside' : 'outside');

    return {
      O: { x: Ox, y: Oy },
      R: R,
      A: A, B: B, C: C, D: D,
      angles: [angA, angB, angC, angD],
      sumBD: sumBD,
      cyclic: isCyclic([angA, angB, angC, angD]),
      pos: pos
    };
  }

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

  /* b, d = angles B and D in degrees. mid = direction of the middle of arc AC, b0 = direction of B, dir = direction of D (degrees, 90 = up).
   * order = the three buttons from left to right. */
  var SUMS = [
    { id: 's1', b: 64, d: 138, mid: 96, b0: 262, dir: 100, order: ['on', 'in', 'out'] },
    { id: 's2', b: 72, d: 83, mid: 86, b0: 280, dir: 92, order: ['out', 'in', 'on'] },
    { id: 's3', b: 98, d: 82, mid: 90, b0: 255, dir: 112, order: ['on', 'out', 'in'] },
    { id: 's4', b: 88, d: 119, mid: 84, b0: 284, dir: 78, order: ['out', 'on', 'in'] },
    { id: 's5', b: 57, d: 123, mid: 95, b0: 270, dir: 76, order: ['in', 'on', 'out'] },
    { id: 's6', b: 109, d: 53, mid: 90, b0: 278, dir: 84, order: ['in', 'on', 'out'] }
  ];
  var PLACES = [
    { id: 'p1', b: 74, d: 87, mid: 92, b0: 258, dir: 88, order: ['in', 'on', 'out'] },
    { id: 'p2', b: 113, d: 67, mid: 88, b0: 276, dir: 104, order: ['out', 'on', 'in'] },
    { id: 'p3', b: 58, d: 144, mid: 92, b0: 282, dir: 96, order: ['on', 'in', 'out'] },
    { id: 'p4', b: 86, d: 94, mid: 94, b0: 264, dir: 72, order: ['on', 'out', 'in'] },
    { id: 'p5', b: 67, d: 92, mid: 88, b0: 262, dir: 84, order: ['in', 'on', 'out'] },
    { id: 'p6', b: 102, d: 99, mid: 90, b0: 286, dir: 92, order: ['in', 'out', 'on'] }
  ];
  var NEED = 3, W = 400, HT = 320, OX = 200, OY = 184, R = 92;
  function place(c) { return c.b + c.d === 180 ? 'on' : c.b + c.d > 180 ? 'in' : 'out'; }

  function at(deg, r) { var a = deg * Math.PI / 180; return { x: OX + r * Math.cos(a), y: OY - r * Math.sin(a) }; }
  /** A, B, C on the circle with angle ABC = b; D on its ray, moved until angle ADC = d. */
  function quadOf(c) {
    var A = at(c.mid + c.b, R), C = at(c.mid - c.b, R), B = at(c.b0, R), lo = 0, hi = 3 * R;
    if (c.b > 90) lo = 0; else {   // start just past the chord AC
      var n = at(c.mid, 1), nx = n.x - OX, ny = n.y - OY, u = at(c.dir, 1), k = ((A.x - OX) * nx + (A.y - OY) * ny) / ((u.x - OX) * nx + (u.y - OY) * ny);
      lo = k + 0.01;
    }
    for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2; if (angleAt(at(c.dir, m), A, C) > c.d) lo = m; else hi = m; }
    return { A: A, B: B, C: C, D: at(c.dir, lo), rD: lo };
  }

  /* ---------- picture ---------- */
  function n2(v) { return Math.round(v * 100) / 100; }
  function xy(p) { return n2(p.x) + ',' + n2(p.y); }
  function toward(p, q, r) { var l = Math.hypot(q.x - p.x, q.y - p.y); return { x: p.x + (q.x - p.x) / l * r, y: p.y + (q.y - p.y) / l * r }; }
  function arc(v, p, q, color, cls) {
    var r = 22, s = toward(v, p, r), e = toward(v, q, r), turn = (p.x - v.x) * (q.y - v.y) - (p.y - v.y) * (q.x - v.x);
    return '<path class="' + cls + '" d="M' + xy(s) + ' A' + r + ',' + r + ' 0 0 ' + (turn > 0 ? 1 : 0) + ' ' + xy(e) + '" fill="none" stroke="' + color + '" stroke-width="4"/>';
  }
  function letter(p, s, color) { return KL.svg.t(n2(p.x), n2(p.y + 8), s, s, { size: 23, weight: 700, fill: color }); }
  function draw(c, ring) {
    var q = quadOf(c), out = '<rect width="400" height="320" rx="16" fill="#f8fafc"/>';
    if (ring) out += '<circle class="ring" cx="' + OX + '" cy="' + OY + '" r="' + R + '" fill="none" stroke="' + BLUE + '" stroke-width="3"/>';
    out += '<polygon class="quad" points="' + [q.A, q.B, q.C, q.D].map(xy).join(' ') + '" fill="#fde68a" fill-opacity="0.45" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
    out += arc(q.B, q.A, q.C, GREEN, 'angB') + arc(q.D, q.C, q.A, RED, 'angD');
    [q.A, q.B, q.C].forEach(function (p) { out += '<circle cx="' + n2(p.x) + '" cy="' + n2(p.y) + '" r="5" fill="' + INK + '"/>'; });
    out += '<circle cx="' + n2(q.D.x) + '" cy="' + n2(q.D.y) + '" r="6" fill="' + RED + '"/>';
    out += letter(at(c.mid + c.b, R + 26), 'A', INK) + letter(at(c.b0, R + 26), 'B', GREEN) + letter(at(c.mid - c.b, R + 26), 'C', INK);
    return out + letter(at(c.dir, place(c) === 'in' ? q.rD - 44 : q.rD + 24), 'D', RED);
  }

  /* ---------- words ---------- */
  var NAME = {
    sum: { in: { vi: 'Lớn hơn 180°', en: 'More than 180°' }, on: { vi: 'Bằng 180°', en: 'Exactly 180°' }, out: { vi: 'Nhỏ hơn 180°', en: 'Less than 180°' } },
    place: { in: { vi: 'Ở trong', en: 'Inside' }, on: { vi: 'Nằm trên', en: 'On it' }, out: { vi: 'Ở ngoài', en: 'Outside' } }
  };
  var WHERE = { in: { vi: 'ở trong', en: 'inside' }, on: { vi: 'nằm trên', en: 'on' }, out: { vi: 'ở ngoài', en: 'outside' } };
  function ask(mode, c) {
    if (mode === 'sum') { var w = WHERE[place(c)]; return { vi: 'Đường tròn đi qua A, B, C. Đỉnh D ' + w.vi + ' đường tròn. Tổng ∠B + ∠D so với 180° thế nào?', en: 'The circle passes through A, B and C. Vertex D is ' + w.en + ' the circle. How does ∠B + ∠D compare with 180°?' }; }
    return { vi: '∠B = ' + c.b + '°, ∠D = ' + c.d + '°. Đỉnh D ở đâu so với đường tròn đi qua A, B, C?', en: '∠B = ' + c.b + '°, ∠D = ' + c.d + '°. Where is D compared with the circle through A, B and C?' };
  }
  function why(mode, c) {
    var p = place(c), s = c.b + '° + ' + c.d + '° = ' + (c.b + c.d) + '°';
    if (mode === 'sum') return p === 'in' ? { vi: s + '. D lọt vào trong nên góc D mở rộng ra.', en: s + '. D has moved inside, so angle D opens wider.' }
      : p === 'out' ? { vi: s + '. D lùi ra xa nên góc D hẹp lại.', en: s + '. D has moved away, so angle D gets narrower.' }
        : { vi: s + '. D nằm đúng trên đường tròn nên tổng vừa đủ.', en: s + '. D is exactly on the circle, so the sum is just right.' };
    return p === 'in' ? { vi: s + ', quá 180° nên D ở trong.', en: s + ', more than 180°, so D is inside.' }
      : p === 'out' ? { vi: s + ', chưa tới 180° nên D ở ngoài.', en: s + ', less than 180°, so D is outside.' }
        : { vi: s + ' nên D nằm trên đường tròn.', en: s + ', so D is on the circle.' };
  }
  function join(a, b) { return b ? { vi: a.vi + ' ' + b.vi, en: a.en + ' ' + b.en } : a; }
  var AGAIN = { vi: 'Con đoán đúng một hình mới rồi quay lại hình này.', en: 'Get a new case right, then come back to this one.' };
  var REOPEN = { vi: 'Các hình còn lại đã mở lại cho con thử.', en: 'The remaining cases are open again.' };
  var FREED = { vi: 'Hình đoán sai lúc trước đã mở lại.', en: 'The cases you missed are open again.' };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('m9-cq-w', '.m9cq .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9cq .wk-seg button{min-height:46px;min-width:46px}.m9cq .wk-group{margin-top:.6rem}.m9cq .wk-readout{font-weight:700}');
    var SETS = { sum: SUMS, place: PLACES }, TASK = { sum: 'hit-in', place: 'hit-out' };   // ids kept from the first version
    var book = { sum: marks(SUMS.map(function (c) { return c.id; })), place: marks(PLACES.map(function (c) { return c.id; })) };
    var st = { mode: 'sum', at: { sum: 0, place: 0 }, shown: { sum: null, place: null }, note: { sum: null, place: null } };   // shown: what was picked for the case on screen
    var redraw = [];
    function cur() { return SETS[st.mode][st.at[st.mode]]; }

    /** A labelled group of buttons, made once; look(i) is read again after each press. */
    function group(role, label, count, look, press) {
      var btns = [];
      for (var i = 0; i < count; i++) (function (k) {
        btns.push({ was: '', el: h('button', { type: 'button', onclick: function () { press(k); render(); } }) });
      })(i);
      redraw.push(function () {
        btns.forEach(function (b, k) {
          var o = look(k);
          b.el.setAttribute('data-value', o.value); b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false'); b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { ui.clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': KL.i18n.plain(label) }, btns.map(function (b) { return b.el; }))]);
    }

    var MODES = [{ id: 'sum', name: { vi: 'Nhìn hình đoán tổng', en: 'See D, guess the sum' } }, { id: 'place', name: { vi: 'Biết góc đoán chỗ của D', en: 'Know the angles, place D' } }];
    var pic = KL.svg.create(W, HT, { alt: { vi: 'Tứ giác ABCD, góc B và góc D được đánh dấu', en: 'Quadrilateral ABCD with angles B and D marked' } });
    pic.setAttribute('data-role', 'picture');
    var askBox = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' }), was = { ask: '', msg: '' };

    host.appendChild(h('div.m9cq', null, [
      group('mode', { vi: 'Con chọn trò nào?', en: 'Which game?' }, 2, function (k) { return { value: MODES[k].id, pressed: st.mode === MODES[k].id, label: MODES[k].name }; }, function (k) { st.mode = MODES[k].id; }),
      group('case', { vi: 'Hình số', en: 'Case' }, 6, function (k) {
        var id = SETS[st.mode][k].id, b = book[st.mode], m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', s = (k + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
        return { value: String(k), pressed: st.at[st.mode] === k, mark: m, label: { vi: s, en: s } };
      }, function (k) { st.at[st.mode] = k; st.shown[st.mode] = null; st.note[st.mode] = null; }),
      askBox, pic,
      group('pick', { vi: 'Con đoán', en: 'Your guess' }, 3, function (k) { var v = cur().order[k]; return { value: v, pressed: st.shown[st.mode] === v, label: NAME[st.mode][v] }; }, guess),
      msg]));

    function guess(k) {
      var m = st.mode, c = cur(), b = book[m], v = c.order[k], right = v === place(c);
      if (b.ok[c.id]) { st.note[m] = { vi: 'Hình này con đoán đúng rồi. Con chọn hình khác nhé.', en: 'You already have this one. Pick another case.' }; return; }
      if (b.lock[c.id]) { st.note[m] = join({ vi: 'Hình này đang để sau.', en: 'This case is waiting.' }, AGAIN); return; }
      if (st.shown[m] !== null) { st.note[m] = { vi: 'Con vừa xem kết quả hình này. Con chọn hình khác nhé.', en: 'You have just seen this result. Pick another case.' }; return; }   // opened again: not while its result is on show
      var res = b.guess(c.id, right);
      st.shown[m] = v;
      st.note[m] = join(join(right ? { vi: 'Đúng.', en: 'Right.' } : { vi: 'Chưa đúng.', en: 'Not yet.' }, why(m, c)), right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
      if (b.count() >= NEED && ctx && ctx.done) ctx.done(TASK[m]);
    }
    function say(box, key, note) { if (was[key] !== note.vi) { ui.clear(box).appendChild(bi(note)); was[key] = note.vi; } }
    function render() {
      var m = st.mode, c = cur(), b = book[m], open = st.shown[m] !== null || !!b.ok[c.id] || !!b.lock[c.id];
      redraw.forEach(function (f) { f(); });
      pic.innerHTML = draw(c, m === 'sum' || open);   // in the second game the circle appears after the guess
      say(askBox, 'ask', ask(m, c));
      say(msg, 'msg', st.note[m] || (m === 'sum' ? { vi: 'Góc B đánh dấu xanh, góc D đánh dấu đỏ. Đã đúng ' + b.count() + ' hình.', en: 'Angle B is marked green, angle D red. Right so far: ' + b.count() + '.' }
        : { vi: 'Đường tròn hiện ra sau khi con đoán. Đã đúng ' + b.count() + ' hình.', en: 'The circle appears after your guess. Right so far: ' + b.count() + '.' }));
    }
    render();
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { isCyclic: isCyclic, computeQuad: computeQuad, angleAt: angleAt, marks: marks, SUMS: SUMS, PLACES: PLACES, NEED: NEED, place: place, quadOf: quadOf, draw: draw };
  KL.registerWidget('m9-cyclic-quad/drag-d', mount);
})(typeof window !== 'undefined' ? window : globalThis);
